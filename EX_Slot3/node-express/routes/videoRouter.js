const express = require("express");
const router = express.Router();
const videos = require("../videos");

// GET all videos
router.get("/", (req, res, next) => {
  try {
    res.json(videos);
  } catch (err) {
    next(err);
  }
});

// GET video by ID
router.get("/:id", (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const video = videos.find((v) => v.id === id);
    if (!video) {
      return res.status(404).json({ error: "Video not found" });
    }
    res.json(video);
  } catch (err) {
    next(err);
  }
});

// POST new video
router.post("/", (req, res, next) => {
  try {
    const newVideo = req.body;
    newVideo.id = videos.length + 1;
    videos.push(newVideo);
    res.status(201).json(newVideo);
  } catch (err) {
    next(err);
  }
});

// PUT update video
router.put("/:id", (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const index = videos.findIndex((v) => v.id === id);
    if (index === -1) {
      return res.status(404).json({ error: "Video not found" });
    }
    videos[index] = { ...videos[index], ...req.body };
    res.json(videos[index]);
  } catch (err) {
    next(err);
  }
});

// DELETE video
router.delete("/:id", (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const index = videos.findIndex((v) => v.id === id);
    if (index === -1) {
      return res.status(404).json({ error: "Video not found" });
    }
    videos.splice(index, 1);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

module.exports = router;
