const { ImageKit } = require("@imagekit/nodejs");
const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;

if (!privateKey) {
    throw new Error("Missing ImageKit private key. Set IMAGEKIT_PRIVATE_KEY or IMAGE_PRIVATE_KEY in src/.env.");
}

const imagekit = new ImageKit({
    privateKey,
});

async function uploadFile(buffer) {
    console.log(buffer);

    const result = await imagekit.files.upload({
        file: buffer.toString("base64"),
        fileName: "image.jpg"
    });

    return result;
}

module.exports = uploadFile;