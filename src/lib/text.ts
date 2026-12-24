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
	pull: 'Pull the sheet',
	next: 'Next app',
	pause: 'Pause',
	play: 'Play',
	more: 'Read more',

	online: 'Online',
	waiting: 'Next version',
	private: 'Not public yet',
	waitingLong: 'This is the next version. It is not published yet.',
	todayIs: 'Online today:',
	openToday: "Open today's version",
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
	raceNote: 'Both bars run in real time.',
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

	howTitle: 'How I work.',
	how: [
		'Many of these apps got a new version in December 2026. AI agents wrote most of that code, many at the same time. I gave the goal and the rules.',
		'Each app had its own branch and its own agent. Each agent had to bring pictures and measurements from before and after, and to say what still fails. The numbers on this page come from there.',
		'Nothing goes online by itself. I publish. That is why some apps here say "Next version".'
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
	pull: 'Arranca la hoja',
	next: 'Siguiente app',
	pause: 'Pausa',
	play: 'Seguir',
	more: 'Leer más',

	online: 'En línea',
	waiting: 'Próxima versión',
	private: 'Todavía no es pública',
	waitingLong: 'Esta es la próxima versión. Todavía no está publicada.',
	todayIs: 'Hoy en línea:',
	openToday: 'Abrir la versión de hoy',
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
	raceNote: 'Las dos barras corren en tiempo real.',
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

	howTitle: 'Así trabajo.',
	how: [
		'Muchas de estas apps recibieron una versión nueva en diciembre de 2026. Agentes de IA escribieron la mayor parte de ese código, muchos al mismo tiempo. Yo puse la meta y las reglas.',
		'Cada app tuvo su propia rama y su propio agente. Cada agente tenía que traer imágenes y mediciones de antes y después, y decir qué falla todavía. De ahí salen los números de esta página.',
		'Nada sale en línea solo. Publico yo. Por eso algunas apps dicen «Próxima versión».'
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
