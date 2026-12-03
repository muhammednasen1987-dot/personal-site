import { currentPath, localePath, type Locale } from "@/lib/i18n";

export function navItems(locale: Locale) {
  return [
    { href: localePath(locale, "/"), path: "/", key: "home" as const },
    { href: localePath(locale, "/products"), path: "/products", key: "products" as const },
    { href: localePath(locale, "/services"), path: "/services", key: "services" as const },
    { href: localePath(locale, "/about"), path: "/about", key: "about" as const },
    { href: localePath(locale, "/contact"), path: "/contact", key: "contact" as const },
  ];
}

export function isActivePath(pathname: string, itemPath: string): boolean {
  const activePath = currentPath(pathname);
  const targetPath = currentPath(itemPath);
  if (targetPath === "/") {
    return activePath === "/";
  }
  return activePath === targetPath || activePath.startsWith(`${targetPath}/`);
}
