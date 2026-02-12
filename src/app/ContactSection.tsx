'use client';

import { useEffect, useRef, useState } from 'react';

export function ContactSection() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        company: '',
        message: ''
    });
    const [isVisible, setIsVisible] = useState(false);
    const formRef = useRef<HTMLFormElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsVisible(true);
                    }
                });
            },
            { threshold: 0.1 }
        );

        if (formRef.current) {
            observer.observe(formRef.current);
        }

        return () => observer.disconnect();
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        alert("Message sent! We'll contact you soon.");
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <section id='contact' className='bg-white py-16'>
            <div className='container mx-auto px-4'>
                <div className='mx-auto max-w-2xl'>
                    <div className='mb-12 text-center'>
                        <h2 className='mb-4 text-4xl font-light text-[#1a1a1a]'>Send Us a Message</h2>
                        <p className='text-xl font-light text-[#666]'>
                            Ready to source premium Ethiopian agricultural products? Get in touch.
                        </p>
                    </div>

                    <form
                        ref={formRef}
                        onSubmit={handleSubmit}
                        className={`rounded-2xl border border-gray-200 bg-[#FAFAF8] p-8 shadow-sm transition-all duration-500 ease-out ${
                            isVisible ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-8 scale-95 opacity-0'
                        }`}>
                        <div className='mb-6 grid grid-cols-1 gap-6 md:grid-cols-2'>
                            <div
                                className={`transition-all delay-75 duration-500 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'}`}>
                                <label className='mb-2 block text-sm font-light text-[#1a1a1a]'>Full Name *</label>
                                <input
                                    type='text'
                                    name='name'
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className='w-full border-b border-gray-300 bg-transparent px-0 py-3 text-[#1a1a1a] transition-colors outline-none focus:border-[#1a1a1a]'
                                    placeholder='John Smith'
                                />
                            </div>

                            <div
                                className={`transition-all delay-100 duration-500 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'}`}>
                                <label className='mb-2 block text-sm font-light text-[#1a1a1a]'>Email Address *</label>
                                <input
                                    type='email'
                                    name='email'
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className='w-full border-b border-gray-300 bg-transparent px-0 py-3 text-[#1a1a1a] transition-colors outline-none focus:border-[#1a1a1a]'
                                    placeholder='john@company.com'
                                />
                            </div>

                            <div
                                className={`transition-all delay-150 duration-500 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'}`}>
                                <label className='mb-2 block text-sm font-light text-[#1a1a1a]'>Phone Number</label>
                                <input
                                    type='tel'
                                    name='phone'
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className='w-full border-b border-gray-300 bg-transparent px-0 py-3 text-[#1a1a1a] transition-colors outline-none focus:border-[#1a1a1a]'
                                    placeholder='+1 (555) 123-4567'
                                />
                            </div>

                            <div
                                className={`transition-all delay-200 duration-500 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'}`}>
                                <label className='mb-2 block text-sm font-light text-[#1a1a1a]'>Company Name</label>
                                <input
                                    type='text'
                                    name='company'
                                    value={formData.company}
                                    onChange={handleChange}
                                    className='w-full border-b border-gray-300 bg-transparent px-0 py-3 text-[#1a1a1a] transition-colors outline-none focus:border-[#1a1a1a]'
                                    placeholder='Company Ltd.'
                                />
                            </div>
                        </div>

                        <div
                            className={`mb-8 transition-all delay-300 duration-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
                            <label className='mb-2 block text-sm font-light text-[#1a1a1a]'>Message *</label>
                            <textarea
                                name='message'
                                value={formData.message}
                                onChange={handleChange}
                                required
                                rows={5}
                                className='w-full resize-none border-b border-gray-300 bg-transparent px-0 py-3 text-[#1a1a1a] transition-colors outline-none focus:border-[#1a1a1a]'
                                placeholder='Tell us about your product needs, specifications, and timeline...'
                            />
                        </div>

                        <button
                            type='submit'
                            className={`w-full rounded-lg bg-[#1a1a1a] px-8 py-4 text-sm font-medium tracking-widest text-white transition-all hover:bg-[#7A8B69] ${
                                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                            }`}
                            style={{ transitionDelay: '400ms' }}>
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}
