import type { Group, Lang } from './site';

const en = {
	role: 'Data scientist and AI engineer',
	pitch: 'I build the whole product, from the model to the last button.',
	description:
		'Guillermo Angarita, data scientist and AI engineer. Real apps you can pull apart, with measured numbers before and after, and a career you can ask questions to.',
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
	years: ['6+', 'years of data science and AI in industry'],
	built: ['50+', 'applications with language models, for clients around the world'],
	path: 'Career, to scale',
	more: 'Read more',

	state: {
		online: 'Online',
		open: 'Code is public',
		older: 'Online. New version soon',
		code: 'Code is public. New version soon',
		none: 'Not online yet'
	},
	waiting: 'New version',
	shownNew: 'The picture shows the new version. It is not published yet.',
	today: 'You can use this today:',
	todayCode: 'You can read this today:',
	notYet: 'It works on my computer. It is not online yet.',
	openToday: 'Open what is online',
	open: 'Open',
	code: 'See the code',
	download: 'Download',

	tearTitle: 'Tear off the old one.',
	tearText: 'These apps existed already. Pull the old version away and look at the new one.',
	tearPick: 'Choose an app',
	tearHandle: 'How much of the old version you see',
	old: 'Before',
	oldOnline: 'Online today',
	new: 'Now',
	race: 'Feel the wait',
	raceStop: 'Stop',
	raceNote: 'Press, and both take as long as they really took.',
	from: 'from',
	to: 'to',

	askTitle: 'Ask, and see the proof.',
	askText:
		'Ask a question or paste your job description. Every answer is a line from this page, with its link. Nothing leaves your browser.',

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
		'In December 2026, agents made new versions of 18 of these apps, many of them at the same time. Agents write most of that code. The idea, the rules and the last word are mine.',
		'Each agent gets one goal, clear rules and its own branch. No agent can break the work of another one, and I can throw away a result that is not good enough.',
		'I accept no claim without a measurement. Each agent has to bring pictures and numbers from before and after, and say what still fails. The numbers on this page come from there.'
	],

	careerTitle: 'Before the apps, and beside them.',
	about: 'About me',
	experience: 'Experience',
	education: 'Education',
	skills: 'Skills',
	publications: 'Papers and talks',
	certifications: 'Certificates',
	contactTitle: 'Write to me.',
	contactText: 'In English or Spanish.',

	problem: 'The problem',
	decision: 'The idea',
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
	print: 'Print or save as PDF',
	selected: 'Selected projects',
	lost: 'This sheet is not in the pile.',
	lostText: 'The address may be old. Everything is on the first page.'
};

const es: typeof en = {
	role: 'Ciencia de datos e ingeniería de IA',
	pitch: 'Construyo el producto completo, desde el modelo hasta el último botón.',
	description:
		'Guillermo Angarita, ciencia de datos e ingeniería de IA. Apps reales que puedes despegar con el dedo, con números medidos antes y después, y una carrera a la que puedes hacerle preguntas.',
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
	years: ['6+', 'años de ciencia de datos e IA en la industria'],
	built: ['50+', 'aplicaciones con modelos de lenguaje, para clientes de todo el mundo'],
	path: 'Carrera, a escala',
	more: 'Leer más',

	state: {
		online: 'En línea',
		open: 'Código público',
		older: 'En línea. Pronto, versión nueva',
		code: 'Código público. Pronto, versión nueva',
		none: 'Todavía no está en línea'
	},
	waiting: 'Versión nueva',
	shownNew: 'La imagen muestra la versión nueva. Todavía no está publicada.',
	today: 'Esto ya lo puedes usar hoy:',
	todayCode: 'Esto ya lo puedes leer hoy:',
	notYet: 'Funciona en mi computador. Todavía no está en línea.',
	openToday: 'Abrir lo que está en línea',
	open: 'Abrir',
	code: 'Ver el código',
	download: 'Descargar',

	tearTitle: 'Arranca la versión vieja.',
	tearText: 'Estas apps ya existían. Quita la versión anterior y mira la nueva.',
	tearPick: 'Escoge una app',
	tearHandle: 'Cuánto se ve de la versión anterior',
	old: 'Antes',
	oldOnline: 'Hoy en línea',
	new: 'Ahora',
	race: 'Siente la espera',
	raceStop: 'Parar',
	raceNote: 'Oprime, y las dos tardan lo que tardaron de verdad.',
	from: 'de',
	to: 'a',

	askTitle: 'Pregunta y mira la prueba.',
	askText:
		'Haz una pregunta o pega la descripción de tu vacante. Cada respuesta es una línea de esta página, con su enlace. Nada sale de tu navegador.',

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
		'En diciembre de 2026, los agentes hicieron versiones nuevas de 18 de estas apps, muchas al mismo tiempo. Ellos escriben la mayor parte de ese código. La idea, las reglas y la última palabra son mías.',
		'Cada agente recibe una meta, reglas claras y su propia rama. Ningún agente puede dañar el trabajo de otro, y puedo botar un resultado que no sea lo bastante bueno.',
		'No acepto ninguna afirmación sin una medición. Cada agente tiene que traer imágenes y números de antes y después, y decir qué falla todavía. De ahí salen los números de esta página.'
	],

	careerTitle: 'Antes de las apps, y al lado de ellas.',
	about: 'Sobre mí',
	experience: 'Experiencia',
	education: 'Educación',
	skills: 'Habilidades',
	publications: 'Artículos y charlas',
	certifications: 'Certificados',
	contactTitle: 'Escríbeme.',
	contactText: 'En español o en inglés.',

	problem: 'El problema',
	decision: 'La idea',
	numbersTitle: 'Los números',
	not: 'Lo que falta',
	facts: 'Para saber',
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
	print: 'Imprimir o guardar en PDF',
	selected: 'Proyectos escogidos',
	lost: 'Esta hoja no está en la pila.',
	lostText: 'Puede que la dirección sea vieja. Todo está en la primera página.'
};

export const TEXT: Record<Lang, typeof en> = { en, es };
