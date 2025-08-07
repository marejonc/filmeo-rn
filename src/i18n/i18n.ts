import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import homeEN from "../../locales/en/home.json";
import signInEN from "../../locales/en/sign-in.json";

const defaultLang = "en";
export const defaultNS = "signIn";

export const resources = {
  en: {
    signIn: signInEN,
    home: homeEN,
  },
};

// eslint-disable-next-line import/no-named-as-default-member
i18n.use(initReactI18next).init({
  fallbackLng: defaultLang,
  compatibilityJSON: "v4",
  ns: ["signIn"],
  keySeparator: ".",
  defaultNS,
  resources,
});

export default i18n;
