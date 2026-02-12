'use client';

import React, { useState } from 'react';

const hsCodeDatabase = [
    { code: '0901.11', name: 'Coffee, not roasted' },
    { code: '0901.12', name: 'Coffee, roasted' },
    { code: '1207.40', name: 'Sesame seeds' },
    { code: '1201.90', name: 'Soybeans' },
    { code: '1006.30', name: 'Milled rice' },
    { code: '0713.31', name: 'Beans, dried, shelled' },
    { code: '0802.11', name: 'Almonds, shelled' },
    { code: '0709.60', name: 'Chillies & peppers' },
    { code: '1211.90', name: 'Spices nesoi' },
    { code: '0802.32', name: 'Walnuts, shelled' },
    { code: '0904.11', name: 'Black pepper' },
    { code: '0703.10', name: 'Onions, fresh' },
    { code: '0709.51', name: 'Mushrooms' },
    { code: '0805.10', name: 'Oranges, fresh' },
    { code: '0810.90', name: 'Fresh fruits' }
];

const HSCodeLookup = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState<typeof hsCodeDatabase>([]);
    const [selectedCode, setSelectedCode] = useState<(typeof hsCodeDatabase)[0] | null>(null);

    const handleSearch = () => {
        if (!searchQuery.trim()) return;

        const query = searchQuery.toLowerCase().trim();
        const results = hsCodeDatabase.filter(
            (item) => item.name.toLowerCase().includes(query) || item.code.includes(query)
        );

        setSearchResults(results);
        if (results.length > 0) {
            setSelectedCode(results[0]);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') handleSearch();
    };

    return (
        <div id='hs-code' className='border-b border-[#E5E5E0] bg-[#FAFAF8]'>
            {/* Header */}
            <div className='border-b border-[#E5E5E0] pb-5'>
                <h3
                    className='text-2xl font-light text-[#1a1a1a]'
                    style={{ fontFamily: 'Neue Haas Grotesk Display Pro, Inter, sans-serif' }}>
                    Harmonized system classification for Ethiopian exports
                </h3>
            </div>

            {/* Search */}
            <div className='py-8'>
                <input
                    type='text'
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder='Search product or code'
                    className='w-full border-b border-[#E5E5E0] bg-transparent py-4 text-xl font-light text-[#1a1a1a] transition-colors outline-none focus:border-[#1a1a1a]'
                />
            </div>

            {/* Quick Links */}
            <div className='mb-8 text-sm font-light text-[#666]'>
                Quick:{' '}
                {['Coffee', 'Sesame', 'Beans', 'Spices', 'Nuts'].map((item, index) => (
                    <React.Fragment key={item}>
                        {index > 0 && ' · '}
                        <button
                            onClick={() => {
                                setSearchQuery(item);
                                handleSearch();
                            }}
                            className='text-[#1a1a1a] hover:border-b hover:border-[#1a1a1a]'>
                            {item}
                        </button>
                    </React.Fragment>
                ))}
            </div>
        </div>
    );
};

export default HSCodeLookup;
