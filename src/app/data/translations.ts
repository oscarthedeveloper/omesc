export type Lang = 'sv' | 'en'

export const t = {
  sv: {
    // Navbar
    nav: {
      whatIsEsc: 'Vad är ESC?',
      areas: 'Verksamhetsområden',
      howItWorks: 'Hur det fungerar',
      support: 'Stöd & bidrag',
      apply: 'Ansök nu →',
    },

    // Home page
    home: {
      badge: '🌍 För dig 18–30 år',
      heroTitle1: 'Gör något som',
      heroTitle2: 'verkligen spelar roll',
      heroSub: 'Europeiska Solidaritetskåren låter dig frivilligarbeta, praktisera eller jobba utomlands — finansierat av EU. Inga krav på erfarenhet. Bara vilja att bidra.',
      heroCta: 'Kom igång →',
      heroReadMore: 'Läs mer',
      statParticipants: 'deltagare',
      statCountries: 'länder',
      statCost: 'kostnad för dig',

      whatIsEscTagline: 'Vad är ESC?',
      whatIsEscTitle: 'EU betalar — du förändrar världen',
      whatIsEscP1: 'Europeiska Solidaritetskåren (ESC) är EUs program för unga som vill göra skillnad. Du kan frivilligarbeta i ett annat europeiskt land, genomföra en praktikperiod, eller ta ett riktigt jobb inom solidaritetssektorn — allt med ekonomiskt stöd från EU.',
      whatIsEscP2: 'Programmet finns till för att koppla ihop engagerade unga med organisationer som behöver hjälp — inom miljö, utbildning, integration, kultur och mycket mer. Det enda du behöver är att vara mellan 18 och 30 år och bo i ett deltagande land.',
      exploreAreas: 'Utforska alla verksamhetsområden →',

      opportunitiesTagline: 'Möjligheter',
      opportunitiesTitle: 'Välj din väg',
      vol: {
        title: 'Frivilligarbete',
        desc: 'Det vanligaste alternativet. Du arbetar ideellt hos en organisation i ett annat europeiskt land i 2–12 månader. EU täcker boende, mat, resor och ger dig fickpengar.',
        perks: ['✓ Boende ingår', '✓ Mat ingår', '✓ Resor betalas', '✓ Fickpengar varje månad'],
        duration: '2–12 månader',
      },
      internship: {
        title: 'Praktik & jobb',
        desc: 'Sök en betald praktikplats eller ett riktigt anställningskontrakt hos en organisation som arbetar med samhällsnytta. Perfekt om du vill bygga CV och erfarenhet.',
        perks: ['✓ Lön eller stipendium', '✓ Professionell erfarenhet', '✓ Nätverksbyggande', '✓ Yrkesreferenser'],
        duration: '2–6 månader',
      },
      project: {
        title: 'Solidaritetsprojekt',
        desc: 'Har du en idé? Skapa ett eget projekt i ditt lokalsamhälle tillsammans med minst 5 unga. Ni behöver inte vara med i ESC sedan tidigare.',
        perks: ['✓ Du bestämmer inriktningen', '✓ Projektbidrag från EU', '✓ Stöd från ESC', '✓ 2–12 månaders projekt'],
        duration: '2–12 månader',
      },

      stepsTagline: 'Steg för steg',
      stepsTitle: 'Hur det fungerar',
      steps: [
        { num: '01', title: 'Registrera dig', desc: 'Skapa ett konto på EU Login och fyll i din profil på European Youth Portal. Det tar ungefär 10 minuter.' },
        { num: '02', title: 'Sök ett projekt', desc: 'Bläddra bland hundratals projekt och organisationer. Filtrera på land, ämne och längd. Hitta något som passar dig.' },
        { num: '03', title: 'Kontakta organisationen', desc: 'Skriv direkt till organisationen via portalen. Berätta vem du är och varför du vill delta.' },
        { num: '04', title: 'Bli antagen', desc: 'Om organisationen väljer dig hjälper de dig med det praktiska — visum, boende och resor ordnas med ESC-stöd.' },
        { num: '05', title: 'Åk och gör skillnad', desc: 'Dra nytta av erfarenheten, lär dig ett nytt språk och bygg ett europeiskt nätverk. Välkommen tillbaka med ett Youthpass-certifikat!' },
      ],

      supportTagline: 'Ekonomiskt stöd',
      supportTitle: 'Vad EU betalar för',
      support: [
        { icon: '✈️', title: 'Resor', desc: 'Tur och retur-resor täcks av EU baserat på avstånd. Ju längre du reser, desto mer stöd.' },
        { icon: '🏠', title: 'Boende', desc: 'Organisationen ordnar boende åt dig under hela din vistelse. Inget du behöver hitta själv.' },
        { icon: '🍽️', title: 'Mat', desc: 'Dagliga måltider eller ett matbidrag ingår. Exakt upplägg varierar per projekt.' },
        { icon: '💶', title: 'Fickpengar', desc: 'Du får månadsvis fickpengar anpassade efter levnadskostnader i landet du bor i.' },
        { icon: '🌐', title: 'Språkkurs', desc: 'Gratis tillgång till onlinekurser i landets språk innan och under din vistelse.' },
        { icon: '🛡️', title: 'Försäkring', desc: 'EU-försäkring täcker hälsa och olycksfall under hela projektperioden.' },
      ],

      faqTagline: 'Vanliga frågor',
      faqTitle: 'Svar på det du undrar',
      faq: [
        { q: 'Måste jag kunna engelska?', a: 'Inte nödvändigtvis. Många projekt kräver grundläggande engelska, men det finns projekt på andra språk också. Dessutom ingår en gratis språkkurs.' },
        { q: 'Kan jag välja vilket land jag vill åka till?', a: 'Ja! Du söker till specifika projekt och väljer själv vilka länder och organisationer du vill söka till. Det finns projekt i hela Europa och i en del länder utanför EU.' },
        { q: 'Behöver jag betala något?', a: 'Nej. ESC-programmet är gratis för deltagare. EU finansierar boende, resor, mat och fickpengar. Du behöver inte ha pengar för att delta.' },
        { q: 'Vad händer om jag inte trivs?', a: 'Du kan alltid prata med din sändande organisation eller ESC-stödkontoret i ditt land. I undantagsfall är det möjligt att avbryta i förtid.' },
        { q: 'Räknas det på mitt CV?', a: 'Absolut. Du får ett Youthpass-certifikat som beskriver vad du gjort och vilka kompetenser du utvecklat. Många arbetsgivare uppskattar ESC-erfarenhet.' },
        { q: 'Kan jag åka fler än en gång?', a: 'Du kan delta i flera projekt, men frivilligarbete är begränsat till totalt 12 månader per person.' },
      ],

      ctaTitle: 'Redo att ta steget?',
      ctaSub: 'Registrera dig gratis på European Youth Portal och börja bläddra bland projekt idag.',
      ctaApply: 'Gå till ansökningsportalen →',
      ctaContact: 'Fråga oss något',

      footerTagline: 'En inofficiell guide till Europeiska Solidaritetskåren. Officiell information finns på',
      footerLinks: ['Officiell portal', 'ESN Sverige', 'UHR'],
    },

    // Areas overview
    areasPage: {
      badge: 'Verksamhetsområden',
      title: 'Vad kan du arbeta med?',
      sub: 'ESC-projekt finns inom sex breda verksamhetsområden. Välj det som stämmer överens med dina intressen — ingen tidigare erfarenhet krävs.',
      readMore: 'Läs mer →',
      backHome: '← Tillbaka till startsidan',
      notFoundTitle: 'Hittar du inte ditt område?',
      notFoundText: 'ESC-projekten är enormt varierade. Utöver dessa sex huvudområden finns det projekt inom djurskydd, katastrofberedskap, demokrati och mänskliga rättigheter, idrott och mycket annat. Sök direkt på European Youth Portal för att se hela utbudet.',
      notFoundBtn: 'Sök bland alla projekt →',
    },

    // Area detail page
    areaPage: {
      backToAreas: '← Alla verksamhetsområden',
      aboutTagline: 'Om området',
      suitableFor: 'Passar dig som studerar',
      noExperienceNeeded: 'Ingen erfarenhet av',
      noExperienceNeeded2: 'krävs',
      noExperienceNote: 'ESC välkomnar engagerade unga oavsett bakgrund. Du lär dig på plats — det viktigaste är din vilja att bidra.',
      tasksTagline: 'Arbetsuppgifter',
      tasksTitle: 'Vad gör du som volontär?',
      daysTagline: 'En vanlig dag',
      daysTitle: 'Hur kan det se ut?',
      skillsTagline: 'Vad du tar med dig',
      skillsTitle: 'Kompetenser du utvecklar',
      projectsTagline: 'Verkliga projekt',
      projectsTitle: 'Exempelprojekt i Europa',
      projectsNote: 'Dessa är exempel på riktiga typer av ESC-projekt. Aktuella lediga platser hittar du på European Youth Portal.',
      ctaTitle: 'Låter det som något för dig?',
      ctaSub: (area: string) => `Sök projekt inom ${area} direkt på European Youth Portal.`,
      ctaApply: 'Sök projekt →',
      ctaOtherAreas: 'Se andra områden',
    },

    // Area labels (pill links on home)
    areaLabels: {
      'socialt-arbete': 'Socialt arbete & inkludering',
      'migration-integration': 'Migration & integration',
      'utbildning': 'Utbildning & ungdom',
      'miljo-hallbarhet': 'Miljö & hållbarhet',
      'kultur-konst': 'Kultur & konst',
      'halsa-omsorg': 'Hälsa & omsorg',
    },
  },

  en: {
    nav: {
      whatIsEsc: 'What is ESC?',
      areas: 'Areas of work',
      howItWorks: 'How it works',
      support: 'Funding & support',
      apply: 'Apply now →',
    },

    home: {
      badge: '🌍 For you aged 18–30',
      heroTitle1: 'Do something that',
      heroTitle2: 'truly matters',
      heroSub: 'The European Solidarity Corps lets you volunteer, intern or work abroad — funded by the EU. No experience required. Just the will to contribute.',
      heroCta: 'Get started →',
      heroReadMore: 'Learn more',
      statParticipants: 'participants',
      statCountries: 'countries',
      statCost: 'cost to you',

      whatIsEscTagline: 'What is ESC?',
      whatIsEscTitle: 'The EU pays — you change the world',
      whatIsEscP1: 'The European Solidarity Corps (ESC) is the EU\'s programme for young people who want to make a difference. You can volunteer in another European country, complete an internship, or take a real job in the solidarity sector — all with EU funding.',
      whatIsEscP2: 'The programme exists to connect engaged young people with organisations that need support — in the environment, education, integration, culture and much more. All you need is to be between 18 and 30 years old and live in a participating country.',
      exploreAreas: 'Explore all areas of work →',

      opportunitiesTagline: 'Opportunities',
      opportunitiesTitle: 'Choose your path',
      vol: {
        title: 'Volunteering',
        desc: 'The most common option. You work as a volunteer with an organisation in another European country for 2–12 months. The EU covers accommodation, food, travel and gives you pocket money.',
        perks: ['✓ Accommodation included', '✓ Food included', '✓ Travel covered', '✓ Monthly pocket money'],
        duration: '2–12 months',
      },
      internship: {
        title: 'Internship & job',
        desc: 'Apply for a paid internship or an actual employment contract with an organisation working in the public interest. Perfect for building your CV and gaining experience.',
        perks: ['✓ Salary or stipend', '✓ Professional experience', '✓ Networking', '✓ Professional references'],
        duration: '2–6 months',
      },
      project: {
        title: 'Solidarity project',
        desc: 'Have an idea? Create your own project in your local community with at least 5 young people. You don\'t need to have been part of ESC before.',
        perks: ['✓ You set the direction', '✓ EU project grant', '✓ ESC support', '✓ 2–12 month project'],
        duration: '2–12 months',
      },

      stepsTagline: 'Step by step',
      stepsTitle: 'How it works',
      steps: [
        { num: '01', title: 'Register', desc: 'Create an account on EU Login and fill in your profile on the European Youth Portal. It takes about 10 minutes.' },
        { num: '02', title: 'Find a project', desc: 'Browse hundreds of projects and organisations. Filter by country, topic and duration. Find something that fits you.' },
        { num: '03', title: 'Contact the organisation', desc: 'Write directly to the organisation through the portal. Tell them who you are and why you want to participate.' },
        { num: '04', title: 'Get accepted', desc: 'If the organisation chooses you, they\'ll help with the practicalities — visa, accommodation and travel are arranged with ESC support.' },
        { num: '05', title: 'Go and make a difference', desc: 'Make the most of the experience, learn a new language and build a European network. Come home with a Youthpass certificate!' },
      ],

      supportTagline: 'Financial support',
      supportTitle: 'What the EU covers',
      support: [
        { icon: '✈️', title: 'Travel', desc: 'Return travel is covered by the EU based on distance. The further you travel, the more support you receive.' },
        { icon: '🏠', title: 'Accommodation', desc: 'The organisation arranges accommodation for you throughout your stay. Nothing you need to sort yourself.' },
        { icon: '🍽️', title: 'Food', desc: 'Daily meals or a food allowance are included. The exact arrangement varies by project.' },
        { icon: '💶', title: 'Pocket money', desc: 'You receive monthly pocket money adjusted to the cost of living in your host country.' },
        { icon: '🌐', title: 'Language course', desc: 'Free access to online courses in the host country\'s language before and during your stay.' },
        { icon: '🛡️', title: 'Insurance', desc: 'EU insurance covers health and accidents throughout the entire project period.' },
      ],

      faqTagline: 'FAQ',
      faqTitle: 'Answers to your questions',
      faq: [
        { q: 'Do I need to speak English?', a: 'Not necessarily. Many projects require basic English, but there are projects in other languages too. A free language course is also included.' },
        { q: 'Can I choose which country I go to?', a: 'Yes! You apply to specific projects and choose yourself which countries and organisations to apply to. There are projects across Europe and in some countries outside the EU.' },
        { q: 'Do I need to pay anything?', a: 'No. The ESC programme is free for participants. The EU funds accommodation, travel, food and pocket money. You don\'t need money to participate.' },
        { q: 'What if I don\'t enjoy it?', a: 'You can always talk to your sending organisation or the ESC support office in your country. In exceptional cases it is possible to withdraw early.' },
        { q: 'Does it count on my CV?', a: 'Absolutely. You receive a Youthpass certificate describing what you\'ve done and which competences you\'ve developed. Many employers value ESC experience.' },
        { q: 'Can I go more than once?', a: 'You can participate in several projects, but volunteering is limited to a total of 12 months per person.' },
      ],

      ctaTitle: 'Ready to take the leap?',
      ctaSub: 'Register for free on the European Youth Portal and start browsing projects today.',
      ctaApply: 'Go to the application portal →',
      ctaContact: 'Questions?',

      footerTagline: 'An unofficial guide to the European Solidarity Corps.',
      footerLinks: ['Official portal'],
    },

    areasPage: {
      badge: 'Areas of work',
      title: 'What can you work with?',
      sub: 'ESC projects exist across six broad areas of work. Choose the one that matches your interests — no prior experience needed.',
      readMore: 'Read more →',
      backHome: '← Back to home',
      notFoundTitle: 'Can\'t find your area?',
      notFoundText: 'ESC projects are enormously varied. Beyond these six main areas, there are projects in animal welfare, disaster preparedness, democracy and human rights, sport and much more. Search directly on the European Youth Portal to see the full range.',
      notFoundBtn: 'Search all projects →',
    },

    areaPage: {
      backToAreas: '← All areas of work',
      aboutTagline: 'About the area',
      suitableFor: 'Great for',
      noExperienceNeeded: 'No experience in',
      noExperienceNeeded2: 'required',
      noExperienceNote: 'ESC welcomes motivated young people regardless of background. You learn on the job — what matters most is your willingness to contribute.',
      tasksTagline: 'Tasks',
      tasksTitle: 'What do you do as a volunteer?',
      daysTagline: 'A typical day',
      daysTitle: 'What might it look like?',
      skillsTagline: 'What you take home',
      skillsTitle: 'Skills you develop',
      projectsTagline: 'Real projects',
      projectsTitle: 'Example projects in Europe',
      projectsNote: 'These are examples of real types of ESC projects. Current vacancies can be found on the European Youth Portal.',
      ctaTitle: 'Does this sound like you?',
      ctaSub: (area: string) => `Search for projects in ${area} directly on the European Youth Portal.`,
      ctaApply: 'Search projects →',
      ctaOtherAreas: 'See other areas',
    },

    areaLabels: {
      'socialt-arbete': 'Social work & inclusion',
      'migration-integration': 'Migration & integration',
      'utbildning': 'Education & youth',
      'miljo-hallbarhet': 'Environment & sustainability',
      'kultur-konst': 'Culture & arts',
      'halsa-omsorg': 'Health & care',
    },
  },
} as const

export type Translations = typeof t['sv']
