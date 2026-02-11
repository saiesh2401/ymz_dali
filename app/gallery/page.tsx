import fs from 'fs';
import path from 'path';
import Navbar from '@/components/Navbar';
import GalleryGrid from '@/components/GalleryGrid';

export const metadata = {
    title: 'Gallery | Yun Meng Ze',
    description: 'Explore the visual stories of Yun Meng Ze homestay.',
};

export default function GalleryPage() {
    const imageDirectory = path.join(process.cwd(), 'public/images');
    const filenames = fs.readdirSync(imageDirectory);

    // Filter for valid image files and exclude HEIC for now as they require processing
    const images = filenames
        .filter(file => /\.(jpg|jpeg|png|webp)$/i.test(file))
        .map(file => `/images/${file}`);

    return (
        <main className="min-h-screen bg-stone-50">
            <Navbar />

            <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto">
                <div className="text-center mb-16 space-y-4">
                    <h1 className="font-serif text-4xl md:text-5xl text-stone-900">
                        Moments of Serenity
                    </h1>
                    <p className="text-stone-500 max-w-2xl mx-auto font-light">
                        A visual journey through the seasons, architecture, and life at Yun Meng Ze.
                    </p>
                </div>

                <GalleryGrid images={images} />
            </div>
        </main>
    );
}
