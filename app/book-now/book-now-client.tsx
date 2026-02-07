'use client'

import React from "react"

import { useState } from 'react'
import { Calendar, Clock, MapPin, Phone, CheckCircle2, ArrowRight } from 'lucide-react'

export default function BookNowClient() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    preferredDate: '',
    preferredTime: '',
    sessionType: 'initial',
    concerns: '',
  })

  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.fullName.trim()) newErrors.fullName = 'Name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email'
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required'
    if (!formData.preferredDate) newErrors.preferredDate = 'Date is required'
    if (!formData.preferredTime) newErrors.preferredTime = 'Time is required'
    
    return newErrors
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    
    const newErrors = validateForm()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      setSubmitStatus('error')
      setTimeout(() => setSubmitStatus('idle'), 3000)
      return
    }

    setSubmitStatus('success')
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      preferredDate: '',
      preferredTime: '',
      sessionType: 'initial',
      concerns: '',
    })
    setTimeout(() => setSubmitStatus('idle'), 4000)
  }

  const today = new Date().toISOString().split('T')[0]
  const maxDate = new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section - Centered */}
      <section className="pt-20 pb-16 px-6 bg-gradient-to-b from-secondary via-background to-background relative overflow-hidden min-h-[40vh] flex items-center justify-center">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/4 rounded-full -mr-40 -mt-32 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/4 rounded-full -ml-40 -mb-20 blur-3xl"></div>
        
        <div className="max-w-3xl mx-auto relative z-10 text-center w-full">
          <div className="space-y-6">
            <p className="text-accent font-semibold uppercase tracking-wider text-sm">Start Your Journey</p>
            <h1 className="text-5xl md:text-6xl font-bold text-primary leading-tight text-balance">
              Take the First Step Toward Healing
            </h1>
            <p className="text-lg md:text-xl text-foreground/80 leading-relaxed mx-auto">
              Schedule a therapy session with Dr. Maya Reynolds. Begin with a complimentary 20-minute consultation.
            </p>
          </div>
        </div>
      </section>

      {/* Office Showcase Section - Centered Images */}
      <section className="py-20 md:py-28 px-6 bg-gradient-to-b from-background to-secondary/10 flex items-center justify-center">
        <div className="w-full max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">A Welcoming Space</h2>
            <p className="text-lg text-foreground/80">Discover our calm, professional therapy environment</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Office Image 1 */}
            <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <img
                src="/images/office1.jpeg"
                alt="Modern therapy office with comfortable seating and natural light"
                className="w-full h-96 object-cover"
              />
            </div>

            {/* Office Image 2 */}
            <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <img
                src="/images/office2.jpeg"
                alt="Professional therapy office with built-in shelving and calming decor"
                className="w-full h-96 object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 max-w-4xl mx-auto">
            <div className="text-center">
              <CheckCircle2 className="w-8 h-8 text-accent mx-auto mb-3" />
              <p className="font-semibold text-foreground mb-2">Private & Confidential</p>
              <p className="text-sm text-foreground/70">Safe space for open conversation</p>
            </div>
            <div className="text-center">
              <CheckCircle2 className="w-8 h-8 text-accent mx-auto mb-3" />
              <p className="font-semibold text-foreground mb-2">Comfortable Environment</p>
              <p className="text-sm text-foreground/70">Welcoming atmosphere designed for healing</p>
            </div>
            <div className="text-center">
              <CheckCircle2 className="w-8 h-8 text-accent mx-auto mb-3" />
              <p className="font-semibold text-foreground mb-2">Professional Care</p>
              <p className="text-sm text-foreground/70">Expert therapist with years of experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Centered CTA Section */}
      <section className="py-20 md:py-32 px-6 bg-background flex items-center justify-center min-h-[calc(100vh-200px)]">
        <div className="w-full max-w-3xl">
          {/* Booking Form Card - Centered */}
          <div className="bg-card rounded-3xl p-8 md:p-16 border border-border shadow-lg hover:shadow-2xl transition-all duration-300 mx-auto">
            <div className="text-center mb-12">
              <p className="text-accent font-semibold uppercase tracking-wider text-sm mb-4">Schedule Your Session</p>
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-5 text-balance">Ready to Get Started?</h2>
              <p className="text-lg text-foreground/75 leading-relaxed">
                Complete the form below and we'll contact you within 24 hours.
              </p>
            </div>

            {submitStatus === 'success' && (
              <div className="mb-8 p-4 bg-primary/10 border border-primary/30 rounded-lg flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-primary">Appointment Requested!</p>
                  <p className="text-sm text-foreground/80">We'll contact you within 24 hours to confirm.</p>
                </div>
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-700 font-medium">Please correct the errors below</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-7">
              {/* Name */}
              <div className="space-y-2.5">
                <label htmlFor="fullName" className="block text-sm font-semibold text-foreground">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className={`w-full px-5 py-3 rounded-lg border bg-background transition-colors focus:outline-none focus:ring-2 focus:ring-accent ${
                    errors.fullName ? 'border-red-300' : 'border-border'
                  }`}
                  placeholder="Your full name"
                />
                {errors.fullName && <p className="text-red-600 text-xs mt-1.5">{errors.fullName}</p>}
              </div>

              {/* Email */}
              <div className="space-y-2.5">
                <label htmlFor="email" className="block text-sm font-semibold text-foreground">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-5 py-3 rounded-lg border bg-background transition-colors focus:outline-none focus:ring-2 focus:ring-accent ${
                    errors.email ? 'border-red-300' : 'border-border'
                  }`}
                  placeholder="your@email.com"
                />
                {errors.email && <p className="text-red-600 text-xs mt-1.5">{errors.email}</p>}
              </div>

              {/* Phone */}
              <div className="space-y-2.5">
                <label htmlFor="phone" className="block text-sm font-semibold text-foreground">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`w-full px-5 py-3 rounded-lg border bg-background transition-colors focus:outline-none focus:ring-2 focus:ring-accent ${
                    errors.phone ? 'border-red-300' : 'border-border'
                  }`}
                  placeholder="(805) 555-0128"
                />
                {errors.phone && <p className="text-red-600 text-xs mt-1.5">{errors.phone}</p>}
              </div>

              {/* Session Type */}
              <div className="space-y-2.5">
                <label htmlFor="sessionType" className="block text-sm font-semibold text-foreground">
                  Session Type
                </label>
                <select
                  id="sessionType"
                  name="sessionType"
                  value={formData.sessionType}
                  onChange={handleChange}
                  className="w-full px-5 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <option value="initial">Initial Consultation (Free - 20 min)</option>
                  <option value="followup">Follow-up Session (50 min)</option>
                  <option value="extended">Extended Session (90 min)</option>
                  <option value="teletherapy">Teletherapy Session (50 min)</option>
                </select>
              </div>

              {/* Date and Time Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2.5">
                  <label htmlFor="preferredDate" className="block text-sm font-semibold text-foreground">
                    Preferred Date *
                  </label>
                  <input
                    type="date"
                    id="preferredDate"
                    name="preferredDate"
                    value={formData.preferredDate}
                    onChange={handleChange}
                    min={today}
                    max={maxDate}
                    className={`w-full px-5 py-3 rounded-lg border bg-background transition-colors focus:outline-none focus:ring-2 focus:ring-accent ${
                      errors.preferredDate ? 'border-red-300' : 'border-border'
                    }`}
                  />
                  {errors.preferredDate && <p className="text-red-600 text-xs mt-1.5">{errors.preferredDate}</p>}
                </div>
                <div className="space-y-2.5">
                  <label htmlFor="preferredTime" className="block text-sm font-semibold text-foreground">
                    Preferred Time *
                  </label>
                  <input
                    type="time"
                    id="preferredTime"
                    name="preferredTime"
                    value={formData.preferredTime}
                    onChange={handleChange}
                    min="09:00"
                    max="17:00"
                    className={`w-full px-5 py-3 rounded-lg border bg-background transition-colors focus:outline-none focus:ring-2 focus:ring-accent ${
                      errors.preferredTime ? 'border-red-300' : 'border-border'
                    }`}
                  />
                  {errors.preferredTime && <p className="text-red-600 text-xs mt-1.5">{errors.preferredTime}</p>}
                </div>
              </div>

              {/* Concerns */}
              <div className="space-y-2.5">
                <label htmlFor="concerns" className="block text-sm font-semibold text-foreground">
                  What brings you in? (Optional)
                </label>
                <textarea
                  id="concerns"
                  name="concerns"
                  value={formData.concerns}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-5 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                  placeholder="Tell us a bit about what you'd like to explore in therapy..."
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-accent text-accent-foreground py-4 rounded-lg font-semibold hover:opacity-90 transition-all duration-300 text-lg flex items-center justify-center gap-2 hover:shadow-lg mt-8 mb-4"
              >
                Book Now
                <ArrowRight className="w-5 h-5" />
              </button>

              <p className="text-sm text-foreground/60 text-center">
                Your information is kept confidential and secure.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Support Information Cards - Centered Grid */}
      <section className="py-20 md:py-24 px-6 bg-gradient-to-b from-background to-secondary/20 flex items-center justify-center min-h-screen">
        <div className="w-full max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">What to Expect</h2>
            <p className="text-lg text-foreground/80">Essential information about your appointment</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Session Information Card */}
            <div className="bg-gradient-to-br from-secondary to-secondary/50 rounded-2xl p-8 border border-border/50 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-center">
              <h3 className="text-xl font-bold text-primary mb-7 text-center">Session Information</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                  <div className="text-center w-full">
                    <p className="font-semibold text-sm text-foreground">Duration</p>
                    <p className="text-sm text-foreground/70 mt-1">20-90 minutes per session</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                  <div className="text-center w-full">
                    <p className="font-semibold text-sm text-foreground">Location</p>
                    <p className="text-sm text-foreground/70 mt-1">Santa Monica, CA & Online</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Calendar className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                  <div className="text-center w-full">
                    <p className="font-semibold text-sm text-foreground">Availability</p>
                    <p className="text-sm text-foreground/70 mt-1">Monday–Friday, 9 AM–5 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Prefer to Call Card */}
            <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl p-8 border border-primary/20 hover:shadow-md transition-all duration-300 flex flex-col justify-center items-center text-center">
              <h3 className="text-xl font-bold text-primary mb-6">Prefer to Call?</h3>
              <a
                href="tel:+1-805-555-0128"
                className="inline-flex items-center gap-3 text-accent hover:text-accent/80 transition-colors font-semibold text-lg mb-6"
              >
                <Phone className="w-6 h-6" />
                (805) 555-0128
              </a>
              <p className="text-sm text-foreground/70">
                We respond within 24 hours on business days.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section - Centered */}
      <section className="py-20 md:py-28 px-6 bg-gradient-to-br from-secondary/50 via-background to-primary/5 flex items-center justify-center min-h-screen">
        <div className="w-full max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Why Choose Dr. Maya Reynolds
            </h2>
            <p className="text-lg text-foreground/80">Professional excellence and compassionate care</p>
          </div>

          <div className="space-y-8 max-w-2xl mx-auto">
            <div className="flex gap-4 justify-center">
              <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
              <div className="text-center">
                <p className="font-semibold text-foreground mb-1">Licensed Professional</p>
                <p className="text-sm text-foreground/70">Doctorate in Clinical Psychology with specialized training</p>
              </div>
            </div>
            <div className="flex gap-4 justify-center">
              <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
              <div className="text-center">
                <p className="font-semibold text-foreground mb-1">Evidence-Based Methods</p>
                <p className="text-sm text-foreground/70">Proven therapeutic approaches tailored to your needs</p>
              </div>
            </div>
            <div className="flex gap-4 justify-center">
              <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
              <div className="text-center">
                <p className="font-semibold text-foreground mb-1">Complete Confidentiality</p>
                <p className="text-sm text-foreground/70">100% HIPAA compliant with strict privacy protections</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="text-5xl font-bold text-accent mb-3">8+</div>
              <p className="font-semibold text-foreground">Years of Experience</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-accent mb-3">500+</div>
              <p className="font-semibold text-foreground">Clients Supported</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-accent mb-3">100%</div>
              <p className="font-semibold text-foreground">HIPAA Secure</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section - Centered */}
      <section className="py-24 md:py-32 px-6 bg-gradient-to-b from-background via-secondary to-background flex items-center justify-center">
        <div className="w-full max-w-4xl">
          <div className="text-center mb-20">
            <p className="text-accent font-semibold uppercase tracking-wider text-sm mb-5">Have Questions?</p>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Commonly Asked Questions
            </h2>
            <p className="text-lg text-foreground/80 leading-relaxed">We've answered the questions we hear most often to help you feel confident about booking.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 max-w-3xl mx-auto">
            {[
              {
                q: 'How long is the first session?',
                a: 'The initial consultation is 20 minutes and completely free. This gives us time to discuss your needs and see if we\'re a good fit.'
              },
              {
                q: 'Do you offer online sessions?',
                a: 'Yes! I offer secure teletherapy sessions via video. Choose whichever format works best for your lifestyle.'
              },
              {
                q: 'What if I need to reschedule?',
                a: 'No problem. You can reschedule up to 24 hours before your appointment with no penalty.'
              },
              {
                q: 'Is everything confidential?',
                a: 'Absolutely. All sessions are fully confidential and HIPAA compliant. Your privacy is my priority.'
              },
              {
                q: 'Do you accept insurance?',
                a: 'I work with many major insurance providers. Please call to verify your specific coverage.'
              },
              {
                q: 'How quickly can I get an appointment?',
                a: 'Most new clients can be scheduled within 1-2 weeks. Book a time that works for you above.'
              }
            ].map((faq, index) => (
              <div key={index} className="bg-card rounded-2xl p-7 border border-border hover:shadow-lg transition-all duration-300">
                <h3 className="font-semibold text-foreground mb-4 text-base">{faq.q}</h3>
                <p className="text-foreground/80 leading-relaxed text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
