import { BEDRIJF as B } from "./bedrijf";
import type { Taal } from "./teksten";

export type Pagina = "privacy" | "terms" | "cookies";
type Sectie = { kop: string; tekst: string[] };
type Inhoud = { titel: string; secties: Sectie[] };

const wie = {
  en: `${B.naam} (trading as ${B.handelsnaam}), NIF/NIE ${B.nif}, ${B.adres}. Email: ${B.email}.`,
  nl: `${B.naam} (handelsnaam ${B.handelsnaam}), NIF/NIE ${B.nif}, ${B.adres}. E-mail: ${B.email}.`,
};

export const JURIDISCH: Record<Taal, Record<Pagina, Inhoud>> = {
  en: {
    privacy: {
      titel: "Privacy Policy",
      secties: [
        { kop: "1. Who is responsible", tekst: [`The controller of your personal data on this website is ${wie.en}`] },
        {
          kop: "2. What data we process",
          tekst: [
            "Email and messages: if you contact us by email, we process your email address, name and the content of your message to reply to you.",
            "Server logs: our hosting provider automatically records technical data such as IP address, browser type, requested page and time of the request. This is needed to deliver and secure the website.",
            "We do not use analytics or advertising trackers, we do not run user accounts and we do not sell personal data.",
          ],
        },
        {
          kop: "3. Why and on what legal basis",
          tekst: [
            "To answer your enquiries and to take steps before entering into an agreement (Art. 6(1)(b) GDPR).",
            "To keep the website secure and working (legitimate interest, Art. 6(1)(f) GDPR).",
            "To meet legal obligations, such as tax and accounting rules (Art. 6(1)(c) GDPR).",
          ],
        },
        {
          kop: "4. Who receives your data",
          tekst: [
            "We use service providers who process data on our behalf: Vercel Inc. (website hosting) and our email provider. They may only use your data to provide their service. Where data is transferred outside the European Economic Area, this is done under appropriate safeguards such as the EU Standard Contractual Clauses.",
            "We only share data with authorities when the law requires us to.",
          ],
        },
        {
          kop: "5. How long we keep data",
          tekst: [
            "Emails are kept as long as needed to handle your request and for the legal limitation periods that follow. Server logs are kept for a short period set by our hosting provider. Invoicing data is kept for the period required by Spanish tax law.",
          ],
        },
        {
          kop: "6. Your rights",
          tekst: [
            `You have the right to access, rectify, erase, restrict and object to the processing of your data, and the right to data portability. You can also withdraw consent at any time where processing is based on consent. To exercise your rights, email ${B.email}.`,
            "You may lodge a complaint with the Spanish data protection authority (Agencia Española de Protección de Datos, www.aepd.es) or with the authority in your own country.",
          ],
        },
        {
          kop: "7. Data deletion requests",
          tekst: [`If you want us to delete the data we hold about you, send an email to ${B.email} with the subject "Data deletion". We will confirm and carry out the request within 30 days.`],
        },
        { kop: "8. Cookies", tekst: ["See our Cookie Policy for details about cookies and similar technologies."] },
        { kop: "9. Changes", tekst: ["We may update this policy. The date of the latest version is shown at the top of this page."] },
      ],
    },
    terms: {
      titel: "Terms of Use",
      secties: [
        { kop: "1. About these terms", tekst: [`This website is operated by ${wie.en} By using the website you agree to these terms.`] },
        {
          kop: "2. Information on this website",
          tekst: [
            "The website presents our work and services. We try to keep the information correct and up to date, but we give no guarantee that it is complete, accurate or free of errors. Nothing on this website is a binding offer.",
          ],
        },
        {
          kop: "3. Services",
          tekst: ["Services such as software development and AI assistants are provided under a separate written agreement or quotation. In case of conflict, that agreement prevails over these terms."],
        },
        {
          kop: "4. Intellectual property",
          tekst: ["All content on this website, including text, design, logos and code, belongs to us or our licensors and is protected by intellectual property law. You may not copy, distribute or reuse it without our written permission."],
        },
        {
          kop: "5. Acceptable use",
          tekst: ["You agree not to misuse the website, attempt to gain unauthorised access, disrupt its operation, or use it for unlawful purposes."],
        },
        {
          kop: "6. Links to other websites",
          tekst: ["This website may link to third-party websites. We have no control over them and are not responsible for their content or privacy practices."],
        },
        {
          kop: "7. Liability",
          tekst: ["To the extent permitted by law, we are not liable for damage resulting from the use of, or the inability to use, this website. Nothing in these terms limits liability that cannot be limited by law."],
        },
        {
          kop: "8. Governing law",
          tekst: ["These terms are governed by Spanish law. Disputes are handled by the courts of Barcelona, without prejudice to mandatory consumer protection rules that give you the right to bring a case in your country of residence."],
        },
        { kop: "9. Contact", tekst: [`Questions about these terms: ${B.email}.`] },
      ],
    },
    cookies: {
      titel: "Cookie Policy",
      secties: [
        {
          kop: "1. What are cookies",
          tekst: ["Cookies are small files stored on your device by a website. Similar technologies, such as local storage, work in a comparable way."],
        },
        {
          kop: "2. What we use",
          tekst: [
            "This website does not set any cookies and does not use analytics, advertising or tracking cookies.",
            'We use your browser\'s local storage for one purpose: to remember your choice between light and dark mode (key "thema"). This is a preference you set yourself, it never leaves your device and it contains no personal data. It does not require consent.',
          ],
        },
        {
          kop: "3. Third parties",
          tekst: ["We do not embed third-party content that sets cookies. Fonts are served from our own domain."],
        },
        {
          kop: "4. Managing storage",
          tekst: ["You can delete local storage and cookies at any time in your browser settings. If you do, the website simply returns to the default theme."],
        },
        {
          kop: "5. Changes and contact",
          tekst: [`If we start using cookies in the future, we will update this policy and ask for consent where required. Questions: ${B.email}.`],
        },
      ],
    },
  },
  nl: {
    privacy: {
      titel: "Privacybeleid",
      secties: [
        { kop: "1. Wie is verantwoordelijk", tekst: [`Verantwoordelijke voor de verwerking van je persoonsgegevens op deze website is ${wie.nl}`] },
        {
          kop: "2. Welke gegevens we verwerken",
          tekst: [
            "E-mail en berichten: als je contact opneemt per e-mail, verwerken we je e-mailadres, naam en de inhoud van je bericht om je te antwoorden.",
            "Serverlogs: onze hostingpartij registreert automatisch technische gegevens zoals IP-adres, browsertype, opgevraagde pagina en tijdstip. Dit is nodig om de website te leveren en te beveiligen.",
            "We gebruiken geen analyse- of advertentietrackers, hebben geen gebruikersaccounts en verkopen geen persoonsgegevens.",
          ],
        },
        {
          kop: "3. Waarom en op welke grondslag",
          tekst: [
            "Om je vragen te beantwoorden en om stappen te zetten voorafgaand aan een overeenkomst (art. 6 lid 1 sub b AVG).",
            "Om de website veilig en werkend te houden (gerechtvaardigd belang, art. 6 lid 1 sub f AVG).",
            "Om aan wettelijke verplichtingen te voldoen, zoals fiscale en administratieve regels (art. 6 lid 1 sub c AVG).",
          ],
        },
        {
          kop: "4. Wie ontvangt je gegevens",
          tekst: [
            "We gebruiken dienstverleners die namens ons gegevens verwerken: Vercel Inc. (hosting van de website) en onze e-mailprovider. Zij mogen je gegevens alleen gebruiken om hun dienst te leveren. Als gegevens buiten de Europese Economische Ruimte worden verwerkt, gebeurt dat met passende waarborgen, zoals de modelcontractbepalingen van de EU.",
            "We delen gegevens alleen met overheden als de wet dat van ons vraagt.",
          ],
        },
        {
          kop: "5. Hoe lang we gegevens bewaren",
          tekst: [
            "E-mails bewaren we zolang nodig is om je verzoek af te handelen en voor de wettelijke verjaringstermijnen daarna. Serverlogs worden kort bewaard, volgens de termijn van onze hostingpartij. Facturatiegegevens bewaren we zo lang als de Spaanse belastingwet vereist.",
          ],
        },
        {
          kop: "6. Je rechten",
          tekst: [
            `Je hebt recht op inzage, rectificatie, verwijdering, beperking en bezwaar tegen de verwerking van je gegevens, en op gegevensoverdraagbaarheid. Waar verwerking op toestemming berust, kun je die altijd intrekken. Om je rechten uit te oefenen, mail je naar ${B.email}.`,
            "Je kunt een klacht indienen bij de Spaanse toezichthouder (Agencia Española de Protección de Datos, www.aepd.es) of bij de toezichthouder in je eigen land, zoals de Autoriteit Persoonsgegevens.",
          ],
        },
        {
          kop: "7. Verzoek om gegevens te verwijderen",
          tekst: [`Wil je dat we de gegevens die we over je hebben verwijderen, mail dan naar ${B.email} met als onderwerp "Gegevens verwijderen". We bevestigen en voeren je verzoek binnen 30 dagen uit.`],
        },
        { kop: "8. Cookies", tekst: ["In ons cookiebeleid lees je meer over cookies en vergelijkbare technieken."] },
        { kop: "9. Wijzigingen", tekst: ["We kunnen dit beleid aanpassen. De datum van de laatste versie staat bovenaan deze pagina."] },
      ],
    },
    terms: {
      titel: "Gebruiksvoorwaarden",
      secties: [
        { kop: "1. Over deze voorwaarden", tekst: [`Deze website wordt beheerd door ${wie.nl} Door de website te gebruiken ga je akkoord met deze voorwaarden.`] },
        {
          kop: "2. Informatie op deze website",
          tekst: [
            "De website laat ons werk en onze diensten zien. We proberen de informatie juist en actueel te houden, maar geven geen garantie dat ze volledig, accuraat of foutloos is. Niets op deze website is een bindend aanbod.",
          ],
        },
        {
          kop: "3. Diensten",
          tekst: ["Diensten zoals softwareontwikkeling en AI-assistenten leveren we onder een aparte schriftelijke overeenkomst of offerte. Bij strijdigheid gaat die overeenkomst voor deze voorwaarden."],
        },
        {
          kop: "4. Intellectueel eigendom",
          tekst: ["Alle inhoud van deze website, waaronder tekst, ontwerp, logo's en code, is van ons of van onze licentiegevers en beschermd door intellectueel eigendomsrecht. Je mag niets kopiëren, verspreiden of hergebruiken zonder onze schriftelijke toestemming."],
        },
        {
          kop: "5. Toegestaan gebruik",
          tekst: ["Je gebruikt de website niet op een verkeerde manier, probeert geen onbevoegde toegang te krijgen, verstoort de werking niet en gebruikt de website niet voor onwettige doeleinden."],
        },
        {
          kop: "6. Links naar andere websites",
          tekst: ["Deze website kan linken naar websites van derden. We hebben daar geen controle over en zijn niet verantwoordelijk voor hun inhoud of privacypraktijken."],
        },
        {
          kop: "7. Aansprakelijkheid",
          tekst: ["Voor zover de wet het toestaat, zijn we niet aansprakelijk voor schade door het gebruik van, of het niet kunnen gebruiken van, deze website. Niets in deze voorwaarden beperkt aansprakelijkheid die volgens de wet niet beperkt kan worden."],
        },
        {
          kop: "8. Toepasselijk recht",
          tekst: ["Op deze voorwaarden is Spaans recht van toepassing. Geschillen worden behandeld door de rechtbanken van Barcelona, onverminderd dwingende consumentenbescherming die je het recht geeft om te procederen in je land van verblijf."],
        },
        { kop: "9. Contact", tekst: [`Vragen over deze voorwaarden: ${B.email}.`] },
      ],
    },
    cookies: {
      titel: "Cookiebeleid",
      secties: [
        {
          kop: "1. Wat zijn cookies",
          tekst: ["Cookies zijn kleine bestanden die een website op je apparaat opslaat. Vergelijkbare technieken, zoals lokale opslag (local storage), werken op een soortgelijke manier."],
        },
        {
          kop: "2. Wat we gebruiken",
          tekst: [
            "Deze website plaatst geen cookies en gebruikt geen analyse-, advertentie- of trackingcookies.",
            'We gebruiken de lokale opslag van je browser voor één doel: onthouden of je de lichte of donkere modus hebt gekozen (sleutel "thema"). Dit is een voorkeur die je zelf instelt, het blijft op je apparaat en bevat geen persoonsgegevens. Hiervoor is geen toestemming nodig.',
          ],
        },
        {
          kop: "3. Derde partijen",
          tekst: ["We sluiten geen inhoud van derden in die cookies plaatst. Lettertypen worden vanaf ons eigen domein geladen."],
        },
        {
          kop: "4. Opslag beheren",
          tekst: ["Je kunt lokale opslag en cookies altijd verwijderen in de instellingen van je browser. De website gebruikt dan gewoon weer het standaardthema."],
        },
        {
          kop: "5. Wijzigingen en contact",
          tekst: [`Gaan we in de toekomst cookies gebruiken, dan passen we dit beleid aan en vragen we waar nodig toestemming. Vragen: ${B.email}.`],
        },
      ],
    },
  },
};

export const PADEN: Record<Taal, Record<Pagina, string>> = {
  en: { privacy: "/privacy", terms: "/terms", cookies: "/cookies" },
  nl: { privacy: "/nl/privacy", terms: "/nl/terms", cookies: "/nl/cookies" },
};
