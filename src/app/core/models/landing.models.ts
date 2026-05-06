export interface NavItem {
  readonly label: string;
  readonly route?: string;
  readonly fragment?: string;
  readonly href?: string;
  readonly variant?: 'default' | 'cta';
}

export interface HeroContent {
  readonly eyebrow: string;
  readonly title: string;
  readonly tagline: string;
  readonly intro: string;
  readonly primaryAction: LinkAction;
  readonly secondaryAction: LinkAction;
  readonly concept: ForgeConcept;
}

export interface LinkAction {
  readonly label: string;
  readonly href: string;
}

export interface ForgeConcept {
  readonly label: string;
  readonly title: string;
  readonly summary: string;
  readonly steps: readonly string[];
}

export interface ProofPoint {
  readonly text: string;
}

export interface CaseStudyTeaser {
  readonly type: string;
  readonly title: string;
  readonly tone: string;
}

export interface ServicePackage {
  readonly name: string;
  readonly price: string;
  readonly summary: string;
  readonly features: readonly string[];
}

export interface SplitSectionContent {
  readonly eyebrow: string;
  readonly title: string;
  readonly body: string;
}

export interface AppsSectionContent {
  readonly eyebrow: string;
  readonly title: string;
  readonly points: readonly string[];
}

export interface CtaContent {
  readonly eyebrow: string;
  readonly title: string;
  readonly action: LinkAction;
}

export interface LandingContent {
  readonly navItems: readonly NavItem[];
  readonly hero: HeroContent;
  readonly proofPoints: readonly ProofPoint[];
  readonly pitch: SplitSectionContent;
  readonly caseStudies: readonly CaseStudyTeaser[];
  readonly packagesHeading: Pick<SplitSectionContent, 'eyebrow' | 'title'>;
  readonly packages: readonly ServicePackage[];
  readonly media: SplitSectionContent;
  readonly apps: AppsSectionContent;
  readonly closingCta: CtaContent;
}
