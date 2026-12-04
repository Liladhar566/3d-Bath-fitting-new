import { siteConfig } from '@/config/site'

export interface EnquiryData {
  name: string
  phone: string
  email: string
  product: string
  message: string
}

let hasWarnedDev = false

export async function submitEnquiry(data: EnquiryData): Promise<void> {
  const { googleFormUrl, fields } = siteConfig.enquiry
  const isConfigured =
    Boolean(googleFormUrl) &&
    Boolean(fields.name) &&
    Boolean(fields.phone) &&
    Boolean(fields.email) &&
    Boolean(fields.product) &&
    Boolean(fields.message)

  if (isConfigured) {
    const body = new URLSearchParams({
      [fields.name]: data.name,
      [fields.phone]: data.phone,
      [fields.email]: data.email,
      [fields.product]: data.product,
      [fields.message]: data.message,
    })

    await fetch(googleFormUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body,
    })
    return
  }

  if (import.meta.env.DEV && !hasWarnedDev) {
    hasWarnedDev = true
    console.warn(
      '[enquiryService] Google Forms enquiry is not configured in siteConfig.enquiry. Simulating successful submission.'
    )
  }
}
