import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text } from "react-native";
import Button from "../components/Button";
import Screen from "../components/Screen";
import SetupFields from "../components/SetupFields";
import { colors } from "../constants/theme";
import { useLanguage } from "../context/LanguageContext";
import type { StringKey } from "../i18n/strings";
import { Setup, toValidSetup } from "../lib/game";
import { loadSetup, updateSavedSetup } from "../lib/setups";

export default function EditScreen() {
  const { t } = useLanguage();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [setup, setSetup] = useState<Setup | null>(null);
  const [message, setMessage] = useState<StringKey | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    loadSetup(id).then(
      (loaded) => active && setSetup(loaded),
      () => active && setMessage("setupsFailed"),
    );
    return () => {
      active = false;
    };
  }, [id]);

  const save = async () => {
    if (!setup) return;
    setMessage(null);
    setSaving(true);
    try {
      const result = await updateSavedSetup(id, setup);
      if (result === "saved") router.back();
      else setMessage("savePending");
    } catch {
      setMessage("saveFailed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Screen
      title={t("editSetup")}
      onBack={() => router.back()}
      backLabel={t("back")}
      footer={setup && <Button label={t("saveChanges")} loading={saving} onPress={save} />}
    >
      {setup && (
        <SetupFields
          setup={setup}
          onChange={(changes) => setSetup(toValidSetup({ ...setup, ...changes }))}
        />
      )}
      {!setup && !message && <ActivityIndicator color={colors.accent} />}
      {message && (
        <Text style={styles.message} accessibilityRole="alert">
          {t(message)}
        </Text>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  message: { color: colors.textMuted, fontSize: 17, lineHeight: 24, textAlign: "center" },
});
