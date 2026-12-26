import { Redirect, router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import Avatar from "../components/Avatar";
import Button from "../components/Button";
import ChoiceTile from "../components/ChoiceTile";
import GameScreen from "../components/GameScreen";
import { colors, spacing } from "../constants/theme";
import { useGame } from "../context/GameContext";
import { useLanguage } from "../context/LanguageContext";
import { allSpiesCaught } from "../lib/game";

export default function VoteScreen() {
  const { t } = useLanguage();
  const { profiles, playerName, round, endRound } = useGame();
  const { timeUp } = useLocalSearchParams<{ timeUp?: string }>();
  const [accused, setAccused] = useState<number[]>([]);

  if (!round) return <Redirect href="/setup" />;

  const count = round.spies.length;

  // Kur zgjidhet nje ma shume, hiqet zgjedhja ma e vjeter.
  const toggle = (player: number) =>
    setAccused((current) =>
      current.includes(player)
        ? current.filter((other) => other !== player)
        : [...current, player].slice(-count),
    );

  const accuse = () => {
    if (allSpiesCaught(round, accused)) {
      router.replace("/guess");
    } else {
      endRound("wrongVote");
      router.replace("/reveal");
    }
  };

  return (
    <GameScreen
      title={t("vote")}
      footer={
        <Button label={t("accuse")} disabled={accused.length !== count} onPress={accuse} />
      }
    >
      {timeUp && <Text style={styles.timeUp}>{t("timeUp")}</Text>}
      <Text style={styles.question}>
        {count > 1 ? t("whoAreSpies", { count }) : t("whoIsSpy")}
      </Text>
      <Text style={styles.hint}>{t("voteHint")}</Text>
      <View style={styles.players}>
        {Array.from({ length: round.players }, (_, player) => (
          <ChoiceTile
            key={player}
            label={playerName(player)}
            role={count > 1 ? "checkbox" : "radio"}
            selected={accused.includes(player)}
            onPress={() => toggle(player)}
            style={styles.player}
          >
            <Avatar photoUri={profiles[player].photoUri} size={56} />
          </ChoiceTile>
        ))}
      </View>
    </GameScreen>
  );
}

const styles = StyleSheet.create({
  timeUp: { color: colors.danger, fontSize: 20, fontWeight: "800", textAlign: "center" },
  question: { color: colors.text, fontSize: 28, fontWeight: "900", textAlign: "center" },
  hint: { color: colors.textMuted, fontSize: 17, lineHeight: 24, textAlign: "center" },
  players: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  player: { width: "48%", paddingVertical: spacing.md },
});
