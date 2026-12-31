import {
  ContentChecklist,
  ContentFigure,
  ContentTable,
} from '../../shared/event-content';
import { NavHubItem } from '../../shared/nav-hub/nav-hub.schema';

/** One card of a page; the parts are shown in this order. */
export interface ProgressionBlock {
  heading: string;
  text?: string;
  points?: string[];
  figure?: ContentFigure;
  table?: ContentTable;
  checklist?: ContentChecklist;
  /** Pages of this site to read next. */
  links?: { label: string; route: string }[];
  note?: string;
}

export interface ProgressionSection extends NavHubItem {
  /** Page title and description for search engines. */
  seo: { title: string; description: string };
  blocks: ProgressionBlock[];
}
