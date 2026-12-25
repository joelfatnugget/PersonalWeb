<script lang="ts">
    import { socials } from '$lib/data';
    import Icon from '@iconify/svelte';
    import { FileText, Home, AppWindow } from 'lucide-svelte';

    let hoverIndex: number | null = $state(null);
</script>

<!--
    Responsive Dock Container
    Mobile: Fixed bottom, horizontal, centered, compact
    Desktop (md): Fixed left, vertical, centered vertically
-->
<div class="fixed z-50 transition-all duration-300
    bottom-[max(0.85rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 flex items-center max-w-[95vw]
    md:bottom-auto md:top-1/2 md:left-5 md:-translate-y-1/2 md:translate-x-0 md:flex-col md:items-start
" role="navigation" aria-label="Quick Actions Dock">
    <div class="
        flex items-center gap-1 sm:gap-2 p-1.5 sm:p-2 bg-white/85 dark:bg-[#111115]/85 backdrop-blur-xl border border-zinc-200/80 dark:border-white/10 shadow-2xl shadow-black/10 dark:shadow-black/50 transition-all duration-300
        rounded-2xl
        md:flex-col md:gap-2 md:p-2
    ">
        <!-- Home -->
        <a
            href="/"
            class="relative p-2 sm:p-2.5 rounded-xl bg-zinc-100/90 dark:bg-white/[0.05] text-zinc-700 dark:text-zinc-300 hover:bg-primary-600 hover:text-white transition-all duration-200 ease-out flex items-center justify-center group"
            class:scale-110={hoverIndex === -1}
            onmouseenter={() => (hoverIndex = -1)}
            onmouseleave={() => (hoverIndex = null)}
            aria-label="Home"
        >
            <Home class="size-4 md:size-5" />
            <span class="
                absolute bg-zinc-950 text-white text-[11px] font-medium px-2.5 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-lg border border-white/10
                -top-10 left-1/2 -translate-x-1/2
                md:top-1/2 md:-translate-y-1/2 md:left-full md:ml-3 md:translate-x-0
            ">Home</span>
        </a>

        <!-- Divider -->
        <div class="w-px h-5 sm:h-6 md:w-full md:h-px bg-zinc-200 dark:bg-white/10 mx-0.5 sm:mx-1 md:mx-0 md:my-0.5"></div>

        <!-- Socials -->
        {#each socials as social, i}
            <a
                href={social.url}
                target={social.url.startsWith('http') ? '_blank' : undefined}
                rel={social.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                class="relative p-2 sm:p-2.5 rounded-xl bg-zinc-100/90 dark:bg-white/[0.05] text-zinc-700 dark:text-zinc-300 hover:bg-primary-600 hover:text-white transition-all duration-200 ease-out flex items-center justify-center group"
                class:scale-110={hoverIndex === i}
                onmouseenter={() => (hoverIndex = i)}
                onmouseleave={() => (hoverIndex = null)}
                aria-label={social.platform}
            >
                <Icon icon={social.icon} class="text-lg md:text-xl" />
                <span class="
                    absolute bg-zinc-950 text-white text-[11px] font-medium px-2.5 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-lg border border-white/10
                    -top-10 left-1/2 -translate-x-1/2
                    md:top-1/2 md:-translate-y-1/2 md:left-full md:ml-3 md:translate-x-0
                ">{social.platform}</span>
            </a>
        {/each}

        <!-- Divider -->
        <div class="w-px h-5 sm:h-6 md:w-full md:h-px bg-zinc-200 dark:bg-white/10 mx-0.5 sm:mx-1 md:mx-0 md:my-0.5"></div>

        <!-- Applications Shortcut -->
        <a
            href="/applications"
            class="relative p-2 sm:p-2.5 rounded-xl bg-zinc-100/90 dark:bg-white/[0.05] text-zinc-700 dark:text-zinc-300 hover:bg-primary-600 hover:text-white transition-all duration-200 ease-out flex items-center justify-center group"
            class:scale-110={hoverIndex === 98}
            onmouseenter={() => (hoverIndex = 98)}
            onmouseleave={() => (hoverIndex = null)}
            aria-label="Applications"
        >
            <AppWindow class="size-4 md:size-5" />
            <span class="
                absolute bg-zinc-950 text-white text-[11px] font-medium px-2.5 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-lg border border-white/10
                -top-10 left-1/2 -translate-x-1/2
                md:top-1/2 md:-translate-y-1/2 md:left-full md:ml-3 md:translate-x-0
            ">Applications</span>
        </a>

        <!-- Resume Shortcut -->
        <a
            href="/resume"
            class="relative p-2 sm:p-2.5 rounded-xl bg-zinc-100/90 dark:bg-white/[0.05] text-zinc-700 dark:text-zinc-300 hover:bg-primary-600 hover:text-white transition-all duration-200 ease-out flex items-center justify-center group"
            class:scale-110={hoverIndex === 99}
            onmouseenter={() => (hoverIndex = 99)}
            onmouseleave={() => (hoverIndex = null)}
            aria-label="Resume"
        >
            <FileText class="size-4 md:size-5" />
            <span class="
                absolute bg-zinc-950 text-white text-[11px] font-medium px-2.5 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-lg border border-white/10
                -top-10 left-1/2 -translate-x-1/2
                md:top-1/2 md:-translate-y-1/2 md:left-full md:ml-3 md:translate-x-0
            ">Resume</span>
        </a>
    </div>
</div>
