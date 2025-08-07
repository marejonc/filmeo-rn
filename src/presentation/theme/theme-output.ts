// @ts-nocheck
type Theme = {
  background: string;
  secondaryBackground: string;
  ratingsBackground: string;
  divider: string;
  typo: string;
  tag: string;
  buttonInactive: string;
  buttonText: string;
  inactiveLink: string;
  activeLink: string;
  primaryColor: string;
  error: string;
  white: string;
  secondaryElements: string;
  tertiary: string;
  movieActorOverlay: string;
  backgroundBlur: string;

}

function t(a: [number, number][]) {
  let res: Record<string,string> = {}
  for (const [ki, vi] of a) {
    res[ks[ki] as string] = colors[vi] as string
  }
  return res as Theme
}
export const colors = [
  '#FFFFFF',
  '#F2F3F7',
  '#D4D4D5',
  '#27272E',
  '#F2F3F7CC',
  '#FFD1B3',
  '#FFC199',
  '#FF6500',
  '#EF404A',
  '#939396',
  '#68686D',
  '#3D3D4333',
  '#27272ECC',
  '#3D3D43',
  '#3D3D43CC',
  '#525258',
]

const ks = [
'background',
'secondaryBackground',
'ratingsBackground',
'divider',
'typo',
'tag',
'buttonInactive',
'buttonText',
'inactiveLink',
'activeLink',
'primaryColor',
'error',
'white',
'secondaryElements',
'tertiary',
'movieActorOverlay',
'backgroundBlur']


const n1 = t([[0, 0],[1, 1],[2, 0],[3, 2],[4, 3],[5, 4],[6, 5],[7, 0],[8, 6],[9, 7],[10, 7],[11, 8],[12, 0],[13, 9],[14, 10],[15, 11],[16, 12]])
const n2 = t([[0, 3],[1, 13],[2, 13],[3, 13],[4, 0],[5, 14],[6, 13],[7, 15],[8, 10],[9, 0],[10, 7],[11, 8],[12, 0],[13, 9],[14, 10],[15, 11],[16, 12]])

type ThemeNames =
 | 'light'
 | 'dark'

export const themes: Record<ThemeNames, Theme> = {
  light: n1,
  dark: n2,
}
