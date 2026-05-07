import { useState } from "react";

import { uploadImage } from "../api/imageApi";

import { toast } from "react-toastify";

function UploadForm() {
  const [title, setTitle] = useState("");

  const [caption, setCaption] = useState("");

  const [image, setImage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("title", title);

    formData.append("caption", caption);

    formData.append("image", image);

    try {
      await uploadImage(formData);

      toast.success("Image uploaded");

      setTitle("");
      setCaption("");
      setImage(null);
    } catch (error) {
      toast.error("Upload failed");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
      />

      <input
        type="text"
        placeholder="Caption"
        value={caption}
        onChange={(e) =>
          setCaption(e.target.value)
        }
      />

      <input
        type="file"
        onChange={(e) =>
          setImage(e.target.files[0])
        }
      />

      <button type="submit">
        Upload
      </button>
    </form>
  );
}

export default UploadForm;