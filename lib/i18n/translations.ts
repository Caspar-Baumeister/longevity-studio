export type Locale = 'en' | 'de'

export interface CoreValue {
  id: string
  title: string
  description: string
}

export interface Founder {
  id: string
  name: string
  role: string
  bio: string
}

export interface Translations {
  nav: {
    vision: string
    about: string
    joinUs: string
  }
  hero: {
    title: string
    subtitle: string
    tagline: string
    supportingText: string
    ctaPrimary: string
    ctaSecondary: string
  }
  vision: {
    title: string
    values: CoreValue[]
  }
  founders: {
    title: string
    subtitle: string
    members: Founder[]
  }
  joinUs: {
    title: string
    subtitle: string
    donationTitle: string
    donationDescription: string
    donationCta: string
    card10Title: string
    card10Description: string
    card10Cta: string
  }
  footer: {
    title: string
    contact: string
    email: string
    location: string
  }
}

export const translations: Record<Locale, Translations> = {
  en: {
    nav: {
      vision: 'Vision',
      about: 'About Us',
      joinUs: 'Join Us'
    },
    hero: {
      title: 'Longevity Studio',
      subtitle: 'Yoga, Acroyoga & Baby Classes',
      tagline: 'Yoga, Acroyoga & Baby Classes for a Long, Healthy Life.',
      supportingText: 'Join us in building a space where movement, mindfulness, and community come together to nurture your well-being and support a life of vitality.',
      ctaPrimary: 'Join Us Early',
      ctaSecondary: 'Our Vision'
    },
    vision: {
      title: 'Our Vision & Core Values',
      values: [
        {
          id: 'longevity',
          title: 'Longevity',
          description: 'Building practices that support a healthy, active life for years to come.'
        },
        {
          id: 'community',
          title: 'Community',
          description: 'Creating connections and shared experiences that strengthen our collective journey.'
        },
        {
          id: 'playfulness',
          title: 'Playfulness',
          description: 'Embracing joy, curiosity, and lightness in our movement and interactions.'
        },
        {
          id: 'mindfulness',
          title: 'Mindfulness',
          description: 'Cultivating awareness and presence in every moment of practice.'
        }
      ]
    },
    founders: {
      title: 'About Us',
      subtitle: 'Meet the Team',
      members: [
        {
          id: 'founder1',
          name: 'Founder Name',
          role: 'Co-Founder & Lead Instructor',
          bio: 'Passionate about creating spaces for holistic wellness and community connection.'
        },
        {
          id: 'founder2',
          name: 'Founder Name',
          role: 'Co-Founder & Lead Instructor',
          bio: 'Dedicated to making movement accessible and joyful for everyone.'
        }
      ]
    },
    joinUs: {
      title: 'Join Us',
      subtitle: 'Support Our Studio',
      donationTitle: 'Donation Campaign',
      donationDescription: 'Help us bring Longevity Studio to life. Every contribution brings us closer to opening our doors.',
      donationCta: 'Donate Now',
      card10Title: '10-Class Card Pre-Order',
      card10Description: 'Secure your spot and get early access with our special pre-order pricing. Available once we open.',
      card10Cta: 'Pre-Order Card'
    },
    footer: {
      title: 'Longevity Studio',
      contact: 'Get in Touch',
      email: 'hello@longevitystudio.com',
      location: 'Coming Soon'
    }
  },
  de: {
    nav: {
      vision: 'Vision',
      about: 'Über Uns',
      joinUs: 'Mitmachen'
    },
    hero: {
      title: 'Longevity Studio',
      subtitle: 'Yoga, Acroyoga & Babykurse',
      tagline: 'Yoga, Acroyoga & Babykurse für ein langes, gesundes Leben.',
      supportingText: 'Begleite uns dabei, einen Raum zu schaffen, in dem Bewegung, Achtsamkeit und Gemeinschaft zusammenkommen, um dein Wohlbefinden zu fördern und ein Leben voller Vitalität zu unterstützen.',
      ctaPrimary: 'Jetzt frühzeitig mitmachen',
      ctaSecondary: 'Unsere Vision'
    },
    vision: {
      title: 'Unsere Vision & Werte',
      values: [
        {
          id: 'longevity',
          title: 'Langlebigkeit',
          description: 'Aufbau von Praktiken, die ein gesundes, aktives Leben über Jahre hinweg unterstützen.'
        },
        {
          id: 'community',
          title: 'Gemeinschaft',
          description: 'Schaffung von Verbindungen und gemeinsamen Erfahrungen, die unsere gemeinsame Reise stärken.'
        },
        {
          id: 'playfulness',
          title: 'Spielerisch',
          description: 'Freude, Neugier und Leichtigkeit in unserer Bewegung und unseren Interaktionen zu leben.'
        },
        {
          id: 'mindfulness',
          title: 'Achtsamkeit',
          description: 'Bewusstsein und Präsenz in jedem Moment der Praxis kultivieren.'
        }
      ]
    },
    founders: {
      title: 'Über Uns',
      subtitle: 'Das Team',
      members: [
        {
          id: 'founder1',
          name: 'Gründer Name',
          role: 'Mitgründer & Hauptdozent',
          bio: 'Leidenschaftlich daran interessiert, Räume für ganzheitliches Wohlbefinden und Gemeinschaftsverbindung zu schaffen.'
        },
        {
          id: 'founder2',
          name: 'Gründer Name',
          role: 'Mitgründer & Hauptdozent',
          bio: 'Daran interessiert, Bewegung für alle zugänglich und fröhlich zu machen.'
        }
      ]
    },
    joinUs: {
      title: 'Mitmachen',
      subtitle: 'Unterstütze unser Studio',
      donationTitle: 'Spenden Aktion',
      donationDescription: 'Hilf uns dabei, Longevity Studio zum Leben zu erwecken. Jeder Beitrag bringt uns dem Öffnen unserer Türen näher.',
      donationCta: 'Jetzt spenden',
      card10Title: '10er-Karte Vorbestellung',
      card10Description: 'Sichere dir deinen Platz und erhalte frühzeitigen Zugang mit unserem speziellen Vorbestellpreis. Verfügbar, sobald wir öffnen.',
      card10Cta: 'Karte vorbestellen'
    },
    footer: {
      title: 'Longevity Studio',
      contact: 'Kontakt',
      email: 'hello@longevitystudio.com',
      location: 'Kommt bald'
    }
  }
}

export function getTranslations (locale: Locale): Translations {
  return translations[locale]
}

