import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { CheckCircle2, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Survey2Success() {
  const [responseCount, setResponseCount] = useState(0);

  useEffect(() => {
    fetch("/api/survey2/count")
      .then(res => res.json())
      .then(data => setResponseCount(data.count || 0))
      .catch(() => {});
  }, []);

  const shareOnWhatsApp = () => {
    const text = `شاركت في استبيان تحليل توجهات المستخدمين نحو الألعاب الثقافية الرقمية 🎮\nشاركنا رأيك أنت أيضًا!\n${window.location.origin}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
  };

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
              شكرًا لك!
            </h1>
            <p className="text-muted-foreground text-sm leading-relaxed" data-testid="text-success-message">
              مشاركتك تساعدنا في تصميم تجربة لعبة ثقافية مميزة تعكس التراث السعودي
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7, type: "spring", stiffness: 200 }}
            className="py-4 px-6 rounded-2xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20"
          >
            <p className="text-xs text-muted-foreground mb-1">أنت المشارك رقم</p>
            <p className="text-4xl font-bold text-primary" data-testid="text-participant-number">{responseCount}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="pt-2 space-y-3"
          >
            <Button
              onClick={shareOnWhatsApp}
              className="w-full gap-2 rounded-xl bg-[#25D366] hover:bg-[#1DA851] text-white px-8 py-5 text-base"
              data-testid="button-share-whatsapp"
            >
              <Share2 className="w-5 h-5" />
              شارك الاستبيان على الواتساب
            </Button>

            <Link href="/">
              <Button variant="outline" className="w-full gap-2 rounded-xl px-8 mt-2" data-testid="button-back-home">
                العودة للرئيسية
              </Button>
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
