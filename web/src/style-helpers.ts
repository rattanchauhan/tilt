import { keyframes } from "styled-components"

export enum Color {
  // Brand Colors
  green = "var(--color-green)",
  greenLight = "var(--color-green-light)",
  blue = "var(--color-blue)",
  blueLight = "var(--color-blue-light)",
  blueDark = "var(--color-blue-dark)",
  red = "var(--color-red)",
  redLight = "var(--color-red-light)",
  yellow = "var(--color-yellow)",
  yellowLight = "var(--color-yellow-light)",
  purple = "var(--color-purple)",
  white = "var(--color-white)",

  offWhite = "var(--color-off-white)",
  gray70 = "var(--color-gray70)",
  gray60 = "var(--color-gray60)",
  gray50 = "var(--color-gray50)",
  gray40 = "var(--color-gray40)",
  gray30 = "var(--color-gray30)",
  gray20 = "var(--color-gray20)",
  gray10 = "var(--color-gray10)",
  black = "var(--color-black)",

  // Legacy gray scale
  grayLightest = "var(--color-gray-lightest)",
  grayDarker = "var(--color-gray-darker)",

  text = "var(--color-text)",
}

export enum ColorAlpha {
  almostTransparent = 0.1,
  translucent = 0.3,
  almostOpaque = 0.7,
}

export function ColorRGBA(colorValue: string, alpha: number) {
  if (colorValue.startsWith("var(--")) {
    // CSS custom property — extract the name and use the -rgb variant
    const varName = colorValue.slice(4, -1) // e.g. "--color-gray-30"
    return `rgba(var(${varName}-rgb), ${alpha})`
  }
  // Legacy hex string parsing
  let r = parseInt(colorValue.slice(1, 3), 16),
    g = parseInt(colorValue.slice(3, 5), 16),
    b = parseInt(colorValue.slice(5, 7), 16)

  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

export enum Font {
  sansSerif = '"Montserrat", "Open Sans", "Helvetica", "Arial", sans-serif',
  monospace = '"Inconsolata", "Monaco", "Courier New", "Courier", monospace',
}

export enum FontSize {
  largest = "40px",
  large = "26px",
  default = "20px",
  small = "16px",
  smallest = "13px",
  smallester = "10px",
}

let unit = 32

export function SizeUnit(multiplier: number) {
  return `${unit * multiplier}px`
}

export enum Width {
  sidebarDefault = 336,
  sidebarBreakpoint = 320,
  sidebarMinimum = 32,
  smallScreen = 1500,
  statusIcon = 22,
  statusIconMarginRight = 10,
}

export const overviewItemBorderRadius = "6px"

// When adding new z-index values, check to see
// if there are conflicting values in constants.scss
export enum ZIndex {
  ApiButton = 5,
  TableStickyHeader = 999,
  SocketBar = 1000,
}

export enum AnimDuration {
  short = "0.15s",
  default = "0.3s",
  long = "0.6s",
}

export const mixinHideOnSmallScreen = `
@media screen and (max-width: ${Width.smallScreen}px) {
  display: none;
}`

export const mixinResetListStyle = `
  margin: 0;
  list-style: none;
`

export const mixinResetButtonStyle = `
  background-color: transparent;
  border: 0 none;
  padding: 0;
  margin: 0;
  font-family: inherit;
  cursor: pointer;

  // undo Material UI's Button styling
  // TODO - maybe we should be doing it like this? https://material-ui.com/customization/globals/#css
  letter-spacing: normal;
  min-width: 0px;
  text-transform: none;
  line-height: normal;
  font-size: ${FontSize.smallest};
  &:hover {
    background-color: transparent;
  }
`

export const mixinTruncateText = `
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`

export namespace Glow {
  export const white = keyframes`
    0% {
      background-color: ${ColorRGBA(Color.white, ColorAlpha.translucent)};
    }
    50% {
      background-color: ${ColorRGBA(Color.white, ColorAlpha.almostTransparent)};
    }
  `

  export const dark = keyframes`
    0% {
      background-color: ${ColorRGBA(Color.gray30, ColorAlpha.translucent)};
    }
    50% {
      background-color: ${ColorRGBA(
        Color.gray30,
        ColorAlpha.almostTransparent
      )};
    }
  `

  export const opacity = keyframes`
    0% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  `
}

export const spin = keyframes`
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
`

export const barberpole = keyframes`
100% {
  background-position: 100% 100%;
}
`
