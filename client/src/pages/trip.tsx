import { api } from '@/api/axios';
import { Button } from '@/components/ui/button';
import type { Trip } from '@/types';
import { ArrowLeft, Calendar, CalendarCheck, Download, MapPin, Plane } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useRef } from 'react';
import * as htmlToImage from 'html-to-image';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useNavigate } from 'react-router-dom';

export default function Trip() {
    const { tripId } = useParams();
    const [trip, setTrip] = useState<Trip | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const cardRef = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const navigate = useNavigate();

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-500, 500], [15, -15]);
    const rotateY = useTransform(mouseXSpring, [-500, 500], [-15, 15]);

    function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
        const element = cardRef.current;

        if (!element) return;

        const rect = element.getBoundingClientRect();

        const width = rect.width;
        const height = rect.height;

        const mouseX = event.clientX - rect.left;
        const mouseY = event.clientY - rect.top;

        const xPct = mouseX - width / 2;
        const yPct = mouseY - height / 2;

        x.set(xPct);
        y.set(yPct);
    }

    function handleMouseLeave() {
        x.set(0);
        y.set(0);
    }

    const downloadImage = async () => {
        if (!cardRef.current) return;

        const dataUrl = await htmlToImage.toPng(cardRef.current, {
            quality: 1,
            pixelRatio: 2,
        });

        const link = document.createElement('a');
        link.download = 'travel-itinerary.png';
        link.href = dataUrl;
        link.click();
    };

    useEffect(() => {
        if (!tripId) return;

        (async () => {
            setLoading(true);
            try {
                const res = await api.get(`/trip/trip/${tripId}`);
                console.log(res.data.data);
                setTrip(res.data.data);
            } catch (err) {
                console.error(err);
                setError(err instanceof Error ? err.message : String(err));
            } finally {
                setLoading(false);
            }
        })();
    }, [tripId]);
    return (
        <div style={{ perspective: 1000 }} className="min-h-screen bg-black p-10">
            <div className="mx-auto max-w-4xl">
                {loading && <p>Loading...</p>}
                {error && <p>{error}</p>}
                {trip && (
                    <div className="gap-5 flex flex-col">
                        {/* Download Button */}
                        <div className="w-full flex justify-between">
                            <Button
                                onClick={() => navigate('/mytrips')}
                                className="gap-2 rounded-xl"
                                variant="ghost"
                            >
                                <ArrowLeft className="h-4 w-4" />
                                Back
                            </Button>
                            <Button onClick={downloadImage} className="gap-2 rounded-xl">
                                <Download className="h-4 w-4" />
                                Download & Share Itinerary
                            </Button>
                        </div>

                        <motion.div
                            onMouseMove={handleMouseMove}
                            transition={{
                                type: 'spring',
                                stiffness: 1000,
                                damping: 20,
                            }}
                            onMouseLeave={handleMouseLeave}
                            style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                            className="flex flex-col items-center gap-6"
                        >
                            {/* Downloadable Card */}
                            <div
                                ref={cardRef}
                                className="relative w-fit lg:w-225 overflow-hidden rounded-[32px] shadow-2xl"
                            >
                                {/* Background Image */}
                                <img
                                    src={trip?.image}
                                    alt="travel"
                                    className="absolute inset-0 h-full w-full object-cover"
                                />

                                {/* Overlay */}
                                <div className="absolute inset-0 bg-linear-to-br from-black/80 via-black/60 to-black/40" />

                                {/* Content */}
                                <div className="relative z-10 p-10 text-white">
                                    {/* Header */}
                                    <div className="mb-8">
                                        <p className="mb-2 text-sm uppercase tracking-[0.3em] text-cyan-300">
                                            Premium Travel Plan
                                        </p>

                                        <h1 className="lg:text-5xl text-3xl font-bold">
                                            {trip.title}
                                        </h1>

                                        <p className="mt-4 max-w-2xl text-lg text-white/80">
                                            {trip.description}
                                        </p>
                                    </div>

                                    {/* Info Grid */}
                                    <div className="grid lg:grid-cols-3 gap-5">
                                        {/* Destination */}
                                        <div className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-md">
                                            <MapPin className="mb-4 h-8 w-8 text-cyan-300" />

                                            <p className="text-sm text-white/70">Destination</p>

                                            <h2 className="mt-2 text-2xl font-semibold">
                                                {trip.destination}
                                            </h2>
                                        </div>

                                        {/* Start Date */}
                                        <div className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-md">
                                            <Calendar className="mb-4 h-8 w-8 text-pink-300" />

                                            <p className="text-sm text-white/70">Start Date</p>

                                            <h2 className="mt-2 text-xl font-semibold">
                                                {new Date(trip.start_date).toLocaleDateString()}
                                            </h2>
                                        </div>

                                        {/* End Date */}
                                        <div className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-md">
                                            <CalendarCheck className="mb-4 h-8 w-8 text-yellow-300" />

                                            <p className="text-sm text-white/70">End Date</p>

                                            <h2 className="mt-2 text-xl font-semibold">
                                                {new Date(trip.end_date).toLocaleDateString()}
                                            </h2>
                                        </div>
                                    </div>

                                    {/* Info Grid */}
                                    <div className="flex justify-center gap-5 py-5">
                                        {trip.flights &&
                                            trip.flights.map((flight, index) => (
                                                <div
                                                    key={index}
                                                    className="relative rounded-3xl w-full border border-white/10 bg-white/10 p-6 backdrop-blur-md"
                                                >
                                                    <Plane className="mb-4 h-8 w-8 text-red-300" />

                                                    <p className="text-sm text-white/70">
                                                        {flight.from} {'->'} {flight.to}
                                                    </p>

                                                    <h2 className="mt-2 text-xl font-semibold">
                                                        {new Date(flight.time).toLocaleDateString()}
                                                    </h2>
                                                </div>
                                            ))}
                                    </div>

                                    {/* Footer */}
                                    <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-6">
                                        <div>
                                            <p className="text-sm text-white/60">Hotel</p>

                                            <p className="text-lg font-medium">
                                                {trip.hotel.name} ✈️
                                            </p>
                                            <p className="text-sm text-white/60">
                                                {trip.hotel.address !== 'Not Specified' &&
                                                    trip.hotel.address}
                                            </p>
                                        </div>

                                        <div className="rounded-full bg-cyan-400/20 px-5 py-2 text-cyan-200 backdrop-blur-md">
                                            Itinera AI
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </div>
        </div>
    );
}
