import { ActivityIndicator } from "react-native";
import { useTheme } from "tamagui";

export default function FilmeoLoader() {
  const theme = useTheme();

  return (
    <ActivityIndicator
      color={theme.primaryColor.get()}
      size={"large"}
      style={{ transform: [{ scaleX: 1.25 }, { scaleY: 1.25 }] }}
    />
  );
}
