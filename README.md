# Team Automatons Website

Official website of Team Automatons, the robotics research and development team of
Pimpri Chinchwad College of Engineering (PCCOE), Pune, India.

Built with Next.js (App Router), React 19, Tailwind CSS v4, Motion, React Three Fiber
and Drizzle ORM (PostgreSQL).

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Cinematic home: hero rover showcase, competitions, vision and mission, achievements, partners |
| `/robocon` | ABU Robocon introduction, three competition stages, Kung Fu Quest 2026 theme |
| `/irc` | International Rover Challenge: rover showcase, missions narrative, IRC 2025 experience |
| `/achievement` | Achievement archive, 2015 to 2026, with video links |
| `/gallery` | Filterable photo archive with a keyboard and swipe lightbox |
| `/team` | Team members by season, with an interactive timeline |
| `/sponsors` | Partners by tier (title, platinum, gold, silver, bronze) |
| `/activities/workshops` | Exhibitions and workshops |
| `/activities/recruitment` | Recruitment process and contact call to action |
| `/contact` | Faculty and student leadership, contact details, map and form |
| `/api/contact` | Contact form endpoint (validated, HTML-escaped, honest error states) |
| `/api/health` | Health check |

## Environment variables

Copy these into `.env` (never commit real values):

- `DATABASE_URL`: PostgreSQL connection string (Drizzle).
- `EMAIL_PASSWORD`: app password for the sending Gmail account. Required for the contact form to send.
- `CONTACT_EMAIL_USER` (optional): sending account, defaults to `automatons.robotics@gmail.com`.
- `CONTACT_EMAIL_TO` (optional): recipient, defaults to `automatons.robotics@gmail.com`.
- `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` (optional): Cloudinary cloud name used for image delivery.
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`: used only by the maintenance scripts in `scripts/`.

## Development

```bash
npm install
npm run dev
npm run lint
npm run build
```

The rover model is served as `public/irc/roverfinal-web.glb` (an optimised derivative).
The original `public/irc/roverfinal.glb` is kept unchanged.
