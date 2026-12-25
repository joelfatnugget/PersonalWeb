import visaLogo from '$lib/assets/logos/visa.png';
import smbcLogo from '$lib/assets/logos/smbc.jpeg';
import alignLogo from '$lib/assets/logos/align.jpeg';
import cdgLogo from '$lib/assets/logos/comfortdelgro.png';
import petSocietyCover from '$lib/assets/pet-society-cover.svg';
import portfolioV2Cover from '$lib/assets/portfolio-v2-cover.svg';

// --- Interfaces ---

export interface Skill {
    name: string;
    icon: string; // Iconify string
    category: 'ai' | 'frontend' | 'backend' | 'cloud';
}

export interface Experience {
    id: string; // Unique ID for deep linking
    role: string;
    company: string;
    location: string;
    startDate: string;
    endDate: string; // 'Present' or 'YYYY-MM'
    description: string[];
    skills: string[]; // Matches Skill.name
    logo?: string; // URL to company logo
    color?: string; // Brand color hex code
}

export interface Education {
    institution: string;
    shortInstitution?: string;
    degree: string;
    specialization?: string;
    startDate: string;
    endDate: string;
    location: string;
    description?: string[];
}

export interface Project {
    id: string;
    title: string;
    description: string;
    tags: string[]; // Technologies used
    link?: string; // Live URL
    github?: string; // Repo URL
    image: string; // Screenshot URL or imported asset
    featured: boolean; // Bento Grid featured status
}

export interface Social {
    platform: string;
    url: string;
    icon: string; // Iconify string
}

export interface BlogPostPreview {
    title: string;
    excerpt: string;
    tag: string;
    readTime: string;
    url: string;
}

export interface BlogSpotlight {
    title: string;
    subtitle: string;
    description: string;
    url: string;
    featuredPosts: BlogPostPreview[];
    topics: string[];
}

export interface ResumeSkillCategory {
    category: string;
    items: string[];
}

export interface DeveloperApplication {
    id: string;
    title: string;
    subtitle: string;
    description: string;
    path: string;
    status: 'Live App' | 'In Development' | 'Planned';
    isLive: boolean;
    category: string;
    featured?: boolean;
    badgeColor?: string;
    tags: string[];
    capabilities: string[];
    previewSnippet?: {
        title: string;
        inputLabel: string;
        inputValue: string;
        outputRows: Array<{ label: string; value: string; tag?: string }>;
    };
}

export interface SystemBlueprintStage {
    step: string;
    title: string;
    detail: string;
    tech: string;
}

export interface SystemBlueprint {
    id: string;
    shortLabel: string;
    title: string;
    organization: string;
    summary: string;
    stages: SystemBlueprintStage[];
    metrics: Array<{ value: string; label: string }>;
    stack: string[];
    ctaLabel: string;
    ctaHref: string;
}

export interface ConversationTopic {
    id: string;
    label: string;
    subject: string;
    body: string;
}

// --- Data ---

export const personalInfo = {
    name: "Joel Tan",
    title: "Software Engineer — Generative AI & Fullstack",
    tagline: "Production generative AI & full-stack systems.",
    about: "Software engineer at Visa building production generative AI and full-stack systems. Delivered a Retrieval-Augmented Generation (RAG) platform that cut test-generation effort by 98% and an agentic research pipeline used by 50+ business leaders across Southeast Asia. Experienced in Python, FastAPI, TypeScript, React, Node.js, and AWS/Azure.",
    email: "joeltanec@gmail.com",
    phone: "+65 90605085",
    location: "Singapore",
    website: "https://helloitsme.joelfatnugget.xyz",
    websiteDisplay: "helloitsme.joelfatnugget.xyz",
    url: "https://www.linkedin.com/in/joeltanec/",
    linkedinDisplay: "linkedin.com/in/joeltanec",
    github: "https://github.com/joelfatnugget",
    githubDisplay: "github.com/joelfatnugget"
};

