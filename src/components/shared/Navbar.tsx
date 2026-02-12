// components/shared/Navbar.tsx
'use client';

import { useEffect, useState } from 'react';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

// components/shared/Navbar.tsx

// components/shared/Navbar.tsx

const Navbar = () => {
    const pathname = usePathname();
    const isHomePage = pathname === '/';

    // Always white navbar, not changing on scroll
    const textColorClass = 'text-[#1a1a1a]';
    const navbarBgClass = 'navbar-glow bg-white shadow-sm';

    const menuItems = [
        { title: 'Features', url: '/#Features' },
        { title: 'Tools', url: '/AnalyticsTools' },
        { title: 'News', url: '/news' },
        { title: 'About', url: '/about' },
        { title: 'Contact', url: '/#contact' }
    ];

    return (
        <nav className={`fixed top-0 right-0 left-0 z-50 px-4 py-4 ${navbarBgClass}`}>
            <div className='mx-auto flex max-w-7xl items-center justify-between'>
                {/* LEFT — Brand */}
                <div className='flex items-center justify-start'>
                    <Link href='/' className='flex items-center transition-all duration-200 hover:opacity-70'>
                        <div className='flex flex-col'>
                            <span
                                className={`text-lg font-medium tracking-widest uppercase ${textColorClass}`}
                                style={{ fontFamily: 'Neue Haas Grotesk Display Pro, Inter, sans-serif' }}>
                                Agrospace
                            </span>
                            <span
                                className={`text-[10px] tracking-[0.3em] uppercase ${textColorClass} mt-[-2px]`}
                                style={{ fontFamily: 'Neue Haas Grotesk Display Pro, Inter, sans-serif' }}>
                                Brokerage
                            </span>
                        </div>
                    </Link>
                </div>

                {/* CENTER — Navigation */}
                <div className='hidden items-center gap-8 md:flex'>
                    {menuItems.map((item) => (
                        <Link
                            key={item.title}
                            href={item.url}
                            className={`text-sm font-medium tracking-wider transition-all duration-200 hover:opacity-70 ${textColorClass}`}
                            style={{ fontFamily: 'Neue Haas Grotesk Display Pro, Inter, sans-serif' }}>
                            {item.title}
                        </Link>
                    ))}
                </div>

                {/* RIGHT — Sign In */}
                <div className='flex items-center justify-end gap-4'>
                    <Link
                        href='/login'
                        className={`rounded-lg bg-[#1a1a1a] px-6 py-2.5 text-sm font-medium tracking-wider text-white transition-all duration-300 hover:bg-[#333] hover:opacity-70`}
                        style={{ fontFamily: 'Neue Haas Grotesk Display Pro, Inter, sans-serif' }}>
                        Sign In
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
