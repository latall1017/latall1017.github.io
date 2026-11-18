import BlurFade from "@/components/magicui/blur-fade";
import { getResumeData } from "@/data/resume";
import { useLanguage } from "@/lib/i18n";

const BLUR_FADE_DELAY = 0.04;

export default function PhotosSection() {
  const { lang } = useLanguage();
  const DATA = getResumeData(lang);
  const photos = DATA.photos;
  const topPhotos = photos.slice(0, 3);
  const centerPhoto = photos[3];
  const bottomPhotos = photos.slice(4, 7);

  return (
    <section id="photos">
      <div className="flex min-h-0 flex-col gap-y-4">
        <div className="flex items-center w-full">
          <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
          <div className="border bg-primary z-10 rounded-xl px-4 py-1">
            <span className="text-background text-sm font-medium">Photos</span>
          </div>
          <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
        </div>
        <div className="flex flex-col gap-y-3 items-center justify-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">{DATA.sections.photos.heading}</h2>
        </div>

        {/* 3 - 1 - 3 Photo Layout */}
        <div className="flex flex-col gap-2 sm:gap-3">
          {/* Top row: 3 photos */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {topPhotos.map((photo, idx) => (
              <BlurFade key={photo.src} delay={BLUR_FADE_DELAY * 14 + idx * 0.05}>
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-28 sm:h-64 rounded-lg sm:rounded-xl object-cover border border-border shadow-sm hover:scale-[1.02] transition-transform duration-200"
                  loading="lazy"
                />
              </BlurFade>
            ))}
          </div>

          {/* Center row: 1 prominent photo */}
          {centerPhoto && (
            <BlurFade delay={BLUR_FADE_DELAY * 14 + 3 * 0.05}>
              <img
                src={centerPhoto.src}
                alt={centerPhoto.alt}
                className="w-full h-44 sm:h-80 rounded-lg sm:rounded-xl object-cover border border-border shadow-md hover:scale-[1.01] transition-transform duration-200"
                loading="lazy"
              />
            </BlurFade>
          )}

          {/* Bottom row: 3 photos */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {bottomPhotos.map((photo, idx) => (
              <BlurFade key={photo.src} delay={BLUR_FADE_DELAY * 14 + (idx + 4) * 0.05}>
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-28 sm:h-64 rounded-lg sm:rounded-xl object-cover border border-border shadow-sm hover:scale-[1.02] transition-transform duration-200"
                  loading="lazy"
                />
              </BlurFade>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
