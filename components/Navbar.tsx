import Link from 'next/link';

export default function Navbar() {
    return (
        <nav className="fixed w-full z-50 bg-stone-50/80 backdrop-blur-md border-b border-stone-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <div className="flex-shrink-0">
                        <Link href="/" className="font-serif text-2xl text-stone-900 tracking-wide">
                            Yun Meng Ze
                        </Link>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            <Link href="/" className="text-stone-600 hover:text-stone-900 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200">
                                Home
                            </Link>
                            <Link href="/gallery" className="text-stone-600 hover:text-stone-900 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200">
                                Gallery
                            </Link>
                            <Link href="/about" className="text-stone-600 hover:text-stone-900 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200">
                                About
                            </Link>
                            <Link href="/contact" className="text-stone-600 hover:text-stone-900 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200">
                                Contact
                            </Link>
                            <Link href="/contact" className="bg-terracotta-600 text-white hover:bg-terracotta-700 px-4 py-2 rounded-sm text-sm font-medium transition-colors duration-200">
                                Book Now
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}
