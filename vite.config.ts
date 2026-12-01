import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {SEO_LANDING_PAGES} from './src/data/seoPagesData';

const CANONICAL_ORIGIN = 'https://sonyengineers.com';

interface StaticSeoRoute {
  routePath: string;
  title: string;
  description: string;
  jsonLd?: Record<string, unknown>;
}

function escapeAttr(val: string): string {
  return val
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildStaticRoutes(): StaticSeoRoute[] {
  const routes: StaticSeoRoute[] = [
    {
      routePath: '/about-us/',
      title: 'About Sony Engineers | Conveyor Roller Manufacturer Since 2000',
      description:
        'Learn about Sony Engineers, an established industrial conveyor roller, idler, pulley and material handling equipment manufacturer in Anand, Gujarat, India.',
    },
    {
      routePath: '/products/',
      title: 'Conveyor Rollers, Idlers, Frames & Pulleys Manufacturer in India | Sony Engineers',
      description:
        'Explore MS conveyor rollers, impact rollers, carrying frames, self-aligning idlers, head & tail pulleys, industrial gears and conveyor spare parts from Sony Engineers.',
    },
    {
      routePath: '/why-choose-us/',
      title: 'Why Choose Sony Engineers | Industrial Conveyor Components Manufacturer',
      description:
        'Over 25 years of industrial conveyor roller, idler, frame and pulley manufacturing expertise in Gujarat, India. Built on quality and dependable engineering since 2000.',
    },
    {
      routePath: '/knowledge-centre/',
      title: 'Conveyor Roller Technical Knowledge Centre & Selection Guides | Sony Engineers',
      description:
        'Technical guides on conveyor roller size charts, idler dimensions, load capacity, bearing selection, MS vs HDPE rollers, and maintenance for industrial conveyors.',
    },
    {
      routePath: '/gallery/',
      title: 'Sony Engineers – Conveyor Manufacturing Facility & Product Gallery',
      description:
        'View our manufacturing facility in GIDC, V.U. Nagar, Anand, Gujarat along with our conveyor rollers, idler frames, pulleys, gears and laser fabrication work.',
    },
    {
      routePath: '/inquiry/',
      title: 'Request Conveyor Roller & Pulley Quotation | Sony Engineers India & Export',
      description:
        'Submit your conveyor roller, idler, frame, pulley, gearbox or spare parts specifications and drawings to receive a prompt quotation from Sony Engineers.',
    },
    {
      routePath: '/contact-us/',
      title: 'Contact Sony Engineers | Conveyor Roller Manufacturer in Anand, Gujarat',
      description:
        'Contact Sony Engineers at GIDC, V.U. Nagar, Anand, Gujarat (+91 94264 06311) for MS conveyor rollers, idlers, frames and pulleys across India, Middle East, Africa and global markets.',
    },
    {
      routePath: '/locations/india/',
      title: 'Conveyor Roller Manufacturer in India | Sony Engineers',
      description:
        'Sony Engineers manufactures and supplies industrial conveyor rollers, idlers, frames and pulleys across India from Anand, Gujarat. Request a quotation.',
    },
    {
      routePath: '/locations/uae/',
      title: 'Conveyor Roller & Idler Supplier in UAE | Sony Engineers',
      description:
        'Direct Indian manufacturer exporting MS conveyor rollers, impact idlers, frames and pulleys to Abu Dhabi, Dubai, Sharjah, Fujairah and all 7 UAE Emirates.',
    },
    {
      routePath: '/locations/oman/',
      title: 'Conveyor Roller & Idler Supplier in Oman | Sony Engineers',
      description:
        'Leading manufacturer & exporter of MS conveyor rollers, impact idlers, carrying frames and pulleys for Muscat, Sohar, Salalah and Duqm industries in Oman.',
    },
    {
      routePath: '/locations/saudi-arabia/',
      title: 'Conveyor Roller & Idler Supplier in Saudi Arabia | Sony Engineers',
      description:
        'Export-grade MS conveyor rollers, impact idlers, frames and pulleys supplied from India to mining, cement and quarry projects across Saudi Arabia.',
    },
    {
      routePath: '/oman/',
      title: 'Conveyor Roller & Idler Supplier in Oman & Middle East | Sony Engineers',
      description:
        'Leading manufacturer & exporter of MS conveyor rollers, impact idlers, carrying frames, head & tail pulleys, gears and spares for Oman & Middle East industries.',
    },
    {
      routePath: '/uae/',
      title: 'Conveyor Roller & Idler Exporter to UAE | Sony Engineers',
      description:
        'Direct Indian exporter of MS conveyor rollers, impact idlers, frames, pulleys and crusher spares across all 7 UAE Emirates. Request FOB/CIF export quote.',
    },
    {
      routePath: '/qatar/',
      title: 'Conveyor Roller & Idler Exporter to Qatar | Sony Engineers',
      description:
        'Direct Indian manufacturer exporting MS conveyor rollers, impact idlers, frames and pulleys to aggregate, cement and port projects in Qatar.',
    },
    {
      routePath: '/saudi-arabia/',
      title: 'Conveyor Roller & Idler Exporter to Saudi Arabia | Sony Engineers',
      description:
        'Heavy-duty MS conveyor rollers, impact idlers, frames and pulleys exported from India to Saudi Arabia mining, cement and quarry projects.',
    },
    {
      routePath: '/south-africa/',
      title: 'Conveyor Roller & Idler Exporter to South Africa | Sony Engineers',
      description:
        'Heavy-duty mining & cement conveyor rollers, impact idlers and pulleys exported from India to South Africa.',
    },
  ];

  for (const page of SEO_LANDING_PAGES) {
    const canonical = `${CANONICAL_ORIGIN}${page.path}`;
    const breadcrumb = {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${CANONICAL_ORIGIN}/` },
        ...(page.kind === 'product'
          ? [{ '@type': 'ListItem', position: 2, name: 'Products', item: `${CANONICAL_ORIGIN}/products/` }]
          : [{ '@type': 'ListItem', position: 2, name: 'Industries', item: `${CANONICAL_ORIGIN}/` }]),
        { '@type': 'ListItem', position: 3, name: page.breadcrumbLabel, item: canonical },
      ],
    };

    const primaryNode = {
      '@type': 'Service',
      name: page.kind === 'product' ? `${page.breadcrumbLabel} Manufacturing` : page.h1,
      serviceType:
        page.kind === 'product'
          ? 'Industrial Conveyor Component Manufacturing'
          : 'Industrial Material Handling Solutions',
      description: page.metaDescription,
      image: `${CANONICAL_ORIGIN}${page.heroImage}`,
      provider: {
        '@type': 'Organization',
        name: 'Sony Engineers',
        url: `${CANONICAL_ORIGIN}/`,
      },
      areaServed: 'India & International Markets',
      url: canonical,
    };

    routes.push({
      routePath: page.path,
      title: page.seoTitle,
      description: page.metaDescription,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          primaryNode,
          breadcrumb,
          {
            '@type': 'FAQPage',
            mainEntity: page.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: { '@type': 'Answer', text: faq.answer },
            })),
          },
        ],
      },
    });
  }

  return routes;
}

function injectRouteSeoIntoHtml(baseHtml: string, route: StaticSeoRoute): string {
  const canonicalUrl = `${CANONICAL_ORIGIN}${route.routePath}`;
  const safeTitle = escapeAttr(route.title);
  const safeDesc = escapeAttr(route.description);

  let html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:description" content="${safeDesc}" />`
    );

  if (route.jsonLd) {
    const ldTag = `    <script type="application/ld+json">${JSON.stringify(route.jsonLd)}</script>\n  </head>`;
    html = html.replace('</head>', ldTag);
  }

  return html;
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ and writes per-route static HTML entry points with unique SEO metadata & schema
      {
        name: 'copy-unbundled-src-assets-and-static-seo-pages',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          const baseIndexPath = path.resolve(distDir, 'index.html');
          if (fs.existsSync(baseIndexPath)) {
            const baseHtml = fs.readFileSync(baseIndexPath, 'utf8');
            for (const route of buildStaticRoutes()) {
              const cleanRel = route.routePath.replace(/^\/+|\/+$/g, '');
              if (!cleanRel) continue;
              const targetDir = path.resolve(distDir, cleanRel);
              fs.mkdirSync(targetDir, {recursive: true});
              fs.writeFileSync(
                path.resolve(targetDir, 'index.html'),
                injectRouteSeoIntoHtml(baseHtml, route),
                'utf8'
              );
            }
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
