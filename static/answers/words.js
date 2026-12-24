// @ts-nocheck
// The words the assistant understands, in English and Spanish. Nothing here says what the portfolio
// contains: a word only counts as proof when a sentence of the portfolio has it too.

// One idea per line. All spellings of an idea are the same word for the search, so a line holds only true
// synonyms. Neo4j is a graph database, but a sentence about graph databases does not say Neo4j.
export const IDEAS = `
python: python, python3
sql: sql
rlang: r language, lenguaje r, rstudio
javascript: javascript, js, ecmascript
typescript: typescript, ts
golang: golang, go language, lenguaje go
java: java
kotlin: kotlin
swift: swift, swiftui
rust: rust, rustlang
cpp: cpp
csharp: csharp
dotnet: dotnet
php: php
laravel: laravel
ruby: ruby
rails: rails, ruby on rails
matlab: matlab
sas: sas
excel: excel
html: html, html5, css, css3
pandas: pandas
numpy: numpy
scipy: scipy
spark: spark, pyspark, apache spark
hadoop: hadoop
hive: hive
powerbi: power bi, powerbi
tableau: tableau
looker: looker
d3: d3, d3js
fastapi: fastapi, fast api
flask: flask
django: django
react: react, reactjs, react js, react native
reactagent: react agent, react agents, agente react
proglang: programming language, coding language, lenguaje de programacion
macos: macos, mac
windows: windows
angular: angular
vue: vue, vuejs
svelte: svelte, sveltekit
nextjs: nextjs
nodejs: nodejs
sklearn: scikit learn, sklearn, scikitlearn
tensorflow: tensorflow
keras: keras
pytorch: pytorch, torch
aws: aws, amazon web services
bedrock: bedrock, aws bedrock, amazon bedrock
sagemaker: sagemaker
gcp: gcp, google cloud, google cloud platform
vertex: vertex ai
azure: azure, microsoft azure
docker: docker
kubernetes: kubernetes, k8s, kubernets
containers: container, containerization, containerized, contenedor, contenedores
terraform: terraform, infrastructure as code, iac
databricks: databricks
snowflake: snowflake
bigquery: bigquery, big query
kafka: kafka
dbt: dbt
postgres: postgres, postgresql
mysql: mysql
mongodb: mongodb, mongo
redis: redis
langchain: langchain
langgraph: langgraph
llamaindex: llamaindex, llama index
huggingface: hugging face, huggingface
vectordb: vector database, vector db, vector store, base de datos vectorial, bases de datos vectoriales
pinecone: pinecone
embeddings: embedding
finetuning: fine tuning, fine tune, finetuning, ajuste fino
rlhf: reinforcement learning, aprendizaje por refuerzo, rlhf
cicd: cicd, continuous integration, integracion continua
jenkins: jenkins
githubactions: github actions
linux: linux
git: git
cursor: cursor
scrum: scrum, scrum master
agile: agile, agil, metodologias agiles
jira: jira
figma: figma
ml: machine learning, ml, aprendizaje automatico, aprendizaje de maquina
dl: deep learning, dl, neural network, neural networks, aprendizaje profundo, redes neuronales, red neuronal
nlp: nlp, natural language processing, procesamiento de lenguaje natural, procesamiento del lenguaje natural, pln
cv: computer vision, vision por computador, vision por computadora, vision artificial, image recognition, reconocimiento de imagenes
genai: generative ai, genai, gen ai, ia generativa, inteligencia artificial generativa
llm: llm, llms, large language model, large language models, language model, language models, modelos de lenguaje, modelo de lenguaje, grandes modelos de lenguaje, llm powered
ai: ai, ia, artificial intelligence, inteligencia artificial, ai engineer
rag: rag, retrieval augmented generation, generacion aumentada por recuperacion, retrieval augmented
agent: agent, agentic, ai agent, ai agents, agente, agent driven, agente de ia
multiagent: multi agent, multiagent, multiagente, multi agente
chatbot: chatbot, chat bot, conversational ai, virtual assistant, asistente virtual, bot de chat, chat based assistant, asistente de chat
voice: voice, voz
voicebot: voicebot, voice bot, voice agent, agente de voz, voice assistant, asistente de voz
speech: speech, speech processing, procesamiento de voz
tts: text to speech, tts, texto a voz, narration, narracion
transcription: speech to text, voz a texto, speech recognition, transcription, transcribe, transcript, transcripcion, transcribir
guardrails: guardrail
graphdb: graph database, graph databases, graph db, base de datos de grafos, bases de datos de grafos
neo4j: neo4j
abtest: ab testing, ab test, pruebas ab, prueba ab
api: api, apis, rest api, rest apis, web service
mlops: mlops, ml ops
deployment: model deployment, despliegue de modelos
devops: devops
cloud: cloud, nube
dataeng: data engineering, data engineer, data engineers, ingenieria de datos, ingeniero de datos
etl: etl
pipelines: data pipeline, pipeline de datos
datasci: data science, data scientist, data scientists, ciencia de datos, ciencia de los datos, cientifico de datos, cientifica de datos
dataviz: data visualization, data visualisation, visualizacion de datos, dashboard, tablero
dataanalysis: data analysis, data analytics, analisis de datos, analitica de datos
scraping: scraping, web scraping, scraper, crawler, crawling
timeseries: time series, series de tiempo, series temporales
forecasting: forecasting
recsys: recommendation system, recommendation systems, recommender, recommender system, sistema de recomendacion, sistemas de recomendacion
frontend: frontend, front end
backend: backend, back end
fullstack: full stack, fullstack
opensource: open source, codigo abierto
privatesource: private source, private project, closed source, proyecto privado, codigo privado, codigo cerrado
publicsource: public source, public project, proyecto publico, codigo publico
sourcecode: source code, codigo fuente
license: license, licence, licencia
statistics: statistics, statistical, estadistica
annotation: annotation, annotations, labeling, labelling, anotacion, anotaciones, etiquetado de datos
research: research, researcher, investigacion, investigador, investigadora
teaching: teaching, teacher, teaching assistant, teach, taught, dar clases, dado clases, dio clases, daba clases, ensenanza, docente, asistente docente, docencia
mentoring: mentoring, mentor, mentoria
podcast: podcast
imageproc: image processing, procesamiento de imagenes
sectors: industries, sectors, sector, sectores, industrias
conference: conference, talks at conferences, talk at conferences, conference talk, spoken at conferences, speak at conferences, charlas en congresos, charlas en conferencias, conferencia, congreso
whitepaper: whitepaper, white paper
thesis: thesis, tesis
scholarship: scholarship, beca
lead: leader, lead, leadership, lider, liderazgo
security: cybersecurity, cyber security, information security, ciberseguridad, seguridad informatica
ios: ios, iphone
support: customer support, customer service, soporte a clientes, atencion al cliente, servicio al cliente
materials: materials science, materials engineering, material science, ciencia de materiales, ingenieria de materiales
physics: physics, applied physics, fisica, fisica aplicada
cs: computer science, ciencias de la computacion, informatica, ingenieria informatica
softeng: software engineering, ingenieria de software
syseng: ingenieria de sistemas, systems engineering
bachelor: bachelor, bachelors, bs, bsc, b sc, undergraduate degree, pregrado, licenciatura, grado universitario
master: master, masters, msc, ms c, m sc, maestria, postgrado, posgrado
phd: phd, ph d, doctorate, doctoral, doctorado
nutrition: nutrition, nutritional, food, food label, nutricion, alimentos, comida, alimentacion
guitar: guitar, guitarra, chord, acorde
expenses: split bill, splits bill, splitting bill, split expense, dividir gasto, expense, expenses, shared expenses, bills, gastos, gastos compartidos
books: book, libro
study: study material, material de estudio
meetings: meeting, reunion, reuniones
trading: trading, trading strategies, backtest, backtesting, estrategias de trading, estrategias de inversion
video: video, videos, screen recording, grabacion de pantalla, video editing, edicion de video
timer: pomodoro, focus timer, timer, temporizador
game: game, videogame, video game, game development, juego, videojuego, desarrollo de videojuegos
multiplayer: multiplayer, multijugador
planning: planner, planning, planificacion, planning workspace
template: template, plantilla
workflow: workflow, flujo de trabajo
automation: automation, automatizacion
webapp: web app, web apps, webapp, web application, aplicacion web, aplicaciones web
desktopapp: desktop app, desktop application, aplicacion de escritorio
satisfaction: client satisfaction, customer satisfaction, satisfaccion de los clientes, satisfaccion del cliente
plainenglish: plain english, ingles sencillo
english: english, ingles
people: team lead, tech lead, lider de equipo, lider tecnico, people management, team management, manage team, managing team, lead team, leading team, leadership of team, manage people, managing people, team of, direct report, liderar equipo, liderazgo de equipo, gestion de equipo, equipo de
`;

