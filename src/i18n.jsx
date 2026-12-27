// Idiomas da Blipen UI: um idioma por página, lido na hora do uso.
// Chaves "aui.*" são os textos das peças. Cada produto acrescenta os dele, com a sua própria chave, por addMessages.
// @fim-da-cabeca
import { createContext, useContext, useSyncExternalStore } from "react";

const MESSAGES = {
  "pt-BR": {
    "aui.optional": "Opcional",
    "aui.clear": "Limpar",
    "aui.showPassword": "Mostrar senha",
    "aui.hidePassword": "Ocultar senha",
    "aui.copy": "Copiar",
    "aui.copied": "Copiado",
    "aui.copyCode": "Copiar código",
    "aui.code": "Código",
    "aui.codeRegion": "{label}, código",
    "aui.close": "Fechar",
    "aui.confirm": "Confirmar",
    "aui.cancel": "Cancelar",
    "aui.nothingHere": "Nada por aqui ainda",
    "aui.loading": "Carregando",
    "aui.choose": "Escolha…",
    "aui.breadcrumb": "Caminho",
    "aui.showMoreCrumbs": { one: "Mostrar mais {count} nível", other: "Mostrar mais {count} níveis" },
    "aui.moreCrumbs": "Mais níveis",
    "aui.notifications": "Notificações",
    "aui.dismiss": "Dispensar: {title}",
    "aui.increase": "Aumentar",
    "aui.decrease": "Diminuir",
    "aui.otp.error": "Esse código não funcionou. Tente de novo.",
    "aui.otp.errorShort": "Esse código não funcionou",
    "aui.otp.verified": "Verificado",
    "aui.otp.label": "Código de verificação",
    "aui.otp.verifying": "Verificando o código",
    "aui.otp.canResend": "Você já pode reenviar o código",
    "aui.otp.newCode": "Um novo código está a caminho",
    "aui.otp.digits": { one: "{count} dígito", other: "{count} dígitos" },
    "aui.otp.characters": { one: "{count} caractere", other: "{count} caracteres" },
    "aui.otp.didntGet": "Não recebeu o código?",
    "aui.otp.resendIn": "Reenviar em",
    "aui.otp.resend": "Reenviar código",
    "aui.gettingStarted": "Primeiros passos",
    "aui.progressDone": "{count} de {total} concluídos",
    "aui.tag.add": "Adicionar…",
    "aui.tag.addMore": "Adicionar mais…",
    "aui.tag.upTo": "No máximo {max} de cada vez.",
    "aui.tag.added": "Adicionado: {tag}",
    "aui.tag.addedMany": "{count} adicionados",
    "aui.tag.removed": "Removido: {tag}",
    "aui.tag.remove": "Remover: {tag}",
    "aui.lessRoom": "Menos espaço",
    "aui.moreRoom": "Mais espaço",
    "aui.empty": "Vazio",
    "aui.avatar.more": "mais {count}",
    "aui.avatar.online": "online",
    "aui.avatar.away": "ausente",
    "aui.avatar.busy": "ocupado",
    "aui.noValue": "sem valor",
    "aui.trend.empty": "Ainda não há valores",
    "aui.trend.current": "Atual",
    "aui.trend.previous": "Anterior",
    "aui.change.up": "subiu {amount}",
    "aui.change.down": "caiu {amount}",
    "aui.change.same": "sem mudança",
  },
  en: {
    "aui.optional": "Optional",
    "aui.clear": "Clear",
    "aui.showPassword": "Show password",
    "aui.hidePassword": "Hide password",
    "aui.copy": "Copy",
    "aui.copied": "Copied",
    "aui.copyCode": "Copy code",
    "aui.code": "Code",
    "aui.codeRegion": "{label}, code",
    "aui.close": "Close",
    "aui.confirm": "Confirm",
    "aui.cancel": "Cancel",
    "aui.nothingHere": "Nothing here yet",
    "aui.loading": "Loading",
    "aui.choose": "Choose…",
    "aui.breadcrumb": "Breadcrumb",
    "aui.showMoreCrumbs": { one: "Show {count} more crumb", other: "Show {count} more crumbs" },
    "aui.moreCrumbs": "More crumbs",
    "aui.notifications": "Notifications",
    "aui.dismiss": "Dismiss: {title}",
    "aui.increase": "Increase",
    "aui.decrease": "Decrease",
    "aui.otp.error": "That code didn't work. Try again.",
    "aui.otp.errorShort": "That code didn't work",
    "aui.otp.verified": "Verified",
    "aui.otp.label": "Verification code",
    "aui.otp.verifying": "Verifying code",
    "aui.otp.canResend": "You can resend the code now",
    "aui.otp.newCode": "A new code is on its way",
    "aui.otp.digits": { one: "{count} digit", other: "{count} digits" },
    "aui.otp.characters": { one: "{count} character", other: "{count} characters" },
    "aui.otp.didntGet": "Didn't get a code?",
    "aui.otp.resendIn": "Resend in",
    "aui.otp.resend": "Resend code",
    "aui.gettingStarted": "Getting started",
    "aui.progressDone": "{count} of {total} done",
    "aui.tag.add": "Add…",
    "aui.tag.addMore": "Add more…",
    "aui.tag.upTo": "Up to {max} at a time.",
    "aui.tag.added": "Added: {tag}",
    "aui.tag.addedMany": "{count} added",
    "aui.tag.removed": "Removed: {tag}",
    "aui.tag.remove": "Remove: {tag}",
    "aui.lessRoom": "Less room",
    "aui.moreRoom": "More room",
    "aui.empty": "Empty",
    "aui.avatar.more": "{count} more",
    "aui.avatar.online": "online",
    "aui.avatar.away": "away",
    "aui.avatar.busy": "busy",
    "aui.noValue": "no value",
    "aui.trend.empty": "No values yet",
    "aui.trend.current": "Current",
    "aui.trend.previous": "Previous",
    "aui.change.up": "up {amount}",
    "aui.change.down": "down {amount}",
    "aui.change.same": "no change",
  },
  es: {
    "aui.optional": "Opcional",
    "aui.clear": "Borrar",
    "aui.showPassword": "Mostrar contraseña",
    "aui.hidePassword": "Ocultar contraseña",
    "aui.copy": "Copiar",
    "aui.copied": "Copiado",
    "aui.copyCode": "Copiar código",
    "aui.code": "Código",
    "aui.codeRegion": "{label}, código",
    "aui.close": "Cerrar",
    "aui.confirm": "Confirmar",
    "aui.cancel": "Cancelar",
    "aui.nothingHere": "Todavía no hay nada aquí",
    "aui.loading": "Cargando",
    "aui.choose": "Elige…",
    "aui.breadcrumb": "Ruta",
    "aui.showMoreCrumbs": { one: "Mostrar {count} nivel más", other: "Mostrar {count} niveles más" },
    "aui.moreCrumbs": "Más niveles",
    "aui.notifications": "Notificaciones",
    "aui.dismiss": "Descartar: {title}",
    "aui.increase": "Aumentar",
    "aui.decrease": "Disminuir",
    "aui.otp.error": "Ese código no funcionó. Inténtalo de nuevo.",
    "aui.otp.errorShort": "Ese código no funcionó",
    "aui.otp.verified": "Verificado",
    "aui.otp.label": "Código de verificación",
    "aui.otp.verifying": "Verificando el código",
    "aui.otp.canResend": "Ya puedes reenviar el código",
    "aui.otp.newCode": "Un código nuevo está en camino",
    "aui.otp.digits": { one: "{count} dígito", other: "{count} dígitos" },
    "aui.otp.characters": { one: "{count} carácter", other: "{count} caracteres" },
    "aui.otp.didntGet": "¿No recibiste el código?",
    "aui.otp.resendIn": "Reenviar en",
    "aui.otp.resend": "Reenviar código",
    "aui.gettingStarted": "Primeros pasos",
    "aui.progressDone": "{count} de {total} completados",
    "aui.tag.add": "Añadir…",
    "aui.tag.addMore": "Añadir más…",
    "aui.tag.upTo": "Hasta {max} a la vez.",
    "aui.tag.added": "Añadido: {tag}",
    "aui.tag.addedMany": "{count} añadidos",
    "aui.tag.removed": "Quitado: {tag}",
    "aui.tag.remove": "Quitar: {tag}",
    "aui.lessRoom": "Menos espacio",
    "aui.moreRoom": "Más espacio",
    "aui.empty": "Vacío",
    "aui.avatar.more": "{count} más",
    "aui.avatar.online": "en línea",
    "aui.avatar.away": "ausente",
    "aui.avatar.busy": "ocupado",
    "aui.noValue": "sin valor",
    "aui.trend.empty": "Todavía no hay valores",
    "aui.trend.current": "Actual",
    "aui.trend.previous": "Anterior",
    "aui.change.up": "subió {amount}",
    "aui.change.down": "bajó {amount}",
    "aui.change.same": "sin cambios",
  },
  fr: {
    "aui.optional": "Facultatif",
    "aui.clear": "Effacer",
    "aui.showPassword": "Afficher le mot de passe",
    "aui.hidePassword": "Masquer le mot de passe",
    "aui.copy": "Copier",
    "aui.copied": "Copié",
    "aui.copyCode": "Copier le code",
    "aui.code": "Code",
    "aui.codeRegion": "{label}, code",
    "aui.close": "Fermer",
    "aui.confirm": "Confirmer",
    "aui.cancel": "Annuler",
    "aui.nothingHere": "Rien ici pour l'instant",
    "aui.loading": "Chargement",
    "aui.choose": "Choisir…",
    "aui.breadcrumb": "Fil d'Ariane",
    "aui.showMoreCrumbs": { one: "Afficher {count} niveau de plus", other: "Afficher {count} niveaux de plus" },
    "aui.moreCrumbs": "Autres niveaux",
    "aui.notifications": "Notifications",
    "aui.dismiss": "Ignorer : {title}",
    "aui.increase": "Augmenter",
    "aui.decrease": "Diminuer",
    "aui.otp.error": "Ce code n'a pas fonctionné. Réessayez.",
    "aui.otp.errorShort": "Ce code n'a pas fonctionné",
    "aui.otp.verified": "Vérifié",
    "aui.otp.label": "Code de vérification",
    "aui.otp.verifying": "Vérification du code",
    "aui.otp.canResend": "Vous pouvez renvoyer le code",
    "aui.otp.newCode": "Un nouveau code est en route",
    "aui.otp.digits": { one: "{count} chiffre", other: "{count} chiffres" },
    "aui.otp.characters": { one: "{count} caractère", other: "{count} caractères" },
    "aui.otp.didntGet": "Vous n'avez pas reçu le code ?",
    "aui.otp.resendIn": "Renvoyer dans",
    "aui.otp.resend": "Renvoyer le code",
    "aui.gettingStarted": "Premiers pas",
    "aui.progressDone": "{count} sur {total} terminés",
    "aui.tag.add": "Ajouter…",
    "aui.tag.addMore": "Ajouter encore…",
    "aui.tag.upTo": "{max} à la fois au maximum.",
    "aui.tag.added": "Ajouté : {tag}",
    "aui.tag.addedMany": "{count} ajoutés",
    "aui.tag.removed": "Retiré : {tag}",
    "aui.tag.remove": "Retirer : {tag}",
    "aui.lessRoom": "Moins de place",
    "aui.moreRoom": "Plus de place",
    "aui.empty": "Vide",
    "aui.avatar.more": "{count} de plus",
    "aui.avatar.online": "en ligne",
    "aui.avatar.away": "absent",
    "aui.avatar.busy": "occupé",
    "aui.noValue": "aucune valeur",
    "aui.trend.empty": "Aucune valeur pour l'instant",
    "aui.trend.current": "Actuel",
    "aui.trend.previous": "Précédent",
    "aui.change.up": "en hausse de {amount}",
    "aui.change.down": "en baisse de {amount}",
    "aui.change.same": "aucun changement",
  },
  de: {
    "aui.optional": "Optional",
    "aui.clear": "Löschen",
    "aui.showPassword": "Passwort anzeigen",
    "aui.hidePassword": "Passwort verbergen",
    "aui.copy": "Kopieren",
    "aui.copied": "Kopiert",
    "aui.copyCode": "Code kopieren",
    "aui.code": "Code",
    "aui.codeRegion": "{label}, Code",
    "aui.close": "Schließen",
    "aui.confirm": "Bestätigen",
    "aui.cancel": "Abbrechen",
    "aui.nothingHere": "Hier ist noch nichts",
    "aui.loading": "Wird geladen",
    "aui.choose": "Auswählen…",
    "aui.breadcrumb": "Pfad",
    "aui.showMoreCrumbs": { one: "{count} weitere Ebene anzeigen", other: "{count} weitere Ebenen anzeigen" },
    "aui.moreCrumbs": "Weitere Ebenen",
    "aui.notifications": "Mitteilungen",
    "aui.dismiss": "Schließen: {title}",
    "aui.increase": "Erhöhen",
    "aui.decrease": "Verringern",
    "aui.otp.error": "Dieser Code hat nicht funktioniert. Versuch es noch einmal.",
    "aui.otp.errorShort": "Dieser Code hat nicht funktioniert",
    "aui.otp.verified": "Bestätigt",
    "aui.otp.label": "Bestätigungscode",
    "aui.otp.verifying": "Code wird geprüft",
    "aui.otp.canResend": "Du kannst den Code jetzt erneut senden",
    "aui.otp.newCode": "Ein neuer Code ist unterwegs",
    "aui.otp.digits": { one: "{count} Ziffer", other: "{count} Ziffern" },
    "aui.otp.characters": { one: "{count} Zeichen", other: "{count} Zeichen" },
    "aui.otp.didntGet": "Keinen Code erhalten?",
    "aui.otp.resendIn": "Erneut senden in",
    "aui.otp.resend": "Code erneut senden",
    "aui.gettingStarted": "Erste Schritte",
    "aui.progressDone": "{count} von {total} erledigt",
    "aui.tag.add": "Hinzufügen…",
    "aui.tag.addMore": "Weitere hinzufügen…",
    "aui.tag.upTo": "Höchstens {max} auf einmal.",
    "aui.tag.added": "Hinzugefügt: {tag}",
    "aui.tag.addedMany": "{count} hinzugefügt",
    "aui.tag.removed": "Entfernt: {tag}",
    "aui.tag.remove": "Entfernen: {tag}",
    "aui.lessRoom": "Weniger Platz",
    "aui.moreRoom": "Mehr Platz",
    "aui.empty": "Leer",
    "aui.avatar.more": "{count} weitere",
    "aui.avatar.online": "online",
    "aui.avatar.away": "abwesend",
    "aui.avatar.busy": "beschäftigt",
    "aui.noValue": "kein Wert",
    "aui.trend.empty": "Noch keine Werte",
    "aui.trend.current": "Aktuell",
    "aui.trend.previous": "Vorher",
    "aui.change.up": "um {amount} gestiegen",
    "aui.change.down": "um {amount} gesunken",
    "aui.change.same": "unverändert",
  },
  it: {
    "aui.optional": "Facoltativo",
    "aui.clear": "Cancella",
    "aui.showPassword": "Mostra password",
    "aui.hidePassword": "Nascondi password",
    "aui.copy": "Copia",
    "aui.copied": "Copiato",
    "aui.copyCode": "Copia codice",
    "aui.code": "Codice",
    "aui.codeRegion": "{label}, codice",
    "aui.close": "Chiudi",
    "aui.confirm": "Conferma",
    "aui.cancel": "Annulla",
    "aui.nothingHere": "Qui non c'è ancora niente",
    "aui.loading": "Caricamento",
    "aui.choose": "Scegli…",
    "aui.breadcrumb": "Percorso",
    "aui.showMoreCrumbs": { one: "Mostra {count} altro livello", other: "Mostra altri {count} livelli" },
    "aui.moreCrumbs": "Altri livelli",
    "aui.notifications": "Notifiche",
    "aui.dismiss": "Ignora: {title}",
    "aui.increase": "Aumenta",
    "aui.decrease": "Diminuisci",
    "aui.otp.error": "Il codice non ha funzionato. Riprova.",
    "aui.otp.errorShort": "Il codice non ha funzionato",
    "aui.otp.verified": "Verificato",
    "aui.otp.label": "Codice di verifica",
    "aui.otp.verifying": "Verifica del codice in corso",
    "aui.otp.canResend": "Ora puoi inviare di nuovo il codice",
    "aui.otp.newCode": "Un nuovo codice è in arrivo",
    "aui.otp.digits": { one: "{count} cifra", other: "{count} cifre" },
    "aui.otp.characters": { one: "{count} carattere", other: "{count} caratteri" },
    "aui.otp.didntGet": "Non hai ricevuto il codice?",
    "aui.otp.resendIn": "Invia di nuovo tra",
    "aui.otp.resend": "Invia di nuovo il codice",
    "aui.gettingStarted": "Primi passi",
    "aui.progressDone": "{count} di {total} completati",
    "aui.tag.add": "Aggiungi…",
    "aui.tag.addMore": "Aggiungi altri…",
    "aui.tag.upTo": "Al massimo {max} alla volta.",
    "aui.tag.added": "Aggiunto: {tag}",
    "aui.tag.addedMany": "{count} aggiunti",
    "aui.tag.removed": "Rimosso: {tag}",
    "aui.tag.remove": "Rimuovi: {tag}",
    "aui.lessRoom": "Meno spazio",
    "aui.moreRoom": "Più spazio",
    "aui.empty": "Vuoto",
    "aui.avatar.more": "altri {count}",
    "aui.avatar.online": "online",
    "aui.avatar.away": "assente",
    "aui.avatar.busy": "occupato",
    "aui.noValue": "nessun valore",
    "aui.trend.empty": "Non ci sono ancora valori",
    "aui.trend.current": "Attuale",
    "aui.trend.previous": "Precedente",
    "aui.change.up": "in aumento di {amount}",
    "aui.change.down": "in calo di {amount}",
    "aui.change.same": "invariato",
  },
};

