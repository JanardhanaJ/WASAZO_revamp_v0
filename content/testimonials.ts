import { Testimonial } from './types';

// No real, permission-cleared testimonial quotes have been supplied yet.
// Every entry is isPlaceholder:true — TestimonialCard renders a neutral
// placeholder state rather than a fabricated quote attributed to a real client.
export const testimonials: Testimonial[] = [
  { id: 'testimonial-1', authorName: 'Client review coming soon', quote: '', isPlaceholder: true },
  { id: 'testimonial-2', authorName: 'Client review coming soon', quote: '', isPlaceholder: true },
  { id: 'testimonial-3', authorName: 'Client review coming soon', quote: '', isPlaceholder: true },
];
