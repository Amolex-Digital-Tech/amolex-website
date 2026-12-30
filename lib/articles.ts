// Article bodies. Add a slug here when its full text is ready;
// posts without a body show "Coming soon" on the blog page.
export const articleSlugs = ["4-step-marketing-framework", "choose-digital-marketing-company-ethiopia", "brand-awareness-lead-generation"] as const;

export const hasArticle = (slug: string) => (articleSlugs as readonly string[]).includes(slug);
