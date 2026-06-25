const express = require('express');
const upload = require('../middlewares/song.middleware');
const songController = require('../controllers/song.controller');

const songRouter = express();

songRouter.post("/",upload.single('song'),songController.songUpload)
songRouter.get("/", songController.getSong)

module.exports = songRouter