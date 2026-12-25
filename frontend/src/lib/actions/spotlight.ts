export function spotlight(node: HTMLElement) {
	if (
		typeof window !== 'undefined' &&
		window.matchMedia &&
		window.matchMedia('(prefers-reduced-motion: reduce)').matches
	) {
		return { destroy() {} };
	}

	let rect: DOMRect | null = null;
	let rafId: number | null = null;

	function handleMouseEnter() {
		rect = node.getBoundingClientRect();
		node.style.setProperty('--spot-opacity', '1');
	}

	function handleMouseMove(e: MouseEvent) {
		if (!rect) {
			rect = node.getBoundingClientRect();
		}
		const x = e.clientX - rect.left;
		const y = e.clientY - rect.top;

		if (rafId !== null) {
			cancelAnimationFrame(rafId);
		}
		rafId = requestAnimationFrame(() => {
			node.style.setProperty('--spot-x', `${x}px`);
			node.style.setProperty('--spot-y', `${y}px`);
			rafId = null;
		});
	}

	function handleMouseLeave() {
		rect = null;
		node.style.setProperty('--spot-opacity', '0');
	}

	node.classList.add('spotlight-card');
	node.addEventListener('mouseenter', handleMouseEnter);
	node.addEventListener('mousemove', handleMouseMove);
	node.addEventListener('mouseleave', handleMouseLeave);

	return {
		destroy() {
			if (rafId !== null) cancelAnimationFrame(rafId);
			node.removeEventListener('mouseenter', handleMouseEnter);
			node.removeEventListener('mousemove', handleMouseMove);
			node.removeEventListener('mouseleave', handleMouseLeave);
		}
	};
}
