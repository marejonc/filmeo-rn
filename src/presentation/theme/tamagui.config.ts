/* eslint-disable @typescript-eslint/no-empty-object-type */
import { createFont, createTamagui, createTokens } from "tamagui";
import { themes } from "./theme-output";

const size = { true: 0, h1: 44, h4: 20, b1: 18, b4: 16, b7: 14, b8: 14, info: 12, info2: 12 };
const lineHeight = {
  true: 0,
  h1: 56,
  h4: 32,
  b1: 32,
  b4: 32,
  b7: 24,
  b8: 24,
  info: 16,
  info2: 16,
};

const montserratMediumFont = createFont({
  family: "Montserrat-Medium",
  size: size,
  lineHeight: lineHeight,
});

const montserratSemiBoldFont = createFont({
  family: "Montserrat-SemiBold",
  size: size,
  lineHeight: lineHeight,
});

const tokens = createTokens({
  size: size,
  color: { typo: "#000" },
  space: size,
  radius: size,
  zIndex: size,
});

const config = createTamagui({
  tokens: tokens,
  themes: themes,
  fonts: {
    normalMedium: montserratMediumFont,
    normalSemiBold: montserratSemiBoldFont,
  },
  media: {},
  settings: {
    disableSSR: true,
  },
});

type AppConfig = typeof config;

declare module "tamagui" {
  interface TamaguiCustomConfig extends AppConfig {}
}
export default config;
