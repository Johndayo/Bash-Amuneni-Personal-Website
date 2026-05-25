import { PhotographerProfile } from '@/types/photographer';
import { Mail, Phone } from 'lucide-react';

interface AboutPageLayoutProps {
  photographer: PhotographerProfile;
}

export function AboutPageLayout({ photographer }: AboutPageLayoutProps) {
  return (
    <div className="py-8 sm:py-12">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 sm:gap-8 lg:gap-12">
          <div className="lg:col-span-3 flex flex-col">
            <div className="space-y-8 sm:space-y-12">
              <section>
                <h1 className="text-2xl sm:text-3xl lg:text-[2.25rem] leading-tight font-serif font-bold text-foreground mb-2">
                  {photographer.name}
                </h1>
                <p className="text-base sm:text-lg text-gray-600">{photographer.tagline}</p>
                {photographer.subTagline && (
                  <p className="mt-1 text-sm sm:text-base text-gray-500 italic">
                    {photographer.subTagline}
                  </p>
                )}
              </section>

              <section>
                <h2 className="text-lg sm:text-xl lg:text-[1.75rem] leading-tight font-serif font-bold text-foreground mb-4 sm:mb-6">
                  Biography
                </h2>
                <p className="text-sm sm:text-base lg:text-[1.0625rem] leading-relaxed text-gray-700">
                  {photographer.bio}
                </p>
              </section>

              {photographer.statement && (
                <section>
                  <h2 className="text-lg sm:text-xl lg:text-[1.75rem] leading-tight font-serif font-bold text-foreground mb-4 sm:mb-6">
                    Artist Statement
                  </h2>
                  <p className="text-sm sm:text-base lg:text-[1.0625rem] leading-relaxed text-gray-700 italic">
                    {photographer.statement}
                  </p>
                </section>
              )}

              {photographer.stats && photographer.stats.length > 0 && (
                <section>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
                    {photographer.stats.map((stat, i) => (
                      <div key={i} className="border-t border-gray-200 pt-3">
                        <div className="text-xl sm:text-2xl font-serif font-bold text-foreground">
                          {stat.figure}
                        </div>
                        <div className="text-xs sm:text-sm text-gray-600 mt-1">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>

            <section className="border-t border-gray-200 pt-6 sm:pt-8 mt-8 sm:mt-12">
              <h2 className="text-lg sm:text-xl lg:text-[1.75rem] leading-tight font-serif font-bold text-foreground mb-4 sm:mb-6">
                Get in Touch
              </h2>
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 flex-shrink-0" />
                  <a
                    href={`mailto:${photographer.contact.email}`}
                    className="text-sm sm:text-base text-gray-700 hover:text-foreground transition-colors"
                  >
                    {photographer.contact.email}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 flex-shrink-0" />
                  <a
                    href={`tel:${photographer.contact.phone}`}
                    className="text-sm sm:text-base text-gray-700 hover:text-foreground transition-colors"
                  >
                    {photographer.contact.phone}
                  </a>
                </div>
                {(photographer.contact.twitter || photographer.contact.instagram) && (
                  <div className="flex flex-wrap gap-4 pt-2 text-sm">
                    {photographer.contact.twitter && (
                      <a
                        href={photographer.contact.twitter}
                        target="_blank"
                        rel="noreferrer"
                        className="text-gray-700 hover:text-foreground transition-colors"
                      >
                        Twitter
                      </a>
                    )}
                    {photographer.contact.instagram && (
                      <a
                        href={photographer.contact.instagram}
                        target="_blank"
                        rel="noreferrer"
                        className="text-gray-700 hover:text-foreground transition-colors"
                      >
                        Instagram
                      </a>
                    )}
                  </div>
                )}
              </div>
            </section>
          </div>

          <div className="lg:col-span-2">
            <img
              src={photographer.portrait}
              alt={`Portrait of ${photographer.name}`}
              className="w-full h-auto rounded-sm shadow-sm"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
