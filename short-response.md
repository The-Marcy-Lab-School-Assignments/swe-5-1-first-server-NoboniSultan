# Short Response Questions

Answer each question below in your own words. Aim for 3–5 sentences per answer. Be specific — use the exact terms and concepts from the lesson.

Your responses will be evaluated out of 6 points. You can earn 3 points for writing quality and 3 points for the accuracy and precision of the technical content.

---

## Question 1: Server Basics

What does it mean for a server to be "listening"? In your answer, explain the roles of **host**, **port**, and **localhost**.

**Your answer here**: For a server to be “listening” means it is actively waiting for incoming network requests on a specific **host** and **port**. The **host** is the address where the server runs (such as an IP address or domain name), and the **port** is the specific communication endpoint on that host (for example, 3000). **Localhost** refers to the local machine itself, usually represented by `127.0.0.1`, and is used when you want to access a server running on your own computer. When a server listens on `localhost:3000`, it is waiting for requests sent to port 3000 on that same machine.

---

## Question 2: req and res

In the callback passed to `http.createServer((req, res) => { ... })`, what are `req` and `res`? Give at least one example of a property or method from each, and explain what it does.

**Your answer here**: In the callback passed to `http.createServer((req, res) => { ... })`, `req` is the **IncomingMessage** object that represents the client’s request, and `res` is the **ServerResponse** object used to send a response back to the client. For example, `req.url` gives the path the client requested (such as `/about`), and `req.method` tells you the HTTP method (like `GET` or `POST`). On the response side, `res.writeHead()` lets you set the HTTP status code and headers, and `res.end()` sends the response body and closes the connection. Together, `req` and `res` allow the server to read incoming data and send back the appropriate response.


---

## Question 3: Routing

What is **routing** in the context of a server, and how do you implement it using `node:http`? Why is it important to use `return` after calling `res.end()`?

**Your answer here**: **Routing** is the process of determining how a server responds to different request URLs and HTTP methods. In `node:http`, you implement routing by checking values like `req.url` and `req.method` inside the `createServer` callback and using conditional statements (such as `if` or `switch`) to decide what response to send. For example, if `req.url === "/about"`, you can send a specific response for that route. It is important to use `return` after calling `res.end()` to prevent the server from continuing to execute code and possibly trying to send another response, which would cause an error.
