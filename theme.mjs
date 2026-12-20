export const theme = {
  colors: {
    ink: "#18181B",
    body: "#3F3F46",
    muted: "#6B6B74",
    edge: "#E4E4E7",
    wash: "#F4F4F5",
    paper: "#FAFAFA",
    brand: "#2563EB",
    deep: "#1D4ED8",
    sky: "#EFF6FF",
    line: "#C2D5FF",
    danger: "#DC2626",
    error: "#B91C1C",
    rose: "#FEF2F2",
    success: "#15803D",
    mint: "#F0FDF4",
    warning: "#A16207",
    cream: "#FEFCE8",
  },
  radius: { control: "8px", compact: "6px" },
  shadow: { button: "0px 1px 3px 0px rgba(0,0,0,0.07)" },
  fontWeight: { strong: "600" },
};
export const libs = { css: "0.5.0", actions: "0.1.7", icons: "1.0.17" };
export function page(html, base = "") {
  const url = (lib, file) =>
    base
      ? base + file
      : `https://cdn.jsdelivr.net/npm/@bookklik/senangstart-${lib}@${libs[lib]}/dist/${file}`;
  const fonts = base
    ? [base + "inter.css", base + "poppins.css"]
    : [
        "https://cdn.jsdelivr.net/npm/@fontsource-variable/inter@5.3.2/index.css",
        "https://cdn.jsdelivr.net/npm/@fontsource/poppins@5.3.1/latin-600.css",
      ];
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>SenangStart example</title>
${fonts.map((x) => `<link rel="stylesheet" href="${x}">`).join("\n")}
${base ? `<link rel="stylesheet" href="${base}ui.css">` : `<script type="senangstart/config">${JSON.stringify({ theme })}</script>\n<script src="${url("css", "senangstart-css.min.js")}"></script>`}
${html.includes("ss-icon") ? `<script defer src="${url("icons", "senangstart-icon.min.js")}"></script>` : ""}
${html.includes("ss-data") ? `<script defer src="${url("actions", "senangstart-actions.min.js")}"></script>` : ""}
</head>
<body visual="font:[Inter_Variable,sans-serif] text:ink bg:white" space="p:medium">
${html}
</body>
</html>`;
}

// Keep live preview HTML unchanged; format only the copyable document.
export function copyPage(snippet) {
  const marker = '@@EXAMPLE@@';
  const shell = page(marker + (snippet.includes('ss-data') ? ' ss-data' : '') + (snippet.includes('ss-icon') ? ' ss-icon' : ''));
  return shell
    .replace(/<script type="senangstart\/config">.*?<\/script>/, () =>
      `<script type="senangstart/config">\n${JSON.stringify({ theme }, null, 2).replace(/^/gm, '  ')}\n</script>`)
    .replace(/<head>\n([^]*?)\n<\/head>/, (_, head) =>
      `  <head>\n${head.split('\n').filter(Boolean).map(line => '    ' + line).join('\n')}\n  </head>`)
    .replace(/^<body[^>]*>|^<\/body>/gm, line => '  ' + line)
    .replace(/^@@EXAMPLE@@.*$/m, () => snippet.replace(/^(.+)$/gm, '    $1'));
}
