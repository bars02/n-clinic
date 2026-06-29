'use client';

import React from 'react';
import Image from 'next/image';
import { 
  motion, 
  useReducedMotion 
} from 'framer-motion';
import { 
  Syringe, 
  Droplets, 
  HeartPulse, 
  Pipette, 
  Stethoscope, 
  Scissors, 
  Bone, 
  Droplet, 
  Sparkles, 
  Phone, 
  MapPin, 
  Facebook, 
  MessageCircle, 
  Shield, 
  BriefcaseMedical, 
  HandHeart, 
  Clock,
  Check,
  PhoneCall,
  Calendar,
  Navigation
} from 'lucide-react';

// ==========================================
// CONSTANTS & STATIC DATA
// ==========================================

const CLINIC_INFO = {
  name: 'N Clinic',
  fullName: 'عيادة إن كلينك التمريضية',
  slogan: 'عناية .. أمان .. شفاء',
  phone: '07812561835',
  phoneLink: 'tel:+9647812561835',
  whatsappLink: 'https://wa.me/9647812561835', // Format: 964 prefix, no leading zero
  mapLink: 'https://maps.app.goo.gl/3FWfFCkoHTzfLZr89',
  facebookLink: 'https://www.facebook.com/share/1DnKQJfhKn/?mibextid=wwXIfr',
  workingHours: {
    days: 'السبت – الخميس',
    time: '٤:٠٠ عصراً – ١٠:٠٠ مساءً',
    friday: 'الجمعة عطلة'
  }
};

const VALUES = [
  {
    id: 'safety',
    title: 'أمان تام',
    description: 'نلتزم بأعلى معايير التعقيم الوقائي ومكافحة العدوى واستخدام أدوات ذات استخدام واحد لكل مريض لضمان سلامتك الكاملة.',
    icon: Shield,
    bgColor: 'bg-emerald-50/80',
    iconColor: 'text-emerald-600',
    borderColor: 'border-emerald-100'
  },
  {
    id: 'professionalism',
    title: 'احترافية عالية',
    description: 'كادر تمريضي مرخص ذو خبرة واسعة في التعامل مع كافة الحالات الطبية الحرجة واليومية بكفاءة ودقة متناهية.',
    icon: BriefcaseMedical,
    bgColor: 'bg-blue-50/80',
    iconColor: 'text-primary',
    borderColor: 'border-blue-100'
  },
  {
    id: 'care',
    title: 'رعاية مستمرة',
    description: 'نضع راحة المريض النفسية والجسدية في مقدمة أولوياتنا، ونقدم الدعم والمتابعة اللازمة حتى التماثل التام للشفاء.',
    icon: HandHeart,
    bgColor: 'bg-rose-50/80',
    iconColor: 'text-rose-600',
    borderColor: 'border-rose-100'
  }
];

const SERVICES = [
  {
    title: 'إعطاء الحقن العضلية والوريدية',
    description: 'حقن الأدوية والمضادات الحيوية والمقويات بدقة تامة وبطرق آمنة ومريحة للمريض.',
    icon: Syringe,
  },
  {
    title: 'تركيب المحاليل الوريدية ومتابعتها',
    description: 'تغذية المريض بالسوائل والفيتامينات والمغذيات الموصوفة طبياً ومراقبة سرعة التقطير.',
    icon: Droplets,
  },
  {
    title: 'قياس ضغط الدم والسكر والعلامات الحيوية',
    description: 'مراقبة مستمرة للعلامات الحيوية بجودة عالية لضمان استقرار الحالة الصحية للمريض.',
    icon: HeartPulse,
  },
  {
    title: 'تركيب الكانيولا الوريدية',
    description: 'تثبيت الكانيولا بحرفية لتجنب ألم الأوردة وتسهيل إعطاء العلاج اليومي.',
    icon: Pipette,
  },
  {
    title: 'عناية متخصصة بالجروح والحروق وتغيير الضمادات',
    description: 'تنظيف وتطهير الجروح والحروق بمواد معقمة لضمان سرعة الالتئام ومنع الالتهابات.',
    icon: Stethoscope,
  },
  {
    title: 'خياطة الجروح التجميلية والعادية',
    description: 'معالجة وتخييط الجروح بطرق جراحية تجميلية تقلل من ظهور الندوب والأثر.',
    icon: Scissors,
  },
  {
    title: 'تجبير الكسور البسيطة والمتابعة',
    description: 'تثبيت الكسور بالجبس الطبي وتوفير إرشادات التعافي والحركة الآمنة.',
    icon: Bone,
  },
  {
    title: 'تركيب ورفع صوندة الإدرار (القسطرة)',
    description: 'تركيب القسطرة البولية وتغييرها دورياً بأسلوب معقم يمنع التهاب المجاري البولية.',
    icon: Droplet,
  },
  {
    title: 'إزالة الثآليل والشامات بالليزر',
    description: 'استخدام أحدث أجهزة الكي والليزر الطبي لإزالة الزوائد اللحمية بدون ألم أو ندوب.',
    icon: Sparkles,
  }
];

