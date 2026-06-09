import type { CollectionConfig } from 'payload'

export const Services: CollectionConfig = {
  slug: 'services',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'order'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Titel',
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
      label: 'Kurzbeschreibung',
    },
    {
      name: 'content',
      type: 'richText',
      label: 'Detaillierter Inhalt',
    },
    {
      name: 'icon',
      type: 'text',
      required: true,
      label: 'Icon Pfad',
      admin: {
        description: 'Pfad zum Icon SVG, z.B. /graphics/heating-pipes-icon.svg',
      },
    },
    {
      name: 'featuredImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Hauptbild',
    },
    {
      name: 'order',
      type: 'number',
      label: 'Reihenfolge',
      defaultValue: 0,
      admin: {
        position: 'sidebar',
      },
    },
  ],
}
