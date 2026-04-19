import { jsonLdStringify } from "@/lib/seo";

const software = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "ScopeGuard AI",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  offers: {
    "@type": "Offer",
    price: "9.00",
    priceCurrency: "USD",
  },
  description:
    "AI-powered scope creep detection for freelancers and agencies. Checks client requests against contracts and drafts professional replies.",
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "ScopeGuard AI",
  url: "https://scopeguard.ai",
};

const faq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How accurate is the AI?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Accuracy depends on how clearly your contract is written. When language is ambiguous, ScopeGuard lowers confidence and may mark a request as UNCLEAR.",
      },
    },
    {
      "@type": "Question",
      name: "Is my contract data safe?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Contract text is processed on secure infrastructure. Optional encryption keys can be configured so stored text is ciphertext at rest.",
      },
    },
  ],
};

export function JsonLd() {
  const payload = [software, organization, faq];
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: jsonLdStringify(payload) }}
    />
  );
}
