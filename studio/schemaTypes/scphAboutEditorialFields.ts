import {defineArrayMember, defineField} from 'sanity'

export const scphAboutEditorialFields = [
  defineField({
    name: 'founders',
    title: 'Founders',
    type: 'array',
    description: 'Optional. Add only approved names, titles and portraits, in display order.',
    of: [
      defineArrayMember({
        name: 'founder',
        type: 'object',
        fields: [
          defineField({name: 'name', type: 'string', validation: (rule) => rule.required()}),
          defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
          defineField({
            name: 'photo',
            type: 'image',
            options: {hotspot: true},
            validation: (rule) => rule.required().assetRequired(),
            fields: [defineField({name: 'credit', title: 'Photo credit', type: 'string'})],
          }),
        ],
        preview: {select: {title: 'name', subtitle: 'title', media: 'photo'}},
      }),
    ],
  }),
  defineField({name: 'historyBody', title: 'How It Started', type: 'text', rows: 5}),
  defineField({name: 'whereNowBody', title: 'Where We Are Today', type: 'text', rows: 5}),
  defineField({name: 'goals2030Body', title: 'Goals for 2030', type: 'text', rows: 5}),
  defineField({name: 'centreBody', title: 'Our Centre copy', type: 'text', rows: 5}),
  defineField({
    name: 'centreGallery',
    title: 'Our Centre gallery',
    type: 'array',
    description: 'Optional. Add only approved images and include photo credits where required.',
    of: [
      defineArrayMember({
        type: 'image',
        validation: (rule) => rule.required().assetRequired(),
        fields: [
          defineField({
            name: 'alt',
            title: 'Alternative text',
            type: 'string',
            validation: (rule) => rule.required(),
          }),
          defineField({name: 'caption', type: 'string'}),
          defineField({name: 'credit', title: 'Photo credit', type: 'string'}),
        ],
      }),
    ],
  }),
  defineField({
    name: 'contactMapEmbedUrl',
    title: 'Contact map embed URL',
    type: 'url',
    description:
      'Optional. Confirm the location against the published footer address. In Google Maps, use Share → Embed a map and paste only the iframe src URL.',
    validation: (rule) =>
      rule.uri({scheme: ['https']}).custom((value) => {
        if (!value) return true
        try {
          const url = new URL(value)
          if (['www.google.com', 'google.com'].includes(url.hostname) &&
            url.pathname === '/maps/embed' && url.searchParams.has('pb')) return true
        } catch {
          // Show the same guidance for malformed URLs.
        }
        return 'Use the Google Maps Share → Embed a map URL.'
      }),
  }),
]
