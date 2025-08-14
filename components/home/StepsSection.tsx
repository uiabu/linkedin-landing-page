import React from "react";
import Image from "next/image";

const StepsSection = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:p-10">
        {/* STEP 1 */}
        <div>
          <h4 className="text-sm font-semibold text-gray-500 mb-2">STEP 1</h4>
          <div className="bg-white rounded-xl shadow-md p-6 lg:p-10 text-center border border-gray-200">
            <h3 className="text-2xl font-medium mb-4">
              FREE Download "The $100K Personal Brand" Ebook
            </h3>
            <div className="mb-4 flex justify-center">
              <Image
                src="/images/step-1.png"
                alt="Ebook Cover"
                width={380}
                height={285}
                className="rounded-lg object-contain"
              />
            </div>
            <hr className="my-4 border-t border-gray-300" />
            <a
              href="https://example.com/download-ebook"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#FE641A] text-white px-8  py-3  text-base font-semibold rounded-full transition-all duration-300 transform hover:scale-105"
            >
              Free Download
            </a>
          </div>
        </div>

        {/* STEP 2 */}
        <div>
          <h4 className="text-sm font-semibold text-gray-500 mb-2">STEP 2</h4>
          <div className="bg-white rounded-xl shadow-md p-6 lg:p-10 text-center border border-gray-200">
            <h3 className="text-2xl font-medium mb-4">
              Join Our Facebook Group
              <span></span>
            </h3>
            <div className="mb-4 flex justify-center">
              <Image
                src="/images/step-2.png"
                alt="Ebook Cover"
                width={380}
                height={285}
                className="rounded-lg object-contain"
              />
            </div>
            <hr className="my-4 border-t border-gray-300" />
            <a
              href="https://facebook.com/bayshorecommunication"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#FE641A] text-white px-8  py-3  text-base font-semibold rounded-full transition-all duration-300 transform hover:scale-105"
            >
              Join Now
            </a>
          </div>
        </div>

        {/* STEP 3 */}
        <div>
          <h4 className="text-sm font-semibold text-gray-500 mb-2">STEP 3</h4>
          <div className="bg-white rounded-xl shadow-md p-6 lg:p-10 text-center border border-gray-200">
            <h3 className="text-2xl font-medium mb-4">
              Bayshore Communication Services
            </h3>
            <div className="mb-4 flex justify-center">
              <Image
                src="/images/step-3.png"
                alt="Ebook Cover"
                width={380}
                height={285}
                className="rounded-lg object-contain"
              />
            </div>
            <hr className="my-4 border-t border-gray-300" />
            <a
              href="https://example.com/services"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#FE641A] text-white px-8  py-3  text-base font-semibold rounded-full transition-all duration-300 transform hover:scale-105"
            >
              Visit Our Services
            </a>
          </div>
        </div>

        {/* STEP 4 */}
        <div>
          <h4 className="text-sm font-semibold text-gray-500 mb-2">STEP 4</h4>
          <div className="bg-white rounded-xl shadow-md p-6 lg:p-10 text-center border border-gray-200">
            <h3 className="text-2xl font-medium mb-4">Book your appointment</h3>
            <div className="mb-4 flex justify-center">
              <Image
                src="/images/step-4.png"
                alt="Ebook Cover"
                width={380}
                height={285}
                className="rounded-lg object-contain"
              />
            </div>
            <hr className="my-4 border-t border-gray-300" />
            <a
              href="https://example.com/book-appointment"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#FE641A] text-white px-8  py-3  text-base font-semibold rounded-full transition-all duration-300 transform hover:scale-105"
            >
              Book Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StepsSection;
