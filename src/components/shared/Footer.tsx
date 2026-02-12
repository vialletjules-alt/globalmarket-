'use client';

import { useEffect, useRef, useState } from 'react';

import Link from 'next/link';

export function Footer() {
    const currentYear = new Date().getFullYear();
    const [scrollY, setScrollY] = useState(0);
    const footerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            setScrollY(window.scrollY);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Calculate parallax offset based on scroll position
    const parallaxOffset = scrollY * 0.05;
    const columnsParallax = scrollY * 0.02;

    return (
        <footer
            ref={footerRef}
            className='relative overflow-hidden bg-[#F5F0E6]'
            style={{
                backgroundPosition: `0 ${columnsParallax}px`
            }}>
            {/* Parallax decorative circles */}
            <div
                className='pointer-events-none absolute top-10 right-20 h-64 w-64 rounded-full bg-[#e8dcc8] opacity-30 transition-transform duration-75 ease-out'
                style={{
                    transform: `translateY(${-parallaxOffset * 0.5}px) scale(${1 + parallaxOffset * 0.001})`
                }}
            />
            <div
                className='pointer-events-none absolute bottom-20 left-10 h-48 w-48 rounded-full bg-[#d4c4a8] opacity-20 transition-transform duration-75 ease-out'
                style={{
                    transform: `translateY(${parallaxOffset * 0.3}px) scale(${1 + parallaxOffset * 0.0005})`
                }}
            />

            <div className='relative z-10 container mx-auto px-4 py-12'>
                <div
                    className='grid grid-cols-1 gap-8 transition-transform duration-75 ease-out md:grid-cols-2 lg:grid-cols-5'
                    style={{
                        transform: `translateY(${columnsParallax * 0.5}px)`
                    }}>
                    {/* Column 1: Logo & Description */}
                    <div className='lg:col-span-1'>
                        <div className='mb-4 flex items-center gap-3'>
                            <div
                                className='text-xl font-medium tracking-wide'
                                style={{ fontFamily: 'Neue Haas Grotesk Display Pro, Inter, sans-serif' }}>
                                AGROSPACE
                            </div>
                        </div>
                        <p className='text-[#1a1a1a]'>Your trusted partner for Ethiopian agricultural exports.</p>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h3
                            className='mb-4 text-lg font-medium'
                            style={{ fontFamily: 'Neue Haas Grotesk Display Pro, Inter, sans-serif' }}>
                            Quick Links
                        </h3>
                        <ul className='space-y-2'>
                            <li>
                                <Link href='/' className='text-[#1a1a1a] transition-opacity hover:opacity-70'>
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href='#services' className='text-[#1a1a1a] transition-opacity hover:opacity-70'>
                                    What We Do
                                </Link>
                            </li>
                            <li>
                                <Link href='/prices' className='text-[#1a1a1a] transition-opacity hover:opacity-70'>
                                    Price Updates
                                </Link>
                            </li>
                            <li>
                                <Link href='/blog' className='text-[#1a1a1a] transition-opacity hover:opacity-70'>
                                    Blog Posts
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Column 3: Services */}
                    <div>
                        <h3
                            className='mb-4 text-lg font-medium'
                            style={{ fontFamily: 'Neue Haas Grotesk Display Pro, Inter, sans-serif' }}>
                            Our Services
                        </h3>
                        <ul className='space-y-2'>
                            <li className='text-[#1a1a1a]'>Direct Farm Sourcing</li>
                            <li className='text-[#1a1a1a]'>Quality Assurance</li>
                            <li className='text-[#1a1a1a]'>Export Logistics</li>
                            <li className='text-[#1a1a1a]'>Regulatory Compliance</li>
                        </ul>
                    </div>

                    {/* Column 4: Legal */}
                    <div>
                        <h3
                            className='mb-4 text-lg font-medium'
                            style={{ fontFamily: 'Neue Haas Grotesk Display Pro, Inter, sans-serif' }}>
                            Legal
                        </h3>
                        <ul className='space-y-2'>
                            <li>
                                <a href='#' className='text-[#1a1a1a] transition-opacity hover:opacity-70'>
                                    Privacy Policy
                                </a>
                            </li>
                            <li>
                                <a href='#' className='text-[#1a1a1a] transition-opacity hover:opacity-70'>
                                    Terms of Service
                                </a>
                            </li>
                            <li>
                                <a href='#' className='text-[#1a1a1a] transition-opacity hover:opacity-70'>
                                    Export Compliance
                                </a>
                            </li>
                            <li>
                                <a href='#' className='text-[#1a1a1a] transition-opacity hover:opacity-70'>
                                    Code of Conduct
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Column 5: Contact Info (Dedicated Column) */}
                    <div>
                        <h3
                            className='mb-4 text-lg font-medium'
                            style={{ fontFamily: 'Neue Haas Grotesk Display Pro, Inter, sans-serif' }}>
                            Contact Us
                        </h3>
                        <div className='space-y-4'>
                            <div>
                                <div className='font-medium text-[#1a1a1a]'>Email</div>
                                <div className='text-[#1a1a1a]'>contact@agrimarket.et</div>
                            </div>
                            <div>
                                <div className='font-medium text-[#1a1a1a]'>Phone</div>
                                <div className='text-[#1a1a1a]'>+251 911 234 567</div>
                            </div>
                            <div>
                                <div className='font-medium text-[#1a1a1a]'>Location</div>
                                <div className='text-[#1a1a1a]'>Addis Ababa, Ethiopia</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Copyright - Full width below all columns */}
                <div
                    className='mt-12 border-t border-gray-300/50 pt-8 text-center text-[#1a1a1a] transition-transform duration-75 ease-out'
                    style={{
                        transform: `translateY(${parallaxOffset * 0.3}px)`
                    }}>
                    <p>© {currentYear} AGROSPACE. All rights reserved.</p>
                    <p className='mt-2 text-sm'>Ethiopian Agricultural Export Platform</p>
                </div>
            </div>
        </footer>
    );
}
