# Vapi Assistant Setup Guide

Your Vapi credentials have been configured:
- **Public Key**: `34e73402-a0d0-4f8d-aea1-15ed302186e2`
- **Assistant ID**: `7bc3460f-768e-4207-a883-145463a5400c`

## How It Works

The VoiceBooking component is now connected to your Vapi assistant. When users click "Book with Voice":

1. The dialog opens with a microphone button
2. User clicks the mic to start the Vapi call
3. Live transcript appears as the user speaks
4. Booking data is extracted automatically
5. User confirms and creates a Google Calendar event

## Configuring Your Vapi Assistant

To make your assistant work seamlessly with the booking system, you need to configure it to extract booking information from the conversation.

### Option 1: Function Calling (Recommended)

Configure your Vapi assistant to call a function named `createBooking` with the following parameters:

```json
{
  "name": "createBooking",
  "description": "Creates a spa appointment booking",
  "parameters": {
    "type": "object",
    "properties": {
      "clientName": {
        "type": "string",
        "description": "Customer's full name"
      },
      "clientEmail": {
        "type": "string",
        "description": "Customer's email address"
      },
      "clientPhone": {
        "type": "string",
        "description": "Customer's phone number"
      },
      "treatment": {
        "type": "string",
        "description": "Type of spa treatment (e.g., Swedish Massage, Deep Tissue, Hot Stone Therapy, Aromatherapy Massage, Prenatal Massage, Couples Massage)"
      },
      "date": {
        "type": "string",
        "description": "Appointment date in YYYY-MM-DD format"
      },
      "time": {
        "type": "string",
        "description": "Appointment time in HH:mm format (24-hour)"
      },
      "notes": {
        "type": "string",
        "description": "Additional notes or special requests"
      }
    },
    "required": ["clientName", "clientEmail", "clientPhone", "treatment", "date", "time"]
  }
}
```

### Option 2: Text Extraction (Fallback)

If function calling is not configured, the component has a basic regex-based extraction that looks for:
- Name: "my name is [name]"
- Email: standard email format
- Phone: formats like (925) 555-0123

**Note**: Function calling is much more reliable and recommended.

## Assistant Prompt Example

Here's a sample system prompt for your Vapi assistant:

```
You are a friendly spa booking assistant for Kua Body Spa in Pleasanton, CA. Your goal is to help customers book massage appointments.

Available treatments:
- Swedish Massage (60 min, $120)
- Deep Tissue Massage (60 min, $140)
- Hot Stone Therapy (75 min, $160)
- Aromatherapy Massage (60 min, $130)
- Prenatal Massage (60 min, $135)
- Couples Massage (60 min, $240)

Business hours:
- Mon-Fri: 9:00 AM - 8:00 PM
- Sat-Sun: 10:00 AM - 6:00 PM

Collect the following information:
1. Customer's name
2. Email address
3. Phone number
4. Preferred treatment
5. Desired date and time

After gathering all information, call the createBooking function with the collected details.

Be warm, professional, and ensure all information is confirmed before booking.
```

## Testing the Integration

1. Start the development server:
```bash
npm run dev
```

2. Open http://localhost:3000
3. Click "Book with Voice"
4. Click the microphone button
5. Speak your booking details
6. Check the browser console for Vapi messages

The console will show:
- `Call started` - when the call begins
- `Vapi message:` - all messages from Vapi
- `Function call received:` - when your assistant calls createBooking

## Troubleshooting

### No audio/mic not working
- Ensure you're using HTTPS or localhost (required for microphone access)
- Check browser permissions for microphone

### Transcript not showing
- Check browser console for Vapi errors
- Verify your assistant is configured to send transcripts

### Booking data not populating
- Make sure your assistant is calling the `createBooking` function
- Check console logs to see what data Vapi is sending
- Verify the function call parameter names match exactly

### Call not starting
- Verify your Vapi credentials in `.env.local`
- Check browser console for authentication errors
- Ensure your Vapi account has sufficient credits

## Next Steps

1. **Configure Google Calendar** - Add your Google Calendar credentials to `.env.local` to enable actual booking creation
2. **Customize the assistant** - Update your Vapi assistant's personality and conversation flow
3. **Add error handling** - Enhance the UI with better error messages
4. **Test thoroughly** - Try various booking scenarios to ensure robustness

## Alternative: Using Vapi Widget

If you prefer to use Vapi's pre-built widget instead of the custom dialog, you can replace the VoiceBooking component with:

```tsx
// In app/layout.tsx, add to the <head>:
<Script
  src="https://unpkg.com/@vapi-ai/client-sdk-react/dist/embed/widget.umd.js"
  strategy="afterInteractive"
/>

// In your component:
<vapi-widget
  assistant-id="7bc3460f-768e-4207-a883-145463a5400c"
  public-key="34e73402-a0d0-4f8d-aea1-15ed302186e2"
></vapi-widget>
```

However, the custom component provides better integration with the booking system and UI consistency.
