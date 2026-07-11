# Turtle Spot Taiwan 開發規格與計畫

## 專案目標

依照 Figma 設計稿製作一頁式 Turtle Spot Taiwan 響應式網站，串接指定 GraphQL API，完成桌機、平板與行動裝置版面及互動。

## 技術選型

| 項目       | 選擇                                                            |
| ---------- | --------------------------------------------------------------- |
| 前端       | React 19、TypeScript 6、Vite 8                                  |
| 樣式       | Tailwind CSS                                                    |
| API 串接   | TanStack Query（React Query）串接 GraphQL API，Zod 驗證回傳資料 |
| 測試       | Vitest、React Testing Library、user-event                       |
| 程式碼品質 | Oxlint、Prettier                                                |
| 部署       | Vercel 靜態部署                                                 |

暫不使用 Apollo、全域狀態管理或通用動畫套件。Turtle Image Carousel 經實作討論後，確認以 Embla Carousel 處理拖曳物理、循環與動畫，並使用官方 autoplay plugin 管理自動播放；其餘互動維持 React state、CSS transition、CSS animation 與原生事件。

Carousel、跑馬燈與 Witness Story 暫不預先共用播放 hook。開始實作 Witness Story 時，再依已完成元件的實際重複程度判斷是否抽取共用計時邏輯。

TypeScript 7 已於 2026-07-08 發布，但目前僅發布兩天，且官方說明依賴 TypeScript programmatic API 或 language-service plugins 的工具仍可能需要 TypeScript 6。本專案沒有大型程式碼庫的編譯效能瓶頸，因此先使用 TypeScript 6；待生態系相容性穩定或專案確有編譯效能需求時再升級。Vite 8 已穩定發布且仍在官方支援範圍，維持 Vite 8。

## 頁面區塊

1. Header 與展開選單
2. Information
3. Turtle Image Carousel
4. Favorite Dive Site 跑馬燈
5. Witness Story
6. Footer

Header 選單只連結頁內錨點，不連至外部頁面，並需呈現 hover、active、focus 與展開狀態。

## 響應式規格

- Mobile：`< 768px`
- Tablet：`768px–1023px`
- Desktop：`>= 1024px`
- 視覺驗收寬度：375px、768px、1440px
- 採 mobile-first 樣式，從行動版基礎樣式向上覆蓋。
- 所有互動控制的觸控範圍至少 44×44px。
- 各驗收寬度不得產生非設計預期的水平捲動。

## 互動規格

### Header

- 選單項目以平滑捲動前往頁內區塊。
- 行動版選單可開啟與關閉。
- 點選錨點或按下 `Escape` 後關閉行動版選單。
- 選單按鈕提供正確的 accessible name 與 `aria-expanded`。

### Turtle Image Carousel

- 圖片循環播放。
- 每 5 秒自動切換下一張。
- 使用者操作後重新等待 5 秒再恢復自動播放。
- 當前圖片微幅放大，非當前圖片降低透明度。
- 左右按鈕、Dots 與當前圖片索引保持同步。
- 行動裝置可透過 Embla 的水平拖曳切換上一張或下一張。

### Favorite Dive Site

- 地點內容固定，不進行地點切換。
- 文字持續且無縫循環播放。

### Witness Story

- 黑色區塊呈現類 Instagram 限時動態效果。
- 每頁顯示 6 秒後自動切換，最後一頁後循環回第一頁。
- 上方 Dots 顯示目前頁數與播放進度。
- 左右按鈕可切換上一頁或下一頁。
- 行動裝置可透過水平手勢切換。
- 各頁使用簡單進場動畫，具體形式可於視覺校正階段決定。
- 使用者操作後重新計算當頁 6 秒播放時間。

## 圖片與替代文字

- 圖片素材以 Figma 設計稿匯出的原始 assets 為準，不另找相似網路圖片替代。
- Carousel 等大面積照片提供至少 mobile 與 desktop 兩種輸出尺寸，使用 responsive image 讓瀏覽器依 viewport 選擇。
- 小型圖示與不隨 viewport 放大的圖片只保留單一適當尺寸，避免產生無效 variants。
- 優先輸出 WebP；保留設計稿需要透明背景的 PNG 或 SVG。
- 所有圖片在 markup 中設定明確的 `width`、`height`，降低載入時版面位移。
- 傳達海龜、地點或內容資訊的圖片使用簡短、具體的繁體中文 alt text。
- 純裝飾背景、重複圖形與不提供額外資訊的圖片使用空 `alt`；CSS background 不重複提供可存取名稱。
- Witness Story 目前以 API 文字內容為主；頭貼或裝飾圖示若不代表特定人物，視為裝飾性圖片。

## GraphQL API

- 文件：<https://f2e-test.simpleinfo.tw/graphiql>
- Endpoint：<https://f2e-test.simpleinfo.tw/graphql>

```graphql
query Activities {
  activities {
    title
    description
    post_link
    date
  }
}
```

```ts
const activitySchema = z.object({
  title: z.string(),
  description: z.string().nullable(),
  post_link: z.string().nullable(),
  date: z.string(),
})

type Activity = z.infer<typeof activitySchema>
```

API 回傳由 Zod 在 runtime 逐筆驗證，避免只依賴 TypeScript compile-time 型別。驗證失敗視為 API error，由 React Query 的 error state 處理。

### 資料呈現

