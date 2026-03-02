import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useLocation } from "wouter";
import { useState } from "react";
import { motion } from "framer-motion";
import { useSurvey } from "@/lib/survey-store";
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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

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
  knowledgeLevel: z.string({ required_error: "مطلوب" }),
  identityRepresentation: z.string({ required_error: "مطلوب" }),
  mostImportantHabit: z.string({ required_error: "مطلوب" }),
  lackOfCulturalMeans: z.string({ required_error: "مطلوب" }),
  understandingScore: z.coerce.number().min(1).max(5),
  coffeeReasonScore: z.coerce.number().min(1).max(5),
  educationScore: z.coerce.number().min(1).max(5),
  knowledgeSource: z.string({ required_error: "مطلوب" }),
  habitsDisappearing: z.string({ required_error: "مطلوب" }),
  newGenInterest: z.string({ required_error: "مطلوب" }),
  participatedInEvent: z.string({ required_error: "مطلوب" }),
  visualsAttractive: z.string({ required_error: "مطلوب" }),
  preferredVisualStyle: z.string({ required_error: "مطلوب" }),
  preferredCulturalElement: z.string({ required_error: "مطلوب" }),
  preservationMethod: z.string({ required_error: "مطلوب" }),
  visualContentOpinion: z.string({ required_error: "مطلوب" }),
  regionalStoriesInterest: z.string({ required_error: "مطلوب" }),
  transmissionImportance: z.string({ required_error: "مطلوب" }),
  touristClarity: z.string({ required_error: "مطلوب" }),
  touristConfusion: z.string({ required_error: "مطلوب" }),
  touristAttraction: z.string({ required_error: "مطلوب" }),
  touristExperienceReal: z.string({ required_error: "مطلوب" }),
  touristIntroductionMethod: z.string({ required_error: "مطلوب" }),
  touristVisualImportance: z.string({ required_error: "مطلوب" }),
  storyExperienceLink: z.string({ required_error: "مطلوب" }),
  newGenMissing: z.string().min(1, "مطلوب"),
  touristMustKnow: z.string().min(1, "مطلوب"),
});

