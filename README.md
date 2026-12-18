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

## Output npm run build thành công
PS D:\2_MONBACK\it-training-main\00-BaiTap\FullStack\weather-web-app> npm run build

> weather-web-app@0.1.0 build
> next build

▲ Next.js 16.5.3 (Turbopack)
- Environments: .env.local
⚠ Warning: Next.js ignored package-lock.json in D:\2_MONBACK\it-training-main because it is outside the current Git repository (D:\2_MONBACK\it-training-main\00-BaiTap\FullStack\weather-web-app).
 To use this directory, set `turbopack.root` in your Next.js config.

✓ Running next.config.ts took 64ms
- Cache Components enabled
- Partial Prefetching enabled
- Experiments (use with caution):
  ✓ agentFeedback

  Creating an optimized production build ...
✓ Compiled successfully in 311ms
  Running TypeScript ...
  Finished TypeScript in 2.0s ...
  Collecting page data using 6 workers ...
✓ Collecting page data using 6 workers in 924ms
  Generating static pages using 6 workers (0/5) ...
  Generating static pages using 6 workers (1/5) 
  Generating static pages using 6 workers (2/5) 
  Generating static pages using 6 workers (3/5) 
✓ Generating static pages using 6 workers (5/5) in 318ms
  Finalizing page optimization ...
✓ Finalizing page optimization in 27ms

Route (app)
┌ ○ /
├ ○ /_not-found
└ ƒ /api/weather


○  (Static)   prerendered as static content
ƒ  (Dynamic)  server-rendered on demand

## Ảnh chụp 3 trạng thái trong mô tả PR
https://github.com/PhatGTVT/weather-web-app/pull/5
## Khóa API chỉ nằm ở server, không lộ ra ngoài trình duyệt
![alt text](bao_mat_API.png)

## Form validate phía client, báo lỗi ngay tại ô nhập trước khi gửi
https://github.com/PhatGTVT/weather-web-app/pull/5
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

## Không dùng useEffect để tính dữ liệu suy ra được từ props hoặc state

ADMIN@LAPTOP-FIGEQA42 MINGW64 /d/2_MONBACK/it-training-main/00-BaiTap/FullStack/weather-web-app (main)
$ grep -rn useEffect app components lib
components/HourlyTimeline.tsx:16:  // Suy ra danh sách cần hiển thị trực tiếp từ props + state, không dùng useEffect
