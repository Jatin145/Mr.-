import { motion } from 'motion/react';
import { Target, Leaf, Zap, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-10 pb-32">
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center justify-center text-center px-6 overflow-hidden mb-24">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1920&auto=format&fit=crop" 
            alt="About Mr Drinker" 
            className="w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-display font-bold uppercase tracking-tight mb-6 text-glow"
          >
            Refuse To Be <span className="text-primary">Average</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-300 font-medium"
          >
            The drink built for people who push boundaries, break rules, and own the moment.
          </motion.p>
        </div>
      </section>

      {/* Founder Story */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full"></div>
            <img 
              src="https://images.unsplash.com/photo-1556881286-fc6915169721?q=80&w=800&auto=format&fit=crop" 
              alt="Founder" 
              className="relative z-10 rounded-3xl border border-white/10 shadow-2xl mix-blend-lighten"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold uppercase mb-8 tracking-tight">
              The <span className="text-accent">Origin</span> Story
            </h2>
            <div className="space-y-6 text-lg text-gray-400 leading-relaxed">
              <p>
                We were tired of energy drinks that tasted like battery acid and left us crashing hours later. We wanted something that fueled our late-night gaming sessions, early morning workouts, and everything in between.
              </p>
              <p>
                So we created Mr Drinker. A premium energy beverage that doesn't compromise on taste or performance. No jitters. No crash. Just pure, unadulterated energy.
              </p>
              <p className="font-bold text-white border-l-4 border-primary pl-6 py-2">
                "We didn't just want to make another drink. We wanted to start a movement."
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="bg-zinc-900 py-24 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tight mb-4">Our Core Values</h2>
            <p className="text-gray-400 text-lg">What drives us every single day.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Target, title: 'Uncompromising Quality', desc: 'Only the best ingredients make it into our cans. Period.' },
              { icon: Zap, title: 'Relentless Energy', desc: 'Formulated for maximum performance without the crash.' },
              { icon: Users, title: 'Community First', desc: 'We build for our fans, listen to feedback, and grow together.' },
              { icon: Leaf, title: 'Sustainability', desc: '100% recyclable cans and a commitment to reducing our footprint.' }
            ].map((value, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-black p-8 rounded-3xl border border-white/5 text-center hover:border-primary/50 transition-colors"
              >
                <div className="w-16 h-16 mx-auto bg-zinc-900 rounded-full flex items-center justify-center mb-6 text-primary">
                  <value.icon size={32} />
                </div>
                <h3 className="text-2xl font-display font-bold uppercase mb-4">{value.title}</h3>
                <p className="text-gray-400">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
