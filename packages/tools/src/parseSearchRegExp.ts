export const parseSearchRegExp = (text: string): RegExp | undefined => {
	const match = /^\/(.+)\/([imxs]*)$/.exec(text);
	return match ? new RegExp(match[1], match[2].replace(/x/g, '')) : undefined;
};
