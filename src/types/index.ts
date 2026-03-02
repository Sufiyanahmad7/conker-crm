export type PageId = 'home' | 'login' | 'signup' | 'contact-page' | 'features-page'
export type NavigateFn = (page: PageId, sectionId?: string) => void

export interface FeatureDropdownItem {
  icon: string
  label: string
  desc: string
  col: string
  bg: string
}

export interface Feature {
  icon: string
  title: string
  desc: string
  cat: string
  col: string
  bg: string
}

export interface Plan {
  name: string
  price: string
  period: string
  desc: string
  features: string[]
  cta: string
  highlight: boolean
}
