import { Redirect, router } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import Avatar from "../components/Avatar";
import Button from "../components/Button";
import Screen from "../components/Screen";
import { colors, radius, spacing } from "../constants/theme";
import { useGame } from "../context/GameContext";
import { useLanguage } from "../context/LanguageContext";
import { winnerOf } from "../lib/game";

export default function RevealScreen() {
  const { t, language } = useLanguage();
  const { profiles, playerName, round: currentRound, startRound } = useGame();
  // Mbaje lojen e kryme, qe loja e re mos me u pa ketu para se me u ndrru ekrani.
  const [round] = useState(currentRound);

  if (!round?.ending) return <Redirect href="/setup" />;

  const many = round.spies.length > 1;
  const groupWon = winnerOf(round.ending) === "group";

  const playAgain = () => {
    startRound();
    router.replace("/cards");
  };

  return (
    <Screen
      title={t("gameOver")}
      centered
      footer={
        <>
          <Button label={t("playAgain")} onPress={playAgain} />
          <Button
            label={t("changeSetup")}
            variant="secondary"
            onPress={() => router.dismissTo("/setup")}
          />
          <Button label={t("home")} variant="text" onPress={() => router.dismissTo("/")} />
        </>
      }
    >
      <Text style={[styles.winner, !groupWon && styles.spiesWon]}>
        {t(groupWon ? "groupWins" : many ? "spiesWin" : "spyWins")}
      </Text>
      <Text style={styles.ending}>{t(many ? `${round.ending}Many` : round.ending)}</Text>

      <View style={styles.card}>
        <Text style={styles.label}>{t(many ? "theSpies" : "theSpy")}</Text>
        <View style={styles.spies}>
          {round.spies.map((spy) => (
            <View key={spy} style={styles.spy}>
              <Avatar photoUri={profiles[spy].photoUri} size={80} />
              <Text style={styles.spyName}>{playerName(spy)}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.label}>{t("secretWord")}</Text>
        <Text style={styles.word}>{round.word[language]}</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  winner: { color: colors.accent, fontSize: 36, fontWeight: "900", textAlign: "center" },
  spiesWon: { color: colors.danger },
  ending: { color: colors.text, fontSize: 18, lineHeight: 26, textAlign: "center" },
  card: {
    marginTop: spacing.sm,
    alignItems: "center",
    gap: spacing.sm,
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
  },
  label: { color: colors.textMuted, fontSize: 16 },
  spies: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: spacing.lg,
    marginBottom: spacing.md,
  },
  spy: { alignItems: "center", gap: spacing.sm },
  spyName: { color: colors.danger, fontSize: 20, fontWeight: "800" },
  word: { color: colors.accent, fontSize: 28, fontWeight: "900", textAlign: "center" },
});
