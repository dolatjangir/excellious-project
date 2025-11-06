"use client";
import { useEffect, useRef, useState } from "react";

export default function Second() {
  const [state, setState] = useState(0);

  const scrollbar = [
    {
      h2: "Own Your Most Important Asset",
      p: "As any channel for both transactions and acquisition it’s critical for you to have ownership of your brand on Amazon...,button",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9Ff4Ri2pW3NFdwGRyIfJkChT8pvcuIwzOOA&s",
    },
    {
      h2: "Build Your Online Presence",
      p: "Your brand identity on Amazon should mirror your business excellence across channels. Consistency is key for recognition.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4sPdpZDPx7O0gY-5dY8mPBoVGR2xISzmgPw&s",
    },
    {
      h2: "Grow With Smart Strategies",
      p: "We optimize listings and campaigns for peak performance—delivering steady traffic and higher conversions for your brand.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzSxMKo0iVZlHqI2uF6t6ULvQx6v8ml-EIdw&s",
    },
  ];

  const containerRef = useRef<HTMLDivElement | null>(null);

  const Nextimg = () => {
    const container = containerRef.current;
    if (!container) return;

    if (state < scrollbar.length - 1) {
      const nextitem = state + 1;
      setState(nextitem);
      const nextChild = container.children[nextitem] as HTMLElement;
      container.scrollTo({
        left: nextChild.offsetLeft,
        behavior: "smooth",
      });
    } else {
      setState(0);
      const firstChild = container.children[0] as HTMLElement;
      setTimeout(() => {
        container.scrollTo({
          left: firstChild.offsetLeft,
          behavior: "smooth",
        });
      }, 400);
    }
  };

  const previmg = () => {
    const container = containerRef.current;
    if (!container) return;

    if (state > 0) {
      const previtem = state - 1;
      setState(previtem);
      const prevChild = container.children[previtem] as HTMLElement;
      container.scrollTo({
        left: prevChild.offsetLeft,
        behavior: "smooth",
      });
    } else {
      const lastIndex = scrollbar.length - 1;
      setState(lastIndex);
      const lastChild = container.children[lastIndex] as HTMLElement;
      setTimeout(() => {
        container.scrollTo({
          left: lastChild.offsetLeft,
          behavior: "smooth",
        });
      }, 400);
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      Nextimg();
    }, 4000);
    return () => clearInterval(timer);
  }, [state]);
    useEffect(() => {
    setTimeout(() => setState(0), 100);
  }, []);

  return (
    <div className="bg-[#0e0b2c] text-white font-sans py-10 px-4 sm:px-6 lg:px-10">
      {/* Top Section */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8 text-center sm:text-left">
        <h3 className="text-lg sm:text-xl md:text-2xl text-gray-300">
          Experts In Amazon Since 2015
        </h3>
        <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-2xl text-sm sm:text-base md:text-lg transition-all">
          Request a Project
        </button>
      </div>

      {/* Middle Section */}
      <section className="bg-gradient-to-t from-[#3c366e] to-[#1a1750] rounded-2xl py-10 px-4 sm:px-6 md:px-8 lg:px-10 mx-auto w-full max-w-[1400px]">
        <div
          ref={containerRef}
          className="w-full flex overflow-x-auto overflow-y-hidden gap-2 scrollbar-hide scroll-smooth snap-x snap-mandatory"
        >
          {scrollbar.map((scroll, i) => (
            <div
              key={i}
              className="flex flex-col-reverse lg:flex-row items-center justify-center lg:justify-between xl:justify-around gap-y-10 lg:gap-x-10 min-w-full snap-start"
            >
              {/* Text Section */}
              <div className="flex flex-col items-center lg:items-start max-w-full lg:max-w-[450px] px-4 sm:px-6">
                <h2 className="text-lg sm:text-xl md:text-2xl font-semibold mb-4 text-center lg:text-left">
                  {scroll.h2}
                </h2>
                <p className="text-gray-400 mb-6 text-sm sm:text-base text-center lg:text-left leading-relaxed">
                  {scroll.p}
                  <br />
                  {scroll.p}
                </p>

                {/* Scrollbar Indicator */}
                <div className="flex items-center gap-3 w-full pt-[60px] justify-center lg:justify-start flex-wrap">
                  {Array.from({ length: scrollbar.length }).map((_, index) => (
                    <span
                      key={index}
                      className="flex-1 h-[3px] rounded-full overflow-hidden bg-gray-700 relative max-w-[80px] sm:max-w-[120px]"
                    >
                      <span
                        className={`absolute left-0 top-0 h-full bg-white transition-all ease-linear ${
                          index === state
                            ? "w-full duration-[4000ms]"
                            : index < state
                            ? "w-full duration-[0ms]"
                            : "w-0 duration-[0ms]"
                        }`}
                      ></span>
                    </span>
                  ))}
                  {/* Buttons */}
                  <button
                    onClick={previmg}
                    className="border border-gray-400 px-2 py-1 rounded-full hover:bg-gray-600 transition-all"
                  >
                    <i className="fa-solid fa-arrow-left text-xs"></i>
                  </button>
                  <button
                    onClick={Nextimg}
                    className="border border-gray-400 px-2 py-1 rounded-full hover:bg-gray-600 transition-all"
                  >
                    <i className="fa-solid fa-arrow-right text-xs"></i>
                  </button>
                </div>
              </div>

              {/* Image Section */}
              <div className="flex-1 flex justify-center items-center px-4 sm:px-6">
                <div className="bg-[#201b5b] rounded-xl flex justify-center items-center overflow-hidden shadow-lg w-full max-w-[400px]">
                  <img
                    src={scroll.image}
                    alt="slide"
                    className="w-full h-auto object-contain max-h-[300px] sm:max-h-[350px] md:max-h-[400px]"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
