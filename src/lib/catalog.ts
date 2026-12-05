import rawCatalog from '../content/catalog.json';
import {
	catalogSchema,
	type ArchitectureData,
	type CatalogChildGroup,
	type CatalogData,
	type CatalogWorkItem,
} from './projectSchema';

let cachedCatalog: CatalogData | undefined;

export function getCatalog(): CatalogData {
	if (cachedCatalog) return cachedCatalog;
	const parsed = catalogSchema.safeParse(rawCatalog);
	if (!parsed.success) {
		throw new Error(`Invalid src/content/catalog.json: ${parsed.error.message}`);
	}
	cachedCatalog = parsed.data;
	return cachedCatalog;
}

export type CatalogNodeMeta = {
	slug: string;
	order: number;
	nodeKind: 'suite' | 'module' | 'standalone';
	featured: boolean;
	showInWorkGrid: boolean;
	parentSlug?: string;
	group?: string;
	moduleCount: number;
	cv?: {
		mode: 'primary' | 'secondary' | 'rollup' | 'exclude';
		order?: number;
	};
};

export type ResolvedChildItem =
	| {
			inline: true;
			id: string;
			title: string;
			summary: string;
			kernels: string[];
			scopes: string[];
	  }
	| {
			inline: false;
			slug: string;
			showInWorkGrid: boolean;
			title: string;
			subtitle?: string;
			description: string;
			kernels: string[];
			scopes: string[];
	  };

export type ResolvedChildGroup = {
	group: string;
	items: ResolvedChildItem[];
};

/**
 * Flatten `catalog.json` into a lookup map by slug, preserving exact display order.
 * Projects not listed in `catalog.json` still work with sensible defaults.
 */
export function getCatalogIndex(): Map<string, CatalogNodeMeta> {
	const catalog = getCatalog();
	const index = new Map<string, CatalogNodeMeta>();
	let orderCounter = 0;

	for (const top of catalog.workGrid) {
		const linkedChildren = top.children.flatMap((g) =>
			g.items.filter((item): item is Extract<typeof item, { slug: string }> => !('inline' in item && item.inline))
		);
		const totalChildren = top.children.reduce((sum, g) => sum + g.items.length, 0);

		index.set(top.slug, {
			slug: top.slug,
			order: orderCounter++,
			nodeKind: totalChildren > 0 ? 'suite' : 'standalone',
			featured: top.featured,
			showInWorkGrid: top.showInWorkGrid,
			moduleCount: totalChildren,
			cv: top.cv,
		});

		for (const group of top.children) {
			for (const item of group.items) {
				if ('inline' in item && item.inline) continue;
				if (!index.has(item.slug)) {
					index.set(item.slug, {
						slug: item.slug,
						order: orderCounter++,
						nodeKind: 'module',
						featured: false,
						showInWorkGrid: item.showInWorkGrid,
						parentSlug: top.slug,
						group: group.group,
						moduleCount: 0,
						cv: item.cv,
					});
				}
			}
		}

		// Keep `linkedChildren` referenced to avoid unused variable lint warnings
		void linkedChildren;
	}

	return index;
}

export function getSuiteChildrenGroups(parentSlug: string): CatalogChildGroup[] {
	const catalog = getCatalog();
	const found = catalog.workGrid.find((w: CatalogWorkItem) => w.slug === parentSlug);
	return found?.children ?? [];
}

/**
 * Build-time integrity checks for `catalog.json` and `architecture.json` / `domainContext`.
 */
export function validateCatalogIntegrity(
	projectsBySlug: Map<string, { architecture?: ArchitectureData; domainContext?: { kernels: string[]; scopes: string[] } }>
): void {
	const catalog = getCatalog();

	for (const top of catalog.workGrid) {
		const parentEntry = projectsBySlug.get(top.slug);
		if (!parentEntry) {
			throw new Error(`catalog.json references missing project slug "${top.slug}".`);
		}

		const parentKernels = new Set((parentEntry.architecture?.kernels ?? []).map((k) => k.id));
		const parentScopes = new Set(
			(parentEntry.architecture?.scopes ?? []).map((s) => s.id || s.scope.toLowerCase())
		);

		for (const group of top.children) {
			for (const item of group.items) {
				if ('inline' in item && item.inline) continue;
				const childEntry = projectsBySlug.get(item.slug);
				if (!childEntry) {
					throw new Error(
						`catalog.json module "${item.slug}" under "${top.slug}" does not resolve to an existing project folder.`
					);
				}

				if (childEntry.domainContext && parentEntry.architecture) {
					for (const k of childEntry.domainContext.kernels) {
						if (parentKernels.size > 0 && !parentKernels.has(k)) {
							throw new Error(
								`Module "${item.slug}" references unknown kernel "${k}" not defined in "${top.slug}/architecture.json".`
							);
						}
					}
					for (const s of childEntry.domainContext.scopes) {
						if (parentScopes.size > 0 && !parentScopes.has(s)) {
							throw new Error(
								`Module "${item.slug}" references unknown scope "${s}" not defined in "${top.slug}/architecture.json".`
							);
						}
					}
				}
			}
		}
	}
}
