<script lang="ts">
	import { systemBlueprints } from '$lib/data';
	import { spotlight } from '$lib/actions/spotlight';
	import { ArrowUpRight, Cpu, Layers, Workflow, CheckCircle2 } from 'lucide-svelte';

	let activeId = $state(systemBlueprints[0].id);
	let activeStageIndex = $state<number>(0);

	let activeBlueprint = $derived(
		systemBlueprints.find((b) => b.id === activeId) ?? systemBlueprints[0]
	);

	function selectBlueprint(id: string) {
		activeId = id;
		activeStageIndex = 0;
	}
</script>

<div
	use:spotlight
	class="w-full rounded-3xl bg-white dark:bg-[#111115] border border-zinc-200/90 dark:border-white/10 shadow-2xl shadow-black/5 dark:shadow-black/40 overflow-hidden text-left"
>
	<!-- Top Bar: Label + Interactive System Tabs -->
	<div class="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-zinc-200/80 dark:border-white/[0.08] bg-zinc-50/80 dark:bg-white/[0.02]">
		<div class="flex items-center gap-2.5">
			<span class="size-2 rounded-full bg-emerald-500"></span>
			<span class="font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
				Production Systems Blueprint
			</span>
		</div>

		<div class="flex flex-wrap gap-1.5" role="tablist" aria-label="Production architecture blueprints">
			{#each systemBlueprints as bp}
				{@const isActive = bp.id === activeBlueprint.id}
				<button
					type="button"
					role="tab"
					aria-selected={isActive}
					onclick={() => selectBlueprint(bp.id)}
					class="px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer border
					{isActive
						? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white dark:text-zinc-950 dark:border-white shadow-sm'
						: 'bg-white/70 dark:bg-zinc-900/70 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-white/10 hover:text-zinc-900 dark:hover:text-white hover:border-zinc-300 dark:hover:border-white/20'}"
				>
					{bp.shortLabel}
				</button>
			{/each}
		</div>
	</div>

	<!-- Body -->
	<div class="relative z-10 p-5 sm:p-7 space-y-6">
		<!-- Header Row -->
		<div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
			<div class="space-y-1.5 max-w-2xl">
				<div class="inline-flex items-center gap-2 font-mono text-xs text-primary-600 dark:text-primary-400 font-semibold">
					<Workflow class="size-3.5" />
					<span>{activeBlueprint.organization}</span>
				</div>
				<h3 class="text-xl sm:text-2xl font-bold tracking-[-0.025em] text-zinc-950 dark:text-white">
					{activeBlueprint.title}
				</h3>
				<p class="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
					{activeBlueprint.summary}
				</p>
			</div>

			<a
				href={activeBlueprint.ctaHref}
				class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-primary-600 hover:bg-primary-500 text-white shadow-md shadow-primary-600/20 transition-all hover:-translate-y-0.5 w-fit shrink-0"
			>
				<span>{activeBlueprint.ctaLabel}</span>
				<ArrowUpRight class="size-3.5" />
			</a>
		</div>

		<!-- Animated SVG Pipeline Flow Diagram -->
		<div class="relative">
			<!-- Connecting Animated SVG Line (Desktop) -->
			<svg
				class="hidden lg:block absolute top-11 left-0 w-full h-4 pointer-events-none z-0"
				viewBox="0 0 1000 16"
				preserveAspectRatio="none"
				aria-hidden="true"
			>
				<line
					x1="90"
					y1="8"
					x2="910"
					y2="8"
					stroke="currentColor"
					class="text-zinc-200 dark:text-white/10"
					stroke-width="1.5"
				/>
				<line
					x1="90"
					y1="8"
					x2="910"
					y2="8"
					stroke="currentColor"
					class="text-primary-500/70 animate-flow-dash"
					stroke-width="2"
					stroke-dasharray="6 10"
				/>
			</svg>

			<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 relative z-10">
				{#each activeBlueprint.stages as stage, idx}
					{@const isSelected = activeStageIndex === idx}
					<button
						type="button"
						onclick={() => (activeStageIndex = idx)}
						onmouseenter={() => (activeStageIndex = idx)}
						class="text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between gap-3
						{isSelected
							? 'bg-primary-50/70 dark:bg-primary-500/[0.08] border-primary-500/50 shadow-sm'
							: 'bg-zinc-50/80 dark:bg-zinc-900/60 border-zinc-200/80 dark:border-white/[0.07] hover:border-zinc-300 dark:hover:border-white/20'}"
					>
						<div class="flex items-center justify-between">
							<span class="font-mono text-[11px] font-bold px-2 py-0.5 rounded-md {isSelected ? 'bg-primary-600 text-white' : 'bg-zinc-200/70 dark:bg-white/10 text-zinc-600 dark:text-zinc-300'}">
								{stage.step}
							</span>
							<span class="font-mono text-[10px] text-zinc-500 dark:text-zinc-400 truncate max-w-[120px]">
								{stage.tech}
							</span>
						</div>

						<div class="space-y-1">
							<div class="text-sm font-bold text-zinc-900 dark:text-white leading-snug">
								{stage.title}
							</div>
							<p class="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
								{stage.detail}
							</p>
						</div>
					</button>
				{/each}
			</div>
		</div>

		<!-- Verified Impact Metrics & Stack Footer -->
		<div class="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-4 border-t border-zinc-200/80 dark:border-white/[0.08] items-center">
			<div class="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
				{#each activeBlueprint.metrics as metric}
					<div class="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900/70 border border-zinc-200/70 dark:border-white/[0.06]">
						<div class="text-base sm:text-lg font-bold text-zinc-950 dark:text-white tabular-nums tracking-tight">
							{metric.value}
						</div>
						<div class="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 mt-0.5">
							{metric.label}
						</div>
					</div>
				{/each}
			</div>

			<div class="lg:col-span-6 flex flex-wrap lg:justify-end gap-1.5">
				{#each activeBlueprint.stack as tech}
					<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-mono text-[11px] font-medium bg-zinc-100 dark:bg-white/[0.05] text-zinc-700 dark:text-zinc-300 border border-zinc-200/80 dark:border-white/[0.08]">
						<CheckCircle2 class="size-3 text-emerald-500" />
						{tech}
					</span>
				{/each}
			</div>
		</div>
	</div>
</div>
