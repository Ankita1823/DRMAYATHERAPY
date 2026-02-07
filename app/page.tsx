import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

export const metadata = {
  title: 'Dr. Maya Reynolds | Trauma-Informed Therapist Santa Monica',
  description: 'Compassionate trauma-informed psychotherapy in Santa Monica. Dr. Maya Reynolds specializes in PTSD, anxiety treatment, and life transitions. Schedule your free consultation today.',
  keywords: 'therapist Santa Monica, trauma therapy, PTSD treatment, anxiety counseling, psychotherapist, mental health',
}

export default function Home() {
  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-secondary to-background">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <p className="text-accent font-semibold uppercase tracking-wider text-sm mb-4">
                  Trauma-Informed Care
                </p>
                <h1 className="font-heading text-5xl md:text-6xl font-bold text-primary leading-tight text-balance">
                  Healing Through Compassionate Therapy
                </h1>
              </div>
              <p className="text-xl text-foreground/80 leading-relaxed max-w-2xl">
                Navigate trauma and life challenges with evidence-based psychotherapy. Dr. Maya Reynolds specializes in helping clients process trauma, regulate their nervous system, and build lasting resilience.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/book-now"
                  className="bg-accent text-accent-foreground px-8 py-4 rounded-lg font-semibold hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2"
                >
                  Book Now
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/services"
                  className="border-2 border-primary text-primary px-8 py-4 rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-colors inline-flex items-center justify-center"
                >
                  Explore Services
                </Link>
              </div>
              <p className="text-sm text-foreground/60">
                Free 20-minute consultation • In-person and telehealth available
              </p>
            </div>

            <div className="hidden md:block rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/images/office1.jpeg"
                alt="Welcoming therapy office with natural light and healing environment"
                width={500}
                height={500}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>


      {/* Office Gallery */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading text-3xl font-bold text-primary mb-8 text-center">
            Our Therapy Space
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-lg overflow-hidden shadow-lg">
              <Image src="/images/office1.jpeg" alt="Therapy office interior" width={800} height={500} className="w-full h-auto object-cover" />
            </div>
            <div className="rounded-lg overflow-hidden shadow-lg">
              <Image src="/images/office2.jpeg" alt="Therapy office seating area" width={800} height={500} className="w-full h-auto object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section id="services" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-6">
              My Services
            </h2>
            <p className="text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed">
              Specialized therapy addressing the root causes of trauma, anxiety, and life challenges
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Trauma Processing & Recovery',
                description: 'Specialized therapy for PTSD and complex trauma using evidence-based somatic approaches to process experiences safely.',
                href: '/services#trauma',
              },
              {
                title: 'Anxiety & Panic Disorders',
                description: 'Comprehensive treatment for anxiety and panic attacks. Learn nervous system regulation and reclaim peace daily.',
                href: '/services#anxiety',
              },
              {
                title: 'Life Transitions & Growth',
                description: 'Navigate major life changes with clarity and confidence. Find resilience and meaning during transitions.',
                href: '/services#transitions',
              },
            ].map((service, idx) => (
              <div key={idx} className="bg-card rounded-lg border border-border p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <h3 className="font-heading text-2xl font-bold text-primary mb-4">
                  {service.title}
                </h3>
                <p className="text-foreground/80 leading-relaxed mb-6">
                  {service.description}
                </p>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 text-accent font-semibold hover:gap-3 transition-all"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-primary font-semibold text-lg hover:text-accent transition-colors"
            >
              View All Services
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section id="about" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/dr-maya-headshot.jpg"
                alt="Dr. Maya Reynolds professional headshot"
                width={400}
                height={500}
                className="w-full h-auto object-cover"
              />
            </div>

            <div className="space-y-6">
              <div>
                <p className="text-accent font-semibold uppercase tracking-wider text-sm mb-4">
                  About Your Therapist
                </p>
                <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-6">
                  Dr. Maya Reynolds, PsyD
                </h2>
              </div>

              <p className="text-lg text-foreground/80 leading-relaxed">
                With over 8 years of clinical experience, Dr. Maya Reynolds specializes in trauma-informed therapy and somatic psychology. Her approach is rooted in evidence-based practices and a deep commitment to your healing.
              </p>

              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-foreground/80">PhD in Depth Psychology, Pacifica Graduate Institute</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-foreground/80">Somatic Experiencing (SE) trained and certified</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-foreground/80">Specialization in trauma-informed and depth psychology</span>
                </li>
              </ul>

              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-accent font-semibold hover:gap-3 transition-all text-lg mt-4"
              >
                Read Full Bio
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Office Section */}
      <section id="office" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-6">
              A Welcoming Office Space
            </h2>
            <p className="text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed">
              Your comfort and safety are paramount. My office in Santa Monica is thoughtfully designed to support healing and growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="rounded-lg overflow-hidden shadow-lg">
              <Image
                src="/images/office1.jpeg"
                alt="Comfortable therapy office with warm lighting and calming environment"
                width={500}
                height={400}
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="rounded-lg overflow-hidden shadow-lg">
              <Image
                src="/images/office2.jpeg"
                alt="Professional consultation room setup for therapy sessions"
                width={500}
                height={400}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Private & Confidential',
                description: 'A completely private space where your personal information and sessions are always protected.',
              },
              {
                title: 'Warm & Inviting',
                description: 'Designed with natural light, plants, and warm tones to create a safe, healing environment.',
              },
              {
                title: 'In-Person & Telehealth',
                description: 'Choose what works best for you. Both formats offer the same quality of care and support.',
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-card rounded-lg border border-border p-6">
                <h3 className="font-heading text-xl font-bold text-primary mb-3">
                  {item.title}
                </h3>
                <p className="text-foreground/80 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-12 text-center">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">
            {[
              {
                q: 'What should I expect in my first session?',
                a: 'Your first session is an opportunity for us to connect and understand your concerns. I\'ll learn about your history and goals while explaining my approach. Sessions are 60 minutes and completely confidential.',
              },
              {
                q: 'Do you offer telehealth?',
                a: 'Yes, I offer both in-person and telehealth (video) sessions. Many clients find telehealth convenient and equally effective. We can discuss which format works best for your needs.',
              },
              {
                q: 'How does trauma-informed therapy work?',
                a: 'Trauma-informed therapy recognizes how trauma affects your nervous system. I use evidence-based techniques to help you process trauma safely while respecting your pace and autonomy.',
              },
              {
                q: 'Are sessions confidential?',
                a: 'Yes. All conversations are protected by therapist-client confidentiality. The only exceptions are situations involving imminent danger, abuse, or when legally required to report.',
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-card rounded-lg border border-border p-8">
                <h3 className="font-heading text-xl font-bold text-primary mb-3">
                  {item.q}
                </h3>
                <p className="text-foreground/80 leading-relaxed">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-6">
            Ready to Begin Your Journey?
          </h2>
          <p className="text-xl text-foreground/80 mb-10 leading-relaxed">
            I'd love to connect and discuss how therapy can support your healing and growth. Let's take the first step together.
          </p>
          <a
            href="tel:+1-805-555-0128"
            className="inline-block bg-accent text-accent-foreground px-10 py-4 rounded-lg font-semibold hover:opacity-90 transition-opacity text-lg"
          >
            Schedule Your Free Consultation
          </a>
          <p className="mt-6 text-sm text-foreground/60">
            20-minute consultation • No commitment required • In-person and telehealth available
          </p>
        </div>
      </section>
    </div>
  )
}
