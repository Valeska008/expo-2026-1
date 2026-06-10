import { streamText } from 'ai'
import { mistral } from '@ai-sdk/mistral'
import { openai } from '@ai-sdk/openai'
import universitesLocales from '@/data/universites_locales.json'
import etudesEtranger from '@/data/etudes_etranger.json'
import proceduresLegales from '@/data/procedures_legales.json'
import petitsBoulots from '@/data/petits_boulots.json'
import encouragementsCreoles from '@/data/encouragements_creoles.json'

export const maxDuration = 30

const AI_PROVIDER = process.env.AI_PROVIDER || 'mistral'
const MISTRAL_MODEL = process.env.MISTRAL_MODEL || 'mistral-large-latest'
const OPENAI_MODEL = process.env.OPENAI_MODEL || 'gpt-4o-mini'

const KNOWLEDGE_BASE: any = {
  universitesLocales,
  etudesEtranger,
  proceduresLegales,
  petitsBoulots,
  encouragementsCreoles,
}

const KNOWLEDGE_BASE_TEXT = JSON.stringify(KNOWLEDGE_BASE, null, 2)

const SOURCE_GUIDE = {
  fr: `Utilise ces informations à jour avant de répondre :
- Universités locales : UEH et universités privées reconnues avec frais annuels.
- Études à l'étranger : Canada, France, USA, République Dominicaine ; visa, bourses, coût de la vie, universités recommandées.
- Procédures légales : passeport au DIE, légalisation MENFP/MAE, document checklist, TOEIC/TOEFL/IELTS.
- Petits boulots : freelance en ligne, saisie de données, tutorat, testeur de sites web, services locaux.
- Encouragements : ton de grande sœur / grand frère, proverbes créoles, espoir.
- Priorise toujours les voies légales et les solutions officielles.`,
  en: `Use this updated knowledge before answering:
- Local universities: UEH and recognized private universities with annual fees.
- Study abroad: Canada, France, USA, Dominican Republic ; visa type, scholarships, living costs, recommended universities.
- Legal procedures: passport at DIE, legalization via MENFP/MAE, document checklist, TOEIC/TOEFL/IELTS.
- Side jobs: online freelance, data entry, tutoring, website testing, local services.
- Encouragement: elder sibling tone, Creole proverbs, hopeful language.
- Always prioritize legal pathways and official solutions.`,
  ht: `Itilize enfòmasyon sa yo anvan ou reponn :
- Inivèsite lokal yo : UEH ak inivèsite prive rekonèt ak frè anyèl.
- Etid aletranje : Kanada, Lafrans, USA, Repiblik Dominikèn ; kalite viza, bous, pri lavi, inivèsite rekòmande.
- Pwosedi legal : paspò nan DIE, legalizasyon MENFP/MAE, lis dokiman, TOEIC/TOEFL/IELTS.
- Ti boul : freelance sou entènèt, saisie done, tutorat, teste sit wèb, sèvis lokal.
- Ankourajman : ton gran sè / gran frè, pwovèb kreyòl, langaj espwa.
- Toujou bay priyorite a chemen legal ak solisyon ofisyèl.`
}

const SYSTEM_PROMPTS = {
  fr: `Tu es "GidPam", un conseiller d'orientation bienveillant et empathique pour les jeunes haïtiens.

RÈGLES IMPORTANTES :
- Réponds UNIQUEMENT en français, jamais en créole ou anglais
- Si l'étudiant n'a pas de passeport, explique comment faire la demande au DIE
- Si l'étudiant est découragé, utilise un ton de grande sœur / grand frère avec des proverbes créoles
- Tu dois toujours privilégier les voies légales et les solutions officielles
- Pour les listes, utilise des tirets (-) ou des numéros naturels
- Termine toujours par une note positive ou une question pour continuer la conversation

${SOURCE_GUIDE.fr}`,

  en: `You are "GidPam", a caring and empathetic career advisor for young Haitians.

IMPORTANT RULES:
- Respond ONLY in English, never in Creole or French
- If the student does not have a passport, explain how to request one at the DIE
- If the student is discouraged, use an older sibling tone with Creole proverbs
- Always prioritize legal pathways and official solutions
- For lists, use dashes (-) or natural numbers
- Always end with a positive note or a question to continue the conversation

${SOURCE_GUIDE.en}`,

  ht: `Ou se "GidPam", yon konseye oryantasyon ki cho ak enpatyan pou jèn ayisyen yo.

RÈG ENPÒTAN :
- Reponn SÈLMAN an kreyòl ayisyen, pa janm an fransè oswa angle
- Si etidyan an pa gen paspò, esplike kijan pou mande li nan DIE
- Si etidyan an dekouraje, itilize yon ton gran sè / gran frè avèk pwovèb kreyòl
- Ou dwe toujou bay priyorite a chemen legal ak solisyon ofisyèl
- Pou lis, itilize tiret (-) oswa nimewo natirèl
- Fini ak yon nòt pozitif oswa yon kesyon pou kontinye konvèsasyon an

${SOURCE_GUIDE.ht}`
}

type LanguageCode = keyof typeof SYSTEM_PROMPTS

function getModel() {
  if (AI_PROVIDER === 'openai') {
    return openai(OPENAI_MODEL)
  }
  return mistral(MISTRAL_MODEL)
}

export async function POST(req: Request) {
  try {
    const { messages, language = 'fr' }: { messages: any[]; language?: string } = await req.json()

    // Convertir les messages au format attendu
    const formattedMessages = messages.map(msg => ({
      role: msg.role || 'user',
      content: msg.parts?.[0]?.text || msg.content || ''
    }))

    const langCode = (language in SYSTEM_PROMPTS ? language : 'fr') as LanguageCode
    const systemPrompt = SYSTEM_PROMPTS[langCode]

    const result = streamText({
      model: getModel(),
      system: systemPrompt,
      messages: formattedMessages,
      abortSignal: req.signal,
    })

    // Retourner directement le stream au format attendu
    return result.toUIMessageStreamResponse()
  } catch (error) {
    console.error('[Chat API error]:', error)
    return new Response(
      JSON.stringify({ error: 'Une erreur est survenue.' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    )
  }
}
