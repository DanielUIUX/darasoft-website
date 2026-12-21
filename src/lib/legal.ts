import type { Locale } from "./i18n";
import { consentKey } from "./consent";

/**
 * Legal pages. They describe what this site really does, so update them (and
 * `updated`) when that changes: a new tool, a new form, another provider.
 * Text may contain [label](href) links; a list is an array of strings.
 */
export type LegalBlock = string | readonly string[];
export type LegalDocument = {
  title: string;
  intro: string;
  sections: readonly { title: string; blocks: readonly LegalBlock[] }[];
};
export type LegalSlug = "privacy" | "cookies" | "terms";

export const updated: Record<Locale, string> = {
  en: "21 December 2026",
  ro: "21 decembrie 2026",
};

const mail = "[contact@dara-soft.com](mailto:contact@dara-soft.com)";
const phone = "[+40 761 433 331](tel:+40761433331)";

export const legal: Record<LegalSlug, Record<Locale, LegalDocument>> = {
  privacy: {
    ro: {
      title: "Politica de confidențialitate",
      intro:
        "Ce date personale primim prin acest site, la ce le folosim și ce drepturi ai, conform Regulamentului (UE) 2016/679 (GDPR).",
      sections: [
        {
          title: "Cine răspunde de datele tale",
          blocks: [
            `Operatorul datelor este Darasoft SRL, CUI 54453817, Nr. Reg. Com. J2026023312005, cu sediul în Valea Borcutului nr. 154, jud. Bistrița-Năsăud, cod 425302. Pentru orice întrebare despre datele tale, scrie-ne la ${mail}.`,
          ],
        },
        {
          title: "Ce date primim",
          blocks: [
            [
              "Din formularul de contact: numele, adresa de e-mail, compania (opțional), tipul de proiect și mesajul tău.",
              "Dacă ai venit dintr-un link publicat de noi, de exemplu pe o rețea socială: numele rețelei și al postării. Sunt scrise în adresa linkului; le primim odată cu formularul și nu le salvăm în browser.",
              "Din corespondență: ce ne scrii sau ne spui prin e-mail sau la telefon.",
              "Date tehnice: adresa IP și tipul de browser, pe care serverul care găzduiește site-ul le primește la fiecare vizită. Fără adresa IP, paginile nu pot ajunge la tine.",
            ],
            "Numele, adresa de e-mail și mesajul sunt necesare ca să îți putem răspunde.",
            "Numărăm vizitele fără cookie-uri, cu Vercel Web Analytics: pagina deschisă, site-ul de pe care ai venit, țara, regiunea și orașul aproximativ, tipul de dispozitiv, sistemul de operare și browserul. Vizitatorii sunt deosebiți printr-un cod calculat din cererea trimisă de browser, care se șterge după 24 de ore. Statisticile nu arată cine ești.",
            "Doar dacă accepți cookie-urile de statistică, Google Analytics primește și: paginile pe care le vizitezi, cât stai pe ele, site-ul de pe care ai venit, orașul sau regiunea aproximativă, tipul de dispozitiv și de browser și un cod generat la întâmplare, care recunoaște browserul la următoarea vizită. Nu primește numele, e-mailul sau mesajul tău. Site-ul nu are publicitate.",
          ],
        },
        {
          title: "De ce le folosim și pe ce temei",
          blocks: [
            [
              "Ca să îți răspundem și să îți facem o ofertă: demersuri la cererea ta, înainte de încheierea unui contract (art. 6 alin. 1 lit. b GDPR) sau, dacă ne scrii în numele unei firme, interesul nostru legitim de a răspunde solicitării (lit. f).",
              "Ca să ținem site-ul și formularul în siguranță: interesul nostru legitim (lit. f).",
              "Ca să numărăm vizitele și să vedem ce pagini sunt deschise, fără cookie-uri, cu Vercel Web Analytics: interesul nostru legitim de a ști cum este folosit site-ul (lit. f). Te poți opune scriindu-ne.",
              "Ca să vedem ce pagini sunt utile și să îmbunătățim site-ul, cu Google Analytics: acordul tău (lit. a). Îl poți retrage oricând din „Setări cookie-uri”, din subsolul paginii, iar restul site-ului merge la fel.",
              "Ca să respectăm legea, de exemplu în contabilitate, dacă ajungem să lucrăm împreună: obligație legală (lit. c).",
            ],
            "Nu luăm decizii automate pe baza datelor tale și nu creăm profiluri.",
          ],
        },
        {
          title: "Cât timp le păstrăm",
          blocks: [
            "Păstrăm mesajele cât timp avem nevoie de ele ca să îți răspundem și să discutăm o colaborare. Dacă nu ajungem să lucrăm împreună, le ștergem. Datele clienților se păstrează conform contractului și termenelor legale, de exemplu cele financiar-contabile.",
            "Google Analytics păstrează datele despre vizite cel mult 14 luni.",
          ],
        },
        {
          title: "Cine le mai primește",
          blocks: [
            "Nu vindem date personale. Ajung doar la furnizorii care ne ajută să ținem site-ul și e-mailul în funcțiune:",
            [
              "Vercel Inc. (SUA), care găzduiește site-ul și numără vizitele.",
              "Hostinger (UE), care găzduiește căsuța noastră de e-mail și ne livrează mesajele din formular.",
              "Google Ireland Limited (Irlanda), pentru Google Analytics, doar dacă ți-ai dat acordul. Vezi [cum folosește Google datele](https://policies.google.com/technologies/partner-sites).",
            ],
            "Le putem transmite și autorităților, dacă legea ne obligă.",
          ],
        },
        {
          title: "Transferuri în afara Spațiului Economic European",
          blocks: [
            "Vercel și Google pot prelucra date în Statele Unite. Transferurile se fac pe una dintre bazele prevăzute de GDPR: o decizie de adecvare sau clauzele contractuale standard aprobate de Comisia Europeană.",
          ],
        },
        {
          title: "Drepturile tale",
          blocks: [
            "Ai dreptul:",
            [
              "să afli ce date avem despre tine și să primești o copie;",
              "să corectăm datele greșite;",
              "să ștergem datele;",
              "să limităm folosirea lor;",
              "să primești datele într-un format pe care îl poți muta în altă parte;",
              "să te opui folosirii lor pe baza interesului nostru legitim;",
              "să îți retragi oricând acordul, fără să fie afectat ce s-a făcut până atunci.",
            ],
            `Scrie-ne la ${mail}. Răspundem în cel mult o lună. Dacă ești de părere că nu ți-am respectat drepturile, poți depune o plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal, [dataprotection.ro](https://www.dataprotection.ro/).`,
          ],
        },
        {
          title: "Securitate",
          blocks: [
            "Site-ul folosește conexiuni criptate (HTTPS), iar la mesaje au acces doar oamenii care au nevoie de ele ca să îți răspundă.",
          ],
        },
        {
          title: "Modificări",
          blocks: [
            "Dacă se schimbă felul în care folosim datele, actualizăm această pagină și data de sus.",
          ],
        },
      ],
    },
    en: {
      title: "Privacy policy",
      intro:
        "What personal data we receive through this site, what we use it for and what your rights are, under Regulation (EU) 2016/679 (GDPR).",
      sections: [
        {
          title: "Who is responsible for your data",
          blocks: [
            `The controller is Darasoft SRL, tax ID (CUI) 54453817, Trade Register no. J2026023312005, registered office at Valea Borcutului 154, Bistrița-Năsăud county, 425302, Romania. For any question about your data, write to ${mail}.`,
          ],
        },
        {
          title: "What data we receive",
          blocks: [
            [
              "From the contact form: your name, email address, company (optional), project type and message.",
              "If you came from a link we published, for example on a social network: the name of the network and of the post. They are written in the link’s address; we receive them with the form and do not save them in your browser.",
              "From correspondence: what you write or tell us by email or phone.",
              "Technical data: your IP address and browser type, which the server hosting the site receives on every visit. Without the IP address, pages cannot reach you.",
            ],
            "We need your name, email address and message to be able to reply.",
            "We count visits without cookies, with Vercel Web Analytics: the page opened, the site you came from, your approximate country, region and city, the type of device, the operating system and the browser. Visitors are told apart by a code calculated from the request your browser sends, which is discarded after 24 hours. The statistics do not show who you are.",
            "Only if you accept statistics cookies, Google Analytics also receives: the pages you visit, how long you stay on them, the site you came from, your approximate city or region, the type of device and browser, and a randomly generated code that recognises the browser on your next visit. It does not receive your name, email or message. The site has no advertising.",
          ],
        },
        {
          title: "Why we use it, and on what basis",
          blocks: [
            [
              "To reply and prepare an offer: steps taken at your request before a contract (Art. 6(1)(b) GDPR) or, if you write on behalf of a company, our legitimate interest in answering the request (Art. 6(1)(f)).",
              "To keep the site and the form secure: our legitimate interest (Art. 6(1)(f)).",
              "To count visits and see which pages are opened, without cookies, with Vercel Web Analytics: our legitimate interest in knowing how the site is used (Art. 6(1)(f)). You can object by writing to us.",
              "To see which pages are useful and improve the site, with Google Analytics: your consent (Art. 6(1)(a)). You can withdraw it at any time from “Cookie settings” at the bottom of the page; the rest of the site works the same.",
              "To comply with the law, for example in accounting, if we end up working together: legal obligation (Art. 6(1)(c)).",
            ],
            "We make no automated decisions based on your data and build no profiles.",
          ],
        },
        {
          title: "How long we keep it",
          blocks: [
            "We keep messages for as long as we need them to reply and discuss working together. If that doesn’t lead to a project, we delete them. Client data is kept according to the contract and the periods set by law, for example for accounting.",
            "Google Analytics keeps visit data for at most 14 months.",
          ],
        },
        {
          title: "Who else receives it",
          blocks: [
            "We do not sell personal data. It only reaches the providers that help us run the site and our email:",
            [
              "Vercel Inc. (USA), which hosts the site and counts visits.",
              "Hostinger (EU), which hosts our mailbox and delivers the form messages to us.",
              "Google Ireland Limited (Ireland), for Google Analytics, only if you gave your consent. Google explains [how it uses data](https://policies.google.com/technologies/partner-sites).",
            ],
            "We may also share it with the authorities, if the law requires it.",
          ],
        },
        {
          title: "Transfers outside the European Economic Area",
          blocks: [
            "Vercel and Google may process data in the United States. Transfers rely on one of the grounds set out in the GDPR: an adequacy decision or the standard contractual clauses approved by the European Commission.",
          ],
        },
        {
          title: "Your rights",
          blocks: [
            "You have the right to:",
            [
              "find out what data we hold about you and receive a copy;",
              "have wrong data corrected;",
              "have your data erased;",
              "restrict how it is used;",
              "receive your data in a format you can move elsewhere;",
              "object to its use based on our legitimate interest;",
              "withdraw your consent at any time, without affecting what was done before.",
            ],
            `Write to ${mail}. We reply within one month. If you believe we have not respected your rights, you can file a complaint with the Romanian data protection authority (ANSPDCP), [dataprotection.ro](https://www.dataprotection.ro/).`,
          ],
        },
        {
          title: "Security",
          blocks: [
            "The site uses encrypted connections (HTTPS), and only the people who need your message in order to reply have access to it.",
          ],
        },
        {
          title: "Changes",
          blocks: [
            "If the way we use data changes, we update this page and the date at the top.",
          ],
        },
      ],
    },
  },
  cookies: {
    ro: {
      title: "Politica de cookie-uri",
      intro:
        "Pe scurt: folosim cookie-uri de statistică doar dacă le accepți. Nu folosim cookie-uri de publicitate.",
      sections: [
        {
          title: "Ce sunt cookie-urile",
          blocks: [
            "Sunt fișiere mici pe care un site le salvează în browserul tău. Unele sunt necesare ca site-ul să funcționeze, altele urmăresc ce face vizitatorul. Browserul are și un spațiu de stocare locală, folosit în același scop.",
          ],
        },
        {
          title: "Strict necesare",
          blocks: [
            "Salvăm alegerea ta despre cookie-uri, ca să nu te întrebăm la fiecare vizită. Nu e nevoie de acord pentru asta.",
            [
              `Nume: ${consentKey}`,
              "Tip: stocare locală în browser, folosită doar de acest site",
              "Durată: te întrebăm din nou după 6 luni",
            ],
          ],
        },
        {
          title: "Statistică, doar cu acordul tău",
          blocks: [
            "Google Analytics ne arată ce pagini sunt citite și de unde vin vizitatorii. Până nu apeși „Accept”, nu se încarcă nimic de la Google. Dacă închizi mesajul din „×”, înseamnă refuz. Funcțiile de publicitate sunt oprite.",
            [
              "Nume: _ga și _ga_ urmat de codul site-ului nostru",
              "La ce folosesc: deosebesc un vizitator de altul, printr-un cod generat la întâmplare",
              "Durată: 13 luni de la ultima vizită",
              "Furnizor: Google Ireland Limited",
            ],
            "Separat, numărăm vizitele cu Vercel Web Analytics, care nu folosește cookie-uri și nu salvează nimic în browser. Detaliile sunt în [Politica de confidențialitate](/privacy).",
          ],
        },
        {
          title: "Cum îți schimbi alegerea",
          blocks: [
            "Apasă „Setări cookie-uri” în subsolul oricărei pagini. Dacă alegi „Refuz”, oprim Google Analytics și ștergem cookie-urile lui. Poți șterge datele salvate și din setările browserului; în acest caz te întrebăm din nou la următoarea vizită.",
          ],
        },
        {
          title: "Site-urile altor companii",
          blocks: [
            "Avem linkuri către rețelele sociale, către partenerul nostru Check8ge și către site-urile clienților. Sunt linkuri simple: nu încarcă nimic de la aceste companii cât timp ești pe site-ul nostru. După ce le deschizi, se aplică regulile lor.",
          ],
        },
        {
          title: "Baza legală",
          blocks: [
            "Ce e strict necesar folosim fără acord. Cookie-urile de statistică le folosim doar cu acordul tău, conform Legii nr. 506/2004 și GDPR. Dacă adăugăm altele, le trecem mai întâi pe această pagină și te întrebăm din nou.",
            "Despre datele personale citești în [Politica de confidențialitate](/privacy).",
          ],
        },
      ],
    },
    en: {
      title: "Cookie policy",
      intro:
        "In short: we use statistics cookies only if you accept them. We use no advertising cookies.",
      sections: [
        {
          title: "What cookies are",
          blocks: [
            "They are small files a site saves in your browser. Some are needed for the site to work, others follow what the visitor does. Browsers also have local storage, which is used for the same purpose.",
          ],
        },
        {
          title: "Strictly necessary",
          blocks: [
            "We save your choice about cookies, so we don’t ask on every visit. This needs no consent.",
            [
              `Name: ${consentKey}`,
              "Type: local storage in the browser, used by this site only",
              "Duration: we ask again after 6 months",
            ],
          ],
        },
        {
          title: "Statistics, only with your consent",
          blocks: [
            "Google Analytics shows us which pages are read and where visitors come from. Nothing is loaded from Google until you press “Accept”. Closing the message with “×” means refuse. Its advertising features are turned off.",
            [
              "Name: _ga and _ga_ followed by our site’s code",
              "Purpose: tell one visitor from another, with a randomly generated code",
              "Duration: 13 months from your last visit",
              "Provider: Google Ireland Limited",
            ],
            "Separately, we count visits with Vercel Web Analytics, which uses no cookies and saves nothing in your browser. The details are in the [Privacy policy](/privacy).",
          ],
        },
        {
          title: "How to change your choice",
          blocks: [
            "Press “Cookie settings” at the bottom of any page. If you choose “Refuse”, we stop Google Analytics and delete its cookies. You can also delete saved data in your browser settings; we will then ask again on your next visit.",
          ],
        },
        {
          title: "Other companies’ sites",
          blocks: [
            "We link to social networks, to our partner Check8ge and to clients’ sites. They are plain links: they load nothing from those companies while you are on our site. Once you open them, their own rules apply.",
          ],
        },
        {
          title: "Legal basis",
          blocks: [
            "What is strictly necessary is used without consent. Statistics cookies are used only with your consent, under Romanian Law no. 506/2004 and the GDPR. If we add others, we list them on this page first and ask you again.",
            "Our [Privacy policy](/privacy) explains how we use personal data.",
          ],
        },
      ],
    },
  },
  terms: {
    ro: {
      title: "Termeni și condiții",
      intro:
        "Regulile de folosire a acestui site. Proiectele pentru clienți se fac pe baza contractului semnat cu fiecare dintre ei.",
      sections: [
        {
          title: "Cine suntem",
          blocks: [
            "Site-ul este administrat de Darasoft SRL, CUI 54453817, înregistrată la Registrul Comerțului sub nr. J2026023312005, cu sediul în Valea Borcutului nr. 154, jud. Bistrița-Năsăud, cod 425302.",
            `Ne poți scrie la ${mail} sau suna la ${phone}.`,
          ],
        },
        {
          title: "Ce găsești pe site",
          blocks: [
            "Site-ul prezintă serviciile, produsele și proiectele noastre și îți permite să ne trimiți un mesaj. Informațiile au caracter informativ și nu reprezintă o ofertă fermă. Pe site nu se vând produse și nu se fac plăți.",
            "Ce livrăm, prețul, termenele și condițiile unui proiect se stabilesc prin contract.",
          ],
        },
        {
          title: "Cum folosești site-ul",
          blocks: [
            "Te rugăm:",
            [
              "să nu folosești site-ul în scopuri ilegale;",
              "să nu încerci să ocolești măsurile de securitate;",
              "să nu trimiți prin formular date ale altor persoane fără să ai dreptul;",
              "să nu copiezi conținutul în scop comercial fără acordul nostru scris.",
            ],
          ],
        },
        {
          title: "Drepturi de autor",
          blocks: [
            "Textele, designul site-ului și logo-ul Darasoft ne aparțin. Logo-urile, mărcile și imaginile proiectelor aparțin clienților, partenerilor sau titularilor lor și apar pe site ca să ne prezentăm munca și colaborările.",
          ],
        },
        {
          title: "Linkuri către alte site-uri",
          blocks: [
            "Unele linkuri duc la site-uri ale altor companii. Nu răspundem de conținutul și regulile lor.",
          ],
        },
        {
          title: "Răspundere",
          blocks: [
            "Avem grijă ca informațiile să fie corecte și actuale, dar pot apărea greșeli sau întreruperi. Dacă observi ceva greșit, scrie-ne. Nimic din acești termeni nu limitează drepturile pe care ți le dă legea.",
          ],
        },
        {
          title: "Legea aplicabilă",
          blocks: [
            "Se aplică legea română. Încercăm să rezolvăm orice neînțelegere pe cale amiabilă, iar dacă nu reușim, decid instanțele competente din România. Dacă ești consumator, te poți adresa și Autorității Naționale pentru Protecția Consumatorilor, [anpc.ro](https://anpc.ro/).",
          ],
        },
        {
          title: "Modificări",
          blocks: [
            "Putem actualiza acești termeni. Versiunea în vigoare este cea de pe această pagină, cu data de sus.",
          ],
        },
      ],
    },
    en: {
      title: "Terms and conditions",
      intro:
        "The rules for using this site. Client projects are governed by the contract signed with each client.",
      sections: [
        {
          title: "Who we are",
          blocks: [
            "The site is run by Darasoft SRL, tax ID (CUI) 54453817, Trade Register no. J2026023312005, registered office at Valea Borcutului 154, Bistrița-Năsăud county, 425302, Romania.",
            `You can write to ${mail} or call ${phone}.`,
          ],
        },
        {
          title: "What the site offers",
          blocks: [
            "The site presents our services, products and projects and lets you send us a message. The information is for guidance and is not a binding offer. Nothing is sold and no payments are made on the site.",
            "The deliverables, price, deadlines and terms of a project are set out in a contract.",
          ],
        },
        {
          title: "How to use the site",
          blocks: [
            "Please do not:",
            [
              "use the site for illegal purposes;",
              "try to get around its security measures;",
              "send other people’s data through the form without the right to do so;",
              "copy the content for commercial use without our written consent.",
            ],
          ],
        },
        {
          title: "Copyright",
          blocks: [
            "The texts, the site’s design and the Darasoft logo are ours. Project logos, trademarks and images belong to our clients, partners or their owners, and appear here to present our work and partnerships.",
          ],
        },
        {
          title: "Links to other sites",
          blocks: [
            "Some links lead to other companies’ sites. We are not responsible for their content or rules.",
          ],
        },
        {
          title: "Liability",
          blocks: [
            "We take care to keep the information correct and up to date, but mistakes or interruptions can happen. If you notice something wrong, write to us. Nothing in these terms limits the rights the law gives you.",
          ],
        },
        {
          title: "Applicable law",
          blocks: [
            "Romanian law applies. We try to settle any disagreement amicably; failing that, the competent Romanian courts decide. If you are a consumer, you can also contact the Romanian consumer protection authority, [anpc.ro](https://anpc.ro/).",
          ],
        },
        {
          title: "Changes",
          blocks: [
            "We may update these terms. The version in force is the one on this page, with the date at the top.",
          ],
        },
      ],
    },
  },
};
