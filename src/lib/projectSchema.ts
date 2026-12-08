import { z } from 'astro/zod';

/**
 * Reusable Zod sub-schemas for project case studies.
 * Shared by `content.config.ts` (project.json), `getProject.ts` (sidecar files),
 * and `catalog.ts` (`src/content/catalog.json`).
 */

export const canvasNoteSchema = z.object({
	title: z.string(),
	note: z.string(),
});

export const vpcCanvasSchema = z.object({
	labels: z
		.object({
			title: z.string().optional(),
			valueProposition: z.string().optional(),
			customerSegment: z.string().optional(),
		})
		.optional(),
	customerJobs: z.array(canvasNoteSchema).default([]),
	pains: z.array(canvasNoteSchema).default([]),
	gains: z.array(canvasNoteSchema).default([]),
	productsAndServices: z.array(canvasNoteSchema).default([]),
	painRelievers: z.array(canvasNoteSchema).default([]),
	gainCreators: z.array(canvasNoteSchema).default([]),
});

export type VpcCanvasData = z.infer<typeof vpcCanvasSchema>;

export const problemEvidenceSchema = z.enum(['interviews', 'observed', 'internal-use', 'assumption']);

export const problemSchema = z.object({
	statement: z.string(),
	evidence: problemEvidenceSchema.optional(),
	whoHurts: z.array(z.string()).default([]),
});

export const proofLevelSchema = z.enum(['measured', 'estimated', 'designed', 'qualitative']);

export const measureSchema = z.object({
	metric: z.string(),
	from: z.string(),
	to: z.string(),
	proof: proofLevelSchema,
});

export const benefitMatrixItemSchema = z.object({
	persona: z.string(),
	pain: z.string(),
	before: z.string().optional(),
	after: z.string(),
	measure: measureSchema.optional(),
	attribution: z.enum(['personal', 'team', 'product']),
	feature: z.array(z.string()).optional(),
});

export const improvementItemSchema = z.object({
	area: z.string(),
	before: z.string(),
	after: z.string(),
	how: z.string(),
	measure: measureSchema.optional(),
	userBenefit: z.string().optional(),
	attribution: z.enum(['personal', 'team']),
	ref: z.string().optional(),
});

export const keyDecisionSchema = z.object({
	challenge: z.string(),
	decision: z.string(),
	outcome: z.string().optional(),
});

/**
 * Sidecar `narrative.json` schema (Hiring Managers + Product Reviewers).
 */
export const narrativeSchema = z.object({
	problem: problemSchema.optional(),
	benefitMatrix: z.array(benefitMatrixItemSchema).optional(),
	improvements: z.array(improvementItemSchema).optional(),
	keyDecisions: z.array(keyDecisionSchema).default([]),
	securityReliability: z.array(z.string()).default([]),
	futureRoadmap: z.array(z.string()).default([]),
});

export type NarrativeData = z.infer<typeof narrativeSchema>;

/**
 * Module-level `domainContext` inside `project.json`.
 */
export const domainContextSchema = z.object({
	kernels: z.array(z.string()).default([]),
	scopes: z.array(z.string()).default([]),
	dataDomains: z.array(z.string()).default([]),
	invariants: z.array(z.string()).default([]),
});

export type DomainContext = z.infer<typeof domainContextSchema>;

/**
 * Optional academic coursework metadata for university lab projects.
 */
export const academicSchema = z.object({
	institution: z.string(),
	institutionShort: z.string().optional(),
	courseCode: z.string().optional(),
	courseTitle: z.string().optional(),
	semester: z.string().optional(),
	grade: z.string().optional(),
});

export type AcademicContext = z.infer<typeof academicSchema>;

const kebabId = z
	.string()
	.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'IDs in architecture.json must be lowercase kebab-case.');

/**
 * Sidecar `architecture.json` schema (Systems Engineers).
 */
export const architectureSchema = z.object({
	thesis: z.string().optional(),
	productHeadline: z.string().optional(),
	productBullets: z.array(z.string()).default([]),
	architectureSummary: z.string().optional(),
	kernels: z
		.array(
			z.object({
				id: kebabId,
				name: z.string(),
				owns: z.string(),
				invariant: z.string().optional(),
			})
		)
		.default([]),
	scopes: z
		.array(
			z.object({
				id: kebabId.optional(),
				scope: z.string(),
				who: z.string(),
				does: z.string(),
			})
		)
		.default([]),
	dataDomains: z.array(z.string()).default([]),
	diagrams: z
		.array(
			z.object({
				id: z.string(),
				label: z.string(),
				mermaid: z.string(),
			})
		)
		.default([]),
	stackRationale: z
		.array(
			z.object({
				tech: z.string(),
				reason: z.string(),
			})
		)
		.default([]),
	invariants: z.array(z.string()).default([]),
});

export type ArchitectureData = z.infer<typeof architectureSchema>;

