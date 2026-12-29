# Design System Specification — 科技創客探險基地

## 1. Aesthetic Direction
- **Style**: `02` 精準便當格（Precision Bento Grid）
- **Layout**: `L3` 便當格模組矩陣（Modular Bento Grid）
- **Mood**: 明亮、精準、富觸感、高可讀性（適用國小 4–6 年級科技課程與家長／教師瀏覽）

## 2. Color Tokens
- `--bg-canvas`: `#F6F7F9`（柔和微灰畫布，降低純白刺眼感）
- `--bg-surface`: `#FFFFFF`（卡片與主要面板）
- `--bg-subtle`: `#EEF1F5`（次要底色 / Hover 狀態）
- `--text-primary`: `#0F172A`（主要標題與內文）
- `--text-secondary`: `#475569`（次要說明，對比度 ≥ 7:1）
- `--text-muted`: `#64748B`（輔助資訊，對比度 ≥ 4.6:1）
- `--border-default`: `#E2E8F0`（1px 結構細邊框）
- `--border-strong`: `#CBD5E1`（Hover 強化邊框）
- **課程主題識別色（單一克制強調色）**：
  - 運算思維（CT）：`#2563EB`（Soft `#EFF6FF` / Hover `#1D4ED8`）
  - 積木程式（Coding）：`#EA580C`（Soft `#FFF7ED` / Hover `#C2410C`）
  - 創客教室（Maker）：`#059669`（Soft `#ECFDF5` / Hover `#047857`）
  - 無人機足球（Drone）：`#0284C7`（Soft `#F0F9FF` / Hover `#0369A1`）

## 3. Typography
- **Display / Heading**: `'Plus Jakarta Sans', 'Noto Sans TC', sans-serif`（緊湊字距 `-0.025em`）
- **Body**: `'Plus Jakarta Sans', 'Noto Sans TC', sans-serif`（`15.5px / 1.65`）
- **Code / Numbers**: `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`（`tabular-nums`）
- **Scale**:
  - H1: `clamp(2rem, 4vw, 3rem)` / 800
  - H2: `clamp(1.4rem, 2.2vw, 1.75rem)` / 700
  - H3: `1.125rem` / 700
  - Body: `0.97rem` / 400–500
  - Caption: `0.84rem` / 500

## 4. Spacing, Radius & Elevation
- **Spacing**: 4px / 8px 基準倍數（容器最大寬度 `1120px`）
- **Radius**: Small `10px`（圖示底框、連結列）、Medium `16px`（標準卡片）、Large `22px`（Hero 面板 / 大容器）、Pill `9999px`（按鈕與導覽膠囊）
- **Elevation**: 接觸陰影 + 環境漫射陰影 + 頂部 1px 內高光（`inset 0 1px 0 rgba(255, 255, 255, 0.85)`），拒絕厚重黑影與卡片套卡片。

## 5. Icons & Motion
- **Icons**: 全站統一使用 `Lucide` 風格 24×24 線性 SVG 圖示（`stroke-width: 1.75`、`stroke-linecap: round`），禁止以 Emoji 充當介面圖示。
- **Motion**: `cubic-bezier(0.16, 1, 0.3, 1)`，轉場時長 `180ms–260ms`，提供清晰的 `:focus-visible` 鍵盤焦點環。
- **Visual Subtraction**: 不在每個標題上方堆疊無意義小膠囊，不強加冗餘副標題，以留白、字級與網格張力建立焦點。
