import { Component } from "react";
import { PokemonService } from "./services/PokemonService";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { Search } from "./components/Search";
import { CardList } from "./components/CardList";
import './App.css';
import type { IPokemonCard } from "./types/IPokemon";

interface State {
  items: IPokemonCard[];
  loading: boolean;
  error: string | null;
  search: string;
  offset: number;
}

export default class App extends Component<unknown, State> {
  state: State = {
    items: [],
    loading: false,
    error: null,
    search: "",
    offset: 0,
  };

  fetchData = async (search: string, offset = 0): Promise<void> => {
    this.setState({ loading: true, error: null });

    try {
      const data = await PokemonService(search, offset);

      this.setState({
        items: data,
        loading: false,
        search,
      });
    } catch (error) {
      if (error instanceof Error) {
        this.setState({ error: error.message, loading: false });
      }
    }
  };

  handleSearch = (term: string): void => {
    this.fetchData(term, 0);
  };

  triggerError = (): void => {
    throw new Error("Test error");
  };

  render() {
    return (
      <ErrorBoundary>
        <div className="app">
          <Search
            onSearch={this.handleSearch}
            currentSearch={this.state.search}
          />

          <div className="results">
            {this.state.loading && <div className="loading">Loading...</div>}

            {this.state.error && (
              <div className="error">{this.state.error}</div>
            )}

            {!this.state.loading && !this.state.error && this.state.items.length === 0 && (
              <div className="empty">Data no found</div>
            )}

            {!this.state.loading && !this.state.error && (
              <CardList items={this.state.items} />
            )}

            <button onClick={this.triggerError}>
              Test Error
            </button>
          </div>
        </div>
      </ErrorBoundary>
    );
  }

  componentDidMount(): void {
    const saved = localStorage.getItem("searchTerm") || "";
    this.fetchData(saved, 0);
  }
}