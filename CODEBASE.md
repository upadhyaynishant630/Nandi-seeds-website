```
Nandi-seeds-website
├─ .oxlintrc.json                         — Oxlint configuration.
├─ README.md                               — Project setup and development notes.
├─ index.html                              — Vite HTML entry point.
├─ package-lock.json                       — Locked npm dependency versions.
├─ package.json                            — Scripts and project dependencies.
├─ public
│  ├─ favicon.ico                          — Browser favicon.
│  ├─ images
│  │  ├─ README.md                         — Public image asset notes.
│  │  ├─ about
│  │  │  └─ seed-facility.jpg              — About-page seed facility image.
│  │  ├─ gallery
│  │  │  ├─ agri-expo.jpg                  — Agricultural expo gallery image.
│  │  │  ├─ field-demo.jpg                 — Field demonstration gallery image.
│  │  │  ├─ grower-meet.jpg                — Grower meeting gallery image.
│  │  │  ├─ harvest-visit.jpg              — Harvest visit gallery image.
│  │  │  ├─ processing-unit.jpg            — Processing unit gallery image.
│  │  │  └─ seed-lab.jpg                  — Seed laboratory gallery image.
│  │  ├─ hero
│  │  │  └─ hero-field.jpg                 — Homepage hero field photograph.
│  │  ├─ logo
│  │  │  ├─ Biostand-logo.png              — Biostand partner logo.
│  │  │  ├─ nandi-seeds-logo-transparent.png — Transparent Nandi Seeds logo.
│  │  │  ├─ nandi-seeds-logo.png           — Standard Nandi Seeds logo.
│  │  │  ├─ nandi-seeds-logo1.svg          — Alternate vector Nandi Seeds logo.
│  │  │  └─ virtumedia-logo.png            — Virtumedia partner/developer logo.
│  │  ├─ products
│  │  │  ├─ HHB 67 IMP                     — HHB 67 IMP showcase images.
│  │  │  ├─ HHB67.png                      — HHB 67 packshot.
│  │  │  ├─ Hi Pearl 51                    — Hi Pearl 51 showcase images.
│  │  │  ├─ Hi-Pearl 51 Packshot.png       — Hi Pearl 51 packshot.
│  │  │  ├─ Nandi 31                       — Nandi 31 showcase images.
│  │  │  ├─ Nandi 5 IMP                    — Nandi 5 IMP showcase images.
│  │  │  ├─ Nandi 52                       — Nandi 52 showcase images.
│  │  │  ├─ Nandi 61                       — Nandi 61 showcase images.
│  │  │  ├─ Nandi 64                       — Nandi 64 showcase images.
│  │  │  ├─ Nandi 65                       — Nandi 65 showcase images.
│  │  │  ├─ Nandi 75                       — Nandi 75 showcase images.
│  │  │  ├─ Nandi 99                       — Nandi 99 showcase images.
│  │  │  ├─ Nandi-11 Packshot.png          — Nandi 11 packshot.
│  │  │  ├─ Nandi-31 Packshot.png          — Nandi 31 packshot.
│  │  │  ├─ Nandi-5 Packshot.png           — Nandi 5 packshot.
│  │  │  ├─ Nandi-52 Packshot.png          — Nandi 52 packshot.
│  │  │  ├─ Nandi-61 Packshot.png          — Nandi 61 packshot.
│  │  │  ├─ Nandi-64 Packshot.png          — Nandi 64 packshot.
│  │  │  ├─ Nandi-65 Packshot.png          — Nandi 65 packshot.
│  │  │  ├─ Nandi-75 Packshot.png          — Nandi 75 packshot.
│  │  │  ├─ Nandi-99 Packshot.png          — Nandi 99 packshot.
│  │  │  ├─ berseem-nandi-harit.jpg        — Berseem Nandi Harit product image.
│  │  │  ├─ biology Seeds
│  │  │  │  └─ fwdcornproductdetails       — Biological and hybrid maize packshots.
│  │  │  ├─ chilli-hybrid-nandi-tej.jpg    — Chilli Tej product image.
│  │  │  ├─ cucumber-hybrid-nandi-green.jpg — Cucumber Green product image.
│  │  │  ├─ gram-nandi-veer.jpg            — Gram Veer product image.
│  │  │  ├─ maize-fodder-nandi-chara.jpg   — Maize fodder Chara product image.
│  │  │  ├─ maize-hybrid-nandi-555.jpg     — Maize hybrid 555 product image.
│  │  │  ├─ mustard-nandi-pili.jpg         — Mustard Pili product image.
│  │  │  ├─ okra-hybrid-nandi-shakti.jpg   — Okra Shakti product image.
│  │  │  ├─ paddy-hybrid-nandi-dhan.jpg    — Paddy Dhan product image.
│  │  │  ├─ product-carousel               — Nandi 11 carousel images.
│  │  │  ├─ soybean-nandi-sona.jpg         — Soybean Sona product image.
│  │  │  ├─ tomato-hybrid-nandi-204.jpg    — Tomato 204 product image.
│  │  │  └─ wheat-nandi-shresth.jpg        — Wheat Shresth product image.
│  │  └─ virtumedia-favicon.png            — Virtumedia favicon asset.
│  └─ videos
│     └─ nandi-farmer-field.mp4            — Homepage/field-section video.
├─ server
│  └─ server.cjs                           — Express API and email/server configuration.
├─ src
│  ├─ App.css                              — App shell and shared page blocks.
│  ├─ App.jsx                              — Root route table and global layout.
│  ├─ component
│  │  ├─ FloatingSocial.css                — Floating quick-action styles.
│  │  ├─ FloatingSocial.jsx                — Floating phone/WhatsApp/social actions.
│  │  ├─ Footer.css                        — Footer layout and typography.
│  │  ├─ Footer.jsx                        — Shared footer and seed-range links.
│  │  ├─ Navbar.css                        — Header and slide-out menu styles.
│  │  ├─ Navbar.jsx                        — Navigation, menu, and route theme handling.
│  │  ├─ PageCta.jsx                       — Reusable closing call-to-action section.
│  │  ├─ PageHero.jsx                      — Reusable inner-page hero banner.
│  │  ├─ ProductCard.css                   — Shared product-card hover and layout styles.
│  │  ├─ ProductCard.jsx                   — Seed catalogue product card.
│  │  ├─ ScrollToTop.jsx                   — Resets viewport position on route changes.
│  │  └─ ui
│  │     ├─ InteractivePrimitives.css      — Shared button and editorial primitive styles.
│  │     └─ InteractivePrimitives.jsx      — Reusable botanical and interactive UI components.
│  ├─ data
│  │  ├─ products.js                       — Complete product catalogue and slug helpers.
│  │  └─ siteData.js                       — Navigation, contact, services, stats, and FAQs.
│  ├─ index.css                            — Global design tokens and reset styles.
│  ├─ main.jsx                             — React browser entry point.
│  ├─ pages
│  │  ├─ About.jsx                         — Company and certification page.
│  │  ├─ Contact.jsx                       — Enquiry form and contact details.
│  │  ├─ Dealers.jsx                       — Dealer-network information and application.
│  │  ├─ Gallery.jsx                       — Field and facility image gallery.
│  │  ├─ Home.css                          — Homepage-specific editorial styles.
│  │  ├─ Home.jsx                          — Homepage content and all-seed catalogue.
│  │  ├─ NotFound.jsx                      — Fallback 404 page.
│  │  ├─ ProductDetail.jsx                 — Individual seed variety detail page.
│  │  ├─ Products.jsx                      — Seeds catalogue and Biological coming-soon state.
│  │  └─ Services.jsx                      — Agri solutions, process, and FAQs.
│  ├─ styles
│  │  └─ editorial.css                     — Shared inner-page editorial styles.
│  └─ utils
│     └─ submitEnquiry.js                  — Shared contact/dealer enquiry submission logic.
├─ vercel.json                             — Vercel routing/deployment configuration.
└─ vite.config.js                          — Vite and React plugin configuration.

```
