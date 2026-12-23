# Bluluma Site Template STATUS

最後更新：2026-12-17

## 一句話
Bluluma Design、Sonykun Design、SwiftLift、SwiftSite、Shinya 為客戶做新網站時的起始模板。這是模板，不是上線的網站；新站是複製這個 repo 出去另開（來源：README）。

## 網址
- 模板本身沒有正式網址。
- 每個新站的預覽網址格式：`https://<slug>.designpreview.dev`（slug = repo 名 = Worker 名）。
- `src/lib/site.ts` 裡的 `example.designpreview.dev`、`owner@example.com` 等都是佔位值，不是真實資料。

## 技術（固定，不得更換）
- TanStack Start（SSR）+ React 19 + Tailwind 4，部署到 Cloudflare Workers；套件管理 bun（`bun.lock` 要 commit）。
- `wrangler.jsonc` 的 `main` / `assets` 由 build（nitro）產生，不手動加。
- 聯絡表單：`/api/contact` 存進共用 D1 `bluluma-form-inbox`（status `pending`），客戶自己的 `RESEND_API_KEY` 設為 Worker secret 後寄到 `FORM_TO`（status `sent`）。資料表 migration 在 `migrations/0001_form_inbox.sql`。
- 圖片：原圖放 `images-src/`（不對外提供），`scripts/site-images.mjs` 在 build 時輸出 `public/images/*.webp`。
- robots.txt、sitemap.xml 由路由產生；預覽模式全擋，正式站只擋 AI 訓練爬蟲、保留 AI 搜尋爬蟲。

## 目前狀態
- 模板可用；最近一次變更 2026-12-14（移除遺留字型、把風格禁令改成「不重複」規則）。
- 共 5 個 commit，建立於 2026-12-07。
- 新站範例頁面：首頁、About、Contact、404、錯誤頁。

## 已完成
- 2026-12-07：基礎模板（SSR + Cloudflare、表單寫 D1 並用 Resend 寄信、基本 SEO、品牌署名 footer）。
- 2026-12-11：預覽模式：低解析圖、到期自動下架（410 頁）、禁止右鍵與拖曳存圖、footer 版權聲明、全站 noindex；robots.txt 依預覽或正式分流；site-images 略過 README 與文字檔。
- 2026-12-14：每站要有自己的外觀，不得重複近期網站的字型組合、配色、hero 版型、區塊順序與 footer。

## 已知問題／待確認
- 每個新站上線後要把字型、配色、版型記進 Supabase `pcc_meta` 的 `design_recent`；這是流程規定，repo 內沒有自動化：要再確認是否有人在做。
- repo 內沒有待辦清單。

## 下一步
- 沒有模板本身的待辦。新站流程（README）：複製 repo、改 `src/lib/site.ts` 與 `wrangler.jsonc` 的 `name`、依核准的設計建頁、`bun install && bun run build`、Cloudflare 匯入並綁 `<slug>.designpreview.dev`。
- 上線：`PREVIEW_MODE = false`、`SITE_URL` 換成客戶網域後重新 build。

## 重要規則（摘自 CLAUDE.md）
- 不換技術棧、套件管理（bun）或 `vite.config.ts`；不加 `public/_redirects`。
- 每個頁面都是伺服器端渲染，直接開子頁網址要正常；預覽連結上先檢查再回報。
- footer 署名由 `BUILT_BY` 決定（bluluma / sonykun / swiftlift / swiftsite / shinya / none）。
- 基本版 SEO：首頁用 `homeHead()`，其他頁用 `pageHead()`（只有 title + canonical）；每頁 description、keywords、schema 屬於 SEO 方案。
- 表單不使用 Sony 自己的 Resend，只用客戶的。
- Header logo：桌機 48–64px、手機 36–44px，`shrink-0`；語言切換放在漢堡選單外。手機 footer 約一屏。
- 預覽模式：寄給潛在客戶的預覽一律 `PREVIEW_MODE = true`，`PREVIEW_EXPIRES` 為第一次部署後 14 天；客戶拒絕就把日期改成昨天並重新部署。
- AI 爬蟲：正式站不得擋 AI 搜尋爬蟲。
- Secret 只放 Worker env，不進 repo。

詳細決定紀錄見 `DECISIONS.md`。
