# Utsav Greens Celebration & Banquet Hall

A modern, highly interactive, and responsive web application built with **React JS** and **Tailwind CSS** for **Utsav Greens (उत्सव ग्रीन्स)**, a premium celebration and banquet hall destination located at Bharatkoop, Chitrakoot, Uttar Pradesh.

---

## 🌟 Key Features

1. **Luxury Theme & Aesthetics**: Custom emerald green and metallic gold theme reflecting a premium celebration experience. Features subtle animations, hover scales, and fully integrated Dark/Light mode toggle.
2. **Interactive Hero Carousel**: Auto-sliding header carousel featuring high-resolution images of the venue with bilingual greeting cards (English & Hindi).
3. **Filterable Photo Gallery & Lightbox**: Section grouping spaces (Grand Hall, Lawns, Guest Rooms, Apartments, and Birthday parties) with details, guest capacities, and a full-screen image preview lightbox.
4. **Smart Pricing Calculator**: Real-time cost estimator allowing clients to input guest counts, select venue packages, and select decorators/caterers. Offers package discounts automatically.
5. **Direct WhatsApp Inquiry**: Single-click button compiling the customized booking sheet (date, guest count, choices, and estimate) to send directly to the owner via WhatsApp.
6. **Highway Map Transit Guide**: Embedded Google Map centering on Bharatkoop with exact distances from railway stations and transit pathways.
7. **Inquiries Administration Panel**: Simple-to-use owner area listing inquiries stored in LocalStorage. Supports search filtering, KPI statistics cards (Total, Pending, Confirmed, and revenue sum), and interactive status updates.

---

## 🚀 Tech Stack

- **Framework**: React JS (v19)
- **Bundler**: Vite (v5)
- **Styling**: Tailwind CSS (v3) & Custom CSS variables
- **Icons**: Lucide React

---

## 🛠️ Installation & Local Running

1. **Clone the repository**:
   ```bash
   git clone git@github.com:ankitgupta1820/Utsav-GreensProject.git
   cd Utsav-GreensProject
   ```

2. **Install node dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` (or the terminal-allocated local port) in your browser.

4. **Compile production builds**:
   ```bash
   npm run build
   ```

---

## 🌐 Deploy to Vercel

This project is fully structured and optimized to run out-of-the-box on **Vercel**:
1. Push the code to your GitHub repository.
2. Import the repository in your Vercel Dashboard.
3. Vercel will auto-detect **Vite** and configure the build settings (`Build command: npm run build`, `Output directory: dist`).
4. Click **Deploy**!
