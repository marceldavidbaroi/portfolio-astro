import { createHeadingSlugger, renderInline } from './renderInline';

function escapeHtml(s: string): string {
	return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/**
 * Lightweight, zero-dependency Markdown renderer for `body.md` technical appendices.
 * Reuses `renderInline` and emits `<pre class="language-mermaid">` so `CaseMarkdown.astro`
 * automatically upgrades Mermaid blocks.
 */
export function renderMarkdown(md: string): string {
	const lines = md.replace(/\r\n/g, '\n').split('\n');
	const slug = createHeadingSlugger();
	const out: string[] = [];
	let i = 0;

	while (i < lines.length) {
		const line = lines[i];

		if (!line.trim()) {
			i++;
			continue;
		}

		// Fenced code block
		const fenceMatch = line.match(/^```(\S*)\s*$/);
		if (fenceMatch) {
			const lang = fenceMatch[1] || 'text';
			const codeLines: string[] = [];
			i++;
			while (i < lines.length && !lines[i].match(/^```\s*$/)) {
				codeLines.push(lines[i]);
				i++;
			}
			i++; // skip closing ```
			const code = escapeHtml(codeLines.join('\n'));
			out.push(`<pre class="language-${escapeHtml(lang)}"><code class="language-${escapeHtml(lang)}">${code}</code></pre>`);
			continue;
		}

		// Heading
		const headingMatch = line.match(/^(#{1,6})\s+(.*)$/);
		if (headingMatch) {
			const level = headingMatch[1].length;
			const text = headingMatch[2].trim();
			const id = slug(text);
			out.push(`<h${level} id="${id}">${renderInline(text)}</h${level}>`);
			i++;
			continue;
		}

		// Horizontal rule
		if (/^(\*{3,}|-{3,}|_{3,})\s*$/.test(line)) {
			out.push('<hr />');
			i++;
			continue;
		}

		// Blockquote
		if (line.startsWith('>')) {
			const quoteLines: string[] = [];
			while (i < lines.length && lines[i].startsWith('>')) {
				quoteLines.push(lines[i].replace(/^>\s?/, ''));
				i++;
			}
			out.push(`<blockquote><p>${renderInline(quoteLines.join(' '))}</p></blockquote>`);
			continue;
		}

		// Markdown table
		if (line.includes('|') && i + 1 < lines.length && /^\s*\|?[\s:-]+\|/.test(lines[i + 1])) {
			const splitRow = (r: string) =>
				r
					.trim()
					.replace(/^\|/, '')
					.replace(/\|$/, '')
					.split('|')
					.map((c) => c.trim());

			const headers = splitRow(line);
			i += 2; // skip header and separator
			const rows: string[][] = [];
			while (i < lines.length && lines[i].includes('|') && lines[i].trim() !== '') {
				rows.push(splitRow(lines[i]));
				i++;
			}
			const thead = `<thead><tr>${headers.map((h) => `<th>${renderInline(h)}</th>`).join('')}</tr></thead>`;
			const tbody = `<tbody>${rows
				.map((r) => `<tr>${r.map((c) => `<td>${renderInline(c)}</td>`).join('')}</tr>`)
				.join('')}</tbody>`;
			out.push(`<table>${thead}${tbody}</table>`);
			continue;
		}

		// Unordered or ordered list
		if (/^\s*([-*+]|\d+\.)\s+/.test(line)) {
			const ordered = /^\s*\d+\.\s+/.test(line);
			const tag = ordered ? 'ol' : 'ul';
			const items: string[] = [];
			while (i < lines.length && /^\s*([-*+]|\d+\.)\s+/.test(lines[i])) {
				items.push(lines[i].replace(/^\s*([-*+]|\d+\.)\s+/, ''));
				i++;
			}
			out.push(`<${tag}>${items.map((item) => `<li>${renderInline(item)}</li>`).join('')}</${tag}>`);
			continue;
		}

		// Paragraph
		const paraLines: string[] = [];
		while (
			i < lines.length &&
			lines[i].trim() !== '' &&
			!lines[i].startsWith('#') &&
			!lines[i].startsWith('```') &&
			!lines[i].startsWith('>') &&
			!/^\s*([-*+]|\d+\.)\s+/.test(lines[i])
		) {
			paraLines.push(lines[i].trim());
			i++;
		}
		if (paraLines.length > 0) {
			out.push(`<p>${renderInline(paraLines.join(' '))}</p>`);
		}
	}

	return out.join('\n');
}
