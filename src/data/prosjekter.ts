import type { Project } from '../types/project'

/**
 * Prosjekter-seksjonen og menypunktet vises først når listen har innhold.
 * Felt: slug, title, summary, role, tech, og valgfritt image + imageAlt, liveUrl, repoUrl.
 * Bilder legges i src/assets/prosjekter/ og importeres øverst i filen.
 */
export const prosjekter: Project[] = [
    {
        slug: 'study-room-booking',
        title: 'Study Room Booking',
        summary:
            'Nettløsning der studenter booker grupperom på campus og kan åpne bookingen som en studieøkt ' +
            'andre kan bli med i. Vi bygde de samme funksjonene i to arkitekturer: ASP.NET Core MVC med ' +
            'Razor-views og Web API med React/TypeScript-frontend. Jeg laget blant annet datamodellen, ' +
            'API-et for studieøkter, reglene som hindrer dobbeltbooking, og gjorde om frontenden til TypeScript.',
        role: 'Fullstack i en gruppe på fire · flest commits (208 av 470)',
        tech: ['C#', 'ASP.NET Core', 'React', 'TypeScript', 'Entity Framework Core', 'SQLite', 'xUnit'],
        repoUrl: 'https://github.com/ITPE3200-HORD/study-room-booking',
    },
    {
        slug: 'professor-tale',
        title: 'Professor Tale',
        summary:
            'Praktisk IT-prosjekt på oppdrag fra professor Tale Skjølsvik ved OsloMet: visuell profil og ' +
            'kontoer på Instagram og TikTok for merkevaren «Professor Tale». Vi kartla behovene sammen ' +
            'med oppdragsgiveren, testet løsninger underveis og forbedret dem etter tilbakemelding. ' +
            'Kontoen ble overlevert ved prosjektslutt og er fremdeles i bruk.',
        role: 'Ansvar for design og idéutvikling: skisser, fargepalett og innhold',
        tech: ['Visuell profil', 'Skisser', 'Canva', 'Brukerinvolvering'],
        // Kontoen styres nå av oppdragsgiveren, så innholdet kan ha endret seg siden overleveringen.
        liveUrl: 'https://www.instagram.com/professortale/',
    },
]
