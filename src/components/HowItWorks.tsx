import { useLanguage } from '../contexts/LanguageContext';

export default function HowItWorks() {
  const { t } = useLanguage();

  const steps = [
    {
      number: '1',
      title: t.howItWorks.step1Title,
      description: t.howItWorks.step1Desc,
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      number: '2',
      title: t.howItWorks.step2Title,
      description: t.howItWorks.step2Desc,
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      number: '3',
      title: t.howItWorks.step3Title,
      description: t.howItWorks.step3Desc,
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
        </svg>
      ),
    },
    {
      number: '4',
      title: t.howItWorks.step4Title,
      description: t.howItWorks.step4Desc,
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      ),
    },
  ];

  return (
    <section id="how-it-works" className="relative py-24 bg-gradient-to-br from-gray-50 via-emerald-50/30 to-teal-50/30 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(74,222,128,0.1),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(20,184,166,0.1),transparent_50%)]"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 rounded-full bg-livoo-green/10 border border-livoo-green/20 text-livoo-green text-sm font-semibold">
              Simple & Rapide
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            {t.howItWorks.title}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {t.howItWorks.subtitle}
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-livoo-green via-emerald-600 to-teal-600 transform -translate-y-1/2 rounded-full"></div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map((step, index) => (
              <div key={index} className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-livoo-green/20 to-emerald-600/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>

                <div className="relative bg-white/90 backdrop-blur-xl rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 h-full border border-gray-200/50 group-hover:border-livoo-green/30">
                  <div className="flex flex-col items-center text-center space-y-6">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-livoo-green to-emerald-600 rounded-2xl blur-lg opacity-30"></div>
                      <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-livoo-green to-emerald-600 flex items-center justify-center text-3xl font-bold text-white shadow-xl transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                        {step.number}
                      </div>
                    </div>

                    <div className="relative w-16 h-16 rounded-xl bg-gradient-to-br from-livoo-green/10 to-emerald-600/10 flex items-center justify-center group-hover:from-livoo-green/20 group-hover:to-emerald-600/20 transition-all duration-500">
                      <div className="text-livoo-green transform transition-transform duration-500 group-hover:scale-110">
                        {step.icon}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-livoo-green transition-colors duration-300">
                        {step.title}
                      </h3>
                      <div className="h-1 w-12 mx-auto bg-gradient-to-r from-livoo-green to-emerald-600 rounded-full mb-4 transform transition-all duration-500 group-hover:w-20"></div>
                      <p className="text-gray-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>

                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                    <div className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center border-2 border-livoo-green">
                      <svg className="w-5 h-5 text-livoo-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 text-center">
          <a
            href="https://wa.me/243962839777"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center px-12 py-6 bg-gradient-to-r from-livoo-green to-emerald-600 text-white text-lg font-bold rounded-2xl overflow-hidden shadow-2xl shadow-livoo-green/30 transition-all duration-300 hover:shadow-livoo-green/50 hover:scale-105"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>

            <span className="relative z-10">{t.howItWorks.startNow}</span>

            <svg className="w-6 h-6 ml-3 relative z-10 transform transition-transform duration-300 group-hover:translate-x-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
