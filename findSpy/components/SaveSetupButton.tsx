import { router } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, Text } from "react-native";
import { colors } from "../constants/theme";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import type { Setup } from "../lib/game";
import { saveSetup } from "../lib/setups";
import Button from "./Button";
import ConfirmModal from "./ConfirmModal";

type Status = "idle" | "saving" | "saved" | "savePending" | "saveFailed";

export default function SaveSetupButton({ setup }: { setup: Setup }) {
  const { t } = useLanguage();
  const { user } = useAuth();
  const [status, setStatus] = useState<Status>("idle");
  const [savedSetup, setSavedSetup] = useState<Setup | null>(null);
  const [askLogin, setAskLogin] = useState(false);

  // Mesazhi vlen veq per lojen qe u rujt, jo mbasi te ndryshohet diqka.
  const showStatus = status !== "idle" && status !== "saving" && savedSetup === setup;

  const save = async () => {
    if (!user) return setAskLogin(true);
    setSavedSetup(setup);
    setStatus("saving");
    try {
      const result = await saveSetup(user.uid, setup);
      setStatus(result === "saved" ? "saved" : "savePending");
    } catch (error) {
      console.warn("Setup could not be saved:", error);
      setStatus("saveFailed");
    }
  };

  const goToLogin = () => {
    setAskLogin(false);
    router.push("/login");
  };

  return (
    <>
      <Button
        label={t("saveSetup")}
        variant="secondary"
        loading={status === "saving"}
        disabled={showStatus && status !== "saveFailed"}
        onPress={save}
      />
      {showStatus && (
        <Text
          accessibilityRole="alert"
          style={[styles.status, status === "saveFailed" && styles.failed]}
        >
          {t(status)}
        </Text>
      )}
      <ConfirmModal
        visible={askLogin}
        title={t("loginToSaveTitle")}
        message={t("loginToSave")}
        confirmLabel={t("logIn")}
        cancelLabel={t("cancel")}
        onConfirm={goToLogin}
        onCancel={() => setAskLogin(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  status: { color: colors.textMuted, fontSize: 16, textAlign: "center" },
  failed: { color: colors.danger },
});
