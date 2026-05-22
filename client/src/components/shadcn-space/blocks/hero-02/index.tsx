import HeroSection from '@/components/shadcn-space/blocks/hero-02/hero';
import Navbar from '@/components/shadcn-space/blocks/hero-02/navbar';
import { type NavLinkItem } from '@/components/shadcn-space/blocks/hero-02/navbar';

const Hero02Page = () => {
    const navData: NavLinkItem[] = [
        { name: 'Home', href: '/', isActive: true },
        { name: 'My Trips', href: '/mytrips', isActive: false },
        { name: 'Portfolio', href: 'https://ismail.is-a.dev', isActive: false },
        { name: 'Code', href: 'https://github.com/ismailbinmujeeb/itinera-ai', isActive: false },
        { name: 'Blog', href: 'https://beyondthestack.hashnode.dev/', isActive: false },
    ];
    return (
        <>
            <Navbar navData={navData} />
            <main className="-mt-20">
                <HeroSection />
            </main>
        </>
    );
};

export default Hero02Page;
