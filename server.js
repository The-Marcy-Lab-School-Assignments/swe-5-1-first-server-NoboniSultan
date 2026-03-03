const http = require('node:http');

const server = http.createServer((req, res) => {
    //Logging method, URL and Timestamp
    console.log(`${req.method} ${req.url} ${new Date().toISOString()}`)

    //Parse the URL to get pathname and query parameters
    const { pathname, searchParams } = new URL(req.url, 'http://localhost:8080');

    //Route 1: GET /
    if (req.method === 'GET' && pathname === '/') {
        res.writeHead(200, { 'Content-type': 'text/plain' });
        res.end('Welcome to my Node.js server!');
        return;
    }

    //Route 2: GET /api/joke
    if (req.method === 'GET' && pathname === '/api/joke') {
        const joke = {
            setup: "Why do programmers prefer dark mode?",
            punchline: "Because light attracts bugs!"
        };
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(joke));
        return;
    }

    //Route 3: GET /api/rollDie
    if (req.method === 'GET' && pathname === '/api/rollDie') {
        const quantity = Number(searchParams.get('quantity'));
        const numDice = (Number.isInteger(quantity) && quantity > 0) ? quantity : 1;

        const rolls = [];
        for (let i = 0; i < numDice; i++) {
            rolls.push(Math.floor(Math.random() * 6) + 1);
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ rolls }));
        return;
    }
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(8080, () => {
    console.log('Server listening on http://localhost:8080');
})