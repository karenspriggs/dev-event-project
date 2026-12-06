import { notFound } from 'next/navigation';
import { connection } from 'next/server';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

const EventContent = async ({ params }: { params: Promise<{ slug: string }> }) => {
    await connection();

    const { slug } = await params;

    const request = await fetch(`${BASE_URL}/api/events/${slug}`, {
        cache: 'no-store'
    });

    const { event } = await request.json();

    if (!event) return notFound();

    return (
        <section id="event">
            <h1>Event Details: {slug}</h1>
        </section>
    );
};

export default EventContent;