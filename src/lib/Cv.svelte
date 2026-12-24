<script lang="ts">
	import { base } from '$app/paths';
	import Head from './Head.svelte';
	import Top from './Top.svelte';
	import { SITE, data, email, lines, links, name, plain, section, text, when } from './career';
	import { app, type Lang } from './site';
	import { TEXT } from './text';

	let { lang }: { lang: Lang } = $props();
	const t = $derived(TEXT[lang]);
	const selected =
		'quire-writer la-cuadra simple-backtest flow-atelier self-hosted-research annolabel dictaria web-editor'
			.split(' ')
			.map((id) => app(id)!);
	const bare = (link: string) => link.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '');
</script>

<Head {lang} path="cv/" title="CV. {name}" description="{name}. {t.role}. {t.pitch}" />

<Top {lang} path="cv/" />
<main id="main" class="cv">
	<header>
		<h1>{name}</h1>
		<p class="lead">{text(data.settings, 'title', lang)}</p>
		<p class="reach">
			<a href="mailto:{email}">{email}</a>
			{#each links as item (item.name)}<a href={item.link}>{bare(item.link)}</a>{/each}
			<a href="{SITE}/">{bare(SITE)}</a>
			<span>Colombia</span>
		</p>
		<button type="button" class="button" data-print hidden>{t.print}</button>
	</header>
	{#each text(data.settings, 'bio', lang).trim().split('\n\n') as part (part)}<p>
			{plain(part)}
		</p>{/each}
	<section>
		<h2>{t.experience}</h2>
		{#each section('Experience') as job (job.title)}
			{@const [company, role] = text(job, 'title', lang).split(' | ')}
			<article>
				<h3>{role}, {company} <small>{when(job.date, lang)}</small></h3>
				<ul>
					{#each lines(text(job, 'description', lang)) as line (line)}<li>{line}</li>{/each}
				</ul>
			</article>
		{/each}
	</section>
	<section>
		<h2>{t.selected}</h2>
		<ul>
			{#each selected as item (item.id)}
				<li>
					<b>{item.name}.</b>
					{item.say[lang]} <span>{item.tags.join(', ')}.</span>{#if !item.online}
						<em>{t.waiting}.</em>{/if}
				</li>
			{/each}
		</ul>
	</section>
	<section>
		<h2>{t.education}</h2>
		{#each section('Education') as degree (degree.title)}
			{@const [school, title] = text(degree, 'title', lang).split(' | ')}
			<article>
				<h3>{title}, {school} <small>{degree.date}</small></h3>
				<p>{text(degree, 'description', lang)}</p>
			</article>
		{/each}
	</section>
	<section>
		<h2>{t.skills}</h2>
		<dl>
			{#each section('Skills') as group (group.name)}<dt>{text(group, 'name', lang)}</dt>
				<dd>{group.skills!.join(', ')}</dd>{/each}
		</dl>
	</section>
	<section>
		<h2>{t.publications}</h2>
		<ul>
			{#each section('Publications') as paper, i (i)}<li>
					{paper.title} <small>{paper.keywords?.join(', ')}, {paper.date}</small>
				</li>{/each}
		</ul>
	</section>
	<section>
		<h2>{t.certifications}</h2>
		<ul class="dense">
			{#each section('Certifications') as paper, i (i)}<li>
					{plain(paper.title)} <small>{when(paper.date, lang)}</small>
				</li>{/each}
		</ul>
	</section>
</main>
<svelte:element this={'script'} type="module" src="{base}/js/page.js"></svelte:element>
