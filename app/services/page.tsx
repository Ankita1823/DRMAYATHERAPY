import Link from 'next/link'
import { CheckCircle2, Clock, Shield, MessageSquare, ArrowRight } from 'lucide-react'

export const metadata = {
  title: 'Services | Dr. Maya Reynolds Psychotherapy',
  description: 'Discover the therapy services offered by Dr. Maya Reynolds, including trauma therapy, anxiety treatment, and life transition counseling in Santa Monica.',
}

export default function Services() {
  const services = [
    {
      title: 'Trauma Processing & Recovery',
      icon: Shield,
      description: 'Specialized therapy for PTSD and complex trauma using evidence-based somatic approaches. I help you process past experiences safely and build post-traumatic growth.',
      details: [
        'PTSD and trauma recovery',
        'Childhood trauma healing',
        'Somatic trauma release',
        'Complex trauma processing',
      ],
    },
    {
      title: 'Anxiety & Panic Disorders',
      icon: MessageSquare,
      description: 'Comprehensive treatment for anxiety, panic attacks, and related disorders. Learn to regulate your nervous system and reclaim peace in daily life.',
      details: [
        'Generalized anxiety disorder',
        'Panic disorder treatment',
        'Social anxiety support',
        'Nervous system regulation',
      ],
    },
    {
      title: 'Life Transitions & Growth',
      icon: Clock,
      description: 'Navigate major life changes with clarity and confidence. From relationships to career shifts, find resilience and meaning during transitions.',
      details: [
        'Relationship challenges',
        'Career transitions',
        'Life purpose exploration',
        'Personal development',
      ],
    },
  ]

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-secondary to-background">
        <div className="max-w-6xl mx-auto">
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-primary mb-6 text-balance">
            Therapy Services
          </h1>
          <p className="text-xl text-foreground/80 max-w-3xl leading-relaxed">
            Evidence-based, compassionate therapy tailored to your unique needs and healing journey. Whether you're dealing with trauma, anxiety, or life transitions, I'm here to support you.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, idx) => {
              const IconComponent = service.icon
              return (
                <div
                  key={idx}
                  className="bg-card rounded-lg border border-border p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-14 h-14 bg-accent/20 rounded-full flex items-center justify-center mb-6">
                    <IconComponent className="w-7 h-7 text-accent" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-primary mb-4">
                    {service.title}
                  </h3>
                  <p className="text-foreground/80 leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <ul className="space-y-3">
                    {service.details.map((detail, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-foreground/75">
                        <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-1" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading text-4xl font-bold text-primary mb-10 text-center">
            My Therapeutic Approach
          </h2>

          <div className="space-y-8">
            <div>
              <h3 className="font-heading text-2xl font-bold text-primary mb-4">
                Trauma-Informed Care
              </h3>
              <p className="text-lg text-foreground/80 leading-relaxed">
                Understanding how trauma affects your nervous system, brain, and body. I create a safe environment where healing can occur naturally, respecting your pace and autonomy.
              </p>
            </div>

            <div>
              <h3 className="font-heading text-2xl font-bold text-primary mb-4">
                Somatic Therapy
              </h3>
              <p className="text-lg text-foreground/80 leading-relaxed">
                Recognizing that trauma and emotions live in the body. Through body-aware practices, we help your nervous system release stuck patterns and access natural healing capacity.
              </p>
            </div>

            <div>
              <h3 className="font-heading text-2xl font-bold text-primary mb-4">
                Depth Psychology
              </h3>
              <p className="text-lg text-foreground/80 leading-relaxed">
                Exploring the deeper layers of your psyche to understand patterns, beliefs, and unconscious processes that shape your life. This foundational work creates lasting transformation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Session Format Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading text-4xl font-bold text-primary mb-10 text-center">
            Session Options
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-card rounded-lg border border-border p-8">
              <h3 className="font-heading text-2xl font-bold text-primary mb-4">
                In-Person Sessions
              </h3>
              <p className="text-foreground/80 leading-relaxed mb-6">
                Meet in my warm, private office in Santa Monica. A comfortable, healing environment designed to support your therapy work.
              </p>
              <ul className="space-y-2 text-sm text-foreground/75">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-accent rounded-full" />
                  Private, confidential space
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-accent rounded-full" />
                  60-minute sessions
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-accent rounded-full" />
                  Flexible scheduling
                </li>
              </ul>
            </div>

            <div className="bg-card rounded-lg border border-border p-8">
              <h3 className="font-heading text-2xl font-bold text-primary mb-4">
                Telehealth Sessions
              </h3>
              <p className="text-foreground/80 leading-relaxed mb-6">
                Connect via secure video from the comfort of your home. Ideal for busy schedules or if travel is challenging.
              </p>
              <ul className="space-y-2 text-sm text-foreground/75">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-accent rounded-full" />
                  Secure, HIPAA-compliant platform
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-accent rounded-full" />
                  60-minute sessions
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-accent rounded-full" />
                  Same effective care
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading text-4xl font-bold text-primary mb-6">
            Ready to Start Your Healing?
          </h2>
          <p className="text-xl text-foreground/80 mb-10 leading-relaxed">
            Contact me to schedule your free 20-minute consultation. No obligation—just a chance to connect and see if we're a good fit.
          </p>
          <Link
            href="/book-now"
            className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-10 py-4 rounded-lg font-semibold hover:opacity-90 transition-opacity text-lg"
          >
            Book Now
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
