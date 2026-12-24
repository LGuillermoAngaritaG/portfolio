<script lang="ts">
	import { base } from '$app/paths';
	import Bottom from './Bottom.svelte';
	import Head from './Head.svelte';
	import Numbers from './Numbers.svelte';
	import Pic from './Pic.svelte';
	import Status from './Status.svelte';
	import Tear from './Tear.svelte';
	import Top from './Top.svelte';
	import { SITE, name, when } from './career';
	import { numbers, type App, type Lang } from './site';
	import { TEXT } from './text';

	let { lang, app, next }: { lang: Lang; app: App; next: App } = $props();
	const t = $derived(TEXT[lang]);
	const to = $derived(`${base}/${lang === 'es' ? 'es/' : ''}`);
	const label = $derived((lang === 'es' && app.name_es) || app.name);
	const nextLabel = $derived((lang === 'es' && next.name_es) || next.name);
	const entry = $derived(app.catalog);
	const onlyCode = $derived(app.url === app.source);
	const license = $derived(entry?.source.license ?? null);
	const iso = (date: string) => {
		const [year, month] = date.split('-');
		return when(
			`${'Jan Feb Mar Apr May Jun Jul Aug Sept Oct Nov Dec'.split(' ')[+month - 1]} ${year}`,
			lang
		);
	};
</script>

<Head
	{lang}
	path={app.path}
	title="{label}: {app.say[lang]}"
	description="{app.say[lang]} {app.problem[lang]}"
	share={app.id}
	data={{
		'@type': app.type === 'games' ? 'VideoGame' : 'SoftwareApplication',
		name: app.name,
		description: app.say[lang],
		inLanguage: lang,
		...(app.url ? { url: app.url } : {}),
		...(license ? { license } : {}),
		author: { '@type': 'Person', name, url: `${SITE}/` },
		keywords: app.tags.join(', ')
	}}
/>

<div class="cover {app.paper}">
	<Top {lang} path={app.path} />
	<div class="wide opening">
		<div>
			<p class="name"><span class="label">{label}</span> <Status {app} {lang} /></p>
			<h1>{app.say[lang]}</h1>
			{#if !app.online}
				<p class="lead">
					{t.waitingLong}
					{#if app.today}{t.todayIs}
						{app.today[lang].charAt(0).toLowerCase() + app.today[lang].slice(1)}{/if}
				</p>
			{/if}
			<p class="acts">
				{#if app.url && !onlyCode}<a class="button" href={app.url}
						>{app.online ? `${t.open} ${label}` : t.openToday}</a
					>{/if}
				{#if app.source}<a class={onlyCode ? 'button' : 'quiet'} href={app.source}>{t.code}</a>{/if}
				{#if entry?.urls.downloads}<a class="quiet" href={entry.urls.downloads}>{t.download}</a
					>{/if}
			</p>
		</div>
		<div class="shot"><Pic {app} {lang} eager lifted sizes="(min-width: 900px) 56vw, 92vw" /></div>
	</div>
</div>

<main id="main" class="story">
	<div class="wide">
		<div class="two">
			<section>
				<h2>{t.problem}</h2>
				<p class="lead">{app.problem[lang]}</p>
			</section>
			<section>
				<h2>{t.decision}</h2>
				<p class="lead">{app.decision[lang]}</p>
			</section>
		</div>
		<Tear {app} {lang} />
		{#if app.numbers.length}<section>
				<h2>{t.numbersTitle}</h2>
				<Numbers {app} {lang} />
			</section>{/if}
		<div class="two">
			{#if app.not}
				<section>
					<h2>{t.not}</h2>
					<ul class="dots">
						{#each app.not[lang] as line (line)}<li>{numbers(line, lang)}</li>{/each}
					</ul>
				</section>
			{/if}
			<section>
				<h2>{t.facts}</h2>
				<dl>
					{#if entry?.platforms.length}<dt>{t.works}</dt>
						<dd>{entry.platforms.map((item) => item[lang]).join('; ')}</dd>{/if}
					{#if license}<dt>{t.licence}</dt>
						<dd>
							{#if entry?.source.licenseEvidence}<a href={entry.source.licenseEvidence}>{license}</a
								>{:else}{license}{/if}
						</dd>
					{:else if !app.source}<dt>{t.licence}</dt>
						<dd>{t.closed}</dd>
					{:else if entry}<dt>{t.licence}</dt>
						<dd>{t.noLicence}</dd>{/if}
					{#if entry?.release}<dt>{t.release}</dt>
						<dd>
							<a href={entry.release.url}>{entry.release.version}</a>, {iso(entry.release.date)}
						</dd>{/if}
					<dt>{t.made}</dt>
					<dd>{app.tags.join(', ')}</dd>
				</dl>
			</section>
		</div>
	</div>
</main>
<a class="sheet onward {next.paper}" href="{to}{next.path}">
	<span class="wide"><small>{t.nextApp}: {nextLabel}</small><strong>{next.say[lang]}</strong></span>
</a>
<Bottom {lang} />
<svelte:element this={'script'} type="module" src="{base}/js/page.js"></svelte:element>
