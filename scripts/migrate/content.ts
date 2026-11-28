/**
 * Launch content for Sanity: Holly's existing website copy, with ONLY the changes she
 * approved in "Notes on Artefact" applied (typo fixes, tier names and prices, "package"
 * removed, membership copy, contact text, form options). Anything we wrote is listed in
 * docs/CONTENT-NOTES.md for her sign-off.
 *
 * Images are referenced by filename in MIGRATE_IMAGE_DIR (downloaded from the shared Drive,
 * never committed).
 */

export type Img = {
	file: string;
	alt: string;
	caption?: string;
	hotspot?: { x: number; y: number };
};
export type Para = string; // plain text; *word* = italic, **word** = bold, [label](href) = link

// ─── Photo descriptions ───────────────────────────────────────────────────────

export const alt: Record<string, string> = {
	'eal-86486.jpg':
		'Hallway console table with a tall arrangement of dahlias and hollyhocks in a white vase, below a mirror on green block-printed wallpaper',
	'eal-86488.jpg':
		'Close view of green and cream patterned wallpaper with dark cosmos in a glass vase',
	'eal-86490.jpg':
		'Burr walnut console table with flowers and books against green block-printed wallpaper',
	'eal-86492.jpg': 'Dahlias, amaranthus and cosmos in a white faceted vase on a hallway console',
	'eal-86493.jpg':
		'Ochre bedroom with a pale blue upholstered headboard, embroidered cushions and a gallery of small paintings',
	'eal-86495.jpg':
		'Ochre bedroom seen straight on: blue headboard, red and cream embroidered cushions and a framed textile above the bed',
	'eal-86497.jpg': 'Holly arranging flowers on a bedside chest in the ochre bedroom',
	'eal-86498.jpg':
		'Bedside chest of drawers with a pink-shaded lamp below a landscape painting and an ink drawing',
	'eal-86499.jpg':
		'Antique bedside chest with a black lamp, pink pleated shade and small framed pictures on an ochre wall',
	'eal-86500.jpg':
		'Bedside vignette: walnut chest, flowers, a pink lamp and framed pictures on ochre walls',
	'eal-86501.jpg':
		'Close view of a bedside chest with a pink lampshade, flowers and a framed photograph',
	'eal-86502.jpg': 'Bedroom corner with a cane chair, a gingham-skirted table and a pink lamp',
	'eal-86503.jpg':
		'Corner of the ochre bedroom with a landscape painting, black lamp with pink shade and a patterned quilt',
	'eal-86505.jpg':
		'Bedside detail with a pink lampshade, gingham table skirt and embroidered cushions',
	'eal-86506.jpg':
		'Pale blue headboard with striped and embroidered cushions below a framed floral textile',
	'eal-86507.jpg':
		'Close view of a bed dressed with red, cream and ticking-stripe cushions and a block-printed quilt',
	'eal-86508.jpg':
		'Ochre wall with a dusty pink wall cabinet, a wicker basket and a bamboo mirror above a white chest',
	'eal-86509.jpg':
		'Wall arrangement of small framed pictures, a plate and a bamboo mirror around a dusty pink cabinet',
	'eal-86511.jpg':
		'Dusty pink painted wall cabinet with a wicker basket on top, beside a patterned lampshade sconce',
	'eal-86512.jpg':
		'Ochre wall with framed botanical prints, a needlepoint bell pull and brass candlesticks',
	'eal-86513.jpg':
		'Wall detail with a decorative plate, a fabric-shaded wall light and framed blue prints',
	'eal-86515.jpg':
		'Harlequin-painted chest of drawers below a gilt-framed landscape, with a toilet mirror and pink cosmos',
	'eal-86516.jpg':
		'Painted harlequin chest with a lamp, oval mirror and flowers under a landscape painting',
	'eal-86517.jpg':
		'Detail of a harlequin-painted chest top with a mirror stand and a wooden box on old books',
	'eal-86523.jpg':
		'Dining corner with a pine dresser of blue and white china, a wooden table and coral leather chairs',
	'eal-86524.jpg': 'Pine dresser filled with blue and white china, jugs and cookbooks',
	'eal-86525.jpg':
		'Ticking-stripe sofa beside a side table with a teal gourd lamp and pleated red shade, below framed pictures',
	'eal-86527.jpg':
		'Floral skirted slipper chair and a striped rug in a sitting room with a large yellow painting',
	'eal-86529.jpg':
		'Ticking-stripe sofa with patterned, pink and zigzag cushions below a large yellow painting',
	'eal-86530.jpg':
		'Close view of a striped sofa with red and grey patterned cushions and a zigzag cushion',
	'eal-86531.jpg':
		'Gallery wall with a gilt landscape painting above a teal lamp and a bobbin chair with a needlepoint cushion',
	'eal-86532.jpg': 'Round green-framed mirror above a red bookcase with a teal glass vase',
	'eal-86533.jpg': 'Pink lilies in a white jug on a red bookcase beside a pale blue curtain',
	'eal-86535.jpg':
		'Round green mirror above a red bookcase with ceramic houses and a teal glass vase',
	'eal-86539.jpg':
		'Architectural drawings and a painting of hay bales above an armchair and a red bookcase',
	'eal-86540.jpg':
		'Framed baroque church elevation above a pale blue lamp with a pleated shade on a crewelwork tablecloth',
	'eal-86542.jpg':
		'Pale blue lamp with a pleated shade, coral and pink flowers on a crewelwork-covered table',
	'eal-86543.jpg':
		'Pine dining table with a bowl of lemons in front of a dresser and coral leather chairs',
	'ham-86447.jpg':
		'Blue-and-white lampshade on a scalloped ceramic lamp beside a landscape painting on a walnut chest, against a pink wall',
	'ham-86448.jpg':
		'Close view of a ceramic lamp, pink roses and a gilt-framed painting on a walnut chest',
	'ham-86449.jpg':
		'Window seat with a green cushion and patterned cushions below a floral Roman blind',
	'ham-86453.jpg':
		'Pink bedroom with a scalloped patterned headboard, tartan throw and a floral cushion',
	'ham-86456.jpg':
		'Upholstered tub chair, white bedside table with a green lamp and a twin bed with a tartan throw',
	'ham-86457.jpg': 'Patterned armchair beside a white bedside table and a bed with a check throw',
	'ham-86459.jpg': 'Bathroom vanity with a marble top below blue floral wallpaper',
	'ham-86464.jpg':
		'Pink guest bedroom with a tartan throw, upholstered armchair and patterned cushions',
	'ham-86465.jpg': 'Floral cushion on a striped upholstered chair',
	'ham-86466.jpg': 'Red and cream leaf-print cushion against a patterned headboard',
	'ham-86468.jpg': 'Green gourd lamp with a pleated red shade on a white bedside table',
	'ham-86469.jpg': 'Oil painting above books and a bowl on a walnut chest',
	'ham-86471.jpg':
		'Ceramic lamp with a blue-and-white shade beside framed photographs on a walnut chest',
	'ham-86472.jpg': 'Bedside table with dahlias in a jug and colourful photo frames',
	'portrait-flat-86548.jpg':
		'Holly Lomax sitting on a striped sofa, leaning on one hand, in front of a yellow painting',
	'portrait-flat-86545.jpg': 'Holly Lomax sitting on a striped sofa in her sitting room',
	'portrait-haslemere-86461.jpg':
		'Holly Lomax standing beside an antique chest of drawers in a pink-walled bedroom'
};

