// Address of the online play server (multiplayer-server/), for example "https://my-server.onrender.com".
const slsServer = "";
// On your own computer the game's local server is used instead (tools/dev_server.py).
const slsLocal = ["localhost", "127.0.0.1", "::1"].includes(window.location.hostname);
window.SLS_SIGNAL_SERVER = slsLocal ? "/signal" : slsServer;
