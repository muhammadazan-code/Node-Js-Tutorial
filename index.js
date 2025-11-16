const http = require("http");
const fs = require("fs");
const url = require("url");

// Web server bna dy ga neechy wali line
const myServer = http.createServer((req, res) => {
    if (req.url === "/favicon.ico") return res.end();
    const log = `${Date.now()}:${req.url} New Req Received.\n`
    const myUrl = url.parse(req.url, true);
    console.log(myUrl);
    
    fs.appendFile("Log.txt", log, (error, data) =>{
        switch (myUrl.pathname) {
            case "/":
                res.end("I am Software Engineer");
                break;
            case "/about":
                const username = myUrl.query.myName;
                res.end(`Hi, ${username}`);
                break;
            case "/contact":
                res.end("03030303");
                break;
            case "/search":
                const search = myUrl.query.search_query;
                res.end(`Here are your result ${search}`);
                break;
            default:
                res.end("404 not found");
                break;
        }
    });
});

myServer.listen(8000, ()=> console.log("Server Started")
);