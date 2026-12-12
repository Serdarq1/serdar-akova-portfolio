export type Media = {
  type: "image" | "video";
  src: string;
  alt?: string;
  /**
   * How the file sits on the project's tint. Default: fills the tile.
   * phone / screen: whole screenshot, centered. bleed: large, running off the
   * bottom right. blend: the file's own background matches the tint.
   */
  frame?: "phone" | "screen" | "bleed" | "blend";
  /** width / height, when it isn't the frame's usual one */
  ratio?: number;
  /** object-position when the file is cropped */
  position?: string;
};

export type Section =
  /** 1 item = full width, 2 = halves, 3 = thirds, 4 = quarters */
  | { kind: "row"; title?: string; items: Media[] }
  | {
      kind: "highlights";
      items: { title: string; body: string; media: Media }[];
    }
  | {
      kind: "facts";
      title: string;
      items: { value: string; label: string }[];
    };

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  group: "Products & websites" | "Growth & creative";
  /** panel color behind the title and framed screenshots */
  tint: string;
  /** light text on a dark tint */
  dark?: boolean;
  cover: Media[];
  coverHover: Media;
  date: string;
  location: string;
  services: string[];
  website?: string;
  websiteLabel?: string;
  intro?: string;
  sections: Section[];
};

const img = (src: string, alt: string, opts?: Partial<Media>): Media => ({
  type: "image",
  src,
  alt,
  ...opts,
});
const vid = (src: string, alt: string, opts?: Partial<Media>): Media => ({
  type: "video",
  src,
  alt,
  ...opts,
});

