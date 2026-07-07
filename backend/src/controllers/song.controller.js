const songModel = require('../models/song.model');
const id3 = require('node-id3');
const uploadFile = require('../services/storage.service');

async function songUpload(req,res){
    console.log(req.file);
    const {mood} = req.body

    const songBuffer = req.file.buffer
    const tags = id3.read(songBuffer)
    console.log(tags)

    console.log("req.file =", req.file);

    // const songFile = await uploadFile({
    //     buffer:songBuffer,
    //     fileName:tags.title + ".mp3",
    //     folder:"/cohort-2/moodify/songs"
    // })

    // const posterFile = await uploadFile({
    //     buffer:tags.image.imageBuffer,
    //     fileName : tags.title + ".jpeg",
    //     folder:"/cohort-2/moodify/posters"
    // })
    const [songFile, posterFile] = await Promise.all([
        uploadFile({
            buffer: songBuffer,
            fileName: tags.title + ".mp3",
            folder: "/cohort-2/moodify/songs"
        }),
        uploadFile({
            buffer: tags.image.imageBuffer,
            fileName: tags.title + ".jpeg",
            folder: "/cohort-2/moodify/posters"
        })
    ]);

    const song = await songModel.create({
        title : tags.title,
        url : songFile.url,
        posterUrl : posterFile.url,
        mood
    })

    res.status(201).json({
        message:"song created successfully",
        song
    })
}

async function getSong(req, res) {
    const { mood } = req.query;

    const songs = await songModel.find({ mood });

    if (songs.length === 0) {
        return res.status(404).json({
            message: "No song found",
        });
    }

    const randomIndex = Math.floor(Math.random() * songs.length);

    const randomSong = songs[randomIndex];

    res.status(200).json({
        message: "song fetched successfully",
        song: randomSong,
    });
}

// For randomized song selection.

// async function getSong(req, res) {
//     const mood = req.query.mood;

//     const song = await Song.aggregate([
//         { $match: { mood } },
//         { $sample: { size: 1 } },
//     ]);

//     if (song.length === 0) {
//         return res.status(404).json({
//             message: "No song found",
//         });
//     }

//     res.json({
//         message: "song fetched successfully",
//         song
//     });
// }

module.exports = {
    songUpload,
    getSong
}