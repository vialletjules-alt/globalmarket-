'use client';

import Image from 'next/image';
import Link from 'next/link';

export function HeroSection() {
    return (
        <section id='hero' className='relative -mt-16 h-screen w-full overflow-hidden'>
            {/* BACKGROUND IMAGE */}
            <div className='absolute inset-0 z-0'>
                <Image
                    src='/images/hero-coffee505.png'
                    alt='Ethiopian agricultural exports'
                    fill
                    className='object-cover'
                    priority
                    quality={85}
                    sizes='100vw'
                />
            </div>

            {/* Gradient overlay for readability */}
            <div className='absolute inset-0 z-10 bg-gradient-to-b from-black/40 via-black/20 to-black/60' />

            {/* Grain overlay for artisanal texture */}
            <div
                className='pointer-events-none absolute inset-0 z-10 opacity-[0.03]'
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
                }}
            />

            {/* Hero content - left aligned */}
            <div className='relative z-20 flex h-full flex-col justify-center px-6 md:px-[10%]'>
                {/* Label */}
                <span className='mb-6 text-sm font-medium tracking-[0.2em] text-[#A4B494] uppercase md:text-base'>
                    Ethiopian Agricultural Export Platform
                </span>

                {/* Title with contrasting typography */}
                <h1 className='mb-8 max-w-4xl text-white'>
                    <span className='block text-xl leading-tight font-light opacity-90 md:text-3xl lg:text-4xl'>
                        Connecting Buyers with
                    </span>
                    <span className='mt-2 block text-[2.5rem] leading-none font-bold text-[#C4D4A8] md:text-5xl lg:text-7xl'>
                        Ethiopian Exporters
                    </span>
                </h1>

                {/* Subtitle */}
                <p className='mb-10 max-w-xl text-base leading-relaxed font-light text-white/70 md:text-lg'>
                    We source, verify, and personally match agricultural demand with active exporters — securely,
                    transparently, professionally.
                </p>

                {/* Minimal CTA */}
                <Link
                    href='#how-it-works'
                    className='group inline-flex items-center gap-3 text-sm font-medium tracking-widest text-white uppercase transition-all duration-300 hover:text-[#C4D4A8]'>
                    <span className='border-b border-white/30 pb-1 transition-all duration-300 group-hover:border-[#C4D4A8]'>
                        Explore Platform
                    </span>
                    <span className='transition-transform duration-300 group-hover:translate-x-1'>→</span>
                </Link>
            </div>

            {/* Scroll indicator */}
            <div className='absolute bottom-8 left-1/2 z-20 -translate-x-1/2 text-xs tracking-[0.15em] text-white/40 uppercase'>
                Scroll
            </div>
        </section>
    );
}
