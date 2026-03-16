import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const posts = [
  { id: 1, title: 'Best Drinks for Gamers: Maximize Your APM', category: 'Gaming', date: 'Oct 12, 2023', img: '1542751371-adc38448a05e' },
  { id: 2, title: 'Top Energy Drinks for Workouts & PRs', category: 'Fitness', date: 'Oct 05, 2023', img: '1517836357463-d25dfeac3438' },
  { id: 3, title: 'How to Stay Energized All Day Without Crashing', category: 'Lifestyle', date: 'Sep 28, 2023', img: '1499951360447-b19be8fe80f5' },
  { id: 4, title: 'Energy Drink vs Coffee: The Ultimate Showdown', category: 'Nutrition', date: 'Sep 15, 2023', img: '1509042239860-f550ce710b93' },
];

export default function Blog() {
  return (
    <div className="pt-10 pb-32 max-w-7xl mx-auto px-6">
      <div className="text-center mb-24">
        <h1 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tight mb-6">
          The <span className="text-primary">Hub</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Culture, performance tips, and everything you need to own the moment.
        </p>
      </div>

      {/* Featured Post */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative rounded-3xl overflow-hidden mb-16 group cursor-pointer"
      >
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10"></div>
        <img 
          src={`https://images.unsplash.com/photo-${posts[0].img}?q=80&w=1200&auto=format&fit=crop`} 
          alt={posts[0].title} 
          className="w-full h-[60vh] object-cover group-hover:scale-105 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute bottom-0 left-0 p-8 md:p-16 z-20 w-full bg-gradient-to-t from-black via-black/80 to-transparent">
          <span className="inline-block px-4 py-1 bg-primary text-white text-xs font-bold uppercase tracking-wider rounded-full mb-4">
            {posts[0].category}
          </span>
          <h2 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tight text-white mb-4 max-w-3xl">
            {posts[0].title}
          </h2>
          <div className="flex items-center gap-4 text-gray-300 font-bold uppercase tracking-wider text-sm">
            <span>{posts[0].date}</span>
            <span className="w-1 h-1 rounded-full bg-white/50"></span>
            <span className="flex items-center gap-2 hover:text-primary transition-colors">Read Article <ArrowRight size={16} /></span>
          </div>
        </div>
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.slice(1).map((post, i) => (
          <motion.div 
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group cursor-pointer"
          >
            <div className="rounded-3xl overflow-hidden mb-6 relative aspect-[4/3]">
              <img 
                src={`https://images.unsplash.com/photo-${post.img}?q=80&w=600&auto=format&fit=crop`} 
                alt={post.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 z-10">
                <span className="inline-block px-4 py-1 bg-black/80 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider rounded-full border border-white/10">
                  {post.category}
                </span>
              </div>
            </div>
            <h3 className="text-2xl font-display font-bold uppercase tracking-tight mb-3 group-hover:text-primary transition-colors">
              {post.title}
            </h3>
            <div className="flex items-center gap-4 text-gray-500 font-bold uppercase tracking-wider text-xs">
              <span>{post.date}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
