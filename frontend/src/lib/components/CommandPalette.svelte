<script lang="ts">
    import { onMount, tick } from 'svelte';
    import { goto } from '$app/navigation';
    import { experiences, projects, personalInfo } from '$lib/data';
    import { searchPortfolio, updatePaletteIndex } from '$lib/utils';
    import {
        Search,
        Moon,
        Sun,
        FileText,
        Briefcase,
        FolderGit2,
        Copy,
        Check,
        ArrowRight,
        X,
        Sparkles,
        ExternalLink,
        CornerDownLeft,
        Download,
        Mail
    } from 'lucide-svelte';

    let { open = $bindable(false) } = $props();

    let query = $state('');
    let selectedIndex = $state(0);
    let copied = $state(false);
    let isDarkMode = $state(false);
    let inputElement = $state<HTMLInputElement | null>(null);

    let searchResults = $derived(searchPortfolio(query, experiences, projects));

    const quickNavItems = [
        { label: 'Go to Home', url: '/', hint: '/' },
        { label: 'Go to Experience', url: '/experience', hint: '/experience' },
        { label: 'Visit Technical Blog', url: 'https://blog.joelfatnugget.xyz/', hint: 'blog.joelfatnugget.xyz', external: true },
        { label: 'Go to Projects', url: '/projects', hint: '/projects' },
        { label: 'Go to Resume', url: '/resume', hint: '/resume' },
        { label: 'Go to Applications', url: '/applications', hint: '/applications' },
        { label: 'Start a Conversation', url: '/#contact', hint: '#contact' }
    ];

    let totalSelectable = $derived(
        query.trim() !== '' ? searchResults.length : quickNavItems.length
    );

    $effect(() => {
        if (query !== undefined) {
            selectedIndex = 0;
        }
    });

    $effect(() => {
        if (open) {
            tick().then(() => {
                inputElement?.focus();
            });
        }
    });

    function checkDarkMode() {
        if (typeof document !== 'undefined') {
            isDarkMode = document.documentElement.classList.contains('dark');
        }
    }

    function toggleDarkMode() {
        if (typeof document !== 'undefined') {
            isDarkMode = !isDarkMode;
            if (isDarkMode) {
                document.documentElement.classList.add('dark');
                document.documentElement.setAttribute('data-mode', 'dark');
                localStorage.theme = 'dark';
            } else {
                document.documentElement.classList.remove('dark');
                document.documentElement.setAttribute('data-mode', 'light');
                localStorage.theme = 'light';
            }
        }
    }

    function copyToClipboard(text: string) {
        if (typeof navigator !== 'undefined' && navigator.clipboard) {
            navigator.clipboard.writeText(text);
            copied = true;
            setTimeout(() => (copied = false), 2000);
        }
    }

    function navigate(url: string) {
        open = false;
        query = '';
        if (url.startsWith('http') || url.endsWith('.pdf')) {
            window.open(url, '_blank', 'noopener,noreferrer');
        } else {
            goto(url);
        }
    }

    function executeSelection() {
        if (query.trim() !== '') {
            if (searchResults.length > 0 && selectedIndex < searchResults.length) {
                navigate(searchResults[selectedIndex].url);
            }
        } else {
            if (quickNavItems.length > 0 && selectedIndex < quickNavItems.length) {
                navigate(quickNavItems[selectedIndex].url);
            }
        }
    }

    function handleKeydown(e: KeyboardEvent) {
        if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
            e.preventDefault();
            open = !open;
            return;
        }

        if (!open) return;

        if (e.key === 'Escape') {
            e.preventDefault();
            open = false;
        } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            selectedIndex = updatePaletteIndex(selectedIndex, e.key, totalSelectable);
        } else if (e.key === 'Enter') {
            e.preventDefault();
            executeSelection();
        }
    }

    onMount(() => {
        checkDarkMode();
        window.addEventListener('keydown', handleKeydown);
        return () => window.removeEventListener('keydown', handleKeydown);
    });
</script>

