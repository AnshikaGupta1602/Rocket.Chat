import { Fragment, useMemo } from 'react';
import { useTranslation } from 'react-i18next';

type HighlightedSpanProps = {
	text: string;
	highlightRegex?: () => RegExp;
	markRegex?: () => RegExp;
};

const HighlightedSpan = ({ text, highlightRegex, markRegex }: HighlightedSpanProps) => {
	const { t } = useTranslation();

	const content = useMemo(() => {
		if (highlightRegex) {
			const chunks = text.split(highlightRegex());
			const head = chunks.shift() ?? '';

			return (
				<>
					<>{head}</>
					{chunks.map((chunk, i) => {
						if (i % 2 === 0) {
							return (
								<mark title={t('Highlighted_chosen_word')} key={i} className='highlight-text'>
									{chunk}
								</mark>
							);
						}

						return <Fragment key={i}>{chunk}</Fragment>;
					})}
				</>
			);
		}

		if (markRegex) {
			const parts = [];
			let lastIndex = 0;
			for (const { 0: match, index } of text.matchAll(markRegex())) {
				if (!match) {
					continue;
				}

				parts.push(
					<Fragment key={`text-${lastIndex}`}>{text.slice(lastIndex, index)}</Fragment>,
					<mark key={`mark-${index}`}>{match}</mark>,
				);
				lastIndex = index + match.length;
			}

			return (
				<>
					{parts}
					{text.slice(lastIndex)}
				</>
			);
		}

		return text;
	}, [highlightRegex, markRegex, text, t]);

	return <>{content}</>;
};

export default HighlightedSpan;
