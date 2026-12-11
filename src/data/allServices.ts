import type { ToolkitItem } from "@/components/common/Technologies";
import {
  AiIcon,
  AlertIcon,
  AnimationIcon,
  BuildingIcon,
  CloudIcon,
  CodeIcon,
  CodeReviewIcon,
  ComponentsIcon,
  DatabaseIcon,
  HeadsetIcon,
  ImageOptimizedIcon,
  KeyIcon,
  LightBulbIcon,
  ReduxIcon,
  OutlineViewIcon,
  ResponsiveIcon,
  SeoOptimizationIcon,
  ShieldUserIcon,
  ShoppingCartIcon,
  SpeedIcon,
} from "@/icons";
import type { IconProps } from "@/icons/types";
import type { ComponentType } from "react";

export interface ServiceKeyFeature {
  icon: ComponentType<IconProps>;
  title: string;
  description: string;
}

export interface ServiceData {
  id: number;
  category: string;
  proofProjectId?: number;
  icon: ComponentType<IconProps>;
  title: string;
  description: string;
  whatsIncluded: string[];
  process: string[];
  keyFeatures: ServiceKeyFeature[];
  outcomes: string[];
  toolkit?: ToolkitItem[];
}

export const allServices: ServiceData[] = [
  {
    id: 1,
    category: "Development",
    proofProjectId: 101,
    icon: CodeIcon,
    title: "Web Application Development",
    description:
      "Custom React.js and Next.js web applications built around real product requirements, with TypeScript and modern UI tooling throughout.",
    whatsIncluded: [
      "A custom React.js / Next.js application built around your actual product requirements, not a generic template.",
      "TypeScript across the codebase, so type errors surface at build time instead of in production.",
      "Basic on-page SEO and semantic HTML in place from the first build, not added afterward.",
      "Cross-browser, cross-device testing before handover.",
    ],
    process: [
      "Kick off with a short discovery conversation to scope pages, features, and integrations.",
      "Translate requirements into a component and state-management plan before writing code.",
      "Build in reviewable increments, sharing progress early instead of a single end-of-project reveal.",
      "Test across devices and browsers and fix edge cases before final delivery.",
    ],
    keyFeatures: [
      {
        icon: ComponentsIcon,
        title: "Reusable Component Architecture",
        description:
          "Components built to be composed and reused, keeping the codebase maintainable as it grows.",
      },
      {
        icon: SpeedIcon,
        title: "Performance-Minded Builds",
        description:
          "Code-splitting, lazy loading, and sensible defaults so the app stays fast as features are added.",
      },
      {
        icon: ResponsiveIcon,
        title: "Fully Responsive UI",
        description:
          "Every screen tested across breakpoints, from mobile to large desktop.",
      },
      {
        icon: DatabaseIcon,
        title: "Backend & API Ready",
        description:
          "Clean integration points for REST/GraphQL APIs or a backend team to plug into.",
      },
    ],
    outcomes: [
      "A production-ready web app aligned with your actual product goals.",
      "A codebase that's easy to hand off to another developer or team.",
      "A foundation solid enough to support feature growth for years, not just the next sprint.",
    ],
    toolkit: [
      {
        src: "https://i.ibb.co/SwYYVC8/react.webp",
        url: "https://react.dev/",
        alt: "React",
      },
      {
        src: "https://i.ibb.co/rRdcbGrX/Next-js.webp",
        url: "https://nextjs.org/",
        alt: "Next.js",
      },
      {
        src: "https://i.ibb.co/PD2LvB8/Typescript.webp",
        url: "https://www.typescriptlang.org/",
        alt: "TypeScript",
      },
      {
        src: "https://i.ibb.co/WyVJpw0/tailwind.png",
        url: "https://tailwindcss.com/",
        alt: "Tailwind CSS",
      },
    ],
  },
  {
    id: 15,
    category: "Development",
    proofProjectId: 222,
    icon: CloudIcon,
    title: "Backend & API Development",
    description:
      "Build secure, production-ready REST (or GraphQL) APIs with Node.js, Express, and MongoDB, with authentication, validation, and data modeling done right from day one.",
    whatsIncluded: [
      "A fully documented API, tested in Postman, that a frontend team (or you) can start building against right away.",
      "File uploads validated by their real content type, not just the extension, stored on S3, Cloudinary, or locally on your own server depending on what fits your setup.",
      "Bilingual (Arabic/English) API responses when your product needs to serve more than one language.",
      "Production deployment automated end to end, whether that's a traditional server (EC2 behind Nginx with a GitHub Actions pipeline) or a platform like Vercel.",
    ],
    process: [
      "Map the data model and endpoints against the actual product requirements before writing a single route.",
      "Build authentication and authorization first, since every other endpoint depends on getting this right.",
      "Add validation, rate limiting, and error handling as part of each endpoint, not bolted on at the end.",
      "Document and test every endpoint in Postman before handing it off to a frontend team.",
    ],
    keyFeatures: [
      {
        icon: KeyIcon,
        title: "JWT Auth with Refresh Tokens",
        description:
          "Access/refresh token flows, plus Google OAuth sign-in, built the same way as in production.",
      },
      {
        icon: ShieldUserIcon,
        title: "Role-Based Authorization",
        description:
          "Middleware-level guards so private endpoints only respond to the right users.",
      },
      {
        icon: AlertIcon,
        title: "Rate Limiting & Hardening",
        description:
          "Redis-backed rate limiting, Helmet, and CORS configured for real-world abuse, not just the happy path.",
      },
      {
        icon: DatabaseIcon,
        title: "Clean Data Modeling",
        description:
          "MongoDB/Mongoose schemas and a repository-pattern data layer that stays easy to query and extend.",
      },
    ],
    outcomes: [
      "A backend you can hand to a frontend team the same week it's finished, not weeks later after writing the missing docs.",
      "Security reviewed from day one, so it doesn't need a rebuild before going to production.",
      "A backend that scales with the product instead of becoming the bottleneck.",
    ],
    toolkit: [
      {
        src: "https://i.ibb.co/rfymsSbb/nodejs.webp",
        url: "https://nodejs.org/",
        alt: "Node.js",
      },
      {
        src: "https://i.ibb.co/pqQysv3/express.webp",
        url: "https://expressjs.com/",
        alt: "Express",
      },
      {
        src: "https://i.ibb.co/ycXt5DrS/mongodb.webp",
        url: "https://www.mongodb.com/",
        alt: "MongoDB",
      },
      {
        src: "https://i.ibb.co/C3RD0VQ3/redis.webp",
        url: "https://redis.io/",
        alt: "Redis",
      },
      {
        src: "https://i.ibb.co/35mF1FJ5/graphql.webp",
        url: "https://graphql.org/",
        alt: "GraphQL",
      },
      {
        src: "https://i.ibb.co/VYcJZmTd/cloudinary.webp",
        url: "https://cloudinary.com/",
        alt: "Cloudinary",
      },
      {
        src: "https://i.ibb.co/v4ZBRzxC/Amazon-Web-Services.webp",
        url: "https://aws.amazon.com/",
        alt: "AWS",
      },
      {
        src: "https://i.ibb.co/PD2LvB8/Typescript.webp",
        url: "https://www.typescriptlang.org/",
        alt: "TypeScript",
      },
    ],
  },
  {
    id: 2,
    category: "Performance & SEO",
    proofProjectId: 101,
    icon: SeoOptimizationIcon,
    title: "SEO Optimization",
    description:
      "Make a site easier for search engines to find and rank, through on-page fixes and real performance improvements.",
    whatsIncluded: [
      "On-page SEO audit and fixes: meta tags, headings, and semantic markup.",
      "Open Graph and Twitter Card tags set up so the link looks right (title, description, image) when it's shared on social media or Slack.",
      "Core Web Vitals and page-speed improvements that directly affect search ranking.",
      "Clean, crawlable routing and sitemap/robots.txt setup.",
      "Per-page metadata (title, description, canonical) instead of one generic tag for the whole site.",
    ],
    process: [
      "Audit the current site for SEO gaps: metadata, structure, performance, and indexability.",
      "Prioritize fixes by expected impact, tackling quick wins first and deeper structural work after.",
      "Implement fixes directly in the codebase rather than bolt-on plugins.",
      "Verify improvements with Lighthouse and real search-console data where available.",
    ],
    keyFeatures: [
      {
        icon: SeoOptimizationIcon,
        title: "International & Technical SEO",
        description:
          "hreflang, canonical tags, and a clean URL structure, so the site doesn't get penalized for duplicate or ambiguous content.",
      },
      {
        icon: SpeedIcon,
        title: "Measured, Not Guessed",
        description:
          "Every change verified against real Lighthouse and Search Console data before calling it done.",
      },
      {
        icon: CodeIcon,
        title: "Structured Data",
        description:
          "JSON-LD and schema markup that help search engines understand your content.",
      },
    ],
    outcomes: [
      "Improved visibility and ranking potential on search engines.",
      "Faster pages that satisfy both users and search-engine performance signals.",
      "A site structure that's easy for search engines to crawl and index correctly.",
    ],
    toolkit: [
      {
        src: "https://i.ibb.co/rRdcbGrX/Next-js.webp",
        url: "https://nextjs.org/",
        alt: "Next.js",
      },
      {
        src: "https://i.ibb.co/SwYYVC8/react.webp",
        url: "https://react.dev/",
        alt: "React",
      },
    ],
  },
  {
    id: 3,
    category: "Design & UX",
    proofProjectId: 4,
    icon: OutlineViewIcon,
    title: "UI/UX Implementation",
    description:
      "Turn Figma or Adobe XD designs into interfaces that match them exactly, at every screen size.",
    whatsIncluded: [
      "Pixel-perfect implementation of your Figma or Adobe XD designs.",
      "Consistent spacing, typography, and interaction states across every screen.",
      "Accessible markup and keyboard/focus behavior built in from the start.",
      "Color combinations checked for sufficient contrast, so text stays readable for every user.",
    ],
    process: [
      "Review the design file for edge cases (empty states, long text, error states) before building.",
      "Build screen by screen, checking against the design at each breakpoint.",
      "Polish interaction details like hover, focus, and transitions, the kind of care that separates 'implemented' from 'right'.",
    ],
    keyFeatures: [
      {
        icon: OutlineViewIcon,
        title: "Design Tokens, Not Magic Numbers",
        description:
          "Spacing, color, and type values pulled from the design system instead of eyeballed per screen.",
      },
      {
        icon: ResponsiveIcon,
        title: "Every Breakpoint Covered",
        description: "Designs implemented consistently from mobile to desktop.",
      },
      {
        icon: ShieldUserIcon,
        title: "Motion That Respects Preferences",
        description:
          "Animations and transitions that honor a user's reduced-motion setting, not just look good in a demo.",
      },
    ],
    outcomes: [
      "A live interface that faithfully represents the approved design.",
      "Fewer visual QA round-trips because details were handled the first time.",
    ],
    toolkit: [
      {
        src: "https://i.ibb.co/SwYYVC8/react.webp",
        url: "https://react.dev/",
        alt: "React",
      },
      {
        src: "https://i.ibb.co/WyVJpw0/tailwind.png",
        url: "https://tailwindcss.com/",
        alt: "Tailwind CSS",
      },
      {
        src: "https://i.ibb.co/6cM3CLs/framer-motion.webp",
        url: "https://motion.dev/",
        alt: "Framer Motion",
      },
      {
        src: "https://i.ibb.co/rRdcbGrX/Next-js.webp",
        url: "https://nextjs.org/",
        alt: "Next.js",
      },
      {
        src: "https://i.ibb.co/D1CfTmc/material-ui.webp",
        url: "https://mui.com/",
        alt: "Material UI",
      },
      {
        src: "https://i.ibb.co/QcWrxrY/chakra-ui.webp",
        url: "https://chakra-ui.com/",
        alt: "Chakra UI",
      },
      {
        src: "https://i.ibb.co/rwgrMLM/Bootstrap.webp",
        url: "https://getbootstrap.com/",
        alt: "Bootstrap",
      },
      {
        src: "https://i.ibb.co/ckn2DN2/HTML5.webp",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
        alt: "HTML5",
      },
      {
        src: "https://i.ibb.co/yXxpkMk/CSS.webp",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
        alt: "CSS3",
      },
      {
        src: "https://i.ibb.co/VNpdqLX/javascript.webp",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
        alt: "JavaScript",
      },
    ],
  },
  {
    id: 4,
    category: "Design & UX",
    proofProjectId: 100,
    icon: ResponsiveIcon,
    title: "Cross-Platform Responsive Design",
    description:
      "Interfaces that hold up across desktops, tablets, and phones, not just the one breakpoint that got tested.",
    whatsIncluded: [
      "Layouts tested and refined across mobile, tablet, and desktop breakpoints.",
      "Touch-friendly interactions alongside mouse and keyboard support.",
      "Consistent visual hierarchy regardless of screen size.",
    ],
    process: [
      "Design mobile-first, then progressively enhance for larger screens.",
      "Test on real device sizes, not just browser dev-tools presets.",
      "Fix edge cases: long text, small screens, and unusual aspect ratios.",
    ],
    keyFeatures: [
      {
        icon: ResponsiveIcon,
        title: "Fluid, Not Just Breakpoint-Based",
        description:
          "Type and spacing that scale smoothly between breakpoints instead of jumping at fixed widths.",
      },
      {
        icon: OutlineViewIcon,
        title: "Orientation-Aware",
        description:
          "Layouts that adapt to portrait and landscape, not just screen width.",
      },
    ],
    outcomes: [
      "One codebase that looks intentional on every device, not a 'works okay' compromise.",
    ],
    toolkit: [
      {
        src: "https://i.ibb.co/rRdcbGrX/Next-js.webp",
        url: "https://nextjs.org/",
        alt: "Next.js",
      },
      {
        src: "https://i.ibb.co/D1CfTmc/material-ui.webp",
        url: "https://mui.com/",
        alt: "Material UI",
      },
      {
        src: "https://i.ibb.co/QcWrxrY/chakra-ui.webp",
        url: "https://chakra-ui.com/",
        alt: "Chakra UI",
      },
      {
        src: "https://i.ibb.co/rwgrMLM/Bootstrap.webp",
        url: "https://getbootstrap.com/",
        alt: "Bootstrap",
      },
      {
        src: "https://i.ibb.co/ckn2DN2/HTML5.webp",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
        alt: "HTML5",
      },
      {
        src: "https://i.ibb.co/yXxpkMk/CSS.webp",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
        alt: "CSS3",
      },
      {
        src: "https://i.ibb.co/VNpdqLX/javascript.webp",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
        alt: "JavaScript",
      },
    ],
  },
  {
    id: 5,
    category: "Performance & SEO",
    proofProjectId: 101,
    icon: SpeedIcon,
    title: "Performance Optimization",
    description: "Make a web app measurably faster to load and to use.",
    whatsIncluded: [
      "Bundle analysis and code-splitting to cut down what ships to the browser.",
      "Image and asset optimization: lazy loading, proper sizing, and modern formats.",
      "Images converted to WebP and served from our own hosting instead of third-party links, so they load fast and stay under our control.",
      "Reduction of unnecessary re-renders and heavy client-side work.",
    ],
    process: [
      "Profile the app to find the actual bottlenecks instead of guessing.",
      "Fix the highest-impact issues first, usually bundle size and render performance.",
      "Re-measure after each change to confirm real improvement, not just perceived speed.",
    ],
    keyFeatures: [
      {
        icon: SpeedIcon,
        title: "Measured Before Fixed",
        description:
          "Every optimization starts from a real profiling run, not a guess at what's slow.",
      },
      {
        icon: ImageOptimizedIcon,
        title: "Self-Hosted, Not Third-Party",
        description:
          "Images and fonts served from the app's own domain instead of external CDNs that add their own latency.",
      },
      {
        icon: ComponentsIcon,
        title: "Re-Measured After Every Change",
        description:
          "Each fix gets checked against real numbers afterward, so 'faster' is a measurement, not a feeling.",
      },
    ],
    outcomes: [
      "Faster load times and a smoother, more responsive interface.",
      "Measurable improvements on tools like Lighthouse, not just a subjective feel.",
    ],
    toolkit: [
      {
        src: "https://i.ibb.co/SwYYVC8/react.webp",
        url: "https://react.dev/",
        alt: "React",
      },
      {
        src: "https://i.ibb.co/YjQBNWh/vite.webp",
        url: "https://vite.dev/",
        alt: "vite",
      },
      {
        src: "https://i.ibb.co/rRdcbGrX/Next-js.webp",
        url: "https://nextjs.org/",
        alt: "Next.js",
      },
    ],
  },
  {
    id: 14,
    category: "Development",
    proofProjectId: 202,
    icon: ShoppingCartIcon,
    title: "E-commerce Development",
    description:
      "Build an online store: product browsing, cart, and a checkout that actually completes.",
    whatsIncluded: [
      "A full storefront: product browsing, filtering, cart, and checkout.",
      "Order management flows for both customers and admins.",
      "Secure, well-tested checkout and payment integration points.",
    ],
    process: [
      "Map the shopping flow end-to-end before building any single page.",
      "Build cart and checkout state carefully, since this is where bugs cost the most.",
      "Test edge cases: empty cart, failed payments, and out-of-stock items.",
    ],
    keyFeatures: [
      {
        icon: ShoppingCartIcon,
        title: "Cart That Survives a Refresh",
        description:
          "Cart contents persisted, so a reload or a dropped connection doesn't lose the sale.",
      },
      {
        icon: DatabaseIcon,
        title: "Stock-Aware Checkout",
        description:
          "Checkout blocks a sale the moment an item goes out of stock, instead of accepting an order it can't fulfill.",
      },
      {
        icon: ShieldUserIcon,
        title: "Tested Payment Edge Cases",
        description:
          "Failed payments, expired cards, and double-submits handled explicitly, not left to the payment provider's default error page.",
      },
    ],
    outcomes: [
      "A storefront customers can actually complete a purchase on without friction.",
    ],
    toolkit: [
      {
        src: "https://i.ibb.co/SwYYVC8/react.webp",
        url: "https://react.dev/",
        alt: "React",
      },
      {
        src: "https://i.ibb.co/MVCh9Rx/Redux.webp",
        url: "https://redux.js.org/",
        alt: "Redux",
      },
      {
        src: "https://i.ibb.co/WyVJpw0/tailwind.png",
        url: "https://tailwindcss.com/",
        alt: "Tailwind CSS",
      },
      {
        src: "https://i.ibb.co/rRdcbGrX/Next-js.webp",
        url: "https://nextjs.org/",
        alt: "Next.js",
      },
    ],
  },
  {
    id: 6,
    category: "Development",
    icon: AiIcon,
    title: "AI Integration",
    description:
      "Add AI features, chatbots, recommendations, or automation, to a web app using OpenAI, TensorFlow, or a custom model.",
    whatsIncluded: [
      "AI features scoped to a real user need, chat, recommendations, or automation, not AI for its own sake.",
      "Integration with providers like OpenAI or a custom model, wired into your existing app.",
      "Sensible loading, error, and fallback states around AI responses.",
    ],
    process: [
      "Clarify the actual problem the AI feature should solve before picking a model or provider.",
      "Prototype the integration against real data early to validate the approach.",
      "Harden it with proper error handling, rate-limit awareness, and fallback UX.",
    ],
    keyFeatures: [
      {
        icon: AiIcon,
        title: "Scoped Before Built",
        description:
          "The actual user problem gets defined before any model or provider gets picked.",
      },
      {
        icon: DatabaseIcon,
        title: "Swappable Providers",
        description:
          "Wired through an abstraction layer, so switching providers later doesn't mean a rewrite.",
      },
      {
        icon: AlertIcon,
        title: "Rate-Limit Aware",
        description:
          "Built to expect provider rate limits and outages, with a fallback in place instead of a blank screen.",
      },
    ],
    outcomes: [
      "AI functionality that feels like a natural part of the product, not a bolted-on gimmick.",
    ],
    toolkit: [
      {
        src: "https://i.ibb.co/SwYYVC8/react.webp",
        url: "https://react.dev/",
        alt: "React",
      },
      {
        src: "https://i.ibb.co/rRdcbGrX/Next-js.webp",
        url: "https://nextjs.org/",
        alt: "Next.js",
      },
    ],
  },
  {
    id: 7,
    category: "Development",
    proofProjectId: 1,
    icon: DatabaseIcon,
    title: "Backend Integration & API Handling",
    description:
      "Connect a frontend to backend services and REST APIs, so data loads reliably and errors don't go unhandled.",
    whatsIncluded: [
      "A clean data-fetching layer connecting your frontend to REST or GraphQL APIs.",
      "Consistent loading, error, and empty states for every data-driven screen.",
      "Auth-aware requests, tokens and refresh flows, handled centrally instead of per-component.",
    ],
    process: [
      "Map out the API surface the frontend actually needs before writing fetch logic.",
      "Centralize data-fetching and caching so components stay simple.",
      "Handle auth, retries, and error states consistently across the app.",
    ],
    keyFeatures: [
      {
        icon: DatabaseIcon,
        title: "One Source of Truth for Cache",
        description:
          "Server data cached once and shared across components, instead of each screen fetching its own copy.",
      },
      {
        icon: ShieldUserIcon,
        title: "Silent Token Refresh",
        description:
          "An expired token refreshes in the background mid-request, so the user never sees a surprise logout.",
      },
      {
        icon: AlertIcon,
        title: "Retries Before Red Screens",
        description:
          "Flaky network calls retry automatically before the user ever sees an error.",
      },
    ],
    outcomes: [
      "A frontend that talks to your backend reliably, with far less per-page boilerplate.",
    ],
    toolkit: [
      {
        src: "https://i.ibb.co/SwYYVC8/react.webp",
        url: "https://react.dev/",
        alt: "React",
      },
      {
        src: "https://i.ibb.co/MVCh9Rx/Redux.webp",
        url: "https://redux.js.org/",
        alt: "Redux",
      },
      {
        src: "https://i.ibb.co/dJkTtBgX/Tanstack-Query.webp",
        url: "https://tanstack.com/query/latest",
        alt: "TanStack React Query",
      },
    ],
  },
  {
    id: 8,
    category: "Consulting & Support",
    proofProjectId: 100,
    icon: HeadsetIcon,
    title: "Fast & Reliable Support",
    description:
      "Quick responses and ongoing support after launch, so a shipped project doesn't get abandoned.",
    whatsIncluded: [
      "Quick turnaround on bug reports and small change requests after launch.",
      "Clear communication on status and timelines, not silence between updates.",
      "Ongoing availability for questions as your product evolves.",
    ],
    process: [
      "Set clear expectations on response times and scope upfront.",
      "Triage issues by impact so critical problems get fixed first.",
      "Keep you updated at each step, not just at the end.",
    ],
    keyFeatures: [
      {
        icon: HeadsetIcon,
        title: "A Direct Line, Not a Ticket Queue",
        description:
          "You message me directly; there's no support ticket system to get lost in.",
      },
      {
        icon: AlertIcon,
        title: "Impact-Based Triage",
        description:
          "Critical issues get fixed first, with clear communication throughout.",
      },
    ],
    outcomes: [
      "A project that keeps running smoothly after launch, not one that's abandoned once it ships.",
    ],
  },
  {
    id: 9,
    category: "Development",
    proofProjectId: 203,
    icon: ComponentsIcon,
    title: "Custom Component Development",
    description:
      "Reusable UI components built to your design system, documented well enough for your team to actually reuse them.",
    whatsIncluded: [
      "Reusable UI components built to your design system's spacing, color, and typography rules.",
      "Components documented well enough for your team to reuse confidently.",
      "Sensible prop APIs that stay flexible without becoming overcomplicated.",
    ],
    process: [
      "Look for the real variation the component needs to support before designing its API.",
      "Build it to be composed with other components, not a one-off special case.",
      "Sanity-check it in at least two real usage contexts before calling it done.",
    ],
    keyFeatures: [
      {
        icon: ComponentsIcon,
        title: "Composable by Default",
        description:
          "Built to combine cleanly with other components, not as one-off special cases.",
      },
      {
        icon: CodeReviewIcon,
        title: "Documented With Real Examples",
        description:
          "Usage examples from at least two real screens, not just a prop-types list.",
      },
    ],
    outcomes: [
      "A growing library of components your team can reuse instead of rebuilding.",
    ],
    toolkit: [
      {
        src: "https://i.ibb.co/SwYYVC8/react.webp",
        url: "https://react.dev/",
        alt: "React",
      },
      {
        src: "https://i.ibb.co/WyVJpw0/tailwind.png",
        url: "https://tailwindcss.com/",
        alt: "Tailwind CSS",
      },
      {
        src: "https://i.ibb.co/rRdcbGrX/Next-js.webp",
        url: "https://nextjs.org/",
        alt: "Next.js",
      },
    ],
  },
  {
    id: 10,
    category: "Development",
    proofProjectId: 202,
    icon: BuildingIcon,
    title: "Clean Code Architecture",
    description:
      "Refactor a codebase toward clear structure and consistent patterns, without breaking it along the way.",
    whatsIncluded: [
      "A review of the current codebase structure, naming, and separation of concerns.",
      "Semantic HTML elements in place of generic divs, so the markup itself describes the page's structure.",
      "Refactoring toward modular, well-organized folders and components.",
      "Consistent patterns applied across the codebase, not just the files touched most recently.",
    ],
    process: [
      "Audit the current structure to find the biggest sources of friction.",
      "Refactor incrementally so the app keeps working at every step.",
      "Document the resulting patterns so the team can keep following them.",
    ],
    keyFeatures: [
      {
        icon: CodeReviewIcon,
        title: "Working Software at Every Step",
        description:
          "The app stays shippable throughout the refactor, never a broken 'in-progress' branch for weeks.",
      },
      {
        icon: ComponentsIcon,
        title: "Documented So It Sticks",
        description:
          "The resulting conventions get written down, so the codebase doesn't drift back to old habits later.",
      },
    ],
    outcomes: [
      "A codebase that's easier to onboard into, extend, and maintain.",
    ],
    toolkit: [
      {
        src: "https://i.ibb.co/SwYYVC8/react.webp",
        url: "https://react.dev/",
        alt: "React",
      },
      {
        src: "https://i.ibb.co/PD2LvB8/Typescript.webp",
        url: "https://www.typescriptlang.org/",
        alt: "TypeScript",
      },
      {
        src: "https://i.ibb.co/rRdcbGrX/Next-js.webp",
        url: "https://nextjs.org/",
        alt: "Next.js",
      },
    ],
  },
  {
    id: 11,
    category: "Development",
    proofProjectId: 1,
    icon: ReduxIcon,
    title: "State Management Solutions",
    description:
      "Set up state management, Redux, React Query, or Zustand, matched to what the app actually needs.",
    whatsIncluded: [
      "The right state tool for the job (Redux, React Query, or Zustand) instead of one tool forced everywhere.",
      "Clear separation between server state, UI state, and global app state.",
      "Predictable data flow that's easy to debug.",
    ],
    process: [
      "Map out what state actually needs to be global versus local or server-cached.",
      "Introduce the appropriate tool(s) without over-engineering a simple app.",
      "Set conventions so state stays predictable as the app grows.",
    ],
    keyFeatures: [
      {
        icon: ReduxIcon,
        title: "No Redux for a Toggle",
        description:
          "A simple piece of local state stays local; heavier tools are reserved for where they actually earn their complexity.",
      },
      {
        icon: DatabaseIcon,
        title: "Cache Invalidation Handled",
        description:
          "Server data refreshes automatically after a mutation, instead of going stale until a manual reload.",
      },
    ],
    outcomes: [
      "State that's predictable to reason about and easy to debug as the app scales.",
    ],
    toolkit: [
      {
        src: "https://i.ibb.co/MVCh9Rx/Redux.webp",
        url: "https://redux.js.org/",
        alt: "Redux",
      },
      {
        src: "https://i.ibb.co/3mK0SsjP/zustand.webp",
        url: "https://zustand-demo.pmnd.rs/",
        alt: "Zustand",
      },
      {
        src: "https://i.ibb.co/dJkTtBgX/Tanstack-Query.webp",
        url: "https://tanstack.com/query/latest",
        alt: "TanStack React Query",
      },
    ],
  },
  {
    id: 12,
    category: "Consulting & Support",
    proofProjectId: 101,
    icon: LightBulbIcon,
    title: "Technical Consulting",
    description:
      "Honest guidance on a stack and architecture, from someone who'd have to live with the advice too.",
    whatsIncluded: [
      "An honest assessment of your current stack and where it's likely to cause pain.",
      "Practical recommendations scoped to your team's size and timeline, not generic best-practice lists.",
      "Guidance on adopting new tools only where they earn their added complexity.",
    ],
    process: [
      "Understand your product, team, and constraints before recommending anything.",
      "Prioritize recommendations by actual impact versus effort.",
      "Stay available to answer follow-up questions as you implement changes.",
    ],
    keyFeatures: [
      {
        icon: LightBulbIcon,
        title: "Timeline-Aware",
        description:
          "Recommendations sized to what a team can actually ship this quarter, not a five-year roadmap.",
      },
      {
        icon: CodeReviewIcon,
        title: "No Tool-of-the-Month",
        description:
          "A new tool only gets recommended when it solves a problem the project actually has.",
      },
    ],
    outcomes: ["Clearer technical direction and fewer costly missteps."],
  },
  {
    id: 13,
    category: "Design & UX",
    proofProjectId: 100,
    icon: ShieldUserIcon,
    title: "User Experience Enhancements",
    description:
      "Find the friction in a product's key flows and fix it, screen by screen.",
    whatsIncluded: [
      "A review of key user flows to find friction points and confusing interactions.",
      "Targeted UX improvements: clearer feedback, better empty/error states, and smoother transitions.",
      "Small interaction-design fixes that add up to a noticeably better feel.",
    ],
    process: [
      "Walk through the product's key flows the way a real user would.",
      "Flag friction points and prioritize the ones with the most impact.",
      "Implement fixes and validate the flow feels smoother end-to-end.",
    ],
    keyFeatures: [
      {
        icon: ShieldUserIcon,
        title: "Walked, Not Just Reviewed",
        description:
          "Tested by actually clicking through the flow as a new user would, not just reading a wireframe.",
      },
      {
        icon: AnimationIcon,
        title: "Feedback Fast Enough to Feel Instant",
        description:
          "Every action gets a visible response quickly, instead of leaving the user wondering if it registered.",
      },
    ],
    outcomes: [
      "A product that feels noticeably smoother and more intuitive to use.",
    ],
    toolkit: [
      {
        src: "https://i.ibb.co/6cM3CLs/framer-motion.webp",
        url: "https://motion.dev/",
        alt: "Framer Motion",
      },
      {
        src: "https://i.ibb.co/SwYYVC8/react.webp",
        url: "https://react.dev/",
        alt: "React",
      },
      {
        src: "https://i.ibb.co/rRdcbGrX/Next-js.webp",
        url: "https://nextjs.org/",
        alt: "Next.js",
      },
    ],
  },
];
