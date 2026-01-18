const http = require('http');

let students = [
    { id: 1, name: 'Saidamir', age: 19 },
    { id: 2, name: 'Azizbek', age: 9 }
];
let idCounter = 3;
let stats = {
    totalRequests: 0,
    studentsCount: students.length,
    lastRequestTime: null
};
const server = http.createServer((req, res) => {
    stats.totalRequests++;
    stats.lastRequestTime = new Date().toISOString();
    console.log(`[REQUEST] ${req.method} ${req.url}`);

    res.setHeader('Content-Type', 'application/json');

    if (req.method === 'GET' && req.url === '/students') {
        console.log("[GET /students] handler start");
        
        setTimeout(() => {
            console.log("[GET /students] timeout callback");
            res.writeHead(200);
            res.end(JSON.stringify({ students }));
        }, 500);
    } 
    else if (req.method === 'POST' && req.url === '/students') {
        let body = '';

        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            try {
                const newStudent = JSON.parse(body);
                newStudent.id = idCounter++;
                students.push(newStudent);
                
                setImmediate(() => {
                    console.log("[POST /students] after parsing body (setImmediate)");
                });

                res.writeHead(201);
                res.end(JSON.stringify(students));
            } catch (error) {
                res.writeHead(400);
                res.end(JSON.stringify({ error: "Invalid JSON" }));
            }
        });
    }
    else if (req.method === 'GET' && req.url === '/stats') {
        stats.studentsCount = students.length; 
        res.writeHead(200);
        res.end(JSON.stringify(stats));
    }
    else {
        res.writeHead(404);
        res.end(JSON.stringify({ error: "Not found" }));
    }
});

const PORT = 8000;
server.listen(PORT, () => {
    console.log(`Server http://localhost:${PORT} portida ishga tushdi`);
});

