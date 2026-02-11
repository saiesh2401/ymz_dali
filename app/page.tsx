import Image from "next/image";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <div className="relative h-screen w-full overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/06c60afb808eef87025b0e0225a9cc1c.JPG" // Using one of the provided high-quality images
            alt="Yun Meng Ze Courtyard"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/30" /> {/* Overlay for text readability */}
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
          <h1 className="font-serif text-5xl md:text-7xl mb-6 animate-fade-in text-white">
            Yun Meng Ze
          </h1>
          <p className="text-lg md:text-xl font-light tracking-wider max-w-2xl mb-8 animate-fade-in [animation-delay:200ms]">
            A sanctuary of peace in the heart of Dali. Where clouds meet the dream.
          </p>
          <button className="border border-white hover:bg-white hover:text-stone-900 text-stone-50 px-8 py-3 transition-all duration-300 animate-fade-in [animation-delay:400ms] cursor-pointer">
            Explore Our Story
          </button>
        </div>
      </div>

      {/* Intro Section */}
      <section className="py-20 px-4 max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl mb-6 text-stone-800">Experience Timeless Elegance</h2>
        <p className="text-stone-600 max-w-3xl mx-auto leading-relaxed">
          Nestled in the ancient landscapes of Yunnan, Yun Meng Ze offers a retreat from the ordinary.
          Immerse yourself in architecture that whispers stories of the past, while enjoying modern comforts
          designed for your tranquility.
        </p>
      </section>
    </main>
  );
}
