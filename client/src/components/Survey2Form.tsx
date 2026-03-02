import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useLocation } from "wouter";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { User, Heart, Gamepad2, Stamp, Sparkles, Monitor, Send, MessageSquare, Trophy, CheckCircle2 } from "lucide-react";

const regionCities: Record<string, string[]> = {
  "الوسطى": ["الرياض", "بريدة", "عنيزة", "الرس", "البكيرية", "الخرج", "الدوادمي", "المجمعة", "شقراء", "الزلفي", "الأفلاج", "حوطة بني تميم", "الدرعية", "المذنب", "رياض الخبراء", "البدائع", "الأسياح", "ضرما", "القصيم", "وادي الدواسر", "السليل"],
  "الغربية": ["جدة", "مكة المكرمة", "المدينة المنورة", "الطائف", "ينبع", "رابغ", "القنفذة", "الليث", "خليص", "تربة", "المويه", "بدر", "العلا", "المهد", "الحناكية", "الكامل"],
  "الشرقية": ["الدمام", "الخبر", "الظهران", "الجبيل", "الأحساء", "القطيف", "حفر الباطن", "رأس تنورة", "الخفجي", "بقيق", "النعيرية", "العيون", "قرية العليا", "سيهات", "صفوى", "عنك"],
  "الشمالية": ["تبوك", "حائل", "عرعر", "سكاكا", "رفحاء", "طريف", "دومة الجندل", "القريات", "بريدة حائل", "الوجه", "ضباء", "أملج", "تيماء", "حقل", "شعار", "موقق", "بقعاء"],
  "الجنوبية": ["أبها", "خميس مشيط", "نجران", "جازان", "الباحة", "بيشة", "صبيا", "أحد رفيدة", "محايل عسير", "ظهران الجنوب", "سراة عبيدة", "تنومة", "النماص", "المجاردة", "رجال ألمع", "شرورة", "أحد المسارحة", "بلجرشي", "المندق", "القنفذة", "صامطة", "أبو عريش", "فيفاء"],
  "خارج السعودية": [],
};

const formSchema = z.object({
  gender: z.enum(["ذكر", "انثى"], { required_error: "مطلوب" }),
  age: z.string({ required_error: "مطلوب" }),
  region: z.string({ required_error: "مطلوب" }),
  city: z.string().min(1, "مطلوب"),
  interestLevel: z.string({ required_error: "مطلوب" }),
  heritageAttraction: z.string({ required_error: "مطلوب" }),
  heritageVisitExperience: z.string({ required_error: "مطلوب" }),
  contentEngagementReason: z.string({ required_error: "مطلوب" }),
  preferredGameType: z.string({ required_error: "مطلوب" }),
  gamePlayMode: z.string({ required_error: "مطلوب" }),
  sessionDuration: z.string({ required_error: "مطلوب" }),
  continuationMotivation: z.string({ required_error: "مطلوب" }),
  experienceStyle: z.string({ required_error: "مطلوب" }),
  challengeLevel: z.string({ required_error: "مطلوب" }),
  culturalPassportInterest: z.string({ required_error: "مطلوب" }),
  passportContent: z.string({ required_error: "مطلوب" }),
  passportRewards: z.string({ required_error: "مطلوب" }),
  livingExperienceMethod: z.string({ required_error: "مطلوب" }),
  biggestBarrier: z.string({ required_error: "مطلوب" }),
  platformPreference: z.string({ required_error: "مطلوب" }),
  digitalFeatureAttraction: z.string({ required_error: "مطلوب" }),
  boardGameAttraction: z.string({ required_error: "مطلوب" }),
  dailyGamingHours: z.string({ required_error: "مطلوب" }),
  digitalLearningBetter: z.string({ required_error: "مطلوب" }),
  gameChoiceFactor: z.string({ required_error: "مطلوب" }),
  lackOfCulturalMeans: z.string({ required_error: "مطلوب" }),
  worldCupInterest: z.string({ required_error: "مطلوب" }),
  worldCupCulturalVisit: z.string({ required_error: "مطلوب" }),
  worldCupGameVersion: z.string({ required_error: "مطلوب" }),
  worldCupContentType: z.string({ required_error: "مطلوب" }),
  worldCupCulturalStamps: z.string({ required_error: "مطلوب" }),
  worldCupBesideMatches: z.string({ required_error: "مطلوب" }),
  worldCupAppSuggestions: z.string({ required_error: "مطلوب" }),
  worldCupRealRewards: z.string({ required_error: "مطلوب" }),
  worldCupReturnVisit: z.string({ required_error: "مطلوب" }),
  worldCupFanCompetition: z.string({ required_error: "مطلوب" }),
  worldCupCulturalElement: z.string({ required_error: "مطلوب" }),
  worldCupExperienceDepth: z.string({ required_error: "مطلوب" }),
  storyExperienceOpinion: z.string().optional(),
  improvementSuggestion: z.string().optional(),
  recommendationReason: z.string().optional(),
});

