function renderInlineBold(text) {
  const parts = String(text).split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

export default function BlogContentRenderer({ content = '' }) {
  const blocks = String(content)
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);

  return (
    <div className="space-y-6 text-slate-300 leading-relaxed text-base sm:text-[17px]">
      {blocks.map((block, idx) => {
        if (block.startsWith('### ')) {
          return (
            <h3 key={idx} className="text-xl sm:text-2xl font-bold text-white pt-3">
              {block.slice(4)}
            </h3>
          );
        }

        if (block.startsWith('## ')) {
          return (
            <h2
              key={idx}
              className="text-2xl sm:text-3xl font-bold text-white pt-4 pb-1 border-b border-white/10"
            >
              {block.slice(3)}
            </h2>
          );
        }

        if (block.startsWith('> ')) {
          return (
            <blockquote
              key={idx}
              className="glass-card rounded-2xl p-5 sm:p-6 border-l-4 border-l-purple-400 text-slate-200 italic text-base sm:text-lg"
            >
              {renderInlineBold(block.replace(/^>\s?/gm, '').replace(/^"|"$/g, ''))}
            </blockquote>
          );
        }

        const lines = block.split('\n').map((l) => l.trim());
        if (lines.every((l) => l.startsWith('- '))) {
          return (
            <ul key={idx} className="space-y-3 pl-1">
              {lines.map((line, liIdx) => (
                <li key={liIdx} className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-pink-400 to-purple-400 shrink-0" />
                  <span>{renderInlineBold(line.slice(2))}</span>
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={idx} className="text-slate-300 leading-relaxed">
            {renderInlineBold(block)}
          </p>
        );
      })}
    </div>
  );
}
