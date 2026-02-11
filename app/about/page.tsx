import Image from "next/image";
import Navbar from "@/components/Navbar";

export const metadata = {
    title: 'About Us | Yun Meng Ze',
    description: 'Learn about the history and philosophy of Yun Meng Ze homestay.',
};

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-stone-50">
            <Navbar />

            {/* Header */}
            <div className="relative h-[60vh] w-full overflow-hidden">
                <Image
                    src="/images/7c4f844303630d5388533f5597ea92ed.JPG"
                    alt="Yun Meng Ze Detail"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <h1 className="text-white font-serif text-5xl md:text-6xl tracking-wide">Our Story</h1>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-6 py-24 space-y-24">
                {/* Section 1 */}
                <section className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h2 className="font-serif text-3xl text-stone-900">Between Clouds and Dreams</h2>
                        <p className="text-stone-600 leading-relaxed font-light">
                            Yun Meng Ze was born from a desire to create a sanctuary where time slows down.
                            Inspired by the ancient poetry of the region, our homestay reflects the harmony
                            between the misty Cangshan mountains and the serene Erhai Lake.
                        </p>
                    </div>
                    <div className="relative h-80 w-full rounded-lg overflow-hidden shadow-xl">
                        <Image
                            src="/images/IMG_8955.JPG"
                            alt="Peaceful Courtyard"
                            fill
                            className="object-cover hover:scale-105 transition-transform duration-700"
                        />
                    </div>
                </section>

                {/* Section 2 (Reversed) */}
                <section className="grid md:grid-cols-2 gap-12 items-center md:flex-row-reverse">
                    <div className="relative h-80 w-full rounded-lg overflow-hidden shadow-xl md:order-2">
                        <Image
                            src="/images/IMG_8892.PNG"
                            alt="Tea Ceremony"
                            fill
                            className="object-cover hover:scale-105 transition-transform duration-700"
                        />
                    </div>
                    <div className="space-y-6 md:order-1">
                        <h2 className="font-serif text-3xl text-stone-900">Architecture of Silence</h2>
                        <p className="text-stone-600 leading-relaxed font-light">
                            We preserved the traditional Bai architectural style while infusing modern
                            minimalism. Every stone, every beam tells a story of craftsmanship.
                            The interplay of light and shadow in our courtyards invites deep contemplation.
                        </p>
                    </div>
                </section>
            </div>
        </main>
    );
}
