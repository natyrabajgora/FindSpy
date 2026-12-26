import { Redirect, router } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import Button from "../components/Button";
import ChoiceTile from "../components/ChoiceTile";
import GameScreen from "../components/GameScreen";
import { colors, spacing } from "../constants/theme";
import { WORDS } from "../constants/words";
import { useGame } from "../context/GameContext";
import { useLanguage } from "../context/LanguageContext";

export default function GuessScreen() {
  const { t, language } = useLanguage();
  const { playerName, round, endRound } = useGame();
  const [guess, setGuess] = useState<string | null>(null);

  if (!round) return <Redirect href="/setup" />;

  const words = [...WORDS[round.category]].sort((a, b) =>
    a[language].localeCompare(b[language]),
  );

  const confirm = () => {
    endRound(guess === round.word.id ? "wordGuessed" : "wordMissed");
    router.replace("/reveal");
  };

  return (
    <GameScreen
      title={t("lastChance")}
      footer={<Button label={t("confirmGuess")} disabled={!guess} onPress={confirm} />}
    >
      <Text style={styles.caught}>
        {t("caught", { names: round.spies.map(playerName).join(", ") })}
      </Text>
      <Text style={styles.hint}>
        {t(round.spies.length > 1 ? "guessHintMany" : "guessHint")}
      </Text>
      <View style={styles.words}>
        {words.map((word) => (
          <ChoiceTile
            key={word.id}
            label={word[language]}
            selected={guess === word.id}
            onPress={() => setGuess(word.id)}
            style={styles.word}
          />
        ))}
      </View>
    </GameScreen>
  );
}

const styles = StyleSheet.create({
  caught: { color: colors.text, fontSize: 24, fontWeight: "900", textAlign: "center" },
  hint: { color: colors.textMuted, fontSize: 17, lineHeight: 24, textAlign: "center" },
  words: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: spacing.sm },
  word: { width: "48%" },
});
