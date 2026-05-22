import { Calendar, Plane, MapPin, Hotel, Clock } from 'lucide-react';

import { Card } from '@/components/ui/card';

type Flight = {
    from: string;
    to: string;
    time: string;
};

type DailyPlan = {
    date: string;
    activities: string;
};

type TripData = {
    title: string;
    description: string;
    destination: string;
    start_date: string;
    end_date: string;
    hotel: {
        name: string;
        address: string;
    };
    flights: Flight[];
    daily_plans: DailyPlan[];
};

interface Props {
    trip: TripData;
}

export default function TravelItineraryCard({ trip }: Props) {
    return (
        <div className="relative overflow-hidden rounded-3xl">
            {/* Background Image */}
            <img
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
                alt="travel"
                className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/50" />

            {/* Content */}
            <Card className="relative z-10 border-white/20 bg-white/10 backdrop-blur-xl text-white shadow-2xl">
                <div className="p-8 space-y-6">
                    {/* Header */}
                    <div>
                        <h1 className="text-3xl font-bold">{trip.title}</h1>

                        <p className="mt-2 text-white/80">{trip.description}</p>
                    </div>

                    {/* Destination + Dates */}
                    <div className="grid gap-4 md:grid-cols-2">
                        <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-4">
                            <MapPin className="h-6 w-6 text-cyan-300" />

                            <div>
                                <p className="text-sm text-white/70">Destination</p>

                                <p className="font-semibold">{trip.destination}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-4">
                            <Calendar className="h-6 w-6 text-pink-300" />

                            <div>
                                <p className="text-sm text-white/70">Travel Dates</p>

                                <p className="font-semibold">
                                    {new Date(trip.start_date).toLocaleDateString()} —{' '}
                                    {new Date(trip.end_date).toLocaleDateString()}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Hotel */}
                    <div className="rounded-2xl bg-white/10 p-5">
                        <div className="mb-3 flex items-center gap-2">
                            <Hotel className="h-5 w-5 text-yellow-300" />
                            <h2 className="text-lg font-semibold">Hotel</h2>
                        </div>

                        <p>{trip.hotel.name}</p>
                        <p className="text-sm text-white/70">{trip.hotel.address}</p>
                    </div>

                    {/* Flights */}
                    <div className="space-y-4">
                        <h2 className="flex items-center gap-2 text-xl font-semibold">
                            <Plane className="h-5 w-5 text-cyan-300" />
                            Flights
                        </h2>

                        {trip.flights.map((flight, index) => (
                            <div key={index} className="rounded-2xl bg-white/10 p-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-white/70">From</p>
                                        <p className="font-semibold">{flight.from}</p>
                                    </div>

                                    <Plane className="h-5 w-5 rotate-45 text-white/70" />

                                    <div className="text-right">
                                        <p className="text-sm text-white/70">To</p>
                                        <p className="font-semibold">{flight.to}</p>
                                    </div>
                                </div>

                                <div className="mt-3 flex items-center gap-2 text-sm text-white/80">
                                    <Clock className="h-4 w-4" />
                                    {new Date(flight.time).toLocaleString()}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Daily Plans */}
                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold">Daily Plans</h2>

                        {trip.daily_plans.map((plan, index) => (
                            <div
                                key={index}
                                className="rounded-2xl border border-white/10 bg-black/20 p-4"
                            >
                                <p className="text-sm text-cyan-200">
                                    {new Date(plan.date).toDateString()}
                                </p>

                                <p className="mt-2 text-white/90">{plan.activities}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </Card>
        </div>
    );
}
