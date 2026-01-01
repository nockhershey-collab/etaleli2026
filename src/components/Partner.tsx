import { useLanguage } from '../contexts/LanguageContext';

export default function Partner() {
  const { t } = useLanguage();

  const partnerTypes = [
    {
      icon: (
        <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      titleKey: 'restaurant' as const,
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: (
        <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
      ),
      titleKey: 'commerce' as const,
      color: 'from-blue-500 to-cyan-500',
    },
  ];

  const handleContactPartner = () => {
    const message = encodeURIComponent(
      `Bonjour, je souhaite devenir partenaire Livoo. Pouvez-vous me donner plus d'informations ?`
    );
    window.open(`https://wa.me/243962839777?text=${message}`, '_blank');
  };

  return (
    <section id="partner" className="relative py-24 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(74,222,128,0.1),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(20,184,166,0.1),transparent_50%)]"></div>

      <div className="absolute top-20 left-20 w-72 h-72 bg-livoo-green/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl"></div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-semibold">
              Rejoignez-nous
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            {t.partner.title}
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            {t.partner.subtitle}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-8 mb-16 max-w-3xl mx-auto">
          {partnerTypes.map((type, index) => (
            <div
              key={index}
              className="group relative bg-white/5 backdrop-blur-xl rounded-3xl p-8 text-center border border-white/10 hover:bg-white/10 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative">
                <div className="relative mx-auto mb-6">
                  <div className={`absolute inset-0 bg-gradient-to-br ${type.color} rounded-2xl blur-xl opacity-50 group-hover:opacity-70 transition-opacity duration-500`}></div>
                  <div className={`relative w-24 h-24 rounded-2xl bg-gradient-to-br ${type.color} flex items-center justify-center mx-auto transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                    {type.icon}
                  </div>
                </div>

                <h3 className="text-2xl font-bold">
                  {t.partner[type.titleKey]}
                </h3>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={handleContactPartner}
            className="group relative inline-flex items-center gap-3 bg-gradient-to-r from-livoo-green to-emerald-600 text-white px-10 py-5 rounded-2xl font-bold text-lg overflow-hidden shadow-2xl shadow-livoo-green/30 hover:shadow-livoo-green/50 transition-all duration-300 hover:scale-105"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>

            <svg className="w-7 h-7 relative z-10 transform transition-transform duration-300 group-hover:rotate-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span className="relative z-10">{t.partner.joinNow}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
