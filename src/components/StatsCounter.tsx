import { useLanguage } from '@/contexts/LanguageContext';
import { useEffect, useState } from 'react';

interface StatItem {
  value: number;
  label: string;
}

const StatsCounter = () => {
  const { t } = useLanguage();
  const [counts, setCounts] = useState({ trainees: 0, workshops: 0, certificates: 0, experience: 0 });

  const stats: StatItem[] = [
    { value: 500, label: t('stats.trainees') },
    { value: 120, label: t('stats.workshops') },
    { value: 25, label: t('stats.certificates') },
    { value: 15, label: t('stats.experience') },
  ];

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    const timers = stats.map((stat, index) => {
      let currentValue = 0;
      const increment = stat.value / steps;
      
      return setInterval(() => {
        currentValue += increment;
        if (currentValue >= stat.value) {
          currentValue = stat.value;
          clearInterval(timers[index]);
        }
        
        setCounts((prev) => ({
          ...prev,
          [['trainees', 'workshops', 'certificates', 'experience'][index]]: Math.floor(currentValue),
        }));
      }, interval);
    });

    return () => timers.forEach((timer) => clearInterval(timer));
  }, []);

    return (
      <section className="pt-8 pb-12 bg-gradient-to-br from-primary to-primary/90">
        <div className="container px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">          {[
            { value: counts.trainees, label: stats[0].label, suffix: '+' },
            { value: counts.workshops, label: stats[1].label, suffix: '+' },
            { value: counts.certificates, label: stats[2].label, suffix: '+' },
            { value: counts.experience, label: stats[3].label, suffix: '+' },
          ].map((stat, index) => (
            <div key={index} className="text-center animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="text-4xl md:text-5xl font-bold text-secondary mb-2">
                {stat.value}{stat.suffix}
              </div>
              <div className="text-primary-foreground/90 font-semibold">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsCounter;