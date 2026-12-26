import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import Button from "../components/Button";
import ConfirmModal from "../components/ConfirmModal";
import Screen from "../components/Screen";
import { colors, radius, spacing } from "../constants/theme";
import { useAuth } from "../context/AuthContext";
import { useGame } from "../context/GameContext";
import { useLanguage } from "../context/LanguageContext";
import { deleteSetup, SavedSetup, watchSetups } from "../lib/setups";

export default function SavedSetupsScreen() {
  const { t } = useLanguage();
  const { user } = useAuth();

  return (
    <Screen title={t("savedSetups")} onBack={() => router.back()} backLabel={t("back")}>
      {user ? (
        <SetupList ownerId={user.uid} />
      ) : (
        <View style={styles.message}>
          <Text style={styles.messageText}>{t("loginToSave")}</Text>
          <Button label={t("logIn")} onPress={() => router.push("/login")} />
        </View>
      )}
    </Screen>
  );
}

function SetupList({ ownerId }: { ownerId: string }) {
  const { t } = useLanguage();
  const { updateSetup } = useGame();
  const [setups, setSetups] = useState<SavedSetup[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [toDelete, setToDelete] = useState<string | null>(null);
  const [deleteFailed, setDeleteFailed] = useState(false);

  useEffect(
    () =>
      watchSetups(ownerId, setSetups, (error) => {
        console.warn("Saved setups could not be loaded:", error);
        setFailed(true);
      }),
    [ownerId, attempt],
  );

  const retry = () => {
    setFailed(false);
    setSetups(null);
    setAttempt((count) => count + 1);
  };

  const use = (saved: SavedSetup) => {
    updateSetup(saved);
    router.dismissTo("/setup");
  };

  const confirmDelete = () => {
    if (!toDelete) return;
    setToDelete(null);
    setDeleteFailed(false);
    deleteSetup(toDelete).catch(() => setDeleteFailed(true));
  };

  if (failed) {
    return (
      <View style={styles.message}>
        <Text style={styles.messageText}>{t("setupsFailed")}</Text>
        <Button label={t("retry")} variant="secondary" onPress={retry} />
      </View>
    );
  }

  if (!setups) {
    return (
      <View style={styles.message}>
        <ActivityIndicator color={colors.accent} />
      </View>
    );
  }

  if (setups.length === 0) {
    return (
      <View style={styles.message}>
        <Text style={styles.messageText}>{t("noSetups")}</Text>
        <Button label={t("newGame")} onPress={() => router.dismissTo("/setup")} />
      </View>
    );
  }

  return (
    <>
      {deleteFailed && (
        <Text style={styles.error} accessibilityRole="alert">
          {t("deleteFailed")}
        </Text>
      )}
      {setups.map((saved) => (
        <View key={saved.id} style={styles.card}>
          <Text style={styles.category}>{t(saved.category)}</Text>
          <Text style={styles.summary}>
            {t("setupSummary", {
              players: saved.players,
              spies: saved.spies,
              duration: saved.duration,
            })}
          </Text>
          <Button label={t("useSetup")} onPress={() => use(saved)} />
          <View style={styles.actions}>
            <Button
              label={t("edit")}
              variant="secondary"
              style={styles.action}
              onPress={() => router.push({ pathname: "/edit", params: { id: saved.id } })}
            />
            <Button
              label={t("delete")}
              variant="danger"
              style={styles.action}
              onPress={() => setToDelete(saved.id)}
            />
          </View>
        </View>
      ))}
      <ConfirmModal
        visible={toDelete !== null}
        title={t("deleteTitle")}
        confirmLabel={t("delete")}
        cancelLabel={t("cancel")}
        destructive
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  message: { flex: 1, justifyContent: "center", gap: spacing.md },
  messageText: { color: colors.textMuted, fontSize: 17, lineHeight: 24, textAlign: "center" },
  error: { color: colors.danger, fontSize: 16 },
  card: {
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
  },
  category: { color: colors.text, fontSize: 20, fontWeight: "800" },
  summary: { marginBottom: spacing.sm, color: colors.textMuted, fontSize: 16 },
  actions: { flexDirection: "row", gap: spacing.sm },
  action: { flex: 1 },
});
