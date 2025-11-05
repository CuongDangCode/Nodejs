const axios = require('axios');

async function fetchItems() {
    try {
        const response = await axios.get('http://127.0.0.1:3000/api/items');
        console.log('GET Response:', response.data);
    } catch (error) {
        console.error('GET Error:', error.message);
    }
}

async function addItem() {
    try {
        const response = await axios.post('http://127.0.0.1:3000/api/items', {
            title: 'Learn REST API',
            completed: false
        });
        console.log('POST Response:', response.data);
    } catch (error) {
        console.error('POST Error:', error.message);
    }
}

async function deleteItem(id) {
    try {
        const response = await axios.delete(`http://127.0.0.1:3000/api/items/${id}`);
        console.log('DELETE Response:', response.data);
    } catch (error) {
        console.error('DELETE Error:', error.message);
    }
}

// Chạy các hàm
fetchItems();
addItem();
setTimeout(() => fetchItems(), 1000); // Đợi 1 giây để thấy dữ liệu mới
setTimeout(() => deleteItem(1), 2000); // Xóa item với id=1 sau 2 giây
setTimeout(() => fetchItems(), 3000); // Kiểm tra lại danh sách