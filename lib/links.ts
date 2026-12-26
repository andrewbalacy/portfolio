/** Link attributes with an accessible name. Everything except email opens in a new tab, and its name says so. */
export function linkProps(href: string, name: string) {
  if (href.startsWith("mailto:")) return { href, "aria-label": name };

  return {
    href,
    target: "_blank",
    rel: "noopener noreferrer",
    "aria-label": `${name}, opens in a new tab`,
  };
}