// Nomes de tecla, pelo texto em inglês que o item Kbd traz. O que não está aqui fica como no teclado.
const KEYS = {
  "pt-BR": {
    Space: "Espaço", Command: "Command", Control: "Control", Option: "Option", Return: "Return", Escape: "Escape",
    Delete: "Delete", "Forward delete": "Delete para a frente", "Up arrow": "Seta para cima", "Down arrow": "Seta para baixo",
    "Left arrow": "Seta para a esquerda", "Right arrow": "Seta para a direita", "Page up": "Page up", "Page down": "Page down",
  },
  es: {
    Shift: "Mayús", Enter: "Intro", Space: "Espacio", Backspace: "Retroceso", Del: "Supr", Home: "Inicio", End: "Fin",
    PgUp: "Re Pág", PgDn: "Av Pág", Command: "Comando", Control: "Control", Option: "Opción", Return: "Retorno", Escape: "Escape",
    Delete: "Suprimir", "Forward delete": "Suprimir hacia delante", "Up arrow": "Flecha arriba", "Down arrow": "Flecha abajo",
    "Left arrow": "Flecha izquierda", "Right arrow": "Flecha derecha", "Page up": "Retroceder página", "Page down": "Avanzar página",
  },
  fr: {
    Shift: "Maj", Enter: "Entrée", Esc: "Échap", Space: "Espace", Backspace: "Retour arrière", Del: "Suppr", Home: "Début", End: "Fin",
    PgUp: "Pg préc", PgDn: "Pg suiv", Command: "Commande", Control: "Contrôle", Option: "Option", Return: "Retour", Escape: "Échappement",
    Delete: "Supprimer", "Forward delete": "Supprimer vers l'avant", "Up arrow": "Flèche vers le haut", "Down arrow": "Flèche vers le bas",
    "Left arrow": "Flèche vers la gauche", "Right arrow": "Flèche vers la droite", "Page up": "Page précédente", "Page down": "Page suivante",
  },
  de: {
    Ctrl: "Strg", Shift: "Umschalt", Space: "Leertaste", Backspace: "Rücktaste", Del: "Entf", Home: "Pos1", End: "Ende",
    PgUp: "Bild↑", PgDn: "Bild↓", Command: "Befehl", Control: "Steuerung", Option: "Wahl", Return: "Zeilenschalter", Escape: "Escape",
    Delete: "Löschen", "Forward delete": "Entfernen", "Up arrow": "Pfeil nach oben", "Down arrow": "Pfeil nach unten",
    "Left arrow": "Pfeil nach links", "Right arrow": "Pfeil nach rechts", "Page up": "Bild auf", "Page down": "Bild ab",
  },
  it: {
    Shift: "Maiusc", Enter: "Invio", Space: "Spazio", Del: "Canc", Home: "Inizio", End: "Fine",
    PgUp: "Pag↑", PgDn: "Pag↓", Command: "Comando", Control: "Controllo", Option: "Opzione", Return: "Invio", Escape: "Esc",
    Delete: "Elimina", "Forward delete": "Canc", "Up arrow": "Freccia su", "Down arrow": "Freccia giù",
    "Left arrow": "Freccia sinistra", "Right arrow": "Freccia destra", "Page up": "Pagina su", "Page down": "Pagina giù",
  },
};

