import { Dentist } from '../types';

export const dentists: Dentist[] = [
  {
    id: 1,
    name: 'Dra. Carolina Costa',
    role: 'Diretora Clínica & Dentista Estética',
    image: 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    bio: 'Dra. Costa tem mais de 15 anos de experiência em odontologia estética e geral. Formada pela USP, é apaixonada por criar sorrisos bonitos e saudáveis para seus pacientes.',
    specializations: ['Odontologia Estética', 'Design de Sorriso', 'Implantes Dentários', 'Reabilitação Oral']
  },
  {
    id: 2,
    name: 'Dr. Ricardo Santos',
    role: 'Ortodontista',
    image: 'https://th.bing.com/th/id/R.be9d7945dda43182f0c248cf5710c72f?rik=hvsAG8ePqWEcXg&pid=ImgRaw&r=0',
    bio: 'Dr. Santos é especialista em tratamentos ortodônticos avançados, incluindo alinhadores transparentes e aparelhos tradicionais. Com sua abordagem gentil e atenção aos detalhes, ele ajuda os pacientes a alcançarem sorrisos perfeitamente alinhados.',
    specializations: ['Alinhadores Transparentes', 'Aparelhos Ortodônticos', 'Ortodontia Preventiva', 'Ortodontia Cirúrgica']
  },
  {
    id: 3,
    name: 'Dra. Maria Silva',
    role: 'Odontopediatra',
    image: 'https://zas-stadthagen.de/wp-content/uploads/zas-stadthagen-startseite-header-01-1280x1000.jpeg',
    bio: 'Dra. Silva é dedicada a proporcionar um atendimento odontológico excepcional para crianças em um ambiente divertido e confortável. Ela tem um talento especial para ajudar crianças ansiosas a se sentirem à vontade durante as consultas.',
    specializations: ['Odontopediatria', 'Cuidados Preventivos', 'Educação Dental', 'Atendimento a Pacientes Especiais']
  },
  {
    id: 4,
    name: 'Dr. Felipe Oliveira',
    role: 'Periodontista & Especialista em Implantes',
    image: 'https://tse1.mm.bing.net/th/id/OIP.unlB6dcdbwCtdWqjzBygqgHaE8?w=1000&h=667&rs=1&pid=ImgDetMain&o=7&rm=3',
    bio: 'Dr. Oliveira é especialista em tratamentos periodontais e cirurgia de implantes. Ele combina precisão cirúrgica com uma abordagem compassiva para restaurar tanto a função quanto a estética para seus pacientes.',
    specializations: ['Implantes Dentários', 'Tratamento de Doenças Gengivais', 'Enxertos Gengivais', 'Regeneração Óssea']
  },
  {
    id: 5,
    name: 'Dra. Beatriz Lima',
    role: 'Endodontista',
    image: 'https://www.contabilizei.com.br/contabilidade-online/wp-content/uploads/2022/12/como-ser-um-dentista-de-sucesso.png',
    bio: 'Dra. Lima é especialista em tratamento de canal e outros procedimentos endodônticos. Seu treinamento avançado e uso de tecnologia moderna garantem que os tratamentos de canal sejam confortáveis e altamente bem-sucedidos.',
    specializations: ['Tratamento de Canal', 'Retratamento Endodôntico', 'Cirurgia Apical', 'Tratamento de Dentes Trincados']
  },
  {
    id: 6,
    name: 'Dr. André Souza',
    role: 'Clínico Geral',
    image: 'https://media.istockphoto.com/photos/healthcare-and-medicine-concept-picture-id1147580332?k=20&m=1147580332&s=612x612&w=0&h=eC29LDJ9bYH8YlSAn0aREy0cBz83_5-D05t1R2AJ2FE=',
    bio: 'Dr. Souza oferece serviços completos de odontologia geral com foco em cuidados preventivos. Ele acredita em dedicar tempo para educar os pacientes e envolvê-los nas decisões sobre sua saúde bucal.',
    specializations: ['Odontologia Preventiva', 'Odontologia Restauradora', 'Educação em Saúde Bucal', 'Odontologia Geriátrica']
  }
];