const img = (file: string, extra: Partial<Img> = {}): Img => ({ file, alt: alt[file], ...extra });

// ─── Site settings ────────────────────────────────────────────────────────────

export const settings = {
	membershipName: 'Home Schooled',
	email: 'info@effortlessinteriordesign.com',
	instagram: 'https://www.instagram.com/effortless_interior_design',
	newsletterHeading: 'For thoughtful insights & project availability, sign up for my newsletter.',
	seo: {
		title: 'Effortless Interior Design | Holly Lomax, British interior designer',
		description:
			'Thoughtfully layered interiors for those who want their homes to feel relaxed and personal. On site and remote interior design across the UK and USA.'
	}
};

// ─── Home ─────────────────────────────────────────────────────────────────────

export const home = {
	eyebrow: 'British Interior Designer · UK & USA',
	portrait: img('portrait-flat-86548.jpg', { hotspot: { x: 0.5, y: 0.35 } }),
	tagline:
		'Thoughtfully layered interiors for those who want their homes to feel relaxed and personal.',
	intro: [
		'Welcome, I’m Holly. Cambridge-trained architectural historian and interior designer, and Founder of Effortless Interior Design.',
		'I believe that your home should be not only beautiful and comfortable, but full of meaning.',
		'That’s why the homes I design are warm, welcoming and deeply personal—created to be lived in and loved by the whole family, and shared for generations.',
		'It’s important to me that my clients enjoy the design process as much as they love the end results. My goal is to make sure you feel seen and listened to, and to translate your wants, needs and personal story into unique designs for a meaningful home.'
	],
	introLink: { label: 'learn more about my approach', href: '/about' },
	servicesHeading: 'Design Services',
	services: [
		{
			title: 'On Site Interior Design',
			label: 'From £5k + VAT per room',
			lead: 'Sometimes, you just need an expert to handle everything.',
			body: 'With my On Site Design service, my team and I manage the whole process of renovating or decorating your home for you, from meetings with builders to white-glove installation.',
			image: img('eal-86525.jpg'),
			link: { label: 'Get a quote', href: '/on-site-interior-design' }
		},
		{
			title: 'Remote Design',
			label: 'From £1,695 + VAT per room',
			lead: 'Not everyone needs a full interior design service.',
			body: 'Remote Design is for you if you know what you like and want to manage the implementation of your home design yourself - but you want a helping hand pulling it all together.',
			image: img('eal-86505.jpg'),
			link: { label: 'see how it works', href: '/remote-interior-design' }
		},
		{
			title: 'Home Schooled',
			label: 'Monthly masterclass and Q&A. Coming soon',
			lead: '',
			body: 'A monthly membership with a live Q&A and masterclass, plus a growing library of helpful resources and guides to create a thoughtful, layered home.',
			image: img('eal-86539.jpg'),
			link: { label: 'Join the waitlist', href: '/home-schooled' }
		}
	],
	portfolioHeading: 'Portfolio',
	projectLinkLabel: 'view project',
	testimonialsHeading: 'Client Testimonials',
	pressHeading: 'As featured in',
	ctaHeading: 'Want to work with me?',
	ctaText: [
		'Get in touch to tell me about your project. If you don’t know which service to choose, we can discuss your budget and needs and I will recommend the service I think is best suited.'
	],
	ctaLink: { label: 'get in touch', href: '/contact' },
	ctaImage: img('eal-86527.jpg')
};

