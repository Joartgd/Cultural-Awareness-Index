import { motion } from "framer-motion";
import { Link } from "wouter";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Survey2Success() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-lg"
      >
        <Card className="border-t-4 border-t-primary shadow-lg text-center">
          <CardContent className="pt-12 pb-8 space-y-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
            >
              <CheckCircle className="w-24 h-24 text-primary mx-auto" />
            </motion.div>
            
            <h1 className="text-3xl font-bold text-primary" data-testid="text-success-title">
              شكراً لمشاركتك!
            </h1>
            <p className="text-foreground/70 text-lg" data-testid="text-success-message">
              تم تسجيل إجاباتك بنجاح. مشاركتك تساعدنا في تصميم تجربة لعبة ثقافية مميزة.
            </p>
            
            <div className="pt-4">
              <Link href="/">
                <Button className="gap-2" data-testid="button-back-home">
                  العودة للرئيسية
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
