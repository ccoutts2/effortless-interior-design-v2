import { heroSlide } from './documents/heroSlide';
import { legalPage } from './documents/legalPage';
import { page } from './documents/page';
import { post } from './documents/post';
import { pressItem } from './documents/pressItem';
import { project } from './documents/project';
import { testimonial } from './documents/testimonial';
import { imageWithAlt, responsiveImage } from './objects/imageWithAlt';
import { link } from './objects/link';
import { richText, simpleText } from './objects/richText';
import { seo } from './objects/seo';
import { sections } from './sections';
import { singletons } from './singletons';

export const schemaTypes = [
	imageWithAlt,
	responsiveImage,
	seo,
	link,
	richText,
	simpleText,
	...sections,
	...singletons,
	project,
	post,
	testimonial,
	pressItem,
	heroSlide,
	page,
	legalPage
];
