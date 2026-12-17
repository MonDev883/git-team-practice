const { APP_NAME } = require("./config");

function getHealthStatus() {
  return {
    service: APP_NAME,
    status: "ok",
    timestamp: new Date().toISOString(),
  };
}

module.exports = { getHealthStatus };