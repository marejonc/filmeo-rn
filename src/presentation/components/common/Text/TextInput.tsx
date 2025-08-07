import { TouchableOpacity } from "react-native";
import { Input, useTheme, View } from "tamagui";
import PasswordEyeClosedSvg from "../Svg/PasswordEyeClosedSvg";
import PasswordEyeSvg from "../Svg/PasswordEyeSvg";

export default function TextInput({
  value,
  label,
  textContentType,
  isObscure,
  hasError,
  autoCapitalize = "none",
  onChange,
  onObscureChange,
}: Readonly<{
  value?: string;
  label: string;
  textContentType: "name" | "emailAddress" | "password" | "none";
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
  isObscure?: boolean;
  hasError?: boolean;
  onChange: (value: string) => void;
  onObscureChange?: (value: boolean) => void;
  onBlur?: () => void;
}>) {
  const isPassword = textContentType === "password";
  const theme = useTheme();

  return (
    <View
      borderBottomWidth={1}
      borderBottomColor={theme.divider}
      flexDirection="row"
      alignItems="center"
      marginBottom={8}
    >
      <Input
        height={40}
        flex={1}
        autoCapitalize={autoCapitalize}
        placeholder={label}
        autoCorrect={false}
        keyboardType={textContentType === "emailAddress" ? "email-address" : "default"}
        textContentType={textContentType}
        onChangeText={onChange}
        borderColor="transparent"
        secureTextEntry={isObscure}
        fontSize={14}
        color={theme.typo.get()}
        padding={0}
        numberOfLines={1}
        fontFamily="$normalMedium"
        placeholderTextColor={theme.secondaryElements}
        cursorColor={theme.primaryColor.get()}
      />
      {isPassword && value && value.length > 0 && (
        <TouchableOpacity
          hitSlop={8}
          onPress={() => {
            onObscureChange?.(!isObscure);
          }}
        >
          {!isObscure ? (
            <PasswordEyeSvg color={theme.typo.get()} />
          ) : (
            <PasswordEyeClosedSvg color={theme.typo.get()} />
          )}
        </TouchableOpacity>
      )}
    </View>
  );
}
