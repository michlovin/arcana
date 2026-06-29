const CELTIC_LAYOUT = [
  { positionIndex: 0, col: 1, row: 1 },
  { positionIndex: 1, col: 2, row: 1 },
  { positionIndex: 2, col: 1, row: 2 },
  { positionIndex: 3, col: 0, row: 1 },
  { positionIndex: 4, col: 1, row: 0 },
  { positionIndex: 5, col: 2, row: 0 },
  { positionIndex: 6, col: 3, row: 3 },
  { positionIndex: 7, col: 3, row: 2 },
  { positionIndex: 8, col: 3, row: 1 },
  { positionIndex: 9, col: 3, row: 0 },
];

const HORSESHOE_LAYOUT = [
  { positionIndex: 0, col: 0, row: 2 },
  { positionIndex: 1, col: 1, row: 1 },
  { positionIndex: 2, col: 2, row: 0 },
  { positionIndex: 3, col: 3, row: 0 },
  { positionIndex: 4, col: 4, row: 0 },
  { positionIndex: 5, col: 5, row: 1 },
  { positionIndex: 6, col: 6, row: 2 },
];

const YEAR_WHEEL_LAYOUT = [
  { positionIndex: 0, col: 2, row: 0 },
  { positionIndex: 1, col: 3, row: 0 },
  { positionIndex: 2, col: 4, row: 1 },
  { positionIndex: 3, col: 4, row: 2 },
  { positionIndex: 4, col: 4, row: 3 },
  { positionIndex: 5, col: 3, row: 4 },
  { positionIndex: 6, col: 2, row: 4 },
  { positionIndex: 7, col: 1, row: 4 },
  { positionIndex: 8, col: 0, row: 3 },
  { positionIndex: 9, col: 0, row: 2 },
  { positionIndex: 10, col: 0, row: 1 },
  { positionIndex: 11, col: 1, row: 0 },
  { positionIndex: 12, col: 2, row: 2, center: true },
];

function getDealtCard(dealtCards, positionIndex) {
  return dealtCards.find((entry) => entry.positionIndex === positionIndex);
}

function PositionSlot({
  position,
  positionIndex,
  activeIndex,
  dealtCard,
  onOpenModal,
}) {
  return (
    <div
      className={`pos-slot ${dealtCard ? "dealt" : ""} ${positionIndex === activeIndex ? "active-slot" : ""} ${positionIndex === 12 ? "pos-slot-center" : ""}`}
    >
      {dealtCard ? (
        <button
          type="button"
          className={`mini-card ${dealtCard.isReversed ? "reversed" : ""}`}
          onClick={() => onOpenModal(dealtCard, position)}
        >
          {dealtCard.card.emoji}
          <div className="mini-card-name">{dealtCard.card.name}</div>
        </button>
      ) : (
        <>
          <div className="pos-slot-num">{positionIndex + 1}</div>
          <div className="pos-slot-label">{position.label}</div>
        </>
      )}
    </div>
  );
}

function renderCelticDraw({ activeIndex, getCardAt, onOpenModal, positions }) {
  return (
    <div className="celtic-layout">
      {Array.from({ length: 16 }, (_, cellIndex) => {
        const row = Math.floor(cellIndex / 4);
        const col = cellIndex % 4;
        const cell = CELTIC_LAYOUT.find(
          (entry) => entry.row === row && entry.col === col,
        );

        if (!cell) {
          return <div key={`empty-${cellIndex}`} className="slot-filler" />;
        }

        const position = positions[cell.positionIndex];
        const dealtCard = getCardAt(cell.positionIndex);

        return (
          <PositionSlot
            key={position.label}
            position={position}
            positionIndex={cell.positionIndex}
            activeIndex={activeIndex}
            dealtCard={dealtCard}
            onOpenModal={onOpenModal}
          />
        );
      })}
    </div>
  );
}

