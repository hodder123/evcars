import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import { blogPosts, getBlogPostById } from '../../lib/blogPosts'
import { Calendar, User, ArrowLeft, Phone } from 'lucide-react'

interface PageProps {
  params: { id: string }
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ id: post.id.toString() }))
}

export function generateMetadata({ params }: PageProps): Metadata {
  const post = getBlogPostById(params.id)
  if (!post) return {}
  return {
    title: `${post.title} | The EV Store Kamloops`,
    description: post.excerpt,
  }
}

export default function BlogPostPage({ params }: PageProps) {
  const post = getBlogPostById(params.id)

  if (!post) {
    notFound()
  }

  const others = blogPosts.filter((p) => p.id !== post.id)

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black">
      <Header />

      <main className="pt-28 pb-16 px-4 sm:px-6 lg:px-8">
        <article className="max-w-3xl mx-auto">
          <Link
            href="/blog"
            className="inline-flex items-center text-gray-400 hover:text-cyan-400 transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Link>

          <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-gray-400">
            <span className="px-3 py-1 bg-cyan-500/10 text-cyan-400 rounded-full">{post.category}</span>
            <span>{post.readTime}</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">{post.title}</h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-8">
            <div className="flex items-center space-x-1">
              <User className="w-4 h-4" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span>{post.date}</span>
            </div>
          </div>

          <p className="text-lg text-gray-300 mb-10 leading-relaxed">{post.intro}</p>

          {post.sections.map((section) => (
            <section key={section.heading} className="mb-10">
              <h2 className="text-2xl font-bold text-white mb-4">{section.heading}</h2>
              {section.paragraphs?.map((p, i) => (
                <p key={i} className="text-gray-400 mb-4 leading-relaxed">{p}</p>
              ))}
              {section.bullets && (
                <ul className="space-y-3 mb-4">
                  {section.bullets.map((b, i) => (
                    <li key={i} className="flex text-gray-400 leading-relaxed">
                      <span className="text-cyan-400 mr-3">•</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-white font-medium">Have a question about a Tesla?</p>
            <div className="flex flex-wrap gap-3">
              <a href="tel:2508288761" className="inline-flex items-center px-5 py-3 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold rounded-lg transition-colors">
                <Phone className="w-4 h-4 mr-2" />
                250-828-8761
              </a>
              <Link href="/contact" className="inline-flex items-center px-5 py-3 border border-cyan-500 text-cyan-400 hover:bg-cyan-500/10 font-semibold rounded-lg transition-colors">
                Send a Message
              </Link>
            </div>
          </div>

          <div className="mt-12">
            <h2 className="text-xl font-bold text-white mb-4">More from the blog</h2>
            <ul className="space-y-3">
              {others.map((p) => (
                <li key={p.id}>
                  <Link href={`/blog/${p.id}`} className="text-cyan-400 hover:text-cyan-300 transition-colors">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  )
}
