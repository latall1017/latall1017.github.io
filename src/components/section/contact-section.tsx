import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { getResumeData } from "@/data/resume";
import { useLanguage } from "@/lib/i18n";

export default function ContactSection() {
  const { lang } = useLanguage();
  const DATA = getResumeData(lang);

  return (
    <div className="border rounded-xl p-6 sm:p-10 relative">
      <div className="absolute -top-3.5 sm:-top-4 border bg-primary z-10 rounded-xl px-3 sm:px-4 py-0.5 sm:py-1 left-1/2 -translate-x-1/2">
        <span className="text-background text-xs sm:text-sm font-medium">{DATA.sections.contact.label}</span>
      </div>
      <div className="absolute inset-0 top-0 left-0 right-0 h-1/2 rounded-xl overflow-hidden">
        <FlickeringGrid
          className="h-full w-full"
          squareSize={2}
          gridGap={2}
          style={{
            maskImage: "linear-gradient(to bottom, black, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
          }}
        />
      </div>
      <div className="relative flex flex-col items-center gap-3 sm:gap-4 text-center">
        <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tighter">
          {DATA.sections.contact.heading}
        </h2>
        <p className="mx-auto max-w-lg text-sm sm:text-base text-muted-foreground text-balance leading-relaxed">
          {DATA.sections.contact.text}
        </p>
      </div>
    </div>
  );
}