function renderDecisionDraw({
  activeIndex,
  getCardAt,
  onOpenModal,
  positions,
}) {
  return (
    <div className="decision-layout">
      <div className="decision-column">
        {[0, 1].map((positionIndex) => (
          <PositionSlot
            key={positions[positionIndex].label}
            position={positions[positionIndex]}
            positionIndex={positionIndex}
            activeIndex={activeIndex}
            dealtCard={getCardAt(positionIndex)}
            onOpenModal={onOpenModal}
          />
        ))}
      </div>
      <div className="decision-center">
        <PositionSlot
          position={positions[2]}
          positionIndex={2}
          activeIndex={activeIndex}
          dealtCard={getCardAt(2)}
          onOpenModal={onOpenModal}
        />
      </div>
      <div className="decision-column">
        {[3, 4].map((positionIndex) => (
          <PositionSlot
            key={positions[positionIndex].label}
            position={positions[positionIndex]}
            positionIndex={positionIndex}
            activeIndex={activeIndex}
            dealtCard={getCardAt(positionIndex)}
            onOpenModal={onOpenModal}
          />
        ))}
      </div>
    </div>
  );
}

function renderRelationshipDraw({
  activeIndex,
  getCardAt,
  onOpenModal,
  positions,
}) {
  return (
    <div className="relationship-layout">
      {[0, 1, 2].map((positionIndex) => (
        <PositionSlot
          key={positions[positionIndex].label}
          position={positions[positionIndex]}
          positionIndex={positionIndex}
          activeIndex={activeIndex}
          dealtCard={getCardAt(positionIndex)}
          onOpenModal={onOpenModal}
        />
      ))}
      <div className="relationship-bottom-row">
        {[3, 4].map((positionIndex) => (
          <PositionSlot
            key={positions[positionIndex].label}
            position={positions[positionIndex]}
            positionIndex={positionIndex}
            activeIndex={activeIndex}
            dealtCard={getCardAt(positionIndex)}
            onOpenModal={onOpenModal}
          />
        ))}
      </div>
    </div>
  );
}

function renderHorseshoeDraw({
  activeIndex,
  getCardAt,
  onOpenModal,
  positions,
}) {
  const maxRow = Math.max(...HORSESHOE_LAYOUT.map((entry) => entry.row));
  const maxCol = Math.max(...HORSESHOE_LAYOUT.map((entry) => entry.col));
  const totalCells = (maxRow + 1) * (maxCol + 1);

  return (
    <div className="horseshoe-layout">
      {Array.from({ length: totalCells }, (_, cellIndex) => {
        const row = Math.floor(cellIndex / (maxCol + 1));
        const col = cellIndex % (maxCol + 1);
        const cell = HORSESHOE_LAYOUT.find(
          (entry) => entry.row === row && entry.col === col,
        );

        if (!cell) {
          return (
            <div
              key={`horseshoe-empty-${cellIndex}`}
              className="slot-filler horseshoe-filler"
            />
          );
        }

        const position = positions[cell.positionIndex];
        const dealtCard = getCardAt(cell.positionIndex);

        return (
          <PositionSlot
            key={position.label}
            position={position}
            positionIndex={cell.positionIndex}
            activeIndex={activeIndex}
            dealtCard={dealtCard}
            onOpenModal={onOpenModal}
          />
        );
      })}
    </div>
  );
}

function renderYearWheelDraw({
  activeIndex,
  getCardAt,
  onOpenModal,
  positions,
}) {
  return (
    <div className="year-wheel-layout">
      {Array.from({ length: 25 }, (_, cellIndex) => {
        const row = Math.floor(cellIndex / 5);
        const col = cellIndex % 5;
        const cell = YEAR_WHEEL_LAYOUT.find(
          (entry) => entry.row === row && entry.col === col,
        );

        if (!cell) {
          return (
            <div
              key={`year-empty-${cellIndex}`}
              className="slot-filler year-wheel-filler"
            />
          );
        }

        const position = positions[cell.positionIndex];
        const dealtCard = getCardAt(cell.positionIndex);

        return (
          <PositionSlot
            key={position.label}
            position={position}
            positionIndex={cell.positionIndex}
            activeIndex={activeIndex}
            dealtCard={dealtCard}
            onOpenModal={onOpenModal}
          />
        );
      })}
    </div>
  );
}

const DRAW_LAYOUT_RENDERERS = {
  celtic: renderCelticDraw,
  decision: renderDecisionDraw,
  relationship: renderRelationshipDraw,
  horseshoe: renderHorseshoeDraw,
  "year-wheel": renderYearWheelDraw,
};

