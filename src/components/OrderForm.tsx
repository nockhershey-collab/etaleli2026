import { useState, useEffect } from 'react';
import { supabase, Service, Order } from '../lib/supabase';
import { useLanguage } from '../contexts/LanguageContext';

export default function OrderForm() {
  const { t } = useLanguage();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState<Order>({
    customer_name: '',
    customer_phone: '',
    service_id: '',
    pickup_address: '',
    delivery_address: '',
    details: '',
  });

  const getServiceName = (serviceName: string): string => {
    return t.serviceNames[serviceName as keyof typeof t.serviceNames] || serviceName;
  };

  useEffect(() => {
    loadServices();
  }, []);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const selectedService = services.find(s => s.id === formData.service_id);
      const serviceName = selectedService ? getServiceName(selectedService.name) : formData.service_id;

      const message = `
🛵 *Nouvelle Commande Livoo*

👤 *Nom:* ${formData.customer_name}
📱 *Téléphone:* ${formData.customer_phone}
🏷️ *Service:* ${serviceName}
📍 *Adresse de récupération:* ${formData.pickup_address}
📍 *Adresse de livraison:* ${formData.delivery_address}
${formData.details ? `\n📝 *Détails:* ${formData.details}` : ''}
      `.trim();

      const whatsappUrl = `https://wa.me/243962839777?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');

      setSuccess(true);
      setFormData({
        customer_name: '',
        customer_phone: '',
        service_id: '',
        pickup_address: '',
        delivery_address: '',
        details: '',
      });

      setTimeout(() => setSuccess(false), 5000);
    } catch (error) {
      console.error('Error submitting order:', error);
      alert(t.orderForm.error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="order-form" className="relative py-24 bg-gradient-to-br from-gray-50 via-white to-gray-50 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(74,222,128,0.05),transparent_60%)]"></div>

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 rounded-full bg-livoo-green/10 border border-livoo-green/20 text-livoo-green text-sm font-semibold">
              Commandez maintenant
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            {t.orderForm.title}
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            {t.orderForm.subtitle}
          </p>
        </div>

        {success && (
          <div className="mb-8 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-livoo-green/20 to-emerald-600/20 rounded-2xl blur-xl"></div>
            <div className="relative bg-gradient-to-r from-livoo-green/10 to-emerald-600/10 border-2 border-livoo-green rounded-2xl p-6 text-center backdrop-blur-sm">
              <div className="flex items-center justify-center mb-3">
                <div className="w-12 h-12 bg-livoo-green rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
              <p className="font-bold text-lg text-gray-900">{t.orderForm.success}</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="relative bg-white rounded-3xl shadow-2xl border border-gray-200/50 p-8 sm:p-10 space-y-4">
          <div className="group">
            <label htmlFor="customer_name" className="block text-sm font-bold text-gray-700 mb-2 flex items-center">
              {t.orderForm.name} *
            </label>
            <input
              type="text"
              id="customer_name"
              required
              value={formData.customer_name}
              onChange={(e) => setFormData({ ...formData, customer_name: e.target.value })}
              className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:border-livoo-green focus:ring-2 focus:ring-livoo-green/20 outline-none transition-all duration-300 group-hover:border-gray-300"
              placeholder={t.orderForm.name}
            />
          </div>

          <div className="group">
            <label htmlFor="customer_phone" className="block text-sm font-bold text-gray-700 mb-2 flex items-center">
              {t.orderForm.phone} *
            </label>
            <input
              type="tel"
              id="customer_phone"
              required
              value={formData.customer_phone}
              onChange={(e) => setFormData({ ...formData, customer_phone: e.target.value })}
              className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:border-livoo-green focus:ring-2 focus:ring-livoo-green/20 outline-none transition-all duration-300 group-hover:border-gray-300"
              placeholder="+243 XXX XXX XXX"
            />
          </div>

          <div className="group">
            <label htmlFor="service_id" className="block text-sm font-bold text-gray-700 mb-2 flex items-center">
              {t.orderForm.serviceType} *
            </label>
            <select
              id="service_id"
              required
              value={formData.service_id}
              onChange={(e) => setFormData({ ...formData, service_id: e.target.value })}
              className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:border-livoo-green focus:ring-2 focus:ring-livoo-green/20 outline-none transition-all duration-300 group-hover:border-gray-300 bg-white"
            >
              <option value="">{t.orderForm.selectService}</option>
              {services.map((service) => (
                <option key={service.id} value={service.id}>
                  {getServiceName(service.name)}
                </option>
              ))}
            </select>
          </div>

          <div className="group">
            <label htmlFor="pickup_address" className="block text-sm font-bold text-gray-700 mb-2 flex items-center">
              {t.orderForm.pickupAddress} *
            </label>
            <input
              type="text"
              id="pickup_address"
              required
              value={formData.pickup_address}
              onChange={(e) => setFormData({ ...formData, pickup_address: e.target.value })}
              className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:border-livoo-green focus:ring-2 focus:ring-livoo-green/20 outline-none transition-all duration-300 group-hover:border-gray-300"
              placeholder={t.orderForm.pickupAddress}
            />
          </div>

          <div className="group">
            <label htmlFor="delivery_address" className="block text-sm font-bold text-gray-700 mb-2 flex items-center">
              {t.orderForm.deliveryAddress} *
            </label>
            <input
              type="text"
              id="delivery_address"
              required
              value={formData.delivery_address}
              onChange={(e) => setFormData({ ...formData, delivery_address: e.target.value })}
              className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:border-livoo-green focus:ring-2 focus:ring-livoo-green/20 outline-none transition-all duration-300 group-hover:border-gray-300"
              placeholder={t.orderForm.deliveryAddress}
            />
          </div>

          <div className="group">
            <label htmlFor="details" className="block text-sm font-bold text-gray-700 mb-2 flex items-center">
              {t.orderForm.details}
            </label>
            <textarea
              id="details"
              rows={4}
              value={formData.details}
              onChange={(e) => setFormData({ ...formData, details: e.target.value })}
              className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:border-livoo-green focus:ring-2 focus:ring-livoo-green/20 outline-none transition-all duration-300 group-hover:border-gray-300 resize-none"
              placeholder={t.orderForm.detailsPlaceholder}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="group relative w-full bg-gradient-to-r from-livoo-green to-emerald-600 text-white py-5 rounded-xl font-bold text-lg overflow-hidden shadow-xl shadow-livoo-green/30 hover:shadow-livoo-green/50 transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
            <span className="relative z-10 flex items-center justify-center">
              {loading ? t.orderForm.submitting : t.orderForm.submit}
              {!loading && (
                <svg className="w-5 h-5 ml-2 transform transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              )}
            </span>
          </button>

          <p className="text-sm text-gray-500 text-center">
            {t.contact.whatsapp}:{' '}
            <a href="https://wa.me/243962839777" className="text-livoo-green font-semibold hover:underline">
              +243 962 839 777
            </a>
          </p>
        </form>
      </div>
    </section>
  );
}
