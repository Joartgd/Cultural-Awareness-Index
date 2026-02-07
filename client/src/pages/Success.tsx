import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

export default function Success() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-card rounded-2xl shadow-lg border border-border p-8 text-center"
      >
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10 text-primary" />
          </div>
        </div>
        
        <h1 className="text-3xl font-bold text-primary mb-4">شكراً لمشاركتك!</h1>
        <p className="text-foreground/70 mb-8 text-lg">
          تم استلام إجاباتك بنجاح. مساهمتك تساعدنا في تطوير مؤشر الوعي الثقافي.
        </p>

        <div className="flex flex-col gap-3">
          <Link href="/">
            <Button className="w-full text-lg h-12">عودة للرئيسية</Button>
          </Link>
          <Link href="/dashboard">
            <Button variant="outline" className="w-full text-lg h-12">عرض النتائج</Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
