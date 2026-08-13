export default {
  name: 'agency',
  title: 'Agenzia',
  type: 'document',
  __experimental_formPreviewTitle: false,
  fields: [
    {
      name: 'name',
      title: 'Ragione sociale',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'logo',
      title: 'Logo',
      type: 'image',
      options: {hotspot: true},
    },
    {
      name: 'description',
      title: 'Chi siamo',
      type: 'array',
      of: [{type: 'block'}],
    },
    {
      name: 'vatNumber',
      title: 'Partita IVA',
      type: 'string',
    },
    {
      name: 'email',
      title: 'Email generale',
      type: 'string',
      validation: (Rule) => Rule.email(),
    },
    {
      name: 'phone',
      title: 'Telefono generale',
      type: 'string',
    },
    {
      name: 'socialLinks',
      title: 'Social',
      type: 'object',
      fields: [
        {name: 'facebook', title: 'Facebook', type: 'url'},
        {name: 'instagram', title: 'Instagram', type: 'url'},
        {name: 'linkedin', title: 'LinkedIn', type: 'url'},
        {name: 'whatsapp', title: 'WhatsApp', type: 'string', description: 'Numero in formato internazionale, es. +39...'},
      ],
    },
  ],
  preview: {
    prepare() {
      return {title: 'Impostazioni agenzia'}
    },
  },
}
