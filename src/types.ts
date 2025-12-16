export interface Service {
  id: number;
  title: string;
  description: string;
  image: string;
  duration: string;
}

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  rating: number;
  comment: string;
  avatar: string;
}

export interface Dentist {
  id: number;
  name: string;
  role: string;
  image: string;
  bio: string;
  specializations: string[];
}