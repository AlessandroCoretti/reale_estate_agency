export default {
  name: 'office',
  title: 'Sede',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Nome sede',
      type: 'string',
      description: 'Es. Sede di Milano, Sede centrale',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'isMainOffice',
      title: 'Sede principale',
      type: 'boolean',
      initialValue: false,
    },
    {
      name: 'address',
      title: 'Indirizzo',
      type: 'object',
      fields: [
        {name: 'street', title: 'Via e numero civico', type: 'string'},
        {name: 'city', title: 'Città', type: 'string', validation: (Rule) => Rule.required()},
        {name: 'province', title: 'Provincia', type: 'string'},
        {name: 'postalCode', title: 'CAP', type: 'string'},
        {name: 'region', title: 'Regione', type: 'string'},
      ],
    },
    {
      name: 'location',
      title: 'Posizione sulla mappa',
      type: 'geopoint',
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
      name: 'openingHours',
      title: 'Orari di apertura',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'openingHoursSlot',
          fields: [
            {
              name: 'days',
              title: 'Giorni',
              type: 'string',
              description: 'Es. Lun - Ven, Sabato',
            },
            {
              name: 'hours',
              title: 'Orario',
              type: 'string',
              description: 'Es. 9:00 - 13:00, 15:00 - 19:00',
            },
          ],
          preview: {
            select: {title: 'days', subtitle: 'hours'},
          },
        },
      ],
    },
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'address.city',
    },
  },
}
