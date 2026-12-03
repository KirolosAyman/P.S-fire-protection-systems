# P.S Fire Protection Systems: Website

موقع static (Astro + Tailwind) عربي RTL، مستضاف على GitHub Pages وCloudflare Workers، والليدز بتروح HubSpot CRM.

## تشغيل محلي

```bash
npm install
cp .env.example .env   # املا PUBLIC_HUBSPOT_PORTAL_ID و PUBLIC_HUBSPOT_FORM_ID
npm run dev
```

## النشر (GitHub Pages وCloudflare Worker)

1. ارفع المشروع على GitHub (branch `main`).
2. Settings > Pages > Source: **GitHub Actions**.
3. Settings > Secrets and variables > Actions > **Variables**: ضيف `PUBLIC_HUBSPOT_PORTAL_ID`, `PUBLIC_HUBSPOT_FORM_ID`, و`PUBLIC_HUBSPOT_REGION`.
4. أضف GitHub **Secrets** باسم `CLOUDFLARE_API_TOKEN` و`CLOUDFLARE_ACCOUNT_ID` لنشر Worker.
5. أي push على main يبني الموقع وينشره على GitHub Pages وCloudflare Worker. لو أسرار Cloudflare مش موجودة، نشر Worker بيتخطى مع تحذير، ونشر Pages يفضل شغال.

## وثائق

- `docs/ARCHITECTURE.md`: الهيكل وقرارات التصميم
- `docs/TODO.md`: الأجزاء الناقصة (للـAI agent أو للفريق)
- `SECURITY.md`: قواعد الأمان (اقراها قبل أي تعديل)