export const skills: Skill[] = [
    { name: "Python", icon: "logos:python", category: "ai" },
    { name: "FastAPI", icon: "simple-icons:fastapi", category: "backend" },
    { name: "TypeScript", icon: "logos:typescript-icon", category: "frontend" },
    { name: "React", icon: "logos:react", category: "frontend" },
    { name: "Node.js", icon: "logos:nodejs-icon", category: "backend" },
    { name: "Express", icon: "simple-icons:express", category: "backend" },
    { name: "PostgreSQL", icon: "logos:postgresql", category: "backend" },
    { name: "Docker", icon: "logos:docker-icon", category: "cloud" },
    { name: "AWS", icon: "logos:aws", category: "cloud" },
    { name: "Azure", icon: "logos:azure-icon", category: "cloud" },
    { name: "JavaScript", icon: "logos:javascript", category: "frontend" },
    { name: "MySQL", icon: "logos:mysql", category: "backend" },
    { name: "Jenkins", icon: "logos:jenkins", category: "cloud" },
    { name: "Git", icon: "logos:git-icon", category: "cloud" },
    { name: "SwiftUI", icon: "logos:swift", category: "frontend" },
    { name: "Pandas", icon: "simple-icons:pandas", category: "ai" },
    { name: "Scikit-learn", icon: "simple-icons:scikitlearn", category: "ai" },
    { name: "Java", icon: "logos:java", category: "backend" },
    { name: "Shell", icon: "mdi:console", category: "cloud" },
    { name: "PowerShell", icon: "mdi:powershell", category: "cloud" },
    { name: "Burp Suite", icon: "simple-icons:burpsuite", category: "cloud" },
    { name: "Tailwind CSS", icon: "logos:tailwindcss-icon", category: "frontend" },
    { name: "Next.js", icon: "logos:nextjs-icon", category: "frontend" },
    { name: "Vue", icon: "logos:vue", category: "frontend" },
    { name: "Firebase", icon: "logos:firebase", category: "backend" },
];

export const experiences: Experience[] = [
    {
        id: "exp-visa-fullstack-2025",
        role: "Fullstack Developer",
        company: "Visa Inc",
        location: "Singapore",
        startDate: "2025-06",
        endDate: "Present",
        description: [
            "Developed an enterprise generative AI platform (Python, FastAPI, React, LLM APIs) that drafts test cases from 1,000+ pages of technical documentation, cutting manual effort by 98% (8,000 to 50 man-hours).",
            "Took a production RAG system from design to launch in 5 months, owning custom document chunking, embeddings, pgvector semantic search, and REST microservices.",
            "Maintain and extend the global Visa Test Portal (2,200+ users, 255K transactions in 2025), shipping quarterly feature releases and fixes with React, Node.js, and Docker.",
            "Built IPVMC, an autonomous multi-agent market intelligence pipeline across 5 Southeast Asian markets using parallel web-research agents and Claude Opus. In active production use and ongoing development, it has produced 400+ briefings across 10 themes for 50+ business leaders to guide regional expansion."
        ],
        skills: ["Python", "FastAPI", "React", "TypeScript", "Node.js", "PostgreSQL", "Docker"],
        color: "#2563eb",
        logo: visaLogo
    },
    {
        id: "exp-visa-intern-2024",
        role: "Software Developer Intern",
        company: "Visa Inc",
        location: "Singapore",
        startDate: "2024-05",
        endDate: "2024-08",
        description: [
            "Improved the speed and usability of the Visa Test Portal front end with React and JavaScript, making core workflows more responsive for client organizations worldwide.",
            "Fixed 9 critical production defects in Node.js/Express microservices within one sprint, improving backend stability and release reliability.",
            "Led a 5-person international team to 1st place out of 50+ teams in the Visa APAC Case Competition with a scalable fintech system design."
        ],
        skills: ["React", "JavaScript", "Node.js", "Express"],
        color: "#2563eb",
        logo: visaLogo
    },
    {
        id: "exp-smbc-intern-2023",
        role: "Security & Architecture Intern",
        company: "Sumitomo Mitsui Banking Corp",
        location: "Singapore",
        startDate: "2023-05",
        endDate: "2023-07",
        description: [
            "Automated VM patching across enterprise cloud infrastructure with Jenkins CI/CD pipelines and Shell/PowerShell scripts, cutting deployment effort by 70%.",
            "Prototyped and benchmarked JWT caching and mTLS authentication across 10+ REST APIs on AWS and Azure, strengthening API security.",
            "Wrote Cloud Operation Guidelines for 10+ cloud APIs as an onboarding reference for developers, cutting ramp-up time by 40%."
        ],
        skills: ["Jenkins", "AWS", "Azure", "Shell", "PowerShell"],
        color: "#65a30d",
        logo: smbcLogo
    },
    {
        id: "exp-align-intern-2023",
        role: "Mobile Development Intern",
        company: "Align Technology",
        location: "Singapore",
        startDate: "2023-01",
        endDate: "2023-04",
        description: [
            "Shipped features for the Insight iOS app in SwiftUI, contributing directly to the APAC product roadmap.",
            "Created a sales forecasting model in Python (Pandas, Scikit-learn) that improved quarterly resource allocation accuracy by 15%."
        ],
        skills: ["SwiftUI", "Python", "Pandas", "Scikit-learn"],
        color: "#0284c7",
        logo: alignLogo
    },
    {
        id: "exp-cdg-support-qa-2021",
        role: "IT Support & QA Specialist",
        company: "ComfortDelGro",
        location: "Singapore",
        startDate: "2021-02",
        endDate: "2022-12",
        description: [
            "Scripted OS and software rollouts across 200+ workstations in PowerShell for a 70% efficiency gain.",
            "Ran end-to-end regression testing and API security checks with Burp Suite, finding and resolving 30+ critical defects in mobile apps."
        ],
        skills: ["PowerShell", "Burp Suite"],
        color: "#d97706",
        logo: cdgLogo
    }
];

