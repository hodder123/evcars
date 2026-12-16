import type { Metadata } from 'next'
import Header from '../components/Header'
import Footer from '../components/Footer'

export const metadata: Metadata = {
  title: 'Privacy Policy | The EV Store Kamloops',
  description: 'How The EV Store in Kamloops, BC handles the personal information you share through our website.',
}

// Change this one line if privacy questions should go to a different address.
const PRIVACY_EMAIL = 'theevstore@gmail.com'

const sections = [
  {
    heading: 'What we collect',
    paragraphs: [
      'You can browse this website without telling us who you are. We only collect personal information when you choose to send it to us.',
      'When you use our contact form, you give us your first and last name, email address, phone number (optional), the topic you are asking about and your message. When you call or email us directly, we receive whatever you choose to share in that call or email.',
    ],
  },
  {
    heading: 'How your message reaches us',
    paragraphs: [
      'Depending on how the form is set up, sending it either opens your own email app with your message filled in, so it is sent from your email account, or passes your message to a form service that emails it to us.',
    ],
  },
  {
    heading: 'How we use it',
    paragraphs: [
      'We use your information only to answer your question and to help with what you asked about, such as a vehicle, a test drive, service or parts. We do not sell or rent your information, and we do not add you to a mailing list unless you ask us to.',
    ],
  },
  {
    heading: 'Cookies and tracking',
    paragraphs: [
      'This website does not use advertising or analytics cookies, and it does not track you across other websites.',
      'Like most websites, our hosting provider, Vercel, keeps standard technical logs, such as IP addresses and the pages requested, to deliver the site and keep it secure.',
      'Our Facebook and Instagram links take you to those services, which have their own privacy policies.',
    ],
  },
  {
    heading: 'How long we keep it',
    paragraphs: [
      'We keep your messages for as long as we need them to help you, and for any longer period the law requires, for example for sales records.',
    ],
  },
  {
    heading: 'Your choices',
    paragraphs: [
      'You can ask us what personal information we hold about you, ask us to correct it, or ask us to delete it where we are not required to keep it. We handle personal information in line with British Columbia\'s Personal Information Protection Act.',
    ],
  },
]

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black">
      <Header />

      <main className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Privacy Policy</h1>
          <p className="text-gray-500 mb-10">Last updated December 2026</p>

          {sections.map((section) => (
            <section key={section.heading} className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-3">{section.heading}</h2>
              {section.paragraphs.map((p, i) => (
                <p key={i} className="text-gray-400 mb-3 leading-relaxed">{p}</p>
              ))}
            </section>
          ))}

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-3">Contact us</h2>
            <p className="text-gray-400 leading-relaxed">
              Questions about your privacy can go to{' '}
              <a href={`mailto:${PRIVACY_EMAIL}`} className="text-cyan-400 hover:text-cyan-300">{PRIVACY_EMAIL}</a>,
              {' '}by phone at <a href="tel:2508288761" className="text-cyan-400 hover:text-cyan-300">250-828-8761</a>,
              {' '}or by mail to The EV Store, 419 Mount Paul Way, Kamloops, BC.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
