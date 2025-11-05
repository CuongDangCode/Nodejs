const http = require('http');
const fs = require('fs');
const url = require('url');

const hostname = '127.0.0.1';
const port = 3000;

// Đường dẫn đến file data.json
const DATA_FILE = 'data.json';

// Khởi tạo dữ liệu nếu file không tồn tại
if (!fs.existsSync(DATA_FILE)) {
    const initialData = { items: [] };
    fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2));
}

// Tạo server
const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const path = parsedUrl.pathname;
    const method = req.method;

    // Đọc dữ liệu từ file
    const readData = () => {
        const rawData = fs.readFileSync(DATA_FILE);
        return JSON.parse(rawData);
    };

    // Ghi dữ liệu vào file
    const writeData = (data) => {
        fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    };

    // Xử lý các route
    if (path === '/api/items' && method === 'GET') {
        // Lấy danh sách items
        const data = readData();
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(data.items));
    } else if (path === '/api/items' && method === 'POST') {
        // Thêm item mới
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            const newItem = JSON.parse(body);
            const data = readData();
            newItem.id = data.items.length ? data.items[data.items.length - 1].id + 1 : 1;
            data.items.push(newItem);
            writeData(data);
            res.statusCode = 201;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ message: 'Item added', item: newItem }));
        });
    } else if (path.match(/^\/api\/items\/\d+$/) && method === 'DELETE') {
        // Xóa item theo id
        const id = parseInt(path.split('/').pop());
        const data = readData();
        const index = data.items.findIndex(item => item.id === id);
        if (index !== -1) {
            const deletedItem = data.items.splice(index, 1)[0];
            writeData(data);
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ message: 'Item deleted', item: deletedItem }));
        } else {
            res.statusCode = 404;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ message: 'Item not found' }));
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