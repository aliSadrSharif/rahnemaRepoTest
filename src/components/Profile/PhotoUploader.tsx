import React, { useState } from "react";

const PhotoUploader = () => {
  const [images, setImages] = useState([]);

  const handleImageChange = (e) => {
    setImages((file) => [...images, ...file]);
  };

  const removeImage = (index) => {
    
  };

  return (
    <div className="photo-uploader  ">
      <div className="hover:cursor-pointer bg-amber-400">
        <input type="file" accept="image/*" onChange={handleImageChange} />
      </div>
      <div className="preview-grid">
        {images.map((img, idx) => (
          <div key={idx} className="preview-item">
            <img src={img.url} alt={`preview-${idx}`} />
            <button onClick={() => removeImage(idx)}>Remove</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PhotoUploader;
