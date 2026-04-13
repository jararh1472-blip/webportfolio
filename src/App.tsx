/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Palette, 
  Code, 
  Layout, 
  User, 
  Zap, 
  Flag, 
  Instagram, 
  Facebook, 
  Linkedin,
  Download,
  ArrowRight
} from "lucide-react";

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-black/80 backdrop-blur-md border-b border-white/5">
    <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-brand-red rounded-lg flex items-center justify-center font-bold text-xl">JH</div>
      </div>
      <div className="hidden md:flex items-center gap-8">
        {['HOME', 'RESUME', 'ABOUT ME', 'CONTACT'].map((item) => (
          <a 
            key={item} 
            href={`#${item.toLowerCase().replace(' ', '-')}`}
            className="text-xs font-semibold tracking-widest hover:text-brand-red transition-colors"
          >
            {item}
          </a>
        ))}
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <section id="home" className="pt-32 pb-20 px-6 overflow-hidden">
    <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h4 className="text-brand-red font-semibold mb-4 tracking-wide">Hello, My Name Is</h4>
        <h1 className="text-6xl md:text-8xl font-extrabold mb-6 tracking-tighter uppercase">
          Jarar <span className="text-brand-red">Haider</span>
        </h1>
        <p className="text-brand-text-gray text-lg mb-8 max-w-lg leading-relaxed">
          A passionate and dedicated junior web developer, driven by the ever-evolving world of technology and its limitless possibilities.
        </p>
        <button className="bg-brand-red hover:bg-brand-red-dark text-white px-8 py-4 rounded-md font-bold transition-all flex items-center gap-2 group">
          Contact me
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative"
      >
        <div className="absolute inset-0 bg-brand-red/20 blur-[120px] rounded-full -z-10"></div>
        <div className="relative aspect-square rounded-2xl overflow-hidden border border-white/10 bg-brand-gray">
          <img 
            src="https://picsum.photos/seed/jarar/800/800" 
            alt="Jarar Haider" 
            className="w-full h-full object-cover grayscale opacity-80"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent"></div>
        </div>
      </motion.div>
    </div>
  </section>
);

const About = () => (
  <section id="about-me" className="py-20 px-6 bg-brand-gray/30">
    <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative order-2 md:order-1"
      >
        <div className="absolute inset-0 bg-brand-red/10 blur-[100px] rounded-full -z-10"></div>
        <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-white/10">
          <img 
            src="https://picsum.photos/seed/coding/800/1000" 
            alt="Working" 
            className="w-full h-full object-cover grayscale brightness-75"
            referrerPolicy="no-referrer"
          />
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="order-1 md:order-2"
      >
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 bg-brand-red rounded-full"></div>
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-brand-text-gray">About me</span>
        </div>
        <h2 className="text-4xl font-bold mb-8">Who Am I</h2>
        <p className="text-brand-text-gray leading-relaxed mb-8">
          My name is Jarar Haider, and I am a passionate frontend web developer. I have always been fascinated by the intersection of design and technology, and I am thrilled to be able to bring my creative ideas to life through coding. My primary focus is on frontend development, where I excel in crafting beautiful user interfaces that are both visually appealing and user-friendly.
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
          {['HTML5', 'CSS3', 'JavaScript', 'Sass', 'Next.js', 'React'].map((tech) => (
            <div key={tech} className="bg-brand-gray border border-white/5 p-4 rounded-lg flex items-center gap-3 group hover:border-brand-red/30 transition-colors">
              <div className="w-1.5 h-1.5 bg-brand-red rounded-full opacity-50 group-hover:opacity-100 transition-opacity"></div>
              <span className="text-sm font-medium">{tech}</span>
            </div>
          ))}
        </div>

        <button className="bg-brand-red hover:bg-brand-red-dark text-white px-8 py-4 rounded-md font-bold transition-all flex items-center gap-2">
          Download CV
          <Download className="w-4 h-4" />
        </button>
      </motion.div>
    </div>
  </section>
);

const Services = () => {
  const services = [
    { icon: Palette, title: "Creative Design", desc: "Leveraging artistic elements and aesthetic principles to craft visually appealing and engaging user experiences." },
    { icon: Code, title: "Clean Code", desc: "Writing code that is well-structured, readable, and maintainable. It involves following coding best practices." },
    { icon: Layout, title: "User Interface", desc: "Creating intuitive and user-friendly designs that prioritize usability, accessibility, and a seamless user experience." },
    { icon: User, title: "User Experience", desc: "Understanding user behaviors, needs, and preferences to create interfaces that are intuitive, efficient, and enjoyable to use." },
    { icon: Zap, title: "Fast Support", desc: "Addressing and resolving user-reported issues or inquiries related to the website or application." },
    { icon: Flag, title: "Branding", desc: "Creating consistent and cohesive brand experiences through the use of logos, color schemes, typography, and other branding assets." },
  ];

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 bg-brand-red rounded-full"></div>
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-brand-text-gray">My Services</span>
        </div>
        <h2 className="text-4xl font-bold mb-16">What Can I Do</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-brand-gray/50 border border-white/5 p-8 rounded-2xl hover:border-brand-red/20 transition-all group"
            >
              <div className="w-12 h-12 bg-brand-red/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-red transition-colors">
                <service.icon className="w-6 h-6 text-brand-red group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-brand-text-gray text-sm leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTA = () => (
  <section className="py-24 px-6 bg-brand-gray/20">
    <div className="max-w-4xl mx-auto text-center">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-5xl md:text-6xl font-extrabold mb-8 tracking-tight"
      >
        Lets work together on your <span className="text-brand-red">next project</span>
      </motion.h2>
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
        className="text-brand-text-gray text-lg mb-12 max-w-2xl mx-auto"
      >
        Collaboration is key! Let's join forces and combine our skills to tackle your next project with a powerful synergy that guarantees success.
      </motion.p>
      <motion.button 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        viewport={{ once: true }}
        className="bg-brand-red hover:bg-brand-red-dark text-white px-10 py-5 rounded-md font-bold transition-all"
      >
        Contact
      </motion.button>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-12 px-6 border-t border-white/5">
    <div className="max-w-7xl mx-auto flex flex-col md:row justify-between items-center gap-8">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-brand-red rounded-lg flex items-center justify-center font-bold text-sm">JH</div>
      </div>
      
      <div className="flex items-center gap-6">
        {[Instagram, Facebook, Linkedin].map((Icon, i) => (
          <a key={i} href="#" className="text-brand-text-gray hover:text-brand-red transition-colors">
            <Icon className="w-5 h-5" />
          </a>
        ))}
      </div>
      
      <p className="text-brand-text-gray text-xs tracking-widest uppercase">
        © 2024 Jarar Haider. All rights reserved.
      </p>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen selection:bg-brand-red selection:text-white">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <CTA />
      <Footer />
    </div>
  );
}