// ─── About ────────────────────────────────────────────────────────────────────

export const about = {
	eyebrow: 'About',
	heading: 'Who I am and what I stand for',
	image: img('portrait-haslemere-86461.jpg', { hotspot: { x: 0.45, y: 0.4 } }),
	intro: [
		'My name is Holly Lomax. I am a Cambridge-trained architectural historian and interior designer, specialising in layered English interiors that feel lived-in and personal.'
	],
	body: [
		'Before retraining as an interior designer, I was a historic buildings consultant, working on the renovation and adaptation of listed buildings for modern living. The most important thing this experience taught me was to listen to the building - old homes have stories to tell, and I believe the most authentic way of living in them is to layer your story on top of those of the generations who lived there before you. That is why I became an interior designer - to find and articulate the beauty and meaning of the space we call ‘home’.',
		'Home is where we find sanctuary from the world; but it is also where we tell the world who we are. When you get that balance right, walking into your home feels incredible. It feels like: ‘Yes, this is me’.',
		'I also believe in the warm acceptance of modern, messy family life. Our homes are meant to be lived in, enjoyed by children, and to evolve over time. The tides of everyday life should leave traces in your home - from squashed sofa cushions to kids’ paintings stuck to the fridge door.',
		'These are snapshots of the people we love, of the extraordinary everyday - and ultimately, of a meaningful life.'
	]
};

// ─── On site ──────────────────────────────────────────────────────────────────

export const onSite = {
	eyebrow: 'On Site Design',
	heading: 'On Site Interior Design',
	image: img('eal-86493.jpg'),
	intro: [
		'If you want hands-on expertise and guidance on your project, my comprehensive on-site interior design service is for you.'
	],
	bodyHeading: 'Everything handled for you',
	body: [
		'My team and I will manage every stage of the project, from the initial concept and project co-ordination through to the final installation.',
		'Throughout the process, I work closely with you to develop an interior that feels authentic to both your home and the life you want to live within it.',
		'I work with clients throughout the UK and internationally, undertaking projects of various sizes, from single rooms to whole house renovations.'
	],
	pricing: [
		'After an initial call, I will prepare a bespoke proposal tailored to the scale and requirements of your project.',
		'However, as a guide, the minimum design fee for a single room is £5k + VAT.',
		'This is the design fee only — trade and product costs are quoted separately.'
	],
	formHeading: 'Tell me about your project'
};

