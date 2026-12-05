type SanityRule = { required: () => SanityRule };

export default {
  name: 'article',
  title: 'Article',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule: SanityRule) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule: SanityRule) => Rule.required(),
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Home Buying', value: 'buying' },
          { title: 'Home Selling', value: 'selling' },
          { title: 'Investing', value: 'investing' },
          { title: 'Realtor Growth', value: 'realtor-growth' },
          { title: 'Market News', value: 'market-news' },
        ],
      },
      validation: (Rule: SanityRule) => Rule.required(),
    },
    {
      name: 'excerpt',
      title: 'Excerpt',
      type: 'text',
      validation: (Rule: SanityRule) => Rule.required(),
    },
    {
      name: 'content',
      title: 'Content',
      type: 'blockContent',
      validation: (Rule: SanityRule) => Rule.required(),
    },
    {
      name: 'publishedAt',
      title: 'Published At',
      type: 'datetime',
      validation: (Rule: SanityRule) => Rule.required(),
    },
    {
      name: 'readTime',
      title: 'Read Time (e.g. "7 min")',
      type: 'string',
      validation: (Rule: SanityRule) => Rule.required(),
    },
  ],
}