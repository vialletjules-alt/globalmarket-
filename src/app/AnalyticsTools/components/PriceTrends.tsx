'use client';

import { ArrowDown, ArrowUp, Clock, RefreshCw, TrendingUp } from 'lucide-react';

const PriceTrends = () => {
    const prices = [
        {
            product: 'Coffee · Yirgacheffe',
            origin: 'Arabica, Washed',
            grade: 'Grade 1',
            price: 245,
            unit: 'ETB/kg',
            trend: 'up',
            change: 5.2
        },
        {
            product: 'Teff · Ankober',
            origin: 'White Premium',
            grade: 'Grade 2',
            price: 45,
            unit: 'ETB/kg',
            trend: 'up',
            change: 2.4
        },
        {
            product: 'Sesame · Humera',
            origin: 'White Hulled',
            grade: 'Grade A',
            price: 128.5,
            unit: 'ETB/kg',
            trend: 'up',
            change: 4.8
        },
        {
            product: 'Chickpeas · Desi',
            origin: 'Export Quality',
            grade: 'Grade 1',
            price: 68,
            unit: 'ETB/kg',
            trend: 'up',
            change: 3.5
        },
        {
            product: 'Green Mung Beans',
            origin: 'Local Market',
            grade: 'Standard',
            price: 78,
            unit: 'ETB/kg',
            trend: 'down',
            change: 2.4
        },
        {
            product: 'White Haricot Beans',
            origin: 'Export Grade',
            grade: 'Grade 2',
            price: 74,
            unit: 'ETB/kg',
            trend: 'up',
            change: 1.5
        },
        {
            product: 'Cardamom',
            origin: 'Green Premium',
            grade: 'Special',
            price: 320,
            unit: 'ETB/kg',
            trend: 'down',
            change: 2.7
        }
    ];

    return (
        <div id='price-trends' className='border-b border-[#E5E5E0] bg-[#FAFAF8]'>
            {/* Header compact */}
            <div className='flex items-center justify-between pb-4'>
                <h3
                    className='text-xl font-light text-[#1a1a1a]'
                    style={{ fontFamily: 'Neue Haas Grotesk Display Pro, Inter, sans-serif' }}>
                    Market Prices
                </h3>
                <button className='flex items-center gap-1 text-xs text-[#666] hover:text-[#1a1a1a]'>Refresh ↻</button>
            </div>

            {/* Toggle markets */}
            <div className='mb-6 flex gap-6 pb-4 text-xs'>
                <span className='relative pb-1 text-[#1a1a1a] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-px after:bg-[#1a1a1a]'>
                    ECX Market
                </span>
                <span className='pb-1 text-[#999]'>Local Market</span>
            </div>

            {/* Table Header */}
            <div className='mb-2 grid grid-cols-4 gap-4 border-b border-[#E5E5E0] pb-3 text-left text-[10px] tracking-widest text-[#999] uppercase'>
                <div>Product</div>
                <div>Grade/Origin</div>
                <div className='text-right'>Price</div>
                <div className='text-right'>24h</div>
            </div>

            {/* Table Rows - Dark brown hover with white text */}
            <ul className='divide-y divide-[#EEE]'>
                {prices.map((item, index) => (
                    <li
                        key={index}
                        className='group grid grid-cols-4 gap-4 py-4 transition-all duration-300 hover:-mx-3 hover:bg-[#3d2b1f] hover:px-3 hover:shadow-lg hover:shadow-[#3d2b1f]/20'>
                        <div className='transition-colors duration-300'>
                            <div className='text-sm font-light text-[#1a1a1a] group-hover:text-white'>
                                {item.product}
                            </div>
                            <div className='mt-0.5 text-xs text-[#666] group-hover:text-white/80'>{item.origin}</div>
                        </div>
                        <div className='self-center text-xs text-[#666] transition-colors duration-300 group-hover:text-white'>
                            {item.grade}
                        </div>
                        <div className='self-center text-right transition-colors duration-300'>
                            <span className='text-xl font-light text-[#1a1a1a] group-hover:text-white'>
                                {item.price}
                            </span>
                            <span className='ml-1 text-xs text-[#999] group-hover:text-white/60'>{item.unit}</span>
                        </div>
                        <div className='self-center text-right transition-colors duration-300'>
                            <span
                                className={`text-xs font-medium ${item.trend === 'up' ? 'text-[#7A8B69]' : 'text-[#C4A77D]'} group-hover:text-white`}>
                                {item.trend === 'up' ? '↑' : '↓'} {item.change}%
                            </span>
                        </div>
                    </li>
                ))}
            </ul>

            <div className='py-4'>
                <a href='#' className='text-xs text-[#666] transition-colors hover:text-[#1a1a1a]'>
                    View all →
                </a>
            </div>
        </div>
    );
};

export default PriceTrends;
