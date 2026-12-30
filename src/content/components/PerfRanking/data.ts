// Median times in milliseconds, measured in Chrome 159 on simulated slow 4G (150 ms, 1.6 Mbps) with a 4x CPU slowdown.

export const baseline = { first: 1952, headline: 2448, photo: 4348 };

// Largest gap between five loads of the same version. Smaller changes count as no change
export const noise = 88;

// Change against the original page: negative is sooner
export const fixes = [
	{ name: 'Smaller photo, in AVIF', photo: -1284, headline: 8 },
	{ name: 'Preload the photo', photo: -536, headline: 916 },
	{ name: 'Prerender the HTML', photo: -520, headline: 1273 },
	{ name: 'Animate with CSS, not a library', photo: -328, headline: -283 },
	{ name: 'Native menu, accordion, carousel', photo: -196, headline: -180 },
	{ name: 'Split the bundle', photo: -108, headline: -222 },
	{ name: 'Self-host the fonts', photo: -28, headline: 404 },
	{ name: 'Wrap components in React.memo', photo: -12, headline: -4 },
	{ name: 'Long cache headers', photo: 0, headline: -4 },
	{ name: 'Put the API data in the HTML', photo: 60, headline: 17 },
];

export const waterfall = {
	original: { htmlEnd: 453, jsStart: 461, jsEnd: 1541, photoStart: 1924, photoEnd: 4340, headline: 2448, photo: 4348 },
	preload: { htmlEnd: 453, jsStart: 461, jsEnd: 2448, photoStart: 462, photoEnd: 3805, headline: 3364, photo: 3812 },
	prerender: { htmlEnd: 466, jsStart: 461, jsEnd: 2868, photoStart: 464, photoEnd: 3807, headline: 3721, photo: 3828 },
};

// The key says which fixes are on, in this order. The values are first pixels, headline, main photo.
export const stackFixes = ['Preload the photo', 'Smaller photo, in AVIF', 'Prerender the HTML', 'Animate with CSS', 'Native menu, accordion, carousel'];

export const combos: Record<string, [number, number, number]> = {
	'00000': [1952, 2448, 4348],
	'00001': [1808, 2268, 4152],
	'00010': [1624, 2165, 4020],
	'00011': [1464, 2011, 3820],
	'00100': [992, 3721, 3828],
	'00101': [992, 3470, 3712],
	'00110': [992, 1540, 3676],
	'00111': [996, 1536, 3548],
	'01000': [1960, 2456, 3064],
	'01001': [1800, 2271, 2852],
	'01010': [1612, 2156, 2716],
	'01011': [1468, 2003, 2520],
	'01100': [988, 3340, 2156],
	'01101': [1000, 3202, 2148],
	'01110': [996, 1536, 2156],
	'01111': [992, 1536, 2152],
	'10000': [2864, 3364, 3812],
	'10001': [2596, 3052, 3708],
	'10010': [2380, 2916, 3676],
	'10011': [2112, 2653, 3548],
	'10100': [1000, 3724, 3828],
	'10101': [996, 3480, 3696],
	'10110': [1012, 1538, 3672],
	'10111': [1004, 1536, 3556],
	'11000': [2480, 2975, 2480],
	'11001': [2340, 2791, 2340],
	'11010': [2144, 2684, 2144],
	'11011': [2000, 2536, 2000],
	'11100': [996, 3340, 2144],
	'11101': [996, 3206, 2136],
	'11110': [992, 1528, 2140],
	'11111': [1004, 1536, 2140],
};
