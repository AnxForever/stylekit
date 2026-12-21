"use client";

import { useId, useState } from "react";
import { PreviewContainer } from "../previews/_shared";
import { cardSpreadStyles } from "./index";

const cards = [
  { label: "Notes", title: "Kitchen remodel", items: ["Farmhouse sink", "Subway tiles"], color: "#a16207" },
  { label: "Shopping", title: "This week", items: ["Milk and eggs", "Spaghetti"], color: "#0369a1" },
  { label: "Reminders", title: "Saturday", items: ["Museum tickets", "Call mom"], color: "#be123c" },
  { label: "Ideas", title: "Weekend trip", items: ["Lake cabin", "Night hike"], color: "#047857" },
];

function CardSpreadDemo() {
  const [spread, setSpread] = useState(false);
  const stageId = useId();

  return (
    <div className="sk-card-spread" data-spread={spread}>
      <style>{cardSpreadStyles}</style>
      <button
        type="button"
        className="sk-card-spread-toggle"
        aria-expanded={spread}
        aria-controls={stageId}
        onClick={() => setSpread((value) => !value)}
      >
        {spread ? "Stack cards" : "Spread cards"}
      </button>
      <div className="sk-card-spread-stage" id={stageId}>
        {cards.map((card) => (
          <article className="sk-card-spread-card" key={card.label}>
            <span className="sk-card-spread-label" style={{ color: card.color }}>{card.label}</span>
            <strong className="sk-card-spread-title">{card.title}</strong>
            <ul className="sk-card-spread-list">
              {card.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}

export function CardSpreadPreview() {
  return (
    <PreviewContainer bg="light">
      <div className="-mx-4 grid min-w-0 flex-1 justify-items-center">
        <CardSpreadDemo />
      </div>
    </PreviewContainer>
  );
}
