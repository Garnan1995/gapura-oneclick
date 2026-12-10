'use client';

import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { takeSwitchNotice } from '@/lib/workspace-switch';

const VISIBLE_MS = 4000;

/** One-off "Switched to …" / "Back to …" confirmation after an account switch. */
export function SwitchNotice() {
    const [message, setMessage] = useState<string | null>(null);

    useEffect(() => {
        const pending = takeSwitchNotice();
        if (!pending) return;
        setMessage(pending);
        const timer = window.setTimeout(() => setMessage(null), VISIBLE_MS);
        return () => window.clearTimeout(timer);
    }, []);

    return (
        <div aria-live="polite" className="pointer-events-none fixed right-4 top-4 z-[60]">
            {message && (
                <div
                    role="status"
                    className="flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-semibold shadow-lg"
                    style={{ background: '#0f172a', color: '#ffffff' }}
                >
                    <Check size={18} strokeWidth={2.5} style={{ color: '#6ee7b7' }} aria-hidden="true" />
                    {message}
                </div>
            )}
        </div>
    );
}
