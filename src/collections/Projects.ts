import type { CollectionConfig } from 'payload'

export const Projects: CollectionConfig = {
  slug: 'projects',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'location', 'year'],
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
      name: 'category',
      type: 'select',
      required: true,
      label: 'Kategorie',
      options: [
        { label: 'Tiefbau', value: 'tiefbau' },
        { label: 'Kanalbau im Tiefbau', value: 'kanalbau' },
        { label: 'Pflasterung', value: 'pflaster' },
        { label: 'Abbrucharbeiten', value: 'abbruch' },
        { label: 'Außenanlagen', value: 'garten' },
        { label: 'Fernwärme-Hausanschlüsse', value: 'fernwaerme' },
      ],
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
      label: 'Beschreibung',
    },
    {
      name: 'content',
      type: 'richText',
      label: 'Inhalt',
    },
    {
      name: 'location',
      type: 'text',
      label: 'Standort',
    },
    {
      name: 'year',
      type: 'number',
      label: 'Jahr',
    },
    {
      name: 'featuredImage',
      type: 'upload',
      relationTo: 'media',
      required: true,
      label: 'Hauptbild',
    },
    {
      name: 'gallery',
      type: 'array',
      label: 'Galerie',
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'caption',
          type: 'text',
          label: 'Bildunterschrift',
        },
      ],
    },
    {
      name: 'featured',
      type: 'checkbox',
      label: 'Hervorgehoben',
      defaultValue: false,
      admin: {
        position: 'sidebar',
      },
    },
  ],
}
