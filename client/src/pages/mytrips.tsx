import { api } from '@/api/axios';
import { TravelCard } from '@/components/TravelCard';
import { useEffect, useState } from 'react';
import type { Trip } from '@/types';
import SkeletonCard from '@/components/SkeletonCard';
import Navbar from '@/components/shadcn-space/blocks/navbar-01/navbar';

export default function Trips() {
    const [trips, setTrips] = useState<Trip[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        (async () => {
            try {
                const res = await api.get('/trip/trips');
                console.log(res.data.data);
                setTrips(res.data.data);
            } catch (err) {
                setError(err instanceof Error ? err.message : String(err));
            } finally {
                setLoading(false);
            }
        })();
    }, []);
    return (
        <>
            <Navbar />
            <div className="min-h-screen bg-black p-10">
                <div className="mx-auto max-w-4xl">
                    {loading && (
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                            <SkeletonCard />
                            <SkeletonCard />
                            <SkeletonCard />
                        </div>
                    )}
                    {error && <p>{error}</p>}
                    {trips.length === 0 && !loading && <p>No trips found.</p>}
                    {trips.length > 0 && (
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                            {trips.map((trip) => (
                                <div key={trip._id}>
                                    <TravelCard {...trip} />
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
