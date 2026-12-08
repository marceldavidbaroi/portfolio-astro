import { getProjectCategory, shots, stackNames } from './work';
import type { AcademicContext } from './projectSchema';
import type { BenefitMatrixItem, ImpactMetric, ImprovementItem, ProductContext } from '../types/project';
import type { CollectionEntry } from 'astro:content';
import type { Project } from './getProject';
import type { NodeKind, ResolvedChildGroup } from './catalog';

type ProjectData = CollectionEntry<'projects'>['data'];

export type ProjectListItem = {
	slug: string;
	categories: ReturnType<typeof getProjectCategory>;
	searchString: string;
	allStack: string[];
	thumbs: string[];
	chip: string;
	title: string;
	subtitle?: string;
	description: string;
	stack: string[];
	platformType: 'desktop' | 'mobile';
	role?: string;
	timeline?: string;
	lastUpdated?: string;
	status?: string;
	ownership: 'owned' | 'contributed';
	academic?: AcademicContext;
	contributionBadge: string;
	listMetric: ImpactMetric | null;
	listMetrics: ImpactMetric[];
	nodeKind: NodeKind;
	parentSlug?: string;
	parentTitle?: string;
	moduleCount: number;
	moduleGroups: ResolvedChildGroup[];
	showInWorkGrid: boolean;
	pinned: boolean;
};

export function deriveMyImpact(data: ProjectData): ImpactMetric[] {
	const derived: ImpactMetric[] = [];

	// 1. From benefitMatrix: rows where attribution == 'personal' and measure.proof == 'measured'
	if (data.benefitMatrix) {
		for (const row of data.benefitMatrix) {
			if (row.attribution === 'personal' && row.measure && row.measure.proof === 'measured') {
				derived.push({
					label: row.measure.metric,
					value: row.measure.to || `${row.measure.from} → ${row.measure.to}`,
					detail: row.after || row.pain,
					attribution: 'personal',
				});
			}
		}
	}

	// 2. From improvements: rows where attribution == 'personal' and measure.proof == 'measured'
	if (data.improvements) {
		for (const item of data.improvements) {
			if (item.attribution === 'personal' && item.measure && item.measure.proof === 'measured') {
				derived.push({
					label: item.measure.metric || item.area,
					value: item.measure.to || `${item.measure.from} → ${item.measure.to}`,
					detail: item.userBenefit || item.after,
					attribution: 'personal',
				});
			}
		}
	}

	// If derived metrics found, use them; otherwise fallback to existing myImpact
	if (derived.length > 0) {
		return derived;
	}

	return data.myImpact ?? [];
}

function sortMetricsForList(metrics: ImpactMetric[]): ImpactMetric[] {
	const personal = metrics.filter((m) => m.attribution === 'personal');
	const rest = metrics.filter((m) => m.attribution !== 'personal');
	return [...personal, ...rest];
}

export function pickListMetric(metrics: ImpactMetric[]): ImpactMetric | null {
	if (!metrics.length) return null;
	const sorted = sortMetricsForList(metrics);
	return sorted[0] ?? null;
}

export function pickListMetrics(metrics: ImpactMetric[], max = 3): ImpactMetric[] {
	return sortMetricsForList(metrics).slice(0, max);
}

function buildSearchString(
	entry: CollectionEntry<'projects'>,
	allStack: string[]
): string {
	const d = entry.data;
	const c = d.contribution;
	return [
		d.title,
		d.subtitle,
		d.description,
		d.chip,
		d.role,
		d.timeline,
		d.status,
		d.classification,
		d.academic?.institution,
		d.academic?.institutionShort,
		d.academic?.courseCode,
		d.academic?.courseTitle,
		c?.label,
		c?.headline,
		d.product?.summary,
		...(d.stack || []),
		...allStack,
		...(c?.scope || []),
	]
		.filter(Boolean)
		.join(' ')
		.toLowerCase();
}

export type CaseChapterNav = { id: string; label: string };

export type CaseStudyView = {
	chapters: CaseChapterNav[];
	showCaseStory: boolean;
	showVpc: boolean;
	hasContributionChapter: boolean;
	hasProductChapter: boolean;
	hasProofChapter: boolean;
	hasBuildChapter: boolean;
	hasTrustChapter: boolean;
	hasAppendixChapter: boolean;
};

function isOwnerOrLead(mode: string): boolean {
	return mode === 'owner' || mode === 'lead';
}