// A sentence about the first is also a sentence about the second.
export const IMPLIES = {
	aws: ['cloud'], azure: ['cloud'], gcp: ['cloud'], bedrock: ['aws', 'cloud'], docker: ['containers'],
	kubernetes: ['containers'], llm: ['genai', 'ai'], genai: ['ai'], ml: ['ai'], dl: ['ml', 'ai'], rag: ['llm', 'genai', 'ai'], fastapi: ['api'],
	speech: ['voice'], tts: ['speech', 'voice'], transcription: ['speech'], voicebot: ['voice'], multiagent: ['agent'],
	opensource: ['sourcecode', 'license'], privatesource: ['sourcecode'], publicsource: ['sourcecode', 'license'], reactagent: ['agent']
};

// Names that are also common words count only next to a word that shows a tool is meant.
export const SHORT_NAMES = { r: 'rlang', go: 'golang' };

export const STOP = {
	en: `a an and any are as at be been by can could did do does doing done for from get give had has have having he her
him his i if in into is it its just know knows known knew let like list me my of on one or our please she show so some tell that the
their them there these they thing things this those to us use used uses using was we were what whats when where which who whom whose
will with would you your s t about also really actually currently now ever yet kind kinds sort type types many much how all more
other else guillermo angarita luis portfolio information info work worked works working experience experienced background skill
skills skilled ability abilities make makes made built build builds building create created creates develop developed develops developing
write wrote written good familiar expertise expert proficient tool tools technology technologies tech stack involve involves
involving related anything something say says want need find see look looking explain describe hi hello hey thanks thank ok yes no
requirement requirements qualifications appear appears come comes first happen happened happening relevant proof evidence example examples hands practical real own personal program programs programming code codes coding system systems between before after until run runs running ever stay stayed spend spent`,
	es: `a al algo alguna algunas alguno algunos algun ante como con cual cuales cuando cuanta cuantas cuanto cuantos de del dice donde e el
ella ellos en era eres es esa ese eso esta estas este esto estos fue ha haber habia hace hacen hacer hecho hay hizo la las le les lo
los mas me mi mis muy no nos o para pero por porque puede puedo que quien quienes se sea ser si sido sin sobre son su sus tambien te
tiene tienen tener tenido tu tus u un una uno unos y ya yo sabe saber conoce conocer conocimiento conocimientos usa usar usado usan uso utiliza utilizado trabaja trabajar
trabajado trabajo trabajos experiencia habilidad habilidades herramienta herramientas tecnologia tecnologias dime cuentame muestrame muestra
mostrar quiero ver explica describe hola gracias buenas buenos dias tardes portafolio informacion guillermo angarita luis creado crear
creo desarrollado desarrollar desarrollo construido construir haya relacionado relacionados relacionada relacionadas ejemplo ejemplos paso pasado sucedio
manejo maneja dominio domina propio propios todo todos toda todas actualmente ahora alguna vez programa programar sistema sistemas entre requisito requisitos buscamos ofrecemos deseable minimo aparece aparecen van va primero primeros antes despues hasta desde hacia funciona funcionan estuvo duro corre sirve sirven trata trato`
};

