"use client";

const images = [
  "/images/goa.png",
  "/images/manali.png",
  "/images/kerala.png",
];

export default function GalleryPage() {
  return (
    <div className="p-10 space-y-6">

      <h1 className="text-3xl font-bold">Travel Gallery 📸</h1>

      <div className="grid md:grid-cols-3 gap-4">
        {images.map((img, i) => (
          <img key={i} src={img} className="rounded-xl h-48 w-full object-cover" />
        ))}
      </div>

    </div>
  );
}   