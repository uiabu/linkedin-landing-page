import Image from "next/image";
import React from "react";
import { Button } from "../ui/button";

const HeroSection = () => {
  return (
    <div
      className="h-fit w-full text-white relative overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/images/hero-bg-img.jpg')" }}
    >
      <div className="container mx-auto h-full flex items-center justify-center py-10 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center gap-6 w-full">
          <Image
            src="/images/logo.png"
            alt="logo"
            width={300}
            height={50}
            className="w-auto h-auto max-w-[300px]"
          />
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-medium leading-tight max-w-5xl px-4">
            Learn How You Can Fill Your Pipeline With
            <span className="text-[#FE641A] font-bold px-2">
              100+ Qualified Appointments
            </span>
            Every Single Month.
            <span className="text-[#FE641A] font-bold px-2">Guaranteed</span>
          </h1>
          <div className="w-full max-w-4xl aspect-video rounded-3xl overflow-hidden">
            <iframe
              src="https://www.youtube.com/embed/Zoyqx6B6v1o?si=8Dgos67WSxV-j6s-"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title="Devit Carter"
              loading="lazy"
              className="w-full h-full"
            ></iframe>
          </div>
          <div className="text-center mt-4">
            <button className="inline-block bg-[#FE641A] text-white px-8  py-3  text-base font-semibold rounded-full transition-all duration-300 transform hover:scale-105">
              I want To Start Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
