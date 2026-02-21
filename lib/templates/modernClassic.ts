export type TemplateField = {
  key: string
  label: string
  removable: boolean
  /** Optional condition string — evaluated in TemplateRenderer, not here */
  condition?: string
}

export type TemplateSection = {
  id: string
  title: string
  fields: TemplateField[]
  layout: 'grid' | 'full'
  /** Optional condition — same tokens as TemplateField.condition */
  condition?: string
  /** Hide the section divider title */
  titleHidden?: boolean
  /** Merge this section's fields into the header panel instead of a separate section */
  mergedInHeader?: boolean
}

export type TemplateConfig = {
  id: string
  name: string
  description: string
  category: string
  sections: TemplateSection[]
}

export const modernClassic: TemplateConfig = {
  id: 'modern-classic',
  name: 'Modern Classic',
  description: 'A clean, elegant biodata with a traditional Indian touch. Perfect for all communities.',
  category: 'Classic',
  sections: [
    {
      id: 'header',
      title: 'Header',
      layout: 'grid',
      fields: [
        { key: 'photo', label: 'Photo', removable: true },
        { key: 'full_name', label: 'Full Name', removable: false },
        { key: 'religion', label: 'Religion', removable: true },
        { key: 'dob', label: 'Date of Birth', removable: true },
        { key: 'age', label: 'Age', removable: true },
        { key: 'caste', label: 'Caste', removable: true },
      ],
    },
    {
      id: 'basic_info',
      title: 'Personal Details',
      layout: 'grid',
      mergedInHeader: true,
      fields: [
        { key: 'gender', label: 'Gender', removable: true },
        { key: 'height', label: 'Height', removable: true },
        { key: 'weight', label: 'Weight', removable: true },
        { key: 'blood_group', label: 'Blood Group', removable: true },
        { key: 'sub_caste', label: 'Sub-caste', removable: true },
        { key: 'gotra', label: 'Gotra', removable: true },
        { key: 'mother_tongue', label: 'Mother Tongue', removable: true },
        { key: 'languages_known', label: 'Languages Known', removable: true },
      ],
    },
    {
      id: 'jain_saka',
      title: 'Saka Details',
      layout: 'grid',
      condition: 'religion_jain',
      fields: [
        { key: 'jain_self_saka', label: 'Self Saka', removable: true },
        { key: 'jain_mama_ji_saka', label: 'Mama Ji Saka', removable: true },
        { key: 'jain_dada_ji_saka', label: 'Dada Ji Saka', removable: true },
        { key: 'jain_nani_ji_saka', label: 'Nani Ji Saka', removable: true },
      ],
    },
    {
      id: 'education',
      title: 'Education & Career',
      layout: 'grid',
      fields: [
        { key: 'education', label: 'Education', removable: true },
        { key: 'occupation', label: 'Occupation', removable: true },
        { key: 'income', label: 'Annual Income', removable: true },
      ],
    },
    {
      id: 'family',
      title: 'Family Details',
      layout: 'grid',
      fields: [
        { key: 'father_name', label: "Father's Name", removable: true },
        { key: 'mother_name', label: "Mother's Name", removable: true },
        { key: 'siblings_data', label: 'Siblings', removable: true },
        { key: 'contact_number', label: 'Contact', removable: true },
        { key: 'address', label: 'Address', removable: true },
      ],
    },
    {
      id: 'about',
      title: 'About Me',
      layout: 'full',
      fields: [{ key: 'about_me', label: 'About Me', removable: true }],
    },
  ],
}