{#if open}
    <div
        class="fixed inset-0 z-50 flex items-start justify-center pt-16 md:pt-24 px-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="command-palette-title"
    >
        <button
            type="button"
            class="fixed inset-0 bg-black/65 backdrop-blur-sm transition-opacity cursor-default border-none w-full h-full"
            onclick={() => (open = false)}
            aria-label="Close search overlay"
        ></button>

        <div
            class="relative z-10 w-full max-w-2xl bg-white dark:bg-[#111115] border border-zinc-200 dark:border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
        >
            <h2 id="command-palette-title" class="sr-only">Quick Command Palette and Search</h2>

            <div class="flex items-center px-4 py-3.5 border-b border-zinc-200 dark:border-white/10 gap-3">
                <Search class="size-5 text-zinc-400" />
                <input
                    bind:this={inputElement}
                    type="text"
                    placeholder="Search experience, IPVMC, FastAPI, projects, or blog..."
                    bind:value={query}
                    class="w-full bg-transparent text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none text-sm sm:text-base"
                    aria-label="Search portfolio"
                />
                {#if query}
                    <button
                        type="button"
                        onclick={() => (query = '')}
                        class="p-1 rounded-md text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
                        aria-label="Clear search input"
                    >
                        <X class="size-4" />
                    </button>
                {/if}
                <kbd class="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-mono text-zinc-500 bg-zinc-100 dark:bg-white/[0.06] rounded border border-zinc-200 dark:border-white/10">
                    ESC
                </kbd>
            </div>

            <div class="overflow-y-auto p-2 space-y-4">
                {#if query.trim() !== ''}
                    {#if searchResults.length > 0}
                        <div class="space-y-1" role="listbox" aria-label="Search results">
                            <div class="px-3 text-[11px] font-mono font-semibold uppercase tracking-wider text-zinc-400 py-1">
                                Search Results ({searchResults.length})
                            </div>
                            {#each searchResults as item, index}
                                {@const isSelected = index === selectedIndex}
                                <button
                                    type="button"
                                    role="option"
                                    aria-selected={isSelected}
                                    class="w-full flex items-center justify-between p-3 rounded-xl text-left transition-colors cursor-pointer group {isSelected ? 'bg-primary-500/10 border border-primary-500/30' : 'hover:bg-zinc-100 dark:hover:bg-white/[0.05]'}"
                                    onclick={() => navigate(item.url)}
                                    onmouseenter={() => (selectedIndex = index)}
                                >
                                    <div class="flex items-center gap-3 overflow-hidden">
                                        {#if item.type === 'page'}
                                            <FileText class="size-4 text-primary-500 flex-shrink-0" />
                                        {:else if item.type === 'experience'}
                                            <Briefcase class="size-4 text-emerald-500 flex-shrink-0" />
                                        {:else}
                                            <FolderGit2 class="size-4 text-amber-500 flex-shrink-0" />
                                        {/if}
                                        <div class="truncate">
                                            <div class="text-sm font-semibold text-zinc-900 dark:text-white group-hover:text-primary-500 transition-colors">
                                                {item.title}
                                            </div>
                                            <div class="text-xs text-zinc-500 truncate">
                                                {item.description}
                                            </div>
                                        </div>
                                    </div>
                                    <div class="flex items-center gap-2">
                                        {#if isSelected}
                                            <CornerDownLeft class="size-3.5 text-primary-500" />
                                        {/if}
                                        <ArrowRight class="size-4 text-zinc-400 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                                    </div>
                                </button>
                            {/each}
                        </div>
                    {:else}
                        <div class="p-8 text-center text-zinc-400 text-sm">
                            No results found for "<span class="text-zinc-900 dark:text-white font-medium">{query}</span>"
                        </div>
                    {/if}
                {:else}
                    <div class="space-y-1" role="listbox" aria-label="Navigation shortcuts">
                        <div class="px-3 text-[11px] font-mono font-semibold uppercase tracking-wider text-zinc-400 py-1">
                            Navigation
                        </div>
                        {#each quickNavItems as item, index}
                            {@const isSelected = index === selectedIndex}
                            <button
                                type="button"
                                role="option"
                                aria-selected={isSelected}
                                class="w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-colors cursor-pointer {isSelected ? 'bg-primary-500/10 border border-primary-500/30' : 'hover:bg-zinc-100 dark:hover:bg-white/[0.05]'}"
                                onclick={() => navigate(item.url)}
                                onmouseenter={() => (selectedIndex = index)}
                            >
                                <div class="flex items-center gap-2">
                                    <span class="text-sm font-medium text-zinc-800 dark:text-zinc-200">{item.label}</span>
                                    {#if item.external}
                                        <ExternalLink class="size-3 text-primary-500" />
                                    {/if}
                                </div>
                                <div class="flex items-center gap-2">
                                    {#if isSelected}
                                        <CornerDownLeft class="size-3 text-primary-500" />
                                    {/if}
                                    <span class="text-xs text-zinc-400 font-mono">{item.hint}</span>
                                </div>
                            </button>
                        {/each}
                    </div>

                    <div class="space-y-1">
                        <div class="px-3 text-[11px] font-mono font-semibold uppercase tracking-wider text-zinc-400 py-1">
                            Quick Actions
                        </div>
                        <button
                            type="button"
                            class="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-zinc-100 dark:hover:bg-white/[0.05] text-left transition-colors cursor-pointer"
                            onclick={() => navigate('/Joel_Tan_Resume.pdf')}
                        >
                            <div class="flex items-center gap-2">
                                <Download class="size-4 text-primary-500" />
                                <span class="text-sm font-medium text-zinc-800 dark:text-zinc-200">Download Updated Resume PDF</span>
                            </div>
                            <span class="text-xs text-zinc-400 font-mono">PDF</span>
                        </button>

                        <button
                            type="button"
                            class="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-zinc-100 dark:hover:bg-white/[0.05] text-left transition-colors cursor-pointer"
                            onclick={() => copyToClipboard(personalInfo.email)}
                        >
                            <div class="flex items-center gap-2">
                                {#if copied}
                                    <Check class="size-4 text-emerald-500" />
                                    <span class="text-sm font-medium text-emerald-600 dark:text-emerald-400">Email Copied</span>
                                {:else}
                                    <Copy class="size-4 text-zinc-400" />
                                    <span class="text-sm font-medium text-zinc-800 dark:text-zinc-200">Copy Contact Email</span>
                                {/if}
                            </div>
                            <span class="text-xs text-zinc-400 font-mono">{personalInfo.email}</span>
                        </button>

                        <button
                            type="button"
                            class="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-zinc-100 dark:hover:bg-white/[0.05] text-left transition-colors cursor-pointer"
                            onclick={toggleDarkMode}
                        >
                            <div class="flex items-center gap-2">
                                {#if isDarkMode}
                                    <Sun class="size-4 text-amber-400" />
                                    <span class="text-sm font-medium text-zinc-800 dark:text-zinc-200">Switch to Light Mode</span>
                                {:else}
                                    <Moon class="size-4 text-primary-500" />
                                    <span class="text-sm font-medium text-zinc-800 dark:text-zinc-200">Switch to Dark Mode</span>
                                {/if}
                            </div>
                            <span class="text-xs text-zinc-400 font-mono">Theme</span>
                        </button>
                    </div>
                {/if}
            </div>

            <div class="px-4 py-2.5 bg-zinc-50 dark:bg-[#09090b] border-t border-zinc-200 dark:border-white/10 flex items-center justify-between text-xs text-zinc-500">
                <div class="flex items-center gap-2">
                    <Sparkles class="size-3 text-primary-500" />
                    <span>Quick Navigation & Search</span>
                </div>
                <div class="hidden sm:flex items-center gap-4">
                    <span>Use <kbd class="font-mono bg-zinc-200 dark:bg-white/10 px-1 py-0.5 rounded text-[11px]">↑</kbd> <kbd class="font-mono bg-zinc-200 dark:bg-white/10 px-1 py-0.5 rounded text-[11px]">↓</kbd></span>
                    <span>Press <kbd class="font-mono bg-zinc-200 dark:bg-white/10 px-1.5 py-0.5 rounded text-[11px]">ESC</kbd> to exit</span>
                </div>
            </div>
        </div>
    </div>
{/if}
