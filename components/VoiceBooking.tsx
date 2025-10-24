"use client";

import { useState, useEffect, useRef } from "react";
import Vapi from "@vapi-ai/web";
import { Mic, MicOff, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookingPayload } from "@/lib/types";

interface VoiceBookingProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function VoiceBooking({ open, onOpenChange }: VoiceBookingProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [bookingData, setBookingData] = useState<Partial<BookingPayload>>({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmationLink, setConfirmationLink] = useState("");
  const vapiRef = useRef<Vapi | null>(null);

  useEffect(() => {
    // Initialize Vapi
    if (typeof window !== "undefined") {
      vapiRef.current = new Vapi(
        process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY || ""
      );

      // Listen for messages from Vapi
      vapiRef.current.on("message", (message: any) => {
        console.log("Vapi message:", message);

        // Handle transcript updates
        if (message.type === "transcript" && message.transcriptType === "final") {
          setTranscript((prev) => prev + " " + message.transcript);
          extractBookingInfo(message.transcript);
        }

        // Handle function calls from Vapi assistant
        if (message.type === "function-call") {
          console.log("Function call received:", message.functionCall);

          // If your Vapi assistant calls a function with booking data
          if (message.functionCall?.name === "createBooking") {
            const params = message.functionCall.parameters;
            setBookingData({
              clientName: params.clientName || "",
              clientEmail: params.clientEmail || "",
              clientPhone: params.clientPhone || "",
              treatment: params.treatment || "",
              date: params.date || "",
              time: params.time || "",
              notes: params.notes || "",
            });
          }
        }
      });

      // Listen for call status
      vapiRef.current.on("call-start", () => {
        console.log("Call started");
        setIsRecording(true);
      });

      vapiRef.current.on("call-end", () => {
        console.log("Call ended");
        setIsRecording(false);
      });

      vapiRef.current.on("speech-start", () => {
        console.log("User started speaking");
      });

      vapiRef.current.on("speech-end", () => {
        console.log("User stopped speaking");
      });

      vapiRef.current.on("error", (error: any) => {
        console.error("Vapi error:", error);
        setIsRecording(false);
      });
    }

    return () => {
      if (vapiRef.current) {
        vapiRef.current.stop();
      }
    };
  }, []);

  const extractBookingInfo = (text: string) => {
    // Basic extraction logic - in production, this would be handled by Vapi assistant
    // The assistant should be configured to extract and structure this data
    const lowerText = text.toLowerCase();

    // This is a simplified example - Vapi assistant should handle the actual extraction
    setBookingData((prev) => {
      const updated = { ...prev };

      // Extract name
      const nameMatch = text.match(/my name is ([a-z\s]+)/i);
      if (nameMatch) updated.clientName = nameMatch[1].trim();

      // Extract email
      const emailMatch = text.match(/[\w.-]+@[\w.-]+\.\w+/i);
      if (emailMatch) updated.clientEmail = emailMatch[0];

      // Extract phone
      const phoneMatch = text.match(/\d{3}[-.\s]?\d{3}[-.\s]?\d{4}/);
      if (phoneMatch) updated.clientPhone = phoneMatch[0];

      return updated;
    });
  };

  const handleToggleRecording = async () => {
    if (!vapiRef.current) return;

    if (isRecording) {
      vapiRef.current.stop();
      setIsRecording(false);
    } else {
      try {
        await vapiRef.current.start(
          process.env.NEXT_PUBLIC_VAPI_ASSISTANT_ID || ""
        );
      } catch (error) {
        console.error("Failed to start recording:", error);
      }
    }
  };

  const handleSubmitBooking = async () => {
    if (!bookingData.clientName || !bookingData.clientEmail) {
      alert("Please complete your booking details");
      return;
    }

    setIsProcessing(true);
    try {
      const response = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData),
      });

      const result = await response.json();

      if (result.success) {
        setConfirmationLink(result.eventLink || "");
        // Reset state after successful booking
        setTimeout(() => {
          onOpenChange(false);
          resetState();
        }, 3000);
      } else {
        alert("Failed to create booking: " + result.error);
      }
    } catch (error) {
      console.error("Booking error:", error);
      alert("Failed to create booking");
    } finally {
      setIsProcessing(false);
    }
  };

  const resetState = () => {
    setTranscript("");
    setBookingData({});
    setConfirmationLink("");
    setIsRecording(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Book with Voice</DialogTitle>
          <DialogDescription>
            Your voice will be used to book your appointment
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col items-center space-y-6 py-4">
          {/* Mic Button */}
          <Button
            size="icon"
            variant={isRecording ? "destructive" : "default"}
            className="h-24 w-24 rounded-full"
            onClick={handleToggleRecording}
            disabled={isProcessing}
          >
            {isRecording ? (
              <MicOff className="h-12 w-12 animate-pulse" />
            ) : (
              <Mic className="h-12 w-12" />
            )}
          </Button>

          <p className="text-sm text-muted-foreground">
            {isRecording
              ? "Listening... Click to stop"
              : "Click the microphone to start"}
          </p>

          {/* Live Transcript */}
          {transcript && (
            <Card className="w-full">
              <CardHeader>
                <CardTitle className="text-sm">Transcript</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm">{transcript}</p>
              </CardContent>
            </Card>
          )}

          {/* Booking Summary */}
          {Object.keys(bookingData).length > 0 && (
            <Card className="w-full">
              <CardHeader>
                <CardTitle className="text-sm">Booking Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {bookingData.clientName && (
                  <div className="text-sm">
                    <span className="font-medium">Name:</span> {bookingData.clientName}
                  </div>
                )}
                {bookingData.clientEmail && (
                  <div className="text-sm">
                    <span className="font-medium">Email:</span> {bookingData.clientEmail}
                  </div>
                )}
                {bookingData.clientPhone && (
                  <div className="text-sm">
                    <span className="font-medium">Phone:</span> {bookingData.clientPhone}
                  </div>
                )}
                {bookingData.treatment && (
                  <div className="text-sm">
                    <span className="font-medium">Treatment:</span> {bookingData.treatment}
                  </div>
                )}
                {bookingData.date && (
                  <div className="text-sm">
                    <span className="font-medium">Date:</span> {bookingData.date}
                  </div>
                )}
                {bookingData.time && (
                  <div className="text-sm">
                    <span className="font-medium">Time:</span> {bookingData.time}
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Confirmation */}
          {confirmationLink && (
            <Card className="w-full bg-green-50 border-green-200">
              <CardContent className="pt-6">
                <p className="text-sm font-medium text-green-800 mb-2">
                  Booking Confirmed!
                </p>
                <a
                  href={confirmationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-green-600 hover:underline"
                >
                  View Calendar Event
                </a>
              </CardContent>
            </Card>
          )}

          {/* Submit Button */}
          {Object.keys(bookingData).length > 0 && !confirmationLink && (
            <Button
              onClick={handleSubmitBooking}
              disabled={isProcessing || isRecording}
              className="w-full"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating Booking...
                </>
              ) : (
                "Confirm Booking"
              )}
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