export const education: Education[] = [
    {
        institution: "Singapore Management University",
        shortInstitution: "SMU",
        degree: "MSc in IT and Business (Part-time)",
        specialization: "Specialization: AI",
        location: "Singapore",
        startDate: "2026-08",
        endDate: "2028-08"
    },
    {
        institution: "Singapore Management University",
        shortInstitution: "SMU",
        degree: "BSc in Information Systems",
        specialization: "Major: Cloud Solutions",
        location: "Singapore",
        startDate: "2021-08",
        endDate: "2025-08"
    }
];

export const achievements = [
    "1st Place (Champion) – Code For Cities Hackathon (SMU & IBM)"
];

export const projects: Project[] = [
    {
        id: "proj-esdeezknee",
        title: "ESDeezknee",
        description: "An immersive enterprise solution designed for theme parks to enhance visitor experiences. Features a microservices architecture handling ticketing, queues, and notifications.",
        tags: ["Python", "Docker", "RabbitMQ", "Kong", "Stripe"],
        github: "https://github.com/ESDeezknee/ESDeezknee",
        image: "https://user-images.githubusercontent.com/45414933/230269633-7ec3527b-85c3-4d05-822e-bc74c6fdbf35.gif",
        featured: true
    },
    {
        id: "proj-skill-issue",
        title: "Skill Issue (SBRP)",
        description: "A Skill-Based Role Portal for internal corporate hiring. Enables staff to apply for roles based on skill compatibility and assists HR in candidate selection.",
        tags: ["Next.js", "Python", "Tailwind CSS", "PostgreSQL"],
        github: "https://github.com/Skills-Issue/Skill-Issue",
        image: "https://user-images.githubusercontent.com/73370403/281028321-ad47dd76-2484-4539-b35f-64bd2f4dc91a.png",
        featured: true
    },
    {
        id: "proj-pet-society",
        title: "Pet Society",
        description: "A platform connecting pet owners with trusted pet sitters. Allows for listing creation, booking management, and profile verification.",
        tags: ["Vue", "Firebase", "Google Maps API"],
        github: "https://github.com/Cytan2000/pet-society",
        image: petSocietyCover,
        featured: false
    },
    {
        id: "proj-lessons-to-payment",
        title: "Lessons To Payment",
        description: "A deep-dive technical blog exploring the inner workings of the payments industry, from ISO8583 standards to fraud scoring and message routing.",
        tags: ["Payments", "ISO8583", "FinTech", "Technical Writing"],
        link: "https://blog.joelfatnugget.xyz/",
        github: "https://github.com/joelfatnugget/LessonsToPayment",
        image: "https://raw.githubusercontent.com/joelfatnugget/LessonsToPayment/main/gif.gif",
        featured: true
    },
    {
        id: "proj-blood-bank",
        title: "Blood Bank Tracker",
        description: "An automated scraper that monitors national blood stock levels from the Red Cross and publishes real-time updates to GitHub, encouraging timely donations.",
        tags: ["Python", "GitHub Actions", "Web Scraping", "Tech for Good"],
        github: "https://github.com/joelfatnugget/BloodBankLevel",
        image: "https://raw.githubusercontent.com/joelfatnugget/BloodBankLevel/main/bloodbankLevelGIF.gif",
        featured: false
    },
    {
        id: "proj-personal-web",
        title: "Portfolio V2",
        description: "You're looking at it! A high-performance portfolio built with Svelte 5 and Tailwind v4, featuring interactive architecture blueprints, 3D interactions, and deep-linking.",
        tags: ["TypeScript", "Tailwind v4", "Vite"],
        github: "https://github.com/joelfatnugget/PersonalWeb",
        image: portfolioV2Cover,
        featured: false
    }
];

