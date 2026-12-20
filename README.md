# Awesome Persian Skills

[![Awesome](https://awesome.re/badge.svg)](https://awesome.re)
[![322 skills](https://img.shields.io/badge/skills-322-087F73)](#browse-by-category)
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

- ✍️ [Writing and editing](#writing-and-editing) (35)
- 🌐 [Translation, Dari and Tajik](#translation-dari-and-tajik) (17)
- 📚 [Poetry, literature and reference](#poetry-literature-and-reference) (16)

**Documents and education**

- 📄 [Documents, Markdown and publishing](#documents-markdown-and-publishing) (38)
- 🎓 [Education and learning](#education-and-learning) (11)

**Development and localization**

- 🎨 [RTL interfaces and typography](#rtl-interfaces-and-typography) (40)
- 📅 [Localization and regional formats](#localization-and-regional-formats) (34)
- 🧪 [Text processing and AI evaluation](#text-processing-and-ai-evaluation) (16)

**Speech and media**

- 🎙️ [Speech, subtitles and media](#speech-subtitles-and-media) (33)

**Iranian ecosystem**

- 🇮🇷 [Iranian services and discovery](#iranian-services-and-discovery) (64)
- 🔌 [Iranian APIs and integrations](#iranian-apis-and-integrations) (18)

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
| [better-persian](https://github.com/SMhdAsadi/my-skills/blob/main/skills/better-persian/SKILL.md) | Edit conversational Persian while keeping the writer’s choice of English terms, or switch to formal prose for work. [Installs](https://www.skills.sh/smhdasadi/my-skills/better-persian) `v2.0.1` | [SMhdAsadi](https://github.com/SMhdAsadi/my-skills) · SMhd |
| [copy-writing-fa](https://github.com/smk-labs/claude-plugins/blob/main/cursor-delegate/skills/copy-writing-fa/SKILL.md) | Write and edit Persian web copy, product descriptions, and SEO articles by delegating drafts to Cursor workers from Claude. | [smk-labs](https://github.com/smk-labs/claude-plugins) |
| [fa-copy](https://github.com/hooshopia/skills/blob/master/skills/fa-copy/SKILL.md) | Write and edit natural Persian UI microcopy, landing pages, emails, and documentation with proper half-spaces and punctuation. | [hooshopia](https://github.com/hooshopia/skills) |
| [fawiki-editor](https://github.com/googool2/fawiki-editor/blob/main/skills/fawiki-editor/SKILL.md) | Edit Persian Wikipedia articles while preserving citations and wiki markup. | [googool2](https://github.com/googool2/fawiki-editor) |
| [lahne-man](https://github.com/RezaEsmailGol/lahne-man/blob/main/skills/lahne-man/SKILL.md) | Edit Persian or English prose for natural phrasing while preserving the writer's voice. | [Reza<wbr>Esmail<wbr>Gol](https://github.com/RezaEsmailGol/lahne-man) |
| [native-farsi](https://github.com/shervinshirkubi/native-farsi/blob/main/SKILL.md) | Write natural Persian prose, scripts, and translations across registers while avoiding English syntactic calques. | [shervin<wbr>shirkubi](https://github.com/shervinshirkubi/native-farsi) |
| [natural-persian-text-editor](https://github.com/SamanQasempour/persian-skills/blob/main/natural-persian-text-editor/SKILL.md) | Analyze and refine existing Persian prose for natural phrasing, grammar, half-spaces, and rhythm without altering meaning. | [Saman<wbr>Qasempour](https://github.com/SamanQasempour/persian-skills) |
| [negaresh](https://github.com/Aricept094/negaresh/blob/main/skills/negaresh/SKILL.md) | Write, edit, and proofread Persian prose against sourced grammar and orthography rules, with an optional `negaresh` CLI and MCP checker. | [Aricept094](https://github.com/Aricept094/negaresh) |
| [persian-adminis<wbr>trative-writing](https://github.com/hgolmohammadi/persian-administrative-writing-skill/blob/main/skills/persian-administrative-writing/SKILL.md) | Draft Persian letters and replies for different recipients, marking missing dates and reference numbers for confirmation. [Installs](https://www.skills.sh/hgolmohammadi/persian-administrative-writing-skill/persian-administrative-writing) `v0.1.0` | [hgolmohammadi](https://github.com/hgolmohammadi/persian-administrative-writing-skill) |
| [persian-brand-copy](https://github.com/sajadjanat/iran-market-skills/blob/main/skills/persian-brand-copy/SKILL.md) | Develop Persian campaign, landing page, and product copy for a defined audience and channel. | [sajadjanat](https://github.com/sajadjanat/iran-market-skills) |
| [persian-conver<wbr>sational](https://github.com/TronIsHere/vibefarsiui/blob/main/registry/skills/persian-conversational/SKILL.md) | Write informal Persian for chats, support replies, captions and onboarding. | [TronIsHere](https://github.com/TronIsHere/vibefarsiui) |
| [persian-editing](https://github.com/alirezach/Persian-Journalism-skills-for-AI/blob/main/skills/persian-editing/SKILL.md) | Edit Persian sentences and punctuation while preserving quotations, terminology and voice. Experimental. `v0.2.0` | [alirezach](https://github.com/alirezach/Persian-Journalism-skills-for-AI) |
| [persian-formal](https://github.com/TronIsHere/vibefarsiui/blob/main/registry/skills/persian-formal/SKILL.md) | Write formal Persian for professional email, official letters, proposals, and invoices. | [TronIsHere](https://github.com/TronIsHere/vibefarsiui) |
| [persian-formatting](https://github.com/PouyaRN/persian-formatting-skill/blob/main/SKILL.md) | Format and naturalize Persian text, Markdown, HTML, and PDFs with Academy character rules and right-to-left typography checks. | [PouyaRN](https://github.com/PouyaRN/persian-formatting-skill) |
| [persian-humanizer](https://github.com/astronuttt/persian-writing-skills/blob/main/skills/persian-humanizer/SKILL.md) | Rewrite stiff or AI-sounding Persian product copy into natural, fact-focused prose without informal slang. `v1.1.0` | [astronuttt](https://github.com/astronuttt/persian-writing-skills) |
| [persian-language](https://github.com/nimaansari/persian-language/blob/main/SKILL.md) | Add Persian translation, spelling, and register guidance to an OpenClaw workflow. | [nimaansari](https://github.com/nimaansari/persian-language) |
| [persian-meaning-clarity](https://github.com/dashatan/persian-meaning-clarity/blob/master/SKILL.md) | Rewrite Persian support replies and technical explanations with clear referents and familiar technical terms. `v1.0.0` | [dashatan](https://github.com/dashatan/persian-meaning-clarity) |
| [persian-native-writer](https://github.com/cymboltech/persian-writing-toolkit-skill/blob/main/skills/persian-native-writer/SKILL.md) | Turn notes into Iranian Persian prose for a specific audience and flag gaps in the supplied facts. [Installs](https://www.skills.sh/cymboltech/persian-writing-toolkit-skill/persian-native-writer) | [cymboltech](https://github.com/cymboltech/persian-writing-toolkit-skill) |
| [persian-ortho<wbr>graphy](https://github.com/a-ahandani/persianskills/blob/main/skills/persian-orthography/SKILL.md) | Check Persian spelling and word spacing against the Academy of Persian Language and Literature’s rules. `v1.0.0` | [a-ahandani](https://github.com/a-ahandani/persianskills) · persian<wbr>skills (Edyt) |
| [persian-ortho<wbr>graphy-and-style](https://github.com/m4tinbeigi-official/hermes-literary-translation-mastery/blob/main/skills/productivity/persian-orthography-and-style/SKILL.md) | Standardize Persian orthography, punctuation, half-spaces, and character encoding across books, scripts, and articles. `v1.0.0` | [m4tinbeigi-official](https://github.com/m4tinbeigi-official/hermes-literary-translation-mastery) · Hermes Agent |
| [persian-product-copywriter](https://github.com/astronuttt/persian-writing-skills/blob/main/skills/persian-product-copywriter/SKILL.md) | Write Persian product pages and SEO metadata with the companion extraction and editing skills. `v2.2.0` | [astronuttt](https://github.com/astronuttt/persian-writing-skills) |
| [persian-product-copy<wbr>writing](https://github.com/cymboltech/persian-writing-toolkit-skill/blob/main/skills/persian-product-copywriting/SKILL.md) | Write Persian product pages, button labels and FAQs using verified features and consistent terminology. [Installs](https://www.skills.sh/cymboltech/persian-writing-toolkit-skill/persian-product-copywriting) | [cymboltech](https://github.com/cymboltech/persian-writing-toolkit-skill) |
| [persian-prompt-compiler](https://github.com/milad-sol/persian-prompt-compiler-skill/blob/main/persian-prompt-compiler/SKILL.md) | Turn a Persian request into a precise English agent prompt and provide a Persian back-translation for review. | [milad-sol](https://github.com/milad-sol/persian-prompt-compiler-skill) |
| [persian-research-writing](https://github.com/alaeys-cell/persian-research-writing/blob/main/skills/persian-research-writing/SKILL.md) | Plan Persian theses and scientific papers using staged research, source organization, and right-to-left Word forms. | [alaeys-cell](https://github.com/alaeys-cell/persian-research-writing) |
| [persian-simple-tech](https://github.com/astronuttt/persian-writing-skills/blob/main/skills/persian-simple-tech/SKILL.md) | Write concise Persian technical documentation and guides using controlled-language sentence length and terminology rules. `v1.1.0` | [astronuttt](https://github.com/astronuttt/persian-writing-skills) |
| [persian-technical-writing](https://github.com/onlymaj/simplified-technical-persian/blob/main/SKILL.md) | Rewrite Persian technical documentation and error messages using controlled language to reduce ambiguity. `v0.1.0` | [onlymaj](https://github.com/onlymaj/simplified-technical-persian) |
| [persian-ui-copy](https://github.com/TronIsHere/vibefarsiui/blob/main/registry/skills/persian-ui-copy/SKILL.md) | Write Persian labels, form errors, prompts and empty states. | [TronIsHere](https://github.com/TronIsHere/vibefarsiui) |
| [persian-writer](https://github.com/Ariiima/persian-writer/blob/main/SKILL.md) | Write, edit, and localize Persian prose across formal, administrative, UI microcopy, and spoken registers. `v1.1.1` | [Ariiima](https://github.com/Ariiima/persian-writer) |
| [persian-writing](https://github.com/ali2000hos/persian-writing/blob/main/SKILL.md) | Draft and revise Persian prose for the intended reader, checking spelling, half-spaces and punctuation. `v1.4.0` | [ali2000hos](https://github.com/ali2000hos/persian-writing) |
| [persian-writing-mastery](https://github.com/SamanQasempour/persian-skills/blob/main/persian-writing-mastery/SKILL.md) | Draft Persian documentation, emails, UI copy, and articles tailored to the target audience with consistent register and half-spaces. | [Saman<wbr>Qasempour](https://github.com/SamanQasempour/persian-skills) |
| [salsi](https://github.com/pooooooriya/salsi/blob/main/skills/salsi/SKILL.md) | Suggest Persian equivalents for loanwords using the Pasban dictionary while preserving names and necessary technical terms. | [pooooo<wbr>oriya](https://github.com/pooooooriya/salsi) |
| [telegram-persian-enforcer](https://github.com/ehsanghaffar/skills/blob/main/skills/telegram-persian-enforcer/SKILL.md) | Draft Persian Telegram replies and reports and check them with a bundled Python linter. `v1.1.1` | [ehsan<wbr>ghaffar](https://github.com/ehsanghaffar/skills) |
| [vajban](https://github.com/NavidBerahmand/vajban/blob/main/skills/vajban/SKILL.md) | Check spelling, half-spaces and punctuation locally with the Vajban CLI on Node.js 22+. Commercial use requires a separate license. | [Navid<wbr>Berahmand](https://github.com/NavidBerahmand/vajban) |
| [virastar](https://github.com/mhyrzt/virastar/blob/master/SKILL.md) | Edit Persian academic manuscripts and review scholarly terminology and LaTeX or XePersian typesetting. | [mhyrzt](https://github.com/mhyrzt/virastar) |
| [write-natural](https://github.com/sinadwm1/write-natural/blob/main/SKILL.md) | Draft, revise, and translate evidence-led Persian and English prose with anti-slop editing and register checks. | [sinadwm1](https://github.com/sinadwm1/write-natural) |

[↑ Back to contents](#browse-by-category)

### Translation, Dari and Tajik

Translate books and technical texts, review a translation or switch between Persian, Dari, Tajik and Finglish.

| Skill | What it does | Publisher |
| --- | --- | --- |
| [add-translation](https://github.com/AkhundBaba/khandaq/blob/main/.claude/skills/add-translation/SKILL.md) | Add synchronized English, Afghan Dari (`fa-AF`), and Pashto interface strings to Al-Khandaq with placeholder and script tests. | [AkhundBaba](https://github.com/AkhundBaba/khandaq) |
| [dari-writing](https://github.com/a-ahandani/persianskills/blob/main/skills/dari-writing/SKILL.md) | Adapt vocabulary and formatting for Afghan Dari readers. Draft awaiting native review. `v0.1.0` | [a-ahandani](https://github.com/a-ahandani/persianskills) · persian<wbr>skills (Edyt) |
| [farsi-it-translator](https://github.com/karamimoheb/farsi-it-translator/blob/main/SKILL.md) | Translate English Markdown and MDX into Persian while preserving links, code and front matter. | [karami<wbr>moheb](https://github.com/karamimoheb/farsi-it-translator) |
| [humanities-trans<wbr>lation](https://github.com/alirezach/Persian-Journalism-skills-for-AI/blob/main/skills/humanities-translation/SKILL.md) | Translate philosophy and social science texts into Persian and check terms and citations against the source. Experimental. `v0.1.0` | [alirezach](https://github.com/alirezach/Persian-Journalism-skills-for-AI) |
| [literary-book-trans<wbr>lation-engine](https://github.com/m4tinbeigi-official/hermes-literary-translation-mastery/blob/main/skills/productivity/literary-book-translation-engine/SKILL.md) | Translate multi-chapter fiction and non-fiction books into literary Persian using glossaries, voice profiles, and OpenAI-compatible routers. | [m4tinbeigi-official](https://github.com/m4tinbeigi-official/hermes-literary-translation-mastery) |
| [locale-prs-af](https://github.com/skills-on-ai/skills-on-ai/blob/main/skills/locale-prs-af/SKILL.md) | Adapt Iranian Persian copy for Afghan Dari with local month names, currency and vocabulary. Check terminology with a native speaker. | [skills-on-ai](https://github.com/skills-on-ai/skills-on-ai) |
| [locale-tg-001](https://github.com/skills-on-ai/skills-on-ai/blob/main/skills/locale-tg-001/SKILL.md) | Review Tajik Cyrillic letters, forms of address and date formats. The publisher recommends native review. | [skills-on-ai](https://github.com/skills-on-ai/skills-on-ai) |
| [persian](https://github.com/jwiegley/claude-prompts/blob/main/skills/persian/SKILL.md) | Translate English texts into Persian with multi-agent review and bundled Baha'i terminology glossaries. | [jwiegley](https://github.com/jwiegley/claude-prompts) |
| [persian](https://github.com/Mojtaba-Alehosseini/persian-skill/blob/main/skills/persian/SKILL.md) | Translate between English and Persian and check punctuation, spacing and text direction. `v1.1.0` | [Mojtaba-Ale<wbr>hosseini](https://github.com/Mojtaba-Alehosseini/persian-skill) |
| [persian-book-trans<wbr>lation](https://github.com/a-ahandani/persianskills/blob/main/skills/persian-book-translation/SKILL.md) | Translate books chapter by chapter with a shared glossary and prepare a Persian right-to-left EPUB. `v0.1.0` | [a-ahandani](https://github.com/a-ahandani/persianskills) · persian<wbr>skills (Edyt) |
| [persian-finglish](https://github.com/a-ahandani/persianskills/blob/main/skills/persian-finglish/SKILL.md) | Read romanized Persian and mixed Persian-English messages and reply in the preferred script. Adapted from [xratu](https://github.com/thesamehosuh/xratu). | [a-ahandani](https://github.com/a-ahandani/persianskills) · thesame<wbr>hosuh |
| [persian-polish](https://github.com/callipegah/youtube-digest/blob/main/skills/persian-polish/SKILL.md) | Rewrite English YouTube Digest summaries into natural Persian matching user-supplied style samples. | [callipegah](https://github.com/callipegah/youtube-digest) |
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
| [30book](https://github.com/sepehr071/iran-mcp/blob/main/plugins/30book/skills/30book/SKILL.md) | Search Iranian printed books and compare editions and prices through the unofficial read-only 30book MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [elmnet](https://github.com/sepehr071/iran-mcp/blob/main/plugins/elmnet/skills/elmnet/SKILL.md) | Search Persian research by publication type and Solar Hijri year, then check citations and related work through the Elmnet MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [ensani](https://github.com/sepehr071/iran-mcp/blob/main/plugins/ensani/skills/ensani/SKILL.md) | Find Persian humanities articles, abstracts and journal issues by author or subject through the Ensani MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [fidibo](https://github.com/sepehr071/iran-mcp/blob/main/plugins/fidibo/skills/fidibo/SKILL.md) | Find Persian ebooks and audiobooks and compare prices through the unofficial read-only Fidibo MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [ganjoor](https://github.com/sepehr071/iran-mcp/blob/main/plugins/ganjoor/skills/ganjoor/SKILL.md) | Find classical Persian poems, meters, and recitations through the read-only Ganjoor MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [iran-dictionary](https://github.com/sepehr071/iran-mcp/blob/main/plugins/iran-dictionary/skills/iran-dictionary/SKILL.md) | Look up Persian definitions, synonyms and translations in Abadis and Vajehyab through MCP. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [iranketab](https://github.com/sepehr071/iran-mcp/blob/main/plugins/iranketab/skills/iranketab/SKILL.md) | Find books, compare Persian translations, and review editions through the Iran Ketab MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [nabu-iranian](https://github.com/arvicco/nabu/blob/main/skills/nabu-iranian/SKILL.md) | Search and cite Old, Middle, and classical Persian corpora, including Hafez and inscriptions, through the read-only Nabu MCP server. | [arvicco](https://github.com/arvicco/nabu) |
| [Persian Poetry Composer](https://github.com/nimaaksoy/nimaaksoy.com/blob/main/skills/content-creation/long-form-writing/persian-poetry-composer/SKILL.md) | Compose Persian verse in classical ghazal, rubai, mathnavi, or modern styles with meter and rhyme guidance. CC BY 4.0. `v0.1.0` | [nimaaksoy](https://github.com/nimaaksoy/nimaaksoy.com) · Nima Aksoy |
| [persian-classical-poet](https://github.com/Mokhytonium/persian-poetry-agent-skills/blob/main/skills/persian-classical-poet/SKILL.md) | Compose and revise classical Persian verse such as ghazals and rubaiyat with checks for meter and rhyme. `v2.4.0` | [Mokhytonium](https://github.com/Mokhytonium/persian-poetry-agent-skills) |
| [persian-modern-poet](https://github.com/Mokhytonium/persian-poetry-agent-skills/blob/main/skills/persian-modern-poet/SKILL.md) | Write and revise Persian free verse, blank verse, and Nima'i poetry with form-specific guidance. `v2.4.0` | [Mokhytonium](https://github.com/Mokhytonium/persian-poetry-agent-skills) |
| [persian-shar](https://github.com/AmirHossein-z/persian-shar-skills/blob/main/skills/persian-shar/SKILL.md) | Explain Persian poems couplet by couplet, covering imagery, unfamiliar words, and common readings. `v1.0` | [AmirHossein-z](https://github.com/AmirHossein-z/persian-shar-skills) · persian-shar-skills |
| [persian-wikipedia](https://github.com/sepehr071/iran-mcp/blob/main/plugins/persian-wikipedia/skills/persian-wikipedia/SKILL.md) | Look up Persian Wikipedia articles, summaries, and infoboxes through its read-only MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [poetry-contest](https://github.com/AmirHossein-z/persian-shar-skills/blob/main/skills/poetry-contest/SKILL.md) | Run a Persian mosha'ereh poetry duel chained by the last letter of each verse, verifying published couplets via search. `v1.1` | [AmirHossein-z](https://github.com/AmirHossein-z/persian-shar-skills) · persian-shar-skills |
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
| [doc-html](https://github.com/ghasemdev/html-doc-skill/blob/main/SKILL.md) | Generate single-file interactive HTML technical reports with bilingual English and Persian RTL switching. `v2.0.0` | [ghasemdev](https://github.com/ghasemdev/html-doc-skill) · Digital Sign SDK & Antigravity Team |
| [document-conversion](https://github.com/MehranQadirian/skills/blob/main/documents/document-conversion/SKILL.md) | Convert Persian documents between Word, Markdown, HTML, EPUB, and PDF using Pandoc and an RTL-capable rendering engine. | [Mehran<wbr>Qadirian](https://github.com/MehranQadirian/skills) |
| [docx](https://github.com/eledah/persian-office-skills/blob/main/docx/SKILL.md) | Create and edit Persian Word files with `python-docx` while retaining the layout and styles of supplied templates. | [eledah](https://github.com/eledah/persian-office-skills) |
| [drawio](https://github.com/mohsenghq/persian-skills/blob/main/persian-drawio/SKILL.md) | Create diagrams with Persian labels and Vazirmatn, using draw.io for rendering and the bundled guidance to validate exports. | [mohsenghq](https://github.com/mohsenghq/persian-skills) |
| [excel-profes<wbr>sional-master](https://github.com/vahabnejati-sudo/excel-ai-skills/blob/main/SKILL.md) | Build or audit Persian and bilingual Excel dashboards with Solar Hijri and Gregorian dates. | [vahabnejati-sudo](https://github.com/vahabnejati-sudo/excel-ai-skills) |
| [farsi-tech-docs](https://github.com/Ebaharloo/HermesSkill-FarsiTechDocs/blob/main/SKILL.md) | Polish Persian technical reports, design documents, and READMEs using familiar Persian and English terminology. `v0.1.0` | [Ebaharloo](https://github.com/Ebaharloo/HermesSkill-FarsiTechDocs) · Ebrahim, Hermes Agent |
| [html](https://github.com/eledah/persian-office-skills/blob/main/html/SKILL.md) | Build offline Persian or bilingual HTML presentations with right-to-left slides and keyboard navigation. | [eledah](https://github.com/eledah/persian-office-skills) |
| [kumihan-fa-documents](https://github.com/landco-llc/kumihan/blob/main/plugins/kumihan-fa/skills/kumihan-fa-documents/SKILL.md) | Compose Persian documents or presentations while preserving source text and checking the rendered output. | [landco-llc](https://github.com/landco-llc/kumihan) |
| [latex-authoring](https://github.com/MasihMoafi/skills/blob/main/latex-authoring/SKILL.md) | Structure and compile modular LaTeX and bilingual Persian-English XeLaTeX manuscripts with Babel Farsi and B Nazanin fixes. | [MasihMoafi](https://github.com/MasihMoafi/skills) |
| [MinerU Document Extractor](https://github.com/opendatalab/MinerU-Ecosystem/blob/main/skills/SKILL.md) | Extract text from Persian or Tajik scans using the `arabic` or `cyrillic` OCR pack. The `mineru-open-api` CLI uploads files to MinerU and needs a token for precision mode. | [opendatalab](https://github.com/opendatalab/MinerU-Ecosystem) |
| [pdf2csv](https://github.com/ghodsizadeh/pdf2csv/blob/main/pdf2csv/.agents/skills/pdf2csv/SKILL.md) | Extract born-digital PDF tables, including Persian and right-to-left tables, to pandas DataFrames, CSV, or XLSX with Python 3.12+. | [ghodsizadeh](https://github.com/ghodsizadeh/pdf2csv) |
| [per-ocr](https://github.com/idwnis/per-ocr/blob/main/SKILL.md) | Rebuild scanned Persian pages as searchable PDFs while preserving layout, footnotes, and figures. | [idwnis](https://github.com/idwnis/per-ocr) |
| [persian-book-type<wbr>setting-epub](https://github.com/m4tinbeigi-official/hermes-literary-translation-mastery/blob/main/skills/productivity/persian-book-typesetting-epub/SKILL.md) | Typeset Markdown manuscripts into right-to-left Persian EPUB 3.0 ebooks and print-ready layouts with Vazirmatn. `v1.0.0` | [m4tinbeigi-official](https://github.com/m4tinbeigi-official/hermes-literary-translation-mastery) · Hermes Agent |
| [persian-documents](https://github.com/ehsanghaffar/skills/blob/main/skills/persian-documents/SKILL.md) | Generate right-to-left Persian Word and PDF documents with bundled Python scripts and typography checks. `v0.1.2` | [ehsan<wbr>ghaffar](https://github.com/ehsanghaffar/skills) |
| [persian-docx](https://github.com/sadeghr64/persian-docx/blob/main/persian-docx/SKILL.md) | Draft or review Persian technical reports and deliver them as right-to-left Word documents. | [sadeghr64](https://github.com/sadeghr64/persian-docx) |
| [persian-docx-harness](https://github.com/parsarezaie/persian-docx-harness/blob/main/SKILL.md) | Audit bilingual Word and PDF documents for right-to-left Open XML, mixed-script technical tokens, and preserved Jalali dates. | [parsarezaie](https://github.com/parsarezaie/persian-docx-harness) |
| [persian-invoice](https://github.com/AmirrezaRahimi/persian-invoice-skill/blob/main/SKILL.md) | Generate Persian PDF invoices and pro forma invoices with itemized totals, Jalali dates, and amounts written in words. | [Amirreza<wbr>Rahimi](https://github.com/AmirrezaRahimi/persian-invoice-skill) |
| [persian-markdown-formatter](https://github.com/dokhtarchi/persian-markdown-formatter/blob/main/SKILL.md) | Improve the readability and navigation of Persian and mixed-language Markdown while preserving the original meaning. `v2.0.0` | [dokhtarchi](https://github.com/dokhtarchi/persian-markdown-formatter) |
| [persian-meeting-minutes](https://github.com/soroushyasini/skills/blob/main/skills/persian-meeting-minutes/SKILL.md) | Turn rough notes into formal Persian meeting minutes with decisions and action items. `v1.0.0` | [soroush<wbr>yasini](https://github.com/soroushyasini/skills) |
| [persian-resume](https://github.com/ehsanghaffar/skills/blob/main/skills/persian-resume/SKILL.md) | Build a Persian résumé with achievement-focused bullets and a layout that handles mixed Persian and English text. `v0.1.2` | [ehsan<wbr>ghaffar](https://github.com/ehsanghaffar/skills) |
| [persian-Thesis-heading-manager](https://github.com/soroushyasini/skills/blob/main/skills/persian-Thesis-heading-manager/SKILL.md) | Convert Persian Markdown theses into Word documents with B Nazanin, Heading styles, and SEQ figure and table captions. | [soroush<wbr>yasini](https://github.com/soroushyasini/skills) |
| [persian-word-documents](https://github.com/Sajjad-Majdi/agent-tools/blob/main/persian-word/skill/SKILL.md) | Create, edit, and audit right-to-left Persian Word documents with bundled Python Open XML helpers and visual page checks. | [Sajjad-Majdi](https://github.com/Sajjad-Majdi/agent-tools) |
| [persian-word-documents](https://github.com/srmoosavi/persian-word-documents/blob/main/SKILL.md) | Create Persian Word documents in JavaScript with right-to-left tables, lists, and figures. | [srmoosavi](https://github.com/srmoosavi/persian-word-documents) |
| [persian-word-edit](https://github.com/faithsaly5-stack/Antigravity-PDF-to-Docx/blob/main/.agents/skills/persian-word-edit/SKILL.md) | Edit existing Persian Word documents using `officecli` DOM replacements so complex-script fonts and RTL properties stay intact. | [faithsaly5-stack](https://github.com/faithsaly5-stack/Antigravity-PDF-to-Docx) |
| [persian-word-report](https://github.com/faithsaly5-stack/Antigravity-PDF-to-Docx/blob/main/.agents/skills/persian-word-report/SKILL.md) | Build and export Persian academic Word reports and theses with mixed-script formula isolation and Word COM PDF export. | [faithsaly5-stack](https://github.com/faithsaly5-stack/Antigravity-PDF-to-Docx) |
| [pptx](https://github.com/eledah/persian-office-skills/blob/main/pptx/SKILL.md) | Create and edit Persian or bilingual PowerPoint decks with `python-pptx`. `v0.1.0` | [eledah](https://github.com/eledah/persian-office-skills) · Eledah (eledah), Hermes Agent |
| [professional-<wbr>powerpoint](https://github.com/MrAmiram/powerpoint-creator-skill/blob/main/professional-powerpoint/SKILL.md) | Create editable Persian and English slides in Codex with right-to-left Persian text and sources in each slide’s notes. Standalone builds need Node.js 20+, npm and Python 3.10+. PDF export requires desktop PowerPoint on Windows and the theme fonts. | [MrAmiram](https://github.com/MrAmiram/powerpoint-creator-skill) |
| [proposal-writer](https://github.com/Far26had/claude-proposal-writer/blob/main/SKILL.md) | Draft Persian software or consulting proposals with scope, milestones, pricing, and a right-to-left PDF layout. | [Far26had](https://github.com/Far26had/claude-proposal-writer) |
| [rendercv](https://github.com/rendercv/rendercv-skill/blob/main/skills/rendercv/SKILL.md) | Generate résumés from YAML with Persian labels and dates using the RenderCV CLI. [Installs](https://www.skills.sh/rendercv/rendercv-skill/rendercv) | [rendercv](https://github.com/rendercv/rendercv-skill) |
| [research-method<wbr>ology-academic-writing](https://github.com/peditx/research-methodology-academic-writing/blob/main/SKILL.md) | Structure Persian academic theses, proposals, and literature reviews using international and Iranian university citation standards. `v1.0.0` | [peditx](https://github.com/peditx/research-methodology-academic-writing) · PeDitX (Hermes Agent) |
| [rtl-docx](https://github.com/MohammadAminKoohi/rtl-docx/blob/main/skills/rtl-docx/SKILL.md) | Build and check Persian Word files with Python 3.11+ and uv. Rendering uses LibreOffice and Poppler. `v0.3.0` | [Mohammad<wbr>Amin<wbr>Koohi](https://github.com/MohammadAminKoohi/rtl-docx) · Mohammad Amin Koohi |
| [rtl-persian-pdf](https://github.com/mamahoos/dot-files/blob/main/home/.cursor/skills/rtl-persian-pdf/SKILL.md) | Generate Persian right-to-left PDFs from Markdown or HTML with reliable text shaping and bidirectional isolation. | [mamahoos](https://github.com/mamahoos/dot-files) |
| [tajik-toolkit](https://github.com/firdavsi-tech/tajik-toolkit/blob/master/SKILL.md) | Proofread Cyrillic Tajik and recover scanned Tajik text into formatted Word documents. `v1.3.0` | [firdavsi-tech](https://github.com/firdavsi-tech/tajik-toolkit) |
| [word-farsi-docx](https://github.com/MasihMoafi/skills/blob/main/word-farsi-docx/SKILL.md) | Build editable Persian Word documents in B Nazanin with `python-docx` from a bundled template and Open XML RTL settings. | [MasihMoafi](https://github.com/MasihMoafi/skills) |
| [xlsx](https://github.com/eledah/persian-office-skills/blob/main/xlsx/SKILL.md) | Create and edit Persian Excel workbooks with `openpyxl`, including formulas, charts, and CSV import. | [eledah](https://github.com/eledah/persian-office-skills) |

[↑ Back to contents](#browse-by-category)

### Education and learning

Plan a lesson, build an assessment or find a course in Persian.

| Skill | What it does | Publisher |
| --- | --- | --- |
| [add-lesson-content](https://github.com/JM-2007-07/Nuvora/blob/main/.claude/skills/add-lesson-content/SKILL.md) | Add Tajik, Russian and English lessons and quizzes to Nuvora’s curriculum files. | [JM-2007-07](https://github.com/JM-2007-07/Nuvora) |
| [faradars](https://github.com/sepehr071/iran-mcp/blob/main/plugins/faradars/skills/faradars/SKILL.md) | Compare Persian courses, instructors, syllabi and reviews through the read-only Faradars MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [maktabkhooneh](https://github.com/sepehr071/iran-mcp/blob/main/plugins/maktabkhooneh/skills/maktabkhooneh/SKILL.md) | Search Persian online courses and compare free and paid offerings through the unofficial read-only Maktabkhooneh MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [new-course](https://github.com/shayan-shojaei/open-tutor/blob/main/.claude/skills/new-course/SKILL.md) | Create structured English or Persian learning courses, practice problems, and quizzes for the Open Tutor app. | [shayan-shojaei](https://github.com/shayan-shojaei/open-tutor) |
| [new-flash-card](https://github.com/shayan-shojaei/open-tutor/blob/main/.claude/skills/new-flash-card/SKILL.md) | Turn notes or a topic into Persian flashcards for Open Tutor, keeping formulas and code left to right. | [shayan-<wbr>shojaei](https://github.com/shayan-shojaei/open-tutor) |
| [new-quiz](https://github.com/shayan-shojaei/open-tutor/blob/main/.claude/skills/new-quiz/SKILL.md) | Build Persian multiple-choice, written or mixed quizzes for Open Tutor after reviewing sample questions. | [shayan-<wbr>shojaei](https://github.com/shayan-shojaei/open-tutor) |
| [new-recap](https://github.com/shayan-shojaei/open-tutor/blob/main/.claude/skills/new-recap/SKILL.md) | Create Persian review notes and fresh practice questions for each section of an existing Open Tutor course. | [shayan-<wbr>shojaei](https://github.com/shayan-shojaei/open-tutor) |
| [persian-exam-builder](https://github.com/Mohammadsdq/persian-skills/blob/main/skills/persian-exam-builder/SKILL.md) | Create Persian question banks and answer keys for Moodle GIFT or right-to-left print. | [Mohammad<wbr>sdq](https://github.com/Mohammadsdq/persian-skills) |
| [persian-lesson-plan](https://github.com/Mohammadsdq/persian-skills/blob/main/skills/persian-lesson-plan/SKILL.md) | Prepare Persian lesson plans and student handouts with objectives, timed activities, and assessments. | [Mohammad<wbr>sdq](https://github.com/Mohammadsdq/persian-skills) |
| [persian-success-lab](https://github.com/ehsanghaffar/skills/blob/main/skills/persian-success-lab/SKILL.md) | Run evidence-based personal research logs, hypotheses, and experiment reviews with mandatory Persian reporting. `v1.0.1` | [ehsan<wbr>ghaffar](https://github.com/ehsanghaffar/skills) |
| [quera](https://github.com/dwin-gharibi/QueraMCP/blob/main/skills/quera-authoring/SKILL.md) | Write Persian programming lessons, exercises and contest problems for Quera and configure automated grading. | [dwin-gharibi](https://github.com/dwin-gharibi/QueraMCP) |

[↑ Back to contents](#browse-by-category)

### RTL interfaces and typography

Design and test right-to-left layouts, choose typefaces and keep mixed scripts readable.

| Skill | What it does | Publisher |
| --- | --- | --- |
| [codex-rtl-writing](https://github.com/mahdie-sln/codex-rtl-writing/blob/main/SKILL.md) | Format conversational Persian, Dari, and Arabic-script prose in Codex with explicit Unicode directional marks and isolates. | [mahdie-sln](https://github.com/mahdie-sln/codex-rtl-writing) |
| [compose-rtl-persian-ui](https://github.com/hajm0usa/habit-tracker/blob/main/.agents/skills/compose-rtl-persian-ui/SKILL.md) | Maintain Persian typography, digits, and RTL behavior in Kar-ha's Compose screens, charts, and Glance widget. | [hajm0usa](https://github.com/hajm0usa/habit-tracker) |
| [designing-persian-rtl-web-ui](https://github.com/m-hosseinpour/agent-skills/blob/main/skills/designing-persian-rtl-web-ui/SKILL.md) | Review Persian web screens for direction, numeral formatting, responsive behavior, and typography. | [m-hosseinpour](https://github.com/m-hosseinpour/agent-skills) |
| [direction-attribute](https://github.com/thedaviddias/Front-End-Checklist/blob/main/skills/direction-attribute/SKILL.md) | Check the rendered HTML of Persian pages for missing `dir` attributes and isolate mixed-direction names and handles. [Installs](https://www.skills.sh/thedaviddias/front-end-checklist/direction-attribute) | [thedaviddias](https://github.com/thedaviddias/Front-End-Checklist) |
| [experience-lwc-rtl-validate](https://github.com/forcedotcom/sf-skills/blob/main/skills/experience-lwc-rtl-validate/SKILL.md) | Audit Salesforce Lightning Web Components for Persian and RTL layout correctness, logical CSS, SLDS classes, and bidi text. `v1.0` | [forcedotcom](https://github.com/forcedotcom/sf-skills) |
| [hci-android-native](https://github.com/MehranQadirian/skills/blob/main/hci/hci-android-native/SKILL.md) | Audit Persian RTL in native Android Views and Compose, using an emulator or device to check TalkBack and large-text layouts. | [Mehran<wbr>Qadirian](https://github.com/MehranQadirian/skills) |
| [hci-react-native](https://github.com/MehranQadirian/skills/blob/main/hci/hci-react-native/SKILL.md) | Review Persian RTL, touch targets, and screen-reader behavior in React Native and Expo. | [Mehran<wbr>Qadirian](https://github.com/MehranQadirian/skills) |
| [hci-rtl-local<wbr>ization](https://github.com/MehranQadirian/skills/blob/main/hci/hci-rtl-localization/SKILL.md) | Scan CSS for hard-coded left and right positioning and review mixed-direction Persian interfaces. | [Mehran<wbr>Qadirian](https://github.com/MehranQadirian/skills) |
| [i18n-access<wbr>ibility](https://github.com/Community-Access/accessibility-agents/blob/main/skills/i18n-accessibility/SKILL.md) | Audit Persian web interfaces for language and direction attributes, mixed-direction text, and mirrored controls. | [Community-Access](https://github.com/Community-Access/accessibility-agents) |
| [i18n-rtl-l10n](https://github.com/zakariaf/Flutter-Skills/blob/main/skills/i18n-rtl-l10n/SKILL.md) | Localize Flutter apps with ARB strings, directional widgets, and Persian digit and date formatting. | [zakariaf](https://github.com/zakariaf/Flutter-Skills) |
| [kumihan-fa-review](https://github.com/landco-llc/kumihan/blob/main/plugins/kumihan-fa/skills/kumihan-fa-review/SKILL.md) | Review Persian typography and layout without changing the source. [persian-typography-review](https://github.com/a-ahandani/persianskills/blob/main/skills/persian-typography-review/SKILL.md) is the English adaptation by a-ahandani. | [landco-llc](https://github.com/landco-llc/kumihan) |
| [kumihan-fa-web](https://github.com/landco-llc/kumihan/blob/main/plugins/kumihan-fa/skills/kumihan-fa-web/SKILL.md) | Build Persian web interfaces that preserve half-spaces and bidirectional text while checking the rendered output. | [landco-llc](https://github.com/landco-llc/kumihan) |
| [logical-properties](https://github.com/thedaviddias/Front-End-Checklist/blob/main/skills/logical-properties/SKILL.md) | Replace fixed left and right CSS spacing with logical properties that adapt when switching between Persian and English. [Installs](https://www.skills.sh/thedaviddias/front-end-checklist/logical-properties) | [thedaviddias](https://github.com/thedaviddias/Front-End-Checklist) |
| [lumo-ui](https://github.com/Telarsa/lumo-ui/blob/main/skills/lumo-ui/SKILL.md) | Configure Persian locale contracts, Jalali calendar grids for shadcn/ui, and RTL checks using the Lumo UI library and pnpm. | [Telarsa](https://github.com/Telarsa/lumo-ui) |
| [parsiux](https://github.com/mmdverse/parsiux/blob/main/templates/SKILL.md) | Design, audit, and visually test Persian right-to-left web interfaces using the ParsiUX CLI and Playwright. | [mmdverse](https://github.com/mmdverse/parsiux) |
| [persian-calligraphy](https://github.com/whyzgeek/persian-calligraphy-skill/blob/main/SKILL.md) | Typeset Persian verses as Nastaliq or Shekasteh-Nastaliq SVGs with verse layout and spacing controls. | [whyzgeek](https://github.com/whyzgeek/persian-calligraphy-skill) |
| [persian-font-use-skill](https://github.com/bazidasi/persian-font-ui-skill/blob/main/.claude/skills/persian-font-use-skill/SKILL.md) | Choose Persian web fonts using a font catalog with licensing information and CSS loading examples. | [bazidasi](https://github.com/bazidasi/persian-font-ui-skill) |
| [persian-forms](https://github.com/mjpt1/mahsaagent/blob/main/skills/persian-forms/SKILL.md) | Build Iranian signup and checkout forms with Persian digit input, inline errors and left-to-right account fields in Mahsaagent. | [mjpt1](https://github.com/mjpt1/mahsaagent) |
| [persian-market<wbr>place-ui-ux](https://github.com/alirezamires/persian-ui-ux-skill/blob/main/SKILL.md) | Design Persian marketplace layouts with Toman pricing, Jalali dates, and right-to-left checkout patterns. | [alireza<wbr>mires](https://github.com/alirezamires/persian-ui-ux-skill) |
| [persian-rtl-format](https://github.com/Drkamyar/persian-rtl-format/blob/main/SKILL.md) | Format mixed Persian and English text in Claude Desktop with bidirectional controls. | [Drkamyar](https://github.com/Drkamyar/persian-rtl-format) |
| [persian-rtl-formatter](https://github.com/mrparsaeian/antigravity-persian-rtl/blob/main/skills/persian-rtl-formatter/SKILL.md) | Format mixed Persian and English chat Markdown and documents with Unicode directional marks so lines align right-to-left. | [mrparsaeian](https://github.com/mrparsaeian/antigravity-persian-rtl) |
| [persian-rtl-ui](https://github.com/TronIsHere/vibefarsiui/blob/main/registry/skills/persian-rtl-ui/SKILL.md) | Build Persian React and Tailwind interfaces with logical CSS and mixed-direction forms. | [TronIsHere](https://github.com/TronIsHere/vibefarsiui) |
| [persian-rtl-ux](https://github.com/sajadjanat/iran-market-skills/blob/main/skills/persian-rtl-ux/SKILL.md) | Check keyboard focus, mixed-direction input and clipboard behavior in Persian apps. [Installs](https://www.skills.sh/sajadjanat/iran-market-skills/persian-rtl-ux) | [sajadjanat](https://github.com/sajadjanat/iran-market-skills) |
| [persian-typography](https://github.com/MiladJoodi/FarsiUI/blob/main/apps/v4/content/skills/persian-typography/SKILL.md) | Choose Persian typefaces and set line height, digits, and spacing for interfaces that mix Persian and Latin text. | [MiladJoodi](https://github.com/MiladJoodi/FarsiUI) |
| [qt-ui-design](https://github.com/TheQtCompanyRnD/agent-skills/blob/main/skills/qt-ui-design/SKILL.md) | Design or review Persian Qt 6 and QML screens for RTL navigation, mirrored controls and text expansion. [Installs](https://www.skills.sh/theqtcompanyrnd/agent-skills/qt-ui-design) `v1.1` | [TheQt<wbr>Company<wbr>RnD](https://github.com/TheQtCompanyRnD/agent-skills) · qt-ai-skills |
| [rasa-kit](https://github.com/MaysamTashakori/rasa-kit/blob/main/skill/SKILL.md) | Build Persian web prototypes and dashboards with Iranian geometric motifs, Jalali calendars, and 16 self-hosted fonts. | [Maysam<wbr>Tashakori](https://github.com/MaysamTashakori/rasa-kit) |
| [rtl](https://github.com/GetStream/stream-chat-react-native/blob/develop/.claude/skills/rtl/SKILL.md) | Audit swipe gestures, icons and message alignment in Stream Chat for React Native when adding a Persian interface. | [GetStream](https://github.com/GetStream/stream-chat-react-native) |
| [RTL Text](https://github.com/SSShooter/mind-elixir-core/blob/master/skills/rtl-text/SKILL.md) | Set Persian text direction in Mind Elixir mind maps while keeping branches on their original sides. | [SSShooter](https://github.com/SSShooter/mind-elixir-core) |
| [rtl-audit](https://github.com/TEKAweb/TEKA_raast/blob/main/skills/rtl-audit/SKILL.md) | Audit Persian and Arabic web pages against a 20-point checklist covering `dir`, ZWNJ, logical CSS, icon mirroring, and bidi isolation. | [TEKAweb](https://github.com/TEKAweb/TEKA_raast) |
| [rtl-bidi](https://github.com/TEKAweb/TEKA_raast/blob/main/skills/rtl-bidi/SKILL.md) | Handle mixed Persian and English text, phone numbers, currencies, URLs, and code blocks with `<bdi>` and directional attributes. | [TEKAweb](https://github.com/TEKAweb/TEKA_raast) |
| [rtl-components](https://github.com/TEKAweb/TEKA_raast/blob/main/skills/rtl-components/SKILL.md) | Build right-to-left Tailwind and shadcn/ui forms, drawers, tables, and icon flips for Persian interfaces. | [TEKAweb](https://github.com/TEKAweb/TEKA_raast) |
| [rtl-data-visualization](https://github.com/MiladJoodi/FarsiUI/blob/main/apps/v4/content/skills/rtl-data-visualization/SKILL.md) | Build right-to-left charts with Recharts, Persian digits, and correctly aligned axes, labels, and tooltips. | [MiladJoodi](https://github.com/MiladJoodi/FarsiUI) |
| [rtl-design](https://github.com/Baghlani/rtl-design/blob/main/skills/rtl-design/SKILL.md) | Build and review web or Flutter interfaces using Persian typography and checks for mixed-direction text. [Installs](https://www.skills.sh/baghlani/rtl-design/rtl-design) `v0.1.0` | [Baghlani](https://github.com/Baghlani/rtl-design) · abolfazl-baghlani |
| [rtl-inter<wbr>national<wbr>ization](https://github.com/Mindrally/skills/blob/main/rtl-internationalization/SKILL.md) | Audit CSS and Tailwind layouts for Persian RTL support and implement direction switching and bidirectional text isolation. | [Mindrally](https://github.com/Mindrally/skills) |
| [rtl-ios-skill](https://github.com/MohideenSheikSulaiman/rtl-ios-agent-skill/blob/maaster/rtl-ios-skill/SKILL.md) | Build and test right-to-left SwiftUI and UIKit interfaces with Persian locale formatting. | [Mohideen<wbr>Sheik<wbr>Sulaiman](https://github.com/MohideenSheikSulaiman/rtl-ios-agent-skill) |
| [rtl-layout](https://github.com/mjpt1/mahsaagent/blob/main/skills/rtl-layout/SKILL.md) | Convert CSS layouts to RTL while preserving focus order and keeping code and email fields left-to-right. | [mjpt1](https://github.com/mjpt1/mahsaagent) |
| [rtl-rendering-tester](https://github.com/testland/qa/blob/main/plugins/qa-localization/skills/rtl-rendering-tester/SKILL.md) | Use Playwright to check Persian page direction, layout mirroring, and locale screenshots. [Installs](https://www.skills.sh/testland/qa/rtl-rendering-tester) | [testland](https://github.com/testland/qa) |
| [rtl-typography](https://github.com/TEKAweb/TEKA_raast/blob/main/skills/rtl-typography/SKILL.md) | Configure Persian web fonts, line height, Persian digits, punctuation, and ZWNJ cleanup with a bundled Python fixer. | [TEKAweb](https://github.com/TEKAweb/TEKA_raast) |
| [rtlify](https://github.com/idanlevi1/rtlify/blob/main/plugin/skills/rtlify/SKILL.md) | Scan and fix physical CSS, Tailwind classes, unflipped icons, and bidi spans for Persian and RTL apps via the `rtlify-ai` CLI. | [idanlevi1](https://github.com/idanlevi1/rtlify) |
| [shadcn-persian](https://github.com/Abulfadl-Ahmadi/shadcn-persian/blob/main/SKILL.md) | Build React interfaces with PersianLabs and shadcn/ui components for Jalali dates, payment details, and Iranian addresses. | [Abulfadl-Ahmadi](https://github.com/Abulfadl-Ahmadi/shadcn-persian) |

[↑ Back to contents](#browse-by-category)

<a name="localization"></a>

### Localization and regional formats

Adapt strings, dates, currency and form fields to local conventions.

| Skill | What it does | Publisher |
| --- | --- | --- |
| [afghan<wbr>istan-local<wbr>ization](https://github.com/hajiahmadandishmand41-code/empire/blob/main/.agents/skills/afghanistan-localization/SKILL.md) | Adapt the Empire storefront for Dari, including right-to-left forms, AFN prices, and Afghan addresses. | [haji<wbr>ahmad<wbr>andish<wbr>mand41-code](https://github.com/hajiahmadandishmand41-code/empire) |
| [central-asian-local<wbr>ization](https://github.com/Feruzbek1619/tilmoch/blob/main/skills/central-asian-localization/SKILL.md) | Localize apps and games into Tajik and Central Asian languages with rules for i18n keys, locale caches, and plural/script quirks. | [Feruzbek1619](https://github.com/Feruzbek1619/tilmoch) |
| [cometchat-i18n](https://github.com/cometchat/cometchat-skills/blob/main/skills/cometchat-i18n/SKILL.md) | Add Persian translations to CometChat and set the host app’s RTL direction. React Native needs a custom translation table. [Installs](https://www.skills.sh/cometchat/cometchat-skills/cometchat-i18n) `v1.0.0` | [cometchat](https://github.com/cometchat/cometchat-skills) |
| [convert-persian-dates](https://github.com/majiidd/persiantools/blob/master/.agents/skills/convert-persian-dates/SKILL.md) | Convert Solar Hijri and Gregorian dates and times with persian<wbr>tools for Python. | [majiidd](https://github.com/majiidd/persiantools) |
| [i18n-translations](https://github.com/handsontable/handsontable/blob/develop/.claude/skills/i18n-translations/SKILL.md) | Update Handsontable language files, check missing phrases and test the data grid in RTL with `fa-IR`. | [handsontable](https://github.com/handsontable/handsontable) |
| [iran-company-setup](https://github.com/Kia-Karami/Diyar/blob/main/plugins/diyar/skills/iran-company-setup/SKILL.md) | Guide Iranian company formation workflows, company types, articles of association, and post-registration tax and insurance steps. | [Kia-Karami](https://github.com/Kia-Karami/Diyar) |
| [iran-validation](https://github.com/TronIsHere/vibefarsiui/blob/main/registry/skills/iran-validation/SKILL.md) | Check Iranian phone numbers, national IDs, postal codes and Sheba numbers. | [TronIsHere](https://github.com/TronIsHere/vibefarsiui) |
| [iran-web-compliance](https://github.com/Kia-Karami/Diyar/blob/main/plugins/diyar/skills/iran-web-compliance/SKILL.md) | Implement Iranian e-commerce compliance checklists covering e-namad, Persian legal pages, VAT pricing, and return policies. | [Kia-Karami](https://github.com/Kia-Karami/Diyar) |
| [jalali-calendar](https://github.com/TronIsHere/vibefarsiui/blob/main/registry/skills/jalali-calendar/SKILL.md) | Handle Solar Hijri dates, Saturday-first weeks, and date ranges in Tehran time. | [TronIsHere](https://github.com/TronIsHere/vibefarsiui) |
| [jalali-date](https://github.com/Mohammadsdq/persian-skills/blob/main/skills/jalali-date/SKILL.md) | Convert between Jalali and Gregorian dates, compute weekdays, and print Persian calendars using the bundled Python script. | [Mohammad<wbr>sdq](https://github.com/Mohammadsdq/persian-skills) |
| [jalali-datepicker](https://github.com/mjpt1/mahsaagent/blob/main/skills/jalali-datepicker/SKILL.md) | Add a Jalali date picker to React or Next.js forms with Persian labels and react-multi-date-picker. | [mjpt1](https://github.com/mjpt1/mahsaagent) |
| [jalali-dates](https://github.com/TEKAweb/TEKA_raast/blob/main/skills/jalali-dates/SKILL.md) | Format and convert Solar Hijri dates and Persian numbers in JavaScript using `Intl`, `jalaali-js`, or `date-fns-jalali`. | [TEKAweb](https://github.com/TEKAweb/TEKA_raast) |
| [local-time](https://github.com/karimi-mohammad/local-time-mcp/blob/main/skill/SKILL.md) | Read local time and Persian weekdays or convert between Jalali and Gregorian dates with Python 3.11+ and `jdatetime`. | [karimi-<wbr>mohammad](https://github.com/karimi-mohammad/local-time-mcp) |
| [local<wbr>ization-seo](https://github.com/Sofsavdo/Sellzen.ai/blob/main/plugins/sellzen-product-engineering/skills/localization-seo/SKILL.md) | Maintain Cyrillic Tajik interface text and lesson notes in Sellzen. | [Sofsavdo](https://github.com/Sofsavdo/Sellzen.ai) |
| [localize-fa](https://github.com/i18n-agent/i18nstack/blob/main/skills/localize-fa/SKILL.md) | Adapt strings and docs for Iranian Persian or Dari while keeping placeholders intact. | [i18n-agent](https://github.com/i18n-agent/i18nstack) |
| [maui-calendar](https://github.com/yurkinh/Plugin.Maui.Calendar/blob/main/plugins/maui-calendar/skills/maui-calendar/SKILL.md) | Set up Persian labels for Gregorian dates in the .NET MAUI calendar plugin. | [yurkinh](https://github.com/yurkinh/Plugin.Maui.Calendar) |
| [payload-fields-iranian-fields](https://github.com/gecut/nexload-sdk/blob/main/skills/payload-fields/iranian-fields/SKILL.md) | Configure `@nexload-sdk/payload-fields` Iranian national ID, mobile, postal code, bank card, Sheba, and address fields in Payload CMS. | [gecut](https://github.com/gecut/nexload-sdk) |
| [payload-fields-<wbr>jalali-date](https://github.com/gecut/nexload-sdk/blob/main/skills/payload-fields/jalali-date/SKILL.md) | Configure Jalali date pickers in Payload CMS with `@nexload-sdk/payload-fields` and test ISO storage across time zones and Nowruz. [Installs](https://www.skills.sh/gecut/nexload-sdk/payload-fields-jalali-date) | [gecut](https://github.com/gecut/nexload-sdk) |
| [persian-date-check](https://github.com/mohammad-abbasi-sh/persian-date-check/blob/main/skills/persian-date-check/SKILL.md) | Find invalid dates, wrong weekdays and mismatched Jalali and Gregorian dates. | [mohammad-abbasi-sh](https://github.com/mohammad-abbasi-sh/persian-date-check) |
| [persian-dates](https://github.com/MehranQadirian/skills/blob/main/language/persian-dates/SKILL.md) | Count days and convert between Jalali and Gregorian dates with a Python script. | [Mehran<wbr>Qadirian](https://github.com/MehranQadirian/skills) |
| [persian-locales](https://github.com/a-ahandani/persianskills/blob/main/skills/persian-locales/SKILL.md) | Compare date, currency, digit and plural rules for Iranian Persian, Afghan Dari and Tajik. `v0.1.0` | [a-ahandani](https://github.com/a-ahandani/persianskills) · persian<wbr>skills (Edyt) |
| [persian-local<wbr>ization](https://github.com/a-ahandani/persianskills/blob/main/skills/persian-localization/SKILL.md) | Localize product copy for Iranian Persian, Afghan Dari, or Cyrillic Tajik. `v0.1.0` | [a-ahandani](https://github.com/a-ahandani/persianskills) · persian<wbr>skills (Edyt) |
| [persian-number-utility](https://github.com/ariaramin/flutter-skills/blob/main/skills/persian-number-utility/SKILL.md) | Format numbers and check Iranian IDs in Flutter with persian_<wbr>number_<wbr>utility. `v1.1.6` | [ariaramin](https://github.com/ariaramin/flutter-skills) |
| [persian-number-words](https://github.com/Mohammadsdq/persian-skills/blob/main/skills/persian-number-words/SKILL.md) | Spell out Persian monetary amounts, decimals, and ordinals for invoices, cheques, and other documents. | [Mohammad<wbr>sdq](https://github.com/Mohammadsdq/persian-skills) |
| [persian-rtl-local<wbr>ization](https://github.com/SAeedajf/ui-ux-skill/blob/main/plugins/ui-ux-pro/skills/persian-rtl-localization/SKILL.md) | Localize Persian forms and interfaces with guidance for mixed-direction content, locale formats, and typography. | [SAeedajf](https://github.com/SAeedajf/ui-ux-skill) |
| [persian-seo](https://github.com/sajadjanat/iran-market-skills/blob/main/skills/persian-seo/SKILL.md) | Audit and plan technical SEO and Persian search intent for Persian sites with character-variant and Iranian commerce checks. | [sajadjanat](https://github.com/sajadjanat/iran-market-skills) |
| [persian-seo](https://github.com/TronIsHere/vibefarsiui/blob/main/registry/skills/persian-seo/SKILL.md) | Localize search metadata and URLs for Persian websites with `fa-IR`, `hreflang`, and normalized Persian characters. | [TronIsHere](https://github.com/TronIsHere/vibefarsiui) |
| [rtl-and-persian-local<wbr>ization](https://github.com/sadrmanesh/commerce-agent-skills/blob/main/skills/rtl-and-persian-localization/SKILL.md) | Adapt shops for Persian readers with logical CSS, clean text and local price and date formats. `v0.3.3` | [sadrmanesh](https://github.com/sadrmanesh/commerce-agent-skills) · Naser Sadrmanesh |
| [salam](https://github.com/SalamLang/Salam/blob/main/tools/mcp/claude-plugin/skills/salam-lang/SKILL.md) | Write, check, and debug programs in the Salam compiled language using Persian or English keywords and the Salam MCP tools. | [SalamLang](https://github.com/SalamLang/Salam) |
| [tj-company-formation](https://github.com/openaccountants/openaccountants/blob/main/agent-skills/tj-company-formation/SKILL.md) | Prepare 2026 Tajikistan LLC incorporation dossiers for review by a Tajikistan professional. Draft under AGPL-3.0 and Guide License. | [open<wbr>accountants](https://github.com/openaccountants/openaccountants) |
| [tj-tax-overview](https://github.com/openaccountants/openaccountants/blob/main/agent-skills/tj-tax-overview/SKILL.md) | Route 2026 Tajikistan tax workflows across income, corporate, VAT, and payroll guides. Draft under AGPL-3.0 and Guide License. | [open<wbr>accountants](https://github.com/openaccountants/openaccountants) |
| [unity-persian-local<wbr>ization](https://github.com/miladfaz1995/unity-persian-localization-skill/blob/main/SKILL.md) | Adapt Unity games for Persian with string checks, font setup and RTL shaping. | [milad<wbr>faz1995](https://github.com/miladfaz1995/unity-persian-localization-skill) |
| [ux-microcopy-write](https://github.com/parhumm/jaan-to/blob/main/skills/ux-microcopy-write/SKILL.md) | Write Persian and Tajik interface copy with the Jaan-to plugin. Proprietary license. | [parhumm](https://github.com/parhumm/jaan-to) |
| [visual-qa](https://github.com/JM-2007-07/Nuvora/blob/main/.claude/skills/visual-qa/SKILL.md) | Test Nuvora’s Tajik, Russian and English pages for clipped text, keyboard access and mobile layout. | [JM-2007-07](https://github.com/JM-2007-07/Nuvora) |

[↑ Back to contents](#browse-by-category)

### Text processing and AI evaluation

Normalize datasets, diagnose Unicode issues and compare how agents handle Persian and Dari.

| Skill | What it does | Publisher |
| --- | --- | --- |
| [agents-md-persian](https://github.com/MiladJoodi/FarsiUI/blob/main/apps/v4/content/skills/agents-md-persian/SKILL.md) | Set project-wide agent instructions for Persian copy, right-to-left layouts, typography, and Iranian formats. | [MiladJoodi](https://github.com/MiladJoodi/FarsiUI) |
| [bchat-blind-eval](https://github.com/MrzEsma/bchat-blind-eval/blob/main/SKILL.md) | Run blind pairwise A/B evaluations of two LLMs across 120 Persian vendor-chat cases with frozen mock tools. | [MrzEsma](https://github.com/MrzEsma/bchat-blind-eval) |
| [extracting-keywords](https://github.com/oaustegard/claude-skills/blob/main/extracting-keywords/SKILL.md) | Rank keywords and phrases in Persian documents with Python’s YAKE library and its `fa` stopword list. [Installs](https://www.skills.sh/oaustegard/claude-skills/extracting-keywords) `v0.2.2` | [oaustegard](https://github.com/oaustegard/claude-skills) |
| [model-research](https://github.com/m-zia-rasa/Advanced-Persian-RAG-Chatbot/blob/main/.claude/skills/model-research/SKILL.md) | Compare model licenses, hardware needs and Persian and Dari benchmarks for the Advanced Persian RAG Chatbot. | [m-zia-rasa](https://github.com/m-zia-rasa/Advanced-Persian-RAG-Chatbot) |
| [parsbench](https://github.com/ParsBench/ParsBench/blob/main/skills/parsbench/SKILL.md) | Evaluate Persian agents with the ParsBench Python library, including checks for equivalent Jalali dates and rial or toman amounts. | [ParsBench](https://github.com/ParsBench/ParsBench) |
| [persian-dari-text](https://github.com/m-zia-rasa/Advanced-Persian-RAG-Chatbot/blob/main/.claude/skills/persian-dari-text/SKILL.md) | Test digits, mixed scripts and regional terms in the Advanced Persian RAG Chatbot. | [m-zia-rasa](https://github.com/m-zia-rasa/Advanced-Persian-RAG-Chatbot) |
| [persian-language-pro](https://github.com/unix0linux/sasan-skills/blob/main/skills/persian-language-pro/SKILL.md) | Normalize Persian search terms and check letters, digits and half-spaces. The optional Python 3 linter lives in the repository’s tools folder. [Installs](https://www.skills.sh/unix0linux/sasan-skills/persian-language-pro) `v1.0.0` | [unix0linux](https://github.com/unix0linux/sasan-skills) · Sasan |
| [persian-natural-copy](https://github.com/mrparsaeian/persian-anti-slop/blob/main/skills/persian-natural-copy/SKILL.md) | Lint Persian UI strings and Markdown with the bundled Node.js 18+ checker. `v1.0.0` | [mrparsaeian](https://github.com/mrparsaeian/persian-anti-slop) |
| [persian-skill-evaluation](https://github.com/a-ahandani/persianskills/blob/main/skills/persian-skill-evaluation/SKILL.md) | Score Persian, Dari and Tajik skills against test prompts using the persianskills review workflow. Draft. `v0.1.0` | [a-ahandani](https://github.com/a-ahandani/persianskills) · persian<wbr>skills (Edyt) |
| [persian-text-normalizer](https://github.com/Mohammadsdq/persian-skills/blob/main/skills/persian-text-normalizer/SKILL.md) | Normalize Persian letters, digits, spacing, and punctuation in text files using the bundled Python normalizer. | [Mohammad<wbr>sdq](https://github.com/Mohammadsdq/persian-skills) |
| [persian-text-processing](https://github.com/MehranQadirian/skills/blob/main/language/persian-text-processing/SKILL.md) | Normalize Persian letters, digits and spacing in datasets and generate search keys with Python. | [Mehran<wbr>Qadirian](https://github.com/MehranQadirian/skills) |
| [persian-text-skill](https://github.com/hanyehkhl/persian-text-skill/blob/main/skills/persian-text-skill/SKILL.md) | Normalize Persian letters, digits, half-spaces, and punctuation with bundled Python text tools. `v1.0.0` | [hanyehkhl](https://github.com/hanyehkhl/persian-text-skill) · hanieh |
| [persian-unicode-safety](https://github.com/ShayanHosseinzadeh/persian-unicode-safety/blob/main/persian-unicode-safety/SKILL.md) | Find and repair broken Persian characters, encoding errors, and text-direction problems in source files or terminal output. | [Shayan<wbr>Hossein<wbr>zadeh](https://github.com/ShayanHosseinzadeh/persian-unicode-safety) |
| [rag-evaluation](https://github.com/m-zia-rasa/Advanced-Persian-RAG-Chatbot/blob/main/.claude/skills/rag-evaluation/SKILL.md) | Benchmark the Advanced Persian RAG Chatbot with versioned datasets and separate Iranian Persian and Afghan Dari results. | [m-zia-rasa](https://github.com/m-zia-rasa/Advanced-Persian-RAG-Chatbot) |
| [rtl-text](https://github.com/mohammad-abbasi-sh/bidi-skills/blob/main/skills/rtl-text/SKILL.md) | Produce and verify clean Persian and mixed-direction text for ZWNJ, Persian codepoints, and punctuation using the bundled checker. | [mohammad-abbasi-sh](https://github.com/mohammad-abbasi-sh/bidi-skills) |
| [zarinpal-data-contract](https://github.com/sina-04/ZarinPal-Challenge/blob/main/zarinpal-agent-skills/.agents/skills/zarinpal-data-contract/SKILL.md) | Enforce session-grain aggregation, lifecycle semantics, and fee confidentiality rules on the ZarinPal merchant analytics dataset. | [sina-04](https://github.com/sina-04/ZarinPal-Challenge) |

[↑ Back to contents](#browse-by-category)

### Speech, subtitles and media

Transcribe speech, time subtitles and produce Persian or Dari audio and video.

| Skill | What it does | Publisher |
| --- | --- | --- |
| [excel-to-narrated-video](https://github.com/Arian-Haddadi/excel-to-narrated-video/blob/main/SKILL.md) | Turn an Iranian company's Excel financial reports into a narrated Persian meeting video using PowerPoint, Grok, and ElevenLabs. | [Arian-Haddadi](https://github.com/Arian-Haddadi/excel-to-narrated-video) |
| [fa-instagram](https://github.com/msh101162/fa-content-skills/blob/main/instagram/SKILL.md) | Draft Persian Instagram captions, reel hooks, and carousel plans with bundled offline Python length and anti-slop checks. | [msh101162](https://github.com/msh101162/fa-content-skills) |
| [fa-youtube](https://github.com/msh101162/fa-content-skills/blob/main/youtube/SKILL.md) | Write Persian YouTube titles, timestamped chapters, and spoken scripts timed to Persian speech pace. | [msh101162](https://github.com/msh101162/fa-content-skills) |
| [farsi-diacritics](https://github.com/amdeilami/skills/blob/main/farsi-diacritics/SKILL.md) | Add vowel marks and ezafe to Persian text for reading aloud or speech synthesis with a Python pronunciation lookup. `v0.1.0` | [amdeilami](https://github.com/amdeilami/skills) |
| [farsi-review-book](https://github.com/elinsoft-ltd/ReadTheStupidText/blob/main/.claude/skills/farsi-review-book/SKILL.md) | Review and align Persian Finglish pronunciation mappings for Dino Reader Piper TTS audiobooks. | [elinsoft-ltd](https://github.com/elinsoft-ltd/ReadTheStupidText) |
| [hermes-persian-stt](https://github.com/mah92/hermes-persian-skills/blob/main/hermes-persian-stt/SKILL.md) | Add local Persian voice transcription to Hermes using the Shenava-Koochik speech recognition model. `v1.2.1` | [mah92](https://github.com/mah92/hermes-persian-skills) · <span dir="rtl">علی محمودی</span> |
| [hermes-persian-tts](https://github.com/mah92/hermes-persian-skills/blob/main/hermes-persian-tts/SKILL.md) | Synthesize Persian audio in Hermes through a local MatchaTTS daemon. `v1.0.0` | [mah92](https://github.com/mah92/hermes-persian-skills) · <span dir="rtl">علی محمودی</span> |
| [ig-persian](https://github.com/Mrribvar/ig-persian/blob/main/SKILL.md) | Draft and review Persian Instagram hooks, captions, and reel scripts with timing based on Persian speech. | [Mrribvar](https://github.com/Mrribvar/ig-persian) |
| [iranian-story-dna](https://github.com/aleep1990/awesome-short-drama-skills-fa/blob/main/skills/iranian-story-dna/SKILL.md) | Adapt vertical short-drama formats, hooks, and platform monetization patterns for Iranian Persian audiences. | [aleep1990](https://github.com/aleep1990/awesome-short-drama-skills-fa) |
| [notta-cli](https://github.com/notta-labs/notta-skills/blob/main/SKILL.md) | Transcribe uploaded audio or video in Persian through Notta's CLI using a Notta account. | [notta-labs](https://github.com/notta-labs/notta-skills) |
| [Persian TTS Preprocessor](https://github.com/nimaaksoy/nimaaksoy.com/blob/main/skills/productivity/writing-assist/persian-tts-preprocessor/SKILL.md) | Prepare Persian text for text-to-speech engines with normalization, half-spaces, ezafe marks, and spoken-style rewrites. CC BY 4.0. `v0.3.0` | [nimaaksoy](https://github.com/nimaaksoy/nimaaksoy.com) · Nima Aksoy |
| [persian-motion-director](https://github.com/atmirrr/persian-motion-director/blob/main/SKILL.md) | Design motion graphics and kinetic typography for Persian video in Remotion or on the web. | [atmirrr](https://github.com/atmirrr/persian-motion-director) |
| [persian-reel](https://github.com/aradazr/persian-reel/blob/master/SKILL.md) | Turn Persian talking-head footage into vertical HyperFrames videos with speech-synced right-to-left captions. | [aradazr](https://github.com/aradazr/persian-reel) |
| [persian-tts-writing](https://github.com/morpheusadam/persian-tts-writing/blob/main/SKILL.md) | Prepare Persian narration for text-to-speech by resolving ambiguous pronunciations and chunking long passages. | [morpheus<wbr>adam](https://github.com/morpheusadam/persian-tts-writing) |
| [persian-video](https://github.com/Mrmppro/persian-video-skill/blob/main/skills/persian-video/SKILL.md) | Create or edit Persian HyperFrames videos with correctly joined text and speech-synced captions. | [Mrmppro](https://github.com/Mrmppro/persian-video-skill) |
| [persian-word-voice](https://github.com/aligh98/persian-word-voice/blob/main/SKILL.md) | Generate and review Persian vocabulary pronunciation clips with ElevenLabs, including separate readings for homographs. | [aligh98](https://github.com/aligh98/persian-word-voice) |
| [reel-motion-edit](https://github.com/Alirezaaliniya/reel-motion-edit/blob/main/SKILL.md) | Edit vertical Persian videos with GSAP motion graphics and right-to-left text. | [Alireza<wbr>aliniya](https://github.com/Alirezaaliniya/reel-motion-edit) |
| [reel-story](https://github.com/Jenesyx/arta-edit-studio/blob/main/.claude/skills/reel-story/SKILL.md) | Edit full-frame talking-head vertical reels with B-roll cut-aways, depth text behind the speaker, and Persian RTL styling. | [Jenesyx](https://github.com/Jenesyx/arta-edit-studio) |
| [research-explainer](https://github.com/sepi2p/research-explainer-skill/blob/main/skills/research-explainer/SKILL.md) | Turn research into Persian or English explainer videos and slides with source-checked claims and right-to-left text support. | [sepi2p](https://github.com/sepi2p/research-explainer-skill) |
| [revayat-comic](https://github.com/KiaroSama/Revayat-Comic-Skill/blob/main/skills/revayat-comic/SKILL.md) | Translate comics into Persian and typeset the speech balloons while preserving the original panels. | [KiaroSama](https://github.com/KiaroSama/Revayat-Comic-Skill) |
| [revayat-subtitle](https://github.com/KiaroSama/Revayat-Subtitle-Skill/blob/main/skills/revayat-subtitle/SKILL.md) | Translate and edit Persian anime subtitles in ASS or SRT, with FFmpeg and libass for previewing rendered cues. `v3.2.0` | [KiaroSama](https://github.com/KiaroSama/Revayat-Subtitle-Skill) |
| [revayat-subtitle-sync](https://github.com/KiaroSama/Revayat-Subtitle-Skill/blob/main/skills/revayat-subtitle-sync/SKILL.md) | Retime Persian SRT and ASS subtitles with `subsync`, using FFmpeg for video inputs. | [KiaroSama](https://github.com/KiaroSama/Revayat-Subtitle-Skill) |
| [softnexa-video](https://github.com/EzatTabish/softnexa-motion-studio/blob/main/skills/softnexa-video/SKILL.md) | Create videos in the Softnexa Remotion studio with Dari narration, captions, and right-to-left typography. | [EzatTabish](https://github.com/EzatTabish/softnexa-motion-studio) |
| [transcript-polisher](https://github.com/hosseinmirzapur/persian-stt-pipeline/blob/main/.agents/transcript-polisher/SKILL.md) | Clean up Persian speech-to-text output and turn it into a readable, right-to-left HTML article. `v1.0.0` | [hossein<wbr>mirzapur](https://github.com/hosseinmirzapur/persian-stt-pipeline) |
| [tts-director](https://github.com/aligh98/tts-director/blob/main/SKILL.md) | Prepare Persian scripts for text-to-speech by refining spoken phrasing, timing, pauses, and emphasis. | [aligh98](https://github.com/aligh98/tts-director) |
| [tube-farsi](https://github.com/morpheusadam/claude-code-skills/blob/main/skills/tube-farsi/SKILL.md) | Plan Persian YouTube explainers with spoken scripts, titles, thumbnails, and right-to-left video assets. | [morpheus<wbr>adam](https://github.com/morpheusadam/claude-code-skills) |
| [whisperx](https://github.com/ThePlasmak/whisperx/blob/main/SKILL.md) | Transcribe Persian speech with WhisperX word alignment and export timestamped SRT or VTT subtitles. `v1.0.0` | [ThePlasmak](https://github.com/ThePlasmak/whisperx) · Sarah Mak |
| [yt-audit](https://github.com/mounesi/youtube-skills-farsi/blob/main/skills/yt-audit/SKILL.md) | Audit Persian YouTube channels and video performance metrics to diagnose packaging, retention, and audience drop-offs. | [mounesi](https://github.com/mounesi/youtube-skills-farsi) |
| [yt-chapters](https://github.com/mounesi/youtube-skills-farsi/blob/main/skills/yt-chapters/SKILL.md) | Turn timed Persian subtitles into YouTube chapters and validate timestamps with the bundled Python script. | [mounesi](https://github.com/mounesi/youtube-skills-farsi) |
| [yt-plan](https://github.com/mounesi/youtube-skills-farsi/blob/main/skills/yt-plan/SKILL.md) | Plan weekly or monthly YouTube and Instagram schedules for Persian-speaking audiences. | [mounesi](https://github.com/mounesi/youtube-skills-farsi) |
| [yt-script](https://github.com/mounesi/youtube-skills-farsi/blob/main/skills/yt-script/SKILL.md) | Develop spoken Persian video scripts with scored hooks, timed beats, and on-screen cues. | [mounesi](https://github.com/mounesi/youtube-skills-farsi) |
| [yt-seo](https://github.com/mounesi/youtube-skills-farsi/blob/main/skills/yt-seo/SKILL.md) | Write Persian or English YouTube descriptions, tags, and hashtags and validate formatting limits with `seo.py`. | [mounesi](https://github.com/mounesi/youtube-skills-farsi) |
| [yt-subtitle](https://github.com/mounesi/youtube-skills-farsi/blob/main/skills/yt-subtitle/SKILL.md) | Review Persian SRT and VTT subtitles for missing half-spaces, overlapping cues, and excessive reading speed. | [mounesi](https://github.com/mounesi/youtube-skills-farsi) |

[↑ Back to contents](#browse-by-category)

<a name="iranian-services"></a>

### Iranian services and discovery

Look up jobs, travel, prices and public data. For code that connects to a service, see [Iranian APIs and integrations](#iranian-apis-and-integrations).

Some Iran MCP servers may need an Iranian IP address. If you use a proxy, choose one you trust with your requests.

| Skill | What it does | Publisher |
| --- | --- | --- |
| [algotik-tse](https://github.com/miladaghdak/algotik-tse-skill/blob/main/SKILL.md) | Retrieve Iranian exchange, commodity, and currency data with the `algotik-tse` Python package. `v1.0.0` | [miladaghdak](https://github.com/miladaghdak/algotik-tse-skill) |
| [alibaba-ir](https://github.com/sepehr071/iran-mcp/blob/main/plugins/alibaba-ir/skills/alibaba-ir/SKILL.md) | Look up Iranian flights, train and bus routes, and stays through the read-only Alibaba.ir MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [amar](https://github.com/sepehr071/iran-mcp/blob/main/plugins/amar/skills/amar/SKILL.md) | Find census, inflation and employment data through the read-only Statistical Centre of Iran MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [aparat](https://github.com/sepehr071/iran-mcp/blob/main/plugins/aparat/skills/aparat/SKILL.md) | Search videos, channels, and comments through the read-only Aparat MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [asalbanoo](https://github.com/sepehr071/iran-mcp/blob/main/plugins/asalbanoo/skills/asalbanoo/SKILL.md) | Compare sizes, prices and discounts on hair and skin care products through the read-only Asal Banoo MCP server. [Installs](https://www.skills.sh/sepehr071/iran-mcp/asalbanoo) | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [balad](https://github.com/sepehr071/iran-mcp/blob/main/plugins/balad/skills/balad/SKILL.md) | Find Iranian places, Persian addresses, and driving routes through the read-only Balad MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [basalam](https://github.com/sepehr071/iran-mcp/blob/main/plugins/basalam/skills/basalam/SKILL.md) | Search Basalam marketplace products, cheapest vendor offers, and reviews through the unofficial read-only MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [cbi](https://github.com/sepehr071/iran-mcp/blob/main/plugins/cbi/skills/cbi/SKILL.md) | Look up Central Bank of Iran official exchange rates, inflation statistics, and policy rates through the read-only CBI MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [cinematicket](https://github.com/sepehr071/iran-mcp/blob/main/plugins/cinematicket/skills/cinematicket/SKILL.md) | Find Iranian cinema showtimes, films, ticket prices, and theatre listings through the read-only Cinematicket MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [codal](https://github.com/amirziveh/codal-skill/blob/master/SKILL.md) | Search Iranian corporate disclosures for financial statements and auditor reports through Codal. `v1.10.0` | [amirziveh](https://github.com/amirziveh/codal-skill) · Hermes Agent |
| [digikala](https://github.com/sepehr071/iran-mcp/blob/main/plugins/digikala/skills/digikala/SKILL.md) | Search Digikala listings, compare seller prices, and read price histories and reviews through its read-only MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [divar](https://github.com/sepehr071/iran-mcp/blob/main/plugins/divar/skills/divar/SKILL.md) | Search Iranian real estate, vehicle, and other classified listings through the read-only Divar MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [doctoreto](https://github.com/sepehr071/iran-mcp/blob/main/plugins/doctoreto/skills/doctoreto/SKILL.md) | Search Iranian doctors, visit fees, clinic appointments, and labs through the unofficial read-only Doctoreto MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [emalls-ir](https://github.com/sepehr071/iran-mcp/blob/main/plugins/emalls-ir/skills/emalls-ir/SKILL.md) | Compare offers from Iranian shops and check a product’s price history through the read-only Emalls MCP server. [Installs](https://www.skills.sh/sepehr071/iran-mcp/emalls-ir) | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [exiryab](https://github.com/sepehr071/iran-mcp/blob/main/plugins/exiryab/skills/exiryab/SKILL.md) | Find doctors in Iran by name, city or specialty and check clinic hours. The read-only exiryab-mcp server sends searches to ExirYab. The plugin uses the PolyForm Noncommercial license. [Installs](https://www.skills.sh/sepehr071/iran-mcp/exiryab) | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [flytoday](https://github.com/sepehr071/iran-mcp/blob/main/plugins/flytoday/skills/flytoday/SKILL.md) | Search Iranian and international flights, hotels, trains, and buses through the unofficial read-only Flytoday MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [iran-apps](https://github.com/sepehr071/iran-mcp/blob/main/plugins/iran-apps/skills/iran-apps/SKILL.md) | Compare Android app versions and ratings on Cafe Bazaar and Myket through the read-only Iran Apps MCP server. Read the [proxy warning](https://www.skills.sh/sepehr071/iran-mcp/iran-apps/security/snyk). [Installs](https://www.skills.sh/sepehr071/iran-mcp/iran-apps) | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [iran-brokers](https://github.com/sepehr071/iran-mcp/blob/main/plugins/iran-brokers/skills/iran-brokers/SKILL.md) | Retrieve Iranian stock, fund, option, bond, and gold market data from Mofid and Agah brokers through the read-only MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [iran-bus](https://github.com/sepehr071/iran-mcp/blob/main/plugins/iran-bus/skills/iran-bus/SKILL.md) | Find intercity buses on Safar724 and compare available seats, terminals and fares in tomans through the read-only Iran Bus MCP server. Read the [proxy warning](https://www.skills.sh/sepehr071/iran-mcp/iran-bus/security/snyk). [Installs](https://www.skills.sh/sepehr071/iran-mcp/iran-bus) | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [iran-cloud-status](https://github.com/sepehr071/iran-mcp/blob/main/plugins/iran-cloud-status/skills/iran-cloud-status/SKILL.md) | Check service incidents, maintenance, and published prices across Iranian cloud providers through MCP. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [iran-crypto](https://github.com/sepehr071/iran-mcp/blob/main/plugins/iran-crypto/skills/iran-crypto/SKILL.md) | Check Toman crypto prices, order books, and trades across Iranian exchanges through the unofficial read-only MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [iran-finance-markets-monitor](https://github.com/ehsanghaffar/skills/blob/main/skills/iran-finance-markets-monitor/SKILL.md) | Collect and summarize provenance-tracked Iranian FX, gold, coin, and crypto market snapshots in Persian from TGJU and local exchanges. `v1.0.1` | [ehsan<wbr>ghaffar](https://github.com/ehsanghaffar/skills) |
| [iran-gold](https://github.com/sepehr071/iran-mcp/blob/main/plugins/iran-gold/skills/iran-gold/SKILL.md) | Compare 18k gold prices across Iranian digital gold platforms through the read-only Iran Gold MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [iran-market-discovery](https://github.com/sajadjanat/iran-market-skills/blob/main/skills/iran-market-discovery/SKILL.md) | Research Iranian product opportunities, local constraints, and demand-validation experiments using sourced market evidence. | [sajadjanat](https://github.com/sajadjanat/iran-market-skills) |
| [iran-news](https://github.com/sepehr071/iran-mcp/blob/main/plugins/iran-news/skills/iran-news/SKILL.md) | Read Persian news RSS feeds from Iranian outlets such as Mehr, Zoomit, and Varzesh3 through the unofficial read-only MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [iran-pharma-stats](https://github.com/ali98afshari-star/iran-pharma-statistics/blob/main/skills/iran-pharma-stats/SKILL.md) | Query Iranian pharmaceutical market sales, prices, ATC groups, and provincial statistics through the `pharma-stats-mcp` server. | [ali98afshari-star](https://github.com/ali98afshari-star/iran-pharma-statistics) |
| [iran-product-benchmark](https://github.com/sajadjanat/iran-market-skills/blob/main/skills/iran-product-benchmark/SKILL.md) | Compare how Iranian apps and websites support a specific task using dated browser or app observations. | [sajadjanat](https://github.com/sajadjanat/iran-market-skills) |
| [iran-quake](https://github.com/sepehr071/iran-mcp/blob/main/plugins/iran-quake/skills/iran-quake/SKILL.md) | Look up recent and historical earthquakes in Iran across IRSC, USGS, and EMSC feeds through the unofficial read-only MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [iran-roads](https://github.com/sepehr071/iran-mcp/blob/main/plugins/iran-roads/skills/iran-roads/SKILL.md) | Check Iranian road closures, traffic restrictions, and road weather bulletins from 141.ir through the read-only MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [iran-tax](https://github.com/sepehr071/iran-mcp/blob/main/plugins/iran-tax/skills/iran-tax/SKILL.md) | Look up Iranian tax goods IDs, VAT rules, activity codes, and property values through the unofficial read-only MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [iran-vod](https://github.com/sepehr071/iran-mcp/blob/main/plugins/iran-vod/skills/iran-vod/SKILL.md) | Check which films, series and episodes are available on Filimo and Namava through the read-only Iran VOD MCP server. [Installs](https://www.skills.sh/sepehr071/iran-mcp/iran-vod) | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [iran-weather](https://github.com/sepehr071/iran-mcp/blob/main/plugins/iran-weather/skills/iran-weather/SKILL.md) | Look up Iranian city forecasts, observations and weather warnings through read-only MCP. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [iranseda](https://github.com/sepehr071/iran-mcp/blob/main/plugins/iranseda/skills/iranseda/SKILL.md) | Look up radio schedules, archived programs and Persian audiobooks through the read-only Iranseda MCP server. Read the [proxy warning](https://www.skills.sh/sepehr071/iran-mcp/iranseda/security/snyk). [Installs](https://www.skills.sh/sepehr071/iran-mcp/iranseda) | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [irantalent](https://github.com/sepehr071/iran-mcp/blob/main/plugins/irantalent/skills/irantalent/SKILL.md) | Search Iranian job listings, company profiles and reviews through the read-only IranTalent MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [jabama](https://github.com/sepehr071/iran-mcp/blob/main/plugins/jabama/skills/jabama/SKILL.md) | Check accommodation prices for specific dates and find group tours or theater seats through the read-only Jabama MCP server. [Installs](https://www.skills.sh/sepehr071/iran-mcp/jabama) | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [jobinja](https://github.com/sepehr071/iran-mcp/blob/main/plugins/jobinja/skills/jobinja/SKILL.md) | Find Iranian job postings and company profiles through the read-only Jobinja MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [jobvision](https://github.com/sepehr071/iran-mcp/blob/main/plugins/jobvision/skills/jobvision/SKILL.md) | Find Iranian job openings, advertised salaries and interview reports through the read-only Jobvision MCP server. [Installs](https://www.skills.sh/sepehr071/iran-mcp/jobvision) | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [khanoumi](https://github.com/sepehr071/iran-mcp/blob/main/plugins/khanoumi/skills/khanoumi/SKILL.md) | Compare cosmetics by shade, price and customer reviews through the read-only Khanoumi MCP server. Read the [proxy warning](https://www.skills.sh/sepehr071/iran-mcp/khanoumi/security/snyk). [Installs](https://www.skills.sh/sepehr071/iran-mcp/khanoumi) | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [masterkala](https://github.com/sepehr071/iran-mcp/blob/main/plugins/masterkala/skills/masterkala/SKILL.md) | Check accessory specifications, stock and shipping options through the read-only MasterKala MCP server. [Installs](https://www.skills.sh/sepehr071/iran-mcp/masterkala) | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [mp-torob-ai](https://github.com/ThePudge/mp-torob-ai/blob/main/mp-torob-ai/SKILL.md) | Review Torob merchant listings, price comparisons, and ad reports from the seller dashboard. | [ThePudge](https://github.com/ThePudge/mp-torob-ai) |
| [mrbilit](https://github.com/sepehr071/iran-mcp/blob/main/plugins/mrbilit/skills/mrbilit/SKILL.md) | Search Iranian flight, train, bus, taxi, and hotel schedules and fares through the unofficial read-only MrBilit MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [neshan](https://github.com/sepehr071/iran-mcp/blob/main/plugins/neshan/skills/neshan/SKILL.md) | Look up Iranian places, driving routes, travel times, traffic zones, and air quality on Neshan through the read-only MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [okala](https://github.com/sepehr071/iran-mcp/blob/main/plugins/okala/skills/okala/SKILL.md) | Compare grocery prices at stores that deliver to a location through the Okala MCP server. Full-text search requires SMS login. [Installs](https://www.skills.sh/sepehr071/iran-mcp/okala) | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [otaghak](https://github.com/sepehr071/iran-mcp/blob/main/plugins/otaghak/skills/otaghak/SKILL.md) | Check villa and cabin availability, total stay prices and guest reviews through the read-only Otaghak MCP server. [Installs](https://www.skills.sh/sepehr071/iran-mcp/otaghak) | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [paziresh24](https://github.com/sepehr071/iran-mcp/blob/main/plugins/paziresh24/skills/paziresh24/SKILL.md) | Search Iranian doctors, clinic fees, reviews, and open appointment slots through the unofficial read-only Paziresh24 MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [ponisha](https://github.com/sepehr071/iran-mcp/blob/main/plugins/ponisha/skills/ponisha/SKILL.md) | Browse freelance projects, bids and demand for specific skills through the read-only Ponisha MCP server. [Installs](https://www.skills.sh/sepehr071/iran-mcp/ponisha) | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [qavanin](https://github.com/sepehr071/iran-mcp/blob/main/plugins/qavanin/skills/qavanin/SKILL.md) | Search Iranian laws and regulations and read full legal texts and status on qavanin.ir through the unofficial read-only MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [quera](https://github.com/sepehr071/iran-mcp/blob/main/plugins/quera/skills/quera/SKILL.md) | Find Iranian tech jobs, programming contests and courses through the read-only Quera MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [raja](https://github.com/sepehr071/iran-mcp/blob/main/plugins/raja/skills/raja/SKILL.md) | Look up Iranian train schedules, fares and available seats through the read-only Raja MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [rasmio](https://github.com/sepehr071/iran-mcp/blob/main/plugins/rasmio/skills/rasmio/SKILL.md) | Look up Iranian companies, board members, Official Gazette notices, and brands through the read-only Rasmio MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [rrk](https://github.com/sepehr071/iran-mcp/blob/main/plugins/rrk/skills/rrk/SKILL.md) | Search laws, court rulings, and notices in the Official Gazette of Iran (rrk.ir) through the read-only MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [sheypoor](https://github.com/sepehr071/iran-mcp/blob/main/plugins/sheypoor/skills/sheypoor/SKILL.md) | Search Sheypoor classified listings, ad details, and price summaries across Iran through the read-only MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [shopino](https://github.com/sepehr071/iran-mcp/blob/main/plugins/shopino/skills/shopino/SKILL.md) | Compare clothing prices, sizes and stock across Iranian retailers through the read-only Shopino MCP server. [Installs](https://www.skills.sh/sepehr071/iran-mcp/shopino) | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [snapp](https://github.com/sepehr071/iran-mcp/blob/main/plugins/snapp/skills/snapp/SKILL.md) | Search Snappfood and SnappMarket menus, groceries, prices, and deals through the unofficial read-only MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [snappshop](https://github.com/sepehr071/iran-mcp/blob/main/plugins/snappshop/skills/snappshop/SKILL.md) | Search Snapp! Shop categories, seller offers in Toman, and product reviews through the read-only MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [tapsifood](https://github.com/sepehr071/iran-mcp/blob/main/plugins/tapsifood/skills/tapsifood/SKILL.md) | Find nearby restaurants, menus and discounted dishes through the read-only Tapsi Food MCP server. [Installs](https://www.skills.sh/sepehr071/iran-mcp/tapsifood) | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [technolife](https://github.com/sepehr071/iran-mcp/blob/main/plugins/technolife/skills/technolife/SKILL.md) | Compare electronics sellers, warranties and cash or installment prices through the read-only Technolife MCP server. [Installs](https://www.skills.sh/sepehr071/iran-mcp/technolife) | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [tehran-stocks-analysis](https://github.com/ghodsizadeh/tehran-stocks/blob/master/skills/tehran-stocks-analysis/SKILL.md) | Analyze Tehran Stock Exchange equities, ETFs, order books, real money flow, and Jalali series with `tehran-stocks` CLI, Python, or MCP. `v3.0.0` | [ghodsizadeh](https://github.com/ghodsizadeh/tehran-stocks) |
| [tgju](https://github.com/sepehr071/iran-mcp/blob/main/plugins/tgju/skills/tgju/SKILL.md) | Look up live and historical Iranian gold, coin, currency, and crypto rates from TGJU through the unofficial read-only MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [time-ir](https://github.com/sepehr071/iran-mcp/blob/main/plugins/time-ir/skills/time-ir/SKILL.md) | Look up Iranian holidays and convert dates across the Jalali, Gregorian, and Hijri calendars through Time.ir MCP. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [torob](https://github.com/sepehr071/iran-mcp/blob/main/plugins/torob/skills/torob/SKILL.md) | Compare Iranian shop prices and price histories through the read-only Torob MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [tsetmc](https://github.com/sepehr071/iran-mcp/blob/main/plugins/tsetmc/skills/tsetmc/SKILL.md) | Retrieve Tehran Stock Exchange quotes, order books, indices, and history through the unofficial read-only TSETMC MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [varzesh3](https://github.com/sepehr071/iran-mcp/blob/main/plugins/varzesh3/skills/varzesh3/SKILL.md) | Follow Iranian sports scores, league tables, fixtures, and news from Varzesh3 through the read-only MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [zoomit](https://github.com/sepehr071/iran-mcp/blob/main/plugins/zoomit/skills/zoomit/SKILL.md) | Compare tech specifications, Iranian shop prices in Toman, and price history in Zoomit through the read-only MCP server. | [sepehr071](https://github.com/sepehr071/iran-mcp) |

[↑ Back to contents](#browse-by-category)

### Iranian APIs and integrations

Connect applications to Iranian payment, cloud, mapping and messaging services. Check account and credential requirements before use.

| Skill | What it does | Publisher |
| --- | --- | --- |
| [arvancloud-api](https://github.com/erfnzdeh/arvancloud-agent-skill/blob/main/skills/arvancloud-api/SKILL.md) | Manage ArvanCloud resources such as CDN and DNS records and object storage with the appropriate service credentials. | [erfnzdeh](https://github.com/erfnzdeh/arvancloud-agent-skill) |
| [bale](https://github.com/sepehr071/iran-mcp/blob/main/plugins/bale/skills/bale/SKILL.md) | Run a local Bale messenger bot for reading and sending messages and files through `bale-mcp` using a bot token. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [digikala](https://github.com/ehsanghaffar/skills/blob/main/skills/digikala/SKILL.md) | Automate Digikala Marketplace seller operations via the live seller Open API using a Digikala seller token and confirmation prompts. `v0.2.0` | [ehsan<wbr>ghaffar](https://github.com/ehsanghaffar/skills) |
| [farsirouter-api](https://github.com/farsirouter-ai/farsirouter-skills/blob/main/skills/farsirouter-api/SKILL.md) | Connect apps to the FarsiRouter model gateway with OpenAI- or Anthropic-compatible clients and a provider API key. | [farsirouter-ai](https://github.com/farsirouter-ai/farsirouter-skills) |
| [farsirouter-migrate](https://github.com/farsirouter-ai/farsirouter-skills/blob/main/skills/farsirouter-migrate/SKILL.md) | Migrate OpenAI, Anthropic, or OpenRouter codebases and model identifiers to FarsiRouter using a provider API key. | [farsirouter-ai](https://github.com/farsirouter-ai/farsirouter-skills) |
| [farsirouter-setup](https://github.com/farsirouter-ai/farsirouter-skills/blob/main/skills/farsirouter-setup/SKILL.md) | Connect coding agents to FarsiRouter using a provider account and API key. | [farsirouter-ai](https://github.com/farsirouter-ai/farsirouter-skills) |
| [gisoo](https://github.com/netarz/gisoo-skills/blob/main/skills/gisoo/SKILL.md) | Connect to Gisoo's text, image, audio, and embedding APIs using a Gisoo API key. | [netarz](https://github.com/netarz/gisoo-skills) |
| [hermes-bale-messenger](https://github.com/mah92/hermes-persian-skills/blob/main/hermes-bale-messenger/SKILL.md) | Connect Hermes Gateway to the Bale messenger with the platform plugin and a bot token. `v1.5.0` | [mah92](https://github.com/mah92/hermes-persian-skills) · <span dir="rtl">علی محمودی</span> |
| [hermes-soroush-messenger](https://github.com/mah92/hermes-persian-skills/blob/main/hermes-soroush-messenger/SKILL.md) | Connect Hermes Gateway to the Soroush Plus messenger through its official Bot API using a bot token. `v1.2.0` | [mah92](https://github.com/mah92/hermes-persian-skills) · <span dir="rtl">علی محمودی</span> |
| [iranian-payment-gateways](https://github.com/phantomf4321/Iranian-payment-gateways-skill/blob/master/.agents/skills/iranian-payment-gateways/SKILL.md) | Integrate and audit ZarinPal payments in Django with server-side verification and callback handling. | [phantom<wbr>f4321](https://github.com/phantomf4321/Iranian-payment-gateways-skill) |
| [moadian-invoice](https://github.com/googool2/moadian-invoice/blob/main/skills/moadian-invoice/SKILL.md) | Build or inspect Moadian electronic invoice JSON and look up rejection codes with offline tools. | [googool2](https://github.com/googool2/moadian-invoice) |
| [moadian-send](https://github.com/googool2/moadian-invoice/blob/main/skills/moadian-send/SKILL.md) | Submit and inquire Iranian Moadian electronic invoices with `moadian-full`, a memory ID, signing certificate, and two-step approval. | [googool2](https://github.com/googool2/moadian-invoice) |
| [neshan-maps](https://github.com/MiladJoodi/FarsiUI/blob/main/apps/v4/content/skills/neshan-maps/SKILL.md) | Add Neshan maps, place search, geocoding, or routing to a product using a Neshan API key. | [MiladJoodi](https://github.com/MiladJoodi/FarsiUI) |
| [notifications-iran](https://github.com/MohamadMehdiDabestani/PManager/blob/main/.agent/skills/notifications-iran/SKILL.md) | Build notification delivery and fallback channels for PManager using Iranian SMS providers, Bale and Eitaa. | [Mohamad<wbr>Mehdi<wbr>Dabestani](https://github.com/MohamadMehdiDabestani/PManager) |
| [parspack-s3-upload](https://github.com/MiladJoodi/FarsiUI/blob/main/apps/v4/content/skills/parspack-s3-upload/SKILL.md) | Upload images from Next.js to ParsPack's S3-compatible storage using service credentials and signed URLs. | [MiladJoodi](https://github.com/MiladJoodi/FarsiUI) |
| [payping](https://github.com/sepehr071/iran-mcp/blob/main/plugins/payping/skills/payping/SKILL.md) | Manage PayPing merchant balances, transactions, invoices, and payment links through `payping-mcp` using a PayPing token. | [sepehr071](https://github.com/sepehr071/iran-mcp) |
| [tehran-stocks-setup](https://github.com/ghodsizadeh/tehran-stocks/blob/master/skills/tehran-stocks-setup/SKILL.md) | Install and configure the `tehran-stocks` CLI, Python package, MCP server, and optional local SQLite, DuckDB, or PostgreSQL stores. `v3.0.0` | [ghodsizadeh](https://github.com/ghodsizadeh/tehran-stocks) |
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
