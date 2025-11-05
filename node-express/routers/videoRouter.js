const express = require('express');
const router = express.Router();
const videos = require('../videos'); // Đảm bảo đường dẫn đúng

// Lấy tất cả video
router.get('/', (req, res) => {
    res.json(videos);
});

// Lấy video theo ID
router.get('/:id', (req, res) => {
    const video = videos.find(v => v.id === parseInt(req.params.id));
    if (!video) return res.status(404).send('Video not found');
    res.json(video);
});

// Thêm video mới
router.post('/', (req, res) => {
    const newVideo = {
        id: videos.length + 1,
        title: req.body.title,
        url: req.body.url,
    };
    videos.push(newVideo);
    res.status(201).json(newVideo);
});

// Cập nhật video
router.put('/:id', (req, res) => {
    const video = videos.find(v => v.id === parseInt(req.params.id));
    if (!video) return res.status(404).send('Video not found');
    video.title = req.body.title;
    video.url = req.body.url;
    res.json(video);
});

// Xóa video
router.delete('/:id', (req, res) => {
    const videoIndex = videos.findIndex(v => v.id === parseInt(req.params.id));
    if (videoIndex === -1) return res.status(404).send('Video not found');
    videos.splice(videoIndex, 1);
    res.status(204).send();
});

module.exports = router;