export default {
  name: 'agent',
  title: 'Agente',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Nome e cognome',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      options: {source: 'name', maxLength: 96},
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'photo',
      title: 'Foto',
      type: 'image',
      options: {hotspot: true},
    },
    {
      name: 'role',
      title: 'Ruolo',
      type: 'string',
      description: 'Es. Agente immobiliare, Responsabile vendite, Titolare',
    },
    {
      name: 'phone',
      title: 'Telefono',
      type: 'string',
    },
    {
      name: 'email',
      title: 'Email',
      type: 'string',
      validation: (Rule) => Rule.email(),
    },
    {
      name: 'bio',
      title: 'Bio',
      type: 'array',
      of: [{type: 'block'}],
    },
    {
      name: 'agency',
      title: 'Agenzia/Sede',
      type: 'reference',
      to: [{type: 'office'}],
    },
    {
      name: 'active',
      title: 'Attivo',
      type: 'boolean',
      initialValue: true,
    },
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'role',
      media: 'photo',
    },
  },
}
