import React, { createContext, useCallback, useContext, useState } from "react";
import {
  dealRound,
  DEFAULT_SETUP,
  Ending,
  MAX_PLAYERS,
  Round,
  Setup,
  toValidSetup,
} from "../lib/game";
import { useLanguage } from "./LanguageContext";

export type PlayerProfile = { name: string; photoUri?: string };

type GameContextType = {
  setup: Setup;
  updateSetup: (changes: Partial<Setup>) => void;
  profiles: PlayerProfile[];
  updateProfile: (index: number, changes: Partial<PlayerProfile>) => void;
  playerName: (index: number) => string;
  round: Round | null;
  startRound: () => void;
  endRound: (ending: Ending) => void;
};

const GameContext = createContext<GameContextType | null>(null);

export function GameProvider({ children }: { children: React.ReactNode }) {
  const { t } = useLanguage();
  const [setup, setSetup] = useState<Setup>(DEFAULT_SETUP);
  // Gjithmone 8 profile, qe emrat mos me humb kur ndryshon numri i lojtareve.
  const [profiles, setProfiles] = useState<PlayerProfile[]>(() =>
    Array.from({ length: MAX_PLAYERS }, () => ({ name: "" })),
  );
  const [round, setRound] = useState<Round | null>(null);

  const updateSetup = useCallback((changes: Partial<Setup>) => {
    setSetup((current) => toValidSetup({ ...current, ...changes }));
  }, []);

  const updateProfile = useCallback((index: number, changes: Partial<PlayerProfile>) => {
    setProfiles((current) =>
      current.map((profile, i) => (i === index ? { ...profile, ...changes } : profile)),
    );
  }, []);

  const playerName = useCallback(
    (index: number) => profiles[index]?.name.trim() || t("playerNumber", { number: index + 1 }),
    [profiles, t],
  );

  const startRound = useCallback(() => {
    setRound((previous) => dealRound(setup, previous?.word.id));
  }, [setup]);

  const endRound = useCallback((ending: Ending) => {
    setRound((current) => current && { ...current, ending });
  }, []);

  return (
    <GameContext.Provider
      value={{
        setup,
        updateSetup,
        profiles,
        updateProfile,
        playerName,
        round,
        startRound,
        endRound,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const value = useContext(GameContext);
  if (!value) throw new Error("useGame must be used inside GameProvider");
  return value;
}
