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

## Kiến trúc Component & Vị trí đặt State

```text
HomePage (app/page.tsx - Server Component)
└── WeatherDashboard (state: location, status, data, errorMessage)
    ├── RefreshButton (nhận props: onRefresh, disabled)
    ├── SearchForm (state cục bộ: inputValue, validationError từ Zod)
    └── WeatherContent (nhận props: status, data, errorMessage)
        └── HourlyTimeline (state cục bộ: activeTab = "past24h" | "next24h")
```

- `WeatherDashboard` là component cha gần nhất chứa chung `SearchForm`, `RefreshButton` và `WeatherContent` nên giữ `location`, `status`, `data`, `errorMessage`.
- `SearchForm` tự giữ state ô nhập và lỗi validate Zod trước khi gọi `onSearch`.
- `HourlyTimeline` tự giữ state tab đang chọn; mảng giờ hiển thị được suy ra trực tiếp trong render, không dùng `useEffect`.