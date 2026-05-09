export type Omrade = {
  slug: string
  titel: string
  kortBeskrivning: string
  emoji: string
  farg: 'blue' | 'yellow' | 'green' | 'coral' | 'purple' | 'teal'
  intro: string
  vadGorDu: string[]
  typiskaDagar: { titel: string; beskrivning: string }[]
  vadLarDuDig: string[]
  exempelProjekt: { land: string; organisation: string; beskrivning: string }[]
  pasarFor: string[]
  ingenErfarenhetAv: string[]
}

export const omraden: Omrade[] = [
  {
    slug: 'socialt-arbete',
    titel: 'Socialt arbete & inkludering',
    kortBeskrivning: 'Stöd människor i utsatta situationer och bidra till ett mer inkluderande samhälle.',
    emoji: '🤝',
    farg: 'blue',
    intro: `Socialt arbete och inkludering är ett av de vanligaste och mest efterfrågade områdena inom ESC. Här arbetar du nära människor som av olika anledningar befinner sig i utsatta situationer — det kan handla om hemlösa, äldre utan socialt nätverk, barn i riskzon, människor med funktionsnedsättning eller ungdomar som fallit utanför systemet. Arbetet är konkret, meningsfullt och ofta omedelbart synligt.`,
    vadGorDu: [
      'Stöd barn och ungdomar på fritidsgårdar, ungdomscentrum och öppna mötesplatser',
      'Hjälp äldre med vardagsaktiviteter, sällskap och digitalt stöd',
      'Assistera på dagcenter och boenden för personer med funktionsnedsättning',
      'Organisera workshops, sport och kulturaktiviteter för utsatta grupper',
      'Arbeta med hemlösa på härbärgen, soppkök eller i gatuprojekt',
      'Stöd familjer i kris genom socialtjänst eller NGO-verksamhet',
      'Bidra med läxhjälp och mentorskap för barn från svaga socioekonomiska bakgrunder',
    ],
    typiskaDagar: [
      {
        titel: 'Morgon på ungdomscentrum',
        beskrivning: 'Du hälsar välkommen till tonåringar som droppar in under skoldagen. Hjälper till med läxor, spelar bordtennis och samtalar om framtiden med elever som saknar positiva vuxna förebilder.',
      },
      {
        titel: 'Eftermiddag på äldreboende',
        beskrivning: 'Du anordnar en musikstund och en minneskafé med de äldre. Hjälper dem ringa hem till sina familjer via surfplattan. För många är du dagens enda besökare.',
      },
      {
        titel: 'Kväll på härbärge',
        beskrivning: 'Du tar emot hemlösa, serverar middag och lyssnar. Ibland oversätter du — ibland räcker det att vara en människa som ser dem.',
      },
    ],
    vadLarDuDig: [
      'Empatisk och icke-dömande kommunikation',
      'Krishantering och emotionell stabilitet',
      'Teamwork i mångkulturella miljöer',
      'Grundläggande förståelse för sociala system och välfärdsmodeller',
      'Praktisk erfarenhet som är direkt meriterande inom socionom-, psykolog- eller pedagogikutbildningar',
    ],
    exempelProjekt: [
      {
        land: 'Spanien',
        organisation: 'Cruz Roja Barcelona',
        beskrivning: 'Arbete med barn i ekonomisk utsatthet i en av Barcelonas socialt belastade stadsdelar. Aktiviteter, läxstöd och utflykter under 6 månader.',
      },
      {
        land: 'Rumänien',
        organisation: 'Fundatia Parada',
        beskrivning: 'Gatuarbete med hemlösa barn och unga i Bukarest. Socialpedagogiskt arbete och stöd i övergång till boende och utbildning.',
      },
      {
        land: 'Finland',
        organisation: 'SPR / Röda Korset',
        beskrivning: 'Inkluderingsprojekt för äldre invandrare med aktiviteter, socialt stöd och kontaktförmedling med lokalsamhället. Helsingfors, 4 månader.',
      },
    ],
    pasarFor: ['Socionomstuderande', 'Pedagogik & psykologistudenter', 'Dig som vill jobba med människor', 'Engagerade utan formell utbildning'],
    ingenErfarenhetAv: ['Socialt arbete', 'Psykologi', 'Pedagogik'],
  },
  {
    slug: 'migration-integration',
    titel: 'Migration & integration',
    kortBeskrivning: 'Hjälp nyanlända att hitta sin plats i ett nytt land — praktiskt, socialt och kulturellt.',
    emoji: '🌐',
    farg: 'teal',
    intro: `Migration och integration är ett av de mest angelägna områdena i Europa idag. Som ESC-volontär inom detta område arbetar du direkt med människor som nyligen kommit till ett nytt land och befinner sig i en av livets mest utmanande övergångar. Du hjälper till med allt från språkinlärning och myndighetskontakt till att bygga sociala nätverk och kulturell orientering. Arbetet kräver tålamod, empati och nyfikenhet — och ger dig tillbaka enormt mycket.`,
    vadGorDu: [
      'Undervisa i landets språk för nyanlända vuxna och barn',
      'Hjälpa asylsökande att förstå och navigera rättsliga processer och rättigheter',
      'Organisera kulturella utbyten och evenemang som skapar möten mellan nyanlända och lokalbefolkning',
      'Ge praktiskt stöd vid myndighetskontakter, läkarbesök och skolmöten',
      'Arbeta i mottagningsanläggningar och transitboenden',
      'Stöd barn och ungdomar i skolan och på fritiden',
      'Dokumentera och kommunicera migranternas berättelser och behov',
    ],
    typiskaDagar: [
      {
        titel: 'Språkcafé',
        beskrivning: 'Du leder ett avslappnat språkcafé med en blandad grupp nyanlända. Ingen grammatikbok — ni pratar om mat, musik och hemstäder. Skrattet är det bästa inlärningsverktyget.',
      },
      {
        titel: 'Myndighetsmöte',
        beskrivning: 'Du följer med en familj till socialkontoret och hjälper dem förstå vad som sägs och vad dokumenten innebär. Du är bryggan mellan deras trygghet och byråkratin.',
      },
      {
        titel: 'Kulturkväll',
        beskrivning: 'Du har koordinerat en matkväll där nyanlända lagar rätter från sina hemländer och bjuder in grannar. Bordet runt sig 30 människor som aldrig annars skulle ha mötts.',
      },
    ],
    vadLarDuDig: [
      'Interkulturell kommunikation och lyhördhet',
      'Grundläggande förståelse för asyl- och migrationsrätt',
      'Språkpedagogik och informella undervisningsmetoder',
      'Förståelse för trauma och psykosocialt stöd',
      'Nätverksbyggande mellan civilsamhälle och offentlig sektor',
    ],
    exempelProjekt: [
      {
        land: 'Grekland',
        organisation: 'Praksis',
        beskrivning: 'Arbete på Lesbos med nyanlända flyktingar. Mottagning, orientering och socialt stöd. Intensivt och meningsfullt, 3–6 månader.',
      },
      {
        land: 'Tyskland',
        organisation: 'Caritas München',
        beskrivning: 'Integrationsprojekt i München — språkundervisning, mentorskap och kulturell orientering för nyanlända familjer från Syrien, Afghanistan och Eritrea.',
      },
      {
        land: 'Sverige',
        organisation: 'Rädda Barnen',
        beskrivning: 'Stöd till ensamkommande ungdomar i Sverige. Läxhjälp, fritidsaktiviteter och samtal om framtiden.',
      },
    ],
    pasarFor: ['Humanistiska studenter', 'Juridikstuderande', 'Språkintresserade', 'Dig med eget migrationsbakgrund'],
    ingenErfarenhetAv: ['Migration', 'Juridik', 'Tolkning', 'Språkundervisning'],
  },
  {
    slug: 'utbildning',
    titel: 'Utbildning & ungdom',
    kortBeskrivning: 'Inspirera nästa generation — i klassrum, på fritidsgårdar och utanför systemet.',
    emoji: '📚',
    farg: 'yellow',
    intro: `Utbildning är nyckeln till allt annat. Inom detta område arbetar ESC-volontärer med barn och unga i formella och informella sammanhang — i skolor, ungdomsorganisationer, bibliotek och på gatan. Det handlar inte om att ersätta lärare, utan om att tillföra det som mänskliga resurser och tid skapar möjlighet för: individuell uppmärksamhet, kreativa metoder och äkta engagemang.`,
    vadGorDu: [
      'Stötta lärare i klassrum som assistent — speciellt i engelska, konst och idrott',
      'Hålla workshops i kreativt skrivande, media, teater eller programmering',
      'Driva informella lärplatser för ungdomar utanför ordinarie skolgång',
      'Organisera debatter, projekt och internationella utbyten för unga',
      'Stöd elever med inlärningssvårigheter eller sociala utmaningar',
      'Undervisa vuxna som saknar grundläggande läs- och skrivförmåga',
      'Arbeta med non-formella utbildningsmetoder och ungdomspedagogik',
    ],
    typiskaDagar: [
      {
        titel: 'Morgon i klassrummet',
        beskrivning: 'Du sitter bredvid en 9-åring som kämpar med matematik. Läraren hinner inte alltid. Du gör det — och ser hur förståelsen tänds i hennes ögon.',
      },
      {
        titel: 'Workshop i mediekunskap',
        beskrivning: 'Du har förberett en övning om hur man identifierar falska nyheter med en grupp 15-åringar. Diskussionen exploderar. De har massor att säga — de behövde bara bli frågade.',
      },
      {
        titel: 'Ungdomsledarträning',
        beskrivning: 'Du faciliterar en heldag med unga ledare från fem länder. Ni arbetar med konflikthantering, beslutsfattande och hur man driver projekt. Du lär dig lika mycket som de.',
      },
    ],
    vadLarDuDig: [
      'Pedagogiska metoder och lärpsykologi',
      'Facilitering av grupper och workshops',
      'Hur man arbetar med unga i utsatta situationer',
      'Non-formella utbildningsmetoder (experiential learning, peer education)',
      'Projektledning och programplanering för ungdomsverksamhet',
    ],
    exempelProjekt: [
      {
        land: 'Portugal',
        organisation: 'Associação Júnior',
        beskrivning: 'Englishprojekt på landsbygden — volontären undervisar i engelska och kreativt tänkande på en skola med begränsade resurser i norra Portugal.',
      },
      {
        land: 'Polen',
        organisation: 'Centrum Wolontariatu',
        beskrivning: 'Non-formell utbildning för unga i Warszawa: drama, debatt och EU-medvetenhet. Jobba med ungdomar 14–25 år under 6 månader.',
      },
      {
        land: 'Bulgarien',
        organisation: 'Youth Can',
        beskrivning: 'Utbildningsstöd och mentorskap i en liten stad med hög ungdomsarbetslöshet. Fokus på livsfärdigheter och yrkesförberedelse.',
      },
    ],
    pasarFor: ['Lärarstuderande', 'Pedagogik & psykologistudenter', 'Ungdomsledare', 'Dig som gillar att lära ut'],
    ingenErfarenhetAv: ['Undervisning', 'Pedagogik', 'Barn och unga'],
  },
  {
    slug: 'miljo-hallbarhet',
    titel: 'Miljö & hållbarhet',
    kortBeskrivning: 'Jobba konkret med klimatfrågor, biologisk mångfald och hållbara samhällen.',
    emoji: '🌿',
    farg: 'green',
    intro: `Miljö och hållbarhet är det snabbast växande området inom ESC — och med god anledning. Klimatkrisen kräver handling nu, och EU ser volontärer som en vital kraft i det gröna skifte som pågår. Projekten spänner från naturvård i nationalparker till stadsnära odling, från klimatkommunikation till avfallshantering i lokalsamhällen. Det gemensamma är viljan att se förändring — och att faktiskt åstadkomma den.`,
    vadGorDu: [
      'Sköta och restaurera naturreservat, nationalparker och kustområden',
      'Arbeta med urban odling, kompostering och lokala matsystem',
      'Organisera miljöutbildning för barn, skolor och lokalsamhällen',
      'Dokumentera biologisk mångfald — fågelinventering, flora, vattenprover',
      'Driva kampanjer för återvinning, minskat svinn och hållbar konsumtion',
      'Bidra till klimatanpassningsprojekt i utsatta regioner',
      'Arbeta med förnybar energi, energieffektivisering och gröna byggnader',
    ],
    typiskaDagar: [
      {
        titel: 'Morgon i nationalparken',
        beskrivning: 'Du är ute i fält med en ranger och kartlägger häckande fågelarter längs en 8 km lång transekt. Tystnad, fältguide och kikare. Äkta naturvård.',
      },
      {
        titel: 'Miljödag med skolklassen',
        beskrivning: 'Du har tagit med 25 mellanstadiebarn till strandkanten för att rensa skräp. De hittar en hel påse plastflaskor och börjar diskutera varför de hamnat där. Du har tändt något.',
      },
      {
        titel: 'Workshopsdag om cirkulär ekonomi',
        beskrivning: 'Du facilitetrar en workshop för lokala restauranger om matsvinn. Du har förberett statistiken — de bidrar med lösningarna.',
      },
    ],
    vadLarDuDig: [
      'Praktisk naturvård och ekosystemkunskap',
      'Miljökommunikation och beteendeförändring',
      'Projektplanering för hållbarhetsinitativ',
      'Biologisk mångfald och artidentifiering',
      'EU:s gröna ramverk och klimatpolitik i praktiken',
    ],
    exempelProjekt: [
      {
        land: 'Kroatien',
        organisation: 'Zelena Akcija / Friends of the Earth',
        beskrivning: 'Naturvård och biologisk mångfaldsövervakning i Plitvicesjöarnas nationalpark. Turismhantering och strandrestaurering.',
      },
      {
        land: 'Irland',
        organisation: 'An Taisce',
        beskrivning: 'Havsmiljöprojekt på Irlands westkust. Övervakning av marin biodiversitet, strandrensning och utbildning av lokalbefolkning.',
      },
      {
        land: 'Lettland',
        organisation: 'Zaļā Brīvība',
        beskrivning: 'Urban hållbarhet i Riga — kompost, odlingsprojekt, kvartersdialog och klimatutbildning för ungdomar.',
      },
    ],
    pasarFor: ['Naturvetenskap & biologistudenter', 'Miljöaktivister', 'Dig som vill ut i naturen', 'Hållbarhetsintresserade'],
    ingenErfarenhetAv: ['Miljövetenskap', 'Biologi', 'Klimatfrågor'],
  },
  {
    slug: 'kultur-konst',
    titel: 'Kultur & konst',
    kortBeskrivning: 'Använd kreativitet som verktyg för förändring — inom konst, media, teater och kulturarv.',
    emoji: '🎨',
    farg: 'coral',
    intro: `Kultur och konst inom ESC handlar om mer än estetik — det handlar om hur kreativitet kan bygga broar, läka sår och skapa gemenskap. Projekten finns i allt från kommunala kulturhus och folkbildningsorganisationer till gatukonstprojekt, community radio och historiska arkiv. Om du har ett kreativt hjärta och vill använda det för något större än dig själv, är det här ditt område.`,
    vadGorDu: [
      'Driva konstworkshops och kreativa verkstäder för alla åldrar',
      'Arbeta med teater, musik eller dans som socialpedagogiska metoder',
      'Producera podcasts, video och digitalt innehåll för lokalsamhällen',
      'Bevara och dokumentera kulturarv, arkiv och muntliga traditioner',
      'Organisera kulturella evenemang, festivaler och utställningar',
      'Arbeta med street art, muralmålning och offentlig konst',
      'Bidra till kulturellt utbyte och interkulturell dialog',
    ],
    typiskaDagar: [
      {
        titel: 'Teaterworkshop med ungdomar',
        beskrivning: 'Du faciliterar en improvisationsövning med 15 tonåringar i en förort. Temat är diskriminering. Det börjar försiktigt — en timme senare gråter tre av dem och alla applåderar.',
      },
      {
        titel: 'Arkivarbete',
        beskrivning: 'Du sitter med en 80-åring och spelar in hennes berättelser om livet under kommunisttiden. Hennes röst ska bevaras. Du är bryggan till framtiden.',
      },
      {
        titel: 'Community radio',
        beskrivning: 'Du producerar veckans program på den lokala community-radion. Intervjuerna, mixningen, sändningen — allt är ditt. Och 2 000 lyssnare hör på.',
      },
    ],
    vadLarDuDig: [
      'Kreativa faciliteringsmetoder och konstnärliga processer',
      'Kulturproduktion och evenemangsledning',
      'Medieproduktion — audio, video, foto och text',
      'Kulturarvsdokumentation och arkivmetodik',
      'Hur konst och kultur används som verktyg för social förändring',
    ],
    exempelProjekt: [
      {
        land: 'Italien',
        organisation: 'Arci Napoli',
        beskrivning: 'Socialt kulturarbete i Neapels historiska centrum. Teater, musik och konst som verktyg för att nå unga i riskzon. 6 månader.',
      },
      {
        land: 'Tjeckien',
        organisation: 'Prostor plus',
        beskrivning: 'Community media-projekt i Ostrava. Volontären producerar radio och dokumentärfilm med unga från marginaliserade grupper.',
      },
      {
        land: 'Frankrike',
        organisation: 'La Ligue de l\'Enseignement',
        beskrivning: 'Kulturell folkbildning i landsbygdskommuner i Bretagne. Utställningar, föreläsningar och kreativa workshops för äldre och unga.',
      },
    ],
    pasarFor: ['Konst- och designstudenter', 'Kulturskapare', 'Mediaintresserade', 'Teatermänniskor', 'Musikanter'],
    ingenErfarenhetAv: ['Konst', 'Media', 'Teater', 'Musik'],
  },
  {
    slug: 'halsa-omsorg',
    titel: 'Hälsa & omsorg',
    kortBeskrivning: 'Bidra till välmående — från folkhhälsoarbete och förebyggande insatser till palliativ vård.',
    emoji: '💚',
    farg: 'purple',
    intro: `Hälsa och omsorg är ett brett och djupt meningsfullt verksamhetsområde inom ESC. Som volontär arbetar du inte som sjukvårdspersonal — utan som en mänsklig resurs som gör skillnad i mellanrummen: den trygga närvaron, de samtal som inte hinns med, aktiviteterna som stärker återhämtning och livskvalitet. Projekten är ofta kopplade till Röda Korset, hospice, psykosociala organisationer eller folkhlälsoprojekt.`,
    vadGorDu: [
      'Stötta patienter och anhöriga inom palliativ vård och hospice',
      'Arbeta med psykisk hälsa — stödgrupper, förebyggande insatser, återhämtningsprojekt',
      'Organisera hälsofrämjande aktiviteter — motion, kost, mindfulness',
      'Stöd äldre på sjukhem och dagcentrum',
      'Folkhlälsokommunikation — kampanjer, information och digital hälsa',
      'Arbete inom rehabilitering och stöd till personer med kronisk sjukdom',
      'Bidra till projekt om sexuell hälsa, beroendevård och skademinimering',
    ],
    typiskaDagar: [
      {
        titel: 'Morgon på hospice',
        beskrivning: 'Du sitter vid sängen hos en man som inte längre kan prata. Du håller hans hand och läser högt ur hans favoritbok. Hans dotter tackar dig i dörren. Du förstår varför du är här.',
      },
      {
        titel: 'Hälsocirkeln',
        beskrivning: 'Du leder en rörelsegrupp för äldre med depression. Ingen avancerad träning — lite stretching, promenad och samtal. Men de tre som annars inte lämnar rummet är med idag.',
      },
      {
        titel: 'Ungdomsprojekt om mental hälsa',
        beskrivning: 'Du faciliterar en workshop om stress och ångest med gymnasieelever. Du delar med dig av ditt eget. Rummet andas friare efteråt.',
      },
    ],
    vadLarDuDig: [
      'Grundläggande psykosocial förstahjälp',
      'Kommunikation i svåra och känslosamma situationer',
      'Folkhlälsoperspektiv och hälsofrämjande arbete',
      'Etik inom vård och omsorg',
      'Teamarbete i professionella vårdmiljöer',
    ],
    exempelProjekt: [
      {
        land: 'Belgien',
        organisation: 'Rode Kruis Vlaanderen',
        beskrivning: 'Psykosocialt stöd till ensamma äldre i Gent. Hembesök, samtal och aktiviteter. En av de enklaste och viktigaste insatser du kan göra.',
      },
      {
        land: 'Österrike',
        organisation: 'Caritas Wien',
        beskrivning: 'Hospice-volontär i Wien — närvaro och stöd till döende och deras familjer. Kräver mognad och är livsförändrande.',
      },
      {
        land: 'Estland',
        organisation: 'Peaasi.ee',
        beskrivning: 'Digital psykisk hälsa och ungdomsprojekt i Tallinn. Producera innehåll, organisera evenemang och arbeta mot stigma kring psykisk ohälsa.',
      },
    ],
    pasarFor: ['Medicin- och vårdstudenter', 'Psykologistudenter', 'Dig som vill arbeta med människor i kris', 'Socialt engagerade'],
    ingenErfarenhetAv: ['Sjukvård', 'Psykologi', 'Omsorg'],
  },
]

export function getOmrade(slug: string): Omrade | undefined {
  return omraden.find(o => o.slug === slug)
}
