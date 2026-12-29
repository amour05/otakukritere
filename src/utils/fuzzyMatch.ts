// Levenshtein distance algorithm for fuzzy name matching & typo tolerance
export function levenshteinDistance(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (a[i - 1].toLowerCase() === b[j - 1].toLowerCase()) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(
          dp[i - 1][j],     // deletion
          dp[i][j - 1],     // insertion
          dp[i - 1][j - 1]  // substitution
        );
      }
    }
  }

  return dp[m][n];
}

// Normalize strings (remove accents, punctuation, extra spaces)
export function normalizeString(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

// Check if input matches character name with tolerance
export function matchesCharacterName(input: string, characterName: string, romajiName?: string): boolean {
  const cleanInput = normalizeString(input);
  const cleanName = normalizeString(characterName);
  const cleanRomaji = romajiName ? normalizeString(romajiName) : '';

  if (cleanInput.length < 2) return false;

  // Exact or contains match
  if (cleanName === cleanInput || cleanRomaji === cleanInput) return true;
  if (cleanName.includes(cleanInput) || (cleanRomaji && cleanRomaji.includes(cleanInput))) return true;

  // Match firstName or lastName
  const nameParts = cleanName.split(' ');
  for (const part of nameParts) {
    if (part.length >= 3 && part === cleanInput) return true;
  }

  if (cleanRomaji) {
    const romajiParts = cleanRomaji.split(' ');
    for (const part of romajiParts) {
      if (part.length >= 3 && part === cleanInput) return true;
    }
  }

  // Levenshtein fuzzy match
  // Allowed errors: 1 if length <= 5, 2 if length <= 9, 3 otherwise
  const maxErrors = cleanInput.length <= 5 ? 1 : cleanInput.length <= 9 ? 2 : 3;

  if (levenshteinDistance(cleanInput, cleanName) <= maxErrors) return true;
  if (cleanRomaji && levenshteinDistance(cleanInput, cleanRomaji) <= maxErrors) return true;

  // Compare against parts with Levenshtein
  for (const part of nameParts) {
    if (part.length >= 4 && levenshteinDistance(cleanInput, part) <= 1) return true;
  }

  return false;
}
