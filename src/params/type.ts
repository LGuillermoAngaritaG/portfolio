export const match = (value: string): value is 'projects' | 'games' =>
	value === 'projects' || value === 'games';
