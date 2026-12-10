import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getAllProjects } from '../lib/getProject';

export const prerender = true;

export const GET: APIRoute = async ({ site }) => {
	const baseUrl = (site?.toString() || 'https://marceldavidbaroi.pages.dev').replace(/\/$/, '');

	const staticRoutes = [
		'/',
		'/work',
		'/about',
		'/experience',
		'/education',
		'/skills',
		'/credentials',
		'/philosophy',
		'/archive',
		'/gallery',
	];

	const [projects, experience, education, research, archive, galleries] = await Promise.all([
		getAllProjects(),
		getCollection('experience'),
		getCollection('education'),
		getCollection('research'),
		getCollection('archive'),
		getCollection('galleries'),
	]);

	const dynamicRoutes = [
		...projects.map((p) => `/work/${p.id}`),
		...experience.map((e) => `/experience/${e.id}`),
		...education.map((e) => `/education/${e.id}`),
		...research.map((r) => `/research/${r.id}`),
		...archive.map((a) => `/archive/${a.id}`),
		...galleries.map((g) => `/gallery/${g.id}`),
	];

	const allRoutes = Array.from(new Set([...staticRoutes, ...dynamicRoutes]));
	const lastmod = new Date().toISOString().split('T')[0];

	const urls = allRoutes
		.map((route) => {
			const priority = route === '/' ? '1.0' : route === '/work' || route === '/about' ? '0.9' : '0.7';
			return `  <url>\n    <loc>${baseUrl}${route}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>${priority}</priority>\n  </url>`;
		})
		.join('\n');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
		},
	});
};
