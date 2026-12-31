/**
 * Blog cover registry — maps each post slug to its cover artwork + palette.
 */
import type { ComponentType, CSSProperties } from "react";
import {
  AIEthicsCover,
  BeyondPValueCover,
  DatabaseConvCover,
  EthicalDecisionCover,
  NashvilleBlogCover,
  PlainLanguageCover,
  TenKDiffCover,
  AccessQuarterCover,
  FactCheckedCover,
  Float32Cover,
  NoiseBlobsCover,
  HoldingStillWonCover,
  NotAskedCover,
  PublicRecordsCover,
  BaselineSearchedCover,
  LostShiftsCover,
  JudgeVotesCover,
  ThreeIdsCover,
  EmptyRoutesCover,
} from "./CoverArt";

export interface BlogCoverMeta {
  Component: ComponentType;
  tint: string;
  accent: string;
}

export const blogCoverMeta: Record<string, BlogCoverMeta> = {
  "ai-ethics-journey": { Component: AIEthicsCover, tint: "#f9f1eb", accent: "#d97757" },
  "beyond-the-p-value": { Component: BeyondPValueCover, tint: "#fdf6ec", accent: "#a4622a" },
  "database-conversion-journey": { Component: DatabaseConvCover, tint: "#eef0f7", accent: "#2a4dbd" },
  "ethical-decision-making-data": { Component: EthicalDecisionCover, tint: "#f3f7f3", accent: "#3a8a4a" },
  "nashville-airbnb-analysis": { Component: NashvilleBlogCover, tint: "#eef4ee", accent: "#3a8a4a" },
  "three-ids-one-user": { Component: ThreeIdsCover, tint: "#eef4fb", accent: "#2a6fc4" },
  "what-plain-language-costs": { Component: PlainLanguageCover, tint: "#fbf3ec", accent: "#b5532a" },
  "a-diff-that-states-its-error-rate": { Component: TenKDiffCover, tint: "#f3f1ec", accent: "#b5532a" },
  "a-quarter-of-the-barriers": { Component: AccessQuarterCover, tint: "#eef6f3", accent: "#2f7a6b" },
  "every-fact-checked-still-wrong": { Component: FactCheckedCover, tint: "#eef2f6", accent: "#2f5d8a" },
  "float32-that-wasnt": { Component: Float32Cover, tint: "#f8efea", accent: "#a8452f" },
  "good-noise-guesses-bad-digits": { Component: NoiseBlobsCover, tint: "#eef1f8", accent: "#3f5fa8" },
  "forty-two-shifts": { Component: LostShiftsCover, tint: "#eef4f1", accent: "#2f6f5e" },
  "holding-still-won": { Component: HoldingStillWonCover, tint: "#f4f1ea", accent: "#b5532a" },
  "not-asked-is-not-zero": { Component: NotAskedCover, tint: "#eef4f1", accent: "#2f6f5e" },
  "public-records-i-left-out": { Component: PublicRecordsCover, tint: "#eff5f0", accent: "#3d7a5a" },
  "the-baseline-never-searched": { Component: BaselineSearchedCover, tint: "#f8f1e6", accent: "#a8611b" },
  "the-free-data-was-empty": { Component: EmptyRoutesCover, tint: "#eaf2f5", accent: "#2f6f8f" },
  "when-the-judge-was-right": { Component: JudgeVotesCover, tint: "#f4f0f8", accent: "#7a4fb0" },
};

const FALLBACK_ACCENT = "#d97757";

export function blogAccentFor(slug: string): string {
  return blogCoverMeta[slug]?.accent ?? FALLBACK_ACCENT;
}

interface BlogCoverProps {
  slug: string;
  /** Override the default 16:9 aspect (post hero uses 16:7). */
  aspectRatio?: string;
  radius?: number;
}

/**
 * Tinted frame wrapping a blog post's cover artwork.
 * Defaults to 16:9 for index cards; pass aspectRatio="16 / 7" for the post hero.
 */
export function BlogCover({ slug, aspectRatio = "16 / 9", radius = 5 }: BlogCoverProps) {
  const meta = blogCoverMeta[slug];
  const containerStyle: CSSProperties = {
    position: "relative",
    width: "100%",
    aspectRatio,
    borderRadius: radius,
    overflow: "hidden",
    border: "1px solid var(--rd-line)",
    background: meta?.tint ?? "var(--rd-bone)",
  };
  if (!meta) return <div style={containerStyle} />;
  const { Component } = meta;
  return (
    <div style={containerStyle}>
      <Component />
    </div>
  );
}
