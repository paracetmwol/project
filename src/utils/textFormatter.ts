export const parseFormattedText = (text: string): string => {
  let formatted = text;
  
  // Headers
  formatted = formatted.replace(/^### (.*$)/gm, '<h3 class="text-xl font-semibold text-white mb-2 mt-4">$1</h3>');
  formatted = formatted.replace(/^## (.*$)/gm, '<h2 class="text-2xl font-semibold text-white mb-3 mt-5">$1</h2>');
  formatted = formatted.replace(/^# (.*$)/gm, '<h1 class="text-3xl font-bold text-white mb-4 mt-6">$1</h1>');
  
  // Bold and Italic
  formatted = formatted.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-white">$1</strong>');
  formatted = formatted.replace(/\*(.*?)\*/g, '<em class="italic text-gray-200">$1</em>');
  
  // Bullet lists
  formatted = formatted.replace(/^- (.*$)/gm, '<li class="ml-4 text-gray-300">• $1</li>');
  formatted = formatted.replace(/(<li.*<\/li>)/s, '<ul class="space-y-1 my-3">$1</ul>');
  
  // Line breaks
  formatted = formatted.replace(/\n/g, '<br>');
  
  return formatted;
};

export const getFormattingHelp = (): string => {
  return `Formatting Guide:
# Large Heading
## Medium Heading  
### Small Heading
**Bold Text**
*Italic Text*
- Bullet Point
- Another Point`;
};