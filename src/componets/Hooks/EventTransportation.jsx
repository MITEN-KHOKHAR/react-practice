import React, { useEffect, useState } from "react";

export default function EventTransportation() {
  const images = [
    "/image/Event_Transportation_Hero_img.avif",
    "/image/Event_Transportation_Hero_img2.avif",
  ];

  // add first image again at end
  const slides = [...images, images[0]];

  const [index, setIndex] = useState(0);
  const [transition, setTransition] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => prev + 1);
      setTransition(true);
    }, 3000); // 2 seconds per image

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // when reaching fake last slide
    if (index === images.length) {
      setTimeout(() => {
        setTransition(false); // disable animation
        setIndex(0);          // jump to first
      }, 1000); // match transition duration
    }
  }, [index, images.length]);

  return (
    <section className="relative w-full overflow-hidden">
      <div className="relative h-[300px] overflow-hidden">
        <div
          className="flex"
          style={{
            transform: `translateX(-${index * 100}%)`,
            transition: transition ? "transform 1s ease-in-out" : "none",
          }}
        >
          {slides.map((img, i) => (
            <img
              key={i}
              src={img}
              className="w-full h-[300px] object-cover flex-shrink-0"
              alt=""
            />
          ))}
        </div>
      </div>
    </section>
  );
}