// ─── Remote ───────────────────────────────────────────────────────────────────

export const remote = {
	eyebrow: 'Remote Design',
	heading: 'Remote Interior Design',
	image: img('eal-86506.jpg'),
	intro: [
		'Knowing how to translate your story, personality and taste into a coherent design isn’t easy.',
		'My Remote Design Service is for you if you know what you like and you want a home that reflects who you really are - you just need a helping hand pulling it all together.',
		'Pricing for my Remote Design Service is tiered, with clear features and outcomes for each price level, so you can choose the service that is exactly right for you.',
		'I offer a complimentary 15-minute introductory call, giving you the opportunity to ask any questions and make sure the service feels right for you before committing.',
		'Keep reading to find out what’s included in each price tier.'
	],
	stepsHeading: 'How Does It Work?',
	steps: [
		{
			title: 'Project kick-off',
			body: [
				'First of all, I’ll send you our questionnaire and ask you to send me a few inspiration images (or a link to your Pinterest board).',
				'Next we’ll have a 1:1 kick-off call to discuss the project in detail and really get to grips with what you like, your vision for the space, how you need it to function, and the story you want it to tell. We’ll also talk about your budget and where you would like to prioritise spending.'
			]
		},
		{
			title: 'Send photos and measurements',
			body: [
				'Send me a few photos and a floor plan so I can get to know your space in more detail. If you don’t already have a proper measured floor plan, I’ll guide you through the measurements I need you to take (if you don’t feel confident doing this yourself, one of my team can pop over to measure up for an additional fee).'
			]
		},
		{
			title: 'Access your Project Dashboard',
			body: [
				'All of my clients get their own online Project Dashboard where everything is saved in one place: furniture layouts, design presentations, meeting notes and your personalised shopping list. The Project Dashboard is where you will leave feedback, approve designs and access your trade discounts.'
			]
		},
		{
			title: 'Approve your furniture layout and Concept',
			body: [
				'I will draw up a proper architectural plan and recommended furniture layout for you to review. The plan is to scale so we know exactly what size furniture you need. The furniture layout will be uploaded to the Project Dashboard, alongside your Concept Design.',
				'Your Concept Design is a digital presentation setting out my suggested direction for the design scheme, based on our discussion of the project brief in Step 1. The Concept Design will include a suggested colour palette and a few key items.',
				'This step is intended to make sure that the designs are heading in the right direction before we dive into sourcing. You can send me feedback on the furniture plan and Concept Design through your Project Dashboard - the tier price includes two rounds of revisions at this stage.'
			]
		},
		{
			title: 'Explore your design scheme',
			body: [
				'Following feedback, I will develop the concept into a full Design Scheme, covering all the items set out in the project brief and in line with your budget.',
				'The Design Scheme is presented as an interactive mood board showing all products and finishes, which are linked to your personalised shopping list, where you can review, approve and leave feedback on individual items.',
				'I will talk you through the Design Scheme and shopping list on a video call, where we can discuss any feedback or questions you have. The tier price includes two rounds of revisions to the Design Scheme.'
			]
		},
		{
			title: 'Bring your space to life',
			body: [
				'Once you approve your Design Scheme, your final shopping list is ready for you to start purchasing the items in your scheme, using your exclusive trade discounts.',
				'If you have chosen the Full Scheme tier, you can book a final consultation with me to support you as you bring your design to life - we can discuss any design issues that you are experiencing, as well as styling, picture hanging, finishing touches and where to source further items. I can also introduce you to my trusted tradespeople, if you need recommendations.'
			]
		}
	],
	tradeHeading: 'Trade Discounts',
	tradeText: [
		'I have long-standing relationships with the brands I love most, and I share my trade discounts with my clients.'
	],
	tiersHeading: 'Service Tiers',
	tiers: [
		{
			name: 'Foundations',
			price: 'From £1,695 + VAT',
			summary:
				'If you want a comprehensive design scheme that’s perfectly tailored to your needs, this one’s for you.',
			features: [
				'Kick-off consultation with Holly',
				'Furniture Layout',
				'Concept Design',
				'Full Design Scheme (8 key items)',
				'4 x rounds of revisions',
				'Interactive shopping list',
				'Access to trade discounts',
				'The process: up to 8 weeks'
			],
			highlight: false
		},
		{
			name: 'Full Scheme',
			price: '£2,495 + VAT',
			summary: 'Everything in Foundations, plus unlimited items and additional support from Holly.',
			features: [
				'Everything in Foundations',
				'Unlimited key items',
				'Free samples posted to you',
				'Final consultation with Holly for finishing touches and extra support',
				'Introductions to trusted tradespeople',
				'The process: up to 8 weeks + final consultation within 4 weeks of Design Scheme approval'
			],
			highlight: true
		}
	],
	tiersNote:
		'Rooms over 4.5 x 4.5m in size and multi-functional spaces may incur an additional fee.',
	callLabel: 'Book an introductory call',
	faqs: [
		{
			question: 'What happens on an introductory call?',
			answer: [
				'When you book a call, I’ll ask you to complete a short questionnaire about your project so that I can come to our conversation with a good understanding of your home and what you need help with.',
				'During the call, you’ll have the opportunity to ask any questions, get a feel for how the service works, and make sure it feels right for you before committing. I’ll also recommend the tier that I think is best suited to your project and your needs.'
			]
		},
		{
			question: 'Need help with something that’s not on the list?',
			answer: [
				'No problem at all. Book an introductory call and use the short questionnaire to tell me a little about what you need. We can discuss it together on the call, and afterwards I’ll put together a bespoke quote tailored to your project and exactly the level of help you need.'
			],
			linkLabel: 'book your call'
		}
	],
	onSitePromoHeading: 'Looking for a more hands-on service?',
	onSitePromoText: [
		'If you would like my team to manage the purchasing and installation of the items in your design scheme - including having bespoke upholstery and curtains made up for you - we offer an on-site service, where we take care of everything for you. We also offer support with joinery, bathrooms, kitchens and full renovations.'
	],
	onSitePromoLink: { label: 'Find out more', href: '/on-site-interior-design' }
};

