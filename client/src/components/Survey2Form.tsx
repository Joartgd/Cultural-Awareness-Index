import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useLocation } from "wouter";
import { useState } from "react";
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
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { User, Heart, Gamepad2, Stamp, Sparkles, Monitor, Send, MessageSquare, Trophy } from "lucide-react";

const regionCities: Record<string, string[]> = {
  "الوسطى": ["الرياض", "بريدة", "عنيزة", "الخرج", "الدوادمي", "المجمعة", "شقراء", "الزلفي", "الأفلاج", "حوطة بني تميم"],
  "الغربية": ["جدة", "مكة المكرمة", "المدينة المنورة", "الطائف", "ينبع", "رابغ", "القنفذة", "الليث"],
  "الشرقية": ["الدمام", "الخبر", "الظهران", "الجبيل", "الأحساء", "القطيف", "حفر الباطن", "رأس تنورة", "الخفجي"],
  "الشمالية": ["تبوك", "حائل", "عرعر", "سكاكا", "رفحاء", "طريف", "دومة الجندل", "القريات"],
  "الجنوبية": ["أبها", "خميس مشيط", "نجران", "جازان", "الباحة", "بيشة", "صبيا", "أحد رفيدة", "محايل عسير", "ظهران الجنوب"],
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

export function Survey2Form() {
  const [, setLocation] = useLocation();
  const [showOtherCity, setShowOtherCity] = useState(false);
  const [showOther, setShowOther] = useState<Record<string, boolean>>({});

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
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
    }
  }

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 max-w-3xl mx-auto py-8">
        
        {/* Section 1: Demographics */}
        <motion.div initial="hidden" animate="visible" variants={fadeIn} transition={{ duration: 0.5 }}>
          <Card className="border-r-4 border-r-primary shadow-md overflow-hidden">
            <CardHeader className="bg-gradient-to-l from-primary/5 to-primary/15">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <User className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-xl text-primary">بيانات المشارك</CardTitle>
                  <CardDescription>نبدأ ببعض المعلومات الأساسية عنك</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6 pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="gender"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>الجنس <span className="text-destructive">*</span></FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-gender" className="bg-background">
                            <SelectValue placeholder="اختر الجنس" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="ذكر">ذكر</SelectItem>
                          <SelectItem value="انثى">انثى</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="age"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>العمر <span className="text-destructive">*</span></FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-age" className="bg-background">
                            <SelectValue placeholder="الفئة العمرية" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="10-15">10-15</SelectItem>
                          <SelectItem value="15-20">15-20</SelectItem>
                          <SelectItem value="20-25">20-25</SelectItem>
                          <SelectItem value="25-30">25-30</SelectItem>
                          <SelectItem value="30+">30+</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="region"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>من أي منطقة في السعودية؟ <span className="text-destructive">*</span></FormLabel>
                    <Select onValueChange={(val) => {
                      field.onChange(val);
                      form.setValue("city", "");
                      setShowOtherCity(val === "خارج السعودية");
                    }} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-region" className="bg-background">
                          <SelectValue placeholder="المنطقة" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="الوسطى">الوسطى</SelectItem>
                        <SelectItem value="الغربية">الغربية</SelectItem>
                        <SelectItem value="الشرقية">الشرقية</SelectItem>
                        <SelectItem value="الشمالية">الشمالية</SelectItem>
                        <SelectItem value="الجنوبية">الجنوبية</SelectItem>
                        <SelectItem value="خارج السعودية">خارج السعودية</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="city"
                render={({ field }) => {
                  const selectedRegion = form.watch("region");
                  const cities = selectedRegion ? (regionCities[selectedRegion] || []) : [];
                  const isOutside = selectedRegion === "خارج السعودية";

                  return (
                    <FormItem>
                      <FormLabel>من أي مدينة؟ <span className="text-destructive">*</span></FormLabel>
                      {!showOtherCity && !isOutside ? (
                        <Select 
                          onValueChange={(val) => {
                            if (val === "__other__") {
                              setShowOtherCity(true);
                              field.onChange("");
                            } else {
                              field.onChange(val);
                            }
                          }} 
                          value={field.value}
                          disabled={!selectedRegion}
                        >
                          <FormControl>
                            <SelectTrigger data-testid="select-city" className="bg-background">
                              <SelectValue placeholder={selectedRegion ? "اختر المدينة" : "اختر المنطقة أولاً"} />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {cities.map((city) => (
                              <SelectItem key={city} value={city}>{city}</SelectItem>
                            ))}
                            <SelectItem value="__other__">أخرى (اكتب اسم المدينة)</SelectItem>
                          </SelectContent>
                        </Select>
                      ) : (
                        <div className="flex gap-2">
                          <FormControl>
                            <Input 
                              data-testid="input-city"
                              placeholder="اكتب اسم المدينة..." 
                              {...field} 
                              className="bg-background flex-1"
                            />
                          </FormControl>
                          {!isOutside && (
                            <Button 
                              type="button" 
                              variant="outline" 
                              size="sm"
                              data-testid="button-back-city-list"
                              onClick={() => {
                                setShowOtherCity(false);
                                field.onChange("");
                              }}
                            >
                              العودة للقائمة
                            </Button>
                          )}
                        </div>
                      )}
                      <FormMessage />
                    </FormItem>
                  );
                }}
              />

            </CardContent>
          </Card>
        </motion.div>

        {/* Section 2: Interest Questions */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ duration: 0.5 }}>
          <Card className="border-r-4 border-r-accent shadow-md overflow-hidden">
            <CardHeader className="bg-gradient-to-l from-accent/5 to-accent/15">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Heart className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <CardTitle className="text-xl text-primary">أسئلة عن الاهتمام بالموضوع</CardTitle>
                  <CardDescription>نود معرفة مدى اهتمامك بالتراث والعادات</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-8 pt-6">

              <FormField
                control={form.control}
                name="interestLevel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ما مدى اهتمامك بالتعرّف على العادات والتقاليد السعودية؟</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                        data-testid="radio-interestLevel"
                      >
                        {["مرتفع جدًا", "مرتفع", "متوسط", "منخفض", "لا أهتم"].map((val) => (
                          <FormItem key={val} className="flex items-center space-x-3 space-x-reverse">
                            <FormControl>
                              <RadioGroupItem value={val} data-testid={`radio-interestLevel-${val}`} />
                            </FormControl>
                            <FormLabel className="font-normal cursor-pointer text-foreground/80">{val}</FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="heritageAttraction"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ما أكثر ما يجذبك في التراث السعودي؟</FormLabel>
                    {!showOther.heritageAttraction ? (
                      <Select onValueChange={(val) => {
                        if (val === "__other__") {
                          setShowOther(prev => ({ ...prev, heritageAttraction: true }));
                          field.onChange("");
                        } else {
                          field.onChange(val);
                        }
                      }} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-heritageAttraction" className="bg-background">
                            <SelectValue placeholder="اختر إجابة" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="العادات الاجتماعية">العادات الاجتماعية</SelectItem>
                          <SelectItem value="الأزياء">الأزياء</SelectItem>
                          <SelectItem value="الأطعمة">الأطعمة</SelectItem>
                          <SelectItem value="القصص الشعبية">القصص الشعبية</SelectItem>
                          <SelectItem value="الحِرف">الحِرف</SelectItem>
                          <SelectItem value="المناسبات">المناسبات</SelectItem>
                          <SelectItem value="__other__">أخرى</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      <div className="flex gap-2">
                        <FormControl>
                          <Input data-testid="input-heritageAttraction-other" placeholder="اكتب إجابتك..." {...field} className="bg-background flex-1" />
                        </FormControl>
                        <Button type="button" variant="outline" size="sm" data-testid="button-back-heritageAttraction" onClick={() => { setShowOther(prev => ({ ...prev, heritageAttraction: false })); field.onChange(""); }}>
                          العودة للقائمة
                        </Button>
                      </div>
                    )}
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="heritageVisitExperience"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>هل سبق لك زيارة موقع تراثي أو متحف؟ وكيف كانت تجربتك؟</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                        data-testid="radio-heritageVisitExperience"
                      >
                        {["تفاعلية جدًا", "جيدة", "عادية", "مملة", "لم أزر من قبل"].map((val) => (
                          <FormItem key={val} className="flex items-center space-x-3 space-x-reverse">
                            <FormControl>
                              <RadioGroupItem value={val} data-testid={`radio-heritageVisitExperience-${val}`} />
                            </FormControl>
                            <FormLabel className="font-normal cursor-pointer text-foreground/80">{val}</FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="contentEngagementReason"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ما السبب الرئيسي الذي قد يجعلك تتفاعل مع محتوى عن العادات؟</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-contentEngagementReason" className="bg-background">
                          <SelectValue placeholder="اختر إجابة" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="طريقة العرض">طريقة العرض</SelectItem>
                        <SelectItem value="وجود لعبة/تحدي">وجود لعبة/تحدي</SelectItem>
                        <SelectItem value="مكافآت">مكافآت</SelectItem>
                        <SelectItem value="قصص مشوقة">قصص مشوقة</SelectItem>
                        <SelectItem value="مشاركة مع الأصدقاء">مشاركة مع الأصدقاء</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

            </CardContent>
          </Card>
        </motion.div>

        {/* Section 3: Game Style Preferences */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ duration: 0.5 }}>
          <Card className="border-r-4 border-r-primary shadow-md overflow-hidden">
            <CardHeader className="bg-gradient-to-l from-primary/5 to-primary/15">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Gamepad2 className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-xl text-primary">تفضيلات أسلوب اللعبة</CardTitle>
                  <CardDescription>ساعدنا في تصميم تجربة اللعب المثالية</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-8 pt-6">

              <FormField
                control={form.control}
                name="preferredGameType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>أي نوع من الألعاب تفضل داخل التطبيق؟</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-preferredGameType" className="bg-background">
                          <SelectValue placeholder="اختر إجابة" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="مغامرات وقصص">مغامرات وقصص</SelectItem>
                        <SelectItem value="تحديات وأسئلة">تحديات وأسئلة</SelectItem>
                        <SelectItem value="محاكاة أدوار">محاكاة أدوار</SelectItem>
                        <SelectItem value="تجميع نقاط ومكافآت">تجميع نقاط ومكافآت</SelectItem>
                        <SelectItem value="منافسة مع الآخرين">منافسة مع الآخرين</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="gamePlayMode"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>هل تفضل أن تكون اللعبة فردية أم جماعية؟</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                        data-testid="radio-gamePlayMode"
                      >
                        {["فردية", "جماعية", "الاثنين معًا"].map((val) => (
                          <FormItem key={val} className="flex items-center space-x-3 space-x-reverse">
                            <FormControl>
                              <RadioGroupItem value={val} data-testid={`radio-gamePlayMode-${val}`} />
                            </FormControl>
                            <FormLabel className="font-normal cursor-pointer text-foreground/80">{val}</FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="sessionDuration"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>كم المدة المناسبة للجلسة الواحدة داخل اللعبة؟</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                        data-testid="radio-sessionDuration"
                      >
                        {["5–10 دقائق", "10–20 دقيقة", "20–30 دقيقة", "أكثر من 30 دقيقة"].map((val) => (
                          <FormItem key={val} className="flex items-center space-x-3 space-x-reverse">
                            <FormControl>
                              <RadioGroupItem value={val} data-testid={`radio-sessionDuration-${val}`} />
                            </FormControl>
                            <FormLabel className="font-normal cursor-pointer text-foreground/80">{val}</FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="continuationMotivation"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ما الذي يشجعك على الاستمرار في اللعبة؟</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-continuationMotivation" className="bg-background">
                          <SelectValue placeholder="اختر إجابة" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="نظام مستويات">نظام مستويات</SelectItem>
                        <SelectItem value="مكافآت رقمية">مكافآت رقمية</SelectItem>
                        <SelectItem value="ترتيب تنافسي">ترتيب تنافسي</SelectItem>
                        <SelectItem value="فتح مناطق جديدة">فتح مناطق جديدة</SelectItem>
                        <SelectItem value="تخصيص شخصية">تخصيص شخصية</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="experienceStyle"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>هل تفضل أن تكون التجربة واقعية تحاكي العادة كما هي، أم مبسطة بطريقة عصرية؟</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                        data-testid="radio-experienceStyle"
                      >
                        {["واقعية جدًا", "مزيج بين الواقعي والعصري", "عصرية بالكامل"].map((val) => (
                          <FormItem key={val} className="flex items-center space-x-3 space-x-reverse">
                            <FormControl>
                              <RadioGroupItem value={val} data-testid={`radio-experienceStyle-${val}`} />
                            </FormControl>
                            <FormLabel className="font-normal cursor-pointer text-foreground/80">{val}</FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="challengeLevel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ما مستوى التحدي الذي تفضله؟</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                        data-testid="radio-challengeLevel"
                      >
                        {["سهل", "متوسط", "صعب", "متدرج حسب التقدم"].map((val) => (
                          <FormItem key={val} className="flex items-center space-x-3 space-x-reverse">
                            <FormControl>
                              <RadioGroupItem value={val} data-testid={`radio-challengeLevel-${val}`} />
                            </FormControl>
                            <FormLabel className="font-normal cursor-pointer text-foreground/80">{val}</FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

            </CardContent>
          </Card>
        </motion.div>

        {/* Section 4: Cultural Passport */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ duration: 0.5 }}>
          <Card className="border-r-4 border-r-accent shadow-md overflow-hidden">
            <CardHeader className="bg-gradient-to-l from-accent/5 to-accent/15">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Stamp className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <CardTitle className="text-xl text-primary">الجواز الثقافي</CardTitle>
                  <CardDescription>رأيك في فكرة الجواز الثقافي</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-8 pt-6">

              <FormField
                control={form.control}
                name="culturalPassportInterest"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>هل تحب فكرة وجود 'جواز ثقافي' يجمع إنجازاتك في تجربة العادات؟</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                        data-testid="radio-culturalPassportInterest"
                      >
                        {["نعم جدًا", "نعم", "محايد", "لا"].map((val) => (
                          <FormItem key={val} className="flex items-center space-x-3 space-x-reverse">
                            <FormControl>
                              <RadioGroupItem value={val} data-testid={`radio-culturalPassportInterest-${val}`} />
                            </FormControl>
                            <FormLabel className="font-normal cursor-pointer text-foreground/80">{val}</FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="passportContent"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ماذا تفضل أن يحتوي الجواز الثقافي؟</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-passportContent" className="bg-background">
                          <SelectValue placeholder="اختر إجابة" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="أختام مناطق">أختام مناطق</SelectItem>
                        <SelectItem value="شارات إنجاز">شارات إنجاز</SelectItem>
                        <SelectItem value="معلومات مختصرة">معلومات مختصرة</SelectItem>
                        <SelectItem value="قصص مرتبطة">قصص مرتبطة</SelectItem>
                        <SelectItem value="صور رمزية">صور رمزية</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="passportRewards"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>هل تود أن يكون الجواز مرتبطًا بمكافآت حقيقية (خصومات/فعاليات/شهادات)؟</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                        data-testid="radio-passportRewards"
                      >
                        {["نعم", "لا", "ربما"].map((val) => (
                          <FormItem key={val} className="flex items-center space-x-3 space-x-reverse">
                            <FormControl>
                              <RadioGroupItem value={val} data-testid={`radio-passportRewards-${val}`} />
                            </FormControl>
                            <FormLabel className="font-normal cursor-pointer text-foreground/80">{val}</FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

            </CardContent>
          </Card>
        </motion.div>

        {/* Section 5: Experience & Interaction */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ duration: 0.5 }}>
          <Card className="border-r-4 border-r-primary shadow-md overflow-hidden">
            <CardHeader className="bg-gradient-to-l from-primary/5 to-primary/15">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-xl text-primary">التجربة والتفاعل</CardTitle>
                  <CardDescription>كيف تفضل أن تكون تجربتك مع التطبيق</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-8 pt-6">

              <FormField
                control={form.control}
                name="livingExperienceMethod"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ما الطريقة التي تجعلك تشعر بأنك 'تعيش' العادة فعلًا؟</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-livingExperienceMethod" className="bg-background">
                          <SelectValue placeholder="اختر إجابة" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="تقمص شخصية">تقمص شخصية</SelectItem>
                        <SelectItem value="اتخاذ قرارات">اتخاذ قرارات</SelectItem>
                        <SelectItem value="تفاعل صوتي">تفاعل صوتي</SelectItem>
                        <SelectItem value="واقع معزز">واقع معزز</SelectItem>
                        <SelectItem value="تحديات عملية">تحديات عملية</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="biggestBarrier"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ما أكبر عائق قد يمنعك من استخدام التطبيق؟</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-biggestBarrier" className="bg-background">
                          <SelectValue placeholder="اختر إجابة" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="الملل">الملل</SelectItem>
                        <SelectItem value="صعوبة الاستخدام">صعوبة الاستخدام</SelectItem>
                        <SelectItem value="طول المحتوى">طول المحتوى</SelectItem>
                        <SelectItem value="ضعف المكافآت">ضعف المكافآت</SelectItem>
                        <SelectItem value="عدم الاهتمام بالموضوع">عدم الاهتمام بالموضوع</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

            </CardContent>
          </Card>
        </motion.div>

        {/* Section 6: Platform Type */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ duration: 0.5 }}>
          <Card className="border-r-4 border-r-accent shadow-md overflow-hidden">
            <CardHeader className="bg-gradient-to-l from-accent/5 to-accent/15">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Monitor className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <CardTitle className="text-xl text-primary">نوع المنصة</CardTitle>
                  <CardDescription>تفضيلاتك حول نوع المنصة والألعاب</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-8 pt-6">

              <FormField
                control={form.control}
                name="platformPreference"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>كيف تفضل أن تكون اللعبة؟</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                        data-testid="radio-platformPreference"
                      >
                        {["تطبيق رقمي على الجوال", "لعبة لوحية واقعية", "مزيج بين الاثنين", "لا فرق لدي"].map((val) => (
                          <FormItem key={val} className="flex items-center space-x-3 space-x-reverse">
                            <FormControl>
                              <RadioGroupItem value={val} data-testid={`radio-platformPreference-${val}`} />
                            </FormControl>
                            <FormLabel className="font-normal cursor-pointer text-foreground/80">{val}</FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="digitalFeatureAttraction"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>إذا كانت اللعبة رقمية، ما أكثر ميزة تجذبك فيها؟</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-digitalFeatureAttraction" className="bg-background">
                          <SelectValue placeholder="اختر إجابة" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="رسوم متحركة">رسوم متحركة</SelectItem>
                        <SelectItem value="أصوات ومؤثرات">أصوات ومؤثرات</SelectItem>
                        <SelectItem value="تفاعل مباشر">تفاعل مباشر</SelectItem>
                        <SelectItem value="منافسة أونلاين">منافسة أونلاين</SelectItem>
                        <SelectItem value="سهولة الوصول">سهولة الوصول</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="boardGameAttraction"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>إذا كانت اللعبة لوحية، ما الذي يجذبك فيها؟</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-boardGameAttraction" className="bg-background">
                          <SelectValue placeholder="اختر إجابة" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="اللعب مع العائلة">اللعب مع العائلة</SelectItem>
                        <SelectItem value="أجواء اجتماعية">أجواء اجتماعية</SelectItem>
                        <SelectItem value="ملمس وتجربة واقعية">ملمس وتجربة واقعية</SelectItem>
                        <SelectItem value="تقليل وقت الشاشة">تقليل وقت الشاشة</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Separator className="my-4" />

              <FormField
                control={form.control}
                name="dailyGamingHours"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>كم ساعة تقضي يوميًا على الألعاب الرقمية؟</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                        data-testid="radio-dailyGamingHours"
                      >
                        {["أقل من ساعة", "1–2 ساعة", "3–4 ساعات", "أكثر من 4 ساعات", "لا ألعب ألعاب رقمية"].map((val) => (
                          <FormItem key={val} className="flex items-center space-x-3 space-x-reverse">
                            <FormControl>
                              <RadioGroupItem value={val} data-testid={`radio-dailyGamingHours-${val}`} />
                            </FormControl>
                            <FormLabel className="font-normal cursor-pointer text-foreground/80">{val}</FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="digitalLearningBetter"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>هل تشعر أن الألعاب الرقمية تساعدك على التعلم أكثر من الألعاب التقليدية؟</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                        data-testid="radio-digitalLearningBetter"
                      >
                        {["نعم", "لا", "حسب التصميم", "لا أعرف"].map((val) => (
                          <FormItem key={val} className="flex items-center space-x-3 space-x-reverse">
                            <FormControl>
                              <RadioGroupItem value={val} data-testid={`radio-digitalLearningBetter-${val}`} />
                            </FormControl>
                            <FormLabel className="font-normal cursor-pointer text-foreground/80">{val}</FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="gameChoiceFactor"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ما العامل الأهم في اختيارك لنوع اللعبة؟</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-gameChoiceFactor" className="bg-background">
                          <SelectValue placeholder="اختر إجابة" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="المرح">المرح</SelectItem>
                        <SelectItem value="التعلم">التعلم</SelectItem>
                        <SelectItem value="التفاعل الاجتماعي">التفاعل الاجتماعي</SelectItem>
                        <SelectItem value="الجوائز">الجوائز</SelectItem>
                        <SelectItem value="سهولة الاستخدام">سهولة الاستخدام</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

            </CardContent>
          </Card>
        </motion.div>

        {/* Section 7: FIFA World Cup 2034 */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ duration: 0.5 }}>
          <Card className="border-r-4 border-r-primary shadow-md overflow-hidden">
            <CardHeader className="bg-gradient-to-l from-primary/5 to-primary/15">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Trophy className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-xl text-primary">كأس العالم 2034</CardTitle>
                  <CardDescription>رأيك حول تجربة كأس العالم في المملكة العربية السعودية</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-8 pt-6">

              <FormField
                control={form.control}
                name="worldCupInterest"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ما مدى اهتمامك بمتابعة أو حضور كأس العالم 2034 في المملكة؟</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                        data-testid="radio-worldCupInterest"
                      >
                        {["مرتفع جدًا", "مرتفع", "متوسط", "منخفض", "لا أهتم"].map((val) => (
                          <FormItem key={val} className="flex items-center space-x-3 space-x-reverse">
                            <FormControl>
                              <RadioGroupItem value={val} data-testid={`radio-worldCupInterest-${val}`} />
                            </FormControl>
                            <FormLabel className="font-normal cursor-pointer text-foreground/80">{val}</FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="worldCupCulturalVisit"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>هل ترى أن استضافة المملكة لكأس العالم 2034 تزيد رغبتك في زيارة مواقع ثقافية وتراثية أثناء رحلتك؟</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                        data-testid="radio-worldCupCulturalVisit"
                      >
                        {["نعم جدًا", "نعم", "ربما", "لا"].map((val) => (
                          <FormItem key={val} className="flex items-center space-x-3 space-x-reverse">
                            <FormControl>
                              <RadioGroupItem value={val} data-testid={`radio-worldCupCulturalVisit-${val}`} />
                            </FormControl>
                            <FormLabel className="font-normal cursor-pointer text-foreground/80">{val}</FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="worldCupGameVersion"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>هل تفضل وجود نسخة خاصة من اللعبة مرتبطة بكأس العالم 2034؟</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                        data-testid="radio-worldCupGameVersion"
                      >
                        {["نعم", "لا", "لا يهمني"].map((val) => (
                          <FormItem key={val} className="flex items-center space-x-3 space-x-reverse">
                            <FormControl>
                              <RadioGroupItem value={val} data-testid={`radio-worldCupGameVersion-${val}`} />
                            </FormControl>
                            <FormLabel className="font-normal cursor-pointer text-foreground/80">{val}</FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="worldCupContentType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ما نوع المحتوى الذي تود رؤيته ضمن تجربة مرتبطة بكأس العالم؟</FormLabel>
                    {!showOther.worldCupContentType ? (
                      <Select onValueChange={(val) => {
                        if (val === "__other__") {
                          setShowOther(prev => ({ ...prev, worldCupContentType: true }));
                          field.onChange("");
                        } else {
                          field.onChange(val);
                        }
                      }} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-worldCupContentType" className="bg-background">
                            <SelectValue placeholder="اختر إجابة" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="تحديات مرتبطة بالمدن المستضيفة">تحديات مرتبطة بالمدن المستضيفة</SelectItem>
                          <SelectItem value="معلومات عن ثقافة كل منطقة">معلومات عن ثقافة كل منطقة</SelectItem>
                          <SelectItem value="قصص عن الضيافة السعودية">قصص عن الضيافة السعودية</SelectItem>
                          <SelectItem value="مسابقات بين مشجعي الدول">مسابقات بين مشجعي الدول</SelectItem>
                          <SelectItem value="خرائط تفاعلية للملاعب والمعالم">خرائط تفاعلية للملاعب والمعالم</SelectItem>
                          <SelectItem value="__other__">أخرى</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      <div className="flex gap-2">
                        <FormControl>
                          <Input data-testid="input-worldCupContentType-other" placeholder="اكتب إجابتك..." {...field} className="bg-background flex-1" />
                        </FormControl>
                        <Button type="button" variant="outline" size="sm" data-testid="button-back-worldCupContentType" onClick={() => { setShowOther(prev => ({ ...prev, worldCupContentType: false })); field.onChange(""); }}>
                          العودة للقائمة
                        </Button>
                      </div>
                    )}
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="worldCupCulturalStamps"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>هل تحفزك فكرة جمع "أختام ثقافية" عند زيارة مدن كأس العالم؟</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                        data-testid="radio-worldCupCulturalStamps"
                      >
                        {["نعم جدًا", "نعم", "محايد", "لا"].map((val) => (
                          <FormItem key={val} className="flex items-center space-x-3 space-x-reverse">
                            <FormControl>
                              <RadioGroupItem value={val} data-testid={`radio-worldCupCulturalStamps-${val}`} />
                            </FormControl>
                            <FormLabel className="font-normal cursor-pointer text-foreground/80">{val}</FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="worldCupBesideMatches"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>عند زيارتك للمملكة خلال كأس العالم، ما الذي تبحث عنه بجانب حضور المباريات؟</FormLabel>
                    {!showOther.worldCupBesideMatches ? (
                      <Select onValueChange={(val) => {
                        if (val === "__other__") {
                          setShowOther(prev => ({ ...prev, worldCupBesideMatches: true }));
                          field.onChange("");
                        } else {
                          field.onChange(val);
                        }
                      }} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-worldCupBesideMatches" className="bg-background">
                            <SelectValue placeholder="اختر إجابة" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="تجارب ثقافية">تجارب ثقافية</SelectItem>
                          <SelectItem value="فعاليات ترفيهية">فعاليات ترفيهية</SelectItem>
                          <SelectItem value="مطاعم وأطعمة محلية">مطاعم وأطعمة محلية</SelectItem>
                          <SelectItem value="جولات سياحية">جولات سياحية</SelectItem>
                          <SelectItem value="تسوق">تسوق</SelectItem>
                          <SelectItem value="لا أهتم بغير المباريات">لا أهتم بغير المباريات</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      <div className="flex gap-2">
                        <FormControl>
                          <Input data-testid="input-worldCupBesideMatches-other" placeholder="اكتب إجابتك..." {...field} className="bg-background flex-1" />
                        </FormControl>
                        <Button type="button" variant="outline" size="sm" data-testid="button-back-worldCupBesideMatches" onClick={() => { setShowOther(prev => ({ ...prev, worldCupBesideMatches: false })); field.onChange(""); }}>
                          العودة للقائمة
                        </Button>
                      </div>
                    )}
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="worldCupAppSuggestions"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>هل تفضل أن يقترح لك التطبيق أنشطة وتجارب قريبة من الملاعب قبل أو بعد المباراة؟</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                        data-testid="radio-worldCupAppSuggestions"
                      >
                        {["نعم", "لا", "ربما"].map((val) => (
                          <FormItem key={val} className="flex items-center space-x-3 space-x-reverse">
                            <FormControl>
                              <RadioGroupItem value={val} data-testid={`radio-worldCupAppSuggestions-${val}`} />
                            </FormControl>
                            <FormLabel className="font-normal cursor-pointer text-foreground/80">{val}</FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="worldCupRealRewards"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>هل تحفزك مكافآت حقيقية (خصومات – دخول فعاليات – هدايا تذكارية) مقابل إكمال تحديات ثقافية أثناء كأس العالم؟</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                        data-testid="radio-worldCupRealRewards"
                      >
                        {["نعم جدًا", "نعم", "ربما", "لا"].map((val) => (
                          <FormItem key={val} className="flex items-center space-x-3 space-x-reverse">
                            <FormControl>
                              <RadioGroupItem value={val} data-testid={`radio-worldCupRealRewards-${val}`} />
                            </FormControl>
                            <FormLabel className="font-normal cursor-pointer text-foreground/80">{val}</FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="worldCupReturnVisit"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>هل تعتقد أن تجربتك الثقافية خلال كأس العالم قد تؤثر على قرارك بزيارة المملكة مرة أخرى مستقبلًا؟</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                        data-testid="radio-worldCupReturnVisit"
                      >
                        {["نعم", "ربما", "لا"].map((val) => (
                          <FormItem key={val} className="flex items-center space-x-3 space-x-reverse">
                            <FormControl>
                              <RadioGroupItem value={val} data-testid={`radio-worldCupReturnVisit-${val}`} />
                            </FormControl>
                            <FormLabel className="font-normal cursor-pointer text-foreground/80">{val}</FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="worldCupFanCompetition"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>هل تحب فكرة تنافس مشجعي الدول المختلفة في تحديات ثقافية أثناء كأس العالم؟</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                        data-testid="radio-worldCupFanCompetition"
                      >
                        {["نعم جدًا", "نعم", "محايد", "لا"].map((val) => (
                          <FormItem key={val} className="flex items-center space-x-3 space-x-reverse">
                            <FormControl>
                              <RadioGroupItem value={val} data-testid={`radio-worldCupFanCompetition-${val}`} />
                            </FormControl>
                            <FormLabel className="font-normal cursor-pointer text-foreground/80">{val}</FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="worldCupCulturalElement"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ما العنصر الثقافي الذي ترغب في اكتشافه أكثر خلال كأس العالم؟</FormLabel>
                    {!showOther.worldCupCulturalElement ? (
                      <Select onValueChange={(val) => {
                        if (val === "__other__") {
                          setShowOther(prev => ({ ...prev, worldCupCulturalElement: true }));
                          field.onChange("");
                        } else {
                          field.onChange(val);
                        }
                      }} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-worldCupCulturalElement" className="bg-background">
                            <SelectValue placeholder="اختر إجابة" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="الضيافة">الضيافة</SelectItem>
                          <SelectItem value="الفنون">الفنون</SelectItem>
                          <SelectItem value="الموسيقى">الموسيقى</SelectItem>
                          <SelectItem value="العادات الاجتماعية">العادات الاجتماعية</SelectItem>
                          <SelectItem value="التراث المعماري">التراث المعماري</SelectItem>
                          <SelectItem value="المهرجانات">المهرجانات</SelectItem>
                          <SelectItem value="__other__">أخرى</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      <div className="flex gap-2">
                        <FormControl>
                          <Input data-testid="input-worldCupCulturalElement-other" placeholder="اكتب إجابتك..." {...field} className="bg-background flex-1" />
                        </FormControl>
                        <Button type="button" variant="outline" size="sm" data-testid="button-back-worldCupCulturalElement" onClick={() => { setShowOther(prev => ({ ...prev, worldCupCulturalElement: false })); field.onChange(""); }}>
                          العودة للقائمة
                        </Button>
                      </div>
                    )}
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="worldCupExperienceDepth"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>هل تفضل أن تكون التجربة الثقافية المرتبطة بكأس العالم سريعة ومختصرة، أم متعمقة وتفصيلية؟</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                        data-testid="radio-worldCupExperienceDepth"
                      >
                        {["سريعة ومختصرة", "متوسطة", "متعمقة", "حسب الوقت المتاح"].map((val) => (
                          <FormItem key={val} className="flex items-center space-x-3 space-x-reverse">
                            <FormControl>
                              <RadioGroupItem value={val} data-testid={`radio-worldCupExperienceDepth-${val}`} />
                            </FormControl>
                            <FormLabel className="font-normal cursor-pointer text-foreground/80">{val}</FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

            </CardContent>
          </Card>
        </motion.div>

        {/* Section 8: Open-ended Questions */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ duration: 0.5 }}>
          <Card className="border-r-4 border-r-primary shadow-md overflow-hidden">
            <CardHeader className="bg-gradient-to-l from-primary/5 to-primary/15">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-xl text-primary">رأيك يهمنا</CardTitle>
                  <CardDescription>شاركنا أفكارك ومقترحاتك بحرية</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-8 pt-6">

              <FormField
                control={form.control}
                name="storyExperienceOpinion"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>هل ربط القصة بتجربة (مثلاً شرب القهوة مع شرح معناها) يجعل الثقافة أسهل للفهم؟</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                        data-testid="radio-storyExperienceOpinion"
                      >
                        {["نعم", "لا"].map((val) => (
                          <FormItem key={val} className="flex items-center space-x-3 space-x-reverse">
                            <FormControl>
                              <RadioGroupItem value={val} data-testid={`radio-storyExperienceOpinion-${val}`} />
                            </FormControl>
                            <FormLabel className="font-normal cursor-pointer text-foreground/80">{val}</FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="improvementSuggestion"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>برأيك، كيف يمكن تحسين فكرة لعبة عن العادات والتقاليد السعودية لتكون أكثر جذبًا لك؟</FormLabel>
                    <FormControl>
                      <Textarea
                        data-testid="textarea-improvementSuggestion"
                        placeholder="اكتب رأيك هنا..."
                        className="bg-background min-h-[120px] resize-y"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="recommendationReason"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ما الذي قد يجعلك توصي بهذه اللعبة للآخرين؟</FormLabel>
                    <FormControl>
                      <Textarea
                        data-testid="textarea-recommendationReason"
                        placeholder="اكتب رأيك هنا..."
                        className="bg-background min-h-[120px] resize-y"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

            </CardContent>
          </Card>
        </motion.div>

        {/* Submit Button */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ duration: 0.5 }}>
          <Button 
            type="submit" 
            size="lg" 
            className="w-full text-lg py-6 gap-3 bg-primary hover:bg-primary/90 shadow-lg"
            data-testid="button-submit-survey2"
          >
            <Send className="w-5 h-5" />
            إرسال الاستبيان
          </Button>
        </motion.div>

      </form>
    </Form>
  );
}