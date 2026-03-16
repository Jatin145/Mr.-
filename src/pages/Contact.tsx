import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-10 pb-32 max-w-7xl mx-auto px-6">
      <div className="text-center mb-24">
        <h1 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tight mb-6">
          Hit Us <span className="text-primary">Up</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Got a question, partnership idea, or just want to tell us how much you love Mr Drinker? We're all ears.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Contact Info */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-12"
        >
          <div className="flex items-start gap-6">
            <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center text-primary shrink-0 border border-white/5">
              <Mail size={28} />
            </div>
            <div>
              <h3 className="text-2xl font-display font-bold uppercase mb-2">Email Us</h3>
              <p className="text-gray-400 mb-2">For general inquiries and support.</p>
              <a href="mailto:hello@mrdrinker.com" className="text-accent font-bold hover:underline">hello@mrdrinker.com</a>
            </div>
          </div>

          <div className="flex items-start gap-6">
            <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center text-primary shrink-0 border border-white/5">
              <Phone size={28} />
            </div>
            <div>
              <h3 className="text-2xl font-display font-bold uppercase mb-2">Call Us</h3>
              <p className="text-gray-400 mb-2">Mon-Fri from 9am to 6pm EST.</p>
              <a href="tel:+18005550199" className="text-accent font-bold hover:underline">+1 (800) 555-0199</a>
            </div>
          </div>

          <div className="flex items-start gap-6">
            <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center text-primary shrink-0 border border-white/5">
              <MapPin size={28} />
            </div>
            <div>
              <h3 className="text-2xl font-display font-bold uppercase mb-2">HQ</h3>
              <p className="text-gray-400">
                123 Energy Blvd, Suite 400<br />
                Los Angeles, CA 90012<br />
                United States
              </p>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-zinc-900 rounded-3xl p-8 md:p-12 border border-white/5"
        >
          <h2 className="text-3xl font-display font-bold uppercase mb-8">Send a Message</h2>
          
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold uppercase tracking-wider text-gray-400 mb-2">First Name</label>
                <input type="text" className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary" placeholder="John" />
              </div>
              <div>
                <label className="block text-sm font-bold uppercase tracking-wider text-gray-400 mb-2">Last Name</label>
                <input type="text" className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary" placeholder="Doe" />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-bold uppercase tracking-wider text-gray-400 mb-2">Email Address</label>
              <input type="email" className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary" placeholder="john@example.com" />
            </div>
            
            <div>
              <label className="block text-sm font-bold uppercase tracking-wider text-gray-400 mb-2">Subject</label>
              <select className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary appearance-none">
                <option>General Inquiry</option>
                <option>Order Support</option>
                <option>Wholesale</option>
                <option>Partnerships</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-bold uppercase tracking-wider text-gray-400 mb-2">Message</label>
              <textarea rows={5} className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary resize-none" placeholder="How can we help?"></textarea>
            </div>
            
            <button type="submit" className="w-full py-4 bg-primary text-white font-bold uppercase tracking-wider rounded-xl hover:bg-red-600 transition-colors box-glow flex items-center justify-center gap-2">
              Send Message <Send size={20} />
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
