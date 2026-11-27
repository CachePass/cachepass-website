/** Whether a navigation entry should be marked as the current page. */
export function isActivePath(currentPath: string, itemPath: string): boolean {
	const normalise = (path: string) => (path.length > 1 ? path.replace(/\/+$/, '') : path);
	const current = normalise(currentPath);
	const item = normalise(itemPath);
	if (item === '/') return current === '/';
	return current === item || current.startsWith(`${item}/`);
}
