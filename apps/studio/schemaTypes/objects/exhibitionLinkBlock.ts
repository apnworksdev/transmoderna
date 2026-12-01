import { LinkIcon } from '@sanity/icons';
import { defineField, defineType } from 'sanity';

export const exhibitionLinkBlockType = defineType({
  name: 'exhibitionLinkBlock',
  title: 'Link / virtual experience',
  type: 'object',
  icon: LinkIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'Optional heading shown with the block.'
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3
    }),
    defineField({
      name: 'url',
      title: 'Destination URL',
      type: 'url',
      description:
        'Full URL (https://…) or a site path (/experiences/…) to the HTML page or virtual experience.',
      validation: (Rule) =>
        Rule.required().uri({ scheme: ['http', 'https'], allowRelative: true })
    }),
    defineField({
      name: 'display',
      title: 'Display',
      type: 'string',
      options: {
        list: [
          { title: 'Button', value: 'link' },
          { title: 'Embed on the page', value: 'embed' }
        ],
        layout: 'radio'
      },
      initialValue: 'link',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'buttonLabel',
      title: 'Button label',
      type: 'string',
      description: 'Defaults to “Enter experience”.'
    }),
    defineField({
      name: 'previewImage',
      title: 'Preview image',
      type: 'image',
      description: 'Shown behind the button in link mode.',
      options: { hotspot: true },
      hidden: ({ parent }) => parent?.display !== 'link',
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt text',
          type: 'string'
        })
      ]
    }),
    defineField({
      name: 'openIn',
      title: 'Button opens',
      type: 'string',
      description:
        'Full-screen page keeps the visitor on transmoderna.net with a Back button to this exhibition.',
      options: {
        list: [
          { title: 'Full-screen page on this site', value: 'page' },
          { title: 'Destination in a new tab', value: 'newTab' },
          { title: 'Destination in the same tab', value: 'sameTab' }
        ],
        layout: 'radio'
      },
      initialValue: 'page'
    })
  ],
  preview: {
    select: { title: 'title', url: 'url', display: 'display', media: 'previewImage' },
    prepare({ title, url, display, media }) {
      return {
        title: title || (display === 'embed' ? 'Embedded experience' : 'Button'),
        subtitle: url,
        media
      };
    }
  }
});
