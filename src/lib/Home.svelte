<script lang="ts">
	import { base } from '$app/paths';
	import Bottom from './Bottom.svelte';
	import Head from './Head.svelte';
	import Numbers from './Numbers.svelte';
	import Pic from './Pic.svelte';
	import Status from './Status.svelte';
	import Tear from './Tear.svelte';
	import Top from './Top.svelte';
	import Toy, { TOYS } from './Toy.svelte';
	import {
		SITE,
		data,
		email,
		lines,
		links,
		moment,
		name,
		plain,
		section,
		text,
		when
	} from './career';
	import { app, listed, numbers, picture, type App, type Group, type Lang } from './site';
	import { TEXT } from './text';

	let { lang, answers }: { lang: Lang; answers: string } = $props();
	const t = $derived(TEXT[lang]);
	const to = $derived(`${base}/${lang === 'es' ? 'es/' : ''}`);

	const pick = (ids: string) => ids.split(' ').map((id) => app(id)!);
	// Sheets of the pile, in order. Two neighbors never have the same paper.
	const pile = pick(
		'la-cuadra day-conductor fairsplit chord-changes jetbreak smart-nutrition quire-writer simple-backtest dictaria flow-atelier'
	);
	// The strongest pairs of before and now. The others are on the page of each project.
	const pairs = pick(
		'la-cuadra quire-writer web-editor fairsplit smart-nutrition simple-backtest self-hosted-research jupyter-improver smart-pomodoro audio-whisperer'
	);
	const groups: Group[] = ['agents', 'data', 'voice', 'daily', 'games', 'dev'];
	// The strong ones come first and are larger.
	const rows = (group: Group) =>
		listed
			.filter((item) => item.group === group)
			.sort((a, b) => Number(Boolean(b.strong)) - Number(Boolean(a.strong)));
	const peek = (item: App) => picture(item.id, 'pic-s') ?? picture(item.id, 'pic');

	// The jobs, as wide as they were long.
	const jobs = section('Experience').map((job) => {
		const [from, to] = job.date.split(' - ');
		return {
			company: job.title.split(' | ')[0].replace(' University', ''),
			from: moment(from)!,
			to: moment(to) ?? new Date().getFullYear() + new Date().getMonth() / 12
		};
	});
	// The papers and certificates that say most to somebody who hires. The others open with a press.
	const papers = halves('Publications', /LLM Evaluation|MLOps|El universo/);
	const certificates = halves(
		'Certifications',
		/NVIDIA|DataBricks|DP-100|DeepLearning|Stanford|IBM/
	);
	function halves(title: string, first: RegExp) {
		const all = section(title);
		return [
			all.filter((item) => first.test(item.title)),
			all.filter((item) => !first.test(item.title))
		];
	}
	const label = (item: App) => (lang === 'es' && item.name_es) || item.name;

	const person = {
		'@type': 'Person',
		name,
		url: `${SITE}/`,
		image: `${SITE}/${data.settings.potrait_image}`,
		jobTitle: data.settings.title,
		email: `mailto:${email}`,
		sameAs: links.map((item) => item.link),
		knowsAbout: data.settings.expertises,
		alumniOf: section('Education').map((item) => ({
			'@type': 'CollegeOrUniversity',
			name: item.title.split(' | ')[0]
		}))
	};
</script>

<Head
	{lang}
	title="{name}. {t.role}"
	description={t.description}
	data={{ '@type': 'ProfilePage', inLanguage: lang, mainEntity: person }}
/>

