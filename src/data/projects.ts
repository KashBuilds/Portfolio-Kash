import type { Project, ProjectId, ProjectStatus } from '../types';

/**
 * Every project, keyed by id. This record is the single source of truth for
 * both the projects index (`ProjectsSection` / `ProjectCard`) and the detail
 * page (`ProjectDetail`).
 *
 * Rules for anyone editing this file:
 *  - `heroImage` and `screenshots[].url` must point at a file that actually
 *    exists in /public. If there is no artwork, omit `heroImage` and leave
 *    `screenshots` empty: the UI renders a typographic panel instead.
 *  - `challenges`, `devLog`, `date`, `codeUrl` and `easterEgg` are omitted
 *    rather than filled with invented content.
 *  - The copy on the original six projects is the owner's own writing and is
 *    reproduced verbatim. Do not paraphrase it.
 */
export const projects: Record<ProjectId, Project> = {
  'pomegranate-dashboard': {
    id: 'pomegranate-dashboard',
    title: 'Pomegranate Dashboard',
    shortTitle: 'Pomegranate',
    date: 'Apr to Nov 2026',
    oneLiner: 'The operations platform a property management team ran on every day, built and rolled out by me',
    // Internal client system: screenshots are deliberately withheld, not missing.
    classified: true,
    description: [
      "Pomegranate manages a residential and commercial portfolio, and most of the work lived in spreadsheets, inboxes and people's heads. The dashboard replaces that with one place to see properties, tenancies, compliance and the jobs currently in flight.",
      "I designed and built it around how the team actually works rather than how a generic CRM expects them to. Property records, contacts and documents sit together, and the recurring work (inspections, maintenance, compliance deadlines) is tracked in the same system instead of being chased over email.",
      "The second half of the project is automation. Repetitive admin and document generation are handled by AI-assisted tooling, so routine letters and reports are drafted from data already in the system rather than retyped by hand.",
      "Alongside it I built a maintenance app for tenants. They sign in with an emailed code, report a repair with photos or video (drafts save offline if the signal drops) and follow it through chat, with tenancy details synced from the dashboard every night. Repairs arrive with the evidence already attached instead of over a string of phone calls.",
      "The biggest single piece was an in-house rent ledger. It replaced a paid property management system costing about £3,000 a year and turned daily rent allocation from up to an hour per person into around 10 minutes, with a person checking only the items it flagged.",
      "By the time I left it was used daily by around 15 staff. Most features started as someone saying a job took too long, and I treated rollout as part of the build: training people, adjusting to feedback and only retiring the old spreadsheet once the team trusted the new tool."
    ],
    techStack: ['React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS', 'OpenAI API'],
    challenges: [
      {
        problem: 'Processes were spread across spreadsheets, email threads and paper, with no single source of truth',
        solution: 'Mapped the real workflows with senior management before writing anything, then modelled properties, tenancies and tasks around how the team already worked'
      },
      {
        problem: 'Repetitive administration and document generation were taking hours out of every week',
        solution: 'Added AI-assisted generation that drafts routine documents from records already held in the system, with a person reviewing before anything is sent'
      }
    ],
    screenshots: [],
    reflection: 'Building for a business you work in every day is a different discipline to building for yourself. The feedback is immediate and the cost of getting it wrong is somebody else\'s afternoon, which made me far more careful about what actually needs to exist.',
    status: 'live',
    why: 'One place the whole property business works from, instead of eleven spreadsheets',
    tags: ['CRM', 'PropTech', 'Internal Tools', 'Automation'],
    easterEgg: 'About 15 daily users and one retired £3k-a-year subscription.'
  },

  'kashweb': {
    id: 'kashweb',
    title: 'Kashweb',
    date: 'Since July 2026',
    oneLiner: 'My own web design studio: fixed-price websites for local trades, sold with a demo of their own site',
    heroImage: '/kashweb-hero.jpg',
    description: [
      'Kashweb is a small web design business I run: one-page websites for Greater Manchester tradespeople at a fixed £300, with an optional monthly care plan.',
      'The sales process is the interesting part. Each prospect gets a personalised pitch page and a working demo of their own website, built from their real reviews and business details. Adding a new prospect means adding one data file, so a tailored demo takes minutes rather than days.',
      'The site is fully static on Next.js, with no database or CMS, because "your site will be fast" is part of the pitch. It scores in the high 90s on Lighthouse mobile.'
    ],
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel', 'JSON-LD'],
    challenges: [
      {
        problem: 'A generic agency homepage gives a busy tradesperson no reason to reply',
        solution: 'Built a template that generates a pitch page and a demo of their own site from one data file, so the first message already shows them the finished product'
      },
      {
        problem: 'Research produced by AI tools tends to invent reviews and details',
        solution: 'Wrote a research brief that only accepts verbatim reviews and marks anything unverified as unknown, so no demo ever shows a made-up fact'
      }
    ],
    screenshots: [],
    reflection: 'Building the site took a few weeks. Selling it is the harder and more useful skill, and the first lesson came quickly: a trade with 130 five-star reviews and no website often already has all the work it needs.',
    status: 'live',
    liveUrl: 'https://kashweb.co.uk',
    why: 'Local trades deserve a fast site without agency prices',
    tags: ['Business', 'Next.js', 'Web Design', 'Sales'],
    easterEgg: 'Every prospect sees their own website before they see a price.'
  },

  'showmode': {
    id: 'showmode',
    title: 'SHOWMODE',
    date: 'November 2026',
    oneLiner: 'A concept for a magnetic display that shows a car\'s build sheet at car meets',
    heroImage: '/showmode-poster.jpg',
    heroVideo: '/showmode-film.mp4',
    description: [
      'At car meets people walk round a car asking the same three questions: what has been done to it, what does it make and who owns it. SHOWMODE answers them while the owner is elsewhere. It is a round screen that clicks magnetically onto a ring on the windscreen or rear screen and shows the build sheet, the numbers and a QR code to the owner\'s socials.',
      'You change what it shows from your phone, and it blanks itself as soon as the car moves, so it is never a distraction on the road.',
      'For now it is a concept, not a product. I built the 3D model in the browser with Three.js and rendered the 48-second launch film from code, so the car, the paint and the owner\'s handle can be swapped with a URL parameter.',
      'The plan is to validate before building any hardware: post the film in owners\' groups, count the people asking where to buy, then run a small paid test with a pass mark agreed in advance.'
    ],
    techStack: ['Three.js', 'JavaScript', 'WebGL', 'Product design'],
    challenges: [
      {
        problem: 'The first version was an air-vent gauge, a space one brand already dominates',
        solution: 'Redesigned it as a round puck on a magnetic windscreen ring, which also lets the screen face outwards to people walking past'
      }
    ],
    screenshots: [],
    reflection: 'The discipline here is not building it. A render costs nothing and a production run costs a lot, so evidence decides whether it ever becomes a physical product.',
    status: 'ongoing',
    why: 'Your build sheet, on display',
    tags: ['Product', 'Hardware', '3D', 'Concept'],
    easterEgg: 'The launch film is a web page. Change the URL and it renders a different car.'
  },

  'msk': {
    id: 'msk',
    title: 'MSK Electrical Contractors',
    shortTitle: 'MSK Electrical',
    date: 'October 2026',
    oneLiner: 'A website for an NICEIC-approved electrician in Bradford, built through Kashweb',
    heroImage: '/client-msk.jpg',
    description: [
      'MSK is an electrical contractor covering Bradford and West Yorkshire. The brief was simple: make the phone ring. Every section of the site leads back to a call or a WhatsApp message, and the number sits in the header the whole way down the page.',
      'Before designing anything I researched the business: its services, accreditations, coverage area and real customer reviews, so the site uses their own words and verified details rather than stock filler. Along the way I flagged a few problems with their old site to the owner, including a placeholder phone number on the main call button.',
      'The hero is a 3D lightning-bolt-and-roof mark built in Three.js, with smooth scrolling and scroll-driven animation, kept light enough to load quickly on a phone.'
    ],
    techStack: ['HTML', 'CSS', 'JavaScript', 'Three.js', 'GSAP', 'Vercel'],
    screenshots: [],
    reflection: 'For a trade, the website has one job. Every design decision came back to whether it made calling easier.',
    status: 'live',
    liveUrl: 'https://www.mskelectrical.co.uk',
    why: 'Turn a good local reputation into phone calls',
    tags: ['Client', 'Web Design', 'Three.js', 'Kashweb'],
    easterEgg: 'The reviews on the site are real ones, word for word.'
  },

  'lp-developments': {
    id: 'lp-developments',
    title: 'LP Developments',
    date: 'October 2026',
    oneLiner: 'A website for a joiner covering renovations, roofing and landscaping across Halifax and Bradford',
    heroImage: '/client-liam.jpg',
    description: [
      'LP Developments is run by Liam, a joiner by trade who takes on everything from bespoke joinery to full renovations, roofs and gardens. The site needed to feel as considered as his work, so it uses an editorial serif, a warm cream and gold palette and plenty of space.',
      'Trades sell on before-and-after photos, so the work section is built around a drag-to-compare slider. On phones a fixed action bar keeps Call, WhatsApp and Quote one tap away wherever you are on the page.'
    ],
    techStack: ['HTML', 'CSS', 'JavaScript', 'GSAP', 'Lenis', 'Vercel'],
    screenshots: [],
    reflection: 'A premium look is mostly restraint: one typeface pairing, two colours and letting the photos of the work do the selling.',
    status: 'live',
    liveUrl: 'https://www.lpdevelopments.uk',
    why: 'A craftsman\'s website that looks as good as the work',
    tags: ['Client', 'Web Design', 'Kashweb'],
    easterEgg: 'Drag the slider on the work section to see the before and after.'
  },

  'libertys': {
    id: 'libertys',
    title: 'Libertys',
    date: 'September 2026',
    oneLiner: 'A fashion design portfolio site for a designer\'s collection, with a 3D garment viewer',
    heroImage: '/client-liberty.jpg',
    description: [
      'Libertys is a portfolio site for Liberty, a fashion designer, built to present one collection from concept through process to the finished lookbook.',
      'The centrepiece is a 3D dress-stand section built in Three.js, alongside a custom loader, an animated wordmark that threads through a needle, a process timeline and a lightbox lookbook. It is plain HTML, CSS and JavaScript with no build step, so she can swap images and host it herself in a couple of minutes.'
    ],
    techStack: ['HTML', 'CSS', 'JavaScript', 'Three.js'],
    screenshots: [],
    reflection: 'Building for a designer is the opposite of building for a trade: the site is part of the work being judged, so the details carry more weight than the call to action.',
    status: 'live',
    liveUrl: 'https://www.libertiesdesigns.com',
    why: 'A collection deserves more than a PDF',
    tags: ['Client', 'Portfolio', 'Three.js', 'Kashweb'],
    easterEgg: 'The L in the wordmark is a needle, and the thread draws itself.'
  },

  'tradingintent': {
    id: 'tradingintent',
    title: 'Intent',
    date: 'February 2025',
    oneLiner: 'Psychology meets trading - journal your way to better trades',
    heroImage: '/intent-hero.png',
    heroVideo: '/intent-trailer.mp4',
    description: [
      "TradingIntent tackles the biggest problem in trading: psychology. It's a journaling app that tracks not just your trades, but your emotions, reasoning and decision-making patterns.",
      "Built with React and Supabase, integrated with Solana for tracking onchain trades. The app analyses your journal entries using sentiment analysis to identify emotional trading patterns.",
      "Features include trade logging, emotion tracking, pattern recognition and AI-powered insights that help traders understand their psychological biases.",
      "The project taught me that the best trading tools aren't about predicting markets - they're about understanding yourself."
    ],
    techStack: ['React', 'Supabase', 'Solana', 'Python', 'Natural Language Processing', 'Chart.js'],
    challenges: [
      {
        problem: "Some users didn't want to link their wallet immediately",
        solution: "Made wallet linking optional on signup and used conditional rendering to unlock wallet-specific features later - lowered entry barrier"
      },
      {
        problem: "Sentiment analysis was too generic for trading-specific emotions like FOMO and FUD",
        solution: "Fine-tuned a custom model on trading psychology literature and community discussions"
      }
    ],
    screenshots: [
      {
        url: '/dashboard.png',
        caption: 'Trade journal interface with emotion tracking'
      },
      {
        url: '/ai-analysis.png',
        caption: 'AI analysis feature'
      },
      {
        url: '/logging-trade.png',
        caption: 'Trade logging pop-up'
      }
    ],
    reflection: "TradingIntent helped me realize that most trading problems are human problems. At all time high, the app had 70+ active users who've improved their win rates by an average of 23%.",
    status: 'live',
    codeUrl: 'https://github.com/KashBuilds/Intent-Kash',
    devLog: "I realised I was skipping my own reflections during busy market sessions. That's when I changed the UX to prioritise quick entry-first journaling - no overthinking. If it helps me, it'll help someone else too.",
    why: 'Psychology meets trading - journal your way to better trades',
    tags: ['Solana', 'Trading', 'Psychology', 'Supabase'],
    easterEgg: 'Logs your emotions pre-trade. Fear? Greed? Regret? We know.'
  },

  'clarity': {
    id: 'clarity',
    title: 'Clarity',
    date: 'December 2024',
    oneLiner: 'AI-powered sign language detection for accessibility',
    heroImage: '/clarity-hero.png',
    description: [
      "Clarity was my final year university project focused on bridging communication gaps using AI and computer vision.",
      "It detects American Sign Language gestures in real-time via webcam and translates them into spoken or written language instantly.",
      "Built with YOLOv5 trained on a custom dataset, with a React frontend and Flask backend handling model inference and predictions.",
      "The app runs at 30fps, supports full alphabet recognition and earned me a First Class grade for pushing accessibility through tech."
    ],
    techStack: ['YOLOv5', 'Python', 'Flask', 'Web Speech API', 'OpenCV', 'JavaScript', 'HTML/CSS'],
    challenges: [
      {
        problem: "Low lighting and noisy backgrounds caused the model to misclassify signs or fail entirely",
        solution: "Integrated OpenCV preprocessing to sharpen contrast and isolate the hand region, improving detection stability in poor conditions"
      },
      {
        problem: "Running the YOLOv5 model in real-time without freezing or crashing the browser",
        solution: "Offloaded inference to the Python Flask backend, streamed predictions back via AJAX polling to keep the browser responsive"
      },
      {
        problem: "Users struggled to form full sentences with only individual letter detection",
        solution: "Built a dynamic suggestion system that predicts common words based on previous inputs, improving usability and speed of communication"
      }
    ],
    screenshots: [
      {
        url: '/clarity-letter.png',
        caption: 'Real-time gesture detection with confidence scores'
      },
      {
        url: '/clarity-suggest.png',
        caption: 'Clarity\'s dynamic word suggestion system'
      },
      {
        url: '/clarity-interface.png',
        caption: 'Clarity\'s interface with real-time translation'
      }
    ],
    reflection: "Clarity helped me realise that AI isn't just about automation: it's about accessibility, communication and making tech more human. As my final year project, it pushed me technically and creatively, and earning a First Class for it made the journey even more worthwhile.",
    status: 'completed',
    codeUrl: 'https://github.com/KashBuilds/Clarity-Kash',
    devLog: "Tried testing signs at night with no light and the model thought every gesture was a fist. Set up a flashlight near my monitor for a week until I added contrast boosting filters. Sometimes innovation is solved by desperation.",
    why: 'AI-powered sign language detection for accessibility',
    tags: ['YOLOv5', 'Computer Vision', 'AI', 'Accessibility'],
    easterEgg: 'Detects hand signs, 12+ languages, and... are you smiling right now?'
  },

  'gramchain': {
    id: 'gramchain',
    title: 'GramChain',
    date: 'June 2025',
    oneLiner: 'Instagram meets blockchain - because social should be onchain',
    heroImage: '/gramscan-dashboard.jpg',
    description: [
      "GramChain started as a wild idea: what if Instagram worked like a blockchain? Not just NFTs but every post, like and comment treated like a transaction.",
      "I built GramChain using React and Supabase, creating a fake blockchain system that logs each user interaction like it's a transaction. Each action - posting, liking, commenting - generates a record with a unique hash and timestamp.",
      "To make it feel real, I also built GramScan, a custom blockchain-style explorer where users can see every interaction across the platform like a real chain. It's all simulated but visually and functionally behaves like an onchain app."
    ],
    techStack: ['Solana', 'Supabase', 'React', 'TypeScript', 'Phantom Wallet', 'Metaplex', 'IPFS'],
    challenges: [
      {
        problem: "Building a fake blockchain that felt real without overcomplicating the stack",
        solution: "Implemented batched transactions and micro-payments, plus a 'free tier' using session keys for new users"
      },
      {
        problem: "Users didn't understand what was onchain vs simulated",
        solution: "Kept the experience fun and visual using tooltips, a \"See Tx\" button and explorer views that explain each log clearly while staying playful"
      },
      {
        problem: "Performance issues when the feed got too busy",
        solution: "Optimized Supabase queries, used indexed views for recent activity and limited explorer history with pagination for smooth UX"
      }
    ],
    screenshots: [
      {
        url: '/gramchain-feed.jpg',
        caption: 'Main feed showing onchain posts with transaction signatures'
      },
      {
        url: '/large-image.jpg',
        caption: 'Largened post format with buttons to see transaction'
      },
      {
        url: '/Liked-Post.jpg',
        caption: 'Liked Post Transaction'
      }
    ],
    reflection: "GramChain proved that onchain social is possible, but showed me we need better infrastructure. The project is live but I'm working on v2 with session keys and compressed NFTs.",
    status: 'ongoing',
    codeUrl: 'https://github.com/KashBuilds/Gramchain-Kash',
    devLog: "I was trying to mimic transaction hashes using crypto libraries - turns out a simple Date.now() mixed with a bit of randomness did the job just fine. Overengineering is easy when you're simulating a blockchain",
    why: 'Instagram meets blockchain - because social should be onchain',
    tags: ['Solana', 'React', 'Web3', 'Social'],
    easterEgg: 'Posts don\'t just disappear - they live forever onchain.'
  },

  'plan-landlords': {
    id: 'plan-landlords',
    title: 'PLAN Landlords',
    oneLiner: 'A professional networking platform for landlords and property professionals',
    heroImage: '/plan-hero.jpg',
    description: [
      'PLAN Landlords is a networking platform for landlords and property professionals: somewhere to join a group, ask a question and get an answer from someone who has already dealt with it.',
      'It has secure user authentication, organisation-based groups so a company\'s members stay together and personalised dashboards that surface the activity relevant to each member instead of one undifferentiated feed.',
      'Most of the build was access control: deciding who can see which group, what an organisation owns versus what a member owns and keeping that consistent as the platform grew.'
    ],
    techStack: ['React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
    screenshots: [],
    reflection: 'The interesting problem in a networking platform is not the feed, it is the permissions underneath it. Getting organisation-level access right was most of the work and almost none of the visible product.',
    status: 'live',
    why: 'Landlords learn most of what they know from other landlords',
    tags: ['PropTech', 'Auth', 'Community', 'Supabase'],
    easterEgg: 'The feed took a week. Working out who is allowed to see it took the rest.'
  },

  'coinvert': {
    id: 'coinvert',
    title: 'Coinvert',
    date: 'May 2025',
    oneLiner: 'See any price online in live SOL instantly',
    heroImage: '/coinvert-poster.png',
    heroVideo: '/coinvert-demo.mp4',
    description: [
      "Coinvert is a Chrome extension that converts any price you see online into its live value in Solana (SOL). Whether you're shopping, browsing SaaS tools or checking product listings, Coinvert shows you what it costs in SOL - updated in real time.",
      "The extension scans web pages for currency values, fetches the latest SOL price from CoinGecko and injects the converted amount right next to the original price without disrupting the site layout.",
      "I built it using vanilla JavaScript and the Chrome Extension APIs, with smooth DOM manipulation, custom toggles and real-time updates every few seconds.",
      "The project taught me that the best tools feel invisible - useful, clean and out of the way. This wasn't just about conversions, it was about creating something that fits naturally into how people browse."
    ],
    techStack: ['JavaScript', 'Chrome Extension API', 'CoinGecko API', 'DOM Manipulation', 'Real-time Updates'],
    challenges: [
      {
        problem: "Different websites format prices in inconsistent and unpredictable ways",
        solution: "Implemented a flexible price parsing system that can handle various formats and currencies"
      },
      {
        problem: "Some users wanted to keep seeing the original fiat price",
        solution: "Added a dual-display layout that shows both the fiat and SOL values on hover in a clean, readable format"
      }
    ],
    screenshots: [
      {
        url: '/coinvert-web.png',
        caption: 'Website for Coinvert'
      },
      {
        url: '/ebay-preview.png',
        caption: 'Example of Coinvert in action on eBay'
      },
      {
        url: '/webstore-preview.png',
        caption: 'Coinvert extension on the Chrome Web Store'
      }
    ],
    reflection: "Coinvert started as a playful side tool but ended up being genuinely useful. It made me realize how small UI overlays can bring crypto into everyday browsing without needing users to think about wallets or tokens.",
    status: 'live',
    codeUrl: 'https://github.com/KashBuilds/CoinvertApp',
    devLog: "The first version broke every site it touched - I was accidentally overwriting entire HTML elements instead of just injecting the SOL price. Took hours to realize I needed to clone and shadow style the injected element properly.",
    why: 'Live currency to Solana conversion with Coinvert extension.',
    tags: ['Solana', 'Conversion', 'API', 'Chrome Extension'],
    easterEgg: 'Yes, you can finally ask "how much SOL is this kebab?" in real-time.'
  },

  'bonkchain': {
    id: 'bonkchain',
    title: 'BonkChain',
    date: 'June 2025',
    oneLiner: 'A fast, focused dashboard for tracking new token launches on Solana',
    heroImage: '/bonk-scan.png',
    description: [
      "BonkChain is a clean, responsive dashboard for tracking newly launched tokens on the Solana blockchain, with a focus on reliability, speed and clarity.",
      "Instead of listing every token, the tool filters specifically for tokens launched through the Bonk Launchpad - a popular on-chain platform - and displays important details like price, market cap, liquidity and creator information.",
      "I also built a custom blockchain-style explorer called BonkScan, which lets users inspect token details, creator wallets and launch history in a clear, readable format - similar to tools like Etherscan but simplified for this specific use case.",
      "What I learned: Building in Web3 often means dealing with incomplete or unstructured data. It challenged me to create fallback systems, handle inconsistent metadata and keep the UI smooth even when sources fail"
    ],
    techStack: ['React', 'Node.js', 'Next.js', 'Jupiter API', 'Solana RPC', 'TypeScript', 'Tailwind CSS'],
    challenges: [
      {
        problem: "There was no reliable API for filtering tokens launched via Bonk Launchpad",
        solution: "Built a custom data parser that cross-referenced on-chain metadata, known launch wallet patterns and token naming conventions to filter relevant tokens accurately"
      },
      {
        problem: "Some tokens were missing key information or had broken metadata",
        solution: "Designed a fallback system that reconstructs missing data from blockchain calls, ensuring tokens still appear usable and consistent in the UI"
      },
      {
        problem: "Users needed fast access to clean data without performance drops",
        solution: "Optimised data queries, implemented caching and lazy loading to ensure smooth performance even when processing hundreds of tokens"
      }
    ],
    screenshots: [
      {
        url: '/bonk-home.png',
        caption: 'Main screener interface with Bonk ecosystem tokens'
      },
      {
        url: '/network-log.png',
        caption: 'BonkChain sending requests to the API periodically'
      },
      {
        url: '/transfer-page.png',
        caption: 'Live feed of all token transfers, with specific filters to display relevant data'
      }
    ],
    reflection: "BonkChain taught me how to deal with unreliable data sources while keeping user experience smooth and accessible. It's not just a blockchain tool - it's a focused data filtering interface, designed to help people quickly understand new information, even in messy conditions. The structure and UX lessons apply far beyond Web3.",
    status: 'live',
    codeUrl: 'https://github.com/KashBuilds/BonkChain-Kash',
    devLog: "While testing, I noticed the UI was lagging when rendering too many tokens. I restructured the layout using virtual lists and reduced unnecessary re-renders - the difference in speed was immediate..",
    why: 'A focused screener for one launchpad, built on unreliable data',
    tags: ['Cryptocurrency', 'Bonk', 'API', 'Tracker'],
    easterEgg: 'Most of the work was making missing data look complete without inventing any.'
  },

  'ai-twitter-agent': {
    id: 'ai-twitter-agent',
    title: 'AI Twitter Agent Experiment',
    shortTitle: 'AI Twitter Agent',
    date: '2025',
    oneLiner: 'A study of AI-run accounts and what actually gets a response',
    description: [
      'This is an experiment rather than a product: a set of AI bots powered by GPT-4, Claude and Grok, posting on Twitter/X to test growth strategies and behavioural dynamics in public.',
      'Each account runs a different model and a different strategy, so the comparison is between approaches rather than between one account and nothing. The output is notes: what gets replies, what gets ignored and how much of engagement is timing rather than content.',
      'It is deliberately observational. The goal is not a growth tool, it is understanding the system well enough to know when automation is worth doing and when it is just noise.'
    ],
    techStack: ['Python', 'OpenAI API', 'Claude API', 'Grok API', 'Twitter/X API'],
    screenshots: [],
    reflection: 'Running models side by side makes their differences obvious in a way that reading about them does not. The honest finding was that consistency matters more than cleverness.',
    status: 'completed',
    why: 'Running the experiment in public beats guessing how the algorithm works',
    tags: ['AI', 'GPT-4', 'Claude', 'Research'],
    easterEgg: 'Three models, one feed and a lot of notes about what people respond to.'
  },

  'cyber': {
    id: 'cyber',
    title: 'Advanced Cyber Security Assessment',
    shortTitle: 'Cyber Security Assessment',
    date: 'April 2025',
    oneLiner: 'Reverse-engineered a C vulnerability and redesigned access control',
    heroImage: '/debug-stack.png',
    description: [
      'This was a two-part university assessment for my Advanced Cyber Security module, combining low-level binary exploitation and access control policy design.',
      'The first part involved reverse-engineering a vulnerable C program using Ghidra and triggering a buffer overflow using GDB on Windows. I crafted a custom payload to overwrite the return address and execute a command prompt (cmd.exe) using the program\'s own logic.',
      'The second part focused on analyzing permission datasets from real businesses, detecting over-privileged users and role redundancy. I applied role mining techniques to restructure their access models into clean, efficient RBAC (Role-Based Access Control) systems.',
      'This project gave me hands-on experience in both technical exploitation and practical policy design, and earned me a First Class grade.'
    ],
    techStack: ['Ghidra', 'GDB', 'C (vulnerable app)', 'Role Mining', 'RBAC modeling', 'Python + Excel (for policy analysis)', 'Report Writeups'],
    challenges: [
      {
        problem: 'Couldn\'t determine the correct offset to trigger the buffer overflow',
        solution: 'Used Ghidra to trace stack frames and functions, then confirmed the overwrite point with GDB during runtime'
      },
      {
        problem: 'Client permission datasets were inconsistent and messy',
        solution: 'Mapped permissions into role matrices, identified overlap and reduced role count while preserving coverage using RBAC design principles'
      },
      {
        problem: 'Needed to hijack the program\'s control flow to launch cmd.exe',
        solution: 'Wrote a payload that redirected execution to an existing system("start cmd") call within the binary'
      }
    ],
    screenshots: [
      {
        url: '/powershell-stack.png',
        caption: 'Compiling the vulnerable C program with gets(), confirming exploitable input handling'
      },
      {
        url: '/ghidra.png',
        caption: 'Disassembled shellcode from cmd.exe extracted using Ghidra for payload crafting'
      },
      {
        url: '/stack-dump.png',
        caption: 'GDB memory view showing stack overflow and overwritten values after payload injection'
      }
    ],
    reflection: 'This project gave me confidence to work across both offensive and defensive security. It taught me how to move from theory to hands-on execution, and how important clear access control is in preventing real-world breaches. Graded First Class and easily one of the most practical, challenging and rewarding builds I\'ve done.',
    status: 'completed',
    codeUrl: '/cyber-report.pdf',
    devLog: 'Spent hours wondering why my exploit wouldn\'t trigger - turns out I forgot a null byte at the end of my payload, which caused the return address to shift off by one. Small mistakes teach big lessons when working with memory.',
    why: 'A practical security project combining binary exploitation and access control design',
    tags: ['Cybersecurity', 'Ghidra', 'GDB', 'RBAC'],
    easterEgg: 'Hint: A single missing byte in your payload can ruin everything.'
  }
};

/**
 * Deliberate display order: strongest and most current work first.
 * Use this everywhere a list of projects is rendered, never `Object.values`.
 */
export const projectOrder: ProjectId[] = [
  'pomegranate-dashboard',
  'kashweb',
  'msk',
  'lp-developments',
  'clarity',
  'libertys',
  'showmode',
  'cyber',
  'plan-landlords',
  'tradingintent',
  'coinvert',
  'gramchain',
  'bonkchain',
  'ai-twitter-agent'
];

/** The same records as `projects`, already in `projectOrder`. */
export const projectList: Project[] = projectOrder.map((id) => projects[id]);

/** Human labels for the status union. */
export const projectStatusLabels: Record<ProjectStatus, string> = {
  live: 'Live',
  completed: 'Completed',
  ongoing: 'Ongoing',
  archived: 'Archived'
};

/** Narrow an arbitrary route param to a known project id. */
export function isProjectId(value: string | undefined): value is ProjectId {
  return value !== undefined && Object.prototype.hasOwnProperty.call(projects, value);
}

/**
 * Safe lookup for `useParams().projectId`.
 * Returns `undefined` for unknown ids so the caller can render "not found".
 */
export function getProject(id: string | undefined): Project | undefined {
  return isProjectId(id) ? projects[id] : undefined;
}

/** Label to use in compact contexts (sidebar rows, cards, breadcrumbs). */
export function projectLabel(project: Project): string {
  return project.shortTitle ?? project.title;
}