const sections = [
  { id: "demographics", icon: User, title: "بيانات المشارك", color: "primary" },
  { id: "interest", icon: Heart, title: "الاهتمام بالموضوع", color: "accent" },
  { id: "gameStyle", icon: Gamepad2, title: "أسلوب اللعبة", color: "primary" },
  { id: "passport", icon: Stamp, title: "الجواز الثقافي", color: "accent" },
  { id: "experience", icon: Sparkles, title: "التجربة والتفاعل", color: "primary" },
  { id: "platform", icon: Monitor, title: "نوع المنصة", color: "accent" },
  { id: "worldCup", icon: Trophy, title: "كأس العالم 2034", color: "primary" },
  { id: "openEnded", icon: MessageSquare, title: "رأيك يهمنا", color: "accent" },
];

function SectionCard({ index, icon: Icon, title, description, colorClass, children }: {
  index: number;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  colorClass: string;
  children: React.ReactNode;
}) {
  const isGreen = colorClass === "primary";
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
    >
      <div className="bg-white rounded-2xl shadow-sm border border-border/40 overflow-hidden hover:shadow-md transition-shadow">
        <div className={`px-5 py-4 flex items-center gap-3 ${isGreen ? "bg-primary/[0.04]" : "bg-amber-50/60"}`}>
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold text-white ${isGreen ? "bg-primary" : "bg-accent"}`}>
            {index}
          </div>
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${isGreen ? "bg-primary/10" : "bg-accent/10"}`}>
            <Icon className={`w-[18px] h-[18px] ${isGreen ? "text-primary" : "text-accent"}`} />
          </div>
          <div className="flex-1">
            <h3 className={`text-base font-bold ${isGreen ? "text-primary" : "text-amber-700"}`}>{title}</h3>
            <p className="text-xs text-muted-foreground">{description}</p>
          </div>
        </div>
        <div className="p-5 space-y-6">
          {children}
        </div>
      </div>
    </motion.div>
  );
}

function QuestionLabel({ num, text, required = true }: { num: number; text: string; required?: boolean }) {
  return (
    <FormLabel className="flex items-start gap-2 text-sm leading-relaxed">
      <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-muted text-[10px] font-bold text-muted-foreground mt-0.5 shrink-0">{num}</span>
      <span>{text}{required && <span className="text-destructive mr-1">*</span>}</span>
    </FormLabel>
  );
}

function RadioQuestion({ options, field, testId }: { options: string[]; field: any; testId: string }) {
  return (
    <RadioGroup
      onValueChange={field.onChange}
      defaultValue={field.value}
      className="flex flex-col gap-1.5 mt-2"
      data-testid={testId}
    >
      {options.map((val) => (
        <FormItem key={val} className="flex items-center space-x-3 space-x-reverse p-0 m-0">
          <FormControl>
            <RadioGroupItem value={val} data-testid={`${testId}-${val}`} className="shrink-0" />
          </FormControl>
          <FormLabel className="font-normal cursor-pointer text-foreground/75 text-sm">{val}</FormLabel>
        </FormItem>
      ))}
    </RadioGroup>
  );
}

