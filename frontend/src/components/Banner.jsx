import React from "react";

const Banner = () => {
  const images = [
    "https://dukaan.b-cdn.net/600x600/webp/5885408/21b71ee3-2baa-4293-8e8b-33140c85b024/1651992920320-6084da33-883f-4fba-886c-91e358a46625.jpeg",
    "https://dukaan.b-cdn.net/600x600/webp/5885408/21b71ee3-2baa-4293-8e8b-33140c85b024/1645359885952-f9c6672e-2234-4c01-a873-bf0f1c0ff7ff.jpeg",
    "https://dukaan.b-cdn.net/600x600/webp/5885408/21b71ee3-2baa-4293-8e8b-33140c85b024/1646234575562-39e32617-a344-4c70-a39a-713c04197277.jpeg"
  ];

  return (
    <div className="max-w-6xl mx-auto px-3 my-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {images.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`Banner ${index + 1}`}
            className="w-full rounded-lg shadow-md object-contain"
          />
        ))}
      </div>
    </div>
  );
};

export default Banner;
