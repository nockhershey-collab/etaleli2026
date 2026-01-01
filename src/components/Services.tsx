import { useEffect, useState } from 'react';
import { supabase, Service } from '../lib/supabase';
import { useLanguage } from '../contexts/LanguageContext';

export default function Services() {
  const [services, setServices] = useState<Service[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const { t } = useLanguage();

  const gradients = [
    'from-emerald-500 to-teal-600',
    'from-blue-500 to-cyan-600',
    'from-orange-500 to-red-600',
    'from-purple-500 to-pink-600',
    'from-green-500 to-emerald-600',
  ];

  const getServiceName = (serviceName: string): string => {
    return t.serviceNames[serviceName as keyof typeof t.serviceNames] || serviceName;
  };

  const getServiceDescription = (description: string): string => {
    return t.serviceDescriptions[description as keyof typeof t.serviceDescriptions] || description;
  };

  useEffect(() => {
    loadServices();
  }, []);

  useEffect(() => {
    if (services.length === 0) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % services.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [services.length]);

  const loadServices = async () => {
    const { data } = await supabase
      .from('services')
      .select('*')
      .eq('active', true)
      .order('created_at');

    if (data) {
      setServices(data);
    }
  };

  const getIconSvg = (icon: string) => {
    switch (icon) {
      case 'food':
        return (
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        );
      case 'shopping':
        return (
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        );
      case 'pharmacy':
        return (
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        );
      case 'package':
        return (
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
        );
      case 'ecommerce':
        return (
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
        );
      case 'premium':
        return (
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <section id="services" className="relative py-24 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(74,222,128,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(74,222,128,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 rounded-full bg-livoo-green/10 border border-livoo-green/20 text-livoo-green text-sm font-semibold">
              Nos Services
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            {t.services.title}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {t.services.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="group relative"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-livoo-green/20 to-emerald-600/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>

              <div className="relative bg-white rounded-3xl p-8 border border-gray-200 hover:border-livoo-green/30 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 h-full">
                <div className="relative mb-6">
                  <div className="absolute inset-0 bg-gradient-to-br from-livoo-green to-emerald-600 rounded-2xl blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                  <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-livoo-green/10 to-emerald-600/10 flex items-center justify-center group-hover:from-livoo-green group-hover:to-emerald-600 transition-all duration-500 transform group-hover:scale-110 group-hover:rotate-3">
                    <div className="text-livoo-green group-hover:text-white transition-colors duration-500 transform group-hover:scale-110">
                      {getIconSvg(service.icon)}
                    </div>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-livoo-green transition-colors duration-300">
                  {getServiceName(service.name)}
                </h3>

                <div className="h-1 w-12 bg-gradient-to-r from-livoo-green to-emerald-600 rounded-full mb-4 transform transition-all duration-500 group-hover:w-24"></div>

                <p className="text-gray-600 leading-relaxed">
                  {getServiceDescription(service.description)}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 relative">
          <div className={`bg-gradient-to-br ${gradients[currentSlide % gradients.length]} rounded-3xl shadow-2xl overflow-hidden transition-all duration-1000`}>
            <div className="relative h-80">
              {services.map((service, index) => (
                <div
                  key={service.id}
                  className={`absolute inset-0 transition-opacity duration-1000 ${
                    index === currentSlide ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <div className="flex items-center justify-center h-full px-12">
                    <div className="text-center text-white max-w-3xl">
                      <div className="bg-white/20 backdrop-blur-sm w-24 h-24 rounded-2xl flex items-center justify-center mb-8 mx-auto">
                        <div className="text-white scale-150">
                          {getIconSvg(service.icon)}
                        </div>
                      </div>
                      <h3 className="text-4xl font-bold mb-6">
                        {getServiceName(service.name)}
                      </h3>
                      <p className="text-xl text-white/90 leading-relaxed">
                        {getServiceDescription(service.description)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center gap-3 pb-8">
              {services.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`transition-all duration-300 rounded-full ${
                    index === currentSlide
                      ? 'bg-white w-12 h-3'
                      : 'bg-white/40 w-3 h-3 hover:bg-white/60'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
