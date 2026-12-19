import type { Metadata } from 'next';
import { createServerSupabaseClient } from '@/lib/supabase-server';
import { MarketingHome } from '@/components/marketing/MarketingHome';
import { isFeatureEnabled } from '@/lib/feature-flags';
import { isAfter90FlagOn } from '@/lib/after-90/config';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const HOME_SHARE_TITLE = "AI Cancer Navigation for Families, Built First for Rare Women's Cancers";
const HOME_SHARE_DESCRIPTION =
  "Guiding families through the first 72 hours, record gathering, and second opinion intake for any cancer diagnosis. Built first for rare women's cancers.";

export const metadata: Metadata = {
  title: {
    absolute: "AI Cancer Navigation for Families | Built First for Rare Women's Cancers | OncoKind",
  },
  description: HOME_SHARE_DESCRIPTION,
  alternates: {
    canonical: 'https://www.oncokind.com/',
  },
  openGraph: {
    title: HOME_SHARE_TITLE,
    description: HOME_SHARE_DESCRIPTION,
    url: 'https://www.oncokind.com/',
    type: 'website',
    images: [
      {
        url: 'https://www.oncokind.com/og-home.png',
        width: 1200,
        height: 630,
        alt: 'OncoKind Cancer Profile preview',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_SHARE_TITLE,
    description: HOME_SHARE_DESCRIPTION,
  },
  keywords: [
    'how to read a pathology report',
    'questions to ask oncologist',
    'cancer caregiver tools',
    'how to appeal cancer insurance denial',
    'clinical trial matching',
    'cancer caregiver support',
    'pathology report translation',
    'oncology appointment preparation',
  ],
};

const jsonLdFAQ = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Is this medical advice? Can I trust what OncoKind tells me?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'OncoKind is an educational preparation tool. It helps you understand what your loved one\'s report says and what questions to bring to your oncologist. It is not a substitute for medical advice and never tries to be. Every output is guideline-informed and sourced from public education materials such as NCI resources. Your oncology team remains your primary guide.',
      },
    },
    {
      '@type': 'Question',
      name: "What happens to my loved one's medical records after I upload them?",
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Your raw file is not retained after processing. We extract what\'s needed to build your Cancer Profile, then the document is removed. Storage is encrypted. We have never retained raw PHI and our architecture is designed so that we can\'t.',
      },
    },
    {
      '@type': 'Question',
      name: "I'm not very tech-savvy. Is this hard to use?",
      acceptedAnswer: {
        '@type': 'Answer',
        text: "The core experience is: upload a PDF, read the plain-English summary, review your question list. That's it. You can see exactly what the output looks like in the sample demo on this page before you create an account. If you can send an email attachment, you can use OncoKind.",
      },
    },
    {
      '@type': 'Question',
      name: 'My oncologist is very thorough. Do I really need this?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Most oncologists are thorough, and most appointments are 15 to 20 minutes long, while the family is still processing the diagnosis. OncoKind doesn't replace your oncologist. It helps you arrive at the appointment with the right questions and understand what you heard afterward.",
      },
    },
    {
      '@type': 'Question',
      name: "What does 'free' actually include?",
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Up to 3 reports in the first 30 days and a Cancer Profile. Trial lists on diagnosis pages are free for everyone. Matching to your case is a top 3 preview on Explorer. Doctor Prep Sheet PDFs, full matching, and Insurance Denial Defense are on Caregiver Pro.',
      },
    },
  ],
};

const jsonLdSoftware = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'OncoKind',
  applicationCategory: 'HealthApplication',
  operatingSystem: 'Web',
  description:
    'OncoKind translates pathology reports into plain English and helps families prepare for oncology visits, without survival statistics and without fear.',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    description: 'Free tier. One scan, Cancer Profile, limited trial matching preview',
  },
  url: 'https://www.oncokind.com',
};

const jsonLdOrg = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'OncoKind',
  url: 'https://www.oncokind.com',
  logo: 'https://www.oncokind.com/logo.png',
  contactPoint: {
    '@type': 'ContactPoint',
    email: 'support@oncokind.com',
    contactType: 'customer support',
  },
};

export default async function HomePage() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFAQ) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSoftware) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrg) }}
      />
      <MarketingHome
        signedIn={!!user}
        showFirst72Hours={isFeatureEnabled('feature_first_72_hours')}
        recordsVaultOn={isAfter90FlagOn('recordsVault')}
        keepPlanOn={isAfter90FlagOn('keepPlan')}
      />
    </>
  );
}
