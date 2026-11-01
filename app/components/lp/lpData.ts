export const CLINIC_WA_PHONE = "2349159188094";

export function waLink(message: string) {
  return `https://wa.me/${CLINIC_WA_PHONE}?text=${encodeURIComponent(message)}`;
}

export interface LpExpectStep {
  title: string;
  desc: string;
}

export interface LpFaq {
  q: string;
  a: string;
}

export interface LpResult {
  label: string;
  image: string;
  imageAlt: string;
}

export interface LpArea {
  label: string;
  desc: string;
}

/** Optional plain-language explainer for services a cold audience may not know */
export interface LpAbout {
  title: string;
  body: string;
  areas: LpArea[];
}

export interface LpService {
  slug: string;
  /** matches a Cal.com "Which treatment?" value + shown in booking notes */
  treatmentLabel: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  subcopy: string;
  image: string;
  imageAlt: string;
  benefits: string[];
  expect: LpExpectStep[];
  faqs: LpFaq[];
  waMessage: string;
  /** Real consent-approved results. Populate as photos come in; the section
      renders only when this list is non-empty. */
  results?: LpResult[];
  about?: LpAbout;
  treatments?: LpTreatments;
  team?: LpTeam;
  /** Overrides the credential line under the hero CTAs (default says
      "Non-surgical", which is wrong for services that include surgery) */
  trustLine?: string;
}

export const DEFAULT_TRUST_LINE = "Led by Dr. Ral Abana, GMC (UK) · Non-surgical · Lagos & Abuja";

export interface LpTreatment {
  title: string;
  desc: string;
}

/** A themed set of treatments shown beside one image. Rows alternate image
    side on desktop; items are numbered continuously across groups. */
export interface LpTreatmentGroup {
  title: string;
  /** Rendered at 4:3, so crop the source to 4:3 to control the framing */
  image: string;
  imageAlt: string;
  items: LpTreatment[];
}

export interface LpTreatments {
  title: string;
  intro: string;
  groups: LpTreatmentGroup[];
}

export interface LpTeam {
  title: string;
  body: string;
  image: string;
  imageAlt: string;
  /** Intrinsic size, so a group photo shows uncropped */
  width: number;
  height: number;
}