// Words that say what kind of answer is wanted.
export const KINDS = {
	project: 'project projects app apps product products | proyecto proyectos producto productos aplicacion aplicaciones',
	game: 'games | juegos videojuegos',
	certification: 'certification certifications certificate certificates certified cert certs course courses | certificacion certificaciones certificado certificados curso cursos',
	publication: 'publication publications publish published paper papers article articles | publicacion publicaciones publicado publico publicar articulo articulos',
	education: 'education degree degrees study studied studies academic university college graduate graduated graduation diploma | educacion academica formacion estudio estudios estudiado estudiar titulo titulos universidad carrera grado graduo',
	experience: 'job jobs company companies employer employers employed employment career role roles position positions history | empresa empresas empleo empleos empleado empleada empleador puesto puestos cargo cargos profesional trayectoria historial historia'
};

export const ASKS = {
	contact: 'contact email mail reach hire linkedin github cv resume | curriculum contactar contacto contactarme correo contratar contrato escribirle hoja vida',
	time: 'year years long since timeline when released release launch launched finish finished leave left join joined start started begin began duration period date dates | termino salio ano anos tiempo desde periodo fecha fechas empezo comenzo cuando',
	now: 'current currently present today now latest | actual actualmente hoy ahora',
	count: 'many number | cuantos cuantas numero',
	best: 'best main top strongest key important impressive notable featured better | mejores mejor principales principal destacados destacado importantes importante fuertes fuerte',
	who: 'who summary profile bio intro introduction about | quien resumen perfil presentacion',
	skill: 'skill skills tool tools technology technologies tech stack strength strengths ability abilities code coding program programming | programar habilidad habilidades herramienta herramientas tecnologia tecnologias fortalezas competencias',
	work: 'work works worked working experience | trabajo trabajos trabaja trabajado trabajar trabajando experiencia',
	made: 'make makes made built build builds building create created creates develop developed | creado creo construido desarrollado hecho hizo'
};

