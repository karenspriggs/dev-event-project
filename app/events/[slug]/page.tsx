import React, { Suspense } from 'react';
import EventContent from '@/components/EventContent';

const EventDetailsPage = ({ params }: { params: Promise<{ slug: string }> }) => {
    return (
        <Suspense fallback={<div>Loading event...</div>}>
            <EventContent params={params} />
        </Suspense>
    );
};

export default EventDetailsPage;