export type SiblingsData = {
  brothers: string[]
  sisters: string[]
}

export type CustomSectionItem = {
  key: string
  value: string
}

export type CustomSection = {
  title: string
  items: CustomSectionItem[]
}

export type BiodataProfile = {
  id: string
  user_id: string
  full_name: string
  gender: string | null
  dob: string | null
  height: string | null
  weight: string | null
  blood_group: string | null
  religion: string | null
  caste: string | null
  sub_caste: string | null
  gotra: string | null
  mother_tongue: string | null
  languages_known: string | null
  jain_self_saka: string | null
  jain_self_saka_location: string | null
  jain_mama_ji_saka: string | null
  jain_mama_ji_saka_location: string | null
  jain_dada_ji_saka: string | null
  jain_dada_ji_saka_location: string | null
  jain_nani_ji_saka: string | null
  jain_nani_ji_saka_location: string | null
  education: string | null
  occupation: string | null
  income: string | null
  father_name: string | null
  mother_name: string | null
  siblings: string | null
  siblings_data: SiblingsData | null
  contact_number: string | null
  address: string | null
  about_me: string | null
  custom_sections: CustomSection[] | null
  created_at: string
  updated_at: string
}

export type BiodataPhoto = {
  id: string
  biodata_id: string
  url: string
  is_primary: boolean
  sort_order: number
  created_at: string
}

export type BiodataFormValues = {
  full_name: string
  gender: string
  dob: string
  height: string
  weight: string
  blood_group: string
  religion: string
  caste: string
  sub_caste: string
  gotra: string
  mother_tongue: string
  languages_known: string
  jain_self_saka: string
  jain_self_saka_location: string
  jain_mama_ji_saka: string
  jain_mama_ji_saka_location: string
  jain_dada_ji_saka: string
  jain_dada_ji_saka_location: string
  jain_nani_ji_saka: string
  jain_nani_ji_saka_location: string
  education: string
  occupation: string
  income: string
  father_name: string
  mother_name: string
  siblings_data: SiblingsData
  contact_number: string
  address: string
  about_me: string
  custom_sections: CustomSection[]
}
