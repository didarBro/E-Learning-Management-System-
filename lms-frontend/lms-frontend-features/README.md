This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

```
lms-frontend
├─ eslint.config.mjs
├─ next.config.ts
├─ package-lock.json
├─ package.json
├─ postcss.config.mjs
├─ public
│  ├─ file.svg
│  ├─ globe.svg
│  ├─ next.svg
│  ├─ vercel.svg
│  └─ window.svg
├─ README.md
├─ src
│  ├─ app
│  │  ├─ (dashboard)
│  │  │  └─ dashboard
│  │  │     └─ page.tsx
│  │  ├─ favicon.ico
│  │  ├─ globals.css
│  │  ├─ layout.tsx
│  │  ├─ login
│  │  │  ├─ componants
│  │  │  │  ├─ AnimatedHeader.tsx
│  │  │  │  ├─ LoginHeader.tsx
│  │  │  │  └─ RegisterHearder.tsx
│  │  │  └─ page.tsx
│  │  ├─ not-found.tsx
│  │  ├─ page.tsx
│  │  ├─ protected
│  │  │  └─ page.tsx
│  │  └─ register
│  │     └─ page.tsx
│  ├─ components
│  │  ├─ auth
│  │  │  └─ Protected.tsx
│  │  ├─ client
│  │  │  └─ ClientProfile.tsx
│  │  ├─ DialogExample.tsx
│  │  ├─ ErrorBoundary.tsx
│  │  ├─ forms
│  │  │  └─ LoginForm.tsx
│  │  ├─ ToasterProvider.tsx
│  │  └─ ui
│  │     ├─ CourseCard.tsx
│  │     ├─ Divider.tsx
│  │     ├─ Field.tsx
│  │     └─ Toast.tsx
│  ├─ config
│  │  ├─ seoConfig.ts
│  │  └─ themeConfig.ts
│  ├─ constants
│  │  └─ index.ts
│  ├─ context
│  │  └─ AuthContext.tsx
│  ├─ features
│  │  └─ user
│  │     ├─ userApi.ts
│  │     └─ userSlice.ts
│  ├─ hooks
│  │  ├─ useAuth.ts
│  │  └─ useDebounce.ts
│  ├─ lib
│  │  ├─ api.ts
│  │  ├─ axios.ts
│  │  ├─ baseApi.ts
│  │  └─ queryClient.ts
│  ├─ middlewares
│  │  ├─ authMiddleware.ts
│  │  └─ reduxLogger.ts
│  ├─ providers
│  │  └─ RootProviders.tsx
│  ├─ schemas
│  │  ├─ index.ts
│  │  ├─ login.schema.ts
│  │  └─ register.schema.ts
│  ├─ services
│  │  └─ toastService.ts
│  ├─ store
│  │  └─ store.ts
│  ├─ styles
│  │  └─ globals.css
│  ├─ types
│  │  ├─ global.d.ts
│  │  ├─ InputField.ts
│  │  └─ Toast.ts
│  └─ utils
│     ├─ errorHandler.ts
│     └─ formatDate.ts
├─ tailwind.config.js
└─ tsconfig.json

```