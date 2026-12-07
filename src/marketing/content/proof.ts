/**
 * Numbers and quotes shown as social proof.
 *
 * A stat with `value: null` is hidden. Fill in a number only once it is confirmed from real data,
 * then it shows (and counts up) on the home page.
 * Only add testimonials from real customers or mechanics who agreed to be quoted.
 */
export type Stat = { value: number | null; suffix?: string; decimals?: number; label: string }

export const stats: Stat[] = [
  { value: null, suffix: '+', label: 'jobs completed through the app' },
  { value: null, suffix: '+', label: 'verified mechanics and workshops' },
  { value: null, decimals: 1, suffix: '/5', label: 'average rating from customers' },
]

export type Testimonial = { quote: string; name: string; role: string; avatar?: string }

export const testimonials: Testimonial[] = [
  {
    quote:
      'Found a mechanic the same day. He came to my place, fixed the brake issue, and the price was fair. No more garage runaround.',
    name: 'Livinus Deenor',
    role: 'Car owner, Port Harcourt',
    avatar: '/testimony.jpeg',
  },
  {
    quote:
      'As a mechanic, I get serious jobs and get paid on time. The platform handles the trust side so I can focus on the work.',
    name: 'Nwachukwu Promise',
    role: 'Mechanic, Port Harcourt',
    avatar: '/user.jpeg',
  },
]
