"use client";

import { useState } from "react";
import { Hero } from "@/components/sections/Hero";
import { Treatments } from "@/components/sections/Treatments";
import { Location } from "@/components/sections/Location";
import { Footer } from "@/components/sections/Footer";
import { VoiceBooking } from "@/components/VoiceBooking";

export default function Home() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <main className="min-h-screen">
      <Hero onBookingClick={() => setBookingOpen(true)} />
      <Treatments />
      <Location />
      <Footer />

      <VoiceBooking open={bookingOpen} onOpenChange={setBookingOpen} />
    </main>
  );
}
