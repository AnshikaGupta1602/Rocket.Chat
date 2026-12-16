import { parseSearchRegExp } from './parseSearchRegExp.js';

describe('parseSearchRegExp', () => {
	it('should return the regular expression of a /pattern/flags search', () => {
		expect(parseSearchRegExp('/hel+o/i')).toEqual(/hel+o/i);
		expect(parseSearchRegExp('/a\\/b/')).toEqual(/a\/b/);
	});

	it('should drop the x flag, which JavaScript does not support', () => {
		expect(parseSearchRegExp('/hel+o/xi')).toEqual(/hel+o/i);
	});

	it('should return undefined for a search that is not in the /pattern/flags form', () => {
		expect(parseSearchRegExp('hel+o')).toBeUndefined();
		expect(parseSearchRegExp('/hel+o/g')).toBeUndefined();
	});
});
