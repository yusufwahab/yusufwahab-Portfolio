import { profile } from './profile'

export const socials = [
  { icon: 'github', label: 'GitHub', handle: 'yusufwahab', href: profile.github, external: true },
  { icon: 'linkedin', label: 'LinkedIn', handle: 'Abdulwahab Yusuf', href: profile.linkedin, external: true },
  { icon: 'x', label: 'X', handle: '@abdulwahab2504', href: profile.twitter, external: true },
  { icon: 'whatsapp', label: 'WhatsApp', handle: 'Send a message', href: profile.whatsapp, external: true },
  { icon: 'email', label: 'Email', handle: profile.email, href: `mailto:${profile.email}` },
]
