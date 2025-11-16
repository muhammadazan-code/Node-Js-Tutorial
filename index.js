const http = require("http");
const fs = require("fs");
const url = require("url");

// Web server bna dy ga neechy wali line
const myServer = http.createServer((req, res) => {
    if (req.url === "/favicon.ico") return res.end();
    const log = `\n${Date.now()}:${req.method} ${req.url} New Req Received.`
    const myUrl = url.parse(req.url, true);
    console.log(myUrl);
    
    fs.appendFile("Log.txt", log, (error, data) =>{
        switch (myUrl.pathname) {
            case "/":
                if (req.method === "GET") res.end("Home Page");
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
                case "/signup":
                    if (req.method === "GET") {
                        res.end("This is sign up form");
                    }else if(req.method === "POST"){
                        // DB Query
                        req.end("Success");
                    }
                    break;
            default:
                res.end("404 not found");
                break;
        }
    });
});

myServer.listen(8000, ()=> console.log("Server Started")
);