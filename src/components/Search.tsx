import { Component, type ChangeEvent } from "react";
import type { ISearchProps, ISearchState } from "../types/ISearch";
import "./Search.css";

export class Search extends Component<ISearchProps, ISearchState> {
  state: ISearchState = {
    input: "",
    search: ""
  };

  componentDidMount(): void {
    const saved = localStorage.getItem("searchTerm");

    if (saved) {
      this.setState({ input: saved });
      this.props.onSearch(saved);
    } else {
      this.props.onSearch("");
    }
  }

  handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const value = e.target.value;

    this.setState({ input: value });

    if (value === "") {
      localStorage.removeItem("searchTerm");
      this.props.onSearch("");
    }
  };

  handleSearch = (): void => {
    const trimmed = this.state.input.trim();

    if (!trimmed) {
      this.props.onSearch("");
      return;
    }

    const saved = localStorage.getItem("searchTerm");

    if (saved === trimmed) return;

    localStorage.setItem("searchTerm", trimmed);

    this.props.onSearch(trimmed);
  };

  handleClear = (): void => {
    this.setState({ input: "" });
    localStorage.removeItem("searchTerm");
    this.props.onSearch("");
  };

  render() {
    return (
      <div className="search">
        <input
          value={this.state.input}
          onChange={this.handleChange}
          placeholder="Search Pokemon..."
        />

        <button onClick={this.handleSearch}>
          Search
        </button>

        <button onClick={this.handleClear}>
          Clear
        </button>
      </div>
    );
  }
}