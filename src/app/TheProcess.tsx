'use client';

import { useEffect, useRef, useState } from 'react';

import { motion, useScroll, useTransform } from 'framer-motion';

export function TheProcess() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end start']
    });

    const steps = [
        {
            number: '01',
            title: 'Submit',
            subtitle: 'Request',
            description: 'Share your product needs, specifications, and target delivery window.'
        },
        {
            number: '02',
            title: 'Match',
            subtitle: 'Supplier',
            description: 'We identify verified exporters from our vetted Ethiopian network.'
        },
        {
            number: '03',
            title: 'Verify',
            subtitle: 'Quality',
            description: 'Rigorous inspection and certification before shipment approval.'
        },
        {
            number: '04',
            title: 'Ship &',
            subtitle: 'Deliver',
            description: 'End-to-end logistics support with real-time tracking.'
        }
    ];

    return (
        <section id='process' ref={containerRef} className='relative w-full py-32' style={{ background: '#FAFAF8' }}>
            {/* Header */}
            <div className='mx-auto max-w-7xl px-6'>
                <div className='mb-16'>
                    <span className='text-sm font-medium tracking-[0.2em] text-[#7A8B69] uppercase'>The Journey</span>
                    <h2 className='mt-4 text-4xl leading-tight font-light text-gray-900 md:text-5xl'>
                        From inquiry to <span className='font-medium'>delivery</span>,<br />
                        four clear steps.
                    </h2>
                </div>

                {/* Timeline */}
                <div className='relative'>
                    {/* Progress line */}
                    <motion.div
                        className='absolute top-[60px] right-0 left-0 h-px bg-gray-200'
                        style={{ width: '100%' }}>
                        <motion.div
                            className='h-full bg-[#7A8B69]'
                            style={{ width: useTransform(scrollYProgress, [0, 1], ['0%', '100%']) }}
                        />
                    </motion.div>

                    {/* Steps grid */}
                    <div className='grid grid-cols-1 gap-16 md:grid-cols-4'>
                        {steps.map((step, index) => (
                            <motion.div
                                key={step.number}
                                className='group flex flex-col'
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}>
                                {/* Step number with relief/geomorphism effect */}
                                <div className='mb-6 flex items-center'>
                                    <div className='relative'>
                                        {/* Background relief shape */}
                                        <div
                                            className='absolute inset-0 rounded-lg opacity-20 transition-transform duration-500 group-hover:scale-105'
                                            style={{
                                                background:
                                                    'linear-gradient(135deg, #d4c4a8 0%, #e8dcc8 50%, #f5f0e6 100%)',
                                                transform: 'translateY(4px)',
                                                boxShadow:
                                                    'inset 0 -4px 8px rgba(0,0,0,0.1), 0 4px 12px rgba(0,0,0,0.1)'
                                            }}
                                        />
                                        {/* Number with embossed relief effect */}
                                        <span
                                            className='relative z-10 block px-4 py-2 font-sans text-[5rem] leading-none font-light text-transparent transition-all duration-300 group-hover:-translate-y-1 group-hover:scale-110'
                                            style={{
                                                fontFamily: 'system-ui, sans-serif',
                                                background:
                                                    'linear-gradient(180deg, #2a2a2a 0%, #1a1a1a 50%, #0a0a0a 100%)',
                                                WebkitBackgroundClip: 'text',
                                                WebkitTextFillColor: 'transparent',
                                                textShadow: `
                                                    0 1px 0 rgba(255,255,255,0.15),
                                                    0 2px 0 rgba(255,255,255,0.1),
                                                    0 -1px 0 rgba(0,0,0,0.1),
                                                    0 -2px 0 rgba(0,0,0,0.2),
                                                    0 4px 8px rgba(0,0,0,0.15),
                                                    inset 0 2px 4px rgba(255,255,255,0.1),
                                                    inset 0 -2px 4px rgba(0,0,0,0.1)
                                                `,
                                                filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))'
                                            }}>
                                            {step.number}
                                        </span>
                                    </div>
                                </div>

                                {/* Title */}
                                <h3 className='mb-2 text-xl font-medium text-gray-900'>{step.title}</h3>
                                <h3 className='mb-4 text-xl font-light text-gray-900'>{step.subtitle}</h3>

                                {/* Description */}
                                <p className='text-base leading-relaxed font-light text-gray-500'>{step.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* CTA */}
                <div className='mt-24 text-center'>
                    <a
                        href='#contact'
                        className='inline-flex items-center gap-3 rounded-full bg-gray-900 px-10 py-4 text-sm font-medium text-[#FAFAF8] transition-all duration-300 hover:gap-4 hover:bg-[#7A8B69]'>
                        Start Your Shipment
                        <span>→</span>
                    </a>
                </div>
            </div>
        </section>
    );
}
