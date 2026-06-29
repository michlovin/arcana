export function SpreadSelectionScreen({
  canBeginReading,
  currentSpread,
  intention,
  menuError,
  onBeginReading,
  onOpenCardLibrary,
  onIntentionChange,
  onOpenSpreadModal,
  onSelectSpread,
  screen,
  selectedSpread,
  spreadEntries,
}) {
  return (
    <section
      className={`screen ${screen === "menu" ? "active" : ""}`}
      id="screen-menu"
    >
      <div className="logo-header">
        <span className="logo-sparkle logo-sparkle-left" aria-hidden="true">
          ✦
        </span>
        <span className="logo-sparkle logo-sparkle-right" aria-hidden="true">
          ✧
        </span>
        <div className="logo-crystal" aria-hidden="true">
          🔮
        </div>
        <div className="logo-mark">ARCANA</div>
      </div>
      <div className="logo-sub">Tarot Reader</div>

      <div className="intention-wrap">
        <label className="intention-label" htmlFor="intention">
          Your intention
        </label>
        <input
          id="intention"
          className="intention-input"
          type="text"
          maxLength={120}
          placeholder="What question do you carry into this reading…"
          value={intention}
          onChange={(event) => {
            onIntentionChange(event.target.value);
          }}
        />
      </div>

      <div className="spread-cards">
        {spreadEntries.map(([spreadId, spread]) => (
          <div
            key={spreadId}
            className={`spread-option spread-layout-${spread.layout} ${selectedSpread === spreadId ? "selected" : ""}`}
          >
            <button
              type="button"
              className="spread-guide-trigger"
              aria-label={`Open guide for ${spread.name}`}
              onClick={() => onOpenSpreadModal(spreadId, spread)}
            >
              ✦
            </button>
            <button
              type="button"
              className="spread-option-button"
              onClick={() => onSelectSpread(spreadId)}
            >
              <span className="spread-glyph">{spread.glyph}</span>
              <div className="spread-name">{spread.name}</div>
              <div className="spread-desc">{spread.menuDescription}</div>
            </button>
          </div>
        ))}
      </div>

      <div className="selected-spread-note">
        <div className="section-eyebrow">Selected Spread</div>
        <div className="selected-spread-title">{currentSpread.name}</div>
        <p className="selected-spread-text">{currentSpread.guideSummary}</p>
      </div>

      <button
        className="btn-primary"
        type="button"
        onClick={onBeginReading}
        disabled={!canBeginReading}
      >
        ✦ Shuffle &amp; Begin ✦
      </button>
      <button
        className="btn-secondary menu-library-btn"
        type="button"
        onClick={onOpenCardLibrary}
      >
        View All Cards
      </button>
      <div className={`error-msg ${menuError ? "visible" : ""}`}>
        {menuError}
      </div>
    </section>
  );
}
