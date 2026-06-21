# EVARICK - Personal Portfolio

A modern, minimalist portfolio website with a dark theme and neon blue accents.

## Features

- **Hero Section**: Full-screen landing with animated "EVARICK" title and smooth neon blue glow effects
- **Profile Section**: Circular profile image placeholder with glassmorphism card design
- **MLBB Section**: Gaming achievement showcase with Mythical Immortal rank
- **Social Links**: Modern buttons for Instagram, YouTube, WhatsApp, and Twitch

## Design Highlights

- Deep black background (#0A0A0A)
- Neon blue accent glow (#00D9FF)
- Glassmorphism effects
- Smooth scroll animations
- Fully responsive for mobile and desktop
- Premium futuristic aesthetic

## How to Use

1. Open `index.html` in your browser
2. Add your social media links by editing the `href="#"` attributes in the social links section
3. Add your profile image by replacing the placeholder in the profile section
4. Add your MLBB rank image by replacing the placeholder in the MLBB section

## Customization

### Adding Social Media Links

1. Open file `social-links.js`
2. Edit bagian atas file, ganti link-link ini dengan link kamu:

```javascript
const socialLinks = {
    instagram: "https://instagram.com/yourusername",  // Link Instagram kamu
    youtube: "https://youtube.com/@yourchannel",      // Link YouTube kamu
    whatsapp: "https://wa.me/6281234567890",          // Nomor WhatsApp kamu
    twitch: "https://twitch.tv/yourusername"          // Link Twitch kamu
};
```

3. Save file, dan semua link otomatis terhubung!

### Adding Profile Image

1. Taruh foto profile kamu di folder `images/` dengan nama `profile.jpg` atau `profile.png`
2. Edit file `index.html`, cari bagian `<div class="profile-image"></div>`
3. Ganti jadi:

```html
<div class="profile-image" style="background-image: url('images/profile.jpg'); background-size: cover; background-position: center;"></div>
```

### Adding Rank Image

1. Taruh gambar rank MLBB kamu (PNG transparan) di folder `images/` dengan nama `rank.png`
2. Edit file `index.html`, cari bagian `<div class="rank-image"></div>`
3. Ganti jadi:

```html
<div class="rank-image" style="background-image: url('images/rank.png');"></div>
```

## Technologies Used

- HTML5
- CSS3 (with modern features like backdrop-filter, CSS Grid, Flexbox)
- Vanilla JavaScript
- Font Awesome icons

## Browser Support

Works best on modern browsers that support:
- CSS backdrop-filter (for glassmorphism)
- Intersection Observer API
- CSS Grid and Flexbox

---

Created with minimalism and elegance in mind.
