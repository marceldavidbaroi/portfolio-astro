import type { NodeKind } from './catalog';
import { site } from '../data/site';

export const FOCUS_IDS = ['tradeflowbd', 'servicedesk-widget', '01-tradeflowbd', '02-service-desk'] as const;

export type WorkCategory = 'all' | 'modules' | 'enterprise-saas' | 'fintech' | 'mobile-iot' | 'devtools-arch';

export function shots(images?: string[]) {
	return (images || []).filter((img) => img && !img.includes('thumb-') && !img.includes('dummy')).slice(0, 3);
}

export function ipLabel(classification?: string) {
	const cls = (classification || '').toLowerCase();
	if (cls.includes('open source')) return 'Open source';
	if (cls.includes('independent')) return 'Independent';
	return 'Proprietary';
}

export function isRealUrl(url?: string) {
	if (!url) return false;
	const trimmed = url.trim().replace(/\/+$/, '');
	if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) return false;
	if (trimmed === site.github || trimmed === 'https://github.com') return false;
	if (trimmed.includes('example.com') || trimmed.includes('localhost')) return false;
	return true;
}

export function getProjectCategory(p: {
	id: string;
	catalogMeta?: { nodeKind: NodeKind };
	data: { chip?: string; title?: string; platformType?: string };
}): WorkCategory[] {
	const cats: WorkCategory[] = ['all'];
	const chip = (p.data.chip || '').toLowerCase();
	const title = (p.data.title || '').toLowerCase();
	const id = (p.id || '').toLowerCase();
	const pType = p.data.platformType;

	if (p.catalogMeta?.nodeKind === 'module' || p.catalogMeta?.nodeKind === 'submodule') {
		cats.push('modules');
	}

	if (
		chip.includes('saas') ||
		chip.includes('erp') ||
		chip.includes('retail') ||
		chip.includes('support') ||
		chip.includes('suite') ||
		id.includes('tradeflow') ||
		id.includes('service-desk') ||
		id.includes('supercards')
	) {
		cats.push('enterprise-saas');
	}

	if (
		chip.includes('fintech') ||
		chip.includes('finance') ||
		title.includes('accounting') ||
		title.includes('finance') ||
		title.includes('loan') ||
		id.includes('money') ||
		id.includes('mindvault') ||
		id.includes('pennyperfect')
	) {
		cats.push('fintech');
	}

	if (pType === 'mobile' || chip.includes('mobile') || chip.includes('iot') || id.includes('thrift')) {
		cats.push('mobile-iot');
	}

	if (
		chip.includes('architecture') ||
		chip.includes('doc engine') ||
		chip.includes('packaging') ||
		chip.includes('learning') ||
		chip.includes('tool') ||
		chip.includes('ui')
	) {
		cats.push('devtools-arch');
	}

	return cats;
}

export function stackNames(
	techStack?: {
		frontend?: string[];
		mobile_hardware?: string[];
		backend?: string[];
		database?: string[];
		devops?: string[];
	},
	stack?: string[]
) {
	const direct = stack || [];
	if (!techStack) return direct;
	const set = new Set([
		...direct,
		...(techStack.frontend || []),
		...(techStack.mobile_hardware || []),
		...(techStack.backend || []),
		...(techStack.database || []),
		...(techStack.devops || []),
	]);
	return Array.from(set);
}
