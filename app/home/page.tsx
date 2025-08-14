"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import HeroSection from "@/components/home/HeroSection";
import StepsSection from "@/components/home/StepsSection";
import CallToAction from "@/components/home/CallToAction";

export default function MainPage() {
  return (
    <div>
      <HeroSection />
      <StepsSection />
      <CallToAction />
    </div>
  );
}
