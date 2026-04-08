const express = require("express");
const { proxyHandler } = require("./proxyHandler");

function startServer(port, origin) {
  const app = express();
  app.use(express.json());
  app.use((req, res) => proxyHandler(req, res, origin));
  app.listen(port, () => {
    console.log(`Running on ${port}`);
  });
}
module.exports = {startServer};