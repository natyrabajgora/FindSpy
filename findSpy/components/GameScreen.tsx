import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { BackHandler, Platform } from "react-native";
import { useLanguage } from "../context/LanguageContext";
import ConfirmModal from "./ConfirmModal";
import Screen from "./Screen";

type Props = { title: string; footer?: React.ReactNode; children: React.ReactNode };

/** Ekran gjate lojes: pyet para se me e nderpre, edhe me butonin "back" te Android. */
export default function GameScreen({ title, footer, children }: Props) {
  const { t } = useLanguage();
  const [askLeave, setAskLeave] = useState(false);

  useEffect(() => {
    if (Platform.OS !== "android") return;
    const subscription = BackHandler.addEventListener("hardwareBackPress", () => {
      setAskLeave(true);
      return true;
    });
    return () => subscription.remove();
  }, []);

  const leave = () => {
    setAskLeave(false);
    router.dismissTo("/setup");
  };

  return (
    <Screen
      title={title}
      backIcon="close"
      backLabel={t("leave")}
      onBack={() => setAskLeave(true)}
      footer={footer}
      centered
    >
      {children}
      <ConfirmModal
        visible={askLeave}
        title={t("leaveTitle")}
        message={t("leaveMessage")}
        confirmLabel={t("leave")}
        cancelLabel={t("cancel")}
        destructive
        onConfirm={leave}
        onCancel={() => setAskLeave(false)}
      />
    </Screen>
  );
}
