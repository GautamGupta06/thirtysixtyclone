import { useEffect, useRef, useState } from "react";
import canvasImages from "./canvasimages";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

function Canvas({ details }) {
  const { startIndex, numImages, duration, size, top, left, zIndex } = details;

  const [index, setIndex] = useState(startIndex);
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);

  // ✅ Preload images once
  useEffect(() => {
    imagesRef.current = canvasImages.map((src) => {
      const img = new Image();
      img.src = src;
      return img;
    });
  }, []);

  // ✅ GSAP animation (runs once + cleaned up)
  useGSAP(() => {
    let obj = { value: startIndex };

    const tween = gsap.to(obj, {
      value: startIndex + numImages - 1,
      duration: duration,
      repeat: -1,
      ease: "linear",
      onUpdate: () => {
        setIndex(Math.round(obj.value));
      },
    });

    gsap.from(canvasRef.current, {
      opacity: 0,
      duration: 1,
      ease: "power2.inOut",
    });

    return () => {
      tween.kill(); // cleanup
    };
  }, []);

  // ✅ Draw image on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const scale = window.devicePixelRatio;

    const img =
      imagesRef.current[index % imagesRef.current.length];

    if (!img) return;

    if (img.complete) {
      drawImage();
    } else {
      img.onload = drawImage;
    }

    function drawImage() {
      // Set proper resolution
      canvas.width = canvas.offsetWidth * scale;
      canvas.height = canvas.offsetHeight * scale;

      // Reset transform before scaling
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(scale, scale);

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.drawImage(
        img,
        0,
        0,
        canvas.offsetWidth,
        canvas.offsetHeight
      );
    }
  }, [index]);

  return (
    <canvas
      data-scroll
      data-scroll-speed={Math.random().toFixed(1)}
      ref={canvasRef}
      className="absolute"
      style={{
        width: `${size * 1.8}px`,
        height: `${size * 1.8}px`,
        top: `${top}%`,
        left: `${left}%`,
        zIndex: zIndex,
      }}
    />
  );
}

export default Canvas;