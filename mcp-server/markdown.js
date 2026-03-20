/**
 * Markdown rendering and sanitization utilities
 * Converts descriptions to safe HTML and plain text
 */

/**
 * Render markdown to HTML with security protection
 * For now, returns the markdown as-is (basic implementation)
 * In production, would use 'marked' with DOMPurify
 */
export function renderMarkdown(text) {
  if (!text) {
    return { raw: '', html: '', plain: '' };
  }

  // For MVP: basic markdown to safe HTML conversion
  // Convert common markdown patterns to HTML safely
  let html = escapeHtml(text);

  // Convert **bold** to <strong>
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

  // Convert *italic* to <em>
  html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');

  // Convert `code` to <code>
  html = html.replace(/`(.+?)`/g, '<code>$1</code>');

  // Convert # Headers
  html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');
  html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>');
  html = html.replace(/^# (.+)$/gm, '<h1>$1</h1>');

  // Convert line breaks
  html = html.replace(/\n\n/g, '</p><p>');
  html = html.replace(/\n/g, '<br>\n');

  // Convert lists
  html = html.replace(/^\- (.+)$/gm, '<li>$1</li>');
  html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');

  // Wrap in paragraph tags if not already wrapped
  if (!html.includes('<p>') && !html.includes('<h')) {
    html = `<p>${html}</p>`;
  }

  // Plain text version: strip all HTML/markdown
  const plain = stripMarkdown(text);

  return {
    raw: text,
    html,
    plain
  };
}

/**
 * Strip markdown syntax and HTML tags
 */
function stripMarkdown(text) {
  if (!text) return '';

  // Remove headers
  text = text.replace(/^#+\s+(.+)$/gm, '$1');

  // Remove bold and italic
  text = text.replace(/\*\*(.+?)\*\*/g, '$1');
  text = text.replace(/\*(.+?)\*/g, '$1');
  text = text.replace(/__(.+?)__/g, '$1');
  text = text.replace(/_(.+?)_/g, '$1');

  // Remove code blocks
  text = text.replace(/```[\s\S]*?```/g, '');
  text = text.replace(/`(.+?)`/g, '$1');

  // Remove links
  text = text.replace(/\[(.+?)\]\(.*?\)/g, '$1');

  // Remove list markers
  text = text.replace(/^\s*[-*+]\s+/gm, '');

  // Clean up excessive whitespace
  text = text.replace(/\n\n+/g, '\n\n').trim();

  return text;
}

/**
 * Escape HTML special characters to prevent XSS
 */
function escapeHtml(text) {
  if (!text) return '';

  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };

  return text.replace(/[&<>"']/g, char => map[char]);
}

/**
 * Truncate text to a certain length with ellipsis
 */
export function truncateText(text, length = 100) {
  if (!text || text.length <= length) return text;
  return text.substring(0, length) + '...';
}
