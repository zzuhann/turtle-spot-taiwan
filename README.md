# Turtle Spot Taiwan

依照 Figma 設計稿製作的一頁式響應式網站，介紹海龜「淡定哥」與其目擊動態，並串接 GraphQL API 顯示即時回報資料。詳細規格與分階段開發計畫見 [`specs/development-plan.md`](specs/development-plan.md)。

## 技術棧

| 項目       | 選擇                                            |
| ---------- | ----------------------------------------------- |
| 前端       | React 19、TypeScript 6、Vite 8                  |
| 樣式       | Tailwind CSS 4                                  |
| API 串接   | TanStack Query（React Query）+ Zod 驗證回傳資料 |
| 輪播       | Embla Carousel（含官方 autoplay plugin）        |
| 測試       | Vitest、React Testing Library、user-event       |
| 程式碼品質 | Oxlint、Prettier                                |
| 部署       | Vercel 靜態部署                                 |

## 開始使用

安裝套件（本專案使用 [pnpm](https://pnpm.io/)）：

```bash
pnpm install
```

設定環境變數：

```bash
cp .env.example .env.local
```

`.env.local` 需包含：

```
VITE_GRAPHQL_ENDPOINT=
```

啟動開發伺服器：

```bash
pnpm dev
```

## 指令

| 指令              | 說明                            |
| ----------------- | ------------------------------- |
| `pnpm dev`        | 啟動開發伺服器                  |
| `pnpm build`      | 型別檢查並輸出 production build |
| `pnpm preview`    | 預覽 production build           |
| `pnpm test`       | 執行一次測試                    |
| `pnpm test:watch` | 監看模式執行測試                |
| `pnpm lint`       | 執行 Oxlint 檢查                |
| `pnpm format`     | 使用 Prettier 格式化程式碼      |

## 專案結構

```
src/
├── components/
│   ├── layout/       # Header、Footer
│   ├── sections/     # 各頁面區塊（Information、Carousel、FavoriteDiveSite、WitnessStory…）
│   └── ui/           # 跨區塊共用的展示型元件（如 TurtlePicture）
├── constants/        # 靜態內容資料（選單項目、輪播圖片、海龜資訊）
├── hooks/            # 自訂 hook（如 useActivities）
├── services/         # API 串接邏輯（GraphQL request、Zod 驗證）
├── types/             # 共用型別與 Zod schema
├── lib/               # 第三方套件設定（QueryClient）
└── test/              # 測試共用 helper 與 setup
```

## 頁面區塊

1. Header 與展開選單
2. Information
3. Turtle Image Carousel
4. Favorite Dive Site 跑馬燈
5. Witness Story（串接 GraphQL activities）
6. Footer

## 響應式規格

- Mobile：`< 768px`
- Tablet：`768px–1023px`
- Desktop：`>= 1024px`
- 視覺驗收寬度：375px、768px、1440px
- 採 mobile-first 樣式撰寫

## 測試

```bash
pnpm test
```

涵蓋 API 資料驗證（Zod schema）、Witness Story 互動狀態（loading／error／empty）、Header 選單開合行為等測試案例，完整驗收案例列表見 `specs/development-plan.md`。

## 部署

透過 Vercel 進行靜態部署，`pnpm build` 產出的 `dist/` 即為部署內容。
