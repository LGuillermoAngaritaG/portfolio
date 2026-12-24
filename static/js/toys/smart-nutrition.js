// @ts-nocheck -- plain browser code, also used to draw the sheet at build time
// A small piece of the real table: 38 of its 400 foods, with the usual grams of one of each.
// Each line: group, grams, how people write it in English | in Spanish. The first name is shown.
const TABLE = `
grain 120 cheese arepa,arepa with cheese|arepa con queso,arepa de queso
grain 100 arepa,corn arepa|arepa,arepa de maiz
grain 105 empanada|empanada
grain 80 pandebono|pandebono,pan de bono
grain 60 buñuelo|buñuelo
grain 122 rice|arroz
grain 28 bread,toast|pan,tostada
grain 200 pasta,spaghetti|pasta,espagueti
grain 120 potato|papa
grain 240 oatmeal,oats|avena
grain 140 pizza|pizza
bandeja 650 bandeja paisa,paisa platter|bandeja paisa
ajiaco 450 ajiaco|ajiaco
sancocho 450 sancocho|sancocho
grain 60 patacon,tostone|patacón,tostón
protein 75 huevos pericos|huevos pericos,huevo perico
protein 70 chicharron,pork belly|chicharrón
protein 50 egg|huevo
protein 120 chicken|pollo
protein 130 steak,beef,meat|carne,bistec
protein 180 beans|frijoles
protein 185 lentils|lentejas
protein 145 hamburger,burger|hamburguesa
dairy 30 fresh cheese,cheese|queso
dairy 170 yogurt|yogur,yogurt
veg 120 tomato|tomate
veg 70 avocado|aguacate
veg 120 salad|ensalada
fruit 165 mango|mango
fruit 118 banana|banano,banana
fruit 180 apple|manzana
drink 240 coffee|café,tinto
drink 244 milk|leche
drink 330 beer|cerveza
drink 248 hot chocolate,chocolate|chocolate,chocolate caliente
drink 250 coconut lemonade|limonada de coco
drink 250 lemonade|limonada
drink 250 blackberry juice|jugo de mora`;
const COUNTS = {
	en: { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, half: 0.5 },
	es: { un: 1, una: 1, uno: 1, dos: 2, tres: 3, cuatro: 4, media: 0.5, medio: 0.5 }
};
const bare = (text) =>
	text
		.toLowerCase()
		.replace(/ñ/g, 'n~')
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '');
const FOODS = TABLE.trim()
	.split('\n')
	.map((line) => {
		const [, group, grams, en, es] = /^(\w+) (\d+) (.+)\|(.+)$/.exec(line);
		return { group, grams: Number(grams), names: { en: en.split(','), es: es.split(',') } };
	});

/** "2 arepas con queso y un café" as foods with their grams, and the words nobody knew. */
export function read(line, lang) {
	const found = [];
	let left = ` ${bare(line).replace(/[^a-z0-9~.\s]/g, ' ; ')} `;
	const names = FOODS.flatMap((food) =>
		['en', 'es'].flatMap((of) => food.names[of].map((name) => ({ food, name: bare(name) })))
	).sort((a, b) => b.name.length - a.name.length);
	const counts = { ...COUNTS.en, ...COUNTS.es };
	for (const { food, name } of names) {
		// Each word may be plural: "arepas con queso", "hamburguesas".
		const words = name.split(' ').map((word) => `${word}(?:e?s)?`);
		const pattern = new RegExp(
			`(?:(\\d+(?:\\.\\d+)?|${Object.keys(counts).join('|')}) (?:an? )?)?(?:(?:cups?|tazas?|slices?|tajadas?|glass|vaso) (?:of|de) )?${words.join(' ')}(?= )`,
			'g'
		);
		left = left.replace(pattern, (all, count, at) => {
			const many = count ? (counts[count] ?? Math.min(Number(count), 12)) : 1;
			found.push({
				at,
				group: food.group,
				name: food.names[lang][0],
				count: many,
				grams: Math.round(food.grams * many)
			});
			return '#'.repeat(all.length);
		});
	}
	const unknown = left
		.split(/[;#]| y | and | with | con /)
		.map((words) => words.trim())
		.filter(
			(words) =>
				/[a-z]{3}/.test(words) && !/^(the|for|some|las|los|del|breakfast|desayuno)$/.test(words)
		);
	return { found: found.sort((a, b) => a.at - b.at), unknown };
}

/** The bands as HTML. A band is as tall as its food is heavy. */
export function bands(found, lang) {
	const number = (value) => String(value).replace('.', lang === 'es' ? ',' : '.');
	return found
		.map(
			({ group, name, count, grams }) =>
				`<li class="${group}" style="--grams:${grams}"><b>${name[0].toUpperCase()}${name.slice(1)}${count === 1 ? '' : ` ×${number(count)}`}</b> <span>${grams} ${group === 'drink' ? 'ml' : 'g'}</span></li>`
		)
		.join('');
}

export function start(root, lang) {
	const input = root.querySelector('textarea');
	const list = root.querySelector('ul');
	const note = root.querySelector('[data-note]');
	const usual = note.textContent;
	const show = () => {
		const { found, unknown } = read(input.value, lang);
		if (found.length || !input.value.trim()) list.innerHTML = bands(found, lang);
		note.textContent = unknown.length
			? `${note.dataset.unknown} ${unknown.join(', ').replace(/n~/g, 'ñ')}.`
			: usual;
	};
	input.addEventListener('input', show);
}
