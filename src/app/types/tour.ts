export interface ITour {
  _id: string;
  country: string;
  climate: string;
  duration: string;
  hotel: {
    name: string;
    stars: number;
  };
  price: number;
  image: string;
  description: string;
}

export interface ITourFromApi  {
  _id: string;
  country: string;
  climate: string;
  duration: string;
  hotel: {
    name: string;
    stars: number;
  };
  price: number;
  image: string;
  description: string;
}

export interface ITourApiResponse {
  success: boolean;
  data: ITourFromApi[];
}

export interface ITourDetailApiResponse {
  success: boolean;
  data: ITourFromApi | null;
}