// src/app/who-we-are.tsx
export function WhoWeAre() {
    return (
        <section className='bg-white py-16'>
            <div className='container mx-auto px-4'>
                {/* Header */}
                <div className='mb-12 text-center'>
                    <h2 className='mb-4 text-4xl font-bold text-gray-900'>Who We Are</h2>
                    <p className='mx-auto max-w-3xl text-xl text-gray-600'>
                        Your trusted partner in Ethiopian agricultural exports
                    </p>
                </div>

                {/* Mission & Vision Cards */}
                <div className='grid grid-cols-1 gap-8 lg:grid-cols-2'>
                    {/* Mission */}
                    <div className='rounded-2xl border border-gray-100 bg-white p-8 shadow-[0_2px_8px_rgba(0,0,0,0.04)]'>
                        <h3 className='mb-4 text-2xl font-bold text-gray-900'>Our Mission</h3>
                        <p className='text-lg text-gray-700'>
                            To bridge the gap between Ethiopia's rich agricultural heritage and global markets, ensuring
                            fair trade for farmers while delivering exceptional quality to buyers worldwide.
                        </p>
                    </div>

                    {/* Vision */}
                    <div className='rounded-2xl border border-gray-100 bg-white p-8 shadow-[0_2px_8px_rgba(0,0,0,0.04)]'>
                        <h3 className='mb-4 text-2xl font-bold text-gray-900'>Our Vision</h3>
                        <p className='text-lg text-gray-700'>
                            To become Africa's most trusted agricultural export platform, transforming how the world
                            sources premium Ethiopian commodities with transparency and integrity.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
