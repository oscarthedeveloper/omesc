import { Omrade } from './omraden'

export const omradenEn: Omrade[] = [
  {
    slug: 'socialt-arbete',
    titel: 'Social work & inclusion',
    kortBeskrivning: 'Support people in vulnerable situations and help build a more inclusive society.',
    emoji: '🤝',
    farg: 'blue',
    intro: `Social work and inclusion is one of the most common and in-demand areas within ESC. Here you work closely with people who, for various reasons, find themselves in vulnerable situations — this can include homeless people, elderly without social networks, children at risk, people with disabilities or young people who have fallen through the cracks of the system. The work is concrete, meaningful and often immediately visible.`,
    vadGorDu: [
      'Support children and young people at youth centres, community hubs and open meeting spaces',
      'Help elderly people with daily activities, companionship and digital support',
      'Assist at day centres and residential homes for people with disabilities',
      'Organise workshops, sports and cultural activities for vulnerable groups',
      'Work with homeless people at shelters, soup kitchens or in street outreach projects',
      'Support families in crisis through social services or NGO work',
      'Provide homework help and mentoring for children from low socioeconomic backgrounds',
    ],
    typiskaDagar: [
      {
        titel: 'Morning at the youth centre',
        beskrivning: 'You welcome teenagers who drop in during the school day. You help with homework, play table tennis and talk about the future with young people who lack positive adult role models.',
      },
      {
        titel: 'Afternoon at a care home',
        beskrivning: 'You organise a music session and a memory café with the residents. You help them call their families on the tablet. For many, you are their only visitor of the day.',
      },
      {
        titel: 'Evening at a shelter',
        beskrivning: 'You welcome homeless people, serve dinner and listen. Sometimes you translate — sometimes it is enough just to be a person who truly sees them.',
      },
    ],
    vadLarDuDig: [
      'Empathetic and non-judgmental communication',
      'Crisis management and emotional resilience',
      'Teamwork in multicultural environments',
      'Basic understanding of social systems and welfare models',
      'Practical experience directly relevant to social work, psychology or education degrees',
    ],
    exempelProjekt: [
      {
        land: 'Spain',
        organisation: 'Cruz Roja Barcelona',
        beskrivning: 'Working with children experiencing economic hardship in one of Barcelona\'s most deprived neighbourhoods. Activities, homework support and day trips over 6 months.',
      },
      {
        land: 'Romania',
        organisation: 'Fundatia Parada',
        beskrivning: 'Street outreach with homeless children and young people in Bucharest. Social pedagogy and support in transitioning to housing and education.',
      },
      {
        land: 'Finland',
        organisation: 'SPR / Red Cross',
        beskrivning: 'Inclusion project for elderly immigrants — activities, social support and community connection. Helsinki, 4 months.',
      },
    ],
    pasarFor: ['Social work students', 'Education & psychology students', 'Anyone who wants to work with people', 'Motivated individuals without formal qualifications'],
    ingenErfarenhetAv: ['social work', 'psychology', 'education'],
  },
  {
    slug: 'migration-integration',
    titel: 'Migration & integration',
    kortBeskrivning: 'Help newcomers find their place in a new country — practically, socially and culturally.',
    emoji: '🌐',
    farg: 'teal',
    intro: `Migration and integration is one of the most pressing areas in Europe today. As an ESC volunteer in this field, you work directly with people who have recently arrived in a new country and are navigating one of life's most challenging transitions. You help with everything from language learning and contact with authorities to building social networks and cultural orientation. The work demands patience, empathy and curiosity — and gives you back an enormous amount.`,
    vadGorDu: [
      'Teach the host country\'s language to newly arrived adults and children',
      'Help asylum seekers understand and navigate legal processes and rights',
      'Organise cultural exchange events that bring newcomers and local communities together',
      'Provide practical support at appointments with authorities, doctors and schools',
      'Work in reception facilities and transit accommodation',
      'Support children and young people in school and during their free time',
      'Document and communicate the stories and needs of migrants',
    ],
    typiskaDagar: [
      {
        titel: 'Language café',
        beskrivning: 'You run a relaxed language café with a mixed group of newcomers. No textbook — you talk about food, music and home towns. Laughter is the best learning tool.',
      },
      {
        titel: 'Government appointment',
        beskrivning: 'You accompany a family to the social services office and help them understand what is being said and what the documents mean. You are the bridge between their security and the bureaucracy.',
      },
      {
        titel: 'Cultural evening',
        beskrivning: 'You have coordinated a food evening where newcomers cook dishes from their home countries and invite neighbours. Around the table sit 30 people who would never otherwise have met.',
      },
    ],
    vadLarDuDig: [
      'Intercultural communication and sensitivity',
      'Basic understanding of asylum and migration law',
      'Language pedagogy and informal teaching methods',
      'Understanding of trauma and psychosocial support',
      'Building bridges between civil society and the public sector',
    ],
    exempelProjekt: [
      {
        land: 'Greece',
        organisation: 'Praksis',
        beskrivning: 'Working on Lesbos with newly arrived refugees. Reception, orientation and social support. Intense and deeply meaningful, 3–6 months.',
      },
      {
        land: 'Germany',
        organisation: 'Caritas München',
        beskrivning: 'Integration project in Munich — language teaching, mentoring and cultural orientation for newly arrived families from Syria, Afghanistan and Eritrea.',
      },
      {
        land: 'Sweden',
        organisation: 'Rädda Barnen / Save the Children',
        beskrivning: 'Support for unaccompanied young people in Sweden. Homework help, leisure activities and conversations about the future.',
      },
    ],
    pasarFor: ['Humanities students', 'Law students', 'Language enthusiasts', 'Those with a personal migration background'],
    ingenErfarenhetAv: ['migration', 'law', 'interpreting', 'language teaching'],
  },
  {
    slug: 'utbildning',
    titel: 'Education & youth',
    kortBeskrivning: 'Inspire the next generation — in classrooms, youth clubs and beyond the system.',
    emoji: '📚',
    farg: 'yellow',
    intro: `Education is the key to everything else. In this area, ESC volunteers work with children and young people in formal and informal settings — in schools, youth organisations, libraries and on the street. It is not about replacing teachers, but about adding what time and human resources make possible: individual attention, creative methods and genuine engagement.`,
    vadGorDu: [
      'Support teachers in classrooms as an assistant — especially in English, arts and PE',
      'Run workshops in creative writing, media, theatre or coding',
      'Lead informal learning spaces for young people outside mainstream education',
      'Organise debates, projects and international exchanges for young people',
      'Support students with learning difficulties or social challenges',
      'Teach adults who lack basic reading and writing skills',
      'Work with non-formal education methods and youth pedagogy',
    ],
    typiskaDagar: [
      {
        titel: 'Morning in the classroom',
        beskrivning: 'You sit beside a 9-year-old struggling with maths. The teacher can\'t always get there. You do — and you watch understanding light up in her eyes.',
      },
      {
        titel: 'Media literacy workshop',
        beskrivning: 'You have prepared an exercise on spotting fake news with a group of 15-year-olds. The discussion explodes. They have so much to say — they just needed to be asked.',
      },
      {
        titel: 'Youth leadership training',
        beskrivning: 'You facilitate a full day with young leaders from five countries. You work on conflict resolution, decision-making and how to run projects. You learn just as much as they do.',
      },
    ],
    vadLarDuDig: [
      'Pedagogical methods and learning psychology',
      'Group facilitation and workshop leadership',
      'Working with young people in vulnerable situations',
      'Non-formal education methods (experiential learning, peer education)',
      'Project management and programme planning for youth work',
    ],
    exempelProjekt: [
      {
        land: 'Portugal',
        organisation: 'Associação Júnior',
        beskrivning: 'English project in rural Portugal — teaching English and creative thinking at a school with limited resources in the north of the country.',
      },
      {
        land: 'Poland',
        organisation: 'Centrum Wolontariatu',
        beskrivning: 'Non-formal education for young people in Warsaw: drama, debate and EU awareness. Working with young people aged 14–25 for 6 months.',
      },
      {
        land: 'Bulgaria',
        organisation: 'Youth Can',
        beskrivning: 'Educational support and mentoring in a small town with high youth unemployment. Focus on life skills and career preparation.',
      },
    ],
    pasarFor: ['Teacher training students', 'Education & psychology students', 'Youth workers', 'Anyone who enjoys teaching'],
    ingenErfarenhetAv: ['teaching', 'pedagogy', 'working with children and young people'],
  },
  {
    slug: 'miljo-hallbarhet',
    titel: 'Environment & sustainability',
    kortBeskrivning: 'Work concretely on climate issues, biodiversity and sustainable communities.',
    emoji: '🌿',
    farg: 'green',
    intro: `Environment and sustainability is the fastest growing area within ESC — and for good reason. The climate crisis demands action now, and the EU sees volunteers as a vital force in the green transition underway. Projects range from conservation work in national parks to urban gardening, from climate communication to waste management in local communities. What they share is the will to see change — and to actually bring it about.`,
    vadGorDu: [
      'Maintain and restore nature reserves, national parks and coastal areas',
      'Work with urban gardening, composting and local food systems',
      'Organise environmental education for children, schools and local communities',
      'Document biodiversity — bird surveys, flora, water samples',
      'Run campaigns for recycling, reduced waste and sustainable consumption',
      'Contribute to climate adaptation projects in vulnerable regions',
      'Work with renewable energy, energy efficiency and green buildings',
    ],
    typiskaDagar: [
      {
        titel: 'Morning in the national park',
        beskrivning: 'You are out in the field with a ranger, mapping breeding bird species along an 8 km transect. Silence, field guide and binoculars. Real conservation work.',
      },
      {
        titel: 'Environmental day with the school class',
        beskrivning: 'You have taken 25 primary school children to the shoreline to clean up litter. They find a whole bag of plastic bottles and start discussing how they got there. You have ignited something.',
      },
      {
        titel: 'Circular economy workshop',
        beskrivning: 'You facilitate a workshop for local restaurants on food waste. You have prepared the statistics — they contribute the solutions.',
      },
    ],
    vadLarDuDig: [
      'Practical conservation and ecosystem knowledge',
      'Environmental communication and behaviour change',
      'Project planning for sustainability initiatives',
      'Biodiversity and species identification',
      'The EU\'s green framework and climate policy in practice',
    ],
    exempelProjekt: [
      {
        land: 'Croatia',
        organisation: 'Zelena Akcija / Friends of the Earth',
        beskrivning: 'Conservation and biodiversity monitoring in Plitvice Lakes National Park. Tourism management and beach restoration.',
      },
      {
        land: 'Ireland',
        organisation: 'An Taisce',
        beskrivning: 'Marine environment project on Ireland\'s west coast. Monitoring marine biodiversity, beach cleaning and educating local communities.',
      },
      {
        land: 'Latvia',
        organisation: 'Zaļā Brīvība',
        beskrivning: 'Urban sustainability in Riga — composting, growing projects, neighbourhood dialogue and climate education for young people.',
      },
    ],
    pasarFor: ['Natural science & biology students', 'Environmental activists', 'Anyone who loves the outdoors', 'Sustainability enthusiasts'],
    ingenErfarenhetAv: ['environmental science', 'biology', 'climate issues'],
  },
  {
    slug: 'kultur-konst',
    titel: 'Culture & arts',
    kortBeskrivning: 'Use creativity as a tool for change — in art, media, theatre and cultural heritage.',
    emoji: '🎨',
    farg: 'coral',
    intro: `Culture and arts within ESC is about more than aesthetics — it is about how creativity can build bridges, heal wounds and create community. Projects exist in everything from municipal cultural centres and folk education organisations to street art projects, community radio and historical archives. If you have a creative heart and want to use it for something bigger than yourself, this is your area.`,
    vadGorDu: [
      'Run art workshops and creative studios for all ages',
      'Work with theatre, music or dance as social pedagogical tools',
      'Produce podcasts, video and digital content for local communities',
      'Preserve and document cultural heritage, archives and oral traditions',
      'Organise cultural events, festivals and exhibitions',
      'Work with street art, mural painting and public art',
      'Contribute to cultural exchange and intercultural dialogue',
    ],
    typiskaDagar: [
      {
        titel: 'Theatre workshop with young people',
        beskrivning: 'You facilitate an improvisation exercise with 15 teenagers in a suburb. The theme is discrimination. It starts cautiously — an hour later three of them are in tears and everyone is applauding.',
      },
      {
        titel: 'Archive work',
        beskrivning: 'You sit with an 80-year-old and record her stories about life under communism. Her voice must be preserved. You are the bridge to the future.',
      },
      {
        titel: 'Community radio',
        beskrivning: 'You produce this week\'s programme on the local community radio station. The interviews, the mixing, the broadcast — all yours. And 2,000 listeners are tuned in.',
      },
    ],
    vadLarDuDig: [
      'Creative facilitation methods and artistic processes',
      'Cultural production and event management',
      'Media production — audio, video, photo and text',
      'Cultural heritage documentation and archival methods',
      'How art and culture are used as tools for social change',
    ],
    exempelProjekt: [
      {
        land: 'Italy',
        organisation: 'Arci Napoli',
        beskrivning: 'Social cultural work in Naples\' historic centre. Theatre, music and art as tools for reaching young people at risk. 6 months.',
      },
      {
        land: 'Czech Republic',
        organisation: 'Prostor plus',
        beskrivning: 'Community media project in Ostrava. The volunteer produces radio and documentary film with young people from marginalised groups.',
      },
      {
        land: 'France',
        organisation: 'La Ligue de l\'Enseignement',
        beskrivning: 'Cultural folk education in rural communities in Brittany. Exhibitions, talks and creative workshops for the elderly and young people.',
      },
    ],
    pasarFor: ['Art & design students', 'Creative practitioners', 'Media enthusiasts', 'Theatre people', 'Musicians'],
    ingenErfarenhetAv: ['art', 'media', 'theatre', 'music'],
  },
  {
    slug: 'halsa-omsorg',
    titel: 'Health & care',
    kortBeskrivning: 'Contribute to wellbeing — from public health work and prevention to palliative care.',
    emoji: '💚',
    farg: 'purple',
    intro: `Health and care is a broad and deeply meaningful area within ESC. As a volunteer you do not work as healthcare staff — but as a human resource who makes a difference in the gaps: the reassuring presence, the conversations that professionals don't have time for, the activities that strengthen recovery and quality of life. Projects are often connected to the Red Cross, hospices, psychosocial organisations or public health initiatives.`,
    vadGorDu: [
      'Support patients and families in palliative care and hospice settings',
      'Work with mental health — support groups, prevention initiatives, recovery projects',
      'Organise health-promoting activities — exercise, nutrition, mindfulness',
      'Support the elderly in care homes and day centres',
      'Public health communication — campaigns, information and digital health',
      'Work within rehabilitation and support people with chronic illness',
      'Contribute to projects on sexual health, addiction care and harm reduction',
    ],
    typiskaDagar: [
      {
        titel: 'Morning at the hospice',
        beskrivning: 'You sit by the bed of a man who can no longer speak. You hold his hand and read aloud from his favourite book. His daughter thanks you at the door. You understand why you are here.',
      },
      {
        titel: 'The health circle',
        beskrivning: 'You lead a movement group for elderly people with depression. Nothing advanced — some stretching, a walk and conversation. But the three who otherwise never leave their rooms are here today.',
      },
      {
        titel: 'Youth mental health project',
        beskrivning: 'You facilitate a workshop on stress and anxiety with secondary school students. You share something of your own. The room breathes easier afterwards.',
      },
    ],
    vadLarDuDig: [
      'Basic psychosocial first aid',
      'Communication in difficult and emotionally charged situations',
      'Public health perspectives and health-promoting work',
      'Ethics in care and healthcare',
      'Teamwork in professional care environments',
    ],
    exempelProjekt: [
      {
        land: 'Belgium',
        organisation: 'Rode Kruis Vlaanderen',
        beskrivning: 'Psychosocial support for lonely elderly people in Ghent. Home visits, conversation and activities. One of the simplest and most important things you can do.',
      },
      {
        land: 'Austria',
        organisation: 'Caritas Wien',
        beskrivning: 'Hospice volunteer in Vienna — presence and support for the dying and their families. Demands maturity and is life-changing.',
      },
      {
        land: 'Estonia',
        organisation: 'Peaasi.ee',
        beskrivning: 'Digital mental health and youth project in Tallinn. Produce content, organise events and work against the stigma surrounding mental illness.',
      },
    ],
    pasarFor: ['Medicine & nursing students', 'Psychology students', 'Anyone who wants to work with people in crisis', 'Socially engaged individuals'],
    ingenErfarenhetAv: ['healthcare', 'psychology', 'care work'],
  },
]

export function getOmradeEn(slug: string): Omrade | undefined {
  return omradenEn.find(o => o.slug === slug)
}
