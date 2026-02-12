'use client';

import React, { useState } from 'react';

const incotermsData = [
    {
        id: 'EXW',
        name: 'EXW',
        description: 'Ex Works',
        cost: 'Buyer from Origin',
        risk: 'Seller Premises',
        buyer: ['Warehouse', 'Port (ET)', 'Ocean', 'Port (Destination)', 'Buyer Warehouse']
    },
    {
        id: 'FOB',
        name: 'FOB',
        description: 'Free On Board',
        cost: 'Exporter until Loading',
        risk: 'On Vessel at Ethiopian Port',
        buyer: ['Ocean', 'Port (Destination)', 'Buyer Warehouse']
    },
    {
        id: 'CIF',
        name: 'CIF',
        description: 'Cost, Insurance & Freight',
        cost: 'Exporter until Destination Port',
        risk: 'After Vessel Loading',
        buyer: ['Port (Destination)', 'Buyer Warehouse']
    },
    {
        id: 'DAP',
        name: 'DAP',
        description: 'Delivered At Place',
        cost: 'Exporter until Delivery',
        risk: 'Buyer Premises',
        buyer: ['Buyer Warehouse']
    },
    {
        id: 'DDP',
        name: 'DDP',
        description: 'Delivered Duty Paid',
        cost: 'Exporter Complete',
        risk: 'Final Destination',
        buyer: []
    }
];

const allStages = ['Farm', 'Warehouse', 'Port (ET)', 'Ocean', 'Port (Destination)', 'Buyer Warehouse'];

const IncotermExplainer = () => {
    const [selected, setSelected] = useState(incotermsData[1]);

    return (
        <section id='incoterms' className='border-b border-[#E5E5E0] bg-[#FAFAF8]'>
            {/* Header */}
            <div className='flex items-baseline justify-between border-b border-[#E5E5E0] pb-5'>
                <div>
                    <h3
                        className='text-2xl font-light text-[#1a1a1a]'
                        style={{ fontFamily: 'Neue Haas Grotesk Display Pro, Inter, sans-serif' }}>
                        Visual guide to shipping responsibilities
                    </h3>
                </div>
                <a href='#' className='text-sm text-[#666] hover:text-[#1a1a1a]'>
                    Guide →
                </a>
            </div>

            {/* Terms Navigation */}
            <div className='flex gap-8 py-5'>
                {incotermsData.map((term) => (
                    <button
                        key={term.id}
                        onClick={() => setSelected(term)}
                        className={`pb-2 text-sm font-light transition ${
                            selected.id === term.id ? 'relative text-[#1a1a1a]' : 'text-[#999] hover:text-[#1a1a1a]'
                        }`}
                        style={{ fontFamily: 'Neue Haas Grotesk Display Pro, Inter, sans-serif' }}>
                        {term.id}
                    </button>
                ))}
            </div>

            {/* Selected Term Details */}
            <div className='pb-8'>
                <h4
                    className='mb-6 text-xl font-light text-[#1a1a1a]'
                    style={{ fontFamily: 'Neue Haas Grotesk Display Pro, Inter, sans-serif' }}>
                    {selected.id} — {selected.description}
                </h4>

                <div className='grid grid-cols-3 gap-8 pb-8'>
                    <div>
                        <div className='mb-2 text-xs tracking-widest text-[#999] uppercase'>Exporter pays</div>
                        <div className='text-sm font-light text-[#1a1a1a]'>{selected.cost}</div>
                    </div>
                    <div>
                        <div className='mb-2 text-xs tracking-widest text-[#999] uppercase'>Risk transfers</div>
                        <div className='text-sm font-light text-[#1a1a1a]'>{selected.risk}</div>
                    </div>
                    <div>
                        <div className='mb-2 text-xs tracking-widest text-[#999] uppercase'>Buyer assumes</div>
                        <div className='text-sm font-light text-[#1a1a1a]'>
                            {selected.buyer.length > 0 ? selected.buyer.join(' · ') : 'Nothing'}
                        </div>
                    </div>
                </div>

                {/* Timeline */}
                <div className='relative py-8'>
                    <div className='absolute top-1/2 right-0 left-0 h-0.5 bg-[#E5E5E0]'></div>
                    <div className='relative flex justify-between'>
                        {allStages.map((stage, index) => {
                            const isActive = selected.buyer.includes(stage);
                            return (
                                <div key={stage} className='flex flex-col items-center'>
                                    <div
                                        className={`z-10 mb-1 h-3 w-3 rounded-full ${
                                            isActive ? 'bg-[#1a1a1a]' : 'bg-[#E5E5E0]'
                                        }`}></div>
                                    <span
                                        className={`mt-3 text-center text-xs font-light ${isActive ? 'text-[#1a1a1a]' : 'text-[#999]'}`}>
                                        {stage}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default IncotermExplainer;
