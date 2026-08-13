export const deskStructure = (S) =>
  S.list()
    .title('Contenuti')
    .items([
      S.listItem()
        .title('Home')
        .id('homeSettings')
        .child(
          S.document().schemaType('homeSettings').documentId('homeSettings').title('Home'),
        ),
      S.listItem()
        .title('Agenzia')
        .id('agency')
        .child(S.document().schemaType('agency').documentId('agency').title('Agenzia')),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (item) => item.getId() !== 'agency' && item.getId() !== 'homeSettings',
      ),
    ])
