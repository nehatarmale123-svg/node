// server

const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.setHeader("Content-Type", "text/html");
    res.end("welcome to my server");
  }
  if (req.url === "/about") {
    res.setHeader("Content-Type", "text/html");
    res.write("welcome to about page");
    res.write("welcome to about page");
    res.write("welcome to about page");
    res.write("welcome to about page");
    res.end();
  }
  if (req.url === "/form") {
    res.setHeader("Content-Type", "text/html");
    res.end(`
        <form action="/submit" method="post">
            Name : <input type="text" name="name"><br><br>
            Age : <input type="text" name="age"><br><br>
            <input type="submit" value="Submit">
        </form>
    `);
  }
  if (req.url === "/contact") {
    res.setHeader("Content-Type", "text/html");
    res.end("welcome to contact page");
  }
  if (req.url === "/submit" && req.method === "POST") {
    res.setHeader("Content-Type", "text/html");
    res.end("form submitted success");
  }
});

server.listen(3000, () => {
  console.log("server is listening");
});
