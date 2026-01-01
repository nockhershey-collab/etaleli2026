import { useLanguage } from '../contexts/LanguageContext';

export default function NewYearPromo() {
  const { t } = useLanguage();

  const confettiColors = ['bg-livoo-green', 'bg-emerald-500', 'bg-teal-500', 'bg-yellow-400', 'bg-white'];
  const festiveEmojis = ['✨', '⭐', '🎊', '🎉', '🎆', '🎇', '💫', '🌟', '⚡', '🎁'];

  return (
    <section className="relative py-20 bg-gradient-to-br from-emerald-50 via-white to-teal-50 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(74,222,128,0.1),transparent_70%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(20,184,166,0.1),transparent_70%)]"></div>

      <div className="absolute top-10 left-10 w-64 h-64 bg-livoo-green/5 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-2 h-2 ${confettiColors[Math.floor(Math.random() * confettiColors.length)]} rounded-full opacity-60 animate-confetti`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `-20px`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${4 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={`float-${i}`}
            className="absolute text-2xl animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          >
            {festiveEmojis[Math.floor(Math.random() * festiveEmojis.length)]}
          </div>
        ))}
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <div
            key={`balloon-${i}`}
            className="absolute text-3xl animate-balloon"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${15 + Math.random() * 10}s`,
            }}
          >
            🎈
          </div>
        ))}
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div
            key={`star-${i}`}
            className="absolute w-1 h-1 bg-yellow-300 rounded-full animate-shooting-star"
            style={{
              left: `${Math.random() * 50 + 50}%`,
              top: `${Math.random() * 50}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${1.5 + Math.random()}s`,
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={`twinkle-${i}`}
            className="absolute w-1.5 h-1.5 bg-white rounded-full animate-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(3)].map((_, i) => (
          <div
            key={`firework-${i}`}
            className="absolute"
            style={{
              left: `${20 + Math.random() * 60}%`,
              top: `${20 + Math.random() * 60}%`,
            }}
          >
            {[...Array(12)].map((_, j) => {
              const angle = (j / 12) * Math.PI * 2;
              const distance = 50;
              return (
                <div
                  key={j}
                  className={`absolute w-1.5 h-1.5 ${confettiColors[Math.floor(Math.random() * confettiColors.length)]} rounded-full animate-firework`}
                  style={{
                    '--tx': `${Math.cos(angle) * distance}px`,
                    '--ty': `${Math.sin(angle) * distance}px`,
                    animationDelay: `${i * 2 + Math.random()}s`,
                    animationDuration: '1.5s',
                  } as React.CSSProperties}
                />
              );
            })}
          </div>
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white/60 backdrop-blur-xl rounded-[3rem] shadow-2xl border border-gray-200/50 overflow-hidden">
          <div className="p-8 sm:p-12 lg:p-16">
            <div className="text-center space-y-8">
              <div className="inline-flex items-center px-6 py-2 bg-gradient-to-r from-livoo-green/10 to-emerald-600/10 rounded-full border border-livoo-green/20 animate-pulse">
                <svg className="w-5 h-5 text-livoo-green mr-2 animate-spin" style={{ animationDuration: '3s' }} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="text-sm font-semibold text-gray-700">Offre limitée</span>
              </div>

              <div>
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 relative inline-block">
                  {t.newYear.title}
                  <div className="absolute inset-0 animate-shimmer"></div>
                </h2>
                <div className="h-1 w-24 mx-auto bg-gradient-to-r from-livoo-green to-emerald-600 rounded-full animate-pulse"></div>
              </div>

              <p className="text-xl sm:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                {t.newYear.subtitle}
              </p>

              <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto pt-8">
                <div className="group bg-gradient-to-br from-white to-emerald-50/30 rounded-2xl p-6 border-2 border-livoo-green/10 hover:border-livoo-green/30 transition-all duration-300 hover:shadow-xl hover:shadow-livoo-green/10 hover:-translate-y-2">
                  <div className="w-14 h-14 mx-auto mb-4 bg-gradient-to-br from-livoo-green to-emerald-600 rounded-2xl flex items-center justify-center transform transition-transform group-hover:scale-110 group-hover:rotate-12 animate-bounce-slow">
                    <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {t.newYear.feature1Title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {t.newYear.feature1Desc}
                  </p>
                </div>

                <div className="group bg-gradient-to-br from-white to-emerald-50/30 rounded-2xl p-6 border-2 border-livoo-green/10 hover:border-livoo-green/30 transition-all duration-300 hover:shadow-xl hover:shadow-livoo-green/10 hover:-translate-y-2" style={{ animationDelay: '0.5s' }}>
                  <div className="w-14 h-14 mx-auto mb-4 bg-gradient-to-br from-livoo-green to-emerald-600 rounded-2xl flex items-center justify-center transform transition-transform group-hover:scale-110 group-hover:rotate-12 animate-bounce-slow">
                    <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {t.newYear.feature2Title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {t.newYear.feature2Desc}
                  </p>
                </div>

                <div className="group bg-gradient-to-br from-white to-emerald-50/30 rounded-2xl p-6 border-2 border-livoo-green/10 hover:border-livoo-green/30 transition-all duration-300 hover:shadow-xl hover:shadow-livoo-green/10 hover:-translate-y-2" style={{ animationDelay: '1s' }}>
                  <div className="w-14 h-14 mx-auto mb-4 bg-gradient-to-br from-livoo-green to-emerald-600 rounded-2xl flex items-center justify-center transform transition-transform group-hover:scale-110 group-hover:rotate-12 animate-bounce-slow">
                    <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {t.newYear.feature3Title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {t.newYear.feature3Desc}
                  </p>
                </div>
              </div>

              <div className="pt-8">
                <div className="relative inline-block">
                  <div className="absolute inset-0 animate-glow rounded-2xl text-livoo-green opacity-50 blur-xl"></div>
                  <a
                    href="https://wa.me/243962839777"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative group inline-flex items-center px-10 py-5 bg-gradient-to-r from-livoo-green to-emerald-600 text-white text-lg font-bold rounded-2xl shadow-2xl shadow-livoo-green/30 hover:shadow-livoo-green/50 transition-all duration-300 hover:scale-105 animate-bounce-slow"
                  >
                    <svg className="w-6 h-6 mr-3 animate-wave" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                    <span>{t.newYear.cta}</span>
                    <svg className="w-5 h-5 ml-3 transform transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </a>
                  <div className="absolute -inset-2 pointer-events-none">
                    {[...Array(8)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute text-yellow-400 text-lg animate-twinkle"
                        style={{
                          left: `${Math.random() * 100}%`,
                          top: `${Math.random() * 100}%`,
                          animationDelay: `${Math.random() * 2}s`,
                        }}
                      >
                        ✨
                      </div>
                    ))}
                  </div>
                </div>
                <p className="mt-4 text-sm text-gray-500 flex items-center justify-center space-x-2">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{t.newYear.validity}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
