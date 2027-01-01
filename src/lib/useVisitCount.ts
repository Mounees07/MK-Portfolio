import { useEffect, useState } from 'react';

const NAMESPACE = 'mounees-kumar-portfolio';
const KEY = 'visits';
const OWNER_STORAGE_KEY = 'mk_owner_device';
const SESSION_KEY = 'mk_visit_counted';

/**
 * Tracks global portfolio visits while skipping the owner's laptop and localhost.
 * - Visit `/?owner=1` once on your laptop/browser to mark it permanently as owner.
 * - Localhost / 127.0.0.1 never increments (read-only `/get`).
 * - External visitors increment once per browser session (`/hit`).
 */
export function useVisitCount(): number | null {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    const params = new URLSearchParams(window.location.search);
    if (params.get('owner') === '1') {
      try {
        localStorage.setItem(OWNER_STORAGE_KEY, '1');
      } catch {
        // ignore storage errors
      }
      params.delete('owner');
      const nextQuery = params.toString();
      const nextUrl = `${window.location.pathname}${nextQuery ? `?${nextQuery}` : ''}${window.location.hash}`;
      window.history.replaceState({}, '', nextUrl);
    } else if (params.get('reset_owner') === '1') {
      try {
        localStorage.removeItem(OWNER_STORAGE_KEY);
      } catch {
        // ignore
      }
    }

    const host = window.location.hostname;
    const isProdDomain = host === 'mounees-kumar.vercel.app';
    const isBot =
      navigator.webdriver === true ||
      /bot|crawl|spider|slurp|facebookexternalhit|whatsapp|preview/i.test(navigator.userAgent);

    let isOwner = false;
    let alreadyCounted = false;
    try {
      isOwner = localStorage.getItem(OWNER_STORAGE_KEY) === '1';
      alreadyCounted = sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      // ignore storage errors
    }

    const endpoint = !isProdDomain || isBot || isOwner || alreadyCounted ? 'get' : 'hit';

    fetch(`https://abacus.jasoncameron.dev/${endpoint}/${NAMESPACE}/${KEY}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { value?: number } | null) => {
        if (cancelled || typeof data?.value !== 'number') return;
        setCount(data.value);
        if (endpoint === 'hit') {
          try {
            sessionStorage.setItem(SESSION_KEY, '1');
          } catch {
            // ignore
          }
        }
      })
      .catch(() => {
        // silently ignore offline/blocked counter requests
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return count;
}
