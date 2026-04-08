#!/usr/bin/env node
const yargs = require("yargs");
const { startServer } = require("./server");

const argv = yargs
    .option("port", {
        alias: "p",
        description: "Port to listen on",
        type: "number",
        default: 3000,
        demandOption: true,
    })
    .option("origin", {
        alias: "o",
        description: "Origin server URL",
        type: "string",
        demandOption: true,
    })
    .help()
    .alias("help", "h")
    .argv;
    
    startServer(argv.port, argv.origin);
