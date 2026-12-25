<script lang="ts">
    import '../app.css';
    import { page } from '$app/stores';
    import { onMount } from 'svelte';
    import { fly } from 'svelte/transition';
    import { cubicOut } from 'svelte/easing';
    import Navbar from '$lib/components/Navbar.svelte';
    import Footer from '$lib/components/Footer.svelte';
    import Dock from '$lib/components/Dock.svelte';
    import favicon from '$lib/assets/favicon.svg';

    let { children } = $props();
    let prefersReducedMotion = $state(false);

    onMount(() => {
        if (typeof window !== 'undefined' && window.matchMedia) {
            const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
            prefersReducedMotion = mediaQuery.matches;
            const listener = (e: MediaQueryListEvent) => {
                prefersReducedMotion = e.matches;
            };
            mediaQuery.addEventListener('change', listener);
            return () => mediaQuery.removeEventListener('change', listener);
        }
    });
</script>

<svelte:head>
    <title>Joel Tan | Generative AI & Fullstack Engineer</title>
    <link rel="icon" href={favicon} />
</svelte:head>

<div class="no-print">
    <Navbar />
</div>

<main class="min-h-screen pt-16 pb-10 md:pb-12 md:pl-20 lg:pl-24 overflow-x-hidden bg-[#fafafa] dark:bg-[#09090b] text-zinc-950 dark:text-zinc-50 transition-colors duration-300">
    {#key $page.url.pathname}
        <div
            in:fly={prefersReducedMotion ? { duration: 0 } : { y: 16, duration: 350, delay: 60, easing: cubicOut }}
            class="w-full h-full"
        >
            {@render children()}
        </div>
    {/key}
</main>

<div class="no-print md:pl-20 lg:pl-24">
    <Footer />
</div>

<div class="no-print">
    <Dock />
</div>
