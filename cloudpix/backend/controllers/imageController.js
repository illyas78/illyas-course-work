import Image from "../models/Image.js";

export const uploadImage = async (req, res) => {
  try {
    const { title, caption } = req.body;

    const image = await Image.create({
      title,
      caption,

      imageUrl: `http://localhost:5000/uploads/${req.file.filename}`,
    });

    res.status(201).json(image);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getImages = async (req, res) => {
  try {
    const images = await Image.find().sort({
      createdAt: -1,
    });

    res.json(images);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const addComment = async (req, res) => {
  try {
    const image = await Image.findById(req.params.id);

    image.comments.push(req.body);

    await image.save();

    res.json(image);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const likeImage = async (req, res) => {
  try {
    const image = await Image.findById(req.params.id);

    image.likes += 1;

    await image.save();

    res.json(image);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};