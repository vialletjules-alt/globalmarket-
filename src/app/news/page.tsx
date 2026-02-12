'use client';

import Link from 'next/link';

import Footer from '@/app/Footer';
import Navbar from '@/components/shared/Navbar';

export default function NewsPage() {
    const newsItems = [
        {
            id: 1,
            title: 'Ethiopian Coffee Exports Reach Record High in 2024',
            date: 'January 15, 2025',
            category: 'Market News',
            excerpt:
                'Ethiopian coffee exports have reached unprecedented levels, driven by increased global demand and improved logistics infrastructure at Djibouti port.',
            image: '/images/hero-coffee505.png'
        },
        {
            id: 2,
            title: 'New Trade Agreement Opens European Markets',
            date: 'January 10, 2025',
            category: 'Trade Policy',
            excerpt:
                'A new bilateral trade agreement signed last month is expected to reduce tariffs and streamline customs procedures for Ethiopian agricultural exports.',
            image: '/images/hero3.png'
        },
        {
            id: 3,
            title: 'Agrospace Platform Expands to Include Livestock Market',
            date: 'January 5, 2025',
            category: 'Platform Updates',
            excerpt:
                'We are excited to announce the expansion of our platform to include livestock trading, connecting Ethiopian breeders with international buyers.',
            image: '/images/hero-sec.jpg'
        },
        {
            id: 4,
            title: 'Quality Standards Update for Sesame Exports',
            date: 'December 28, 2024',
            category: 'Quality & Standards',
            excerpt:
                'New quality standards for Ethiopian sesame exports have been implemented, ensuring consistency and meeting international buyer requirements.',
            image: '/images/screenshot1.png'
        },
        {
            id: 5,
            title: 'ECX Trading Hours Extended for Better Market Access',
            date: 'December 20, 2024',
            category: 'Market News',
            excerpt:
                'The Ethiopian Commodity Exchange has announced extended trading hours to accommodate international buyers in different time zones.',
            image: '/images/screenshot2.png'
        },
        {
            id: 6,
            title: 'Climate Report: Agricultural Outlook for 2025',
            date: 'December 15, 2024',
            category: 'Research',
            excerpt:
                'Our latest climate analysis predicts favorable conditions for Ethiopian agricultural production in the coming year, with adequate rainfall expected.',
            image: '/images/hero-coffee55055.png'
        }
    ];

    return (
        <main className='pt-14'>
            <Navbar />
            {/* Hero Section */}
            <section className='relative bg-[#1a1a1a] py-20'>
                <div className='container mx-auto px-4'>
                    <div className='mx-auto max-w-3xl text-center'>
                        <h1
                            className='mb-4 text-4xl font-light text-white md:text-5xl'
                            style={{ fontFamily: 'Neue Haas Grotesk Display Pro, Inter, sans-serif' }}>
                            Latest News
                        </h1>
                        <p className='text-lg text-white/70'>
                            Stay updated with the latest developments in Ethiopian agricultural exports and global trade
                            news.
                        </p>
                    </div>
                </div>
            </section>

            {/* News Grid */}
            <section className='bg-[#FAFAF8] py-16'>
                <div className='container mx-auto px-4'>
                    <div className='grid gap-8 md:grid-cols-2 lg:grid-cols-3'>
                        {newsItems.map((item) => (
                            <article
                                key={item.id}
                                className='group interactive-pop card-glow overflow-hidden bg-white transition-all duration-300 hover:shadow-lg hover:shadow-[#3d2b1f]/20'>
                                {/* Image placeholder */}
                                <div className='relative h-48 overflow-hidden bg-gray-200'>
                                    <div className='absolute inset-0 bg-gradient-to-br from-[#7A8B69]/20 to-[#1a1a1a]/20' />
                                    <div className='absolute inset-0 flex items-center justify-center text-gray-400'>
                                        <span className='text-sm'>Image: {item.category}</span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className='p-6'>
                                    <div className='mb-3 flex items-center justify-between'>
                                        <span className='text-xs font-medium text-[#7A8B69]'>{item.category}</span>
                                        <span className='text-xs text-gray-400'>{item.date}</span>
                                    </div>

                                    <h2
                                        className='mb-3 text-lg font-light text-[#1a1a1a] transition-colors group-hover:text-[#7A8B69]'
                                        style={{ fontFamily: 'Neue Haas Grotesk Display Pro, Inter, sans-serif' }}>
                                        {item.title}
                                    </h2>

                                    <p className='mb-4 line-clamp-3 text-sm text-gray-600'>{item.excerpt}</p>

                                    <Link
                                        href={`/news/${item.id}`}
                                        className='link-glow inline-flex items-center text-sm font-medium text-[#1a1a1a] transition-colors hover:text-[#7A8B69]'>
                                        Read More →
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>

                    {/* Load More */}
                    <div className='mt-12 text-center'>
                        <button className='btn-retro rounded-lg bg-[#1a1a1a] px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-[#333]'>
                            Load More Articles
                        </button>
                    </div>
                </div>
            </section>

            {/* Newsletter Section */}
            <section className='bg-[#F5F0E6] py-16'>
                <div className='container mx-auto px-4'>
                    <div className='mx-auto max-w-2xl text-center'>
                        <h2
                            className='mb-4 text-2xl font-light text-[#1a1a1a]'
                            style={{ fontFamily: 'Neue Haas Grotesk Display Pro, Inter, sans-serif' }}>
                            Stay Informed
                        </h2>
                        <p className='mb-6 text-gray-600'>
                            Subscribe to our newsletter and receive the latest news and market insights directly in your
                            inbox.
                        </p>
                        <div className='flex flex-col gap-4 sm:flex-row'>
                            <input
                                type='email'
                                placeholder='Enter your email'
                                className='input-glow flex-1 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#7A8B69]'
                            />
                            <button className='btn-retro rounded-lg bg-[#1a1a1a] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#333]'>
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
