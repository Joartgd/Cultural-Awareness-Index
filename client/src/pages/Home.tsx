import { motion } from "framer-motion";
import { SurveyForm } from "@/components/SurveyForm";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative h-[400px] w-full overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/hero-saudi.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        
        <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-end pb-12 items-center text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-6xl font-bold text-primary mb-4 drop-shadow-sm"
          >
            مؤشر الوعي الثقافي
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg md:text-xl text-foreground/80 max-w-2xl font-medium"
          >
            شاركنا رأيك لنساهم معاً في تعزيز الهوية الوطنية وفهم ثقافتنا العريقة ونقلها للعالم
          </motion.p>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <SurveyForm />
      </main>
    </div>
  );
}
