import { TextH1 } from "@/src/presentation/components/common/Text/StyledText";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme, View } from "tamagui";

export default function Search() {
  const theme = useTheme();
  return (
    <View
      flexDirection="column"
      backgroundColor={theme.background.get()}
      flex={1}
      justifyContent="center"
      alignItems="center"
    >
      <SafeAreaView>
        <TextH1>Search</TextH1>
      </SafeAreaView>
    </View>
  );
}
