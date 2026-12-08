import rawCatalog from '../content/catalog.json';
import {
	catalogSchema,
	type ArchitectureData,
	type CatalogChildGroup,
	type CatalogData,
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

export type NodeKind = 'suite' | 'module' | 'submodule' | 'standalone';

export type CatalogNodeMeta = {
	slug: string;
	order: number;
	nodeKind: NodeKind;
	featured: boolean;
	showInWorkGrid: boolean;
	pinned?: boolean;
	parentSlug?: string;
	ancestorSlugs?: string[];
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
			lastUpdated?: string;
			kernels: string[];
			scopes: string[];
			submoduleCount?: number;
	  };

export type ResolvedChildGroup = {
	group: string;
	items: ResolvedChildItem[];
};

function countChildren(groups: CatalogChildGroup[]): number {
	return groups.reduce((sum, g) => sum + g.items.length, 0);
}

/**
 * Flatten `catalog.json` into a lookup map by slug, preserving exact display order.
 * Projects not listed in `catalog.json` still work with sensible defaults.
 */
export function getCatalogIndex(): Map<string, CatalogNodeMeta> {
	const catalog = getCatalog();
	const index = new Map<string, CatalogNodeMeta>();
	let orderCounter = 0;

	function indexGroups(groups: CatalogChildGroup[], ancestors: string[], depth: number) {
		const parentSlug = ancestors[ancestors.length - 1];
		for (const group of groups) {
			for (const item of group.items) {
				if ('inline' in item && item.inline) continue;
				const childGroups = item.children ?? [];
				const childCount = countChildren(childGroups);

				if (!index.has(item.slug)) {
					index.set(item.slug, {
						slug: item.slug,
						order: orderCounter++,
						nodeKind: depth === 1 ? 'module' : 'submodule',
						featured: false,
						showInWorkGrid: item.showInWorkGrid,
						pinned: item.pinned ?? false,
						parentSlug,
						ancestorSlugs: ancestors,
						group: group.group,
						moduleCount: childCount,
						cv: item.cv,
					});
				}

				if (childGroups.length > 0) {
					indexGroups(childGroups, [...ancestors, item.slug], depth + 1);
				}
			}
		}
	}

	for (const top of catalog.workGrid) {
		const totalChildren = countChildren(top.children);

		index.set(top.slug, {
			slug: top.slug,
			order: orderCounter++,
			nodeKind: totalChildren > 0 ? 'suite' : 'standalone',
			featured: top.featured,
			showInWorkGrid: top.showInWorkGrid,
			pinned: false,
			ancestorSlugs: [],
			moduleCount: totalChildren,
			cv: top.cv,
		});

		indexGroups(top.children, [top.slug], 1);
	}

	return index;
}

function findChildrenInGroups(groups: CatalogChildGroup[], targetSlug: string): CatalogChildGroup[] | undefined {
	for (const group of groups) {
		for (const item of group.items) {
			if ('inline' in item && item.inline) continue;
			if (item.slug === targetSlug) {
				return item.children ?? [];
			}
			if (item.children && item.children.length > 0) {
				const nested = findChildrenInGroups(item.children, targetSlug);
				if (nested) return nested;
			}
		}
	}
	return undefined;
}

export function getSuiteChildrenGroups(parentSlug: string): CatalogChildGroup[] {
	const catalog = getCatalog();
	for (const top of catalog.workGrid) {
		if (top.slug === parentSlug) {
			return top.children ?? [];
		}
		const nested = findChildrenInGroups(top.children, parentSlug);
		if (nested) return nested;
	}
	return [];
}

/**
 * Build-time integrity checks for `catalog.json` and `architecture.json` / `domainContext`.
 */
export function validateCatalogIntegrity(
	projectsBySlug: Map<string, { architecture?: ArchitectureData; domainContext?: { kernels: string[]; scopes: string[] } }>
): void {
	const catalog = getCatalog();

	function validateGroups(
		groups: CatalogChildGroup[],
		parentSlug: string,
		rootSlug: string,
		parentKernels: Set<string>,
		parentScopes: Set<string>,
		hasParentArch: boolean
	) {
		for (const group of groups) {
			for (const item of group.items) {
				if ('inline' in item && item.inline) continue;
				const childEntry = projectsBySlug.get(item.slug);
				if (!childEntry) {
					throw new Error(
						`catalog.json module "${item.slug}" under "${parentSlug}" does not resolve to an existing project folder.`
					);
				}

				if (childEntry.domainContext && hasParentArch) {
					for (const k of childEntry.domainContext.kernels) {
						if (parentKernels.size > 0 && !parentKernels.has(k)) {
							throw new Error(
								`Module "${item.slug}" references unknown kernel "${k}" not defined in "${rootSlug}/architecture.json".`
							);
						}
					}
					for (const s of childEntry.domainContext.scopes) {
						if (parentScopes.size > 0 && !parentScopes.has(s)) {
							throw new Error(
								`Module "${item.slug}" references unknown scope "${s}" not defined in "${rootSlug}/architecture.json".`
							);
						}
					}
				}

				if (item.children && item.children.length > 0) {
					validateGroups(item.children, item.slug, rootSlug, parentKernels, parentScopes, hasParentArch);
				}
			}
		}
	}

	for (const top of catalog.workGrid) {
		const parentEntry = projectsBySlug.get(top.slug);
		if (!parentEntry) {
			throw new Error(`catalog.json references missing project slug "${top.slug}".`);
		}

		const parentKernels = new Set((parentEntry.architecture?.kernels ?? []).map((k) => k.id));
		const parentScopes = new Set(
			(parentEntry.architecture?.scopes ?? []).map((s) => s.id || s.scope.toLowerCase())
		);

		validateGroups(
			top.children,
			top.slug,
			top.slug,
			parentKernels,
			parentScopes,
			Boolean(parentEntry.architecture)
		);
	}
}
