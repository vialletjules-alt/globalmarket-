// app/(auth)/login/page.tsx
'use client';

import { useState } from 'react';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { createClient } from '@/lib/supabase/client';

import { ArrowRight, Eye, EyeOff, Lock, Mail } from 'lucide-react';

// app/(auth)/login/page.tsx

// app/(auth)/login/page.tsx

export default function LoginPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const supabase = createClient();
            const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
                email: formData.email,
                password: formData.password
            });

            if (authError) throw authError;

            const { data: profile, error: profileError } = await supabase
                .from('profiles')
                .select('role, status')
                .eq('id', authData.user.id)
                .single();

            if (profileError) throw profileError;

            if (profile.status !== 'verified') {
                throw new Error('Your account is pending admin verification. Please wait for approval.');
            }

            if (profile.role === 'importer') {
                router.push('/dashboard/importer');
            } else if (profile.role === 'exporter') {
                router.push('/dashboard/exporter');
            } else {
                throw new Error('User role not found');
            }
        } catch (err: any) {
            setError(err.message || 'Invalid email or password. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className='min-h-screen bg-[#FAFAF8] pt-14'>
            <div className='container mx-auto px-4 py-12'>
                {/* Header */}
                <div className='mx-auto mb-12 max-w-md text-center'>
                    <p
                        className='mb-4 text-xs tracking-[0.3em] text-[#999] uppercase'
                        style={{ fontFamily: 'Neue Haas Grotesk Display Pro, Inter, sans-serif' }}>
                        Sign In
                    </p>
                    <h1
                        className='mb-4 text-4xl font-light text-[#1a1a1a]'
                        style={{ fontFamily: 'Neue Haas Grotesk Display Pro, Inter, sans-serif' }}>
                        Welcome Back to <span className='font-semibold'>AGROSPACE</span>
                    </h1>
                    <p className='text-base text-[#666]'>
                        Access your account to manage your agricultural trade activities
                    </p>
                </div>

                <div className='mx-auto max-w-md'>
                    {/* Login Form */}
                    <form onSubmit={handleSubmit} className='border border-gray-200 bg-white p-8'>
                        <h2
                            className='mb-2 text-xl font-normal text-[#1a1a1a]'
                            style={{ fontFamily: 'Neue Haas Grotesk Display Pro, Inter, sans-serif' }}>
                            Account Login
                        </h2>
                        <p className='mb-6 text-sm text-[#666]'>Enter your credentials to continue</p>

                        {error && <div className='mb-6 rounded-lg bg-red-50 p-4 text-sm text-red-600'>{error}</div>}

                        <div className='space-y-6'>
                            {/* Email Field */}
                            <div className='space-y-2'>
                                <label
                                    className='text-sm font-medium text-[#1a1a1a]'
                                    style={{ fontFamily: 'Neue Haas Grotesk Display Pro, Inter, sans-serif' }}>
                                    Company Email Address
                                </label>
                                <div className='relative'>
                                    <Mail className='absolute top-3.5 left-4 h-5 w-5 text-gray-400' />
                                    <input
                                        type='email'
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className='w-full rounded-lg border border-gray-300 py-3 pr-4 pl-12 text-[#1a1a1a] focus:border-[#7A8B69] focus:ring-2 focus:ring-[#7A8B69]/20 focus:outline-none'
                                        placeholder='your@companyemail.com'
                                        required
                                        disabled={loading}
                                    />
                                </div>
                            </div>

                            {/* Password Field */}
                            <div className='space-y-2'>
                                <div className='flex items-center justify-between'>
                                    <label
                                        className='text-sm font-medium text-[#1a1a1a]'
                                        style={{ fontFamily: 'Neue Haas Grotesk Display Pro, Inter, sans-serif' }}>
                                        Password
                                    </label>
                                    <a href='/forgot-password' className='text-sm text-[#7A8B69] hover:underline'>
                                        Forgot password?
                                    </a>
                                </div>
                                <div className='relative'>
                                    <Lock className='absolute top-3.5 left-4 h-5 w-5 text-gray-400' />
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        className='w-full rounded-lg border border-gray-300 py-3 pr-12 pl-12 text-[#1a1a1a] focus:border-[#7A8B69] focus:ring-2 focus:ring-[#7A8B69]/20 focus:outline-none'
                                        placeholder='Enter your password'
                                        required
                                        disabled={loading}
                                    />
                                    <button
                                        type='button'
                                        onClick={() => setShowPassword(!showPassword)}
                                        className='absolute top-3.5 right-4 text-gray-400 hover:text-gray-600'>
                                        {showPassword ? <EyeOff className='h-5 w-5' /> : <Eye className='h-5 w-5' />}
                                    </button>
                                </div>
                            </div>

                            {/* Remember Me */}
                            <div className='flex items-center gap-2'>
                                <input
                                    type='checkbox'
                                    id='remember'
                                    className='h-4 w-4 rounded border-gray-300 text-[#7A8B69] focus:ring-[#7A8B69]'
                                />
                                <label htmlFor='remember' className='text-sm text-[#666]'>
                                    Remember me on this device
                                </label>
                            </div>

                            {/* Submit Button */}
                            <button
                                type='submit'
                                disabled={loading}
                                className='w-full rounded-lg bg-[#1a1a1a] px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-[#333] disabled:opacity-50'
                                style={{ fontFamily: 'Neue Haas Grotesk Display Pro, Inter, sans-serif' }}>
                                {loading ? (
                                    <span className='flex items-center justify-center gap-2'>
                                        <div className='h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent'></div>
                                        Signing in...
                                    </span>
                                ) : (
                                    <span className='flex items-center justify-center gap-2'>
                                        Sign In
                                        <ArrowRight className='h-4 w-4' />
                                    </span>
                                )}
                            </button>
                        </div>
                    </form>

                    {/* Divider */}
                    <div className='mt-6 text-center'>
                        <p className='text-sm text-[#666]'>
                            Don't have an account?{' '}
                            <Link href='/signup' className='font-medium text-[#7A8B69] hover:underline'>
                                Create one now
                            </Link>
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className='mt-8 border border-gray-200 bg-white p-6'>
                        <h3
                            className='mb-4 text-base font-medium text-[#1a1a1a]'
                            style={{ fontFamily: 'Neue Haas Grotesk Display Pro, Inter, sans-serif' }}>
                            Need an Account?
                        </h3>
                        <div className='space-y-4'>
                            <div className='flex items-center justify-between rounded-lg bg-[#F5F5F3] p-4'>
                                <div className='flex items-center gap-3'>
                                    <div className='rounded-lg bg-[#1a1a1a]/10 p-2'>
                                        <Lock className='h-5 w-5 text-[#1a1a1a]' />
                                    </div>
                                    <div>
                                        <h4
                                            className='font-medium text-[#1a1a1a]'
                                            style={{ fontFamily: 'Neue Haas Grotesk Display Pro, Inter, sans-serif' }}>
                                            I am an Exporter
                                        </h4>
                                        <p className='text-sm text-[#666]'>Sell agricultural products globally</p>
                                    </div>
                                </div>
                                <Link
                                    href='/signup/exporter'
                                    className='rounded-lg bg-[#1a1a1a] px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:bg-[#333]'>
                                    Sign Up
                                </Link>
                            </div>

                            <div className='flex items-center justify-between rounded-lg bg-[#F5F5F3] p-4'>
                                <div className='flex items-center gap-3'>
                                    <div className='rounded-lg bg-[#1a1a1a]/10 p-2'>
                                        <Lock className='h-5 w-5 text-[#1a1a1a]' />
                                    </div>
                                    <div>
                                        <h4
                                            className='font-medium text-[#1a1a1a]'
                                            style={{ fontFamily: 'Neue Haas Grotesk Display Pro, Inter, sans-serif' }}>
                                            I am an Importer
                                        </h4>
                                        <p className='text-sm text-[#666]'>Source quality products worldwide</p>
                                    </div>
                                </div>
                                <Link
                                    href='/signup/importer'
                                    className='rounded-lg bg-[#1a1a1a] px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:bg-[#333]'>
                                    Sign Up
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Security Note */}
                    <div className='mt-6 rounded-lg bg-[#F5F5F3] p-4 text-center'>
                        <p className='text-xs text-[#666]'>Your data is protected with 256-bit SSL encryption</p>
                    </div>
                </div>
            </div>
        </main>
    );
}
