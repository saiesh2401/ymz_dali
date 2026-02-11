'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { subscribeNewsletter } from '../app/actions';

const initialState = {
    success: false,
    message: '',
};

export default function Footer() {
    const [state, formAction, isPending] = useActionState(subscribeNewsletter, initialState);

    return (
        <footer className="bg-stone-900 text-stone-400 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-4 gap-8 mb-8">
                    <div className="md:col-span-1">
                        <h3 className="text-stone-100 font-serif text-xl mb-4">Yun Meng Ze</h3>
                        <p className="text-sm leading-relaxed">
                            A luxury homestay experience in the heart of Dali.
                            Embrace the slow life where clouds meet the dream.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-stone-100 font-medium mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/" className="hover:text-terracotta-400 transition-colors">Home</Link></li>
                            <li><Link href="/gallery" className="hover:text-terracotta-400 transition-colors">Gallery</Link></li>
                            <li><Link href="/about" className="hover:text-terracotta-400 transition-colors">About Us</Link></li>
                            <li><Link href="/contact" className="hover:text-terracotta-400 transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div className="md:col-span-2">
                        <h4 className="text-stone-100 font-medium mb-4">Join Our Community</h4>
                        <p className="text-sm mb-4">Subscribe for seasonal updates and exclusive offers.</p>
                        <form action={formAction} className="flex flex-col sm:flex-row gap-2">
                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                required
                                className="bg-stone-800 text-stone-200 px-4 py-2 rounded-sm focus:outline-hidden focus:ring-1 focus:ring-terracotta-500 w-full"
                            />
                            <button
                                type="submit"
                                disabled={isPending}
                                className="bg-terracotta-600 text-white px-4 py-2 rounded-sm hover:bg-terracotta-700 transition-colors disabled:opacity-70 whitespace-nowrap"
                            >
                                {isPending ? 'Subscribing...' : 'Subscribe'}
                            </button>
                        </form>
                        {state.message && (
                            <p className={`text-xs mt-2 ${state.success ? 'text-green-400' : 'text-red-400'}`}>
                                {state.message}
                            </p>
                        )}
                    </div>
                </div>

                <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
                    <p>&copy; {new Date().getFullYear()} Yun Meng Ze. All rights reserved.</p>
                    <div className="flex space-x-4 mt-4 md:mt-0">
                        {/* Placeholders for social icons */}
                        <a href="#" className="hover:text-white transition-colors">WeChat</a>
                        <a href="#" className="hover:text-white transition-colors">Instagram</a>
                        <a href="#" className="hover:text-white transition-colors">Xiaohongshu</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