function SelectQuestion({ options, field, testId, placeholder = "اختر إجابة", hasOther = false, showOther = false, onOther, onBack }: {
  options: string[];
  field: any;
  testId: string;
  placeholder?: string;
  hasOther?: boolean;
  showOther?: boolean;
  onOther?: () => void;
  onBack?: () => void;
}) {
  if (hasOther && showOther) {
    return (
      <div className="flex gap-2 mt-2">
        <FormControl>
          <Input data-testid={`${testId}-other`} placeholder="اكتب إجابتك..." {...field} className="bg-white flex-1 text-sm" />
        </FormControl>
        <Button type="button" variant="outline" size="sm" data-testid={`button-back-${testId}`} onClick={onBack} className="text-xs">
          العودة
        </Button>
      </div>
    );
  }

  return (
    <Select onValueChange={(val) => {
      if (val === "__other__" && onOther) {
        onOther();
        field.onChange("");
      } else {
        field.onChange(val);
      }
    }} defaultValue={field.value}>
      <FormControl>
        <SelectTrigger data-testid={testId} className="bg-white text-sm mt-2">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
      </FormControl>
      <SelectContent>
        {options.map(opt => (
          <SelectItem key={opt} value={opt}>{opt}</SelectItem>
        ))}
        {hasOther && <SelectItem value="__other__">أخرى</SelectItem>}
      </SelectContent>
    </Select>
  );
}

