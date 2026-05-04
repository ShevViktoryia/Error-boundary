export interface ISearchProps {
  onSearch: (term: string) => void;
  currentSearch: string;
}

export interface ISearchState {
  input: string;
  search: string;
}