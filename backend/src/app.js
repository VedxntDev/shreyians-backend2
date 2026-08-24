const express = require('express');
const multer = require('multer');

const uploadFile = require("./services/storage.service");
const postModel = require("./models/post.model");
const app = express();
const cors = require("cors");
app.use(cors())
app.use(express.json());
const upload = multer({ storage: multer.memoryStorage() });

app.post('/create-post', upload.single("image"), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'Image file is required' });
        }

        console.log(req.body);
        console.log(req.file);

        const result = await uploadFile(req.file.buffer);
        const post = await postModel.create({
            image: result.url,
            caption: req.body.caption
        });

        return res.status(201).json({
            message: 'Post created',
            post
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: 'Post creation failed',
            error: error.message
        });
    }
});

app.get("/posts", async (req, res) => {
    const posts = await postModel.find()
    return res.status(201).json({
        message: "posts fetch hogye lalal",
        posts
    })
})

module.exports = app