/**
 * Central topology & ordering registry (`src/content/catalog.json`).
 */
export const cvRuleSchema = z.object({
	mode: z.enum(['primary', 'secondary', 'rollup', 'exclude']).default('primary'),
	order: z.number().optional(),
});

export type CatalogInlineItem = {
	inline: true;
	id: string;
	title: string;
	summary: string;
	kernels: string[];
	scopes: string[];
};

export type CatalogModuleRef = {
	inline?: false;
	slug: string;
	showInWorkGrid: boolean;
	pinned?: boolean;
	cv?: z.infer<typeof cvRuleSchema>;
	children: CatalogChildGroup[];
};

export type CatalogChildItem = CatalogInlineItem | CatalogModuleRef;

export type CatalogChildGroup = {
	group: string;
	items: CatalogChildItem[];
};

export const catalogInlineItemSchema = z.object({
	inline: z.literal(true),
	id: z.string(),
	title: z.string(),
	summary: z.string(),
	kernels: z.array(z.string()).default([]),
	scopes: z.array(z.string()).default([]),
});

export const catalogChildGroupSchema: z.ZodType<CatalogChildGroup> = z.lazy(() =>
	z.object({
		group: z.string(),
		items: z.array(catalogChildItemSchema).default([]),
	})
);

export const catalogModuleRefSchema: z.ZodType<CatalogModuleRef> = z.lazy(() =>
	z.object({
		inline: z.literal(false).optional(),
		slug: z.string(),
		showInWorkGrid: z.boolean().default(true),
		pinned: z.boolean().default(false),
		cv: cvRuleSchema.optional(),
		children: z.array(catalogChildGroupSchema).default([]),
	})
);

export const catalogChildItemSchema: z.ZodType<CatalogChildItem> = z.lazy(() =>
	z.union([catalogInlineItemSchema, catalogModuleRefSchema])
);

export const catalogWorkItemSchema = z.object({
	slug: z.string(),
	featured: z.boolean().default(false),
	showInWorkGrid: z.boolean().default(true),
	cv: cvRuleSchema.optional(),
	children: z.array(catalogChildGroupSchema).default([]),
});

export const catalogSchema = z.object({
	workGrid: z.array(catalogWorkItemSchema).default([]),
});

export type CatalogData = z.infer<typeof catalogSchema>;
export type CatalogWorkItem = z.infer<typeof catalogWorkItemSchema>;

/**
 * Appendix body blocks (`body.json` legacy fallback).
 */
export type ListItem = { text: string; children?: ListItem[]; childrenLoose?: boolean };

const listItemSchema: z.ZodType<ListItem> = z.lazy(() =>
	z.object({
		text: z.string(),
		children: z.array(listItemSchema).optional(),
		/** Nested list has blank lines between items (renders items as paragraphs). */
		childrenLoose: z.boolean().optional(),
	})
);

export const bodyBlockSchema = z.discriminatedUnion('type', [
	z.object({ type: z.literal('heading'), level: z.number().int().min(1).max(6), text: z.string() }),
	z.object({ type: z.literal('paragraph'), text: z.string() }),
	z.object({ type: z.literal('list'), ordered: z.boolean(), loose: z.boolean().optional(), items: z.array(listItemSchema) }),
	z.object({ type: z.literal('table'), header: z.array(z.string()), rows: z.array(z.array(z.string())) }),
	z.object({ type: z.literal('mermaid'), code: z.string() }),
	z.object({ type: z.literal('code'), lang: z.string(), code: z.string() }),
	z.object({ type: z.literal('quote'), text: z.string() }),
	z.object({ type: z.literal('divider') }),
	/** Author notes (e.g. TODOs). Kept in the data, never rendered. */
	z.object({ type: z.literal('comment'), text: z.string() }),
]);

export const bodySchema = z.object({ blocks: z.array(bodyBlockSchema).default([]) });

export type BodyBlock = z.infer<typeof bodyBlockSchema>;

/**
 * Native HTML/CSS flow diagram for modules and non-trivial submodules.
 */
export const flowNodeSchema = z.object({
	id: z.string().optional(),
	title: z.string(),
	detail: z.string().optional(),
	href: z.string().optional(),
});

export const flowLaneSchema = z.object({
	label: z.string(),
	nodes: z.array(flowNodeSchema).min(1),
});

export const flowEdgeSchema = z.object({
	from: z.string(),
	to: z.string(),
	label: z.string().optional(),
});

export const flowSchema = z.object({
	title: z.string().optional(),
	lanes: z.array(flowLaneSchema).min(1),
	edges: z.array(flowEdgeSchema).default([]),
});

export type FlowNode = z.infer<typeof flowNodeSchema>;
export type FlowLane = z.infer<typeof flowLaneSchema>;
export type FlowEdge = z.infer<typeof flowEdgeSchema>;
export type FlowData = z.infer<typeof flowSchema>;
