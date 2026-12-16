import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { allTeslas } from '../lib/teslaData'
import InventoryGrid from '../components/InventoryGrid'

export const metadata: Metadata = {
  title: 'Used Tesla & Rivian for Sale in Kamloops | The EV Store',
  description: 'Pre-owned Tesla and Rivian vehicles at The EV Store, 419 Mount Paul Way, Kamloops, BC. Call 250-828-8761 to ask about availability.',
}


export default function CarsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black">
      <Header />
      
      <main className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Vehicles for Sale
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Browse our selection of quality pre-owned Tesla and Rivian vehicles. Each vehicle is inspected and comes with a detailed history report.
            </p>
          </div>

          {/* Availability notice */}
          <div className="mb-8 p-5 bg-cyan-500/10 border border-cyan-400/30 rounded-xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-gray-300">
              Our inventory changes often. Contact us to see what&apos;s available right now, or to find a specific Tesla or Rivian.
            </p>
            <Link
              href="/contact"
              className="px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-bold rounded-full text-center whitespace-nowrap"
            >
              Ask About Availability
            </Link>
          </div>

          <InventoryGrid cars={allTeslas} />
        </div>
      </main>

      <Footer />
    </div>
  )
}
