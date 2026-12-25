<script lang="ts">
    import { experiences, skills, education, achievements } from '$lib/data';
    import { Briefcase, MapPin, Sparkles, GraduationCap, Trophy, X } from 'lucide-svelte';
    import { onMount } from 'svelte';
    import { tilt } from '$lib/actions/tilt';
    import { spotlight } from '$lib/actions/spotlight';
    import { formatDate, highlightImpact } from '$lib/utils';
    import Icon from '@iconify/svelte';

    let selectedSkill = $state<string | null>(null);
    let hoveredSkill = $state<string | null>(null);
    let activeHash = $state<string>('');

    let activeSkill = $derived(selectedSkill ?? hoveredSkill);

    const uniqueRoleSkills = Array.from(new Set(experiences.flatMap((job) => job.skills)));

    let matchingRoleCount = $derived(
        activeSkill
            ? experiences.filter((job) =>
                  job.skills.some((s) => s.toLowerCase() === activeSkill?.toLowerCase())
              ).length
            : experiences.length
    );

    function getSkillIcon(name: string): string | undefined {
        return skills.find((s) => s.name.toLowerCase() === name.toLowerCase())?.icon;
    }

    function toggleSkillFilter(skill: string) {
        selectedSkill = selectedSkill?.toLowerCase() === skill.toLowerCase() ? null : skill;
    }

    function reveal(node: HTMLElement) {
        if (
            typeof window !== 'undefined' &&
            window.matchMedia &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
            node.classList.add('active');
            return { destroy() {} };
        }
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        node.classList.add('active');
                        observer.unobserve(node);
                    }
                });
            },
            { threshold: 0.05 }
        );
        observer.observe(node);
        return {
            destroy() {
                observer.disconnect();
            }
        };
    }

    onMount(() => {
        if (typeof window !== 'undefined') {
            activeHash = window.location.hash.replace('#', '');
            if (activeHash) {
                const target = document.getElementById(activeHash);
                if (target) {
                    setTimeout(() => {
                        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }, 300);
                }
            }
        }
    });
</script>

