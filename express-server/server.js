// const express = require('express');
// const app = express();

// app.get('/', (req, res) => {
//   res.send('Hello, Express!');
// });

// const PORT = 3000;
// app.listen(PORT, () => {
//   console.log(`Server is running on http://localhost:${PORT}`);
// });
const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 3000;

app.use(express.json()); // Middleware để parse JSON

// Đọc dữ liệu từ file data.json
app.get('/data', (req, res) => {
    fs.readFile('data.json', 'utf8', (err, data) => {
        if (err) {
            return res.status(500).send('Error reading data');
        }
        res.json(JSON.parse(data));
    });
});

// Cập nhật dữ liệu trong file data.json
app.post('/update', (req, res) => {
    const newData = req.body;
    fs.writeFile('data.json', JSON.stringify(newData, null, 2), (err) => {
        if (err) {
            return res.status(500).send('Error updating data');
        }
        res.send('Data updated successfully');
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});