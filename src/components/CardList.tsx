import  { Component } from "react";
import type { ICardListProps } from "../types/ICardList";
import { Card } from "./Card";
import './CardList.css'

export class CardList extends Component<ICardListProps> {
  render() {
    const { items } = this.props;

    return (
      <div className="card-list">
        {items.map((item) => (
          <Card key={item.name} item={item} />
        ))}
      </div>
    );
  }
}