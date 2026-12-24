export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  image?: string;
  sample?: boolean;
};


export const testimonials: Testimonial[] = [
  {
    name: "Rohan Mehta",
    image: "/testimonials/rohan.png",
    role: "Finance Manager",
    company: "Greenfield Traders",
    quote: "GST returns used to take us days of reconciling spreadsheets. Now everything flows from the books, and filing is a routine task instead of a scramble.",
  },
  {
    name: "Priya Nair",
    image: "/testimonials/priya.png",
    role: "Managing Partner",
    company: "Nair & Co. Chartered Accountants",
    quote: "We handle many clients, and having accounting, TDS and DSC signing in one place saves our team a lot of back and forth.",
  },
  {
    name: "Amit Verma",
    image: "/testimonials/amit.png",
    role: "Operations Head",
    company: "Verma Logistics",
    quote: "Attendance, approvals and documents finally live in one workspace. The team picked it up quickly and the support has been responsive.",
  },
  {
    name: "Sneha Kulkarni",
    image: "/testimonials/sneha.png",
    role: "Founder",
    company: "Kulkarni Home Studio",
    quote: "Setup was handled for us, including moving our old data. We were invoicing from the new system within the first week.",
  },
];
