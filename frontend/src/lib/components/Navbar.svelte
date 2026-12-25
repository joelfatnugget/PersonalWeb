<script lang="ts">
    import { page } from '$app/stores';
    import { onMount } from 'svelte';
    import { Search, Sun, Moon, ExternalLink, Menu, X, Mail } from 'lucide-svelte';
    import CommandPalette from './CommandPalette.svelte';

    const navLinks = [
        { href: '/', label: 'Home' },
        { href: '/experience', label: 'Experience' },
        { href: '/projects', label: 'Projects' },
        { href: 'https://blog.joelfatnugget.xyz/', label: 'Blog', external: true },
        { href: '/applications', label: 'Applications' },
        { href: '/resume', label: 'Resume' },
    ];

    let commandOpen = $state(false);
    let mobileMenuOpen = $state(false);
    let isDarkMode = $state(false);
    let scrollProgress = $state(0);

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

    function closeMobileMenu() {
        mobileMenuOpen = false;
    }

    function handleGlobalKeydown(e: KeyboardEvent) {
        if (e.key === 'Escape' && mobileMenuOpen) {
            mobileMenuOpen = false;
        }
    }

    function updateScrollProgress() {
        if (typeof document === 'undefined') return;
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        scrollProgress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
    }

    onMount(() => {
        checkDarkMode();
        updateScrollProgress();
        window.addEventListener('keydown', handleGlobalKeydown);
        window.addEventListener('scroll', updateScrollProgress, { passive: true });
        return () => {
            window.removeEventListener('keydown', handleGlobalKeydown);
            window.removeEventListener('scroll', updateScrollProgress);
        };
    });
</script>

<div class="fixed top-0 left-0 right-0 z-40 bg-white/80 dark:bg-[#09090b]/80 backdrop-blur-xl border-b border-zinc-200/70 dark:border-white/[0.08] transition-colors duration-300">
    <!-- Reading / Page Scroll Progress Indicator -->
    <div
        class="absolute top-0 left-0 right-0 h-[2px] bg-primary-500 origin-left pointer-events-none transition-transform duration-75"
        style="transform: scaleX({scrollProgress});"
        aria-hidden="true"
    ></div>

    <div class="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between max-w-7xl">
        <!-- Brand Logo -->
        <a
            href="/"
            class="text-lg md:text-xl font-bold tracking-[-0.03em] hover:opacity-80 transition-opacity flex items-center gap-0.5 text-zinc-950 dark:text-white"
            onclick={closeMobileMenu}
        >
            Joel<span class="text-primary-500">.</span>Tan
        </a>

        <!-- Desktop Navigation & Quick Tools -->
        <div class="flex items-center gap-2 sm:gap-3 md:gap-5">
            <!-- Desktop Nav Links -->
            <nav class="hidden md:flex items-center gap-1" aria-label="Desktop primary navigation">
                {#each navLinks as link}
                    {@const isActive = $page.url.pathname === link.href}
                    <a
                        href={link.href}
                        target={link.external ? '_blank' : undefined}
                        rel={link.external ? 'noopener noreferrer' : undefined}
                        class="px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 flex items-center gap-1
                        {isActive
                            ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 shadow-xs'
                            : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/[0.06]'}"
                    >
                        {link.label}
                        {#if link.external}
                            <ExternalLink class="size-3 opacity-60" />
                        {/if}
                    </a>
                {/each}
            </nav>

            <div class="h-4 w-px bg-zinc-200 dark:bg-white/10 hidden md:block"></div>

            <!-- Let's Talk CTA (Desktop) -->
            <a
                href="/#contact"
                class="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary-600 hover:bg-primary-500 text-white text-xs font-bold shadow-sm shadow-primary-600/20 transition-all hover:-translate-y-0.5"
            >
                <Mail class="size-3.5" />
                <span>Let's Talk</span>
            </a>

            <!-- Command Palette Trigger Button -->
            <button
                type="button"
                onclick={() => (commandOpen = true)}
                class="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-white/[0.05] hover:bg-zinc-200/80 dark:hover:bg-white/[0.1] text-zinc-600 dark:text-zinc-300 text-xs font-medium border border-zinc-200/80 dark:border-white/10 transition-all duration-200 group cursor-pointer"
                aria-label="Open Command Palette"
            >
                <Search class="size-3.5 group-hover:scale-110 transition-transform text-primary-500" />
                <span class="hidden sm:inline">Search</span>
                <kbd class="font-mono text-[10px] bg-white dark:bg-zinc-900 px-1.5 py-0.5 rounded border border-zinc-300 dark:border-white/15 text-zinc-500 dark:text-zinc-400">
                    ⌘K
                </kbd>
            </button>

            <!-- Light/Dark Mode Switcher -->
            <button
                type="button"
                onclick={toggleDarkMode}
                class="p-2 rounded-xl bg-zinc-100 dark:bg-white/[0.05] hover:bg-zinc-200/80 dark:hover:bg-white/[0.1] text-zinc-700 dark:text-zinc-200 border border-zinc-200/80 dark:border-white/10 transition-all duration-200 cursor-pointer"
                aria-label="Toggle Theme"
            >
                {#if isDarkMode}
                    <Sun class="size-4 text-amber-400" />
                {:else}
                    <Moon class="size-4 text-zinc-700" />
                {/if}
            </button>

            <!-- Mobile Hamburger Toggle Button -->
            <button
                type="button"
                onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
                class="md:hidden p-2 rounded-xl bg-zinc-100 dark:bg-white/[0.05] hover:bg-zinc-200/80 dark:hover:bg-white/[0.1] text-zinc-700 dark:text-zinc-200 border border-zinc-200/80 dark:border-white/10 transition-all duration-200 cursor-pointer"
                aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-drawer"
            >
                {#if mobileMenuOpen}
                    <X class="size-4" />
                {:else}
                    <Menu class="size-4" />
                {/if}
            </button>
        </div>
    </div>

    <!-- Mobile Navigation Drawer Overlay -->
    {#if mobileMenuOpen}
        <div
            id="mobile-nav-drawer"
            class="md:hidden border-t border-zinc-200/80 dark:border-white/10 bg-white/95 dark:bg-[#09090b]/95 backdrop-blur-xl px-4 py-4 space-y-2 shadow-xl"
            role="region"
            aria-label="Mobile Navigation Menu"
        >
            <nav class="flex flex-col space-y-1">
                {#each navLinks as link}
                    <a
                        href={link.href}
                        target={link.external ? '_blank' : undefined}
                        rel={link.external ? 'noopener noreferrer' : undefined}
                        onclick={closeMobileMenu}
                        class="px-4 py-3 rounded-xl text-sm font-semibold transition-colors flex items-center justify-between {$page.url.pathname === link.href ? 'bg-primary-500/10 text-primary-600 dark:text-primary-400 border border-primary-500/20' : 'text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/[0.06]'}"
                    >
                        <span>{link.label}</span>
                        {#if link.external}
                            <ExternalLink class="size-4 text-zinc-400" />
                        {/if}
                    </a>
                {/each}
                <a
                    href="/#contact"
                    onclick={closeMobileMenu}
                    class="mt-2 px-4 py-3 rounded-xl text-sm font-bold bg-primary-600 text-white flex items-center justify-center gap-2"
                >
                    <Mail class="size-4" />
                    <span>Start a Conversation</span>
                </a>
            </nav>
        </div>
    {/if}
</div>

<!-- Command Palette Modal -->
<CommandPalette bind:open={commandOpen} />
