/**
 * Client helpers for the escalation account switch (an Eskalasi user opening a
 * division workspace switches into that division's own account).
 *
 * A switch ends in a full page load, so the short "Switched to …" confirmation
 * travels through sessionStorage and is shown once by <SwitchNotice /> on the
 * next page.
 */

const SWITCH_NOTICE_KEY = 'oneclick:switch-notice';

/** Account each switching workspace card on the Eskalasi select page opens. */
export const WORKSPACE_SWITCH_ACCOUNT: Record<string, string> = {
    OP: 'Divisi OP',
    OCS: 'Divisi OCS',
};

export function setSwitchNotice(message: string): void {
    try {
        window.sessionStorage.setItem(SWITCH_NOTICE_KEY, message);
    } catch {
        // Storage blocked (private mode, quota): the confirmation is optional.
    }
}

/** Returns the pending confirmation once, then forgets it. */
export function takeSwitchNotice(): string | null {
    try {
        const message = window.sessionStorage.getItem(SWITCH_NOTICE_KEY);
        if (message) window.sessionStorage.removeItem(SWITCH_NOTICE_KEY);
        return message;
    } catch {
        return null;
    }
}

/**
 * Switches back to the original (Eskalasi) account and reloads into the select
 * page. Throws with the server's message when the switch is refused.
 */
export async function returnToOriginAccount(originId: string, originName?: string | null): Promise<void> {
    const res = await fetch('/api/auth/switch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: originId }),
    });

    if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error || 'Failed to switch back to escalation');
    }

    setSwitchNotice(`Back to ${originName?.trim() || 'Eskalasi'}`);
    window.location.assign('/dashboard/eskalasi/select');
}
