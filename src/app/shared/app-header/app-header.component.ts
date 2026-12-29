import { Component, afterNextRender, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AnalyticsService } from '../../core/analytics/analytics.service';
import { KOFI_URL } from '../../core/constants/links';
import { SiteSearch } from '../../core/search/site-search.service';
import { AppIconComponent } from '../app-icon/app-icon.component';
import { IconName } from '../app-icon/icons';
import { CommandPaletteComponent } from '../command-palette/command-palette.component';

@Component({
  selector: 'app-header',
  templateUrl: './app-header.component.html',
  styleUrls: ['./app-header.component.scss'],
  imports: [
    RouterLink,
    RouterLinkActive,
    AppIconComponent,
    CommandPaletteComponent,
  ],
  host: { '(document:keydown)': 'onGlobalKeydown($event)' },
})
export class AppHeaderComponent {
  protected readonly navLinks: {
    label: string;
    route: string;
    icon: IconName;
  }[] = [
    { label: 'Home', route: '/', icon: 'home' },
    { label: 'Progress', route: '/progression', icon: 'crown' },
    { label: 'Knights', route: '/knight-development', icon: 'swords' },
    { label: 'Events', route: '/events', icon: 'calendar' },
    { label: 'Alliance', route: '/alliance', icon: 'shield' },
  ];

  kofiUrl = KOFI_URL;
  private readonly analytics = inject(AnalyticsService);

  protected readonly search = inject(SiteSearch);

  constructor() {
    afterNextRender(() => this.search.detectPlatform());
  }

  protected openSearch(): void {
    this.search.open();
  }

  /** Ctrl+K / ⌘K anywhere, or "/" when not typing, opens the search. */
  protected onGlobalKeydown(event: KeyboardEvent): void {
    const shortcut =
      (event.key.toLowerCase() === 'k' && (event.ctrlKey || event.metaKey)) ||
      (event.key === '/' && !this.isTyping(event.target));
    if (!shortcut) return;
    event.preventDefault();
    this.openSearch();
  }

  private isTyping(target: EventTarget | null): boolean {
    return (
      target instanceof HTMLElement &&
      (target.isContentEditable ||
        ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
    );
  }

  onKofiClick(): void {
    this.analytics.track('kofi-click', { place: 'header' });
  }
}
