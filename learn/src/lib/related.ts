export interface RelatedCandidate {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly category: string;
  readonly subcategory: string;
  readonly tags: readonly string[];
  readonly type: 'pillar' | 'supporting';
  readonly published: string;
}

/**
 * Deterministic build-time related-post ranker (no runtime AI).
 * Scores by subcategory match, category match, tag overlap, pillar-supporting pairing and recency.
 */
export function selectRelatedPosts<T extends RelatedCandidate>(target: T, allPosts: readonly T[], limit = 4): T[] {
  const targetTags = new Set(target.tags.map((tag) => tag.toLowerCase()));

  const scored = allPosts
    .filter((candidate) => candidate.slug !== target.slug)
    .map((candidate) => {
      let score = 0;
      if (candidate.category === target.category) score += 6;
      if (candidate.subcategory === target.subcategory) score += 8;
      for (const tag of candidate.tags) {
        if (targetTags.has(tag.toLowerCase())) score += 3;
      }
      if (candidate.category === target.category && candidate.type !== target.type) {
        score += 2;
      }
      return { candidate, score };
    })
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      if (a.candidate.type !== b.candidate.type) return a.candidate.type === 'pillar' ? -1 : 1;
      return b.candidate.published.localeCompare(a.candidate.published);
    });

  return scored.slice(0, limit).map((entry) => entry.candidate);
}
