import { motion } from "framer-motion";
import { Link } from "wouter";
import { PhoneMockup } from "@/components/PhoneMockup";
import { WaitlistForm } from "@/components/WaitlistForm";
import { SectionHeader } from "@/components/SectionHeader";
import { Shield, BookOpen, Clock, Brain, Users, ArrowUpRight } from "lucide-react";
import logoImg from "@assets/logo.png"; // Placeholder usage for TS logic, we will build a CSS logo

// Feature data
const features = [
  {
    icon: "🎯",
    title: "Earned Screen Time",
    description: "Kids unlock social media only after completing learning tasks."
  },
  {
    icon: "📚",
    title: "Personalized Learning",
    description: "Kids choose topics they're actually interested in — not boring worksheets."
  },
  {
    icon: "🔒",
    title: "Parental Controls",
    description: "Set time limits, approve apps, and adjust rules in seconds."
  },
  {
    icon: "🧠",
    title: "Focus-Friendly",
    description: "Short, focused activities built to fight short attention spans."
  },
  {
    icon: "👨‍👩‍👧‍👦",
    title: "Built for Families",
    description: "Designed for parent-child collaboration, not sneaky workarounds."
  }
];

export default function LandingPage() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white overflow-x-hidden font-sans text-gray-900">
      
      {/* --- NAVBAR --- */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
              <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center text-xl shadow-inner">
                🎯
              </div>
              <span className="font-display font-bold text-2xl tracking-tight text-gray-900">
                FocusPass
              </span>
            </div>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection('features')} className="text-sm font-semibold text-gray-600 hover:text-primary transition-colors">FEATURES</button>
              <button onClick={() => scrollToSection('how-it-works')} className="text-sm font-semibold text-gray-600 hover:text-primary transition-colors">HOW IT WORKS</button>
              <button onClick={() => scrollToSection('why-focuspass')} className="text-sm font-semibold text-gray-600 hover:text-primary transition-colors">WHY FOCUSPASS?</button>
              <button 
                onClick={() => scrollToSection('hero')}
                className="bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-full font-bold text-sm shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5"
              >
                Join Waitlist
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section id="hero" className="pt-32 pb-20 lg:pt-48 lg:pb-32 relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 right-0 -mr-40 -mt-40 w-[800px] h-[800px] bg-secondary/20 rounded-full blur-3xl opacity-50 z-0 pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl opacity-50 z-0 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            
            {/* Hero Content */}
            <div className="flex-1 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-block px-4 py-1.5 rounded-full bg-green-100 text-green-700 font-bold text-sm mb-6 tracking-wide uppercase">
                  Coming Soon 🚀
                </span>
                <h1 className="text-5xl lg:text-7xl font-display font-extrabold leading-[1.1] mb-6 text-gray-900">
                  Stop Doomscrolling. <br />
                  <span className="text-primary">Start Learning.</span>
                </h1>
                <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  FocusPass helps families fight screen addiction by turning device time into a reward. 
                  Kids earn access to apps by completing fun, educational challenges first.
                </p>

                <div className="flex flex-col items-center lg:items-start gap-4">
                  <p className="font-bold text-sm text-gray-400 uppercase tracking-widest">Join the Waitlist!</p>
                  <WaitlistForm />
                </div>
              </motion.div>
            </div>

            {/* Hero Visual */}
            <div className="flex-1 relative w-full max-w-[500px] lg:max-w-none">
              <PhoneMockup />
              
              {/* Floating Element 1 */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute top-20 -left-10 lg:-left-20 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 hidden sm:block z-20"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 p-2 rounded-lg text-xl">✅</div>
                  <div>
                    <p className="font-bold text-gray-800 text-sm">Math Quiz Done</p>
                    <p className="text-xs text-green-600 font-bold">+15 min unlocked</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Element 2 */}
              <motion.div 
                animate={{ y: [0, 15, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-40 -right-5 lg:-right-10 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 hidden sm:block z-20"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-orange-100 p-2 rounded-lg text-xl">⏳</div>
                  <div>
                    <p className="font-bold text-gray-800 text-sm">Screen Time Limit</p>
                    <p className="text-xs text-gray-500">1 hr 30 min daily</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FEATURES SECTION --- */}
      <section id="features" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader 
            title="FEATURES" 
            subtitle="Everything you need to manage screen time without the daily arguments."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-primary/20 transition-all duration-300 group"
              >
                <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center text-4xl mb-6 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold font-display mb-3 text-gray-900 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- HOW IT WORKS SECTION --- */}
      <section id="how-it-works" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="HOW IT WORKS" />

          <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* Left: Graphic */}
            <div className="flex-1 relative">
              <div className="w-full aspect-square max-w-[500px] mx-auto relative">
                <div className="absolute inset-0 bg-primary/10 rounded-full blur-3xl" />
                <div className="relative z-10 w-full h-full bg-gradient-to-br from-green-400 to-green-600 rounded-full shadow-2xl flex items-center justify-center blob-shape animate-pulse-slow">
                  <div className="text-9xl opacity-20 text-white font-display font-black">1-2-3</div>
                </div>
                
                {/* Floating Cards Over Graphic */}
                <motion.div 
                  className="absolute top-1/4 -right-10 bg-white p-4 rounded-xl shadow-lg max-w-[200px] z-20 hidden md:block"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <p className="font-bold text-sm">Parent Dashboard</p>
                  <div className="h-2 bg-gray-100 rounded-full mt-2 w-full" />
                  <div className="h-2 bg-gray-100 rounded-full mt-2 w-2/3" />
                </motion.div>

                 <motion.div 
                  className="absolute bottom-1/4 -left-10 bg-white p-4 rounded-xl shadow-lg max-w-[200px] z-20 hidden md:block"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                >
                  <div className="flex gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-orange-200" />
                    <div className="flex-1">
                      <div className="h-2 bg-gray-100 rounded-full w-full" />
                      <div className="h-2 bg-gray-100 rounded-full mt-2 w-1/2" />
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Right: Steps */}
            <div className="flex-1 space-y-12">
              {[
                { 
                  step: 1, 
                  title: "PARENTS SET THE RULES", 
                  desc: "Choose allowed apps, daily limits, and what learning categories count.",
                  icon: <Shield className="w-6 h-6 text-white" />
                },
                { 
                  step: 2, 
                  title: "KIDS COMPLETE LEARNING", 
                  desc: "Short, engaging content based on their interests — space, nature, history, etc.",
                  icon: <BookOpen className="w-6 h-6 text-white" />
                },
                { 
                  step: 3, 
                  title: "SCREEN TIME IS UNLOCKED", 
                  desc: "Social apps become a reward for effort, not a default habit.",
                  icon: <ArrowUpRight className="w-6 h-6 text-white" />
                }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 bg-gray-900 rounded-2xl flex items-center justify-center shadow-lg group-hover:bg-primary transition-colors duration-300">
                      {item.icon}
                    </div>
                    {i !== 2 && <div className="w-0.5 h-16 bg-gray-200 mx-auto mt-4" />}
                  </div>
                  <div className="pt-2">
                    <h3 className="text-xl font-bold font-display text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600 text-lg">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- WHY FOCUSPASS SECTION --- */}
      <section id="why-focuspass" className="py-24 bg-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="WHY FOCUSPASS?" />

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Content */}
            <div className="space-y-10">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-secondary/20">
                <h3 className="text-2xl font-bold font-display text-gray-900 mb-4">Why FocusPass Exists</h3>
                <p className="text-gray-600 leading-relaxed">
                  Screen time apps usually do one of two things: block everything or do nothing. 
                  FocusPass was built to do something better — help kids build healthier habits 
                  while still enjoying the apps they love.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-lg mb-6 uppercase tracking-wider text-gray-500">What Makes It Different</h4>
                <ul className="space-y-4">
                  {[
                    "Doesn't just block apps — teaches self-regulation",
                    "Encourages learning without forcing it",
                    "Designed to work *with* kids, not against them",
                    "Scales from younger kids to teens"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-xs">✓</span>
                      </div>
                      <span className="text-gray-800 font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                 <h4 className="font-bold text-lg mb-6 uppercase tracking-wider text-gray-500">Who It's For</h4>
                 <div className="flex flex-wrap gap-3">
                   {['Tired Parents', 'Social-Loving Kids', 'Balanced Families'].map((tag, i) => (
                     <span key={i} className="px-4 py-2 bg-white rounded-lg border border-gray-200 font-bold text-gray-700 shadow-sm">
                       {tag}
                     </span>
                   ))}
                 </div>
              </div>
            </div>

            {/* Visual */}
            <div className="relative h-[600px] flex items-center justify-center">
               <div className="absolute inset-0 bg-white/50 backdrop-blur-sm rounded-full blur-3xl" />
               <motion.div 
                 className="relative z-10"
                 initial={{ opacity: 0, x: 50 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 transition={{ duration: 0.8 }}
               >
                 {/* Simplified mockup for this section */}
                 <div className="relative w-[300px] h-[580px] bg-gray-900 rounded-[40px] border-8 border-gray-800 shadow-2xl overflow-hidden mx-auto transform rotate-3 hover:rotate-0 transition-transform duration-500">
                    <div className="absolute inset-0 bg-white">
                      <div className="bg-orange-50 h-full w-full p-6 flex flex-col">
                         <div className="mt-8 mb-6">
                           <h3 className="font-display font-bold text-2xl text-gray-800">Your Progress</h3>
                           <p className="text-gray-500">This week</p>
                         </div>
                         
                         <div className="bg-white p-4 rounded-2xl shadow-sm mb-4">
                           <div className="flex justify-between mb-2">
                             <span className="font-bold text-gray-700">Math</span>
                             <span className="text-green-500 font-bold">+45 min</span>
                           </div>
                           <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                             <div className="bg-green-500 w-3/4 h-full" />
                           </div>
                         </div>

                         <div className="bg-white p-4 rounded-2xl shadow-sm mb-4">
                           <div className="flex justify-between mb-2">
                             <span className="font-bold text-gray-700">Reading</span>
                             <span className="text-green-500 font-bold">+30 min</span>
                           </div>
                           <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                             <div className="bg-blue-500 w-1/2 h-full" />
                           </div>
                         </div>

                         <div className="mt-auto bg-gray-900 text-white p-4 rounded-xl text-center font-bold">
                           View Rewards
                         </div>
                      </div>
                    </div>
                 </div>
               </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center text-lg text-gray-900">
                  🎯
                </div>
                <span className="font-display font-bold text-xl">FocusPass</span>
              </div>
              <p className="text-gray-400 max-w-sm mb-6">
                Turning screen time battles into learning opportunities. 
                Join the movement for healthier digital habits.
              </p>
              <div className="flex gap-4">
                {/* Social placeholders */}
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary cursor-pointer transition-colors">
                    <div className="w-4 h-4 bg-gray-600 rounded-sm" />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-6">Links</h4>
              <ul className="space-y-4 text-gray-400">
                <li className="hover:text-white cursor-pointer transition-colors">About Us</li>
                <li className="hover:text-white cursor-pointer transition-colors">Careers</li>
                <li className="hover:text-white cursor-pointer transition-colors">Blog</li>
                <li className="hover:text-white cursor-pointer transition-colors">Privacy Policy</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6">Contact</h4>
              <ul className="space-y-4 text-gray-400">
                <li>hello@focuspass.com</li>
                <li>Twitter: @focuspass</li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
            <p>&copy; {new Date().getFullYear()} FocusPass Inc. All rights reserved.</p>
            <p>Made with ❤️ for families everywhere.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
