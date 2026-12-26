import { router } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, Text } from "react-native";
import Button from "../components/Button";
import PlayerRow from "../components/PlayerRow";
import SaveSetupButton from "../components/SaveSetupButton";
import Screen from "../components/Screen";
import SetupFields from "../components/SetupFields";
import { colors, spacing } from "../constants/theme";
import { useGame } from "../context/GameContext";
import { useLanguage } from "../context/LanguageContext";
import type { StringKey } from "../i18n/strings";

export default function SetupScreen() {
  const { t } = useLanguage();
  const { setup, updateSetup, profiles, updateProfile, startRound } = useGame();
  const [photoError, setPhotoError] = useState<StringKey | null>(null);

  const startGame = () => {
    startRound();
    router.push("/cards");
  };

  return (
    <Screen
      title={t("gameSetup")}
      onBack={() => router.dismissTo("/")}
      backLabel={t("back")}
      footer={<Button label={t("startGame")} onPress={startGame} />}
    >
      <SetupFields setup={setup} onChange={updateSetup} />

      <SaveSetupButton setup={setup} />
      <Button
        label={t("savedSetups")}
        variant="text"
        onPress={() => router.push("/saved-setups")}
      />

      <Text style={styles.heading}>{t("namesAndPhotos")}</Text>
      {photoError && (
        <Text style={styles.error} accessibilityRole="alert">
          {t(photoError)}
        </Text>
      )}
      {profiles.slice(0, setup.players).map((profile, index) => (
        <PlayerRow
          key={index}
          index={index}
          profile={profile}
          onError={setPhotoError}
          onChange={(changes) => {
            setPhotoError(null);
            updateProfile(index, changes);
          }}
        />
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  heading: { marginTop: spacing.sm, color: colors.text, fontSize: 17, fontWeight: "600" },
  error: { color: colors.danger, fontSize: 16 },
});