// Personal questions the portfolio does not answer. Some of these words also mean something else in it
// ("live previews", "driver's license"), so alone they never count as found.
export const PERSONAL = `person guy candidate persona tipo candidato candidata nice smart honest reliable trustworthy lazy funny honesto honesta confiable listo lista inteligente perezoso perezosa
libre contract contractor freelance freelancer relationship girlfriend boyfriend novio novia colombian colombiano colombiana day days dia dias favorite favourite favorito favorita preferido live lives living based location located address city country move relocate relocation remote remotely onsite travel age old
birthday married marry single wife husband partner children kids family salary rate price cost money earn pay visa sponsorship citizenship nationality
passport available availability notice hobby hobbies religion politics health speak speaks spoken fluent language languages english spanish french german
driver driving smoke pet pets tall weight reference references vive vivir ubicado ubicacion direccion ciudad pais edad anios nacio cumpleanos casado casada soltero
soltera esposa esposo pareja hijos familia salario sueldo tarifa precio cobra gana visado nacionalidad pasaporte disponible disponibilidad pasatiempos
religion politica salud habla hablar idioma idiomas ingles espanol frances aleman remoto viajar mudarse referencias telefono phone whatsapp`;

// A field of business. An app that reads bank messages is not experience in a bank, so only jobs and the profile count.
export const BUSINESS = 'bank banks banking fintech finance financial insurance healthcare hospital hospitals retail telecom logistics government energy pharma | banco bancos banca financiero financiera finanzas seguros salud hospitales gobierno energia logistica';

// Languages that people speak. An app with a Spanish voice is no proof that somebody speaks Spanish.
export const SPOKEN = 'english spanish french german portuguese italian chinese japanese | ingles espanol frances aleman portugues italiano chino japones';

