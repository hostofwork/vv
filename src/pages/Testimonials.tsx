import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import { Star } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

// Import testimonial images
import testimonial1 from '@/assets/testimonials/testimonial-1.jpg';
import testimonial2 from '@/assets/testimonials/testimonial-2.jpg';
import testimonial3 from '@/assets/testimonials/testimonial-3.jpg';
import testimonial4 from '@/assets/testimonials/testimonial-4.jpg';
import testimonial5 from '@/assets/testimonials/testimonial-5.jpg';
import testimonial6 from '@/assets/testimonials/testimonial-6.jpg';
import testimonial7 from '@/assets/testimonials/testimonial-7.jpg';
import testimonial8 from '@/assets/testimonials/testimonial-8.jpg';
import testimonial9 from '@/assets/testimonials/testimonial-9.jpg';
import testimonial10 from '@/assets/testimonials/testimonial-10.jpg';
import testimonial11 from '@/assets/testimonials/testimonial-11.jpg';
import testimonial12 from '@/assets/testimonials/testimonial-12.jpg';
import testimonial13 from '@/assets/testimonials/testimonial-13.jpg';
import testimonial14 from '@/assets/testimonials/testimonial-14.jpg';
import testimonial15 from '@/assets/testimonials/testimonial-15.jpg';
import testimonial16 from '@/assets/testimonials/testimonial-16.jpg';
import testimonial17 from '@/assets/testimonials/testimonial-17.jpg';
import testimonial18 from '@/assets/testimonials/testimonial-18.jpg';
import testimonial19 from '@/assets/testimonials/testimonial-19.jpg';
import testimonial20 from '@/assets/testimonials/testimonial-20.jpg';
import testimonial21 from '@/assets/testimonials/testimonial-21.jpg';
import testimonial22 from '@/assets/testimonials/testimonial-22.jpg';

