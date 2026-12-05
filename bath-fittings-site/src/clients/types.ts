export interface Product {
  id: string
  slug: string
  name: string
  category: string
  price?: string
  image: string
  description: string
  featured?: boolean
  model?: string
  gallery?: string[]
  specifications?: { label: string; value: string }[]
  hidden?: boolean
}

export interface ClientConfig {
  id: string
  brandName: string
  logo: {
    text: string
    image?: string
  }
  tagline: string
  theme?: {
    ivory?: string
    charcoal?: string
    charcoalSoft?: string
    metal?: string
    bronze?: string
    line?: string
  }
  hero: {
    eyebrow: string
    headlineLine1: string
    headlineLine2: string
    description: string
    stages: {
      title: string
      text: string
    }[]
  }
  about: {
    heroStatement: string
    heroText: string
    sections: {
      title: string
      text: string
      image: string
    }[]
  }
  contact: {
    email: string
    phone: string
    address: string
    whatsapp: string
    hours: string[]
    mapEmbedUrl?: string
  }
  social: {
    label: string
    url: string
  }[]
  currency: {
    locale: string
    code: string
  }
  enquiry: {
    googleFormUrl: string
    fields: {
      name: string
      phone: string
      email: string
      product: string
      message: string
    }
  }
}
