/**
 * Next's router does not scroll when a link stays on the same page, so in-page targets scroll here.
 * Returns true when href is already the current URL. Skip the router then: it would keep that
 * scroll request pending and replay it on the next navigation.
 */
export function scrollInPage(href: string): boolean {
  const { pathname, hash } = new URL(href, window.location.href);
  if (pathname !== window.location.pathname) return false;
  (hash ? document.getElementById(hash.slice(1)) : document.documentElement)?.scrollIntoView();
  return hash === window.location.hash;
}