export function Survey2Form() {
  const [, setLocation] = useLocation();
  const [showOtherCity, setShowOtherCity] = useState(false);
  const [showOther, setShowOther] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  const watchedValues = form.watch();
  const progress = useMemo(() => {
    const requiredFields = Object.keys(formSchema.shape).filter(k => !["storyExperienceOpinion", "improvementSuggestion", "recommendationReason"].includes(k));
    const filled = requiredFields.filter(k => {
      const val = watchedValues[k as keyof typeof watchedValues];
      return val && val.length > 0;
    }).length;
    return Math.round((filled / requiredFields.length) * 100);
  }, [watchedValues]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/survey2", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Failed to submit");
      setLocation("/survey2/success");
    } catch (error) {
      console.error("Submit error:", error);
    } finally {
      setIsSubmitting(false);
    }
  }

  let qNum = 0;
  const q = () => ++qNum;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 max-w-2xl mx-auto">
        
        <div className="sticky top-14 z-30 bg-background/90 backdrop-blur-md py-3 -mx-4 px-4 border-b border-border/30">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-medium text-muted-foreground">تقدم الاستبيان</span>
            <span className="text-xs font-bold text-primary">{progress}%</span>
          </div>
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-l from-primary to-emerald-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </div>
          <div className="flex justify-between mt-2 gap-1">
            {sections.map((s, i) => (
              <div key={s.id} className="flex flex-col items-center gap-0.5">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold transition-colors ${
                  i < Math.ceil((progress / 100) * sections.length) ? "bg-primary text-white" : "bg-muted text-muted-foreground"
                }`}>
                  {i < Math.ceil((progress / 100) * sections.length) ? <CheckCircle2 className="w-3.5 h-3.5" /> : i + 1}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 1: Demographics */}
        <SectionCard index={1} icon={User} title="بيانات المشارك" description="نبدأ ببعض المعلومات الأساسية عنك" colorClass="primary">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <FormField control={form.control} name="gender" render={({ field }) => (
              <FormItem>
                <QuestionLabel num={q()} text="الجنس" />
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl><SelectTrigger data-testid="select-gender" className="bg-white text-sm mt-2"><SelectValue placeholder="اختر الجنس" /></SelectTrigger></FormControl>
                  <SelectContent>
                    <SelectItem value="ذكر">ذكر</SelectItem>
                    <SelectItem value="انثى">انثى</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="age" render={({ field }) => (
              <FormItem>
                <QuestionLabel num={q()} text="العمر" />
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl><SelectTrigger data-testid="select-age" className="bg-white text-sm mt-2"><SelectValue placeholder="الفئة العمرية" /></SelectTrigger></FormControl>
                  <SelectContent>
                    {["10-15", "15-20", "20-25", "25-30", "30+"].map(v => <SelectItem key={v} value={v}>{v}</SelectItem>)}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )} />
          </div>
          <FormField control={form.control} name="region" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="من أي منطقة في السعودية؟" />
              <Select onValueChange={(val) => { field.onChange(val); form.setValue("city", ""); setShowOtherCity(val === "خارج السعودية"); }} defaultValue={field.value}>
                <FormControl><SelectTrigger data-testid="select-region" className="bg-white text-sm mt-2"><SelectValue placeholder="المنطقة" /></SelectTrigger></FormControl>
                <SelectContent>
                  {["الوسطى", "الغربية", "الشرقية", "الشمالية", "الجنوبية", "خارج السعودية"].map(v => <SelectItem key={v} value={v}>{v}</SelectItem>)}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="city" render={({ field }) => {
            const selectedRegion = form.watch("region");
            const cities = selectedRegion ? (regionCities[selectedRegion] || []) : [];
            const isOutside = selectedRegion === "خارج السعودية";
            return (
              <FormItem>
                <QuestionLabel num={q()} text="من أي مدينة؟" />
                {!showOtherCity && !isOutside ? (
                  <Select onValueChange={(val) => { if (val === "__other__") { setShowOtherCity(true); field.onChange(""); } else { field.onChange(val); } }} value={field.value} disabled={!selectedRegion}>
                    <FormControl><SelectTrigger data-testid="select-city" className="bg-white text-sm mt-2"><SelectValue placeholder={selectedRegion ? "اختر المدينة" : "اختر المنطقة أولاً"} /></SelectTrigger></FormControl>
                    <SelectContent>
                      {cities.map(city => <SelectItem key={city} value={city}>{city}</SelectItem>)}
                      <SelectItem value="__other__">أخرى (اكتب اسم المدينة)</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <div className="flex gap-2 mt-2">
                    <FormControl><Input data-testid="input-city" placeholder="اكتب اسم المدينة..." {...field} className="bg-white flex-1 text-sm" /></FormControl>
                    {!isOutside && <Button type="button" variant="outline" size="sm" data-testid="button-back-city-list" onClick={() => { setShowOtherCity(false); field.onChange(""); }} className="text-xs">العودة</Button>}
                  </div>
                )}
                <FormMessage />
              </FormItem>
            );
          }} />
        </SectionCard>

        {/* Section 2: Interest */}
        <SectionCard index={2} icon={Heart} title="أسئلة عن الاهتمام بالموضوع" description="نود معرفة مدى اهتمامك بالتراث والعادات" colorClass="accent">
          <FormField control={form.control} name="interestLevel" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="ما مدى اهتمامك بالتعرّف على العادات والتقاليد السعودية؟" />
              <FormControl><RadioQuestion options={["مرتفع جدًا", "مرتفع", "متوسط", "منخفض", "لا أهتم"]} field={field} testId="radio-interestLevel" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="heritageAttraction" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="ما أكثر ما يجذبك في التراث السعودي؟" />
              <SelectQuestion options={["العادات الاجتماعية", "الأزياء", "الأطعمة", "القصص الشعبية", "الحِرف", "المناسبات"]} field={field} testId="select-heritageAttraction" hasOther showOther={showOther.heritageAttraction} onOther={() => setShowOther(p => ({ ...p, heritageAttraction: true }))} onBack={() => { setShowOther(p => ({ ...p, heritageAttraction: false })); field.onChange(""); }} />
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="heritageVisitExperience" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="هل سبق لك زيارة موقع تراثي أو متحف؟ وكيف كانت تجربتك؟" />
              <FormControl><RadioQuestion options={["تفاعلية جدًا", "جيدة", "عادية", "مملة", "لم أزر من قبل"]} field={field} testId="radio-heritageVisitExperience" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="contentEngagementReason" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="ما السبب الرئيسي الذي قد يجعلك تتفاعل مع محتوى عن العادات؟" />
              <SelectQuestion options={["طريقة العرض", "وجود لعبة/تحدي", "مكافآت", "قصص مشوقة", "مشاركة مع الأصدقاء"]} field={field} testId="select-contentEngagementReason" />
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="lackOfCulturalMeans" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="هل توجد قلة في الوسائل الداعمة لنشر العادات الثقافية بالمملكة العربية السعودية؟" />
              <FormControl><RadioQuestion options={["نعم", "لا"]} field={field} testId="radio-lackOfCulturalMeans" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
        </SectionCard>

        {/* Section 3: Game Style */}
        <SectionCard index={3} icon={Gamepad2} title="تفضيلات أسلوب اللعبة" description="ساعدنا في تصميم تجربة اللعب المثالية" colorClass="primary">
          <FormField control={form.control} name="preferredGameType" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="أي نوع من الألعاب تفضل داخل التطبيق؟" />
              <SelectQuestion options={["مغامرات وقصص", "تحديات وأسئلة", "محاكاة أدوار", "تجميع نقاط ومكافآت", "منافسة مع الآخرين"]} field={field} testId="select-preferredGameType" />
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="gamePlayMode" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="هل تفضل أن تكون اللعبة فردية أم جماعية؟" />
              <FormControl><RadioQuestion options={["فردية", "جماعية", "الاثنين معًا"]} field={field} testId="radio-gamePlayMode" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="sessionDuration" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="كم المدة المناسبة للجلسة الواحدة داخل اللعبة؟" />
              <FormControl><RadioQuestion options={["5–10 دقائق", "10–20 دقيقة", "20–30 دقيقة", "أكثر من 30 دقيقة"]} field={field} testId="radio-sessionDuration" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="continuationMotivation" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="ما الذي يشجعك على الاستمرار في اللعبة؟" />
              <SelectQuestion options={["نظام مستويات", "مكافآت رقمية", "ترتيب تنافسي", "فتح مناطق جديدة", "تخصيص شخصية"]} field={field} testId="select-continuationMotivation" />
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="experienceStyle" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="هل تفضل أن تكون التجربة واقعية تحاكي العادة كما هي، أم مبسطة بطريقة عصرية؟" />
              <FormControl><RadioQuestion options={["واقعية جدًا", "مزيج بين الواقعي والعصري", "عصرية بالكامل"]} field={field} testId="radio-experienceStyle" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="challengeLevel" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="ما مستوى التحدي الذي تفضله؟" />
              <FormControl><RadioQuestion options={["سهل", "متوسط", "صعب", "متدرج حسب التقدم"]} field={field} testId="radio-challengeLevel" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
        </SectionCard>

        {/* Section 4: Cultural Passport */}
        <SectionCard index={4} icon={Stamp} title="الجواز الثقافي" description="رأيك في فكرة الجواز الثقافي" colorClass="accent">
          <FormField control={form.control} name="culturalPassportInterest" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="هل تحب فكرة وجود 'جواز ثقافي' يجمع إنجازاتك في تجربة العادات؟" />
              <FormControl><RadioQuestion options={["نعم جدًا", "نعم", "محايد", "لا"]} field={field} testId="radio-culturalPassportInterest" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="passportContent" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="ماذا تفضل أن يحتوي الجواز الثقافي؟" />
              <SelectQuestion options={["أختام مناطق", "شارات إنجاز", "معلومات مختصرة", "قصص مرتبطة", "صور رمزية"]} field={field} testId="select-passportContent" />
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="passportRewards" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="هل تود أن يكون الجواز مرتبطًا بمكافآت حقيقية (خصومات/فعاليات/شهادات)؟" />
              <FormControl><RadioQuestion options={["نعم", "لا", "ربما"]} field={field} testId="radio-passportRewards" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
        </SectionCard>

        {/* Section 5: Experience & Interaction */}
        <SectionCard index={5} icon={Sparkles} title="التجربة والتفاعل" description="كيف تفضل أن تكون تجربتك مع التطبيق" colorClass="primary">
          <FormField control={form.control} name="livingExperienceMethod" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="ما الطريقة التي تجعلك تشعر بأنك 'تعيش' العادة فعلًا؟" />
              <SelectQuestion options={["تقمص شخصية", "اتخاذ قرارات", "تفاعل صوتي", "واقع معزز", "تحديات عملية"]} field={field} testId="select-livingExperienceMethod" />
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="biggestBarrier" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="ما أكبر عائق قد يمنعك من استخدام التطبيق؟" />
              <SelectQuestion options={["الملل", "صعوبة الاستخدام", "طول المحتوى", "ضعف المكافآت", "عدم الاهتمام بالموضوع"]} field={field} testId="select-biggestBarrier" />
              <FormMessage />
            </FormItem>
          )} />
        </SectionCard>

        {/* Section 6: Platform Type */}
        <SectionCard index={6} icon={Monitor} title="نوع المنصة" description="تفضيلاتك حول نوع المنصة والألعاب" colorClass="accent">
          <FormField control={form.control} name="platformPreference" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="كيف تفضل أن تكون اللعبة؟" />
              <FormControl><RadioQuestion options={["تطبيق رقمي على الجوال", "لعبة لوحية واقعية", "مزيج بين الاثنين", "لا فرق لدي"]} field={field} testId="radio-platformPreference" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="digitalFeatureAttraction" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="إذا كانت اللعبة رقمية، ما أكثر ميزة تجذبك فيها؟" />
              <SelectQuestion options={["رسوم متحركة", "أصوات ومؤثرات", "تفاعل مباشر", "منافسة أونلاين", "سهولة الوصول"]} field={field} testId="select-digitalFeatureAttraction" />
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="boardGameAttraction" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="إذا كانت اللعبة لوحية، ما الذي يجذبك فيها؟" />
              <SelectQuestion options={["اللعب مع العائلة", "أجواء اجتماعية", "ملمس وتجربة واقعية", "تقليل وقت الشاشة"]} field={field} testId="select-boardGameAttraction" />
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="dailyGamingHours" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="كم ساعة تقضي يوميًا على الألعاب الرقمية؟" />
              <FormControl><RadioQuestion options={["أقل من ساعة", "1–2 ساعة", "3–4 ساعات", "أكثر من 4 ساعات", "لا ألعب ألعاب رقمية"]} field={field} testId="radio-dailyGamingHours" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="digitalLearningBetter" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="هل تشعر أن الألعاب الرقمية تساعدك على التعلم أكثر من الألعاب التقليدية؟" />
              <FormControl><RadioQuestion options={["نعم", "لا", "حسب التصميم", "لا أعرف"]} field={field} testId="radio-digitalLearningBetter" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="gameChoiceFactor" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="ما العامل الأهم في اختيارك لنوع اللعبة؟" />
              <SelectQuestion options={["المرح", "التعلم", "التفاعل الاجتماعي", "الجوائز", "سهولة الاستخدام"]} field={field} testId="select-gameChoiceFactor" />
              <FormMessage />
            </FormItem>
          )} />
        </SectionCard>

        {/* Section 7: FIFA World Cup 2034 */}
        <SectionCard index={7} icon={Trophy} title="كأس العالم 2034" description="رأيك حول تجربة كأس العالم في المملكة العربية السعودية" colorClass="primary">
          <FormField control={form.control} name="worldCupInterest" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="ما مدى اهتمامك بمتابعة أو حضور كأس العالم 2034 في المملكة؟" />
              <FormControl><RadioQuestion options={["مرتفع جدًا", "مرتفع", "متوسط", "منخفض", "لا أهتم"]} field={field} testId="radio-worldCupInterest" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="worldCupCulturalVisit" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="هل ترى أن استضافة المملكة لكأس العالم 2034 تزيد رغبتك في زيارة مواقع ثقافية وتراثية أثناء رحلتك؟" />
              <FormControl><RadioQuestion options={["نعم جدًا", "نعم", "ربما", "لا"]} field={field} testId="radio-worldCupCulturalVisit" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="worldCupGameVersion" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="هل تفضل وجود نسخة خاصة من اللعبة مرتبطة بكأس العالم 2034؟" />
              <FormControl><RadioQuestion options={["نعم", "لا", "لا يهمني"]} field={field} testId="radio-worldCupGameVersion" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="worldCupContentType" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="ما نوع المحتوى الذي تود رؤيته ضمن تجربة مرتبطة بكأس العالم؟" />
              <SelectQuestion options={["تحديات مرتبطة بالمدن المستضيفة", "معلومات عن ثقافة كل منطقة", "قصص عن الضيافة السعودية", "مسابقات بين مشجعي الدول", "خرائط تفاعلية للملاعب والمعالم"]} field={field} testId="select-worldCupContentType" hasOther showOther={showOther.worldCupContentType} onOther={() => setShowOther(p => ({ ...p, worldCupContentType: true }))} onBack={() => { setShowOther(p => ({ ...p, worldCupContentType: false })); field.onChange(""); }} />
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="worldCupCulturalStamps" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="هل تحفزك فكرة جمع 'أختام ثقافية' عند زيارة مدن كأس العالم؟" />
              <FormControl><RadioQuestion options={["نعم جدًا", "نعم", "محايد", "لا"]} field={field} testId="radio-worldCupCulturalStamps" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="worldCupBesideMatches" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="عند زيارتك للمملكة خلال كأس العالم، ما الذي تبحث عنه بجانب حضور المباريات؟" />
              <SelectQuestion options={["تجارب ثقافية", "فعاليات ترفيهية", "مطاعم وأطعمة محلية", "جولات سياحية", "تسوق", "لا أهتم بغير المباريات"]} field={field} testId="select-worldCupBesideMatches" />
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="worldCupAppSuggestions" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="هل تفضل أن يقترح لك التطبيق أنشطة وتجارب قريبة من الملاعب قبل أو بعد المباراة؟" />
              <FormControl><RadioQuestion options={["نعم", "لا", "ربما"]} field={field} testId="radio-worldCupAppSuggestions" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="worldCupRealRewards" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="هل تحفزك مكافآت حقيقية (خصومات – دخول فعاليات – هدايا تذكارية) مقابل إكمال تحديات ثقافية أثناء كأس العالم؟" />
              <FormControl><RadioQuestion options={["نعم جدًا", "نعم", "ربما", "لا"]} field={field} testId="radio-worldCupRealRewards" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="worldCupReturnVisit" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="هل تعتقد أن تجربتك الثقافية خلال كأس العالم قد تؤثر على قرارك بزيارة المملكة مرة أخرى مستقبلًا؟" />
              <FormControl><RadioQuestion options={["نعم", "ربما", "لا"]} field={field} testId="radio-worldCupReturnVisit" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="worldCupFanCompetition" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="هل تحب فكرة تنافس مشجعي الدول المختلفة في تحديات ثقافية أثناء كأس العالم؟" />
              <FormControl><RadioQuestion options={["نعم جدًا", "نعم", "محايد", "لا"]} field={field} testId="radio-worldCupFanCompetition" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="worldCupCulturalElement" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="ما العنصر الثقافي الذي ترغب في اكتشافه أكثر خلال كأس العالم؟" />
              <SelectQuestion options={["الضيافة", "الفنون", "الموسيقى", "العادات الاجتماعية", "التراث المعماري", "المهرجانات"]} field={field} testId="select-worldCupCulturalElement" hasOther showOther={showOther.worldCupCulturalElement} onOther={() => setShowOther(p => ({ ...p, worldCupCulturalElement: true }))} onBack={() => { setShowOther(p => ({ ...p, worldCupCulturalElement: false })); field.onChange(""); }} />
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="worldCupExperienceDepth" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="هل تفضل أن تكون التجربة الثقافية المرتبطة بكأس العالم سريعة ومختصرة، أم متعمقة وتفصيلية؟" />
              <FormControl><RadioQuestion options={["سريعة ومختصرة", "متوسطة", "متعمقة", "حسب الوقت المتاح"]} field={field} testId="radio-worldCupExperienceDepth" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
        </SectionCard>

        {/* Section 8: Open-ended */}
        <SectionCard index={8} icon={MessageSquare} title="رأيك يهمنا" description="شاركنا أفكارك ومقترحاتك بحرية (اختياري)" colorClass="accent">
          <FormField control={form.control} name="storyExperienceOpinion" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="هل ربط القصة بتجربة (مثلاً شرب القهوة مع شرح معناها) يجعل الثقافة أسهل للفهم؟" required={false} />
              <FormControl><RadioQuestion options={["نعم", "لا"]} field={field} testId="radio-storyExperienceOpinion" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="improvementSuggestion" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="برأيك، كيف يمكن تحسين فكرة لعبة عن العادات والتقاليد السعودية لتكون أكثر جذبًا لك؟" required={false} />
              <FormControl>
                <Textarea data-testid="textarea-improvementSuggestion" placeholder="اكتب رأيك هنا..." className="bg-white min-h-[100px] resize-y text-sm mt-2" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="recommendationReason" render={({ field }) => (
            <FormItem>
              <QuestionLabel num={q()} text="ما الذي قد يجعلك توصي بهذه اللعبة للآخرين؟" required={false} />
              <FormControl>
                <Textarea data-testid="textarea-recommendationReason" placeholder="اكتب رأيك هنا..." className="bg-white min-h-[100px] resize-y text-sm mt-2" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />
        </SectionCard>

        {/* Submit */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Button 
            type="submit" 
            size="lg" 
            className="w-full text-base py-6 gap-3 bg-gradient-to-l from-primary to-emerald-600 hover:from-primary/90 hover:to-emerald-600/90 text-white shadow-lg rounded-xl"
            data-testid="button-submit-survey2"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <span className="animate-spin w-5 h-5 border-2 border-white/30 border-t-white rounded-full" />
            ) : (
              <Send className="w-5 h-5" />
            )}
            {isSubmitting ? "جاري الإرسال..." : "إرسال الاستبيان"}
          </Button>
          <p className="text-center text-xs text-muted-foreground mt-3">
            شكرًا لوقتك ومشاركتك القيمة
          </p>
        </motion.div>

      </form>
    </Form>
  );
}