const RTL = new Set(["ar", "he", "fa", "ur"]);
const FALLBACK = "en";
let current = null;
const subs = new Set();
// No servidor, vários pedidos são desenhados ao mesmo tempo: uma variável do módulo misturaria os idiomas deles. Lá, o
// idioma vem do LocaleRoot em volta. Criado no uso, porque na página solta o React pode chegar depois deste arquivo.
const noServidor = typeof document === "undefined";
let contexto = null;
const doPedido = () => (contexto ??= createContext(null));

/** O idioma disponível mais próximo de um código como "pt", "es-MX" ou "en_GB"; null se não houver. */
export function matchLocale(tag) {
  if (!tag) return null;
  const want = String(tag).replace("_", "-").toLowerCase();
  const all = Object.keys(MESSAGES);
  return all.find((k) => k.toLowerCase() === want) ?? all.find((k) => k.toLowerCase().split("-")[0] === want.split("-")[0]) ?? null;
}

/** O idioma em uso: o de setLocale; senão o `lang` da página; senão o do navegador; senão inglês. */
export function getLocale() {
  if (noServidor) {
    let pedido = null;
    try { pedido = useContext(doPedido()); } catch {} // fora de um desenho não há contexto
    return pedido ?? current ?? FALLBACK;
  }
  if (current) return current;
  const page = document.documentElement.lang;
  const nav = typeof navigator !== "undefined" ? navigator.language : "";
  return matchLocale(page) ?? matchLocale(nav) ?? FALLBACK;
}

