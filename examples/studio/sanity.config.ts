import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from './schemas';
import { createPageTreeDocumentList } from '@q42/sanity-plugin-page-tree';
import { pageTreeConfig } from './page-tree.config';

export default defineConfig({
  name: 'default',
  title: 'Sanity plugin page tree',
  projectId: process.env.SANITY_STUDIO_PROJECT_ID as string,
  dataset: 'production',
  plugins: [
    structureTool({
      structure: S =>
        S.list()
          .title('Website')
          .items([
            S.listItem()
              .title('Pages')
              .child(
                createPageTreeDocumentList(S, {
                  config: pageTreeConfig,
                  extendDocumentList: builder =>
                    builder.id('pages').title('Pages')
                }),
              ),
          ]),
    }),
    visionTool(),
  ],
  schema: {
    types: schemaTypes,
  },
});
