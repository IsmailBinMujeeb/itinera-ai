import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

import { useNavigate } from 'react-router-dom';

export function TravelCard({
    _id,
    title,
    description,
    destination,
    image,
}: {
    _id: string;
    title: string;
    description: string;
    destination: string;
    image: string;
}) {
    const navigate = useNavigate();

    return (
        <Card className="relative mx-auto w-full max-w-sm pt-0">
            <div className="absolute inset-0 z-30 aspect-video bg-black/35" />
            <img
                src={image}
                alt="Trip cover"
                className="relative z-20 aspect-video w-full object-cover"
            />
            <CardHeader>
                <CardTitle>{title}</CardTitle>
                <Badge className="absolute top-1 right-1 z-50" variant="secondary">
                    {destination}
                </Badge>
                <CardDescription>{description}</CardDescription>
            </CardHeader>
            <CardFooter>
                <Button className="w-full" onClick={() => navigate(`/trip/${_id}`)}>
                    View Trip
                </Button>
            </CardFooter>
        </Card>
    );
}
