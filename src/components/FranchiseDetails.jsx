import { useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import coca_cola_img from "../assets/cola.png";
import mountain_img from "../assets/mountain.png";


const images = [coca_cola_img, mountain_img, coca_cola_img];

const FranchiseDetails = () => {
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="sm:p-6 lg:p-8 max-w-5xl mx-auto">

      {/* ✅ Carousel Image Section */}
      <div className="relative w-full overflow-hidden md:rounded-md  mb-4 sm:mb-6">
        <img
          src={images[current]}
          alt="Franchise"
          className="w-full h-48 sm:h-56 md:rounded-md object-fill h-48 w-96 mb-4 sm:mb-6"
        />

        {/* Left Arrow */}
        <button
          onClick={prevSlide}
          className="absolute left-3 top-[15%] -translate-y-1/2 bg-white/70 hover:bg-white p-2 rounded-full shadow"
        >
          <FiChevronLeft size={20} />
        </button>

        {/* Right Arrow */}
        <button
          onClick={nextSlide}
          className="absolute right-3 top-[15%] -translate-y-1/2 bg-white/70 hover:bg-white p-2 rounded-full shadow"
        >
          <FiChevronRight size={20} />
        </button>

        {/* Dots */}
        <div className="absolute bottom-[15%] right-[50%] flex gap-2">
          {images.map((_, index) => (
            <span
              key={index}
              className={`w-3.5 h-3.5 rounded-full ${
                current === index ? "bg-white" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Franchisee name and Chat button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4 sm:mb-6 p-2 sm:p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gray-800 rounded-full flex items-center justify-center">
              <span className="text-lg font-semibold text-white">T</span>
            </div>
            <p className="font-medium text-gray-800 text-sm">Tom Jose</p>
          </div>

          <button className="bg-black text-white px-4 py-2 rounded-full text-sm hover:bg-gray-800">
            Chat / Contact
          </button>
        </div>
      </div>

      {/* Description Card */}
      <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 mb-4 sm:mb-6">
        <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lobortis cras
          placerat diam ipsum ut. Nisi vel adipiscing massa bibendum diam.
          Suspendisse mattis dui maecenas duis mattis.
        </p>
      </div>

      {/* Contact Info Card */}
      <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
        <h4 className="text-md sm:text-lg font-semibold mb-3 text-gray-800">
          Contact Info
        </h4>
        <p className="text-sm sm:text-base text-gray-700">
          Address: KK Building, Ernakulam
        </p>
        <p className="text-sm sm:text-base text-gray-700">Pin: 2255</p>
        <p className="text-sm sm:text-base text-gray-700">
          Email:{" "}
          <a href="mailto:acr@email.com" className="text-blue-600 break-all">
            acr@email.com
          </a>
        </p>
        <p className="text-sm sm:text-base text-gray-700">
          Phone:{" "}
          <a href="tel:8528525558" className="text-blue-600">
            8528525558
          </a>
        </p>
      </div>
    </div>
  );
};

export default FranchiseDetails;
