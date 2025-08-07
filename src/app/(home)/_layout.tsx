import { Redirect, Stack } from "expo-router";
import useBoundStore from "../../store/useBoundStore";

export default function Layout() {
  const sessionId = useBoundStore((state) => state.sessionID);
  if (!sessionId) {
    return <Redirect href="/sign-in" />;
  }

  return (
    <Stack
      screenOptions={{
        animation: "default",
        presentation: "card",
        headerShown: false,
      }}
    />
  );
}
