const {
  startGPSSimulation,
  startFuelSimulation,
} = require("../api/v1/tracking/trackingService");

const setupWebSocket = (io) => {
  io.on("connection", (socket) => {
    console.log("New client connected:", socket.id);

    socket.on("subscribe", (data) => {
      const { equipmentId, type } = data;
      socket.join(`${type}_${equipmentId}`);
      console.log(`Client ${socket.id} subscribed to ${type}_${equipmentId}`);
    });

    socket.on("unsubscribe", (data) => {
      const { equipmentId, type } = data;
      socket.leave(`${type}_${equipmentId}`);
    });

    socket.on("disconnect", () => {
      console.log("Client disconnected:", socket.id);
    });
  });

  // Start simulations
  startGPSSimulation(io);
  startFuelSimulation(io);
};

module.exports = { setupWebSocket };
