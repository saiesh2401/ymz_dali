'use client';

import { useActionState } from 'react';
import Navbar from "@/components/Navbar";
import { sendEmail } from "../actions";

const initialState = {
    success: false,
    message: '',
};

export default function ContactPage() {
    const [state, formAction, isPending] = useActionState(sendEmail, initialState);

    return (
        <main className="min-h-screen bg-stone-50">
            <Navbar />

            <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto">
                <div className="grid md:grid-cols-2 gap-16">

                    {/* Contact Info */}
                    <div className="space-y-12">
                        <div>
                            <h1 className="font-serif text-4xl text-stone-900 mb-6">Get in Touch</h1>
                            <p className="text-stone-600 font-light text-lg">
                                We invite you to experience the tranquility of Dali.
                                Whether for a booking inquiry or special request, we are here to assist you.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-start space-x-4">
                                <div className="mt-1 bg-terracotta-100 p-2 rounded-full">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-terracotta-700">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-serif text-lg text-stone-900">Location</h3>
                                    <p className="text-stone-600">Old Town, Dali, Yunnan Province, China</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="mt-1 bg-terracotta-100 p-2 rounded-full">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-terracotta-700">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-serif text-lg text-stone-900">Phone & WeChat</h3>
                                    <p className="text-stone-600">+86 123 4567 8901</p>
                                    <p className="text-stone-600">WeChat ID: YunMengZe_Dali</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white p-8 rounded-lg shadow-sm border border-stone-100">
                        <form action={formAction} className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-stone-700 mb-1">Name</label>
                                <input required name="name" type="text" id="name" className="w-full border-stone-200 rounded-md shadow-sm focus:border-terracotta-500 focus:ring-terracotta-500 px-4 py-2 bg-stone-50" placeholder="Your Name" />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-stone-700 mb-1">Email</label>
                                <input required name="email" type="email" id="email" className="w-full border-stone-200 rounded-md shadow-sm focus:border-terracotta-500 focus:ring-terracotta-500 px-4 py-2 bg-stone-50" placeholder="your@email.com" />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-stone-700 mb-1">Message</label>
                                <textarea required name="message" id="message" rows={4} className="w-full border-stone-200 rounded-md shadow-sm focus:border-terracotta-500 focus:ring-terracotta-500 px-4 py-2 bg-stone-50" placeholder="How can we help you?"></textarea>
                            </div>

                            <button type="submit" disabled={isPending} className="w-full bg-stone-800 text-white font-medium py-3 rounded-md hover:bg-stone-900 transition-colors disabled:opacity-70 disabled:cursor-not-allowed">
                                {isPending ? 'Sending...' : 'Send Message'}
                            </button>

                            {state.message && (
                                <p className={`text-center text-sm ${state.success ? 'text-green-600' : 'text-red-500'}`}>
                                    {state.message}
                                </p>
                            )}
                        </form>
                    </div>

                </div>
            </div>
        </main>
    );
}
