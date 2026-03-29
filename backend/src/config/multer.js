const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("./cloudinary");

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "civiceye",
    allowed_formats: ["jpg", "png", "jpeg"]
  }
});

const upload = multer({ storage });
console.log("Multer loaded");

module.exports = upload;