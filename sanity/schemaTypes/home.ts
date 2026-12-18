import { defineType, defineField } from 'sanity';

// Singleton — there's only ever one Home document.
// The postcards are also reused on the 404 page.
const imageWithAlt = {
  type: 'image',
  options: { hotspot: true },
  fields: [defineField({ name: 'alt', title: 'Alt text', type: 'string' })],
};

export default defineType({
  name: 'home',
  title: 'Home Page',
  type: 'document',
  fields: [
    defineField({ name: 'headline', title: 'Headline', type: 'localeString' }),
    defineField({
      name: 'postcards',
      title: 'Postcards (desktop carousel)',
      description:
        '16:10 — upload at 2400×1500. Exactly 5, in carousel order: Numru, Voices, Staark, Tal-Kafe, TWPC. Also used on the 404 page. Keep key content away from the centre, where the S-mark passes over.',
      type: 'array',
      of: [imageWithAlt],
      validation: (Rule) => Rule.max(5),
    }),
    defineField({
      name: 'mobileSlides',
      title: 'Mobile background slides',
      description: '2:3 — upload at 1200×1800. Keep the subject in the middle third.',
      type: 'array',
      of: [imageWithAlt],
    }),
  ],
});
