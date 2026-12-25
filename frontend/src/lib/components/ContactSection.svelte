<script lang="ts">
	import { personalInfo, conversationTopics } from '$lib/data';
	import { spotlight } from '$lib/actions/spotlight';
	import Icon from '@iconify/svelte';
	import { Mail, Copy, Check, FileText, ArrowUpRight, MessageSquare } from 'lucide-svelte';

	let selectedTopicId = $state(conversationTopics[0].id);
	let draftMessage = $state(conversationTopics[0].body);
	let copiedEmail = $state(false);
	let copiedDraft = $state(false);

	let selectedTopic = $derived(
		conversationTopics.find((t) => t.id === selectedTopicId) ?? conversationTopics[0]
	);

	let mailtoHref = $derived(
		`mailto:${personalInfo.email}?subject=${encodeURIComponent(selectedTopic.subject)}&body=${encodeURIComponent(draftMessage)}`
	);

	function selectTopic(topic: (typeof conversationTopics)[number]) {
		selectedTopicId = topic.id;
		draftMessage = topic.body;
	}

	function copyEmail() {
		if (typeof navigator !== 'undefined' && navigator.clipboard) {
			navigator.clipboard.writeText(personalInfo.email);
			copiedEmail = true;
			setTimeout(() => {
				copiedEmail = false;
			}, 2000);
		}
	}

	function copyDraft() {
		if (typeof navigator !== 'undefined' && navigator.clipboard) {
			navigator.clipboard.writeText(`Subject: ${selectedTopic.subject}\n\n${draftMessage}`);
			copiedDraft = true;
			setTimeout(() => {
				copiedDraft = false;
			}, 2000);
		}
	}
</script>

