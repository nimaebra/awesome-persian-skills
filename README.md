# Awesome Persian Skills

[![Awesome](https://awesome.re/badge.svg)](https://awesome.re)
[![176 skills](https://img.shields.io/badge/skills-176-087F73)](#browse-by-category)
[![11 categories](https://img.shields.io/badge/categories-11-365CA8)](#browse-by-category)
[![CC0 1.0](https://img.shields.io/badge/license-CC0_1.0-555)](LICENSE)
[![Check links](https://github.com/nimaebra/awesome-persian-skills/actions/workflows/check-links.yml/badge.svg)](https://github.com/nimaebra/awesome-persian-skills/actions/workflows/check-links.yml)

Write in Persian, Dari or Tajik. Find AI agent skills for translation, RTL design, documents, media and Iranian services.

**[Browse the web app](https://nimaebra.github.io/awesome-persian-skills/en/)** · **[وب‌سایت فارسی](https://nimaebra.github.io/awesome-persian-skills/)**

[راهنمای فارسی](README.fa.md) · [Browse by category](#browse-by-category) · [Quick start](#quick-start) · [Suggest a skill](https://github.com/nimaebra/awesome-persian-skills/issues/new?template=suggest-skill.yml) · [Contribute](#contributing)

## Start here

| I want to… | Start with |
| --- | --- |
| Write natural Persian | [persian-writing](https://github.com/ali2000hos/persian-writing/blob/main/SKILL.md) |
| Translate technical documentation | [farsi-it-translator](https://github.com/karamimoheb/farsi-it-translator/blob/main/SKILL.md) |
| Build an RTL application | [rtl-design](https://github.com/Baghlani/rtl-design/blob/main/skills/rtl-design/SKILL.md) |
| Create a Persian Word document | [rtl-docx](https://github.com/MohammadAminKoohi/rtl-docx/blob/main/skills/rtl-docx/SKILL.md) |
| Work with Jalali dates | [jalali-calendar](https://github.com/TronIsHere/vibefarsiui/blob/main/registry/skills/jalali-calendar/SKILL.md) |
| Prepare Persian subtitles | [yt-subtitle](https://github.com/mounesi/youtube-skills-farsi/blob/main/skills/yt-subtitle/SKILL.md) |

<a name="contents"></a>

## Browse by category

**Language and literature**

- ✍️ [Writing and editing](#writing-and-editing) (18)
- 🌐 [Translation, Dari and Tajik](#translation-dari-and-tajik) (11)
- 📚 [Poetry, literature and reference](#poetry-literature-and-reference) (10)

**Documents and education**

- 📄 [Documents, Markdown and publishing](#documents-markdown-and-publishing) (24)
- 🎓 [Education and learning](#education-and-learning) (5)

**Development and localization**

- 🎨 [RTL interfaces and typography](#rtl-interfaces-and-typography) (24)
- 📅 [Localization and regional formats](#localization-and-regional-formats) (20)
- 🧪 [Text processing and AI evaluation](#text-processing-and-ai-evaluation) (10)

**Speech and media**

- 🎙️ [Speech, subtitles and media](#speech-subtitles-and-media) (25)

**Iranian ecosystem**

- 🇮🇷 [Iranian services and discovery](#iranian-services-and-discovery) (18)
- 🔌 [Iranian APIs and integrations](#iranian-apis-and-integrations) (11)

[Featured projects](#featured-projects) · [Further discovery](#further-discovery) · [Contributing](#contributing) · [License](#license)

## Quick start

1. Open a skill to read its instructions in `SKILL.md`. See the [Agent Skills specification](https://agentskills.io/specification) for the file format.
2. Follow the publisher link for setup instructions. Review scripts, dependencies, permissions and any account requirements.
3. Install the complete skill folder for your agent and try it on a small example.

<details>
<summary>Install with the Skills CLI</summary>

With Node.js installed, run one of these commands and select your agent when prompted.

**Review an RTL layout**

```sh
npx skills add Baghlani/rtl-design \
  --skill rtl-design
```

**Prepare meeting minutes**

```sh
npx skills add soroushyasini/skills \
  --skill persian-meeting-minutes
```

See the [Skills CLI documentation](https://www.skills.sh/docs/cli). A skill that uses the Model Context Protocol (MCP) may also require a separate server.

</details>

## Full catalog

Open a skill for instructions or its publisher for the full repository. Versions reflect the skill file at review time. Check upstream for updates and terms.

<a name="writing-and-translation"></a>

### Writing and editing

Draft a letter, polish technical prose or adapt copy for a particular audience.

| Skill | What it does | Publisher |
| --- | --- | --- |
| [fawiki-editor](https://github.com/googool2/fawiki-editor/blob/main/skills/fawiki-editor/SKILL.md) | Edit Persian Wikipedia articles while preserving citations and wiki markup. | [googool2](https://github.com/googool2/fawiki-editor) |
| [lahne-man](https://github.com/RezaEsmailGol/lahne-man/blob/main/skills/lahne-man/SKILL.md) | Edit Persian or English prose for natural phrasing while preserving the writer's voice. | [Reza<wbr>Esmail<wbr>Gol](https://github.com/RezaEsmailGol/lahne-man) |
| [persian-brand-copy](https://github.com/sajadjanat/iran-market-skills/blob/main/skills/persian-brand-copy/SKILL.md) | Develop Persian campaign, landing page, and product copy for a defined audience and channel. | [sajadjanat](https://github.com/sajadjanat/iran-market-skills) |
| [persian-conver<wbr>sational](https://github.com/TronIsHere/vibefarsiui/blob/main/registry/skills/persian-conversational/SKILL.md) | Write informal Persian for chats, support replies, captions and onboarding. | [TronIsHere](https://github.com/TronIsHere/vibefarsiui) |
| [persian-editing](https://github.com/alirezach/Persian-Journalism-skills-for-AI/blob/main/skills/persian-editing/SKILL.md) | Edit Persian sentences and punctuation while preserving quotations, terminology and voice. Experimental. `v0.2.0` | [alirezach](https://github.com/alirezach/Persian-Journalism-skills-for-AI) |
| [persian-formal](https://github.com/TronIsHere/vibefarsiui/blob/main/registry/skills/persian-formal/SKILL.md) | Write formal Persian for professional email, official letters, proposals, and invoices. | [TronIsHere](https://github.com/TronIsHere/vibefarsiui) |
| [persian-language](https://github.com/nimaansari/persian-language/blob/main/SKILL.md) | Add Persian translation, spelling, and register guidance to an OpenClaw workflow. | [nimaansari](https://github.com/nimaansari/persian-language) |
| [persian-meaning-clarity](https://github.com/dashatan/persian-meaning-clarity/blob/master/SKILL.md) | Rewrite Persian support replies and technical explanations with clear referents and familiar technical terms. `v1.0.0` | [dashatan](https://github.com/dashatan/persian-meaning-clarity) |
| [persian-ortho<wbr>graphy](https://github.com/a-ahandani/persianskills/blob/main/skills/persian-orthography/SKILL.md) | Check Persian spelling and word spacing against the Academy of Persian Language and Literature’s rules. `v1.0.0` | [a-ahandani](https://github.com/a-ahandani/persianskills) · persian<wbr>skills (Edyt) |
| [persian-product-copywriter](https://github.com/astronuttt/persian-writing-skills/blob/main/skills/persian-product-copywriter/SKILL.md) | Write Persian product pages and SEO metadata with the companion extraction and editing skills. `v2.2.0` | [astronuttt](https://github.com/astronuttt/persian-writing-skills) |
| [persian-prompt-compiler](https://github.com/milad-sol/persian-prompt-compiler-skill/blob/main/persian-prompt-compiler/SKILL.md) | Turn a Persian request into a precise English agent prompt and provide a Persian back-translation for review. | [milad-sol](https://github.com/milad-sol/persian-prompt-compiler-skill) |
| [persian-research-writing](https://github.com/alaeys-cell/persian-research-writing/blob/main/skills/persian-research-writing/SKILL.md) | Plan Persian theses and scientific papers using staged research, source organization, and right-to-left Word forms. | [alaeys-cell](https://github.com/alaeys-cell/persian-research-writing) |
| [persian-technical-writing](https://github.com/onlymaj/simplified-technical-persian/blob/main/SKILL.md) | Rewrite Persian technical documentation and error messages using controlled language to reduce ambiguity. `v0.1.0` | [onlymaj](https://github.com/onlymaj/simplified-technical-persian) |
| [persian-ui-copy](https://github.com/TronIsHere/vibefarsiui/blob/main/registry/skills/persian-ui-copy/SKILL.md) | Write Persian labels, form errors, prompts and empty states. | [TronIsHere](https://github.com/TronIsHere/vibefarsiui) |
| [persian-writing](https://github.com/ali2000hos/persian-writing/blob/main/SKILL.md) | Draft and revise Persian prose for the intended reader, checking spelling, half-spaces and punctuation. `v1.4.0` | [ali2000hos](https://github.com/ali2000hos/persian-writing) |
| [salsi](https://github.com/pooooooriya/salsi/blob/main/skills/salsi/SKILL.md) | Suggest Persian equivalents for loanwords using the Pasban dictionary while preserving names and necessary technical terms. | [pooooo<wbr>oriya](https://github.com/pooooooriya/salsi) |
| [telegram-persian-enforcer](https://github.com/ehsanghaffar/skills/blob/main/skills/telegram-persian-enforcer/SKILL.md) | Draft Persian Telegram replies and reports and check them with a bundled Python linter. `v1.1.1` | [ehsan<wbr>ghaffar](https://github.com/ehsanghaffar/skills) |
| [virastar](https://github.com/mhyrzt/virastar/blob/master/SKILL.md) | Edit Persian academic manuscripts and review scholarly terminology and LaTeX or XePersian typesetting. | [mhyrzt](https://github.com/mhyrzt/virastar) |

[↑ Back to contents](#browse-by-category)

### Translation, Dari and Tajik

Translate books and technical texts, review a translation or switch between Persian, Dari, Tajik and Finglish.

| Skill | What it does | Publisher |
| --- | --- | --- |
| [dari-writing](https://github.com/a-ahandani/persianskills/blob/main/skills/dari-writing/SKILL.md) | Adapt vocabulary and formatting for Afghan Dari readers. Draft awaiting native review. `v0.1.0` | [a-ahandani](https://github.com/a-ahandani/persianskills) · persian<wbr>skills (Edyt) |
| [farsi-it-translator](https://github.com/karamimoheb/farsi-it-translator/blob/main/SKILL.md) | Translate English Markdown and MDX into Persian while preserving links, code and front matter. | [karami<wbr>moheb](https://github.com/karamimoheb/farsi-it-translator) |
| [humanities-trans<wbr>lation](https://github.com/alirezach/Persian-Journalism-skills-for-AI/blob/main/skills/humanities-translation/SKILL.md) | Translate philosophy and social science texts into Persian and check terms and citations against the source. Experimental. `v0.1.0` | [alirezach](https://github.com/alirezach/Persian-Journalism-skills-for-AI) |
| [persian](https://github.com/Mojtaba-Alehosseini/persian-skill/blob/main/skills/persian/SKILL.md) | Translate between English and Persian and check punctuation, spacing and text direction. `v1.1.0` | [Mojtaba-Ale<wbr>hosseini](https://github.com/Mojtaba-Alehosseini/persian-skill) |
| [persian-book-trans<wbr>lation](https://github.com/a-ahandani/persianskills/blob/main/skills/persian-book-translation/SKILL.md) | Translate books chapter by chapter with a shared glossary and prepare a Persian right-to-left EPUB. `v0.1.0` | [a-ahandani](https://github.com/a-ahandani/persianskills) · persian<wbr>skills (Edyt) |
| [persian-finglish](https://github.com/a-ahandani/persianskills/blob/main/skills/persian-finglish/SKILL.md) | Read romanized Persian and mixed Persian-English messages and reply in the preferred script. Adapted from [xratu](https://github.com/thesamehosuh/xratu). | [a-ahandani](https://github.com/a-ahandani/persianskills) · thesame<wbr>hosuh |
| [persian-trans<wbr>lation-review](https://github.com/a-ahandani/persianskills/blob/main/skills/persian-translation-review/SKILL.md) | Review translations into Persian, Dari, or Tajik against the source to catch omissions and changes in meaning. `v0.1.0` | [a-ahandani](https://github.com/a-ahandani/persianskills) · persian<wbr>skills (Edyt) |
| [revayat-novel](https://github.com/KiaroSama/Revayat-Novel-Skill/blob/main/skills/revayat-novel/SKILL.md) | Translate books and web novels into Persian Word documents with the `revayat-novel` CLI, preserving illustrations and footnotes. | [KiaroSama](https://github.com/KiaroSama/Revayat-Novel-Skill) |
| [revayat-scientific](https://github.com/KiaroSama/Revayat-Scientific-Skill/blob/main/skills/revayat-scientific/SKILL.md) | Translate scholarly documents into Persian with the Revayat Scientific CLI while preserving equations, citations, and figures. | [KiaroSama](https://github.com/KiaroSama/Revayat-Scientific-Skill) |
| [scientific-fa-trans<wbr>lation-skill](https://github.com/isArman/scientific-fa-translation-skill/blob/main/SKILL.md) | Translate scientific and technical documents into print-ready Persian while retaining source references and English technical terms. | [isArman](https://github.com/isArman/scientific-fa-translation-skill) |
| [tajik-writing](https://github.com/a-ahandani/persianskills/blob/main/skills/tajik-writing/SKILL.md) | Write Cyrillic Tajik using local spelling and vocabulary. Draft awaiting native review. `v0.1.0` | [a-ahandani](https://github.com/a-ahandani/persianskills) · persian<wbr>skills (Edyt) |

[↑ Back to contents](#browse-by-category)

### Poetry, literature and reference

Write and interpret verse, look up a word or find a book, article or recording.

| Skill | What it does | Publisher |
| --- | --- | --- |
| [fidibo](https://github.com/sepehr071/iran-mcp/blob/main/plugins/fidibo/skills/fidibo/SKILL.md) | Find Persian ebooks and audiobooks and compare prices through the unofficial read-only Fidibo MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [ganjoor](https://github.com/sepehr071/iran-mcp/blob/main/plugins/ganjoor/skills/ganjoor/SKILL.md) | Find classical Persian poems, meters, and recitations through the read-only Ganjoor MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [iran-dictionary](https://github.com/sepehr071/iran-mcp/blob/main/plugins/iran-dictionary/skills/iran-dictionary/SKILL.md) | Look up Persian definitions, synonyms and translations in Abadis and Vajehyab through MCP. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [iranketab](https://github.com/sepehr071/iran-mcp/blob/main/plugins/iranketab/skills/iranketab/SKILL.md) | Find books, compare Persian translations, and review editions through the Iran Ketab MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [persian-classical-poet](https://github.com/Mokhytonium/persian-poetry-agent-skills/blob/main/skills/persian-classical-poet/SKILL.md) | Compose and revise classical Persian verse such as ghazals and rubaiyat with checks for meter and rhyme. `v2.4.0` | [Mokhytonium](https://github.com/Mokhytonium/persian-poetry-agent-skills) |
| [persian-modern-poet](https://github.com/Mokhytonium/persian-poetry-agent-skills/blob/main/skills/persian-modern-poet/SKILL.md) | Write and revise Persian free verse, blank verse, and Nima'i poetry with form-specific guidance. `v2.4.0` | [Mokhytonium](https://github.com/Mokhytonium/persian-poetry-agent-skills) |
| [persian-shar](https://github.com/AmirHossein-z/persian-shar-skills/blob/main/skills/persian-shar/SKILL.md) | Explain Persian poems couplet by couplet, covering imagery, unfamiliar words, and common readings. `v1.0` | [AmirHossein-z](https://github.com/AmirHossein-z/persian-shar-skills) · persian-shar-skills |
| [persian-wikipedia](https://github.com/sepehr071/iran-mcp/blob/main/plugins/persian-wikipedia/skills/persian-wikipedia/SKILL.md) | Look up Persian Wikipedia articles, summaries, and infoboxes through its read-only MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [taaghche](https://github.com/sepehr071/iran-mcp/blob/main/plugins/taaghche/skills/taaghche/SKILL.md) | Find Persian ebooks and audiobooks, compare prices, and read reviews through the read-only Taaghche MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [virgool](https://github.com/sepehr071/iran-mcp/blob/main/plugins/virgool/skills/virgool/SKILL.md) | Search Persian blog posts by topic, author or publication through the read-only Virgool MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |

[↑ Back to contents](#browse-by-category)

<a name="documents-and-markdown"></a>

### Documents, Markdown and publishing

Recover scanned pages, edit Word files and prepare reports, spreadsheets and slides.

| Skill | What it does | Publisher |
| --- | --- | --- |
| [arabic-rtl-docs](https://github.com/muhmoosa/claude-arabic-docs/blob/main/SKILL.md) | Create and repair Persian and other right-to-left Word documents and PDFs with locale-appropriate fonts, digits, and text direction. | [muhmoosa](https://github.com/muhmoosa/claude-arabic-docs) |
| [bazkhan](https://github.com/pasmod/bazkhan/blob/main/skill/SKILL.md) | Restore a scanned Persian book to a side-by-side HTML edition using local Ollama models for OCR. | [pasmod](https://github.com/pasmod/bazkhan) |
| [build-bilingual-docx](https://github.com/invisiblepc01-arch/multilingual-writing-skills/blob/main/SKILL.md) | Create or repair bilingual Persian-English Word documents with stable text direction in headings, tables, and numbered lists. | [invisible<wbr>pc01-arch](https://github.com/invisiblepc01-arch/multilingual-writing-skills) |
| [document-conversion](https://github.com/MehranQadirian/skills/blob/main/documents/document-conversion/SKILL.md) | Convert Persian documents between Word, Markdown, HTML, EPUB, and PDF using Pandoc and an RTL-capable rendering engine. | [Mehran<wbr>Qadirian](https://github.com/MehranQadirian/skills) |
| [docx](https://github.com/eledah/persian-office-skills/blob/main/docx/SKILL.md) | Create and edit Persian Word files with `python-docx` while retaining the layout and styles of supplied templates. | [eledah](https://github.com/eledah/persian-office-skills) |
| [drawio](https://github.com/mohsenghq/persian-skills/blob/main/persian-drawio/SKILL.md) | Create diagrams with Persian labels and Vazirmatn, using draw.io for rendering and the bundled guidance to validate exports. | [mohsenghq](https://github.com/mohsenghq/persian-skills) |
| [excel-profes<wbr>sional-master](https://github.com/vahabnejati-sudo/excel-ai-skills/blob/main/SKILL.md) | Build or audit Persian and bilingual Excel dashboards with Solar Hijri and Gregorian dates. | [vahabnejati-sudo](https://github.com/vahabnejati-sudo/excel-ai-skills) |
| [farsi-tech-docs](https://github.com/Ebaharloo/HermesSkill-FarsiTechDocs/blob/main/SKILL.md) | Polish Persian technical reports, design documents, and READMEs using familiar Persian and English terminology. `v0.1.0` | [Ebaharloo](https://github.com/Ebaharloo/HermesSkill-FarsiTechDocs) · Ebrahim, Hermes Agent |
| [html](https://github.com/eledah/persian-office-skills/blob/main/html/SKILL.md) | Build offline Persian or bilingual HTML presentations with right-to-left slides and keyboard navigation. | [eledah](https://github.com/eledah/persian-office-skills) |
| [kumihan-fa-documents](https://github.com/landco-llc/kumihan/blob/main/plugins/kumihan-fa/skills/kumihan-fa-documents/SKILL.md) | Compose Persian documents or presentations while preserving source text and checking the rendered output. | [landco-llc](https://github.com/landco-llc/kumihan) |
| [per-ocr](https://github.com/idwnis/per-ocr/blob/main/SKILL.md) | Rebuild scanned Persian pages as searchable PDFs while preserving layout, footnotes, and figures. | [idwnis](https://github.com/idwnis/per-ocr) |
| [persian-docx](https://github.com/sadeghr64/persian-docx/blob/main/persian-docx/SKILL.md) | Draft or review Persian technical reports and deliver them as right-to-left Word documents. | [sadeghr64](https://github.com/sadeghr64/persian-docx) |
| [persian-docx-harness](https://github.com/parsarezaie/persian-docx-harness/blob/main/SKILL.md) | Audit bilingual Word and PDF documents for right-to-left Open XML, mixed-script technical tokens, and preserved Jalali dates. | [parsarezaie](https://github.com/parsarezaie/persian-docx-harness) |
| [persian-invoice](https://github.com/AmirrezaRahimi/persian-invoice-skill/blob/main/SKILL.md) | Generate Persian PDF invoices and pro forma invoices with itemized totals, Jalali dates, and amounts written in words. | [Amirreza<wbr>Rahimi](https://github.com/AmirrezaRahimi/persian-invoice-skill) |
| [persian-markdown-formatter](https://github.com/dokhtarchi/persian-markdown-formatter/blob/main/SKILL.md) | Improve the readability and navigation of Persian and mixed-language Markdown while preserving the original meaning. `v2.0.0` | [dokhtarchi](https://github.com/dokhtarchi/persian-markdown-formatter) |
| [persian-meeting-minutes](https://github.com/soroushyasini/skills/blob/main/skills/persian-meeting-minutes/SKILL.md) | Turn rough notes into formal Persian meeting minutes with decisions and action items. `v1.0.0` | [soroush<wbr>yasini](https://github.com/soroushyasini/skills) |
| [persian-resume](https://github.com/ehsanghaffar/skills/blob/main/skills/persian-resume/SKILL.md) | Build a Persian résumé with achievement-focused bullets and a layout that handles mixed Persian and English text. `v0.1.2` | [ehsan<wbr>ghaffar](https://github.com/ehsanghaffar/skills) |
| [persian-word-documents](https://github.com/srmoosavi/persian-word-documents/blob/main/SKILL.md) | Create Persian Word documents in JavaScript with right-to-left tables, lists, and figures. | [srmoosavi](https://github.com/srmoosavi/persian-word-documents) |
| [pptx](https://github.com/eledah/persian-office-skills/blob/main/pptx/SKILL.md) | Create and edit Persian or bilingual PowerPoint decks with `python-pptx`. `v0.1.0` | [eledah](https://github.com/eledah/persian-office-skills) · Eledah (eledah), Hermes Agent |
| [proposal-writer](https://github.com/Far26had/claude-proposal-writer/blob/main/SKILL.md) | Draft Persian software or consulting proposals with scope, milestones, pricing, and a right-to-left PDF layout. | [Far26had](https://github.com/Far26had/claude-proposal-writer) |
| [rendercv](https://github.com/rendercv/rendercv-skill/blob/main/skills/rendercv/SKILL.md) | Generate résumés from YAML with Persian labels and dates using the RenderCV CLI. [Installs](https://www.skills.sh/rendercv/rendercv-skill/rendercv) | [rendercv](https://github.com/rendercv/rendercv-skill) |
| [rtl-docx](https://github.com/MohammadAminKoohi/rtl-docx/blob/main/skills/rtl-docx/SKILL.md) | Build and check Persian Word files with Python 3.11+ and uv. Rendering uses LibreOffice and Poppler. `v0.3.0` | [Mohammad<wbr>Amin<wbr>Koohi](https://github.com/MohammadAminKoohi/rtl-docx) · Mohammad Amin Koohi |
| [tajik-toolkit](https://github.com/firdavsi-tech/tajik-toolkit/blob/master/SKILL.md) | Proofread Cyrillic Tajik and recover scanned Tajik text into formatted Word documents. `v1.3.0` | [firdavsi-tech](https://github.com/firdavsi-tech/tajik-toolkit) |
| [xlsx](https://github.com/eledah/persian-office-skills/blob/main/xlsx/SKILL.md) | Create and edit Persian Excel workbooks with `openpyxl`, including formulas, charts, and CSV import. | [eledah](https://github.com/eledah/persian-office-skills) |

[↑ Back to contents](#browse-by-category)

### Education and learning

Plan a lesson, build an assessment or find a course in Persian.

| Skill | What it does | Publisher |
| --- | --- | --- |
| [add-lesson-content](https://github.com/JM-2007-07/Nuvora/blob/main/.claude/skills/add-lesson-content/SKILL.md) | Add Tajik, Russian and English lessons and quizzes to Nuvora’s curriculum files. | [JM-2007-07](https://github.com/JM-2007-07/Nuvora) |
| [faradars](https://github.com/sepehr071/iran-mcp/blob/main/plugins/faradars/skills/faradars/SKILL.md) | Compare Persian courses, instructors, syllabi and reviews through the read-only Faradars MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [persian-exam-builder](https://github.com/Mohammadsdq/persian-skills/blob/main/skills/persian-exam-builder/SKILL.md) | Create Persian question banks and answer keys for Moodle GIFT or right-to-left print. | [Mohammad<wbr>sdq](https://github.com/Mohammadsdq/persian-skills) |
| [persian-lesson-plan](https://github.com/Mohammadsdq/persian-skills/blob/main/skills/persian-lesson-plan/SKILL.md) | Prepare Persian lesson plans and student handouts with objectives, timed activities, and assessments. | [Mohammad<wbr>sdq](https://github.com/Mohammadsdq/persian-skills) |
| [quera](https://github.com/dwin-gharibi/QueraMCP/blob/main/skills/quera-authoring/SKILL.md) | Write Persian programming lessons, exercises and contest problems for Quera and configure automated grading. | [dwin-gharibi](https://github.com/dwin-gharibi/QueraMCP) |

[↑ Back to contents](#browse-by-category)

### RTL interfaces and typography

Design and test right-to-left layouts, choose typefaces and keep mixed scripts readable.

| Skill | What it does | Publisher |
| --- | --- | --- |
| [android-rtl-persian](https://github.com/qashqaeii/divarfiling-mobileapp/blob/main/.cursor/skills/android-rtl-persian/SKILL.md) | Build Persian RTL screens in Divar Filing's Jetpack Compose app, including accessible money, phone, and Jalali date fields. | [qashqaeii](https://github.com/qashqaeii/divarfiling-mobileapp) |
| [compose-rtl-persian-ui](https://github.com/hajm0usa/habit-tracker/blob/main/.agents/skills/compose-rtl-persian-ui/SKILL.md) | Maintain Persian typography, digits, and RTL behavior in Kar-ha's Compose screens, charts, and Glance widget. | [hajm0usa](https://github.com/hajm0usa/habit-tracker) |
| [designing-persian-rtl-web-ui](https://github.com/m-hosseinpour/agent-skills/blob/main/skills/designing-persian-rtl-web-ui/SKILL.md) | Review Persian web screens for direction, numeral formatting, responsive behavior, and typography. | [m-hosseinpour](https://github.com/m-hosseinpour/agent-skills) |
| [hci-android-native](https://github.com/MehranQadirian/skills/blob/main/hci/hci-android-native/SKILL.md) | Audit Persian RTL in native Android Views and Compose, using an emulator or device to check TalkBack and large-text layouts. | [Mehran<wbr>Qadirian](https://github.com/MehranQadirian/skills) |
| [hci-react-native](https://github.com/MehranQadirian/skills/blob/main/hci/hci-react-native/SKILL.md) | Review Persian RTL, touch targets, and screen-reader behavior in React Native and Expo. | [Mehran<wbr>Qadirian](https://github.com/MehranQadirian/skills) |
| [hci-rtl-local<wbr>ization](https://github.com/MehranQadirian/skills/blob/main/hci/hci-rtl-localization/SKILL.md) | Scan CSS for hard-coded left and right positioning and review mixed-direction Persian interfaces. | [Mehran<wbr>Qadirian](https://github.com/MehranQadirian/skills) |
| [i18n-access<wbr>ibility](https://github.com/Community-Access/accessibility-agents/blob/main/skills/i18n-accessibility/SKILL.md) | Audit Persian web interfaces for language and direction attributes, mixed-direction text, and mirrored controls. | [Community-Access](https://github.com/Community-Access/accessibility-agents) |
| [i18n-rtl-l10n](https://github.com/zakariaf/Flutter-Skills/blob/main/skills/i18n-rtl-l10n/SKILL.md) | Localize Flutter apps with ARB strings, directional widgets, and Persian digit and date formatting. | [zakariaf](https://github.com/zakariaf/Flutter-Skills) |
| [kumihan-fa-review](https://github.com/landco-llc/kumihan/blob/main/plugins/kumihan-fa/skills/kumihan-fa-review/SKILL.md) | Review Persian typography and layout without changing the source. [persian-typography-review](https://github.com/a-ahandani/persianskills/blob/main/skills/persian-typography-review/SKILL.md) is the English adaptation by a-ahandani. | [landco-llc](https://github.com/landco-llc/kumihan) |
| [kumihan-fa-web](https://github.com/landco-llc/kumihan/blob/main/plugins/kumihan-fa/skills/kumihan-fa-web/SKILL.md) | Build Persian web interfaces that preserve half-spaces and bidirectional text while checking the rendered output. | [landco-llc](https://github.com/landco-llc/kumihan) |
| [persian-calligraphy](https://github.com/whyzgeek/persian-calligraphy-skill/blob/main/SKILL.md) | Typeset Persian verses as Nastaliq or Shekasteh-Nastaliq SVGs with verse layout and spacing controls. | [whyzgeek](https://github.com/whyzgeek/persian-calligraphy-skill) |
| [persian-font-use-skill](https://github.com/bazidasi/persian-font-ui-skill/blob/main/.claude/skills/persian-font-use-skill/SKILL.md) | Choose Persian web fonts using a font catalog with licensing information and CSS loading examples. | [bazidasi](https://github.com/bazidasi/persian-font-ui-skill) |
| [persian-forms](https://github.com/mjpt1/mahsaagent/blob/main/skills/persian-forms/SKILL.md) | Build Iranian signup and checkout forms with Persian digit input, inline errors and left-to-right account fields in Mahsaagent. | [mjpt1](https://github.com/mjpt1/mahsaagent) |
| [persian-market<wbr>place-ui-ux](https://github.com/alirezamires/persian-ui-ux-skill/blob/main/SKILL.md) | Design Persian marketplace layouts with Toman pricing, Jalali dates, and right-to-left checkout patterns. | [alireza<wbr>mires](https://github.com/alirezamires/persian-ui-ux-skill) |
| [persian-rtl-format](https://github.com/Drkamyar/persian-rtl-format/blob/main/SKILL.md) | Format mixed Persian and English text in Claude Desktop with bidirectional controls. | [Drkamyar](https://github.com/Drkamyar/persian-rtl-format) |
| [persian-rtl-ui](https://github.com/TronIsHere/vibefarsiui/blob/main/registry/skills/persian-rtl-ui/SKILL.md) | Build Persian React and Tailwind interfaces with logical CSS and mixed-direction forms. | [TronIsHere](https://github.com/TronIsHere/vibefarsiui) |
| [persian-rtl-ux](https://github.com/sajadjanat/iran-market-skills/blob/main/skills/persian-rtl-ux/SKILL.md) | Check keyboard focus, mixed-direction input and clipboard behavior in Persian apps. [Installs](https://www.skills.sh/sajadjanat/iran-market-skills/persian-rtl-ux) | [sajadjanat](https://github.com/sajadjanat/iran-market-skills) |
| [persian-typography](https://github.com/MiladJoodi/FarsiUI/blob/main/apps/v4/content/skills/persian-typography/SKILL.md) | Choose Persian typefaces and set line height, digits, and spacing for interfaces that mix Persian and Latin text. | [MiladJoodi](https://github.com/MiladJoodi/FarsiUI) |
| [rtl-data-visualization](https://github.com/MiladJoodi/FarsiUI/blob/main/apps/v4/content/skills/rtl-data-visualization/SKILL.md) | Build right-to-left charts with Recharts, Persian digits, and correctly aligned axes, labels, and tooltips. | [MiladJoodi](https://github.com/MiladJoodi/FarsiUI) |
| [rtl-design](https://github.com/Baghlani/rtl-design/blob/main/skills/rtl-design/SKILL.md) | Build and review web or Flutter interfaces using Persian typography and checks for mixed-direction text. [Installs](https://www.skills.sh/baghlani/rtl-design/rtl-design) `v0.1.0` | [Baghlani](https://github.com/Baghlani/rtl-design) · abolfazl-baghlani |
| [rtl-inter<wbr>national<wbr>ization](https://github.com/Mindrally/skills/blob/main/rtl-internationalization/SKILL.md) | Audit CSS and Tailwind layouts for Persian RTL support and implement direction switching and bidirectional text isolation. | [Mindrally](https://github.com/Mindrally/skills) |
| [rtl-ios-skill](https://github.com/MohideenSheikSulaiman/rtl-ios-agent-skill/blob/maaster/rtl-ios-skill/SKILL.md) | Build and test right-to-left SwiftUI and UIKit interfaces with Persian locale formatting. | [Mohideen<wbr>Sheik<wbr>Sulaiman](https://github.com/MohideenSheikSulaiman/rtl-ios-agent-skill) |
| [rtl-rendering-tester](https://github.com/testland/qa/blob/main/plugins/qa-localization/skills/rtl-rendering-tester/SKILL.md) | Use Playwright to check Persian page direction, layout mirroring, and locale screenshots. [Installs](https://www.skills.sh/testland/qa/rtl-rendering-tester) | [testland](https://github.com/testland/qa) |
| [shadcn-persian](https://github.com/Abulfadl-Ahmadi/shadcn-persian/blob/main/SKILL.md) | Build React interfaces with PersianLabs and shadcn/ui components for Jalali dates, payment details, and Iranian addresses. | [Abulfadl-Ahmadi](https://github.com/Abulfadl-Ahmadi/shadcn-persian) |

[↑ Back to contents](#browse-by-category)

<a name="localization"></a>

### Localization and regional formats

Adapt strings, dates, currency and form fields to local conventions.

| Skill | What it does | Publisher |
| --- | --- | --- |
| [afghan<wbr>istan-local<wbr>ization](https://github.com/hajiahmadandishmand41-code/empire/blob/main/.agents/skills/afghanistan-localization/SKILL.md) | Adapt the Empire storefront for Dari, including right-to-left forms, AFN prices, and Afghan addresses. | [haji<wbr>ahmad<wbr>andish<wbr>mand41-code](https://github.com/hajiahmadandishmand41-code/empire) |
| [convert-persian-dates](https://github.com/majiidd/persiantools/blob/master/.agents/skills/convert-persian-dates/SKILL.md) | Convert Solar Hijri and Gregorian dates and times with persian<wbr>tools for Python. | [majiidd](https://github.com/majiidd/persiantools) |
| [iran-validation](https://github.com/TronIsHere/vibefarsiui/blob/main/registry/skills/iran-validation/SKILL.md) | Check Iranian phone numbers, national IDs, postal codes and Sheba numbers. | [TronIsHere](https://github.com/TronIsHere/vibefarsiui) |
| [jalali-calendar](https://github.com/TronIsHere/vibefarsiui/blob/main/registry/skills/jalali-calendar/SKILL.md) | Handle Solar Hijri dates, Saturday-first weeks, and date ranges in Tehran time. | [TronIsHere](https://github.com/TronIsHere/vibefarsiui) |
| [jalali-datepicker](https://github.com/mjpt1/mahsaagent/blob/main/skills/jalali-datepicker/SKILL.md) | Add a Jalali date picker to React or Next.js forms with Persian labels and react-multi-date-picker. | [mjpt1](https://github.com/mjpt1/mahsaagent) |
| [local<wbr>ization-seo](https://github.com/Sofsavdo/Sellzen.ai/blob/main/plugins/sellzen-product-engineering/skills/localization-seo/SKILL.md) | Maintain Cyrillic Tajik interface text and lesson notes in Sellzen. | [Sofsavdo](https://github.com/Sofsavdo/Sellzen.ai) |
| [localize-fa](https://github.com/i18n-agent/i18nstack/blob/main/skills/localize-fa/SKILL.md) | Adapt strings and docs for Iranian Persian or Dari while keeping placeholders intact. | [i18n-agent](https://github.com/i18n-agent/i18nstack) |
| [maui-calendar](https://github.com/yurkinh/Plugin.Maui.Calendar/blob/main/plugins/maui-calendar/skills/maui-calendar/SKILL.md) | Set up Persian labels for Gregorian dates in the .NET MAUI calendar plugin. | [yurkinh](https://github.com/yurkinh/Plugin.Maui.Calendar) |
| [persian-date-check](https://github.com/mohammad-abbasi-sh/persian-date-check/blob/main/skills/persian-date-check/SKILL.md) | Find invalid dates, wrong weekdays and mismatched Jalali and Gregorian dates. | [mohammad-abbasi-sh](https://github.com/mohammad-abbasi-sh/persian-date-check) |
| [persian-dates](https://github.com/MehranQadirian/skills/blob/main/language/persian-dates/SKILL.md) | Count days and convert between Jalali and Gregorian dates with a Python script. | [Mehran<wbr>Qadirian](https://github.com/MehranQadirian/skills) |
| [persian-locales](https://github.com/a-ahandani/persianskills/blob/main/skills/persian-locales/SKILL.md) | Compare date, currency, digit and plural rules for Iranian Persian, Afghan Dari and Tajik. `v0.1.0` | [a-ahandani](https://github.com/a-ahandani/persianskills) · persian<wbr>skills (Edyt) |
| [persian-local<wbr>ization](https://github.com/a-ahandani/persianskills/blob/main/skills/persian-localization/SKILL.md) | Localize product copy for Iranian Persian, Afghan Dari, or Cyrillic Tajik. `v0.1.0` | [a-ahandani](https://github.com/a-ahandani/persianskills) · persian<wbr>skills (Edyt) |
| [persian-number-utility](https://github.com/ariaramin/flutter-skills/blob/main/skills/persian-number-utility/SKILL.md) | Format numbers and check Iranian IDs in Flutter with persian_<wbr>number_<wbr>utility. `v1.1.6` | [ariaramin](https://github.com/ariaramin/flutter-skills) |
| [persian-number-words](https://github.com/Mohammadsdq/persian-skills/blob/main/skills/persian-number-words/SKILL.md) | Spell out Persian monetary amounts, decimals, and ordinals for invoices, cheques, and other documents. | [Mohammad<wbr>sdq](https://github.com/Mohammadsdq/persian-skills) |
| [persian-rtl-local<wbr>ization](https://github.com/SAeedajf/ui-ux-skill/blob/main/plugins/ui-ux-pro/skills/persian-rtl-localization/SKILL.md) | Localize Persian forms and interfaces with guidance for mixed-direction content, locale formats, and typography. | [SAeedajf](https://github.com/SAeedajf/ui-ux-skill) |
| [persian-seo](https://github.com/TronIsHere/vibefarsiui/blob/main/registry/skills/persian-seo/SKILL.md) | Localize search metadata and URLs for Persian websites with `fa-IR`, `hreflang`, and normalized Persian characters. | [TronIsHere](https://github.com/TronIsHere/vibefarsiui) |
| [rtl-and-persian-local<wbr>ization](https://github.com/sadrmanesh/commerce-agent-skills/blob/main/skills/rtl-and-persian-localization/SKILL.md) | Adapt shops for Persian readers with logical CSS, clean text and local price and date formats. `v0.3.3` | [sadrmanesh](https://github.com/sadrmanesh/commerce-agent-skills) · Naser Sadrmanesh |
| [unity-persian-local<wbr>ization](https://github.com/miladfaz1995/unity-persian-localization-skill/blob/main/SKILL.md) | Adapt Unity games for Persian with string checks, font setup and RTL shaping. | [milad<wbr>faz1995](https://github.com/miladfaz1995/unity-persian-localization-skill) |
| [ux-microcopy-write](https://github.com/parhumm/jaan-to/blob/main/skills/ux-microcopy-write/SKILL.md) | Write Persian and Tajik interface copy with the Jaan-to plugin. Proprietary license. | [parhumm](https://github.com/parhumm/jaan-to) |
| [visual-qa](https://github.com/JM-2007-07/Nuvora/blob/main/.claude/skills/visual-qa/SKILL.md) | Test Nuvora’s Tajik, Russian and English pages for clipped text, keyboard access and mobile layout. | [JM-2007-07](https://github.com/JM-2007-07/Nuvora) |

[↑ Back to contents](#browse-by-category)

### Text processing and AI evaluation

Normalize datasets, diagnose Unicode issues and compare how agents handle Persian and Dari.

| Skill | What it does | Publisher |
| --- | --- | --- |
| [agents-md-persian](https://github.com/MiladJoodi/FarsiUI/blob/main/apps/v4/content/skills/agents-md-persian/SKILL.md) | Set project-wide agent instructions for Persian copy, right-to-left layouts, typography, and Iranian formats. | [MiladJoodi](https://github.com/MiladJoodi/FarsiUI) |
| [model-research](https://github.com/m-zia-rasa/Advanced-Persian-RAG-Chatbot/blob/main/.claude/skills/model-research/SKILL.md) | Compare model licenses, hardware needs and Persian and Dari benchmarks for the Advanced Persian RAG Chatbot. | [m-zia-rasa](https://github.com/m-zia-rasa/Advanced-Persian-RAG-Chatbot) |
| [parsbench](https://github.com/ParsBench/ParsBench/blob/main/skills/parsbench/SKILL.md) | Evaluate Persian agents with the ParsBench Python library, including checks for equivalent Jalali dates and rial or toman amounts. | [ParsBench](https://github.com/ParsBench/ParsBench) |
| [persian-dari-text](https://github.com/m-zia-rasa/Advanced-Persian-RAG-Chatbot/blob/main/.claude/skills/persian-dari-text/SKILL.md) | Test digits, mixed scripts and regional terms in the Advanced Persian RAG Chatbot. | [m-zia-rasa](https://github.com/m-zia-rasa/Advanced-Persian-RAG-Chatbot) |
| [persian-natural-copy](https://github.com/mrparsaeian/persian-anti-slop/blob/main/skills/persian-natural-copy/SKILL.md) | Lint Persian UI strings and Markdown with the bundled Node.js 18+ checker. `v1.0.0` | [mrparsaeian](https://github.com/mrparsaeian/persian-anti-slop) |
| [persian-skill-evaluation](https://github.com/a-ahandani/persianskills/blob/main/skills/persian-skill-evaluation/SKILL.md) | Score Persian, Dari and Tajik skills against test prompts using the persianskills review workflow. Draft. `v0.1.0` | [a-ahandani](https://github.com/a-ahandani/persianskills) · persian<wbr>skills (Edyt) |
| [persian-text-processing](https://github.com/MehranQadirian/skills/blob/main/language/persian-text-processing/SKILL.md) | Normalize Persian letters, digits and spacing in datasets and generate search keys with Python. | [Mehran<wbr>Qadirian](https://github.com/MehranQadirian/skills) |
| [persian-text-skill](https://github.com/hanyehkhl/persian-text-skill/blob/main/skills/persian-text-skill/SKILL.md) | Normalize Persian letters, digits, half-spaces, and punctuation with bundled Python text tools. `v1.0.0` | [hanyehkhl](https://github.com/hanyehkhl/persian-text-skill) · hanieh |
| [persian-unicode-safety](https://github.com/ShayanHosseinzadeh/persian-unicode-safety/blob/main/persian-unicode-safety/SKILL.md) | Find and repair broken Persian characters, encoding errors, and text-direction problems in source files or terminal output. | [Shayan<wbr>Hossein<wbr>zadeh](https://github.com/ShayanHosseinzadeh/persian-unicode-safety) |
| [rag-evaluation](https://github.com/m-zia-rasa/Advanced-Persian-RAG-Chatbot/blob/main/.claude/skills/rag-evaluation/SKILL.md) | Benchmark the Advanced Persian RAG Chatbot with versioned datasets and separate Iranian Persian and Afghan Dari results. | [m-zia-rasa](https://github.com/m-zia-rasa/Advanced-Persian-RAG-Chatbot) |

[↑ Back to contents](#browse-by-category)

### Speech, subtitles and media

Transcribe speech, time subtitles and produce Persian or Dari audio and video.

| Skill | What it does | Publisher |
| --- | --- | --- |
| [excel-to-narrated-video](https://github.com/Arian-Haddadi/excel-to-narrated-video/blob/main/SKILL.md) | Turn an Iranian company's Excel financial reports into a narrated Persian meeting video using PowerPoint, Grok, and ElevenLabs. | [Arian-Haddadi](https://github.com/Arian-Haddadi/excel-to-narrated-video) |
| [farsi-diacritics](https://github.com/amdeilami/skills/blob/main/farsi-diacritics/SKILL.md) | Add vowel marks and ezafe to Persian text for reading aloud or speech synthesis with a Python pronunciation lookup. `v0.1.0` | [amdeilami](https://github.com/amdeilami/skills) |
| [hermes-persian-stt](https://github.com/mah92/hermes-persian-skills/blob/main/hermes-persian-stt/SKILL.md) | Add local Persian voice transcription to Hermes using the Shenava-Koochik speech recognition model. `v1.2.1` | [mah92](https://github.com/mah92/hermes-persian-skills) · <span dir="rtl">علی محمودی</span> |
| [hermes-persian-tts](https://github.com/mah92/hermes-persian-skills/blob/main/hermes-persian-tts/SKILL.md) | Synthesize Persian audio in Hermes through a local MatchaTTS daemon. `v1.0.0` | [mah92](https://github.com/mah92/hermes-persian-skills) · <span dir="rtl">علی محمودی</span> |
| [ig-persian](https://github.com/Mrribvar/ig-persian/blob/main/SKILL.md) | Draft and review Persian Instagram hooks, captions, and reel scripts with timing based on Persian speech. | [Mrribvar](https://github.com/Mrribvar/ig-persian) |
| [notta-cli](https://github.com/notta-labs/notta-skills/blob/main/SKILL.md) | Transcribe uploaded audio or video in Persian through Notta's CLI using a Notta account. | [notta-labs](https://github.com/notta-labs/notta-skills) |
| [persian-motion-director](https://github.com/atmirrr/persian-motion-director/blob/main/SKILL.md) | Design motion graphics and kinetic typography for Persian video in Remotion or on the web. | [atmirrr](https://github.com/atmirrr/persian-motion-director) |
| [persian-reel](https://github.com/aradazr/persian-reel/blob/master/SKILL.md) | Turn Persian talking-head footage into vertical HyperFrames videos with speech-synced right-to-left captions. | [aradazr](https://github.com/aradazr/persian-reel) |
| [persian-tts-writing](https://github.com/morpheusadam/persian-tts-writing/blob/main/SKILL.md) | Prepare Persian narration for text-to-speech by resolving ambiguous pronunciations and chunking long passages. | [morpheus<wbr>adam](https://github.com/morpheusadam/persian-tts-writing) |
| [persian-video](https://github.com/Mrmppro/persian-video-skill/blob/main/skills/persian-video/SKILL.md) | Create or edit Persian HyperFrames videos with correctly joined text and speech-synced captions. | [Mrmppro](https://github.com/Mrmppro/persian-video-skill) |
| [persian-word-voice](https://github.com/aligh98/persian-word-voice/blob/main/SKILL.md) | Generate and review Persian vocabulary pronunciation clips with ElevenLabs, including separate readings for homographs. | [aligh98](https://github.com/aligh98/persian-word-voice) |
| [reel-motion-edit](https://github.com/Alirezaaliniya/reel-motion-edit/blob/main/SKILL.md) | Edit vertical Persian videos with GSAP motion graphics and right-to-left text. | [Alireza<wbr>aliniya](https://github.com/Alirezaaliniya/reel-motion-edit) |
| [research-explainer](https://github.com/sepi2p/research-explainer-skill/blob/main/skills/research-explainer/SKILL.md) | Turn research into Persian or English explainer videos and slides with source-checked claims and right-to-left text support. | [sepi2p](https://github.com/sepi2p/research-explainer-skill) |
| [revayat-comic](https://github.com/KiaroSama/Revayat-Comic-Skill/blob/main/skills/revayat-comic/SKILL.md) | Translate comics into Persian and typeset the speech balloons while preserving the original panels. | [KiaroSama](https://github.com/KiaroSama/Revayat-Comic-Skill) |
| [revayat-subtitle](https://github.com/KiaroSama/Revayat-Subtitle-Skill/blob/main/skills/revayat-subtitle/SKILL.md) | Translate and edit Persian anime subtitles in ASS or SRT, with FFmpeg and libass for previewing rendered cues. `v3.2.0` | [KiaroSama](https://github.com/KiaroSama/Revayat-Subtitle-Skill) |
| [revayat-subtitle-sync](https://github.com/KiaroSama/Revayat-Subtitle-Skill/blob/main/skills/revayat-subtitle-sync/SKILL.md) | Retime Persian SRT and ASS subtitles with `subsync`, using FFmpeg for video inputs. | [KiaroSama](https://github.com/KiaroSama/Revayat-Subtitle-Skill) |
| [softnexa-video](https://github.com/EzatTabish/softnexa-motion-studio/blob/main/skills/softnexa-video/SKILL.md) | Create videos in the Softnexa Remotion studio with Dari narration, captions, and right-to-left typography. | [EzatTabish](https://github.com/EzatTabish/softnexa-motion-studio) |
| [transcript-polisher](https://github.com/hosseinmirzapur/persian-stt-pipeline/blob/main/.agents/transcript-polisher/SKILL.md) | Clean up Persian speech-to-text output and turn it into a readable, right-to-left HTML article. `v1.0.0` | [hossein<wbr>mirzapur](https://github.com/hosseinmirzapur/persian-stt-pipeline) |
| [tts-director](https://github.com/aligh98/tts-director/blob/main/SKILL.md) | Prepare Persian scripts for text-to-speech by refining spoken phrasing, timing, pauses, and emphasis. | [aligh98](https://github.com/aligh98/tts-director) |
| [tube-farsi](https://github.com/morpheusadam/claude-code-skills/blob/main/skills/tube-farsi/SKILL.md) | Plan Persian YouTube explainers with spoken scripts, titles, thumbnails, and right-to-left video assets. | [morpheus<wbr>adam](https://github.com/morpheusadam/claude-code-skills) |
| [whisperx](https://github.com/ThePlasmak/whisperx/blob/main/SKILL.md) | Transcribe Persian speech with WhisperX word alignment and export timestamped SRT or VTT subtitles. `v1.0.0` | [ThePlasmak](https://github.com/ThePlasmak/whisperx) · Sarah Mak |
| [yt-chapters](https://github.com/mounesi/youtube-skills-farsi/blob/main/skills/yt-chapters/SKILL.md) | Turn timed Persian subtitles into YouTube chapters and validate timestamps with the bundled Python script. | [mounesi](https://github.com/mounesi/youtube-skills-farsi) |
| [yt-plan](https://github.com/mounesi/youtube-skills-farsi/blob/main/skills/yt-plan/SKILL.md) | Plan weekly or monthly YouTube and Instagram schedules for Persian-speaking audiences. | [mounesi](https://github.com/mounesi/youtube-skills-farsi) |
| [yt-script](https://github.com/mounesi/youtube-skills-farsi/blob/main/skills/yt-script/SKILL.md) | Develop spoken Persian video scripts with scored hooks, timed beats, and on-screen cues. | [mounesi](https://github.com/mounesi/youtube-skills-farsi) |
| [yt-subtitle](https://github.com/mounesi/youtube-skills-farsi/blob/main/skills/yt-subtitle/SKILL.md) | Review Persian SRT and VTT subtitles for missing half-spaces, overlapping cues, and excessive reading speed. | [mounesi](https://github.com/mounesi/youtube-skills-farsi) |

[↑ Back to contents](#browse-by-category)

<a name="iranian-services"></a>

### Iranian services and discovery

Look up jobs, travel, prices and public data. For code that connects to a service, see [Iranian APIs and integrations](#iranian-apis-and-integrations).

| Skill | What it does | Publisher |
| --- | --- | --- |
| [algotik-tse](https://github.com/miladaghdak/algotik-tse-skill/blob/main/SKILL.md) | Retrieve Iranian exchange, commodity, and currency data with the `algotik-tse` Python package. `v1.0.0` | [miladaghdak](https://github.com/miladaghdak/algotik-tse-skill) |
| [alibaba-ir](https://github.com/sepehr071/iran-mcp/blob/main/plugins/alibaba-ir/skills/alibaba-ir/SKILL.md) | Look up Iranian flights, train and bus routes, and stays through the read-only Alibaba.ir MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [amar](https://github.com/sepehr071/iran-mcp/blob/main/plugins/amar/skills/amar/SKILL.md) | Find census, inflation and employment data through the read-only Statistical Centre of Iran MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [aparat](https://github.com/sepehr071/iran-mcp/blob/main/plugins/aparat/skills/aparat/SKILL.md) | Search videos, channels, and comments through the read-only Aparat MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [balad](https://github.com/sepehr071/iran-mcp/blob/main/plugins/balad/skills/balad/SKILL.md) | Find Iranian places, Persian addresses, and driving routes through the read-only Balad MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [codal](https://github.com/amirziveh/codal-skill/blob/master/SKILL.md) | Search Iranian corporate disclosures for financial statements and auditor reports through Codal. `v1.10.0` | [amirziveh](https://github.com/amirziveh/codal-skill) · Hermes Agent |
| [digikala](https://github.com/sepehr071/iran-mcp/blob/main/plugins/digikala/skills/digikala/SKILL.md) | Search Digikala listings, compare seller prices, and read price histories and reviews through its read-only MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [divar](https://github.com/sepehr071/iran-mcp/blob/main/plugins/divar/skills/divar/SKILL.md) | Search Iranian real estate, vehicle, and other classified listings through the read-only Divar MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [iran-cloud-status](https://github.com/sepehr071/iran-mcp/blob/main/plugins/iran-cloud-status/skills/iran-cloud-status/SKILL.md) | Check service incidents, maintenance, and published prices across Iranian cloud providers through MCP. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [iran-product-benchmark](https://github.com/sajadjanat/iran-market-skills/blob/main/skills/iran-product-benchmark/SKILL.md) | Compare how Iranian apps and websites support a specific task using dated browser or app observations. | [sajadjanat](https://github.com/sajadjanat/iran-market-skills) |
| [iran-weather](https://github.com/sepehr071/iran-mcp/blob/main/plugins/iran-weather/skills/iran-weather/SKILL.md) | Look up Iranian city forecasts, observations and weather warnings through read-only MCP. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [irantalent](https://github.com/sepehr071/iran-mcp/blob/main/plugins/irantalent/skills/irantalent/SKILL.md) | Search Iranian job listings, company profiles and reviews through the read-only IranTalent MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [jobinja](https://github.com/sepehr071/iran-mcp/blob/main/plugins/jobinja/skills/jobinja/SKILL.md) | Find Iranian job postings and company profiles through the read-only Jobinja MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [mp-torob-ai](https://github.com/ThePudge/mp-torob-ai/blob/main/mp-torob-ai/SKILL.md) | Review Torob merchant listings, price comparisons, and ad reports from the seller dashboard. | [ThePudge](https://github.com/ThePudge/mp-torob-ai) |
| [quera](https://github.com/sepehr071/iran-mcp/blob/main/plugins/quera/skills/quera/SKILL.md) | Find Iranian tech jobs, programming contests and courses through the read-only Quera MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [raja](https://github.com/sepehr071/iran-mcp/blob/main/plugins/raja/skills/raja/SKILL.md) | Look up Iranian train schedules, fares and available seats through the read-only Raja MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [time-ir](https://github.com/sepehr071/iran-mcp/blob/main/plugins/time-ir/skills/time-ir/SKILL.md) | Look up Iranian holidays and convert dates across the Jalali, Gregorian, and Hijri calendars through Time.ir MCP. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [torob](https://github.com/sepehr071/iran-mcp/blob/main/plugins/torob/skills/torob/SKILL.md) | Compare Iranian shop prices and price histories through the read-only Torob MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |

[↑ Back to contents](#browse-by-category)

### Iranian APIs and integrations

Connect applications to Iranian payment, cloud, mapping and messaging services. Check account and credential requirements before use.

| Skill | What it does | Publisher |
| --- | --- | --- |
| [arvancloud-api](https://github.com/erfnzdeh/arvancloud-agent-skill/blob/main/skills/arvancloud-api/SKILL.md) | Manage ArvanCloud resources such as CDN and DNS records and object storage with the appropriate service credentials. | [erfnzdeh](https://github.com/erfnzdeh/arvancloud-agent-skill) |
| [farsirouter-api](https://github.com/farsirouter-ai/farsirouter-skills/blob/main/skills/farsirouter-api/SKILL.md) | Connect apps to the FarsiRouter model gateway with OpenAI- or Anthropic-compatible clients and a provider API key. | [farsirouter-ai](https://github.com/farsirouter-ai/farsirouter-skills) |
| [farsirouter-setup](https://github.com/farsirouter-ai/farsirouter-skills/blob/main/skills/farsirouter-setup/SKILL.md) | Connect coding agents to FarsiRouter using a provider account and API key. | [farsirouter-ai](https://github.com/farsirouter-ai/farsirouter-skills) |
| [gisoo](https://github.com/netarz/gisoo-skills/blob/main/skills/gisoo/SKILL.md) | Connect to Gisoo's text, image, audio, and embedding APIs using a Gisoo API key. | [netarz](https://github.com/netarz/gisoo-skills) |
| [hermes-bale-messenger](https://github.com/mah92/hermes-persian-skills/blob/main/hermes-bale-messenger/SKILL.md) | Connect Hermes Gateway to the Bale messenger with the platform plugin and a bot token. `v1.5.0` | [mah92](https://github.com/mah92/hermes-persian-skills) · <span dir="rtl">علی محمودی</span> |
| [iranian-payment-gateways](https://github.com/phantomf4321/Iranian-payment-gateways-skill/blob/master/.agents/skills/iranian-payment-gateways/SKILL.md) | Integrate and audit ZarinPal payments in Django with server-side verification and callback handling. | [phantom<wbr>f4321](https://github.com/phantomf4321/Iranian-payment-gateways-skill) |
| [moadian-invoice](https://github.com/googool2/moadian-invoice/blob/main/skills/moadian-invoice/SKILL.md) | Build or inspect Moadian electronic invoice JSON and look up rejection codes with offline tools. | [googool2](https://github.com/googool2/moadian-invoice) |
| [neshan-maps](https://github.com/MiladJoodi/FarsiUI/blob/main/apps/v4/content/skills/neshan-maps/SKILL.md) | Add Neshan maps, place search, geocoding, or routing to a product using a Neshan API key. | [MiladJoodi](https://github.com/MiladJoodi/FarsiUI) |
| [notifications-iran](https://github.com/MohamadMehdiDabestani/PManager/blob/main/.agent/skills/notifications-iran/SKILL.md) | Build notification delivery and fallback channels for PManager using Iranian SMS providers, Bale and Eitaa. | [Mohamad<wbr>Mehdi<wbr>Dabestani](https://github.com/MohamadMehdiDabestani/PManager) |
| [parspack-s3-upload](https://github.com/MiladJoodi/FarsiUI/blob/main/apps/v4/content/skills/parspack-s3-upload/SKILL.md) | Upload images from Next.js to ParsPack's S3-compatible storage using service credentials and signed URLs. | [MiladJoodi](https://github.com/MiladJoodi/FarsiUI) |
| [zarinpal-payment](https://github.com/MiladJoodi/FarsiUI/blob/main/apps/v4/content/skills/zarinpal-payment/SKILL.md) | Integrate ZarinPal payments in Next.js or Node.js with a merchant ID, server-side verification, and Toman-to-Rial conversion. | [MiladJoodi](https://github.com/MiladJoodi/FarsiUI) |

[↑ Back to contents](#browse-by-category)

<a name="popular-projects"></a>

## Featured projects

These six repositories illustrate different tasks in the catalog, from accessibility reviews to calendar conversion. The badges show GitHub stars for each repository. Individual skill rows link to CLI install figures where available.

| Upstream repository | What you'll find | Stars |
| --- | --- | --- |
| [Accessibility Agents](https://github.com/Community-Access/accessibility-agents) | Accessibility reviews for Persian and other right-to-left web interfaces | ![GitHub repository stars for Accessibility Agents](https://img.shields.io/github/stars/Community-Access/accessibility-agents?style=flat&label=stars) |
| [Persian Writing](https://github.com/ali2000hos/persian-writing) | Persian writing, editing, and typesetting | ![GitHub repository stars for Persian Writing](https://img.shields.io/github/stars/ali2000hos/persian-writing?style=flat&label=stars) |
| [Mindrally Skills](https://github.com/Mindrally/skills) | Right-to-left layout and mixed-direction text in web interfaces | ![GitHub repository stars for Mindrally Skills](https://img.shields.io/github/stars/Mindrally/skills?style=flat&label=stars) |
| [Iran MCP](https://github.com/sepehr071/iran-mcp) | Skills and MCP servers for Iranian services | ![GitHub repository stars for Iran MCP](https://img.shields.io/github/stars/sepehr071/iran-mcp?style=flat&label=stars) |
| [VibeFarsiUI](https://github.com/TronIsHere/vibefarsiui) | Persian UI, calendars, and form validation | ![GitHub repository stars for VibeFarsiUI](https://img.shields.io/github/stars/TronIsHere/vibefarsiui?style=flat&label=stars) |
| [PersianTools](https://github.com/majiidd/persiantools) | Solar Hijri and Gregorian date conversion in Python | ![GitHub repository stars for PersianTools](https://img.shields.io/github/stars/majiidd/persiantools?style=flat&label=stars) |

## Further discovery

- [Persian Skills](https://persianskills.com/) - Browse skills for Iranian Persian, Afghan Dari, and Tajik.
- [Skills.sh](https://www.skills.sh/) - Search the skill registry by task and see recorded CLI installs.
- [Awesome Agent Skills](https://github.com/VoltAgent/awesome-agent-skills) - Explore skills from publishers and the wider agent community.

## Contributing

[Suggest a skill](https://github.com/nimaebra/awesome-persian-skills/issues/new?template=suggest-skill.yml) or [report a stale entry](https://github.com/nimaebra/awesome-persian-skills/issues/new?template=report-stale-entry.yml) in Persian or English. To add a row yourself, follow the [contribution guide](CONTRIBUTING.md) and open a pull request.

## License

The original catalog text is available under [CC0 1.0](LICENSE). Each skill has its own terms in the publisher’s repository.
