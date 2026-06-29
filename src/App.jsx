import { useRef } from "react";
import "./App.scss";
import { DECK, generateSynthesis, SPREAD_ORDER, SPREADS } from "./tarot";
import {
  DrawSpreadLayout,
  ReadingSpreadLayout,
} from "./components/SpreadLayouts";
import { CardLibraryScreen } from "./components/CardLibraryScreen";
import { SpreadSelectionScreen } from "./components/SpreadSelectionScreen";
import { TarotModal } from "./components/TarotModal";
import { APP_STATE, useTarotAppFlow } from "./hooks/useTarotAppFlow";
import { useStarsCanvas } from "./hooks/useStarsCanvas";

function getSpreadEntries() {
  return SPREAD_ORDER.map((spreadId) => [spreadId, SPREADS[spreadId]]);
}

function App() {
  const canvasRef = useRef(null);
  const {
    appState,
    beginReading,
    canBeginReading,
    closeCardLibrary,
    closeModal,
    copyLabel,
    currentSpread,
    drawCard,
    drawInstruction,
    drawProgress,
    handleIntentionChange,
    handleSpreadSelect,
    intention,
    isShuffling,
    menuError,
    modalData,
    openCardLibrary,
    openCardModal,
    openNewReading,
    openSpreadModal,
    screen,
    selectedSpread,
    session,
    shareReading,
  } = useTarotAppFlow();

  useStarsCanvas(canvasRef);

  const configuredStackSize = currentSpread.positions.length;
  const remainingCardsInSpread = session
    ? Math.max(session.drawPile.length, 0)
    : configuredStackSize;
  const visibleDeckCards = Math.min(
    configuredStackSize,
    remainingCardsInSpread,
  );
  const canDraw = Boolean(session) && appState === APP_STATE.DRAWING;
  const getDeckCardStyle = (index, total) => {
    const center = (total - 1) / 2;
    const offset = index - center;
    const spreadX =
      total >= 13
        ? 8
        : total >= 10
          ? 9
          : total >= 7
            ? 11
            : total >= 5
              ? 16
              : 11;
    const spreadRotation =
      total >= 13
        ? 2
        : total >= 10
          ? 2.5
          : total >= 7
            ? 3.5
            : total >= 5
              ? 4.5
              : 3.5;
    const liftByDepth = Math.abs(offset) * (total >= 10 ? 1.2 : 2);

    return {
      transform: `translateX(${offset * spreadX}px) translateY(${-liftByDepth}px) rotate(${offset * spreadRotation}deg)`,
      zIndex: index + 1,
    };
  };

  return (
    <>
      <div id="stars" aria-hidden="true">
        <canvas ref={canvasRef} id="star-canvas" />
      </div>

      <div id="app-shell">
        <SpreadSelectionScreen
          canBeginReading={canBeginReading}
          currentSpread={currentSpread}
          intention={intention}
          menuError={menuError}
          onBeginReading={beginReading}
          onIntentionChange={handleIntentionChange}
          onOpenCardLibrary={openCardLibrary}
          onOpenSpreadModal={openSpreadModal}
          onSelectSpread={handleSpreadSelect}
          screen={screen}
          selectedSpread={selectedSpread}
          spreadEntries={getSpreadEntries()}
        />

        <CardLibraryScreen
          cards={DECK}
          onBack={closeCardLibrary}
          screen={screen}
        />

        <section
          className={`screen ${screen === "draw" ? "active" : ""}`}
          id="screen-draw"
        >
          <div className="draw-header">
            <div className="draw-title">{currentSpread.name}</div>
            {session?.intention && (
              <div className="draw-intention">"{session.intention}"</div>
            )}
            <div className="draw-progress-bar">
              <div
                className="draw-progress-fill"
                style={{ width: `${drawProgress}%` }}
              />
            </div>
            <div className="draw-instruction">{drawInstruction}</div>
          </div>

          <div
            className={`deck-area ${isShuffling ? "shuffling" : ""} ${session && session.drawPile.length === 0 ? "empty" : ""} ${!canDraw ? "disabled" : ""}`}
            aria-disabled={!canDraw}
          >
            {Array.from({ length: visibleDeckCards }).map((_, index) => (
              <button
                type="button"
                className="deck-card deck-card-button"
                key={`deck-card-${index}`}
                style={getDeckCardStyle(index, visibleDeckCards)}
                onClick={() => drawCard(index)}
                disabled={!canDraw}
              >
                <div className="deck-card-inner" aria-hidden="true" />
              </button>
            ))}
          </div>

          {session && (
            <div
              className={`positions-row ${session.spread.positions.length >= 7 ? "positions-row-large" : ""}`}
            >
              <DrawSpreadLayout
                activeIndex={session.dealtCards.length}
                dealtCards={session.dealtCards}
                layout={session.spread.layout}
                onOpenModal={openCardModal}
                positions={session.spread.positions}
              />
            </div>
          )}
        </section>

        <section
          className={`screen ${screen === "reading" ? "active" : ""}`}
          id="screen-reading"
        >
          {session && (
            <>
              <div className="reading-header">
                <div className="reading-title">{session.spread.name}</div>
                <div className="reading-subtitle">
                  {session.intention
                    ? `"${session.intention}"`
                    : "A reading without words, but not without meaning."}
                </div>
              </div>

              <div
                className={`reading-spread ${session.spread.positions.length >= 7 ? "reading-spread-large" : ""}`}
              >
                <ReadingSpreadLayout
                  dealtCards={session.dealtCards}
                  layout={session.spread.layout}
                  onOpenModal={openCardModal}
                  positions={session.spread.positions}
                  readingLayout={session.spread.readingLayout}
                />
              </div>

              <div className="reading-text-block">
                <div className="reading-text-eyebrow">The Reading</div>

                {session.intention && (
                  <p className="reading-text-body reading-intention-echo">
                    Holding your question: <em>"{session.intention}"</em>
                  </p>
                )}

                {session.dealtCards.map((dealtCard) => {
                  const position =
                    session.spread.positions[dealtCard.positionIndex];
                  const meaning = dealtCard.isReversed
                    ? dealtCard.card.reversed
                    : dealtCard.card.upright;

                  return (
                    <div
                      className="card-reading-item"
                      key={`${position.label}-${dealtCard.card.id}`}
                    >
                      <div className="card-reading-pos">
                        {session.spread.positions.length === 3
                          ? `${position.theme} — ${position.label}`
                          : position.theme}
                      </div>
                      <div className="card-reading-name">
                        {dealtCard.card.name}
                        {dealtCard.isReversed ? " (Reversed)" : ""}
                        {session.spread.positions.length > 3
                          ? ` — ${position.label}`
                          : ""}
                      </div>
                      <div className="card-reading-text">{meaning}</div>
                    </div>
                  );
                })}

                {session.spread.positions.length === 3 &&
                  session.dealtCards.length === 3 && (
                    <div className="reading-synthesis">
                      <div className="reading-text-eyebrow synthesis-eyebrow">
                        Synthesis
                      </div>
                      <div className="reading-text-body">
                        The thread connecting your spread moves from{" "}
                        <strong>
                          {session.dealtCards[0].card.keywords[0]}
                        </strong>{" "}
                        through the present energy of{" "}
                        <strong>
                          {session.dealtCards[1].card.keywords[0]}
                        </strong>{" "}
                        toward the potential of{" "}
                        <strong>
                          {session.dealtCards[2].card.keywords[0]}
                        </strong>
                        . The cards suggest a narrative of {generateSynthesis()}
                        .
                      </div>
                    </div>
                  )}
              </div>

              <div className="reading-actions">
                <button
                  className="btn-secondary"
                  type="button"
                  onClick={openNewReading}
                >
                  ↺ New Reading
                </button>
                <button
                  className="btn-secondary"
                  type="button"
                  onClick={shareReading}
                >
                  {copyLabel}
                </button>
              </div>
            </>
          )}
        </section>
      </div>

      <TarotModal modal={modalData} onClose={closeModal} />
    </>
  );
}

export default App;
