// Sends a form submission to /api/lead. Every form on the site uses this.
export type LeadPayload = {
  source: string;
  name?: string;
  phone: string;
  business?: string;
  industry?: string;
  need?: string;
  plan?: string;
  method?: string;
  services?: string[];
};

export async function sendLead(payload: LeadPayload): Promise<boolean> {
  try {
    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export const isValidContact = (v: string) => v.trim().length >= 5;
