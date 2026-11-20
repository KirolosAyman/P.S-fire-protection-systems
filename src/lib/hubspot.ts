// إرسال الليدز لـ HubSpot Forms API من المتصفح.
// الأمان: الـ endpoint ده عام ومصمم للاستخدام من المتصفح (portalId + formId مش أسرار).
// ممنوع تستخدم Private App token هنا نهائياً.
// Docs: https://developers.hubspot.com/docs/api/marketing/forms

export interface LeadPayload {
  name: string;
  phone: string;
  email?: string;
  company?: string;
  sector?: string;
  message?: string;
}

const PORTAL_ID = import.meta.env.PUBLIC_HUBSPOT_PORTAL_ID as string | undefined;
const FORM_ID = import.meta.env.PUBLIC_HUBSPOT_FORM_ID as string | undefined;

export const hubspotConfigured = Boolean(PORTAL_ID && FORM_ID);

function readUtm(): string {
  const p = new URLSearchParams(window.location.search);
  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid'];
  const found = keys.filter((k) => p.get(k)).map((k) => `${k}=${p.get(k)}`);
  return found.join(' | ');
}

export async function submitLead(lead: LeadPayload): Promise<void> {
  if (!hubspotConfigured) throw new Error('HUBSPOT_NOT_CONFIGURED');

  // TODO: لما تتعمل custom properties في HubSpot (sector, utm_*, source_page)
  // انقل القيم دي من داخل message لحقول مستقلة.
  const utm = readUtm();
  const extra = [
    lead.sector ? `القطاع: ${lead.sector}` : '',
    `الصفحة: ${window.location.pathname}`,
    utm ? `الحملة: ${utm}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const fields = [
    { name: 'firstname', value: lead.name },
    { name: 'phone', value: lead.phone },
    ...(lead.email ? [{ name: 'email', value: lead.email }] : []),
    ...(lead.company ? [{ name: 'company', value: lead.company }] : []),
    ...(lead.sector ? [{ name: 'sector', value: lead.sector }] : []),
    ...([['utm_source','utm_source'],['utm_medium','utm_medium'],['utm_campaign','utm_campaign'],['utm_term','utm_term'],['utm_content','utm_content'],['gclid','gclid'],['fbclid','fbclid']] as const)
      .map(([key, name]) => ({ key, name, value: new URLSearchParams(window.location.search).get(key) }))
      .filter((item) => item.value)
      .map(({ name, value }) => ({ name, value: value! })),
    { name: 'source_page', value: window.location.pathname },
    { name: 'message', value: `${lead.message ?? ''}\n\n${extra}`.trim() },
  ];

  const res = await fetch(
    `https://api.hsforms.com/submissions/v3/integration/submit/${PORTAL_ID}/${FORM_ID}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fields,
        context: { pageUri: window.location.href, pageName: document.title },
      }),
    },
  );
  if (!res.ok) throw new Error(`HUBSPOT_${res.status}`);
}
