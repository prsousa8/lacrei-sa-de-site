
export interface Professional {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  reviewsCount: number;
  image: string;
  location: string;
  tags: string[];
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  text: string;
  image: string;
}
