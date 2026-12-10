'use client';

import { useState } from 'react';
import { Eye, Undo2 } from 'lucide-react';
import { useStaticData } from '@/lib/swr';
import { returnToOriginAccount } from '@/lib/workspace-switch';

type BundleInfo = {
    active: string | null;
    origin: string | null;
    accounts: Array<{ id: string; name?: string | null; email?: string | null; isCurrent: boolean; isOrigin: boolean }>;
} | null;

function accountLabel(account?: { name?: string | null; email?: string | null }): string {
    return account?.name?.trim() || account?.email || 'this account';
}

/**
 * Shown on every dashboard page while an Eskalasi user is switched into a
 * division account, so it is always clear whose account is in use and that
 * changes are recorded under it. Hidden for accounts that never switched.
 */
export function SwitchedAccountBanner() {
    // Same SWR key the sidebar uses, so this shares its cached response.
    const { data: bundle } = useStaticData<BundleInfo>('/api/auth/bundle');
    const [returning, setReturning] = useState(false);
    const [error, setError] = useState<string | null>(null);

    if (!bundle?.origin || !bundle.active || bundle.origin === bundle.active) return null;

    const current = bundle.accounts?.find((account) => account.isCurrent);
    const origin = bundle.accounts?.find((account) => account.isOrigin);
    const currentName = accountLabel(current);
    const originName = accountLabel(origin);

    const goBack = async () => {
        setReturning(true);
        setError(null);
        try {
            await returnToOriginAccount(bundle.origin as string, origin?.name);
        } catch (err) {
            setReturning(false);
            setError(err instanceof Error ? err.message : 'Failed to switch back');
        }
    };

    return (
        <div
            role="region"
            aria-label="Account in use"
            className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 md:px-6"
            style={{ background: '#ffedd5', color: '#7c2d12', borderBottom: '1px solid #fdba74' }}
        >
            <Eye size={20} aria-hidden="true" className="shrink-0" />
            <p className="m-0 min-w-0 flex-[1_1_320px] text-sm leading-relaxed">
                <strong>You’re using the {currentName} account</strong>, opened from {originName}. Changes you make here
                are recorded under {currentName}.
                {error && <span className="block font-semibold">{error}</span>}
            </p>
            <button
                type="button"
                onClick={goBack}
                disabled={returning}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 text-sm font-bold transition-opacity disabled:opacity-60"
                style={{ background: '#ffffff', border: '1px solid #fdba74', color: '#7c2d12' }}
            >
                <Undo2 size={16} aria-hidden="true" />
                {returning ? 'Switching…' : `Back to ${originName}`}
            </button>
        </div>
    );
}
