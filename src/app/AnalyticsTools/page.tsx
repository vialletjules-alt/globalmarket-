import React from 'react';

import Footer from '@/app/Footer';
import Navbar from '@/components/shared/Navbar';

import Curex from './components/Curex';
import HScode from './components/HScode';
import Incoterms from './components/Incoterms';
import PriceTrends from './components/PriceTrends';

const AnalyticsToolsPage = () => {
    return (
        <div className='min-h-screen bg-[#FAFAF8]'>
            <Navbar />
            <div className='container mx-auto px-4 py-10 pt-24'>
                {/* Header Section */}
                <div className='bg-[#FAFAF8] pt-8'>
                    <div className='container mx-auto px-4'>
                        <div className='mb-6 text-center'>
                            <h1
                                className='mb-2 text-2xl font-bold text-gray-900 md:text-3xl'
                                style={{ fontFamily: 'Neue Haas Grotesk Display Pro, Inter, sans-serif' }}>
                                Analytics & Market Intelligence
                            </h1>
                            <p
                                className='mx-auto max-w-3xl text-base text-gray-600'
                                style={{ fontFamily: 'Neue Haas Grotesk Display Pro, Inter, sans-serif' }}>
                                Advanced tools for Ethiopian commodity exporters and international buyers.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Main Content Area */}
                <div className='container mx-auto space-y-8 px-4 py-6'>
                    <PriceTrends />
                    <div id='incoterms'>
                        <Incoterms />
                    </div>
                    <HScode />
                    <Curex />
                    {/* Add more components here */}
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default AnalyticsToolsPage;
