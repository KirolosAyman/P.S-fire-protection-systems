# Security

## القواعد الصلبة (ممنوع كسرها)

1. **لا أسرار في الريبو ولا في الـbuild.** أي متغير `PUBLIC_*` بيظهر للعالم كله. ممنوع Private App token أو API key خاص أو باسورد.
2. **HubSpot:** نستخدم Forms API العام فقط (`portalId` + `formId`). ممنوع نهائياً استدعاء HubSpot CRM API بـtoken من المتصفح.
3. **لا `innerHTML` / `set:html` بمحتوى جاي من المستخدم.** نستخدم `textContent` دايماً.
4. **كل لينك خارجي** `target="_blank"` لازم يكون معاه `rel="noopener noreferrer"`.
5. **أي سكريبت طرف تالت** (GA4, Meta Pixel...) لازم يتضاف لـCSP في `Base.astro` بدومين محدد، وميتضافش إلا بعد موافقة.
6. **أي dependency جديدة** تتراجع قبل الإضافة؛ Dependabot مفعّل أسبوعياً.

## اللي موجود فعلاً

- CSP عبر `<meta>` و`public/_headers` (connect-src محدد لـ HubSpot US/EU، `object-src 'none'`، `base-uri 'self'`).
- Honeypot + cooldown 60 ثانية + تحقق من المدخلات في الفورم.
- Fonts محلية (مفيش طلبات لـGoogle Fonts).
- GitHub Actions بأقل صلاحيات (`contents: read`).
- `.env` في `.gitignore`.

## حدود معروفة (GitHub Pages)

- مفيش custom HTTP headers (HSTS, X-Frame-Options, frame-ancestors). حل: Cloudflare (مجاني) قدام الدومين مع Transform Rules.
- الحماية من السبام على الفورم من جهة الـclient ضعيفة بطبيعتها. التحسين: Cloudflare Turnstile + تفعيل spam protection في HubSpot.
- فعّل **Enforce HTTPS** في Pages، وفعّل **2FA** على حساب GitHub وHubSpot، وفعّل **Branch protection** على main.

## الإبلاغ عن ثغرة

TODO: إيميل الأمان.
