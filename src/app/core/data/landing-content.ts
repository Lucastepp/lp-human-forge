import { LandingContent } from '../models/landing.models';

export const LANDING_CONTENT: LandingContent = {
  navItems: [
    { label: 'Home', route: '/' },
    { label: 'Websites', route: '/websites' },
    { label: 'Photography', route: '/photography' },
    { label: 'Packages', route: '/', fragment: 'packages' },
    { label: 'Apps', route: '/', fragment: 'apps' },
    { label: 'Start', href: 'mailto:hello@humanforge.studio', variant: 'cta' },
  ],
  hero: {
    eyebrow: 'No clones. No template fatigue. No agency fog.',
    title: 'Human Forge',
    tagline: 'Built by Humans.',
    intro:
      'Websites, brands and business apps shaped around real people, real rooms and real conversations. Custom code for local businesses that refuse to look like everyone else.',
    primaryAction: { label: 'Get a quote', href: 'mailto:hello@humanforge.studio' },
    secondaryAction: { label: 'See packages', href: '#packages' },
    concept: {
      label: 'live concept',
      title: 'Restaurant landing page',
      summary: 'Real food. Real faces. Built to make the phone ring.',
      steps: ['photo', 'copy', 'code', 'ship'],
    },
  },
  proofPoints: [
    {
      text: 'For restaurants, barbers, trades, cafes, salons and founders near London, Medway and beyond.',
    },
    {
      text: 'Local photography and video available when the story needs more than stock images.',
    },
  ],
  pitch: {
    eyebrow: 'The pitch',
    title: 'Your business should not look generated.',
    body:
      'A good small business site should feel like the place it represents: the people, the counter, the work, the noise, the trust. Human Forge turns that into a clean, fast website with a clear reason to call, book or visit.',
  },
  caseStudies: [
    {
      type: 'Restaurant',
      title: 'A menu that feels cooked, not pasted.',
      tone: 'Warm photography, quick booking, map-first mobile flow.',
    },
    {
      type: 'Barber',
      title: 'Local trust before the first appointment.',
      tone: 'Cuts, faces, prices and a booking CTA that stays close.',
    },
    {
      type: 'Trades',
      title: 'Proof, speed and a phone call in two taps.',
      tone: 'Service areas, before/after work and a clear quote path.',
    },
  ],
  packagesHeading: {
    eyebrow: 'Packages',
    title: 'Start small, still look serious.',
  },
  packages: [
    {
      name: 'One-Day Landing',
      price: 'from GBP 299',
      summary: 'A sharp page for a real local business that needs to look alive fast.',
      features: ['Custom layout', 'Mobile first', 'Contact CTA', 'Local SEO basics'],
    },
    {
      name: 'Identity Landing',
      price: 'from GBP 499',
      summary: 'Website plus a starter visual identity, built around the shape of the business.',
      features: ['Logo direction', 'Color system', 'Copy cleanup', 'Launch support'],
    },
    {
      name: 'Small Business Site',
      price: 'from GBP 799',
      summary: 'A multi-page site for services, menus, galleries, proof, contact and search.',
      features: ['5 core pages', 'Gallery or menu', 'Analytics ready', 'Performance pass'],
    },
    {
      name: 'Food Photo Add-on',
      price: 'from GBP 250',
      summary: 'Real photos for restaurants, cafes and local makers near London or Medway.',
      features: ['Food details', 'Venue shots', 'Staff portraits', 'Edited web gallery'],
    },
    {
      name: 'Human Video Add-on',
      price: 'from GBP 450',
      summary: 'Short human-first video showing who runs the place and why customers should care.',
      features: ['Founder interview', 'Behind-the-scenes clips', 'Social cutdowns', 'Website hero edit'],
    },
    {
      name: 'Business App Starter',
      price: 'from GBP 1,500',
      summary: 'A focused internal tool, dashboard, booking flow or quote system for a real workflow.',
      features: ['Discovery call', 'Simple backend', 'Admin flow', 'Launch handover'],
    },
  ],
  media: {
    eyebrow: 'London + Medway add-on',
    title: 'Real photos beat perfect placeholders.',
    body:
      'Food, interiors, staff, tools, behind the counter, short interviews and founder videos. The point is simple: let people see the humans before they become customers.',
  },
  apps: {
    eyebrow: 'Beyond websites',
    title: 'Simple business apps when spreadsheets start fighting back.',
    points: [
      'Booking flows, dashboards, client portals, quote tools and internal systems from GBP 1,500.',
      'Discovery first, then a clear build plan. No fantasy platform, no mystery subscription trap.',
    ],
  },
  closingCta: {
    eyebrow: 'Human Forge',
    title: 'Built by Humans. Shipped around real people.',
    action: { label: 'Talk about a project', href: 'mailto:hello@humanforge.studio' },
  },
};
