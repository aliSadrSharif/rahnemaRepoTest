import React, { useState } from "react";
import remove from "../../assets/Images/removeUploadedPhoto.svg";
import camera from "../../assets/Images/camera.svg";

const PhotoUploader = () => {
  const [images, setImages] = useState<{ url: string; file: File }[]>([]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;

    const newFiles = Array.from(e.target.files).map((file) => ({
      file,
      url: URL.createObjectURL(file),
    }));

    setImages((prev) => [...prev, ...newFiles]);

    e.target.value = "";
  };

  const removeImage = (index: number) => {
    setImages((prev) => {
      URL.revokeObjectURL(prev[index].url);
      return prev.filter((_, i) => i !== index);
    });
  };

  return (
    <div className="photo-uploader">
      <div className="grid grid-cols-3 gap-4 mt-4">
        <label className="relative w-28 h-28 rounded-full border border-[#ffa45a]/40 overflow-hidden hover:cursor-pointer grid place-items-center">
          {/* Camera icon as an actual <img> */}
          <img
            src={camera}
            alt="Add photo"
            className="w-10 h-10 pointer-events-none"
          />

          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageChange}
            className="absolute inset-0 opacity-0 cursor-pointer"
          />
        </label>

        {images.map((img, index) => (
          <div
            key={index}
            className="relative w-28 h-28 rounded overflow-hidden"
          >
            <img
              src={img.url}
              alt={`preview-${index}`}
              className="w-full h-full object-cover rounded-3xl"
            />
            <button
              type="button"
              onClick={() => removeImage(index)}
              className="absolute top-1 left-1 bg-white/80 rounded-full p-1 hover:bg-white"
            >
              <img src={remove} alt="remove" className="w-6 h-6" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PhotoUploader;
