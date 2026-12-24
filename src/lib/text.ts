import type { Group, Lang } from './site';

const en = {
	role: 'Data scientist and AI engineer',
	pitch: 'I build the whole product, from the model to the last button.',
	description:
		'Guillermo Angarita, data scientist and AI engineer. Real apps you can touch, with measured numbers, and a career you can ask questions to.',
	write: 'Write to me',
	cv: 'My CV',
	skip: 'Skip to the content',
	menu: 'Main',
	work: 'Projects',
	ask: 'Ask',
	career: 'Career',
	other: 'Español',
	dark: 'Dark or light',
	home: 'Home',

	pile: 'Some of the apps',
	next: 'Next app',
	of: 'of',
	names: 'Ten apps you can touch',
	years: ['6+', 'years of data science and AI in industry. Today at'],
	built: ['50+', 'applications with language models in the last three years, for clients'],
	short: '6+ years in industry. Today at',
	path: 'Career, to scale',
	more: 'Read more',

	open: 'Open',
	code: 'See the code',
	download: 'Download',

	askTitle: 'Ask, and see the proof.',
	askText:
		'Paste your job description and see the proof for each requirement, and which ones have none. Or ask a question. Nothing leaves your browser.',

	allTitle: 'Everything I have built.',
	groups: {
		agents: 'AI agents and language models',
		data: 'Data science',
		voice: 'Voice, sound and video',
		daily: 'Daily life',
		dev: 'Tools for developers',
		games: 'Games'
	} as Record<Group, string>,

	howTitle: 'I lead many AI agents at once.',
	how: [
		[
			'My part',
			'The idea, the rules and the last word. I can throw away a result that is not good enough.'
		],
		[
			'Their part',
			'Most of the code. Many of them work at the same time. Each agent has one goal and its own branch, so none can break the work of another.'
		],
		[
			'The proof',
			'I accept no claim without a measurement. Each agent has to bring pictures and numbers, and say what still fails. The numbers of the apps come from there.'
		]
	],

	careerTitle: 'My job, and what came before.',
	about: 'About me',
	experience: 'Experience',
	education: 'Education',
	skills: 'Skills',
	publications: 'Papers and talks',
	certifications: 'Certificates',
	contactTitle: 'Write to me.',
	contactText:
		'Tell me what you want to build, or send me the job. I am in Colombia, and I write in English and Spanish.',

	problem: 'The problem',
	decision: 'The idea',
	play: 'Try it here, now',
	slow: 'The simulated slow phone is a browser on a Mac with the processor 4 times slower, 1.6 Mbit/s and 150 ms of delay.',
	numbersTitle: 'The numbers',
	not: 'Not solved yet',
	facts: 'Good to know',
	parts: 'Where it comes from',
	partsText: 'Two earlier projects became this one. Their pages and their code are still here.',
	partOf: 'This project is now a part of',
	works: 'Works on',
	licence: 'License',
	closed: 'The code is private.',
	noLicence: 'The code is public, without a license.',
	release: 'Latest release',
	made: 'Topics',
	nextApp: 'Next',
	all: 'All projects',
	rest: 'Show the other',
	print: 'Print or save as PDF',
	selected: 'Selected projects',
	lost: 'This sheet is not in the pile.',
	lostText: 'The address may be old. Everything is on the first page.'
};

const es: typeof en = {
	role: 'Ciencia de datos e ingeniería de IA',
	pitch: 'Construyo el producto completo, desde el modelo hasta el último botón.',
	description:
		'Guillermo Angarita, ciencia de datos e ingeniería de IA. Apps reales que puedes tocar, con números medidos, y una carrera a la que puedes hacerle preguntas.',
	write: 'Escríbeme',
	cv: 'Mi hoja de vida',
	skip: 'Saltar al contenido',
	menu: 'Principal',
	work: 'Proyectos',
	ask: 'Pregunta',
	career: 'Carrera',
	other: 'English',
	dark: 'Oscuro o claro',
	home: 'Inicio',

	pile: 'Algunas de las apps',
	next: 'Siguiente app',
	of: 'de',
	names: 'Diez apps que puedes tocar',
	years: ['6+', 'años de ciencia de datos e IA en la industria. Hoy en'],
	built: ['50+', 'aplicaciones con modelos de lenguaje en los últimos tres años, para clientes'],
	short: '6+ años en la industria. Hoy en',
	path: 'Carrera, a escala',
	more: 'Leer más',

	open: 'Abrir',
	code: 'Ver el código',
	download: 'Descargar',

	askTitle: 'Pregunta y mira la prueba.',
	askText:
		'Pega la descripción de tu vacante y mira la prueba de cada requisito, y cuáles no tienen. O haz una pregunta. Nada sale de tu navegador.',

	allTitle: 'Todo lo que he construido.',
	groups: {
		agents: 'Agentes de IA y modelos de lenguaje',
		data: 'Ciencia de datos',
		voice: 'Voz, sonido y video',
		daily: 'Vida diaria',
		dev: 'Herramientas para desarrolladores',
		games: 'Juegos'
	},

	howTitle: 'Dirijo muchos agentes de IA a la vez.',
	how: [
		[
			'Mi parte',
			'La idea, las reglas y la última palabra. Si un resultado no es lo bastante bueno, lo puedo botar.'
		],
		[
			'La parte de ellos',
			'La mayor parte del código. Muchos trabajan al mismo tiempo. Cada agente tiene una sola meta y su propia rama, para que ninguno dañe el trabajo de otro.'
		],
		[
			'La prueba',
			'Si no está medido, no lo acepto. Cada agente tiene que traer imágenes y números, y decir qué falla todavía. De ahí salen los números de las apps.'
		]
	],

	careerTitle: 'Mi trabajo, y lo que vino antes.',
	about: 'Sobre mí',
	experience: 'Experiencia',
	education: 'Educación',
	skills: 'Habilidades',
	publications: 'Artículos y charlas',
	certifications: 'Certificados',
	contactTitle: 'Escríbeme.',
	contactText:
		'Cuéntame qué quieres construir, o mándame la vacante. Estoy en Colombia y escribo en español y en inglés.',

	problem: 'El problema',
	decision: 'La idea',
	play: 'Pruébala aquí mismo',
	slow: 'El celular lento simulado es un navegador en un Mac con el procesador 4 veces más lento, 1.6 Mbit/s y 150 ms de demora.',
	numbersTitle: 'Los números',
	not: 'Lo que falta',
	facts: 'Más datos',
	parts: 'De dónde viene',
	partsText: 'Dos proyectos anteriores se volvieron este. Sus páginas y su código siguen aquí.',
	partOf: 'Este proyecto ahora es parte de',
	works: 'Funciona en',
	licence: 'Licencia',
	closed: 'El código es privado.',
	noLicence: 'El código es público, sin licencia.',
	release: 'Última versión publicada',
	made: 'Temas',
	nextApp: 'Siguiente',
	all: 'Todos los proyectos',
	rest: 'Mostrar los otros',
	print: 'Imprimir o guardar en PDF',
	selected: 'Proyectos escogidos',
	lost: 'Esta hoja no está en la pila.',
	lostText: 'Puede que la dirección sea vieja. Todo está en la primera página.'
};

export const TEXT: Record<Lang, typeof en> = { en, es };
