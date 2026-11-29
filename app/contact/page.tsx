import type { Metadata } from 'next'
import ContactSection from '@/components/contact/ContactSection'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Sai Praveen Korubilli for collaborations, internship opportunities, or interesting conversations.',
}

export default function ContactPage() {
  return (
    <div className="pt-[72px]">
      <ContactSection />
    </div>
  )
}
