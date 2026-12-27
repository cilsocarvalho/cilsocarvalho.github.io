/** Path to a file in public/, whatever base the site is built with. */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;
export const diagram = (slug: string) => asset(`architecture/${slug}.svg?v=2026-12b`);
