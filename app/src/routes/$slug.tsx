import { createFileRoute, notFound, redirect } from "@tanstack/react-router";

import { getArticle } from "@/lib/api/content.functions";

/** Kurzadresse /<slug> leitet dauerhaft auf die kanonische Adresse /artikel/<slug> um. */
export const Route = createFileRoute("/$slug")({
  loader: async ({ params }) => {
    const data = await getArticle({ data: { slug: params.slug } });
    if (!data) throw notFound();
    throw redirect({ to: "/artikel/$slug", params: { slug: params.slug }, statusCode: 301 });
  },
});
