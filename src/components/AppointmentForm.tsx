import React, { useState, useEffect } from 'react';
import { Calendar, Clock, ArrowRight, ArrowLeft } from 'lucide-react';
import { useAppointment } from '../contexts/AppointmentContext';
import { services } from '../data/services';

const AppointmentForm = () => {
  const { 
    step, 
    setStep, 
    selectedService, 
    setSelectedService,
    selectedDate,
    setSelectedDate,
    selectedTime,
    setSelectedTime,
    formData,
    setFormData
  } = useAppointment();

  // Available time slots
  const timeSlots = [
    '9:00', '9:30', '10:00', '10:30', 
    '11:00', '11:30', '13:00', '13:30', 
    '14:00', '14:30', '15:00', '15:30',
    '16:00', '16:30'
  ];

  // Handle service selection
  const handleServiceSelect = (serviceId: number) => {
    setSelectedService(serviceId);
  };

  // Handle date selection
  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
  };

  // Handle time selection
  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
  };

  // Handle form input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Generate dates for the next 14 days
  const generateDates = () => {
    const dates = [];
    const today = new Date();
    
    for (let i = 1; i <= 14; i++) {
      const date = new Date();
      date.setDate(today.getDate() + i);
      
      // Skip Sundays (0 is Sunday in getDay())
      if (date.getDay() !== 0) {
        dates.push(date);
      }
    }
    
    return dates;
  };

  const availableDates = generateDates();

  // Format date for display
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' });
  };

  // Handle form submission for current step
  const handleNext = () => {
    if (step === 1 && !selectedService) {
      alert('Por favor, selecione um serviço');
      return;
    }
    
    if (step === 2 && (!selectedDate || !selectedTime)) {
      alert('Por favor, selecione data e horário');
      return;
    }
    
    if (step === 3) {
      // Validate personal information
      if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone) {
        alert('Por favor, preencha todos os campos obrigatórios');
        return;
      }
      
      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        alert('Por favor, insira um e-mail válido');
        return;
      }
      
      // Phone validation
      const phoneRegex = /^\d{10}$/;
      if (!phoneRegex.test(formData.phone.replace(/\D/g, ''))) {
        alert('Por favor, insira um número de telefone válido com 10 dígitos');
        return;
      }
    }
    
    setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  // If no service is selected yet, default to the first one
  useEffect(() => {
    if (!selectedService && services.length > 0) {
      setSelectedService(services[0].id);
    }
  }, [selectedService, setSelectedService]);

  return (
    <div className="bg-white rounded-lg shadow-md p-8">
      {/* Step 1: Select Service */}
      {step === 1 && (
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <Calendar size={24} className="mr-2 text-blue-600" />
            Selecione um Serviço
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {services.map((service) => (
              <div
                key={service.id}
                className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                  selectedService === service.id
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-blue-400'
                }`}
                onClick={() => handleServiceSelect(service.id)}
              >
                <div className="flex items-start">
                  <div 
                    className={`w-5 h-5 rounded-full border mr-3 mt-1 flex-shrink-0 ${
                      selectedService === service.id
                        ? 'border-blue-600 bg-blue-600'
                        : 'border-gray-300'
                    }`}
                  >
                    {selectedService === service.id && (
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{service.title}</h3>
                    <p className="text-sm text-gray-600">{service.duration}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-end">
            <button
              onClick={handleNext}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md transition-colors flex items-center"
            >
              Continuar
              <ArrowRight size={20} className="ml-2" />
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Select Date and Time */}
      {step === 2 && (
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <Clock size={24} className="mr-2 text-blue-600" />
            Selecione Data e Horário
          </h2>
          
          {/* Date Selection */}
          <div className="mb-8">
            <h3 className="font-semibold text-gray-800 mb-4">Datas Disponíveis</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {availableDates.map((date, index) => (
                <div
                  key={index}
                  className={`border rounded-lg p-3 text-center cursor-pointer transition-colors ${
                    selectedDate && selectedDate.toDateString() === date.toDateString()
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-400'
                  }`}
                  onClick={() => handleDateSelect(date)}
                >
                  <p className="text-sm font-medium">
                    {formatDate(date)}
                  </p>
                </div>
              ))}
            </div>
          </div>
          
          {/* Time Selection */}
          <div className="mb-8">
            <h3 className="font-semibold text-gray-800 mb-4">Horários Disponíveis</h3>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
              {timeSlots.map((time, index) => (
                <div
                  key={index}
                  className={`border rounded-lg p-3 text-center cursor-pointer transition-colors ${
                    selectedTime === time
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-400'
                  }`}
                  onClick={() => handleTimeSelect(time)}
                >
                  <p className="text-sm font-medium">{time}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex justify-between">
            <button
              onClick={handleBack}
              className="border border-gray-300 hover:bg-gray-50 text-gray-700 px-6 py-3 rounded-md transition-colors flex items-center"
            >
              <ArrowLeft size={20} className="mr-2" />
              Voltar
            </button>
            <button
              onClick={handleNext}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md transition-colors flex items-center"
            >
              Continuar
              <ArrowRight size={20} className="ml-2" />
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Personal Information */}
      {step === 3 && (
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Suas Informações</h2>
          
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="firstName" className="block text-gray-700 font-medium mb-2">
                  Nome*
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label htmlFor="lastName" className="block text-gray-700 font-medium mb-2">
                  Sobrenome*
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
                  E-mail*
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-gray-700 font-medium mb-2">
                  Telefone*
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>
            
            <div>
              <label htmlFor="notes" className="block text-gray-700 font-medium mb-2">
                Observações Adicionais
              </label>
              <textarea
                id="notes"
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>
            
            <div className="pt-4">
              <div className="flex items-start">
                <input
                  type="checkbox"
                  id="consent"
                  className="mt-1 mr-2"
                  required
                />
                <label htmlFor="consent" className="text-gray-600 text-sm">
                  Concordo em receber comunicações sobre minha consulta por e-mail e SMS.
                </label>
              </div>
            </div>
          </form>
          
          <div className="flex justify-between mt-8">
            <button
              onClick={handleBack}
              className="border border-gray-300 hover:bg-gray-50 text-gray-700 px-6 py-3 rounded-md transition-colors flex items-center"
            >
              <ArrowLeft size={20} className="mr-2" />
              Voltar
            </button>
            <button
              onClick={handleNext}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md transition-colors flex items-center"
            >
              Confirmar Agendamento
              <ArrowRight size={20} className="ml-2" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AppointmentForm;