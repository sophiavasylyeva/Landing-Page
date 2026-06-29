import { motion } from "framer-motion";
import { PhoneMockup } from "@/components/PhoneMockup";
import { WaitlistForm } from "@/components/WaitlistForm";
import { SectionHeader } from "@/components/SectionHeader";
import { Shield, CheckSquare, Clock, Smartphone, Users, ArrowUpRight } from "lucide-react";

import appLogo from "@assets/logo_1768771315243.png";
import heroScreenshot from "@assets/focus.png";
import screenshotParentSetup from "@assets/Screenshot_2026-06-23_144501_1782244251920.png";
import screenshotTaskList from "@assets/Screenshot_2026-06-23_144531_1782244251923.png";
import screenshotSendToParent from "@assets/Screenshot_2026-06-23_144602_1782244251922.png";
import screenshotParentInbox from "@assets/Screenshot_2026-06-23_144622_1782244251924.png";
import screenshotAllClear from "@assets/Screenshot_2026-06-23_144932_1782244251924.png";
import screenshotLocked from "@assets/Screenshot_2026-06-23_145004_1782244251923.png";

const features = [
  {
    icon: "🎯",
    title: "Earned Screen Time",
    description: "Kids unlock apps only after completing real-world productive tasks — no shortcuts."
  },
  {
    icon: "🧹",
    title: "Real Productive Tasks",
    description: "Make your bed, feed the pet, do the laundry — tasks that actually matter at home."
  },
  {
    icon: "🔒",
    title: "Parental Controls",
    description: "Set daily screen time caps, approve completed tasks, and adjust rules in seconds."
  },
  {
    icon: "📱",
    title: "App-Level Locking",
    description: "YouTube, Instagram, TikTok stay locked until your kid earns time. No exceptions."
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
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
              <div className="w-10 h-10 overflow-hidden rounded-xl shadow-sm">
                <img src={appLogo} alt="FocusPass Logo" className="w-full h-full object-cover" />
              </div>
              <span className="font-display font-bold text-2xl tracking-tight text-gray-900">
                FocusPass
              </span>
            </div>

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
        <div className="absolute top-0 right-0 -mr-40 -mt-40 w-[800px] h-[800px] bg-secondary/20 rounded-full blur-3xl opacity-50 z-0 pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl opacity-50 z-0 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            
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
                  Chores First. <br />
                  <span className="text-primary">Screen Time Earned.</span>
                </h1>
                <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  FocusPass helps families build real-life habits by turning device time into a reward.
                  Kids earn access to their favorite apps by completing productive tasks at home — first.
                </p>

                <div className="flex flex-col items-center lg:items-start gap-4">
                  <p className="font-bold text-sm text-gray-400 uppercase tracking-widest">Join the Waitlist!</p>
                  <WaitlistForm />
                </div>
              </motion.div>
            </div>

            <div className="flex-1 relative w-full max-w-[500px] lg:max-w-none">
              <PhoneMockup screenshotUrl={screenshotLocked} />
              
              {/* Floating Element 1 */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute top-20 -left-10 lg:-left-20 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 hidden sm:block z-20"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 p-2 rounded-lg text-xl">✅</div>
                  <div>
                    <p className="font-bold text-gray-800 text-sm">Made your bed</p>
                    <p className="text-xs text-green-600 font-bold">+5 min unlocked</p>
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
                    <p className="text-xs text-gray-500">2 hr daily cap</p>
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

          <div className="mt-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { 
                  step: 1, 
                  title: "PARENTS SET THE RULES", 
                  desc: "Set a daily screen time cap and choose which apps are locked until tasks are done.",
                  icon: <Shield className="w-6 h-6 text-white" />,
                  screenshot: screenshotParentSetup
                },
                { 
                  step: 2, 
                  title: "KIDS COMPLETE TASKS", 
                  desc: "Make your bed, water the plants, put away laundry — real tasks that earn real screen time.",
                  icon: <CheckSquare className="w-6 h-6 text-white" />,
                  screenshot: screenshotTaskList
                },
                { 
                  step: 3, 
                  title: "SCREEN TIME IS UNLOCKED", 
                  desc: "Parents approve, minutes are awarded, and apps unlock. No task, no TikTok.",
                  icon: <ArrowUpRight className="w-6 h-6 text-white" />,
                  screenshot: screenshotParentInbox
                }
              ].map((item, i) => (
                <div key={i} className="flex flex-col gap-6 items-center text-center group">
                  <div className="flex-shrink-0 flex flex-col items-center">
                    <div className="w-14 h-14 bg-gray-900 rounded-2xl flex items-center justify-center shadow-lg group-hover:bg-primary transition-colors duration-300">
                      {item.icon}
                    </div>
                  </div>
                  <div className="pt-2 flex-1 flex flex-col items-center">
                    <h3 className="text-xl font-bold font-display text-gray-900 mb-2 leading-tight">{item.title}</h3>
                    <p className="text-gray-600 text-base mb-8 max-w-[280px]">{item.desc}</p>
                    <div className="w-full max-w-[220px] transform group-hover:scale-105 transition-transform duration-500">
                      <div className="aspect-[9/19] rounded-3xl overflow-hidden shadow-2xl border border-gray-200">
                        <img
                          src={item.screenshot}
                          alt={item.title}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    </div>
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

          <div className="max-w-4xl mx-auto">
            <div className="space-y-12">
              <div className="bg-white p-10 rounded-3xl shadow-sm border border-secondary/20">
                <h3 className="text-3xl font-bold font-display text-gray-900 mb-6">Why FocusPass Exists</h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Screen time apps usually do one of two things: block everything or do nothing. 
                  FocusPass was built to do something better — help kids build real-life habits 
                  while still enjoying the apps they love. No more nagging. No more arguments. 
                  Just a simple deal: do something useful, earn your time.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-12">
                <div>
                  <h4 className="font-bold text-lg mb-6 uppercase tracking-wider text-gray-500">What Makes It Different</h4>
                  <ul className="space-y-4">
                    {[
                      "Doesn't just block apps — builds real-life habits",
                      "Tasks are productive, not just educational",
                      "Designed to work with kids, not against them",
                      "Parents stay in control — approve every minute awarded",
                      "Scales from younger kids to teens"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                          <span className="text-white text-xs font-bold">✓</span>
                        </div>
                        <span className="text-gray-800 font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-6">
                  <h4 className="font-bold text-lg uppercase tracking-wider text-gray-500">Who It's For</h4>
                  <div className="flex flex-wrap gap-3">
                    {['Tired Parents', 'App-Obsessed Kids', 'Balanced Families', 'Busy Households'].map((tag, i) => (
                      <span key={i} className="px-5 py-3 bg-white rounded-xl border border-gray-200 font-bold text-gray-700 shadow-sm text-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SCREENSHOT GALLERY --- */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="APP GALLERY" subtitle="Take a closer look at the FocusPass experience." />
          
          <div className="flex flex-wrap justify-center gap-6">
            {[screenshotTaskList, screenshotSendToParent, screenshotParentInbox, screenshotAllClear].map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative w-[180px] sm:w-[220px] aspect-[9/19] rounded-2xl overflow-hidden shadow-lg border border-gray-100 bg-gray-50"
              >
                <img src={img} alt={`App screenshot ${i + 1}`} className="w-full h-full object-contain" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-full flex flex-col items-center text-center">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 overflow-hidden rounded-xl shadow-sm">
                  <img src={appLogo} alt="FocusPass Logo" className="w-full h-full object-cover" />
                </div>
                <span className="font-display font-bold text-2xl">FocusPass</span>
              </div>
              <p className="text-gray-400 max-w-sm mb-8">
                Turning screen time battles into productive habits. 
                Join the movement for healthier families.
              </p>
              <div className="flex gap-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary cursor-pointer transition-colors">
                    <div className="w-4 h-4 bg-gray-600 rounded-sm" />
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-center items-center gap-4 text-sm text-gray-500">
            <p>&copy; {new Date().getFullYear()} FocusPass Inc. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
