# Forever Love Album

A Next.js cinematic digital album ready for Vercel deployment.

## Getting Started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Build

```bash
npm run build
```

## Deploy on Vercel

This project includes `vercel.json` with the required settings:

- Framework Preset: Next.js
- Install Command: `npm install`
- Build Command: `npm run build`

If you deploy from a larger repository, set the Vercel root directory to this `album` folder.

From this folder, you can deploy with:

```bash
npx vercel
```

For production:

```bash
npx vercel --prod
```
