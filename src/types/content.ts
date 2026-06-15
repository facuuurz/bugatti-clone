export interface ModelCard {
  slug: string;
  name: string;
  eyebrow: string;
  href: string;
  /** white-on-transparent script wordmark PNG */
  wordmark: string;
  /** portrait media (4:5) */
  image: string;
  /** optional looping teaser video; when present, replaces the static image */
  video?: string;
}

export interface MaisonCard {
  title: string;
  image: string;
  href: string;
  alt: string;
}

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

export interface LiveCard {
  image: string;
  likes: string;
  comments: string;
  isVideo: boolean;
}
