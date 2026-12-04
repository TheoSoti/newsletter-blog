export type Status = {
	value: string;
	label: string;
	hint: string;
	color: string;
};

// Shared data for every demo in the customizable select article.
export const statuses: Status[] = [
	{ value: 'todo', label: 'To do', hint: 'Not started yet', color: 'oklch(62% 0.03 260)' },
	{ value: 'progress', label: 'In progress', hint: 'Someone is on it', color: 'oklch(72% 0.16 70)' },
	{ value: 'review', label: 'In review', hint: 'Waiting for approval', color: 'oklch(58% 0.2 300)' },
	{ value: 'done', label: 'Done', hint: 'Shipped to production', color: 'oklch(62% 0.16 150)' },
];

export const defaultStatus = 'progress';