export const socials: Social[] = [
    { platform: "Blog", url: "https://blog.joelfatnugget.xyz/", icon: "lucide:newspaper" },
    { platform: "GitHub", url: "https://github.com/joelfatnugget", icon: "simple-icons:github" },
    { platform: "LinkedIn", url: "https://www.linkedin.com/in/joeltanec/", icon: "simple-icons:linkedin" },
    { platform: "Email", url: "mailto:joeltanec@gmail.com", icon: "mdi:email" }
];

export const blogSpotlight: BlogSpotlight = {
    title: "Lessons To Payment & Engineering Blog",
    subtitle: "In-Depth Technical Essays & System Architecture Insights",
    description: "Deep-dive technical writing breaking down complex domain knowledge—from payment processing protocols (ISO8583) and real-time fraud risk scoring to payment routing and hardware security.",
    url: "https://blog.joelfatnugget.xyz/",
    featuredPosts: [
        {
            title: "Day 9: Message Routing (in Payments Network)",
            excerpt: "How payment messages navigate from terminal to acquirer, scheme switch, and issuing bank.",
            tag: "Payment Architecture",
            readTime: "3 min read",
            url: "https://blog.joelfatnugget.xyz/blog/lessons-to-payment-day-9-message-routing/"
        },
        {
            title: "Day 8: EMV vs MagStripe",
            excerpt: "Understanding EMV microchip dynamic cryptograms, magnetic stripe skimming vulnerabilities, and the 2015 liability shift.",
            tag: "Security & Risk",
            readTime: "4 min read",
            url: "https://blog.joelfatnugget.xyz/blog/lessons-to-payment-day-8-emv-vs-magstripe/"
        },
        {
            title: "Day 7: Fraud Checks & Risk Scoring",
            excerpt: "Fraud detection in ISO8583 messages: Visa Advance Authorisation (VAA), Visa Risk Manager (VRM), and Mastercard Decision Intelligence.",
            tag: "Security & Risk",
            readTime: "5 min read",
            url: "https://blog.joelfatnugget.xyz/blog/lessons-to-payment-day-7-fraud-checks-risk-scoring/"
        },
        {
            title: "Day 2: 4 Party Model",
            excerpt: "Understanding the 4 Party Model with the Ya Kun coffee analogy: Cardholder, Merchant, Acquirer, and Issuer.",
            tag: "Payment Architecture",
            readTime: "3 min read",
            url: "https://blog.joelfatnugget.xyz/blog/lessons-to-payment-day-2-four-party-model/"
        }
    ],
    topics: ["ISO8583", "Payment Architecture", "Security & Risk", "EMV", "Visa VAA", "Message Routing"]
};

export const resumeSkills: ResumeSkillCategory[] = [
    { category: "Languages", items: ["Python", "TypeScript", "JavaScript", "SQL", "Java", "Shell", "PowerShell"] },
    { category: "AI & ML", items: ["RAG", "Agentic AI", "LLM APIs", "Embeddings", "pgvector", "Prompt Engineering", "Pandas", "Scikit-learn"] },
    { category: "Web & Databases", items: ["FastAPI", "React", "Node.js", "Express", "PostgreSQL", "MySQL", "REST APIs", "Microservices"] },
    { category: "Cloud & DevOps", items: ["AWS", "Azure", "Docker", "Jenkins", "Git"] },
    { category: "Certifications", items: ["Google Cloud Fundamentals", "Heicoders AI100 & AI200", "Smartcademy Data Analytics"] }
];

