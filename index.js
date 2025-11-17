const express = require("express");
// const http = require("http");

const app = express();
const port = 3000;
app.get("/",(request, response) =>{
    return response.send("Hello from Home Page");
});

app.get("/about", (request, response) =>{
   return response.send(`Hi! My name is ${request.query.name} and I'm a Software Engineer.`);
});

// const myServer = http.createServer(app);

// myServer.listen(port, () => console.log("Server Started"));
app.listen(port, () => {
    console.log("Example listening at ", port); 
});