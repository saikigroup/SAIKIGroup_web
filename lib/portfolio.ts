// Shared validation. No credentials or privileged operations in this module.
export const PORTFOLIO_TABLE = 'saikiweb_portfolios';
export const PORTFOLIO_BUCKET = 'portfolio-html';
export const MAX_PORTFOLIO_BYTES = 20 * 1024 * 1024;
export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export function validPortfolioSlug(value: unknown): value is string {
  return typeof value === 'string' && value.length <= 100 && SLUG_PATTERN.test(value);
}
export function validPortfolioPath(slug: string, path: unknown): path is string {
  return typeof path === 'string' && path.startsWith(`${slug}/`) && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.html$/.test(path.slice(slug.length + 1));
}
export interface Portfolio {
  slug: string;
  title: string;
  client_name: string;
  filename: string;
  object_path: string;
  size_bytes: number;
  published: boolean;
  created_at: string;
  updated_at: string;
}
