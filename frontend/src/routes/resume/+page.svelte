<script lang="ts">
    import { personalInfo, experiences, education, achievements, resumeSkills } from '$lib/data';
    import { formatDate } from '$lib/utils';
    import { Printer, Download, ExternalLink, Info } from 'lucide-svelte';

    function formatShortDate(dateStr: string): string {
        if (!dateStr || dateStr === 'Present') return dateStr;
        const [year, month] = dateStr.split('-');
        if (!year || !month) return dateStr;
        const date = new Date(parseInt(year), parseInt(month) - 1);
        if (isNaN(date.getTime())) return dateStr;
        const m = date.toLocaleDateString('en-US', { month: 'short' });
        return month === '06' ? `June ${year}` : `${m} ${year}`;
    }

    function printResume() {
        if (typeof window !== 'undefined') {
            window.print();
        }
    }
</script>

<svelte:head>
    <title>Resume | {personalInfo.name}</title>
</svelte:head>

<div class="container mx-auto px-4 py-10 flex flex-col items-center">
    <!-- Interactive Web Controls -->
    <div class="w-full max-w-[210mm] flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 no-print">
        <div class="inline-flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
            <Info class="size-3.5 text-primary-500 shrink-0" />
            <span>Click any role title below to jump to its interactive timeline entry.</span>
        </div>

        <div class="flex items-center gap-2.5">
            <button
                type="button"
                onclick={printResume}
                class="px-4 py-2 bg-white dark:bg-[#111115] hover:bg-zinc-100 dark:hover:bg-white/[0.08] text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-white/10 rounded-xl font-semibold text-xs inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
                <Printer class="size-3.5" />
                <span>Print View</span>
            </button>

            <a
                href="/Joel_Tan_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                class="px-4 py-2 bg-primary-600 hover:bg-primary-500 text-white rounded-xl font-semibold text-xs inline-flex items-center gap-2 shadow-md shadow-primary-600/20 transition-colors"
            >
                <Download class="size-3.5" />
                <span>Download PDF</span>
            </a>
        </div>
    </div>

    <!-- A4 Paper Resume (Single-Page Print Calibrated) -->
    <div class="bg-white text-black px-[14mm] py-[12mm] shadow-2xl w-full max-w-[210mm] min-h-[297mm] resume-paper font-sans text-[12.5px] leading-[1.35] border border-zinc-200 dark:border-white/10">
        <!-- Header -->
        <header class="text-center mb-3">
            <h1 class="text-[20px] font-bold tracking-tight mb-0.5 text-black">{personalInfo.name}</h1>
            <div class="flex flex-wrap justify-center items-center gap-x-1.5 gap-y-0.5 text-[11.5px] text-black">
                <span>{personalInfo.phone}</span>
                <span>|</span>
                <a href="mailto:{personalInfo.email}" class="text-blue-700 hover:underline no-print-link">{personalInfo.email}</a>
                <span>|</span>
                <a href={personalInfo.website} target="_blank" rel="noopener noreferrer" class="text-blue-700 hover:underline no-print-link">{personalInfo.websiteDisplay}</a>
                <span>|</span>
                <a href={personalInfo.url} target="_blank" rel="noopener noreferrer" class="text-blue-700 hover:underline no-print-link">{personalInfo.linkedinDisplay}</a>
                <span>|</span>
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" class="text-blue-700 hover:underline no-print-link">{personalInfo.githubDisplay}</a>
            </div>
        </header>

        <!-- PROFESSIONAL SUMMARY -->
        <section class="mb-3">
            <h2 class="text-[12.5px] font-bold uppercase tracking-wide border-b border-black pb-0.5 mb-1.5 text-black">
                Professional Summary
            </h2>
            <p class="text-[12px] leading-[1.38] text-black">
                {personalInfo.about}
            </p>
        </section>

        <!-- EXPERIENCE -->
        <section class="mb-3">
            <h2 class="text-[12.5px] font-bold uppercase tracking-wide border-b border-black pb-0.5 mb-1.5 text-black">
                Experience
            </h2>
            <div class="space-y-2.5">
                {#each experiences as job}
                    <div>
                        <div class="flex justify-between items-baseline gap-2 font-bold text-[12.2px] text-black">
                            <a
                                href="/experience#{job.id}"
                                class="group inline-flex items-center gap-1.5 hover:text-primary-600 transition-colors no-print-color"
                            >
                                <span class="border-b border-dotted border-black/30 group-hover:border-primary-600 no-print-border">
                                    {job.company} ({job.role})
                                </span>
                                <ExternalLink class="size-3 opacity-0 group-hover:opacity-100 transition-opacity text-primary-500 no-print" />
                            </a>
                            <span class="whitespace-nowrap text-[11.8px] tabular-nums">
                                {formatShortDate(job.startDate)} – {formatShortDate(job.endDate)}
                            </span>
                        </div>

                        <ul class="list-disc list-outside ml-4 mt-0.5 space-y-0.5 text-[11.8px] leading-[1.34] text-black">
                            {#each job.description as item}
                                <li>{item}</li>
                            {/each}
                        </ul>
                    </div>
                {/each}
            </div>
        </section>

        <!-- EDUCATION -->
        <section class="mb-3">
            <h2 class="text-[12.5px] font-bold uppercase tracking-wide border-b border-black pb-0.5 mb-1.5 text-black">
                Education
            </h2>
            <div class="space-y-1 text-[12px] text-black">
                {#each education as edu}
                    <div class="flex flex-wrap items-baseline gap-x-1.5">
                        <span class="font-bold">{edu.degree}</span>
                        <span>|</span>
                        <span>{edu.shortInstitution || edu.institution}</span>
                        <span>|</span>
                        <span class="tabular-nums">{formatShortDate(edu.startDate)} – {formatShortDate(edu.endDate)}</span>
                        {#if edu.specialization}
                            <span>|</span>
                            <span class="italic">{edu.specialization}</span>
                        {/if}
                    </div>
                {/each}
            </div>
        </section>

        <!-- SKILLS -->
        <section class="mb-3">
            <h2 class="text-[12.5px] font-bold uppercase tracking-wide border-b border-black pb-0.5 mb-1.5 text-black">
                Skills
            </h2>
            <ul class="list-disc list-outside ml-4 space-y-0.5 text-[11.8px] leading-[1.34] text-black">
                {#each resumeSkills as group}
                    <li><span class="font-bold">{group.category}:</span> {group.items.join(', ')}</li>
                {/each}
            </ul>
        </section>

        <!-- ACHIEVEMENTS -->
        <section>
            <h2 class="text-[12.5px] font-bold uppercase tracking-wide border-b border-black pb-0.5 mb-1.5 text-black">
                Achievements
            </h2>
            <ul class="list-disc list-outside ml-4 space-y-0.5 text-[11.8px] leading-[1.34] text-black">
                {#each achievements as achievement}
                    <li>{achievement}</li>
                {/each}
            </ul>
        </section>
    </div>
</div>

<style>
    @media print {
        @page {
            margin: 0;
            size: A4 portrait;
        }

        :global(html),
        :global(body) {
            background: white !important;
            margin: 0 !important;
            padding: 0 !important;
        }

        :global(body) {
            visibility: hidden;
        }

        .no-print,
        :global(.no-print),
        :global(nav),
        :global(footer) {
            display: none !important;
        }

        .resume-paper {
            visibility: visible;
            position: absolute;
            left: 0;
            top: 0;
            width: 210mm !important;
            max-width: 210mm !important;
            min-height: auto !important;
            margin: 0 !important;
            padding: 11mm 14mm !important;
            box-shadow: none !important;
            border: none !important;
            background: white !important;
            color: black !important;
            font-size: 11.6px !important;
            line-height: 1.3 !important;
            overflow: visible !important;
        }

        .resume-paper * {
            visibility: visible;
        }

        .no-print-color {
            color: black !important;
        }

        .no-print-border {
            border-bottom: none !important;
        }

        .no-print-link {
            color: #1d4ed8 !important;
            text-decoration: underline !important;
        }

        * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
        }
    }
</style>
