import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
} from '@angular/core';
import { GLOSSARY, GlossaryKey } from '../../core/constants/glossary';
import { ContentTermComponent } from './content-term.component';

interface TextPart {
  text: string;
  term?: GlossaryKey;
}

const TERM = /\[\[([a-z-]+)(?:\|([^\]]+))?\]\]/g;

const isTerm = (key: string): key is GlossaryKey => key in GLOSSARY;

/** Splits `Use a [[war-bugle|War Bugle]]` into plain text and glossary terms. */
export function parseTerms(source: string): TextPart[] {
  const parts: TextPart[] = [];
  let end = 0;
  for (const match of source.matchAll(TERM)) {
    const [marker, key, label] = match;
    if (!isTerm(key)) throw new Error(`Unknown glossary term "${key}"`);
    if (match.index > end) parts.push({ text: source.slice(end, match.index) });
    parts.push({ text: label ?? GLOSSARY[key].term, term: key });
    end = match.index + marker.length;
  }
  if (end < source.length) parts.push({ text: source.slice(end) });
  return parts;
}

/**
 * Plain text in which `[[key|words]]` opens the glossary definition of that term.
 * The spans keep line breaks of this template out of the text.
 */
@Component({
  selector: 'app-rich-text',
  standalone: true,
  imports: [ContentTermComponent],
  template: `@for (part of parts(); track $index) {
    @if (part.term; as term) {
      <app-term [key]="term">{{ part.text }}</app-term>
    } @else {
      <span>{{ part.text }}</span>
    }
  }`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RichTextComponent {
  readonly text = input.required<string>();
  protected readonly parts = computed(() => parseTerms(this.text()));
}
