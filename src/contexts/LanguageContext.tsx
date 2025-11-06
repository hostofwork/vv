import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'ar' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  ar: {
    // Header & Navigation
    'nav.home': 'الصفحة الرئيسية',
    'nav.courses': 'الدورات التدريبية',
    'nav.gallery': 'المعرض',
    'nav.testimonials': 'آراء المتدربين',
    'nav.contact': 'اتصل بنا',
    
    // Hero Section
    'hero.title': 'مدرب إعلامي محترف',
    'hero.subtitle': 'إعلامية فلسطينية وخبيرة في مهارات الإلقاء والتقديم التلفزيوني، تقدم برامج تدريبية احترافية في الإعلام وصناعة المحتوى التلفزيوني.',
    'hero.cta.courses': 'عرض الدورات',
    'hero.cta.contact': 'تواصل معي',
    'hero.cta.cv': 'تحميل السيرة الذاتية',
    
    // Profile Section
    'profile.title': 'نبذة عني',
    'profile.bio': 'سلمى الجمل إعلامية فلسطينية تعمل في شبكة الجزيرة الإعلامية منذ عام 2012. تمتلك خبرة تزيد عن 15 عامًا في تقديم الأخبار والبرامج السياسية وإدارة الحوارات التلفزيونية. بدأت مسيرتها الإعلامية في التلفزيون السوري ثم قناة "روسيا اليوم"، قبل انضمامها إلى الجزيرة. شاركت في تغطية أبرز الأحداث الإقليمية والدولية، وتُعرف بأسلوبها المهني الهادئ وقدرتها على تبسيط القضايا المعقدة. من خلال برامجها التدريبية، تشارك سلمى خبرتها في الإلقاء أمام الكاميرا وإعداد النشرات الإخبارية وصناعة المحتوى الإعلامي المتقن.',
    'profile.achievements': 'الإنجازات والشهادات',
    'profile.year': 'سنة',

    // Achievements
    'achievements.2023': 'شاركت في تدريب وتوجيه الإعلاميين الشباب في ورش عمل حول التقديم التلفزيوني وصناعة المحتوى الإعلامي.',
    'achievements.2020': 'غطّت أحداثًا دولية وسياسية كبرى ضمن شبكة الجزيرة الإعلامية.',
    'achievements.2017': 'قادت تغطية قناة الجزيرة لأزمة الحصار على قطر.',
    'achievements.2016': 'قدّمت تغطية مباشرة لمحاولة الانقلاب الفاشلة في تركيا.',
    'achievements.2012': 'انضمّت إلى شبكة الجزيرة كمذيعة ومقدمة نشرات الأخبار الرئيسية.',
    'achievements.2007': 'عملت مقدّمة ومحررة في قناة "روسيا اليوم".',
    'achievements.2004': 'بدأت مسيرتها الإعلامية في التلفزيون السوري.',
    
    // Stats
    'stats.trainees': 'متدرب',
    'stats.workshops': 'ورشة عمل',
    'stats.certificates': 'شهادة',
    'stats.experience': 'سنة خبرة',
    
    // Courses
    'courses.title': 'الدورات التدريبية',
    'courses.subtitle': 'برامج تدريبية احترافية مصممة لتطوير مهاراتك الإعلامية',
    'courses.filter.all': 'جميع الدورات',
    'courses.filter.online': 'عن بعد',
    'courses.filter.onsite': 'حضوري',
    'courses.filter.beginner': 'مبتدئ',
    'courses.filter.intermediate': 'متوسط',
    'courses.enroll': 'سجل الآن',
    'courses.duration': 'المدة',
    'courses.price': 'السعر',
    'courses.level': 'المستوى',
    'courses.weeks': 'أسابيع',
    'courses.online': 'عن بعد',
    'courses.onsite': 'حضوري',
    'courses.beginner': 'مبتدئ',
    'courses.intermediate': 'متوسط',
    'courses.payment.title': 'طرق الدفع المتاحة',
    'courses.dialog.title': 'تفاصيل الدورة والتسجيل',
    'courses.dialog.overview': 'نظرة عامة',
    'courses.dialog.curriculum': 'محتوى الدورة',
    'courses.dialog.instructor': 'المدرب',
    'courses.dialog.requirements': 'المتطلبات',
    'courses.dialog.whatYouLearn': 'ما ستتعلمه',
    'courses.dialog.enrollment': 'معلومات التسجيل',
    'courses.dialog.fullName': 'الاسم الكامل',
    'courses.dialog.email': 'البريد الإلكتروني',
    'courses.dialog.phone': 'رقم الهاتف',
    'courses.dialog.paymentMethod': 'طريقة الدفع',
    'courses.dialog.selectPayment': 'اختر طريقة الدفع',
    'courses.dialog.creditCard': 'بطاقة ائتمان',
    'courses.dialog.paypal': 'PayPal',
    'courses.dialog.applePay': 'Apple Pay',
    'courses.dialog.bankTransfer': 'تحويل بنكي',
    'courses.dialog.completeEnrollment': 'إتمام التسجيل',
    'courses.dialog.close': 'إغلاق',
    'courses.dialog.instructorInfo': 'إعلامية فلسطينية وخبيرة في مهارات الإلقاء والتقديم التلفزيوني، تقدم برامج تدريبية احترافية في الإعلام وصناعة المحتوى التلفزيوني.',
    
    // Gallery
    'gallery.title': 'معرض الصور',
    'gallery.subtitle': 'رحلة التدريب من البداية حتى النجاح',
    'gallery.before': 'قبل التدريب',
    'gallery.during': 'أثناء التدريب',
    'gallery.after': 'بعد التدريب',
    'gallery.bts': 'خلف الكواليس',
    
    // Testimonials
    'testimonials.title': 'آراء المتدربين',
    'testimonials.subtitle': 'شهادات حقيقية من متدربين سابقين',
    
    // Contact
    'contact.title': 'تواصل معنا',
    'contact.subtitle': 'نسعد بالإجابة على استفساراتك',
    'contact.name': 'الاسم',
    'contact.email': 'البريد الإلكتروني',
    'contact.phone': 'رقم الهاتف',
    'contact.message': 'الرسالة',
    'contact.send': 'إرسال',
    'contact.info.phone': 'الهاتف',
    'contact.info.email': 'البريد الإلكتروني',
    'contact.info.location': 'الموقع',
    'contact.info.whatsapp': 'واتساب',
    
    // Footer
    'footer.rights': 'جميع الحقوق محفوظة',
    'footer.social': 'تابعنا',
  },
  en: {
    // Header & Navigation
    'nav.home': 'Home',
    'nav.courses': 'Courses',
    'nav.gallery': 'Gallery',
    'nav.testimonials': 'Testimonials',
    'nav.contact': 'Contact',
    
    // Hero Section
    'hero.title': 'Professional Media Instructor',
    'hero.subtitle': 'Palestinian media professional and expert in on-camera presentation and broadcast delivery, offering professional training programs in media and television content creation.',
    'hero.cta.courses': 'View Courses',
    'hero.cta.contact': 'Contact Me',
    'hero.cta.cv': 'Download CV',
    
    // Profile Section
    'profile.title': 'About Me',
    'profile.bio': 'Salma Al-Jamal is a Palestinian journalist working with Al Jazeera Media Network since 2012. She has over 15 years of experience in news presenting, political programs, and conducting televised interviews. Her career began at Syrian Television and later at Russia Today before joining Al Jazeera. She has covered major regional and international events and is known for her calm, professional delivery and ability to convey complex stories clearly. Through her training programs, Salma shares her expertise in on-camera performance, news anchoring, and professional media production.',
    'profile.achievements': 'Achievements & Certifications',
    'profile.year': 'Year',

    // Achievements
    'achievements.2023': 'Trainer and mentor in media presentation workshops across the Arab region.',
    'achievements.2020': 'Covered major international events and political developments for Al Jazeera Network.',
    'achievements.2017': 'Led coverage during the Qatar blockade crisis on Al Jazeera.',
    'achievements.2016': 'Reported live on the failed coup attempt in Turkey.',
    'achievements.2012': 'Joined Al Jazeera Network as a news anchor and TV presenter.',
    'achievements.2007': 'Joined Russia Today as a presenter and journalist.',
    'achievements.2004': 'Began her journalism career with Syrian Television.',
    
    // Stats
    'stats.trainees': 'Trainees',
    'stats.workshops': 'Workshops',
    'stats.certificates': 'Certificates',
    'stats.experience': 'Years Experience',
    
    // Courses
    'courses.title': 'Training Courses',
    'courses.subtitle': 'Professional training programs designed to develop your media skills',
    'courses.filter.all': 'All Courses',
    'courses.filter.online': 'Online',
    'courses.filter.onsite': 'On-site',
    'courses.filter.beginner': 'Beginner',
    'courses.filter.intermediate': 'Intermediate',
    'courses.enroll': 'Enroll Now',
    'courses.duration': 'Duration',
    'courses.price': 'Price',
    'courses.level': 'Level',
    'courses.weeks': 'weeks',
    'courses.online': 'Online',
    'courses.onsite': 'On-site',
    'courses.beginner': 'Beginner',
    'courses.intermediate': 'Intermediate',
    'courses.payment.title': 'Available Payment Methods',
    'courses.dialog.title': 'Course Details & Enrollment',
    'courses.dialog.overview': 'Overview',
    'courses.dialog.curriculum': 'Course Curriculum',
    'courses.dialog.instructor': 'Instructor',
    'courses.dialog.requirements': 'Requirements',
    'courses.dialog.whatYouLearn': 'What You Will Learn',
    'courses.dialog.enrollment': 'Enrollment Information',
    'courses.dialog.fullName': 'Full Name',
    'courses.dialog.email': 'Email',
    'courses.dialog.phone': 'Phone Number',
    'courses.dialog.paymentMethod': 'Payment Method',
    'courses.dialog.selectPayment': 'Select Payment Method',
    'courses.dialog.creditCard': 'Credit Card',
    'courses.dialog.paypal': 'PayPal',
    'courses.dialog.applePay': 'Apple Pay',
    'courses.dialog.bankTransfer': 'Bank Transfer',
    'courses.dialog.completeEnrollment': 'Complete Enrollment',
    'courses.dialog.close': 'Close',
    'courses.dialog.instructorInfo': 'Palestinian media professional and expert in on-camera presentation and broadcast delivery, offering professional training programs in media and television content creation.',
    
    // Gallery
    'gallery.title': 'Photo Gallery',
    'gallery.subtitle': 'The training journey from start to success',
    'gallery.before': 'Before Training',
    'gallery.during': 'During Training',
    'gallery.after': 'After Training',
    'gallery.bts': 'Behind The Scenes',
    
    // Testimonials
    'testimonials.title': 'Student Testimonials',
    'testimonials.subtitle': 'Real testimonials from past trainees',
    
    // Contact
    'contact.title': 'Contact Us',
    'contact.subtitle': 'We are happy to answer your questions',
    'contact.name': 'Name',
    'contact.email': 'Email',
    'contact.phone': 'Phone Number',
    'contact.message': 'Message',
    'contact.send': 'Send',
    'contact.info.phone': 'Phone',
    'contact.info.email': 'Email',
    'contact.info.location': 'Location',
    'contact.info.whatsapp': 'WhatsApp',
    
    // Footer
    'footer.rights': 'All Rights Reserved',
    'footer.social': 'Follow Us',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('ar');

  useEffect(() => {
    // Set dir attribute on html element
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    
    // Set font family based on language
    if (language === 'ar') {
      document.body.style.fontFamily = 'Cairo, system-ui, sans-serif';
    } else {
      document.body.style.fontFamily = 'Inter, system-ui, sans-serif';
    }
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};