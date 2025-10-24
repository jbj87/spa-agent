"use client";

import { Button } from "@/components/ui/button";
import { Mic } from "lucide-react";

interface HeroProps {
  onBookingClick: () => void;
}

export function Hero({ onBookingClick }: HeroProps) {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center bg-gradient-to-b from-emerald-50 to-white px-4">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-gray-900">
          Find Your Balance at{" "}
          <span className="text-emerald-600">Kua Body</span>
        </h1>

        <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
          Experience tranquility and rejuvenation with our expert massage
          therapies in Pleasanton, CA
        </p>

        <Button
          size="lg"
          onClick={onBookingClick}
          className="text-lg px-8 py-6 h-auto"
        >
          <Mic className="mr-2 h-5 w-5" />
          Book with Voice
        </Button>

        <p className="text-sm text-gray-500">
          Or call us at <a href="tel:9255550123" className="text-emerald-600 hover:underline">(925) 555-0123</a>
        </p>
      </div>
    </section>
  );
}
