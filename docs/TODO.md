# TODO: الأجزاء الناقصة

مرتبة بالأولوية. الـAI agent يكمل من فوق لتحت، ويقرا `SECURITY.md` الأول.

## محتاجة قرار / بيانات من الشركاء (blocking للمحتوى)
- [ ] الاسم النهائي والهوية (وسيط ولا اسم الشركة المنفذة) → `src/config/site.ts`
- [ ] أرقام الموبايل/واتساب/الإيميل/العنوان الحقيقية → `site.ts`
- [ ] اللوجو بصيغة SVG أو PNG شفاف → `public/` وتحديث `Header.astro` و favicon
- [ ] نصوص تفصيلية لكل خدمة وقطاع + صور حقيقية لمشاريع
- [ ] الاعتمادات والشهادات والتراخيص (لصفحة من نحن)
- [ ] الدومين (لو هيشتروا دومين مخصص) → `SITE_URL` / `BASE_PATH` / `robots.txt`

## HubSpot (محتاج حساب)
- [x] إنشاء الفورم وأخذ Portal ID و Form ID → GitHub Variables (`149913601` / `26672d68-381a-4ca1-80f0-fa5375cf3c79`، مركز البيانات `eu1`)
- [x] إرسال `sector` وحقول UTM و`source_page` كحقول مستقلة من `src/lib/hubspot.ts`، مع حفظ UTM في `sessionStorage`
- [ ] Pipeline للصفقات: جديد → تم التواصل → معاينة → أحيل للشركة → تم التعاقد → عمولة مستلمة
- [ ] Workflow إشعار فوري (إيميل/واتساب) عند ليد جديد
- [ ] تفعيل spam protection في إعدادات الفورم

## تقنية
- [ ] Cloudflare Turnstile في `LeadForm` (+ تحديث CSP)
- [ ] GA4 + Meta Pixel + Google Ads conversion (+ تحديث CSP + أحداث `generate_lead` عند النجاح، مكان الـTODO في LeadForm)
- [ ] صفحات هبوط للحملات: `/lp/factories/`, `/lp/schools/` (فورم واحد، بدون قائمة تنقل)
- [ ] صفحة سياسة الخصوصية (ضرورية للإعلانات)
- [ ] صفحات SEO لكل خدمة/قطاع/منطقة (العاشر، 6 أكتوبر، برج العرب...)
- [ ] تحويل الصور لـWebP، وإضافة OG image
- [ ] نسخة إنجليزي (اختياري)
- [ ] Lighthouse ≥ 90 على الموبايل

## أمان (راجع SECURITY.md)
- [ ] 2FA على GitHub وHubSpot
- [ ] Branch protection على main
- [ ] تشديد CSP (إزالة unsafe-inline بـhashes) أو Cloudflare headers