export const developerApplications: DeveloperApplication[] = [
    {
        id: 'tlv-parser',
        title: 'IBM Character Set TLV Parser',
        subtitle: 'BER-TLV Inspector & Mainframe EBCDIC Translator',
        description: 'Comprehensive developer utility to parse nested BER-TLV structures, inspect EMV tag hierarchies, explore 256-character IBM EBCDIC hex matrices, and perform bidirectional literal translations with 15+ IBM Code Pages.',
        path: '/applications/tlv-parser',
        status: 'Live App',
        isLive: true,
        featured: true,
        category: 'Mainframe & Banking',
        badgeColor: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
        tags: ['IBM EBCDIC', 'BER-TLV', 'EMV ISO-7816', 'Hex Inspector', 'Mainframe'],
        capabilities: [
            '15+ IBM EBCDIC Code Pages (IBM037, IBM500, IBM1047, IBM273...)',
            'Recursive BER-TLV Nested Tree Visualizer & Tag Search',
            'Interactive 16x16 Hexadecimal Character Matrix Grid',
            'Bidirectional Hex <-> EBCDIC Raw Literal Converter'
        ],
        previewSnippet: {
            title: 'BER-TLV Inspector • IBM037 EBCDIC',
            inputLabel: 'EMV Hex Payload',
            inputValue: '6F21 8407 A0000000031010 A516 500B C8C5D3D3D640E6D6D9D3C4 9F02 06 000000001000',
            outputRows: [
                { label: 'DF Name (AID)', value: 'A0000000031010 (Visa Credit/Debit)', tag: '84' },
                { label: 'Application Label', value: 'HELLO WORLD', tag: '50' },
                { label: 'Authorized Amount', value: '$10.00 (000000001000)', tag: '9F02' }
            ]
        }
    },
    {
        id: 'iso8583-packager',
        title: 'ISO 8583 Financial Switch Packager',
        subtitle: 'Bitfield Inspector & Message Switch Deconstructor',
        description: 'Interactive point-of-sale and ATM protocol packer supporting Primary & Secondary Bitmaps, MTI classification (0100, 0200, 0800), and variable-length field validation.',
        path: '#upcoming',
        status: 'In Development',
        isLive: false,
        featured: false,
        category: 'Mainframe & Banking',
        badgeColor: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
        tags: ['ISO 8583', 'Bitmap Packing', 'MTI Routing', 'Switch Architecture'],
        capabilities: [
            'Primary & Secondary 64/128-bit Bitmap Grid Analysis',
            'LLVAR & LLLVAR Dynamic Length Field Decoding',
            'Field 55 EMV Chip & Field 48 Private Data Extraction'
        ]
    },
    {
        id: 'iso20022-swift-bridge',
        title: 'SWIFT MT & ISO 20022 Syntax Transformer',
        subtitle: 'Financial Messaging Mapper & Cross-Border Validator',
        description: 'Cross-standard mapper translating legacy FIN MT103 and MT202 messages into modern XML schemas (pacs.008, pacs.009, pain.001) with CBPR+ compliance rules.',
        path: '#upcoming',
        status: 'Planned',
        isLive: false,
        featured: false,
        category: 'Payments & Protocols',
        badgeColor: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
        tags: ['ISO 20022', 'SWIFT MT103', 'pacs.008', 'CBPR+ Standards'],
        capabilities: [
            'MT-to-MX Block 4 Tag Mapping (Field 50K, 59, 71A)',
            'ISO 20022 XML Syntax Schema Validation',
            'High-Value Instant Settlement Rules Engine'
        ]
    }
];

