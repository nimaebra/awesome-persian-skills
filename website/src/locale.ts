export interface LanguageProps {
  lang: 'fa' | 'en';
}
export const repo = 'https://github.com/nimaebra/awesome-persian-skills';
export const translator = (lang: LanguageProps['lang']) => (en: string, persian: string) =>
  lang === 'fa' ? persian : en;

export const short: Record<string, string> = {
  'writing-and-editing': 'Writing & editing',
  'poetry-literature-and-reference': 'Poetry & literature',
  'translation-dari-and-tajik': 'Translation, Dari & Tajik',
  'documents-markdown-and-publishing': 'Documents & publishing',
  'education-and-learning': 'Education & learning',
  'rtl-interfaces-and-typography': 'RTL & typography',
  'localization-and-regional-formats': 'Localization',
  'text-processing-and-ai-evaluation': 'Text & AI eval',
  'speech-subtitles-and-media': 'Speech & media',
  'iranian-services-and-discovery': 'Iranian services',
  'iranian-apis-and-integrations': 'APIs & integrations',
};
