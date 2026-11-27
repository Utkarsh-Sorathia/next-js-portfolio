'use client';

import { useCallback } from 'react';

declare global {
  interface Window {
    grecaptcha: any;
  }
}

let scriptPromise: Promise<void> | null = null;

/**
 * Loads the reCAPTCHA v3 script on first use instead of on every page view
 * (it's ~350 KB of third-party JS and sets cookies). Call it when a visitor
 * starts using a form so the token is ready by the time they submit.
 */
export function preloadRecaptcha(): Promise<void> {
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
  if (typeof window === 'undefined' || !siteKey) return Promise.resolve();
  if (window.grecaptcha) return Promise.resolve();

  scriptPromise ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `https://www.google.com/recaptcha/api.js?render=${siteKey}`;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      scriptPromise = null; // allow a retry
      reject(new Error('Failed to load reCAPTCHA'));
    };
    document.head.appendChild(script);
  });
  return scriptPromise;
}

export function useGoogleReCaptcha() {
  const executeRecaptcha = useCallback(async (action: string) => {
    const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

    if (!siteKey || typeof window === 'undefined') {
      console.warn('ReCAPTCHA is not loaded properly.');
      return '';
    }

    try {
      await preloadRecaptcha();
    } catch {
      console.warn('ReCAPTCHA is not loaded properly.');
      return '';
    }

    return new Promise<string>((resolve, reject) => {
      window.grecaptcha.ready(async () => {
        try {
          const token = await window.grecaptcha.execute(siteKey, { action });
          resolve(token);
        } catch (error) {
          reject(error);
        }
      });
    });
  }, []);

  return { executeRecaptcha, preloadRecaptcha };
}