/** Troca o idioma da página. Quem está dentro de um LocaleRoot é remontado no idioma novo. */
export function setLocale(tag) {
  const next = matchLocale(tag);
  if (!next || next === current) return getLocale();
  current = next;
  subs.forEach((fn) => fn());
  return current;
}

/** Os idiomas disponíveis. */
export function getLocales() {
  return Object.keys(MESSAGES);
}

/** Acrescenta ou corrige textos de um idioma; um idioma novo passa a existir. `keys` traduz nomes de tecla. */
export function addMessages(tag, messages, keys) {
  MESSAGES[tag] = { ...(MESSAGES[tag] ?? {}), ...messages };
  if (keys) KEYS[tag] = { ...(KEYS[tag] ?? {}), ...keys };
  subs.forEach((fn) => fn());
}

/** true quando o idioma se escreve da direita para a esquerda. */
export function isRtl(tag = getLocale()) {
  return RTL.has(String(tag).toLowerCase().split("-")[0]);
}

/** O texto de uma chave no idioma em uso. `vars.count` escolhe a forma de plural; {nome} é trocado pelo valor. */
export function t(key, vars) {
  const loc = getLocale();
  let msg = MESSAGES[loc]?.[key] ?? MESSAGES[FALLBACK][key];
  if (msg == null) return key;
  if (typeof msg === "object") {
    let form = "other";
    try { form = new Intl.PluralRules(loc).select(Number(vars?.count)); } catch {}
    msg = msg[form] ?? msg.other ?? "";
  }
  if (!vars) return msg;
  return msg.replace(/\{(\w+)\}/g, (m, name) => {
    const v = vars[name];
    return v == null ? m : name === "count" && typeof v === "number" ? formatNumber(v) : String(v);
  });
}

