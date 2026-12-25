<script lang="ts">
    import { personalInfo, socials } from '$lib/data';
    import Icon from '@iconify/svelte';
</script>

<footer class="bg-zinc-50 dark:bg-[#09090b] pt-10 pb-28 md:py-10 px-6 mt-auto border-t border-zinc-200/80 dark:border-white/[0.08]">
    <div class="container mx-auto max-w-5xl flex flex-col md:flex-row justify-between items-center gap-6">
        <div class="text-center md:text-left space-y-1">
            <p class="font-extrabold text-lg text-zinc-950 dark:text-white tracking-tight">
                Joel<span class="text-primary-500">.</span>Tan
            </p>
            <p class="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                {personalInfo.title} • {personalInfo.location}
            </p>
        </div>

        <div class="flex items-center gap-2.5">
            {#each socials as social}
                <a
                    href={social.url}
                    target={social.url.startsWith('http') ? '_blank' : undefined}
                    rel={social.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                    class="p-2.5 rounded-xl bg-white dark:bg-[#111115] border border-zinc-200/80 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:bg-primary-600 hover:text-white hover:border-primary-600 hover:-translate-y-0.5 shadow-xs transition-all duration-200 flex items-center justify-center"
                    aria-label={social.platform}
                    title={social.platform}
                >
                    <Icon icon={social.icon} class="text-lg" />
                </a>
            {/each}
        </div>
    </div>
</footer>
