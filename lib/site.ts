// Presentation details that belong to the site, not to the résumé wording:
// which logo goes with which employer, and which documents the site links to.

export const LEAD_IN =
  "I align engineering teams with designers to create design systems.";

export const GITHUB_URL = "https://github.com/christianbonham";

export const LOGOS: Record<string, string> = {
  "KC Stardust, LLC": "/images/logos/logo-kcs.png",
  "Barracuda Networks": "/images/logos/logo-barracuda.svg",
  "Blue Origin": "/images/logos/logo-bo.svg",
  "Cisco Systems": "/images/logos/logo-cisco.svg",
};

// Diplomas in public/certs, keyed by the wording the résumé uses.
export const DOCUMENTS: Record<string, string> = {
  "Certificate of Specialization in Leadership & Management":
    "/certs/leadership-and-mgmt-eDiploma.pdf",
  "Leadership Principles": "/certs/leadership-principles-eDiploma.pdf",
  "Management Fundamentals": "/certs/mgmt-essentials-eDiploma.pdf",
  "Organizational Leadership": "/certs/org-leadership-eDiploma.pdf",
};
