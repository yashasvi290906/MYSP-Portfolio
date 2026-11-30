
'use client';

import { useEffect } from 'react';

const JOTFORM_SCRIPT_ID = 'jotform-agent-embed';

const JOTFORM_SCRIPT_URL =
  'https://cdn.jotfor.ms/agent/embedjs/01a2262ac960700087b81702976eef9fed69/embed.js';

export function JotFormChat() {
  useEffect(() => {
    // Avoid loading the same JotForm agent more than once.
    if (document.getElementById(JOTFORM_SCRIPT_ID)) {
      return;
    }

    const script = document.createElement('script');
    script.id = JOTFORM_SCRIPT_ID;
    script.src = JOTFORM_SCRIPT_URL;
    script.async = true;

    script.onerror = () => {
      console.error('[JotForm] Failed to load the chatbot embed.');
    };

    document.body.appendChild(script);
  }, []);

  return null;
}
