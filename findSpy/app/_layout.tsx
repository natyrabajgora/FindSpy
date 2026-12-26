import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import { AndroidImportance } from "expo-notifications";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useEffect } from "react";
import { ActivityIndicator, Platform, StyleSheet, View } from "react-native";
import { colors } from "../constants/theme";
import { AuthProvider, useAuth } from "../context/AuthContext";
import { GameProvider } from "../context/GameContext";
import { LanguageProvider, useLanguage } from "../context/LanguageContext";

const DAY_IN_SECONDS = 60 * 60 * 24;

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

async function scheduleDailyReminder(body: string) {
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("default", {
      name: "Default",
      importance: AndroidImportance.DEFAULT,
    });
  }

  const { granted } = await Notifications.requestPermissionsAsync();
  if (!granted) return;

  await Notifications.cancelAllScheduledNotificationsAsync();
  await Notifications.scheduleNotificationAsync({
    content: { title: "FindSpy 🕵️", body },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: DAY_IN_SECONDS,
      repeats: true,
      channelId: "default",
    },
  });
}

export default function RootLayout() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <GameProvider>
          <StatusBar style="light" />
          <RootNavigator />
        </GameProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}

function RootNavigator() {
  const { user, isGuest, loading } = useAuth();
  const { ready, t } = useLanguage();
  const reminderBody = t("reminderBody");

  useEffect(() => {
    if (!ready || Platform.OS === "web" || !Device.isDevice) return;

    const timer = setTimeout(() => {
      scheduleDailyReminder(reminderBody).catch((err) =>
        console.warn("Daily reminder was not scheduled:", err),
      );
    }, 1500);
    return () => clearTimeout(timer);
  }, [ready, reminderBody]);

  if (loading || !ready) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={colors.accent} />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: styles.content }}>
      <Stack.Protected guard={!!user || isGuest}>
        <Stack.Screen name="index" />
        <Stack.Screen name="howtoplay" />
        <Stack.Screen name="setup" />
        <Stack.Screen name="cards" options={{ gestureEnabled: false }} />
        <Stack.Screen name="vote" options={{ gestureEnabled: false }} />
        <Stack.Screen name="guess" options={{ gestureEnabled: false }} />
        <Stack.Screen name="reveal" options={{ gestureEnabled: false }} />
        <Stack.Screen name="saved-setups" />
        <Stack.Screen name="edit" />
      </Stack.Protected>
      <Stack.Protected guard={!user}>
        <Stack.Screen name="login" />
      </Stack.Protected>
    </Stack>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.background,
  },
  content: { backgroundColor: colors.background },
});
