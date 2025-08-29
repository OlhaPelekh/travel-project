export interface ITour {
    id: number;
    country: string;
    climate: string;
    duration: string;
    name: string;
    stars: number;
    price: number;
    image: string;
    description: string;
}

export interface ITourFromApi {
  _id: number;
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