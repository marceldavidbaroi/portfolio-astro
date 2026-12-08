import { getCollection, type CollectionEntry } from 'astro:content';
import {
	getCatalogIndex,
	getSuiteChildrenGroups,
	validateCatalogIntegrity,
	type CatalogNodeMeta,
	type ResolvedChildGroup,
} from './catalog';
import {
	architectureSchema,
	bodySchema,
	narrativeSchema,
	vpcCanvasSchema,
	type ArchitectureData,
	type BodyBlock,
	type NarrativeData,
	type VpcCanvasData,
} from './projectSchema';

/**
 * Single entry point for project case-study data.
 *
 * Each project lives in `src/content/projects/<slug>/`:
 *   project.json       Identity, CV summary, contribution, myImpact, stack, assets, domainContext
 *   narrative.json     (optional) Problem, benefitMatrix, improvements, keyDecisions, security, roadmap
 *   architecture.json  (optional) Kernels, scopes, dataDomains, Mermaid diagrams, stackRationale
 *   vpc.json           (optional) Value Proposition Canvas
 *   body.md            (optional) Long-form technical appendix in Markdown
 *   body.json          (optional legacy fallback) Typed appendix blocks
 */

export type Project = CollectionEntry<'projects'> & {
	blocks: BodyBlock[];
	markdownBody?: string;
	architecture?: ArchitectureData;
	catalogMeta: CatalogNodeMeta;
	parentProject?: { slug: string; title: string };
	ancestors: { slug: string; title: string }[];
	moduleGroups: ResolvedChildGroup[];
};

const vpcFiles = import.meta.glob<unknown>('/src/content/projects/*/vpc.json', {
	eager: true,
	import: 'default',
});
const narrativeFiles = import.meta.glob<unknown>('/src/content/projects/*/narrative.json', {
	eager: true,
	import: 'default',
});
const architectureFiles = import.meta.glob<unknown>('/src/content/projects/*/architecture.json', {
	eager: true,
	import: 'default',
});
const bodyJsonFiles = import.meta.glob<unknown>('/src/content/projects/*/body.json', {
	eager: true,
	import: 'default',
});
const bodyMdFiles = import.meta.glob<string>('/src/content/projects/*/body.md', {
	eager: true,
	query: '?raw',
	import: 'default',
});

function loadVpc(slug: string): VpcCanvasData | undefined {
	const raw = vpcFiles[`/src/content/projects/${slug}/vpc.json`];
	if (raw === undefined) return undefined;
	const parsed = vpcCanvasSchema.safeParse(raw);
	if (!parsed.success) {
		throw new Error(`Invalid vpc.json for project "${slug}": ${parsed.error.message}`);
	}
	return parsed.data;
}

function loadNarrative(slug: string): NarrativeData | undefined {
	const raw = narrativeFiles[`/src/content/projects/${slug}/narrative.json`];
	if (raw === undefined) return undefined;
	const parsed = narrativeSchema.safeParse(raw);
	if (!parsed.success) {
		throw new Error(`Invalid narrative.json for project "${slug}": ${parsed.error.message}`);
	}
	return parsed.data;
}

function loadArchitecture(slug: string): ArchitectureData | undefined {
	const raw = architectureFiles[`/src/content/projects/${slug}/architecture.json`];
	if (raw === undefined) return undefined;
	const parsed = architectureSchema.safeParse(raw);
	if (!parsed.success) {
		throw new Error(`Invalid architecture.json for project "${slug}": ${parsed.error.message}`);
	}
	return parsed.data;
}

function loadBlocks(slug: string): BodyBlock[] {
	const raw = bodyJsonFiles[`/src/content/projects/${slug}/body.json`];
	if (raw === undefined) return [];
	const parsed = bodySchema.safeParse(raw);
	if (!parsed.success) {
		throw new Error(`Invalid body.json for project "${slug}": ${parsed.error.message}`);
	}
	return parsed.data.blocks;
}

function loadMarkdownBody(slug: string): string | undefined {
	const raw = bodyMdFiles[`/src/content/projects/${slug}/body.md`];
	if (raw === undefined) return undefined;
	const trimmed = raw.trim();
	return trimmed.length > 0 ? trimmed : undefined;
}

