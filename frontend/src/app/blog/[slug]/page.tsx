import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BLOG_POSTS, BLOG_POSTS_ARRAY } from '@/data/blogPosts';
import { clampTitle, clampDescription } from '@/lib/seo-metadata';
import BlogPostClient from '@/pages_temp/BlogPost.jsx';

const BlogPostView = BlogPostClient as React.ComponentType<{ initialPost?: any }>;

export const dynamicParams = true;
export const revalidate = 86400;

export async function generateStaticParams() {
  return [];
}

function extractFaqs(raw: string): Array<{ question: string; answer: string }> {
  if (!raw) return [];
  const text = raw.replace(/\\n/g, '\n');
  const faqs: Array<{ question: string; answer: string }> = [];
  const regex = /###\s*Q:\s*(.+?)\n\*\*Expert Resolution:\*\*\s*([\s\S]+?)(?=\n###\s*Q:|\n---\s*|$)/g;
  let match;
  while ((match = regex.exec(text)) !== null) {
    faqs.push({
      question: match[1].trim(),
      answer: match[2].trim().replace(/\n+/g, ' '),
    });
  }
  return faqs;
}

function extractHowTo(raw: string, title: string): { name: string; steps: Array<{ name: string; text: string }> } | null {
  if (!raw) return null;
  const text = raw.replace(/\\n/g, '\n');
  const stepRegex = /^\s*([0-9]+)\.\s*\*\*([^*]+)\*\*[:\s]*([^\n]+)/gm;
  const steps: Array<{ name: string; text: string }> = [];
  let match;
  while ((match = stepRegex.exec(text)) !== null) {
    steps.push({
      name: match[2].trim(),
      text: match[3].trim(),
    });
  }
  if (steps.length >= 3) {
    return {
      name: title,
      steps,
    };
  }
  return null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS[slug];

  if (!post) {
    return {
      title: 'Guide Not Found',
    };
  }

  const rawTitle = (post as any).meta_title || post.title;
  const rawDesc = (post as any).meta_description || post.excerpt;

  const vernacularKeywords = [
    ...post.tags,
    "power weeder repair guide",
    "कृषि यंत्र रिपेयर",
    "पावर वीडर समस्या समाधान",
    "शेती अवजारे दुरुस्ती",
    "KrishiGears service hub",
    "krishi yantra troubleshooting"
  ];

  const metaTitle = clampTitle(rawTitle, 44);
  const metaDescription = clampDescription(rawDesc, 155);

  return {
    title: metaTitle,
    description: metaDescription,
    keywords: vernacularKeywords,
    alternates: {
      canonical: `https://krishigears.com/blog/${slug}`,
    },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: `https://krishigears.com/blog/${slug}`,
      siteName: 'KrishiGears',
      images: [
        {
          url: post.cover_image,
          width: 1200,
          height: 675,
          alt: post.title,
        },
      ],
      type: 'article',
      publishedTime: post.created_at,
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle,
      description: metaDescription,
      images: [post.cover_image],
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = BLOG_POSTS[slug];

  if (!post) {
    notFound();
  }

  const faqs = extractFaqs(post.content);
  const howTo = extractHowTo(post.content, post.title);

  const jsonLdGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        '@id': `https://krishigears.com/blog/${slug}#article`,
        headline: post.title,
        description: post.excerpt,
        image: [post.cover_image],
        datePublished: post.created_at,
        dateModified: post.created_at,
        inLanguage: ["en-IN", "hi-IN", "mr-IN"],
        author: {
          '@type': 'Organization',
          name: 'KrishiGears Engineering Desk',
          url: 'https://krishigears.com',
        },
        publisher: {
          '@type': 'Organization',
          '@id': 'https://krishigears.com/#organization',
          name: 'KrishiGears',
          url: 'https://krishigears.com',
          logo: {
            '@type': 'ImageObject',
            url: 'https://krishigears.com/logo512.png',
          },
        },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', 'article p:first-of-type', 'article h2'],
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `https://krishigears.com/blog/${slug}`,
        },
        keywords: [...post.tags, "कृषि यंत्र रिपेयर", "पावर वीडर समस्या"].join(', '),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `https://krishigears.com/blog/${slug}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://krishigears.com',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Field Service Guides',
            item: 'https://krishigears.com/blog',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: post.title,
            item: `https://krishigears.com/blog/${slug}`,
          },
        ],
      },
      ...(faqs.length > 0
        ? [
            {
              '@type': 'FAQPage',
              '@id': `https://krishigears.com/blog/${slug}#faq`,
              mainEntity: faqs.map((f) => ({
                '@type': 'Question',
                name: f.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: f.answer,
                },
              })),
            },
          ]
        : []),
      ...(howTo
        ? [
            {
              '@type': 'HowTo',
              '@id': `https://krishigears.com/blog/${slug}#howto`,
              name: howTo.name,
              description: post.excerpt,
              step: howTo.steps.map((s, idx) => ({
                '@type': 'HowToStep',
                position: idx + 1,
                name: s.name,
                itemListElement: [
                  {
                    '@type': 'HowToDirection',
                    text: s.text,
                  },
                ],
              })),
            },
          ]
        : []),
    ],
  };

  const AUDIO_GUIDE_MAP: Record<string, { title: string; tracks: Array<{ label: string; lang: string; src: string; duration: string }> }> = {
    weeder: {
      title: 'Listen: Petrol vs Diesel Power Weeder Buyer Guide',
      tracks: [
        { label: 'Hindi', lang: 'hi', src: '/audio/guide_weeder_petrol_vs_diesel_hi.mp3', duration: 'PT67S' },
        { label: 'Marathi', lang: 'mr', src: '/audio/guide_weeder_petrol_vs_diesel_mr.mp3', duration: 'PT47S' },
        { label: 'English', lang: 'en', src: '/audio/guide_weeder_petrol_vs_diesel_en.mp3', duration: 'PT63S' },
      ],
    },
    dehydrator: {
      title: 'Listen: Commercial Food Dehydrator Business Guide',
      tracks: [
        { label: 'Hindi', lang: 'hi', src: '/audio/guide_dehydrator_business_hi.mp3', duration: 'PT63S' },
        { label: 'Marathi', lang: 'mr', src: '/audio/guide_dehydrator_business_mr.mp3', duration: 'PT40S' },
        { label: 'English', lang: 'en', src: '/audio/guide_dehydrator_business_en.mp3', duration: 'PT57S' },
      ],
    },
    checklist: {
      title: 'Listen: 5-Point Safe Online Machinery Buying Checklist',
      tracks: [
        { label: 'Hindi', lang: 'hi', src: '/audio/guide_pre_dispatch_checklist_hi.mp3', duration: 'PT43S' },
        { label: 'Marathi', lang: 'mr', src: '/audio/guide_pre_dispatch_checklist_mr.mp3', duration: 'PT30S' },
        { label: 'English', lang: 'en', src: '/audio/guide_pre_dispatch_checklist_en.mp3', duration: 'PT35S' },
      ],
    },
  };

  const audioKey =
    slug.includes('dehydrator') ? 'dehydrator'
    : (slug.includes('rear-rotary') || slug.includes('back-rotary')) ? 'weeder'
    : (slug.includes('trencher') || slug.includes('earthing-bore-auger') || slug.includes('power-reaper') || slug.includes('dealership')) ? 'checklist'
    : null;
  const audioGuide = audioKey ? AUDIO_GUIDE_MAP[audioKey] : null;

  const audioJsonLd = audioGuide
    ? audioGuide.tracks.map((t) => ({
        '@type': 'AudioObject',
        name: `${audioGuide.title} (${t.label})`,
        contentUrl: `https://krishigears.com${t.src}`,
        encodingFormat: 'audio/mpeg',
        inLanguage: t.lang,
        duration: t.duration,
        uploadDate: '2026-12-30T00:00:00+05:30',
        publisher: { '@id': 'https://krishigears.com/#organization' },
      }))
    : [];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            ...jsonLdGraph,
            '@graph': [...jsonLdGraph['@graph'], ...audioJsonLd],
          }),
        }}
      />
      {audioGuide && (
        <section
          aria-label="Audio buyer guide"
          className="mx-auto max-w-4xl px-4 pt-6"
        >
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-slate-900">
                {audioGuide.title}
              </h2>
              <span className="rounded-full border border-green-200 bg-green-50 px-2.5 py-0.5 text-xs font-semibold text-green-800">
                HI · MR · EN
              </span>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {audioGuide.tracks.map((t) => (
                <div
                  key={t.src}
                  className="rounded-xl border border-slate-200 bg-white p-3"
                >
                  <div className="mb-1.5 text-xs font-semibold text-slate-700">
                    {t.label} Audio Guide
                  </div>
                  <audio
                    controls
                    preload="none"
                    src={t.src}
                    className="h-9 w-full"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      <BlogPostView initialPost={post} />
    </>
  );
}
