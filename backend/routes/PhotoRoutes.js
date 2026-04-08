const express = require("express");
const router = express.Router();

// Controller

// middlewares
const { photoInsertValidation, photoUpdateValidation, commentValidation } = require("../middlewares/photoValidations");
const validate = require("../middlewares/handleValidations");
const authGuard = require("../middlewares/authGuard");
const { insertPhoto, deletePhoto, getAllPhotos, getUserPhotos, getPhotoById, updatephoto, likePhoto, commentPhoto, searchPhotos } = require("../controllers/PhotoController");
const { imageUpload } = require("../middlewares/imageUpload");

// Routes
router.post("/", authGuard, imageUpload.single("image"), photoInsertValidation(), validate, insertPhoto);
router.delete("/:id", authGuard, deletePhoto);
router.get("/", authGuard, getAllPhotos);
router.get("/user/:id", authGuard, getUserPhotos);

router.get("/search", authGuard, searchPhotos);
router.get("/:id", authGuard, getPhotoById);
router.put("/:id", authGuard, photoUpdateValidation(), validate, updatephoto);
router.put("/like/:id", authGuard, likePhoto)
router.put("/comment/:id", authGuard, commentValidation(), validate, commentPhoto)

module.exports = router;