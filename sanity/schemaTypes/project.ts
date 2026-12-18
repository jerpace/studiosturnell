import { defineType, defineField } from 'sanity';

// One document per project on the Work page. This is the whole point of
// moving off static pages: adding a new project is filling out this form,
// not building a new page by hand.
export default defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    defineField({
      name: 'client',
      title: 'Client name',
      description: 'Shown above the project name on the Work page gallery card.',
      type: 'localeString',
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'localeString',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'URL slug',
      type: 'slug',
      options: { source: 'title.en' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'localeText',
    }),
    defineField({
      name: 'thumbnail',
      title: 'Work grid thumbnail',
      description: '7:5 — upload at 1400×1000. Used on desktop and mobile. Leave the lower-left clear for the hover caption.',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'heroImage',
      title: 'Project hero image',
      description: '16:9 — upload at 2560×1440.',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'overlayImages',
      title: 'Project gallery images',
      description: '16:10 — upload at 2400×1500. Four for the desktop layout.',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
    }),
    defineField({
      name: 'order',
      title: 'Display order',
      type: 'number',
      description: 'Lower numbers show first on the Work page.',
    }),
  ],
  preview: {
    select: { title: 'title.en', media: 'thumbnail' },
  },
});
