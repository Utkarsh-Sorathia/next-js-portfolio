import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import clientPromise from '@/lib/mongodb';
import { getSession } from '@/lib/auth';
import {
    CHRISTMAS_SETTING_KEYS,
    readChristmasSettings,
} from '@/Components/seasonal/christmas/config';

/** Every setting the admin panel may change. All are booleans. */
const SETTING_KEYS = ['openToWork', ...CHRISTMAS_SETTING_KEYS] as const;

export async function GET(request: Request) {
    const session = await getSession();
    if (!session) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const client = await clientPromise;
        const db = client.db();
        const settings = await db.collection('settings').findOne({ id: 'global' });

        return NextResponse.json({
            openToWork: settings?.openToWork ?? false,
            ...readChristmasSettings(settings),
        });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch settings' }, { status: 500 });
    }
}

/** Partial update: send any subset of SETTING_KEYS, e.g. `{ "snowfallEnabled": false }`. */
export async function POST(request: Request) {
    const session = await getSession();
    if (!session) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const body = await request.json().catch(() => null);
        if (!body || typeof body !== 'object' || Array.isArray(body)) {
            return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
        }

        const update: Record<string, boolean> = {};
        for (const key of SETTING_KEYS) {
            if (!(key in body)) continue;
            if (typeof body[key] !== 'boolean') {
                return NextResponse.json({ error: `${key} must be a boolean` }, { status: 400 });
            }
            update[key] = body[key];
        }
        if (Object.keys(update).length === 0) {
            return NextResponse.json({ error: 'No valid settings provided' }, { status: 400 });
        }

        const client = await clientPromise;
        const db = client.db();

        await db.collection('settings').updateOne(
            { id: 'global' },
            { $set: update },
            { upsert: true }
        );

        // Settings are read at render time by statically generated pages; regenerate every
        // page on its next request so the change shows up without a redeploy.
        revalidatePath('/', 'layout');

        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update settings' }, { status: 500 });
    }
}
