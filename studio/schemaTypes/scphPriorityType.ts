import {defineArrayMember, defineField, defineType, getPublishedId} from 'sanity'
import {
  resolveScphRelatedWorkHref,
  SCPH_RELATED_WORK_CATEGORIES,
} from '../../src/lib/scph-priority-related-work'

export const scphPriorityType = defineType({
  name: 'scphPriority',
  title: 'SCPH 2027–2030 priority',
  type: 'document',
  description:
    'Publish only approved content. The new priorities appear publicly when all six slots are filled by complete published documents.',
  fields: [
    defineField({
      name: 'slot',
      title: 'Display slot',
      type: 'number',
      description: 'Sets the order and mockup colour. Use each slot exactly once.',
      options: {
        list: [
          {title: '1 — #E5243B', value: 1},
          {title: '2 — #4C9F38', value: 2},
          {title: '3 — #FCC30B', value: 3},
          {title: '4 — #FD6925', value: 4},
          {title: '5 — #DD1367', value: 5},
          {title: '6 — #0A97D9', value: 6},
        ],
      },
      validation: (rule) =>
        rule.required().integer().min(1).max(6).custom(async (slot, context) => {
          if (!Number.isInteger(slot) || !slot || slot < 1 || slot > 6) return true
          const id = context.document?._id ? getPublishedId(context.document._id) : ''
          const occupied = await context.getClient({apiVersion: '2024-01-01'}).fetch<boolean>(
            'count(*[_type == "scphPriority" && slot == $slot && _id != $id]) > 0',
            {id, slot},
            {perspective: 'published'},
          )
          return !occupied || 'This slot already has a published priority. Edit that document instead.'
        }),
    }),
    defineField({
      name: 'name',
      title: 'Approved name',
      type: 'string',
      validation: (rule) =>
        rule.required().custom((value) => Boolean(value?.trim()) || 'Enter the approved name.'),
    }),
    defineField({
      name: 'slug',
      title: 'Public URL slug',
      type: 'slug',
      options: {source: 'name'},
      validation: (rule) =>
        rule.required().custom((value) =>
          /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value?.current ?? '')
            ? true
            : 'Use lowercase letters, numbers and single hyphens between words.',
        ),
    }),
    defineField({
      name: 'summary',
      title: 'Card summary',
      description: 'Approved copy for the card and the opening of the detail page.',
      type: 'text',
      rows: 3,
      validation: (rule) =>
        rule.required().custom((value) => Boolean(value?.trim()) || 'Enter the approved summary.'),
    }),
    defineField({
      name: 'body',
      title: 'Detail copy',
      description: 'Optional approved copy that expands on the summary. Separate paragraphs with blank lines.',
      type: 'text',
      rows: 8,
    }),
    defineField({
      name: 'icon',
      title: 'Approved icon',
      type: 'image',
      description: 'Upload the whole icon; any supplied attribution is shown beside it.',
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative text',
          description: 'Describe information the icon adds. Leave blank if it only repeats the nearby name.',
          type: 'string',
        }),
        defineField({
          name: 'credit',
          title: 'Credit',
          description: 'Enter the exact attribution whenever the artwork requires credit.',
          type: 'string',
        }),
      ],
      validation: (rule) => rule.required().assetRequired(),
    }),
    defineField({
      name: 'relatedWork',
      title: 'Related work',
      description: 'Optional. Add approved SCPH work with a real public destination. Drag items to reorder within a category.',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'scphPriorityRelatedWork',
          type: 'object',
          fields: [
            defineField({
              name: 'category',
              type: 'string',
              options: {list: SCPH_RELATED_WORK_CATEGORIES.map(({title, value}) => ({title, value}))},
              validation: (rule) =>
                rule.required().custom((category) =>
                  SCPH_RELATED_WORK_CATEGORIES.some(({value}) => value === category) ||
                  'Choose an event, publication or policy brief.',
                ),
            }),
            defineField({
              name: 'title',
              type: 'string',
              validation: (rule) =>
                rule.required().custom((value) => Boolean(value?.trim()) || 'Enter the item title.'),
            }),
            defineField({
              name: 'description',
              type: 'text',
              description: 'Optional. Briefly explain what readers will find at the link.',
              rows: 2,
            }),
            defineField({
              name: 'href',
              title: 'Public link',
              type: 'string',
              description: 'Use an existing on-site path starting with / or a full https:// or http:// URL.',
              validation: (rule) =>
                rule.required().custom((value) =>
                  Boolean(resolveScphRelatedWorkHref(value)) || 'Enter a valid on-site path or HTTP(S) URL.',
                ),
            }),
            defineField({
              name: 'thumbnail',
              type: 'image',
              description: 'Optional. The image is shown whole. Supply attribution wherever required.',
              validation: (rule) =>
                rule.custom((value) => !value || Boolean(value.asset?._ref) || 'Upload a thumbnail or clear the field.'),
              fields: [
                defineField({
                  name: 'alt',
                  title: 'Alternative text',
                  type: 'string',
                  validation: (rule) =>
                    rule.required().custom((value) => Boolean(value?.trim()) || 'Describe the thumbnail.'),
                }),
                defineField({name: 'credit', title: 'Credit', type: 'string'}),
              ],
            }),
          ],
          preview: {
            select: {title: 'title', category: 'category', media: 'thumbnail'},
            prepare({title, category, media}) {
              return {
                title: title || 'Untitled item',
                subtitle: SCPH_RELATED_WORK_CATEGORIES.find(({value}) => value === category)?.title,
                media,
              }
            },
          },
        }),
      ],
    }),
  ],
  orderings: [
    {title: 'Display slot', name: 'slotAsc', by: [{field: 'slot', direction: 'asc'}]},
  ],
  preview: {
    select: {title: 'name', slot: 'slot', media: 'icon'},
    prepare({title, slot, media}) {
      return {title, subtitle: slot ? `Slot ${slot}` : 'No slot selected', media}
    },
  },
})
