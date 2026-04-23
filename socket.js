import StompServer from "stomp-broker-js";

let stompServer;

export const initSocket = (server) => {
  stompServer = new StompServer({
    server,
    path: "/ws",
  });

  stompServer.on("connected", (sessionId, headers) => {
    const token = headers.Authorization || "sin-token";

    console.log("Cliente conectado:", token);
  });

  stompServer.on("disconnected", (sessionId) => {
    console.log("Cliente desconectado:", sessionId);
  });

  stompServer.subscribe(`/topic/driver/${0}/location`, (msg, headers) => {
    console.log("Headers:", headers);
    console.log("Body:", msg);
  });

  return stompServer;
};

export const getStomp = () => {
  if (!stompServer) {
    throw new Error("STOMP no inicializado");
  }
  return stompServer;
};
