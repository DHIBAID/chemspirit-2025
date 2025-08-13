export const colors = {
  lightShades: "#f8f8f8",
  lightAccent: "#35aea5",
  mainBrand: "#85BD58",
  darkAccent: "#198cc4",
  darkShades: "#211e35",
} as const;

// Alternative export for easier destructuring
export const { lightShades, lightAccent, mainBrand, darkAccent, darkShades } =
  colors;

export default colors;
