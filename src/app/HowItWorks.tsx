'use client';

import { useEffect, useRef, useState } from 'react';

import { motion, useScroll, useTransform } from 'framer-motion';

export function HowItWorks() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end']
    });

    const steps = [
        {
            number: '01',
            title: 'Intake',
            description:
                'We document your product specifications, volume requirements, and delivery timeline in comprehensive detail. Every parameter matters.'
        },
        {
            number: '02',
            title: 'Verification',
            description:
                'Every exporter undergoes rigorous capacity assessment. Every buyer requirement is validated for clarity and feasibility. No assumptions.'
        },
        {
            number: '03',
            title: 'Quality',
            description:
                'Samples inspected, specifications aligned, documentation verified against destination requirements. No surprises at shipment.'
        },
        {
            number: '04',
            title: 'Coordination',
            description:
                'Packaging standards confirmed, labeling made compliant, logistics synchronized across continents. Every detail locked before departure.'
        },
        {
            number: '05',
            title: 'Completion',
            description:
                'Parties proceed with contractual clarity and confidence. Deal fully supported, relationship owned entirely by you thereafter.'
        }
    ];

    return (
        <section ref={containerRef} id='how-it-works' className='relative bg-[#FAFAF8]'>
            {/* Header */}
            <div className='mx-auto max-w-7xl px-6 py-24'>
                <div className='mb-16'>
                    <span className='text-sm font-medium tracking-[0.2em] text-[#7A8B69] uppercase'>Our Process</span>
                    <h2 className='mt-4 text-5xl leading-tight font-bold text-gray-900 md:text-6xl'>The Journey</h2>
                    <div className='mt-6 h-px w-16 bg-gray-300' />
                </div>
            </div>

            {/* Timeline sections */}
            <div className='relative'>
                {/* Vertical line */}
                <div className='absolute top-0 bottom-0 left-8 w-px bg-gray-200 md:left-[10%]' />

                {steps.map((step, index) => (
                    <motion.div
                        key={step.number}
                        className={`relative flex min-h-[60vh] items-center ${
                            index % 2 === 0 ? 'bg-[#FAFAF8]' : 'bg-[#F5F5F3]'
                        }`}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true, margin: '-100px' }}>
                        <div className='mx-auto w-full max-w-7xl px-6'>
                            <div className='flex flex-col md:flex-row md:items-center'>
                                {/* Left: Timeline indicator */}
                                <div
                                    className='absolute left-8 flex items-center md:left-[10%]'
                                    style={{ width: 'calc(10% - 32px)' }}>
                                    <div className='h-3 w-3 rounded-full border-2 border-gray-300 bg-white transition-all duration-300' />
                                </div>

                                {/* Content */}
                                <div className='ml-16 md:ml-0 md:w-1/2 md:pl-[calc(10%+32px)]'>
                                    <motion.div
                                        initial={{ opacity: 0, x: 20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.6, delay: 0.1 }}
                                        viewport={{ once: true }}>
                                        {/* Number with relief/geomorphism effect */}
                                        <div className='relative mb-4'>
                                            {/* Background relief shape */}
                                            <div
                                                className='absolute inset-0 rounded-lg opacity-20 transition-transform duration-500'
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
                                                className='relative z-10 block px-4 py-2 font-sans text-6xl leading-none font-light text-transparent transition-all duration-300 group-hover:-translate-y-1 group-hover:scale-110 md:text-8xl'
                                                style={{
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

                                        {/* Line */}
                                        <div className='mb-6 h-px w-12 bg-gray-300 transition-all duration-500' />

                                        {/* Title */}
                                        <h3 className='mb-6 font-sans text-4xl font-normal text-gray-900 md:text-5xl'>
                                            {step.title}
                                        </h3>

                                        {/* Description */}
                                        <p className='max-w-md font-sans text-lg leading-relaxed font-light text-gray-600'>
                                            {step.description}
                                        </p>
                                    </motion.div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
