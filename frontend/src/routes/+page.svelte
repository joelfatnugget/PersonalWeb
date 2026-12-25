<script lang="ts">
    import { personalInfo, skills, projects, blogSpotlight, developerApplications } from '$lib/data';
    import { calculateStaggerDelay } from '$lib/utils';
    import { scrollReveal } from '$lib/actions/scrollReveal';
    import { spotlight } from '$lib/actions/spotlight';
    import SystemBlueprint from '$lib/components/SystemBlueprint.svelte';
    import ContactSection from '$lib/components/ContactSection.svelte';
    import BloodDrive from '$lib/components/BloodDrive.svelte';
    import Icon from '@iconify/svelte';
    import {
        ArrowRight,
        ArrowUpRight,
        Zap,
        Trophy,
        Cpu,
        Globe,
        FolderGit2,
        BookOpen,
        Clock,
        FileText,
        Mail,
        Binary,
        Layers
    } from 'lucide-svelte';

    let { data } = $props();

    const featuredProjects = projects.filter((p) => p.featured).slice(0, 2);
    const liveTlvApp = developerApplications.find((a) => a.id === 'tlv-parser');
    let displayBlogPosts = $derived(
        data?.blogPosts && data.blogPosts.length > 0
            ? data.blogPosts.slice(0, 4)
            : blogSpotlight.featuredPosts
    );

    const skillRowA = skills.slice(0, Math.ceil(skills.length / 2));
    const skillRowB = skills.slice(Math.ceil(skills.length / 2));

    function countUp(node: HTMLElement, params: { target: number; suffix?: string }) {
        const { target, suffix = '' } = params;
        const reduced =
            typeof window !== 'undefined' &&
            window.matchMedia &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (reduced || typeof IntersectionObserver === 'undefined') {
            node.textContent = `${target}${suffix}`;
            return { destroy() {} };
        }

        let animated = false;
        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting && !animated) {
                        animated = true;
                        const duration = 900;
                        const start = performance.now();
                        const step = (now: number) => {
                            const progress = Math.min(1, (now - start) / duration);
                            const eased = 1 - Math.pow(1 - progress, 3);
                            const current = Math.round(eased * target);
                            node.textContent = `${current}${suffix}`;
                            if (progress < 1) requestAnimationFrame(step);
                        };
                        requestAnimationFrame(step);
                        observer.unobserve(node);
                    }
                }
            },
            { threshold: 0.3 }
        );

        observer.observe(node);
        return {
            destroy() {
                observer.disconnect();
            }
        };
    }
</script>

