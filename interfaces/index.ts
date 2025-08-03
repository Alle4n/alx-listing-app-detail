export interface CardProps {
  title: string;
  imageUrl: string;
  description: string;
}

export interface ButtonProps {
  label: string;
  onClick: () => void;
  className?: string;
}

export interface PillProps {
  label: string;
  onClick?: () => void;
}

export interface Review {
  name: string;
  avatar: string;
  rating: number;
  comment: string;
}

export interface PropertyProps {
  name: string;
  rating: number;
  address: {
    state?: string;
    city: string;
    country: string;
  };
  image: string;
  description: string;
  category: string[];
  price: number;
  discount?: string;
  offers?: {
    bed: string;
    shower: string;
    occupants: string;
  };
  reviews: Review[];
}
