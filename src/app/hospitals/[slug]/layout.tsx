import { notFound } from 'next/navigation';

// Same base URL rule as src/lib/api.ts
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || (process.env.NODE_ENV === 'production' ? 'https://apex-backend-theta.vercel.app/api' : 'http://localhost:5000/api');

type HospitalLookup =
    | { status: 'found'; hospital: unknown }
    | { status: 'missing' }
    | { status: 'unknown' }; // network/server error: let the client page try again

async function lookupHospital(slug: string): Promise<HospitalLookup> {
    try {
        const res = await fetch(`${API_BASE_URL}/hospitals/${encodeURIComponent(slug)}`, {
            next: { revalidate: 300 },
        });
        if (res.status === 404) return { status: 'missing' };
        if (!res.ok) return { status: 'unknown' };
        return { status: 'found', hospital: await res.json() };
    } catch {
        return { status: 'unknown' };
    }
}

// Metadata comes from page.tsx (generateMetadata). This layout only turns an unknown slug into a real 404.

export default async function HospitalProfileLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: { slug: string };
}) {
    const result = await lookupHospital(params.slug);
    // Unknown slug: real 404 status instead of a 200 page that says "not found"
    if (result.status === 'missing') notFound();
    return <>{children}</>;
}
