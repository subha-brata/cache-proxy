require("dotenv").config();
const redis = require("redis");
console.log("into cache service");

const defaultTtl = parseInt(process.env.TTL || "90", 10);
const url = process.env.REDIS_URL ? process.env.REDIS_URL : undefined;
const client = redis.createClient(url ? { url } : {});

client.on("error", (err) => console.log("Redis Client Error", err));
client.connect().catch(console.error);

async function get(key) {
  const data = await client.get(key);
  console.log("get from cache flag");
  return data ? JSON.parse(data) : null;
}

async function set(key, value, ttl = defaultTtl) {
  await client.set(key, JSON.stringify(value), { EX: ttl });
  console.log("set to cache flag");
  return;
}

module.exports = { get, set };