"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function FormPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    email: "",
    phone: "",
    subject: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [redirectCountdown, setRedirectCountdown] = useState(2);
  const router = useRouter();

  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (showSuccessModal) {
      timer = setInterval(() => {
        setRedirectCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            router.push("/home");
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [showSuccessModal, router]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission with dummy data
    console.log("Form submitted with data:", formData);

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    try {
      // Simulate successful submission
      console.log("Email sent successfully!");
      setShowSuccessModal(true);
      setRedirectCountdown(2);
    } catch (error) {
      console.error("Error sending email:", error);
      alert("There was an error submitting the form. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleModalClose = () => {
    setShowSuccessModal(false);
    router.push("/main");
  };

  return (
    <div
      className="min-h-screen bg-black text-white relative overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: "url('/images/hero-bg-img.jpg')" }}
    >
      <div className="container mx-auto">
        <div className="flex flex-col items-center justify-center min-h-screen gap-6">
          <Image src="/images/logo.png" alt="logo" width={360} height={70} />
          <h1 className="text-7xl md:text-6xl font-bold text-center max-w-5xl !leading-snug">
            Law Firm
            <span
              className="py-2 px-4 bg-[#FE641A] mx-3"
              style={{ textShadow: "2px 4px 9px rgba(0,0,0,0.70)" }}
            >
              Owners
            </span>
            & Legal Professionals
          </h1>

          <div className="px-14 py-10 border border-white rounded-lg">
            <h3 className="text-2xl font-semibold mb-6 text-center max-w-4xl">
              Enter your info below to install a $100K Personal Brand Business
              Model INSTANTLY…​
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required
                  className="bg-[#F4F4F4] text-black placeholder-gray-600 border-0 h-14 text-lg"
                />
                <Input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="bg-[#F4F4F4] text-black placeholder-gray-600 border-0 h-14 text-lg"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="bg-[#F4F4F4] text-black placeholder-gray-600 border-0 h-14 text-lg"
                />
                <Input
                  type="text"
                  name="subject"
                  placeholder="Your Subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="bg-[#F4F4F4] text-black placeholder-gray-600 border-0 h-14 text-lg"
                />
              </div>

              <div className="text-center pt-6">
                <Button
                  type="submit"
                  className="bg-[#FE641A] text-white px-8 py-3 text-base font-semibold rounded-full transition-all duration-300 transform hover:scale-105 hover:bg-[#FE641A]/90"
                >
                  {isSubmitting ? "Submitting..." : "Watch It Free Now"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      <Dialog open={showSuccessModal} onOpenChange={handleModalClose}>
        <DialogContent className="sm:max-w-[425px] bg-black text-white border border-[#FE641A]">
          <DialogHeader>
            <DialogTitle className="text-2xl text-center text-[#FE641A]">
              Success!
            </DialogTitle>
          </DialogHeader>
          <div className="py-4 text-center">
            <p className="text-lg">Form submitted successfully!</p>
            <div className="mt-4 flex flex-col items-center">
              <div className="w-12 h-12 border-4 border-[#FE641A] border-t-transparent rounded-full animate-spin mb-4"></div>
              <p className="mt-2">
                Redirecting in {redirectCountdown} seconds...
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
