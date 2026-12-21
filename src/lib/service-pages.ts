import type { Locale } from "./i18n";
import { priceSentence } from "./pricing";

/**
 * One page per service, plus the questions on the Services page. The texts
 * live here, in both languages, like the legal ones. They repeat only what is
 * true of real projects: no prices, terms or guarantees nobody agreed to.
 */
export type Question = { question: string; answer: string };
type ServiceText = {
  /** Browser tab and search result. */
  metaTitle: string;
  metaDescription: string;
  name: string;
  title: string;
  lead: string;
  fitTitle: string;
  fit: readonly string[];
  offerTitle: string;
  offer: readonly { title: string; text: string }[];
  examplesTitle: string;
  questions: readonly Question[];
};
export type ServicePage = {
  slug: string;
  /** Section on the Services page and value of `/contact?service=`. */
  id: "web" | "mobile" | "commerce" | "design";
  /** Real projects, by slug. */
  examples: readonly string[];
  text: Record<Locale, ServiceText>;
};

export const servicePages: readonly ServicePage[] = [
  {
    slug: "web-platforms",
    id: "web",
    examples: ["darasoft-transport", "terrapav", "blueberrycurrant"],
    text: {
      ro: {
        metaTitle: "Creare platforme web și site-uri pentru firme | Darasoft",
        metaDescription:
          "Construim platforme interne, portaluri pentru clienți și site-uri de prezentare. Vezi ce intră în proiect, exemple reale și cum se stabilește prețul.",
        name: "Platforme web",
        title: "Platforme web și site-uri pentru firme.",
        lead: "Construim platforme interne, portaluri pentru clienți și site-uri de prezentare. Le proiectăm, le dezvoltăm și le lansăm cu aceeași echipă, iar dacă vrei, le și întreținem.",
        fitTitle: "Când ai nevoie de o platformă web",
        fit: [
          "Aceleași date sunt scrise în mai multe fișiere Excel și nimeni nu știe care e varianta bună.",
          "Aprobările se cer pe WhatsApp sau pe e-mail și se pierd.",
          "Clienții sună ca să afle lucruri pe care le-ar putea vedea singuri într-un cont.",
          "Site-ul actual nu mai arată ce face firma sau nu poate fi modificat ușor.",
        ],
        offerTitle: "Ce putem construi",
        offer: [
          {
            title: "Platforme interne",
            text: "Un singur loc pentru evidențe, aprobări și rapoarte, în care fiecare om vede doar ce ține de rolul lui.",
          },
          {
            title: "Portaluri pentru clienți",
            text: "Conturi în care clienții își văd comenzile, documentele sau stadiul unei lucrări.",
          },
          {
            title: "Site-uri de prezentare",
            text: "Site-uri care explică pe înțelesul clientului ce face firma, cu un panou din care îți modifici singur textele și imaginile.",
          },
          {
            title: "Integrări",
            text: "Legături cu programele pe care le folosești deja, ca datele să nu mai fie copiate de mână dintr-un loc în altul.",
          },
        ],
        examplesTitle: "Platforme și site-uri făcute de noi",
        questions: [
          {
            question: "Cât costă o platformă web?",
            answer: `${priceSentence("website", "ro")} La o platformă, costul depinde de câte procese acoperă, câte roluri are și la ce programe se leagă, iar după prima discuție primești o propunere scrisă. Vezi și pagina de prețuri.`,
          },
          {
            question: "Putem începe cu ceva mic?",
            answer:
              "Da. Putem începe cu un singur proces, cel care îți ia cel mai mult timp, și extinde platforma după ce echipa o folosește.",
          },
          {
            question: "Se poate lega de programele pe care le avem deja?",
            answer:
              "De obicei da, dacă programul are un API sau poate exporta date. Verificăm asta la început, pentru că influențează costul. Darasoft Transport, platforma noastră, se leagă de sisteme GPS, tahograf, carduri de combustibil și ERP.",
          },
          {
            question: "Faceți și site-uri de prezentare?",
            answer:
              "Da. Terrapav, Misiunea Eldad și BlueberryCurrant sunt site-uri de prezentare făcute de noi în WordPress.",
          },
        ],
      },
      en: {
        metaTitle: "Web Platforms and Company Websites | Darasoft",
        metaDescription:
          "We build internal platforms, client portals and company websites. See what a project includes, real examples and how the price is set.",
        name: "Web platforms",
        title: "Web platforms and websites for companies.",
        lead: "We build internal platforms, client portals and company websites. The same team designs, develops and launches them, and can maintain them if you want.",
        fitTitle: "When you need a web platform",
        fit: [
          "The same data sits in several spreadsheets and nobody knows which one is right.",
          "Approvals are asked for on WhatsApp or by email, and get lost.",
          "Clients call to find out things they could check themselves in an account.",
          "Your current website no longer shows what the company does, or is hard to change.",
        ],
        offerTitle: "What we can build",
        offer: [
          {
            title: "Internal platforms",
            text: "One place for records, approvals and reports, where each person sees only what their role needs.",
          },
          {
            title: "Client portals",
            text: "Accounts where clients see their orders, their documents or the progress of a job.",
          },
          {
            title: "Company websites",
            text: "Websites that explain what the company does in the client’s own terms, with an admin where you change the text and images yourself.",
          },
          {
            title: "Integrations",
            text: "Connections to the software you already use, so nobody has to copy data by hand from one place to another.",
          },
        ],
        examplesTitle: "Platforms and websites we made",
        questions: [
          {
            question: "How much does a web platform cost?",
            answer: `${priceSentence("website", "en")} For a platform, the cost depends on how many processes it covers, how many roles it has and what software it connects to, and you get a written proposal after the first conversation. See the pricing page too.`,
          },
          {
            question: "Can we start small?",
            answer:
              "Yes. We can start with a single process, the one that takes most of your time, and extend the platform once your team is using it.",
          },
          {
            question: "Can it connect to the software we already have?",
            answer:
              "Usually yes, if the software has an API or can export data. We check this at the start, because it affects the cost. Darasoft Transport, our own platform, connects to GPS, tachograph, fuel card and ERP systems.",
          },
          {
            question: "Do you build company websites too?",
            answer:
              "Yes. Terrapav, the Eldad Mission and BlueberryCurrant are company websites we built in WordPress.",
          },
        ],
      },
    },
  },
  {
    slug: "mobile-apps",
    id: "mobile",
    examples: ["darasoft-transport"],
    text: {
      ro: {
        metaTitle: "Creare aplicații mobile iOS și Android | Darasoft",
        metaDescription:
          "Aplicații iOS și Android pentru clienți sau pentru echipa din teren, care pot merge și fără semnal. Vezi ce intră în proiect și cum se stabilește prețul.",
        name: "Aplicații mobile",
        title: "Aplicații mobile pentru iOS și Android.",
        lead: "Construim aplicații pentru clienții tăi sau pentru oamenii care lucrează pe teren, inclusiv aplicații care trebuie să meargă și fără semnal.",
        fitTitle: "Când ai nevoie de o aplicație",
        fit: [
          "Echipa de pe teren trimite poze și documente pe WhatsApp, iar cineva le trece de mână în sistem.",
          "Oamenii lucrează în locuri fără semnal și au nevoie de informații acolo.",
          "Ai nevoie de camera telefonului, de scanare sau de locație.",
          "Clienții tăi revin des și un site deschis în browser nu le mai ajunge.",
        ],
        offerTitle: "Ce putem construi",
        offer: [
          {
            title: "Aplicații pentru echipă",
            text: "Sarcini, poze, documente și confirmări trimise direct de la fața locului, fără hârtii și fără transcris.",
          },
          {
            title: "Aplicații pentru clienți",
            text: "Cont, comenzi și istoric, într-o aplicație gândită pentru telefon.",
          },
          {
            title: "Lucru fără semnal",
            text: "Datele se păstrează pe telefon și se sincronizează când revine conexiunea.",
          },
          {
            title: "Legătura cu biroul",
            text: "Aplicația lucrează cu aceeași platformă pe care o folosesc colegii de la birou, deci toți văd aceleași date.",
          },
        ],
        examplesTitle: "Platforma noastră, cu aplicație pentru șoferi",
        questions: [
          {
            question: "Cât costă o aplicație mobilă?",
            answer:
              "Depinde de câte ecrane are, dacă trebuie să meargă fără semnal și dacă are nevoie și de o platformă în spate. După prima discuție primești o propunere scrisă cu ce intră în proiect, etapele și costul.",
          },
          {
            question: "Aplicația merge și pe iPhone, și pe Android?",
            answer:
              "Da, putem construi pentru amândouă. Alegem împreună între o aplicație cross-platform și aplicații native, în funcție de ce trebuie să facă.",
          },
          {
            question: "Ați mai făcut aplicații mobile?",
            answer:
              "Da. Darasoft Driver este aplicația pe care o folosesc șoferii împreună cu Darasoft Transport, platforma noastră pentru firmele de transport.",
          },
          {
            question: "Am nevoie de o aplicație sau ajunge un site?",
            answer:
              "Dacă oamenii intră rar și doar citesc sau completează un formular, un site care arată bine pe telefon ajunge și costă mai puțin. Aplicația merită când e folosită des, fără semnal sau cu camera și locația telefonului.",
          },
        ],
      },
      en: {
        metaTitle: "iOS and Android App Development | Darasoft",
        metaDescription:
          "iOS and Android apps for your clients or your field team, including apps that work without signal. See what a project includes and how it is priced.",
        name: "Mobile apps",
        title: "Mobile apps for iOS and Android.",
        lead: "We build apps for your clients or for people who work in the field, including apps that must keep working without signal.",
        fitTitle: "When you need an app",
        fit: [
          "The field team sends photos and documents on WhatsApp, and someone enters them into the system by hand.",
          "People work where there is no signal and need information there.",
          "You need the phone’s camera, scanning or location.",
          "Your clients come back often, and a website in the browser is no longer enough.",
        ],
        offerTitle: "What we can build",
        offer: [
          {
            title: "Apps for your team",
            text: "Tasks, photos, documents and confirmations sent straight from the field, with no paper and no retyping.",
          },
          {
            title: "Apps for your clients",
            text: "Account, orders and history, in an app designed for the phone.",
          },
          {
            title: "Working without signal",
            text: "Data stays on the phone and syncs when the connection returns.",
          },
          {
            title: "Connected to the office",
            text: "The app works with the same platform your office uses, so everyone sees the same data.",
          },
        ],
        examplesTitle: "Our own platform, with an app for drivers",
        questions: [
          {
            question: "How much does a mobile app cost?",
            answer:
              "It depends on how many screens it has, whether it must work without signal and whether it needs a platform behind it. After the first conversation you get a written proposal with the scope, the stages and the cost.",
          },
          {
            question: "Will the app work on both iPhone and Android?",
            answer:
              "Yes, we can build for both. We choose between a cross-platform app and native apps together, based on what it has to do.",
          },
          {
            question: "Have you built mobile apps before?",
            answer:
              "Yes. Darasoft Driver is the app drivers use with Darasoft Transport, our platform for transport companies.",
          },
          {
            question: "Do I need an app, or is a website enough?",
            answer:
              "If people visit rarely and only read or fill in a form, a website that works well on a phone is enough and costs less. An app is worth it when it is used often, without signal, or with the phone’s camera and location.",
          },
        ],
      },
    },
  },
  {
    slug: "online-stores",
    id: "commerce",
    examples: ["pin-tiler", "bulbi-de-crini", "eldad-shop"],
    text: {
      ro: {
        metaTitle: "Creare magazin online pentru firme | Darasoft",
        metaDescription:
          "Construim magazine online cu plată cu cardul, livrare și un panou pe care îl folosești singur. Vezi magazine reale făcute de noi și ce intră în proiect.",
        name: "Magazine online",
        title: "Magazine online construite după cum vinzi.",
        lead: "Proiectăm și construim magazinul, pregătim produsele și, dacă vrei, îl întreținem după lansare. Comenzile, produsele și prețurile le administrezi singur.",
        fitTitle: "Când ai nevoie de un magazin nou",
        fit: [
          "Vinzi prin mesaje sau la telefon și pierzi comenzi.",
          "Magazinul actual e greu de folosit pe telefon.",
          "Clienții întreabă mereu aceleași lucruri înainte să cumpere.",
          "Vinzi și către firme, cu prețuri diferite de la un client la altul.",
        ],
        offerTitle: "Ce intră într-un magazin",
        offer: [
          {
            title: "Catalogul",
            text: "Categorii, variante de produs și pagini care răspund la întrebările dinaintea cumpărării.",
          },
          {
            title: "Plata și livrarea",
            text: "Plată cu cardul sau ramburs, cu costul livrării afișat înainte de plasarea comenzii.",
          },
          {
            title: "Funcții pentru produsele tale",
            text: "De exemplu, un calculator care îi spune clientului câte bucăți îi trebuie, ca la Pin Tiler.",
          },
          {
            title: "Administrarea",
            text: "Un panou din care echipa ta schimbă produse, prețuri și texte fără programator.",
          },
        ],
        examplesTitle: "Magazine făcute de noi",
        questions: [
          {
            question: "Cât costă un magazin online?",
            answer: `${priceSentence("store", "ro")} Costul final depinde de numărul de produse și de funcțiile speciale de care ai nevoie și îl primești într-o propunere scrisă, înainte să începem.`,
          },
          {
            question: "Pe ce platformă construiți magazinele?",
            answer:
              "Alegem împreună: WordPress cu WooCommerce sau cod scris de la zero. Magazinele făcute până acum pentru clienți sunt în WooCommerce. Codul propriu merită când ai nevoie de ceva ce WooCommerce nu face bine.",
          },
          {
            question: "Pot să adaug singur produse?",
            answer:
              "Da. Produsele, prețurile, stocul și textele se schimbă dintr-un panou de administrare, fără programator.",
          },
          {
            question: "Vă ocupați de magazin și după lansare?",
            answer: `Da, printr-un abonament separat. ${priceSentence("maintenance", "ro")} Ținem magazinul la zi, rezolvăm problemele și facem modificări mici. Ne ocupăm deja de Pin Tiler și de Bulbi de Crini.`,
          },
        ],
      },
      en: {
        metaTitle: "Online Store Development | Darasoft",
        metaDescription:
          "We build online stores with card payment, delivery and an admin you can run yourself. See real stores we made and what a project includes.",
        name: "Online stores",
        title: "Online stores built around how you sell.",
        lead: "We design and build the store, prepare the products and, if you want, look after it after launch. You manage orders, products and prices yourself.",
        fitTitle: "When you need a new store",
        fit: [
          "You sell through messages or by phone, and lose orders.",
          "Your current store is hard to use on a phone.",
          "Customers keep asking the same things before they buy.",
          "You also sell to companies, with prices that differ from one client to another.",
        ],
        offerTitle: "What goes into a store",
        offer: [
          {
            title: "The catalogue",
            text: "Categories, product variants and pages that answer the questions people have before buying.",
          },
          {
            title: "Payment and delivery",
            text: "Card payment or cash on delivery, with the delivery cost shown before the order is placed.",
          },
          {
            title: "Features for your products",
            text: "For example, a calculator that tells customers how many pieces they need, as we built for Pin Tiler.",
          },
          {
            title: "Administration",
            text: "An admin where your team changes products, prices and text without a developer.",
          },
        ],
        examplesTitle: "Stores we made",
        questions: [
          {
            question: "How much does an online store cost?",
            answer: `${priceSentence("store", "en")} The final cost depends on the number of products and the special features you need, and you get it in a written proposal before we start.`,
          },
          {
            question: "Which platform do you build stores on?",
            answer:
              "We choose together: WordPress with WooCommerce, or code written from scratch. The stores we have made for clients so far run on WooCommerce. Custom code is worth it when you need something WooCommerce doesn’t do well.",
          },
          {
            question: "Can I add products myself?",
            answer:
              "Yes. Products, prices, stock and text are changed from an admin panel, without a developer.",
          },
          {
            question: "Do you look after the store after launch?",
            answer: `Yes, through a separate subscription. ${priceSentence("maintenance", "en")} We keep the store up to date, fix problems and make small changes. We already look after Pin Tiler and Bulbi de Crini.`,
          },
        ],
      },
    },
  },
  {
    slug: "ui-ux-design",
    id: "design",
    examples: ["kriptomat", "storytimes", "skillforgehub"],
    text: {
      ro: {
        metaTitle: "Design UI/UX pentru aplicații și site-uri | Darasoft",
        metaDescription:
          "Proiectăm interfața aplicației sau a site-ului tău: trasee, prototip pe care poți da click și ecrane finale, gata de predat programatorilor.",
        name: "Design UI/UX",
        title: "Design UI/UX pentru aplicații și site-uri.",
        lead: "Proiectăm interfața separat de programare: traseele utilizatorilor, un prototip pe care poți da click și ecranele finale, gata de predat echipei tale sau echipei noastre.",
        fitTitle: "Când ai nevoie doar de design",
        fit: [
          "Ai programatori, dar nu ai un designer.",
          "Vrei să vezi produsul și să îl arăți altora înainte să plătești dezvoltarea.",
          "Aplicația funcționează, dar oamenii se încurcă în ea.",
          "Ai ecrane făcute de mai mulți oameni și fiecare arată altfel.",
        ],
        offerTitle: "Ce primești",
        offer: [
          {
            title: "Traseele utilizatorilor",
            text: "Ce vrea să facă fiecare om în produs și prin câți pași trece.",
          },
          {
            title: "Prototipul",
            text: "Ecrane pe care poți da click, ca să testezi ideea înainte de cod.",
          },
          {
            title: "Ecranele finale",
            text: "Designul complet, pentru desktop și pentru telefon, cu aceleași componente peste tot.",
          },
          {
            title: "Predarea",
            text: "Fișierele și explicațiile de care au nevoie programatorii ca să construiască la fel.",
          },
        ],
        examplesTitle: "Proiecte de design",
        questions: [
          {
            question: "Cât costă designul unei aplicații?",
            answer: `${priceSentence("design", "ro")} Totalul depinde de câte ecrane și câte trasee diferite are aplicația, iar după prima discuție primești o propunere scrisă.`,
          },
          {
            question: "Lucrați doar pe design, fără dezvoltare?",
            answer:
              "Da. Kriptomat, StoryTimes și SkillForgeHub sunt proiecte la care am făcut doar designul.",
          },
          {
            question: "Puteți construi și produsul după design?",
            answer:
              "Da. Aceeași echipă poate continua cu dezvoltarea, testarea și lansarea, dar nu ești obligat să continui cu noi.",
          },
        ],
      },
      en: {
        metaTitle: "UI/UX Design for Apps and Websites | Darasoft",
        metaDescription:
          "We design the interface of your app or website: user journeys, a clickable prototype and final screens, ready to hand over to developers.",
        name: "UI/UX design",
        title: "UI/UX design for apps and websites.",
        lead: "We design the interface on its own: the user journeys, a clickable prototype and the final screens, ready to hand over to your team or to ours.",
        fitTitle: "When you only need design",
        fit: [
          "You have developers, but no designer.",
          "You want to see the product and show it to others before paying for development.",
          "The app works, but people get lost in it.",
          "Your screens were made by several people and each one looks different.",
        ],
        offerTitle: "What you get",
        offer: [
          {
            title: "User journeys",
            text: "What each person wants to do in the product, and how many steps it takes.",
          },
          {
            title: "The prototype",
            text: "Screens you can click through, to test the idea before any code.",
          },
          {
            title: "Final screens",
            text: "The complete design, for desktop and phone, with the same components throughout.",
          },
          {
            title: "Handover",
            text: "The files and explanations developers need to build it the same way.",
          },
        ],
        examplesTitle: "Design projects",
        questions: [
          {
            question: "How much does it cost to design an app?",
            answer: `${priceSentence("design", "en")} The total depends on how many screens and different journeys the app has, and you get a written proposal after the first conversation.`,
          },
          {
            question: "Do you take on design without development?",
            answer:
              "Yes. Kriptomat, StoryTimes and SkillForgeHub are projects where we did only the design.",
          },
          {
            question: "Can you build the product after the design?",
            answer:
              "Yes. The same team can continue with development, testing and launch, but you don’t have to continue with us.",
          },
        ],
      },
    },
  },
];

