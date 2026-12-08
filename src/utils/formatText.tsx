import React from 'react';

/**
 * Renders plain text with inline `**bold**` markers as `<strong>` elements.
 */
export function renderRichText(
  text: string,
  strongClassName = 'font-semibold text-charcoal'
): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);

  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className={strongClassName}>
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}
