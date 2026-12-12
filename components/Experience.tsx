const roles = [
  {
    title: "Founder",
    org: "Amble",
    date: "2026 — Present",
    body: "iPhone and Apple Watch wellness app, live on the App Store. Product, code, brand, launch and marketing.",
  },
  {
    title: "Founder & Product Engineer",
    org: "Velora",
    date: "2026 — Present",
    body: "Salon management SaaS on the web, iOS and Android, used by multiple paying businesses.",
  },
  {
    title: "Social Media Manager",
    org: "Dulima Partners",
    date: "Dec 2024 — Jan 2026",
    body: "Grew Instagram from 700K to 11M monthly views in three months and built a TikTok account from zero, all organic. Also handled market research and influencer outreach.",
  },
  {
    title: "Freelance Ads Manager",
    org: "E-commerce, salons and cafes",
    date: "May 2024 — Present",
    body: "Meta campaigns, conversion tracking and reporting, plus on-location shoots edited into ads and Reels.",
  },
  {
    title: "Digital Marketing Manager",
    org: "Shining Brows",
    date: "Dec 2023 — Present",
    body: "All social media, Meta Ads, Shopify and content. Also built the brand's website and its Expert and Master portals.",
  },
];

const clients = [
  "Shining Brows",
  "Dulima Partners",
  "Becca Beauty",
  "Ceren Ayhan Beauty",
  "Eylül Beauty",
  "My Lamination",
  "Mojo Nail Beauty",
  "İlge's Beauty Center",
  "Resmo Roasting",
  "Pizzeria Rosmarino",
  "Lesin Studio",
  "Starmie Underwear",
  "Sol Express",
  "Lethe Studios",
];

const details = [
  {
    title: "Education",
    items: [
      "BSc Computer Science, University of the People (ongoing)",
      "Management Information Systems, Anadolu University (ongoing)",
      "Web Design & Coding, Anadolu University",
    ],
  },
  {
    title: "Courses",
    items: [
      "Harvard CS50",
      "Princeton Algorithms I & II",
      "Meta Front-End Developer",
      "Google Digital Marketing",
      "100 Days of Python",
    ],
  },
  {
    title: "Languages",
    items: ["Turkish (native)", "English (fluent)", "German (beginner)"],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative w-full bg-[#f4f1ea] text-black px-6 md:px-12 py-24 md:py-32 border-t border-black/10"
    >
      <h2 className="font-instrument-serif text-5xl md:text-8xl tracking-[-0.04em] leading-[0.95] mb-12 md:mb-20">
        Experience
      </h2>

      <ul>
        {roles.map((r) => (
          <li
            key={r.org}
            className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 border-t border-black/15 py-7 md:py-9"
          >
            <p className="md:col-span-3 font-manrope text-sm text-black/60 tracking-tight md:pt-2">
              {r.date}
            </p>
            <h3 className="md:col-span-4 font-instrument-serif text-2xl md:text-4xl tracking-[-0.02em] leading-[1.05]">
              {r.org}
              <span className="block font-manrope text-sm md:text-base text-black/60 tracking-tight mt-2">
                {r.title}
              </span>
            </h3>
            <p className="md:col-span-5 font-manrope text-base leading-relaxed text-black/75 tracking-tight md:pt-1">
              {r.body}
            </p>
          </li>
        ))}
      </ul>

      <div className="border-t border-black/15 pt-12 md:pt-16 mt-4">
        <h3 className="font-manrope text-sm text-black/60 tracking-tight mb-6">
          Brands I&apos;ve worked with
        </h3>
        <ul className="flex flex-wrap gap-x-6 md:gap-x-10 gap-y-2 md:gap-y-3 font-instrument-serif text-2xl md:text-4xl tracking-[-0.02em]">
          {clients.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 mt-16 md:mt-24">
        {details.map((d) => (
          <div key={d.title}>
            <h3 className="font-instrument-serif text-2xl md:text-3xl tracking-[-0.02em] mb-4">
              {d.title}
            </h3>
            <ul className="space-y-2 font-manrope text-base leading-relaxed text-black/75 tracking-tight">
              {d.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
