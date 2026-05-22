export type Trip = {
    _id: string;
    title: string;
    image: string;
    description: string;
    destination: string;
    start_date: string;
    end_date: string;
    flights: Flight[];
    hotel: Hotel;
    daily_plans: DailyPlan[];
    createdAt: string;
    updatedAt: string;
};

export type Flight = {
    from: string;
    to: string;
    time: string;
};

export type Hotel = {
    name: string;
    address: string;
};

export type DailyPlan = {
    date: string;
    activities: string[];
};
