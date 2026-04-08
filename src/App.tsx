import { motion } from "motion/react";
import { MessageCircle, Layout, Zap, Smartphone } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen selection:bg-olive selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Templates />
        <WhatsAppCTA />
      </main>
      <Footer />
    </div>
  );
}

function Templates() {
  const templates = [
    { name: "Artisan Jewelry", image: "https://picsum.photos/seed/jewelry/600/800" },
    { name: "Organic Argan", image: "https://picsum.photos/seed/argan/600/800" },
    { name: "Modern Caftan", image: "https://picsum.photos/seed/caftan/600/800" },
    { name: "Marrakech Tours", image: "https://picsum.photos/seed/tours/600/800" },
  ];

  return (
    <section id="templates" className="py-24 px-6 bg-warm-bg">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-light mb-6">Start with a <span className="italic text-olive">Proven Template</span></h2>
            <p className="text-ink/60">Choose from our collection of high-converting templates tailored for the Moroccan market.</p>
          </div>
          <button className="text-olive font-bold uppercase tracking-widest text-sm border-b-2 border-olive pb-1 hover:opacity-70 transition-opacity">
            View All Templates
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
          {templates.map((t, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[3/4] rounded-2xl overflow-hidden mb-4 relative">
                <img 
                  src={t.image} 
                  alt={t.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-ink/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="bg-white text-olive px-6 py-2 rounded-full text-sm font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    Preview
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-serif">{t.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-warm-bg/80 backdrop-blur-md border-b border-ink/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-olive rounded-full flex items-center justify-center text-white font-serif italic text-xl">S</div>
          <span className="font-serif text-2xl font-semibold tracking-tight">Sectionly</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest text-ink/60">
          <a href="#features" className="hover:text-olive transition-colors">Features</a>
          <a href="#about" className="hover:text-olive transition-colors">About</a>
          <a href="#pricing" className="hover:text-olive transition-colors">Pricing</a>
        </div>
        <button className="bg-olive text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-olive/90 transition-all shadow-lg shadow-olive/20">
          Get Started
        </button>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="pt-40 pb-20 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-template-columns-[1.2fr_1fr] gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-olive/10 text-olive text-xs font-bold uppercase tracking-widest mb-6">
            <Zap size={14} />
            Built for Moroccan Entrepreneurs
          </div>
          <h1 className="text-6xl md:text-8xl font-light leading-[0.9] mb-8 tracking-tight">
            Build Sales Pages <br />
            <span className="italic font-normal text-olive">That Convert.</span>
          </h1>
          <p className="text-xl text-ink/60 max-w-xl mb-10 leading-relaxed">
            The first premium page builder optimized for the Moroccan market. 
            Seamless WhatsApp integration, ultra-fast loading, and artisanal design.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-olive text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-olive/90 transition-all shadow-xl shadow-olive/20 flex items-center gap-2">
              Start Building Free
            </button>
            <button className="px-8 py-4 rounded-full text-lg font-medium border border-ink/10 hover:bg-ink/5 transition-all">
              View Templates
            </button>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="aspect-[4/5] bg-paper rounded-[2rem] shadow-2xl overflow-hidden border border-ink/5 relative z-10">
            <img 
              src="https://picsum.photos/seed/morocco/800/1000" 
              alt="App Preview" 
              className="w-full h-full object-cover opacity-90"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 p-6 bg-paper/90 backdrop-blur-md rounded-2xl border border-white/20">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center text-white">
                  <MessageCircle size={24} />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-ink/40">Direct to</div>
                  <div className="font-serif text-xl">WhatsApp Checkout</div>
                </div>
              </div>
              <div className="h-2 bg-ink/5 rounded-full overflow-hidden">
                <div className="h-full bg-olive w-3/4" />
              </div>
            </div>
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-olive/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-olive/5 rounded-full blur-3xl" />
        </motion.div>
      </div>
    </section>
  );
}

function Features() {
  const features = [
    {
      icon: <MessageCircle className="text-olive" />,
      title: "WhatsApp First",
      description: "Optimized checkout flows that lead directly to WhatsApp conversations, where Moroccan business happens."
    },
    {
      icon: <Smartphone className="text-olive" />,
      title: "Mobile Perfection",
      description: "90% of your traffic is mobile. We ensure your pages look stunning and load instantly on any device."
    },
    {
      icon: <Layout className="text-olive" />,
      title: "Artisan Templates",
      description: "Beautiful, high-converting templates designed specifically for the Moroccan aesthetic and consumer behavior."
    }
  ];

  return (
    <section id="features" className="py-24 bg-paper">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-light mb-6">Designed for the <span className="italic text-olive">Modern Artisan</span></h2>
          <p className="text-ink/60">Everything you need to scale your business in Morocco, from landing pages to customer management.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-12">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="p-8 rounded-3xl border border-ink/5 hover:border-olive/20 transition-all group"
            >
              <div className="w-14 h-14 rounded-2xl bg-olive/5 flex items-center justify-center mb-6 group-hover:bg-olive/10 transition-colors">
                {f.icon}
              </div>
              <h3 className="text-2xl font-serif mb-4">{f.title}</h3>
              <p className="text-ink/60 leading-relaxed">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhatsAppCTA() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto bg-olive rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-4xl md:text-6xl font-serif mb-8">Ready to grow your business?</h2>
          <p className="text-white/70 text-lg mb-10 max-w-xl mx-auto">
            Join hundreds of Moroccan entrepreneurs who are already using Sectionly to build their online presence.
          </p>
          <button className="bg-white text-olive px-10 py-5 rounded-full text-xl font-bold hover:bg-white/90 transition-all flex items-center gap-3 mx-auto shadow-2xl shadow-black/20">
            <MessageCircle size={24} />
            Chat with us on WhatsApp
          </button>
        </div>
        {/* Decorative pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="grid grid-cols-12 h-full">
            {Array.from({ length: 144 }).map((_, i) => (
              <div key={i} className="border-[0.5px] border-white/20" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 border-t border-ink/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-olive rounded-full flex items-center justify-center text-white font-serif italic text-sm">S</div>
          <span className="font-serif text-xl font-semibold">Sectionly</span>
        </div>
        <div className="text-ink/40 text-sm">
          © 2026 Sectionly Morocco. All rights reserved.
        </div>
        <div className="flex gap-6 text-sm font-medium uppercase tracking-widest text-ink/60">
          <a href="#" className="hover:text-olive transition-colors">Privacy</a>
          <a href="#" className="hover:text-olive transition-colors">Terms</a>
          <a href="#" className="hover:text-olive transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
}
