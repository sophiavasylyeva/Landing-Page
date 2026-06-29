import { motion } from "framer-motion";

import appLogo from "@assets/logo_1768771315243.png";

interface PhoneMockupProps {
  screenshotUrl?: string;
}

export function PhoneMockup({ screenshotUrl }: PhoneMockupProps) {
  return (
    <motion.div 
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative mx-auto border-gray-800 dark:border-gray-800 bg-gray-800 border-[14px] rounded-[2.5rem] h-[600px] w-[300px] shadow-2xl z-10"
    >
      <div className="h-[32px] w-[3px] bg-gray-800 absolute -start-[17px] top-[72px] rounded-s-lg"></div>
      <div className="h-[46px] w-[3px] bg-gray-800 absolute -start-[17px] top-[124px] rounded-s-lg"></div>
      <div className="h-[46px] w-[3px] bg-gray-800 absolute -start-[17px] top-[178px] rounded-s-lg"></div>
      <div className="h-[64px] w-[3px] bg-gray-800 absolute -end-[17px] top-[142px] rounded-e-lg"></div>
      
      <div className="rounded-[2rem] overflow-hidden w-full h-full bg-white relative">
        {screenshotUrl ? (
          <img 
            src={screenshotUrl} 
            alt="App Screenshot" 
            className="w-full h-full object-contain"
          />
        ) : (
          /* App UI Content Placeholder */
          <div className="absolute top-0 w-full h-full bg-[#ECFDF5] flex flex-col">
            {/* Status Bar */}
            <div className="h-10 w-full flex justify-between items-center px-6 pt-2">
              <span className="text-xs font-bold text-green-800">9:41</span>
              <div className="flex gap-1">
                <div className="w-4 h-4 rounded-full bg-green-800/20"></div>
                <div className="w-4 h-4 rounded-full bg-green-800/20"></div>
              </div>
            </div>

            {/* App Header */}
            <div className="px-6 py-8 flex flex-col items-center">
              <div className="w-16 h-16 overflow-hidden rounded-2xl shadow-sm mb-4">
                <img src={appLogo} alt="FocusPass Logo" className="w-full h-full object-cover" />
              </div>
              <h3 className="font-display font-bold text-xl text-green-900">FocusPass</h3>
              <p className="text-sm text-green-700 mt-1">Ready to learn?</p>
            </div>

            {/* Activity Card */}
            <div className="px-4 mt-2">
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-green-100 mb-4">
                <div className="flex justify-between items-start mb-3">
                  <span className="bg-orange-100 text-orange-700 text-xs font-bold px-2 py-1 rounded-full">Science</span>
                  <span className="text-xs font-medium text-gray-400">5 min</span>
                </div>
                <h4 className="font-bold text-gray-800 mb-1">Space Trivia</h4>
                <p className="text-xs text-gray-500 mb-4">Complete this quiz to unlock 30m of screen time.</p>
                <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-orange-400 w-2/3 h-full rounded-full"></div>
                </div>
              </div>

              {/* Locked App */}
              <div className="bg-white/50 p-4 rounded-2xl border border-green-50 flex items-center gap-4 opacity-75">
                <div className="w-10 h-10 bg-gray-200 rounded-xl flex items-center justify-center text-xl grayscale">
                  🎮
                </div>
                <div>
                  <h4 className="font-bold text-gray-600 text-sm">Roblox</h4>
                  <p className="text-xs text-gray-400">Locked until finished</p>
                </div>
                <div className="ml-auto">
                  🔒
                </div>
              </div>
            </div>

            {/* Bottom Button */}
            <div className="mt-auto p-6 pb-8">
              <div className="w-full bg-green-500 text-white font-bold py-4 rounded-xl text-center shadow-lg shadow-green-500/20">
                Start Activity
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