const Testimonials = () => {
  const { language } = useLanguage();

  const testimonials = [
    {
      name: language === 'ar' ? 'أحمد الكواري' : 'Ahmed Al-Kuwari',
      role: language === 'ar' ? 'مخرج تلفزيوني' : 'TV Director',
      image: testimonial1,
      text: language === 'ar'
        ? 'تجربة تدريبية استثنائية غيرت مساري المهني بالكامل. المدرب محترف وملم بأحدث التقنيات.'
        : 'An exceptional training experience that completely changed my career path. The instructor is professional and knowledgeable about the latest techniques.',
      rating: 5,
    },
    {
      name: language === 'ar' ? 'مريم الأنصاري' : 'Mariam Al-Ansari',
      role: language === 'ar' ? 'مصورة محترفة' : 'Professional Photographer',
      image: testimonial2,
      text: language === 'ar'
        ? 'أفضل دورة تصوير حضرتها في حياتي. التطبيق العملي والاهتمام بالتفاصيل كان رائعاً.'
        : 'The best photography course I have ever attended. The practical application and attention to detail were amazing.',
      rating: 5,
    },
    {
      name: language === 'ar' ? 'سعيد المري' : 'Saeed Al-Marri',
      role: language === 'ar' ? 'صحفي' : 'Journalist',
      image: testimonial3,
      text: language === 'ar'
        ? 'الدورة أعطتني الثقة للعمل في المجال الإعلامي. المحتوى شامل والشرح واضح جداً.'
        : 'The course gave me confidence to work in the media field. The content is comprehensive and the explanation is very clear.',
      rating: 5,
    },
    {
      name: language === 'ar' ? 'فاطمة المهندي' : 'Fatima Al-Mohannadi',
      role: language === 'ar' ? 'منتجة محتوى' : 'Content Producer',
      image: testimonial4,
      text: language === 'ar'
        ? 'تعلمت مهارات لم أكن أعلم بوجودها. المدرب صبور ويشرح بطريقة مبسطة.'
        : 'I learned skills I did not know existed. The instructor is patient and explains in a simple way.',
      rating: 5,
    },
    {
      name: language === 'ar' ? 'محمد الدوسري' : 'Mohammed Al-Dosari',
      role: language === 'ar' ? 'مونتير' : 'Video Editor',
      image: testimonial5,
      text: language === 'ar'
        ? 'دورة المونتاج كانت شاملة وعملية. الآن أعمل في شركة إنتاج كبرى.'
        : 'The editing course was comprehensive and practical. Now I work at a major production company.',
      rating: 5,
    },
    {
      name: language === 'ar' ? 'نورة السليطي' : 'Noura Al-Sulaiti',
      role: language === 'ar' ? 'مذيعة' : 'TV Presenter',
      image: testimonial6,
      text: language === 'ar'
        ? 'المدرب ساعدني على تطوير أسلوبي في التقديم وزاد ثقتي أمام الكاميرا.'
        : 'The instructor helped me develop my presentation style and increased my confidence in front of the camera.',
      rating: 5,
    },
    {
      name: language === 'ar' ? 'عبدالله العطية' : 'Abdullah Al-Attiyah',
      role: language === 'ar' ? 'مدير إنتاج' : 'Production Manager',
      image: testimonial7,
      text: language === 'ar'
        ? 'خبرة واسعة وأسلوب تدريب احترافي. أنصح كل من يريد الدخول للمجال الإعلامي.'
        : 'Extensive experience and professional training style. I recommend it to everyone who wants to enter the media field.',
      rating: 5,
    },
    {
      name: language === 'ar' ? 'شيخة الجابر' : 'Sheikha Al-Jaber',
      role: language === 'ar' ? 'مصممة جرافيك' : 'Graphic Designer',
      image: testimonial8,
      text: language === 'ar'
        ? 'تعلمت كيفية دمج التصميم مع الإنتاج الإعلامي بشكل احترافي.'
        : 'I learned how to professionally integrate design with media production.',
      rating: 5,
    },
    {
      name: language === 'ar' ? 'خالد الخليفي' : 'Khaled Al-Khulaifi',
      role: language === 'ar' ? 'مصور سينمائي' : 'Cinematographer',
      image: testimonial9,
      text: language === 'ar'
        ? 'الدورة أضافت لي الكثير من المهارات التقنية والفنية في التصوير السينمائي.'
        : 'The course added many technical and artistic skills in cinematography.',
      rating: 5,
    },
    {
      name: language === 'ar' ? 'لطيفة الحمد' : 'Latifa Al-Hamd',
      role: language === 'ar' ? 'منتجة أفلام' : 'Film Producer',
      image: testimonial10,
      text: language === 'ar'
        ? 'استثمار رائع لتطوير المسيرة المهنية. المحتوى قيم والأساليب حديثة.'
        : 'A great investment for career development. Valuable content and modern methods.',
      rating: 5,
    },
    {
      name: language === 'ar' ? 'علي الشمري' : 'Ali Al-Shamari',
      role: language === 'ar' ? 'محرر أخبار' : 'News Editor',
      image: testimonial11,
      text: language === 'ar'
        ? 'الدورة ساعدتني على فهم عملية الإنتاج الإخباري بشكل كامل.'
        : 'The course helped me understand the news production process completely.',
      rating: 5,
    },
    {
      name: language === 'ar' ? 'موزة الملا' : 'Moza Al-Mulla',
      role: language === 'ar' ? 'مراسلة تلفزيونية' : 'TV Correspondent',
      image: testimonial12,
      text: language === 'ar'
        ? 'تدريب متميز في التغطية الإخبارية والتقارير الميدانية.'
        : 'Excellent training in news coverage and field reporting.',
      rating: 5,
    },
    {
      name: language === 'ar' ? 'حمد النعيمي' : 'Hamad Al-Nuaimi',
      role: language === 'ar' ? 'مصور فوتوغرافي' : 'Photographer',
      image: testimonial13,
      text: language === 'ar'
        ? 'أصبحت أفهم الإضاءة والتكوين بشكل لم أتخيله. دورة غيرت نظرتي للتصوير.'
        : 'I now understand lighting and composition in ways I never imagined. A course that changed my view of photography.',
      rating: 5,
    },
    {
      name: language === 'ar' ? 'عائشة المسند' : 'Aisha Al-Musnad',
      role: language === 'ar' ? 'معدة برامج' : 'Program Producer',
      image: testimonial14,
      text: language === 'ar'
        ? 'تعلمت كيفية إنتاج برامج تلفزيونية من الفكرة إلى التنفيذ.'
        : 'I learned how to produce TV programs from concept to execution.',
      rating: 5,
    },
    {
      name: language === 'ar' ? 'جاسم القحطاني' : 'Jassim Al-Qahtani',
      role: language === 'ar' ? 'مخرج إعلانات' : 'Commercial Director',
      image: testimonial15,
      text: language === 'ar'
        ? 'الدورة منحتني المهارات اللازمة لإخراج إعلانات احترافية.'
        : 'The course gave me the skills needed to direct professional commercials.',
      rating: 5,
    },
    {
      name: language === 'ar' ? 'سارة البوعينين' : 'Sara Al-Buainain',
      role: language === 'ar' ? 'مديرة تصوير' : 'Director of Photography',
      image: testimonial16,
      text: language === 'ar'
        ? 'المدرب متمكن جداً ويشارك خبراته العملية بسخاء.'
        : 'The instructor is very knowledgeable and generously shares practical experience.',
      rating: 5,
    },
    {
      name: language === 'ar' ? 'عبدالرحمن السادة' : 'Abdulrahman Al-Saadah',
      role: language === 'ar' ? 'مخرج وثائقيات' : 'Documentary Director',
      image: testimonial17,
      text: language === 'ar'
        ? 'تعلمت فنون السرد الوثائقي والإخراج الإبداعي.'
        : 'I learned the art of documentary storytelling and creative directing.',
      rating: 5,
    },
    {
      name: language === 'ar' ? 'هند الهاجري' : 'Hind Al-Hajri',
      role: language === 'ar' ? 'مونتيرة' : 'Editor',
      image: testimonial18,
      text: language === 'ar'
        ? 'دورة شاملة في المونتاج من الأساسيات إلى الاحتراف.'
        : 'Comprehensive editing course from basics to professionalism.',
      rating: 5,
    },
    {
      name: language === 'ar' ? 'يوسف البوسعيدي' : 'Yousuf Al-Busaidi',
      role: language === 'ar' ? 'منتج تنفيذي' : 'Executive Producer',
      image: testimonial19,
      text: language === 'ar'
        ? 'المدرب يمتلك خبرة واسعة وينقلها بطريقة سلسة ومفهومة.'
        : 'The instructor has extensive experience and conveys it smoothly and clearly.',
      rating: 5,
    },
    {
      name: language === 'ar' ? 'جميلة الكعبي' : 'Jamila Al-Kaabi',
      role: language === 'ar' ? 'مصورة وثائقيات' : 'Documentary Photographer',
      image: testimonial20,
      text: language === 'ar'
        ? 'أفضل استثمار في تطوير مهاراتي المهنية.'
        : 'The best investment in developing my professional skills.',
      rating: 5,
    },
    {
      name: language === 'ar' ? 'راشد الهتمي' : 'Rashid Al-Hitmi',
      role: language === 'ar' ? 'مصور رياضي' : 'Sports Photographer',
      image: testimonial21,
      text: language === 'ar'
        ? 'تعلمت تقنيات التصوير الرياضي الاحترافي والتقاط اللحظات الحاسمة.'
        : 'I learned professional sports photography techniques and capturing decisive moments.',
      rating: 5,
    },
    {
      name: language === 'ar' ? 'ريم السيد' : 'Reem Al-Sayyed',
      role: language === 'ar' ? 'مديرة إنتاج رقمي' : 'Digital Production Manager',
      image: testimonial22,
      text: language === 'ar'
        ? 'الدورة مكنتني من قيادة فريق إنتاج رقمي بكفاءة عالية.'
        : 'The course enabled me to lead a digital production team with high efficiency.',
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen py-20 px-4 pattern-bg">
      <div className="container max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 font-display">
            {language === 'ar' ? 'آراء المتدربين' : 'Student Testimonials'}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            {language === 'ar' ? 'شهادات حقيقية من متدربين سابقين' : 'Real testimonials from past trainees'}
          </p>
          <div className="w-24 h-1 bg-secondary mx-auto shimmer" />
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-6 hover-lift shadow-elegant animate-fade-in-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-full overflow-hidden mb-4 ring-4 ring-secondary/20">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-1">
                  {testimonial.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {testimonial.role}
                </p>
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {testimonial.text}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;