export const projects: Project[] = [
  {
    slug: "amble",
    title: "Amble",
    tagline: "A walking companion for iPhone and Apple Watch.",
    group: "Products & websites",
    tint: "#dff8f4",
    cover: [
      img("/amble_day.jpg", "Amble home screen with the mascot and daily steps", { frame: "blend" }),
    ],
    coverHover: img("/amble_hero.jpg", "Amble's heart mascot walking through a park", { position: "62% 50%" }),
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
        kind: "row",
        items: [
          img("/amble_hero.jpg", "Amble's heart mascot walking through a park", { ratio: 2.33 }),
        ],
      },
      {
        kind: "row",
        items: [
          img("/amble_day.jpg", "Amble home screen with the mascot and daily steps", { frame: "blend" }),
          img("/amble_sleep.jpg", "Amble sleep tracking screen", { frame: "blend" }),
          img("/amble_effort.jpg", "Amble workout detail with heart rate zones", { frame: "blend" }),
          img("/amble_together.jpg", "Amble challenges and leaderboard", { frame: "blend" }),
        ],
      },
      {
        kind: "highlights",
        items: [
          {
            title: "A Mascot You Want to Walk For",
            body: "Moving earns coins, and coins dress up your heart. Behind the mascot is HealthKit sleep and HRV scoring that compares you with your own usual. Every character asset went through my own pipeline: AI-generated parts, vectorized in Illustrator and animated in Rive.",
            media: img("/amble_wins.jpg", "Amble's mascot celebrating small wins", { position: "58% 50%" }),
          },
        ],
      },
      {
        kind: "row",
        items: [
          img("/amble_watch.jpg", "Amble daily overview on Apple Watch", { frame: "blend" }),
          img("/amble_watch_workout.jpg", "Amble live workout on Apple Watch", { frame: "blend" }),
          img("/amble_widgets.jpg", "Amble home screen widgets", { frame: "blend" }),
        ],
      },
    ],
  },
  {
    slug: "shining-brows-website",
    title: "Shining Brows Website",
    tagline: "A 3D-driven website for a beauty academy.",
    group: "Products & websites",
    tint: "#17120c",
    dark: true,
    cover: [
      img("/sb_hero.png", "Shining Brows website hero"),
    ],
    coverHover: img("/sb_workshops.png", "Workshops page"),
    date: "2024 — Present",
    location: "Türkiye",
    services: ["Brand Design", "UI Design", "Three.js", "Development"],
    website: "https://shiningbrowsacademy.com",
    intro:
      "A 3D-driven editorial site that pulls a beauty academy out of the generic template trap and into a premium, crafted feel — built with Next.js, Three.js, GSAP, and Lenis.",
    sections: [
      {
        kind: "row",
        items: [
          vid("/sb_hero.mp4", "Scrolling through the Shining Brows homepage"),
        ],
      },
      {
        kind: "highlights",
        items: [
          {
            title: "A 3D Gallery That Sells",
            body: "Built with Three.js and tuned to feel weightless, the product gallery turns a static catalogue into a tactile showroom. Scroll-linked motion, careful materials, and meticulous easing make every interaction feel native and considered.",
            media: vid("/sb_product_gallery_animation.mp4", "3D product gallery"),
          },
          {
            title: "Editorial, Not Template",
            body: "Typography, grid, and white space are treated like ingredients in a print magazine — bespoke rather than borrowed. Every breakpoint was tuned by hand to keep the rhythm intact from 320px to ultrawide.",
            media: img("/sb_workshops.png", "Workshops page"),
          },
        ],
      },
      {
        kind: "row",
        items: [
          vid("/sb_gallery_animation.mp4", "Gallery animation"),
        ],
      },
      {
        kind: "row",
        items: [
          img("/sb_product_gallery_mobile.png", "Product gallery on a phone", { frame: "phone" }),
          img("/sb_ranks_mobile.png", "Academy ranks on a phone", { frame: "phone" }),
        ],
      },
      {
        kind: "row",
        items: [
          vid("/sb_hybrid_remover_animation.mp4", "Hybrid Remover product page"),
        ],
      },
      {
        kind: "row",
        items: [
          img("/sb_expert_map.png", "Expert map"),
        ],
      },
    ],
  },
  {
    slug: "photo-video",
    title: "Photo & Video",
    tagline: "Shoots and edits for beauty, food and coffee brands.",
    group: "Growth & creative",
    tint: "#f1dcd6",
    cover: [
      img("/sb_photo_hand.jpg", "Hands holding a Shining Brows care cream jar"),
    ],
    coverHover: img("/resmo_spoon.jpg", "Hand holding a spoonful of cake"),
    date: "2023 — Present",
    location: "Türkiye",
    services: ["Photography", "Videography", "Editing & Color", "Short-form Reels", "Ad Creatives"],
    intro:
      "I plan and lead on-location shoots for products, menus, treatments and spaces, then edit and color-grade them into ad creatives and short-form Reels.",
    sections: [
      {
        kind: "row",
        items: [
          img("/photo_hero.jpg", "Shots for Pizzeria Rosmarino, Shining Brows and Resmo Roasting", { ratio: 2.28 }),
        ],
      },
      {
        kind: "row",
        title: "Shining Brows",
        items: [
          img("/sb_photo_hand.jpg", "Hands holding a Shining Brows care cream jar"),
          img("/sb_photo_jars.jpg", "Open Shining Brows jars in hard light"),
          img("/sb_photo_stack.jpg", "Stacked Shining Brows jars"),
        ],
      },
      {
        kind: "row",
        title: "Resmo Roasting",
        items: [
          img("/resmo_drink.jpg", "Iced drink with a citrus slice"),
          img("/resmo_spoon.jpg", "Hand holding a spoonful of cake"),
          img("/resmo_cake.jpg", "Plated dish topped with greens"),
        ],
      },
      {
        kind: "row",
        title: "Pizzeria Rosmarino",
        items: [
          img("/rosmarino_dough.jpg", "Rows of pizza dough"),
          img("/rosmarino_pizza.jpg", "Pizza on a sunlit table"),
        ],
      },
      {
        kind: "row",
        title: "İlge's Beauty Center",
        items: [
          img("/ilges_1.jpg", "Beautician working under a ring lamp"),
          img("/ilges_2.jpg", "Client during a facial mask treatment"),
        ],
      },
    ],
  },
  {
    slug: "social-media-growth",
    title: "Social Media Growth",
    tagline: "Organic growth at a scale most agencies promise but rarely ship.",
    group: "Growth & creative",
    tint: "#0b1014",
    dark: true,
    cover: [
      img("/ig_views.png", "10.8 million Instagram views in 30 days", { frame: "blend" }),
    ],
    coverHover: img("/tiktok_followers.png", "TikTok profile with 49.4K followers"),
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
        kind: "highlights",
        items: [
          {
            title: "Compounding Content, Not Algorithm Hacks",
            body: "Growth came from a single bet: ship on-brand posts every day, and read the data weekly. No giveaways, no paid loops, no shady engagement pods — just rhythm and a strong visual system.",
            media: img("/tiktok_followers.png", "TikTok profile with 49.4K followers", { frame: "screen", ratio: 1.22 }),
          },
        ],
      },
      {
        kind: "row",
        items: [
          img("/ig_followers.png", "Instagram profile", { frame: "screen", ratio: 1.3 }),
          img("/ig_views.png", "10.8 million Instagram views in 30 days", { frame: "blend" }),
          img("/tiktok_most_watched.png", "Most watched TikToks", { frame: "phone", ratio: 0.489 }),
        ],
      },
    ],
  },
  {
    slug: "velora",
    title: "Velora",
    tagline: "A SaaS platform for salons.",
    group: "Products & websites",
    tint: "#d6d1ff",
    cover: [
      img("/velora_home.png", "Velora dashboard", { frame: "bleed" }),
    ],
    coverHover: img("/velora_calendar_mobile.png", "Velora calendar on a phone", { frame: "phone" }),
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
        kind: "row",
        items: [
          img("/velora_home.png", "Velora dashboard"),
        ],
      },
      {
        kind: "highlights",
        items: [
          {
            title: "The Whole Salon in One Workspace",
            body: "Appointments, client records with reward points, staff shifts, commission payroll, inventory and reporting. A shared WhatsApp and Instagram inbox, push reminders and public booking pages keep clients in the loop, and every salon gets its own role-based access.",
            media: img("/velora_sales_payments.png", "Sales and payments", { frame: "bleed" }),
          },
          {
            title: "Designed Like a Product, Not a Dashboard",
            body: "Most SaaS dashboards look like spreadsheets. Velora reads like a product — typography, spacing, and motion all tuned for a calm, premium feel even when you're staring at it for eight hours a day.",
            media: img("/velora_products.png", "Inventory", { frame: "bleed" }),
          },
          {
            title: "Payments in the Local Stack",
            body: "Iyzico for Turkish card processing, Clerk for auth, Supabase for data and storage — chosen for the regional realities of the customer base, not because they're trendy.",
            media: vid("/velora_create_income.mp4", "Recording a payment", { frame: "bleed" }),
          },
        ],
      },
      {
        kind: "row",
        items: [
          img("/velora_calendar_mobile.png", "Calendar on a phone", { frame: "phone" }),
          img("/velora_landing_page_hero.png", "Velora landing page", { frame: "screen" }),
        ],
      },
      {
        kind: "row",
        items: [
          vid("/velora_create_appointment.mp4", "Creating an appointment"),
        ],
      },
      {
        kind: "row",
        items: [
          img("/velora_calendar.png", "Calendar", { frame: "bleed" }),
          img("/velora_revenue.png", "Revenue report", { frame: "bleed" }),
        ],
      },
      {
        kind: "row",
        items: [
          img("/velora_client_details.png", "Client details"),
        ],
      },
    ],
  },
  {
    slug: "paid-ads",
    title: "Paid Ads",
    tagline: "Meta campaigns for e-commerce brands, salons and cafes.",
    group: "Growth & creative",
    tint: "#e6d5c9",
    cover: [
      img("/becca_feed.jpg", "Becca Beauty content grid"),
    ],
    coverHover: img("/ads_roas.jpg", "Meta Ads overview showing a purchase ROAS of 9.62", { frame: "bleed", ratio: 1.93 }),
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
        kind: "row",
        items: [
          img("/ads_roas.jpg", "Meta Ads overview showing a purchase ROAS of 9.62", { frame: "screen", ratio: 1.93 }),
        ],
      },
      {
        kind: "highlights",
        items: [
          {
            title: "Measured Before It Scales",
            body: "Conversion tracking comes first, with Meta Pixel and CAPI. Then I test audiences and creatives against each other and report weekly on ROAS, CPM, CTR and conversion rate, so budget follows what works.",
            media: img("/ads_roas.jpg", "Meta Ads overview showing a purchase ROAS of 9.62", { frame: "bleed", ratio: 1.93 }),
          },
          {
            title: "Becca Beauty, End to End",
            body: "I set up the brand's Meta business accounts from scratch, ran its ads, and planned and scheduled the content calendar. I also made the content, from photo and video shoots through to the final edit.",
            media: img("/becca_feed.jpg", "Becca Beauty content grid"),
          },
        ],
      },
    ],
  },
  {
    slug: "shining-brows-app",
    title: "Shining Brows App",
    tagline: "A mobile-first PWA for the academy ecosystem.",
    group: "Products & websites",
    tint: "#e3c98f",
    cover: [
      img("/sb_expert_app_home.png", "Expert home screen", { frame: "phone" }),
      img("/sb_app_expert_feed.png", "Expert feed", { frame: "phone" }),
    ],
    coverHover: img("/sb_app_world.png", "Shining Brows World", { frame: "phone" }),
    date: "2024 — Present",
    location: "Türkiye",
    services: ["Mobile-first PWA", "Flask", "JavaScript", "Supabase", "Twilio Video"],
    website: "https://apps.apple.com/tr/app/shining-brows-expert-portal/id6758101995",
    websiteLabel: "Visit App",
    intro:
      "A mobile-first PWA built on Flask + vanilla JS that gives experts, students, and academy admins one shared surface — fast, offline-tolerant, and installable.",
    sections: [
      {
        kind: "row",
        items: [
          img("/sb_expert_app_home.png", "Expert home screen", { frame: "phone" }),
          img("/sb_app_expert_feed.png", "Expert feed", { frame: "phone" }),
        ],
      },
      {
        kind: "highlights",
        items: [
          {
            title: "Live Workshops, Built In",
            body: "Experts join live video workshops without leaving the app. I built the system on Twilio Video, with host and participant roles, live attendance tracking, webhook-driven rooms and Krisp noise cancellation. Internal dashboards manage content, media and access.",
            media: img("/sb_app_media.png", "Media library", { frame: "phone" }),
          },
          {
            title: "One App, Three Roles",
            body: "Experts, students, and admins each get a different home — but the underlying surface is one PWA. Role-aware navigation, shared design tokens, and a tiny Flask backend keep everything moving at native speed.",
            media: img("/sb_expert_app_home.png", "Expert home screen", { frame: "phone" }),
          },
        ],
      },
      {
        kind: "row",
        items: [
          img("/sb_app_products.png", "Products", { frame: "phone" }),
          img("/sb_app_media.png", "Media library", { frame: "phone" }),
          img("/sb_app_world.png", "Shining Brows World", { frame: "phone" }),
        ],
      },
    ],
  },
  {
    slug: "eymen-karadeniz-portfolio",
    title: "Eymen Karadeniz Portfolio",
    tagline: "A professional editorial portfolio.",
    group: "Products & websites",
    tint: "#0c0c0c",
    dark: true,
    cover: [
      img("/eymen_hero.png", "Eymen Karadeniz homepage hero"),
    ],
    coverHover: img("/eymen_section.png", "Made to last, set in heavy type", { position: "0% 50%" }),
    date: "2026",
    location: "Türkiye",
    services: ["Web Design", "Three.js", "GSAP", "Framer Motion"],
    website: "https://eymen-portfolio.vercel.app/",
    intro:
      "An editorial portfolio with a hand-animated 3D hero, smooth Lenis-driven scroll, and a typographic system.",
    sections: [
      {
        kind: "row",
        items: [
          vid("/eymen_3d_hand_animation.mp4", "Animated 3D hand"),
        ],
      },
      {
        kind: "highlights",
        items: [
          {
            title: "3D as a Headline, Not a Gimmick",
            body: "The 3D hand isn't decoration — it's the headline. Built with Three.js and choreographed in GSAP, it carries the same weight a serif drop cap would in print.",
            media: img("/eymen_hero.png", "Homepage hero"),
          },
        ],
      },
      {
        kind: "row",
        items: [
          img("/eymen_section.png", "Made to last section"),
        ],
      },
      {
        kind: "row",
        items: [
          img("/eymen_footer.png", "Footer with contact links"),
        ],
      },
    ],
  },
  {
    slug: "ai-workflows",
    title: "AI Workflows",
    tagline: "An operations layer that runs a one-person app like a team.",
    group: "Growth & creative",
    tint: "#4a154b",
    dark: true,
    cover: [
      img("/amble_slack_triage.jpg", "Sentry crash alerts arriving in Amble's Slack", { frame: "bleed", ratio: 2.02 }),
    ],
    coverHover: img("/amble_wins.jpg", "Amble's mascot celebrating small wins", { position: "58% 50%" }),
    date: "2026 — Present",
    location: "Remote",
    services: ["Claude", "Slack", "Sentry", "PostHog", "Gmail", "GitHub"],
    intro:
      "Amble has one person behind it, so I built the rest of the team. Claude connects Slack, Sentry, PostHog and Gmail, handles the routine work and leaves the decisions to me.",
    sections: [
      {
        kind: "row",
        items: [
          img("/amble_slack_triage.jpg", "The amble-triage channel in Slack", { frame: "screen", ratio: 2.02 }),
        ],
      },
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
        kind: "highlights",
        items: [
          {
            title: "Automation With a Human in the Loop",
            body: "Nothing reaches a customer without my approval. I use the same approach in marketing work, with n8n, the OpenAI API, webhooks and scheduled jobs taking care of the repetitive steps.",
            media: img("/amble_slack_triage.jpg", "The amble-triage channel in Slack", { frame: "bleed", ratio: 2.02 }),
          },
        ],
      },
    ],
  },
];

export const projectSlugs = projects.map((p) => p.slug);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
