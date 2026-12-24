import { servicePages } from "./data/service-pages";
import { industryPages } from "./data/industry-pages";
import { solutionPages } from "./data/solution-pages";
import { savingsCalculator } from "./data/savings-calculator";
import { privacy } from "./data/privacy";

const contentPages = [...servicePages, ...solutionPages, ...industryPages];

export const routePaths = ["/", ...contentPages.map((page) => page.path), savingsCalculator.path, privacy.path];

export const normalizePath = (pathname) => pathname.replace(/\/+$/, "") || "/";

// Unknown paths never reach the app in production: the host answers 404
// because only the prerendered files exist.
export function resolveRoute(pathname) {
  const path = normalizePath(pathname);
  return {
    page: contentPages.find((page) => page.path === path) ?? null,
    isPrivacy: path === privacy.path,
    isCalculator: path === savingsCalculator.path,
  };
}
