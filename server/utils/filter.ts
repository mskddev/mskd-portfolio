import BadWordsNext from 'bad-words-next';
// @ts-ignore
import en from 'bad-words-next/lib/en';

let badwordsInstance: BadWordsNext | null = null;

const customBannedWords = [
  'hack',
  'hacker',
  'spam',
  'virus',
  'malware',
  'exploit',
  'offensive',
  'bannedword1',
  'bannedword2'
];

export function getFilter() {
  if (badwordsInstance) {
    return badwordsInstance;
  }

  // Initialize with English default dictionary
  // Use 'repeat' mode with '*' so the filtered text length matches the original
  const badwords = new BadWordsNext({
    data: en,
    placeholder: '*',
    placeholderMode: 'repeat'
  });
  
  // Add our custom list of banned words
  badwords.add({
    id: 'custom-banned-words',
    words: customBannedWords
  });

  badwordsInstance = badwords;
  return badwordsInstance;
}

/**
 * Analyzes a message to check if it contains any bad words.
 * Instead of censoring the message, it identifies the specific words to be scrambled.
 */
export function analyzeMessage(message: string) {
  if (!message) {
    return { isFlagged: false, flaggedWords: [], filtered: '' };
  }

  const filter = getFilter();
  
  // Collect caught words via the library's onCatch callback
  const caughtWords = new Set<string>();
  const filtered = filter.filter(message, (badword) => {
    caughtWords.add(badword);
  });
  
  const flaggedWords = new Set<string>();
  
  // Also perform character-by-character position analysis to extract the exact substring from original message
  if (filtered.length === message.length) {
    let currentWord = '';
    for (let i = 0; i < message.length; i++) {
      if (filtered[i] === '*' && message[i] !== '*') {
        currentWord += message[i];
      } else {
        if (currentWord) {
          flaggedWords.add(currentWord.trim());
          currentWord = '';
        }
      }
    }
    if (currentWord) {
      flaggedWords.add(currentWord.trim());
    }
  }

  // Add the caught words (dictionary matches) to the set
  caughtWords.forEach(w => flaggedWords.add(w));
  
  // Filter out empty spaces/punctuation and clean up
  const list = Array.from(flaggedWords)
    .map(w => w.replace(/^[.,\/#!$%\^&\*;:{}=\-_`~()\s]+|[.,\/#!$%\^&\*;:{}=\-_`~()\s]+$/g, '')) // trim outer punctuation/spaces
    .filter(w => w.length > 0);
  
  return {
    isFlagged: list.length > 0,
    flaggedWords: list,
    filtered
  };
}