function renderYearWheelReading({ dealtCards, onOpenModal, positions }) {
  return (
    <div className="reading-year-wheel">
      {Array.from({ length: 25 }, (_, cellIndex) => {
        const row = Math.floor(cellIndex / 5);
        const col = cellIndex % 5;
        const cell = YEAR_WHEEL_LAYOUT.find(
          (entry) => entry.row === row && entry.col === col,
        );

        if (!cell) {
          return (
            <div
              key={`reading-year-empty-${cellIndex}`}
              className="year-reading-filler"
            />
          );
        }

        const dealtCard = getDealtCard(dealtCards, cell.positionIndex);
        const position = positions[cell.positionIndex];

        if (!dealtCard) {
          return (
            <div
              key={`reading-year-pending-${position.index}`}
              className="year-reading-filler"
            />
          );
        }

        return (
          <button
            type="button"
            key={`${dealtCard.card.id}-${position.label}`}
            className={`reading-celtic-card ${cell.center ? "reading-year-center" : ""}`}
            onClick={() => onOpenModal(dealtCard, position)}
          >
            <div
              className={`rccard-art ${dealtCard.isReversed ? "reversed-art" : ""}`}
            >
              {dealtCard.card.emoji}
            </div>
            <div className="rccard-body">
              <div className="rccard-num">{position.label}</div>
              <div className="rccard-name">{dealtCard.card.name}</div>
            </div>
          </button>
        );
      })}
    </div>
  );
}

function renderGridReading({ dealtCards, layout, onOpenModal, positions }) {
  return (
    <div className={`reading-flex-grid reading-flex-grid-${layout}`}>
      {dealtCards.map((dealtCard) => {
        const position = positions[dealtCard.positionIndex];
        return (
          <button
            type="button"
            key={`${dealtCard.card.id}-${position.label}`}
            className="reading-celtic-card"
            onClick={() => onOpenModal(dealtCard, position)}
          >
            <div
              className={`rccard-art ${dealtCard.isReversed ? "reversed-art" : ""}`}
            >
              {dealtCard.card.emoji}
            </div>
            <div className="rccard-body">
              <div className="rccard-num">{position.label}</div>
              <div className="rccard-name">{dealtCard.card.name}</div>
            </div>
          </button>
        );
      })}
    </div>
  );
}

const READING_LAYOUT_RENDERERS = {
  "year-wheel": renderYearWheelReading,
  grid: renderGridReading,
};

export function DrawSpreadLayout({
  activeIndex,
  dealtCards,
  layout,
  onOpenModal,
  positions,
}) {
  const getCardAt = (positionIndex) => getDealtCard(dealtCards, positionIndex);

  const renderer = DRAW_LAYOUT_RENDERERS[layout];

  if (renderer) {
    return renderer({ activeIndex, getCardAt, onOpenModal, positions });
  }

  return (
    <div className={`simple-spread-row simple-spread-row-${positions.length}`}>
      {positions.map((position, positionIndex) => (
        <PositionSlot
          key={position.label}
          position={position}
          positionIndex={positionIndex}
          activeIndex={activeIndex}
          dealtCard={getCardAt(positionIndex)}
          onOpenModal={onOpenModal}
        />
      ))}
    </div>
  );
}

export function ReadingSpreadLayout({
  dealtCards,
  layout,
  onOpenModal,
  positions,
  readingLayout,
}) {
  const renderer = READING_LAYOUT_RENDERERS[readingLayout];

  if (renderer) {
    return renderer({ dealtCards, layout, onOpenModal, positions });
  }

  return (
    <div className={`reading-card-row reading-card-row-${positions.length}`}>
      {dealtCards.map((dealtCard) => {
        const position = positions[dealtCard.positionIndex];
        return (
          <button
            type="button"
            key={`${dealtCard.card.id}-${position.label}`}
            className="reading-card"
            onClick={() => onOpenModal(dealtCard, position)}
          >
            <div
              className={`reading-card-art ${dealtCard.isReversed ? "reversed-art" : ""}`}
            >
              {dealtCard.card.emoji}
            </div>
            <div className="reading-card-body">
              <div className="reading-card-pos">{position.label}</div>
              <div className="reading-card-name">{dealtCard.card.name}</div>
              {dealtCard.isReversed && (
                <div className="reading-card-rev">Reversed</div>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}
