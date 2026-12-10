'use client';

import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { takeSwitchNotice } from '@/lib/workspace-switch';

const VISIBLE_MS = 4000;
// Same breakpoint DashboardFrame uses: the sidebar shows and the mobile bottom
// nav hides from here up.
const DESKTOP_QUERY = '(min-width: 1280px)';

/**
 * One-off "Switched to …" / "Back to …" confirmation after an account switch.
 *
 * Sits at the bottom so it never covers the switched-account banner, whose
 * "Back to …" button is at the top right. Below desktop width it clears the
 * mobile bottom nav when the page has one (`aboveBottomNav`).
 *
 * Positioned with inline styles, as DashboardFrame does, because newly added
 * utility classes can miss the cached stylesheet in this dev setup.
 */
export function SwitchNotice({ aboveBottomNav = false }: { aboveBottomNav?: boolean }) {
    const [message, setMessage] = useState<string | null>(null);
    const [isDesktop, setIsDesktop] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia(DESKTOP_QUERY);
        const sync = () => setIsDesktop(mq.matches);
        sync();
        mq.addEventListener('change', sync);
        return () => mq.removeEventListener('change', sync);
    }, []);

    useEffect(() => {
        const pending = takeSwitchNotice();
        if (!pending) return;
        setMessage(pending);
        const timer = window.setTimeout(() => setMessage(null), VISIBLE_MS);
        return () => window.clearTimeout(timer);
    }, []);

    const position: React.CSSProperties = isDesktop
        ? { right: 24, bottom: 24 }
        : {
            left: 16,
            right: 16,
            display: 'flex',
            justifyContent: 'center',
            bottom: aboveBottomNav ? 'calc(7rem + env(safe-area-inset-bottom))' : 'calc(1rem + env(safe-area-inset-bottom))',
        };

    return (
        <div aria-live="polite" className="pointer-events-none" style={{ position: 'fixed', zIndex: 60, ...position }}>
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
