import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Hero Section */}
      <section className="relative overflow-hidden">

        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-cyan-500/10 to-purple-600/20 blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-6 py-28">

          <div className="text-center">

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl mb-8">
              🚀 AI Powered Real Estate Platform
            </div>

            <h1 className="text-6xl md:text-7xl font-bold leading-tight mb-8">

              Find Properties
              <br />

              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Using AI
              </span>

            </h1>

            <p className="text-xl text-slate-400 max-w-3xl mx-auto mb-12">
              Search properties, talk naturally with an AI consultant,
              receive personalized recommendations, schedule visits,
              and manage leads through a powerful CRM.
            </p>

            <div className="flex flex-wrap justify-center gap-4">

              <Link href="/properties">
                <button className="px-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 transition font-semibold">
                  🏠 Explore Properties
                </button>
              </Link>

              <Link href="/assistant">
                <button className="px-8 py-4 rounded-2xl border border-white/20 bg-white/5 hover:bg-white/10 transition font-semibold">
                  🎤 Try Voice Assistant
                </button>
              </Link>

            </div>

          </div>

        </div>

      </section>
      <section className="max-w-6xl mx-auto px-6 py-20">

  <div className="text-center mb-12">

    <h2 className="text-4xl font-bold mb-4">
      Talk Naturally With AI
    </h2>

    <p className="text-slate-400">
      Your personal AI real estate consultant
    </p>

  </div>

  <div className="max-w-4xl mx-auto space-y-6">

    <div className="flex justify-end">
      <div className="bg-blue-600 rounded-3xl p-5 max-w-md">
        I need a 3 BHK villa in Hyderabad under 2 Crores.
      </div>
    </div>

    <div className="flex justify-start">
      <div className="bg-white/5 border border-white/10 rounded-3xl p-5 max-w-lg">
        🏠 I found several villas matching your requirements.
        Would you prefer a gated community or an independent villa?
      </div>
    </div>

    <div className="flex justify-end">
      <div className="bg-blue-600 rounded-3xl p-5 max-w-md">
        Gated community near Kompally.
      </div>
    </div>

    <div className="flex justify-start">
      <div className="bg-white/5 border border-white/10 rounded-3xl p-5 max-w-lg">
        Perfect. Based on your budget and location,
        I found 5 premium properties and can schedule
        a visit for you.
      </div>
    </div>

  </div>

</section>
      {/* Features */}

      <section className="max-w-7xl mx-auto px-6 py-24">

        <div className="text-center mb-16">

          <h2 className="text-4xl font-bold mb-4">
            Everything You Need
          </h2>

          <p className="text-slate-400">
            Real Estate + AI + Voice + CRM
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8">
            <div className="text-5xl mb-4">🏠</div>

            <h3 className="text-2xl font-bold mb-3">
              Smart Property Search
            </h3>

            <p className="text-slate-400">
              Discover properties using location,
              budget, BHK and AI-powered filtering.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8">
            <div className="text-5xl mb-4">🤖</div>

            <h3 className="text-2xl font-bold mb-3">
              AI Consultant
            </h3>

            <p className="text-slate-400">
              Chat naturally with an AI that
              understands your real estate needs.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8">
            <div className="text-5xl mb-4">🎤</div>

            <h3 className="text-2xl font-bold mb-3">
              Voice Assistant
            </h3>

            <p className="text-slate-400">
              Talk instead of typing.
              AI responds with natural speech.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8">
            <div className="text-5xl mb-4">🧠</div>

            <h3 className="text-2xl font-bold mb-3">
              Personalized Memory
            </h3>

            <p className="text-slate-400">
              Remembers preferences,
              conversations and recommendations.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8">
            <div className="text-5xl mb-4">📞</div>

            <h3 className="text-2xl font-bold mb-3">
              AI Calling Agent
            </h3>

            <p className="text-slate-400">
              Automated lead qualification
              and intelligent phone conversations.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8">
            <div className="text-5xl mb-4">📊</div>

            <h3 className="text-2xl font-bold mb-3">
              CRM Dashboard
            </h3>

            <p className="text-slate-400">
              Manage leads, visits,
              customers and analytics.
            </p>
          </div>

        </div>

      </section>
      {/* Featured Properties */}

<section className="max-w-7xl mx-auto px-6 py-24">

  <div className="text-center mb-16">

    <h2 className="text-4xl font-bold mb-4">
      Featured Properties
    </h2>

    <p className="text-slate-400">
      AI Recommended Properties
    </p>

  </div>

  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

    <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:scale-105 transition duration-300">

      <img
        src="https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1000"
        alt="Villa"
        className="w-full h-56 object-cover"
      />

      <div className="p-6">

        <h3 className="text-2xl font-bold mb-2">
          Luxury Villa
        </h3>

        <p className="text-slate-400 mb-2">
          📍 Kompally
        </p>

        <p className="text-blue-400 font-bold">
          ₹2.2 Cr
        </p>

      </div>

    </div>

    <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:scale-105 transition duration-300">

      <img
        src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1000"
        alt="Apartment"
        className="w-full h-56 object-cover"
      />

      <div className="p-6">

        <h3 className="text-2xl font-bold mb-2">
          Premium Apartment
        </h3>

        <p className="text-slate-400 mb-2">
          📍 Gachibowli
        </p>

        <p className="text-blue-400 font-bold">
          ₹1.3 Cr
        </p>

      </div>

    </div>

    <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:scale-105 transition duration-300">

      <img
        src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000"
        alt="Home"
        className="w-full h-56 object-cover"
      />

      <div className="p-6">

        <h3 className="text-2xl font-bold mb-2">
          Smart Family Home
        </h3>

        <p className="text-slate-400 mb-2">
          📍 Alwal
        </p>

        <p className="text-blue-400 font-bold">
          ₹95 Lakhs
        </p>

      </div>

    </div>

  </div>

</section>
      {/* How It Works */}

      <section className="max-w-7xl mx-auto px-6 py-24">

        <h2 className="text-4xl font-bold text-center mb-16">
          How It Works
        </h2>

        <div className="grid md:grid-cols-5 gap-8 text-center">

          <div>
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="font-semibold">
              Search
            </h3>
          </div>

          <div>
            <div className="text-5xl mb-4">🤖</div>
            <h3 className="font-semibold">
              Talk To AI
            </h3>
          </div>

          <div>
            <div className="text-5xl mb-4">🏠</div>
            <h3 className="font-semibold">
              Get Recommendations
            </h3>
          </div>

          <div>
            <div className="text-5xl mb-4">📅</div>
            <h3 className="font-semibold">
              Schedule Visit
            </h3>
          </div>

          <div>
            <div className="text-5xl mb-4">🎉</div>
            <h3 className="font-semibold">
              Find Your Home
            </h3>
          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="py-24">

        <div className="max-w-4xl mx-auto text-center">

          <h2 className="text-5xl font-bold mb-6">
            Ready To Find Your Dream Property?
          </h2>

          <p className="text-slate-400 mb-10">
            Experience AI-powered real estate
            search and voice assistance.
          </p>

          <Link href="/properties">
            <button className="px-10 py-5 rounded-2xl bg-blue-600 hover:bg-blue-700 transition font-semibold text-lg">
              Get Started
            </button>
          </Link>

        </div>

      </section>

    </div>
  );
}