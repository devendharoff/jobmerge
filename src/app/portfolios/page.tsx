import type { Metadata } from 'next';
import Link from 'next/link';
import FeatureSeoPage from '@/components/seo/FeatureSeoPage';
import PortfolioSubpageShowcase from '@/components/showcase/PortfolioSubpageShowcase';
import { PORTFOLIO_TEMPLATES } from '@/data/portfoliosData';
import { SITE_NAME, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Developer & Designer Portfolio Library — Free & Pro Templates',
  description:
    'Browse JobMerge Portfolio Library: ready-to-preview, responsive portfolio websites for software developers, UI/UX designers, 3D creators, video editors, writers, and analysts.',
  keywords: [
    'portfolio library',
    'developer portfolio templates',
    'designer portfolio website',
    'job search portfolio',
    'Next.js portfolio templates',
    'student portfolio templates',
    'jobmerge portfolios',
  ],
  alternates: { canonical: `${SITE_URL}/portfolios` },
  openGraph: {
    title: 'Curated Portfolio Library | JobMerge',
    description: 'Stand out in your job search with interactive, production-ready portfolio templates on JobMerge.',
    url: `${SITE_URL}/portfolios`,
    siteName: SITE_NAME,
  },
};

export default function PortfoliosSeoPage() {
  return (
    <FeatureSeoPage
      slug="/portfolios"
      badge="Portfolio Library"
      title="Curated Portfolio Library Built to Win Interviews"
      subtitle="Explore JobMerge's library of interactive, high-converting portfolio websites for engineers, designers, creators, and consultants—ready to preview and customize for your job search."
      ctaLabel="Browse Portfolio Library"
      ctaHref="/?tab=Portfolios"
      highlights={[
        {
          title: 'Role-Specific Templates',
          description: 'Templates tailored for Full-Stack Developers, UI/UX Designers, 3D & Motion Artists, Writers, and Consultants.',
        },
        {
          title: 'Live Interactive Previews',
          description: 'Inspect every portfolio template live in your browser before customizing or deploying your own.',
        },
        {
          title: 'Recruiter-Ready Structure',
          description: 'Built-in case study sections, project showcases, tech stack badges, and clear contact CTAs.',
        },
      ]}
      faqs={[
        {
          question: 'Why do I need a portfolio for my job search?',
          answer: 'A live portfolio lets recruiters and hiring managers verify your projects, design sense, and shipped work in seconds—boosting callback rates alongside your resume.',
        },
        {
          question: 'Can I preview every template in the JobMerge Portfolio Library?',
          answer: 'Yes. Every template below includes a live interactive preview route so you can test animations, layout, and responsiveness.',
        },
      ]}
    >
      <PortfolioSubpageShowcase />
      <section aria-label="Portfolio Templates Directory" className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              All Portfolio Templates ({PORTFOLIO_TEMPLATES.length})
            </h2>
            <p className="text-sm text-slate-600">
              Click any template to open its live interactive preview.
            </p>
          </div>
          <Link href="/?tab=Portfolios" className="text-sm font-semibold text-indigo-600 hover:underline">
            Open in Studio &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PORTFOLIO_TEMPLATES.map((template) => (
            <Link
              key={template.id}
              href={`/preview/${template.slug}`}
              className="group bg-white rounded-2xl border border-slate-200 p-5 space-y-2.5 hover:border-indigo-300 hover:shadow-md transition-all"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                  {template.roleCategory || template.category}
                </span>
                <span className="text-xs font-semibold text-indigo-600 group-hover:translate-x-0.5 transition-transform">
                  Preview &rarr;
                </span>
              </div>
              <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                {template.name}
              </h3>
              <p className="text-xs text-slate-500 font-medium">{template.role}</p>
              <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                {template.description}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </FeatureSeoPage>
  );
}
