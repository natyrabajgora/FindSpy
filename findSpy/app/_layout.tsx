import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import { Stack } from "expo-router";
import React, { useEffect } from "react";
import { ActivityIndicator, Platform, View } from "react-native";
import { AuthProvider, useAuth } from "../context/AuthContext";

const DAY_IN_SECONDS = 60 * 60 * 24;

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

async function scheduleDailyReminder() {
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("default", {
      name: "Default",
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  }

  const { granted } = await Notifications.requestPermissionsAsync();
  if (!granted) return;

  await Notifications.cancelAllScheduledNotificationsAsync();
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "FindSpy 🕵️",
      body: "Come play FindSpy and find the spy!",
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: DAY_IN_SECONDS,
      repeats: true,
      channelId: "default",
    },
  });
}

export default function RootLayout() {
  useEffect(() => {
    if (Platform.OS === "web" || !Device.isDevice) return;

    const timer = setTimeout(() => {
      scheduleDailyReminder().catch((err) =>
        console.warn("Daily reminder was not scheduled:", err),
      );
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AuthProvider>
      <RootNavigator />
    </AuthProvider>
  );
}

function RootNavigator() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {user ? (
        <>
          <Stack.Screen name="index" />
          <Stack.Screen name="setup" />
          <Stack.Screen name="cards" />
          <Stack.Screen name="reveal" />
        </>
      ) : (
        <Stack.Screen name="login" />
      )}
    </Stack>
  );
}
