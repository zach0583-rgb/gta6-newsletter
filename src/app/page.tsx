import Image from "next/image";
import NewsletterForm from "@/components/NewsletterForm";
import { Calendar, MapPin, Users, Tv } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center p-6 text-center">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero.jpg"
            alt="Neon Sunset City"
            fill
            className="object-cover object-center opacity-40"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto space-y-8 mt-20">
          <div className="inline-block px-4 py-1.5 rounded-full border border-pink-500/30 bg-pink-500/10 text-pink-300 text-sm font-medium tracking-wide mb-4">
            THE WAIT IS ALMOST OVER
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 uppercase">
            Grand Theft Auto VI
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto font-light">
            Welcome to Leonida. The biggest, most immersive evolution of the Grand Theft Auto universe yet.
          </p>

          <NewsletterForm />
          <p className="text-xs text-slate-500 mt-4">
            Join 100,000+ fans. No spam, just pure Vice City vibes and updates.
          </p>
        </div>
      </section>

      {/* Info Grid Section */}
      <section className="relative z-10 py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Feature 1 */}
          <div className="bg-slate-900/50 backdrop-blur-md p-8 rounded-3xl border border-slate-800 hover:border-pink-500/50 transition-colors group">
            <div className="w-14 h-14 bg-pink-500/10 rounded-2xl flex items-center justify-center text-pink-500 mb-6 group-hover:scale-110 transition-transform">
              <MapPin size={28} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Welcome to Leonida</h3>
            <p className="text-slate-400">
              Explore the neon-soaked streets of Vice City and beyond in the largest, most immersive map Rockstar has ever created.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-slate-900/50 backdrop-blur-md p-8 rounded-3xl border border-slate-800 hover:border-purple-500/50 transition-colors group">
            <div className="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center text-purple-500 mb-6 group-hover:scale-110 transition-transform">
              <Users size={28} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Lucia & Jason</h3>
            <p className="text-slate-400">
              Experience the story through our first female protagonist and her partner in crime, navigating a modern Bonnie & Clyde narrative.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-slate-900/50 backdrop-blur-md p-8 rounded-3xl border border-slate-800 hover:border-indigo-500/50 transition-colors group">
            <div className="w-14 h-14 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-indigo-500 mb-6 group-hover:scale-110 transition-transform">
              <Calendar size={28} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Coming 2025</h3>
            <p className="text-slate-400">
              Officially slated for release in 2025 on PlayStation 5 and Xbox Series X|S. PC release timeline to be announced.
            </p>
          </div>

          {/* Feature 4 */}
          <div className="bg-slate-900/50 backdrop-blur-md p-8 rounded-3xl border border-slate-800 hover:border-blue-500/50 transition-colors group">
            <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500 mb-6 group-hover:scale-110 transition-transform">
              <Tv size={28} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Trailer 1</h3>
            <p className="text-slate-400">
              Breaking records with over 200M views. Stay subscribed to get instantly notified when Trailer 2 drops.
            </p>
          </div>

        </div>
      </section>

      {/* Visual Content Section */}
      <section className="py-24 px-6 bg-slate-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1 space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold">
                The Next Generation of Open World
              </h2>
              <p className="text-xl text-slate-400 leading-relaxed">
                From the bustling beaches to the murky swamps, the state of Leonida is teeming with life. Advanced AI, incredibly realistic physics, and a deeply satirical take on modern society await.
              </p>
              <ul className="space-y-4 text-slate-300">
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-pink-500" />
                  Highly detailed vehicle interiors and customization
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-purple-500" />
                  Dynamic social media system reflecting your actions
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-indigo-500" />
                  Dense, populated environments with distinct subcultures
                </li>
              </ul>
            </div>
            <div className="flex-1 w-full relative">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl shadow-pink-500/10">
                <Image 
                  src="/car.jpg" 
                  alt="GTA Action Scene" 
                  fill 
                  className="object-cover"
                />
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-pink-500/20 rounded-full blur-3xl -z-10" />
              <div className="absolute -top-6 -right-6 w-48 h-48 bg-indigo-500/20 rounded-full blur-3xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="relative py-32 px-6 text-center border-t border-slate-800">
        <div className="absolute inset-0 z-0">
          <Image
            src="/beach.jpg"
            alt="Vice City Beach"
            fill
            className="object-cover opacity-10"
          />
          <div className="absolute inset-0 bg-slate-950/80" />
        </div>
        
        <div className="relative z-10 max-w-2xl mx-auto space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-purple-500">
            Don't Miss Trailer 2
          </h2>
          <p className="text-lg text-slate-300">
            Rumors say it's dropping soon. Get the exact second it releases sent straight to your inbox, along with deep-dive analysis.
          </p>
          <NewsletterForm />
        </div>
      </section>

      {/* Real Footer */}
      <footer className="py-8 px-6 text-center text-slate-600 text-sm border-t border-slate-900 bg-slate-950">
        <p>
          Not affiliated with Rockstar Games. This is a fan-made newsletter for GTA enthusiasts.
        </p>
        <p className="mt-2">
          &copy; {new Date().getFullYear()} GTA VI Updates. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
