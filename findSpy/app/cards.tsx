import { Redirect, router } from "expo-router";
import React, { useCallback, useState } from "react";
import { Pressable, StyleSheet, Text, Vibration } from "react-native";
import Avatar from "../components/Avatar";
import Button from "../components/Button";
import DiscussionTimer from "../components/DiscussionTimer";
import GameScreen from "../components/GameScreen";
import { colors, radius, spacing } from "../constants/theme";
import { useGame } from "../context/GameContext";
import { useLanguage } from "../context/LanguageContext";

export default function CardsScreen() {
  const { t, language } = useLanguage();
  const { setup, profiles, playerName, round } = useGame();
  const [current, setCurrent] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [endsAt, setEndsAt] = useState<number | null>(null);

  const timeUp = useCallback(() => {
    Vibration.vibrate(800);
    router.replace({ pathname: "/vote", params: { timeUp: "1" } });
  }, []);

  if (!round) return <Redirect href="/setup" />;

  if (endsAt !== null) {
    return (
      <GameScreen
        title={t("duration")}
        footer={<Button label={t("voteNow")} onPress={() => router.replace("/vote")} />}
      >
        <DiscussionTimer endsAt={endsAt} onTimeUp={timeUp} />
        <Text style={styles.hint}>{t("discussionHint")}</Text>
      </GameScreen>
    );
  }

  const isLast = current === round.players - 1;
  const isSpy = round.spies.includes(current);

  const next = () => {
    setRevealed(false);
    if (isLast) setEndsAt(Date.now() + setup.duration * 60 * 1000);
    else setCurrent(current + 1);
  };

  return (
    <GameScreen
      title={`${current + 1} / ${round.players}`}
      footer={
        revealed ? (
          <Button label={t(isLast ? "hideAndStart" : "hideAndPass")} onPress={next} />
        ) : (
          <Button label={t("showCard")} onPress={() => setRevealed(true)} />
        )
      }
    >
      <Pressable
        accessible={false}
        disabled={revealed}
        onPress={() => setRevealed(true)}
        style={styles.card}
      >
        <Avatar photoUri={profiles[current].photoUri} size={96} />
        <Text style={styles.name}>{playerName(current)}</Text>
        {!revealed ? (
          <>
            <Text style={styles.role}>{t("takePhone")}</Text>
            <Text style={styles.hint}>{t("tapToSee")}</Text>
          </>
        ) : isSpy ? (
          <>
            <Text style={[styles.role, styles.spy]}>{t("youAreSpy")}</Text>
            <Text style={styles.hint}>{t("youAreSpyHint")}</Text>
          </>
        ) : (
          <>
            <Text style={styles.hint}>{t("secretWord")}</Text>
            <Text style={[styles.role, styles.word]}>{round.word[language]}</Text>
            <Text style={styles.hint}>{t("secretWordHint")}</Text>
          </>
        )}
      </Pressable>
    </GameScreen>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 380,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
  },
  name: { marginBottom: spacing.md, color: colors.textMuted, fontSize: 20, fontWeight: "700" },
  role: { color: colors.text, fontSize: 32, fontWeight: "900", textAlign: "center" },
  word: { color: colors.accent },
  spy: { color: colors.danger },
  hint: { color: colors.textMuted, fontSize: 17, lineHeight: 24, textAlign: "center" },
});
