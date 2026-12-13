export type Project = {
    /** Brukes som id og senere som URL til case-siden i v2 (f.eks. #/prosjekter/<slug>). */
    slug: string;
    title: string;
    /** 2–3 setninger: hvilket problem, og hvordan løste dere det? */
    summary: string;
    /** Din rolle, særlig viktig i gruppeprosjekter. */
    role: string;
    tech: string[];
    /** Importert bilde (fra src/assets) eller URL. */
    image?: string;
    /** Påkrevd når image er satt: beskriv hva skjermbildet viser. */
    imageAlt?: string;
    liveUrl?: string;
    repoUrl?: string;
}
