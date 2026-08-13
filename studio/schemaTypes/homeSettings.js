const propertyTypeList = [
  {title: 'Appartamento', value: 'apartment'},
  {title: 'Attico', value: 'penthouse'},
  {title: 'Villa', value: 'villa'},
  {title: 'Casa indipendente', value: 'house'},
  {title: 'Ufficio', value: 'office'},
  {title: 'Locale commerciale', value: 'commercial'},
  {title: 'Terreno', value: 'land'},
  {title: 'Box/Garage', value: 'garage'},
]

export default {
  name: 'homeSettings',
  title: 'Home',
  type: 'document',
  fields: [
    {
      name: 'heroProperties',
      title: 'Immobili in evidenza (collage iniziale)',
      description:
        'Scegli esattamente 3 immobili per il collage in cima alla home. Ordine: 1° = sinistra, 2° = centro (quello che si espande), 3° = destra. Se lasciato vuoto, vengono usati automaticamente i 3 immobili più recenti.',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'property'}]}],
      validation: (Rule) => Rule.max(3).error('Massimo 3 immobili: sinistra, centro, destra.'),
    },
    {
      name: 'categoryOrder',
      title: 'Ordine tipologie (sezione a scorrimento)',
      description:
        'Aggiungi le tipologie e trascinale per definire in che sequenza appaiono nella sezione a scorrimento della home. Le tipologie non presenti tra gli immobili pubblicati vengono ignorate automaticamente. Se lasciato vuoto, l\'ordine è automatico.',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'categoryOrderItem',
          fields: [
            {
              name: 'type',
              title: 'Tipologia',
              type: 'string',
              options: {list: propertyTypeList},
              validation: (Rule) => Rule.required(),
            },
          ],
          preview: {
            select: {type: 'type'},
            prepare({type}) {
              const label = propertyTypeList.find((t) => t.value === type)?.title ?? type
              return {title: label}
            },
          },
        },
      ],
    },
  ],
  preview: {
    prepare() {
      return {title: 'Impostazioni Home'}
    },
  },
}
