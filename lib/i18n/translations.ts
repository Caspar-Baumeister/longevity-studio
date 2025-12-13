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

export interface Benefit {
  id: string
  title: string
  description: string
}

export interface Step {
  id: string
  number: number
  title: string
  description: string
}

export interface Translations {
  nav: {
    home: string
    about: string
    joinUs: string
    business: string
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
    readMore: string
  }
  about: {
    teaser: {
      title: string
      description: string
      readMore: string
    }
    page: {
      hero: {
        title: string
        introduction: string
      }
      founders: {
        title: string
        subtitle: string
        members: Founder[]
        story: string
      }
      philosophy: {
        title: string
        content: string
      }
    }
  }
  founders: {
    title: string
    subtitle: string
    members: Founder[]
  }
  joinUs: {
    teaser: {
      title: string
      description: string
      cta: string
    }
    page: {
      hero: {
        title: string
        introduction: string
      }
      donation: {
        title: string
        description: string
        cta: string
      }
      card10: {
        title: string
        description: string
        cta: string
        discountInfo: string
      }
    }
  }
  business: {
    teaser: {
      title: string
      description: string
      cta: string
    }
    page: {
      hero: {
        title: string
        subtitle: string
        cta: string
      }
      program: {
        title: string
        description: string
        blocks: {
          title: string
          duration: string
        }
        groupSize: {
          title: string
          size: string
        }
        physio: {
          title: string
          experience: string
        }
        focus: {
          title: string
          items: string[]
        }
        features: Array<{
          id: string
          title: string
          description: string
        }>
      }
      benefits: {
        title: string
        items: Benefit[]
      }
      howItWorks: {
        title: string
        steps: Step[]
      }
      contact: {
        title: string
        description: string
        cta: string
      }
    }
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
      home: 'Home',
      about: 'About Us',
      joinUs: 'Join Us',
      business: 'Business'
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
      ],
      readMore: 'Read more about us'
    },
    about: {
      teaser: {
        title: 'About Us',
        description: 'Meet the passionate founders and team behind Longevity Studio, dedicated to creating a space for holistic wellness.',
        readMore: 'Learn more about our team'
      },
      page: {
        hero: {
          title: 'About Longevity Studio',
          introduction: 'Longevity Studio was born from a vision to create a sanctuary where movement, mindfulness, and community intertwine. We believe in practices that support not just physical health, but overall well-being that extends throughout life.'
        },
        founders: {
          title: 'Our Founders',
          subtitle: 'The Vision Behind Longevity Studio',
          members: [
            {
              id: 'founder1',
              name: 'Founder Name',
              role: 'Co-Founder & Lead Instructor',
              bio: 'Passionate about creating spaces for holistic wellness and community connection. With years of experience in movement practices and mindfulness, [Name] brings a deep understanding of how physical and mental well-being support longevity.'
            },
            {
              id: 'founder2',
              name: 'Founder Name',
              role: 'Co-Founder & Lead Instructor',
              bio: 'Dedicated to making movement accessible and joyful for everyone. [Name] combines expertise in acroyoga and therapeutic movement to help individuals discover strength, flexibility, and playfulness in their practice.'
            }
          ],
          story: 'Together, our founders envisioned Longevity Studio as more than just a yoga studio. It\'s a place where people of all ages and backgrounds can explore movement, build community, and invest in their long-term health and happiness.'
        },
        philosophy: {
          title: 'Our Philosophy',
          content: 'At Longevity Studio, we believe that true wellness comes from a holistic approach that honors both body and mind. Our classes integrate movement, breathwork, and mindfulness practices designed to support you not just today, but for years to come. We emphasize sustainable practices, community connection, and individualized attention to ensure every practitioner feels supported in their unique journey.'
        }
      }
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
      teaser: {
        title: 'Join Us',
        description: 'Support our vision and be part of bringing Longevity Studio to life. Pre-order your 10-class card or contribute to our donation campaign.',
        cta: 'Go to Join Us'
      },
      page: {
        hero: {
          title: 'Join Us',
          introduction: 'Your support helps us bring Longevity Studio to life. Whether through a donation or by securing your spot with a pre-ordered class card, you\'re investing in a space dedicated to holistic wellness and community.'
        },
        donation: {
          title: 'Donation Campaign',
          description: 'Help us bring Longevity Studio to life. Every contribution brings us closer to opening our doors and creating a space where movement, mindfulness, and community flourish. Your support directly funds studio setup, equipment, and the creation of our welcoming space.',
          cta: 'Donate Now'
        },
        card10: {
          title: '10-Class Card Pre-Order',
          description: 'Secure your spot and get early access with our special pre-order pricing. Your pre-ordered card will be available once we open, giving you priority access to classes and a discounted rate for early supporters.',
          cta: 'Pre-Order Card',
          discountInfo: 'Special pre-order pricing available for early supporters.'
        }
      }
    },
    business: {
      teaser: {
        title: 'For Companies & Teams',
        description: 'Special lunchtime sessions with a professional physiotherapist. Support your team\'s long-term health and well-being.',
        cta: 'Learn more for businesses'
      },
      page: {
        hero: {
          title: 'Longevity for Your Company',
          subtitle: 'Lunchtime wellness sessions for employees led by an experienced physiotherapist',
          cta: 'Request a business offer'
        },
        program: {
          title: 'Our Business Program',
          description: 'Longevity Studio offers specialized lunchtime wellness sessions designed for companies and teams. These sessions provide holistic compensation for long sitting, individual advice, and practical exercises in a supportive group setting.',
          blocks: {
            title: '45-Minute Blocks',
            duration: 'Perfect lunchtime sessions'
          },
          groupSize: {
            title: 'Small Groups',
            size: 'Up to 15 participants'
          },
          physio: {
            title: 'Experienced Physiotherapist',
            experience: '5 years of professional experience'
          },
          focus: {
            title: 'Focus Areas',
            items: [
              'Holistic compensation for long sitting',
              'Posture and back health',
              'Stress reduction and relaxation',
              'Individual advice and modifications'
            ]
          },
          features: [
            {
              id: 'holistic',
              title: 'Holistic Movement',
              description: 'Combining movement, breathwork, and mindfulness for comprehensive well-being.'
            },
            {
              id: 'posture',
              title: 'Posture & Back Health',
              description: 'Targeted exercises to counteract the effects of prolonged sitting and improve alignment.'
            },
            {
              id: 'stress',
              title: 'Stress Reduction',
              description: 'Techniques to help employees recharge during the workday and manage stress effectively.'
            },
            {
              id: 'individual',
              title: 'Individual Advice',
              description: 'Personalized guidance and modifications to ensure each participant benefits safely.'
            }
          ]
        },
        benefits: {
          title: 'Benefits for Companies',
          items: [
            {
              id: 'pain',
              title: 'Reduced Back Pain & Tension',
              description: 'Help employees address and prevent common workplace-related physical discomfort.'
            },
            {
              id: 'productivity',
              title: 'Increased Productivity & Focus',
              description: 'Afternoon sessions that boost energy and mental clarity for better workplace performance.'
            },
            {
              id: 'team',
              title: 'Stronger Team Bonding',
              description: 'Shared wellness experiences that strengthen relationships and team cohesion.'
            },
            {
              id: 'branding',
              title: 'Attractive Employee Benefit',
              description: 'Demonstrate your commitment to employee well-being and strengthen your employer brand.'
            }
          ]
        },
        howItWorks: {
          title: 'How It Works',
          steps: [
            {
              id: 'step1',
              number: 1,
              title: 'Intro Call & Needs Assessment',
              description: 'We discuss your team\'s needs, schedule, and goals to customize the program.'
            },
            {
              id: 'step2',
              number: 2,
              title: 'Schedule Lunchtime Blocks',
              description: 'We coordinate 45-minute sessions that fit seamlessly into your employees\' lunch breaks.'
            },
            {
              id: 'step3',
              number: 3,
              title: 'On-Site or In-Studio Sessions',
              description: 'Sessions can take place at your office or in our studio, depending on your preference.'
            },
            {
              id: 'step4',
              number: 4,
              title: 'Follow-Up & Long-Term Partnership',
              description: 'Ongoing support and optional follow-up sessions to maintain long-term benefits.'
            }
          ]
        },
        contact: {
          title: 'Get Started',
          description: 'Ready to bring Longevity Studio\'s wellness program to your company? Contact us to discuss how we can support your team\'s health and well-being.',
          cta: 'Contact us for a business program'
        }
      }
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
      home: 'Startseite',
      about: 'Über Uns',
      joinUs: 'Mitmachen',
      business: 'Für Unternehmen'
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
      ],
      readMore: 'Mehr über uns erfahren'
    },
    about: {
      teaser: {
        title: 'Über Uns',
        description: 'Lerne die leidenschaftlichen Gründer und das Team hinter Longevity Studio kennen, die sich der Schaffung eines Raums für ganzheitliches Wohlbefinden widmen.',
        readMore: 'Mehr über unser Team erfahren'
      },
      page: {
        hero: {
          title: 'Über Longevity Studio',
          introduction: 'Longevity Studio entstand aus der Vision, einen Ort zu schaffen, an dem Bewegung, Achtsamkeit und Gemeinschaft sich verbinden. Wir glauben an Praktiken, die nicht nur die körperliche Gesundheit unterstützen, sondern das allgemeine Wohlbefinden, das ein Leben lang andauert.'
        },
        founders: {
          title: 'Unsere Gründer',
          subtitle: 'Die Vision hinter Longevity Studio',
          members: [
            {
              id: 'founder1',
              name: 'Gründer Name',
              role: 'Mitgründer & Hauptdozent',
              bio: 'Leidenschaftlich daran interessiert, Räume für ganzheitliches Wohlbefinden und Gemeinschaftsverbindung zu schaffen. Mit jahrelanger Erfahrung in Bewegungspraktiken und Achtsamkeit bringt [Name] ein tiefes Verständnis dafür mit, wie körperliches und mentales Wohlbefinden Langlebigkeit unterstützen.'
            },
            {
              id: 'founder2',
              name: 'Gründer Name',
              role: 'Mitgründer & Hauptdozent',
              bio: 'Daran interessiert, Bewegung für alle zugänglich und fröhlich zu machen. [Name] kombiniert Expertise in Acroyoga und therapeutischer Bewegung, um Menschen dabei zu helfen, Stärke, Flexibilität und Leichtigkeit in ihrer Praxis zu entdecken.'
            }
          ],
          story: 'Gemeinsam haben unsere Gründer Longevity Studio als mehr als nur ein Yogastudio konzipiert. Es ist ein Ort, an dem Menschen jeden Alters und aller Hintergründe Bewegung erkunden, Gemeinschaft aufbauen und in ihre langfristige Gesundheit und ihr Glück investieren können.'
        },
        philosophy: {
          title: 'Unsere Philosophie',
          content: 'Bei Longevity Studio glauben wir, dass wahres Wohlbefinden aus einem ganzheitlichen Ansatz kommt, der Körper und Geist gleichermaßen würdigt. Unsere Kurse integrieren Bewegung, Atemarbeit und Achtsamkeitspraktiken, die darauf ausgerichtet sind, Sie nicht nur heute, sondern auch in den kommenden Jahren zu unterstützen. Wir betonen nachhaltige Praktiken, Gemeinschaftsverbindungen und individuelle Aufmerksamkeit, um sicherzustellen, dass sich jeder Praktizierende in seiner einzigartigen Reise unterstützt fühlt.'
        }
      }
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
      teaser: {
        title: 'Mitmachen',
        description: 'Unterstütze unsere Vision und sei Teil davon, Longevity Studio zum Leben zu erwecken. Bestelle deine 10er-Karte vor oder trage zu unserer Spendenaktion bei.',
        cta: 'Zur Mitmachen-Seite'
      },
      page: {
        hero: {
          title: 'Mitmachen',
          introduction: 'Deine Unterstützung hilft uns dabei, Longevity Studio zum Leben zu erwecken. Ob durch eine Spende oder durch die Sicherung deines Platzes mit einer vorbestellten Klassenkarte, du investierst in einen Raum, der sich dem ganzheitlichen Wohlbefinden und der Gemeinschaft widmet.'
        },
        donation: {
          title: 'Spenden Aktion',
          description: 'Hilf uns dabei, Longevity Studio zum Leben zu erwecken. Jeder Beitrag bringt uns dem Öffnen unserer Türen und der Schaffung eines Raums näher, in dem Bewegung, Achtsamkeit und Gemeinschaft gedeihen. Deine Unterstützung finanziert direkt die Studioeinrichtung, Ausrüstung und die Schaffung unseres einladenden Raums.',
          cta: 'Jetzt spenden'
        },
        card10: {
          title: '10er-Karte Vorbestellung',
          description: 'Sichere dir deinen Platz und erhalte frühzeitigen Zugang mit unserem speziellen Vorbestellpreis. Deine vorbestellte Karte wird verfügbar sein, sobald wir öffnen, und gibt dir Prioritätszugang zu Kursen und einen vergünstigten Preis für frühe Unterstützer.',
          cta: 'Karte vorbestellen',
          discountInfo: 'Spezieller Vorbestellpreis für frühe Unterstützer verfügbar.'
        }
      }
    },
    business: {
      teaser: {
        title: 'Für Unternehmen & Teams',
        description: 'Spezielle Mittagssitzungen mit einem professionellen Physiotherapeuten. Unterstütze die langfristige Gesundheit und das Wohlbefinden deines Teams.',
        cta: 'Mehr für Unternehmen'
      },
      page: {
        hero: {
          title: 'Langlebigkeit für Ihr Unternehmen',
          subtitle: 'Mittagspausen-Wohlfühl-Sitzungen für Mitarbeiter geleitet von einem erfahrenen Physiotherapeuten',
          cta: 'Business-Angebot anfragen'
        },
        program: {
          title: 'Unser Business-Programm',
          description: 'Longevity Studio bietet spezialisierte Mittagspausen-Wohlfühl-Sitzungen für Unternehmen und Teams. Diese Sitzungen bieten ganzheitliche Kompensation für langes Sitzen, individuelle Beratung und praktische Übungen in einer unterstützenden Gruppensituation.',
          blocks: {
            title: '45-Minuten-Blöcke',
            duration: 'Perfekte Mittagspausen-Sitzungen'
          },
          groupSize: {
            title: 'Kleine Gruppen',
            size: 'Bis zu 15 Teilnehmer'
          },
          physio: {
            title: 'Erfahrener Physiotherapeut',
            experience: '5 Jahre Berufserfahrung'
          },
          focus: {
            title: 'Schwerpunkte',
            items: [
              'Ganzheitliche Kompensation für langes Sitzen',
              'Haltung und Rückengesundheit',
              'Stressreduzierung und Entspannung',
              'Individuelle Beratung und Anpassungen'
            ]
          },
          features: [
            {
              id: 'holistic',
              title: 'Ganzheitliche Bewegung',
              description: 'Kombination von Bewegung, Atemarbeit und Achtsamkeit für umfassendes Wohlbefinden.'
            },
            {
              id: 'posture',
              title: 'Haltung & Rückengesundheit',
              description: 'Gezielte Übungen zur Bekämpfung der Auswirkungen von langem Sitzen und Verbesserung der Ausrichtung.'
            },
            {
              id: 'stress',
              title: 'Stressreduzierung',
              description: 'Techniken, die Mitarbeitern helfen, sich während des Arbeitstages aufzuladen und Stress effektiv zu bewältigen.'
            },
            {
              id: 'individual',
              title: 'Individuelle Beratung',
              description: 'Personalisierte Anleitung und Anpassungen, um sicherzustellen, dass jeder Teilnehmer sicher profitiert.'
            }
          ]
        },
        benefits: {
          title: 'Vorteile für Unternehmen',
          items: [
            {
              id: 'pain',
              title: 'Reduzierte Rückenschmerzen & Verspannungen',
              description: 'Hilfe für Mitarbeiter, häufige arbeitsplatzbedingte körperliche Beschwerden anzugehen und zu verhindern.'
            },
            {
              id: 'productivity',
              title: 'Erhöhte Produktivität & Fokus',
              description: 'Nachmittagssitzungen, die Energie und mentale Klarheit für bessere Arbeitsleistung steigern.'
            },
            {
              id: 'team',
              title: 'Stärkeres Team-Bonding',
              description: 'Gemeinsame Wohlfühl-Erfahrungen, die Beziehungen und Teamzusammenhalt stärken.'
            },
            {
              id: 'branding',
              title: 'Attraktiver Mitarbeitervorteil',
              description: 'Zeigen Sie Ihr Engagement für das Wohlbefinden der Mitarbeiter und stärken Sie Ihre Arbeitgebermarke.'
            }
          ]
        },
        howItWorks: {
          title: 'Wie es funktioniert',
          steps: [
            {
              id: 'step1',
              number: 1,
              title: 'Einführungsgespräch & Bedarfsanalyse',
              description: 'Wir besprechen die Bedürfnisse, den Zeitplan und die Ziele Ihres Teams, um das Programm anzupassen.'
            },
            {
              id: 'step2',
              number: 2,
              title: 'Mittagspausen-Blöcke planen',
              description: 'Wir koordinieren 45-Minuten-Sitzungen, die nahtlos in die Mittagspausen Ihrer Mitarbeiter passen.'
            },
            {
              id: 'step3',
              number: 3,
              title: 'Vor-Ort oder im Studio Sitzungen',
              description: 'Sitzungen können in Ihrem Büro oder in unserem Studio stattfinden, je nach Ihrer Präferenz.'
            },
            {
              id: 'step4',
              number: 4,
              title: 'Nachbetreuung & Langzeitpartnerschaft',
              description: 'Laufende Unterstützung und optionale Nachbetreuungssitzungen, um langfristige Vorteile aufrechtzuerhalten.'
            }
          ]
        },
        contact: {
          title: 'Loslegen',
          description: 'Bereit, das Wohlfühlprogramm von Longevity Studio zu Ihrem Unternehmen zu bringen? Kontaktieren Sie uns, um zu besprechen, wie wir die Gesundheit und das Wohlbefinden Ihres Teams unterstützen können.',
          cta: 'Kontakt für Business-Programm'
        }
      }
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