export function toCaseStudyView(
	entry: CollectionEntry<'projects'>,
	opts: {
		imageCount: number;
		hasMarkdownBody: boolean;
		hasStackRows: boolean;
		hasKeyDecisions: boolean;
		hasStackRationale: boolean;
		hasSecurity: boolean;
		hasRoadmap: boolean;
	}
): CaseStudyView {
	const { data } = entry;
	const contribution = data.contribution;
	const product = data.product;
	const caseStory = data.caseStory;
	const mode = contribution?.mode ?? 'core';

	const showCaseStory = Boolean(caseStory);
	const showVpc = Boolean(product?.valueProposition?.showCanvas) && isOwnerOrLead(mode);

	const hasContributionChapter =
		(contribution?.scope?.length ?? 0) > 0 ||
		(contribution?.outOfScope?.length ?? 0) > 0 ||
		Boolean(contribution?.team?.trim()) ||
		Boolean(contribution?.headline?.trim());

	const proj = entry as Partial<Project>;
	const hasModules = (proj.moduleGroups?.length ?? 0) > 0;
	const hasArchitecture = Boolean(proj.architecture);
	const hasDomainContext = Boolean(data.domainContext);

	const hasProductChapter =
		Boolean(product?.summary?.trim()) ||
		Boolean(product?.problem?.trim()) ||
		Boolean(product?.tagline?.trim()) ||
		(product?.valueProposition?.items?.length ?? 0) > 0 ||
		showVpc ||
		showCaseStory ||
		hasModules ||
		hasArchitecture ||
		hasDomainContext;

	const myImpact = deriveMyImpact(data);
	const hasProofChapter = myImpact.length > 0 || opts.imageCount > 0;

	const hasBuildChapter =
		opts.hasStackRationale ||
		opts.hasStackRows ||
		opts.hasKeyDecisions ||
		(data.improvements?.length ?? 0) > 0;

	const hasTrustChapter = opts.hasSecurity || opts.hasRoadmap;
	const hasAppendixChapter = opts.hasMarkdownBody;

	const chapters: CaseChapterNav[] = [{ id: 'case-top', label: 'Overview' }];
	if (hasContributionChapter) chapters.push({ id: 'case-you', label: 'My contribution' });
	if (hasProductChapter) chapters.push({ id: 'case-context', label: 'Product context' });
	if (hasModules) {
		chapters.push({
			id: 'context-modules',
			label: proj.catalogMeta?.nodeKind === 'module' ? 'Submodules' : 'Modules',
		});
	}
	if (hasProofChapter) chapters.push({ id: 'case-proof', label: 'Proof' });
	if (hasBuildChapter) chapters.push({ id: 'case-build', label: 'Build' });
	if (hasTrustChapter) chapters.push({ id: 'case-trust', label: 'Trust' });
	if (hasAppendixChapter) chapters.push({ id: 'deep-dive', label: 'Appendix' });

	return {
		chapters,
		showCaseStory,
		showVpc,
		hasContributionChapter,
		hasProductChapter,
		hasProofChapter,
		hasBuildChapter,
		hasTrustChapter,
		hasAppendixChapter,
	};
}

/** Product chapter data (post-migration: `product` frontmatter only). */
export function resolveProductForDetail(data: ProjectData): ProductContext {
	return data.product;
}

/** Format an ISO YYYY-MM-DD date string for editorial display (e.g. "Dec 6, 2026"). */
export function formatProjectDate(isoDate?: string): string | undefined {
	if (!isoDate) return undefined;
	const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
	if (!match) return isoDate;
	const [, y, m, d] = match;
	const date = new Date(Date.UTC(Number(y), Number(m) - 1, Number(d)));
	if (Number.isNaN(date.getTime())) return isoDate;
	return date.toLocaleDateString('en-US', {
		month: 'short',
		day: 'numeric',
		year: 'numeric',
		timeZone: 'UTC',
	});
}

export function toProjectListItem(entry: Project | CollectionEntry<'projects'>): ProjectListItem {
	const { data } = entry;
	const proj = entry as Partial<Project>;
	const categories = getProjectCategory(proj as Project);
	const allStack = stackNames(data.techStack, data.stack);
	const myImpact = deriveMyImpact(data);

	return {
		slug: entry.id,
		categories,
		searchString: buildSearchString(entry, allStack),
		allStack,
		thumbs: shots(data.images),
		chip: data.chip,
		title: data.title,
		subtitle: data.subtitle,
		description: data.description,
		stack: data.stack ?? [],
		platformType: data.platformType,
		role: data.role,
		timeline: data.timeline,
		lastUpdated: data.lastUpdated,
		status: data.status,
		ownership: data.ownership === 'contributed' ? 'contributed' : 'owned',
		academic: data.academic,
		contributionBadge: (data.contribution?.label ?? '').trim(),
		listMetric: pickListMetric(myImpact),
		listMetrics: pickListMetrics(myImpact, 3),
		nodeKind: proj.catalogMeta?.nodeKind ?? 'standalone',
		parentSlug: proj.parentProject?.slug,
		parentTitle: proj.parentProject?.title,
		moduleCount: proj.catalogMeta?.moduleCount ?? 0,
		moduleGroups: proj.moduleGroups ?? [],
		showInWorkGrid: proj.catalogMeta?.showInWorkGrid ?? true,
		pinned: proj.catalogMeta?.pinned ?? false,
	};
}
