import { visionTool } from '@sanity/vision';
import { defineConfig, type DocumentActionComponent, type Template } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './schemaTypes';
import { singletonTypes } from './schemaTypes/singletons';
import { structure } from './structure';

const shared = {
	projectId: '0lcys4od',
	plugins: [structureTool({ structure }), visionTool()],
	schema: {
		types: schemaTypes,
		// Singletons can't be created from "New document" or duplicated/deleted.
		templates: (templates: Template[]) => templates.filter((t) => !singletonTypes.has(t.schemaType))
	},
	document: {
		actions: (input: DocumentActionComponent[], context: { schemaType: string }) =>
			singletonTypes.has(context.schemaType)
				? input.filter(
						({ action }) => action && ['publish', 'discardChanges', 'restore'].includes(action)
					)
				: input
	}
};

export default defineConfig([
	{
		...shared,
		name: 'production',
		title: 'Effortless Interior Design',
		basePath: '/production',
		dataset: 'production'
	},
	{
		...shared,
		name: 'development',
		title: 'Effortless (development)',
		basePath: '/development',
		dataset: 'development'
	}
]);
