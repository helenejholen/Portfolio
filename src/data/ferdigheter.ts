import type { SkillGroup } from '../types/skill'

/**
 * Bare ting du kan vise til i et prosjekt eller emne.
 * Grupper med tom liste vises ikke på siden.
 */
export const ferdigheter: SkillGroup[] = [
    {
        title: 'Frontend',
        items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Bootstrap', 'Responsivt design'],
    },
    {
        title: 'Backend',
        items: ['C#', 'ASP.NET Core (MVC og Web API)', 'REST API', 'Entity Framework Core', 'SQLite', 'ASP.NET Core Identity', 'xUnit'],
    },
    {
        title: 'UX/UI',
        items: ['Behovskartlegging', 'Skisser og idéutvikling', 'Visuell profil og fargepalett', 'Testing og iterasjon', 'Canva', 'Universell utforming (WCAG)'],
    },
    {
        title: 'Verktøy',
        items: ['Git og GitHub', 'Vite', 'GitHub Actions'],
    },
]
