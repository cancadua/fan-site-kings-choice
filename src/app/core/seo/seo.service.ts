import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { environment } from '../../../environments/environment';
import { OG_IMAGE, SeoPage, SITE_NAME, pageUrl } from './seo.constants';

const JSON_LD_ID = 'seo-jsonld';

/**
 * Sets the title, description, canonical URL, social tags and breadcrumb data for the
 * current page. It runs during prerendering too, so the tags are in the generated HTML.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);

  update(page: SeoPage): void {
    const fullTitle = `${page.title} | ${SITE_NAME}`;
    const url = pageUrl(page.path);
    const hidden = page.noindex || environment.preview;
    const robots = hidden ? 'noindex, nofollow' : 'index, follow';

    this.title.setTitle(fullTitle);
    this.setName('description', page.description);
    this.setName('robots', robots);
    this.setProperty('og:type', 'website');
    this.setProperty('og:site_name', SITE_NAME);
    this.setProperty('og:title', fullTitle);
    this.setProperty('og:description', page.description);
    this.setProperty('og:url', url);
    const image = page.image?.url ?? OG_IMAGE;
    this.setProperty('og:image', image);
    this.setImageSize(page.image);
    this.setName('twitter:card', 'summary_large_image');
    this.setName('twitter:title', fullTitle);
    this.setName('twitter:description', page.description);
    this.setName('twitter:image', image);
    this.setCanonical(url);
    this.setBreadcrumbs(page);
  }

  /** Width/height let Discord and Facebook lay out the preview before the image loads. */
  private setImageSize(image: SeoPage['image']): void {
    if (!image) {
      this.meta.removeTag("property='og:image:width'");
      this.meta.removeTag("property='og:image:height'");
      return;
    }
    this.setProperty('og:image:width', String(image.width));
    this.setProperty('og:image:height', String(image.height));
  }

  private setName(name: string, content: string): void {
    this.meta.updateTag({ name, content });
  }

  private setProperty(property: string, content: string): void {
    this.meta.updateTag({ property, content });
  }

  private setCanonical(url: string): void {
    let link = this.doc.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.doc.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  private setBreadcrumbs(page: SeoPage): void {
    let script = this.doc.head.querySelector<HTMLScriptElement>(
      `script#${JSON_LD_ID}`
    );
    const crumbs = page.breadcrumbs ?? [];
    if (crumbs.length === 0) {
      script?.remove();
      return;
    }
    if (!script) {
      script = this.doc.createElement('script');
      script.setAttribute('type', 'application/ld+json');
      script.setAttribute('id', JSON_LD_ID);
      this.doc.head.appendChild(script);
    }
    const items = [{ name: 'Home', path: '/' }, ...crumbs];
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.name,
        item: pageUrl(item.path),
      })),
    });
  }
}
