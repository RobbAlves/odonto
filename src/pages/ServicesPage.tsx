import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import ServiceCard from '../components/ServiceCard';
import { services } from '../data/services';

const ServicesPage = () => {
  return (
    <div>
      {/* Services Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-blue-50 to-blue-100">
        <div className="container mx-auto px-4 text-center animate-[slideDown_0.5s_ease-out]">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Nossos Serviços Odontológicos</h1>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Oferecemos uma ampla gama de tratamentos e procedimentos odontológicos para atender todas as suas necessidades de saúde bucal.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Insurance Information */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Convênios e Formas de Pagamento</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Trabalhamos com os principais convênios odontológicos e oferecemos opções flexíveis de pagamento para tornar o tratamento acessível.
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-8 max-w-3xl mx-auto">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Convênios Aceitos</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
              <div className="border border-gray-200 rounded p-3 text-center">Amil Dental</div>
              <div className="border border-gray-200 rounded p-3 text-center">Bradesco Dental</div>
              <div className="border border-gray-200 rounded p-3 text-center">SulAmérica</div>
              <div className="border border-gray-200 rounded p-3 text-center">OdontoPrev</div>
              <div className="border border-gray-200 rounded p-3 text-center">Porto Seguro</div>
              <div className="border border-gray-200 rounded p-3 text-center">Unimed</div>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Formas de Pagamento</h3>
            <ul className="list-disc pl-5 space-y-2 text-gray-600">
              <li>Dinheiro ou PIX</li>
              <li>Cartões de crédito e débito</li>
              <li>Parcelamento em até 12x</li>
              <li>Financiamento odontológico</li>
            </ul>
            <div className="mt-8 pt-6 border-t border-gray-200 text-center">
              <p className="text-gray-600 mb-4">
                Tem dúvidas sobre cobertura do convênio ou formas de pagamento?
              </p>
              <Link
                to="/contact"
                className="text-blue-600 font-medium hover:text-blue-800 transition-colors"
              >
                Entre em contato conosco
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Pronto para Começar?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Agende sua consulta hoje mesmo com nossa equipe de dentistas experientes.
          </p>
          <Link
            to="/appointment"
            className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-md text-lg font-medium transition-colors inline-flex items-center"
          >
            <Calendar size={20} className="mr-2" />
            Agendar Consulta
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;