
import { Professional, Testimonial } from './types';

export const MOCK_PROFESSIONALS: Professional[] = [
  {
    id: '1',
    name: 'Dra. Marina Silva',
    specialty: 'Psicologia Clínica',
    rating: 4.9,
    reviewsCount: 124,
    image: 'https://picsum.photos/seed/doc1/200/200',
    location: 'São Paulo, SP',
    tags: ['Acolhimento Trans', 'Ansiedade', 'LGBTQ+']
  },
  {
    id: '2',
    name: 'Dr. Lucas Ferreira',
    specialty: 'Endocrinologia',
    rating: 4.8,
    reviewsCount: 89,
    image: 'https://picsum.photos/seed/doc2/200/200',
    location: 'Rio de Janeiro, RJ',
    tags: ['Hormonização', 'Diabetes', 'Saúde Sexual']
  },
  {
    id: '3',
    name: 'Dra. Beatriz Santos',
    specialty: 'Ginecologia',
    rating: 5.0,
    reviewsCount: 210,
    image: 'https://picsum.photos/seed/doc3/200/200',
    location: 'Belo Horizonte, MG',
    tags: ['Saúde da Mulher LBT', 'Prevenção', 'Acolhedora']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    author: 'Alex Souza',
    role: 'Paciente',
    text: 'Encontrar um profissional que entende minha identidade sem julgamentos mudou minha relação com a saúde.',
    image: 'https://picsum.photos/seed/user1/100/100'
  },
  {
    id: 't2',
    author: 'Julia Lima',
    role: 'Psicóloga Parceira',
    text: 'A Lacrei Saúde me permite alcançar pessoas que realmente precisam de um atendimento humanizado e especializado.',
    image: 'https://picsum.photos/seed/user2/100/100'
  }
];
