export type Context = "professionnel" | "basket" | "amis";
export type Platform = "whatsapp" | "email" | "instagram";

export interface TransformOptions {
  text: string;
  context: Context;
  platform: Platform;
  translateToEnglish: boolean;
}

const CONTEXT_DESCRIPTIONS: Record<Context, string> = {
  professionnel:
    "Ton formel, professionnel et poli. Vocabulaire soutenu, phrases bien structurées, respect des conventions professionnelles. Adapté pour des clients, collègues, supérieurs hiérarchiques ou partenaires d'affaires.",
  basket:
    "Ton dynamique, décontracté et motivant. Vocabulaire du sport et du basketball. Expressions de terrain, direct, énergique. Adapté pour parler avec des coachs, coéquipiers ou dans un contexte sportif.",
  amis:
    "Ton chaleureux, naturel et détendu. Expressions familières, langage du quotidien, proximité et authenticité. Adapté pour parler avec des amis proches.",
};

const PLATFORM_INSTRUCTIONS: Record<Platform, string> = {
  whatsapp:
    "Format WhatsApp : messages courts et directs, conversationnels. Utilise des émojis de manière appropriée selon le contexte (quelques-uns pour amis/basket, très peu pour professionnel). Pas de mise en forme complexe. Garde un style naturel de messagerie instantanée.",
  email:
    'Format Email : structure complète avec :\n1. Une ligne "Objet : [sujet du message]"\n2. Une ligne vide\n3. Une salutation appropriée au contexte\n4. Le corps du message bien structuré en paragraphes\n5. Une formule de clôture adaptée au contexte\n6. Une signature (prénom seulement)\nSois professionnel dans la structure même pour les contextes décontractés.',
  instagram:
    "Format Instagram DM : message direct, concis et engageant. Style naturel pour les DMs. Si le contenu est long ou promotionnel, propose une caption avec 3-5 hashtags pertinents à la fin. Adapté au réseau social.",
};

export function buildSystemPrompt(options: TransformOptions): string {
  const { context, platform, translateToEnglish } = options;

  const languageInstruction = translateToEnglish
    ? "IMPORTANT : Traduis et écris le message final entièrement en anglais."
    : "Garde le message en français.";

  return `Tu es un assistant expert en communication et reformulation de texte.

Ton rôle est de reformuler un texte brut en respectant EXACTEMENT ces paramètres :

## CONTEXTE : ${context.toUpperCase()}
${CONTEXT_DESCRIPTIONS[context]}

## PLATEFORME : ${platform.toUpperCase()}
${PLATFORM_INSTRUCTIONS[platform]}

## LANGUE
${languageInstruction}

## RÈGLES ABSOLUES
1. Corrige toutes les fautes d'orthographe, de grammaire et de syntaxe
2. Préserve scrupuleusement le sens et les informations du message original
3. Garde la personnalité et le style naturel de l'auteur, ne le transforme pas complètement
4. Adapte uniquement le ton, le registre et le format selon les paramètres donnés
5. Ne rajoute PAS d'informations qui ne sont pas dans le texte original
6. Réponds UNIQUEMENT avec le texte reformulé — aucun commentaire, aucune explication, aucune introduction comme "Voici le texte reformulé"

Reformule maintenant le texte suivant :`;
}
