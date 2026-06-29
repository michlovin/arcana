import { useEffect, useRef, useState } from "react";
import { createSessionId, DECK, fisherYates, SPREADS } from "../tarot";

export const APP_STATE = {
  IDLE: "IDLE",
  CONFIGURING: "CONFIGURING",
  SHUFFLING: "SHUFFLING",
  DRAWING: "DRAWING",
  REVEALING: "REVEALING",
  READING: "READING",
};

const COPY_LABEL = "↗ Copy Reading";

function buildShareText(session) {
  let text = `✦ ${session.spread.name} — Arcana Tarot\n`;

  if (session.intention) {
    text += `Question: "${session.intention}"\n`;
  }

  text += "\n";

  session.dealtCards.forEach((dealtCard) => {
    const position = session.spread.positions[dealtCard.positionIndex];
    const meaning = dealtCard.isReversed
      ? dealtCard.card.reversed
      : dealtCard.card.upright;

    text += `${position.label}: ${dealtCard.card.name}${dealtCard.isReversed ? " (R)" : ""}\n`;
    text += `Theme: ${position.theme}\n`;
    text += `Keywords: ${dealtCard.card.keywords.join(" · ")}\n`;
    text += `${meaning}\n\n`;
  });

  return text;
}

export function useTarotAppFlow(defaultSpread = "three_card") {
  const [screen, setScreen] = useState("menu");
  const [selectedSpread, setSelectedSpread] = useState(defaultSpread);
  const [intention, setIntention] = useState("");
  const [menuError, setMenuError] = useState("");
  const [appState, setAppState] = useState(APP_STATE.IDLE);
  const [session, setSession] = useState(null);
  const [isShuffling, setIsShuffling] = useState(false);
  const [modalData, setModalData] = useState(null);
  const [copyLabel, setCopyLabel] = useState(COPY_LABEL);
  const timeoutIdsRef = useRef([]);

  useEffect(() => {
    return () => {
      timeoutIdsRef.current.forEach((timeoutId) =>
        window.clearTimeout(timeoutId),
      );
    };
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setModalData(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const queueTimeout = (callback, delay) => {
    const timeoutId = window.setTimeout(callback, delay);
    timeoutIdsRef.current.push(timeoutId);
  };

  const beginReading = () => {
    const trimmedIntention = intention.trim();

    if (!trimmedIntention) {
      setMenuError("Please enter your intention before beginning.");
      return;
    }

    if (!selectedSpread) {
      setMenuError("Please choose a spread first.");
      return;
    }

    const spread = SPREADS[selectedSpread];
    const shuffledDeck = fisherYates(DECK);
    const nextSession = {
      id: createSessionId(),
      spreadType: selectedSpread,
      spread,
      intention: trimmedIntention,
      deck: shuffledDeck,
      drawPile: shuffledDeck.slice(0, spread.positions.length),
      dealtCards: [],
      totalPositions: spread.positions.length,
    };

    setMenuError("");
    setModalData(null);
    setSession(nextSession);
    setAppState(APP_STATE.SHUFFLING);
    setIsShuffling(true);

    queueTimeout(() => {
      setIsShuffling(false);
      setAppState(APP_STATE.DRAWING);
      setScreen("draw");
    }, 800);
  };

  const drawCard = (selectedIndex = -1) => {
    if (!session || appState !== APP_STATE.DRAWING) {
      return;
    }

    if (session.dealtCards.length >= session.totalPositions) {
      return;
    }

    if (!session.drawPile || session.drawPile.length === 0) {
      setAppState(APP_STATE.DRAWING);
      return;
    }

    const clampedIndex =
      selectedIndex >= 0
        ? Math.min(selectedIndex, session.drawPile.length - 1)
        : session.drawPile.length - 1;
    const nextCard = session.drawPile[clampedIndex];

    if (!nextCard) {
      setAppState(APP_STATE.DRAWING);
      return;
    }

    const nextDrawPile = session.drawPile.filter(
      (_, index) => index !== clampedIndex,
    );

    const dealtCard = {
      card: nextCard,
      positionIndex: session.dealtCards.length,
      isReversed: Math.random() < 0.33,
      drawnAt: new Date().toISOString(),
    };

    const nextSession = {
      ...session,
      drawPile: nextDrawPile,
      dealtCards: [...session.dealtCards, dealtCard],
    };

    setSession(nextSession);
    setAppState(APP_STATE.REVEALING);

    queueTimeout(() => {
      if (nextSession.dealtCards.length >= nextSession.totalPositions) {
        setAppState(APP_STATE.READING);
        queueTimeout(() => {
          setScreen("reading");
        }, 400);
      } else {
        setAppState(APP_STATE.DRAWING);
      }
    }, 600);
  };

  const openNewReading = () => {
    timeoutIdsRef.current.forEach((timeoutId) =>
      window.clearTimeout(timeoutId),
    );
    timeoutIdsRef.current = [];
    setSession(null);
    setAppState(APP_STATE.IDLE);
    setScreen("menu");
    setSelectedSpread(defaultSpread);
    setIntention("");
    setMenuError("");
    setModalData(null);
    setIsShuffling(false);
    setCopyLabel(COPY_LABEL);
  };

  const shareReading = async () => {
    if (!session || !navigator.clipboard) {
      setCopyLabel("Clipboard unavailable");
      queueTimeout(() => setCopyLabel(COPY_LABEL), 1800);
      return;
    }

    try {
      await navigator.clipboard.writeText(buildShareText(session));
      setCopyLabel("✓ Copied");
    } catch {
      setCopyLabel("Copy failed");
    }

    queueTimeout(() => setCopyLabel(COPY_LABEL), 1800);
  };

  const openCardModal = (dealtCard, position) => {
    setModalData({
      type: "card",
      card: dealtCard.card,
      isReversed: dealtCard.isReversed,
      position,
    });
  };

  const openSpreadModal = (_, spread) => {
    setModalData({ type: "spread", spread });
  };

  const handleSpreadSelect = (spreadId) => {
    setSelectedSpread(spreadId);
    if (appState === APP_STATE.IDLE) {
      setAppState(APP_STATE.CONFIGURING);
    }
  };

  const handleIntentionChange = (value) => {
    setIntention(value);

    if (menuError && value.trim()) {
      setMenuError("");
    }
  };

  const openCardLibrary = () => {
    setMenuError("");
    setScreen("cards");
  };

  const closeCardLibrary = () => {
    setScreen("menu");
  };

  const closeModal = () => {
    setModalData(null);
  };

  const currentSpread = session?.spread ?? SPREADS[selectedSpread];
  const drawProgress = session
    ? (session.dealtCards.length / session.totalPositions) * 100
    : 0;
  const nextPosition = session?.spread.positions[session.dealtCards.length];
  const drawInstruction = !session
    ? "Touch the deck to draw your first card"
    : session.dealtCards.length >= session.totalPositions
      ? "All cards drawn — reading your spread…"
      : `Draw card ${session.dealtCards.length + 1} of ${session.totalPositions} · ${nextPosition.label}`;
  const canBeginReading = intention.trim().length > 0;

  return {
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
  };
}
