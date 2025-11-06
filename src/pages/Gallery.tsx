import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { X } from 'lucide-react';
import galleryDuring1 from '@/assets/gallery-during-1.jpg';
import galleryDuring2 from '@/assets/gallery-during-2.jpg';
import galleryAfter1 from '@/assets/gallery-after-1.jpg';
import galleryBts from '@/assets/gallery-bts.jpg';
import courseProduction from '@/assets/course-production.jpg';
import courseEditing from '@/assets/course-editing.jpg';

const Gallery = () => {
  const { t } = useLanguage();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleries = [
    {
      title: t('gallery.before'),
      images: [courseProduction, courseEditing],
    },
    {
      title: t('gallery.during'),
      images: [galleryDuring1, galleryDuring2],
    },
    {
      title: t('gallery.after'),
      images: [galleryAfter1, courseProduction],
    },
    {
      title: t('gallery.bts'),
      images: [galleryBts, galleryDuring2],
    },
  ];

  return (
    <div className="min-h-screen py-20 px-4 pattern-bg">
      <div className="container max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 font-display">
            {t('gallery.title')}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            {t('gallery.subtitle')}
          </p>
          <div className="w-24 h-1 bg-secondary mx-auto shimmer" />
        </div>

        {/* Gallery Sections */}
        <div className="space-y-16">
          {galleries.map((section, sectionIndex) => (
            <div key={sectionIndex} className="animate-fade-in-up" style={{ animationDelay: `${sectionIndex * 0.1}s` }}>
              <h2 className="text-3xl font-bold text-foreground mb-8 text-center font-display">
                {section.title}
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {section.images.map((image, imageIndex) => (
                  <Card
                    key={imageIndex}
                    className="overflow-hidden cursor-pointer group hover-lift shadow-elegant"
                    onClick={() => setSelectedImage(image)}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={image}
                        alt={`${section.title} ${imageIndex + 1}`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-5xl p-0 bg-transparent border-none">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute -top-12 right-0 p-2 rounded-full bg-background/80 hover:bg-background transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
          {selectedImage && (
            <img
              src={selectedImage}
              alt="Gallery Image"
              className="w-full h-auto rounded-lg shadow-2xl animate-scale-in"
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Gallery;