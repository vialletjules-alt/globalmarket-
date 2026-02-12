import { ContactSection } from './ContactSection';
import Footer from './Footer';
import { HeroSection } from './HeroSection';
import { HowItWorks } from './HowItWorks';
import { TheProcess } from './TheProcess';
import { WhoWeAre } from './WhoWeAre';
import { WhoWeWorkWith } from './WhoWeWorkWith';

export default function Home() {
    return (
        <main className='min-h-screen bg-[#FAFAF8]'>
            <HeroSection />
            <HowItWorks />
            <WhoWeAre />
            <WhoWeWorkWith />
            <TheProcess />
            <ContactSection />
            <Footer />
        </main>
    );
}
