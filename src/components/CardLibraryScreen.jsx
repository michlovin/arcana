import { useState } from "react";

const SUIT_ORDER = ["cups", "wands", "swords", "pentacles"];

function titleCase(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function CardTile({ card, isExpanded, onToggle }) {
  const cardDescriptionId = `library-card-description-${card.id}`;

  return (
    <article className={`library-card-tile ${isExpanded ? "is-expanded" : ""}`}>
      <button
        className="library-card-face-button"
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        aria-controls={cardDescriptionId}
      >
        <div className="library-card-flip">
          <div className="library-card-face library-card-face-front">
            <div className="library-card-emoji" aria-hidden="true">
              {card.emoji}
            </div>
            <div className="library-card-name">{card.name}</div>
            <div className="library-card-meta">
              {card.arcana === "major"
                ? "Major Arcana"
                : `${titleCase(card.suit)} · ${titleCase(card.element)}`}
            </div>
          </div>

          <div
            className="library-card-face library-card-face-back"
            aria-hidden="true"
          >
            <div className="library-card-back-title">Meaning</div>
            <div className="library-card-back-hint">
              Tap to {isExpanded ? "hide" : "reveal"} details
            </div>
          </div>
        </div>
      </button>

      <div
        className="library-card-description-shell"
        id={cardDescriptionId}
        aria-hidden={!isExpanded}
      >
        <div className="library-card-description">
          <p>{card.upright}</p>
        </div>
      </div>
    </article>
  );
}

export function CardLibraryScreen({ cards, onBack, screen }) {
  const [expandedCardIds, setExpandedCardIds] = useState(() => new Set());

  const majorArcana = cards.filter((card) => card.arcana === "major");

  function handleToggleCard(cardId) {
    setExpandedCardIds((currentCardIds) => {
      const nextCardIds = new Set(currentCardIds);

      if (nextCardIds.has(cardId)) {
        nextCardIds.delete(cardId);
      } else {
        nextCardIds.add(cardId);
      }

      return nextCardIds;
    });
  }

  return (
    <section
      className={`screen ${screen === "cards" ? "active" : ""}`}
      id="screen-cards"
    >
      <div className="library-header">
        <div className="library-title">Card Library</div>
        <div className="library-subtitle">
          Browse the full 78-card Arcana deck
        </div>
      </div>

      <button
        className="btn-secondary library-back-btn"
        type="button"
        onClick={onBack}
      >
        Back To Reading Setup
      </button>

      <section className="library-section">
        <div className="library-section-title">Major Arcana</div>
        <div className="library-grid">
          {majorArcana.map((card) => (
            <CardTile
              key={card.id}
              card={card}
              isExpanded={expandedCardIds.has(card.id)}
              onToggle={() => handleToggleCard(card.id)}
            />
          ))}
        </div>
      </section>

      {SUIT_ORDER.map((suitName) => {
        const suitCards = cards.filter((card) => card.suit === suitName);

        return (
          <section className="library-section" key={suitName}>
            <div className="library-section-title">{titleCase(suitName)}</div>
            <div className="library-grid">
              {suitCards.map((card) => (
                <CardTile
                  key={card.id}
                  card={card}
                  isExpanded={expandedCardIds.has(card.id)}
                  onToggle={() => handleToggleCard(card.id)}
                />
              ))}
            </div>
          </section>
        );
      })}
    </section>
  );
}
