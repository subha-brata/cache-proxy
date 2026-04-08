const axios = require("axios");
const cacheService = require("./cacheService");

async function proxyHandler(req, res, origin) {  
  const url = `${origin}${req.url}`;
  console.log(`[Proxy] Fetching: ${url}`);  
  try {
    const cachedData = await cacheService.get(url);
    if (cachedData) {
      res.send(cachedData);
      console.log(`[Proxy] Served from Cache: ${url}`);
      return;
    }
    const response = await axios.get(url);
    await cacheService.set(url, response.data);
    res.send(response.data);
    console.log(`[Proxy] Served from Origin: ${url}`);
  } catch (error) {
    console.log(`[Proxy] Error:`, error.message);
    res.status(500).send("Error fetching data from origin");
  }
}
module.exports = {proxyHandler};