<div class="relative overflow-hidden min-h-screen">
    <!-- Subtle Architectural Grid & Cobalt Horizon Glow -->
    <div class="absolute inset-0 -z-10 h-full w-full bg-studio-grid pointer-events-none">
        <div class="absolute left-1/2 top-0 -translate-x-1/2 h-[480px] w-[720px] rounded-full bg-primary-500/15 dark:bg-primary-500/12 blur-[140px]"></div>
    </div>

    <!-- 1. EDITORIAL HERO SECTION -->
    <section class="container mx-auto px-4 pt-14 pb-12 md:pt-20 md:pb-16 flex flex-col items-center text-center space-y-6 relative z-10 max-w-5xl">
        <!-- Live Status Credential Pill -->
        <div
            use:scrollReveal={{ delay: 0 }}
            class="motion-item fade-up inline-flex flex-wrap items-center justify-center gap-2.5 px-4 py-1.5 rounded-full bg-white/90 dark:bg-[#111115]/90 border border-zinc-200/90 dark:border-white/10 shadow-xs text-xs font-mono text-zinc-600 dark:text-zinc-300"
        >
            <span class="inline-flex items-center gap-1.5">
                <span class="size-2 rounded-full bg-emerald-500"></span>
                <span class="font-semibold text-zinc-900 dark:text-white">{personalInfo.name} • Fullstack Developer @ Visa Inc</span>
            </span>
            <span class="text-zinc-300 dark:text-zinc-700">|</span>
            <span>Singapore</span>
            <span class="text-zinc-300 dark:text-zinc-700 hidden sm:inline">|</span>
            <span class="hidden sm:inline text-primary-600 dark:text-primary-400">MSc AI Candidate @ SMU</span>
        </div>

        <!-- Display Headline with Editorial Serif Accent -->
        <h1
            use:scrollReveal={{ delay: 80 }}
            class="motion-item fade-up font-semibold tracking-[-0.03em] text-4xl sm:text-6xl lg:text-[4.25rem] leading-[1.08] text-zinc-950 dark:text-white max-w-4xl"
        >
            Building production
            <span class="font-editorial italic font-normal text-primary-600 dark:text-primary-400 px-1">generative AI</span>
            &amp; full-stack systems.
        </h1>

        <!-- Primary Action Row -->
        <div
            use:scrollReveal={{ delay: 160 }}
            class="motion-item fade-up flex flex-wrap items-center justify-center gap-3 pt-1"
        >
            <a
                href="#contact"
                class="group inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-white bg-primary-600 hover:bg-primary-500 rounded-xl shadow-lg shadow-primary-600/25 transition-all hover:-translate-y-0.5"
            >
                <Mail class="size-4" />
                <span>Start a Conversation</span>
                <ArrowRight class="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
                href="/projects"
                class="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold bg-white dark:bg-[#111115] border border-zinc-200 dark:border-white/10 rounded-xl hover:border-zinc-300 dark:hover:border-white/25 text-zinc-900 dark:text-white transition-all hover:-translate-y-0.5 shadow-xs"
            >
                <span>Explore Projects</span>
            </a>

            <a
                href="/Joel_Tan_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-zinc-100/80 dark:bg-white/[0.05] border border-zinc-200/80 dark:border-white/10 rounded-xl hover:bg-zinc-200/70 dark:hover:bg-white/[0.1] text-zinc-800 dark:text-zinc-200 transition-all"
            >
                <FileText class="size-4 text-primary-500" />
                <span>Resume PDF</span>
            </a>

            <a
                href="https://blog.joelfatnugget.xyz/"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center gap-1.5 px-5 py-3 text-sm font-semibold text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors"
            >
                <BookOpen class="size-4 text-primary-500" />
                <span>Read Blog</span>
                <ArrowUpRight class="size-3.5 opacity-70" />
            </a>
        </div>

        <!-- Flagship Interactive Systems Blueprint -->
        <div
            use:scrollReveal={{ delay: 260 }}
            class="motion-item fade-up w-full pt-6"
        >
            <SystemBlueprint />
        </div>
    </section>

    <!-- 2. VERIFIED IMPACT METRICS BENTO -->
    <section class="container mx-auto px-4 py-14 max-w-5xl relative z-10">
        <div
            use:scrollReveal={{ delay: 0 }}
            class="motion-item fade-up flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4"
        >
            <div class="space-y-2">
                <div class="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-primary-600 dark:text-primary-400">
                    <Zap class="size-3.5" /> Verified Production Impact
                </div>
                <h2 class="text-3xl sm:text-4xl font-bold text-zinc-950 dark:text-white tracking-[-0.025em]">
                    Measured in real outcomes.
                </h2>
            </div>
            <a
                href="/experience"
                class="inline-flex items-center gap-1.5 text-sm font-bold text-primary-600 dark:text-primary-400 hover:gap-2 transition-all"
            >
                Full career timeline <ArrowRight class="size-4" />
            </a>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <!-- Metric 1 -->
            <div
                use:scrollReveal={{ delay: calculateStaggerDelay(0, 50, 70) }}
                use:spotlight
                class="motion-item fade-up p-6 rounded-2xl bg-white dark:bg-[#111115] border border-zinc-200/90 dark:border-white/10 shadow-sm hover:border-primary-500/40 transition-all duration-300 flex flex-col justify-between gap-4"
            >
                <div class="relative z-10 flex items-center justify-between">
                    <span class="p-2.5 rounded-xl bg-primary-500/10 text-primary-600 dark:text-primary-400">
                        <Zap class="size-5" />
                    </span>
                    <span class="font-mono text-[10px] uppercase tracking-wider text-zinc-400">GenAI RAG</span>
                </div>
                <div class="relative z-10 space-y-1">
                    <div
                        use:countUp={{ target: 98, suffix: '%' }}
                        class="text-4xl font-bold text-zinc-950 dark:text-white tracking-[-0.025em] tabular-nums"
                    >
                        98%
                    </div>
                    <div class="text-xs font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400">
                        Effort Reduction
                    </div>
                    <p class="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed pt-1">
                        Cut test-case drafting from 8,000 to 50 man-hours across 1,000+ pages of specs.
                    </p>
                </div>
            </div>

            <!-- Metric 2 -->
            <div
                use:scrollReveal={{ delay: calculateStaggerDelay(1, 50, 70) }}
                use:spotlight
                class="motion-item fade-up p-6 rounded-2xl bg-white dark:bg-[#111115] border border-zinc-200/90 dark:border-white/10 shadow-sm hover:border-emerald-500/40 transition-all duration-300 flex flex-col justify-between gap-4"
            >
                <div class="relative z-10 flex items-center justify-between">
                    <span class="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                        <Cpu class="size-5" />
                    </span>
                    <span class="font-mono text-[10px] uppercase tracking-wider text-zinc-400">IPVMC Agents</span>
                </div>
                <div class="relative z-10 space-y-1">
                    <div
                        use:countUp={{ target: 400, suffix: '+' }}
                        class="text-4xl font-bold text-zinc-950 dark:text-white tracking-[-0.025em] tabular-nums"
                    >
                        400+
                    </div>
                    <div class="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                        Executive Briefings
                    </div>
                    <p class="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed pt-1">
                        Produced across 5 SEA markets and 10 themes for 50+ leaders using Claude Opus.
                    </p>
                </div>
            </div>

            <!-- Metric 3 -->
            <div
                use:scrollReveal={{ delay: calculateStaggerDelay(2, 50, 70) }}
                use:spotlight
                class="motion-item fade-up p-6 rounded-2xl bg-white dark:bg-[#111115] border border-zinc-200/90 dark:border-white/10 shadow-sm hover:border-sky-500/40 transition-all duration-300 flex flex-col justify-between gap-4"
            >
                <div class="relative z-10 flex items-center justify-between">
                    <span class="p-2.5 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
                        <Globe class="size-5" />
                    </span>
                    <span class="font-mono text-[10px] uppercase tracking-wider text-zinc-400">Global Scale</span>
                </div>
                <div class="relative z-10 space-y-1">
                    <div
                        use:countUp={{ target: 255, suffix: 'K' }}
                        class="text-4xl font-bold text-zinc-950 dark:text-white tracking-[-0.025em] tabular-nums"
                    >
                        255K
                    </div>
                    <div class="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                        2025 Transactions
                    </div>
                    <p class="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed pt-1">
                        Global Visa Test Portal serving 2,200+ active users with React, Node.js, and Docker.
                    </p>
                </div>
            </div>

            <!-- Metric 4 -->
            <div
                use:scrollReveal={{ delay: calculateStaggerDelay(3, 50, 70) }}
                use:spotlight
                class="motion-item fade-up p-6 rounded-2xl bg-white dark:bg-[#111115] border border-zinc-200/90 dark:border-white/10 shadow-sm hover:border-amber-500/40 transition-all duration-300 flex flex-col justify-between gap-4"
            >
                <div class="relative z-10 flex items-center justify-between">
                    <span class="p-2.5 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                        <Trophy class="size-5" />
                    </span>
                    <span class="font-mono text-[10px] uppercase tracking-wider text-zinc-400">Recognition</span>
                </div>
                <div class="relative z-10 space-y-1">
                    <div class="text-4xl font-bold text-zinc-950 dark:text-white tracking-[-0.025em] tabular-nums">
                        1st
                    </div>
                    <div class="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                        2x Champion
                    </div>
                    <p class="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed pt-1">
                        Visa APAC Case Competition (50+ teams) and SMU &amp; IBM Code For Cities Hackathon.
                    </p>
                </div>
            </div>
        </div>
    </section>

    <!-- 3. INTERACTIVE DEVELOPER TOOL SPOTLIGHT & FEATURED PROJECTS -->
    <section class="container mx-auto px-4 py-14 max-w-5xl relative z-10 space-y-12">
        <!-- Live Interactive Tool Card -->
        {#if liveTlvApp}
            <div
                use:scrollReveal={{ delay: 0 }}
                use:spotlight
                class="motion-item fade-up rounded-3xl bg-white dark:bg-[#111115] border border-zinc-200/90 dark:border-white/10 p-6 sm:p-8 shadow-xl overflow-hidden"
            >
                <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div class="lg:col-span-7 space-y-4">
                        <div class="flex flex-wrap items-center gap-2">
                            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                                <span class="size-1.5 rounded-full bg-emerald-500"></span>
                                Interactive Web Utility
                            </span>
                            <span class="font-mono text-xs text-zinc-500 dark:text-zinc-400">Mainframe &amp; EMV Payments</span>
                        </div>

                        <h2 class="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-zinc-950 dark:text-white">
                            {liveTlvApp.title}
                        </h2>
                        <p class="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                            {liveTlvApp.description}
                        </p>

                        <div class="flex flex-wrap items-center gap-3 pt-1">
                            <a
                                href={liveTlvApp.path}
                                class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 font-bold text-xs sm:text-sm hover:opacity-90 transition-all hover:-translate-y-0.5"
                            >
                                <Binary class="size-4" />
                                <span>Launch Live Parser</span>
                                <ArrowRight class="size-4" />
                            </a>
                            <a
                                href="/applications"
                                class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-white/10 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-white/25 transition-colors"
                            >
                                <Layers class="size-3.5 text-primary-500" />
                                <span>All Developer Tools</span>
                            </a>
                        </div>
                    </div>

                    {#if liveTlvApp.previewSnippet}
                        <div class="lg:col-span-5 rounded-2xl bg-zinc-950 text-zinc-100 p-4 border border-white/10 font-mono text-xs space-y-3">
                            <div class="flex items-center justify-between pb-2.5 border-b border-white/10 text-[11px] text-zinc-400">
                                <span>{liveTlvApp.previewSnippet.title}</span>
                                <span class="text-emerald-400 font-semibold">LIVE SANDBOX</span>
                            </div>
                            <div class="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06] text-[11px] text-emerald-400 break-all leading-relaxed">
                                {liveTlvApp.previewSnippet.inputValue}
                            </div>
                            <div class="space-y-1.5">
                                {#each liveTlvApp.previewSnippet.outputRows as row}
                                    <div class="flex items-center justify-between gap-2 p-2 rounded-lg bg-white/[0.03] border border-white/[0.05]">
                                        <span class="text-[11px] text-primary-400 font-semibold">Tag {row.tag}</span>
                                        <span class="text-[11px] text-zinc-300 truncate">{row.value}</span>
                                    </div>
                                {/each}
                            </div>
                        </div>
                    {/if}
                </div>
            </div>
        {/if}

        <!-- Featured Projects Grid -->
        <div>
            <div
                use:scrollReveal={{ delay: 0 }}
                class="motion-item fade-up flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4"
            >
                <div class="space-y-2">
                    <div class="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-primary-600 dark:text-primary-400">
                        <FolderGit2 class="size-3.5" /> Selected Works
                    </div>
                    <h2 class="text-3xl sm:text-4xl font-bold text-zinc-950 dark:text-white tracking-[-0.025em]">
                        Highlighted Projects
                    </h2>
                </div>
                <a
                    href="/projects"
                    class="inline-flex items-center gap-1.5 text-sm font-bold text-primary-600 dark:text-primary-400 hover:gap-2 transition-all"
                >
                    Explore full Bento gallery <ArrowRight class="size-4" />
                </a>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                {#each featuredProjects as project, i}
                    <a
                        href="/projects#{project.id}"
                        use:scrollReveal={{ delay: calculateStaggerDelay(i, 60, 120) }}
                        use:spotlight
                        class="motion-item fade-up group bg-white dark:bg-[#111115] border border-zinc-200/90 dark:border-white/10 rounded-3xl overflow-hidden hover:border-primary-500/50 hover:shadow-2xl transition-all duration-300 flex flex-col"
                    >
                        <div class="relative aspect-video overflow-hidden bg-zinc-950 border-b border-zinc-200/60 dark:border-white/[0.06]">
                            <img
                                src={project.image}
                                alt={project.title}
                                class="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                            />
                            <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                        </div>

                        <div class="relative z-10 p-6 sm:p-7 flex flex-col flex-grow space-y-3">
                            <div class="flex items-center justify-between gap-2">
                                <h3 class="text-xl font-semibold text-zinc-950 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                                    {project.title}
                                </h3>
                                <ArrowUpRight class="size-4 text-zinc-400 group-hover:text-primary-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                            </div>
                            <p class="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-3">
                                {project.description}
                            </p>
                            <div class="flex flex-wrap gap-1.5 pt-3 mt-auto">
                                {#each project.tags as tag}
                                    <span class="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-white/[0.05] font-mono text-[11px] font-medium text-zinc-700 dark:text-zinc-300 border border-zinc-200/80 dark:border-white/[0.08]">
                                        {tag}
                                    </span>
                                {/each}
                            </div>
                        </div>
                    </a>
                {/each}
            </div>
        </div>
    </section>

    <!-- 4. TECHNICAL WRITING SPOTLIGHT -->
    <section class="container mx-auto px-4 py-14 max-w-5xl relative z-10">
        <div
            use:scrollReveal={{ delay: 0 }}
            use:spotlight
            class="motion-item fade-up p-7 sm:p-10 md:p-12 rounded-3xl bg-zinc-950 text-white border border-white/10 shadow-2xl relative overflow-hidden"
        >
            <div class="absolute -top-24 -right-24 w-96 h-96 bg-primary-600/20 rounded-full blur-[120px] pointer-events-none"></div>

            <div class="relative z-10 space-y-8">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/15 text-primary-300 text-xs font-mono font-semibold uppercase tracking-wider border border-primary-500/25 w-fit">
                        <BookOpen class="size-3.5" /> Engineering Journal
                    </div>
                    <a
                        href={blogSpotlight.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-zinc-950 hover:bg-zinc-100 font-bold text-xs sm:text-sm shadow-md transition-all hover:-translate-y-0.5 w-fit"
                    >
                        <span>Visit blog.joelfatnugget.xyz</span>
                        <ArrowUpRight class="size-4" />
                    </a>
                </div>

                <div class="space-y-3 max-w-3xl">
                    <h2 class="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-white leading-tight">
                        Lessons To Payment &amp; <span class="font-editorial italic font-normal text-primary-400">System Architecture.</span>
                    </h2>
                    <p class="text-zinc-400 text-sm sm:text-base leading-relaxed">
                        {blogSpotlight.description}
                    </p>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                    {#each displayBlogPosts as post}
                        <a
                            href={post.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            class="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:border-primary-500/50 hover:bg-white/[0.06] transition-all duration-200 flex flex-col justify-between group/card space-y-4"
                        >
                            <div class="space-y-2.5">
                                <div class="flex items-center justify-between gap-2 text-[11px] font-mono text-zinc-400">
                                    <span class="px-2 py-0.5 rounded bg-primary-500/15 text-primary-300 font-semibold truncate">
                                        {post.tag}
                                    </span>
                                    <span class="flex items-center gap-1 shrink-0">
                                        <Clock class="size-3" /> {post.readTime}
                                    </span>
                                </div>
                                <h3 class="font-bold text-sm text-white group-hover/card:text-primary-400 transition-colors line-clamp-2 leading-snug">
                                    {post.title}
                                </h3>
                                <p class="text-xs text-zinc-400 line-clamp-3 leading-relaxed">
                                    {post.excerpt}
                                </p>
                            </div>

                            <div class="inline-flex items-center gap-1 text-xs font-bold text-primary-400 group-hover/card:translate-x-1 transition-transform pt-1">
                                Read essay <ArrowRight class="size-3.5" />
                            </div>
                        </a>
                    {/each}
                </div>
            </div>
        </div>
    </section>

    <!-- 5. CORE TECHNOLOGIES MARQUEE & TECH FOR GOOD -->
    <section class="container mx-auto px-4 py-14 max-w-5xl relative z-10 space-y-10">
        <div
            use:scrollReveal={{ delay: 0 }}
            class="motion-item fade-up text-center space-y-6"
        >
            <p class="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                Core Technologies &amp; Production Infrastructure
            </p>

            <div class="marquee-group marquee-mask overflow-hidden space-y-3 py-2">
                <!-- Row 1 -->
                <div class="marquee-track-left gap-3">
                    {#each skillRowA as skill}
                        <div class="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white dark:bg-[#111115] border border-zinc-200/90 dark:border-white/10 shadow-xs shrink-0">
                            <Icon icon={skill.icon} class="text-xl" />
                            <span class="text-xs font-semibold text-zinc-800 dark:text-zinc-200">{skill.name}</span>
                        </div>
                    {/each}
                    {#each skillRowA as skill}
                        <div class="marquee-duplicate flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white dark:bg-[#111115] border border-zinc-200/90 dark:border-white/10 shadow-xs shrink-0" aria-hidden="true">
                            <Icon icon={skill.icon} class="text-xl" />
                            <span class="text-xs font-semibold text-zinc-800 dark:text-zinc-200">{skill.name}</span>
                        </div>
                    {/each}
                </div>

                <!-- Row 2 -->
                <div class="marquee-track-right gap-3">
                    {#each skillRowB as skill}
                        <div class="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white dark:bg-[#111115] border border-zinc-200/90 dark:border-white/10 shadow-xs shrink-0">
                            <Icon icon={skill.icon} class="text-xl" />
                            <span class="text-xs font-semibold text-zinc-800 dark:text-zinc-200">{skill.name}</span>
                        </div>
                    {/each}
                    {#each skillRowB as skill}
                        <div class="marquee-duplicate flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white dark:bg-[#111115] border border-zinc-200/90 dark:border-white/10 shadow-xs shrink-0" aria-hidden="true">
                            <Icon icon={skill.icon} class="text-xl" />
                            <span class="text-xs font-semibold text-zinc-800 dark:text-zinc-200">{skill.name}</span>
                        </div>
                    {/each}
                </div>
            </div>
        </div>

        {#if data?.bloodData}
            <div use:scrollReveal={{ delay: 80 }} class="motion-item fade-up w-full">
                <BloodDrive bloodData={data.bloodData} updatedAt={data.updatedAt} />
            </div>
        {/if}
    </section>

    <!-- 6. HIGH-CONVERSION REACH OUT SECTION -->
    <ContactSection />
</div>
