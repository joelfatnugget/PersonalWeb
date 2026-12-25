<script lang="ts">
    import { onMount } from 'svelte';
    import { projects, type Project } from '$lib/data';
    import { filterProjects, findProjectByHash } from '$lib/utils';
    import { spotlight } from '$lib/actions/spotlight';
    import Icon from '@iconify/svelte';
    import { ExternalLink, ArrowUpRight, Search, X, Sparkles, Layers } from 'lucide-svelte';
    import { fly, fade } from 'svelte/transition';
    import { cubicOut } from 'svelte/easing';

    let category = $state('All');
    let searchQuery = $state('');
    let selectedProject = $state<Project | null>(null);

    const categories = ['All', 'Python', 'React', 'Docker', 'Next.js', 'Payments', 'TypeScript'];

    let filtered = $derived(filterProjects(projects, searchQuery, category));

    function openModal(project: Project) {
        selectedProject = project;
        if (typeof window !== 'undefined') {
            history.pushState(null, '', '#' + project.id);
        }
    }

    function closeModal() {
        selectedProject = null;
        if (typeof window !== 'undefined') {
            history.pushState(null, '', window.location.pathname + window.location.search);
        }
    }

    function syncWithHash() {
        if (typeof window !== 'undefined' && window.location.hash) {
            const found = findProjectByHash(window.location.hash, projects);
            if (found) {
                selectedProject = found;
            }
        }
    }

    function handleKeydown(e: KeyboardEvent) {
        if (e.key === 'Escape' && selectedProject) {
            e.preventDefault();
            closeModal();
        }
    }

    $effect(() => {
        if (typeof document !== 'undefined') {
            document.body.style.overflow = selectedProject ? 'hidden' : '';
        }
    });

    onMount(() => {
        syncWithHash();
        window.addEventListener('hashchange', syncWithHash);
        window.addEventListener('keydown', handleKeydown);
        return () => {
            window.removeEventListener('hashchange', syncWithHash);
            window.removeEventListener('keydown', handleKeydown);
            if (typeof document !== 'undefined') {
                document.body.style.overflow = '';
            }
        };
    });
</script>

