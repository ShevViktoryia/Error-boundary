export interface IPokemonListItem {
  name: string;
  url: string;
}

export interface IPokemonListResponse {
  results: IPokemonListItem[];
}

export interface IPokemonType {
  slot: number;
  type: {
    name: string;
    url: string;
  };
}

export interface IPokemonSprites {
  front_default: string;
  other: {
    "official-artwork": {
      front_default: string;
    };
  };
}

export interface IPokemonDetailsResponse {
  id: number;
  name: string;
  sprites: IPokemonSprites;
  types: IPokemonType[];
}

export interface IPokemonCard {
  id: number;
  name: string;
  image: string;
  types: string[];
}