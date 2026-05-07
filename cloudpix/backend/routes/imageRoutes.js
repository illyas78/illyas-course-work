import express from "express";

import upload from "../middleware/uploadMiddleware.js";

import {
  uploadImage,
  getImages,
  addComment,
  likeImage,
} from "../controllers/imageController.js";

const router = express.Router();

router.post(
  "/upload",
  upload.single("image"),
  uploadImage
);

router.get("/", getImages);

router.post("/:id/comment", addComment);

router.post("/:id/like", likeImage);

export default router;