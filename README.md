# Kua Body Spa - Voice Booking Site

A mobile-first Next.js 14 spa booking website with voice booking functionality powered by Vapi.ai and Google Calendar integration.

## Features

- Voice-powered booking using Vapi.ai
- Real-time transcript display
- Google Calendar integration for appointments
- Mobile-responsive design with Tailwind CSS
- shadcn/ui components
- TypeScript for type safety

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui
- Vapi.ai SDK
- Google Calendar API

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Vapi.ai account with API keys
- Google Cloud project with Calendar API enabled
- Google Service Account credentials

### Installation

1. Install dependencies:

```bash
npm install
```

2. Set up environment variables:

Copy `.env.example` to `.env.local` and fill in your credentials:

```bash
cp .env.example .env.local
```

Required environment variables:

- `NEXT_PUBLIC_VAPI_PUBLIC_KEY`: Your Vapi public key
- `NEXT_PUBLIC_VAPI_ASSISTANT_ID`: Your Vapi assistant ID
- `GOOGLE_CALENDAR_ID`: Your Google Calendar ID
- `GOOGLE_SERVICE_ACCOUNT_EMAIL`: Service account email
- `GOOGLE_PRIVATE_KEY`: Service account private key

### Setting Up Vapi Assistant

1. Create a Vapi account at [vapi.ai](https://vapi.ai)
2. Create a new assistant
3. Configure the assistant to extract booking information:
   - Client name
   - Email address
   - Phone number
   - Treatment type
   - Date and time
4. Copy the assistant ID and public key to your `.env.local` file

### Setting Up Google Calendar

1. Create a Google Cloud project
2. Enable Google Calendar API
3. Create a service account
4. Download the service account JSON key
5. Share your Google Calendar with the service account email
6. Add the credentials to your `.env.local` file

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Project Structure

```
├── app/
│   ├── api/
│   │   └── book/route.ts          # Booking API endpoint
│   ├── layout.tsx                  # Root layout
│   ├── page.tsx                    # Home page
│   └── globals.css                 # Global styles
├── components/
│   ├── ui/                         # shadcn/ui components
│   ├── sections/                   # Page sections
│   └── VoiceBooking.tsx           # Voice booking dialog
├── lib/
│   ├── google-calendar.ts         # Google Calendar helper
│   ├── types.ts                   # TypeScript types
│   └── utils.ts                   # Utility functions
└── config/
    └── site.ts                    # Site configuration
```

## Usage

1. Click "Book with Voice" button on the homepage
2. Allow microphone access when prompted
3. Click the microphone button to start recording
4. Speak your booking details (name, email, phone, treatment, date, time)
5. Review the booking summary
6. Click "Confirm Booking" to create the appointment
7. Receive a confirmation with a Google Calendar link

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

```bash
npm run build
```

## Customization

- Update spa information in `config/site.ts`
- Modify treatments, pricing, and hours
- Customize colors in `tailwind.config.ts`
- Update hero section content in `components/sections/Hero.tsx`

## Troubleshooting

- **Vapi not connecting**: Check public key and assistant ID
- **Calendar events not creating**: Verify service account has calendar access
- **Microphone not working**: Ensure HTTPS connection (required for microphone access)

## License

ISC
