import { TouchableOpacity } from "react-native";
import { useTheme, View } from "tamagui";
import { TextB4 } from "../Text/StyledText";

export default function PrimaryButton({ label, onPress }: { label: string; onPress?: () => void }) {
  const theme = useTheme();
  const enabled = Boolean(onPress);

  return (
    <TouchableOpacity onPress={onPress} disabled={!enabled}>
      <View
        backgroundColor={enabled ? theme.primaryColor : theme.buttonInactive}
        height={56}
        width={"100%"}
        justifyContent="center"
        alignItems="center"
      >
        <TextB4 color={enabled ? theme.white : theme.buttonText}>{label}</TextB4>
      </View>
    </TouchableOpacity>
  );
}
