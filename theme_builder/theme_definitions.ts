import { createThemeBuilder } from "@tamagui/theme-builder";

const colorNames = [
  "background",
  "secondaryBackground",
  "ratingsBackground",
  "divider",
  "typo",
  "tag",
  "buttonInactive",
  "buttonText",
  "inactiveLink",
  "activeLink",
  "primaryColor",
  "error",
  "white",
  "secondaryElements",
  "tertiary",
  "movieActorOverlay",
  "backgroundBlur",
];

const colorDefinitions: Record<(typeof colorNames)[number], { light: string; dark: string }> = {
  background: { light: "#FFFFFF", dark: "#27272E" },
  secondaryBackground: { light: "#F2F3F7", dark: "#3D3D43" },
  ratingsBackground: { light: "#FFFFFF", dark: "#3D3D43" },
  divider: { light: "#D4D4D5", dark: "#3D3D43" },
  typo: { light: "#27272E", dark: "#FFFFFF" },
  tag: { light: "#F2F3F7CC", dark: "#3D3D43CC" },
  buttonInactive: { light: "#FFD1B3", dark: "#3D3D43" },
  buttonText: { light: "#FFFFFF", dark: "#525258" },
  inactiveLink: { light: "#FFC199", dark: "#68686D" },
  activeLink: { light: "#FF6500", dark: "#FFFFFF" },
  primaryColor: { light: "#FF6500", dark: "#FF6500" },
  error: { light: "#EF404A", dark: "#EF404A" },
  white: { light: "#FFFFFF", dark: "#FFFFFF" },
  secondaryElements: { light: "#939396", dark: "#939396" },
  tertiary: { light: "#68686D", dark: "#68686D" },
  movieActorOverlay: { light: "#3D3D4333", dark: "#3D3D4333" },
  backgroundBlur: { light: "#27272ECC", dark: "#27272ECC" },
};

const palettes = {
  light: colorNames.map((name) => colorDefinitions[name].light),
  dark: colorNames.map((name) => colorDefinitions[name].dark),
};

const baseTemplate = Object.fromEntries(colorNames.map((name, index) => [name, index]));

const templates = {
  light_base: baseTemplate,
  dark_base: baseTemplate,
};

export const themes = createThemeBuilder()
  .addPalettes(palettes)
  .addTemplates(templates)
  .addThemes({
    light: {
      template: "base",
      palette: "light",
    },
    dark: {
      template: "base",
      palette: "dark",
    },
  })
  .build();