- Witness Story 依序顯示 `date`、`title`、`description`、`post_link`。
- `description` 在桌機最多顯示 4 行，行動裝置最多顯示 3 行，超出內容截斷。
- `post_link` 有值時顯示 `VIEW POST`，並在新分頁開啟。
- `description` 或 `post_link` 為 `null` 時，不渲染對應內容。
- React Query 負責 loading、error、empty、cache 與 retry 狀態。
- API request 失敗時顯示可理解的錯誤狀態，不讓整頁失效。

## 分階段開發

### Phase 1：專案基礎

- 初始化 React 19、TypeScript 6 與 Vite 8。
- 加入 Tailwind CSS、TanStack Query 與測試工具。
- 建立必要的全域樣式、色彩與排版 tokens。
- 設定 GraphQL endpoint 環境變數。
- 定義 Zod API schema、推導型別、query function 與 QueryClient。
- 在測試 setup 建立可切換 `matches` 狀態的 `matchMedia` mock。
- 定義以 Pointer Events／`userEvent.pointer` 模擬自有水平手勢的測試方式與共用測試 helper，不新增 touch 模擬套件；Embla Carousel 的套件內部拖曳物理不重複測試。

完成條件：開發、測試及 production build 指令皆可執行，可取得並驗證 activities 資料，且測試可控制 `matchMedia` 狀態及模擬水平手勢。

### Phase 2：響應式靜態版面

- 依 mobile-first 順序建立所有頁面區塊。
- 從 Figma 匯出圖片與必要 assets，並為大面積照片產生 mobile／desktop 尺寸。
- 設定 responsive image、圖片尺寸與已定義的 alt text。
- 完成 375px、768px、1440px 的主要版面。
- 暫不加入自動播放或手勢邏輯。

完成條件：所有區塊與三種版面可供視覺比對，無非預期水平溢出。

### Phase 3：導覽與視覺互動

- 實作 Header 展開選單與頁內錨點。
- 實作 Turtle Image Carousel。
- 實作 Information、Favorite Dive Site 無限跑馬燈。
- Witness Story 箭頭使用 `ocean-light`，Turtle Image Carousel 箭頭維持白色。
- 補齊鍵盤操作。

完成條件：Carousel、選單與跑馬燈符合互動驗收案例。

### Phase 4：Witness Story 與 API

- 串接 activities query。
- 實作 loading、error、empty 與 nullable 欄位處理。
- 實作自動換頁、進度 Dots、按鈕、手勢與進場動畫。
- 實作 description 截斷及 `VIEW POST` 行為。

完成條件：API 各狀態與 Witness Story 互動符合驗收案例。

### Phase 5：驗證與交付

- 執行單元與元件測試。
- 在 375px、768px、1440px 比對設計稿。
- 檢查鍵盤操作、語義標記、替代文字與觸控範圍。
- 執行 production build。
- 部署至 Vercel 並進行 production smoke test。

完成條件：所有確認的測試與視覺驗收通過，production 網址可正常操作。

每一 Phase 完成後先停下回報與確認，再進入下一 Phase。

## 已確認測試案例

### API 與 Witness Story

1. Query 成功時，依序顯示 `date`、`title`、`description` 與 `VIEW POST`。
2. `description` 為 `null` 時不渲染描述區塊。
3. `post_link` 為 `null` 時不渲染 `VIEW POST`。
4. `post_link` 有值時，`VIEW POST` 使用安全的新分頁連結。
5. API loading 時顯示具 `status` 語義的載入狀態。
6. API error 時顯示具 `alert` 語義的錯誤狀態。
7. activities 為空陣列時顯示 empty state，且不啟動輪播計時器。
8. 左右按鈕、手勢與自動播放皆更新同一個當前頁索引。
9. 第一頁向前及最後一頁向後時正確循環。
10. 使用者切換頁面後，6 秒計時從目前頁重新開始。

### Turtle Image Carousel

1. 每 5 秒自動切換至下一張，最後一張後回到第一張。
2. 上一張、下一張與 Dot 操作會同步圖片及 active Dot。
3. 使用者操作後，自動播放計時重新開始。
4. 水平拖曳依 Embla 的拖曳物理切換圖片，不承諾固定像素門檻。
5. 所有按鈕可使用鍵盤操作，並具有描述用途的 accessible name。
6. Embla 的拖曳物理由套件負責，元件測試不重複測試第三方套件內部行為。

### Header 與響應式

1. 行動版選單按鈕正確更新展開狀態。
2. 點選錨點或按下 `Escape` 後選單關閉。
3. 頁內連結會前往對應 section。
4. 375px、768px、1440px 皆無非預期水平溢出。
5. 所有互動控制的觸控範圍至少 44×44px。

### Zod API 驗證

1. activities 回傳完整且符合 schema 時，query function 回傳解析後的陣列。
2. `description` 與 `post_link` 為 `null` 時通過驗證。
3. 必填的 `title` 或 `date` 缺少、為 `null` 或型別錯誤時拋出資料格式錯誤。
4. `activities` 不是陣列，或陣列中任一筆資料不符合 schema 時，不回傳部分資料並拋出資料格式錯誤。
5. GraphQL `errors` 有內容時，優先回報 GraphQL 錯誤，不進行 activities schema 解析。

## 可選加分項

- `prefers-reduced-motion` 不屬於設計稿或作業必要規格；時間允許時，可讓兩組自動輪播與 Favorite Dive Site 在 reduced motion 開啟時停止自動動畫，同時保留所有手動操作。
- Phase 1 保留可控制的 `matchMedia` mock，避免未來加入此加分項時重建測試基礎。

## 不在範圍內

- 後台或內容管理功能
- GraphQL mutation
- 使用者登入或個人化狀態
- Header 外部頁面導覽
- 多頁 routing
- Vercel 以外平台的專屬設定
