module.exports = {
  jwtSecret: process.env.JWT_SECRET || 'sandip-bus-tracker-secret-key-2024',
  jwtExpiry: '24h',
  port: process.env.PORT || 5001,
  
  // Dummy API keys — replace with real values in production
  apiKeys: {
    websocketEndpoint: process.env.WS_ENDPOINT || 'ws://localhost:5000',
    openStreetMap: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    openStreetMapAttribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }
};
