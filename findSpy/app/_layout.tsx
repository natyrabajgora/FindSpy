
import { Stack } from "expo-router";
import React from "react";
import { AuthProvider, useAuth } from "../context/AuthContext";
import { ActivityIndicator, View } from "react-native";
import * as Notifications from "expo-notifications";
import { useEffect } from "react";
import { Platform } from "react-native";
import * as Device from "expo-device";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

async function requestNotificationPermission() {
  const { status } = await Notifications.requestPermissionsAsync();
  console.log("Notification permission:", status);
}

async function scheduleDailyNotification() {
    if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("default", {
      name: "Default",
      importance: Notifications.AndroidImportance.MAX,
    });
  }
  
  await Notifications.cancelAllScheduledNotificationsAsync();

  await Notifications.scheduleNotificationAsync({
    content: {
      title: "FindSpy 🕵️",
      body: "Come play FindSpy and find the spy!",
    },
    trigger: {
      seconds: 86400,
      repeats: true,
      channelId: "default",
    } as any,

  } as any);
}


export default function RootLayout() {
  useEffect(() => {
   if (Platform.OS === "web") return;
   if (!Device.isDevice) return;

    setTimeout(() => {
      requestNotificationPermission();
      scheduleDailyNotification();
    }, 1500);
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
                // Nëse është i kyçur -> shkon në Home (index) + ekranet tjera të lojës
                <>
                    <Stack.Screen name="index" />
                    <Stack.Screen name="setup" />
                    <Stack.Screen name="cards" />
                    <Stack.Screen name="reveal" />
                </>
            ) : (
                // Nëse NUK është i kyçur -> vetëm login-i
                <Stack.Screen name="login" />
            )}
        </Stack>
    );
}