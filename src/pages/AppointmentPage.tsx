import React, { useState } from 'react';
import { Calendar, Clock, ArrowRight, Check } from 'lucide-react';
import { useAppointment } from '../contexts/AppointmentContext';
import AppointmentForm from '../components/AppointmentForm';
import AppointmentConfirmation from '../components/AppointmentConfirmation';

const AppointmentPage = () => {
  const { step, setStep } = useAppointment();

  return (
    <div>
      {/* Appointment Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-blue-50 to-blue-100">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Agende sua Consulta</h1>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Agende sua visita com nossa equipe odontológica experiente. Estamos ansiosos para ajudá-lo a conquistar um sorriso saudável.
          </p>
        </div>
      </section>

      {/* Appointment Steps */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center">
              <div className={`flex items-center justify-center w-10 h-10 rounded-full ${
                step >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'
              }`}>
                {step > 1 ? <Check size={20} /> : <Calendar size={20} />}
              </div>
              <div className={`flex-1 h-1 mx-2 ${
                step >= 2 ? 'bg-blue-600' : 'bg-gray-200'
              }`}></div>
              <div className={`flex items-center justify-center w-10 h-10 rounded-full ${
                step >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'
              }`}>
                {step > 2 ? <Check size={20} /> : <Clock size={20} />}
              </div>
              <div className={`flex-1 h-1 mx-2 ${
                step >= 3 ? 'bg-blue-600' : 'bg-gray-200'
              }`}></div>
              <div className={`flex items-center justify-center w-10 h-10 rounded-full ${
                step >= 3 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'
              }`}>
                {step > 3 ? <Check size={20} /> : <ArrowRight size={20} />}
              </div>
            </div>
            <div className="flex justify-between mt-2 text-sm">
              <div className={`${step >= 1 ? 'text-blue-600 font-medium' : 'text-gray-500'}`}>
                Selecionar Serviço
              </div>
              <div className={`${step >= 2 ? 'text-blue-600 font-medium' : 'text-gray-500'}`}>
                Escolher Data e Hora
              </div>
              <div className={`${step >= 3 ? 'text-blue-600 font-medium' : 'text-gray-500'}`}>
                Confirmar
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Appointment Content */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            {step < 4 ? (
              <AppointmentForm />
            ) : (
              <AppointmentConfirmation />
            )}
          </div>
        </div>
      </section>

      {/* Information Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="bg-blue-50 rounded-lg p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Informações sobre a Consulta</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">O que Esperar</h3>
                  <p className="text-gray-600">
                    Durante sua primeira visita, realizaremos um exame completo, incluindo radiografias se necessário, e discutiremos seu histórico odontológico e suas preocupações.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Preparação para sua Visita</h3>
                  <ul className="list-disc pl-5 space-y-1 text-gray-600">
                    <li>Chegue 15 minutos antes do horário marcado para preencher a documentação</li>
                    <li>Traga seu documento de identidade e cartão do convênio, se aplicável</li>
                    <li>Forneça uma lista dos medicamentos que está tomando atualmente</li>
                    <li>Compartilhe seu histórico médico e odontológico completo</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Política de Cancelamento</h3>
                  <p className="text-gray-600">
                    Entendemos que imprevistos acontecem. Caso precise cancelar ou remarcar, por favor, nos avise com pelo menos 24 horas de antecedência.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AppointmentPage;