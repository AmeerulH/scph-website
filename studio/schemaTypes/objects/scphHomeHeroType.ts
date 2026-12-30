import {defineField, defineType} from 'sanity'

/** Hero copy and optional slideshow on the SCPH home page. */
export const scphHomeHeroType = defineType({
  name: 'scphHomeHero',
  title: 'Home hero',
  type: 'object',
  fields: [
    defineField({
      name: 'headlinePrefix',
      title: 'Headline line 1',
      type: 'string',
      description: 'First line of the hero title, e.g. “Sunway Centre for”.',
      initialValue: 'Sunway Centre for',
    }),
    defineField({
      name: 'headlineAccent',
      title: 'Headline line 2 (accent)',
      type: 'string',
      description: 'Second line of the hero title (brand green), e.g. “Planetary Health”.',
      initialValue: 'Planetary Health',
    }),
    defineField({
      name: 'tagline',
      title: 'Tagline',
      type: 'string',
      initialValue: 'Where knowledge meets action',
    }),
    defineField({
      name: 'body',
      title: 'Intro paragraph',
      type: 'text',
      rows: 5,
      initialValue:
        'A "Think-and-Do" tank, committed to research and advocacy that advances planetary health through three priority areas: healthy cities, health-centred decarbonisation, and driving an education revolution.',
    }),
    defineField({
      name: 'photos',
      title: 'Hero photos',
      type: 'array',
      description:
        'Use the first position for your current team group photo. Visitors switch photos manually. Leave empty to show the built-in team photo. Landscape 4:3 works best.',
      of: [
        {
          type: 'image',
          validation: (rule) => rule.required().assetRequired(),
          fields: [
            defineField({
              name: 'alt',
              title: 'Alternative text',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'credit',
              title: 'Photo credit',
              type: 'string',
              description: 'Include any required photographer or source credit.',
            }),
          ],
        },
      ],
    }),
  ],
})
