import { BlogCard, hasCover } from "@/components/blogs/BlogCard";
import { BlogList } from "@/components/blogs/BlogList";
import { Container } from "@/components/common/Container";
import { Heading } from "@/components/common/Heading";
import { Reveal } from "@/components/common/Reveal";
import { SubHeading } from "@/components/common/SubHeading";
import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/config/meta";
import { getBlogs } from "@/lib/blog";
import { pageMetadata } from "@/lib/stats/seo";

export const metadata = pageMetadata({
    path: "/blog",
    title: `Blog | ${siteConfig.name}`,
    description:
        "Notes on building software, training models and debugging both.",
});

export default async function BlogPage() {
    const posts = await getBlogs();
    const rows = await Promise.all(
        posts.map(async (post) => {
            const labels = new Map<string, string>();
            for (const tag of post.tags) {
                const key = tag.toLowerCase();
                if (!labels.has(key)) labels.set(key, tag);
            }
            const tags = [...labels.values()];
            return {
                slug: post.slug,
                tags,
                cover:
                    post.image && (await hasCover(post.image))
                        ? post.image
                        : null,
                card: <BlogCard blog={{ ...post, tags }} indexPage />,
            };
        })
    );
    return (
        <main>
            <Container className="mt-5 px-4 md:px-6 lg:px-0">
                <Reveal>
                    <Heading as="h1">Blog</Heading>
                    <SubHeading>{metadata.description}</SubHeading>
                    <Separator className="mt-10 mb-5" />
                </Reveal>
                {rows.length ? (
                    <BlogList rows={rows} />
                ) : (
                    <p className="text-muted-foreground py-12 text-center text-sm">
                        No articles published yet.
                    </p>
                )}
            </Container>
        </main>
    );
}
