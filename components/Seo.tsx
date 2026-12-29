import Head from 'next/head';

type SeoProps = {
  title: string;
  description: string;
  noindex?: boolean;
};

/** Per-page title, description and social tags. */
export default function Seo({ title, description, noindex }: SeoProps) {
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta name="twitter:card" content="summary" />
      {noindex && <meta name="robots" content="noindex" />}
    </Head>
  );
}
