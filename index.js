const http = require("http");
const fs = require("fs");
const url = require("url");

// Web server bna dy ga neechy wali line
const myServer = http.createServer((req, res) => {
    if (req.url === "/favicon.ico") return res.end();
    // console.log("New request received.");
    // console.log(req.headers);
    // console.log(req);
    const log = `${Date.now()}:${req.url} New Req Received.\n`
    fs.appendFile("Log.txt", log, (error, data) =>{
        switch (req.url) {
            case "/":
                res.end("I am Software Engineer");
                break;
            case "/about":
                res.end("I am Azan");
                break;
            case "/contact-us":
                res.end("03030303")
            default:
                res.end("404 not found");
                break;
        }
    });
});

myServer.listen(8000, ()=> console.log("Server Started")
);