// Answered only by a sentence of the profile that says it: "I am in Colombia, and I write in English and Spanish."
export const PLACE = '(where|donde) .*(live|lives|living|based|located|is (he|she|they|{first})$|vive|esta$|ubicad[oa])|(location|ubicacion|based in|country|pais)$';
export const IS_PLACE = '(i am|i live|based|estoy|vivo) in|(estoy|vivo) en';
export const TONGUES = '(what|which|que|cuales|cuantos|how many) .*(languages?|idiomas?).*(speak|speaks|spoken|write|writes|habla|escribe)|(spoken languages?|idiomas?)$';
export const LEVEL = 'fluent|fluency|advanced|native|excellent|spoken|proficien|bilingual|[bc][12]\\b|avanzad|fluid|nativ|hablad|excelente|bilingue';

// Asked with a person: "can I call him", "send me the CV", "are they looking for a job", "¿cuántos años tiene?".
export const REACH = '(call|phone|text|message|meet|talk to|speak (to|with)|interview) (him|her|them|{first})|can we (talk|meet|speak|chat)|(schedule|book|arrange|set up)( a| an)? (call|meeting|interview|chat)|(agendar|programar)( una)? (llamada|entrevista|reunion)|(send|share|download|see|get)( me)?( \\w+)? (cv|resume)|((llamar|entrevistar|contactar|escribir)l[oae]|hablar con)|(lo|la|le) (puedo|podemos|podria|podriamos) (llamar|entrevistar|contactar|escribir)|(enviame|enviar|mandame|descargar|ver)( \\w+)? (cv|hoja de vida|curriculum)';
// A question about the person, not about an app.
export const PERSON = 'he|she|they|you|{first}|puede|puedes|podria|tiene|sabe|ha|es|esta';
export const PRIVATE = '(looking|searching|open) (for|to)( an?)?( new)? (jobs?|work|roles?|positions?|offers?)|(busca|buscando|abiert[oa] a)( un| una)?( nuevo| nueva)? (trabajo|empleo|puesto|ofertas?)|cuantos anos tiene( {first})?$|where (is|are) (he|she|they|you|{first}) from|de donde (es|eres|viene)|(a|biggest|greatest|worst|main|your|his|her|their) (failure|weakness(es)?|mistake|regret)|(peor|mayor|su|un) (fracaso|error|debilidad|defecto)|how many years old|(are|do) you .*(ai|bot|robot|human|chatgpt)|owns? (a|an|his|her|their) (company|business)|tiene (una )?empresa';

export const NOT = 'not dont doesnt didnt isnt cant cannot never without except lacks lack nunca sin tampoco excepto';

// How job texts are cut into requirements.
export const JOB = {
	wants: `require|required|requirement|must|need|experience|experienced|knowledge|proficien|familiar|understanding|skill|degree|bachelor|master|phd|years|fluent|ability|able to|strong|solid|expert|certif|background|track record|hands-on|comfortable|
requisito|requer|necesit|experiencia|conocimiento|manejo|dominio|habilidad|capacidad|titulo|pregrado|maestria|doctorado|anos|ingles|solid|certific|formacion|deseable|valora|imprescindible|looking for|has built|has worked`,
	// Daily tasks. Only the ones that name a skill are compared.
	duties: 'responsibilit|what you.{1,4}(ll|will) (do|work)|you will do|your (role|tasks|day)|the role|funciones|responsabilidad|que haras|lo que haras|tareas',
	yes: 'requirement|qualification|what you|what we need|what we want|we need|you have|you bring|you are|you will need|must have|nice to have|skills|about you|who you are|looking for|preferred|plus|bonus|stack|requisito|perfil|que buscamos|buscamos|necesitas|que necesitamos|deseable|conocimientos|experiencia|formacion|valoramos|se valora|tecnologias',
	no: 'we offer|benefit|perks|about us|about the company|who we are|our company|what we offer|compensation|salary|how to apply|equal opportunit|ofrecemos|beneficio|sobre nosotros|quienes somos|nuestra empresa|que ofrecemos|salario|como aplicar|como postular',
	// Words around "5 years of experience" that do not name a field of work.
	plain: 'year experience professional industry relevant total overall least minimum minimo work hand proven strong solid plus more similar role laboral profesional industria relevante menos al total equivalente yr',
	// Ideas that a job text also uses for daily work, not for a skill.
	daily: '#sectors #license #meetings #planning #books #study #sourcecode',
	not: 'not required|not needed|no need|not necessary|no es necesari|no se requiere|no hace falta|sin necesidad'
};