<div class="relative min-h-screen">
    <div class="absolute inset-0 -z-10 h-full w-full bg-studio-grid pointer-events-none"></div>

    <div class="container mx-auto px-4 py-12 md:py-20 max-w-6xl relative z-10">
        <!-- Header -->
        <header class="mb-14 text-center space-y-4 max-w-3xl mx-auto">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/10 text-primary-600 dark:text-primary-400 text-xs font-mono font-semibold uppercase tracking-widest border border-primary-500/20">
                <Layers class="size-3.5" /> Bento Gallery
            </div>
            <h1 class="text-4xl md:text-6xl font-bold tracking-[-0.03em] text-zinc-950 dark:text-white">
                Selected Work &amp; <span class="font-editorial italic font-normal text-primary-600 dark:text-primary-400">Projects</span>
            </h1>
            <p class="text-zinc-600 dark:text-zinc-400 text-base sm:text-lg leading-relaxed">
                An interactive showcase of microservices, payment industry deep-dives, civic telemetry trackers, and modern web architecture.
            </p>

            <!-- Search Bar & Filter Chips -->
            <div class="pt-4 space-y-4">
                <div class="relative max-w-md mx-auto">
                    <Search class="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-zinc-400" />
                    <input
                        type="text"
                        placeholder="Search projects by tech, keyword, or title..."
                        bind:value={searchQuery}
                        class="w-full pl-11 pr-10 py-3 rounded-2xl bg-white dark:bg-[#111115] border border-zinc-200/90 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm shadow-xs transition-all text-zinc-900 dark:text-white placeholder:text-zinc-400"
                        aria-label="Search projects by tech, keyword, or title"
                    />
                    {#if searchQuery}
                        <button
                            type="button"
                            onclick={() => (searchQuery = '')}
                            class="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
                            aria-label="Clear search query"
                        >
                            <X class="size-4" />
                        </button>
                    {/if}
                </div>

                <div class="flex flex-wrap justify-center gap-2" role="group" aria-label="Filter projects by technology">
                    {#each categories as cat}
                        <button
                            type="button"
                            class="px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 border cursor-pointer
                            {category === cat
                                ? 'bg-zinc-950 text-white border-zinc-950 dark:bg-white dark:text-zinc-950 dark:border-white shadow-sm'
                                : 'bg-white dark:bg-[#111115] border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:border-primary-500/60 hover:text-zinc-950 dark:hover:text-white'}"
                            onclick={() => (category = cat)}
                        >
                            {cat}
                        </button>
                    {/each}
                </div>
            </div>
        </header>

        <!-- Balanced Bento Grid Layout -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 grid-flow-row-dense items-stretch">
            {#each filtered as project, i (project.id)}
                {@const isFeatured = project.featured && searchQuery === '' && category === 'All'}
                <div
                    id={project.id}
                    use:spotlight
                    class="group relative flex flex-col bg-white dark:bg-[#111115] border border-zinc-200/90 dark:border-white/10 rounded-3xl overflow-hidden hover:border-primary-500/50 hover:shadow-2xl transition-all duration-300 cursor-pointer h-full justify-between
                    {isFeatured ? 'md:col-span-2' : ''}"
                    in:fly={{ y: 24, duration: 450, delay: i * 60, easing: cubicOut }}
                    onclick={() => openModal(project)}
                    onkeydown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            openModal(project);
                        }
                    }}
                    role="button"
                    tabindex="0"
                    aria-haspopup="dialog"
                    aria-label="View details for {project.title}"
                >
                    <div class="relative w-full aspect-video bg-zinc-950 overflow-hidden border-b border-zinc-200/60 dark:border-white/[0.06] flex-shrink-0">
                        <img
                            src={project.image}
                            alt={project.title}
                            class="w-full h-full object-cover object-top transform group-hover:scale-105 transition-transform duration-700 ease-out"
                        />

                        <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-start justify-between p-4">
                            {#if project.featured}
                                <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-zinc-950/80 backdrop-blur-md text-white text-[11px] font-mono font-semibold border border-white/15">
                                    <Sparkles class="size-3 text-primary-400" /> Featured
                                </span>
                            {:else}
                                <div></div>
                            {/if}

                            <div class="flex items-center gap-2">
                                {#if project.github}
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        class="p-2 rounded-full bg-black/60 backdrop-blur-md text-white hover:bg-primary-600 transition-colors border border-white/15"
                                        title="View Source Code"
                                        aria-label="View Source Code on GitHub"
                                        onclick={(e) => e.stopPropagation()}
                                    >
                                        <Icon icon="simple-icons:github" class="text-sm" />
                                    </a>
                                {/if}
                                {#if project.link}
                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        class="p-2 rounded-full bg-black/60 backdrop-blur-md text-white hover:bg-primary-600 transition-colors border border-white/15"
                                        title="Live Demo"
                                        aria-label="Open Live Demo"
                                        onclick={(e) => e.stopPropagation()}
                                    >
                                        <ExternalLink class="size-4" />
                                    </a>
                                {/if}
                            </div>
                        </div>
                    </div>

                    <div class="relative z-10 p-6 flex flex-col flex-grow justify-between space-y-4">
                        <div>
                            <h3 class="text-xl font-bold text-zinc-950 dark:text-white tracking-tight group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                                {project.title}
                            </h3>
                            <p class="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed mt-2 line-clamp-3">
                                {project.description}
                            </p>
                        </div>

                        <div class="pt-4 border-t border-zinc-100 dark:border-white/[0.07] flex flex-wrap gap-2 items-center justify-between mt-auto">
                            <div class="flex flex-wrap gap-1.5">
                                {#each project.tags as tag}
                                    <span class="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-white/[0.05] text-zinc-700 dark:text-zinc-300 font-mono text-[11px] font-medium border border-zinc-200/80 dark:border-white/[0.08]">
                                        {tag}
                                    </span>
                                {/each}
                            </div>

                            <span class="inline-flex items-center gap-1 text-xs font-bold text-primary-600 dark:text-primary-400 group-hover:translate-x-0.5 transition-transform">
                                Details <ArrowUpRight class="size-3.5" />
                            </span>
                        </div>
                    </div>
                </div>
            {/each}
        </div>

        {#if filtered.length === 0}
            <div class="text-center py-20 space-y-4" in:fade>
                <p class="text-zinc-500 text-base">No projects match your filter criteria.</p>
                <button
                    type="button"
                    onclick={() => {
                        category = 'All';
                        searchQuery = '';
                    }}
                    class="px-5 py-2.5 rounded-xl bg-primary-600 text-white font-semibold text-sm hover:bg-primary-500 transition-colors cursor-pointer"
                >
                    Reset Filters
                </button>
            </div>
        {/if}
    </div>
</div>

<!-- Detailed Project Modal -->
{#if selectedProject}
    <div
        class="fixed inset-0 z-50 flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
    >
        <button
            type="button"
            class="fixed inset-0 bg-black/75 backdrop-blur-md cursor-default border-none w-full h-full"
            onclick={closeModal}
            aria-label="Close project modal backdrop"
        ></button>

        <div
            class="relative z-10 bg-white dark:bg-[#111115] border border-zinc-200 dark:border-white/10 rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl space-y-6 p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
        >
            <button
                type="button"
                onclick={closeModal}
                class="absolute top-5 right-5 p-2 rounded-full bg-zinc-100 dark:bg-white/10 hover:bg-zinc-200 dark:hover:bg-white/20 text-zinc-700 dark:text-zinc-200 transition-colors cursor-pointer"
                aria-label="Close modal"
            >
                <X class="size-5" />
            </button>

            <div class="rounded-2xl overflow-hidden aspect-video bg-zinc-950 border border-zinc-200 dark:border-white/10">
                <img src={selectedProject.image} alt={selectedProject.title} class="w-full h-full object-cover object-top" />
            </div>

            <div class="space-y-4">
                <h2 id="modal-project-title" class="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
                    {selectedProject.title}
                </h2>

                <p class="text-zinc-600 dark:text-zinc-300 leading-relaxed text-sm sm:text-base">
                    {selectedProject.description}
                </p>

                <div class="flex flex-wrap gap-2 pt-1">
                    {#each selectedProject.tags as tag}
                        <span class="px-3 py-1 rounded-lg bg-zinc-100 dark:bg-white/[0.06] font-mono text-xs font-medium text-zinc-700 dark:text-zinc-300 border border-zinc-200/80 dark:border-white/10">
                            {tag}
                        </span>
                    {/each}
                </div>

                <div class="flex flex-wrap gap-3 pt-4 border-t border-zinc-200 dark:border-white/10">
                    {#if selectedProject.github}
                        <a
                            href={selectedProject.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 font-bold text-sm hover:opacity-90 transition-opacity"
                        >
                            <Icon icon="simple-icons:github" class="text-base" />
                            View Source Code
                        </a>
                    {/if}
                    {#if selectedProject.link}
                        <a
                            href={selectedProject.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-600 text-white font-bold text-sm hover:bg-primary-500 transition-colors"
                        >
                            Live Demo <ExternalLink class="size-4" />
                        </a>
                    {/if}
                </div>
            </div>
        </div>
    </div>
{/if}
