# d1.Dev - Family Showdown Game

A real-time, host-controlled party game inspired by classic TV quiz formats. Built with Next.js and TypeScript with client-side state management.

## Features

- **Real-Time Synchronization**: BroadcastChannel API + localStorage for instant cross-tab updates
- **Multi-Language Support**: Full English and Arabic support with RTL layout
- **Score Multipliers**: Challenge mode with 2x and 3x bonus points
- **Strike System**: Visual 3-strike counter for game flow
- **Session Management**: QR code and session ID for easy host joining
- **Mobile-First**: Responsive host panel optimized for phones and tablets (including Galaxy Fold)
- **Static Export**: Deployable to any static hosting (Cloudflare Pages, Vercel, Netlify)

## Project Structure

```
/
├── app/
│   ├── page.tsx          # Home page with navigation
│   ├── tv/
│   │   └── page.tsx      # TV display screen
│   └── host/
│       └── page.tsx      # Host control panel
├── lib/
│   ├── game-store.ts     # Client-side state management
│   └── qr-code.ts        # QR code generator
└── components/ui/        # shadcn/ui components
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

1. **Start the Next.js app**:
   ```bash
   npm run dev
   ```
   This starts the app on port 3000.

2. **Open in browser**:
   - Go to `http://localhost:3000`
   - Click "Open TV Screen" for the main display
   - Click "Open Host Panel" or scan the QR code to control

### Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

For production, update this to your deployed URL.

## How to Play

1. **Setup**: Open the TV Screen on your main display (TV, projector, etc.)
2. **Connect**: Host scans the QR code or enters the Session ID on their phone/tablet
3. **Configure**: Set team names and language preference
4. **Play**: 
   - Select questions from the Questions tab
   - Reveal answers one by one
   - Award points to teams
   - Use multipliers for bonus rounds
   - Add strikes when teams make mistakes
5. **Score**: First team to reach the target score wins!

## Game Controls (Host Panel)

- **Config Tab**: Set team names, language, and view scores
- **Questions Tab**: Browse and select questions to load
- **Controls Tab**: 
  - Reveal individual answers
  - Award points to teams
  - Activate score multipliers (1×, 2×, 3×)
  - Add strikes (max 3)
  - Reset round

## Customization

### Adding Questions

Edit `data/questions.en.ts` or `data/questions.ar.ts`:

\`\`\`typescript
{
  category: "Your Category",
  question: "Your question?",
  answers: [
    { text: "Answer 1", points: 45 },
    { text: "Answer 2", points: 30 },
    // ... up to 5 answers
  ]
}
\`\`\`

### Styling

The app uses Tailwind CSS. Main colors:
- Primary: `#10b981` (green)
- Secondary: `#f97316` (orange)  
- Danger: `#ef4444` (red)
- Background: `#0a0e1a` / `#0f1421`

## Deployment

### Cloudflare Pages

1. Push your code to GitHub
2. Create a new Pages project in Cloudflare
3. Set build command: `npm run build`
4. Set output directory: `out`
5. Deploy!

### Vercel

1. Push your code to GitHub
2. Import the repository in Vercel
3. Deploy - no additional configuration needed!

### Important Notes

- Session state is stored in localStorage (browser-based)
- Both TV and Host must be on the same device/browser for state sync
- For cross-device play, open TV on one browser and share the session ID manually

## Technology Stack

- **Framework**: Next.js 16, React 19, TypeScript
- **State Management**: localStorage + BroadcastChannel API
- **UI**: Tailwind CSS, shadcn/ui, Radix UI
- **Utilities**: QRCode for session sharing

## Troubleshooting

**QR code doesn't appear**:
- Ensure `qrcode` package is installed
- Check browser console for errors

**Host can't join session**:
- Verify session ID matches TV screen exactly (case sensitive)
- Refresh both TV and host pages
- Create a new session if the old one expired

## License

MIT License - feel free to use this project for your events and parties!

## Contributing

Contributions are welcome! Please feel free to submit issues and pull requests.
