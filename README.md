# A_Fitlife Gym (Begusarai) — Website

Frontend website for **A_Fitlife Gym** (`ए फिटलाइफ जीम`), located on Ratanpur Rd, near police station, Ratanpur, Begusarai, Bihar 851101.

Built with React 19, Vite, TypeScript, Tailwind CSS v4, and Framer Motion.

## Quick start

```bash
npm install
npm run dev      # start local dev server
npm run build    # build single-file production bundle to dist/index.html
npm run preview  # preview production build
```

## Project structure

| What | File |
| --- | --- |
| Gym details, hours, programs, plans, reviews, FAQs | `src/data/gym.ts` |
| Opening-hours & India-time (`Asia/Kolkata`) helpers | `src/lib/time.ts` |
| Visit enquiry submit hook (ready for backend) | `src/lib/api.ts` |
| Theme, typography, buttons, form styles | `src/index.css` |
| Page sections | `src/components/*.tsx` |
| Brand logo & gym photography | `src/assets/*.jpg` |
| Bundled variable fonts | `src/assets/fonts/` |

## Connecting a backend

The visit enquiry form calls `submitBooking(request)` in `src/lib/api.ts`. Replace the simulated delay with a real `fetch` request to store or forward enquiries. The request shape is exported as `BookingRequest`.

## Notes

- **Live status**: Open/Closed status and selectable visit days are calculated in India time (`Asia/Kolkata`) from the schedule in `src/data/gym.ts`.
- **Opening hours note**: Justdial lists Monday–Saturday as 5:00 AM – 9:30 PM (Closed Sunday), while Google Maps lists Open 24 hours Monday–Saturday (Closed Sunday). This discrepancy is noted in the Hours section.
- **Membership pricing**: The Membership section currently retains placeholder plan tiers and fees until official rate cards are confirmed with the owner (**Aman Prakash Gautam**).
- **Fonts**: Anybody, Instrument Sans, and JetBrains Mono are bundled locally.
- **Accessibility**: Animations respect `prefers-reduced-motion`.
