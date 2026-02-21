import { motion } from "framer-motion";
import { Link } from "wouter";
import { CheckCircle2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Survey2Success() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md text-center"
      >
        <div className="bg-white rounded-3xl shadow-xl border border-border/30 p-10 space-y-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto"
          >
            <CheckCircle2 className="w-10 h-10 text-primary" />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="space-y-3"
          >
            <h1 className="text-2xl font-bold text-foreground" data-testid="text-success-title">
              شكرًا لمشاركتك!
            </h1>
            <p className="text-muted-foreground text-sm leading-relaxed" data-testid="text-success-message">
              تم تسجيل إجاباتك بنجاح. مشاركتك تساعدنا في تصميم تجربة لعبة ثقافية مميزة تعكس التراث السعودي.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-amber-50 border border-amber-200/50"
          >
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span className="text-xs text-amber-700 font-medium">إجابتك ستساهم في بناء مستقبل الألعاب الثقافية</span>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="pt-2"
          >
            <Link href="/">
              <Button className="gap-2 rounded-xl bg-primary hover:bg-primary/90 px-8" data-testid="button-back-home">
                العودة للرئيسية
              </Button>
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
