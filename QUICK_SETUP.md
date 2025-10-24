# ⚡ Quick Setup Checklist

## ✅ CONTACT DETAILS ALREADY CONFIGURED

The landing page is ready with the following contact information:

### Contact Details

- **Phone**: +91 97548 28765
- **WhatsApp**: +91 97548 28765
- **Address**: Front of Idea Tower, Main Road, Sultanpur 464986
- **Hours**: Monday - Sunday: 9:00 AM - 9:00 PM

### Optional: Update Google Maps Link

1. Go to [Google Maps](https://maps.google.com)
2. Search for "Front of Idea Tower Main Road Sultanpur"
3. Click "Share" → Copy link
4. In `app/page.tsx`, find this line (around line 679):
   ```
   href="https://maps.google.com/?q=Front+of+Idea+Tower+Main+Road+Sultanpur+464986"
   ```
5. Replace with your exact Google Maps share link

### Test It! (5 minutes)

```bash
npm install
npm run dev
```

Open `http://localhost:3000` and verify:

- [x] Phone number is clickable and correct (+91 97548 28765)
- [x] WhatsApp button opens WhatsApp
- [ ] Language toggle works (English ⟷ Hindi)
- [ ] All sections display properly
- [ ] Mobile responsive (resize browser window)

---

## 📸 RECOMMENDED: Add Real Photos

Instead of gradient placeholders, add real images:

1. **Hero Section** - Shop front or team photo
2. **About Section** - Workshop or customer photos
3. Update the placeholder gradient boxes with actual images

Save images in `public/` folder (e.g., `public/shop.jpg`)

---

## 🚀 Deploy to Vercel (FREE)

1. Create account at [vercel.com](https://vercel.com)
2. Connect your GitHub repository
3. Click "Deploy"
4. Done! Get your live URL

---

## ⏱️ Time Required

- **Ready to deploy**: 5 minutes (just test it!)
- **With images**: 1-2 hours
- **Perfect setup**: 3-4 hours

---

## 📞 That's It!

Your landing page is configured and ready to go live! 🎉

All contact information is already in place. Just test it and deploy!
