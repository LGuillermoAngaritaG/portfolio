/** Lets an element rise softly the first time it comes into view. Without scripts it is simply there. */
export function reveal(node: HTMLElement, index = 0) {
	if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

	node.classList.add('reveal');
	node.style.setProperty('--reveal-delay', `${index * 70}ms`);
	const observer = new IntersectionObserver(
		([entry]) => {
			if (!entry.isIntersecting) return;
			node.classList.add('seen');
			observer.disconnect();
		},
		{ rootMargin: '0px 0px -6% 0px' }
	);
	observer.observe(node);

	return { destroy: () => observer.disconnect() };
}