export function SurveyForm() {
  const [, setLocation] = useLocation();
  const { addResponse } = useSurvey();
  const [showOtherCity, setShowOtherCity] = useState(false);
  const [showOther, setShowOther] = useState<Record<string, boolean>>({});

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      understandingScore: 3,
      coffeeReasonScore: 3,
      educationScore: 3,
    }
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      await addResponse(values);
      setLocation("/success");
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
          <Card className="border-t-4 border-t-primary shadow-md">
            <CardHeader className="bg-secondary/20">
              <CardTitle className="text-2xl text-primary">بيانات المشارك</CardTitle>
              <CardDescription>نبدأ ببعض المعلومات الأساسية عنك</CardDescription>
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
                          <SelectTrigger className="bg-background">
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
                          <SelectTrigger className="bg-background">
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
                        <SelectTrigger className="bg-background">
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
                            <SelectTrigger className="bg-background">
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

        {/* Section 2: Cultural Knowledge */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ duration: 0.5 }}>
          <Card className="border-t-4 border-t-accent shadow-md">
            <CardHeader className="bg-secondary/20">
              <CardTitle className="text-2xl text-primary">الوعي والهوية</CardTitle>
              <CardDescription>قياس مدى ارتباطك ومعرفتك بالثقافة</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8 pt-6">
              
              <FormField
                control={form.control}
                name="knowledgeLevel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>كيف تصف معرفتك بالعادات والتقاليد السعودية؟</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                      >
                        {["قوية جداً", "متوسطة", "ضعيفة"].map((val) => (
                          <FormItem key={val} className="flex items-center space-x-3 space-x-reverse">
                            <FormControl>
                              <RadioGroupItem value={val} />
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
                name="identityRepresentation"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>إلى أي درجة تشعر أن العادات السعودية تمثل هويتك؟</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="bg-background">
                          <SelectValue placeholder="اختر الدرجة" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="بدرجة كبيرة جدا">بدرجة كبيرة جدا</SelectItem>
                        <SelectItem value="كبيرة">كبيرة</SelectItem>
                        <SelectItem value="متوسطة">متوسطة</SelectItem>
                        <SelectItem value="قليلة">قليلة</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="mostImportantHabit"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>أي من هذه العادات تعتبرها الأهم للحفاظ عليها؟</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="bg-background">
                          <SelectValue placeholder="اختر عادة" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="الضيافة">الضيافة</SelectItem>
                        <SelectItem value="العادات الأسرية">العادات الأسرية</SelectItem>
                        <SelectItem value="اللبس التقليدي">اللبس التقليدي</SelectItem>
                        <SelectItem value="العادات في المناسبات">العادات في المناسبات</SelectItem>
                        <SelectItem value="جميع ماسبق">جميع ماسبق</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="lackOfCulturalMeans"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>هل توجد قلة في الوسائل الداعمة لنشر العادات الثقافية بالمملكة العربية السعودية؟</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                      >
                        {["نعم", "لا"].map((val) => (
                          <FormItem key={val} className="flex items-center space-x-3 space-x-reverse">
                            <FormControl>
                              <RadioGroupItem value={val} />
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

              <Separator className="my-4" />
              
              <div className="space-y-6">
                <h3 className="font-bold text-lg text-primary">قيم العبارات التالية (1 لا أوافق - 5 أوافق بشدة)</h3>
                
                {[
                  { name: "understandingScore", label: "أفهم معنى العادات السعودية (مثل القهوة ،المجالس ،الضيافة، المناسبات)" },
                  { name: "coffeeReasonScore", label: "أعرف سبب تقديم القهوة السعودية وما ترمز إليه" },
                  { name: "educationScore", label: "أعتقد بأن المدارس والإعلام يقدمان الثقافة بطريقة جذابة" },
                ].map((q) => (
                   <FormField
                    key={q.name}
                    // @ts-ignore
                    control={form.control}
                    name={q.name as any}
                    render={({ field }) => (
                      <FormItem className="space-y-3 bg-background p-4 rounded-lg border">
                        <FormLabel>{q.label}</FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={(val) => field.onChange(parseInt(val))}
                            defaultValue={field.value?.toString()}
                            className="flex justify-between md:justify-start md:gap-8"
                          >
                            {[1, 2, 3, 4, 5].map((val) => (
                              <FormItem key={val} className="flex flex-col items-center">
                                <FormControl>
                                  <RadioGroupItem value={val.toString()} />
                                </FormControl>
                                <FormLabel className="font-normal text-xs mt-1">{val}</FormLabel>
                              </FormItem>
                            ))}
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                ))}
              </div>

              <FormField
                control={form.control}
                name="knowledgeSource"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>تعرفت على العادات السعودية بشكل اساسي من :</FormLabel>
                    {!showOther.knowledgeSource ? (
                      <Select onValueChange={(val) => {
                        if (val === "__other__") {
                          setShowOther(prev => ({ ...prev, knowledgeSource: true }));
                          field.onChange("");
                        } else {
                          field.onChange(val);
                        }
                      }} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-background">
                            <SelectValue placeholder="المصدر" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="العائلة">العائلة</SelectItem>
                          <SelectItem value="المدرسة \ الجامعة">المدرسة \ الجامعة</SelectItem>
                          <SelectItem value="العمل">العمل</SelectItem>
                          <SelectItem value="السوشال ميديا">السوشال ميديا</SelectItem>
                          <SelectItem value="التجارب الواقعية">التجارب الواقعية</SelectItem>
                          <SelectItem value="__other__">أخرى</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      <div className="flex gap-2">
                        <FormControl>
                          <Input placeholder="اكتب السبب..." {...field} className="bg-background flex-1" />
                        </FormControl>
                        <Button type="button" variant="outline" size="sm" onClick={() => { setShowOther(prev => ({ ...prev, knowledgeSource: false })); field.onChange(""); }}>
                          العودة للقائمة
                        </Button>
                      </div>
                    )}
                    <FormMessage />
                  </FormItem>
                )}
              />

            </CardContent>
          </Card>
        </motion.div>

        {/* Section 3: Future & Visuals */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ duration: 0.5 }}>
          <Card className="border-t-4 border-t-primary shadow-md">
            <CardHeader className="bg-secondary/20">
              <CardTitle className="text-2xl text-primary">المستقبل والتوثيق البصري</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 pt-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <FormField
                  control={form.control}
                  name="habitsDisappearing"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>هل تشعر أن بعض العادات بدأت تختفي مع الوقت؟</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="اختر إجابة" /></SelectTrigger></FormControl>
                        <SelectContent>
                          <SelectItem value="نعم">نعم</SelectItem>
                          <SelectItem value="لا">لا</SelectItem>
                          <SelectItem value="ربما">ربما</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="newGenInterest"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>هل تعتقد أن الجيل الجديد مهتم بالعادات والتقاليد السعودية؟</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="اختر إجابة" /></SelectTrigger></FormControl>
                        <SelectContent>
                          <SelectItem value="نعم">نعم</SelectItem>
                          <SelectItem value="لا">لا</SelectItem>
                          <SelectItem value="ربما">ربما</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

               <FormField
                control={form.control}
                name="participatedInEvent"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>هل سبق وشاركت في فعالية أو مناسبة تعكس التراث السعودي؟</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="اختر إجابة" /></SelectTrigger></FormControl>
                      <SelectContent>
                        <SelectItem value="نعم">نعم</SelectItem>
                        <SelectItem value="لا">لا</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="visualsAttractive"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>إذا تم عرض العادات السعودية بطريقة بصرية (رسوم/صور/تصميم)، هل تعتقد أنها ستكون فكرة جذابة؟</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="اختر إجابة" /></SelectTrigger></FormControl>
                      <SelectContent>
                        <SelectItem value="نعم">نعم</SelectItem>
                        <SelectItem value="لا">لا</SelectItem>
                        <SelectItem value="ربما إلى حدٍ ما">ربما إلى حدٍ ما</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="preferredVisualStyle"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>أي أسلوب بصري تفضله لعرض الثقافة السعودية؟</FormLabel>
                    {!showOther.preferredVisualStyle ? (
                      <Select onValueChange={(val) => {
                        if (val === "__other__") {
                          setShowOther(prev => ({ ...prev, preferredVisualStyle: true }));
                          field.onChange("");
                        } else {
                          field.onChange(val);
                        }
                      }} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="اختر الاسلوب" /></SelectTrigger></FormControl>
                        <SelectContent>
                          <SelectItem value="تصوير واقعي">تصوير واقعي</SelectItem>
                          <SelectItem value="فيديو قصير">فيديو قصير</SelectItem>
                          <SelectItem value="تصميم جرافيكي">تصميم جرافيكي</SelectItem>
                          <SelectItem value="إنفوجرافيك">إنفوجرافيك</SelectItem>
                          <SelectItem value="__other__">أخرى</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      <div className="flex gap-2">
                        <FormControl>
                          <Input placeholder="اكتب الأسلوب..." {...field} className="bg-background flex-1" />
                        </FormControl>
                        <Button type="button" variant="outline" size="sm" onClick={() => { setShowOther(prev => ({ ...prev, preferredVisualStyle: false })); field.onChange(""); }}>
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
                name="preferredCulturalElement"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>أي عنصر ثقافي تفضل ان تراه ممثل في المشروع؟</FormLabel>
                    {!showOther.preferredCulturalElement ? (
                      <Select onValueChange={(val) => {
                        if (val === "__other__") {
                          setShowOther(prev => ({ ...prev, preferredCulturalElement: true }));
                          field.onChange("");
                        } else {
                          field.onChange(val);
                        }
                      }} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="اختر العنصر" /></SelectTrigger></FormControl>
                        <SelectContent>
                          <SelectItem value="القهوة السعودية">القهوة السعودية</SelectItem>
                          <SelectItem value="العرضة">العرضة</SelectItem>
                          <SelectItem value="الفنون الشعبية">الفنون الشعبية</SelectItem>
                          <SelectItem value="الأزياء الشعبية">الأزياء الشعبية</SelectItem>
                          <SelectItem value="المناطق التراثية">المناطق التراثية</SelectItem>
                          <SelectItem value="__other__">أخرى</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      <div className="flex gap-2">
                        <FormControl>
                          <Input placeholder="اكتب العنصر..." {...field} className="bg-background flex-1" />
                        </FormControl>
                        <Button type="button" variant="outline" size="sm" onClick={() => { setShowOther(prev => ({ ...prev, preferredCulturalElement: false })); field.onChange(""); }}>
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
                name="preservationMethod"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>برأيك، ما أفضل طريقة للحفاظ على العادات السعودية؟</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="اختر الطريقة" /></SelectTrigger></FormControl>
                      <SelectContent>
                        <SelectItem value="توثيقها في الإعلام">توثيقها في الإعلام</SelectItem>
                        <SelectItem value="تعليمها في المدارس">تعليمها في المدارس</SelectItem>
                        <SelectItem value="محتوى السوشال ميديا">محتوى السوشال ميديا</SelectItem>
                        <SelectItem value="توثيقها في مشاريع">توثيقها في مشاريع</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

               <FormField
                control={form.control}
                name="visualContentOpinion"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ما رأيك بفكرة تحويل العادات السعودية إلى محتوى بصري أو فني لتوصيلها للناس؟</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="رأيك" /></SelectTrigger></FormControl>
                      <SelectContent>
                        <SelectItem value="فكرة ممتازة">فكرة ممتازة</SelectItem>
                        <SelectItem value="جيدة">جيدة</SelectItem>
                        <SelectItem value="عادية">عادية</SelectItem>
                        <SelectItem value="غير مناسبة">غير مناسبة</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

               <FormField
                control={form.control}
                name="regionalStoriesInterest"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>مامدى اهتمامك بمعرفة قصص المناطق السعودية المختلفة؟</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="مدى الاهتمام" /></SelectTrigger></FormControl>
                      <SelectContent>
                        <SelectItem value="مهتم">مهتم</SelectItem>
                        <SelectItem value="مهتم إلى حد ما">مهتم إلى حد ما</SelectItem>
                        <SelectItem value="غير مهتم">غير مهتم</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

               <FormField
                control={form.control}
                name="transmissionImportance"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>هل ترى أن نقل الثقافة من جيل إلى جيل مهم لمستقبل المملكة؟</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="الرأي" /></SelectTrigger></FormControl>
                      <SelectContent>
                        <SelectItem value="نعم">نعم</SelectItem>
                        <SelectItem value="لا">لا</SelectItem>
                        <SelectItem value="ربما">ربما</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

            </CardContent>
          </Card>
        </motion.div>

        {/* Section 4: Tourism */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ duration: 0.5 }}>
          <Card className="border-t-4 border-t-accent shadow-md">
            <CardHeader className="bg-secondary/20">
              <CardTitle className="text-2xl text-primary">السياحة والثقافة</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 pt-6">
              
               <FormField
                control={form.control}
                name="touristClarity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ما مدى وضوح الثقافة السعودية للسياح؟</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="مدى الوضوح" /></SelectTrigger></FormControl>
                      <SelectContent>
                        <SelectItem value="واضحة جداً">واضحة جداً</SelectItem>
                        <SelectItem value="واضحة ولكن نحتاج إلي توضيح اكثر">واضحة ولكن نحتاج إلي توضيح اكثر</SelectItem>
                        <SelectItem value="غير واضحة">غير واضحة</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

               <FormField
                control={form.control}
                name="touristConfusion"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ما أكثر شي يربك السائح في العادات السعودية؟</FormLabel>
                    {!showOther.touristConfusion ? (
                      <Select onValueChange={(val) => {
                        if (val === "__other__") {
                          setShowOther(prev => ({ ...prev, touristConfusion: true }));
                          field.onChange("");
                        } else {
                          field.onChange(val);
                        }
                      }} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="اختر" /></SelectTrigger></FormControl>
                        <SelectContent>
                          <SelectItem value="القهوة">القهوة</SelectItem>
                          <SelectItem value="اللبس">اللبس</SelectItem>
                          <SelectItem value="اسلوب الترحيب">اسلوب الترحيب</SelectItem>
                          <SelectItem value="المناسبات">المناسبات</SelectItem>
                          <SelectItem value="__other__">أخرى</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      <div className="flex gap-2">
                        <FormControl>
                          <Input placeholder="اكتب إجابتك..." {...field} className="bg-background flex-1" />
                        </FormControl>
                        <Button type="button" variant="outline" size="sm" onClick={() => { setShowOther(prev => ({ ...prev, touristConfusion: false })); field.onChange(""); }}>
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
                name="touristAttraction"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ما أكثر جانب من الثقافة السعودية يلفت انتباه السياح؟</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="اختر" /></SelectTrigger></FormControl>
                      <SelectContent>
                        <SelectItem value="الضيافة">الضيافة</SelectItem>
                        <SelectItem value="اللبس التقليدي">اللبس التقليدي</SelectItem>
                        <SelectItem value="الأكل">الأكل</SelectItem>
                        <SelectItem value="العادات الأجتماعية">العادات الأجتماعية</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

               <FormField
                control={form.control}
                name="touristExperienceReal"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>هل تعتقد أن السياح يحصلون على تجربة ثقافية سعودية حقيقية أم سطحية فقط؟</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="اختر" /></SelectTrigger></FormControl>
                      <SelectContent>
                        <SelectItem value="حقيقية جداً">حقيقية جداً</SelectItem>
                        <SelectItem value="حقيقية">حقيقية</SelectItem>
                        <SelectItem value="سطحية">سطحية</SelectItem>
                        <SelectItem value="غير واضحة">غير واضحة</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

               <FormField
                control={form.control}
                name="touristIntroductionMethod"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>أي طريقة تراها الأفضل لتعريف السائح بالثقافة؟</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="اختر الطريقة" /></SelectTrigger></FormControl>
                      <SelectContent>
                        <SelectItem value="لوحات تعريفية">لوحات تعريفية</SelectItem>
                        <SelectItem value="قصص قصيرة QR">قصص قصيرة QR</SelectItem>
                        <SelectItem value="مرشدين">مرشدين</SelectItem>
                        <SelectItem value="تجارب تفاعلية">تجارب تفاعلية</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

               <FormField
                control={form.control}
                name="touristVisualImportance"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ما مدى أهمية عرض العادات والتقاليد السعودية بطريقة بصرية للسياح؟</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="الدرجة" /></SelectTrigger></FormControl>
                      <SelectContent>
                        <SelectItem value="مهمة جدًا">مهمة جدًا</SelectItem>
                        <SelectItem value="مهمة">مهمة</SelectItem>
                        <SelectItem value="متوسطة">متوسطة</SelectItem>
                        <SelectItem value="غير مهمة">غير مهمة</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="storyExperienceLink"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>هل ربط القصة بتجربة ( مثلاً شرب القهوة مع شرح معناها ) يجعل الثقافة أسهل للفهم؟</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="الرأي" /></SelectTrigger></FormControl>
                      <SelectContent>
                        <SelectItem value="نعم">نعم</SelectItem>
                        <SelectItem value="لا">لا</SelectItem>
                        <SelectItem value="ربما">ربما</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

            </CardContent>
          </Card>
        </motion.div>

        {/* Section 5: Open Ended */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ duration: 0.5 }}>
          <Card className="border-t-4 border-t-primary shadow-md">
            <CardHeader className="bg-secondary/20">
              <CardTitle className="text-2xl text-primary">رأيك يهمنا</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 pt-6">
              
              <FormField
                control={form.control}
                name="newGenMissing"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>برأيك ما الذي ينقص الجيل الجديد لفهم ثقافته بشكل أكبر؟</FormLabel>
                    <FormControl>
                      <Textarea placeholder="اكتب إجابتك هنا..." className="min-h-[100px] bg-background" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="touristMustKnow"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ما المعلومة الثقافية التي تعتقد أن كل سائح يجب أن يعرفها؟</FormLabel>
                    <FormControl>
                      <Textarea placeholder="اكتب إجابتك هنا..." className="min-h-[100px] bg-background" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" size="lg" className="w-full text-lg h-14 bg-primary hover:bg-primary/90">
                إرسال الاستبيان
              </Button>

            </CardContent>
          </Card>
        </motion.div>

      </form>
    </Form>
  );
}
