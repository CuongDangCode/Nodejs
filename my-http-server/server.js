const http = require('http');
const url = require('url');
const fs = require('fs');

const hostname = '127.0.0.1';
const port = 3000;

const TODO_FILE = 'todos.json';

let todos = [];
if (fs.existsSync(TODO_FILE)) {
    const data = fs.readFileSync(TODO_FILE, 'utf8');
    todos = JSON.parse(data);
} else {
    todos = [{ id: 1, title: 'Learn Node.js', completed: false }];
    fs.writeFileSync(TODO_FILE, JSON.stringify(todos, null, 2));
}

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url);
    const path = parsedUrl.pathname;
    const method = req.method;

    if (path === '/' && method === 'GET') {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain');
        res.end('Hello World\n');
    } else if (path === '/api/todos' && method === 'GET') {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(todos));
    } else if (path === '/api/todos' && method === 'POST') {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            const newTodo = JSON.parse(body);
            newTodo.id = todos.length ? todos[todos.length - 1].id + 1 : 1;
            todos.push(newTodo);
            fs.writeFileSync(TODO_FILE, JSON.stringify(todos, null, 2));
            res.statusCode = 201;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ message: 'Todo added', todo: newTodo }));
        });
    } else if (path.match(/^\/api\/todos\/\d+$/) && method === 'DELETE') {
        const id = parseInt(path.split('/').pop());
        const index = todos.findIndex(todo => todo.id === id);
        if (index !== -1) {
            const deletedTodo = todos.splice(index, 1)[0];
            fs.writeFileSync(TODO_FILE, JSON.stringify(todos, null, 2));
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ message: 'Todo deleted', todo: deletedTodo }));
        } else {
            res.statusCode = 404;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ message: 'Todo not found' }));
        }
    } else {
        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/plain');
        res.end('Not Found\n');
    }
});

server.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}/`);
});