// ─── Membership ───────────────────────────────────────────────────────────────

export const membership = {
	eyebrow: 'Monthly membership',
	heading: 'Home Schooled',
	status: 'Monthly masterclass and Q&A. Coming soon',
	image: img('eal-86540.jpg'),
	intro: [
		'A monthly membership for those who love decorating their own homes but would welcome a little more confidence, clarity and expert guidance along the way. With a live Q&A, a recorded masterclass and a growing library of ideas and practical resources, you’ll have me as your sounding board as you create a layered, lived-in home that feels truly your own.'
	],
	features: [
		{ title: 'Live Q&A', body: 'Once a month, bring your rooms and questions.' },
		{
			title: 'Masterclass',
			body: 'A new lesson every month, focussing on your most pressing decorating dilemmas'
		},
		{
			title: 'The library',
			body: 'Every past session, whenever you need it, plus an archive of helpful resources'
		}
	],
	waitlistLabel: 'Join the waitlist'
};

// ─── Contact, journal, portfolio ──────────────────────────────────────────────

export const contact = {
	eyebrow: 'Contact',
	heading: 'Tell me about your project',
	intro: [
		'Get in touch if you would like to enquire about my Remote or On Site Design services.',
		'If you need help deciding which of my services is for you, please tell me a bit about your project and your budget - I can help you decide on the most suitable choice.'
	]
};

export const journal = { eyebrow: 'Journal', heading: 'Notes on what makes a home' };
export const portfolio = { eyebrow: 'Portfolio', heading: 'Selected projects' };

// ─── Testimonials ─────────────────────────────────────────────────────────────