function mergeProject(
	entry: CollectionEntry<'projects'>,
	catalogIndex: Map<string, CatalogNodeMeta>
): Omit<Project, 'parentProject' | 'ancestors' | 'moduleGroups'> {
	const slug = entry.id;
	const vp = entry.data.product.valueProposition;
	const canvas = loadVpc(slug);
	const narrative = loadNarrative(slug);
	const architecture = loadArchitecture(slug);
	const blocks = loadBlocks(slug);
	const markdownBody = loadMarkdownBody(slug);

	if (canvas && vp?.canvas) {
		throw new Error(`Project "${slug}" defines a VPC both in project.json and vpc.json.`);
	}
	if (vp?.showCanvas && !canvas && !vp.canvas) {
		throw new Error(`Project "${slug}" has showCanvas: true but no vpc.json.`);
	}

	// Merge narrative.json fields with fallback to project.json
	const mergedProblem = narrative?.problem ?? entry.data.problem;
	const mergedBenefitMatrix = narrative?.benefitMatrix ?? entry.data.benefitMatrix;
	const mergedImprovements = narrative?.improvements ?? entry.data.improvements;
	const mergedKeyDecisions =
		narrative && narrative.keyDecisions.length > 0 ? narrative.keyDecisions : entry.data.keyDecisions;
	const mergedSecurity =
		narrative && narrative.securityReliability.length > 0
			? narrative.securityReliability
			: entry.data.securityReliability;
	const mergedRoadmap =
		narrative && narrative.futureRoadmap.length > 0 ? narrative.futureRoadmap : entry.data.futureRoadmap;

	// Enforce ownership improvements rule after merging narrative.json
	const mode = entry.data.contribution?.mode;
	const startedFrom = entry.data.contribution?.startedFrom;
	const isNewSchema = Boolean(
		startedFrom !== undefined || mode === 'co-owner' || mode === 'contributor' || mode === 'maintainer'
	);
	if (isNewSchema && (mode !== 'owner' || startedFrom === 'existing')) {
		if ((mergedImprovements?.length ?? 0) < 1) {
			throw new Error(
				`Project "${entry.data.title}" (${slug}): improvements must have at least 1 item when mode != 'owner' or startedFrom == 'existing'.`
			);
		}
	}

	// Merge architecture.json into caseStory / architectureSummary if present
	const mergedCaseStory = architecture
		? {
				thesis: architecture.thesis ?? entry.data.caseStory?.thesis,
				productHeadline: architecture.productHeadline ?? entry.data.caseStory?.productHeadline ?? entry.data.subtitle ?? '',
				productBullets:
					architecture.productBullets.length > 0
						? architecture.productBullets
						: entry.data.caseStory?.productBullets ?? [],
				diagrams: architecture.diagrams.length > 0 ? architecture.diagrams : entry.data.caseStory?.diagrams ?? [],
				platforms:
					architecture.scopes.length > 0
						? architecture.scopes.map((s) => ({ scope: s.scope, who: s.who, does: s.does }))
						: entry.data.caseStory?.platforms ?? [],
				modules: entry.data.caseStory?.modules ?? [],
				stackRationale:
					architecture.stackRationale.length > 0
						? architecture.stackRationale
						: entry.data.caseStory?.stackRationale ?? [],
				showVpcContrastCards: entry.data.caseStory?.showVpcContrastCards ?? false,
			}
		: entry.data.caseStory;

	const catalogMeta: CatalogNodeMeta = catalogIndex.get(slug) ?? {
		slug,
		order: entry.data.order ?? 999,
		nodeKind: 'standalone',
		featured: entry.data.featured ?? false,
		showInWorkGrid: true,
		pinned: false,
		moduleCount: 0,
	};

	const mergedData = {
		...entry.data,
		order: catalogMeta.order,
		featured: catalogMeta.featured || entry.data.featured,
		problem: mergedProblem,
		benefitMatrix: mergedBenefitMatrix,
		improvements: mergedImprovements,
		keyDecisions: mergedKeyDecisions,
		securityReliability: mergedSecurity,
		futureRoadmap: mergedRoadmap,
		architectureSummary: architecture?.architectureSummary ?? entry.data.architectureSummary,
		caseStory: mergedCaseStory,
		product:
			vp && canvas
				? { ...entry.data.product, valueProposition: { ...vp, canvas } }
				: canvas && !vp
					? {
							...entry.data.product,
							valueProposition: {
								targetCustomer: canvas.labels?.customerSegment || 'Primary User',
								showCanvas: true,
								items: [],
								canvas,
							},
						}
					: entry.data.product,
	};

	return {
		...entry,
		data: mergedData,
		blocks,
		markdownBody,
		architecture,
		catalogMeta,
	};
}

export async function getAllProjects(): Promise<Project[]> {
	const entries = await getCollection('projects');
	const catalogIndex = getCatalogIndex();
	const baseList = entries.map((e) => mergeProject(e, catalogIndex));
	const bySlug = new Map(baseList.map((p) => [p.id, p]));

	// Validate catalog integrity against loaded projects
	validateCatalogIntegrity(
		new Map(
			baseList.map((p) => [
				p.id,
				{
					architecture: p.architecture,
					domainContext: p.data.domainContext,
				},
			])
		)
	);

	// Resolve parent references & grouped module/submodule lists
	return baseList.map((proj) => {
		const parentSlug = proj.catalogMeta.parentSlug;
		const parentEntry = parentSlug ? bySlug.get(parentSlug) : undefined;
		const parentProject = parentEntry ? { slug: parentEntry.id, title: parentEntry.data.title } : undefined;
		const ancestors = (proj.catalogMeta.ancestorSlugs ?? [])
			.map((slug) => {
				const entry = bySlug.get(slug);
				return entry ? { slug: entry.id, title: entry.data.title } : undefined;
			})
			.filter((item): item is { slug: string; title: string } => Boolean(item));

		const rawGroups = getSuiteChildrenGroups(proj.id);
		const moduleGroups: ResolvedChildGroup[] = rawGroups.map((g) => ({
			group: g.group,
			items: g.items.map((item) => {
				if ('inline' in item && item.inline) {
					return item;
				}
				const child = bySlug.get(item.slug);
				const submoduleCount = (item.children ?? []).reduce((sum, cg) => sum + cg.items.length, 0);
				return {
					inline: false as const,
					slug: item.slug,
					showInWorkGrid: item.showInWorkGrid,
					title: child?.data.title ?? item.slug,
					subtitle: child?.data.subtitle,
					description: child?.data.description ?? '',
					lastUpdated: child?.data.lastUpdated,
					kernels: child?.data.domainContext?.kernels ?? [],
					scopes: child?.data.domainContext?.scopes ?? [],
					submoduleCount,
				};
			}),
		}));

		return {
			...proj,
			parentProject,
			ancestors,
			moduleGroups,
		};
	});
}

export async function getProject(slug: string): Promise<Project | undefined> {
	const all = await getAllProjects();
	return all.find((p) => p.id === slug);
}
