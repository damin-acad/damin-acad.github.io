import record from '../data/publications.json';
import site from '../data/site.json';

export type Publication = {
  key: string;
  type: string;
  title: string;
  authors: string[];
  venue: string;
  abbr: string;
  year: number | null;
  status: string;
  state: string;
  form: string;
  underReview: boolean;
  doi: string;
  citations: number;
  selected: number;
  scholarId: string;
  links: { label: string; href: string }[];
  raw: string;
};

export const publications = record.entries as Publication[];
export const generated = record.generated as string;

export const isPreprint = (p: Publication) =>
  /^preprint/i.test(p.state) || /preprint/i.test(p.form);

export const preprints = publications.filter((p) => isPreprint(p));
export const landed = publications.filter(
  (p) => /^(Published|Accepted)/i.test(p.state) && !isPreprint(p),
);
export const inReview = publications.filter((p) => p.underReview);

export const tally = {
  total: publications.length,
  landed: landed.length,
  preprints: preprints.length,
  inReview: inReview.length,
};

export const selected = publications
  .filter((p) => p.selected > 0)
  .sort((a, b) => a.selected - b.selected);

export const coauthors = new Set(
  publications.flatMap((p) => p.authors).filter((a) => a !== site.name),
);

export const years = publications.map((p) => p.year).filter(Boolean) as number[];
export const span = `${Math.min(...years)}–${Math.max(...years)}`;

export const venueOf = (p: Publication) => p.abbr || p.venue;

export const badgeOf = (p: Publication) => {
  if (isPreprint(p)) return 'Preprint';
  return /^published$/i.test(p.state) ? p.form : [p.state, p.form].filter(Boolean).join(' · ');
};