export const PHRASES = {
	en: {
		label: n => `Ask about ${n}’s work`,
		promise: 'Answers appear while you type, in the exact words of this portfolio.',
		job: 'Paste a job description',
		jobLabel: 'Job description',
		jobHint: 'Paste the whole text here',
		jobPromise: 'The text stays in this page. It is compared in your browser and is not sent anywhere.',
		back: 'Back to questions',
		clear: 'Clear',
		other: 'Español',
		none: 'The portfolio does not say that.',
		noneYears: 'The portfolio does not say how long.',
		aboutRest: w => `This is what it says about ${w}:`,
		nothingAbout: w => `The portfolio says nothing about ${w}.`,
		askDirect: n => `You can ask ${n} directly:`,
		contact: n => `Contact ${n}`,
		corrected: w => `Showing ${w}`,
		where: w => `Where ${w} appears in the portfolio`,
		says: 'What the portfolio says',
		years: 'Drawn to scale',
		inYear: y => `${y} in the portfolio`,
		before: y => `Before ${y}`,
		now: 'Current role in the portfolio',
		count: { project: n => `The portfolio lists ${n} projects.`, certification: n => `The portfolio lists ${n} certifications.`, publication: n => `The portfolio lists ${n} publications.`, experience: n => `The portfolio lists ${n} jobs.`, education: n => `The portfolio lists ${n} degrees.`, game: n => `The portfolio lists ${n} ${n === 1 ? 'game' : 'games'}.` },
		kind: { project: 'Projects', certification: 'Certifications', publication: 'Publications', experience: 'Jobs', education: 'Education', skill: 'Skills', game: 'Games', profile: 'Profile' },
		first: 'First in the portfolio',
		rest: 'The rest, by kind',
		category: { agents: 'AI agents and language models', data: 'Data science', voice: 'Voice, sound and video', daily: 'Daily life', dev: 'Tools for developers', games: 'Games', other: 'Other' },
		more: n => `Show ${n} more`,
		next: 'Ask next',
		nextNames: { who: n => `Who is ${n}?`, work: n => `Where has ${n} worked?`, projects: () => 'Which projects come first?', contact: n => `How can I contact ${n}?`, tool: t => `Where does ${t} appear?`, page: t => `What is ${t}?`, year: y => `What happened in ${y}?`, study: n => `What did ${n} study?`, long: n => `How many years of experience does ${n} have?` },
		today: 'today',
		map: 'The career in this portfolio, drawn to scale',
		studies: 'Studies', papers: 'Publications', certs: 'Certificates',
		jobEmpty: 'Paste a longer text, with the requirements of the job.',
		jobNoLines: 'No requirement found in this text. Paste the part that lists what the job needs.',
		people: 'leading people',
		requirement: 'The job asks for', proof: 'The portfolio shows',
		noProof: 'No proof in the portfolio',
		noProofFor: 'No proof in the portfolio for',
		counted: (all, full, some) => `The portfolio names what ${full} of ${all} requirements ask for${some ? `, and a part of ${some} more` : ''}`,
		allProof: 'Every requirement found in this text has something beside it. Read each one and decide.',
		notChecked: n => `${n} ${n === 1 ? 'line was' : 'lines were'} not read as a requirement`,
		nothingOn: w => `Nothing about ${w}.`,
		noYearsFor: 'It does not say for how many years.',
		noLevelFor: 'It does not say the level.',
		yearsLess: y => `The portfolio says ${y}, not more.`,
		sheet: 'Make a page to send', sheetBlocked: 'The browser blocked the new page. It was saved as a file.',
		sheetPrint: 'Print or save as PDF', sheetHint: 'Or save this page as a file and send it.',
		sheetFor: job => `Compared with: ${job}`,
		sheetSource: date => `Each proof is a sentence, a title or a tag of the portfolio, as it was on ${date}. This page gives no grade.`,
		copy: 'Copy as text', copied: 'Copied', copyFailed: 'Could not copy. Select the text and copy it by hand.',
		sample: 'Try an example',
		sampleText: 'What you will need:\n- 4+ years of experience in data science\n- Python and SQL\n- Experience with LLMs, RAG and AWS\n- Kubernetes and Terraform\n- Experience with voice agents\n- A PhD in Computer Science',
		small: 'Licence, platforms and limits',
		open: 'Open the page', site: 'Visit', release: 'Release',
		tagged: 'Tagged',
		legend: { experience: 'Jobs', education: 'Studies', publication: 'Publications', certification: 'Certificates', project: 'Projects', skill: 'Skills' },
		year: (y, n) => `${y}: ${n} ${n === 1 ? 'entry' : 'entries'}`,
		ready: n => `${n} ${n === 1 ? 'entry' : 'entries'} shown`,
		server: 'Ask the assistant online', serverNote: 'This sends your question to the server of this portfolio.',
		serverWait: 'Waiting for the server', serverFail: 'The server did not answer. Try again, or ask directly.',
		original: 'Original in English'
	},
	es: {
		label: n => `Pregunta por el trabajo de ${n}`,
		promise: 'Las respuestas aparecen mientras escribes, con las palabras de este portafolio.',
		job: 'Pegar una oferta de trabajo',
		jobLabel: 'Oferta de trabajo',
		jobHint: 'Pega aquí el texto completo',
		jobPromise: 'El texto se queda en esta página. Se compara en tu navegador y no se envía a ninguna parte.',
		back: 'Volver a las preguntas',
		clear: 'Borrar',
		other: 'English',
		none: 'El portafolio no dice eso.',
		noneYears: 'El portafolio no dice cuánto tiempo.',
		aboutRest: w => `Esto es lo que dice sobre ${w}:`,
		nothingAbout: w => `El portafolio no dice nada sobre ${w}.`,
		askDirect: n => `Puedes preguntarle directamente a ${n}:`,
		contact: n => `Contacto de ${n}`,
		corrected: w => `Mostrando ${w}`,
		where: w => `Dónde aparece ${w} en el portafolio`,
		says: 'Lo que dice el portafolio',
		years: 'Dibujado a escala',
		inYear: y => `${y} en el portafolio`,
		before: y => `Antes de ${y}`,
		now: 'Trabajo actual en el portafolio',
		count: { project: n => `El portafolio muestra ${n} proyectos.`, certification: n => `El portafolio muestra ${n} certificaciones.`, publication: n => `El portafolio muestra ${n} publicaciones.`, experience: n => `El portafolio muestra ${n} trabajos.`, education: n => `El portafolio muestra ${n} títulos.`, game: n => `El portafolio muestra ${n} ${n === 1 ? 'juego' : 'juegos'}.` },
		kind: { project: 'Proyectos', certification: 'Certificaciones', publication: 'Publicaciones', experience: 'Trabajos', education: 'Estudios', skill: 'Habilidades', game: 'Juegos', profile: 'Perfil' },
		first: 'Primeros en el portafolio',
		rest: 'El resto, por tipo',
		category: { agents: 'Agentes de IA y modelos de lenguaje', data: 'Ciencia de datos', voice: 'Voz, sonido y video', daily: 'Vida diaria', dev: 'Herramientas para desarrolladores', games: 'Juegos', other: 'Otros' },
		more: n => `Mostrar ${n} más`,
		next: 'Otras preguntas',
		nextNames: { who: n => `¿Quién es ${n}?`, work: n => `¿Dónde ha trabajado ${n}?`, projects: () => '¿Qué proyectos van primero?', contact: n => `¿Cómo contactar a ${n}?`, tool: t => `¿Dónde aparece ${t}?`, page: t => `¿Qué es ${t}?`, year: y => `¿Qué pasó en ${y}?`, study: n => `¿Qué estudió ${n}?`, long: n => `¿Cuántos años de experiencia tiene ${n}?` },
		today: 'hoy',
		map: 'La carrera en este portafolio, dibujada a escala',
		studies: 'Estudios', papers: 'Publicaciones', certs: 'Certificados',
		jobEmpty: 'Pega un texto más largo, con los requisitos del trabajo.',
		jobNoLines: 'No encontré requisitos en este texto. Pega la parte que dice qué necesita el trabajo.',
		people: 'liderar personas',
		requirement: 'El trabajo pide', proof: 'El portafolio muestra',
		noProof: 'Sin prueba en el portafolio',
		noProofFor: 'Sin prueba en el portafolio para',
		counted: (all, full, some) => `El portafolio nombra lo que piden ${full} de ${all} requisitos${some ? ` y una parte de ${some} más` : ''}`,
		allProof: 'Cada requisito encontrado en este texto tiene algo al lado. Lee cada uno y decide.',
		notChecked: n => `${n} ${n === 1 ? 'línea no se leyó' : 'líneas no se leyeron'} como requisito`,
		nothingOn: w => `Nada sobre ${w}.`,
		noYearsFor: 'No dice durante cuántos años.',
		noLevelFor: 'No dice el nivel.',
		yearsLess: y => `El portafolio dice ${y}, no más.`,
		sheet: 'Hacer una página para enviar', sheetBlocked: 'El navegador bloqueó la página nueva. Se guardó como archivo.',
		sheetPrint: 'Imprimir o guardar como PDF', sheetHint: 'O guarda esta página como archivo y envíala.',
		sheetFor: job => `Comparado con: ${job}`,
		sheetSource: date => `Cada prueba es una frase, un título o una etiqueta del portafolio, como estaba el ${date}. Esta página no pone nota.`,
		copy: 'Copiar como texto', copied: 'Copiado', copyFailed: 'No se pudo copiar. Selecciona el texto y cópialo a mano.',
		sample: 'Probar un ejemplo',
		sampleText: 'Requisitos:\n- Mínimo 4 años de experiencia en ciencia de datos\n- Python y SQL\n- Experiencia con LLM, RAG y AWS\n- Kubernetes y Terraform\n- Experiencia con agentes de voz\n- Doctorado en informática',
		small: 'Licencia, plataformas y límites',
		open: 'Abrir la página', site: 'Visitar', release: 'Versión',
		tagged: 'Etiquetas',
		legend: { experience: 'Trabajos', education: 'Estudios', publication: 'Publicaciones', certification: 'Certificados', project: 'Proyectos', skill: 'Habilidades' },
		year: (y, n) => `${y}: ${n} ${n === 1 ? 'entrada' : 'entradas'}`,
		ready: n => `${n} ${n === 1 ? 'entrada' : 'entradas'} en pantalla`,
		server: 'Preguntar al asistente en línea', serverNote: 'Esto envía tu pregunta al servidor de este portafolio.',
		serverWait: 'Esperando al servidor', serverFail: 'El servidor no respondió. Intenta otra vez o pregunta directamente.',
		original: 'Original en inglés'
	}
};

// Questions about these are answered by the small print of a project page.
export const SMALL_PRINT = '#ios #opensource #privatesource #publicsource #license #macos #windows #linux ~mit ~apache ~gpl ~prototyp ~prototip ~beta ~playtest';

// The portfolio does not grade the person, so these get the proof under "does not say".
export const GRADE = 'why|an? (good|great|bad|strong)|(buen|mal)[oa]?|por que|how (good|well|bad|skilled)|good (at|with)|teach me|experts?|proficient|(que|cual) (tan|es el nivel)|bueno (en|con)|expert[oa]s?|domina';
