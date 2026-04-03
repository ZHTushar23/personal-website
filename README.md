# Zahid Hassan Tushar — Personal Academic Website

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Live-4fc3f7?style=flat-square)](https://zhtushar23.github.io)
[![License: MIT](https://img.shields.io/badge/License-MIT-lightgrey?style=flat-square)](LICENSE)

Personal academic website for **Zahid Hassan Tushar**, PhD Candidate in Information Systems (AI/ML) at the University of Maryland Baltimore County (UMBC).

## 🔬 Research Focus

Foundation Models · Generative AI · Self-Supervised Learning · Multimodal Learning ·
Trustworthy AI · Remote Sensing · Medical Imaging

## 📁 Repository Structure

```
.
├── index.html              # Main website
├── assets/
│   ├── css/
│   │   └── style.css       # Styles (CSS variables, responsive)
│   ├── js/
│   │   └── main.js         # Interactivity (scroll reveal, filter, nav)
│   └── img/                # Images (add profile photo here)
│       └── profile.jpg     # (add your photo)
├── README.md
└── LICENSE
```

## 🚀 Deployment (GitHub Pages)

1. Push this repo to GitHub as `<username>.github.io` **or** any repo name.
2. Go to **Settings → Pages → Source** → select `main` branch, root folder.
3. Your site will be live at `https://<username>.github.io`.

### Custom Domain (Optional)

1. Add a `CNAME` file to the root with your domain, e.g.:
   ```
   zahidhtushar.com
   ```
2. Configure your DNS provider with a CNAME record pointing to `<username>.github.io`.

## ✏️ Customization Guide

### Update Contact Links
In `index.html`, search for placeholder links and update:
```html
href="mailto:ztushar1@umbc.edu"
href="https://www.linkedin.com/in/zahid-hassan-tushar-023/"
href="https://github.com/zhtushar23"
```

### Add Profile Photo
1. Add `profile.jpg` to `assets/img/`
2. In `index.html`, replace the `.hero-sphere` div with:
   ```html
   <img src="assets/img/profile.jpg" alt="Zahid Hassan Tushar" class="hero-photo"/>
   ```
3. Add to `style.css`:
   ```css
   .hero-photo { width:280px; height:280px; border-radius:50%; object-fit:cover; border:3px solid var(--accent); }
   ```

### Add CV PDF
Place your CV as `assets/CV_Zahid_Hassan_Tushar.pdf` — the "Download CV" button will work automatically.

### Add New Publications
Copy a `.pub-item` block in `index.html` and update:
```html
<div class="pub-item" data-type="conference">  <!-- or journal / poster -->
  <span class="pub-year">2026</span>
  <div class="pub-body">
    <span class="pub-venue venue-top">Venue Name</span>
    <h4>Paper Title</h4>
    <p class="pub-authors"><strong>Zahid Hassan Tushar</strong>, Co-Author</p>
  </div>
</div>
```

## 🎨 Theme

- **Colors**: Deep space dark background with cyan (`#4fc3f7`) accents
- **Typography**: Playfair Display (headings) + DM Mono (labels) + DM Sans (body)
- **Responsive**: Mobile-friendly, hamburger nav on small screens

## 📬 Contact

- Email: zushar1@umbc.edu  
- Location: Baltimore, Maryland  
- [LinkedIn](https://www.linkedin.com/in/zahid-hassan-tushar-023/) · [GitHub](https://github.com/zhtushar23)

---

*Actively seeking Postdoctoral and Assistant Professor positions (2026).*