<section id="contact" class="container mx-auto px-4 py-14 md:py-20 max-w-5xl relative z-10 scroll-mt-24">
	<div
		use:spotlight
		class="relative rounded-3xl bg-zinc-950 text-white border border-white/10 shadow-2xl overflow-hidden p-6 sm:p-10 md:p-14"
	>
		<!-- Subtle Cobalt Ambient Glow -->
		<div class="absolute -top-32 right-0 w-96 h-96 bg-primary-600/20 rounded-full blur-[120px] pointer-events-none"></div>
		<div class="absolute -bottom-32 left-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none"></div>

		<div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
			<!-- Left Column: Pitch & Topic Selector -->
			<div class="lg:col-span-6 space-y-6">
				<div class="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-xs font-mono text-zinc-300">
					<span class="size-2 rounded-full bg-emerald-400"></span>
					<span>Based in {personalInfo.location}</span>
					<span class="text-zinc-600">|</span>
					<span>Open to technical conversations</span>
				</div>

				<h2 class="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.1] text-white">
					Let's talk about <span class="font-editorial italic font-normal text-primary-400">systems that matter.</span>
				</h2>

				<p class="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-xl">
					Whether you are hiring for high-impact GenAI and full-stack roles, building payment infrastructure, or want to exchange ideas on multi-agent architectures—pick a topic and send a quick note.
				</p>

				<!-- Topic Selector Pills -->
				<div class="space-y-2.5 pt-1">
					<div class="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
						<MessageSquare class="size-3.5 text-primary-400" />
						<span>Select a conversation starter</span>
					</div>
					<div class="flex flex-wrap gap-2" role="radiogroup" aria-label="Conversation topics">
						{#each conversationTopics as topic}
							{@const isSelected = topic.id === selectedTopic.id}
							<button
								type="button"
								role="radio"
								aria-checked={isSelected}
								onclick={() => selectTopic(topic)}
								class="px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer border
								{isSelected
									? 'bg-primary-600 text-white border-primary-500 shadow-lg shadow-primary-600/25'
									: 'bg-white/[0.04] text-zinc-300 border-white/10 hover:bg-white/[0.08] hover:border-white/20'}"
							>
								{topic.label}
							</button>
						{/each}
					</div>
				</div>
			</div>

			<!-- Right Column: Quick Note Composer -->
			<div class="lg:col-span-6 bg-[#111115]/90 backdrop-blur-md border border-white/10 rounded-2xl p-5 sm:p-6 space-y-4">
				<!-- Top Header & Interactive Email Row -->
				<div class="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-white/[0.08]">
					<div class="min-w-0">
						<div class="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
							<span>Direct Email</span>
							<span>•</span>
							<span class="text-emerald-400/90">GMT+8</span>
						</div>
						<a
							href={mailtoHref}
							class="block font-mono text-sm sm:text-base font-semibold text-white hover:text-primary-400 transition-colors truncate mt-0.5"
						>
							{personalInfo.email}
						</a>
					</div>

					<button
						type="button"
						onclick={copyEmail}
						class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer shrink-0
						{copiedEmail
							? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
							: 'bg-white/[0.05] text-zinc-300 border-white/10 hover:bg-white/[0.1] hover:text-white'}"
						aria-label="Copy email address"
					>
						{#if copiedEmail}
							<Check class="size-3.5" />
							<span>Copied</span>
						{:else}
							<Copy class="size-3.5" />
							<span>Copy</span>
						{/if}
					</button>
				</div>

				<!-- Editable Quick Note Field -->
				<div class="space-y-1.5">
					<div class="flex items-center justify-between gap-2 font-mono text-[11px] text-zinc-400">
						<label for="quick-note-input" class="truncate">
							Subject: <span class="text-zinc-200">{selectedTopic.subject}</span>
						</label>
					</div>
					<textarea
						id="quick-note-input"
						bind:value={draftMessage}
						rows="3"
						class="w-full rounded-xl bg-white/[0.04] border border-white/10 focus:border-primary-500/70 focus:outline-none focus:ring-1 focus:ring-primary-500/50 px-3.5 py-2.5 text-xs sm:text-sm text-zinc-200 placeholder:text-zinc-500 leading-relaxed resize-none transition-colors"
						placeholder="Write a quick note..."
					></textarea>
				</div>

				<!-- Primary Action Row -->
				<div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
					<a
						href={mailtoHref}
						class="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-primary-600 hover:bg-primary-500 text-white font-semibold text-sm shadow-lg shadow-primary-600/25 transition-all hover:-translate-y-0.5"
					>
						<Mail class="size-4" />
						<span>Send Email</span>
						<ArrowUpRight class="size-4" />
					</a>

					<button
						type="button"
						onclick={copyDraft}
						class="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-zinc-200 font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
					>
						{#if copiedDraft}
							<Check class="size-4 text-emerald-400" />
							<span class="text-emerald-300">Draft Copied</span>
						{:else}
							<Copy class="size-4 text-zinc-400" />
							<span>Copy Draft</span>
						{/if}
					</button>
				</div>

				<!-- Compact Inline Links Row -->
				<div class="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/[0.08] text-xs">
					<div class="flex flex-wrap items-center gap-4">
						<a
							href={personalInfo.url}
							target="_blank"
							rel="noopener noreferrer"
							class="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white font-medium transition-colors"
						>
							<Icon icon="simple-icons:linkedin" class="text-sm text-primary-400" />
							<span>LinkedIn</span>
							<ArrowUpRight class="size-3 opacity-70" />
						</a>

						<a
							href={personalInfo.github}
							target="_blank"
							rel="noopener noreferrer"
							class="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white font-medium transition-colors"
						>
							<Icon icon="simple-icons:github" class="text-sm text-zinc-300" />
							<span>GitHub</span>
							<ArrowUpRight class="size-3 opacity-70" />
						</a>

						<a
							href="/Joel_Tan_Resume.pdf"
							target="_blank"
							rel="noopener noreferrer"
							class="inline-flex items-center gap-1.5 text-zinc-400 hover:text-primary-400 font-medium transition-colors"
						>
							<FileText class="size-3.5 text-primary-400" />
							<span>Resume PDF</span>
							<ArrowUpRight class="size-3 opacity-70" />
						</a>
					</div>

					<span class="font-mono text-[11px] text-zinc-500">Replies within 24h</span>
				</div>
			</div>
		</div>
	</div>
</section>
