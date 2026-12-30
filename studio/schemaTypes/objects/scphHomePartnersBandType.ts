import {defineField, defineType} from 'sanity'

/**
 * Funders and manually scrollable partners on SCPH home (`/`).
 * Reuses `gtpAboutSponsorLogo` for each row (name, image, optional URL) like GTP About sponsors.
 */
export const scphHomePartnersBandType = defineType({
  name: 'scphHomePartnersBand',
  title: 'Home partners band',
  type: 'object',
  fields: [
    defineField({
      name: 'showBand',
      title: 'Show funders and partners on home page',
      type: 'boolean',
      initialValue: true,
      description:
        'Each row appears only when it has at least one entry with a name and a logo.',
    }),
    defineField({
      name: 'funders',
      title: 'Funder logos',
      type: 'array',
      of: [{type: 'gtpAboutSponsorLogo'}],
      description: 'Optional. Shown in a static Funded By row above the partners.',
    }),
    defineField({
      name: 'title',
      title: 'Section title',
      type: 'string',
      initialValue: 'Building Coalitions for Change',
    }),
    defineField({
      name: 'subtitle',
      title: 'Eyebrow',
      type: 'string',
      initialValue: 'Our Partners',
    }),
    defineField({
      name: 'partners',
      title: 'Partner logos',
      type: 'array',
      of: [{type: 'gtpAboutSponsorLogo'}],
      description:
        'Shown in a manually scrollable row. Leave empty to hide the Partners row.',
    }),
    defineField({
      name: 'noticeBeforeLink',
      title: 'Notice (before link)',
      type: 'text',
      rows: 2,
      hidden: true,
    }),
    defineField({
      name: 'noticeLinkText',
      title: 'Link text',
      type: 'string',
      hidden: true,
    }),
    defineField({
      name: 'noticeLinkHref',
      title: 'Link URL',
      type: 'string',
      hidden: true,
    }),
  ],
})
