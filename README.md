# P.S Fire Protection Systems: Website

موقع static (Astro + Tailwind) عربي RTL، مستضاف على GitHub Pages، والليدز بتروح HubSpot CRM.

## تشغيل محلي

```bash
npm install
cp .env.example .env   # املا PUBLIC_HUBSPOT_PORTAL_ID و PUBLIC_HUBSPOT_FORM_ID
npm run dev
```

## النشر (GitHub Pages)

1. ارفع المشروع على GitHub (branch `main`).
2. Settings > Pages > Source: **GitHub Actions**.
3. Settings > Secrets and variables > Actions > **Variables**: ضيف `PUBLIC_HUBSPOT_PORTAL_ID` و `PUBLIC_HUBSPOT_FORM_ID`.
4. عدّل `SITE_URL` و `BASE_PATH` في `.github/workflows/deploy.yml` (و `public/robots.txt`).
5. أي push على main = نشر تلقائي.

## وثائق

- `docs/ARCHITECTURE.md`: الهيكل وقرارات التصميم
- `docs/TODO.md`: الأجزاء الناقصة (للـAI agent أو للفريق)
- `SECURITY.md`: قواعد الأمان (اقراها قبل أي تعديل)
