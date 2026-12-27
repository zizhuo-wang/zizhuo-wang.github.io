export type ProjectLinkLabel = 'Paper' | 'Project' | 'Code' | 'Video' | 'Dataset';

export const venueNames = {
	RSS: 'Robotics: Science and Systems',
	CoRL: 'Conference on Robot Learning',
	'RA-L': 'IEEE Robotics and Automation Letters',
	CVPR: 'IEEE/CVF Conference on Computer Vision and Pattern Recognition',
} as const;

export interface ProjectAuthor {
	name: string;
	isSiteOwner?: boolean;
	isTeam?: boolean;
	equalContribution?: boolean;
}

export interface ProjectLink {
	label: ProjectLinkLabel;
	href?: string;
}

export interface ProjectMedia {
	type: 'image' | 'video' | 'placeholder';
	hidden?: boolean;
	src?: string;
	poster?: string;
	alt: string;
	fit?: 'cover' | 'contain';
	/** Native media dimensions, when known, reserve space before loading. */
	width?: number;
	height?: number;
	/** Placeholder/loading ratio (e.g. 4 / 3); loaded media uses its native ratio. */
	aspectRatio?: number;
}

export interface Project {
	id: string;
	title: string;
	description: string;
	media?: ProjectMedia;
	authors: ProjectAuthor[];
	additionalAuthors?: boolean;
	venue?: keyof typeof venueNames;
	year?: string;
	publicationStatus?: string;
	awards?: string[];
	links: ProjectLink[];
	featured: boolean;
	placeholder: boolean;
}

const assetBase = import.meta.env.BASE_URL;

