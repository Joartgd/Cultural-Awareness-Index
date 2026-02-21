import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Survey2Form } from "@/components/Survey2Form";
import { Gamepad2, Globe, Trophy, Users, ChevronDown } from "lucide-react";

export default function Survey2Home() {
  const [responseCount, setResponseCount] = useState(0);

  useEffect(() => {
    fetch("/api/survey2/count")
      .then(res => res.json())
      .then(data => setResponseCount(data.count || 0))
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <div className="relative w-full overflow-hidden hero-gradient text-white">
        <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Ccircle cx='40' cy='40' r='2'/%3E%3Ccircle cx='0' cy='0' r='2'/%3E%3Ccircle cx='80' cy='0' r='2'/%3E%3Ccircle cx='0' cy='80' r='2'/%3E%3Ccircle cx='80' cy='80' r='2'/%3E%3C/g%3E%3C/svg%3E\")" }} />
        
        <div className="relative z-10 container mx-auto px-4 py-16 md:py-24">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center mb-6 shadow-lg"
            >
              <Gamepad2 className="w-8 h-8 md:w-10 md:h-10 text-white" />
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-2xl md:text-4xl lg:text-5xl font-bold mb-4 leading-tight"
            >
              تحليل توجهات المستخدمين نحو
              <br />
              <span className="text-amber-300">الألعاب الثقافية الرقمية</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="text-sm md:text-base text-white/80 max-w-xl font-medium mb-8 leading-relaxed"
            >
              شاركنا رأيك في تصميم تجربة لعبة تفاعلية تعكس التراث والعادات السعودية
              <br className="hidden md:block" />
              مع قسم خاص عن كأس العالم 2034
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 w-full max-w-lg"
            >
              {[
                { icon: Gamepad2, label: "تفضيلات اللعب", color: "bg-white/15" },
                { icon: Globe, label: "الجواز الثقافي", color: "bg-white/15" },
                { icon: Trophy, label: "كأس العالم 2034", color: "bg-amber-400/20" },
                { icon: Users, label: `${responseCount} مشارك`, color: "bg-white/15" },
              ].map((item, i) => (
                <div key={i} className={`flex flex-col items-center gap-2 p-3 rounded-xl ${item.color} backdrop-blur-sm border border-white/10`}>
                  <item.icon className="w-5 h-5 text-white/90" />
                  <span className="text-[11px] md:text-xs text-white/80 font-medium">{item.label}</span>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
              className="mt-10"
            >
              <ChevronDown className="w-6 h-6 text-white/50 animate-bounce" />
            </motion.div>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-8 md:py-12">
        <Survey2Form />
      </main>
    </div>
  );
}
