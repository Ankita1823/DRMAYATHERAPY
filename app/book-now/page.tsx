import BookNowClient from './book-now-client'

export const metadata = {
  title: 'Book an Appointment | Dr. Maya Reynolds, PsyD',
  description: 'Schedule your therapy session with Dr. Maya Reynolds. Free 20-minute consultation. In-person and teletherapy options available. Trauma-informed psychotherapy in Santa Monica.',
  keywords: 'book therapy, schedule appointment, therapy consultation, Santa Monica therapist, Dr. Maya Reynolds',
}

export default function BookNowPage() {
  return <BookNowClient />
}
