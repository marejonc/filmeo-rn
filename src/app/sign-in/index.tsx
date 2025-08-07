import useSignInPageReducer, { SignInActionType } from "@/src/hooks/sign-in/useSignInPageReducer";
import useSignInWithEmailCredentials from "@/src/hooks/sign-in/useSignInWithEmailCredentials";
import PrimaryButton from "@/src/presentation/components/common/Button/PrimaryButton";
import LogoSvg from "@/src/presentation/components/common/Svg/LogoSvg";
import { TextB1, TextH1, TextInfo2 } from "@/src/presentation/components/common/Text/StyledText";
import TextInput from "@/src/presentation/components/common/Text/TextInput";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme, View } from "tamagui";

export default function SignIn() {
  const theme = useTheme();
  const { t } = useTranslation("signIn");

  const [state, dispatch] = useSignInPageReducer();
  const { login, password, isPasswordObscure, hasError, isFilled, isEmpty } = state;

  const loginWithEmailCredentials = useSignInWithEmailCredentials;
  const handleSignIn = async () => {
    try {
      const authSession = await loginWithEmailCredentials(login, password);
      if (authSession.success) {
        dispatch({ type: SignInActionType.SIGN_IN_SUCCESS });
        router.replace("/(home)");
      } else {
        dispatch({ type: SignInActionType.SIGN_IN_FAILURE });
      }
    } catch (error) {
      console.error("Sign in error:", error);
      dispatch({ type: SignInActionType.SIGN_IN_FAILURE });
    }
  };

  return (
    <View flex={1} backgroundColor={theme.background.get()}>
      <SafeAreaView>
        <View flexDirection="column" padding={24} justifyContent="space-between" height={"100%"}>
          <View flexDirection="column">
            <View flexDirection="row" justifyContent="flex-end">
              <LogoSvg />
            </View>
            <Header isEmpty={isEmpty} hasError={hasError} />
            <TextInput
              value={login}
              label={t("login")}
              textContentType="none"
              onChange={(value) => {
                dispatch({ type: SignInActionType.SET_LOGIN, login: value });
              }}
            />
            <View height={16} />
            <TextInput
              value={password}
              label={t("password")}
              textContentType="password"
              onChange={(value) => {
                dispatch({ type: SignInActionType.SET_PASSWORD, password: value });
              }}
              isObscure={isPasswordObscure}
              onObscureChange={() => {
                dispatch({ type: SignInActionType.TOGGLE_PASSWORD_VISIBILITY });
              }}
            />
          </View>
          <PrimaryButton label={t("logIn")} onPress={isFilled ? handleSignIn : undefined} />
        </View>
      </SafeAreaView>
    </View>
  );
}

function Header({ isEmpty, hasError }: { isEmpty: boolean; hasError: boolean }) {
  const { t } = useTranslation("signIn");
  const theme = useTheme();

  if (isEmpty) {
    return (
      <View flexDirection="column">
        <View height={32} />
        <TextH1>{t("hi")}</TextH1>
        <View height={8} />
        <TextB1>{t("start")}</TextB1>
        <View height={32} />
      </View>
    );
  }

  return (
    <View flexDirection="column" marginHorizontal={-24}>
      <View height={24} />
      {hasError ? (
        <View height={32} backgroundColor={theme.error.get()} justifyContent="center">
          <TextInfo2 textAlign="center" color={theme.white.get()}>
            {t("errorMessage")}
          </TextInfo2>
        </View>
      ) : (
        <View height={32} />
      )}
      <View height={32} />
    </View>
  );
}
