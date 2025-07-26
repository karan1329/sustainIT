import React, { useEffect, useRef } from 'react';

interface TurnstileWidgetProps {
  sitekey: string;
  onVerify: (token: string) => void;
  className?: string;
}

const TURNSTILE_SCRIPT_ID = 'cf-turnstile-script';

export default function TurnstileWidget({ sitekey, onVerify, className }: TurnstileWidgetProps) {
  const widgetRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);

  useEffect(() => {
    // Load Turnstile script if not already present
    if (!document.getElementById(TURNSTILE_SCRIPT_ID)) {
      const script = document.createElement('script');
      script.id = TURNSTILE_SCRIPT_ID;
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
      script.async = true;
      script.defer = true;
      document.body.appendChild(script);
    }
  }, []);

  useEffect(() => {
    // Wait for window.turnstile to be available
    const interval = setInterval(() => {
      // @ts-expect-error - window.turnstile is added by the Cloudflare Turnstile script at runtime
      if (window.turnstile && widgetRef.current && !widgetIdRef.current) {
        // @ts-expect-error - window.turnstile.render is a method provided by the Cloudflare Turnstile script
        widgetIdRef.current = window.turnstile.render(widgetRef.current, {
          sitekey,
          callback: (token: string) => {
            onVerify(token);
          },
        });
        clearInterval(interval);
      }
    }, 100);
    return () => clearInterval(interval);
  }, [sitekey, onVerify]);

  return (
    <div
      ref={widgetRef}
      className={`w-full flex justify-center ${className || ''}`.trim()}
      style={{ minWidth: 0 }}
    />
  );
} 