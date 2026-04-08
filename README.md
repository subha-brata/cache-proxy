# Cache Proxy CLI

A lightweight, CLI-based caching proxy server built with Node.js, Express, and Redis. It sits in front of an origin server, passing requests through, caching the responses, and delivering lighting-fast cached results on subsequent requests to the same endpoints.

## Features

- **CLI Interface**: Easily start the proxy server on any port using a simple command.
- **Dynamic Routing**: Automatically proxies the full URL path from your client to the origin server.
- **Fast Redis Caching**: Uses modern Redis caching (`EX` TTL expiration) to quickly serve repeat requests and reduce load on the origin server.
- **Graceful Fallbacks**: Fully configured to handle connection timeouts and missing `.env` fields by defaulting to local Redis and standard TTLs.

## Prerequisites

- **Node.js** (v18 or higher recommended)
- **Redis Server** (You can run Redis locally via Docker, or use a cloud database like Upstash/Redis Cloud).

## Installation

1. Clone this repository (or copy the files).
2. Install dependencies:
   ```bash
   npm install
   ```
3. Link the package globally to enable the `proxy` command:
   ```bash
   npm link
   ```

## Configuration

Create a `.env` file in the root directory:

```env
# Your Redis connection string. (Defaults to localhost:6379 if not provided)
REDIS_URL="redis://localhost:6379"

# Time to Live for the cache items in seconds (Defaults to 90 seconds)
TTL=90
```

## Usage

Start the caching proxy by specifying the port and the origin URL you want to cache. 

Using the global command mapping:
```bash
proxy --port 3000 --origin "https://api.example.com"
```

Or run it directly using Node:
```bash
node index.js --port 3000 --origin "https://api.example.com"
```

### Example

Start the server:
```bash
node index --port 3000 --origin "https://http.cat"
```

Then visit `http://localhost:3000/100` in your browser.
1. The **first** request will fetch from `https://http.cat/100` and save the response to Redis. (Terminal will log `[Proxy] Served from Origin: ...`)
2. The **second** request will instantly serve the response directly from the Redis memory cache without hitting the remote server. (Terminal will log `[Proxy] Served from Cache: ...`)

## Technologies Used

- [Express](https://expressjs.com/) - Web server framework
- [Axios](https://axios-http.com/) - HTTP client for fetching data from the origin
- [Redis](https://redis.io/) - In-memory data store for caching
- [Yargs](https://yargs.js.org/) - CLI argument parser
- [Dotenv](https://github.com/motdotla/dotenv) - Environment variable loading
