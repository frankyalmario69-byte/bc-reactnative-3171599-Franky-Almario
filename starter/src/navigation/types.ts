export type RootTabParamList = {
  Home: undefined;
  Favorites: undefined;
};

export type HomeStackParamList = {
  HomeList: undefined;
  HomeDetail: {
    id: string;
    name: string;
    status: 'pending' | 'in_transit' | 'delivered' | 'failed';
    origin: string;
    destination: string;
    driver: string;
    route: string;
    customer: string;
    weight: number;
    estimatedDelivery: string;
  };
};