<Top {lang} named={false} />
<main id="main">
	<section class="hero">
		<div class="who">
			<h1>Guillermo <br />Angarita</h1>
			<p class="lead"><b>{t.role}.</b> {t.pitch}</p>
			<p class="short">{t.short} {jobs[0].company}.</p>
			<p class="acts">
				<a class="button" href="mailto:{email}">{t.write}</a>
				<a class="quiet" href="{to}cv/">{t.cv}</a>
			</p>
			<div class="proof">
				{#each [t.years, t.built] as [big, small] (big)}<p>
						<b>{big}</b>
						<span>{small}{big === t.years[0] ? ` ${jobs[0].company}.` : ''}</span>
					</p>{/each}
				<a
					class="path"
					href="#experience"
					aria-label="{t.path}: {jobs.map((job) => job.company).join(', ')}"
				>
					{#each [...jobs].reverse() as job, i (job.company)}<span
							class="job{i}"
							style="flex-grow: {(job.to - job.from).toFixed(1)}"
							><b>{job.company}</b>{Math.floor(job.from)}</span
						>{/each}
				</a>
			</div>
			<nav class="names" aria-label={t.names} data-names>
				<b>{t.names}</b>
				{#each pile as item, i (item.id)}<a
						href="{to}{item.path}"
						aria-current={i ? undefined : 'true'}>{label(item)}</a
					>{/each}
			</nav>
		</div>
		<div class="pile" role="group" aria-roledescription="carousel" aria-label={t.pile} data-pile>
			{#each pile as item, i (item.id)}
				<article class="leaf {item.paper}" id="play-{item.id}" data-at={i} inert={i > 0}>
					<div class="in">
						<p class="name">
							<span class="label">{label(item)}</span>
							<Status app={item} {lang} />
						</p>
						<h2>
							{#each item.say[lang].split(/(?<=[.?]) /) as sentence, k (sentence)}
								{#if k}{/if}<span>{sentence}</span>
							{/each}
						</h2>
						{#if TOYS.includes(item.id)}<Toy id={item.id} {lang} />{:else}<div class="shot">
								<Pic app={item} {lang} kind="phone" lifted />
							</div>{/if}
						<a class="more" href="{to}{item.path}"
							>{t.more}<span class="unseen">: {label(item)}</span></a
						>
					</div>
				</article>
			{/each}
			<p class="turn" hidden>
				<span class="count"><span data-count>1</span> {t.of} {pile.length}</span>
				<button type="button" class="button" data-next>{t.next}</button>
			</p>
		</div>
	</section>

	<section class="sheet salvia" id="now">
		<div class="wide">
			<h2>{t.tearTitle}</h2>
			<p class="lead">{t.tearText} <a href="#how">{t.tearWho}</a>.</p>
			<div class="pairs">
				<fieldset>
					<legend class="unseen">{t.tearPick}</legend>
					{#each pairs as item, i (item.id)}
						<label
							><input type="radio" name="pair" value={item.id} checked={i === 0} /><span
								>{item.name}</span
							></label
						>
					{/each}
				</fieldset>
				{#each pairs as item (item.id)}
					<article class="pair" data-pair={item.id}>
						<Tear app={item} {lang} />
						<div class="side">
							<h3>{item.say[lang]}</h3>
							<Numbers app={item} {lang} max={1} />
							{#if item.not}<p class="not">
									<b>{t.not}:</b>
									{numbers(item.not[lang][0], lang)}
								</p>{/if}
							<a class="more" href="{to}{item.path}"
								>{t.more}<span class="unseen">: {item.name}</span></a
							>
						</div>
					</article>
				{/each}
			</div>
		</div>
	</section>

	<section class="sheet marino" id="how">
		<div class="wide">
			<h2>{t.howTitle}</h2>
			<div class="three">
				{#each t.how as [whose, what] (whose)}<div>
						<h3>{whose}</h3>
						<p>{what}</p>
					</div>{/each}
			</div>
		</div>
	</section>

	<section class="sheet hueso" id="ask">
		<div class="wide">
			<h2>{t.askTitle}</h2>
			<p class="lead">{t.askText}</p>
			<div class="answers" data-answers="{base}/answers">
				<!-- eslint-disable-next-line svelte/no-at-html-tags -- drawn by our own component at build time -->
				{@html `<template shadowrootmode="open">${answers}</template>`}
			</div>
		</div>
	</section>

	<section class="sheet ground" id="projects">
		<div class="wide">
			<h2>{t.allTitle}</h2>
			{#each groups as group (group)}
				<div class="group" id={group === 'games' ? 'games' : undefined}>
					<h3>{t.groups[group]}</h3>
					<ul>
						{#each rows(group) as item (item.id)}
							{@const image = peek(item)}
							<li class:strong={item.strong}>
								<a class="row {item.paper}" href="{to}{item.path}">
									<strong>{label(item)}</strong>
									<span>{item.say[lang]}</span>
									<Status app={item} {lang} />
									{#if image}<img
											src="{base}/{image.src}"
											width={image.width}
											height={image.height}
											alt=""
											loading="lazy"
											decoding="async"
										/>{/if}
								</a>
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	</section>

	<section class="sheet hueso" id="about">
		<div class="wide">
			<h2>{t.careerTitle}</h2>
			<div class="bio">
				<img
					src="{base}/images/portrait.webp"
					width="480"
					height="485"
					alt={name}
					loading="lazy"
					decoding="async"
				/>
				<div>
					<h3 class="unseen">{t.about}</h3>
					{#each text(data.settings, 'bio', lang).trim().split('\n\n') as part (part)}<p
							class="lead"
						>
							{plain(part)}
						</p>{/each}
				</div>
			</div>

			<div class="part" id="experience">
				<h3>{t.experience}</h3>
				<ol>
					{#each section('Experience') as job (job.title)}
						{@const [company, role] = text(job, 'title', lang).split(' | ')}
						<li>
							<p class="date">{when(job.date, lang)}</p>
							<div>
								<h4><a href={job.link}>{company}</a>, {role}</h4>
								<ul class="dots">
									{#each lines(text(job, 'description', lang)) as line (line)}<li>{line}</li>{/each}
								</ul>
							</div>
						</li>
					{/each}
				</ol>
			</div>

			<div class="part" id="education">
				<h3>{t.education}</h3>
				<ol>
					{#each section('Education') as degree (degree.title)}
						{@const [school, title] = text(degree, 'title', lang).split(' | ')}
						<li>
							<p class="date">{degree.date}</p>
							<div>
								<h4><a href={degree.link}>{school}</a>, {title}</h4>
								<p>{text(degree, 'description', lang)}</p>
							</div>
						</li>
					{/each}
				</ol>
			</div>

			<div class="part" id="skills">
				<h3>{t.skills}</h3>
				<dl>
					{#each section('Skills') as group (group.name)}<dt>{text(group, 'name', lang)}</dt>
						<dd>{group.skills!.join(', ')}</dd>{/each}
				</dl>
			</div>

			{#snippet paper(item: (typeof papers)[0][0])}
				<li>
					<p class="date">{when(item.date, lang)}</p>
					<div>
						<h4>
							{#if item.link}<a href={item.link}>{plain(item.title)}</a>{:else}{plain(
									item.title
								)}{/if}
						</h4>
						{#if item.keywords}<p class="small">{item.keywords.join(', ')}</p>{/if}
					</div>
				</li>
			{/snippet}
			{#each [['publications', papers], ['certifications', certificates]] as const as [id, [first, rest]] (id)}
				<div class="part" {id}>
					<h3>{t[id]} <small>{first.length + rest.length}</small></h3>
					<div>
						<ol class="papers">
							{#each first as item, i (i)}{@render paper(item)}{/each}
						</ol>
						<details>
							<summary class="quiet">{t.rest} {rest.length}</summary>
							<ol class="papers">
								{#each rest as item, i (i)}{@render paper(item)}{/each}
							</ol>
						</details>
					</div>
				</div>
			{/each}
		</div>
	</section>
</main>
<Bottom {lang} />
<svelte:element this={'script'} type="module" src="{base}/js/page.js"></svelte:element>
