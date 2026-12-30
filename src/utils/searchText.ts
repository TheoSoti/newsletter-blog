/** Lowercase, strip accents and punctuation, so "Flex-shrink: 0" and "flex shrink" compare equal. */
export const normalizeSearch = (value: string): string =>
	value
		.normalize('NFD')
		.replace(/\p{Diacritic}/gu, '')
		.toLowerCase()
		.replace(/[^\p{L}\p{N}]+/gu, ' ')
		.trim();

interface SearchablePost {
	title: string;
	description: string;
	tags: string[];
}

export const getSearchText = ({ title, description, tags }: SearchablePost, slug: string): string =>
	normalizeSearch([title, slug, description, ...tags].join(' '));

/** Every word of the query must match. Short words only match at the start of a word: "has" should not find "phase". */
export const matchesSearch = (text: string, query: string): boolean => {
	const compactText = text.replaceAll(' ', '');
	return query
		.split(' ')
		.every((word) => (word.length <= 3 ? ` ${text}`.includes(` ${word}`) : compactText.includes(word)));
};
