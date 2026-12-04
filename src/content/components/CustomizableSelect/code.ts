// Tiny highlighter for the code panels next to each demo.
// Each line can belong to one or more groups, so the active demo state can highlight it.

export type CodeLine = string | { text: string; groups: string };

const escape = (value: string) =>
	value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

const token = (type: string, value: string) =>
	value ? `<span class="tok-${type}">${escape(value)}</span>` : '';

function cssLine(line: string) {
	const indent = line.match(/^\t*/)?.[0] ?? '';
	const body = line.slice(indent.length);

	if (body.startsWith('/*')) return indent + token('comment', body);
	if (body === '}' || body === '{') return indent + token('punctuation', body);

	if (body.endsWith('{')) {
		const selector = body.slice(0, -1).trimEnd();
		const type = selector.startsWith('@') ? 'keyword' : 'selector';
		return `${indent}${token(type, selector)} ${token('punctuation', '{')}`;
	}

	const declaration = body.match(/^([\w-]+)(:\s*)(.*?)(;?)$/);
	if (declaration) {
		const [, property, colon, value, semicolon] = declaration;
		return (
			indent +
			token('property', property) +
			token('punctuation', colon.trim()) +
			' ' +
			token('value', value) +
			token('punctuation', semicolon)
		);
	}

	// Selector lists that continue on the next line, such as "select,".
	if (body.endsWith(',')) {
		return indent + token('selector', body.slice(0, -1)) + token('punctuation', ',');
	}

	return indent + token('value', body);
}

function htmlLine(line: string) {
	const indent = line.match(/^\t*/)?.[0] ?? '';
	const body = line.slice(indent.length);

	return (
		indent +
		body.replace(
			/(<\/?)([\w-]+)((?:\s+[\w-]+(?:="[^"]*")?)*)(\s*\/?>)|([^<]+)/g,
			(_match, open, tag, attrs, close, text) => {
				if (text) return token('text', text);

				const attributes = (attrs as string).replace(
					/\s+([\w-]+)(?:="([^"]*)")?/g,
					(_attr: string, name: string, value?: string) =>
						` ${token('attr', name)}${
							value === undefined ? '' : `${token('punctuation', '="')}${token('value', value)}${token('punctuation', '"')}`
						}`,
				);

				return token('punctuation', open) + token('tag', tag) + attributes + token('punctuation', close);
			},
		)
	);
}

export function highlight(lines: CodeLine[], language: 'css' | 'html' = 'css') {
	// Tracks multi-line values such as a transition list after "transition:".
	let inValue = false;

	const format = (text: string) => {
		if (language === 'html') return htmlLine(text);

		if (inValue) {
			const indent = text.match(/^\t*/)?.[0] ?? '';
			const body = text.slice(indent.length);
			if (body.endsWith(';')) inValue = false;
			const end = body.endsWith(';') || body.endsWith(',') ? body.slice(-1) : '';
			return indent + token('value', end ? body.slice(0, -1) : body) + token('punctuation', end);
		}

		if (/^\t*[\w-]+:$/.test(text)) inValue = true;
		return cssLine(text);
	};

	return lines
		.map((line) => {
			const text = typeof line === 'string' ? line : line.text;
			const groups = typeof line === 'string' ? '' : ` data-groups="${line.groups}"`;
			return `<span class="code-line"${groups}>${text ? format(text) : ''}</span>`;
		})
		.join('');
}
