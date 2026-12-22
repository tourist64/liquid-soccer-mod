(function () {
  "use strict";

  const protocol = window.SLSMultiplayerProtocol;
  if (!protocol) throw new Error("Multiplayer protocol not loaded");

  const state = {
    status: "Enter your nickname to start.",
    busy: false,
    rooms_busy: false,
    rooms: [],
    host: false,
    connected: false,
    started: false,
    match_started: false,
    guest: "",
    team1: "",
    team2: "",
    team1_alt: false,
    team2_alt: false,
    team1_ready: false,
    team2_ready: false
  };
  const keys = new Set([
    "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight",
    "KeyH", "KeyJ", "KeyK", "KeyL", "KeyU", "KeyI", "KeyO"
  ]);
  const logs = [];
  const localLogEndpoint = ["localhost", "127.0.0.1", "::1"].includes(window.location.hostname) ? "/__sls_log" : null;
  const signalServer = window.SLS_SIGNAL_SERVER || null;
  const signalServerUrl = typeof signalServer === "string" ? signalServer.replace(/\/$/, "") : signalServer && signalServer.url;
  let debugOutput = null;
  let roomSession = null;
  let pollTimer = null;
  let rtc = null;
  let dataChannel = null;
  let pendingCandidates = [];
  let remoteGameState = null;
  let remoteGameStateVersion = 0;
  const remoteKeyQueue = [];
  let pendingHostTeams = false;
  let pendingGuestTeam = null;

  function log(message, details) {
    let line = "[SLS " + new Date().toISOString() + "] " + message;
    if (details !== undefined) {
      try {
        line += " " + (typeof details === "string" ? details : JSON.stringify(details));
      } catch (_error) {
        line += " [details unavailable]";
      }
    }
    logs.push(line);
    if (logs.length > 100) logs.shift();
    if (details === undefined) console.info(line);
    else console.info(line, details);
    if (localLogEndpoint && window.fetch) {
      window.fetch(localLogEndpoint, {
        method: "POST",
        headers: {"Content-Type": "text/plain;charset=utf-8"},
        body: line + "\n",
        keepalive: true
      }).catch(() => {});
    }
    if (debugOutput) {
      debugOutput.textContent = logs.join("\n");
      debugOutput.scrollTop = debugOutput.scrollHeight;
    }
  }

  function installDebugPanel() {
    // The log button is a developer tool: open the game with ?logs to get it.
    if (!new URLSearchParams(window.location.search).has("logs")) return;
    const toggle = document.createElement("button");
    toggle.textContent = "Logs";
    toggle.style.cssText = "position:fixed;right:12px;bottom:12px;z-index:20001;padding:7px 12px;border:1px solid #f5ca70;border-radius:6px;background:#092b31;color:#f5ca70;font:12px sans-serif;cursor:pointer";
    const panel = document.createElement("div");
    panel.style.cssText = "display:none;position:fixed;right:12px;bottom:52px;width:min(720px,calc(100vw - 24px));height:240px;z-index:20000;padding:10px;border:1px solid #f5ca70;border-radius:8px;background:rgba(4,15,22,.96);box-sizing:border-box";
    const copy = document.createElement("button");
    copy.textContent = "Copy logs";
    copy.style.cssText = "padding:5px 9px;border:1px solid #f5ca70;border-radius:5px;background:#153d4a;color:#fff;font:12px sans-serif;cursor:pointer";
    debugOutput = document.createElement("pre");
    debugOutput.style.cssText = "height:190px;margin:8px 0 0;overflow:auto;white-space:pre-wrap;color:#d8eeee;font:11px monospace";
    copy.onclick = () => navigator.clipboard.writeText(logs.join("\n"));
    toggle.onclick = () => {
      panel.style.display = panel.style.display === "none" ? "block" : "none";
      debugOutput.textContent = logs.join("\n");
    };
    panel.appendChild(copy);
    panel.appendChild(debugOutput);
    document.body.appendChild(panel);
    document.body.appendChild(toggle);
  }

  // Older servers answer in Portuguese.
  const serverErrors = {
    "Sala não encontrada.": "Room not found.",
    "Preencha nickname, sala e senha.": "Enter a nickname, room and password.",
    "Sala já existe.": "Room already exists.",
    "Senha incorreta.": "Wrong password.",
    "A sala já está cheia.": "The room is full."
  };

  function setStatus(message) {
    if (state.status !== message) log("status:", message);
    state.status = message;
  }

  async function signalRequest(path, payload, method) {
    if (!signalServerUrl) throw new Error("Online play isn't set up on this site yet.");
    const options = {method: method || (payload === undefined ? "GET" : "POST"), headers: {}};
    if (payload !== undefined) {
      options.headers["Content-Type"] = "application/json";
      options.body = JSON.stringify(payload);
    }
    // A free server sleeps when nobody plays and needs up to a minute to wake.
    const waking = path === "/poll" || path === "/send" || path === "/leave" ? null
      : window.setTimeout(() => setStatus("Waking up the server, this can take a minute..."), 3000);
    let response, text;
    try {
      response = await window.fetch(signalServerUrl + path, options);
      text = await response.text();
    } catch (_error) {
      throw new Error("Could not reach the multiplayer server. Try again in a moment.");
    } finally {
      if (waking) window.clearTimeout(waking);
    }
    let data = {};
    try { data = text ? JSON.parse(text) : {}; } catch (_error) { data = {error: text}; }
    if (!response.ok) throw new Error(serverErrors[data.error] || data.error || ("HTTP " + response.status));
    return data;
  }

  function roomData() {
    return {room: roomSession.room, client: roomSession.client};
  }

  async function sendSignal(message, to) {
    if (!roomSession) return;
    await signalRequest("/send", Object.assign(roomData(), {to, message}));
  }

  function stopPolling() {
    if (pollTimer) window.clearTimeout(pollTimer);
    pollTimer = null;
  }

  function startPolling() {
    stopPolling();
    const poll = async () => {
      if (!roomSession) return;
      try {
        const result = await signalRequest("/poll", roomData());
        for (const message of result.messages || []) await handleSignal(message);
      } catch (error) {
        log("polling error", {message: error.message});
        if (roomSession) setStatus("The multiplayer server did not respond.");
      }
      if (roomSession) pollTimer = window.setTimeout(poll, 300);
    };
    poll();
  }

  function resetRemoteControls(isHost) {
    if (!isHost) return;
    for (const code of keys) remoteKeyQueue.push(protocol.controlMessage(code, false));
  }

  function bindDataChannel(channel, isHost) {
    dataChannel = channel;
    channel.onopen = () => {
      log("control channel open", {host: isHost});
      state.connected = true;
      state.busy = false;
      if (isHost && pendingHostTeams) {
        sendTeamsSnapshot();
        pendingHostTeams = false;
      }
      if (!isHost && pendingGuestTeam) {
        channel.send(JSON.stringify({type: "team_request", path: pendingGuestTeam.path, alt: pendingGuestTeam.alt}));
        pendingGuestTeam = null;
      }
      setStatus(isHost ? state.guest + " connected. Press start match." : "Connected. Waiting for the host to start.");
    };
    channel.onmessage = (event) => {
      let message;
      try { message = JSON.parse(event.data); } catch (_error) { return; }
      if (isHost && message.type === "key" && protocol.isControlKey(message.code)) {
        remoteKeyQueue.push(protocol.controlMessage(message.code, message.down));
        if (remoteKeyQueue.length > 128) remoteKeyQueue.shift();
      }
      if (!isHost && message.type === "start") {
        state.started = true;
        setStatus("Match starting...");
      }
      if (message.type === "teams" && !state.host) protocol.applyTeamsMessage(state, message);
      if (message.type === "game_state") {
        const replicaState = {host: state.host, remote_game_state: remoteGameState, remote_game_state_version: remoteGameStateVersion};
        if (protocol.applyGameStateMessage(replicaState, message)) {
          remoteGameState = replicaState.remote_game_state;
          remoteGameStateVersion = replicaState.remote_game_state_version;
        }
      }
      if (message.type === "team_request" && protocol.applyGuestTeamRequest(state, message)) {
        pendingHostTeams = true;
        if (sendTeamsSnapshot()) pendingHostTeams = false;
      }
      if (message.type === "ready") {
        const side = message.side === "team1" ? "team1" : "team2";
        if (side !== (state.host ? "team1" : "team2")) state[side + "_ready"] = true;
        maybeStartMatch();
      }
      if (message.type === "match_start") {
        state.match_started = true;
        setStatus("Match in progress.");
      }
    };
    channel.onclose = () => {
      resetRemoteControls(isHost);
      dataChannel = null;
      state.connected = false;
      state.started = false;
      state.match_started = false;
      remoteGameState = null;
      remoteGameStateVersion = 0;
      setStatus("The connection was closed.");
    };
  }

  async function addCandidate(candidate) {
    if (!rtc) return;
    if (!rtc.remoteDescription) {
      pendingCandidates.push(candidate);
      return;
    }
    try { await rtc.addIceCandidate(candidate); } catch (error) { log("error adding ICE candidate", {message: error.message}); }
  }

  async function flushCandidates() {
    const candidates = pendingCandidates;
    pendingCandidates = [];
    for (const candidate of candidates) await addCandidate(candidate);
  }

  function createRtc(isHost) {
    if (!window.RTCPeerConnection) throw new Error("WebRTC is not available in this browser");
    rtc = new RTCPeerConnection({iceServers: [{urls: "stun:stun.l.google.com:19302"}]});
    rtc.onicecandidate = (event) => {
      if (event.candidate) sendSignal({type: "candidate", candidate: event.candidate}, isHost ? "guest" : "host").catch((error) => log("error sending ICE", {message: error.message}));
    };
    rtc.onconnectionstatechange = () => {
      log("WebRTC state", {state: rtc.connectionState});
      if (rtc.connectionState === "failed" || rtc.connectionState === "closed") {
        state.connected = false;
        setStatus("The WebRTC connection failed.");
      }
    };
    if (isHost) {
      bindDataChannel(rtc.createDataChannel("controls"), true);
    } else {
      rtc.ondatachannel = (event) => bindDataChannel(event.channel, false);
    }
  }

  async function createOffer() {
    try {
      createRtc(true);
      const offer = await rtc.createOffer();
      await rtc.setLocalDescription(offer);
      await sendSignal({type: "offer", description: rtc.localDescription}, "guest");
      setStatus("Connecting to your friend...");
    } catch (error) {
      log("error creating offer", {message: error.message, stack: error.stack});
      setStatus("Could not set up the match.");
    }
  }

  function maybeStartMatch() {
    if (!protocol.canStartMatch(state)) return;
    state.match_started = true;
    if (dataChannel && dataChannel.readyState === "open") dataChannel.send(JSON.stringify({type: "match_start"}));
    setStatus("Match in progress.");
  }

  function sendTeamsSnapshot() {
    if (!state.host || !dataChannel || dataChannel.readyState !== "open") return false;
    dataChannel.send(JSON.stringify(protocol.teamMessage(state)));
    return true;
  }

  async function handleSignal(message) {
    log("signaling message", {type: message.type});
    if (message.type === "join" && state.host) {
      state.guest = message.nickname;
      await createOffer();
    } else if (message.type === "offer" && !state.host) {
      try {
        createRtc(false);
        await rtc.setRemoteDescription(message.description);
        await flushCandidates();
        const answer = await rtc.createAnswer();
        await rtc.setLocalDescription(answer);
        await sendSignal({type: "answer", description: rtc.localDescription}, "host");
      } catch (error) {
        log("error answering offer", {message: error.message, stack: error.stack});
        setStatus("Could not join the match.");
      }
    } else if (message.type === "answer" && state.host && rtc) {
      try {
        await rtc.setRemoteDescription(message.description);
        await flushCandidates();
      } catch (error) { log("error accepting answer", {message: error.message}); }
    } else if (message.type === "candidate") {
      await addCandidate(message.candidate);
    } else if (message.type === "left") {
      state.connected = false;
      state.started = false;
      setStatus("The other player left the room.");
    }
  }

  async function listRooms() {
    log("requesting room list");
    state.rooms_busy = true;
    try {
      const result = await signalRequest("/rooms");
      state.rooms = (result.rooms || []).map(room => Object.assign({id: room.name}, room));
      setStatus(state.rooms.length ? "Select a room and enter the password." : "No rooms found.");
      log("rooms received", {total: state.rooms.length});
    } catch (error) {
      log("error listing rooms", {message: error.message});
      setStatus(error.message || "Could not load rooms.");
    } finally {
      state.rooms_busy = false;
    }
  }

  async function createRoom(nickname, room, password) {
    log("create room requested", {nickname, room});
    state.busy = true;
    setStatus("Creating room...");
    try {
      const result = await signalRequest("/create", {nickname, room, password});
      roomSession = {room: result.room, client: result.client};
      state.host = true;
      state.busy = false;
      setStatus("Room created. Waiting for your friend to join.");
      startPolling();
    } catch (error) {
      log("error creating room", {message: error.message});
      state.busy = false;
      setStatus(error.message || "Could not create the room.");
    }
  }

  async function joinRoom(nickname, room, password) {
    log("join room requested", {nickname, room});
    state.busy = true;
    setStatus("Joining room...");
    try {
      const result = await signalRequest("/join", {nickname, room, password});
      roomSession = {room: result.room, client: result.client};
      state.host = false;
      state.busy = false;
      setStatus("Room found. Connecting...");
      startPolling();
    } catch (error) {
      log("error joining room", {message: error.message});
      state.busy = false;
      setStatus(error.message || "Could not join the room.");
    }
  }

  window.slsMultiplayerEnsure = () => {
    if (!signalServerUrl) {
      setStatus("Multiplayer server not configured.");
      return;
    }
    // Start waking it while the player types a nickname.
    window.fetch(signalServerUrl + "/health").catch(() => {});
  };
  window.slsMultiplayerState = () => JSON.stringify(state);
  window.slsMultiplayerGetLogs = () => logs.join("\n");
  window.slsMultiplayerGetGameState = () => JSON.stringify(remoteGameState || {});
  window.slsMultiplayerGetGameStateVersion = () => String(remoteGameStateVersion);
  window.slsMultiplayerDrainRemoteKeys = () => JSON.stringify(remoteKeyQueue.splice(0));
  window.slsMultiplayerListRooms = listRooms;
  window.slsMultiplayerCreate = createRoom;
  window.slsMultiplayerJoin = joinRoom;
  window.slsMultiplayerSetTeams = (team1, team1Alt, team2, team2Alt) => {
    if (!state.host) return;
    state.team1 = String(team1 || "");
    state.team2 = String(team2 || "");
    state.team1_alt = !!team1Alt;
    state.team2_alt = !!team2Alt;
    state.team1_ready = false;
    state.team2_ready = false;
    pendingHostTeams = true;
    if (sendTeamsSnapshot()) pendingHostTeams = false;
  };
  window.slsMultiplayerRequestTeam = (path, alt) => {
    if (state.host) return;
    pendingGuestTeam = {path: String(path || ""), alt: !!alt};
    protocol.applyGuestTeamPreview(state, pendingGuestTeam.path, pendingGuestTeam.alt);
    if (dataChannel && dataChannel.readyState === "open") {
      dataChannel.send(JSON.stringify({type: "team_request", path: pendingGuestTeam.path, alt: pendingGuestTeam.alt}));
      pendingGuestTeam = null;
    }
  };
  window.slsMultiplayerReady = () => {
    if (!dataChannel || dataChannel.readyState !== "open") return;
    if (!state.host) {
      setStatus("Waiting for the host to start the match.");
      return;
    }
    if (!state.started || !state.team1 || !state.team2) {
      setStatus("Waiting for both teams to be picked.");
      return;
    }
    state.team1_ready = true;
    maybeStartMatch();
  };
  window.slsMultiplayerPublishGameState = (snapshot) => {
    if (!state.host || !snapshot || typeof snapshot !== "object" || !dataChannel || dataChannel.readyState !== "open") return false;
    if (dataChannel.bufferedAmount > 131072) return false;
    dataChannel.send(JSON.stringify(protocol.gameStateMessage(snapshot)));
    return true;
  };
  window.slsMultiplayerStart = () => {
    if (!state.host || !state.connected || !dataChannel || dataChannel.readyState !== "open") return;
    state.started = true;
    state.match_started = false;
    state.team1 = "";
    state.team2 = "";
    state.team1_alt = false;
    state.team2_alt = false;
    state.team1_ready = false;
    state.team2_ready = false;
    remoteGameState = null;
    remoteGameStateVersion = 0;
    remoteKeyQueue.length = 0;
    dataChannel.send(JSON.stringify({type: "start"}));
    setStatus("Match starting...");
  };
  window.slsMultiplayerLeave = () => {
    log("leaving room");
    if (roomSession) signalRequest("/leave", roomData()).catch(() => {});
    stopPolling();
    if (dataChannel) dataChannel.close();
    if (rtc) rtc.close();
    roomSession = null;
    rtc = null;
    dataChannel = null;
    pendingCandidates = [];
    remoteGameState = null;
    remoteGameStateVersion = 0;
    pendingHostTeams = false;
    pendingGuestTeam = null;
    state.busy = false;
    state.host = false;
    state.connected = false;
    state.started = false;
    state.match_started = false;
    state.guest = "";
    state.team1 = "";
    state.team2 = "";
    state.team1_alt = false;
    state.team2_alt = false;
    state.team1_ready = false;
    state.team2_ready = false;
  };

  document.addEventListener("keydown", (event) => {
    if (state.host || !state.started || !keys.has(event.code)) return;
    event.preventDefault();
    if (dataChannel && dataChannel.readyState === "open") dataChannel.send(JSON.stringify({type: "key", code: event.code, down: true}));
  });
  document.addEventListener("keyup", (event) => {
    if (state.host || !state.started || !keys.has(event.code)) return;
    event.preventDefault();
    if (dataChannel && dataChannel.readyState === "open") dataChannel.send(JSON.stringify({type: "key", code: event.code, down: false}));
  });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", installDebugPanel);
  else installDebugPanel();
  log("multiplayer bridge ready", {url: window.location.href, signal_server: signalServerUrl || "not configured"});
})();
