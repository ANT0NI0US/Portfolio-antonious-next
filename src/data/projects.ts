import {
  AnimationIcon,
  ShoppingCartIcon,
  FormIcon,
  DatabaseIcon,
  DocumentIcon,
  ListIcon,
  UsersIcon,
  CalendarIcon,
  DashboardIcon,
  ProductIcon,
  SearchIcon,
  ResponsiveIcon,
  LocationIcon,
  TimeIcon,
  CheckIcon,
  AnalyticsIcon,
  TextEditorIcon,
  SpeedIcon,
  CloseIcon,
  DarkModeIcon,
  CodeIcon,
  CustomizeIcon,
  AlertIcon,
  KeyIcon,
  UserCheckIcon,
  ShieldUserIcon,
  ImageIcon,
  LanguageIcon,
  ComponentsIcon,
  PasswordIcon,
  CloudIcon,
  DeployIcon,
  NotificationIcon,
  ChatIcon,
  HeartHandShakeIcon,
} from "@/icons";
import type { IconProps } from "@/icons/types";
import type { ComponentType } from "react";

export interface ProjectToolkitItem {
  src: string;
  url?: string;
  alt: string;
}

export interface ProjectKeyFeature {
  icon: ComponentType<IconProps>;
  title: string;
  description: string;
}

