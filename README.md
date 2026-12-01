# NOF Digital — nofdigital.com

Statik site + Decap CMS yönetim paneli. Vercel'de yayınlanır.

- `index.html` — site
- `content/*.json` — panelden düzenlenen içerik (paketler, projeler, referanslar, rakamlar, iletişim)
- `assets/` — görseller; panelden yüklenenler `assets/uploads/` klasörüne gider
- `admin/` — yönetim paneli (`/admin`)
- `api/auth.js`, `api/callback.js` — panel için GitHub ile giriş

Vercel ortam değişkenleri: `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` (GitHub OAuth App'ten).
