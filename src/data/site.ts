export type ResumeTrack = 'developer' | 'educator' | 'researcher';

export interface ResumeEntry {
	track: ResumeTrack;
	label: string;
	shortLabel: string;
	subtitle: string;
	pdf: string;
	txt: string;
	filename: string;
}

export const resumes: Record<ResumeTrack, ResumeEntry> = {
	developer: {
		track: 'developer',
		label: 'Developer Resume',
		shortLabel: 'Developer Resume',
		subtitle: 'Full Stack · TypeScript, Vue/Quasar, Laravel, PostgreSQL',
		pdf: '/resumes/developer.pdf',
		txt: '/resumes/developer.txt',
		filename: 'Marcel-David-Baroi-Developer-Resume.pdf',
	},
	educator: {
		track: 'educator',
		label: 'Educator CV',
		shortLabel: 'Educator CV',
		subtitle: 'STEM Mentorship · Higher Math, Physics & ICT (6+ yrs)',
		pdf: '/resumes/educator.pdf',
		txt: '/resumes/educator.txt',
		filename: 'Marcel-David-Baroi-Educator-CV.pdf',
	},
	researcher: {
		track: 'researcher',
		label: 'Research CV',
		shortLabel: 'Research CV',
		subtitle: 'Academic · B.Sc. CSE 3.91, Bangla HWCR Thesis (Ekush)',
		pdf: '/resumes/researcher.pdf',
		txt: '/resumes/researcher.txt',
		filename: 'Marcel-David-Baroi-Research-CV.pdf',
	},
};

export const resumeList: ResumeEntry[] = [
	resumes.developer,
	resumes.educator,
	resumes.researcher,
];

export const site = {
	name: 'Marcel David Baroi',
	nameMark: 'MDB',
	email: 'marceldavidbaroi@gmail.com',
	linkedin: 'https://www.linkedin.com/in/marcel-david-baroi/',
	github: 'https://github.com/marceldavidbaroi',
	resumePdf: '/resumes/developer.pdf',
	resumeTxt: '/resumes/developer.txt',
	masterCvTxt: '/master-cv.txt',
} as const;
