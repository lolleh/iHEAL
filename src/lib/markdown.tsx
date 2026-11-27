import React from 'react';

function inline(text: string, keyPrefix: string) {
  const parts: React.ReactNode[] = [];
  const regex = /\*\*(.+?)\*\*/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let index = 0;
  while ((match = regex.exec(text))) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    parts.push(<strong key={`${keyPrefix}-b-${index}`}>{match[1]}</strong>);
    last = match.index + match[0].length;
    index += 1;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

export function ArticleBody({ body }: { body: string }) {
  const lines = body.split('\n');
  const blocks: React.ReactNode[] = [];
  let list: string[] = [];
  let paragraph: string[] = [];

  const flushList = () => {
    if (!list.length) return;
    blocks.push(
      <ul key={`ul-${blocks.length}`} className="my-3 space-y-1.5 pl-4">
        {list.map((item, index) => (
          <li key={index} className="relative text-[12px] leading-relaxed text-ink-700 before:absolute before:-left-3.5 before:top-[7px] before:h-1.5 before:w-1.5 before:rounded-full before:bg-brand-400">
            {inline(item, `li-${blocks.length}-${index}`)}
          </li>
        ))}
      </ul>,
    );
    list = [];
  };

  const flushParagraph = () => {
    if (!paragraph.length) return;
    const text = paragraph.join(' ');
    blocks.push(
      <p key={`p-${blocks.length}`} className="my-2.5 text-[12px] leading-[1.75] text-ink-700">
        {inline(text, `p-${blocks.length}`)}
      </p>,
    );
    paragraph = [];
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      flushList();
      flushParagraph();
      continue;
    }
    if (line.startsWith('## ')) {
      flushList();
      flushParagraph();
      blocks.push(
        <h2 key={`h-${blocks.length}`} className="mb-2 mt-5 text-[14px] font-bold tracking-tight text-ink-900">
          {line.slice(3)}
        </h2>,
      );
      continue;
    }
    if (line.startsWith('- ')) {
      flushParagraph();
      list.push(line.slice(2));
      continue;
    }
    flushList();
    paragraph.push(line);
  }
  flushList();
  flushParagraph();

  return <div>{blocks}</div>;
}
