import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

export const metadata = {
  title: 'About Dr. Maya Reynolds | Trauma-Informed Psychotherapist',
  description: 'Learn more about Dr. Maya Reynolds, PsyD, a trauma-informed psychotherapist specializing in PTSD treatment and anxiety disorders in Santa Monica.',
}

export default function About() {
  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-secondary to-background">
        <div className="max-w-6xl mx-auto">
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-primary mb-6 text-balance">
            About Dr. Maya Reynolds
          </h1>
          <p className="text-xl text-foreground/80 max-w-3xl leading-relaxed">
            A compassionate, trauma-informed psychotherapist dedicated to helping clients heal and build resilience through evidence-based therapeutic approaches.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/dr-maya-headshot.jpg"
                alt="Dr. Maya Reynolds professional headshot"
                width={500}
                height={600}
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Content */}
            <div className="space-y-6">
              <div>
                <h2 className="font-heading text-3xl font-bold text-primary mb-4">
                  My Journey as a Therapist
                </h2>
                <p className="text-lg text-foreground/80 leading-relaxed">
                  With over 8 years of clinical experience, I've dedicated my career to helping individuals navigate trauma, anxiety, and life transitions. My approach is rooted in evidence-based practices and a deep commitment to your wellbeing.
                </p>
              </div>

              <div>
                <h3 className="font-heading text-2xl font-bold text-primary mb-3">
                  Education & Training
                </h3>
                <p className="text-lg text-foreground/80 leading-relaxed mb-4">
                  I completed my doctoral training at Pacifica Graduate Institute, a renowned center for depth psychology and somatic healing. I'm trained in Somatic Experiencing (SE), a powerful approach for processing trauma at the nervous system level.
                </p>
                <ul className="space-y-2 text-foreground/80">
                  <li className="flex items-start gap-3">
                    <span className="text-accent mt-1">✓</span>
                    <span>PhD in Depth Psychology, Pacifica Graduate Institute</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent mt-1">✓</span>
                    <span>Somatic Experiencing (SE) trained and certified</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent mt-1">✓</span>
                    <span>Specialization in trauma-informed care</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-heading text-2xl font-bold text-primary mb-3">
                  My Approach
                </h3>
                <p className="text-lg text-foreground/80 leading-relaxed">
                  I believe healing happens when we create a safe, non-judgmental space where your whole self can be fully expressed. Through somatic-informed therapy, we'll work together to understand how trauma lives in your body and develop practices to restore felt safety and resilience.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading text-4xl font-bold text-primary mb-16 text-center">
            What I Value
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card rounded-lg p-8 border border-border">
              <h3 className="font-heading text-2xl font-bold text-primary mb-4">
                Compassion
              </h3>
              <p className="text-foreground/80 leading-relaxed">
                Meeting you exactly where you are with genuine care and non-judgment. Your experience matters, and your healing journey is unique.
              </p>
            </div>

            <div className="bg-card rounded-lg p-8 border border-border">
              <h3 className="font-heading text-2xl font-bold text-primary mb-4">
                Evidence-Based Practice
              </h3>
              <p className="text-foreground/80 leading-relaxed">
                Using proven therapeutic approaches and staying current with research to provide you with the most effective care available.
              </p>
            </div>

            <div className="bg-card rounded-lg p-8 border border-border">
              <h3 className="font-heading text-2xl font-bold text-primary mb-4">
                Empowerment
              </h3>
              <p className="text-foreground/80 leading-relaxed">
                Supporting you to discover your own strength and agency. Healing is a collaborative process where you're the expert of your own experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading text-4xl font-bold text-primary mb-6">
            Ready to Begin Your Journey?
          </h2>
          <p className="text-xl text-foreground/80 mb-10 leading-relaxed">
            I'd love to connect and discuss how therapy can support your healing and growth.
          </p>
          <Link
            href="/book-now"
            className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-10 py-4 rounded-lg font-semibold hover:opacity-90 transition-opacity text-lg"
          >
            Book Appointment
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
