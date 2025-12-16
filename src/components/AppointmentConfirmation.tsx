import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Calendar, Clock, User, Home } from 'lucide-react';
import { useAppointment } from '../contexts/AppointmentContext';
import { services } from '../data/services';

const AppointmentConfirmation = () => {
  const { 
    selectedService, 
    selectedDate, 
    selectedTime, 
    formData 
  } = useAppointment();

  // Find the selected service
  const service = services.find(s => s.id === selectedService);

  // Format date for display
  const formatDate = (date: Date | null) => {
    if (!date) return '';
    return date.toLocaleDateString('pt-BR', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-8">
      <div className="text-center mb-8">
        <div className="inline-block bg-green-100 p-3 rounded-full mb-4">
          <CheckCircle size={40} className="text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Consulta Confirmada</h2>
        <p className="text-gray-600">
          Sua consulta foi agendada com sucesso. Estamos ansiosos para recebê-lo!
        </p>
      </div>

      <div className="bg-gray-50 rounded-lg p-6 mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Detalhes da Consulta</h3>
        
        <div className="space-y-4">
          <div className="flex items-start">
            <Calendar size={20} className="text-blue-600 mr-3 mt-1" />
            <div>
              <p className="font-medium text-gray-700">Data</p>
              <p className="text-gray-600">{formatDate(selectedDate)}</p>
            </div>
          </div>
          
          <div className="flex items-start">
            <Clock size={20} className="text-blue-600 mr-3 mt-1" />
            <div>
              <p className="font-medium text-gray-700">Horário</p>
              <p className="text-gray-600">{selectedTime}</p>
            </div>
          </div>
          
          <div className="flex items-start">
            <svg className="w-5 h-5 text-blue-600 mr-3 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <p className="font-medium text-gray-700">Serviço</p>
              <p className="text-gray-600">{service?.title}</p>
            </div>
          </div>
          
          <div className="flex items-start">
            <User size={20} className="text-blue-600 mr-3 mt-1" />
            <div>
              <p className="font-medium text-gray-700">Paciente</p>
              <p className="text-gray-600">{formData.firstName} {formData.lastName}</p>
              <p className="text-gray-600">{formData.email}</p>
              <p className="text-gray-600">{formData.phone}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 rounded-lg p-6 mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">O que Esperar</h3>
        <ul className="space-y-2 text-gray-600">
          <li className="flex items-start">
            <svg className="w-5 h-5 text-blue-600 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
            Você receberá um e-mail de confirmação com os detalhes da sua consulta.
          </li>
          <li className="flex items-start">
            <svg className="w-5 h-5 text-blue-600 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
            Por favor, chegue 15 minutos antes do horário marcado.
          </li>
          <li className="flex items-start">
            <svg className="w-5 h-5 text-blue-600 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
            Traga seu documento de identidade e cartão do convênio, se aplicável.
          </li>
          <li className="flex items-start">
            <svg className="w-5 h-5 text-blue-600 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
            Se precisar cancelar ou remarcar, por favor, nos avise com pelo menos 24 horas de antecedência.
          </li>
        </ul>
      </div>

      <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
        <Link
          to="/"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md transition-colors flex items-center justify-center"
        >
          <Home size={20} className="mr-2" />
          Voltar para Início
        </Link>
        <button 
          onClick={() => window.print()}
          className="border border-blue-600 hover:bg-blue-50 text-blue-600 px-6 py-3 rounded-md transition-colors"
        >
          Imprimir Detalhes
        </button>
      </div>
    </div>
  );
};

export default AppointmentConfirmation;