/** Questions about working with us, shown on the Services page. */
export const generalQuestions: Record<Locale, readonly Question[]> = {
  ro: [
    {
      question: "Cum începe un proiect?",
      answer:
        "Ne scrii ce vrei să rezolvi, chiar dacă nu știi încă ce îți trebuie. Discutăm, ne uităm la ce ai deja și îți trimitem o propunere scrisă cu ce intră în proiect, etapele și costul.",
    },
    {
      question: "Cât durează un proiect?",
      answer:
        "Depinde de cât de mare este prima versiune. Propunerea conține etapele, iar pe parcurs îți arătăm ce funcționează deja, ca să nu aștepți până la final.",
    },
    {
      question: "Ce se întâmplă după lansare?",
      answer: `Poți administra produsul singur. Dacă vrei să ne ocupăm noi de el, ai un abonament separat. ${priceSentence("maintenance", "ro")}`,
    },
    {
      question: "Lucrați și cu firme din afara României?",
      answer:
        "Da. Suntem o firmă din România și lucrăm cu clienți din țară și din Europa, față în față sau la distanță.",
    },
    {
      question: "Vă pot angaja doar pentru o parte din proiect?",
      answer:
        "Da. Poți veni la noi doar pentru design sau pentru o bucată de dezvoltare, dacă restul îl acoperă echipa ta.",
    },
  ],
  en: [
    {
      question: "How does a project start?",
      answer:
        "You write to us about what you want to solve, even if you don’t know yet what you need. We talk, look at what you already have and send you a written proposal with the scope, the stages and the cost.",
    },
    {
      question: "How long does a project take?",
      answer:
        "It depends on how big the first version is. The proposal lists the stages, and we show you what already works along the way, so you don’t have to wait until the end.",
    },
    {
      question: "What happens after launch?",
      answer: `You can run the product yourself. If you want us to look after it, there is a separate subscription. ${priceSentence("maintenance", "en")}`,
    },
    {
      question: "Do you work with companies outside Romania?",
      answer:
        "Yes. We are a Romanian company and work with clients in Romania and elsewhere in Europe, in person or remotely.",
    },
    {
      question: "Can we hire you for just one part of a project?",
      answer:
        "Yes. You can come to us only for design or for a piece of development, if your own team covers the rest.",
    },
  ],
};

export function getServicePage(slug: string) {
  return servicePages.find((page) => page.slug === slug);
}
export function servicePath(id: ServicePage["id"]) {
  return `/services/${servicePages.find((page) => page.id === id)!.slug}`;
}
