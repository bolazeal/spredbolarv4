import { truncateText } from './utils';

describe('truncateText', () => {
  it('should truncate text to 35 words', () => {
    const longText = 'This is a very long text that should be truncated. It has more than 35 words. It will be truncated to 35 words and will have an ellipsis at the end. This is a very long text that should be truncated. It has more than 35 words. It will be truncated to 35 words and will have an ellipsis at the end.';
    const truncated = truncateText(longText);
    const words = truncated.split(' ');
    expect(words.length).toBeLessThanOrEqual(36); // 35 words + ellipsis
    expect(truncated.endsWith('...')).toBe(true);
  });

  it('should not truncate text with less than 35 words', () => {
    const shortText = 'This is a short text.';
    const truncated = truncateText(shortText);
    expect(truncated).toBe(shortText);
  });
});