<div class="relative min-h-screen pt-12 pb-24 overflow-x-hidden">
    <div class="absolute inset-0 -z-10 h-full w-full bg-studio-grid pointer-events-none">
        <div class="absolute right-10 top-20 h-[360px] w-[360px] rounded-full bg-primary-500/12 blur-[130px]"></div>
        <div class="absolute left-10 bottom-20 h-[320px] w-[320px] rounded-full bg-emerald-500/10 blur-[130px]"></div>
    </div>

    <div class="container mx-auto px-4 max-w-5xl relative z-10">
        <!-- Header -->
        <header class="mb-12 text-center space-y-4">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/10 text-primary-600 dark:text-primary-400 text-xs font-mono font-semibold uppercase tracking-widest border border-primary-500/20">
                <Sparkles class="size-3.5" /> Career Trajectory
            </div>
            <h1 class="text-4xl md:text-6xl font-bold tracking-[-0.03em] text-zinc-950 dark:text-white">
                Professional <span class="font-editorial italic font-normal text-primary-600 dark:text-primary-400">Experience</span>
            </h1>
            <p class="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
                Shipping production generative AI platforms, autonomous multi-agent research pipelines, global payment portals, and secure cloud infrastructure.
            </p>

            <!-- Interactive Cross-Role Skill Filter Bar -->
            <div class="pt-4 space-y-3 max-w-3xl mx-auto">
                <div class="flex flex-wrap justify-center gap-1.5" role="group" aria-label="Highlight experience by skill">
                    {#each uniqueRoleSkills as skill}
                        {@const isActive = activeSkill?.toLowerCase() === skill.toLowerCase()}
                        {@const icon = getSkillIcon(skill)}
                        <button
                            type="button"
                            onclick={() => toggleSkillFilter(skill)}
                            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 border cursor-pointer
                            {isActive
                                ? 'bg-primary-600 text-white border-primary-600 shadow-sm'
                                : 'bg-white/90 dark:bg-[#111115] border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:border-primary-500/60'}"
                        >
                            {#if icon}
                                <Icon icon={icon} class="text-sm" />
                            {/if}
                            <span>{skill}</span>
                        </button>
                    {/each}
                </div>

                {#if activeSkill}
                    <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-600/10 text-primary-700 dark:text-primary-300 border border-primary-500/25 text-xs font-mono">
                        <span>Highlighting <strong>{activeSkill}</strong> across {matchingRoleCount} {matchingRoleCount === 1 ? 'role' : 'roles'}</span>
                        {#if selectedSkill}
                            <button
                                type="button"
                                onclick={() => (selectedSkill = null)}
                                class="p-0.5 rounded-full hover:bg-primary-500/20 cursor-pointer"
                                aria-label="Clear skill filter"
                            >
                                <X class="size-3.5" />
                            </button>
                        {/if}
                    </div>
                {/if}
            </div>
        </header>

        <!-- Timeline Container -->
        <div class="relative space-y-14">
            <!-- Vertical Spine -->
            <div class="absolute left-6 md:left-1/2 top-4 bottom-4 w-px bg-gradient-to-b from-primary-500/60 via-zinc-300 dark:via-white/15 to-transparent -translate-x-1/2"></div>

            {#each experiences as job, i (job.id)}
                {@const isHighlighted = activeHash === job.id}
                {@const matchesActiveSkill =
                    activeSkill !== null &&
                    job.skills.some((s) => s.toLowerCase() === activeSkill?.toLowerCase())}
                {@const isDimmed = activeSkill !== null && !matchesActiveSkill}

                <div
                    use:reveal
                    id={job.id}
                    class="reveal-item relative flex flex-col md:flex-row gap-8 items-start group transition-opacity duration-300 {isDimmed ? 'opacity-45' : 'opacity-100'}"
                    class:md:flex-row-reverse={i % 2 !== 0}
                >
                    <!-- Timeline Node Indicator -->
                    <div
                        class="absolute left-6 md:left-1/2 w-4 h-4 rounded-full border-[3px] border-[#fafafa] dark:border-[#09090b] -translate-x-1/2 mt-6 z-20 transition-all duration-300 shadow-sm group-hover:scale-125 {matchesActiveSkill ? 'scale-125 ring-4 ring-primary-500/40' : ''}"
                        style="background-color: {job.color || '#2563eb'}"
                    ></div>

                    <!-- Date Column (Desktop) -->
                    <div
                        class="hidden md:block w-1/2 pt-4 px-8"
                        class:text-left={i % 2 !== 0}
                        class:text-right={i % 2 === 0}
                    >
                        <span
                            class="font-mono text-xs font-bold tracking-wider px-3 py-1.5 rounded-xl bg-white dark:bg-[#111115] border border-zinc-200/90 dark:border-white/10 shadow-xs inline-block tabular-nums text-zinc-700 dark:text-zinc-300"
                        >
                            {formatDate(job.startDate)} — {formatDate(job.endDate)}
                        </span>
                    </div>

                    <!-- Experience Card Column -->
                    <div class="w-full md:w-1/2 pl-14 md:pl-0">
                        <!-- Mobile Date -->
                        <div class="md:hidden font-mono text-xs font-bold tracking-wider mb-3">
                            <span class="px-2.5 py-1 rounded-lg bg-white dark:bg-[#111115] border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-300 tabular-nums">
                                {formatDate(job.startDate)} — {formatDate(job.endDate)}
                            </span>
                        </div>

                        <div
                            use:tilt={{ max: 2.5, scale: 1.008 }}
                            use:spotlight
                            class="relative p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#111115] border border-zinc-200/90 dark:border-white/10 shadow-lg shadow-black/5 dark:shadow-black/30 hover:border-primary-500/40 transition-all duration-300 overflow-hidden group/card
                            {isHighlighted ? 'ring-2 ring-primary-500 shadow-primary-500/15' : ''}
                            {matchesActiveSkill ? 'border-primary-500/70 ring-1 ring-primary-500/30' : ''}"
                        >
                            <div
                                class="absolute top-0 left-0 right-0 h-[3px]"
                                style="background-color: {job.color || '#2563eb'};"
                            ></div>

                            {#if job.logo}
                                <img
                                    src={job.logo}
                                    alt=""
                                    class="absolute -right-8 -bottom-8 w-36 h-36 opacity-[0.03] dark:opacity-[0.05] grayscale rotate-12 pointer-events-none z-0"
                                />
                            {/if}

                            <header class="mb-4 relative z-10 flex justify-between items-start gap-4">
                                <div>
                                    <h3 class="text-lg sm:text-xl font-bold text-zinc-950 dark:text-white tracking-tight group-hover/card:text-primary-600 dark:group-hover/card:text-primary-400 transition-colors">
                                        {job.role}
                                    </h3>
                                    <div class="flex flex-wrap items-center gap-2 text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm mt-1">
                                        <div class="flex items-center gap-1.5 font-semibold text-zinc-800 dark:text-zinc-200">
                                            <Briefcase class="size-3.5 text-primary-500" />
                                            <span>{job.company}</span>
                                        </div>
                                        <span>•</span>
                                        <div class="flex items-center gap-1">
                                            <MapPin class="size-3.5 text-zinc-400" />
                                            <span>{job.location}</span>
                                        </div>
                                    </div>
                                </div>

                                {#if job.logo}
                                    <div class="bg-white p-1.5 rounded-xl shadow-xs border border-zinc-200/80 flex-shrink-0">
                                        <img src={job.logo} alt="{job.company} Logo" class="w-9 h-9 object-contain" />
                                    </div>
                                {/if}
                            </header>

                            <ul class="space-y-2.5 text-zinc-700 dark:text-zinc-300 text-sm leading-relaxed mb-5 relative z-10">
                                {#each job.description as item}
                                    <li class="flex items-start gap-2.5">
                                        <span class="size-1.5 rounded-full bg-primary-500 mt-2 flex-shrink-0"></span>
                                        <span>{@html highlightImpact(item)}</span>
                                    </li>
                                {/each}
                            </ul>

                            <footer class="flex flex-wrap gap-1.5 relative z-10 pt-4 border-t border-zinc-100 dark:border-white/[0.07]">
                                {#each job.skills as skill}
                                    {@const icon = getSkillIcon(skill)}
                                    {@const isCurrent = activeSkill?.toLowerCase() === skill.toLowerCase()}
                                    <button
                                        type="button"
                                        class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all duration-200 border cursor-pointer
                                        {isCurrent
                                            ? 'bg-primary-600 text-white border-primary-600 shadow-sm'
                                            : 'bg-zinc-100 dark:bg-white/[0.05] border-zinc-200/80 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:border-primary-500'}"
                                        onmouseenter={() => (hoveredSkill = skill)}
                                        onmouseleave={() => (hoveredSkill = null)}
                                        onclick={() => toggleSkillFilter(skill)}
                                    >
                                        {#if icon}
                                            <Icon icon={icon} class="text-xs" />
                                        {/if}
                                        {skill}
                                    </button>
                                {/each}
                            </footer>
                        </div>
                    </div>
                </div>
            {/each}
        </div>

        <!-- Education & Achievements Summary Grid -->
        <section class="mt-20 pt-12 border-t border-zinc-200/80 dark:border-white/[0.08] grid grid-cols-1 md:grid-cols-12 gap-6">
            <div class="md:col-span-8 space-y-4">
                <div class="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-primary-600 dark:text-primary-400">
                    <GraduationCap class="size-4" /> Education
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {#each education as edu}
                        <div
                            use:spotlight
                            class="p-5 rounded-2xl bg-white dark:bg-[#111115] border border-zinc-200/90 dark:border-white/10 space-y-2"
                        >
                            <div class="font-mono text-[11px] text-primary-600 dark:text-primary-400 font-semibold tabular-nums">
                                {formatDate(edu.startDate)} — {formatDate(edu.endDate)}
                            </div>
                            <h3 class="text-base font-bold text-zinc-950 dark:text-white leading-snug">
                                {edu.degree}
                            </h3>
                            <p class="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                                {edu.institution}
                            </p>
                            {#if edu.specialization}
                                <span class="inline-block px-2.5 py-0.5 rounded-md font-mono text-[11px] bg-zinc-100 dark:bg-white/[0.06] text-zinc-700 dark:text-zinc-300 border border-zinc-200/80 dark:border-white/10">
                                    {edu.specialization}
                                </span>
                            {/if}
                        </div>
                    {/each}
                </div>
            </div>

            <div class="md:col-span-4 space-y-4">
                <div class="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                    <Trophy class="size-4" /> Recognition
                </div>
                <div
                    use:spotlight
                    class="p-5 rounded-2xl bg-white dark:bg-[#111115] border border-zinc-200/90 dark:border-white/10 space-y-3 h-[calc(100%-2rem)] flex flex-col justify-center"
                >
                    {#each achievements as item}
                        <div class="flex items-start gap-2.5">
                            <span class="size-2 rounded-full bg-amber-500 mt-1.5 shrink-0"></span>
                            <p class="text-sm font-bold text-zinc-900 dark:text-white leading-snug">
                                {item}
                            </p>
                        </div>
                    {/each}
                    <div class="flex items-start gap-2.5 pt-2 border-t border-zinc-100 dark:border-white/[0.07]">
                        <span class="size-2 rounded-full bg-primary-500 mt-1.5 shrink-0"></span>
                        <p class="text-sm font-semibold text-zinc-700 dark:text-zinc-300 leading-snug">
                            1st Place (out of 50+ teams) – Visa APAC Case Competition
                        </p>
                    </div>
                </div>
            </div>
        </section>
    </div>
</div>

<style>
    .reveal-item {
        opacity: 0;
        transform: translateY(24px);
        transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
    }
    :global(.reveal-item.active) {
        opacity: 1;
        transform: translateY(0);
    }
    @media (prefers-reduced-motion: reduce) {
        .reveal-item {
            opacity: 1 !important;
            transform: none !important;
            transition: none !important;
        }
    }
</style>