export default function Home() {
  const shouldReduceMotion = useReducedMotion();

  // Pulse animation configuration for standard call button
  const pulseAnimation = shouldReduceMotion
    ? {}
    : {
        scale: [1, 1.02, 1],
        boxShadow: [
          '0 0 0 0 rgba(26, 54, 93, 0.4)',
          '0 0 0 12px rgba(26, 54, 93, 0)',
          '0 0 0 0 rgba(26, 54, 93, 0.4)'
        ],
        transition: {
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut'
        }
      };

  // Section reveal animations
  const sectionVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 25 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  // Stagger layout for services cards
  const servicesContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08
      }
    }
  };

  const serviceCardVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 15 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.4, ease: 'easeOut' }
    }
  };

  return (
    <div className="relative min-h-screen pb-[calc(5.5rem+env(safe-area-inset-bottom))] md:pb-0 bg-white">
      
      {/* ================= HEADER (DESKTOP) ================= */}
      <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-slate-100 hidden md:block">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image 
              src="/n-clinic-logo.png" 
              alt="N Clinic Logo" 
              width={50} 
              height={50} 
              className="h-12 w-auto object-contain"
              priority
            />
            <div>
              <span className="text-xl font-extrabold text-primary block leading-none">{CLINIC_INFO.name}</span>
              <span className="text-xs text-slate-500 font-medium">{CLINIC_INFO.fullName}</span>
            </div>
          </div>
          
          <nav className="flex items-center gap-8 font-semibold text-primary">
            <a href="#hero" className="hover:text-primary-light transition-colors">الرئيسية</a>
            <a href="#values" className="hover:text-primary-light transition-colors">قيمنا</a>
            <a href="#services" className="hover:text-primary-light transition-colors">خدماتنا</a>
            <a href="#footer" className="hover:text-primary-light transition-colors">اتصل بنا</a>
          </nav>

          <motion.a 
            href={CLINIC_INFO.phoneLink}
            whileTap={{ scale: 0.95 }}
            className="bg-primary text-white hover:bg-primary-light px-6 py-2.5 rounded-xl font-bold transition-colors shadow-md shadow-primary/10 flex items-center gap-2 text-sm"
          >
            <Phone className="w-4 h-4" />
            <span>اتصل الآن</span>
          </motion.a>
        </div>
      </header>

      {/* ================= MAIN CONTENT ================= */}
      <main className="overflow-x-hidden">
        
        {/* ================= HERO SECTION ================= */}
        <section id="hero" className="relative min-h-[90vh] md:min-h-[75vh] flex items-center justify-center pt-8 md:pt-16 pb-12 px-6 overflow-hidden">
          {/* Subtle fluid radial background blobs */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <div className="absolute top-[-10%] right-[-10%] w-[80vw] h-[80vw] max-w-[600px] max-h-[600px] rounded-full bg-secondary/10 blur-[80px]" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[60vw] h-[60vw] max-w-[500px] max-h-[500px] rounded-full bg-blue-50 blur-[70px]" />
          </div>

          <div className="relative z-10 max-w-4xl w-full text-center flex flex-col items-center">
            {/* Logo Wrapper */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="mb-6 relative flex justify-center"
            >
              <Image 
                src="/n-clinic-logo.png" 
                alt="N Clinic Logo" 
                width={140} 
                height={140} 
                className="h-28 w-auto object-contain drop-shadow-sm md:h-36"
                priority
              />
            </motion.div>

            {/* Badges and Status */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center gap-3 mb-6"
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-100">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                مفتوحون الآن
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/5 text-primary border border-primary/10">
                <Clock className="w-3.5 h-3.5" />
                {CLINIC_INFO.workingHours.days}: {CLINIC_INFO.workingHours.time}
              </span>
            </motion.div>

            {/* Slogan */}
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-lg md:text-xl font-bold tracking-widest text-primary-light uppercase mb-3"
            >
              {CLINIC_INFO.fullName}
            </motion.h2>

            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-4xl md:text-6xl font-extrabold text-primary mb-6 leading-tight"
            >
              {CLINIC_INFO.slogan}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-slate-600 max-w-xl mx-auto mb-10 text-base md:text-lg leading-relaxed"
            >
              شريككم الموثوق في تقديم الرعاية الصحية والتمريضية المتكاملة داخل العيادة وفي منازلكم بأعلى درجات الأمان والالتزام الطبي والسريرية الاحترافية.
            </motion.p>

            {/* Call to Actions (CTA) */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="w-full max-w-md flex flex-col xs:flex-row gap-4 px-4 justify-center"
            >
              <motion.a
                href={CLINIC_INFO.phoneLink}
                animate={pulseAnimation}
                whileTap={{ scale: 0.96 }}
                className="flex items-center justify-center gap-3 px-8 py-4 bg-primary text-white font-extrabold rounded-2xl text-lg shadow-lg shadow-primary/20 hover:bg-primary-light transition-colors min-h-[56px]"
              >
                <PhoneCall className="w-5.5 h-5.5 animate-bounce" />
                <span>اتصل الآن</span>
              </motion.a>

              <motion.a
                href={CLINIC_INFO.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.96 }}
                className="flex items-center justify-center gap-3 px-8 py-4 bg-white border-2 border-primary/25 hover:border-primary text-primary font-bold rounded-2xl text-lg shadow-sm hover:bg-slate-50/50 transition-colors min-h-[56px]"
              >
                <Navigation className="w-5.5 h-5.5 text-secondary-dark" />
                <span>موقعنا على الخريطة</span>
              </motion.a>
            </motion.div>
          </div>
        </section>

        {/* ================= CORE VALUES SECTION ================= */}
        <motion.section 
          id="values"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={sectionVariants}
          className="py-16 bg-slate-50/60 border-y border-slate-100"
        >
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-extrabold text-primary mb-3">قيمنا الأساسية</h2>
              <div className="w-12 h-1 bg-secondary mx-auto rounded-full" />
              <p className="text-slate-500 mt-2 text-sm max-w-md mx-auto">المبادئ المهنية التي تحكم رعاية مرضانا وخدماتنا التمريضية اليومية</p>
            </div>

            {/* Snap scrollable carousel for Mobile, Standard grid for Desktop */}
            <div className="flex overflow-x-auto gap-5 pb-6 snap-x snap-mandatory scrollbar-none md:grid md:grid-cols-3 md:overflow-visible px-2 md:px-0">
              {VALUES.map((val) => {
                const IconComponent = val.icon;
                return (
                  <div 
                    key={val.id}
                    className={`snap-center shrink-0 w-[82vw] xs:w-[290px] md:w-full bg-white border border-slate-100 shadow-sm hover:shadow-md transition-shadow p-6 rounded-2xl flex flex-col items-center text-center`}
                  >
                    <div className={`w-14 h-14 rounded-2xl ${val.bgColor} flex items-center justify-center mb-5 border ${val.borderColor}`}>
                      <IconComponent className={`w-7 h-7 ${val.iconColor}`} />
                    </div>
                    <h3 className="text-lg font-bold text-primary mb-3">{val.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed font-normal">
                      {val.description}
                    </p>
                  </div>
                );
              })}
            </div>
            
            {/* Visual indicator for horizontal scrolling (Mobile Only) */}
            <div className="flex justify-center gap-1.5 mt-2 md:hidden">
              <span className="w-6 h-1.5 rounded-full bg-primary" />
              <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
              <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
            </div>
          </div>
        </motion.section>

        {/* ================= SERVICES SECTION ================= */}
        <motion.section 
          id="services"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={sectionVariants}
          className="py-20 px-6"
        >
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-4">خدماتنا التمريضية</h2>
              <div className="w-16 h-1.5 bg-secondary mx-auto rounded-full mb-4" />
              <p className="text-slate-600 max-w-xl mx-auto text-base leading-relaxed">
                نقدم خدمات طبية متكاملة تضمن راحة المرضى وسلامتهم بمتابعة تمريضية لصيقة وبأدق البروتوكولات الموصى بها طبياً.
              </p>
            </div>

            {/* Services Grid with Staggered animations */}
            <motion.div 
              variants={servicesContainerVariants}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {SERVICES.map((srv, index) => {
                const IconComponent = srv.icon;
                return (
                  <motion.div
                    key={index}
                    variants={serviceCardVariants}
                    whileTap={{ scale: 0.97 }}
                    className="group bg-white p-6 rounded-2xl border border-slate-100 hover:border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      {/* Icon */}
                      <div className="w-12 h-12 rounded-xl bg-primary/5 group-hover:bg-primary group-hover:text-white text-primary flex items-center justify-center transition-colors mb-5">
                        <IconComponent className="w-6 h-6 transition-transform group-hover:scale-110" />
                      </div>
                      {/* Title */}
                      <h3 className="text-lg font-bold text-primary mb-3 leading-snug group-hover:text-primary-light transition-colors">
                        {srv.title}
                      </h3>
                      {/* Description */}
                      <p className="text-slate-600 text-sm leading-relaxed mb-6 font-normal">
                        {srv.description}
                      </p>
                    </div>

                    {/* Quality Badges */}
                    <div className="flex items-center gap-1.5 pt-4 border-t border-slate-50 text-[11px] font-bold text-slate-500">
                      <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-slate-50 border border-slate-100">
                        <Check className="w-3 h-3 text-emerald-500" />
                        تعقيم كامل
                      </span>
                      <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-slate-50 border border-slate-100">
                        <Check className="w-3 h-3 text-emerald-500" />
                        طاقم مرخص
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Quick Consultation Call Box */}
            <div className="mt-16 bg-gradient-to-br from-primary to-primary-dark text-white rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-xl shadow-primary/20">
              <div className="absolute top-[-30%] right-[-10%] w-64 h-64 rounded-full bg-white/5 blur-2xl" />
              <div className="absolute bottom-[-20%] left-[-10%] w-48 h-48 rounded-full bg-white/5 blur-xl" />
              
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="text-center md:text-right">
                  <h3 className="text-xl md:text-2xl font-extrabold mb-3">هل تحتاج لرعاية تمريضية منزلية خاصة؟</h3>
                  <p className="text-slate-200 text-sm md:text-base max-w-xl leading-relaxed">
                    نحن متواجدون لمساعدتكم ونقل كفاءة العيادة إلى منزلكم. تواصلوا معنا فوراً وسيقوم ممرضنا المختص بالاستجابة لطلبكم بالسرعة الممكنة.
                  </p>
                </div>
                <motion.a
                  href={CLINIC_INFO.phoneLink}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white hover:bg-slate-100 text-primary font-extrabold px-8 py-4 rounded-2xl shadow-lg transition-colors flex items-center gap-3 text-lg shrink-0"
                >
                  <Phone className="w-5 h-5 text-secondary-dark" />
                  <span>اطلب الخدمة الآن</span>
                </motion.a>
              </div>
            </div>
          </div>
        </motion.section>

      </main>

      {/* ================= FOOTER & CONTACT ================= */}
      <footer id="footer" className="bg-primary text-white pt-16 pb-12 border-t border-primary-dark">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            
            {/* Column 1: Brand & Logo */}
            <div className="flex flex-col items-center md:items-start text-center md:text-right">
              <Image 
                src="/n-clinic-logo-white.png" 
                alt="N Clinic White Logo" 
                width={130} 
                height={130} 
                className="h-24 w-auto object-contain mb-5 drop-shadow"
              />
              <p className="text-slate-300 text-sm leading-relaxed max-w-xs font-light">
                عيادة تمريضية رائدة تعنى بتقديم الرعاية الطبية وفق أعلى المعايير السريرية والوقائية. هدفنا سلامتكم وراحتكم دائماً.
              </p>
            </div>

            {/* Column 2: Working Hours */}
            <div className="flex flex-col items-center md:items-start text-center md:text-right">
              <h4 className="text-lg font-bold border-b-2 border-secondary/40 pb-2 mb-5">ساعات العمل والدوام</h4>
              <ul className="space-y-3 text-slate-300 text-sm font-light">
                <li className="flex items-center gap-2.5 justify-center md:justify-start">
                  <Calendar className="w-4 h-4 text-secondary-light shrink-0" />
                  <span>{CLINIC_INFO.workingHours.days}</span>
                </li>
                <li className="flex items-center gap-2.5 justify-center md:justify-start">
                  <Clock className="w-4 h-4 text-secondary-light shrink-0" />
                  <span>{CLINIC_INFO.workingHours.time}</span>
                </li>
                <li className="flex items-center gap-2.5 justify-center md:justify-start text-rose-300 font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                  <span>{CLINIC_INFO.workingHours.friday}</span>
                </li>
              </ul>
            </div>

            {/* Column 3: Direct Contact */}
            <div className="flex flex-col items-center md:items-start text-center md:text-right">
              <h4 className="text-lg font-bold border-b-2 border-secondary/40 pb-2 mb-5">تواصل معنا مباشرة</h4>
              <p className="text-slate-300 text-xs mb-3 font-light">اضغط على الرقم أو أيقونة فيسبوك للتواصل الفوري</p>
              
              <a 
                href={CLINIC_INFO.phoneLink} 
                className="group flex items-center gap-3 text-2xl font-extrabold text-white hover:text-secondary-light transition-colors mb-5 bg-white/5 px-4 py-2 rounded-xl border border-white/10"
              >
                <Phone className="w-6 h-6 text-secondary-light group-hover:scale-110 transition-transform" />
                <span dir="ltr">{CLINIC_INFO.phone}</span>
              </a>

              <div className="flex items-center gap-3">
                <motion.a 
                  href={CLINIC_INFO.facebookLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="صفحتنا على فيسبوك"
                  whileTap={{ scale: 0.9 }}
                  className="w-11 h-11 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center border border-white/10 hover:text-secondary-light transition-colors"
                >
                  <Facebook className="w-5.5 h-5.5" />
                </motion.a>
                
                <motion.a 
                  href={CLINIC_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="راسلنا عبر واتساب"
                  whileTap={{ scale: 0.9 }}
                  className="w-11 h-11 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center border border-white/10 hover:text-emerald-400 transition-colors"
                >
                  <MessageCircle className="w-5.5 h-5.5" />
                </motion.a>
                
                <motion.a 
                  href={CLINIC_INFO.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="موقعنا على خرائط جوجل"
                  whileTap={{ scale: 0.9 }}
                  className="w-11 h-11 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center border border-white/10 hover:text-secondary-light transition-colors"
                >
                  <MapPin className="w-5.5 h-5.5" />
                </motion.a>
              </div>
            </div>

          </div>

          {/* Copyright Divider */}
          <div className="border-t border-white/10 pt-8 text-center text-xs text-slate-400 font-light flex flex-col sm:flex-row items-center justify-between gap-4">
            <p>© {new Date().getFullYear()} عيادة إن كلينك التمريضية {CLINIC_INFO.name}. جميع الحقوق محفوظة.</p>
            <p className="flex items-center gap-1.5">
              <span>صنع بكل حب لرعايتكم صحياً ونفسياً</span>
              <span className="text-rose-500 text-sm">♥</span>
            </p>
          </div>
        </div>
      </footer>

      {/* ================= BOTTOM NAVIGATION (MOBILE ONLY) ================= */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white/80 backdrop-blur-lg border-t border-slate-200/50 shadow-[0_-4px_20px_rgba(0,0,0,0.03)] pb-[env(safe-area-inset-bottom)]">
        <div className="h-16 max-w-md mx-auto flex items-center justify-around px-4">
          
          {/* Action 1: Call */}
          <motion.a
            href={CLINIC_INFO.phoneLink}
            aria-label="اتصال هاتفي مباشر"
            whileTap={{ scale: 0.9 }}
            className="flex flex-col items-center justify-center min-w-[48px] min-h-[48px] text-primary"
          >
            <Phone className="w-5.5 h-5.5 mb-1" />
            <span className="text-[10px] font-bold">اتصال</span>
          </motion.a>

          {/* Action 2: Maps */}
          <motion.a
            href={CLINIC_INFO.mapLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="عرض موقعنا على الخريطة"
            whileTap={{ scale: 0.9 }}
            className="flex flex-col items-center justify-center min-w-[48px] min-h-[48px] text-primary"
          >
            <MapPin className="w-5.5 h-5.5 mb-1 text-secondary-dark" />
            <span className="text-[10px] font-bold">الموقع</span>
          </motion.a>

          {/* Action 3: WhatsApp */}
          <motion.a
            href={CLINIC_INFO.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="محادثة فورية على واتساب"
            whileTap={{ scale: 0.9 }}
            className="flex flex-col items-center justify-center min-w-[48px] min-h-[48px] text-emerald-600"
          >
            <MessageCircle className="w-5.5 h-5.5 mb-1" />
            <span className="text-[10px] font-bold">واتساب</span>
          </motion.a>

          {/* Action 4: Facebook */}
          <motion.a
            href={CLINIC_INFO.facebookLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="صفحتنا الرسمية على فيسبوك"
            whileTap={{ scale: 0.9 }}
            className="flex flex-col items-center justify-center min-w-[48px] min-h-[48px] text-blue-600"
          >
            <Facebook className="w-5.5 h-5.5 mb-1" />
            <span className="text-[10px] font-bold">فيسبوك</span>
          </motion.a>

        </div>
      </nav>

    </div>
  );
}
