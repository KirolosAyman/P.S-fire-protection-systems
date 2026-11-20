# Architecture

## نظرة عامة

```
زائر (Google Ads / Meta / LinkedIn / SEO)
        │
        ▼
 GitHub Pages (static: Astro build)
        │  submit (fetch, JSON)
        ▼
 HubSpot Forms API (public endpoint)  ──►  HubSpot CRM (Contacts + Deal pipeline)
        │
        └─► (لاحقاً) Workflow: إشعار واتساب/إيميل + تعيين مسؤول
```

مفيش سيرفر خاص بينا. ده قرار مقصود للأمان والتكلفة (صفر باك إند = صفر سطح هجوم).

## الـStack

| الجزء | الاختيار | السبب |
|---|---|---|
| Framework | Astro 5 (static) | سريع جداً، JS قليل، SEO ممتاز |
| Styling | Tailwind CSS v4 | سرعة بناء، RTL سهل |
| Font | Cairo (محلي via fontsource) | عربي واضح، بدون طلبات خارجية |
| Hosting | GitHub Pages + Actions | مجاني |
| CRM | HubSpot Free | فورمز + Contacts + Pipeline مجاناً |

## هيكل الفولدرات

```
src/
  config/site.ts        ← كل البيانات والنصوص المشتركة (عدّل هنا)
  lib/hubspot.ts        ← إرسال الليد لـHubSpot (أهم ملف)
  lib/url.ts            ← روابط تحترم BASE_PATH + رابط واتساب
  layouts/Base.astro    ← <head>, SEO, CSP, الهيدر/الفوتر
  components/           ← Header, Footer, WhatsAppButton, LeadForm
  pages/                ← index, services, sectors, about, contact, 404
  styles/global.css     ← Tailwind theme (ألوان البراند)
docs/                   ← ARCHITECTURE, TODO
.github/workflows/      ← deploy.yml (نشر) + dependabot.yml
```

## تدفق الليد

1. الزائر يملا `LeadForm` (في الهيرو أو صفحة التواصل).
2. فحوصات client: honeypot، تحقق اسم/موبايل، cooldown.
3. `submitLead()` يبعت لـ HubSpot ومعاه الصفحة والـUTM (حالياً جوه حقل `message`).
4. HubSpot يعمل/يحدّث Contact. الفريق يتابع من الـCRM.

## قرارات تصميم

- **الصفحات بتستخدم `url()`** مش `/path` مباشرة، عشان الموقع يشتغل على `user.github.io/repo/` وعلى دومين مخصص بدون تعديل.
- **كل المحتوى في `site.ts`** عشان الـAI agent أو الفريق يغيّر النصوص من مكان واحد.
- **UTM بيتحفظ مع الليد** عشان نعرف أي حملة جابت العميل (أهم رقم للتسويق).
