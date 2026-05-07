function ImageCard({ image }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-lg hover:scale-[1.02] transition duration-300 shadow-xl">
      <img
        src={image.imageUrl}
        alt={image.title}
        className="w-full h-72 object-cover"
      />

      <div className="p-5 text-white">
        <h3 className="text-2xl font-bold">
          {image.title}
        </h3>

        <p className="text-slate-300 mt-2">
          {image.caption}
        </p>

        <div className="flex items-center justify-between mt-5">
          <button className="bg-pink-500 hover:bg-pink-600 transition px-5 py-2 rounded-xl">
            ❤️ Like
          </button>

          <button className="bg-blue-600 hover:bg-blue-700 transition px-5 py-2 rounded-xl">
            💬 Comment
          </button>
        </div>
      </div>
    </div>
  );
}

export default ImageCard;