/** O nome de uma tecla, pelo texto em inglês do item Kbd. */
export function keyName(source) {
  return KEYS[getLocale()]?.[source] ?? source;
}

/** Um número no formato do idioma em uso. */
export function formatNumber(n, options) {
  try { return new Intl.NumberFormat(getLocale(), options).format(n); } catch { return String(n); }
}

const subscribe = (fn) => { subs.add(fn); return () => subs.delete(fn); };

/** O idioma em uso, como estado: o componente é refeito quando ele muda. */
export function useLocale() {
  return useSyncExternalStore(subscribe, getLocale, getLocale);
}

/**
 * Envolve a tela e fixa o idioma dela. Põe `lang` e `dir` no invólucro e remonta o conteúdo quando o idioma muda.
 * Um idioma por página: dois LocaleRoot com idiomas diferentes na mesma página não são suportados.
 */
export function LocaleRoot({ locale, children, ...rest }) {
  const want = matchLocale(locale);
  if (!noServidor && want && want !== current) current = want;
  const emUso = useLocale(), active = noServidor && want ? want : emUso;
  const Pedido = doPedido().Provider;
  return (
    <Pedido value={active}>
      <div key={active} lang={active} dir={isRtl(active) ? "rtl" : "ltr"} style={{ display: "contents" }} {...rest}>
        {children}
      </div>
    </Pedido>
  );
}
