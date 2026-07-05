import Image from "next/image";
import { menuChapters } from "@/lib/menu-data";
import { BlurFade } from "@/components/ui/blur-fade";

export default function MenuPage() {
  return (
    <main className="bg-cream">
      {menuChapters.map((chapter, ci) => (
        <section key={ci} className="relative">
          {/* Fullscreen food image */}
          <div className="relative h-screen w-full overflow-hidden">
            <Image
              src={chapter.image}
              alt={`${chapter.eyebrow} presentation`}
              fill
              priority={ci === 0}
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/10 to-cream" />
            {ci === 0 && (
              <div className="absolute top-28 left-6 md:left-16">
                <span className="eyebrow text-cream/80">Pink Verranda</span>
                <h1 className="font-display text-6xl md:text-8xl text-cream mt-2">MENU</h1>
              </div>
            )}
            {ci !== 0 && (
              <div className="absolute bottom-16 left-6 md:left-16">
                <span className="eyebrow text-cream/80">{chapter.eyebrow}</span>
              </div>
            )}
          </div>

          {/* Category groups reveal below image */}
          <div className="max-w-5xl mx-auto px-6 py-24 space-y-20">
            {chapter.groups.map((group, gi) => (
              <div
                key={gi}
                className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
              >
                {group.map((category, catI) => (
                  <BlurFade
                    key={category.name}
                    inView
                    inViewMargin="-100px"
                    delay={0.08 * catI}
                  >
                    <div className="rounded-2xl border border-ink/10 bg-sand/40 p-6 h-full">
                      <h3 className="font-display text-2xl text-clay mb-4">
                        {category.name}
                      </h3>
                      <ul className="space-y-2">
                        {category.items.map((item) => (
                          <li
                            key={item}
                            className="text-ink/75 text-sm font-body flex items-start gap-2"
                          >
                            <span className="text-gold mt-1">•</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </BlurFade>
                ))}
              </div>
            ))}
          </div>
        </section>
      ))}

      <div className="text-center pb-24">
        <p className="text-ink/40 text-sm font-body max-w-md mx-auto">
          Every dish is prepared pure vegetarian, with Jain and vegan customization
          available on request.
        </p>
      </div>
    </main>
  );
}