export const LP_SERVICES: LpService[] = [
  {
    slug: "hair-restoration",
    treatmentLabel: "Hair Restoration",
    metaTitle: "Hair Restoration in Lagos & Abuja | Reverse Aesthetics",
    metaDescription:
      "Natural hair restoration in Lagos & Abuja — transplant, non-surgical regeneration, and hairline design by a medical-led team. Book your assessment.",
    eyebrow: "Hair Restoration & Scalp Health · Lagos & Abuja",
    h1: "Restore your confidence.",
    subcopy:
      "Give your hair the attention it deserves. At Reverse Aesthetics™, we combine medical expertise, regenerative approaches and evolving advancements in hair restoration to offer a range of non-surgical options for hair and scalp care.",
    image: "/images/hair-restoration/scalp-exam-hero.avif",
    imageAlt: "A specialist examining a patient's scalp with a handheld trichoscope",
    benefits: [
      "Natural-looking density and hairline design",
      "Surgical transplant & non-surgical regeneration",
      "Root-cause diagnosis before any plan",
      "Aftercare for long-term hair health",
    ],
    expect: [
      { title: "Book your assessment", desc: "Pick a clinic and time, or message us on WhatsApp." },
      { title: "Scalp & follicle review", desc: "We assess your hair loss and its cause in person." },
      { title: "Your restoration plan", desc: "A realistic plan for density, direction, and recovery." },
    ],
    faqs: [
      { q: "Will it look natural?", a: "Yes — our priority is a hairline and density that suit your face and features." },
      { q: "Surgical or non-surgical?", a: "Both are available. We recommend the right approach after your assessment." },
      { q: "How long is recovery?", a: "It varies by procedure. We outline recovery and aftercare clearly before we begin." },
    ],
    waMessage: "Hi Reverse Aesthetics, I'd like to book a Hair Restoration assessment.",
    // The clinic performs surgical transplants, so not "Non-surgical"
    trustLine: "Led by Dr. Ral Abana, GMC (UK) · Specialist team · Lagos & Abuja",
    treatments: {
      title: "Our hair restoration treatments",
      intro:
        "Our team of specialists provides personalised assessments and treatment plans tailored to individual hair concerns and scalp conditions.",
      groups: [
        {
          title: "Regenerative treatments",
          image: "/images/hair-restoration/regenerative-treatment.avif",
          imageAlt: "A Reverse Aesthetics clinician performing a regenerative scalp treatment",
          items: [
            {
              title: "PRP Hair Restoration",
              desc: "Platelet-Rich Plasma (PRP) uses components derived from your own blood as part of a regenerative approach to scalp care. It may help support hair growth and improve hair density in suitable candidates.",
            },
            {
              title: "Exosome Hair Restoration",
              desc: "An emerging regenerative approach exploring the use of cell-signalling particles in hair and scalp care. Treatment suitability and the available evidence are assessed carefully before recommendations are made.",
            },
            {
              title: "Stem Cell-Based Hair Treatments",
              desc: "Explore regenerative approaches being investigated for hair restoration and scalp health. Our specialists assess the available treatment options, suitability and clinical evidence before recommending an approach.",
            },
          ],
        },
        {
          title: "Scalp health & assessment",
          image: "/images/hair-restoration/trichology-assessment.avif",
          imageAlt: "A trichoscope examining hair follicles, magnified on a tablet screen",
          items: [
            {
              title: "Treatment of Scalp Conditions",
              desc: "We assess and manage a range of scalp concerns, including scalp bumps, inflammation, itching, flaking and Acne Keloidalis Nuchae (AKN), with individualised treatment plans.",
            },
            {
              title: "Trichology & Hair Loss Assessment",
              desc: "Understanding the cause of hair loss is the first step towards appropriate care. Our specialists offer scalp examinations and hair assessments to help identify potential causes and guide personalised treatment recommendations.",
            },
          ],
        },
      ],
    },
    team: {
      title: "Our specialist team",
      body: "Our team of highly trained doctors and specialists is available to guide you through your hair restoration journey. We combine clinical experience, detailed assessments and personalised care to help you make informed decisions about your hair and scalp health.",
      image: "/images/team/clinical-team.avif",
      imageAlt: "The Reverse Aesthetics clinical team at the clinic",
      width: 1412,
      height: 784,
    },
    results: [
      {
        label: "Fuller hairline",
        image: "/images/results/hair-restoration-4.avif",
        imageAlt: "Before and after hair restoration at Reverse Aesthetics, showing receded temples filled into a fuller hairline",
      },
      {
        label: "Hairline regrowth",
        image: "/images/results/hair-restoration.avif",
        imageAlt: "Before and after hair restoration at Reverse Aesthetics, showing regrowth along a receding front hairline",
      },
      {
        label: "Temple regrowth",
        image: "/images/results/hair-restoration-2.avif",
        imageAlt: "Before and after hair restoration at Reverse Aesthetics, showing hair regrown over a thinning temple",
      },
      {
        label: "Restored density",
        image: "/images/results/hair-restoration-3.avif",
        imageAlt: "Before and after hair restoration at Reverse Aesthetics, showing a sparse scalp restored to fuller density",
      },
    ],
  },
  {
    slug: "dermal-fillers",
    treatmentLabel: "Dermal Fillers",
    metaTitle: "Dermal Fillers in Lagos & Abuja | Reverse Aesthetics",
    metaDescription:
      "Medical-led dermal fillers in Lagos & Abuja for natural lift, shape, and hydration. Accredited clinicians, subtle results. Book your consultation.",
    eyebrow: "Dermal Fillers · Lagos & Abuja",
    h1: "Dermal fillers, subtly done.",
    subcopy:
      "Medical-led dermal fillers for lift, shape, and hydration — designed to enhance your features, never overdo them.",
    image: "/images/services/service-dermal-fillers-square.avif",
    imageAlt: "Dermal filler treatment at Reverse Aesthetics",
    benefits: [
      "Natural lift, shape & hydration",
      "Administered by accredited clinicians",
      "Profile balancing and refinement",
      "Clear aftercare and follow-up",
    ],
    expect: [
      { title: "Book your consultation", desc: "Choose a clinic and time that works for you." },
      { title: "Assessment & plan", desc: "We assess your features and agree a natural-first plan." },
      { title: "Gentle treatment", desc: "Treatment with medical-grade products and clear aftercare." },
    ],
    faqs: [
      { q: "Will I look overdone?", a: "No — our whole philosophy is subtle enhancement that still looks like you." },
      { q: "Is it safe?", a: "We use medical-grade products and assess your suitability before any treatment." },
      { q: "How long does it last?", a: "It depends on the product and area treated — we'll explain at your consultation." },
    ],
    waMessage: "Hi Reverse Aesthetics, I'd like to book a Dermal Fillers consultation.",
    results: [
      {
        label: "Chin contour",
        image: "/images/results/dermal-filler-chin-v2.avif",
        imageAlt: "A dermal filler chin contouring result at Reverse Aesthetics",
      },
      {
        label: "Wrinkle softening",
        image: "/images/results/botox.avif",
        imageAlt: "A subtle botox rejuvenation result at Reverse Aesthetics",
      },
    ],
  },
  {
    slug: "bumps-treatment",
    treatmentLabel: "Bumps Treatment",
    metaTitle: "Bumps & Breakout Treatment in Lagos & Abuja | Reverse Aesthetics",
    metaDescription:
      "Dermatology-led treatment for acne, breakouts, and stubborn skin bumps in Lagos & Abuja. Tailored, evidence-based plans. Book your skin consultation.",
    eyebrow: "Bumps & Breakout Treatment · Lagos & Abuja",
    h1: "Clearer, calmer skin.",
    subcopy:
      "Dermatology-led treatment for acne, breakouts, and stubborn skin bumps — a tailored plan for healthier, smoother skin.",
    image: "/images/services/service-bumps-breakout-square.avif",
    imageAlt: "Skin assessment during a bumps and breakout consultation",
    benefits: [
      "Medical assessment of your skin",
      "Plans for acne, bumps & breakouts",
      "Evidence-based, skin-type-specific care",
      "Aftercare to protect your results",
    ],
    expect: [
      { title: "Book your consultation", desc: "Pick a clinic and time, or reach us on WhatsApp." },
      { title: "Skin assessment", desc: "We diagnose the cause of your bumps before treating." },
      { title: "Your skin plan", desc: "A tailored, step-wise plan with realistic milestones." },
    ],
    faqs: [
      { q: "What causes the bumps?", a: "There are many causes — we diagnose yours first, then tailor treatment to it." },
      { q: "How soon will I see results?", a: "Skin is a long game; we set realistic milestones and review your progress." },
      { q: "Is it right for my skin?", a: "We assess your skin type and history before recommending any plan." },
    ],
    waMessage: "Hi Reverse Aesthetics, I'd like to book a Bumps Treatment consultation.",
  },
  {
    slug: "facial-profile-balancing",
    treatmentLabel: "Facial Profile Balancing",
    metaTitle: "Facial Profile Balancing in Lagos & Abuja | Reverse Aesthetics",
    metaDescription:
      "Non-surgical facial profile balancing in Lagos & Abuja — jawline, chin, and proportion refinement for natural harmony. Book your consultation.",
    eyebrow: "Facial Profile Balancing · Lagos & Abuja",
    h1: "Balanced features. Naturally you.",
    subcopy:
      "Harmonize your profile, with subtle, medical-led refinements to the jawline, chin, nose, and proportions.",
    image: "/images/services/service-profile-balancing-square.avif",
    imageAlt: "Facial profile assessment at Reverse Aesthetics",
    benefits: [
      "Non-surgical profile refinement",
      "Harmony and proportion, not change",
      "Injectable & thread techniques",
      "Natural, understated results",
    ],
    expect: [
      { title: "Book your consultation", desc: "Choose a clinic and a time that suits you." },
      { title: "Assessment & photos", desc: "We map your proportions and plan subtle refinements." },
      { title: "Gentle treatment", desc: "Non-surgical treatment with clear aftercare and follow-up." },
    ],
    faqs: [
      { q: "Is this surgery?", a: "No — we focus on non-surgical, subtle refinements to balance your profile." },
      { q: "Will it look natural?", a: "Yes — proportion and harmony are the entire point, never an obvious change." },
      { q: "How much downtime?", a: "Often minimal; we explain exactly what to expect before we begin." },
    ],
    waMessage: "Hi Reverse Aesthetics, I'd like to book a Facial Profile Balancing consultation.",
    about: {
      title: "What is facial profile balancing?",
      body: "It's a non-surgical treatment that improves how your features look together in profile — the view from the side. Using dermal fillers and thread techniques, we subtly adjust the chin, jawline, nose, and cheeks so they complement each other, rather than changing any single feature.",
      areas: [
        { label: "Chin", desc: "Adds subtle projection so your profile reads defined in photos" },
        { label: "Jawline", desc: "Sharpens the jaw for a cleaner silhouette from every angle" },
        { label: "Nose", desc: "Smooths bumps or a drooping tip along the profile line — no surgery" },
        { label: "Cheeks", desc: "Restores mid-face support that frames your whole profile" },
      ],
    },
    results: [
      {
        label: "Jaw & chin definition",
        image: "/images/results/facial-profile-enhancement-4.avif",
        imageAlt: "A facial profile enhancement result defining the jaw and chin at Reverse Aesthetics",
      },
      {
        label: "Profile harmony",
        image: "/images/results/facial-profile-enhancement.avif",
        imageAlt: "A natural facial profile enhancement result at Reverse Aesthetics",
      },
      {
        label: "Balanced contours",
        image: "/images/results/facial-profile-enhancement-2.avif",
        imageAlt: "A second facial profile enhancement result at Reverse Aesthetics",
      },
      {
        label: "Refined profile",
        image: "/images/results/facial-profile-enhancement-3.avif",
        imageAlt: "A third facial profile enhancement result at Reverse Aesthetics",
      },
    ],
  },
  {
    slug: "glass-skin-facials",
    treatmentLabel: "Glass Skin Facial",
    metaTitle: "Glass Skin Facials in Lagos & Abuja | Reverse Aesthetics",
    metaDescription:
      "Glass skin facials in Lagos & Abuja — deep-cleansing, hydrating treatment for smooth, luminous, glass-skin glow. Tailored to your skin. Book now.",
    eyebrow: "Glass Skin Facials · Lagos & Abuja",
    h1: "That glass-skin glow.",
    subcopy:
      "A deep-cleansing, hydrating facial for smooth, luminous, glass-skin radiance — tailored to your skin type.",
    image: "/images/services/service-glass-skin-square.avif",
    imageAlt: "Hydrating glass-skin facial at Reverse Aesthetics",
    benefits: [
      "Deep clean + deep hydration",
      "Luminous, smooth, glass-skin finish",
      "Tailored to your skin type",
      "Relaxing, results-driven session",
    ],
    expect: [
      { title: "Book your facial", desc: "Pick a clinic and time — sessions run about 30 minutes." },
      { title: "Cleanse & treat", desc: "A deep-cleansing, hydrating facial tailored to your skin." },
      { title: "Glow & aftercare", desc: "Leave glowing, with simple aftercare to keep the results." },
    ],
    faqs: [
      { q: "How long is a session?", a: "Around 30 minutes — we'll confirm the exact time when you book." },
      { q: "Is there any downtime?", a: "Typically none — most people leave glowing and go straight back to their day." },
      { q: "How often should I come?", a: "We'll suggest a rhythm based on your skin type and goals." },
    ],
    waMessage: "Hi Reverse Aesthetics, I'd like to book a Glass Skin Facial.",
  },
];

export function getService(slug: string) {
  return LP_SERVICES.find((s) => s.slug === slug) ?? null;
}
