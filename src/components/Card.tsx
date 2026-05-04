import { Component } from "react";
import type { IPokemonCard } from "../types/IPokemon";
import { typeColors } from "../utils/typeColors";
import './Card.css';

interface Props {
  item: IPokemonCard;
}

export class Card extends Component<Props> {
  render() {
    const { name, image, types } = this.props.item;

    const primaryType = types[0];
    const bg = typeColors[primaryType] ?? "#64748b";

    return (
      <div
        className="card"
        style={{
          background: `linear-gradient(135deg, ${bg}, rgba(255,255,255,0.08))`,
        }}
      >
        <img src={image} alt={name} />

        <h3>{name}</h3>

        <div className="types">
          {types.map((type: string) => (
            <span
              key={type}
              className="type"
              style={{ backgroundColor: typeColors[type] ?? "#999" }}
            >
              {type}
            </span>
          ))}
        </div>
      </div>
    );
  }
}