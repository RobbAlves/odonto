import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Mail, Phone } from 'lucide-react';
import { dentists } from '../data/team';

const TeamPage = () => {
  return (
    <div>
      {/* Team Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-blue-50 to-blue-100">
        <div className="container mx-auto px-4 text-center animate-[slideDown_0.5s_ease-out]">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Nossa Equipe</h1>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Conheça nossa equipe de profissionais altamente qualificados e dedicados a proporcionar o melhor atendimento odontológico.
          </p>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {dentists.map((dentist) => (
              <div key={dentist.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-64 overflow-hidden">
                  <img
                    src={dentist.image}
                    alt={dentist.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-1">{dentist.name}</h3>
                  <p className="text-blue-600 mb-4">{dentist.role}</p>
                  <p className="text-gray-600 mb-4">{dentist.bio}</p>
                  <div className="pt-4 border-t border-gray-200">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Especializações:</h4>
                    <div className="flex flex-wrap gap-2">
                      {dentist.specializations.map((spec, index) => (
                        <span
                          key={index}
                          className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Values */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Nossa Filosofia de Trabalho</h2>
              <p className="text-gray-600">
                Na OdontoExcelência, acreditamos em fornecer atendimento odontológico abrangente e centrado no paciente em um ambiente acolhedor.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Nossos Valores</h3>
                <ul className="space-y-4">
                  <li className="flex">
                    <div className="bg-blue-100 text-blue-600 rounded-full p-1 mr-3 flex-shrink-0">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-800">Atendimento Personalizado</h4>
                      <p className="text-gray-600">Priorizamos suas necessidades, ouvindo atentamente e criando planos de tratamento individualizados.</p>
                    </div>
                  </li>
                  <li className="flex">
                    <div className="bg-blue-100 text-blue-600 rounded-full p-1 mr-3 flex-shrink-0">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-800">Excelência em Odontologia</h4>
                      <p className="text-gray-600">Mantemos os mais altos padrões em práticas odontológicas, utilizando técnicas e tecnologias avançadas.</p>
                    </div>
                  </li>
                  <li className="flex">
                    <div className="bg-blue-100 text-blue-600 rounded-full p-1 mr-3 flex-shrink-0">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-800">Compaixão e Respeito</h4>
                      <p className="text-gray-600">Tratamos todos os pacientes com dignidade, gentileza e compreensão, priorizando seu conforto.</p>
                    </div>
                  </li>
                  <li className="flex">
                    <div className="bg-blue-100 text-blue-600 rounded-full p-1 mr-3 flex-shrink-0">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-800">Educação Continuada</h4>
                      <p className="text-gray-600">Nossa equipe está em constante atualização de conhecimentos e habilidades para oferecer o melhor atendimento possível.</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="pt-6 border-t border-gray-200">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Afiliações Profissionais</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="border border-gray-200 rounded p-3 text-center">Conselho Federal de Odontologia</div>
                  <div className="border border-gray-200 rounded p-3 text-center">Associação Brasileira de Odontologia</div>
                  <div className="border border-gray-200 rounded p-3 text-center">Sociedade Brasileira de Odontologia Estética</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between max-w-4xl mx-auto">
            <div className="md:w-2/3 mb-8 md:mb-0">
              <h2 className="text-3xl font-bold mb-4">Conheça Nossa Equipe Pessoalmente</h2>
              <p className="text-xl">
                Agende uma consulta para discutir suas necessidades odontológicas com nossa equipe experiente.
              </p>
            </div>
            <div>
              <Link
                to="/appointment"
                className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-md text-lg font-medium transition-colors inline-flex items-center"
              >
                <Calendar size={20} className="mr-2" />
                Agendar Consulta
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TeamPage;