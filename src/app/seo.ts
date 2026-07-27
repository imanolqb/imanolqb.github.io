import { watch } from 'vue';
import type { Router } from 'vue-router';
import type { NavigationRouteName } from '@/content/app/navigation';
import { defaultSeo, routeSeo, siteUrl } from '@/content/app/site';

interface I18nLike {
  global: {
    t: (key: string) => string;
    locale: {
      value: string;
    };
  };
}

function upsertMeta(selector: string, attributeName: 'name' | 'property', attributeValue: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attributeName, attributeValue);
    document.head.appendChild(element);
  }

  element.content = content;
}

function getRouteSeo(routeName: unknown) {
  if (typeof routeName === 'string' && routeName in routeSeo) {
    return routeSeo[routeName as NavigationRouteName];
  }

  return defaultSeo;
}

export function syncDocumentMetadata(router: Router, i18n: I18nLike) {
  const applyMetadata = () => {
    const seo = getRouteSeo(router.currentRoute.value.name);
    const title = i18n.global.t(seo.titleKey);
    const description = i18n.global.t(seo.descriptionKey);
    const locale = i18n.global.locale.value;

    document.documentElement.lang = locale;
    document.title = title;

    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', siteUrl);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
  };

  router.afterEach(applyMetadata);
  watch(() => i18n.global.locale.value, applyMetadata);
  applyMetadata();
}
