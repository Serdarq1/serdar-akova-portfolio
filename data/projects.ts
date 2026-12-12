export type Media = {
  type: "image" | "video";
  src: string;
  alt?: string;
  fit?: "cover" | "contain";
};

export type Section =
  | { kind: "fullscreen"; media: Media }
  | {
      kind: "leftBigRightStack";
      left: Media;
      right: [Media, Media];
    }
  | {
      kind: "fourGrid";
      items: [Media, Media, Media, Media];
    }
  | {
      kind: "textImage";
      title: string;
      body: string;
      media: Media;
      reversed?: boolean;
    }
  | {
      kind: "twoTopOneBottom";
      top: [Media, Media];
      bottom: Media;
    }
  | { kind: "gallery"; title?: string; items: Media[] }
  | {
      kind: "facts";
      title: string;
      items: { value: string; label: string }[];
    };

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  hero: Media;
  date: string;
  location: string;
  services: string[];
  website?: string;
  websiteLabel?: string;
  intro?: string;
  sections: Section[];
};

export const projects: Project[] = [
  {
    slug: "amble",
    title: "Amble",
    tagline: "A walking companion for iPhone and Apple Watch.",
    hero: { type: "image", src: "/amble_hero.jpg", alt: "Amble's heart mascot walking through a park" },
    date: "2026 — Present",
    location: "Worldwide, App Store",
    services: [
      "Founder",
      "Product Design",
      "Swift & SwiftUI",
      "HealthKit",
      "Apple Watch",
      "StoreKit 2",
      "Launch Marketing",
    ],
    website: "https://apps.apple.com/us/app/amble-walking-step-counter/id6793465259",
    websiteLabel: "View on the App Store",
    intro:
      "A gamified wellness app where a heart mascot reacts to your steps, sleep and recovery through Apple Health. No manual logging and no ads. I designed, built and launched it end to end, and I run its growth myself.",
    sections: [
      {
        kind: "gallery",
        items: [
          { type: "image", src: "/amble_day.jpg", alt: "Amble home screen with the mascot and daily steps" },
          { type: "image", src: "/amble_sleep.jpg", alt: "Amble sleep tracking screen" },
          { type: "image", src: "/amble_effort.jpg", alt: "Amble workout detail with heart rate zones" },
          { type: "image", src: "/amble_together.jpg", alt: "Amble challenges and leaderboard" },
        ],
      },
      {
        kind: "textImage",
        title: "A Mascot You Want to Walk For",
        body: "Moving earns coins, and coins dress up your heart. Behind the mascot is HealthKit sleep and HRV scoring that compares you with your own usual. Every character asset went through my own pipeline: AI-generated parts, vectorized in Illustrator and animated in Rive.",
        media: { type: "image", src: "/amble_wins.jpg", alt: "Amble's mascot celebrating small wins" },
      },
      {
        kind: "gallery",
        items: [
          { type: "image", src: "/amble_watch.jpg", alt: "Amble daily overview on Apple Watch" },
          { type: "image", src: "/amble_watch_workout.jpg", alt: "Amble live workout on Apple Watch" },
          { type: "image", src: "/amble_widgets.jpg", alt: "Amble home screen widgets" },
        ],
      },
      {
        kind: "facts",
        title: "Built and Marketed by One Person",
        items: [
          { value: "15", label: "screens of onboarding, shaped by teardowns of competing apps" },
          { value: "3", label: "TikTok accounts running faceless slideshow ads, with hook-first copy on every slide" },
          { value: "100%", label: "of ad scenes generated with AI image models, using Higgsfield and GPT Image" },
        ],
      },
    ],
  },
  {
    slug: "shining-brows-website",
    title: "Shining Brows Website",
    tagline: "A 3D-driven website for a beauty academy.",
    hero: { type: "image", src: "/sb_hero.png", alt: "Shining Brows hero" },
    date: "2024 — Present",
    location: "Türkiye",
    services: ["Brand Design", "UI Design", "Three.js", "Development"],
    website: "https://shiningbrowsacademy.com",
    intro:
      "A 3D-driven editorial site that pulls a beauty academy out of the generic template trap and into a premium, crafted feel — built with Next.js, Three.js, GSAP, and Lenis.",
    sections: [
      {
        kind: "fullscreen",
        media: { type: "video", src: "/sb_gallery_animation.mov" },
      },
      {
        kind: "leftBigRightStack",
        left: {
          type: "image",
          src: "/sb_product_gallery_mobile.png",
          alt: "Mobile product gallery",
        },
        right: [
          { type: "image", src: "/sb_workshops.png", alt: "Workshops" },
          { type: "video", src: "/sb_hero.mov", alt: "Ranks" },
        ],
      },
      {
        kind: "textImage",
        title: "A 3D Gallery That Sells",
        body: "Built with Three.js and tuned to feel weightless, the product gallery turns a static catalogue into a tactile showroom. Scroll-linked motion, careful materials, and meticulous easing make every interaction feel native and considered.",
        media: {
          type: "video",
          src: "/sb_product_gallery_animation.mov",
        },
      },
      {
        kind: "twoTopOneBottom",
        top: [
          { type: "image", src: "/sb_expert_map.png", alt: "Expert map" },
          {
            type: "video",
            src: "/sb_hybrid_remover_animation.mov",
            alt: "Hybrid Remover",
          },
        ],
        bottom: { type: "image", src: "/sb_workshops.png", alt: "Workshops" },
      },
      {
        kind: "textImage",
        title: "Editorial, Not Template",
        body: "Typography, grid, and white space are treated like ingredients in a print magazine — bespoke rather than borrowed. Every breakpoint was tuned by hand to keep the rhythm intact from 320px to ultrawide.",
        media: { type: "video", src: "/sb_hero.mov", alt: "Hero" },
        reversed: true,
      },
    ],
  },
  {
    slug: "shining-brows-app",
    title: "Shining Brows App",
    tagline: "A mobile-first PWA for the academy ecosystem.",
    hero: {
      type: "image",
      src: "/shiningbrows_app_mainscreen.png",
      alt: "Shining Brows app main screen",
      fit: "contain",
    },
    date: "2024 — Present",
    location: "Türkiye",
    services: ["Mobile-first PWA", "Flask", "JavaScript", "Supabase", "Twilio Video"],
    website: "https://apps.apple.com/tr/app/shining-brows-expert-portal/id6758101995",
    websiteLabel: "Visit App",
    intro:
      "A mobile-first PWA built on Flask + vanilla JS that gives experts, students, and academy admins one shared surface — fast, offline-tolerant, and installable.",
    sections: [
      {
        kind: "fullscreen",
        media: {
          type: "image",
          src: "/shiningbrows_app_mainscreen.png",
          alt: "Main screen",
          fit: "contain",
        },
      },
      {
        kind: "fourGrid",
        items: [
          {
            type: "image",
            src: "/sb_app_expert_feed.png",
            alt: "Expert feed",
            fit: "contain",
          },
          {
            type: "image",
            src: "/sb_app_products.png",
            alt: "Products",
            fit: "contain",
          },
          {
            type: "image",
            src: "/sb_app_media.png",
            alt: "Media",
            fit: "contain",
          },
          {
            type: "image",
            src: "/sb_app_world.png",
            alt: "World",
            fit: "contain",
          },
        ],
      },
      {
        kind: "textImage",
        title: "Live Workshops, Built In",
        body: "Experts join live video workshops without leaving the app. I built the system on Twilio Video, with host and participant roles, live attendance tracking, webhook-driven rooms and Krisp noise cancellation. Internal dashboards manage content, media and access.",
        media: {
          type: "image",
          src: "/sb_app_media.png",
          alt: "Media library",
          fit: "contain",
        },
        reversed: true,
      },
      {
        kind: "textImage",
        title: "One App, Three Roles",
        body: "Experts, students, and admins each get a different home — but the underlying surface is one PWA. Role-aware navigation, shared design tokens, and a tiny Flask backend keep everything moving at native speed.",
        media: {
          type: "image",
          src: "/sb_expert_app_home.png",
          alt: "Expert home",
          fit: "contain",
        },
      },
    ],
  },
  {
    slug: "velora",
    title: "Velora",
    tagline: "A SaaS platform for salons.",
    hero: { type: "image", src: "/velora_home.png", alt: "Velora dashboard" },
    date: "2026 — Present",
    location: "Türkiye",
    services: [
      "Founder & Product Engineer",
      "Next.js",
      "FastAPI",
      "Supabase",
      "Payments",
      "iOS & Android",
    ],
    website: "https://dashboard.veloraappy.com",
    intro:
      "A multi-tenant SaaS that replaces the messaging apps, paper notes and spreadsheets salon teams juggle every day. Multiple paying businesses use it. I design, build and maintain it solo, on the web, iOS and Android.",
    sections: [
      {
        kind: "fullscreen",
        media: { type: "image", src: "/velora_calendar.png", alt: "Calendar" },
      },
      {
        kind: "leftBigRightStack",
        left: {
          type: "image",
          src: "/velora_calendar_mobile.png",
          alt: "Calendar",
        },
        right: [
          {
            type: "image",
            src: "/velora_client_details.png",
            alt: "Client details",
          },
          {
            type: "video",
            src: "/velora_create_income.mov",
            alt: "Sales & payments",
          },
        ],
      },
      {
        kind: "textImage",
        title: "Designed Like a Product, Not a Dashboard",
        body: "Most SaaS dashboards look like spreadsheets. Velora reads like a product — typography, spacing, and motion all tuned for a calm, premium feel even when you're staring at it for eight hours a day.",
        media: { type: "image", src: "/velora_products.png", alt: "Products" },
      },
      {
        kind: "twoTopOneBottom",
        top: [
          {
            type: "image",
            src: "/velora_revenue.png",
            alt: "Revenue",
          },
          {
            type: "image",
            src: "/velora_landing_page_section2.png",
            alt: "Landing section 2",
          },
        ],
        bottom: {
          type: "video",
          src: "/velora_create_appointment.mov",
          alt: "Create appointment",
        },
      },
      {
        kind: "textImage",
        title: "The Whole Salon in One Workspace",
        body: "Appointments, client records with reward points, staff shifts, commission payroll, inventory and reporting. A shared WhatsApp and Instagram inbox, push reminders and public booking pages keep clients in the loop, and every salon gets its own role-based access.",
        media: { type: "image", src: "/velora_sales_payments.png", alt: "Sales and payments" },
      },
      {
        kind: "textImage",
        title: "Payments in the Local Stack",
        body: "Iyzico for Turkish card processing, Clerk for auth, Supabase for data and storage — chosen for the regional realities of the customer base, not because they're trendy.",
        media: { type: "image", src: "/velora_products.png", alt: "Products" },
        reversed: true,
      },
    ],
  },
  {
    slug: "eymen-karadeniz-portfolio",
    title: "Eymen Karadeniz Portfolio",
    tagline: "A professional editorial portfolio.",
    hero: { type: "image", src: "/eymen_hero.png", alt: "Eymen hero" },
    date: "2026",
    location: "Türkiye",
    services: ["Web Design", "Three.js", "GSAP", "Framer Motion"],
    website: "https://eymen-portfolio.vercel.app/",
    intro:
      "An editorial portfolio with a hand-animated 3D hero, smooth Lenis-driven scroll, and a typographic system.",
    sections: [
      {
        kind: "fullscreen",
        media: {
          type: "video",
          src: "/eymen_3d_hand_animation.mov",
        },
      },
      {
        kind: "twoTopOneBottom",
        top: [
          { type: "image", src: "/eymen_hero.png", alt: "Hero" },
          { type: "image", src: "/eymen_section.png", alt: "Section" },
        ],
        bottom: { type: "image", src: "/eymen_footer.png", alt: "Footer" },
      },
      {
        kind: "textImage",
        title: "3D as a Headline, Not a Gimmick",
        body: "The 3D hand isn't decoration — it's the headline. Built with Three.js and choreographed in GSAP, it carries the same weight a serif drop cap would in print.",
        media: {
          type: "video",
          src: "/eymen_3d_hand_animation.mov",
          alt: "Section",
        },
      },
    ],
  },
  {
    slug: "social-media-growth",
    title: "Social Media Growth",
    tagline: "Organic growth at a scale most agencies promise but rarely ship.",
    hero: {
      type: "image",
      src: "/ig_followers.png",
      alt: "Instagram growth",
      fit: "contain",
    },
    date: "2024 — 2026",
    location: "Remote, US",
    services: ["Content Strategy", "Editorial Direction", "Growth"],
    intro:
      "At Dulima Partners I took over a shadow-banned Instagram page and grew it from 700K to 11M monthly views in 3 months, and from 118K to 150K followers. I also built a TikTok account from 0 to 49.4K followers and over 15M views. Fully organic, no paid promotion.",
    sections: [
      {
        kind: "facts",
        title: "The Numbers",
        items: [
          { value: "700K → 11M", label: "monthly Instagram views in 3 months" },
          { value: "118K → 150K", label: "Instagram followers" },
          { value: "0 → 49.4K", label: "TikTok followers on a brand-new account" },
          { value: "15M+", label: "TikTok views, with 1M+ likes" },
          { value: "7.3M", label: "views on the best-performing TikTok" },
          { value: "3 a day", label: "pieces of content per account, planned from weekly KPI reports" },
        ],
      },
      {
        kind: "leftBigRightStack",
        left: {
          type: "image",
          src: "/ig_followers.png",
          alt: "Instagram followers",
          fit: "contain",
        },
        right: [
          {
            type: "image",
            src: "/ig_views.png",
            alt: "Instagram views",
            fit: "contain",
          },
          {
            type: "image",
            src: "/tiktok_most_watched.png",
            alt: "TikTok most watched",
            fit: "contain",
          },
        ],
      },
      {
        kind: "textImage",
        title: "Compounding Content, Not Algorithm Hacks",
        body: "Growth came from a single bet: ship on-brand posts every day, and read the data weekly. No giveaways, no paid loops, no shady engagement pods — just rhythm and a strong visual system.",
        media: {
          type: "image",
          src: "/tiktok_followers.png",
          alt: "TikTok followers",
          fit: "contain",
        },
      },
    ],
  },
  {
    slug: "paid-ads",
    title: "Paid Ads",
    tagline: "Meta campaigns for e-commerce brands, salons and cafes.",
    hero: { type: "image", src: "/becca_feed.jpg", alt: "Becca Beauty content grid", fit: "contain" },
    date: "2023 — Present",
    location: "Remote",
    services: [
      "Meta Ads Manager",
      "Meta Pixel & CAPI",
      "Audience Strategy",
      "Creative Testing",
      "Performance Reporting",
    ],
    intro:
      "I plan, launch and optimize Meta campaigns, and I usually produce the creative too. For stores that means lower cost per purchase through A/B testing, lookalikes and retargeting. For salons and cafes it means booked appointments and nearby customers.",
    sections: [
      {
        kind: "facts",
        title: "Selected Campaign Results",
        items: [
          { value: "9.62", label: "purchase ROAS on an e-commerce campaign, at $1.67 per purchase" },
          { value: "7.08", label: "purchase ROAS on a second campaign, at $0.22 per add to cart" },
          { value: "43%", label: "lower cost per add to cart than similar ad sets" },
          { value: "$1.40", label: "per conversation started for Becca Beauty" },
          { value: "$2.25", label: "per conversation started for Eylül Beauty" },
          { value: "$2.76", label: "per conversation started for Ceren Ayhan Beauty" },
        ],
      },
      {
        kind: "textImage",
        title: "Measured Before It Scales",
        body: "Conversion tracking comes first, with Meta Pixel and CAPI. Then I test audiences and creatives against each other and report weekly on ROAS, CPM, CTR and conversion rate, so budget follows what works.",
        media: { type: "image", src: "/ads_roas.jpg", alt: "Meta Ads overview showing a purchase ROAS of 9.62", fit: "contain" },
      },
      {
        kind: "textImage",
        title: "Becca Beauty, End to End",
        body: "I set up the brand's Meta business accounts from scratch, ran its ads, and planned and scheduled the content calendar. I also made the content, from photo and video shoots through to the final edit.",
        media: { type: "image", src: "/becca_feed.jpg", alt: "Becca Beauty content grid", fit: "contain" },
        reversed: true,
      },
    ],
  },
  {
    slug: "photo-video",
    title: "Photo & Video",
    tagline: "Shoots and edits for beauty, food and coffee brands.",
    hero: { type: "image", src: "/photo_hero.jpg", alt: "Shots for Pizzeria Rosmarino, Shining Brows and Resmo Roasting" },
    date: "2023 — Present",
    location: "Türkiye",
    services: ["Photography", "Videography", "Editing & Color", "Short-form Reels", "Ad Creatives"],
    intro:
      "I plan and lead on-location shoots for products, menus, treatments and spaces, then edit and color-grade them into ad creatives and short-form Reels.",
    sections: [
      {
        kind: "gallery",
        title: "Shining Brows",
        items: [
          { type: "image", src: "/sb_photo_hand.jpg", alt: "Hands holding a Shining Brows care cream jar" },
          { type: "image", src: "/sb_photo_jars.jpg", alt: "Open Shining Brows jars in hard light" },
          { type: "image", src: "/sb_photo_stack.jpg", alt: "Stacked Shining Brows jars" },
        ],
      },
      {
        kind: "gallery",
        title: "Resmo Roasting",
        items: [
          { type: "image", src: "/resmo_drink.jpg", alt: "Iced drink with a citrus slice" },
          { type: "image", src: "/resmo_spoon.jpg", alt: "Hand holding a spoonful of cake" },
          { type: "image", src: "/resmo_cake.jpg", alt: "Plated dish topped with greens" },
        ],
      },
      {
        kind: "gallery",
        title: "Pizzeria Rosmarino",
        items: [
          { type: "image", src: "/rosmarino_dough.jpg", alt: "Rows of pizza dough" },
          { type: "image", src: "/rosmarino_pizza.jpg", alt: "Pizza on a sunlit table" },
        ],
      },
      {
        kind: "gallery",
        title: "İlge's Beauty Center",
        items: [
          { type: "image", src: "/ilges_1.jpg", alt: "Beautician working under a ring lamp" },
          { type: "image", src: "/ilges_2.jpg", alt: "Client during a facial mask treatment" },
        ],
      },
    ],
  },
  {
    slug: "ai-workflows",
    title: "AI Workflows",
    tagline: "An operations layer that runs a one-person app like a team.",
    hero: { type: "image", src: "/amble_slack_triage.jpg", alt: "Sentry crash alerts arriving in Amble's Slack" },
    date: "2026 — Present",
    location: "Remote",
    services: ["Claude", "Slack", "Sentry", "PostHog", "Gmail", "GitHub"],
    intro:
      "Amble has one person behind it, so I built the rest of the team. Claude connects Slack, Sentry, PostHog and Gmail, handles the routine work and leaves the decisions to me.",
    sections: [
      {
        kind: "facts",
        title: "What It Handles",
        items: [
          { value: "Crashes", label: "Claude triages Sentry crashes into Slack. Replying “fix” opens a GitHub issue and a pull request." },
          { value: "Support", label: "Support emails arrive in Slack with a drafted reply, ready for me to approve." },
          { value: "Insights", label: "A PostHog report on how people use the app lands every Monday." },
        ],
      },
      {
        kind: "textImage",
        title: "Automation With a Human in the Loop",
        body: "Nothing reaches a customer without my approval. I use the same approach in marketing work, with n8n, the OpenAI API, webhooks and scheduled jobs taking care of the repetitive steps.",
        media: { type: "image", src: "/amble_slack_triage.jpg", alt: "The amble-triage channel in Slack", fit: "contain" },
      },
    ],
  },
];

export const projectSlugs = projects.map((p) => p.slug);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
