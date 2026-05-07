import { useEffect, useState } from "react";

import { getImages } from "../api/imageApi";

import ImageCard from "../components/ImageCard";

function ConsumerDashboard() {
  const [images, setImages] = useState([]);

  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    const res = await getImages();

    setImages(res.data);
  };

  return (
    <div>
      <h1>Consumer Dashboard</h1>

      {images.map((image) => (
        <ImageCard
          key={image._id}
          image={image}
        />
      ))}
    </div>
  );
}

export default ConsumerDashboard;