export interface ProjectAccount {
  title: string;
  email: string;
  password: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface ProjectData {
  id: number;
  title: string;
  description: string;
  category: string;
  type?: string;
  stack?: string[];
  languages?: string[];
  imgUrl: string;
  url?: string;
  githubLink?: string;
  githubLinkFrontend?: string;
  video?: string;
  documentation?: string;
  certificate?: string;
  accounts?: ProjectAccount[];
  keyObjectives?: string[];
  challengesSolved?: string[];
  responsibilities?: string[];
  keyOutcomes?: string[];
  toolkit?: ProjectToolkitItem[];
  keyFeatures?: ProjectKeyFeature[];
  imageColleges?: ProjectImage[];
}

export const personalProjects: ProjectData[] = [
  // REACT PROJECT
  {
    id: 201,
    type: "React",
    video:
      "https://drive.google.com/file/d/1XKfzSKEvQWMN1oy2mxsOZXppuKHrVFe2/view?usp=sharing",
    documentation:
      "https://drive.google.com/file/d/1c7M50zK9NpQux9E7YgJXMUNvXMEgTPOn/view?usp=sharing",
    certificate:
      "https://i.ibb.co/ynrwLFs9/Graduation-Project-Certificate.webp",
    title: "LMS",
    description:
      "This is my graduation project, a Learning Management System tailored for the entire Ain Shams University. This website allows professors to upload lecture materials, conduct online quizzes for all students or a specific group, and manage the courses they teach. For students, the system provides access to course materials uploaded by professors, along with online quizzes and assignments with specific deadlines. Please note that, unfortunately, I don't have access to the source code as the university has retained it But I keep the demo, as well as its documentation.",
    category: "personal",
    stack: ["React.js", "JavaScript", "Material UI"],
    languages: ["English"],
    imgUrl: `https://i.ibb.co/SxC6C4D/LMS-Ain-shams.webp`,
    keyObjectives: [
      "Deliver a full Learning Management System for Ain Shams University covering lecture materials, online quizzes, and course management.",
      "Support two distinct user roles, professors and students, each with permissions matched to their needs.",
      "Let professors target quizzes at an entire class or a specific group, instead of only an all-or-nothing broadcast.",
      "Keep course materials and assignment deadlines organized and easy for students to find.",
    ],
    challengesSolved: [
      "Coordinated two very different user experiences, professor and student, inside a single codebase.",
      "Implemented quiz logic that could target either an entire cohort or a specific subgroup.",
      "Delivered a genuinely usable feature set within a graduation-project timeline, not just a demo.",
    ],
    responsibilities: [
      "Built the student-facing experience: browsing materials, taking quizzes, and tracking assignment deadlines.",
      "Built the professor-facing experience: uploading materials, creating quizzes, and managing courses and groups.",
      "Structured the app's routing and layout to support both roles cleanly.",
    ],
    keyOutcomes: [
      "Delivered a graduation project that served real course workflows for Ain Shams University.",
      "Practiced designing and building a multi-role application from the ground up.",
      "Earned a graduation project certificate for the completed system.",
    ],
    toolkit: [
      {
        src: "https://i.ibb.co/SwYYVC8/react.webp",
        alt: "React",
      },
      {
        src: "https://i.ibb.co/yXxpkMk/CSS.webp",
        alt: "CSS3",
      },
      {
        src: "https://i.ibb.co/ckn2DN2/HTML5.webp",
        alt: "HTML5",
      },
      {
        src: "https://i.ibb.co/D1CfTmc/material-ui.webp",
        alt: "material Ui",
      },
      {
        src: "https://i.ibb.co/VNpdqLX/javascript.webp",
        alt: "Javascript",
      },
    ],
    keyFeatures: [
      {
        icon: DocumentIcon,
        title: "Lecture Material Uploads",
        description:
          "Professors upload and organize materials per course for students to access anytime.",
      },
      {
        icon: ListIcon,
        title: "Targeted Online Quizzes",
        description:
          "Quizzes can go out to an entire class or a specific group, not just everyone at once.",
      },
      {
        icon: UsersIcon,
        title: "Role-Based Experience",
        description:
          "Separate, purpose-built views for professors and students.",
      },
      {
        icon: CalendarIcon,
        title: "Assignment Deadlines",
        description:
          "Students see clear deadlines for quizzes and assignments in one place.",
      },
    ],
  },
  // BACKEND (NODE.JS) PROJECT
  {
    id: 202,
    type: "Node.js",
    category: "personal",
    title: "Ghost Messages (Full Stack)",
    imgUrl: "https://i.ibb.co/fG4hG5Vc/Ghost-messages.webp",
    url: "https://ghost-messages-cloudinary-frontend.vercel.app",
    githubLink:
      "https://github.com/ANT0NI0US/Ghost-Messages-Cloudinary-Backend",
    githubLinkFrontend:
      "https://github.com/ANT0NI0US/Ghost-Messages-Cloudinary-Frontend",
    stack: [
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "Redis",
      "JWT",
      "Cloudinary",
      "React",
      "Vite",
    ],
    languages: ["Arabic", "English"],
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
        src: "https://i.ibb.co/SwYYVC8/react.webp",
        url: "https://react.dev/",
        alt: "React",
      },
      {
        src: "https://i.ibb.co/YjQBNWh/vite.webp",
        url: "https://vite.dev/",
        alt: "vite",
      },
    ],
    description:
      "Full-stack anonymous messaging platform: a Node.js/Express/MongoDB API paired with its own React (Vite) client, deployed live on Vercel against MongoDB Atlas and a hosted Redis instance. Covers JWT access/refresh authentication, Google OAuth, email OTP and two-step verification, role-based authorization, AES-256-CBC phone number encryption, Cloudinary-hosted profile and cover images, Redis-backed per-route rate limiting (5 failed attempts per 5 minutes per IP/route), single- or all-device logout, and bilingual (Arabic/English) responses end to end.",
    keyObjectives: [
      "Build a secure, anonymous messaging platform backend from scratch with Node.js, Express, and MongoDB.",
      "Support multiple sign-in paths (email/password and Google OAuth) without weakening security.",
      "Protect the API against abuse with rate limiting and strict input validation on every endpoint.",
      "Deliver bilingual (Arabic/English) API responses so the same backend can serve a bilingual frontend.",
      "Ship a dedicated React (Vite) client alongside the API, with token-rotation-aware session handling and a bilingual RTL/LTR UI.",
      "Deploy the full stack live, including the API, client, database, and cache, instead of stopping at a local demo.",
    ],
    challengesSolved: [
      "Designed a repository-pattern data layer so no controller or service talks to Mongoose directly, keeping data access centralized and consistent.",
      "Implemented JWT access/refresh token rotation alongside Google OAuth sign-in without duplicating authentication logic.",
      "Built a two-step verification flow (OTP email + two-step login) with configurable expiry, trial limits, and Redis-backed blocking after repeated failures.",
      "Validated every file upload by its real content type (not just the file extension) using the `file-type` package, closing a common upload security gap.",
      "Centralized error handling with custom exception classes so every endpoint returns a consistent, predictable error shape.",
      "Set up a real GitHub Actions → EC2 CI/CD pipeline for the plain backend: every push to main deploys itself, authenticated with a deploy-only SSH key kept separate from personal SSH access.",
      "Ran the plain backend under PM2 cluster mode (one worker per CPU core) instead of a single process, and exposed it live at https://antitoxic-rosy-cover.ngrok-free.dev.",
      "Encrypted stored phone numbers with AES-256-CBC so personal data stays unreadable at rest, not just in transit.",
      "Built Redis-backed, per-route brute-force protection (5 failed attempts per 5 minutes per IP) instead of one generic global limiter.",
      "Added session-level control, letting a user sign out one device or every device, by tracking and revoking tokens in Redis.",
      "Wired a matching React client to the API's token-rotation flow: one silent retry on a 401 via a dedicated rotate-token endpoint, with a clean sign-out if the session was actually revoked.",
    ],
    responsibilities: [
      "Architected the backend from scratch into modular feature folders (auth, user, conversation, message, request), each with its own controller, service, and Zod validation schema.",
      "Implemented JWT authentication with access/refresh tokens, Google OAuth sign-in, email OTP verification, and two-step login verification.",
      "Built role-based authorization middleware and conversation-access middleware to guard private endpoints.",
      "Set up Redis for OTP/session state and rate limiting on sensitive endpoints.",
      "Implemented file uploads with Multer, validating real file type and enforcing size/type limits.",
      "Added bilingual (Arabic/English) API responses through a custom translation layer and language-detection middleware.",
      "Hardened the API with Helmet, CORS, and Morgan request logging, and configured PM2 for production process management.",
      "Integrated Cloudinary for profile photo and up to 5 cover images per user.",
      "Added AES-256-CBC phone number encryption and dual password-hashing support (Argon2 and bcrypt).",
      "Built the companion React (Vite) frontend end to end: auth flows, protected/guest-only route guards, and an Axios client with automatic token-rotation retry on 401.",
      "Deployed both the API and the client to Vercel against MongoDB Atlas and a hosted Redis instance.",
    ],
    keyOutcomes: [
      "Shipped a complete, working REST API covering authentication, user management, conversations, messages, and anonymous message requests.",
      "Applied production backend patterns (repository pattern, custom exceptions, centralized error handling) independently, outside of any job requirement.",
      "Proved the same security-first mindset used professionally on the Création API, this time hand-writing every line myself.",
      "Built and deployed a complete, live full-stack system, with the React client and Node.js API both running in production against MongoDB Atlas and hosted Redis, not just demoed locally.",
      "Also deployed the plain backend independently to a real AWS EC2 instance behind an automated GitHub Actions pipeline, a second production deployment strategy on the same project.",
      "Recorded a live product walkthrough video, the same kind of proof point used for professional work.",
    ],
    keyFeatures: [
      {
        icon: KeyIcon,
        title: "JWT Auth with Refresh Tokens",
        description:
          "Access/refresh token rotation handling login, logout, and session renewal securely.",
      },
      {
        icon: UserCheckIcon,
        title: "Google OAuth & OTP Verification",
        description:
          "Google sign-in alongside email OTP and two-step login verification for password-based accounts.",
      },
      {
        icon: ShieldUserIcon,
        title: "Role-Based Authorization",
        description:
          "Middleware-level guards so private endpoints only respond to the right users.",
      },
      {
        icon: AlertIcon,
        title: "Per-Route Rate Limiting",
        description:
          "5 failed attempts per 5 minutes per IP/route, backed by Redis rather than in-memory counters.",
      },
      {
        icon: ImageIcon,
        title: "Secure File Uploads",
        description:
          "Multer uploads validated by real file content type, not just file extension.",
      },
      {
        icon: LanguageIcon,
        title: "Bilingual API Responses",
        description:
          "Every response is returned in Arabic or English based on the request, including validation errors.",
      },
      {
        icon: ComponentsIcon,
        title: "Repository Pattern Architecture",
        description:
          "A dedicated data-access layer between services and Mongoose, keeping queries centralized and testable.",
      },
      {
        icon: DatabaseIcon,
        title: "MongoDB Data Modeling",
        description:
          "Mongoose schemas for users, conversations, messages, and requests, designed around real query patterns.",
      },
      {
        icon: PasswordIcon,
        title: "Encrypted PII & Dual Hashing",
        description:
          "Phone numbers encrypted with AES-256-CBC; passwords hashed with Argon2 or bcrypt.",
      },
      {
        icon: CloudIcon,
        title: "Cloudinary Media Storage",
        description:
          "Profile photo and up to 5 cover images per user, stored and served through Cloudinary.",
      },
      {
        icon: DeployIcon,
        title: "Two Live Deployments, Two Strategies",
        description:
          "Cloudinary variant + React client on Vercel with Atlas and hosted Redis; the plain backend self-deployed to AWS EC2 via a GitHub Actions CI/CD pipeline with PM2 cluster mode.",
      },
    ],
  },
  // REACT PROJECT
  {
    id: 203,
    type: "React",
    url: "https://storeify-website.vercel.app/",
    githubLink: "https://github.com/ANT0NI0US/STOREIFY",
    accounts: [
      {
        title: "user",
        email: "antoniousnasr3@gmail.com",
        password: "Totos@123",
      },
    ],
    title: "STOREIFY - User",
    description:
      "An e-commerce storefront with a home page built around Framer Motion animations and a react-multi-carousel product showcase, a shop page with advanced filters (including a react-select category picker) for browsing the full catalog, and an order history view for past purchases. The About Us page covers the store's shipping, payments, support, and returns policies, and the contact page sends real inquiries through @emailjs/browser.",
    category: "personal",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    languages: ["English"],
    imgUrl: "https://i.ibb.co/chwmP805/2-1-STOREIFY.webp",
    toolkit: [
      {
        src: "https://i.ibb.co/SwYYVC8/react.webp",
        alt: "React",
      },
      {
        src: "https://i.ibb.co/yXxpkMk/CSS.webp",
        alt: "CSS3",
      },
      {
        src: "https://i.ibb.co/ckn2DN2/HTML5.webp",
        alt: "HTML5",
      },
      {
        src: "https://i.ibb.co/WyVJpw0/tailwind.png",
        alt: "Tailwind CSS",
      },
      {
        src: "https://i.ibb.co/PD2LvB8/Typescript.webp",
        alt: "Typescript",
      },
      {
        src: "https://i.ibb.co/cdppNFx/Firebase.png",
        alt: "Firebase",
      },
      {
        src: "https://i.ibb.co/6cM3CLs/framer-motion.webp",
        alt: "framer-motion",
      },
      {
        src: "https://i.ibb.co/wCDsh5n/react-hook-form.webp",
        alt: "react-hook-form",
      },
      {
        src: "https://i.ibb.co/YjQBNWh/vite.webp",
        alt: "vite",
      },
      {
        src: "https://i.ibb.co/MVCh9Rx/Redux.webp",
        alt: "Redux",
      },
    ],
    keyObjectives: [
      "Build a full-featured e-commerce storefront from scratch (home, shop, product details, cart, and order history) using React and TypeScript.",
      "Recreate a realistic multi-page shopping flow, including filtering, cart management, and order tracking, as a portfolio-grade case study.",
      "Practice production-style patterns: Redux for cart/order state, Firebase for data, and react-hook-form for validated forms.",
      "Ship a fully responsive, animated UI with Tailwind CSS and Framer Motion that feels close to a real commercial storefront.",
    ],
    challengesSolved: [
      "Modeled a realistic product catalog with advanced filters (category, price, search) without an existing backend to lean on.",
      "Kept cart and order state consistent across page reloads and multiple components using Redux.",
      "Balanced rich Framer Motion animation on the home page with keeping first paint and interaction fast.",
      "Rounded out the shop with a believable About Us and contact experience instead of stopping at the product grid.",
    ],
    responsibilities: [
      "Designed and built every page end-to-end: Home, Shop, Product Details, Cart, Order History, About Us, and Contact.",
      "Implemented global state management with Redux for cart contents and order history.",
      "Integrated Firebase for persisting product, cart, and order data.",
      "Built and validated the checkout and contact forms with react-hook-form.",
      "Wired the contact form to @emailjs/browser so messages actually arrive by email, with no backend of its own.",
      "Handled all responsive styling and micro-interactions with Tailwind CSS and Framer Motion.",
    ],
    keyFeatures: [
      {
        icon: ShoppingCartIcon,
        title: "Full Shopping Flow",
        description:
          "Home, shop, product details, cart, and order history in one cohesive flow.",
      },
      {
        icon: AnimationIcon,
        title: "Motion-Led Home Page",
        description:
          "Framer Motion animations and a react-multi-carousel product showcase bring the landing experience to life without hurting performance.",
      },
      {
        icon: FormIcon,
        title: "Validated Forms",
        description:
          "Checkout and contact forms built with react-hook-form and react-select, sending real email through @emailjs/browser.",
      },
      {
        icon: DatabaseIcon,
        title: "Firebase-Backed Data",
        description:
          "Product, cart, and order data persisted through Firebase.",
      },
    ],
    keyOutcomes: [
      "Delivered a complete, believable e-commerce experience as a self-directed portfolio project.",
      "Strengthened hands-on skills with Redux, Firebase, and react-hook-form inside a real multi-page app.",
      "Produced a companion Admin Dashboard project (STOREIFY - Admin) that manages the same underlying data model.",
    ],
  },
  // REACT PROJECT
  {
    id: 204,
    type: "React",
    category: "personal",
    title: "STOREIFY - Admin",
    imgUrl: "https://i.ibb.co/MkCp4fzz/STOREIFY-Admin-Dashboard.webp",
    url: "https://storeify-admin-dashboard.vercel.app/",
    githubLink: "https://github.com/ANT0NI0US/STOREIFY-Admin-Dashboard",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    languages: ["English"],
    description:
      "An e-commerce admin dashboard where admins manage products, track orders, review all users, and monitor overall store performance, with tools for editing product details, filtering data, and viewing real-time statistics.",
    toolkit: [
      {
        src: "https://i.ibb.co/SwYYVC8/react.webp",
        alt: "React",
      },
      {
        src: "https://i.ibb.co/yXxpkMk/CSS.webp",
        alt: "CSS3",
      },
      {
        src: "https://i.ibb.co/ckn2DN2/HTML5.webp",
        alt: "HTML5",
      },
      {
        src: "https://i.ibb.co/WyVJpw0/tailwind.png",
        alt: "Tailwind CSS",
      },
      {
        src: "https://i.ibb.co/PD2LvB8/Typescript.webp",
        alt: "Typescript",
      },
      {
        src: "https://i.ibb.co/cdppNFx/Firebase.png",
        alt: "Firebase",
      },
      {
        src: "https://i.ibb.co/6cM3CLs/framer-motion.webp",
        alt: "framer-motion",
      },
      {
        src: "https://i.ibb.co/wCDsh5n/react-hook-form.webp",
        alt: "react-hook-form",
      },
      {
        src: "https://i.ibb.co/YjQBNWh/vite.webp",
        alt: "vite",
      },
      {
        src: "https://i.ibb.co/MVCh9Rx/Redux.webp",
        alt: "Redux",
      },
    ],
    keyObjectives: [
      "Give admins a single dashboard to manage products, orders, and users for the STOREIFY storefront.",
      "Surface real-time store statistics so admins can gauge performance at a glance.",
      "Keep product editing and data filtering fast enough for everyday admin use.",
      "Share the same underlying data model as the STOREIFY - User storefront for one consistent system.",
    ],
    challengesSolved: [
      "Designed data tables and filters that stay usable as the product and order lists grow.",
      "Kept dashboard statistics in sync with the same Redux/Firebase data used by the customer-facing app.",
      "Balanced an information-dense admin UI with the site's existing visual language.",
    ],
    responsibilities: [
      "Built product management screens: create, edit, and filter products.",
      "Built order tracking views so admins can follow order status end-to-end.",
      "Implemented a user list view for admins to review all registered users.",
      "Added real-time statistics widgets, charted with react-apexcharts, summarizing store performance.",
    ],
    keyFeatures: [
      {
        icon: DashboardIcon,
        title: "Real-Time Statistics",
        description:
          "At-a-glance charts (react-apexcharts) summarizing orders, products, and overall store performance.",
      },
      {
        icon: ProductIcon,
        title: "Product Management",
        description:
          "Create, edit, and filter products through a focused admin interface.",
      },
      {
        icon: ListIcon,
        title: "Order Tracking",
        description:
          "Follow orders from placement through fulfillment in one view.",
      },
      {
        icon: UsersIcon,
        title: "User Oversight",
        description:
          "Review all registered users from a single, searchable list.",
      },
    ],
    keyOutcomes: [
      "Delivered a companion admin dashboard that manages the same data model as the STOREIFY storefront.",
      "Practiced building data-dense, filterable admin UIs distinct from customer-facing design patterns.",
      "Rounded STOREIFY out into a two-sided system: storefront plus admin.",
    ],
  },
  // BACKEND (NODE.JS) PROJECT
  {
    id: 205,
    type: "Node.js",
    category: "personal",
    title: "Auralyxo (Backend API)",
    imgUrl: "https://i.ibb.co/v4ZmcLvD/auralyxo.png",
    githubLink: "https://github.com/ANT0NI0US/Auralyxo-Backend",
    stack: [
      "Node.js",
      "TypeScript",
      "Express",
      "MongoDB",
      "Mongoose",
      "Redis",
      "Socket.IO",
      "AWS S3",
      "Firebase Cloud Messaging",
      "Zod",
      "GraphQL",
    ],
    languages: ["Arabic", "English"],
    toolkit: [
      {
        src: "https://i.ibb.co/35mF1FJ5/graphql.webp",
        url: "https://graphql.org/",
        alt: "GraphQL",
      },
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
        src: "https://i.ibb.co/Y4N1pq7J/Socket-io.png",
        url: "https://socket.io/",
        alt: "Socket.IO",
      },
      {
        src: "https://i.ibb.co/PD2LvB8/Typescript.webp",
        url: "https://www.typescriptlang.org/",
        alt: "TypeScript",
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
        src: "https://i.ibb.co/v4ZBRzxC/Amazon-Web-Services.webp",
        url: "https://aws.amazon.com/",
        alt: "AWS",
      },
      {
        src: "https://i.ibb.co/cdppNFx/Firebase.png",
        url: "https://firebase.google.com/",
        alt: "Firebase",
      },
    ],
    description:
      "A mini social-network backend built from scratch in TypeScript: posts, comments, reactions, friend requests, real-time one-to-one and group chat over Socket.IO with Redis-backed online presence, and real-time push notifications. Covers Google OAuth and Argon2-hashed authentication validated with Zod, AWS S3 file storage, Redis-cached Firebase Cloud Messaging push notifications across every device a user is signed into, and a generic repository base class shared across every data model.",
    keyObjectives: [
      "Build a genuine mini social-network backend (posts, comments, reactions, friend requests, notifications) in TypeScript from scratch.",
      "Support real-time one-to-one and group chat, authenticated per socket connection, with Redis-tracked online presence across every device.",
      "Support real-time push notifications across every device a user is signed into, not just a single session.",
      "Store user media in AWS S3 instead of the local filesystem, for a stateless, deployable API.",
      "Generalize data access with a shared repository base class instead of repeating query logic per model.",
    ],
    challengesSolved: [
      "Authenticated every Socket.IO connection with the same JWT scheme as the REST API via a dedicated handshake middleware, then tracked each user's active socket IDs in Redis to support multi-device presence, only broadcasting `offline` once a user's last socket disconnects.",
      "Built one-to-one and group chat over Socket.IO (`sendMessage`, `joinRoom`, `sendGroupMessage`), modeling group chats as Socket.IO rooms for fan-out while persisting every message to MongoDB for history and pagination.",
      "Implemented multi-device push notifications by caching each user's Firebase Cloud Messaging tokens in Redis and fanning out sends with `Promise.allSettled`, so one failed device doesn't block the others.",
      "Integrated AWS S3 for uploads via the AWS SDK and a presigned-URL flow, instead of writing files to local disk.",
      "Designed a generic base repository class that every feature's repository extends, instead of hand-rolling the same Mongoose queries per model.",
      "Modeled a small but real social graph (posts, comments, reactions, and friend requests) with Mongoose schemas and Zod validation on every input.",
      "Removed a locally-committed Firebase service-account key from the codebase, replacing it with a base64-encoded environment variable and gitignoring the raw key file.",
      "Added a GraphQL endpoint alongside the REST API for post lookups and reactions, reusing the exact same authentication middleware rather than gating it by endpoint. A public/private split for GraphQL specifically was considered and rejected, since authorization there belongs per resolver, not per transport.",
      "Built one shared Zod-validation layer (`validation` / `GQLValidation` / `SocketValidation`) reused across REST, GraphQL, and every Socket.IO event, so all three transports validate against the same schemas and return the same bilingual (Arabic/English) translated error messages instead of three separate implementations.",
      "Split the Socket.IO layer into a gateway/events/service structure per domain (chat, user) instead of one monolithic handler, with every inbound event schema-validated before it reaches the service layer and a uniform `custom_error` event for any failure.",
    ],
    responsibilities: [
      "Built the posts, comments, reactions (likes), friend-request, and notification modules end to end.",
      "Implemented the real-time layer: a Socket.IO gateway with JWT-based socket authentication, Redis-backed multi-device presence tracking, and one-to-one/group chat events.",
      "Implemented Google OAuth and Argon2-based authentication with Zod request validation.",
      "Set up AWS S3 for file storage and Firebase Admin / Cloud Messaging for push notifications.",
      "Wrote a generic base repository class extended by every feature's data-access layer.",
      "Hardened secret handling by moving the Firebase credentials out of a committed file and into an environment variable.",
    ],
    keyOutcomes: [
      "Delivered a second, independent backend demonstrating breadth beyond Ghost Messages: a different language (TypeScript), a different cloud provider (AWS S3), and a different real-time mechanism (push notifications).",
      "Practiced generalizing the repository pattern into a reusable base class instead of repeating it per feature.",
      "Applied a real secret-rotation fix, moving a committed file key to an environment variable, on a project that had already made that mistake, instead of only in theory.",
    ],
    keyFeatures: [
      {
        icon: UsersIcon,
        title: "Real-Time Chat & Presence (Socket.IO)",
        description:
          "JWT-authenticated Socket.IO gateway for one-to-one and group chat, with Redis-tracked online presence across every device. Every event is Zod-validated through the same schema layer as the REST API, with a uniform error event on failure.",
      },
      {
        icon: NotificationIcon,
        title: "Multi-Device Push Notifications",
        description:
          "Firebase Cloud Messaging tokens cached per device in Redis; sends fan out with Promise.allSettled.",
      },
      {
        icon: CloudIcon,
        title: "AWS S3 File Storage",
        description:
          "Uploads stored in S3 via the AWS SDK and a presigned-URL flow, not the local filesystem.",
      },
      {
        icon: ChatIcon,
        title: "Posts, Comments & Reactions",
        description:
          "A small social graph of posts, comments, and reactions (likes), modeled end to end.",
      },
      {
        icon: HeartHandShakeIcon,
        title: "Friend Requests",
        description:
          "A complete friend-request flow backing the notification system.",
      },
      {
        icon: ComponentsIcon,
        title: "Generic Repository Base Class",
        description:
          "One shared base repository every feature extends, instead of repeated Mongoose query code.",
      },
      {
        icon: UserCheckIcon,
        title: "Google OAuth + Argon2 Auth",
        description:
          "Google sign-in alongside Argon2-hashed password authentication, validated with Zod. Sessions are revoked by JWT ID (jti) and cached in Redis, with user profiles hydrated from cache for faster reads.",
      },
      {
        icon: CodeIcon,
        title: "GraphQL Alongside REST",
        description:
          "A GraphQL endpoint covering post lookups and reactions, sharing the same authentication middleware and services as the REST routes rather than duplicating them.",
      },
    ],
  },
  // NEXT.JS PROJECT
  {
    id: 206,
    type: "Next.js",
    category: "personal",
    title: "Luxe Layover - Guest Site",
    imgUrl:
      "https://res.cloudinary.com/dnekgcumk/image/upload/v1796415724/luxe_layover_users_ooyblg.png",
    url: "https://luxe-layover-users.vercel.app/",
    githubLink: "https://github.com/ANT0NI0US/luxe-layover-users",
    stack: [
      "Next.js",
      "next-auth",
      "Supabase",
      "Tailwind CSS",
      "react-day-picker",
      "date-fns",
    ],
    languages: ["English"],
    toolkit: [
      {
        src: "https://i.ibb.co/rRdcbGrX/Next-js.webp",
        url: "https://nextjs.org/",
        alt: "Next.js",
      },
      {
        src: "https://i.ibb.co/WyVJpw0/tailwind.png",
        url: "https://tailwindcss.com/",
        alt: "Tailwind CSS",
      },
    ],
    description:
      "A guest-facing booking site for Luxe Layover, a boutique cabin rental business in the Italian Dolomites, built on the Next.js App Router with Server Actions and Supabase. Guests browse cabins, pick dates on an availability-aware calendar, sign in with Google, and manage their own reservations and profile from a dedicated guest area.",
    keyObjectives: [
      "Let guests browse cabins, check live availability, and book a stay without a page reload, using Server Actions end to end.",
      "Support Google sign-in and give each guest a self-service area to view, edit, and cancel their own reservations.",
      "Keep the booking calendar, guest profile, and account overview backed by real Supabase data, not mocked state.",
      "Ship production-grade SEO out of the box: structured data, an auto-generated sitemap, and a robots policy that keeps private guest routes out of search results.",
    ],
    challengesSolved: [
      "Diagnosed and fixed a live Google sign-in failure caused by a trailing slash in `NEXTAUTH_URL`, a known Auth.js v5 beta gotcha that broke callback URL construction.",
      "Found that the country-list API the profile form depended on (restcountries.com) had fully deprecated its entire legacy version tree, and replaced it with a bundled, dependency-free static dataset paired with flagcdn.com for flags, so the feature no longer depends on a third-party service that keeps changing.",
      "Fixed a Supabase Storage upload that silently failed because the bucket's public-read setting doesn't grant upload permission, by adding the missing authenticated INSERT policy.",
      "Found and fixed a CSS Grid stretch bug where the booking panel's row was being inflated to match the calendar's height, leaving a block of empty space below the form instead of the form filling it, by making the form a flex column that fills the stretched row.",
      "Replaced the old, deprecated country API and ran a full content, typography, and accessibility pass across the site, including raising text-over-image contrast with a proper scrim and adding a true frosted-glass (backdrop-blur) effect to the mobile nav.",
    ],
    responsibilities: [
      "Built the cabin browsing, filtering, and detail pages, and the Server-Action-powered booking flow with an availability-aware react-day-picker calendar.",
      "Implemented Google sign-in with next-auth v5 and the guest account area: an overview dashboard, a reservations list with edit/cancel, and a profile page with nationality and avatar fields.",
      "Replaced a deprecated third-party country API with a bundled static dataset, closing a recurring runtime failure for good.",
      "Added full Open Graph/Twitter metadata, a `LodgingBusiness` JSON-LD schema, and Next.js-generated `robots.txt`/`sitemap.xml` (the sitemap pulls every cabin page straight from Supabase).",
    ],
    keyOutcomes: [
      "Shipped a complete guest booking experience end to end: browse, book, sign in, and self-service account management.",
      "Practiced debugging real, production-shaped bugs, an Auth.js redirect quirk, a dead third-party API, a Supabase Storage policy gap, a CSS Grid stretch bug, instead of only building green-field features.",
      "Replaced an external dependency that could break again at any time (the countries API) with a self-contained, dependency-free solution.",
    ],
    keyFeatures: [
      {
        icon: UserCheckIcon,
        title: "Google Sign-In",
        description:
          "Guests sign in with Google via next-auth v5, with a session-aware guest area gated behind it.",
      },
      {
        icon: CalendarIcon,
        title: "Availability-Aware Booking",
        description:
          "A react-day-picker calendar that blocks already-booked dates, feeding a Server-Action booking flow.",
      },
      {
        icon: UsersIcon,
        title: "Self-Service Guest Area",
        description:
          "An overview dashboard plus a reservations list where guests edit or cancel their own upcoming stays.",
      },
      {
        icon: DocumentIcon,
        title: "Guest Profile",
        description:
          "Nationality (from a bundled, dependency-free country dataset), national ID, and avatar-ready profile fields.",
      },
      {
        icon: SearchIcon,
        title: "SEO-Ready Out of the Box",
        description:
          "Open Graph/Twitter cards, LodgingBusiness structured data, and an auto-generated sitemap and robots policy.",
      },
    ],
  },
  // REACT PROJECT
  {
    id: 207,
    type: "React",
    category: "personal",
    title: "Luxe Layover - Admin",
    imgUrl:
      "https://res.cloudinary.com/dnekgcumk/image/upload/v1796415723/luxe_layover_admin_d4ceq9.png",
    url: "https://luxe-layover-admin.vercel.app/",
    githubLink: "https://github.com/ANT0NI0US/luxe-layover-admin",
    stack: [
      "React",
      "Vite",
      "Supabase",
      "TanStack Query",
      "styled-components",
      "React Hook Form",
      "Recharts",
    ],
    languages: ["English"],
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
        src: "https://i.ibb.co/dJkTtBgX/Tanstack-Query.webp",
        url: "https://tanstack.com/query/latest",
        alt: "TanStack React Query",
      },
      {
        src: "https://i.ibb.co/wCDsh5n/react-hook-form.webp",
        url: "https://react-hook-form.com/",
        alt: "react-hook-form",
      },
    ],
    description:
      "The companion admin dashboard for Luxe Layover: staff manage cabins, bookings, guest check-in/check-out, and account/app settings, all backed by the same Supabase project as the guest site, with TanStack Query handling every read and write.",
    keyObjectives: [
      "Give staff one dashboard to manage cabins (with photo uploads), bookings, and guest check-in/check-out.",
      "Surface at-a-glance stats and charts for a configurable date range.",
      "Let staff manage their own account, including an uploadable avatar, and create new staff logins.",
    ],
    challengesSolved: [
      "Diagnosed an avatar upload that failed silently because the `avatars` Supabase Storage bucket had no INSERT policy at all, a public bucket only makes reads public, and added the missing authenticated-upload policy.",
      "Tracked a new staff account's login failure to Supabase's shared, low-throughput built-in email sender hitting its rate limit before the confirmation email ever sent, confirmed it directly in the Auth logs, and resolved it immediately via a direct `email_confirmed_at` update, with Resend's free-tier SMTP as the real long-term fix.",
      "Replaced the dashboard's leftover default branding (an old course template's logo and name baked into the favicon and sidebar images) with the project's real logo and name, rendered as live text instead of being baked into the image.",
    ],
    responsibilities: [
      "Built the cabin management screens (create, edit, duplicate, delete, photo upload), the bookings table, and the check-in/check-out flow.",
      "Implemented the dashboard's stats and Recharts charts for a configurable date range.",
      "Built account management (name, password, avatar) and the staff signup flow, backed by Supabase Auth and Storage.",
      "Wired every data operation through TanStack Query for caching, invalidation, and mutation state.",
      "Added full SEO/share metadata (Open Graph, Twitter card, favicon) and rebranded the app from its original course-template identity.",
    ],
    keyOutcomes: [
      "Shipped a complete staff-facing dashboard sharing one Supabase backend with the guest site.",
      "Diagnosed two separate, non-obvious Supabase configuration gaps (a missing Storage policy and an exhausted email rate limit) by reading the actual dashboard state and logs instead of guessing.",
      "Practiced TanStack Query as the sole data layer for a real multi-page admin app: queries, mutations, and cache invalidation throughout.",
    ],
    keyFeatures: [
      {
        icon: DashboardIcon,
        title: "Configurable Stats & Charts",
        description:
          "Recharts-powered dashboard summarizing bookings and sales for any date range.",
      },
      {
        icon: ImageIcon,
        title: "Cabin Management",
        description:
          "Create, edit, duplicate, and delete cabins, including photo uploads to Supabase Storage.",
      },
      {
        icon: CheckIcon,
        title: "Check-In / Check-Out",
        description:
          "Confirm guest arrival, record breakfast add-ons, and process check-out.",
      },
      {
        icon: KeyIcon,
        title: "Staff Accounts",
        description:
          "Supabase-Auth-backed staff signup, plus self-service name, password, and avatar updates.",
      },
      {
        icon: DatabaseIcon,
        title: "TanStack Query Data Layer",
        description:
          "Every read and write goes through TanStack Query for caching, invalidation, and mutation state.",
      },
    ],
  },
  // REACT PROJECT
  {
    id: 208,
    type: "React",
    category: "personal",
    title: "TOTOS",
    imgUrl: "https://i.ibb.co/6RKF8h4M/TOTOS.webp",
    url: "https://totos-movies.vercel.app/",
    githubLink: "https://github.com/ANT0NI0US/Totos",
    description:
      "A movie and TV discovery app covering trending, top-rated, upcoming, and popular titles, with genre-based search across both movies and TV shows.",
    stack: ["React", "JavaScript", "Tailwind CSS"],
    languages: ["English"],
    toolkit: [
      {
        src: "https://i.ibb.co/SwYYVC8/react.webp",
        alt: "React",
      },
      {
        src: "https://i.ibb.co/yXxpkMk/CSS.webp",
        alt: "CSS3",
      },
      {
        src: "https://i.ibb.co/ckn2DN2/HTML5.webp",
        alt: "HTML5",
      },
      {
        src: "https://i.ibb.co/WyVJpw0/tailwind.png",
        alt: "Tailwind CSS",
      },
      {
        src: "https://i.ibb.co/VNpdqLX/javascript.webp",
        alt: "Javascript",
      },
      {
        src: "https://i.ibb.co/YjQBNWh/vite.webp",
        alt: "vite",
      },
    ],
    keyObjectives: [
      "Build a movie and TV discovery app covering trending, top-rated, upcoming, and popular titles.",
      "Let users search across both movies and TV shows by genre for a more tailored browsing experience.",
      "Keep browsing fast and visually polished across devices.",
    ],
    challengesSolved: [
      "Organized multiple content categories (trending, top-rated, upcoming, popular) into one coherent navigation.",
      "Implemented genre-based search that works consistently across both movies and TV shows.",
      "Kept the UI sleek and responsive while rendering large, image-heavy result grids.",
    ],
    responsibilities: [
      "Built the browsing experience for trending, top-rated, upcoming, and popular titles.",
      "Implemented genre-based search across movies and TV shows.",
      "Styled a sleek, intuitive interface with Tailwind CSS.",
    ],
    keyFeatures: [
      {
        icon: SearchIcon,
        title: "Genre-Based Search",
        description:
          "Find movies or TV shows quickly by searching within a specific genre.",
      },
      {
        icon: ListIcon,
        title: "Multiple Discovery Feeds",
        description:
          "Trending, top-rated, upcoming, and popular titles, each in a dedicated view.",
      },
      {
        icon: ResponsiveIcon,
        title: "Responsive, Media-Rich UI",
        description:
          "An image-heavy interface that stays fast and usable on any screen size.",
      },
    ],
    keyOutcomes: [
      "Delivered a polished, single-page movie and TV discovery experience.",
      "Practiced consuming and rendering a large external dataset efficiently in React.",
      "Strengthened UI skills for image-heavy, browse-first interfaces.",
    ],
  },
  // REACT PROJECT
  {
    id: 209,
    type: "React",
    category: "personal",
    title: "EVOGYM",
    imgUrl: "https://i.ibb.co/vQ27c0R/EVOGYM.webp",
    url: "https://evo-gym-fitness-club.vercel.app/",
    githubLink: "https://github.com/ANT0NI0US/EvoGYM",
    stack: ["React", "Typescript", "Tailwind CSS"],
    languages: ["English"],
    description:
      "A gym and fitness club marketing site with animated sections built in Framer Motion, a fully responsive layout, and a react-hook-form-powered contact flow.",
    toolkit: [
      {
        src: "https://i.ibb.co/SwYYVC8/react.webp",
        alt: "React",
      },
      {
        src: "https://i.ibb.co/yXxpkMk/CSS.webp",
        alt: "CSS3",
      },
      {
        src: "https://i.ibb.co/ckn2DN2/HTML5.webp",
        alt: "HTML5",
      },
      {
        src: "https://i.ibb.co/WyVJpw0/tailwind.png",
        alt: "Tailwind CSS",
      },
      {
        src: "https://i.ibb.co/PD2LvB8/Typescript.webp",
        alt: "Typescript",
      },
      {
        src: "https://i.ibb.co/6cM3CLs/framer-motion.webp",
        alt: "framer-motion",
      },
      {
        src: "https://i.ibb.co/wCDsh5n/react-hook-form.webp",
        alt: "react-hook-form",
      },
      {
        src: "https://i.ibb.co/YjQBNWh/vite.webp",
        alt: "vite",
      },
    ],
    keyObjectives: [
      "Build a gym and fitness club marketing site with a strong visual identity.",
      "Use animation to create a visually rich landing experience without hurting usability.",
      "Make the design work cleanly across desktop, tablet, and mobile.",
    ],
    challengesSolved: [
      "Balanced heavy animation with a smooth, responsive experience across devices.",
      "Kept the interface user-friendly despite a visually ambitious design.",
    ],
    responsibilities: [
      "Designed and built the full marketing site with React and Tailwind CSS.",
      "Implemented animations with Framer Motion and a react-hook-form–powered contact flow.",
      "Handled full responsive layout across breakpoints.",
    ],
    keyFeatures: [
      {
        icon: AnimationIcon,
        title: "High-Quality Animation",
        description:
          "Motion-led sections that give the site a premium, energetic feel.",
      },
      {
        icon: ResponsiveIcon,
        title: "Seamless Cross-Device Design",
        description: "A layout that adapts cleanly from mobile to desktop.",
      },
      {
        icon: FormIcon,
        title: "Guided User Interactions",
        description:
          "react-hook-form powers a friendly, validated contact experience.",
      },
    ],
    keyOutcomes: [
      "Delivered a visually striking gym website that balances animation with usability.",
      "Practiced pairing Framer Motion animation with a fully responsive Tailwind layout.",
    ],
  },
  // REACT PROJECT
  {
    id: 210,
    type: "React",
    category: "personal",
    title: "TRAVEL THE WORLD",
    imgUrl: "https://i.ibb.co/zP5JQ00/traveltheworld.webp",
    url: "https://travel-the-world-eta.vercel.app/",
    githubLink: "https://github.com/ANT0NI0US/travel-the-world",
    accounts: [
      {
        title: "user",
        email: "antoniousnasr3@gmail.com",
        password: "totos",
      },
    ],
    description:
      "Travel the World helps you log every country and city you visit. Choose locations from a map (built with react-leaflet) or use your current location, then add personal notes for future reference. You can easily access Wikipedia information about any saved city. The app is divided into two main tabs: 'Cities,' where you track all the cities you've visited, and 'Countries,' where you view the countries you've been to, complete with their national flags.",
    stack: ["React", "Leaflet", "Firebase", "react-datepicker"],
    toolkit: [
      {
        src: "https://i.ibb.co/SwYYVC8/react.webp",
        alt: "React",
      },
      {
        src: "https://i.ibb.co/yXxpkMk/CSS.webp",
        alt: "CSS3",
      },
      {
        src: "https://i.ibb.co/ckn2DN2/HTML5.webp",
        alt: "HTML5",
      },
      {
        src: "https://i.ibb.co/VNpdqLX/javascript.webp",
        alt: "Javascript",
      },
      {
        src: "https://i.ibb.co/cdppNFx/Firebase.png",
        alt: "Firebase",
      },
      {
        src: "https://i.ibb.co/YjQBNWh/vite.webp",
        alt: "vite",
      },
    ],
    keyObjectives: [
      "Let users log every country and city they've visited, choosing locations from a map or their current location.",
      "Support personal notes per visited place for future reference.",
      "Provide quick access to Wikipedia info for any saved city.",
      "Split the experience cleanly into 'Cities' and 'Countries' views.",
    ],
    challengesSolved: [
      "Integrated map-based and geolocation-based location selection into one consistent flow.",
      "Connected saved cities to live Wikipedia data lookups.",
      "Modeled the relationship between visited cities and their parent countries, including flags.",
    ],
    responsibilities: [
      "Built the map-based and current-location city-logging flow.",
      "Implemented the Cities and Countries tabs with their respective views.",
      "Integrated Wikipedia lookups and country flag data for saved locations.",
    ],
    keyFeatures: [
      {
        icon: LocationIcon,
        title: "Map & Geolocation Logging",
        description:
          "Add visited cities from a map click or your current location.",
      },
      {
        icon: DocumentIcon,
        title: "Personal Notes",
        description:
          "Attach personal notes to any visited city for future reference.",
      },
      {
        icon: SearchIcon,
        title: "Wikipedia Lookups",
        description: "Jump straight to Wikipedia info for any saved city.",
      },
      {
        icon: ListIcon,
        title: "Cities & Countries Views",
        description:
          "Track progress from two angles: individual cities and the countries they belong to.",
      },
    ],
    keyOutcomes: [
      "Delivered a working travel-log app combining maps, geolocation, and external data lookups.",
      "Practiced integrating multiple browser and third-party (Wikipedia) data sources into a React app.",
    ],
  },
  // REACT PROJECT
  {
    id: 211,
    type: "React",
    category: "personal",
    title: "FAST-PIZZA",
    imgUrl: "https://i.ibb.co/s1PhdHw/pizza-Delivery-App.webp",
    url: "https://delivery-pizza-app-five.vercel.app/",
    githubLink: "https://github.com/ANT0NI0US/pizza-app",
    description:
      "My pizza app is a simple React app where users can enter their name, choose items from the menu, and place an order. They can fill out a form with their name, phone, and location (via geolocation or manual entry), set order priority, and see the total cost. In the final step, users can adjust the priority before confirming their order.",
    stack: ["React", "JavaScript", "Tailwind CSS"],
    languages: ["English"],
    toolkit: [
      {
        src: "https://i.ibb.co/SwYYVC8/react.webp",
        alt: "React",
      },
      {
        src: "https://i.ibb.co/yXxpkMk/CSS.webp",
        alt: "CSS3",
      },
      {
        src: "https://i.ibb.co/ckn2DN2/HTML5.webp",
        alt: "HTML5",
      },
      {
        src: "https://i.ibb.co/VNpdqLX/javascript.webp",
        alt: "Javascript",
      },
      {
        src: "https://i.ibb.co/phvgSzx/react-router-dom.webp",
        alt: "react-router-dom",
      },
      {
        src: "https://i.ibb.co/MVCh9Rx/Redux.webp",
        alt: "Redux",
      },
      {
        src: "https://i.ibb.co/WyVJpw0/tailwind.png",
        alt: "Tailwind CSS",
      },
    ],
    keyObjectives: [
      "Let users build an order from a menu, provide delivery details, and confirm it end-to-end.",
      "Support both geolocation and manual address entry for delivery location.",
      "Let users set and adjust order priority before confirming.",
    ],
    challengesSolved: [
      "Combined geolocation with a manual-entry fallback for delivery location.",
      "Kept order total and priority state consistent across a multi-step ordering flow using Redux.",
    ],
    responsibilities: [
      "Built the menu, ordering form, and order-confirmation flow.",
      "Implemented geolocation-based and manual address entry.",
      "Managed order state (items, priority, total) with Redux and routed the flow with react-router-dom.",
    ],
    keyFeatures: [
      {
        icon: ShoppingCartIcon,
        title: "Menu-to-Order Flow",
        description:
          "Pick items, fill in delivery details, and confirm the order.",
      },
      {
        icon: LocationIcon,
        title: "Geolocation or Manual Address",
        description:
          "Set delivery location automatically or type it in by hand.",
      },
      {
        icon: ListIcon,
        title: "Adjustable Priority",
        description:
          "Review and change order priority right up until confirmation.",
      },
    ],
    keyOutcomes: [
      "Delivered a complete, multi-step ordering flow modeled on real food-delivery apps.",
      "Practiced combining Redux-driven multi-step state with react-router-dom navigation.",
    ],
  },
  // REACT PROJECT
  {
    id: 212,
    type: "React",
    category: "personal",
    title: "THE REACT QUIZ",
    imgUrl: "https://i.ibb.co/x369M42/The-React-Quiz.webp",
    url: "https://react-quiz-questions-answers.vercel.app/",
    githubLink: "https://github.com/ANT0NI0US/react-quiz",
    description:
      "Test your React knowledge with this interactive quiz app! Challenge yourself with 15 carefully curated React questions, each with a 30-second timer, giving you a total of 7.5 minutes to complete the quiz. Once time's up or all questions are answered, you'll receive your final score instantly. Are you ready to prove your React skills?",
    toolkit: [
      {
        src: "https://i.ibb.co/SwYYVC8/react.webp",
        alt: "React",
      },
      {
        src: "https://i.ibb.co/yXxpkMk/CSS.webp",
        alt: "CSS3",
      },
      {
        src: "https://i.ibb.co/ckn2DN2/HTML5.webp",
        alt: "HTML5",
      },
      {
        src: "https://i.ibb.co/VNpdqLX/javascript.webp",
        alt: "Javascript",
      },
    ],
    keyObjectives: [
      "Build a timed, scored React quiz covering 15 curated React questions.",
      "Give each question a 30-second timer within a 7.5-minute overall session.",
      "Show an instant final score once the quiz ends.",
    ],
    challengesSolved: [
      "Kept a countdown timer accurate and in sync with quiz progression across 15 questions.",
      "Handled both 'time runs out' and 'all questions answered' as valid quiz-ending states.",
    ],
    responsibilities: [
      "Built the quiz engine: question flow, per-question timer, and scoring.",
      "Authored the 15 React knowledge questions and answers.",
      "Implemented the results screen showing the final score.",
    ],
    keyFeatures: [
      {
        icon: TimeIcon,
        title: "Per-Question Timer",
        description:
          "A 30-second countdown per question keeps the pace challenging.",
      },
      {
        icon: CheckIcon,
        title: "Instant Scoring",
        description: "See your final score immediately once the quiz ends.",
      },
      {
        icon: ListIcon,
        title: "15 Curated Questions",
        description:
          "A focused set of React questions to genuinely test your knowledge.",
      },
    ],
    keyOutcomes: [
      "Delivered a complete, replayable quiz experience with real-time timing logic.",
      "Practiced building timer-driven state machines in React.",
    ],
  },
  // REACT PROJECT
  {
    id: 213,
    type: "React",
    category: "personal",
    title: "FRIENDS BILL",
    imgUrl: "https://i.ibb.co/z6vsTYF/friends-bill.webp",
    url: "https://friends-bill-puce.vercel.app/",
    githubLink: "https://github.com/ANT0NI0US/Friends",
    description:
      "Personal finance management tool that helps track money exchanges between you and your friends. You can add as many friends as you like, and for each one, you can easily record whether they owe you money, you owe them, or if everything is settled. Using a simple form, you can enter the total amount and specify who cashed it, allowing the system to calculate the balance between you and each friend. This way, you always have a clear overview of your financial interactions with your friends.",
    toolkit: [
      {
        src: "https://i.ibb.co/SwYYVC8/react.webp",
        alt: "React",
      },
      {
        src: "https://i.ibb.co/yXxpkMk/CSS.webp",
        alt: "CSS3",
      },
      {
        src: "https://i.ibb.co/ckn2DN2/HTML5.webp",
        alt: "HTML5",
      },
      {
        src: "https://i.ibb.co/VNpdqLX/javascript.webp",
        alt: "Javascript",
      },
    ],
    keyObjectives: [
      "Track money owed between the user and any number of friends.",
      "Let users record who paid, how much, and keep each friend's running balance up to date.",
      "Give a clear, at-a-glance overview of every financial relationship.",
    ],
    challengesSolved: [
      "Modeled per-friend balances that update correctly regardless of who paid.",
      "Kept the add/settle flow simple for a task that's inherently a bit fiddly.",
    ],
    responsibilities: [
      "Built the friend list, balance tracking, and the add-expense form.",
      "Implemented the balance calculation logic per friend.",
    ],
    keyFeatures: [
      {
        icon: UsersIcon,
        title: "Per-Friend Balances",
        description:
          "Add as many friends as you like, each with their own running balance.",
      },
      {
        icon: FormIcon,
        title: "Simple Expense Form",
        description:
          "Enter an amount and who paid, and the balance updates automatically.",
      },
      {
        icon: CheckIcon,
        title: "Clear Settle-Up Overview",
        description: "See at a glance who owes who, and how much.",
      },
    ],
    keyOutcomes: [
      "Delivered a practical personal-finance tool for tracking shared expenses.",
      "Practiced modeling stateful relationships driven by simple form input.",
    ],
  },
  // REACT PROJECT
  {
    id: 214,
    type: "React",
    category: "personal",
    title: "PACKING LUGGAGE",
    imgUrl: "https://i.ibb.co/sQFtw7B/Luggage.webp",
    url: "https://the-luggage.vercel.app/",
    githubLink: "https://github.com/ANT0NI0US/Travel-luggage",
    description:
      "A packing checklist app. Add as many items as you need for a trip, each with its own quantity, then mark items packed, remove them, sort the list by order, description, or packed status, or clear it in one action. A percentage indicator tracks how much of the packing is done.",
    toolkit: [
      {
        src: "https://i.ibb.co/SwYYVC8/react.webp",
        alt: "React",
      },
      {
        src: "https://i.ibb.co/yXxpkMk/CSS.webp",
        alt: "CSS3",
      },
      {
        src: "https://i.ibb.co/ckn2DN2/HTML5.webp",
        alt: "HTML5",
      },
      {
        src: "https://i.ibb.co/VNpdqLX/javascript.webp",
        alt: "Javascript",
      },
    ],
    keyObjectives: [
      "Help users manage a packing list with quantities per item.",
      "Support marking items packed, removing items, and sorting the list.",
      "Show a live percentage indicator of packing completion.",
    ],
    challengesSolved: [
      "Kept sorting (by order, description, or packed status) consistent with live packed-state updates.",
      "Calculated an accurate completion percentage as items are added, packed, or removed.",
    ],
    responsibilities: [
      "Built the item list with add, pack, and remove actions.",
      "Implemented sorting by order, description, and packed status.",
      "Added the packing-completion percentage indicator and clear-list action.",
    ],
    keyFeatures: [
      {
        icon: ListIcon,
        title: "Flexible Sorting",
        description:
          "Sort your packing list by order, description, or packed status.",
      },
      {
        icon: CheckIcon,
        title: "Packed-Status Tracking",
        description: "Mark items packed and see your list update instantly.",
      },
      {
        icon: AnalyticsIcon,
        title: "Completion Percentage",
        description:
          "A live percentage shows how much of your packing is done.",
      },
    ],
    keyOutcomes: [
      "Delivered a genuinely useful pre-trip packing checklist tool.",
      "Practiced derived-state calculations driven by list mutations.",
    ],
  },
  // REACT PROJECT
  {
    id: 215,
    type: "React",
    category: "personal",
    title: "WORKOUT-TIMER",
    imgUrl: "https://i.ibb.co/jDqsnfy/workout-timer.webp",
    url: "https://wokout-timer.vercel.app/",
    githubLink: "https://github.com/ANT0NI0US/workout-timer",
    description:
      "A configurable workout timer. Choose the workout type, number of sets, break duration, and set length, then track your progress through the session.",
    toolkit: [
      {
        src: "https://i.ibb.co/SwYYVC8/react.webp",
        alt: "React",
      },
      {
        src: "https://i.ibb.co/yXxpkMk/CSS.webp",
        alt: "CSS3",
      },
      {
        src: "https://i.ibb.co/ckn2DN2/HTML5.webp",
        alt: "HTML5",
      },
      {
        src: "https://i.ibb.co/VNpdqLX/javascript.webp",
        alt: "Javascript",
      },
    ],
    keyObjectives: [
      "Let users configure a custom workout: type, number of sets, break time, and set duration.",
      "Keep users focused during a workout with clear timing cues.",
    ],
    challengesSolved: [
      "Built an accurate interval timer that switches cleanly between work and break periods.",
      "Kept the configuration flow simple despite several adjustable parameters.",
    ],
    responsibilities: [
      "Built the workout configuration screen (type, sets, break time, duration).",
      "Implemented the interval timer driving the active workout session.",
    ],
    keyFeatures: [
      {
        icon: TimeIcon,
        title: "Configurable Intervals",
        description:
          "Set sets, break time, and duration exactly how you want your workout.",
      },
      {
        icon: ListIcon,
        title: "Multiple Workout Types",
        description:
          "Choose from a variety of workout types to match your routine.",
      },
      {
        icon: CheckIcon,
        title: "Progress Tracking",
        description:
          "Stay focused with clear cues as you move through each set.",
      },
    ],
    keyOutcomes: [
      "Delivered a practical, everyday-usable workout timer.",
      "Practiced building accurate interval and countdown timer logic in React.",
    ],
  },
  // REACT PROJECT
  {
    id: 216,
    type: "React",
    category: "personal",
    title: "Notes",
    imgUrl: "https://i.ibb.co/Nnf7pQX2/Notes.webp",
    url: "https://notes-phi-nine-91.vercel.app/",
    githubLink: "https://github.com/ANT0NI0US/Notes",
    description:
      "A note-taking app with a rich-text editor powered by react-quill-new. Notes can be formatted, saved to a list, and updated at any time.",
    toolkit: [
      {
        src: "https://i.ibb.co/SwYYVC8/react.webp",
        alt: "React",
      },
      {
        src: "https://i.ibb.co/yXxpkMk/CSS.webp",
        alt: "CSS3",
      },
      {
        src: "https://i.ibb.co/ckn2DN2/HTML5.webp",
        alt: "HTML5",
      },
      {
        src: "https://i.ibb.co/PD2LvB8/Typescript.webp",
        alt: "Typescript",
      },
      {
        src: "https://i.ibb.co/WyVJpw0/tailwind.png",
        alt: "Tailwind CSS",
      },
      {
        src: "https://i.ibb.co/3mK0SsjP/zustand.webp",
        alt: "Zustand",
      },
    ],
    keyObjectives: [
      "Build a rich-text note-taking app powered by react-quill-new.",
      "Let users create, edit, format, and update notes smoothly.",
    ],
    challengesSolved: [
      "Integrated a third-party rich-text editor (react-quill-new, a maintained fork of the original) cleanly into a React + Zustand app.",
      "Kept note state (create, update, list) simple and predictable with Zustand.",
    ],
    responsibilities: [
      "Integrated react-quill-new for rich-text editing.",
      "Built the note list, creation, and update flow.",
      "Managed note state with Zustand.",
    ],
    keyFeatures: [
      {
        icon: TextEditorIcon,
        title: "Rich-Text Editing",
        description:
          "Format notes with a full rich-text editor powered by react-quill-new.",
      },
      {
        icon: DocumentIcon,
        title: "Persistent Note List",
        description: "Save notes to a list and update them anytime.",
      },
      {
        icon: SpeedIcon,
        title: "Lightweight State",
        description:
          "Zustand keeps note state simple and fast without extra boilerplate.",
      },
    ],
    keyOutcomes: [
      "Delivered a smooth, interactive note-taking experience.",
      "Practiced integrating a rich-text editor alongside lightweight (Zustand) state management.",
    ],
  },
  // REACT PROJECT
  {
    id: 217,
    type: "React",
    category: "personal",
    title: "Todo-List",
    imgUrl: "https://i.ibb.co/w2rt3Ch/Todo-list.webp",
    url: "https://lists-site.vercel.app/",
    githubLink: "https://github.com/ANT0NI0US/todo-list",
    description:
      "Todo List is a simple and interactive task management app. It allows users to add tasks to their list, mark them as done, and delete them when no longer needed. With a clean and user-friendly interface, the app helps users stay organized and keep track of their daily tasks efficiently.",
    toolkit: [
      {
        src: "https://i.ibb.co/SwYYVC8/react.webp",
        alt: "React",
      },
      {
        src: "https://i.ibb.co/yXxpkMk/CSS.webp",
        alt: "CSS3",
      },
      {
        src: "https://i.ibb.co/ckn2DN2/HTML5.webp",
        alt: "HTML5",
      },
      {
        src: "https://i.ibb.co/VNpdqLX/javascript.webp",
        alt: "Javascript",
      },
      {
        src: "https://i.ibb.co/WyVJpw0/tailwind.png",
        alt: "Tailwind CSS",
      },
      {
        src: "https://i.ibb.co/3mK0SsjP/zustand.webp",
        alt: "Zustand",
      },
    ],
    keyObjectives: [
      "Build a simple, clean task manager: add, complete, and delete tasks.",
      "Keep the interface uncluttered and easy to use daily.",
    ],
    challengesSolved: [
      "Kept task state (add, toggle, delete) simple and predictable with Zustand instead of over-engineering it.",
    ],
    responsibilities: [
      "Built the task list with add, complete, and delete actions.",
      "Managed task state with Zustand and styled the UI with Tailwind CSS.",
    ],
    keyFeatures: [
      {
        icon: CheckIcon,
        title: "Add & Complete Tasks",
        description: "Add tasks and mark them done with a single click.",
      },
      {
        icon: CloseIcon,
        title: "Quick Delete",
        description: "Remove tasks you no longer need in one action.",
      },
      {
        icon: SpeedIcon,
        title: "Minimal, Fast State",
        description:
          "Zustand keeps the app snappy with a small state footprint.",
      },
    ],
    keyOutcomes: [
      "Delivered a clean, dependable daily task manager.",
      "Practiced keeping a small app's state intentionally simple.",
    ],
  },
  // HTML CSS PROJECT
  {
    id: 218,
    type: "Html & CSS & JS",
    category: "personal",
    title: "Kasper",
    imgUrl: "https://i.ibb.co/7zqq3Fs/dark-mode-project.webp",
    url: "https://kasper-template-website.vercel.app/",
    githubLink: "https://github.com/ANT0NI0US/KasperTemplateWebsite",
    description:
      "A recreation of the Kasper template: Home, Services, Portfolio, About, Pricing, and Contact sections, with animated transitions and a dark mode toggle.",
    toolkit: [
      {
        src: "https://i.ibb.co/yXxpkMk/CSS.webp",
        alt: "CSS3",
      },
      {
        src: "https://i.ibb.co/ckn2DN2/HTML5.webp",
        alt: "HTML5",
      },
      {
        src: "https://i.ibb.co/VNpdqLX/javascript.webp",
        alt: "Javascript",
      },
    ],
    keyObjectives: [
      "Recreate the Kasper template as a sleek, dynamic multi-section site.",
      "Cover Home, Services, Portfolio, About, Pricing, and Contact in one cohesive site.",
      "Add a dark mode option for a personalized browsing experience.",
    ],
    challengesSolved: [
      "Coordinated consistent styling and smooth animation across six distinct sections.",
      "Implemented a dark mode toggle that stays visually consistent site-wide.",
    ],
    responsibilities: [
      "Built all six sections: Home, Services, Portfolio, About, Pricing, and Contact.",
      "Implemented smooth animations and the dark mode toggle in vanilla JavaScript.",
    ],
    keyFeatures: [
      {
        icon: DarkModeIcon,
        title: "Dark Mode Toggle",
        description:
          "A stylish dark mode option for a personalized browsing experience.",
      },
      {
        icon: AnimationIcon,
        title: "Smooth Animations",
        description:
          "Animations that elevate interaction across every section.",
      },
      {
        icon: ResponsiveIcon,
        title: "Fully Responsive Layout",
        description: "A consistent experience across all devices.",
      },
    ],
    keyOutcomes: [
      "Delivered a polished, multi-section marketing site with dark mode support.",
      "Practiced structuring a larger vanilla HTML/CSS/JS site into clear, reusable sections.",
    ],
  },
  // HTML CSS PROJECT
  {
    id: 219,
    type: "Html & CSS & JS",
    category: "personal",
    title: "Leon",
    imgUrl: "https://i.ibb.co/py9SBWx/html-css-first-project.webp",
    url: "https://leon-three-tau.vercel.app/",
    githubLink: "https://github.com/ANT0NI0US/Leon",
    description:
      "The first practical project in which I challenged my capabilities to what extent I developed myself at that stage.",
    toolkit: [
      {
        src: "https://i.ibb.co/yXxpkMk/CSS.webp",
        alt: "CSS3",
      },
      {
        src: "https://i.ibb.co/ckn2DN2/HTML5.webp",
        alt: "HTML5",
      },
    ],
    keyObjectives: [
      "Build a first practical HTML/CSS project to establish core layout and styling fundamentals.",
    ],
    challengesSolved: [
      "Worked through early-stage layout and styling problems as a foundational learning exercise.",
    ],
    responsibilities: ["Built the full page layout and styling from scratch."],
    keyFeatures: [
      {
        icon: CodeIcon,
        title: "Foundational HTML/CSS",
        description:
          "A hands-on exercise in core layout and styling fundamentals.",
      },
    ],
    keyOutcomes: [
      "Marked an early milestone in developing core HTML/CSS skills.",
      "Established habits that carried into every later project.",
    ],
  },
  // HTML CSS PROJECT
  {
    id: 220,
    type: "Html & CSS & JS",
    category: "personal",
    title: "Cartoon",
    imgUrl: "https://i.ibb.co/yRV8PsK/cartoon-project.webp",
    url: "https://cartoon-smoky-nine.vercel.app/",
    githubLink: "https://github.com/ANT0NI0US/Cartoon",
    description:
      "A cartoon-themed showcase site with animated sections and a layout that works on any device.",
    toolkit: [
      {
        src: "https://i.ibb.co/yXxpkMk/CSS.webp",
        alt: "CSS3",
      },
      {
        src: "https://i.ibb.co/ckn2DN2/HTML5.webp",
        alt: "HTML5",
      },
      {
        src: "https://i.ibb.co/VNpdqLX/javascript.webp",
        alt: "Javascript",
      },
    ],
    keyObjectives: [
      "Build a cartoon-themed showcase site with high-quality animation.",
      "Make the design work on any device.",
    ],
    challengesSolved: [
      "Balanced animation-heavy visuals with a consistently user-friendly interface.",
    ],
    responsibilities: [
      "Built the full page with HTML, CSS, and JavaScript animations.",
    ],
    keyFeatures: [
      {
        icon: AnimationIcon,
        title: "High-Quality Animation",
        description: "A visual feast of animation throughout the page.",
      },
      {
        icon: ResponsiveIcon,
        title: "Adaptive Design",
        description: "A layout that works on any device.",
      },
    ],
    keyOutcomes: [
      "Delivered a visually engaging themed showcase site.",
      "Practiced pairing vanilla JS animation with responsive CSS.",
    ],
  },
  // HTML CSS PROJECT
  {
    id: 221,
    type: "Html & CSS & JS",
    category: "personal",
    title: "Dashboard",
    imgUrl: "https://i.ibb.co/TcQMCSJ/dashboard.webp",
    url: "https://dashboard-six-sigma-64.vercel.app/",
    githubLink: "https://github.com/ANT0NI0US/Dashboard",
    description:
      "My first HTML and CSS project: a responsive dark-mode dashboard with a card-based layout covering Dashboard, Settings, Profile, Projects, Courses, Friends, Files, and Plans sections, with animated transitions throughout.",
    toolkit: [
      {
        src: "https://i.ibb.co/yXxpkMk/CSS.webp",
        alt: "CSS3",
      },
      {
        src: "https://i.ibb.co/ckn2DN2/HTML5.webp",
        alt: "HTML5",
      },
    ],
    keyObjectives: [
      "Build a sleek, responsive dark-mode admin dashboard layout.",
      "Cover multiple sections (Dashboard, Settings, Profile, Projects, Courses, Friends, Files, Plans) with easy navigation.",
    ],
    challengesSolved: [
      "Organized eight distinct sections into one coherent, navigable dashboard layout.",
      "Kept the dark-mode design fully responsive across screen sizes.",
    ],
    responsibilities: [
      "Built the dashboard layout and navigation across all eight sections.",
      "Implemented the dark-mode styling and responsive behavior.",
    ],
    keyFeatures: [
      {
        icon: DashboardIcon,
        title: "Multi-Section Dashboard",
        description:
          "Dashboard, Settings, Profile, Projects, Courses, Friends, Files, and Plans in one layout.",
      },
      {
        icon: ResponsiveIcon,
        title: "Fully Responsive",
        description: "Adapts smoothly across different screen sizes.",
      },
      {
        icon: AnimationIcon,
        title: "Fluid Animations",
        description:
          "Animations that enhance the experience throughout the dashboard.",
      },
    ],
    keyOutcomes: [
      "Delivered a polished first dashboard-style layout project.",
      "Practiced structuring a card-based, multi-section admin UI in plain HTML/CSS.",
    ],
  },
  // HTML CSS PROJECT
  {
    id: 225,
    type: "Html & CSS & JS",
    category: "personal",
    title: "Nimbus",
    imgUrl: "https://i.ibb.co/XxczQB8Z/nimbus.webp",
    url: "https://nimbus-five-wheat.vercel.app/",
    githubLink: "https://github.com/ANT0NI0US/nimbus",
    description:
      "A Bootstrap-based multi-section landing page covering About, Services, Portfolio, and Contact Us, with a responsive navbar (collapsible on mobile) and a fully responsive grid layout.",
    toolkit: [
      {
        src: "https://i.ibb.co/yXxpkMk/CSS.webp",
        alt: "CSS3",
      },
      {
        src: "https://i.ibb.co/ckn2DN2/HTML5.webp",
        alt: "HTML5",
      },
      {
        src: "https://i.ibb.co/rwgrMLM/Bootstrap.webp",
        alt: "Bootstrap",
      },
    ],
    keyObjectives: [
      "Build a multi-section Bootstrap landing page: About, Services, Portfolio, and Contact Us.",
      "Keep the layout fully responsive across mobile, tablet, and desktop.",
    ],
    challengesSolved: [
      "Adapted Bootstrap's grid system across breakpoints while keeping custom styling consistent.",
      "Built a collapsible mobile navbar instead of relying on the desktop layout alone.",
    ],
    responsibilities: [
      "Built all four sections (About, Services, Portfolio, Contact Us) with Bootstrap's grid.",
      "Implemented the responsive navbar and custom breakpoint styling.",
    ],
    keyFeatures: [
      {
        icon: ListIcon,
        title: "Multi-Section Layout",
        description: "About, Services, Portfolio, and Contact Us in one page.",
      },
      {
        icon: ResponsiveIcon,
        title: "Fully Responsive",
        description:
          "A Bootstrap grid layout with a collapsible mobile navbar.",
      },
      {
        icon: FormIcon,
        title: "Contact Section",
        description: "A dedicated Contact Us section to reach out directly.",
      },
    ],
    keyOutcomes: [
      "Delivered a complete, responsive Bootstrap landing page.",
      "Practiced building a multi-section page on top of Bootstrap's grid and components.",
    ],
  },
  // {
  //   type: "Html & CSS & JS",
  //   title: "EliteCrop",
  //   imgUrl: "https://i.ibb.co/02thynj/bootstrap-project-2.webp",
  //   url: "https://bootstrap-project-twoo.netlify.app/",
  //   toolkit: [
  //     {
  //       src: "https://i.ibb.co/yXxpkMk/CSS.webp",
  //       alt: "CSS3",
  //     },
  //     {
  //       src: "https://i.ibb.co/ckn2DN2/HTML5.webp",
  //       alt: "HTML5",
  //     },
  //     {
  //       src: "https://i.ibb.co/rwgrMLM/Bootstrap.webp",
  //       alt: "Bootstrap",
  //     },
  //   ],
  // },

  // GAMES PROJECTS
  {
    id: 222,
    type: "Games",
    category: "personal",
    title: "The Memory",
    imgUrl: "https://i.ibb.co/xGn5qyc/mind-game.webp",
    url: "https://memory-game-two-pink.vercel.app/",
    githubLink: "https://github.com/ANT0NI0US/Memory-Game",
    description:
      "A memory-matching game. Set the number of blocks and the time limit, then memorize the block positions and match pairs before time runs out. A correct run shows a success message; running out of time or making mistakes shows a 'Try Again' prompt. Players submit their name, and a persistent scoreboard tracks wrong attempts across sessions.",
    toolkit: [
      {
        src: "https://i.ibb.co/yXxpkMk/CSS.webp",
        alt: "CSS3",
      },
      {
        src: "https://i.ibb.co/ckn2DN2/HTML5.webp",
        alt: "HTML5",
      },
      {
        src: "https://i.ibb.co/VNpdqLX/javascript.webp",
        alt: "Javascript",
      },
    ],
    keyObjectives: [
      "Build a configurable memory-matching game with adjustable block count and time limit.",
      "Track player progress with a persistent scoreboard across sessions.",
    ],
    challengesSolved: [
      "Implemented match-checking and win/lose state (time-out vs. mistakes) cleanly in vanilla JS.",
      "Persisted scores (wrong attempts) across sessions without a backend.",
    ],
    responsibilities: [
      "Built the configurable game setup (blocks, time limit) and the matching game logic.",
      "Implemented the persistent scoreboard and name-submission flow.",
    ],
    keyFeatures: [
      {
        icon: CustomizeIcon,
        title: "Configurable Difficulty",
        description:
          "Choose the number of blocks and time limit before you start.",
      },
      {
        icon: CheckIcon,
        title: "Win/Retry Feedback",
        description:
          "Clear congratulatory or 'Try Again' messaging based on the outcome.",
      },
      {
        icon: ListIcon,
        title: "Persistent Scoreboard",
        description:
          "Submit your name and track wrong attempts across sessions.",
      },
    ],
    keyOutcomes: [
      "Delivered a fully playable, replayable memory game with persistent scoring.",
      "Practiced state-machine thinking (setup, play, win or lose) in vanilla JavaScript.",
    ],
  },
  // GAMES PROJECTS
  {
    id: 223,
    type: "Games",
    category: "personal",
    title: "Hangman",
    imgUrl: "https://i.ibb.co/vdmCMbD/hangman-game.webp",
    url: "https://hangman-game-liard-nu.vercel.app/",
    githubLink: "https://github.com/ANT0NI0US/Hangman-Game",
    description:
      "A word-guessing game with random words from categories including people, countries, movies, and programming. Each incorrect guess adds another part to the hangman drawing.",
    toolkit: [
      {
        src: "https://i.ibb.co/yXxpkMk/CSS.webp",
        alt: "CSS3",
      },
      {
        src: "https://i.ibb.co/ckn2DN2/HTML5.webp",
        alt: "HTML5",
      },
      {
        src: "https://i.ibb.co/VNpdqLX/javascript.webp",
        alt: "Javascript",
      },
    ],
    keyObjectives: [
      "Build a word-guessing game with random words across multiple categories.",
    ],
    challengesSolved: [
      "Managed random word selection across categories alongside guess tracking and game-over state.",
    ],
    responsibilities: [
      "Built the word-selection logic, guess tracking, and hangman drawing progression.",
    ],
    keyFeatures: [
      {
        icon: ListIcon,
        title: "Multiple Word Categories",
        description:
          "Random words from people, countries, movies, and programming.",
      },
      {
        icon: AlertIcon,
        title: "Escalating Suspense",
        description: "Each incorrect guess visibly raises the stakes.",
      },
    ],
    keyOutcomes: [
      "Delivered a replayable word-guessing game with varied content categories.",
      "Practiced core vanilla-JS game-state logic: guesses, categories, win/lose.",
    ],
  },
  // GAMES PROJECTS
  {
    id: 224,
    type: "Games",
    category: "personal",
    title: "Quiz",
    imgUrl: "https://i.ibb.co/KsqhmPm/Quiz.webp",
    url: "https://quiz-game-lilac-eight.vercel.app/",
    githubLink: "https://github.com/ANT0NI0US/Quiz",
    description:
      "A timed HTML/CSS quiz. Each question runs on a 10-second clock, and the final score gets tiered feedback: 'Perfect!' for a perfect score, 'Good' for 5 to 9, and encouragement to try again below 5.",
    toolkit: [
      {
        src: "https://i.ibb.co/yXxpkMk/CSS.webp",
        alt: "CSS3",
      },
      {
        src: "https://i.ibb.co/ckn2DN2/HTML5.webp",
        alt: "HTML5",
      },
      {
        src: "https://i.ibb.co/VNpdqLX/javascript.webp",
        alt: "Javascript",
      },
    ],
    keyObjectives: [
      "Build a timed HTML/CSS quiz with instant, tiered feedback on performance.",
    ],
    challengesSolved: [
      "Implemented a per-question 10-second timer alongside score tracking.",
      "Built tiered feedback messaging based on the final score.",
    ],
    responsibilities: [
      "Built the question flow, per-question timer, and scoring logic.",
      "Implemented tiered feedback messaging (Perfect / Good / try again).",
    ],
    keyFeatures: [
      {
        icon: TimeIcon,
        title: "10-Second Timer",
        description: "Each question is answered against the clock.",
      },
      {
        icon: CheckIcon,
        title: "Tiered Feedback",
        description:
          "Get 'Perfect', 'Good', or encouragement to try again based on your score.",
      },
    ],
    keyOutcomes: [
      "Delivered a fast-paced, replayable HTML/CSS knowledge quiz.",
      "Practiced timer-driven scoring logic in vanilla JavaScript.",
    ],
  },
];
