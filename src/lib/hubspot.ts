// إرسال الليدز لـ HubSpot Forms API من المتصفح.
// الأمان: الـ endpoint ده عام ومصمم للاستخدام من المتصفح (portalId + formId مش أسرار).
// ممنوع تستخدم Private App token هنا نهائياً.
// Docs: https://developers.hubspot.com/docs/api/marketing/forms

export interface LeadPayload {
  name: string;
  phone: string;
  sector: string;
}

const PORTAL_ID = import.meta.env.PUBLIC_HUBSPOT_PORTAL_ID as string | undefined;
const FORM_ID = import.meta.env.PUBLIC_HUBSPOT_FORM_ID as string | undefined;
const REGION = import.meta.env.PUBLIC_HUBSPOT_REGION as string | undefined;
const HUBSPOT_ENDPOINT =
  REGION && /^[a-z0-9-]+$/.test(REGION)
    ? `https://api-${REGION}.hsforms.com/submissions/v3/integration/submit`
    : undefined;
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const;

export const hubspotConfigured = Boolean(PORTAL_ID && FORM_ID && HUBSPOT_ENDPOINT);

function persistUtmValues(): void {
  const query = new URLSearchParams(window.location.search);
  const hasUtmValues = UTM_KEYS.some((key) => query.get(key));
  if (!hasUtmValues) return;

  UTM_KEYS.forEach((key) => {
    const value = query.get(key);
    try {
      if (value) {
        window.sessionStorage.setItem(key, value);
      } else {
        window.sessionStorage.removeItem(key);
      }
    } catch {
      // UTM values from the current URL remain available if storage is unavailable.
    }
  });
}

function readUtmValues(): { name: string; value: string }[] {
  const query = new URLSearchParams(window.location.search);

  return UTM_KEYS.flatMap((name) => {
    const fromQuery = query.get(name);
    if (fromQuery) return [{ name, value: fromQuery }];

    try {
      const saved = window.sessionStorage.getItem(name);
      return saved ? [{ name, value: saved }] : [];
    } catch {
      return [];
    }
  });
}

persistUtmValues();

export async function submitLead(lead: LeadPayload): Promise<void> {
  if (!PORTAL_ID || !FORM_ID || !HUBSPOT_ENDPOINT) throw new Error('HUBSPOT_NOT_CONFIGURED');
  const fields = [
    { name: 'firstname', value: lead.name },
    { name: 'hs_whatsapp_phone_number', value: lead.phone.replace(/[\s-]/g, '').replace(/^(\+?20|0)?(?=1\d{9}$)/, '+20') },
    { name: 'sector', value: lead.sector },
    ...readUtmValues(),
    { name: 'source_page', value: window.location.pathname },
  ];

  const res = await fetch(
    `${HUBSPOT_ENDPOINT}/${PORTAL_ID}/${FORM_ID}`,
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