export const systemBlueprints: SystemBlueprint[] = [
    {
        id: 'genai-rag',
        shortLabel: 'GenAI RAG Platform',
        title: 'Enterprise GenAI Test Generation & RAG',
        organization: 'Visa Inc • Production',
        summary: 'End-to-end Retrieval-Augmented Generation platform ingesting 1,000+ pages of technical specifications to synthesize verified test cases in a fraction of the manual cycle.',
        stages: [
            {
                step: '01',
                title: '1,000+ Page Specs',
                detail: 'Ingests dense technical payment documentation and protocol manuals.',
                tech: 'Python Ingestion'
            },
            {
                step: '02',
                title: 'Chunking & Embeddings',
                detail: 'Custom structural chunking pipeline generating domain-tuned vectors.',
                tech: 'Custom Embeddings'
            },
            {
                step: '03',
                title: 'pgvector Semantic Search',
                detail: 'Low-latency hybrid retrieval served via REST microservices.',
                tech: 'FastAPI + pgvector'
            },
            {
                step: '04',
                title: 'LLM Test Drafting',
                detail: 'Structured test case synthesis with React review workspace.',
                tech: 'LLM APIs + React'
            }
        ],
        metrics: [
            { value: '98%', label: 'Manual Effort Cut' },
            { value: '8,000 -> 50h', label: 'Man-Hours Reduced' },
            { value: '5 Months', label: 'Design to Launch' }
        ],
        stack: ['Python', 'FastAPI', 'React', 'pgvector', 'LLM APIs', 'REST Microservices'],
        ctaLabel: 'Explore Visa Role',
        ctaHref: '/experience#exp-visa-fullstack-2025'
    },
    {
        id: 'ipvmc-agents',
        shortLabel: 'IPVMC Multi-Agent',
        title: 'IPVMC Autonomous Market Intelligence',
        organization: 'Visa Inc • Active Production',
        summary: 'Autonomous multi-agent research pipeline running parallel web-research agents and Claude Opus across 5 Southeast Asian markets to inform regional expansion.',
        stages: [
            {
                step: '01',
                title: '5 SEA Markets',
                detail: 'Monitors regional fintech, regulatory, and payments signals continuously.',
                tech: 'Market Scopes'
            },
            {
                step: '02',
                title: 'Parallel Web Agents',
                detail: 'Concurrent autonomous agents gather and cross-verify primary sources.',
                tech: 'Agentic Orchestration'
            },
            {
                step: '03',
                title: 'Claude Opus Synthesis',
                detail: 'Distills multi-source findings into high-signal strategic analysis.',
                tech: 'Claude Opus'
            },
            {
                step: '04',
                title: 'Executive Briefings',
                detail: 'Delivers structured intelligence across 10 themes to 50+ leaders.',
                tech: '400+ Briefings'
            }
        ],
        metrics: [
            { value: '400+', label: 'Briefings Produced' },
            { value: '50+', label: 'Business Leaders' },
            { value: '5 Markets', label: '10 Strategic Themes' }
        ],
        stack: ['Agentic AI', 'Claude Opus', 'Python', 'Parallel Agents', 'Prompt Engineering'],
        ctaLabel: 'Read Experience Details',
        ctaHref: '/experience#exp-visa-fullstack-2025'
    },
    {
        id: 'visa-portal-emv',
        shortLabel: 'Test Portal & EMV',
        title: 'Global Visa Test Portal & EMV Utilities',
        organization: 'Visa Inc • Global Platform',
        summary: 'Mission-critical testing portal supporting global banking clients and merchants alongside interactive mainframe EBCDIC and BER-TLV inspection utilities.',
        stages: [
            {
                step: '01',
                title: '2,200+ Global Users',
                detail: 'Serves banking clients and merchants executing certification flows.',
                tech: 'React Frontend'
            },
            {
                step: '02',
                title: 'Core Microservices',
                detail: 'High-reliability backend APIs handling test orchestration.',
                tech: 'Node.js + Express'
            },
            {
                step: '03',
                title: 'Quarterly Releases',
                detail: 'Containerized deployments with disciplined regression coverage.',
                tech: 'Docker CI/CD'
            },
            {
                step: '04',
                title: '255K Transactions',
                detail: 'Powering 255K test transactions in 2025 plus EMV BER-TLV tooling.',
                tech: 'EMV + EBCDIC'
            }
        ],
        metrics: [
            { value: '2,200+', label: 'Active Users' },
            { value: '255K', label: '2025 Transactions' },
            { value: '15+', label: 'EBCDIC Code Pages' }
        ],
        stack: ['React', 'Node.js', 'Docker', 'BER-TLV', 'IBM EBCDIC', 'ISO 8583'],
        ctaLabel: 'Try Live TLV Parser',
        ctaHref: '/applications/tlv-parser'
    }
];

export const conversationTopics: ConversationTopic[] = [
    {
        id: 'genai-agents',
        label: 'GenAI & Multi-Agent Systems',
        subject: 'Chat about GenAI & Agentic Systems',
        body: 'Hi Joel, I came across your portfolio and was impressed by your RAG and IPVMC multi-agent work. Would love to connect!'
    },
    {
        id: 'payments-arch',
        label: 'Payments & ISO 8583 Architecture',
        subject: 'Payments Architecture & Lessons To Payment',
        body: 'Hi Joel, I read your Lessons To Payment work and explored your TLV parser. Would love to exchange notes!'
    },
    {
        id: 'engineering-roles',
        label: 'Fullstack Engineering Opportunities',
        subject: 'Connecting Regarding Software Engineering',
        body: 'Hi Joel, I saw your work at Visa and would love to discuss a potential engineering opportunity or collaboration.'
    },
    {
        id: 'coffee-sg',
        label: 'Coffee Chat in Singapore',
        subject: 'Coffee Chat in Singapore',
        body: 'Hi Joel, fellow builder here—would love to grab coffee in Singapore or jump on a quick call sometime!'
    }
];
