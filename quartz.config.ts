import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

// Define Color Palettes
const colorPalettes = {
  original: {
    lightMode: {
      light: "#ffffff",
      lightgray: "#e5e5e5",
      gray: "#b8b8b8",
      darkgray: "#4e4e4e",
      dark: "#2b2b2b",
      secondary: "#284b63",
      tertiary: "#84a59d",
      highlight: "rgba(143, 159, 169, 0.15)",
      textHighlight: "#fff23688",
    },
    darkMode: {
      light: "rgb(3,6,32)",
      lightgray: "#393639",
      gray: "#646464",
      darkgray: "#d4d4d4",
      dark: "#ebebec",
      secondary: "#7b97aa",
      tertiary: "#84a59d",
      highlight: "rgba(143, 159, 169, 0.15)",
      textHighlight: "#b3aa0288",
    },
  },
  monochrome: {
    lightMode: {
      light: "#F8F8F8",
      lightgray: "#3697a7",
      gray: "rgb(206, 205, 195)",
      darkgray: "rgb(16, 15, 15)",
      dark: "rgb(16, 15, 15)",
      secondary: "#808080",
      tertiary: "#3697a7",
      highlight: "rgba(128, 128, 128, 0.1)",
      textHighlight: "#EBEBEB",
      sidecolor: "#EBEBEB",
      sideborder: "#C7C7C7"
    },
    darkMode: {
      light: "rgb(3,6,32)", //gfgfg
      lightgray: "#205f6e", //fgfg
      gray: "#3c3c3c",
      darkgray: "#d1d5db", //fggfg
      dark: "#e0e0e0",
      secondary: "#9e9e9e",
      tertiary: "#205f6e",
      highlight: "rgba(158, 158, 158, 0.15)",
      textHighlight: "#020313",
      sidecolor: "#020313",
      sideborder: "#020313"
    },
  },
  devDark: { // A more developer-focused dark theme, similar to common IDE themes
    lightMode: { // Keeping a light mode variant for consistency, though less "dev-dark"
      light: "rgb(16,16,16)",
      lightgray: "rgb(40,40,40)",
      gray: "rgb(109,40,217)",
      darkgray: "rgb(119,182,234)",
      dark: "rgb(251,189,35)",
      secondary: "rgb(248,114,114)", // Dark blue
      tertiary: "#00695c", // Dark teal
      highlight: "rgba(13, 71, 161, 0.1)",
      textHighlight: "#fff17688", // Light yellow
    },
    darkMode: {
      light: "#1e1e1e", // Common dark bg
      lightgray: "#2c2c2c", // Slightly lighter dark
      gray: "#424242", // Medium dark
      darkgray: "#bdbdbd", // Light gray for text
      dark: "#e0e0e0", // Lighter gray for main text
      secondary: "#bb86fc", // Purple accent (Material Design Dark)
      tertiary: "#03dac6", // Teal accent (Material Design Dark)
      highlight: "rgba(187, 134, 252, 0.15)", // Purple highlight
      textHighlight: "#fce86b88", // Yellow text highlight
    },
  },
  cristal: { // A more developer-focused dark theme, similar to common IDE themes
    lightMode: {
          light: "#F8F8F8",
          lightgray: "rgb(242, 240, 229)",
          gray: "rgb(206, 205, 195)",
          darkgray: "rgb(16, 15, 15)",
          dark: "rgb(16, 15, 15)",
          secondary: "rgb(139, 126, 200)",
          tertiary: "rgb(94, 64, 157)",
          highlight: "rgba(94, 64, 157, 0.15)",
          textHighlight: "rgba(94, 64, 157, 0.15)",
        },
        darkMode: {
          light: "rgb(16, 15, 15)",
          lightgray: "rgb(40, 39, 38)",
          gray: "#9f9898",
          darkgray: "rgb(214, 211, 203)",
          dark: "rgb(206, 205, 195)",
          secondary: "#a68adf",
          tertiary: "#846aff",
          highlight: "rgba(139, 126, 200, 0.15)",
          textHighlight: "rgba(139, 126, 200, 0.15)",
    },
  },
}

// Select your desired palette here
// Available palettes: original, coolBlues, warmEarth, forestGreen, royalPurple, oceanicTeal, monochrome, vintageCream, devDark, oceanVibes, halloween, neon, sunset, persianAzure, sakuraDreams, cyberpunkCity, autumnGrove
// type PaletteName = keyof typeof colorPalettes; // This line might cause issues with older TS
const currentPaletteName: keyof typeof colorPalettes = "monochrome"

const selectedPalette = colorPalettes[currentPaletteName]

/**
 * Quartz 4 Configuration
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "hasinnon",
    pageTitleSuffix: "بلاگ",
    enableSPA: true,
    enablePopovers: true,
    analytics: {
      provider: "plausible",
    },
    locale: "fa-IR",
    baseUrl: "hasinnon.ir",
    ignorePatterns: ["private", "templates", ".obsidian"],
    defaultDateType: "created",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      typography: {
        header: "Vazirmatn",
        body: "Vazirmatn",
        code: "IBM Plex Mono",
      },
      colors: selectedPalette,
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
      // Comment out CustomOgImages to speed up build time
      Plugin.CustomOgImages(),
    ],
  },
}

export default config
