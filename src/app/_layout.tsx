import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SplashScreen, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { I18nextProvider } from "react-i18next";
import { useColorScheme } from "react-native";
import { TamaguiProvider, Theme } from "tamagui";
import useCheckAuth from "../hooks/auth/useCheckAuth";
import i18n from "../i18n/i18n";
import config from "../presentation/theme/tamagui.config";

SplashScreen.preventAutoHideAsync();

if (__DEV__) {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  require("../ReactotronConfig");
}

// Create a client
const queryClient = new QueryClient();

export default function RootLayout() {
  const { isLoading } = useCheckAuth();

  useEffect(() => {
    if (!isLoading) {
      SplashScreen.hideAsync();
    }
  }, [isLoading]);

  const colorScheme = useColorScheme();

  if (isLoading) return null;

  return (
    <QueryClientProvider client={queryClient}>
      <I18nextProvider i18n={i18n}>
        <TamaguiProvider config={config}>
          <Theme name={colorScheme === "dark" ? "dark" : "light"}>
            <StatusBar style={"auto"} />
            <Stack screenOptions={{ headerShown: false }} />
          </Theme>
        </TamaguiProvider>
      </I18nextProvider>
    </QueryClientProvider>
  );
}
