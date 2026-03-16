import { motion } from 'motion/react';
import { Instagram, Twitter, Heart, MessageCircle, Share2 } from 'lucide-react';

export default function Community() {
  return (
    <div className="pt-10 pb-32 max-w-7xl mx-auto px-6">
      {/* Header */}
      <div className="text-center mb-24">
        <h1 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tight mb-6">
          The <span className="text-primary">Crew</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
          Tag <span className="text-white font-bold">#MrDrinker</span> on Instagram or TikTok for a chance to be featured and win a year's supply of energy.
        </p>
        <button className="px-10 py-4 bg-white text-black font-bold uppercase tracking-wider rounded-full hover:bg-gray-200 transition-colors box-glow">
          Join The Movement
        </button>
      </div>

      {/* UGC Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-32">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="group relative aspect-square bg-zinc-900 rounded-3xl overflow-hidden cursor-pointer"
          >
            <img 
              src={`https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=600&auto=format&fit=crop&sig=${i + 10}`} 
              alt="UGC" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-zinc-800 overflow-hidden border border-white/20">
                    <img src={`https://i.pravatar.cc/150?img=${i + 20}`} alt="User" />
                  </div>
                  <span className="font-bold text-sm">@creator_{i}</span>
                </div>
                {i % 2 === 0 ? <Instagram size={20} /> : <Twitter size={20} />}
              </div>
              
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 hover:text-primary transition-colors">
                  <Heart size={20} fill="currentColor" className="text-primary" />
                  <span className="font-bold">{1200 + i * 150}</span>
                </div>
                <div className="flex items-center gap-2 hover:text-white transition-colors text-gray-300">
                  <MessageCircle size={20} />
                  <span className="font-bold">{45 + i * 12}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Leaderboard / Referral */}
      <div className="bg-zinc-900 rounded-3xl p-8 md:p-16 border border-white/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/10 to-transparent blur-3xl pointer-events-none"></div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-tight mb-6">
              Invite Friends, <br/><span className="text-primary">Get Free Drinks</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              Give your friends $10 off their first order, and get $10 in store credit when they buy. It's a win-win.
            </p>
            
            <div className="bg-black p-4 rounded-2xl border border-white/10 flex items-center justify-between mb-8">
              <span className="font-mono text-accent font-bold tracking-widest">MRDRINKER-REF-99X</span>
              <button className="p-2 hover:text-primary transition-colors">
                <Share2 size={24} />
              </button>
            </div>
            
            <button className="w-full py-4 bg-primary text-white font-bold uppercase tracking-wider rounded-xl hover:bg-red-600 transition-colors box-glow">
              Copy Referral Link
            </button>
          </div>

          <div>
            <h3 className="text-2xl font-display font-bold uppercase tracking-tight mb-6 flex items-center gap-4">
              Top Fans This Month
            </h3>
            
            <div className="space-y-4">
              {[
                { name: 'Sarah J.', points: 12500, rank: 1 },
                { name: 'Mike T.', points: 9800, rank: 2 },
                { name: 'Alex G.', points: 8450, rank: 3 },
                { name: 'Chris W.', points: 7200, rank: 4 },
              ].map((user) => (
                <div key={user.rank} className="flex items-center justify-between p-4 bg-black/50 rounded-2xl border border-white/5">
                  <div className="flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                      user.rank === 1 ? 'bg-yellow-500 text-black' :
                      user.rank === 2 ? 'bg-gray-300 text-black' :
                      user.rank === 3 ? 'bg-amber-700 text-white' :
                      'bg-zinc-800 text-gray-400'
                    }`}>
                      {user.rank}
                    </div>
                    <span className="font-bold">{user.name}</span>
                  </div>
                  <span className="text-accent font-mono font-bold">{user.points} pts</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
