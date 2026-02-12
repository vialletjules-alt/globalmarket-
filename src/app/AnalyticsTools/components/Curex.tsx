'use client';

import React, { useEffect, useState } from 'react';

const currencies = [
    { code: 'USD', name: 'US Dollar', rate: 1, change: 0 },
    { code: 'EUR', name: 'Euro', rate: 0.92, change: 0.4 },
    { code: 'GBP', name: 'British Pound', rate: 0.79, change: -0.2 },
    { code: 'CNY', name: 'Chinese Yuan', rate: 7.19, change: 0 },
    { code: 'AED', name: 'UAE Dirham', rate: 3.67, change: 0 }
];

const CurrencyExchange = () => {
    const [amount, setAmount] = useState('1000');
    const [fromCurrency, setFromCurrency] = useState(currencies[0]);
    const [toCurrency, setToCurrency] = useState({ ...currencies[3], rate: 56.3 }); // ETB
    const [result, setResult] = useState(0);

    useEffect(() => {
        const numericAmount = parseFloat(amount) || 0;
        const rate = toCurrency.rate / fromCurrency.rate;
        setResult(numericAmount * rate);
    }, [amount, fromCurrency, toCurrency]);

    return (
        <div className='border-b border-[#E5E5E0] bg-[#FAFAF8]'>
            {/* Header */}
            <div className='flex items-baseline justify-between border-b border-[#E5E5E0] pb-5'>
                <div>
                    <h3
                        className='text-2xl font-light text-[#1a1a1a]'
                        style={{ fontFamily: 'Neue Haas Grotesk Display Pro, Inter, sans-serif' }}>
                        ETB cross-rates, updated hourly
                    </h3>
                </div>
                <button className='text-sm text-[#666] hover:text-[#1a1a1a]'>Refresh</button>
            </div>

            {/* Hero Rate */}
            <div className='border-b border-[#E5E5E0] py-12 text-center'>
                <div className='text-[48px] leading-none font-light text-[#1a1a1a]'>1 USD = 56.30 ETB</div>
                <div className='mt-3 text-sm text-[#7A8B69]'>+0.80%</div>
            </div>

            {/* Rate List */}
            <div className='divide-y divide-[#E5E5E0]'>
                {currencies.slice(1).map((currency) => (
                    <div key={currency.code} className='flex items-center justify-between py-4'>
                        <span className='text-sm text-[#666]'>{currency.code}</span>
                        <span className='text-sm'>
                            {currency.rate.toFixed(2)}{' '}
                            <span
                                className={
                                    currency.change >= 0
                                        ? 'text-[#7A8B69]'
                                        : currency.change < 0
                                          ? 'text-[#C4A77D]'
                                          : 'text-[#999]'
                                }>
                                {currency.change >= 0 ? '+' : ''}
                                {currency.change.toFixed(2)}%
                            </span>
                        </span>
                    </div>
                ))}
            </div>

            {/* Converter */}
            <div className='border-t border-[#E5E5E0] py-8'>
                <h4
                    className='mb-6 text-lg font-light text-[#1a1a1a]'
                    style={{ fontFamily: 'Neue Haas Grotesk Display Pro, Inter, sans-serif' }}>
                    Convert
                </h4>

                <div className='max-w-md'>
                    <input
                        type='number'
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className='w-full border-b border-[#E5E5E0] bg-transparent py-4 text-xl font-light text-[#1a1a1a] transition-colors outline-none focus:border-[#1a1a1a]'
                    />
                    <span className='mt-2 block text-sm text-[#666]'>{fromCurrency.code}</span>
                </div>

                <div className='py-4 text-center text-2xl text-[#999]'>↓</div>

                <div className='max-w-md'>
                    <div className='border-b border-[#E5E5E0] bg-transparent py-4 text-xl font-light text-[#1a1a1a]'>
                        {result.toFixed(2)}
                    </div>
                    <span className='mt-2 block text-sm text-[#666]'>ETB</span>
                </div>
            </div>
        </div>
    );
};

export default CurrencyExchange;
