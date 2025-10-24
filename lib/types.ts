export interface BookingPayload {
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  treatment: string;
  date: string; // ISO date
  time: string; // "HH:mm"
  notes?: string;
}

export interface BookingResponse {
  success: boolean;
  eventLink?: string;
  error?: string;
}

export interface Treatment {
  id: string;
  name: string;
  description: string;
  duration: string;
  price: string;
}
