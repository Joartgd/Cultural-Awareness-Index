import { motion } from "framer-motion";
import { Survey2Form } from "@/components/Survey2Form";
import { Gamepad2, BookOpen, Sparkles } from "lucide-react";

export default function Survey2Home() {
  return (
    <div className="min-h-screen bg-background">
      <div className="relative w-full overflow-hidden bg-gradient-to-b from-primary/15 via-accent/10 to-background">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%238B5E3C' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
        
        <div className="relative z-10 container mx-auto px-4 py-16 md:py-24 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-20 h-20 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center mb-6"
          >
            <Gamepad2 className="w-10 h-10 text-primary" />
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-3xl md:text-5xl font-bold text-primary mb-4"
          >
            تحليل توجهات المستخدمين نحو الألعاب الثقافية الرقمية
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base md:text-lg text-foreground/70 max-w-xl font-medium mb-8"
          >
            شاركنا رأيك في تصميم تجربة لعبة تفاعلية تعكس التراث والعادات السعودية
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="grid grid-cols-3 gap-4 md:gap-8 max-w-md w-full"
          >
            <div className="flex flex-col items-center gap-2 p-3 rounded-xl bg-card/60 border border-border/50">
              <Gamepad2 className="w-6 h-6 text-accent" />
              <span className="text-xs text-foreground/60 font-medium">تفضيلات اللعب</span>
            </div>
            <div className="flex flex-col items-center gap-2 p-3 rounded-xl bg-card/60 border border-border/50">
              <BookOpen className="w-6 h-6 text-primary" />
              <span className="text-xs text-foreground/60 font-medium">الجواز الثقافي</span>
            </div>
            <div className="flex flex-col items-center gap-2 p-3 rounded-xl bg-card/60 border border-border/50">
              <Sparkles className="w-6 h-6 text-accent" />
              <span className="text-xs text-foreground/60 font-medium">تجربة تفاعلية</span>
            </div>
          </motion.div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-8">
        <Survey2Form />
      </main>
    </div>
  );
}
