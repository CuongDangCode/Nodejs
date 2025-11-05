const http = require('http');
const querystring = require('querystring');

const options = {
    hostname: '127.0.0.1',
    port: 3000,
    path: '/api/todos',
    method: 'POST',
    headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
    }
};

const req = http.request(options, res => {
    console.log(`statusCode: ${res.statusCode}`);

    res.on('data', d => {
        process.stdout.write(d);
    });
});

req.on('error', error => {
    console.error(error);
});

const postData = querystring.stringify({
    title: 'Learn HTTP',
    completed: false
});
req.write(postData);
req.end();