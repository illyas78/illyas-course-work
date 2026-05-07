import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/images",
});

export const uploadImage = (data) =>
  API.post("/upload", data);

export const getImages = () =>
  API.get("/");

export const likeImage = (id) =>
  API.post(`/${id}/like`);

export const commentImage = (id, data) =>
  API.post(`/${id}/comment`, data);