NOVA ARENA - GITHUB PAGES PAR HOST KAISE KAREIN

1. github.com par free account banayein.
2. New repository banayein. Naam: aapkanaam.github.io  (ya koi bhi naam). Public rakhein.
3. "uploading an existing file" par click karke is zip ki saari files upload karein
   (index.html, rules.html, styles.css, app.js, config.json, logo.png, 404.html, robots.txt, .nojekyll).
   Commit karein.
4. Repository ke Settings > Pages mein jaayein.
   Source: "Deploy from a branch", Branch: main, Folder: / (root). Save karein.
5. 1-2 minute baad website https://aapkanaam.github.io par khulegi.

DOWNLOAD LINK / VERSION BADALNA (admin ki jagah)
- Repository mein config.json kholein, pencil (Edit) icon dabayein.
- apkUrl mein apna https:// wala link, version, note aur contact bharein.
  Example:
  {
    "version": "1.1",
    "apkUrl": "https://www.mediafire.com/...",
    "note": "Naya update",
    "contact": "WhatsApp 98XXXXXXXX"
  }
- "Commit changes" dabayein. 1-2 minute mein website par naya link dikhega.
- Sirf aap hi edit kar sakte hain, kyunki repo aapke GitHub login se jura hai.

ZAROORI
- Is version mein admin folder nahi hai (GitHub par PHP nahi chalta, aur repo public hota hai).
  Kabhi bhi admin/auth.php ko public repo mein upload mat karein.
- GitHub par 2-step verification (2FA) on kar lein.
