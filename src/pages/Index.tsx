import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Download, BookOpen, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import StatsCounter from '@/components/StatsCounter';
import instructorHero from '@/1.jpeg';

const Index = () => {
  const { t } = useLanguage();

  const achievements = [
    { year: '2023', title: t('achievements.2023'), org: '' },
    { year: '2020', title: t('achievements.2020'), org: '' },
    { year: '2017', title: t('achievements.2017'), org: '' },
    { year: '2016', title: t('achievements.2016'), org: '' },
    { year: '2012', title: t('achievements.2012'), org: '' },
    { year: '2007', title: t('achievements.2007'), org: '' },
    { year: '2004', title: t('achievements.2004'), org: '' },
  ];

  return (
    <div className="min-h-screen">
{/* Hero Section */}
<section className="relative h-[60vh] md:h-[80vh] flex items-center justify-center overflow-hidden">
  {/* Background Image with Overlay */}
  <div className="absolute inset-0 z-0 bg-[#0E223F]">
    <img
      src={instructorHero}
      alt="Professional Media Instructor"
      className="w-full h-[60vh] md:h-[85vh] object-cover object-[center_25%]"
    />
  </div>

  {/* Content */}
  <div className="container px-4 relative z-10">
    <div className="max-w-3xl animate-fade-in-up">
      <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6 font-display">
        {t('hero.title')}
      </h1>
      <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8">
        {t('hero.subtitle')}
      </p>
      <div className="flex flex-wrap gap-4">
        <Link to="/courses">
          <Button size="lg" variant="secondary" className="hover-lift">
            <BookOpen className="mr-2 h-5 w-5" />
            {t('hero.cta.courses')}
          </Button>
        </Link>
        <Link to="/contact">
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
          >
            <Mail className="mr-2 h-5 w-5" />
            {t('hero.cta.contact')}
          </Button>
        </Link>
        <Button
          size="lg"
          variant="ghost"
          className="text-primary-foreground hover:bg-primary-foreground/20"
        >
          <Download className="mr-2 h-5 w-5" />
          {t('hero.cta.cv')}
        </Button>
      </div>
    </div>
  </div>
</section>
      {/* Stats Section */}
      <StatsCounter />

      {/* Bio Section */}
      <section className="py-20 px-4 bg-background">
        <div className="container max-w-5xl">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 font-display">
              {t('profile.title')}
            </h2>
            <div className="w-24 h-1 bg-secondary mx-auto mb-8 shimmer" />
          </div>
          
          <Card className="p-8 md:p-12 shadow-elegant hover-gold animate-scale-in">
            <p className="text-lg leading-relaxed text-muted-foreground text-center">
              {t('profile.bio')}
            </p>
          </Card>
        </div>
      </section>

      {/* Achievements Timeline */}
      <section className="py-20 px-4 pattern-bg">
        <div className="container max-w-5xl">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 font-display">
              {t('profile.achievements')}
            </h2>
            <div className="w-24 h-1 bg-secondary mx-auto shimmer" />
          </div>

          <div className="space-y-8">
            {achievements.map((achievement, index) => (
              <Card
                key={index}
                className="p-6 md:p-8 hover-lift animate-slide-in-right shadow-elegant"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center shadow-gold">
                      <span className="text-xl font-bold text-primary-foreground">
                        {achievement.year}
                      </span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {achievement.title}
                    </h3>
                    <p className="text-muted-foreground">{achievement.org}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary to-primary/90">
        <div className="container max-w-4xl text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-6 animate-fade-in-up">
            {t('hero.subtitle')}
          </h2>
          <div className="flex flex-wrap justify-center gap-4 animate-scale-in">
            <Link to="/courses">
              <Button size="lg" variant="secondary" className="hover-lift">
                {t('hero.cta.courses')}
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                {t('hero.cta.contact')}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
