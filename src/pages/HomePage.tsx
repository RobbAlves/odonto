import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Calendar, Star, ArrowRight } from 'lucide-react';
import ServiceCard from '../components/ServiceCard';
import TestimonialCard from '../components/TestimonialCard';
import { services } from '../data/services';
import { testimonials } from '../data/testimonials';

const HomePage = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="pt-24 lg:pt-32 pb-16 lg:pb-24 bg-gradient-to-br from-blue-50 to-blue-100">
        <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2 mb-10 lg:mb-0">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4 leading-tight">
              Seu Sorriso Perfeito Começa Aqui
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Experimente um atendimento odontológico excepcional em um ambiente confortável e moderno. Nossa equipe de especialistas está comprometida com sua saúde bucal e sorriso perfeito.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link
                to="/appointment"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md transition-colors flex items-center justify-center"
              >
                <Calendar size={20} className="mr-2" />
                Agendar Consulta
              </Link>
              <Link
                to="/services"
                className="bg-white hover:bg-gray-100 text-blue-600 border border-blue-600 px-6 py-3 rounded-md transition-colors flex items-center justify-center"
              >
                <span>Nossos Serviços</span>
                <ArrowRight size={20} className="ml-2" />
              </Link>
            </div>
          </div>
          <div className="lg:w-1/2 lg:pl-10">
            <img
              src="https://images.pexels.com/photos/3845761/pexels-photo-3845761.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              alt="Profissionais de odontologia"
              className="rounded-lg shadow-lg w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-blue-50 p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center mb-4">
                <div className="bg-blue-600 p-3 rounded-full mr-4">
                  <CheckCircle size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800">Dentistas Especialistas</h3>
              </div>
              <p className="text-gray-600">
                Nossa equipe de dentistas altamente qualificados oferece atendimento personalizado usando as técnicas mais modernas.
              </p>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center mb-4">
                <div className="bg-blue-600 p-3 rounded-full mr-4">
                  <CheckCircle size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800">Tecnologia Moderna</h3>
              </div>
              <p className="text-gray-600">
                Utilizamos equipamentos de última geração e técnicas modernas para garantir os melhores resultados no tratamento.
              </p>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center mb-4">
                <div className="bg-blue-600 p-3 rounded-full mr-4">
                  <CheckCircle size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800">Atendimento Confortável</h3>
              </div>
              <p className="text-gray-600">
                Priorizamos seu conforto e oferecemos um ambiente relaxante para todos os procedimentos odontológicos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Nossos Serviços</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Oferecemos uma ampla gama de serviços odontológicos para atender todas as suas necessidades de saúde bucal.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.slice(0, 6).map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/services"
              className="inline-flex items-center text-blue-600 font-medium hover:text-blue-800 transition-colors"
            >
              Ver Todos os Serviços
              <ArrowRight size={20} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Pronto para Agendar sua Consulta?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Agende sua consulta hoje e dê o primeiro passo em direção a um sorriso mais saudável e bonito.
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

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">O que Nossos Pacientes Dizem</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Não acredite apenas em nossa palavra. Veja o que nossos pacientes satisfeitos têm a dizer sobre sua experiência.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.slice(0, 3).map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
          <div className="flex justify-center mt-12 space-x-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={24}
                className={`${i < 5 ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
              />
            ))}
          </div>
          <p className="text-center mt-4 text-gray-600">
            4.9 de 5 baseado em mais de 200 avaliações
          </p>
        </div>
      </section>
    </div>
  );
};

export default HomePage;