export const projects: Project[] = [
	{
		id: 'l2',
		title: 'L²: Let Agentic Robots Learn to Learn',
		description:
			'L² distills learning strategies from autonomous play in simulation so robots can discover their own solutions to unfamiliar tasks through real-world interaction.',
		media: {
			type: 'video',
			src: `${assetBase}videos/publications/l2-hero.mp4`,
			poster: `${assetBase}images/publications/l2-poster.webp`,
			width: 1920,
			height: 1080,
			alt: 'L² — Let Agentic Robots Learn to Learn: real-robot manipulation clips resolving into the L² title',
		},
		authors: [
			{ name: 'Zizhuo Wang', isSiteOwner: true, equalContribution: true },
			{ name: 'Jixuan Ying', equalContribution: true },
			{ name: 'Bo Peng', equalContribution: true },
		],
		additionalAuthors: true,
		links: [
			{ label: 'Paper', href: 'https://robolearn2learn.github.io/assets/paper/RSS_RoboL2L.pdf' },
			{ label: 'Project', href: 'https://robolearn2learn.github.io/' },
		],
		featured: true,
		placeholder: false,
	},
	{
		id: 'litchi',
		title: 'Litchi: A Multiscale Agentic Simulator for Physical AI',
		description:
			'Litchi matches simulation fidelity to the spatial scale and decision frequency of each task, from navigating a city to peeling a lychee. Coding agents turn real-world measurements and human feedback into reusable physics models.',
		media: {
			type: 'video',
			src: `${assetBase}videos/publications/litchi-hero.mp4`,
			poster: `${assetBase}images/publications/litchi-poster.webp`,
			width: 1280,
			height: 720,
			alt: 'Simulated robots peel a lychee, scoop ice cream, hang a towel and lift a box together in LitchiCore.',
			fit: 'contain',
		},
		authors: [{ name: 'Litchi AI Team', isTeam: true }],
		publicationStatus: 'arXiv preprint',
		links: [
			{ label: 'Paper', href: 'https://www.litchibot.com/blogs/litchiworld.pdf' },
			{ label: 'Project', href: 'https://www.litchibot.com/world' },
			{ label: 'Code', href: 'https://github.com/Litchi-AI/LitchiCore' },
		],
		featured: true,
		placeholder: false,
	},
	{
		id: 'duo',
		title: 'DUO: Doubling Dexterity with Double the DoFs',
		description:
			'DUO combines fingertip shear and force sensing in a two-finger gripper, enabling robots to learn in-hand object rotation from human demonstrations.',
		media: {
			type: 'video',
			hidden: true,
			src: `${assetBase}videos/publications/duo-hero.mp4`,
			poster: `${assetBase}images/publications/duo-poster.webp`,
			width: 960,
			height: 720,
			alt: 'DUO gripper design, human demonstrations of separating a sheet of paper, plugging in an Ethernet cable and twisting a bottle cap, then a robot loosening the cap.',
			fit: 'contain',
		},
		authors: [
			{ name: 'Hunter Tsai', equalContribution: true },
			{ name: 'Henry Tsai', equalContribution: true },
			{ name: 'Zizhuo Wang', isSiteOwner: true, equalContribution: true },
			{ name: 'Raj Saravanan', equalContribution: true },
			{ name: 'Zi Wang' },
			{ name: 'Evan Grover' },
			{ name: 'Neha Dinesh' },
			{ name: 'S. Shankar Sastry' },
			{ name: 'Haoru Xue' },
		],
		publicationStatus: 'Under review',
		links: [],
		featured: true,
		placeholder: false,
	},
	{
		id: 'tactilestep',
		title:
			'TactileStep: Sole Tactile Learning for Regulating Foot–Terrain Interaction in Humanoid Locomotion',
		description:
			'TactileStep integrates deployable sole-pressure feedback with phase-aware reinforcement learning to regulate foot–terrain contact, enabling softer landings and more stable support during humanoid locomotion.',
		media: {
			type: 'video',
			src: `${assetBase}videos/publications/tactilestep-hero.mp4`,
			poster: `${assetBase}images/publications/tactilestep-poster.webp`,
			width: 1920,
			height: 1080,
			alt: 'TactileStep humanoid locomotion demonstration with sole-pressure feedback',
			fit: 'contain',
		},
		authors: [
			{ name: 'Zizhuo Wang', isSiteOwner: true, equalContribution: true },
			{ name: 'Ming-Ju Lee', equalContribution: true },
			{ name: 'Shaoting Zhu' },
			{ name: 'Haozhe Lou' },
			{ name: 'Hang Zhao' },
			{ name: 'Yiming Li' },
		],
		venue: 'CoRL',
		year: '2026',
		awards: ['Spotlight (3.4%)'],
		links: [
			{ label: 'Paper', href: 'https://arxiv.org/abs/2609.28959' },
			{ label: 'Project', href: 'https://tactilestep.github.io/' },
		],
		featured: true,
		placeholder: false,
	},
	{
		id: 'echo-in-the-steps',
		title: 'Echo in the Steps: Learning Perceptive Humanoid Parkour with Gated Memory',
		description:
			'An end-to-end humanoid parkour framework combines foothold saliency, gated temporal memory, and alternating-step regularization to achieve precise foot placement on sparse terrain using onboard depth sensing.',
		media: {
			type: 'video',
			src: `${assetBase}videos/publications/echo-in-the-steps.mp4`,
			poster: `${assetBase}images/publications/echo-in-the-steps-poster.webp`,
			width: 1280,
			height: 720,
			alt: 'Echo in the Steps humanoid parkour demonstration on sparse terrain',
			fit: 'contain',
		},
		authors: [
			{ name: 'Ming-Ju Lee', equalContribution: true },
			{ name: 'Zizhuo Wang', isSiteOwner: true, equalContribution: true },
			{ name: 'Shaoting Zhu' },
			{ name: 'Haozhe Lou' },
			{ name: 'Hang Zhao' },
			{ name: 'Yiming Li' },
		],
		venue: 'CoRL',
		year: '2026',
		links: [
			{ label: 'Paper', href: 'https://arxiv.org/abs/2609.28960' },
			{ label: 'Project', href: 'https://echo-in-the-steps.github.io/' },
		],
		featured: true,
		placeholder: false,
	},
	{
		id: 'customized-origami-end-effectors',
		title:
			'Computational Design of Customized Tendon-Driven Origami End-Effectors for Enveloping Grasp',
		description:
			'An RL-based computational design framework transforms target-object meshes into customized origami grippers, combining optimized enveloping geometries, manufacturable crease patterns, and compact single-motor tendon actuation.',
		media: {
			type: 'video',
			src: `${assetBase}videos/publications/origami-gripper.mp4`,
			poster: `${assetBase}images/publications/origami-gripper-poster.webp`,
			width: 1280,
			height: 960,
			alt: 'Customized tendon-driven origami gripper demonstrating enveloping grasps',
			fit: 'contain',
		},
		authors: [
			{ name: 'Zizhuo Wang', isSiteOwner: true },
			{ name: 'Peiwen Yang' },
			{ name: 'Shuguang Li' },
		],
		publicationStatus: 'arXiv preprint',
		links: [
			{ label: 'Paper', href: 'https://arxiv.org/abs/2611.37275' },
			{ label: 'Video', href: `${assetBase}videos/publications/origami-end-effectors-full.mp4` },
		],
		featured: true,
		placeholder: false,
	},
	{
		id: 'embodiedperf',
		title:
			'From Policies to Systems: Characterizing and Optimizing Embodied AI Execution with EmbodiedPerf',
		description:
			'EmbodiedPerf measures task time and energy use, revealing how robot motion can limit the gains from faster inference. Policy Backbone reduces control delays by prioritizing control updates over policy inference on a shared GPU.',
		media: {
			type: 'image',
			src: `${assetBase}images/publications/embodiedperf-timeline.svg`,
			width: 1200,
			height: 675,
			alt: 'EmbodiedPerf timeline of policy calls, actions, control updates and power use. On RoboTwin with an H100, TurboVLA runs inference 26× faster than DM0.5 but finishes tasks only 2% sooner.',
			fit: 'contain',
		},
		authors: [
			{ name: 'Yichong Zhang', equalContribution: true },
			{ name: 'Jiayi Qian', equalContribution: true },
			{ name: 'Yanxiang Zhu' },
			{ name: 'Zizhuo Wang', isSiteOwner: true },
			{ name: 'Jason Jabbour' },
			{ name: 'Zishen Wan' },
		],
		publicationStatus: 'arXiv preprint',
		links: [
			{ label: 'Paper', href: 'https://arxiv.org/abs/2612.40954' },
			{ label: 'Project', href: 'https://wan-research-group.github.io/EmbodiedPerf/' },
			{ label: 'Code', href: 'https://github.com/wan-research-group/EmbodiedPerf' },
		],
		featured: true,
		placeholder: false,
	},
	{
		id: 'simrecon',
		title: 'SimRecon: SimReady Compositional Scene Reconstruction from Real Videos',
		description:
			'SimRecon reconstructs object-centric, simulation-ready scenes from real videos through a Perception–Generation–Simulation pipeline designed for high visual fidelity and physical plausibility.',
		media: {
			type: 'image',
			src: `${assetBase}images/publications/simrecon-teaser.webp`,
			width: 1600,
			height: 779,
			alt: 'SimRecon pipeline for reconstructing simulation-ready object-centric scenes from real videos',
			fit: 'contain',
		},
		authors: [
			{ name: 'Chong Xia', equalContribution: true },
			{ name: 'Kai Zhu', equalContribution: true },
			{ name: 'Zizhuo Wang', isSiteOwner: true },
			{ name: 'Fangfu Liu' },
			{ name: 'Zhizheng Zhang' },
			{ name: 'Yueqi Duan' },
		],
		venue: 'CVPR',
		year: '2026',
		awards: ['Highlight'],
		links: [
			{ label: 'Paper', href: 'https://arxiv.org/abs/2603.02133' },
			{ label: 'Project', href: 'https://xiac20.github.io/SimRecon/' },
			{ label: 'Code', href: 'https://github.com/xiac20/SimRecon' },
		],
		featured: true,
		placeholder: false,
	},
];
