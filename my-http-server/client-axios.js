const axios = require('axios');

async function fetchTodos() {
    try {
        const response = await axios.get('http://127.0.0.1:3000/api/todos');
        console.log('GET Response:', response.data);
    } catch (error) {
        console.error('GET Error:', error);
    }
}

async function addTodo() {
    try {
        const response = await axios.post('http://127.0.0.1:3000/api/todos', {
            title: 'Learn Axios',
            completed: false
        }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        console.log('POST Response:', response.data);
    } catch (error) {
        console.error('POST Error:', error);
    }
}

async function deleteTodo(id) {
    try {
        const response = await axios.delete(`http://127.0.0.1:3000/api/todos/${id}`);
        console.log('DELETE Response:', response.data);
    } catch (error) {
        console.error('DELETE Error:', error);
    }
}

// Chạy các hàm
fetchTodos();
addTodo();
deleteTodo(1); // Xóa todo với id=1