export const testimonials = [
	{
		id: 'testimonial-sara',
		headline: 'Holly has been outstanding in understanding our vision for the house.',
		quote:
			'She has combined her expertise in design with all the practical considerations we required. She has done a fantastic job of selecting fabrics that we absolutely love but would never have found on our own. Her exceptional attention to detail has made the process a huge success and we would not hesitate to work with her again.',
		name: 'Sara',
		location: 'Yorkshire',
		service: 'Remote Design client',
		order: 1
	},
	{
		id: 'testimonial-will',
		headline: 'Our home now feels warm and calming, full of character.',
		quote:
			'Holly has an incredible eye for colour, and the joinery additions she designed have completely changed the way we use the house. She is thoughtful, professional and warm - I would recommend her to anyone who is doing work to their interiors - especially if they do not feel confident about interior design. She is a joy to work with.',
		name: 'Will',
		location: 'London',
		order: 2
	},
	{
		id: 'testimonial-allie',
		headline: 'A truly gifted designer...I loved everything.',
		quote:
			'Holly layers pattern in a way that is so natural. She is truly authentic with her style and really listens.',
		name: 'Allie',
		location: 'Portland, USA',
		order: 3
	},
	{
		id: 'testimonial-rachel',
		headline: '',
		quote:
			'I was quite honestly blown away by how much knowledge and good sense you were able to impart... All your suggestions were so thoughtfully considered and I think they’ll make the world of difference. I now feel like I’m approaching my project with a lot more structure which actually makes it much more enjoyable! Thank you.',
		name: 'Rachel',
		service: 'Remote Design client',
		order: 4
	},
	{
		id: 'testimonial-alice',
		headline: '',
		quote:
			'I approached Holly because I needed support with pulling a few schemes together and felt utterly overwhelmed by all of the choice out there. I know what I love but I don’t know how to put it all together. Holly was fast to understand what aspects I was struggling with and very quickly got me out of being stuck in the limbo of not making decisions. I wouldn’t hesitate to recommend Holly to friends and family. She is super talented and really understands interiors and how fabrics work together.',
		name: 'Alice',
		service: 'Remote Design client',
		order: 5
	}
];

// ─── Press ────────────────────────────────────────────────────────────────────

export const press = [
	{
		id: 'press-house-and-garden',
		publication: 'House & Garden',
		logo: { file: 'press-house-and-garden.png', alt: 'House & Garden' },
		order: 1
	},
	{
		id: 'press-telegraph',
		publication: 'The Telegraph',
		logo: { file: 'press-telegraph.png', alt: 'The Telegraph' },
		order: 2
	}
];

// ─── Projects ─────────────────────────────────────────────────────────────────

const eal = [
	86486, 86490, 86492, 86488, 86493, 86495, 86503, 86498, 86499, 86500, 86501, 86502, 86505, 86506,
	86507, 86508, 86509, 86511, 86512, 86513, 86515, 86516, 86517, 86523, 86524, 86543, 86525, 86527,
	86529, 86530, 86531, 86532, 86533, 86535, 86539, 86540, 86542
].map((n) => `eal-${n}.jpg`);
const ham = [
	86447, 86448, 86449, 86453, 86456, 86457, 86459, 86464, 86465, 86466, 86468, 86469, 86471, 86472
].map((n) => `ham-${n}.jpg`);

export const projects = [
	{
		id: 'project-east-london-apartment',
		title: 'East London Apartment',
		slug: 'east-london-apartment',
		location: 'East London',
		rooms: 'Hall, bedroom, sitting room and dining corner',
		cover: img('eal-86531.jpg'),
		lead: img('eal-86495.jpg'),
		gallery: eal.map((f) => img(f)),
		order: 1
	},
	{
		id: 'project-hampshire-arts-and-crafts-house',
		title: 'Hampshire Arts & Crafts House',
		slug: 'hampshire-arts-and-crafts-house',
		location: 'Hampshire',
		rooms: 'Bedrooms and bathroom',
		cover: img('ham-86447.jpg'),
		lead: null,
		gallery: ham.map((f) => img(f)),
		order: 2
	}
];

// Five landscape frames for the home page hero, each with a portrait crop for phones.
export const heroSlides = [
	{
		id: 'hero-1',
		desktop: img('eal-86495.jpg'),
		mobile: img('eal-86505.jpg'),
		project: 'project-east-london-apartment',
		order: 1
	},
	{
		id: 'hero-2',
		desktop: img('eal-86529.jpg'),
		mobile: img('eal-86530.jpg'),
		project: 'project-east-london-apartment',
		order: 2
	},
	{
		id: 'hero-3',
		desktop: img('eal-86493.jpg'),
		mobile: img('eal-86503.jpg'),
		project: 'project-east-london-apartment',
		order: 3
	},
	{
		id: 'hero-4',
		desktop: img('eal-86535.jpg'),
		mobile: img('eal-86532.jpg'),
		project: 'project-east-london-apartment',
		order: 4
	},
	{
		id: 'hero-5',
		desktop: img('eal-86507.jpg'),
		mobile: img('eal-86506.jpg'),
		project: 'project-east-london-apartment',
		order: 5
	}
];
