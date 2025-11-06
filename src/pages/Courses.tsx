import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Clock, DollarSign, BarChart, CheckCircle, User } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import courseProduction from '@/assets/course-production.jpg';
import courseEditing from '@/assets/course-editing.jpg';
import coursePhotography from '@/assets/course-photography.jpg';
import courseJournalism from '@/assets/course-journalism.jpg';
import courseAudio from '@/assets/course-audio.jpg';
import courseSocialMedia from '@/assets/course-social-media.jpg';
import coursePresenting from '@/assets/course-presenting.jpg';
import courseDocumentary from '@/assets/course-documentary.jpg';
import courseMotionGraphics from '@/assets/course-motion-graphics.jpg';
import courseScriptwriting from '@/assets/course-scriptwriting.jpg';

interface Course {
  id: number;
  title: string;
  description: string;
  fullDescription: string;
  image: string;
  duration: number;
  price: string;
  level: string;
  type: string;
  curriculum: string[];
  requirements: string[];
  whatYouLearn: string[];
}

const Courses = () => {
  const { t, language } = useLanguage();
  const [filter, setFilter] = useState<string>('all');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    paymentMethod: '',
  });

  const courses: Course[] = [
    {
      id: 1,
      title: language === 'ar' ? 'الإنتاج الإعلامي المتقدم' : 'Advanced Media Production',
      description: language === 'ar' 
        ? 'دورة شاملة في الإنتاج التلفزيوني والإذاعي مع التطبيق العملي على أحدث المعدات'
        : 'Comprehensive course in television and radio production with hands-on practice on latest equipment',
      fullDescription: language === 'ar'
        ? 'تعلم أساسيات ومتقدمات الإنتاج الإعلامي من خلال برنامج تدريبي متكامل يغطي جميع جوانب الإنتاج التلفزيوني والإذاعي. ستتعرف على أحدث التقنيات والمعدات المستخدمة في صناعة الإعلام مع تطبيق عملي مكثف.'
        : 'Learn the fundamentals and advanced aspects of media production through a comprehensive training program covering all aspects of television and radio production. You will learn the latest techniques and equipment used in the media industry with intensive practical application.',
      image: courseProduction,
      duration: 8,
      price: language === 'ar' ? '5,000 ريال' : '$1,370',
      level: 'intermediate',
      type: 'online',
      curriculum: language === 'ar' 
        ? ['مقدمة في الإنتاج الإعلامي', 'التخطيط والإعداد الإنتاجي', 'تقنيات التصوير التلفزيوني', 'الإضاءة الاحترافية', 'الصوت والهندسة الصوتية', 'المونتاج والإخراج النهائي', 'إدارة المشاريع الإعلامية', 'مشروع تخرج عملي']
        : ['Introduction to Media Production', 'Production Planning and Preparation', 'Television Shooting Techniques', 'Professional Lighting', 'Sound and Audio Engineering', 'Editing and Final Output', 'Media Project Management', 'Practical Graduation Project'],
      requirements: language === 'ar'
        ? ['خبرة أساسية في مجال الإعلام', 'جهاز كمبيوتر محمول', 'اتصال إنترنت مستقر']
        : ['Basic media experience', 'Laptop computer', 'Stable internet connection'],
      whatYouLearn: language === 'ar'
        ? ['إنتاج محتوى إعلامي احترافي', 'استخدام معدات الإنتاج الحديثة', 'إدارة فريق الإنتاج', 'تطبيق معايير الجودة الإعلامية']
        : ['Professional media content production', 'Using modern production equipment', 'Production team management', 'Applying media quality standards'],
    },
    {
      id: 2,
      title: language === 'ar' ? 'المونتاج الاحترافي' : 'Professional Video Editing',
      description: language === 'ar'
        ? 'إتقان برامج المونتاج الاحترافية وتقنيات السرد القصصي المرئي'
        : 'Master professional editing software and visual storytelling techniques',
      fullDescription: language === 'ar'
        ? 'برنامج تدريبي متخصص في فنون المونتاج والسرد القصصي المرئي باستخدام أحدث البرامج الاحترافية. ستتعلم كيفية تحويل المواد الخام إلى قصص مرئية مؤثرة وجذابة.'
        : 'Specialized training program in editing arts and visual storytelling using the latest professional software. You will learn how to transform raw footage into impactful and engaging visual stories.',
      image: courseEditing,
      duration: 6,
      price: language === 'ar' ? '4,000 ريال' : '$1,100',
      level: 'beginner',
      type: 'onsite',
      curriculum: language === 'ar'
        ? ['أساسيات المونتاج', 'برنامج Adobe Premiere Pro', 'Final Cut Pro للمحترفين', 'تقنيات السرد القصصي', 'المؤثرات البصرية', 'تصحيح الألوان', 'الصوت والموسيقى', 'إخراج وتصدير المشاريع']
        : ['Editing Fundamentals', 'Adobe Premiere Pro', 'Final Cut Pro for Professionals', 'Storytelling Techniques', 'Visual Effects', 'Color Correction', 'Sound and Music', 'Project Output and Export'],
      requirements: language === 'ar'
        ? ['لا يتطلب خبرة سابقة', 'جهاز كمبيوتر بمواصفات جيدة', 'شغف بالإبداع المرئي']
        : ['No prior experience required', 'Good-spec computer', 'Passion for visual creativity'],
      whatYouLearn: language === 'ar'
        ? ['إتقان برامج المونتاج الاحترافية', 'بناء قصة مرئية متماسكة', 'تطبيق المؤثرات والانتقالات', 'تصحيح الألوان الاحترافي']
        : ['Master professional editing software', 'Build cohesive visual story', 'Apply effects and transitions', 'Professional color correction'],
    },
    {
      id: 3,
      title: language === 'ar' ? 'التصوير الفوتوغرافي الاحترافي' : 'Professional Photography',
      description: language === 'ar'
        ? 'من الأساسيات إلى التقنيات المتقدمة في التصوير الفوتوغرافي التجاري'
        : 'From basics to advanced techniques in commercial photography',
      fullDescription: language === 'ar'
        ? 'رحلة تعليمية شاملة تأخذك من أساسيات التصوير الفوتوغرافي إلى التقنيات المتقدمة في التصوير التجاري. ستتعلم كيفية التقاط صور احترافية تحكي قصصاً مؤثرة.'
        : 'A comprehensive learning journey that takes you from photography basics to advanced commercial photography techniques. You will learn how to capture professional photos that tell impactful stories.',
      image: coursePhotography,
      duration: 4,
      price: language === 'ar' ? '3,000 ريال' : '$820',
      level: 'beginner',
      type: 'online',
      curriculum: language === 'ar'
        ? ['مبادئ التصوير الأساسية', 'فهم الكاميرا والعدسات', 'الإضاءة في التصوير', 'التكوين والإطار', 'التصوير الصحفي', 'التصوير التجاري', 'المعالجة والتحرير', 'بناء معرض أعمال']
        : ['Basic Photography Principles', 'Understanding Camera and Lenses', 'Photography Lighting', 'Composition and Framing', 'Photojournalism', 'Commercial Photography', 'Processing and Editing', 'Building a Portfolio'],
      requirements: language === 'ar'
        ? ['كاميرا DSLR أو Mirrorless', 'حماس للتعلم', 'برنامج Lightroom أو Photoshop']
        : ['DSLR or Mirrorless camera', 'Enthusiasm to learn', 'Lightroom or Photoshop software'],
      whatYouLearn: language === 'ar'
        ? ['التحكم الكامل بإعدادات الكاميرا', 'تقنيات الإضاءة الاحترافية', 'التصوير في مختلف الظروف', 'معالجة الصور باحترافية']
        : ['Full control of camera settings', 'Professional lighting techniques', 'Shooting in various conditions', 'Professional photo processing'],
    },
    {
      id: 4,
      title: language === 'ar' ? 'الصحافة الإذاعية والتلفزيونية' : 'Broadcast Journalism',
      description: language === 'ar'
        ? 'مهارات التقديم والإعداد الإخباري والمقابلات الاحترافية'
        : 'Presentation skills, news preparation and professional interviews',
      fullDescription: language === 'ar'
        ? 'برنامج تدريبي متكامل لإعداد الإعلاميين في مجال الصحافة الإذاعية والتلفزيونية. ستكتسب مهارات التقديم الاحترافي، إعداد التقارير الإخبارية، وإجراء المقابلات.'
        : 'Comprehensive training program to prepare media professionals in radio and television journalism. You will acquire professional presentation skills, news report preparation, and interview conducting.',
      image: courseJournalism,
      duration: 6,
      price: language === 'ar' ? '4,500 ريال' : '$1,230',
      level: 'intermediate',
      type: 'onsite',
      curriculum: language === 'ar'
        ? ['أساسيات الصحافة الإعلامية', 'الإعداد الإخباري', 'فنون التقديم', 'المقابلات الاحترافية', 'التقارير الميدانية', 'الأخلاقيات الإعلامية', 'التصوير الصحفي', 'تطبيقات عملية']
        : ['Media Journalism Fundamentals', 'News Preparation', 'Presentation Arts', 'Professional Interviews', 'Field Reports', 'Media Ethics', 'Journalistic Photography', 'Practical Applications'],
      requirements: language === 'ar'
        ? ['خلفية في الإعلام أو الصحافة', 'مهارات تواصل جيدة', 'شغف بالعمل الإعلامي']
        : ['Media or journalism background', 'Good communication skills', 'Passion for media work'],
      whatYouLearn: language === 'ar'
        ? ['التقديم الاحترافي أمام الكاميرا', 'إعداد وكتابة التقارير الإخبارية', 'إجراء المقابلات بمهارة', 'التعامل مع المواقف الطارئة']
        : ['Professional on-camera presentation', 'Preparing and writing news reports', 'Skillful interview conducting', 'Handling emergency situations'],
    },
    {
      id: 5,
      title: language === 'ar' ? 'الهندسة الصوتية والإنتاج' : 'Audio Engineering & Production',
      description: language === 'ar'
        ? 'تعلم أساسيات ومتقدمات الهندسة الصوتية والإنتاج الموسيقي الاحترافي'
        : 'Learn fundamentals and advanced audio engineering and professional music production',
      fullDescription: language === 'ar'
        ? 'دورة متخصصة في الهندسة الصوتية تغطي جميع جوانب تسجيل ومعالجة وإنتاج الصوت باحترافية عالية. ستتعلم استخدام أحدث المعدات وبرامج الإنتاج الصوتي.'
        : 'Specialized course in audio engineering covering all aspects of recording, processing, and producing audio at a high professional level. You will learn to use the latest equipment and audio production software.',
      image: courseAudio,
      duration: 5,
      price: language === 'ar' ? '3,800 ريال' : '$1,040',
      level: 'intermediate',
      type: 'onsite',
      curriculum: language === 'ar'
        ? ['أساسيات الصوت', 'معدات التسجيل', 'برامج الإنتاج الصوتي', 'المزج والماسترينج', 'معالجة الصوت', 'تصميم المؤثرات الصوتية', 'الصوت للفيديو', 'مشاريع عملية']
        : ['Sound Fundamentals', 'Recording Equipment', 'Audio Production Software', 'Mixing and Mastering', 'Audio Processing', 'Sound Effects Design', 'Audio for Video', 'Practical Projects'],
      requirements: language === 'ar'
        ? ['اهتمام بالموسيقى والصوت', 'سماعات استوديو', 'جهاز كمبيوتر قوي']
        : ['Interest in music and sound', 'Studio headphones', 'Powerful computer'],
      whatYouLearn: language === 'ar'
        ? ['تسجيل صوت احترافي', 'مزج وماسترينج متقدم', 'تصميم مؤثرات صوتية', 'إنتاج صوت للإعلام']
        : ['Professional sound recording', 'Advanced mixing and mastering', 'Sound effects design', 'Audio production for media'],
    },
    {
      id: 6,
      title: language === 'ar' ? 'إنتاج المحتوى لوسائل التواصل' : 'Social Media Content Creation',
      description: language === 'ar'
        ? 'إنشاء محتوى إبداعي واحترافي لمنصات التواصل الاجتماعي المختلفة'
        : 'Create creative and professional content for various social media platforms',
      fullDescription: language === 'ar'
        ? 'تعلم كيفية إنتاج محتوى جذاب ومؤثر لمنصات التواصل الاجتماعي. ستتقن استراتيجيات المحتوى، التصوير بالهاتف الذكي، والمونتاج السريع للمنصات المختلفة.'
        : 'Learn how to produce engaging and impactful content for social media platforms. You will master content strategies, smartphone filming, and quick editing for different platforms.',
      image: courseSocialMedia,
      duration: 4,
      price: language === 'ar' ? '2,800 ريال' : '$770',
      level: 'beginner',
      type: 'online',
      curriculum: language === 'ar'
        ? ['استراتيجيات المحتوى', 'التصوير بالهاتف الذكي', 'تطبيقات المونتاج المحمولة', 'كتابة النصوص الجذابة', 'تحليل البيانات', 'بناء العلامة الشخصية', 'الترويج المدفوع', 'دراسات حالة']
        : ['Content Strategies', 'Smartphone Filming', 'Mobile Editing Apps', 'Writing Engaging Copy', 'Data Analytics', 'Personal Branding', 'Paid Promotion', 'Case Studies'],
      requirements: language === 'ar'
        ? ['هاتف ذكي بكاميرا جيدة', 'حسابات على منصات التواصل', 'إبداع وشغف']
        : ['Smartphone with good camera', 'Social media accounts', 'Creativity and passion'],
      whatYouLearn: language === 'ar'
        ? ['إنتاج محتوى فيديو احترافي', 'استراتيجيات النشر الفعالة', 'بناء جمهور متفاعل', 'تحليل الأداء والتحسين']
        : ['Professional video content production', 'Effective posting strategies', 'Building engaged audience', 'Performance analysis and improvement'],
    },
    {
      id: 7,
      title: language === 'ar' ? 'التقديم والإعداد التلفزيوني' : 'TV Presenting & Anchoring',
      description: language === 'ar'
        ? 'إتقان مهارات التقديم التلفزيوني والظهور الإعلامي الاحترافي'
        : 'Master television presenting skills and professional media appearance',
      fullDescription: language === 'ar'
        ? 'برنامج تدريبي مكثف لتطوير مهارات التقديم التلفزيوني والإعداد الإعلامي. ستتعلم كيفية التحدث أمام الكاميرا بثقة واحترافية وإدارة البرامج المباشرة.'
        : 'Intensive training program to develop television presenting and media preparation skills. You will learn how to speak in front of the camera confidently and professionally and manage live programs.',
      image: coursePresenting,
      duration: 5,
      price: language === 'ar' ? '4,200 ريال' : '$1,150',
      level: 'intermediate',
      type: 'onsite',
      curriculum: language === 'ar'
        ? ['أساسيات التقديم', 'لغة الجسد', 'الإلقاء والنطق', 'إدارة البرامج المباشرة', 'التعامل مع الضيوف', 'الإعداد والبحث', 'التعامل مع الأزمات', 'تطبيقات عملية']
        : ['Presenting Basics', 'Body Language', 'Delivery and Pronunciation', 'Live Program Management', 'Guest Handling', 'Preparation and Research', 'Crisis Management', 'Practical Applications'],
      requirements: language === 'ar'
        ? ['مهارات تواصل جيدة', 'ثقة بالنفس', 'لباقة في الحديث']
        : ['Good communication skills', 'Self-confidence', 'Speaking eloquence'],
      whatYouLearn: language === 'ar'
        ? ['التقديم بثقة أمام الكاميرا', 'إدارة البرامج والحوارات', 'التحضير والإعداد الفعال', 'التعامل مع المواقف الصعبة']
        : ['Confident on-camera presenting', 'Program and dialogue management', 'Effective preparation', 'Handling difficult situations'],
    },
    {
      id: 8,
      title: language === 'ar' ? 'صناعة الأفلام الوثائقية' : 'Documentary Filmmaking',
      description: language === 'ar'
        ? 'تعلم فن صناعة الأفلام الوثائقية من الفكرة حتى الإنتاج النهائي'
        : 'Learn the art of documentary filmmaking from concept to final production',
      fullDescription: language === 'ar'
        ? 'دورة شاملة في صناعة الأفلام الوثائقية تغطي جميع مراحل الإنتاج من البحث والتخطيط إلى التصوير والمونتاج. ستتعلم كيفية سرد قصص حقيقية بطريقة مؤثرة.'
        : 'Comprehensive course in documentary filmmaking covering all production stages from research and planning to filming and editing. You will learn how to tell real stories in an impactful way.',
      image: courseDocumentary,
      duration: 7,
      price: language === 'ar' ? '4,800 ريال' : '$1,315',
      level: 'intermediate',
      type: 'onsite',
      curriculum: language === 'ar'
        ? ['مقدمة في السينما الوثائقية', 'البحث والتطوير', 'كتابة المعالجة الوثائقية', 'التصوير الوثائقي', 'المقابلات المتعمقة', 'تقنيات المونتاج الوثائقي', 'الموسيقى والصوت', 'مشروع وثائقي كامل']
        : ['Introduction to Documentary Cinema', 'Research and Development', 'Documentary Treatment Writing', 'Documentary Filming', 'In-depth Interviews', 'Documentary Editing Techniques', 'Music and Sound', 'Complete Documentary Project'],
      requirements: language === 'ar'
        ? ['خبرة في التصوير أو المونتاج', 'كاميرا فيديو احترافية', 'شغف بالقصص الحقيقية']
        : ['Experience in filming or editing', 'Professional video camera', 'Passion for real stories'],
      whatYouLearn: language === 'ar'
        ? ['إنتاج أفلام وثائقية كاملة', 'البحث وتطوير القصص', 'التصوير الوثائقي المتقدم', 'بناء سرد وثائقي مؤثر']
        : ['Produce complete documentaries', 'Research and story development', 'Advanced documentary filming', 'Build impactful documentary narrative'],
    },
    {
      id: 9,
      title: language === 'ar' ? 'موشن جرافيك والمؤثرات البصرية' : 'Motion Graphics & VFX',
      description: language === 'ar'
        ? 'إتقان تصميم الموشن جرافيك والمؤثرات البصرية باستخدام After Effects'
        : 'Master motion graphics design and visual effects using After Effects',
      fullDescription: language === 'ar'
        ? 'برنامج تدريبي متخصص في تصميم الموشن جرافيك والمؤثرات البصرية. ستتعلم كيفية إنشاء رسوم متحركة احترافية ومؤثرات بصرية مذهلة للمحتوى الإعلامي.'
        : 'Specialized training program in motion graphics design and visual effects. You will learn how to create professional animations and stunning visual effects for media content.',
      image: courseMotionGraphics,
      duration: 6,
      price: language === 'ar' ? '4,300 ريال' : '$1,180',
      level: 'beginner',
      type: 'online',
      curriculum: language === 'ar'
        ? ['مقدمة في الموشن جرافيك', 'After Effects الأساسي', 'التحريك والانتقالات', 'تصميم العناوين', 'المؤثرات البصرية', 'التكامل مع Premiere', 'الإنفوجرافيك المتحرك', 'مشاريع تطبيقية']
        : ['Introduction to Motion Graphics', 'After Effects Basics', 'Animation and Transitions', 'Title Design', 'Visual Effects', 'Premiere Integration', 'Animated Infographics', 'Applied Projects'],
      requirements: language === 'ar'
        ? ['مهارات تصميم أساسية', 'جهاز كمبيوتر قوي', 'إبداع وصبر']
        : ['Basic design skills', 'Powerful computer', 'Creativity and patience'],
      whatYouLearn: language === 'ar'
        ? ['تصميم موشن جرافيك احترافي', 'إنشاء مؤثرات بصرية', 'تحريك الشعارات والنصوص', 'إنتاج إنفوجرافيك متحرك']
        : ['Professional motion graphics design', 'Create visual effects', 'Animate logos and text', 'Produce animated infographics'],
    },
    {
      id: 10,
      title: language === 'ar' ? 'كتابة السيناريو والسرد القصصي' : 'Scriptwriting & Storytelling',
      description: language === 'ar'
        ? 'تعلم فن كتابة السيناريو وبناء القصص المرئية المؤثرة'
        : 'Learn the art of scriptwriting and building impactful visual stories',
      fullDescription: language === 'ar'
        ? 'دورة شاملة في كتابة السيناريو والسرد القصصي للمحتوى الإعلامي. ستتعلم كيفية تطوير الأفكار وبناء القصص وكتابة نصوص احترافية للتلفزيون والسينما.'
        : 'Comprehensive course in scriptwriting and storytelling for media content. You will learn how to develop ideas, build stories, and write professional scripts for television and cinema.',
      image: courseScriptwriting,
      duration: 5,
      price: language === 'ar' ? '3,500 ريال' : '$960',
      level: 'beginner',
      type: 'online',
      curriculum: language === 'ar'
        ? ['أساسيات السرد القصصي', 'بناء الشخصيات', 'هيكلة القصة', 'الحوار الفعال', 'تنسيق السيناريو', 'الكتابة للتلفزيون', 'الكتابة للسينما', 'ورش كتابة تطبيقية']
        : ['Storytelling Fundamentals', 'Character Building', 'Story Structure', 'Effective Dialogue', 'Script Format', 'Writing for TV', 'Writing for Cinema', 'Applied Writing Workshops'],
      requirements: language === 'ar'
        ? ['شغف بالكتابة', 'خيال إبداعي', 'لا يتطلب خبرة سابقة']
        : ['Passion for writing', 'Creative imagination', 'No prior experience required'],
      whatYouLearn: language === 'ar'
        ? ['كتابة سيناريو احترافي', 'بناء قصص مؤثرة', 'تطوير شخصيات عميقة', 'كتابة حوارات طبيعية']
        : ['Professional scriptwriting', 'Building impactful stories', 'Developing deep characters', 'Writing natural dialogue'],
    },
  ];

  const filteredCourses = courses.filter((course) => {
    if (filter === 'all') return true;
    return course.type === filter || course.level === filter;
  });

  const filterButtons = [
    { value: 'all', label: t('courses.filter.all') },
    { value: 'online', label: t('courses.filter.online') },
    { value: 'onsite', label: t('courses.filter.onsite') },
    { value: 'beginner', label: t('courses.filter.beginner') },
    { value: 'intermediate', label: t('courses.filter.intermediate') },
  ];

  const handleEnrollClick = (course: Course) => {
    setSelectedCourse(course);
    setDialogOpen(true);
  };

  const handleEnrollmentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.fullName || !formData.email || !formData.phone || !formData.paymentMethod) {
      toast({
        title: language === 'ar' ? 'خطأ' : 'Error',
        description: language === 'ar' ? 'يرجى ملء جميع الحقول' : 'Please fill all fields',
        variant: 'destructive',
      });
      return;
    }

    toast({
      title: language === 'ar' ? 'تم التسجيل بنجاح!' : 'Enrollment Successful!',
      description: language === 'ar' 
        ? `شكراً لتسجيلك في دورة ${selectedCourse?.title}. سنتواصل معك قريباً.`
        : `Thank you for enrolling in ${selectedCourse?.title}. We will contact you soon.`,
    });

    setDialogOpen(false);
    setFormData({ fullName: '', email: '', phone: '', paymentMethod: '' });
  };

  return (
    <div className="min-h-screen py-20 px-4 pattern-bg">
      <div className="container max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 font-display">
            {t('courses.title')}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            {t('courses.subtitle')}
          </p>
          <div className="w-24 h-1 bg-secondary mx-auto shimmer" />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 animate-scale-in">
          {filterButtons.map((btn) => (
            <Button
              key={btn.value}
              variant={filter === btn.value ? 'default' : 'outline'}
              onClick={() => setFilter(btn.value)}
              className={filter === btn.value ? 'bg-secondary hover:bg-secondary/90' : ''}
            >
              {btn.label}
            </Button>
          ))}
        </div>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {filteredCourses.map((course, index) => (
            <Card
              key={course.id}
              className="overflow-hidden hover-lift shadow-elegant animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-48 md:h-64 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute top-4 right-4 flex gap-2">
                  <Badge className="bg-secondary text-primary-foreground">
                    {t(`courses.${course.type}`)}
                  </Badge>
                  <Badge variant="outline" className="bg-background/90">
                    {t(`courses.${course.level}`)}
                  </Badge>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-bold text-foreground mb-3 font-display">
                  {course.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {course.description}
                </p>
                
                <div className="flex flex-wrap gap-4 mb-6 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="h-4 w-4 text-secondary" />
                    <span>{course.duration} {t('courses.weeks')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <DollarSign className="h-4 w-4 text-secondary" />
                    <span>{course.price}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <BarChart className="h-4 w-4 text-secondary" />
                    <span>{t(`courses.${course.level}`)}</span>
                  </div>
                </div>
                
                <Button 
                  className="w-full bg-secondary hover:bg-secondary/90 hover-lift"
                  onClick={() => handleEnrollClick(course)}
                >
                  {t('courses.enroll')}
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Payment Methods */}
        <Card className="p-8 text-center shadow-elegant animate-fade-in">
          <h3 className="text-2xl font-bold text-foreground mb-6 font-display">
            {t('courses.payment.title')}
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-8">
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-8 opacity-70 hover:opacity-100 transition-opacity" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-8 opacity-70 hover:opacity-100 transition-opacity" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-8 opacity-70 hover:opacity-100 transition-opacity" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" alt="Apple Pay" className="h-8 opacity-70 hover:opacity-100 transition-opacity" />
          </div>
        </Card>
      </div>

      {/* Enrollment Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold font-display">
              {t('courses.dialog.title')}
            </DialogTitle>
          </DialogHeader>

          {selectedCourse && (
            <div className="space-y-6">
              {/* Course Header */}
              <div className="relative h-48 rounded-lg overflow-hidden">
                <img
                  src={selectedCourse.image}
                  alt={selectedCourse.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent flex items-end p-6">
                  <h3 className="text-2xl font-bold text-foreground font-display">
                    {selectedCourse.title}
                  </h3>
                </div>
              </div>

              {/* Course Overview */}
              <div className="space-y-4">
                <h4 className="text-xl font-bold text-foreground font-display">
                  {t('courses.dialog.overview')}
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  {selectedCourse.fullDescription}
                </p>

                <div className="flex flex-wrap gap-6 py-4 border-y border-border">
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-secondary" />
                    <span className="text-foreground font-medium">
                      {selectedCourse.duration} {t('courses.weeks')}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5 text-secondary" />
                    <span className="text-foreground font-medium">
                      {selectedCourse.price}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BarChart className="h-5 w-5 text-secondary" />
                    <span className="text-foreground font-medium">
                      {t(`courses.${selectedCourse.level}`)}
                    </span>
                  </div>
                </div>
              </div>

              {/* What You Will Learn */}
              <div className="space-y-3">
                <h4 className="text-xl font-bold text-foreground font-display">
                  {t('courses.dialog.whatYouLearn')}
                </h4>
                <ul className="space-y-2">
                  {selectedCourse.whatYouLearn.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Curriculum */}
              <div className="space-y-3">
                <h4 className="text-xl font-bold text-foreground font-display">
                  {t('courses.dialog.curriculum')}
                </h4>
                <ul className="grid md:grid-cols-2 gap-2">
                  {selectedCourse.curriculum.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-secondary font-bold flex-shrink-0">
                        {index + 1}.
                      </span>
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Requirements */}
              <div className="space-y-3">
                <h4 className="text-xl font-bold text-foreground font-display">
                  {t('courses.dialog.requirements')}
                </h4>
                <ul className="space-y-2">
                  {selectedCourse.requirements.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-secondary">•</span>
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Instructor Info */}
              <div className="space-y-3 bg-muted/30 p-4 rounded-lg">
                <h4 className="text-xl font-bold text-foreground font-display flex items-center gap-2">
                  <User className="h-5 w-5 text-secondary" />
                  {t('courses.dialog.instructor')}
                </h4>
                <p className="text-muted-foreground">
                  {t('courses.dialog.instructorInfo')}
                </p>
              </div>

              {/* Enrollment Form */}
              <form onSubmit={handleEnrollmentSubmit} className="space-y-4 border-t border-border pt-6">
                <h4 className="text-xl font-bold text-foreground font-display">
                  {t('courses.dialog.enrollment')}
                </h4>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">{t('courses.dialog.fullName')}</Label>
                    <Input
                      id="fullName"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">{t('courses.dialog.email')}</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">{t('courses.dialog.phone')}</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="paymentMethod">{t('courses.dialog.paymentMethod')}</Label>
                    <Select
                      value={formData.paymentMethod}
                      onValueChange={(value) => setFormData({ ...formData, paymentMethod: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder={t('courses.dialog.selectPayment')} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="credit-card">{t('courses.dialog.creditCard')}</SelectItem>
                        <SelectItem value="paypal">{t('courses.dialog.paypal')}</SelectItem>
                        <SelectItem value="apple-pay">{t('courses.dialog.applePay')}</SelectItem>
                        <SelectItem value="bank-transfer">{t('courses.dialog.bankTransfer')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    type="submit"
                    className="flex-1 bg-secondary hover:bg-secondary/90"
                  >
                    {t('courses.dialog.completeEnrollment')}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setDialogOpen(false)}
                  >
                    {t('courses.dialog.close')}
                  </Button>
                </div>
              </form>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Courses;