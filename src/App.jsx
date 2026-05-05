import "./index.css";
import Canvas from "./Canvas";
import data from "./data";
import LocomotiveScroll from "locomotive-scroll";
import { useEffect, useState, useRef } from "react";
import gsap from "gsap";

function App() {
  const [showCanvas, setShowCanvas] = useState(false);
  const headingref = useRef(null);
  const growingSpan = useRef(null);
  const scrollRef = useRef(null);

  // ✅ Init Locomotive Scroll with cleanup
  useEffect(() => {
    scrollRef.current = new LocomotiveScroll();

    return () => {
      scrollRef.current?.destroy();
    };
  }, []);

  // ✅ Click animation logic (safe + clean)
  useEffect(() => {
    const headingElement = headingref.current;
    if (!headingElement) return;

    const handleClick = (e) => {
      setShowCanvas((prev) => {
        if (!prev) {
          // Start animation from click position
          gsap.set(growingSpan.current, {
            top: e.clientY,
            left: e.clientX,
          });

          // Background transition
          gsap.to("body", {
            color: "#000",
            backgroundColor: "#fd2c2a",
            duration: 1.2,
            ease: "power2.inOut",
          });

          // Expanding circle
          gsap.to(growingSpan.current, {
            scale: 1000,
            duration: 2,
            ease: "power2.inOut",
            onComplete: () => {
              gsap.set(growingSpan.current, {
                scale: 0,
                clearProps: "all",
              });
            },
          });
        } else {
          // Reset background
          gsap.to("body", {
            color: "#fff",
            backgroundColor: "#000",
            duration: 1.2,
            ease: "power2.inOut",
          });
        }

        return !prev;
      });
    };

    headingElement.addEventListener("click", handleClick);

    return () => {
      headingElement.removeEventListener("click", handleClick);
    };
  }, []);

  return (
    <>
      {/* ✅ Expanding circle */}
      <span
        ref={growingSpan}
        className="growing rounded-full fixed top-[-20] left-[-20px] w-5 h-5 block"
      ></span>

      <div className="w-full relative min-h-screen font-['Helvetica_Now_Display']">
        
        {/* ✅ Canvas Layer 1 */}
        <div
          style={{
            opacity: showCanvas ? 1 : 0,
            transition: "opacity 0.5s ease",
          }}
        >
          {data[0].map((canvasdets, index) => (
            <Canvas key={index} details={canvasdets} />
          ))}
        </div>

        {/* ✅ Main Hero Section */}
        <div className="w-full relative z-[1] h-screen">
          <nav className="w-full p-8 flex justify-between z-50">
            <div className="brand text-2xl font-md">
              thirtysixstudios
            </div>

            <div className="links flex gap-10">
              {[
                "What we do",
                "Who we are",
                "How we give back",
                "Talk to us",
              ].map((link, index) => (
                <a
                  key={index}
                  href={`#${link.toLowerCase()}`}
                  className="text-md hover:text-gray-300"
                >
                  {link}
                </a>
              ))}
            </div>
          </nav>

          <div className="textcontainer w-full px-[20%]">
            <div className="text w-[50%]">
              <h3 className="text-4xl leading-[1.2]">
                At Thirtysixstudio, we build immersive digital experiences for
                brands with a purpose.
              </h3>

              <p className="text-lg w-[80%] mt-10 font-normal">
                We are a team of designers, developers, and strategists who are
                passionate about creating digital experiences that are both
                beautiful and functional.
              </p>

              <p className="text-md mt-10">scroll</p>
            </div>
          </div>

          <div className="w-full absolute bottom-0 left-0">
            <h1
              ref={headingref}
              className="text-[13rem] font-normal tracking-tight leading-none pl-5 cursor-pointer"
            >
              Thirtysixstudios
            </h1>
          </div>
        </div>
      </div>

      {/* ✅ Second Section */}
      <div className="w-full relative h-screen mt-32 px-10">
        
        {/* Canvas Layer 2 */}
        <div
          style={{
            opacity: showCanvas ? 1 : 0,
            transition: "opacity 0.5s ease",
          }}
        >
          {data[1].map((canvasdets, index) => (
            <Canvas key={index} details={canvasdets} />
          ))}
        </div>

        <h1 className="text-8xl tracking-tighter">
          about the brand
        </h1>

        <p className="text-4xl leading-[1.8] w-[80%] mt-10 font-light">
          we are a team of designers, developers, and strategists who are
          passionate about creating digital experiences that are both beautiful
          and functional, we are a team of designers, developers, and
          strategists who are passionate about creating digital experiences that
          are both beautiful and functional.
        </p>

        <img
          className="w-[80%] mt-10"
          src="https://directus.funkhaus.io/assets/b3b5697d-95a0-4af5-ba59-b1d423411b1c?withoutEnlargement=true&fit=outside&width=1400&height=1400"
          alt="brand"
        />
      </div>
    </>
  );
}

export default App;