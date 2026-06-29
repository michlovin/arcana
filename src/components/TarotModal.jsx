const LAYOUT_LABELS = {
  row: "Linear Row",
  celtic: "Celtic Cross",
  decision: "Decision Bridge",
  relationship: "Relationship Cross",
  horseshoe: "Horseshoe Arc",
  "year-wheel": "Year Wheel",
};

export function TarotModal({ modal, onClose }) {
  return (
    <div className={`modal-backdrop ${modal ? "open" : ""}`} onClick={onClose}>
      {modal && (
        <div className="modal" onClick={(event) => event.stopPropagation()}>
          <button className="modal-close" type="button" onClick={onClose}>
            ×
          </button>
          {modal.type === "spread" ? (
            <>
              <span className="modal-art modal-spread-art">
                {modal.spread.glyph}
              </span>
              <div className="modal-name">{modal.spread.name}</div>
              <div className="modal-orientation modal-spread-subtitle">
                {modal.spread.guideCategory} · {modal.spread.positions.length}{" "}
                cards
              </div>
              <div className="modal-section-title">Layout</div>
              <div className="modal-layout-line">
                {LAYOUT_LABELS[modal.spread.layout] ?? "Custom"}
              </div>
              <div className="modal-section-title">Overview</div>
              <div className="modal-meaning">{modal.spread.guideSummary}</div>
              <div className="modal-section-title">How To Read It</div>
              <div className="modal-guide-block">
                <ul className="modal-guide-list">
                  {modal.spread.guideNotes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </div>
              <div className="modal-pos-label">Positions</div>
              <div className="modal-guide-block">
                <ul className="modal-position-list">
                  {modal.spread.positions.map((position) => (
                    <li key={position.index}>
                      <strong>{position.label}:</strong> {position.theme}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          ) : (
            <>
              <span className="modal-art">{modal.card.emoji}</span>
              <div className="modal-name">{modal.card.name}</div>
              <div
                className="modal-orientation"
                style={{
                  color: modal.isReversed ? "var(--rose)" : "var(--teal)",
                }}
              >
                {modal.isReversed ? "Reversed" : "Upright"}
              </div>
              <div className="modal-keywords">
                {modal.card.keywords.map((keyword) => (
                  <span className="kw" key={keyword}>
                    {keyword}
                  </span>
                ))}
              </div>
              <div className="modal-section-title">
                {modal.isReversed ? "Reversed meaning" : "Upright meaning"}
              </div>
              <div className="modal-meaning">
                {modal.isReversed ? modal.card.reversed : modal.card.upright}
              </div>
              <div className="modal-pos-label">
                Position: {modal.position.theme}
              </div>
              <div className="modal-pos-reading">
                In the position of {modal.position.label.toLowerCase()}, this
                card speaks to {modal.position.promptHint}.{" "}
                {modal.card.keywords.slice(0, 2).join(" and ")} color the energy
                here.
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
