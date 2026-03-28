export const generateThemeCSS = (theme: any) => {
  const vars = Object.entries(theme.colors)
    .map(([k, v]) => `--${k}: ${v};`)
    .join("\n");

  return `[data-theme="${theme.name}"] { ${vars} }`;
};