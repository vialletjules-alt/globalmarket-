'use client';

import Footer from '@/app/Footer';
import Navbar from '@/components/shared/Navbar';

export default function AboutPage() {
    return (
        <main className='pt-14'>
            <Navbar />
            {/* Hero Textuel */}
            <section className='px-[10%] py-24'>
                <p className='mb-8 text-xs tracking-[0.3em] text-[#999] uppercase'>About Us</p>
                <h1
                    className='mb-8 text-5xl leading-tight text-[#1a1a1a]'
                    style={{ fontFamily: 'Neue Haas Grotesk Display Pro, Inter, sans-serif' }}>
                    <span className='block font-light'>We bridge</span>
                    <span className='block font-semibold text-[#7A8B69]'>Ethiopian agriculture</span>
                    <span className='block font-light'>with global markets</span>
                </h1>
                <p className='max-w-xl text-lg leading-relaxed font-light text-[#666]'>
                    Founded in 2019, Agrospace connects verified exporters with serious international buyers through
                    transparent, human-centered trade facilitation.
                </p>
                <div className='mt-16 h-0.5 w-16 bg-[#1a1a1a]'></div>
            </section>

            {/* Manifesto - 3 colonnes */}
            <section className='bg-[#F5F5F3] px-[10%] py-20'>
                <div className='mx-auto grid max-w-6xl grid-cols-3 gap-16'>
                    <div className='relative px-6'>
                        <h3 className='mb-6 text-xs font-bold tracking-[0.2em] text-[#999] uppercase'>Mission</h3>
                        <p className='text-base leading-relaxed font-light text-[#444]'>
                            Eliminate uncertainty from Ethiopian agricultural trade by verifying every exporter and
                            qualifying every buyer before connection.
                        </p>
                    </div>
                    <div className='relative px-6'>
                        <h3 className='mb-6 text-xs font-bold tracking-[0.2em] text-[#999] uppercase'>Vision</h3>
                        <p className='text-base leading-relaxed font-light text-[#444]'>
                            Become the trusted infrastructure for East African agricultural exports — where quality
                            meets reliability without intermediaries.
                        </p>
                    </div>
                    <div className='relative px-6'>
                        <h3 className='mb-6 text-xs font-bold tracking-[0.2em] text-[#999] uppercase'>Values</h3>
                        <p className='text-base leading-relaxed font-light text-[#444]'>
                            Transparency in pricing. Rigor in verification. Long-term relationships over transactional
                            volume. Human oversight, always.
                        </p>
                    </div>
                </div>
            </section>

            {/* Partner Section - Art de Saba Consulting */}
            <section className='px-[10%] py-24'>
                <p className='mb-4 text-xs tracking-[0.3em] text-[#999] uppercase'>Our Partner</p>
                <h2
                    className='mb-16 text-3xl font-light text-[#1a1a1a]'
                    style={{ fontFamily: 'Neue Haas Grotesk Display Pro, Inter, sans-serif' }}>
                    Art de Saba Consulting
                </h2>

                <div className='mx-auto max-w-5xl'>
                    <div className='cursor-pointer transition-transform duration-300 hover:-translate-y-2'>
                        <h3 className='mb-1 text-lg font-medium text-[#1a1a1a]'>Art de Saba Consulting</h3>
                        <p className='mb-3 text-sm text-[#7A8B69]'>Partner & Founder - Based in France</p>
                        <p className='text-sm leading-relaxed font-light text-[#666]'>
                            Agricultural consulting company specializing in Ethiopian agricultural products. We provide
                            strategic expertise to connect quality Ethiopian producers with international markets,
                            ensuring transparency, quality assurance, and sustainable trade relationships.
                        </p>
                    </div>
                </div>
            </section>

            {/* Service Impact Evidence - Fond noir */}
            <section className='bg-[#1a1a1a] px-[10%] py-24 text-[#FAFAF8]'>
                <p className='mb-16 text-xs tracking-[0.3em] text-[#666] uppercase'>Why Choose Our Services</p>

                <div className='flex flex-col gap-16'>
                    <div className='flex items-center gap-10'>
                        <div className='min-w-50 text-7xl leading-none font-light'>24h</div>
                        <div className='h-20 w-px bg-[#444]'></div>
                        <div className='flex-1'>
                            <h3 className='mb-2 text-xl font-normal'>Response Time</h3>
                            <p className='text-base leading-relaxed font-light text-[#999]'>
                                Initial response to all business inquiries within 24 hours. We understand that time is
                                critical in international trade.
                            </p>
                        </div>
                    </div>

                    <div className='flex items-center gap-10'>
                        <div className='min-w-50 text-7xl leading-none font-light'>100%</div>
                        <div className='h-20 w-px bg-[#444]'></div>
                        <div className='flex-1'>
                            <h3 className='mb-2 text-xl font-normal'>Verified Partners</h3>
                            <p className='text-base leading-relaxed font-light text-[#999]'>
                                Every exporter and importer in our network undergoes rigorous verification process to
                                ensure reliability and quality.
                            </p>
                        </div>
                    </div>

                    <div className='flex items-center gap-10'>
                        <div className='min-w-50 text-7xl leading-none font-light'>W</div>
                        <div className='h-20 w-px bg-[#444]'></div>
                        <div className='flex-1'>
                            <h3 className='mb-2 text-xl font-normal'>Worldwide Reach</h3>
                            <p className='text-base leading-relaxed font-light text-[#999]'>
                                Connecting buyers and suppliers globally across Europe, Middle East, Asia, and North
                                America through our established network.
                            </p>
                        </div>
                    </div>

                    <div className='flex items-center gap-10'>
                        <div className='min-w-50 text-7xl leading-none font-light'>5</div>
                        <div className='h-20 w-px bg-[#444]'></div>
                        <div className='flex-1'>
                            <h3 className='mb-2 text-xl font-normal'>Product Categories</h3>
                            <p className='text-base leading-relaxed font-light text-[#999]'>
                                Specialized expertise in Coffee, Sesame, Pulses, Oilseeds, and Spices — Ethiopia's key
                                agricultural export commodities.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
