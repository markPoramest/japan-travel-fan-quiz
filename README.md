<div align="center">

<img src="src/assets/cover-mark-japan.jpg" alt="แฟนพันธุ์แท้ คนเที่ยวญี่ปุ่น — By Mark no Nihon Tabi" width="520" />

# 🗾 แฟนพันธุ์แท้ คนเที่ยวญี่ปุ่น (Japan Travel Fan Quiz)
### *By Mark no Nihon Tabi*

An interactive, Thai-language Japan travel quiz web application crafted in a **Modern Japanese Editorial** style. Test both your real-world travel experience and Japan trivia across **30 randomized questions** drawn from a **60-question preset bank**, unlock one of **5 collectible traveler tiers** with custom mascot illustrations, and export a crisp **9:16 (`1080 × 1920`)** result poster ready for Instagram Stories.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-fanquiz.marknonihontabi.com-D9381E?style=for-the-badge&logo=vercel)](https://fanquiz.marknonihontabi.com)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Facebook](https://img.shields.io/badge/Facebook-Mark_no_Nihon_Tabi-1877F2?style=for-the-badge&logo=facebook&logoColor=white)](https://www.facebook.com/marknonihontabi)

🌐 **Production Website**: **[https://fanquiz.marknonihontabi.com](https://fanquiz.marknonihontabi.com)**

</div>

---

## ✨ Key Features

- 🎯 **60-Question Preset Bank & Smart 30-Question Randomizer**:
  - Curated **10 preset questions per category** across all 6 categories (`เช็กประสบการณ์`, `รถไฟ & การเดินทาง`, `ภูมิศาสตร์ & จังหวัด`, `อาหาร & ของดีท้องถิ่น`, `วัฒนธรรม & มารยาท`, `ฤดูกาล & เทศกาล`).
  - Every playthrough dynamically draws a balanced **30-question run** (7 Experience + 23 Knowledge), shuffles multiple-choice options, paces difficulty smoothly (Easy → Medium → Hard), and weaves experience questions naturally throughout.
  - Zero friction: jump straight in from the Home screen with a single **"เริ่มทดสอบ (30 ข้อ)"** CTA.
- 🧭 **Dual Scoring Engine (Knowledge 70% + Experience 30%)**:
  - **Experience & Travel Profile Questions**: Weighted options (1–4 pts) with no right/wrong judgment and instant witty Thai reaction messages.
  - **Japan Travel Knowledge Trivia**: Immediate answer reveal paired with a concise **"เกร็ดความรู้สายเที่ยว"** travel tip box.
- 🏆 **5 Collectible Japan Traveler Tiers**:
  - Combines Knowledge and Experience scores into a 0–100 composite score across 5 Thai tiers:
    1. **มือใหม่หัดบิน**
    2. **นักท่องเที่ยวสายแลนด์มาร์ก**
    3. **สายเที่ยวตัวตึง**
    4. **เซียนญี่ปุ่นตัวจริง**
    5. **แฟนพันธุ์แท้ระดับตำนาน**
  - Each tier features a unique celebratory **Mark no Nihon Tabi** mascot illustration, personalized travel-style summary, and next-trip recommendation.
- 📸 **9:16 Shareable Result Poster & High-Res PNG Export**:
  - Designed as a Japanese Travel Passport / Boarding-Pass poster (`aspect-[9/16]`) with a custom **5-Axis SVG Radar Chart** showing category strengths (`รถไฟ`, `ภูมิศาสตร์`, `อาหาร`, `วัฒนธรรม`, `ฤดูกาล`) and a confetti celebration effect.
  - One-click **"บันทึกภาพผลลัพธ์"** exports a sharp **`1080 × 1920 px`** PNG via `html-to-image` with embedded SVG typography.
- 🎨 **Modern Japanese Editorial UI & Mobile-First Fit**:
  - Warm Washi paper cream (`#FAF6F0`) with subtle **Seigaiha (青海波)** Japanese wave texture, Vermilion red (`#D9381E`), Indigo navy (`#1E3A5F`), Soft gold (`#C5A059`), and `Noto Sans Thai` typography.
  - Carefully proportioned (`100dvh`) so Home and Quiz screens fit cleanly on mobile viewports without scrolling.
- 💙 **Pre-Result Creator Follow Screen**:
  - Displays a friendly prompt to follow the **[Mark no Nihon Tabi](https://www.facebook.com/marknonihontabi)** Facebook page before unlocking the final result card.

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite 6](https://vite.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Image Export**: [html-to-image](https://github.com/bubkoo/html-to-image)
- **Celebration Effects**: [canvas-confetti](https://github.com/catdad/canvas-confetti)
- **Typography**: [Noto Sans Thai](https://fonts.google.com/noto/specimen/Noto+Sans+Thai) (Google Fonts)

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/markPoramest/japan-travel-fan-quiz.git
cd japan-travel-fan-quiz
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Quick Preview Routes (Dev & QA)
- Preview Follow Screen: `http://localhost:5173/?demo=follow`
- Preview Result Card (Levels 1–5): `http://localhost:5173/?demo=result&tier=1` through `?demo=result&tier=5`

---

## 📜 Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server with HMR |
| `npm run build` | Runs TypeScript type-checking (`tsc -b`) and creates the production bundle |
| `npm run preview` | Previews the production build locally |

---

## 📄 License

MIT License © 2026 Mark no Nihon Tabi. All rights reserved.
