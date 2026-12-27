/*!
 * Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE
 * Includes affectUI, Copyright (c) 2026 Florian Höller (adfects), and Hugeicons, Copyright (c) 2025 Hugeicons | MIT License: see THIRD_PARTY_NOTICES.md
 * The Blipen name and symbol are not covered by the license: see TRADEMARKS.md
 */
var __BlipenUI=(()=>{var yr=Object.create;var pa=Object.defineProperty;var kr=Object.getOwnPropertyDescriptor;var Er=Object.getOwnPropertyNames;var Nr=Object.getPrototypeOf,Mr=Object.prototype.hasOwnProperty;var _i=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(a){throw t=0,a}},Cr=(e,t)=>{for(var a in t)pa(e,a,{get:t[a],enumerable:!0})},wi=(e,t,a,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of Er(t))!Mr.call(e,n)&&n!==a&&pa(e,n,{get:()=>t[n],enumerable:!(i=kr(t,n))||i.enumerable});return e};var O=(e,t,a)=>(a=e!=null?yr(Nr(e)):{},wi(t||!e||!e.__esModule?pa(a,"default",{value:e,enumerable:!0}):a,e)),Tr=e=>wi(pa({},"__esModule",{value:!0}),e);var me=_i(yi=>{var Lr=["Children","Component","Fragment","PureComponent","StrictMode","Suspense","cloneElement","createContext","createElement","createRef","forwardRef","isValidElement","lazy","memo","startTransition","useCallback","useContext","useDebugValue","useDeferredValue","useEffect","useId","useImperativeHandle","useInsertionEffect","useLayoutEffect","useMemo","useReducer","useRef","useState","useSyncExternalStore","useTransition","version"];Lr.forEach(function(e){Object.defineProperty(yi,e,{enumerable:!0,get:function(){return window.React[e]}})})});var ee=_i(ta=>{var ki=new Set;function Sr(e){var t=e.href;if(typeof document<"u"&&!ki.has(t)){ki.add(t);var a=document.createElement("style");a.setAttribute("data-aui",t),a.textContent=Array.isArray(e.children)?e.children.join(""):String(e.children==null?"":e.children),document.head.appendChild(a)}return null}function Aa(e,t,a,i){var n=window.React;if(e==="style"&&t&&t.precedence&&t.href)return n.createElement(Sr,{href:t.href,children:t.children});var r={},o;for(var s in t)s==="children"?o=t[s]:r[s]=t[s];return a!==void 0&&(r.key=a),o===void 0?n.createElement(e,r):i&&Array.isArray(o)?n.createElement.apply(n,[e,r].concat(o)):n.createElement(e,r,o)}Object.defineProperty(ta,"Fragment",{enumerable:!0,get:function(){return window.React.Fragment}});ta.jsx=function(e,t,a){return Aa(e,t,a,!1)};ta.jsxs=function(e,t,a){return Aa(e,t,a,!0)};ta.jsxDEV=function(e,t,a){return Aa(e,t,a,Array.isArray(t&&t.children))}});var vu={};Cr(vu,{AlertDialog:()=>Lo,Avatar:()=>Li,AvatarGroup:()=>zr,Badge:()=>Wn,BlipenMark:()=>di,Breadcrumb:()=>Gr,Button:()=>Bn,Card:()=>lo,CardContent:()=>fo,CardFooter:()=>go,CardHeader:()=>po,Checkbox:()=>Gn,CodeBlock:()=>bo,Dial:()=>ar,Dialog:()=>To,DropdownMenu:()=>Io,EmptyState:()=>$n,FormField:()=>Kn,Icon:()=>ot,IconButton:()=>Fn,ItemMark:()=>Zn,Kbd:()=>as,Loading:()=>$s,LocaleRoot:()=>Oa,NavItem:()=>cr,NextButton:()=>ir,NotificationStack:()=>ds,NumberInput:()=>jn,OtpInput:()=>Ms,Popover:()=>Ts,ProgressBar:()=>er,ProgressTracker:()=>tr,ScrollArea:()=>Hs,SegmentedControl:()=>Nn,Select:()=>Vn,Separator:()=>Os,Skeleton:()=>Ja,Spinner:()=>fi,StatCard:()=>lr,Switch:()=>qs,TabItem:()=>sr,TagInput:()=>Un,TextArea:()=>qn,TextField:()=>Xn,ThemeSwitch:()=>nr,ToggleGroup:()=>Yn,Tooltip:()=>On,TreeView:()=>or,TrendChart:()=>fr,addMessages:()=>Ba,formatNumber:()=>lt,getLocale:()=>$e,getLocales:()=>Da,iconNames:()=>Dn,isRtl:()=>ga,matchLocale:()=>Ft,setLocale:()=>Ha,t:()=>X,trocaTema:()=>Jt,useLocale:()=>dt});var Kt=O(me(),1),Ia=O(ee(),1),Ut={"pt-BR":{"aui.optional":"Opcional","aui.clear":"Limpar","aui.showPassword":"Mostrar senha","aui.hidePassword":"Ocultar senha","aui.copy":"Copiar","aui.copied":"Copiado","aui.copyCode":"Copiar c\xF3digo","aui.code":"C\xF3digo","aui.codeRegion":"{label}, c\xF3digo","aui.close":"Fechar","aui.confirm":"Confirmar","aui.cancel":"Cancelar","aui.nothingHere":"Nada por aqui ainda","aui.loading":"Carregando","aui.choose":"Escolha\u2026","aui.breadcrumb":"Caminho","aui.showMoreCrumbs":{one:"Mostrar mais {count} n\xEDvel",other:"Mostrar mais {count} n\xEDveis"},"aui.moreCrumbs":"Mais n\xEDveis","aui.notifications":"Notifica\xE7\xF5es","aui.dismiss":"Dispensar: {title}","aui.increase":"Aumentar","aui.decrease":"Diminuir","aui.otp.error":"Esse c\xF3digo n\xE3o funcionou. Tente de novo.","aui.otp.errorShort":"Esse c\xF3digo n\xE3o funcionou","aui.otp.verified":"Verificado","aui.otp.label":"C\xF3digo de verifica\xE7\xE3o","aui.otp.verifying":"Verificando o c\xF3digo","aui.otp.canResend":"Voc\xEA j\xE1 pode reenviar o c\xF3digo","aui.otp.newCode":"Um novo c\xF3digo est\xE1 a caminho","aui.otp.digits":{one:"{count} d\xEDgito",other:"{count} d\xEDgitos"},"aui.otp.characters":{one:"{count} caractere",other:"{count} caracteres"},"aui.otp.didntGet":"N\xE3o recebeu o c\xF3digo?","aui.otp.resendIn":"Reenviar em","aui.otp.resend":"Reenviar c\xF3digo","aui.gettingStarted":"Primeiros passos","aui.progressDone":"{count} de {total} conclu\xEDdos","aui.tag.add":"Adicionar\u2026","aui.tag.addMore":"Adicionar mais\u2026","aui.tag.upTo":"No m\xE1ximo {max} de cada vez.","aui.tag.added":"Adicionado: {tag}","aui.tag.addedMany":"{count} adicionados","aui.tag.removed":"Removido: {tag}","aui.tag.remove":"Remover: {tag}","aui.lessRoom":"Menos espa\xE7o","aui.moreRoom":"Mais espa\xE7o","aui.empty":"Vazio","aui.avatar.more":"mais {count}","aui.avatar.online":"online","aui.avatar.away":"ausente","aui.avatar.busy":"ocupado","aui.noValue":"sem valor","aui.trend.empty":"Ainda n\xE3o h\xE1 valores","aui.trend.current":"Atual","aui.trend.previous":"Anterior","aui.change.up":"subiu {amount}","aui.change.down":"caiu {amount}","aui.change.same":"sem mudan\xE7a"},en:{"aui.optional":"Optional","aui.clear":"Clear","aui.showPassword":"Show password","aui.hidePassword":"Hide password","aui.copy":"Copy","aui.copied":"Copied","aui.copyCode":"Copy code","aui.code":"Code","aui.codeRegion":"{label}, code","aui.close":"Close","aui.confirm":"Confirm","aui.cancel":"Cancel","aui.nothingHere":"Nothing here yet","aui.loading":"Loading","aui.choose":"Choose\u2026","aui.breadcrumb":"Breadcrumb","aui.showMoreCrumbs":{one:"Show {count} more crumb",other:"Show {count} more crumbs"},"aui.moreCrumbs":"More crumbs","aui.notifications":"Notifications","aui.dismiss":"Dismiss: {title}","aui.increase":"Increase","aui.decrease":"Decrease","aui.otp.error":"That code didn't work. Try again.","aui.otp.errorShort":"That code didn't work","aui.otp.verified":"Verified","aui.otp.label":"Verification code","aui.otp.verifying":"Verifying code","aui.otp.canResend":"You can resend the code now","aui.otp.newCode":"A new code is on its way","aui.otp.digits":{one:"{count} digit",other:"{count} digits"},"aui.otp.characters":{one:"{count} character",other:"{count} characters"},"aui.otp.didntGet":"Didn't get a code?","aui.otp.resendIn":"Resend in","aui.otp.resend":"Resend code","aui.gettingStarted":"Getting started","aui.progressDone":"{count} of {total} done","aui.tag.add":"Add\u2026","aui.tag.addMore":"Add more\u2026","aui.tag.upTo":"Up to {max} at a time.","aui.tag.added":"Added: {tag}","aui.tag.addedMany":"{count} added","aui.tag.removed":"Removed: {tag}","aui.tag.remove":"Remove: {tag}","aui.lessRoom":"Less room","aui.moreRoom":"More room","aui.empty":"Empty","aui.avatar.more":"{count} more","aui.avatar.online":"online","aui.avatar.away":"away","aui.avatar.busy":"busy","aui.noValue":"no value","aui.trend.empty":"No values yet","aui.trend.current":"Current","aui.trend.previous":"Previous","aui.change.up":"up {amount}","aui.change.down":"down {amount}","aui.change.same":"no change"},es:{"aui.optional":"Opcional","aui.clear":"Borrar","aui.showPassword":"Mostrar contrase\xF1a","aui.hidePassword":"Ocultar contrase\xF1a","aui.copy":"Copiar","aui.copied":"Copiado","aui.copyCode":"Copiar c\xF3digo","aui.code":"C\xF3digo","aui.codeRegion":"{label}, c\xF3digo","aui.close":"Cerrar","aui.confirm":"Confirmar","aui.cancel":"Cancelar","aui.nothingHere":"Todav\xEDa no hay nada aqu\xED","aui.loading":"Cargando","aui.choose":"Elige\u2026","aui.breadcrumb":"Ruta","aui.showMoreCrumbs":{one:"Mostrar {count} nivel m\xE1s",other:"Mostrar {count} niveles m\xE1s"},"aui.moreCrumbs":"M\xE1s niveles","aui.notifications":"Notificaciones","aui.dismiss":"Descartar: {title}","aui.increase":"Aumentar","aui.decrease":"Disminuir","aui.otp.error":"Ese c\xF3digo no funcion\xF3. Int\xE9ntalo de nuevo.","aui.otp.errorShort":"Ese c\xF3digo no funcion\xF3","aui.otp.verified":"Verificado","aui.otp.label":"C\xF3digo de verificaci\xF3n","aui.otp.verifying":"Verificando el c\xF3digo","aui.otp.canResend":"Ya puedes reenviar el c\xF3digo","aui.otp.newCode":"Un c\xF3digo nuevo est\xE1 en camino","aui.otp.digits":{one:"{count} d\xEDgito",other:"{count} d\xEDgitos"},"aui.otp.characters":{one:"{count} car\xE1cter",other:"{count} caracteres"},"aui.otp.didntGet":"\xBFNo recibiste el c\xF3digo?","aui.otp.resendIn":"Reenviar en","aui.otp.resend":"Reenviar c\xF3digo","aui.gettingStarted":"Primeros pasos","aui.progressDone":"{count} de {total} completados","aui.tag.add":"A\xF1adir\u2026","aui.tag.addMore":"A\xF1adir m\xE1s\u2026","aui.tag.upTo":"Hasta {max} a la vez.","aui.tag.added":"A\xF1adido: {tag}","aui.tag.addedMany":"{count} a\xF1adidos","aui.tag.removed":"Quitado: {tag}","aui.tag.remove":"Quitar: {tag}","aui.lessRoom":"Menos espacio","aui.moreRoom":"M\xE1s espacio","aui.empty":"Vac\xEDo","aui.avatar.more":"{count} m\xE1s","aui.avatar.online":"en l\xEDnea","aui.avatar.away":"ausente","aui.avatar.busy":"ocupado","aui.noValue":"sin valor","aui.trend.empty":"Todav\xEDa no hay valores","aui.trend.current":"Actual","aui.trend.previous":"Anterior","aui.change.up":"subi\xF3 {amount}","aui.change.down":"baj\xF3 {amount}","aui.change.same":"sin cambios"},fr:{"aui.optional":"Facultatif","aui.clear":"Effacer","aui.showPassword":"Afficher le mot de passe","aui.hidePassword":"Masquer le mot de passe","aui.copy":"Copier","aui.copied":"Copi\xE9","aui.copyCode":"Copier le code","aui.code":"Code","aui.codeRegion":"{label}, code","aui.close":"Fermer","aui.confirm":"Confirmer","aui.cancel":"Annuler","aui.nothingHere":"Rien ici pour l'instant","aui.loading":"Chargement","aui.choose":"Choisir\u2026","aui.breadcrumb":"Fil d'Ariane","aui.showMoreCrumbs":{one:"Afficher {count} niveau de plus",other:"Afficher {count} niveaux de plus"},"aui.moreCrumbs":"Autres niveaux","aui.notifications":"Notifications","aui.dismiss":"Ignorer\xA0: {title}","aui.increase":"Augmenter","aui.decrease":"Diminuer","aui.otp.error":"Ce code n'a pas fonctionn\xE9. R\xE9essayez.","aui.otp.errorShort":"Ce code n'a pas fonctionn\xE9","aui.otp.verified":"V\xE9rifi\xE9","aui.otp.label":"Code de v\xE9rification","aui.otp.verifying":"V\xE9rification du code","aui.otp.canResend":"Vous pouvez renvoyer le code","aui.otp.newCode":"Un nouveau code est en route","aui.otp.digits":{one:"{count} chiffre",other:"{count} chiffres"},"aui.otp.characters":{one:"{count} caract\xE8re",other:"{count} caract\xE8res"},"aui.otp.didntGet":"Vous n'avez pas re\xE7u le code\xA0?","aui.otp.resendIn":"Renvoyer dans","aui.otp.resend":"Renvoyer le code","aui.gettingStarted":"Premiers pas","aui.progressDone":"{count} sur {total} termin\xE9s","aui.tag.add":"Ajouter\u2026","aui.tag.addMore":"Ajouter encore\u2026","aui.tag.upTo":"{max} \xE0 la fois au maximum.","aui.tag.added":"Ajout\xE9\xA0: {tag}","aui.tag.addedMany":"{count} ajout\xE9s","aui.tag.removed":"Retir\xE9\xA0: {tag}","aui.tag.remove":"Retirer\xA0: {tag}","aui.lessRoom":"Moins de place","aui.moreRoom":"Plus de place","aui.empty":"Vide","aui.avatar.more":"{count} de plus","aui.avatar.online":"en ligne","aui.avatar.away":"absent","aui.avatar.busy":"occup\xE9","aui.noValue":"aucune valeur","aui.trend.empty":"Aucune valeur pour l'instant","aui.trend.current":"Actuel","aui.trend.previous":"Pr\xE9c\xE9dent","aui.change.up":"en hausse de {amount}","aui.change.down":"en baisse de {amount}","aui.change.same":"aucun changement"},de:{"aui.optional":"Optional","aui.clear":"L\xF6schen","aui.showPassword":"Passwort anzeigen","aui.hidePassword":"Passwort verbergen","aui.copy":"Kopieren","aui.copied":"Kopiert","aui.copyCode":"Code kopieren","aui.code":"Code","aui.codeRegion":"{label}, Code","aui.close":"Schlie\xDFen","aui.confirm":"Best\xE4tigen","aui.cancel":"Abbrechen","aui.nothingHere":"Hier ist noch nichts","aui.loading":"Wird geladen","aui.choose":"Ausw\xE4hlen\u2026","aui.breadcrumb":"Pfad","aui.showMoreCrumbs":{one:"{count} weitere Ebene anzeigen",other:"{count} weitere Ebenen anzeigen"},"aui.moreCrumbs":"Weitere Ebenen","aui.notifications":"Mitteilungen","aui.dismiss":"Schlie\xDFen: {title}","aui.increase":"Erh\xF6hen","aui.decrease":"Verringern","aui.otp.error":"Dieser Code hat nicht funktioniert. Versuch es noch einmal.","aui.otp.errorShort":"Dieser Code hat nicht funktioniert","aui.otp.verified":"Best\xE4tigt","aui.otp.label":"Best\xE4tigungscode","aui.otp.verifying":"Code wird gepr\xFCft","aui.otp.canResend":"Du kannst den Code jetzt erneut senden","aui.otp.newCode":"Ein neuer Code ist unterwegs","aui.otp.digits":{one:"{count} Ziffer",other:"{count} Ziffern"},"aui.otp.characters":{one:"{count} Zeichen",other:"{count} Zeichen"},"aui.otp.didntGet":"Keinen Code erhalten?","aui.otp.resendIn":"Erneut senden in","aui.otp.resend":"Code erneut senden","aui.gettingStarted":"Erste Schritte","aui.progressDone":"{count} von {total} erledigt","aui.tag.add":"Hinzuf\xFCgen\u2026","aui.tag.addMore":"Weitere hinzuf\xFCgen\u2026","aui.tag.upTo":"H\xF6chstens {max} auf einmal.","aui.tag.added":"Hinzugef\xFCgt: {tag}","aui.tag.addedMany":"{count} hinzugef\xFCgt","aui.tag.removed":"Entfernt: {tag}","aui.tag.remove":"Entfernen: {tag}","aui.lessRoom":"Weniger Platz","aui.moreRoom":"Mehr Platz","aui.empty":"Leer","aui.avatar.more":"{count} weitere","aui.avatar.online":"online","aui.avatar.away":"abwesend","aui.avatar.busy":"besch\xE4ftigt","aui.noValue":"kein Wert","aui.trend.empty":"Noch keine Werte","aui.trend.current":"Aktuell","aui.trend.previous":"Vorher","aui.change.up":"um {amount} gestiegen","aui.change.down":"um {amount} gesunken","aui.change.same":"unver\xE4ndert"},it:{"aui.optional":"Facoltativo","aui.clear":"Cancella","aui.showPassword":"Mostra password","aui.hidePassword":"Nascondi password","aui.copy":"Copia","aui.copied":"Copiato","aui.copyCode":"Copia codice","aui.code":"Codice","aui.codeRegion":"{label}, codice","aui.close":"Chiudi","aui.confirm":"Conferma","aui.cancel":"Annulla","aui.nothingHere":"Qui non c'\xE8 ancora niente","aui.loading":"Caricamento","aui.choose":"Scegli\u2026","aui.breadcrumb":"Percorso","aui.showMoreCrumbs":{one:"Mostra {count} altro livello",other:"Mostra altri {count} livelli"},"aui.moreCrumbs":"Altri livelli","aui.notifications":"Notifiche","aui.dismiss":"Ignora: {title}","aui.increase":"Aumenta","aui.decrease":"Diminuisci","aui.otp.error":"Il codice non ha funzionato. Riprova.","aui.otp.errorShort":"Il codice non ha funzionato","aui.otp.verified":"Verificato","aui.otp.label":"Codice di verifica","aui.otp.verifying":"Verifica del codice in corso","aui.otp.canResend":"Ora puoi inviare di nuovo il codice","aui.otp.newCode":"Un nuovo codice \xE8 in arrivo","aui.otp.digits":{one:"{count} cifra",other:"{count} cifre"},"aui.otp.characters":{one:"{count} carattere",other:"{count} caratteri"},"aui.otp.didntGet":"Non hai ricevuto il codice?","aui.otp.resendIn":"Invia di nuovo tra","aui.otp.resend":"Invia di nuovo il codice","aui.gettingStarted":"Primi passi","aui.progressDone":"{count} di {total} completati","aui.tag.add":"Aggiungi\u2026","aui.tag.addMore":"Aggiungi altri\u2026","aui.tag.upTo":"Al massimo {max} alla volta.","aui.tag.added":"Aggiunto: {tag}","aui.tag.addedMany":"{count} aggiunti","aui.tag.removed":"Rimosso: {tag}","aui.tag.remove":"Rimuovi: {tag}","aui.lessRoom":"Meno spazio","aui.moreRoom":"Pi\xF9 spazio","aui.empty":"Vuoto","aui.avatar.more":"altri {count}","aui.avatar.online":"online","aui.avatar.away":"assente","aui.avatar.busy":"occupato","aui.noValue":"nessun valore","aui.trend.empty":"Non ci sono ancora valori","aui.trend.current":"Attuale","aui.trend.previous":"Precedente","aui.change.up":"in aumento di {amount}","aui.change.down":"in calo di {amount}","aui.change.same":"invariato"}},Ra={"pt-BR":{Space:"Espa\xE7o",Command:"Command",Control:"Control",Option:"Option",Return:"Return",Escape:"Escape",Delete:"Delete","Forward delete":"Delete para a frente","Up arrow":"Seta para cima","Down arrow":"Seta para baixo","Left arrow":"Seta para a esquerda","Right arrow":"Seta para a direita","Page up":"Page up","Page down":"Page down"},es:{Shift:"May\xFAs",Enter:"Intro",Space:"Espacio",Backspace:"Retroceso",Del:"Supr",Home:"Inicio",End:"Fin",PgUp:"Re P\xE1g",PgDn:"Av P\xE1g",Command:"Comando",Control:"Control",Option:"Opci\xF3n",Return:"Retorno",Escape:"Escape",Delete:"Suprimir","Forward delete":"Suprimir hacia delante","Up arrow":"Flecha arriba","Down arrow":"Flecha abajo","Left arrow":"Flecha izquierda","Right arrow":"Flecha derecha","Page up":"Retroceder p\xE1gina","Page down":"Avanzar p\xE1gina"},fr:{Shift:"Maj",Enter:"Entr\xE9e",Esc:"\xC9chap",Space:"Espace",Backspace:"Retour arri\xE8re",Del:"Suppr",Home:"D\xE9but",End:"Fin",PgUp:"Pg pr\xE9c",PgDn:"Pg suiv",Command:"Commande",Control:"Contr\xF4le",Option:"Option",Return:"Retour",Escape:"\xC9chappement",Delete:"Supprimer","Forward delete":"Supprimer vers l'avant","Up arrow":"Fl\xE8che vers le haut","Down arrow":"Fl\xE8che vers le bas","Left arrow":"Fl\xE8che vers la gauche","Right arrow":"Fl\xE8che vers la droite","Page up":"Page pr\xE9c\xE9dente","Page down":"Page suivante"},de:{Ctrl:"Strg",Shift:"Umschalt",Space:"Leertaste",Backspace:"R\xFCcktaste",Del:"Entf",Home:"Pos1",End:"Ende",PgUp:"Bild\u2191",PgDn:"Bild\u2193",Command:"Befehl",Control:"Steuerung",Option:"Wahl",Return:"Zeilenschalter",Escape:"Escape",Delete:"L\xF6schen","Forward delete":"Entfernen","Up arrow":"Pfeil nach oben","Down arrow":"Pfeil nach unten","Left arrow":"Pfeil nach links","Right arrow":"Pfeil nach rechts","Page up":"Bild auf","Page down":"Bild ab"},it:{Shift:"Maiusc",Enter:"Invio",Space:"Spazio",Del:"Canc",Home:"Inizio",End:"Fine",PgUp:"Pag\u2191",PgDn:"Pag\u2193",Command:"Comando",Control:"Controllo",Option:"Opzione",Return:"Invio",Escape:"Esc",Delete:"Elimina","Forward delete":"Canc","Up arrow":"Freccia su","Down arrow":"Freccia gi\xF9","Left arrow":"Freccia sinistra","Right arrow":"Freccia destra","Page up":"Pagina su","Page down":"Pagina gi\xF9"}},Ar=new Set(["ar","he","fa","ur"]),za="en",zt=null,fa=new Set,Pa=typeof document>"u",Ei=null,Ni=()=>Ei??(Ei=(0,Kt.createContext)(null));function Ft(e){if(!e)return null;let t=String(e).replace("_","-").toLowerCase(),a=Object.keys(Ut);return a.find(i=>i.toLowerCase()===t)??a.find(i=>i.toLowerCase().split("-")[0]===t.split("-")[0])??null}function $e(){if(Pa){let a=null;try{a=(0,Kt.useContext)(Ni())}catch{}return a??zt??za}if(zt)return zt;let e=document.documentElement.lang,t=typeof navigator<"u"?navigator.language:"";return Ft(e)??Ft(t)??za}function Ha(e){let t=Ft(e);return!t||t===zt?$e():(zt=t,fa.forEach(a=>a()),zt)}function Da(){return Object.keys(Ut)}function Ba(e,t,a){Ut[e]={...Ut[e]??{},...t},a&&(Ra[e]={...Ra[e]??{},...a}),fa.forEach(i=>i())}function ga(e=$e()){return Ar.has(String(e).toLowerCase().split("-")[0])}function X(e,t){let a=$e(),i=Ut[a]?.[e]??Ut[za][e];if(i==null)return e;if(typeof i=="object"){let n="other";try{n=new Intl.PluralRules(a).select(Number(t?.count))}catch{}i=i[n]??i.other??""}return t?i.replace(/\{(\w+)\}/g,(n,r)=>{let o=t[r];return o==null?n:r==="count"&&typeof o=="number"?lt(o):String(o)}):i}function Fa(e){return Ra[$e()]?.[e]??e}function lt(e,t){try{return new Intl.NumberFormat($e(),t).format(e)}catch{return String(e)}}var Rr=e=>(fa.add(e),()=>fa.delete(e));function dt(){return(0,Kt.useSyncExternalStore)(Rr,$e,$e)}function Oa({locale:e,children:t,...a}){let i=Ft(e);!Pa&&i&&i!==zt&&(zt=i);let n=dt(),r=Pa&&i?i:n,o=Ni().Provider;return(0,Ia.jsx)(o,{value:r,children:(0,Ia.jsx)("div",{lang:r,dir:ga(r)?"rtl":"ltr",style:{display:"contents"},...a,children:t},r)})}var St=O(me(),1),Ae=O(ee(),1);function Li({name:e,src:t,size:a=32,shape:i,status:n,kind:r="person",seed:o,color:s,working:l,className:p,style:c,...v}){let[b,f]=(0,St.useState)(null),[T,M]=(0,St.useState)(null),y=r==="agent",x=Si.includes(a)?a:32,S=i==="circle"||i==="square"?i:y?"square":"circle",I=(o??e??"").trim(),_=!!t&&b!==t,D=_&&T===t,j=e?.trim(),h=v["aria-label"]??(j?n&&Mi[n]?`${j}, ${X("aui.avatar."+n)}`:j:void 0);return(0,Ae.jsxs)(Ae.Fragment,{children:[(0,Ae.jsx)("style",{href:"ui-avatar-clean",precedence:"default",children:Ai}),(0,Ae.jsxs)("span",{className:["ui-avtc",p].filter(Boolean).join(" "),"data-size":x,"data-shape":S,"data-kind":y?"agent":"person","data-hue":y||!I?void 0:Pr(I),"data-ready":D?"":void 0,"data-working":y&&l?"":void 0,role:h?"img":void 0,"aria-label":h,"aria-hidden":h?void 0:!0,style:y&&s?{"--ui-avtc-mark":s,...c}:c,...v,children:[(0,Ae.jsxs)("span",{className:"ui-avtc__face",children:[y?(0,Ae.jsx)(Wr,{cells:Or(I||"agent")}):(0,Ae.jsx)(Br,{name:e??""}),_&&(0,Ae.jsx)("img",{className:"ui-avtc__img",src:t,alt:"",loading:"lazy",decoding:"async",draggable:!1,onLoad:()=>M(t),onError:()=>f(t),ref:E=>{E?.complete&&E.naturalWidth>0&&M(t)}})]}),n&&Mi[n]&&(0,Ae.jsx)("span",{className:"ui-avtc__status","data-status":n,"aria-hidden":"true"})]})]})}function zr({max:e=4,size:t=32,total:a,className:i,children:n,...r}){let o=St.Children.toArray(n).filter(St.isValidElement),s=Si.includes(t)?t:32,l=Math.max(1,Math.floor(Number.isFinite(e)?e:4)),p=Math.max(o.length,Math.floor(Number.isFinite(a)?a:0)),c=o.slice(0,l),v=p-c.length,b=c[c.length-1]?.props.shape??(c[c.length-1]?.props.kind==="agent"?"square":"circle");return(0,Ae.jsxs)(Ae.Fragment,{children:[(0,Ae.jsx)("style",{href:"ui-avatar-clean",precedence:"default",children:Ai}),(0,Ae.jsxs)("div",{role:"group",className:["ui-avtc__group",i].filter(Boolean).join(" "),"data-size":s,...r,children:[c.map(f=>f.type===Li||typeof f.type=="object"?(0,St.cloneElement)(f,{size:s}):f),v>0&&(0,Ae.jsx)("span",{className:"ui-avtc__more","data-shape":b,role:"img","aria-label":X("aui.avatar.more",{count:v}),children:v>99?"99+":`+${v}`})]})]})}var Si=[20,24,32,40],Mi={online:"online",away:"away",busy:"busy"},Pr=e=>{let t=7;for(let a of e)t=t*31+a.codePointAt(0)>>>0;return String(t%8)},ma,Ci=e=>{if(ma===void 0){let t=Intl.Segmenter;ma=t?new t(void 0,{granularity:"grapheme"}):null}return ma?Array.from(ma.segment(e),t=>t.segment):Array.from(e)},Ti=/[\p{L}\p{N}]/u,Ir=/\p{Extended_Pictographic}|\p{Regional_Indicator}/u,Hr=/^(jr|sr|ii|iii|iv|vi|phd|md|esq)\.?$/i;function Dr(e){let t=e.trim().split(/\s+/).filter(Boolean);if(!t.length)return"";let a=Ci(t[0])[0];if(a&&Ir.test(a)&&!Ti.test(a))return a;let i=t.filter((r,o,s)=>!(o>0&&o===s.length-1&&Hr.test(r))).map(r=>Ci(r).find(o=>Ti.test(o))).filter(r=>!!r);return i.length?(i.length>1?i[0]+i[i.length-1]:i[0]).toLocaleUpperCase():a??""}function Br({name:e}){let t=Dr(e);return(0,Ae.jsx)("span",{className:"ui-avtc__initials",dir:"auto","aria-hidden":"true",children:t||(0,Ae.jsxs)("svg",{className:"ui-avtc__anon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round",children:[(0,Ae.jsx)("path",{d:"M20 21C19.713 17.269 16.729 14.315 12.995 14.066L12 14C11.645 14.01 11.313 14.023 11.001 14.038C7.3 14.219 4.284 17.306 4 21"}),(0,Ae.jsx)("circle",{cx:"12",cy:"7",r:"4"})]})})}var Fr=[0,120,240,120,240,360,240,360,480],Or=e=>{let t=0;for(let a of e)t=t*31+a.charCodeAt(0)>>>0;for(let a=0;a<64;a++){let i=t>>a%26&63,n=[0,1,2].flatMap(r=>{let o=i>>r*2&1,s=i>>r*2+1&1;return[o,s,o]});if(n.filter(Boolean).length>=5)return n;t=t*1103515245+12345>>>0}return[1,0,1,0,1,0,1,0,1]};function Wr({cells:e}){return(0,Ae.jsx)("span",{className:"ui-avtc__mark","aria-hidden":"true",children:e.map((t,a)=>(0,Ae.jsx)("i",{"data-on":t?"":void 0,style:{animationDelay:`${Fr[a]}ms`}},a))})}var Ai=`
/* Colors as variables \u2013 override them on .ui-avtc or .ui-avtc__group (see Theming in the docs) */
.ui-avtc,
.ui-avtc__group {
  --ui-avtc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-avtc-text: rgba(0, 0, 0, 0.61);
  --ui-avtc-fill: var(--aui-subtle, rgba(0, 0, 0, 0.06));
  --ui-avtc-tile: var(--aui-surface, #ffffff);
  --ui-avtc-edge: rgba(0, 0, 0, 0.08);
  /* The ring that cuts each avatar out of the one before \u2013 set it to the background the group sits on */
  --ui-avtc-ring: var(--aui-surface, #ffffff);
  --ui-avtc-mark: rgba(0, 96, 226, 0.78);
  --ui-avtc-online: var(--aui-green, #5fc88a);
  --ui-avtc-away: var(--aui-amber, #e8b000);
  --ui-avtc-busy: var(--aui-red, #f04438);
  /* The soft colors behind initials: lightness and saturation of the tint and of the letters */
  --ui-avtc-bg-l: 93%;
  --ui-avtc-bg-s: 70%;
  --ui-avtc-fg-l: 36%;
  --ui-avtc-fg-s: 48%;

  --s: 32px;
  --fs: 12px;
  --dot: 9px;
  --sq: 4px;
  --gap: 2px;
}
.ui-avtc[data-size="20"], .ui-avtc__group[data-size="20"] { --s: 20px; --fs: 8.5px; --dot: 6px; --sq: 3px; --gap: 1px; }
.ui-avtc[data-size="24"], .ui-avtc__group[data-size="24"] { --s: 24px; --fs: 10px; --dot: 7px; --sq: 3px; --gap: 1.5px; }
.ui-avtc[data-size="40"], .ui-avtc__group[data-size="40"] { --s: 40px; --fs: 14px; --dot: 10px; --sq: 5px; --gap: 2.5px; }

.ui-avtc {
  position: relative;
  display: inline-grid;
  flex: none;
  box-sizing: border-box;
  width: var(--s);
  height: var(--s);
  vertical-align: middle;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  -webkit-font-smoothing: antialiased;
  user-select: none;
}
.ui-avtc__face {
  position: relative;
  display: grid;
  place-items: center;
  overflow: hidden;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: var(--ui-avtc-fill);
  color: var(--ui-avtc-text);
}
/* Rounded squares keep the same curve at every size: a quarter of the side */
.ui-avtc[data-shape="square"] .ui-avtc__face { border-radius: calc(var(--s) / 4); }

/* Initials sit on a soft color of their own, picked from the name */
.ui-avtc[data-hue] .ui-avtc__face {
  background: hsl(var(--h) var(--ui-avtc-bg-s) var(--ui-avtc-bg-l));
  color: hsl(var(--h) var(--ui-avtc-fg-s) var(--ui-avtc-fg-l));
}
.ui-avtc[data-hue="0"] { --h: 214; }
.ui-avtc[data-hue="1"] { --h: 152; }
.ui-avtc[data-hue="2"] { --h: 40; }
.ui-avtc[data-hue="3"] { --h: 22; }
.ui-avtc[data-hue="4"] { --h: 330; }
.ui-avtc[data-hue="5"] { --h: 268; }
.ui-avtc[data-hue="6"] { --h: 174; }
.ui-avtc[data-hue="7"] { --h: 196; }

.ui-avtc__initials {
  grid-area: 1 / 1;
  font-size: var(--fs);
  font-weight: 500;
  line-height: 1;
  letter-spacing: 0;
  white-space: nowrap;
}
.ui-avtc__anon {
  display: block;
  width: calc(var(--s) * 0.55);
  height: calc(var(--s) * 0.55);
}

/* The picture covers the initials once it has loaded \u2013 they show while it loads and when it fails */
.ui-avtc__img {
  grid-area: 1 / 1;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 180ms ease;
}
.ui-avtc[data-ready] .ui-avtc__img { opacity: 1; }
.ui-avtc[data-ready] .ui-avtc__initials { visibility: hidden; }

/* A hairline on top of pictures and agent tiles, so white edges don't melt into a white page */
.ui-avtc[data-ready] .ui-avtc__face::after,
.ui-avtc[data-kind="agent"] .ui-avtc__face::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  box-shadow: inset 0 0 0 0.5px var(--ui-avtc-edge);
  pointer-events: none;
}

/* Agent: its own pixel mark on a white tile */
.ui-avtc[data-kind="agent"] .ui-avtc__face { background: var(--ui-avtc-tile); }
.ui-avtc__mark {
  grid-area: 1 / 1;
  display: grid;
  grid-template-columns: repeat(3, var(--sq));
  grid-auto-rows: var(--sq);
  gap: var(--gap);
}
.ui-avtc__mark i {
  border-radius: calc(var(--sq) / 4);
  background: var(--ui-avtc-mark);
  opacity: 0;
  transition: opacity 240ms ease;
}
.ui-avtc__mark i[data-on] { opacity: 1; }
/* Working: every square twinkles, in a diagonal wave */
.ui-avtc[data-working] .ui-avtc__mark i { animation: ui-avtc-pixel 1.2s ease-in-out infinite both; }
.ui-avtc[data-working] .ui-avtc__mark i:not([data-on]) { opacity: 0.16; }
@keyframes ui-avtc-pixel {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.2; }
}

/* Status: a dot on the corner, cut out of the avatar by a ring in the background color */
.ui-avtc__status {
  position: absolute;
  inset-inline-end: 0;
  bottom: 0;
  width: var(--dot);
  height: var(--dot);
  border-radius: 50%;
  background: var(--ui-avtc-online);
  box-shadow: 0 0 0 1.5px var(--ui-avtc-ring);
}
.ui-avtc[data-shape="square"] .ui-avtc__status { inset-inline-end: -2px; bottom: -2px; }
.ui-avtc__status[data-status="away"] { background: var(--ui-avtc-away); }
.ui-avtc__status[data-status="busy"] { background: var(--ui-avtc-busy); }

/* Group: each one overlaps the one before by a quarter, a ring in the background color between them */
.ui-avtc__group {
  display: inline-flex;
  align-items: center;
  vertical-align: middle;
  isolation: isolate;
}
.ui-avtc__group > .ui-avtc .ui-avtc__face { box-shadow: 0 0 0 2px var(--ui-avtc-ring); }
.ui-avtc__group > :is(.ui-avtc, .ui-avtc__more) + :is(.ui-avtc, .ui-avtc__more) { margin-inline-start: calc(var(--s) / -4); }
.ui-avtc__more {
  display: inline-grid;
  place-items: center;
  box-sizing: border-box;
  min-width: var(--s);
  height: var(--s);
  padding: 0 4px;
  border-radius: 999px;
  /* The gray tint laid over the ring color, so the face behind it doesn't show through */
  background: linear-gradient(var(--ui-avtc-fill), var(--ui-avtc-fill)), var(--ui-avtc-ring);
  box-shadow: 0 0 0 2px var(--ui-avtc-ring);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--fs);
  font-weight: 500;
  line-height: 1;
  color: var(--ui-avtc-text);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
  -webkit-font-smoothing: antialiased;
}
.ui-avtc__more[data-shape="square"] { border-radius: calc(var(--s) / 4); }

@media (prefers-reduced-motion: reduce) {
  .ui-avtc__img { transition: none; }
  .ui-avtc__mark i { transition: none; }
  .ui-avtc[data-working] .ui-avtc__mark i { animation: none; }
  .ui-avtc[data-working] .ui-avtc__mark i:not([data-on]) { opacity: 0; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) :is(.ui-avtc, .ui-avtc__group) {
  --ui-avtc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-avtc-text: rgba(255, 255, 255, 0.62);
  --ui-avtc-fill: var(--aui-subtle, rgba(255, 255, 255, 0.08));
  --ui-avtc-tile: var(--aui-surface, #1c1c1e);
  --ui-avtc-edge: rgba(255, 255, 255, 0.1);
  --ui-avtc-ring: var(--aui-surface, #1c1c1e);
  --ui-avtc-mark: rgba(77, 141, 255, 0.85);
  --ui-avtc-online: var(--aui-green, #7dcf9f);
  --ui-avtc-away: var(--aui-amber, #e6c24d);
  --ui-avtc-busy: var(--aui-red, #ff6b5f);
  --ui-avtc-bg-l: 24%;
  --ui-avtc-bg-s: 28%;
  --ui-avtc-fg-l: 80%;
  --ui-avtc-fg-s: 60%;
}
`;var Ri=O(me(),1),et=O(ee(),1);function Wa({tone:e="neutral",size:t="sm",dot:a,live:i,icon:n,count:r,max:o=99,className:s,children:l,...p}){let c=$r.includes(e)?e:"neutral",v=t==="md"?"md":"sm",b=typeof r=="number"&&Number.isFinite(r),f=b?null:i||a?"dot":n!=null&&n!==!1?"icon":null;return!b&&!f&&(l==null||l===!1||l==="")?null:(0,et.jsxs)(et.Fragment,{children:[(0,et.jsx)("style",{href:"ui-badge-clean",precedence:"default",children:Kr}),(0,et.jsxs)("span",{className:["ui-bdgc",s].filter(Boolean).join(" "),"data-tone":c,"data-size":v,"data-count":b?"":void 0,"data-lead":f??void 0,...p,children:[f==="dot"&&(0,et.jsx)("span",{className:"ui-bdgc__dot","data-live":i?"":void 0,"aria-hidden":"true"}),f==="icon"&&(0,et.jsx)("span",{className:"ui-bdgc__icon","aria-hidden":"true",children:(0,et.jsx)(jr,{icon:n})}),b?qr(r,o):(0,et.jsx)("span",{className:"ui-bdgc__label",children:l})]})]})}var $r=["neutral","info","success","warning","danger","purple"],qr=(e,t)=>{let a=Math.max(0,Math.floor(e)),i=Math.max(0,Math.floor(Number.isFinite(t)?t:99)),n=r=>new Intl.NumberFormat().format(r);return a>i?`${n(i)}+`:n(a)},Vr=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function jr({icon:e}){return Vr(e)?(0,et.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],n)=>(0,Ri.createElement)(t,{...i,key:String(a??n),..."strokeWidth"in i?{strokeWidth:Ur}:null}))}):(0,et.jsx)(et.Fragment,{children:e})}var Ur=2,Kr=`
/* Colors as variables \u2013 override them on .ui-bdgc (see Theming in the docs) */
.ui-bdgc {
  --ui-bdgc-neutral-bg: var(--aui-subtle, rgba(0, 0, 0, 0.06));
  --ui-bdgc-neutral-fg: rgba(0, 0, 0, 0.61);
  --ui-bdgc-neutral-dot: rgba(0, 0, 0, 0.3);
  --ui-bdgc-info-bg: var(--aui-info-soft, #008ff519);
  --ui-bdgc-info-fg: var(--aui-info, #006dcbf2);
  --ui-bdgc-success-bg: var(--aui-success-soft, #00a43319);
  --ui-bdgc-success-fg: var(--aui-success, #007d2ee0);
  --ui-bdgc-warning-bg: var(--aui-warning-soft, #ff9c0029);
  --ui-bdgc-warning-fg: var(--aui-warning, #b25e00);
  --ui-bdgc-danger-bg: var(--aui-danger-soft, #f52b0018);
  --ui-bdgc-danger-fg: var(--aui-danger, #d72400da);
  --ui-bdgc-purple-bg: color-mix(in srgb, var(--aui-purple, #a651f0) 11%, transparent);
  --ui-bdgc-purple-fg: #8a35d6;

  --bg: var(--ui-bdgc-neutral-bg);
  --fg: var(--ui-bdgc-neutral-fg);
  --dot: currentColor;
  --h: 18px;
  --pad: 6px;
  --lead: 4px;
  --mark: 12px;

  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 4px;
  box-sizing: border-box;
  max-width: 100%;
  height: var(--h);
  padding: 0 var(--pad);
  border-radius: calc(var(--aui-radius-sm, 5px) - 1px);
  background: var(--bg);
  color: var(--fg);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0;
  white-space: nowrap;
  vertical-align: middle;
  font-variant-numeric: tabular-nums;
  -webkit-font-smoothing: antialiased;
}
.ui-bdgc[data-size="md"] {
  --h: 20px;
  --pad: 7px;
  --lead: 5px;
  --mark: 13px;
  gap: 5px;
  border-radius: var(--aui-radius-sm, 5px);
  font-size: 12px;
}
/* A dot or icon in front sits a little closer to the edge, so it looks as far in as the text on the other side */
.ui-bdgc[data-lead] {
  padding-inline-start: var(--lead);
}

.ui-bdgc[data-tone="neutral"] { --dot: var(--ui-bdgc-neutral-dot); }
.ui-bdgc[data-tone="info"] { --bg: var(--ui-bdgc-info-bg); --fg: var(--ui-bdgc-info-fg); }
.ui-bdgc[data-tone="success"] { --bg: var(--ui-bdgc-success-bg); --fg: var(--ui-bdgc-success-fg); }
.ui-bdgc[data-tone="warning"] { --bg: var(--ui-bdgc-warning-bg); --fg: var(--ui-bdgc-warning-fg); }
.ui-bdgc[data-tone="danger"] { --bg: var(--ui-bdgc-danger-bg); --fg: var(--ui-bdgc-danger-fg); }
.ui-bdgc[data-tone="purple"] { --bg: var(--ui-bdgc-purple-bg); --fg: var(--ui-bdgc-purple-fg); }

/* Long text ends in \u2026 instead of pushing the row wider */
.ui-bdgc__label {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ui-bdgc__dot {
  position: relative;
  flex: none;
  width: 6px;
  height: 6px;
  margin: 0 1px;
  border-radius: 50%;
  background: var(--dot);
}
/* Live: a soft halo grows out of the dot and fades, over and over */
.ui-bdgc__dot[data-live]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--dot);
  animation: ui-bdgc-live 1.8s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}
@keyframes ui-bdgc-live {
  0% { transform: scale(1); opacity: 0.5; }
  70%, 100% { transform: scale(2.6); opacity: 0; }
}

.ui-bdgc__icon {
  display: grid;
  flex: none;
  place-items: center;
  width: var(--mark);
  height: var(--mark);
}
.ui-bdgc__icon > svg,
.ui-bdgc__icon > img {
  display: block;
  width: 100%;
  height: 100%;
}

/* Count: round, at least as wide as it is high, the number centred */
.ui-bdgc[data-count] {
  justify-content: center;
  min-width: var(--h);
  padding: 0 5px;
  border-radius: 999px;
}

@media (prefers-reduced-motion: reduce) {
  .ui-bdgc__dot[data-live]::after {
    animation: none;
    opacity: 0;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-bdgc {
  --ui-bdgc-neutral-bg: var(--aui-subtle, rgba(255, 255, 255, 0.08));
  --ui-bdgc-neutral-fg: rgba(255, 255, 255, 0.62);
  --ui-bdgc-neutral-dot: rgba(255, 255, 255, 0.34);
  --ui-bdgc-info-bg: var(--aui-info-soft, #0077ff3a);
  --ui-bdgc-info-fg: var(--aui-info, #70b8ff);
  --ui-bdgc-success-bg: var(--aui-success-soft, #00f04a1f);
  --ui-bdgc-success-fg: var(--aui-success, #5fc88a);
  --ui-bdgc-warning-bg: var(--aui-warning-soft, #fb6a0025);
  --ui-bdgc-warning-fg: var(--aui-warning, #ffb35c);
  --ui-bdgc-danger-bg: var(--aui-danger-soft, #ff35232b);
  --ui-bdgc-danger-fg: var(--aui-danger, #ff8a7a);
  --ui-bdgc-purple-bg: color-mix(in srgb, var(--aui-purple, #b98af0) 16%, transparent);
  --ui-bdgc-purple-fg: #c9a2f5;
}
`;var Be=O(me(),1),oe=O(ee(),1);function Gr({items:e,separator:t="slash",maxItems:a=4,className:i,"aria-label":n=X("aui.breadcrumb"),ref:r,...o}){let s=(0,Be.useRef)(null),l=e.length,p=l>Math.max(2,a)?l-Math.max(2,a):0,[c,v]=(0,Be.useState)(0),[,b]=(0,Be.useState)(0),f=e.map(_=>_.label).join("\0")+`|${a}`,[T,M]=(0,Be.useState)(f);T!==f&&(M(f),v(0));let y=Math.min(Math.max(0,l-2),p+c),x=e.slice(1,1+y);if((0,Be.useLayoutEffect)(()=>{let _=s.current;!_||y>=l-2||Yr(_)>_.clientWidth+1&&v(D=>D+1)}),(0,Be.useEffect)(()=>{let _=s.current;if(!_||typeof ResizeObserver>"u")return;let D=_.clientWidth,j=new ResizeObserver(()=>{Math.abs(_.clientWidth-D)<1||(D=_.clientWidth,v(0),b(D))});return j.observe(_),()=>j.disconnect()},[l===0]),l===0)return null;let S=_=>(0,oe.jsx)("li",{className:"ui-bcrc__sep",role:"presentation","aria-hidden":"true",children:t==="slash"?"/":t==="chevron"?(0,oe.jsx)(to,{}):t},_),I=[];return e.forEach((_,D)=>{if(D>0&&D<=y){D===1&&(I.push(S("s-more")),I.push((0,oe.jsx)("li",{className:"ui-bcrc__item",children:(0,oe.jsx)(Jr,{items:x})},"more")));return}D>0&&I.push(S(`s-${D}`));let j=D===l-1;I.push((0,oe.jsx)("li",{className:"ui-bcrc__item","data-current":j||void 0,children:(0,oe.jsx)(Xr,{item:_,current:j})},`${D}-${_.label}`))}),(0,oe.jsxs)("nav",{...o,ref:r,"aria-label":n,className:["ui-bcrc",i].filter(Boolean).join(" "),"data-tight":y>=l-2&&l>2?"":void 0,children:[(0,oe.jsx)("style",{href:"ui-breadcrumb-clean",precedence:"default",children:no}),(0,oe.jsx)("ol",{ref:s,className:"ui-bcrc__list",children:I})]})}function Xr({item:e,current:t}){let a=(0,oe.jsxs)(oe.Fragment,{children:[e.icon!=null&&(0,oe.jsx)("span",{className:"ui-bcrc__icon","aria-hidden":"true",children:(0,oe.jsx)(zi,{icon:e.icon})}),(0,oe.jsx)("span",{className:"ui-bcrc__label","data-label":"",dir:"auto",children:e.label})]});return t?(0,oe.jsx)("span",{className:"ui-bcrc__current","aria-current":"page",onPointerEnter:ha(e.label),children:a}):e.href?(0,oe.jsx)("a",{className:"ui-bcrc__link",href:e.href,onClick:e.onClick,onPointerEnter:ha(e.label),children:a}):e.onClick?(0,oe.jsx)("button",{type:"button",className:"ui-bcrc__link",onClick:e.onClick,onPointerEnter:ha(e.label),children:a}):(0,oe.jsx)("span",{className:"ui-bcrc__link","data-static":"",onPointerEnter:ha(e.label),children:a})}var ha=e=>t=>{let a=t.currentTarget.querySelector("[data-label]");a&&(a.scrollWidth>a.clientWidth+1?t.currentTarget.title=e:t.currentTarget.removeAttribute("title"))};function Yr(e){let t=0;for(let a of Array.from(e.children)){let i=a.querySelector("[data-label]"),n=a.getBoundingClientRect().width;t+=i?n-i.getBoundingClientRect().width+Math.min(i.scrollWidth,Zr):n}return t}var Zr=200;function Jr({items:e}){let t=(0,Be.useId)(),[a,i]=(0,Be.useState)(!1),n=(0,Be.useRef)(null),r=(0,Be.useRef)(null),o=()=>Array.from(r.current?.querySelectorAll("[role='menuitem']")??[]),s=c=>{i(!1),c&&n.current?.focus({preventScroll:!0})};(0,Be.useLayoutEffect)(()=>{let c=r.current,v=n.current;if(!a||!c||!v)return;"showPopover"in c&&!c.matches(":popover-open")&&c.showPopover();let b=()=>Qr(c,v.getBoundingClientRect());return b(),o()[0]?.focus({preventScroll:!0}),window.addEventListener("resize",b),window.addEventListener("scroll",b,!0),()=>{window.removeEventListener("resize",b),window.removeEventListener("scroll",b,!0),"hidePopover"in c&&c.isConnected&&c.matches(":popover-open")&&c.hidePopover()}},[a]),(0,Be.useEffect)(()=>{if(!a)return;let c=v=>{let b=v.target;!r.current?.contains(b)&&!n.current?.contains(b)&&i(!1)};return document.addEventListener("pointerdown",c,!0),()=>document.removeEventListener("pointerdown",c,!0)},[a]);let l=c=>{let v=o(),b=v.indexOf(document.activeElement),f=T=>v[(T+v.length)%v.length]?.focus();if(c.key==="ArrowDown")f(b+1);else if(c.key==="ArrowUp")f(b-1);else if(c.key==="Home")f(0);else if(c.key==="End")f(v.length-1);else if(c.key==="Escape")s(!0);else return c.key==="Tab"?i(!1):void 0;c.preventDefault(),c.stopPropagation()},p=c=>v=>{c.onClick?.(v),s(!c.href)};return(0,oe.jsxs)(oe.Fragment,{children:[(0,oe.jsx)("button",{ref:n,type:"button",className:"ui-bcrc__more","aria-label":X("aui.showMoreCrumbs",{count:e.length}),"aria-haspopup":"menu","aria-expanded":a,"aria-controls":a?`${t}-menu`:void 0,title:e.map(c=>c.label).join(" / "),onClick:()=>i(c=>!c),onKeyDown:c=>{c.key==="ArrowDown"&&!a&&(c.preventDefault(),i(!0))},children:(0,oe.jsx)(ao,{})}),a&&(0,oe.jsx)("div",{ref:r,id:`${t}-menu`,className:"ui-bcrc__menu",role:"menu","aria-label":X("aui.moreCrumbs"),popover:"manual",onKeyDown:l,children:e.map((c,v)=>{let b=(0,oe.jsxs)(oe.Fragment,{children:[(0,oe.jsx)("span",{className:"ui-bcrc__menu-icon","aria-hidden":"true",children:c.icon!=null?(0,oe.jsx)(zi,{icon:c.icon}):(0,oe.jsx)(io,{})}),(0,oe.jsx)("span",{className:"ui-bcrc__menu-label",dir:"auto",children:c.label})]}),f={"--depth":Math.min(v,3)};return c.href?(0,oe.jsx)("a",{role:"menuitem",tabIndex:-1,className:"ui-bcrc__menu-item",style:f,href:c.href,title:c.label,onClick:p(c),children:b},v):(0,oe.jsx)("button",{type:"button",role:"menuitem",tabIndex:-1,className:"ui-bcrc__menu-item",style:f,title:c.label,"aria-disabled":c.onClick?void 0:!0,onClick:c.onClick?p(c):void 0,children:b},v)})})]})}function Qr(e,t){let n=document.documentElement.clientWidth||window.innerWidth,r=window.innerHeight;e.style.maxHeight="";let o=e.offsetWidth,s=e.offsetHeight,l=r-t.bottom-6-8,p=t.top-6-8,c=l>=s||l>=p,v=Math.max(120,Math.min(s,c?l:p)),f=getComputedStyle(e).direction==="rtl"?t.right-o:t.left-4;f=Math.min(Math.max(8,f),n-8-o),e.style.top=`${Math.round(c?t.bottom+6:t.top-6-v)}px`,e.style.left=`${Math.round(f)}px`,s>v&&(e.style.maxHeight=`${v}px`),e.dataset.side=c?"bottom":"top"}var eo=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function zi({icon:e}){return eo(e)?(0,oe.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],n)=>(0,Be.createElement)(t,{...i,key:String(a??n)}))}):(0,oe.jsx)(oe.Fragment,{children:e})}function to(){return(0,oe.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:(0,oe.jsx)("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function ao(){return(0,oe.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","aria-hidden":"true",children:(0,oe.jsx)("path",{d:"M6 12.5V12m12 .5V12m-6 .5V12m-5 .5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Zm12 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0Zm-6 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"})})}function io(){return(0,oe.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:[(0,oe.jsx)("path",{d:"M19 15h-7c-3.77 0-5.66 0-6.83-1.17C4 12.66 4 10.77 4 7V4"}),(0,oe.jsx)("path",{d:"M15 20s5-3.68 5-5-5-5-5-5"})]})}var no=`
/* Colors as variables \u2013 override them on .ui-bcrc (see Theming in the docs) */
.ui-bcrc {
  --ui-bcrc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-bcrc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-bcrc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-bcrc-wash: rgba(0, 0, 0, 0.04);
  --ui-bcrc-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-bcrc-text: rgba(0, 0, 0, 0.61);
  --ui-bcrc-glow: rgba(0, 0, 0, 0.035);
  --ui-bcrc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 12px 32px -8px rgba(0, 0, 0, 0.16));
  --ui-bcrc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-bcrc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-bcrc-radius: calc(var(--aui-radius-sm, 5px) - 1px);

  display: block;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-bcrc-muted);
  -webkit-font-smoothing: antialiased;
}
.ui-bcrc *, .ui-bcrc *::before, .ui-bcrc *::after { box-sizing: border-box; }

/* One line; the crumbs shorten before anything wraps */
.ui-bcrc__list {
  display: flex;
  align-items: center;
  min-width: 0;
  margin: 0;
  padding: 0;
  list-style: none;
  white-space: nowrap;
}
/* The other crumbs keep their names (each capped at 200px, and folded into \u2026 when the row is short); only the
   current page shortens to fit */
.ui-bcrc__item { display: flex; flex: none; align-items: center; min-width: 0; }
.ui-bcrc__item[data-current] { flex: 0 1 auto; }

.ui-bcrc__sep {
  display: grid;
  flex: none;
  place-items: center;
  min-width: 20px;
  padding: 0 2px;
  color: var(--ui-bcrc-faint);
  user-select: none;
}
.ui-bcrc__sep > svg { display: block; width: 12px; height: 12px; }
.ui-bcrc__sep > svg:dir(rtl) { transform: scaleX(-1); }

/* The links: quiet text that turns to ink on hover */
.ui-bcrc__link,
.ui-bcrc__current {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 100%;
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: var(--ui-bcrc-radius);
  background: none;
  font: inherit;
  color: inherit;
  text-decoration: none;
  -webkit-tap-highlight-color: transparent;
}
.ui-bcrc__link { cursor: pointer; transition: color 120ms ease; }
.ui-bcrc__link[data-static] { cursor: default; }
.ui-bcrc__link:not([data-static]):hover { color: var(--ui-bcrc-ink); }
.ui-bcrc__link:focus-visible,
.ui-bcrc__more:focus-visible { outline: 2px solid var(--ui-bcrc-focus); outline-offset: 2px; }
.ui-bcrc__current { font-weight: 500; color: var(--ui-bcrc-ink); cursor: default; animation: ui-bcrc-in 260ms var(--ui-bcrc-ease) both; }

/* Long names shorten with \u2026 \u2013 the full one on hover */
.ui-bcrc__label { min-width: 0; max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ui-bcrc__current .ui-bcrc__label { max-width: none; }
.ui-bcrc__icon { display: grid; flex: none; place-items: center; width: 14px; height: 14px; }
.ui-bcrc__icon > svg, .ui-bcrc__icon > img { display: block; width: 14px; height: 14px; }

/* The \u2026 for the folded crumbs */
.ui-bcrc__more {
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: 24px;
  height: 20px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: var(--ui-bcrc-radius);
  background: none;
  color: var(--ui-bcrc-muted);
  font: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 120ms ease, color 120ms ease;
}
.ui-bcrc__more:hover, .ui-bcrc__more[aria-expanded="true"] { background: var(--ui-bcrc-wash); color: var(--ui-bcrc-ink); }
.ui-bcrc__more > svg { display: block; width: 16px; height: 16px; }

/* The menu with the folded crumbs: the Dropdown Menu's card in the top layer */
.ui-bcrc__menu {
  position: fixed;
  inset: auto;
  z-index: 1000;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: start;
  gap: 1px;
  box-sizing: border-box;
  min-width: 168px;
  max-width: min(320px, calc(100vw - 16px));
  max-height: calc(100vh - 16px);
  margin: 0;
  padding: 4px;
  border: 0;
  border-radius: calc(var(--aui-radius-lg, 10px) + 2px);
  background: var(--ui-bcrc-surface);
  box-shadow: var(--ui-bcrc-shadow);
  color: var(--ui-bcrc-text);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-font-smoothing: antialiased;
  transform-origin: top left;
  animation: ui-bcrc-menu 220ms var(--ui-bcrc-ease) both;
}
.ui-bcrc__menu::backdrop { display: none; }
.ui-bcrc__menu[data-side="top"] { transform-origin: bottom left; animation-name: ui-bcrc-menu-up; }
.ui-bcrc__menu-item {
  display: flex;
  align-items: center;
  gap: 9px;
  box-sizing: border-box;
  min-width: 0;
  min-height: 32px;
  margin: 0;
  padding: 0 10px 0 calc(10px + var(--depth, 0) * 12px);
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 5px) + 3px);
  background: none;
  font: inherit;
  color: inherit;
  text-align: start;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 120ms ease, color 120ms ease;
}
.ui-bcrc__menu-item:hover:not([aria-disabled]), .ui-bcrc__menu-item:focus { background: var(--ui-bcrc-glow); color: var(--ui-bcrc-ink); outline: none; }
.ui-bcrc__menu-item:focus-visible { outline: 2px solid var(--ui-bcrc-focus); outline-offset: -2px; }
.ui-bcrc__menu-item[aria-disabled] { cursor: default; }
.ui-bcrc__menu-icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-bcrc-muted); }
.ui-bcrc__menu-icon > svg, .ui-bcrc__menu-icon > img { display: block; width: 15px; height: 15px; }
.ui-bcrc__menu-icon > svg:dir(rtl) { transform: scaleX(-1); }
.ui-bcrc__menu-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; }

@keyframes ui-bcrc-in { from { opacity: 0; transform: translateX(-4px); } }
@keyframes ui-bcrc-menu { from { opacity: 0; transform: scale(0.96) translateY(-4px); } }
@keyframes ui-bcrc-menu-up { from { opacity: 0; transform: scale(0.96) translateY(4px); } }

/* Touch screens: crumbs and rows a finger can hit, without moving the text */
@media (pointer: coarse) {
  .ui-bcrc__link:not([data-static]) { position: relative; }
  .ui-bcrc__link:not([data-static])::after { content: ""; position: absolute; inset: -10px -4px; }
  .ui-bcrc__more::after { content: ""; position: absolute; inset: -8px -6px; }
  .ui-bcrc__menu-item { min-height: 40px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-bcrc__current, .ui-bcrc__menu { animation: none; }
  .ui-bcrc__link, .ui-bcrc__more, .ui-bcrc__menu-item { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-bcrc {
  --ui-bcrc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-bcrc-muted: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-bcrc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.28));
  --ui-bcrc-wash: rgba(255, 255, 255, 0.06);
  --ui-bcrc-surface: var(--aui-overlay, var(--aui-surface, #1b1b1e));
  --ui-bcrc-text: rgba(255, 255, 255, 0.62);
  --ui-bcrc-glow: rgba(255, 255, 255, 0.06);
  --ui-bcrc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.14)), 0 12px 32px -8px rgba(0, 0, 0, 0.6));
  --ui-bcrc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;var pt=O(me(),1),tt=O(ee(),1);function Hi({variant:e="primary",size:t="md",loading:a=!1,icon:i,iconRight:n,children:r,className:o,disabled:s,onClick:l,onPointerEnter:p,type:c="button",ref:v,...b}){let f=typeof r=="string"?r:void 0,T=r!=null&&r!==!1&&r!=="",M=!T&&!!(i||n),y=ro.includes(e)?e:"primary",x=oo.includes(t)?t:"md",S=(0,pt.useRef)(null),I=(0,pt.useRef)(0),[_,D]=(0,pt.useState)(!1);(0,pt.useEffect)(()=>D(!0),[]);let j=f??"label",h=a&&i?"spinner":Ii(i),E=Ii(n),R=`${j}|${h}|${E}`,C=(0,pt.useRef)(R);return(0,pt.useLayoutEffect)(()=>{let z=S.current;if(!z)return;let u=z.getBoundingClientRect().width,g=I.current,k=C.current!==R;I.current=u,C.current=R,!(!k||!g||Math.abs(g-u)<.5)&&(window.matchMedia("(prefers-reduced-motion: reduce)").matches||z.animate([{width:`${g}px`,whiteSpace:"nowrap"},{width:`${u}px`,whiteSpace:"nowrap"}],{duration:480,easing:"cubic-bezier(0.25, 1, 0.5, 1)"}))}),(0,tt.jsxs)(tt.Fragment,{children:[(0,tt.jsx)("style",{href:"ui-button-clean",precedence:"default",children:uo}),(0,tt.jsxs)("button",{type:c,className:["ui-buttonc",o].filter(Boolean).join(" "),"data-variant":y,"data-size":x,"data-loading":a||void 0,"data-icon-only":M||void 0,"data-icon-left":!M&&!!i||void 0,"data-icon-right":!M&&!!n||void 0,"data-ready":_||void 0,ref:z=>{S.current=z,typeof v=="function"?v(z):v&&(v.current=z)},disabled:s,"aria-busy":a||void 0,"aria-disabled":a||void 0,onClick:z=>{if(a){z.preventDefault();return}l?.(z)},onPointerEnter:z=>{let u=z.currentTarget.querySelector(".ui-buttonc__label");u&&f&&!b.title&&(u.title=u.scrollWidth>u.clientWidth+1?f:""),p?.(z)},...b,children:[i&&(0,tt.jsx)("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:Pi,children:a?(0,tt.jsx)(so,{}):i},`icon-${h}`),T&&(0,tt.jsx)("span",{className:"ui-buttonc__label","data-text":f,dir:"auto",children:r},`label-${j}`),n&&(0,tt.jsx)("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:Pi,children:n},`icon-right-${E}`)]})]})}var ro=["primary","secondary","ghost","destructive"],oo=["sm","md","lg"],Pi=e=>{e.target instanceof HTMLImageElement&&(e.target.style.visibility="hidden")},so=()=>(0,tt.jsxs)("svg",{className:"ui-buttonc__spinner",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",children:[(0,tt.jsx)("circle",{cx:"12",cy:"12",r:"8.5",opacity:.2}),(0,tt.jsx)("path",{d:"M12 3.5a8.5 8.5 0 0 1 8.5 8.5"})]}),$a=new WeakMap,co=1;function Ii(e){if(!(0,pt.isValidElement)(e)||typeof e.type=="string")return 0;let t=e.type;return $a.has(t)||$a.set(t,co++),$a.get(t)}var uo=`
/* Colors and motion as variables \u2013 override them on .ui-buttonc (see Theming in the docs) */
.ui-buttonc {
  --ui-btnc-title: var(--aui-ink, #000);
  --ui-btnc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-btnc-muted: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-btnc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-btnc-solid: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-btnc-solid-hover: rgba(0, 0, 0, 0.8);
  --ui-btnc-on-solid: var(--aui-on-primary, #fcfcfc);
  --ui-btnc-surface: var(--aui-surface, #ffffff);
  --ui-btnc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-btnc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 3px 0 rgba(0, 0, 0, 0.07);
  --ui-btnc-wash: rgba(0, 0, 0, 0.03);
  --ui-btnc-danger: var(--aui-danger, #c4320a);
  --ui-btnc-danger-bg: color-mix(in srgb, var(--aui-red, #f04438) 8%, transparent);
  --ui-btnc-danger-bg-hover: color-mix(in srgb, var(--aui-red, #f04438) 12%, transparent);
  --ui-btnc-shine: rgba(255, 255, 255, 0.82);
  --ui-btnc-shine-on-solid: #ffffff;
  --ui-btnc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-btnc-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --ui-btnc-load: 650ms;

  --h: 28px;
  --px: 10px;
  --gap: 6px;
  --fs: 13px;
  --lh: 20px;
  --icon: 16px;
  --radius: var(--aui-radius, 6px);

  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--gap);
  box-sizing: border-box;
  height: var(--h);
  padding: 0 var(--px);
  margin: 0;
  border: 0;
  border-radius: var(--radius);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--fs);
  font-weight: 500;
  line-height: var(--lh);
  letter-spacing: 0;
  max-width: 100%;
  min-width: 0;
  white-space: nowrap;
  text-decoration: none;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  -webkit-font-smoothing: antialiased;
  transition:
    background-color 140ms ease,
    color 140ms ease,
    box-shadow 140ms ease,
    transform 160ms var(--ui-btnc-ease),
    opacity 140ms ease;
}

/* Sizes: 24 \xB7 28 \xB7 32 high (taller on touch screens, see below) */
.ui-buttonc[data-size="sm"] {
  --h: 24px;
  --px: 8px;
  --gap: 4px;
  --fs: 12px;
  --lh: 16px;
  --icon: 14px;
  --radius: var(--aui-radius, 6px);
}
.ui-buttonc[data-size="lg"] {
  --h: 32px;
  --px: 12px;
  --gap: 6px;
  --fs: 13px;
  --icon: 16px;
  --radius: var(--aui-radius, 6px);
}
/* Touch screens: every size grows to a comfortable tap height \u2013 32 \xB7 34 \xB7 36 \u2013 the look stays the same */
@media (pointer: coarse) {
  .ui-buttonc[data-size="sm"] { --h: 32px; }
  .ui-buttonc[data-size="md"] { --h: 34px; }
  .ui-buttonc[data-size="lg"] { --h: 36px; }
}
/* An icon sits closer to the edge than the text, so both look evenly spaced */
.ui-buttonc[data-icon-left] {
  padding-left: calc(var(--px) - 2px);
}
.ui-buttonc[data-icon-right] {
  padding-right: calc(var(--px) - 2px);
}
.ui-buttonc[data-icon-only] {
  width: var(--h);
  padding: 0;
}

/* primary: a dark chip */
.ui-buttonc[data-variant="primary"] {
  background: var(--ui-btnc-solid);
  color: var(--ui-btnc-on-solid);
}
.ui-buttonc[data-variant="primary"]:hover:not(:disabled) {
  background: var(--ui-btnc-solid-hover);
}

/* secondary: white with the card's hairline shadow */
.ui-buttonc[data-variant="secondary"] {
  background: var(--ui-btnc-surface);
  color: var(--ui-btnc-title);
  box-shadow: var(--ui-btnc-shadow);
}
.ui-buttonc[data-variant="secondary"] .ui-buttonc__icon {
  color: var(--ui-btnc-icon);
}
.ui-buttonc[data-variant="secondary"]:hover:not(:disabled) {
  box-shadow: var(--ui-btnc-shadow-hover);
}

/* ghost: a muted label, a soft wash appears on hover */
.ui-buttonc[data-variant="ghost"] {
  background: transparent;
  color: var(--ui-btnc-muted);
}
.ui-buttonc[data-variant="ghost"] .ui-buttonc__icon {
  color: var(--ui-btnc-icon);
}
.ui-buttonc[data-variant="ghost"]:hover:not(:disabled) {
  background: var(--ui-btnc-wash);
  color: var(--ui-btnc-ink);
}
.ui-buttonc[data-variant="ghost"]:hover:not(:disabled) .ui-buttonc__icon {
  color: var(--ui-btnc-ink);
}

/* destructive: red label on a minimal red fill, no stroke */
.ui-buttonc[data-variant="destructive"] {
  background: var(--ui-btnc-danger-bg);
  color: var(--ui-btnc-danger);
}
.ui-buttonc[data-variant="destructive"]:hover:not(:disabled) {
  background: var(--ui-btnc-danger-bg-hover);
}

.ui-buttonc .ui-buttonc__icon {
  transition: color 140ms ease;
}
.ui-buttonc:active:not(:disabled):not([data-loading]) {
  transform: scale(0.97);
}
.ui-buttonc:focus-visible {
  outline: 2px solid var(--ui-btnc-focus);
  outline-offset: 2px;
}
.ui-buttonc:disabled {
  opacity: 0.4;
  cursor: default;
}
.ui-buttonc[data-loading] {
  cursor: default;
}

.ui-buttonc__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: var(--icon);
  height: var(--icon);
}
.ui-buttonc__icon {
  overflow: hidden;
}
.ui-buttonc__icon > svg,
.ui-buttonc__icon > img {
  display: block;
  width: 100%;
  height: 100%;
}
.ui-buttonc__icon > img {
  object-fit: contain;
}

/* Morph: the button clips while its width glides; changed parts blur in */
.ui-buttonc {
  overflow: clip;
}
.ui-buttonc[data-ready] .ui-buttonc__label {
  animation: ui-buttonc-label-in 480ms cubic-bezier(0.25, 1, 0.5, 1) both;
}
.ui-buttonc[data-ready] .ui-buttonc__icon {
  animation: ui-buttonc-icon-in 520ms cubic-bezier(0.25, 1, 0.5, 1) both;
}

/* Loading: a light band sweeps across a copy of the dimmed label */
/* A label too long for its parent ends in "\u2026" \u2013 the full text shows on hover */
.ui-buttonc__label {
  position: relative;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ui-buttonc__label::after {
  content: attr(data-text);
  content: attr(data-text) / "";
  position: absolute;
  inset: 0;
  white-space: nowrap;
  color: transparent;
  background: linear-gradient(90deg, transparent 38%, var(--ui-btnc-shine) 50%, transparent 62%) 100% 0 / 300% 100%
    no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  opacity: 0;
  pointer-events: none;
}
.ui-buttonc[data-variant="primary"] .ui-buttonc__label::after {
  --ui-btnc-shine: var(--ui-btnc-shine-on-solid);
}
.ui-buttonc[data-loading] .ui-buttonc__label {
  color: color-mix(in srgb, currentColor 50%, transparent);
}
.ui-buttonc[data-loading] .ui-buttonc__label::after {
  opacity: 1;
  animation: ui-buttonc-sweep calc(var(--ui-btnc-load) * 1.6) linear infinite;
}
.ui-buttonc__spinner {
  animation: ui-buttonc-spin 900ms linear infinite;
}

@keyframes ui-buttonc-label-in {
  from {
    opacity: 0;
    filter: blur(3px);
    transform: translateY(25%);
  }
}
@keyframes ui-buttonc-icon-in {
  from {
    opacity: 0;
    filter: blur(2px);
    transform: scale(0.7);
  }
}

@keyframes ui-buttonc-spin {
  to {
    transform: rotate(1turn);
  }
}

@keyframes ui-buttonc-sweep {
  from {
    background-position: 100% 0;
  }
  to {
    background-position: 0% 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ui-buttonc[data-ready] .ui-buttonc__label,
  .ui-buttonc[data-ready] .ui-buttonc__icon {
    animation: none;
  }
  .ui-buttonc {
    transition-duration: 1ms;
  }
  .ui-buttonc[data-loading] .ui-buttonc__label::after {
    animation: none;
    opacity: 0;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-buttonc {
  /* primary inverts: a light chip with dark text */
  --ui-btnc-solid: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-btnc-solid-hover: rgba(255, 255, 255, 0.82);
  --ui-btnc-on-solid: var(--aui-on-primary, #161618);
  --ui-btnc-shine-on-solid: #ffffff;

  --ui-btnc-title: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-btnc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-btnc-muted: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-btnc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-btnc-surface: var(--aui-surface, #1c1c1e);
  --ui-btnc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.1)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-btnc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.16)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-btnc-wash: rgba(255, 255, 255, 0.06);
  --ui-btnc-danger: var(--aui-danger, #ff8a7a);
  --ui-btnc-danger-bg: color-mix(in srgb, var(--aui-red, #ff6b5f) 14%, transparent);
  --ui-btnc-danger-bg-hover: color-mix(in srgb, var(--aui-red, #ff6b5f) 20%, transparent);
  --ui-btnc-shine: #ffffff;
  --ui-btnc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}

/* Hover of the primary button follows its fill \u2013 also a brand color from --aui-primary. Browsers without
   color-mix() (Safari before 16.2) keep the fixed hover above */
@supports (color: color-mix(in srgb, red 50%, transparent)) {
  .ui-buttonc {
    --ui-btnc-solid-hover: color-mix(in srgb, var(--ui-btnc-solid) 91%, transparent);
  }
}
`;var Ke=O(ee(),1);function lo({as:e="div",interactive:t,selected:a,className:i,children:n,...r}){let o=["div","section","article","li"].includes(e)?e:"div";return(0,Ke.jsxs)(Ke.Fragment,{children:[(0,Ke.jsx)("style",{href:"ui-card-clean",precedence:"default",children:mo}),(0,Ke.jsx)(o,{className:["ui-crdc",i].filter(Boolean).join(" "),"data-interactive":t?"":void 0,"data-selected":a?"":void 0,...r,children:n})]})}function po({title:e,description:t,icon:a,action:i,titleAs:n="h3",className:r,children:o,...s}){let l=["h2","h3","h4","p"].includes(n)?n:"h3",p=c=>c!=null&&c!==!1&&c!=="";return(0,Ke.jsxs)("div",{className:["ui-crdc__head",r].filter(Boolean).join(" "),...s,children:[p(a)&&(0,Ke.jsx)("span",{className:"ui-crdc__icon",children:a}),(0,Ke.jsxs)("div",{className:"ui-crdc__titles",children:[p(e)&&(0,Ke.jsx)(l,{className:"ui-crdc__title",children:e}),p(t)&&(0,Ke.jsx)("p",{className:"ui-crdc__desc",children:t}),o]}),p(i)&&(0,Ke.jsx)("div",{className:"ui-crdc__action",children:i})]})}function fo({className:e,...t}){return(0,Ke.jsx)("div",{className:["ui-crdc__body",e].filter(Boolean).join(" "),...t})}function go({className:e,...t}){return(0,Ke.jsx)("div",{className:["ui-crdc__foot",e].filter(Boolean).join(" "),...t})}var mo=`
/* Colors as variables \u2013 override them on .ui-crdc (see Theming in the docs) */
.ui-crdc {
  --ui-crdc-surface: var(--aui-surface, #ffffff);
  --ui-crdc-strong: var(--aui-ink, #000000);
  --ui-crdc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-crdc-muted: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-crdc-shadow: var(--aui-shadow-card, 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-crdc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 2px 6px -1px rgba(0, 0, 0, 0.08), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-crdc-selected: color-mix(in srgb, var(--ui-crdc-ink) 3.5%, var(--ui-crdc-surface));
  --ui-crdc-shadow-selected: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-crdc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-crdc-radius: var(--aui-radius-lg, 10px);
  --ui-crdc-pad: 16px;

  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-sizing: border-box;
  min-width: 0;
  margin: 0;
  padding: var(--ui-crdc-pad);
  border-radius: var(--ui-crdc-radius);
  background: var(--ui-crdc-surface);
  box-shadow: var(--ui-crdc-shadow);
  color: var(--ui-crdc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  text-align: start;
  list-style: none;
  -webkit-font-smoothing: antialiased;
  transition: box-shadow 160ms ease, background-color 160ms ease;
}
.ui-crdc *, .ui-crdc *::before, .ui-crdc *::after { box-sizing: border-box; }

/* ----- Header: icon \xB7 title and quiet line \xB7 action ----- */
.ui-crdc__head { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
.ui-crdc__icon { display: flex; flex: none; align-items: center; justify-content: center; min-width: 20px; min-height: 20px; color: var(--ui-crdc-muted); }
/* A larger icon tile sits beside both lines; a 16px icon on the title's line */
.ui-crdc__icon > svg { display: block; width: 16px; height: 16px; }
.ui-crdc__titles { display: grid; flex: 1; gap: 2px; min-width: 0; }
.ui-crdc__title { margin: 0; font-size: 13px; line-height: 20px; font-weight: 500; letter-spacing: 0; color: var(--ui-crdc-strong); overflow-wrap: anywhere; }
.ui-crdc__desc { margin: 0; font-size: 13px; line-height: 20px; color: var(--ui-crdc-muted); overflow-wrap: anywhere; }
/* The action sits on the title's line, centred on it \u2013 a 28px button reaches 4px above and below */
.ui-crdc__action { display: flex; flex: none; align-items: center; gap: 4px; height: 20px; }

/* ----- Content and footer ----- */
.ui-crdc__body { min-width: 0; overflow-wrap: anywhere; }
.ui-crdc__foot { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; min-width: 0; min-height: 28px; font-size: 12px; line-height: 16px; color: var(--ui-crdc-muted); }

/* ----- Interactive: the whole card is a click target ----- */
.ui-crdc[data-interactive] { cursor: pointer; }
.ui-crdc[data-interactive]:hover { box-shadow: var(--ui-crdc-shadow-hover); }
/* The title's link or button reads like the title and stretches over the whole card */
.ui-crdc[data-interactive] .ui-crdc__title :is(a, button) {
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  color: inherit;
  text-align: inherit;
  text-decoration: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.ui-crdc[data-interactive] .ui-crdc__title :is(a, button)::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: var(--ui-crdc-radius);
}
/* Other controls in the card stay clickable above the stretched title */
.ui-crdc[data-interactive] :is(a, button, input, select, textarea, label, summary, [tabindex]):not(.ui-crdc__title *) {
  position: relative;
  z-index: 1;
}
/* The ring goes around the whole card, not the title text */
.ui-crdc[data-interactive] .ui-crdc__title :is(a, button):focus-visible { outline: none; }
.ui-crdc[data-interactive] .ui-crdc__title :is(a, button):focus-visible::after {
  outline: 2px solid var(--ui-crdc-focus);
  outline-offset: 2px;
}

/* ----- Selected: a gray fill and a firmer edge, no colored ring ----- */
.ui-crdc[data-selected] { background: var(--ui-crdc-selected); box-shadow: var(--ui-crdc-shadow-selected); }
.ui-crdc[data-selected][data-interactive]:hover { box-shadow: var(--ui-crdc-shadow-selected); }

/* Touch screens: no hover lift that sticks after a tap */
@media (hover: none) {
  .ui-crdc[data-interactive]:hover:not([data-selected]) { box-shadow: var(--ui-crdc-shadow); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-crdc { transition: none; }
}
/* Windows high contrast: shadows are dropped \u2013 a border keeps the card's edge */
@media (forced-colors: active) {
  .ui-crdc { border: 1px solid CanvasText; }
  .ui-crdc[data-selected] { border: 2px solid Highlight; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-crdc {
  --ui-crdc-surface: var(--aui-surface, #1b1b1e);
  --ui-crdc-strong: var(--aui-ink, #ffffff);
  --ui-crdc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-crdc-muted: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-crdc-shadow: var(--aui-shadow-card, 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.1)), 0 1px 2px rgba(0, 0, 0, 0.4));
  --ui-crdc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.16)), 0 2px 6px rgba(0, 0, 0, 0.4);
  --ui-crdc-selected: color-mix(in srgb, var(--ui-crdc-ink) 6%, var(--ui-crdc-surface));
  --ui-crdc-shadow-selected: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-crdc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;var Gt=O(me(),1),Ge=O(ee(),1);function Di({label:e,description:t,indeterminate:a=!1,error:i,variant:n="plain",className:r,id:o,disabled:s,ref:l,"aria-describedby":p,...c}){let v=(0,Gt.useId)(),b=o??`${v}-input`,f=`${v}-desc`,T=`${v}-error`,M=(0,Gt.useRef)(null),y=i!=null&&typeof i!="boolean"&&i!=="";return(0,Gt.useEffect)(()=>{M.current&&(M.current.indeterminate=a)},[a]),(0,Ge.jsxs)("div",{className:["ui-chkc",r].filter(Boolean).join(" "),"data-variant":n==="card"?"card":"plain","data-invalid":i?!0:void 0,"data-disabled":s||void 0,children:[(0,Ge.jsx)("style",{href:"ui-checkbox-clean",precedence:"default",children:ho}),(0,Ge.jsxs)("label",{className:"ui-chkc__row",htmlFor:b,children:[(0,Ge.jsxs)("span",{className:"ui-chkc__control",children:[(0,Ge.jsx)("input",{...c,ref:x=>{M.current=x,x&&(x.indeterminate=a),typeof l=="function"?l(x):l&&(l.current=x)},id:b,type:"checkbox",className:"ui-chkc__input",disabled:s,"aria-invalid":i?!0:void 0,"aria-describedby":[p,t?f:null,y?T:null].filter(Boolean).join(" ")||void 0,"data-indeterminate":a||void 0}),(0,Ge.jsx)("span",{className:"ui-chkc__box","aria-hidden":"true",children:(0,Ge.jsxs)("svg",{className:"ui-chkc__mark",viewBox:"0 0 16 16",width:"16",height:"16",children:[(0,Ge.jsx)("path",{className:"ui-chkc__tick",d:"M4 8.5 6.75 11.25 12 5",pathLength:1}),(0,Ge.jsx)("path",{className:"ui-chkc__dash",d:"M4.5 8h7",pathLength:1})]})})]}),(e!=null||t!=null)&&(0,Ge.jsxs)("span",{className:"ui-chkc__text",children:[e!=null&&(0,Ge.jsx)("span",{className:"ui-chkc__label",children:e}),t!=null&&(0,Ge.jsx)("span",{className:"ui-chkc__desc",id:f,children:t})]})]}),y&&(0,Ge.jsx)("p",{className:"ui-chkc__error",id:T,"aria-live":"polite",children:i})]})}var ho=`
/* Colors and motion as variables \u2013 override them on .ui-chkc (see Theming in the docs) */
.ui-chkc {
  --ui-chkc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-chkc-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-chkc-surface: var(--aui-surface, #ffffff);
  --ui-chkc-edge: var(--aui-border-strong, rgba(0, 0, 0, 0.18));
  --ui-chkc-edge-hover: rgba(0, 0, 0, 0.32);
  --ui-chkc-fill: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-chkc-on-fill: var(--aui-on-primary, #ffffff);
  --ui-chkc-card-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-chkc-card-shadow-hover: 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 4px 12px -6px rgba(0, 0, 0, 0.09), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-chkc-card-shadow-on: 0 0 0 0.5px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-chkc-card-wash: rgba(0, 0, 0, 0.025);
  --ui-chkc-danger: var(--aui-danger, #c4320a);
  --ui-chkc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-chkc-ease: cubic-bezier(0.22, 1, 0.36, 1);

  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-chkc-ink);
  -webkit-font-smoothing: antialiased;
}

.ui-chkc__row { display: flex; align-items: flex-start; gap: 10px; min-width: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.ui-chkc[data-disabled] .ui-chkc__row { cursor: not-allowed; opacity: 0.5; }

/* The box sits on the first line of the label, centered on it */
.ui-chkc__control { position: relative; display: grid; flex: none; place-items: center; width: 16px; height: 20px; }
/* The real input covers the box (and a bit more, for touch) \u2013 invisible, but it takes the clicks and the focus */
.ui-chkc__input { position: absolute; inset: -6px; width: calc(100% + 12px); height: calc(100% + 12px); margin: 0; opacity: 0; cursor: inherit; }
.ui-chkc__box {
  display: grid;
  place-items: center;
  width: 16px;
  height: 16px;
  box-sizing: border-box;
  border-radius: 4.5px;
  background: var(--ui-chkc-surface);
  box-shadow: inset 0 0 0 1px var(--ui-chkc-edge), 0 1px 1px rgba(0, 0, 0, 0.04);
  color: var(--ui-chkc-on-fill);
  pointer-events: none;
  transition: background-color 160ms ease, box-shadow 160ms ease, transform 160ms var(--ui-chkc-ease);
}
.ui-chkc__row:hover .ui-chkc__input:not(:checked):not(:indeterminate):not(:disabled) + .ui-chkc__box { box-shadow: inset 0 0 0 1px var(--ui-chkc-edge-hover), 0 1px 1px rgba(0, 0, 0, 0.04); }
.ui-chkc__input:active:not(:disabled) + .ui-chkc__box { transform: scale(0.9); }
.ui-chkc__input:is(:checked, :indeterminate) + .ui-chkc__box { background: var(--ui-chkc-fill); box-shadow: none; }
.ui-chkc__input:focus-visible + .ui-chkc__box { outline: 2px solid var(--ui-chkc-focus); outline-offset: 2px; }
.ui-chkc[data-invalid] .ui-chkc__input:not(:checked) + .ui-chkc__box { box-shadow: inset 0 0 0 1px var(--ui-chkc-danger); }

/* The check draws itself; the dash grows from the middle */
.ui-chkc__mark { display: block; width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.ui-chkc__tick, .ui-chkc__dash { stroke-dasharray: 1; stroke-dashoffset: 1; }
.ui-chkc__input:checked:not(:indeterminate) + .ui-chkc__box .ui-chkc__tick { stroke-dashoffset: 0; transition: stroke-dashoffset 260ms 40ms var(--ui-chkc-ease); }
.ui-chkc__input:indeterminate + .ui-chkc__box .ui-chkc__dash { stroke-dashoffset: 0; transition: stroke-dashoffset 200ms var(--ui-chkc-ease); }

.ui-chkc__text { display: grid; min-width: 0; }
.ui-chkc__label { color: var(--ui-chkc-ink); overflow-wrap: anywhere; }
.ui-chkc__desc { font-size: 12px; line-height: 16px; color: var(--ui-chkc-subtle); overflow-wrap: anywhere; }
.ui-chkc__error { margin: 0 0 0 26px; font-size: 12px; line-height: 16px; color: var(--ui-chkc-danger); overflow-wrap: anywhere; animation: ui-chkc-message 260ms var(--ui-chkc-ease); }

/* Card: a bordered row, clickable as a whole \u2013 a soft shadow on hover; checked, it takes a faint gray fill (no dark edge) */
.ui-chkc[data-variant="card"] .ui-chkc__row {
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--ui-chkc-surface);
  box-shadow: var(--ui-chkc-card-shadow);
  transition: box-shadow 200ms ease, background-color 200ms ease;
}
.ui-chkc[data-variant="card"]:not([data-disabled]) .ui-chkc__row:hover { box-shadow: var(--ui-chkc-card-shadow-hover); }
.ui-chkc[data-variant="card"] .ui-chkc__row:has(.ui-chkc__input:checked) { background: var(--ui-chkc-card-wash); box-shadow: var(--ui-chkc-card-shadow-on); }
.ui-chkc[data-variant="card"]:not([data-disabled]) .ui-chkc__row:has(.ui-chkc__input:checked):hover { box-shadow: var(--ui-chkc-card-shadow-hover); }
.ui-chkc[data-variant="card"] .ui-chkc__label { font-weight: 500; }
.ui-chkc[data-variant="card"] .ui-chkc__error { margin-left: 2px; }

/* Touch screens: 16px text and a bigger box */
@media (pointer: coarse) {
  .ui-chkc { font-size: 15px; line-height: 22px; }
  .ui-chkc__control { width: 20px; height: 22px; }
  .ui-chkc__box { width: 20px; height: 20px; border-radius: 5.5px; }
  .ui-chkc__mark { width: 18px; height: 18px; }
}

@keyframes ui-chkc-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-chkc *, .ui-chkc__row { transition-duration: 1ms !important; animation-duration: 1ms !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-chkc {
  --ui-chkc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-chkc-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-chkc-surface: var(--aui-surface, #1c1c1e);
  --ui-chkc-edge: var(--aui-border-strong, rgba(255, 255, 255, 0.22));
  --ui-chkc-edge-hover: rgba(255, 255, 255, 0.36);
  --ui-chkc-fill: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-chkc-on-fill: var(--aui-on-primary, #161618);
  --ui-chkc-card-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-chkc-card-shadow-hover: 0 0 0 0.5px rgba(255, 255, 255, 0.16), 0 6px 14px -6px rgba(0, 0, 0, 0.45);
  --ui-chkc-card-shadow-on: 0 0 0 0.5px rgba(255, 255, 255, 0.18), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-chkc-card-wash: rgba(255, 255, 255, 0.045);
  --ui-chkc-danger: var(--aui-danger, #ff8a7a);
  --ui-chkc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;var ft=O(me(),1),Pe=O(ee(),1);function bo({code:e,language:t,filename:a,showLineNumbers:i=!1,highlightLines:n,wrap:r=!1,maxHeight:o,copyable:s=!0,onCopy:l,className:p,style:c}){let v=typeof e=="string"?e:e==null?"":String(e),b=v.replace(/\r\n?/g,`
`).replace(/\n$/,""),f=_o(t),T=(0,ft.useMemo)(()=>No(Eo(b,f)),[b,f]),M=(0,ft.useMemo)(()=>new Set(Array.isArray(n)?n:[]),[n]),y=a||wo(t),x=(0,ft.useRef)(null),[S,I]=(0,ft.useState)(!1),[_,D]=(0,ft.useState)(!1);(0,ft.useLayoutEffect)(()=>{let R=x.current;if(!R)return;let C=()=>I(R.scrollWidth>R.clientWidth+1||R.scrollHeight>R.clientHeight+1);C();let z=new ResizeObserver(C);return z.observe(R),R.firstElementChild&&z.observe(R.firstElementChild),()=>z.disconnect()},[b,r,o,i]),(0,ft.useEffect)(()=>{if(!_)return;let R=window.setTimeout(()=>D(!1),1400);return()=>window.clearTimeout(R)},[_]);let j=()=>Mo(v).then(R=>{R&&(D(!0),l?.(v))}),h=!!y||s,E=String(T.length).length;return(0,Pe.jsxs)("figure",{className:["ui-codec",p].filter(Boolean).join(" "),"data-wrap":r||void 0,"data-numbers":i||void 0,style:{...c,"--ui-codec-digits":E},children:[(0,Pe.jsx)("style",{href:"ui-code-block-clean",precedence:"default",children:Co}),h&&(0,Pe.jsxs)("figcaption",{className:"ui-codec__head",children:[(0,Pe.jsx)("span",{className:"ui-codec__label",dir:"auto",title:y||void 0,children:y}),s&&(0,Pe.jsxs)("button",{type:"button",className:"ui-codec__copy","data-copied":_||void 0,"aria-label":_?X("aui.copied"):X("aui.copyCode"),title:_?X("aui.copied"):X("aui.copyCode"),onClick:j,children:[(0,Pe.jsxs)("svg",{className:"ui-codec__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[(0,Pe.jsx)("rect",{x:"5.5",y:"5.5",width:"8.5",height:"8.5",rx:"2"}),(0,Pe.jsx)("path",{d:"M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25"})]}),(0,Pe.jsx)("svg",{className:"ui-codec__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:(0,Pe.jsx)("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9"})})]})]}),s&&(0,Pe.jsx)("span",{className:"ui-codec__sr",role:"status",children:_?X("aui.copied"):""}),(0,Pe.jsx)("div",{ref:x,className:"ui-codec__scroll",style:o!=null?{maxHeight:o}:void 0,tabIndex:S?0:void 0,role:S?"region":void 0,"aria-label":S?X("aui.codeRegion",{label:y||X("aui.code")}):void 0,children:(0,Pe.jsx)("pre",{className:"ui-codec__pre",dir:"ltr",children:(0,Pe.jsx)("code",{className:"ui-codec__code",children:T.map((R,C)=>(0,Pe.jsxs)("span",{className:"ui-codec__line","data-marked":M.has(C+1)||void 0,children:[i&&(0,Pe.jsx)("span",{className:"ui-codec__ln","aria-hidden":"true",children:C+1}),(0,Pe.jsx)("span",{className:"ui-codec__text",children:R.map(([z,u],g)=>z?(0,Pe.jsx)("span",{className:`ui-codec__t-${z}`,children:u},g):u)})]},C))})})})]})}var vo={ts:"js",tsx:"js",typescript:"js",js:"js",jsx:"js",javascript:"js",mjs:"js",cjs:"js",json:"json",jsonc:"json",bash:"bash",sh:"bash",shell:"bash",zsh:"bash",console:"bash",python:"python",py:"python"},xo={ts:"TypeScript",typescript:"TypeScript",tsx:"TSX",js:"JavaScript",javascript:"JavaScript",jsx:"JSX",mjs:"JavaScript",cjs:"JavaScript",json:"JSON",jsonc:"JSON",bash:"Bash",sh:"Shell",shell:"Shell",zsh:"Zsh",console:"Terminal",python:"Python",py:"Python"},_o=e=>e?vo[e.toLowerCase()]??null:null,wo=e=>e?xo[e.toLowerCase()]??e:"",qa="(?![\\s\\S])",Bi=`\\/\\*[\\s\\S]*?(?:\\*\\/|${qa})`,yo={js:[["com",`\\/\\/[^\\n]*|${Bi}`],["str","\"(?:[^\"\\\\\\n]|\\\\.)*\"?|'(?:[^'\\\\\\n]|\\\\.)*'?|`(?:[^`\\\\]|\\\\[\\s\\S])*`?"],["num","\\b0[xXbBoO][\\da-fA-F_]+n?\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?n?\\b"],["lit","\\b(?:true|false|null|undefined|NaN|Infinity)\\b"],["kw","\\b(?:abstract|as|async|await|break|case|catch|class|const|continue|debugger|declare|default|delete|do|else|enum|export|extends|finally|for|from|function|if|implements|import|in|instanceof|interface|keyof|let|new|of|private|protected|public|readonly|return|satisfies|static|super|switch|this|throw|try|type|typeof|var|void|while|with|yield)\\b"],["fn","(?<![\\w$])[A-Za-z_$][\\w$]*(?=\\s*\\()"]],json:[["com",`\\/\\/[^\\n]*|${Bi}`],["key",'"(?:[^"\\\\\\n]|\\\\.)*"(?=\\s*:)'],["str",'"(?:[^"\\\\\\n]|\\\\.)*"?'],["num","-?\\b\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b"],["lit","\\b(?:true|false|null)\\b"]],bash:[["com","(?<![^\\s;|&(])#[^\\n]*"],["str",`"(?:[^"\\\\]|\\\\[\\s\\S])*"?|'[^']*'?`],["var","\\$\\{[^}\\n]*\\}?|\\$[A-Za-z_]\\w*|\\$[0-9@#?*$!-]"],["kw","\\b(?:if|then|else|elif|fi|for|in|do|done|while|until|case|esac|function|return|export|local|readonly|unset|exit)\\b"],["fn","(?<=^[ \\t]*|[|;&(][ \\t]*)[A-Za-z_.\\/~][\\w.\\/~+-]*(?![\\w=])"]],python:[["com","#[^\\n]*"],["str",`(?:\\b[rRbBuUfF]{1,2})?(?:"""[\\s\\S]*?(?:"""|${qa})|'''[\\s\\S]*?(?:'''|${qa})|"(?:[^"\\\\\\n]|\\\\.)*"?|'(?:[^'\\\\\\n]|\\\\.)*'?)`],["fn","@[A-Za-z_][\\w.]*"],["num","\\b0[xXoObB][\\da-fA-F_]+\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?j?\\b"],["lit","\\b(?:True|False|None|self|cls)\\b"],["kw","\\b(?:and|as|assert|async|await|break|case|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|match|nonlocal|not|or|pass|raise|return|try|while|with|yield)\\b"],["fn","\\b[A-Za-z_]\\w*(?=\\s*\\()"]]},Fi=new Map;function ko(e){let t=Fi.get(e);if(!t){let a=yo[e];t={re:new RegExp(a.map(([,i])=>`(${i})`).join("|"),"gm"),kinds:a.map(([i])=>i)},Fi.set(e,t)}return t}function Eo(e,t){if(!t||!e)return[[null,e]];let{re:a,kinds:i}=ko(t);a.lastIndex=0;let n=[],r=0,o;for(;o=a.exec(e);){if(!o[0]){a.lastIndex++;continue}o.index>r&&n.push([null,e.slice(r,o.index)]);let s=o.findIndex((l,p)=>p>0&&l!==void 0);n.push([i[s-1]??null,o[0]]),r=o.index+o[0].length}return r<e.length&&n.push([null,e.slice(r)]),n}function No(e){let t=[[]];for(let[a,i]of e)i.split(`
`).forEach((n,r)=>{r&&t.push([]),n&&t[t.length-1].push([a,n])});return t}async function Mo(e){try{return await navigator.clipboard.writeText(e),!0}catch{let t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.cssText="position:fixed;opacity:0;pointer-events:none",document.body.appendChild(t),t.select();let a=!1;try{a=document.execCommand("copy")}catch{a=!1}return t.remove(),a}}var Co=`
/* Colors as variables \u2013 override them on .ui-codec (see Theming in the docs) */
.ui-codec {
  --ui-codec-bg: #fafafa;
  --ui-codec-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-codec-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-codec-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-codec-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-codec-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-codec-wash: rgba(0, 0, 0, 0.04);
  --ui-codec-mark: rgba(0, 96, 226, 0.06);
  --ui-codec-mark-edge: rgba(0, 96, 226, 0.5);
  --ui-codec-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-codec-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-codec-mono: var(--aui-font-mono, ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace);
  /* Tokens */
  --ui-codec-com: rgba(0, 0, 0, 0.42);
  --ui-codec-str: #0b8576;
  --ui-codec-kw: #8a35d6;
  --ui-codec-num: #b25e00;
  --ui-codec-lit: #b25e00;
  --ui-codec-fn: #1f63c9;
  --ui-codec-key: rgba(0, 0, 0, 0.88);
  --ui-codec-var: #1f63c9;

  box-sizing: border-box;
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  margin: 0;
  overflow: hidden;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--ui-codec-bg);
  box-shadow: 0 0 0 0.5px var(--ui-codec-line);
  color: var(--ui-codec-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  -webkit-font-smoothing: antialiased;
}
.ui-codec *, .ui-codec *::before, .ui-codec *::after { box-sizing: border-box; }

/* Header: the name on the left, copy on the right \u2013 36px, the button as far from the right edge as from the top */
.ui-codec__head {
  position: relative;
  display: flex;
  flex: none;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 6px 0 14px;
  box-shadow: inset 0 -0.5px 0 var(--ui-codec-line);
}
.ui-codec__label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  color: var(--ui-codec-muted);
  white-space: nowrap;
  text-overflow: ellipsis;
}
.ui-codec__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* Copy: a quiet ghost button; the copy glyph blurs into a check */
.ui-codec__copy {
  all: unset;
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  color: var(--ui-codec-icon);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-codec__copy svg {
  position: absolute;
  width: 15px;
  height: 15px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: opacity 200ms ease, transform 320ms var(--ui-codec-ease), filter 200ms ease;
}
.ui-codec__copy-icon rect { fill: currentColor; stroke: none; }
.ui-codec__copy .ui-codec__copy-done { opacity: 0; transform: scale(0.6); filter: blur(2px); stroke-width: 1.7; }
.ui-codec__copy[data-copied] { color: var(--ui-codec-ink); }
.ui-codec__copy[data-copied] .ui-codec__copy-icon { opacity: 0; transform: scale(0.6); filter: blur(2px); }
.ui-codec__copy[data-copied] .ui-codec__copy-done { opacity: 1; transform: none; filter: none; }
.ui-codec__copy:focus-visible { outline: 2px solid var(--ui-codec-focus); outline-offset: 2px; }
@media (hover: hover) {
  .ui-codec__copy:hover { background: var(--ui-codec-wash); color: var(--ui-codec-ink); }
}

/* The code: scrolls sideways (or wraps) and, past maxHeight, down \u2013 never wider than its container */
.ui-codec__scroll {
  position: relative;
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  overflow: auto;
  overscroll-behavior-x: contain;
  scrollbar-width: thin;
  scrollbar-color: rgba(0, 0, 0, 0.16) transparent;
}
.ui-codec__scroll:focus-visible { outline: 2px solid var(--ui-codec-focus); outline-offset: -2px; }
.ui-codec__pre {
  margin: 0;
  padding: 10px 0;
  font-family: var(--ui-codec-mono);
  font-size: 12px;
  line-height: 20px;
  color: var(--ui-codec-ink);
  tab-size: 2;
  text-align: left;
}
.ui-codec__code { display: block; width: max-content; min-width: 100%; font: inherit; }
.ui-codec[data-wrap] .ui-codec__code { width: auto; }

.ui-codec__line { display: flex; min-height: 20px; padding: 0 14px; }
.ui-codec__text { flex: 1 0 auto; white-space: pre; }
.ui-codec[data-wrap] .ui-codec__text { flex: 1 1 auto; min-width: 0; white-space: pre-wrap; overflow-wrap: anywhere; }
.ui-codec__line[data-marked] { background: var(--ui-codec-mark); box-shadow: inset 2px 0 0 var(--ui-codec-mark-edge); }

/* Line numbers stay in place while long lines scroll sideways */
.ui-codec[data-numbers] .ui-codec__line { padding-left: 0; }
.ui-codec__ln {
  position: sticky;
  left: 0;
  z-index: 1;
  flex: none;
  min-width: calc(var(--ui-codec-digits, 2) * 1ch + 30px);
  padding: 0 14px 0 16px;
  background: var(--ui-codec-bg);
  color: var(--ui-codec-faint);
  text-align: right;
  font-variant-numeric: tabular-nums;
  -webkit-user-select: none;
  user-select: none;
}
.ui-codec__line[data-marked] .ui-codec__ln {
  background: linear-gradient(var(--ui-codec-mark), var(--ui-codec-mark)), var(--ui-codec-bg);
  box-shadow: inset 2px 0 0 var(--ui-codec-mark-edge);
  color: var(--ui-codec-muted);
}

.ui-codec__t-com { color: var(--ui-codec-com); }
.ui-codec__t-str { color: var(--ui-codec-str); }
.ui-codec__t-kw { color: var(--ui-codec-kw); }
.ui-codec__t-num { color: var(--ui-codec-num); }
.ui-codec__t-lit { color: var(--ui-codec-lit); }
.ui-codec__t-fn { color: var(--ui-codec-fn); }
.ui-codec__t-key { color: var(--ui-codec-key); }
.ui-codec__t-var { color: var(--ui-codec-var); }

/* Touch screens: a bigger hit area around the copy button, the look stays */
@media (pointer: coarse) {
  .ui-codec__copy::after { content: ""; position: absolute; inset: -6px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-codec__copy, .ui-codec__copy svg { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-codec {
  --ui-codec-bg: #1c1c1e;
  --ui-codec-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-codec-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-codec-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-codec-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.28));
  --ui-codec-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-codec-wash: rgba(255, 255, 255, 0.06);
  --ui-codec-mark: rgba(77, 141, 255, 0.1);
  --ui-codec-mark-edge: rgba(77, 141, 255, 0.6);
  --ui-codec-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-codec-com: rgba(255, 255, 255, 0.38);
  --ui-codec-str: #4fc3b4;
  --ui-codec-kw: #cfaef5;
  --ui-codec-num: #f2a15c;
  --ui-codec-lit: #f2a15c;
  --ui-codec-fn: #7cb4ff;
  --ui-codec-key: rgba(255, 255, 255, 0.9);
  --ui-codec-var: #7cb4ff;
}
:where(.dark, [data-theme="dark"]) .ui-codec__scroll { scrollbar-color: rgba(255, 255, 255, 0.18) transparent; }
`;var Ee=O(me(),1),Ne=O(ee(),1);function To({open:e,defaultOpen:t,onOpenChange:a,trigger:i,title:n,description:r,size:o="md",width:s,initialFocus:l,contained:p,children:c,footer:v,closeOnBackdrop:b=!0,closeButton:f=!0,closeLabel:T=X("aui.close"),...M}){let[y,x,S]=$i(e,t,a);return(0,Ne.jsxs)(Ne.Fragment,{children:[qi(i,y,x,S),(0,Ne.jsx)(Wi,{...M,open:y,onDismiss:()=>x(!1),title:n,description:r,size:o,width:s,initialFocus:l,contained:p,closeOnBackdrop:b,opener:S,close:f?{label:T,onClick:()=>x(!1)}:void 0,footer:v,children:c})]})}function Lo({open:e,defaultOpen:t,onOpenChange:a,trigger:i,title:n,description:r,size:o="sm",width:s,initialFocus:l,contained:p,children:c,confirmLabel:v=X("aui.confirm"),cancelLabel:b=X("aui.cancel"),onConfirm:f,onCancel:T,danger:M,...y}){let[x,S,I]=$i(e,t,a),[_,D]=(0,Ee.useState)(!1),j=(0,Ee.useRef)(null),h=()=>{_||(T?.(),S(!1))},E=async()=>{if(_)return;let R=f?.();if(!R||typeof R.then!="function")return S(!1);D(!0);try{await R,S(!1)}catch{}finally{D(!1)}};return(0,Ne.jsxs)(Ne.Fragment,{children:[qi(i,x,S,I),(0,Ne.jsx)(Wi,{...y,alert:!0,open:x,onDismiss:h,title:n,description:r,size:o,width:s,initialFocus:l??j,contained:p,closeOnBackdrop:!1,busy:_,opener:I,footer:(0,Ne.jsxs)(Ne.Fragment,{children:[(0,Ne.jsx)("button",{ref:j,type:"button",className:"ui-dlgc__btn",disabled:_,onClick:h,children:b}),(0,Ne.jsxs)("button",{type:"button",className:"ui-dlgc__btn","data-tone":M?"danger":"primary","data-busy":_||void 0,"aria-disabled":_||void 0,onClick:E,children:[(0,Ne.jsx)("span",{className:"ui-dlgc__btn-label",children:v}),_&&(0,Ne.jsx)("span",{className:"ui-dlgc__spin","aria-hidden":"true"})]})]}),children:c})]})}var ja=200;function Wi({open:e,onDismiss:t,title:a,description:i,size:n="md",width:r,initialFocus:o,contained:s,closeOnBackdrop:l,opener:p,alert:c,busy:v,close:b,footer:f,children:T,className:M,style:y,...x}){let S=(0,Ee.useId)(),I=`${S}-title`,_=`${S}-desc`,D=(0,Ee.useRef)(null),j=(0,Ee.useRef)(null),h=(0,Ee.useRef)(t);h.current=t;let E=(0,Ee.useRef)(v);E.current=v;let R=(0,Ee.useRef)(e),[C,z]=(0,Ee.useState)(e),[u,g]=(0,Ee.useState)(!1),[k,q]=(0,Ee.useState)(e);e!==k&&(q(e),e?(z(!0),g(!1)):C&&g(!0)),(0,Ee.useEffect)(()=>{if(!u)return;let N=window.setTimeout(()=>{z(!1),g(!1)},Oi()?0:ja);return()=>window.clearTimeout(N)},[u]),(0,Ee.useLayoutEffect)(()=>{let N=D.current;if(!C||!N)return;let H=p.current??document.activeElement;p.current=null;let K=!s;N.open||(K?N.showModal():N.show()),K&&Ro(),(K||!R.current)&&(o?.current??N.querySelector("[data-autofocus]")??Va(N.querySelector(".ui-dlgc__body"))??Va(N.querySelector(".ui-dlgc__foot"))??Va(N)??j.current)?.focus({preventScroll:!0}),R.current=!1;let F=Z=>{Z.preventDefault(),E.current||h.current()},$=()=>{if(!N.open){if(!E.current)return h.current();K?N.showModal():N.show()}},G=Z=>{Z.key==="Escape"&&(Z.stopPropagation(),!K&&!Z.defaultPrevented&&F(Z)),Z.key==="Tab"&&!K&&Ao(Z,N)};return N.addEventListener("cancel",F),N.addEventListener("close",$),N.addEventListener("keydown",G),()=>{N.removeEventListener("cancel",F),N.removeEventListener("close",$),N.removeEventListener("keydown",G);let Z=N.contains(document.activeElement);N.open&&N.close(),K&&zo();let d=document.activeElement;H?.isConnected&&(Z||!d||d===document.body)&&H.focus({preventScroll:!0})}},[C]);let w=(0,Ee.useRef)(!1),B=N=>{let H=w.current&&N.target===N.currentTarget;if(w.current=!1,!(!H||u)){if(l&&!v)return h.current();Oi()||j.current?.animate([{transform:"scale(1)"},{transform:"scale(1.012)"},{transform:"scale(1)"}],{duration:240,easing:"ease-out"})}};if(!C)return null;let A=r!=null?{"--ui-dlgc-w":typeof r=="number"?`${r}px`:r}:void 0;return(0,Ne.jsxs)("dialog",{...x,ref:D,className:["ui-dlgc",M].filter(Boolean).join(" "),style:y,role:c?"alertdialog":x.role,"aria-modal":s?!0:void 0,"aria-labelledby":I,"aria-describedby":ba(i)?_:x["aria-describedby"],"aria-busy":v||void 0,"data-contained":s||void 0,"data-leaving":u||void 0,onPointerDown:N=>w.current=N.target===N.currentTarget,onClick:B,children:[(0,Ne.jsx)("style",{href:"ui-dialog-clean",precedence:"default",children:Po}),(0,Ne.jsxs)("div",{ref:j,className:"ui-dlgc__panel","data-size":n,"data-alert":c||void 0,tabIndex:-1,style:A,children:[(0,Ne.jsxs)("div",{className:"ui-dlgc__head",children:[(0,Ne.jsxs)("div",{className:"ui-dlgc__heading",children:[(0,Ne.jsx)("h2",{className:"ui-dlgc__title",id:I,children:a}),ba(i)&&(0,Ne.jsx)("p",{className:"ui-dlgc__desc",id:_,children:i})]}),b&&(0,Ne.jsx)("button",{type:"button",className:"ui-dlgc__close","aria-label":b.label,title:b.label,onClick:b.onClick,children:(0,Ne.jsx)("svg",{viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",focusable:"false",children:(0,Ne.jsx)("path",{d:"M18 6L6.00081 17.9992M17.9992 18L6 6.00085",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round"})})})]}),ba(T)&&(0,Ne.jsx)("div",{className:"ui-dlgc__body",children:T}),ba(f)&&(0,Ne.jsx)("div",{className:"ui-dlgc__foot",children:f})]})]})}function $i(e,t,a){let[i,n]=(0,Ee.useState)(t??!1),r=(0,Ee.useRef)(null),o=e!==void 0,s=o?e:i;return[s,p=>{p!==s&&(o||n(p),a?.(p))},r]}function qi(e,t,a,i){return e&&!(0,Ee.isValidElement)(e)&&(e=Ee.Children.toArray(e)[0]),(0,Ee.isValidElement)(e)?(0,Ee.cloneElement)(e,{"aria-haspopup":"dialog","aria-expanded":t,onClick:n=>{e.props.onClick?.(n),!n.defaultPrevented&&(i.current=n.currentTarget,a(!0))}}):null}var ba=e=>e!=null&&typeof e!="boolean"&&e!=="",Oi=()=>typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,So="input, textarea, select, button, [href], [tabindex], [contenteditable='true']",Vi=e=>e?[...e.querySelectorAll(So)].filter(t=>t.tabIndex>=0&&!t.disabled&&t.getClientRects().length>0):[],Va=e=>Vi(e)[0]??null;function Ao(e,t){let a=Vi(t);if(!a.length)return e.preventDefault();let i=a[0],n=a[a.length-1],r=document.activeElement,o=!r||!a.includes(r);e.shiftKey&&(r===i||o)?(e.preventDefault(),n.focus()):!e.shiftKey&&(r===n||o)&&(e.preventDefault(),i.focus())}var Ua=0,aa=null;function Ro(){if(Ua++>0)return;let e=document.documentElement,t=window.innerWidth-e.clientWidth;aa={overflow:e.style.overflow,gutter:e.style.scrollbarGutter},e.style.overflow="hidden",t>0&&(e.style.scrollbarGutter="stable")}function zo(){if(--Ua>0||!aa)return;Ua=0;let e=document.documentElement;e.style.overflow=aa.overflow,e.style.scrollbarGutter=aa.gutter,aa=null}var Po=`
/* Colors and motion as variables \u2013 override them on .ui-dlgc (see Theming in the docs) */
.ui-dlgc {
  --ui-dlgc-scrim: rgba(0, 0, 0, 0.16);
  --ui-dlgc-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-dlgc-strong: var(--aui-ink, #000000);
  --ui-dlgc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-dlgc-text: rgba(0, 0, 0, 0.61);
  --ui-dlgc-icon: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-dlgc-line: var(--aui-border, rgba(0, 0, 0, 0.07));
  --ui-dlgc-wash: rgba(0, 0, 0, 0.04);
  --ui-dlgc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 24px 48px -12px rgba(0, 0, 0, 0.22), 0 4px 12px -4px rgba(0, 0, 0, 0.06));
  --ui-dlgc-btn: var(--aui-surface, #ffffff);
  --ui-dlgc-btn-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-dlgc-btn-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 3px 0 rgba(0, 0, 0, 0.07);
  --ui-dlgc-solid: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-dlgc-solid-hover: rgba(0, 0, 0, 0.8);
  --ui-dlgc-on-solid: var(--aui-on-primary, #fcfcfc);
  --ui-dlgc-danger: var(--aui-danger, #c4320a);
  --ui-dlgc-danger-bg: rgba(240, 68, 56, 0.08);
  --ui-dlgc-danger-bg-hover: rgba(240, 68, 56, 0.13);
  --ui-dlgc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-dlgc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* The layer: the whole window (or its frame when contained), dimmed, the card in the middle */
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  max-width: none;
  max-height: none;
  margin: 0;
  padding: 24px 16px;
  border: 0;
  background: var(--ui-dlgc-scrim);
  color: var(--ui-dlgc-ink);
  overflow: hidden;
  overscroll-behavior: contain;
  container: ui-dlgc / size;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  text-align: start;
  -webkit-font-smoothing: antialiased;
  animation: ui-dlgc-scrim 180ms ease both;
}
.ui-dlgc:not([open]) { display: none; }
.ui-dlgc::backdrop { background: transparent; }
.ui-dlgc[data-contained] { position: absolute; z-index: 70; }
.ui-dlgc *, .ui-dlgc *::before, .ui-dlgc *::after { box-sizing: border-box; }

/* The card: white with a 0.5px edge and a soft drop; the header and the actions stay, the content scrolls */
.ui-dlgc__panel {
  --ui-dlgc-w: 480px;
  position: relative;
  display: flex;
  flex-direction: column;
  width: var(--ui-dlgc-w);
  max-width: 100%;
  max-height: 100%;
  min-height: 0;
  border-radius: calc(var(--aui-radius-lg, 10px) + 4px);
  background: var(--ui-dlgc-surface);
  box-shadow: var(--ui-dlgc-shadow);
  /* Normally only the content scrolls; when even the title and the actions don't fit (a short frame, a phone on its
     side) the whole card scrolls, so the actions stay reachable */
  overflow: hidden auto;
  animation: ui-dlgc-in 240ms var(--ui-dlgc-ease) both;
}
.ui-dlgc__panel[data-size="sm"] { --ui-dlgc-w: 400px; }
.ui-dlgc__panel[data-size="lg"] { --ui-dlgc-w: 720px; }
.ui-dlgc__panel:focus { outline: none; }

/* Title and quiet line; the \xD7 sits on the title's first line */
.ui-dlgc__head {
  display: flex;
  flex: none;
  align-items: flex-start;
  gap: 12px;
  padding-block: 16px 0;
  padding-inline: 20px 12px;
}
.ui-dlgc__head:not(:has(.ui-dlgc__close)) { padding-inline-end: 20px; }
.ui-dlgc__head:last-child { padding-bottom: 20px; }
.ui-dlgc__panel[data-alert] .ui-dlgc__head { padding-top: 20px; }
.ui-dlgc__heading { display: grid; flex: 1; gap: 4px; min-width: 0; }
.ui-dlgc__title { margin: 0; font-size: 15px; line-height: 22px; font-weight: 500; letter-spacing: -0.005em; color: var(--ui-dlgc-strong); overflow-wrap: anywhere; }
.ui-dlgc__desc { margin: 0; color: var(--ui-dlgc-text); overflow-wrap: anywhere; }

.ui-dlgc__close {
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: 28px;
  height: 28px;
  margin: -3px 0 0;
  padding: 0;
  border: 0;
  border-radius: var(--aui-radius, 6px);
  background: transparent;
  color: var(--ui-dlgc-icon);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease, transform 160ms var(--ui-dlgc-ease);
}
.ui-dlgc__close svg { display: block; width: 15px; height: 15px; }
.ui-dlgc__close:hover { background: var(--ui-dlgc-wash); color: var(--ui-dlgc-ink); }
.ui-dlgc__close:active { transform: scale(0.94); }

/*
 * The content scrolls between the fixed header and footer. A hairline shows at the top once it is scrolled and at
 * the bottom while there is more \u2013 drawn by covers that scroll along with the content, so no script is needed
 */
.ui-dlgc__body {
  flex: 1 1 auto;
  min-height: 0;
  padding: 12px 20px 20px;
  overflow: auto;
  overscroll-behavior: contain;
  overflow-wrap: anywhere;
  background:
    linear-gradient(var(--ui-dlgc-surface) 0 0) top / 100% 2px no-repeat local,
    linear-gradient(var(--ui-dlgc-surface) 0 0) bottom / 100% 2px no-repeat local,
    linear-gradient(var(--ui-dlgc-line) 0 0) top / 100% 1px no-repeat scroll,
    linear-gradient(var(--ui-dlgc-line) 0 0) bottom / 100% 1px no-repeat scroll,
    var(--ui-dlgc-surface);
}

/* The actions, aligned to the end; they wrap onto a second line rather than squeezing */
.ui-dlgc__foot {
  display: flex;
  flex: none;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 0 16px 16px;
}
.ui-dlgc__body + .ui-dlgc__foot { padding-top: 0; }
.ui-dlgc__head + .ui-dlgc__foot { padding-top: 20px; }

/* AlertDialog's own two buttons \u2013 the clean Button's secondary, dark chip and red fill */
.ui-dlgc__btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 28px;
  min-width: 0;
  max-width: 100%;
  margin: 0;
  padding: 0 10px;
  border: 0;
  border-radius: var(--aui-radius, 6px);
  background: var(--ui-dlgc-btn);
  box-shadow: var(--ui-dlgc-btn-shadow);
  color: var(--ui-dlgc-strong);
  font: inherit;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, box-shadow 140ms ease, color 140ms ease, transform 160ms var(--ui-dlgc-ease), opacity 140ms ease;
}
.ui-dlgc__btn:hover:not(:disabled) { box-shadow: var(--ui-dlgc-btn-shadow-hover); }
.ui-dlgc__btn[data-tone="primary"] { background: var(--ui-dlgc-solid); box-shadow: none; color: var(--ui-dlgc-on-solid); }
.ui-dlgc__btn[data-tone="primary"]:hover { background: var(--ui-dlgc-solid-hover); box-shadow: none; }
.ui-dlgc__btn[data-tone="danger"] { background: var(--ui-dlgc-danger-bg); box-shadow: none; color: var(--ui-dlgc-danger); }
.ui-dlgc__btn[data-tone="danger"]:hover { background: var(--ui-dlgc-danger-bg-hover); box-shadow: none; }
.ui-dlgc__btn:active:not(:disabled):not([data-busy]) { transform: scale(0.97); }
.ui-dlgc__btn:disabled { opacity: 0.4; cursor: default; }
.ui-dlgc__btn-label { overflow: hidden; text-overflow: ellipsis; }
/* Busy: the label keeps the width, a small arc turns in its place */
.ui-dlgc__btn[data-busy] { cursor: progress; }
.ui-dlgc__btn[data-busy] .ui-dlgc__btn-label { visibility: hidden; }
.ui-dlgc__spin {
  position: absolute;
  inset: 0;
  width: 14px;
  height: 14px;
  margin: auto;
  border: 1.5px solid currentColor;
  border-inline-end-color: transparent;
  border-radius: 50%;
  animation: ui-dlgc-turn 700ms linear infinite;
}

.ui-dlgc :is(.ui-dlgc__close, .ui-dlgc__btn):focus-visible {
  outline: 2px solid var(--ui-dlgc-focus);
  outline-offset: 2px;
}

/* The way out: the backdrop fades, the card shrinks a little as it goes */
.ui-dlgc[data-leaving] { pointer-events: none; animation: ui-dlgc-scrim-out ${ja}ms ease both; }
.ui-dlgc[data-leaving] .ui-dlgc__panel { animation: ui-dlgc-out 150ms ease-in both; }

@keyframes ui-dlgc-scrim { from { background-color: transparent; } }
@keyframes ui-dlgc-scrim-out { to { background-color: transparent; } }
@keyframes ui-dlgc-in { from { opacity: 0; transform: translateY(6px) scale(0.97); } }
@keyframes ui-dlgc-out { to { opacity: 0; transform: scale(0.98); } }
@keyframes ui-dlgc-sheet-in { from { transform: translateY(100%); } }
@keyframes ui-dlgc-sheet-out { to { transform: translateY(100%); } }
@keyframes ui-dlgc-turn { to { transform: rotate(1turn); } }

/*
 * Phones (or a narrow frame): a sheet from the bottom \u2013 full width, the actions within the thumb's reach and above
 * the home bar, the content scrolling under the title
 */
@container ui-dlgc (max-width: 520px) {
  .ui-dlgc__panel {
    /* Out over the layer's padding to the edges and the bottom; at least 40px of backdrop stay above it */
    width: calc(100% + 32px);
    max-width: none;
    max-height: calc(100% + 8px);
    margin: auto -16px -24px;
    border-end-start-radius: 0;
    border-end-end-radius: 0;
    animation: ui-dlgc-sheet-in 320ms var(--ui-dlgc-ease) both;
  }
  .ui-dlgc__foot, .ui-dlgc__head:last-child { padding-bottom: max(16px, env(safe-area-inset-bottom)); }
  .ui-dlgc__panel[data-alert] .ui-dlgc__btn { flex: 1 1 0; }
  .ui-dlgc[data-leaving] .ui-dlgc__panel { animation: ui-dlgc-sheet-out ${ja}ms cubic-bezier(0.4, 0, 1, 1) both; }
}

/* Touch screens: bigger targets \u2013 the look stays */
@media (pointer: coarse) {
  .ui-dlgc__btn { height: 36px; padding: 0 14px; }
  .ui-dlgc__close { width: 32px; height: 32px; margin: -5px -2px 0 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-dlgc, .ui-dlgc__panel, .ui-dlgc[data-leaving], .ui-dlgc[data-leaving] .ui-dlgc__panel { animation-duration: 1ms; }
  .ui-dlgc__spin { animation-duration: 1.6s; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-dlgc {
  --ui-dlgc-scrim: rgba(0, 0, 0, 0.5);
  --ui-dlgc-surface: var(--aui-overlay, var(--aui-surface, #1b1b1e));
  --ui-dlgc-strong: var(--aui-ink, #ffffff);
  --ui-dlgc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-dlgc-text: rgba(255, 255, 255, 0.62);
  --ui-dlgc-icon: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-dlgc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-dlgc-wash: rgba(255, 255, 255, 0.06);
  --ui-dlgc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.14)), 0 24px 48px -12px rgba(0, 0, 0, 0.6));
  --ui-dlgc-btn: #232326;
  --ui-dlgc-btn-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.12)), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-dlgc-btn-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.18)), 0 1px 3px rgba(0, 0, 0, 0.45);
  --ui-dlgc-solid: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-dlgc-solid-hover: rgba(255, 255, 255, 0.82);
  --ui-dlgc-on-solid: var(--aui-on-primary, #161618);
  --ui-dlgc-danger: var(--aui-danger, #ff8a7a);
  --ui-dlgc-danger-bg: rgba(255, 107, 95, 0.14);
  --ui-dlgc-danger-bg-hover: rgba(255, 107, 95, 0.2);
  --ui-dlgc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}

/* Hover of the dark chip follows its fill \u2013 also a brand color from --aui-primary */
@supports (color: color-mix(in srgb, red 50%, transparent)) {
  .ui-dlgc { --ui-dlgc-solid-hover: color-mix(in srgb, var(--ui-dlgc-solid) 91%, transparent); }
}
`;var ve=O(me(),1),ge=O(ee(),1);function Io({trigger:e,items:t,align:a="start",side:i="bottom",title:n,header:r,open:o,defaultOpen:s=!1,onOpenChange:l,menuClassName:p,width:c,empty:v=X("aui.nothingHere"),className:b,"aria-label":f}){let T=(0,ve.useId)(),M=`${T}-trigger`,y=`${T}-menu`,x=`${T}-title`,[S,I]=(0,ve.useState)(s),_=o??S,D=(0,ve.useRef)(null),j=(0,ve.useRef)(null),h=(0,ve.useRef)("first"),E=(0,ve.useRef)(!_);_||(E.current=!0);let R=(0,ve.useRef)(M),C=Array.isArray(t)?t.filter(Boolean):[],z=A=>{A!==_&&(o===void 0&&I(A),l?.(A))},u=()=>Do(D.current,j.current),g=A=>{A==="now"&&u()?.focus({preventScroll:!0}),z(!1),A===!0&&Bo(u())},k=A=>{h.current=A?.detail?"menu":"first",z(!_)};(0,ve.useEffect)(()=>{let A=u();A&&(A.id||(A.id=M),A.hasAttribute("aria-haspopup")||A.setAttribute("aria-haspopup","menu"),R.current=A.id)},[]),(0,ve.useLayoutEffect)(()=>{let A=j.current;if(!_||!A)return;Ui(A);let N=()=>D.current&&Gi(A,D.current.getBoundingClientRect(),i,a,10);N(),window.addEventListener("resize",N),window.addEventListener("scroll",N,!0);let H=typeof ResizeObserver>"u"?null:new ResizeObserver(N);return H?.observe(A),()=>{window.removeEventListener("resize",N),window.removeEventListener("scroll",N,!0),H?.disconnect(),Ki(A)}},[_,i,a]),(0,ve.useEffect)(()=>{if(!_)return;let A=j.current?.querySelector(":scope > .ui-dmc__list"),N=h.current;if(!A||!E.current)return;if(N==="menu")return A.focus({preventScroll:!0});let H=ia(A),K=H.find(F=>F.getAttribute("aria-checked")==="true");Xt((N==="last"?H[H.length-1]:K??H[0])??A)},[_]),(0,ve.useEffect)(()=>{if(!_)return;let A=N=>{D.current?.contains(N.target)||g(!1)};return document.addEventListener("pointerdown",A,!0),()=>document.removeEventListener("pointerdown",A,!0)});let q=A=>{_||A.key!=="ArrowDown"&&A.key!=="ArrowUp"||j.current?.contains(A.target)||(A.preventDefault(),h.current=A.key==="ArrowUp"?"last":"first",z(!0))},w=A=>{let N=A.relatedTarget;_&&N&&!D.current?.contains(N)&&g(!1)},B={id:M,"aria-haspopup":"menu","aria-expanded":_,"aria-controls":_?y:void 0,onClick:k};return(0,ge.jsxs)("span",{ref:D,className:["ui-dmc",b].filter(Boolean).join(" "),onKeyDown:q,onBlur:w,children:[(0,ge.jsx)("style",{href:"ui-dropdown-menu-clean",precedence:"default",children:qo}),e({open:_,toggle:k,triggerProps:B}),_&&(0,ge.jsxs)("div",{ref:j,className:["ui-dmc__panel",p].filter(Boolean).join(" "),popover:"manual","data-side":i,"data-align":a,style:c!=null?{width:c,maxWidth:"calc(100vw - 16px)"}:void 0,children:[r,n&&(0,ge.jsx)("span",{className:"ui-dmc__title",id:x,children:n}),(0,ge.jsx)(ji,{id:y,items:C,empty:v,labelledBy:n?x:f?void 0:R.current,label:n?void 0:f,onPick:()=>g(!0),onClose:g})]})]})}function ji({id:e,items:t,empty:a,labelledBy:i,label:n,onPick:r,onClose:o,onBack:s}){let l=(0,ve.useId)(),p=(0,ve.useRef)(null),[c,v]=(0,ve.useState)(null),[b,f]=(0,ve.useState)(null),T=(0,ve.useRef)(0),M=(0,ve.useRef)(null),y=(0,ve.useRef)({text:"",at:0});(0,ve.useEffect)(()=>()=>window.clearTimeout(T.current),[]);let x=()=>{window.clearTimeout(T.current),M.current=null},S=(u,g,k)=>{window.clearTimeout(T.current),M.current=k,T.current=window.setTimeout(()=>{M.current=null,u()},g)},I=u=>p.current?.querySelector(`:scope > [data-index="${u}"]`)??null,_=(u,g)=>{x(),f(k=>k?.index===u?g?{index:u,focus:g}:k:{index:u,focus:g}),g&&b?.index===u&&Xt(ia(document.getElementById(`${l}-sub`)?.querySelector(".ui-dmc__list")??null)[0])},D=()=>{let u=b?.index;f(null),u!=null&&Xt(I(u))},j=(u,g)=>{let k=t[u];if(!(!k||k.disabled)){if(k.submenu){!g&&b?.index===u&&!b.focus?f(null):_(u,g);return}k.onSelect?.(),k.keepOpen||r()}},h=u=>{let g=Date.now();y.current.text=g-y.current.at>700?u:y.current.text+u,y.current.at=g;let k=y.current.text.toLowerCase(),q=ia(p.current),w=q.indexOf(document.activeElement),B=k.length===1?w+1:Math.max(w,0);for(let A=0;A<q.length;A++){let N=q[(B+A)%q.length];if((t[Number(N.dataset.index)]?.label??"").toLowerCase().startsWith(k))return Xt(N)}},E=u=>{let g=ia(p.current),k=g.indexOf(document.activeElement),q=k>=0?Number(g[k].dataset.index):-1,w=q>=0?t[q]:void 0,B=()=>{u.preventDefault(),u.stopPropagation()},A=N=>{B(),b&&f(null),g.length&&Xt(g[(N+g.length)%g.length])};switch(u.key){case"ArrowDown":return A(k+1);case"ArrowUp":return A(k<0?-1:k-1);case"Home":case"PageUp":return A(0);case"End":case"PageDown":return A(-1);case"ArrowRight":w?.submenu&&(B(),_(q,!0));return;case"ArrowLeft":s&&(B(),s());return;case"Escape":return B(),s?s():o("now");case"Enter":case" ":return B(),u.key===" "&&Date.now()-y.current.at<700?h(" "):j(q,!0);case"Tab":return o("now");default:u.key.length===1&&!u.metaKey&&!u.ctrlKey&&!u.altKey&&(B(),h(u.key))}},R=u=>{let g=u.target;if(g===p.current||g.parentElement!==p.current)return v(null);v({top:g.offsetTop,height:g.offsetHeight,danger:g.hasAttribute("data-danger")})},C=u=>{let g=u.relatedTarget;(!g||g.parentElement!==p.current)&&v(null)},z=b?t[b.index]?.submenu:void 0;return(0,ge.jsxs)(ge.Fragment,{children:[(0,ge.jsxs)("div",{ref:p,id:e,className:"ui-dmc__list",role:"menu","aria-orientation":"vertical","aria-labelledby":i,"aria-label":n,tabIndex:-1,onKeyDown:E,onFocus:R,onBlur:C,onPointerLeave:()=>{x(),p.current?.contains(document.activeElement)&&document.activeElement!==p.current&&p.current?.focus({preventScroll:!0})},children:[c&&(0,ge.jsx)("span",{className:"ui-dmc__glow","aria-hidden":"true","data-danger":c.danger||void 0,style:{transform:`translateY(${c.top}px)`,height:c.height}}),t.length===0&&(0,ge.jsx)("span",{className:"ui-dmc__empty",children:a}),t.map((u,g)=>{let k=u.checked!==void 0&&!u.submenu,q=k?u.type==="checkbox"?"menuitemcheckbox":"menuitemradio":"menuitem",w=b?.index===g;return(0,ge.jsxs)(ve.Fragment,{children:[u.divider&&g>0&&(0,ge.jsx)("span",{className:"ui-dmc__sep",role:"separator"}),(0,ge.jsxs)("div",{className:"ui-dmc__item",role:q,tabIndex:-1,"data-index":g,"aria-checked":k?!!u.checked:void 0,"aria-disabled":u.disabled||void 0,"aria-haspopup":u.submenu?"menu":void 0,"aria-expanded":u.submenu?w:void 0,"aria-controls":u.submenu&&w?`${l}-sub-list`:void 0,"data-danger":u.danger||void 0,"data-rich":u.description?"":void 0,"data-open":w||void 0,onPointerDown:B=>B.preventDefault(),onPointerMove:B=>{let A=B.currentTarget;if(u.disabled){document.activeElement!==p.current&&p.current?.focus({preventScroll:!0});return}document.activeElement!==A&&A.focus({preventScroll:!0}),u.submenu?w?x():M.current!==g&&S(()=>_(g,!1),90,g):b?M.current!==-1&&S(()=>f(null),220,-1):x()},onClick:B=>j(g,B.detail===0),children:[(u.logo||u.icon)&&(0,ge.jsx)("span",{className:"ui-dmc__icon","data-logo":u.logo?"":void 0,"aria-hidden":"true",children:u.logo??(0,ge.jsx)(Oo,{icon:u.icon})}),(0,ge.jsxs)("span",{className:"ui-dmc__label",children:[(0,ge.jsx)("span",{className:"ui-dmc__text",title:u.label,children:u.label}),u.description&&(0,ge.jsx)("span",{className:"ui-dmc__desc",title:u.description,children:u.description})]}),u.shortcut&&(0,ge.jsx)("kbd",{className:"ui-dmc__kbd",children:u.shortcut}),u.submenu&&(0,ge.jsx)("span",{className:"ui-dmc__more","aria-hidden":"true",children:(0,ge.jsx)(Wo,{})}),k&&(0,ge.jsx)("span",{className:"ui-dmc__check","aria-hidden":"true",children:u.checked&&(0,ge.jsx)($o,{})})]})]},`${g}-${u.label}`)})]}),b&&z&&(0,ge.jsx)(Ho,{id:`${l}-sub`,listId:`${l}-sub-list`,row:()=>I(b.index),items:z,focus:b.focus,label:t[b.index]?.label,onEnter:()=>x(),onBack:D,onPick:r,onClose:o})]})}function Ho({id:e,listId:t,row:a,items:i,focus:n,label:r,onEnter:o,onBack:s,onPick:l,onClose:p}){let c=(0,ve.useRef)(null);return(0,ve.useLayoutEffect)(()=>{let v=c.current;if(!v)return;Ui(v);let b=()=>{let f=a()?.getBoundingClientRect();f&&Gi(v,new DOMRect(f.left-4,f.top-4,f.width+8,f.height+8),"right","start",4)};return b(),window.addEventListener("resize",b),window.addEventListener("scroll",b,!0),()=>{window.removeEventListener("resize",b),window.removeEventListener("scroll",b,!0),Ki(v)}},[]),(0,ve.useEffect)(()=>{n&&Xt(ia(c.current?.querySelector(".ui-dmc__list")??null)[0])},[n]),(0,ge.jsx)("div",{ref:c,id:e,className:"ui-dmc__panel","data-sub":"",popover:"manual",onPointerEnter:o,children:(0,ge.jsx)(ji,{id:t,items:i,label:r,onPick:l,onClose:p,onBack:s})})}var ia=e=>e?[...e.querySelectorAll(':scope > [role^="menuitem"]:not([aria-disabled="true"])')]:[];function Xt(e){e&&(e.focus({preventScroll:!0}),e.scrollIntoView?.({block:"nearest"}))}function Do(e,t){if(!e)return null;let a=e.querySelectorAll("button, [href], input, [tabindex]");for(let i of a)if(!t?.contains(i))return i;return null}var Bo=e=>window.setTimeout(()=>{let t=document.activeElement;e?.isConnected&&(!t||t===document.body)&&e.focus({preventScroll:!0})});function Ui(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function Ki(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function Gi(e,t,a,i,n){e.style.setProperty("--ui-dmc-trigger-w",`${Math.round(t.width)}px`);let o=document.documentElement.clientWidth||window.innerWidth,s=window.innerHeight;e.style.maxHeight="";let l=e.offsetWidth,p=e.offsetHeight,c={bottom:s-t.bottom-n-8,top:t.top-n-8,right:o-t.right-n-8,left:t.left-n-8},v={top:"bottom",bottom:"top",left:"right",right:"left"},b=a,f=i,T,M,y=b==="top"||b==="bottom";if(c[b]<(y?p:l)&&c[v[b]]>c[b]&&(b=v[b]),!y&&c[b]<l)b="bottom",T=t.bottom-2,M=Math.min(Math.max(8,t.left+16),o-8-l),e.style.maxHeight=`${Math.max(120,s-T-8)}px`;else if(b==="top"||b==="bottom"){let x=Math.min(p,Math.max(120,c[b]));T=b==="bottom"?t.bottom+n:t.top-n-x,M=f==="start"?t.left:t.right-l,f==="start"&&M+l>o-8&&t.right-l>=8?(f="end",M=t.right-l):f==="end"&&M<8&&t.left+l<=o-8&&(f="start",M=t.left),M=Math.min(Math.max(8,M),o-8-l),p>x&&(e.style.maxHeight=`${x}px`)}else M=b==="right"?t.right+n:t.left-n-l,T=f==="start"?t.top:t.bottom-p,T+p>s-8&&(T=Math.max(8,s-8-p)),T<8&&(T=8),p>s-16&&(e.style.maxHeight=`${s-16}px`);e.style.top=`${Math.round(T)}px`,e.style.left=`${Math.round(M)}px`,e.dataset.side=b,e.dataset.align=f}var Fo=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function Oo({icon:e}){return Fo(e)?(0,ge.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],n)=>(0,ve.createElement)(t,{...i,key:String(a??n)}))}):(0,ge.jsx)(ge.Fragment,{children:e})}function Wo(){return(0,ge.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,ge.jsx)("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function $o(){return(0,ge.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,ge.jsx)("path",{className:"ui-dmc__tick",d:"M5 14 8.5 17.5 19 6.5",pathLength:1})})}var qo=`
/* Colors and motion as variables \u2013 override them on .ui-dmc (see Theming in the docs) */
.ui-dmc {
  --ui-dmc-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-dmc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-dmc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-dmc-icon: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-dmc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-dmc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-dmc-glow: rgba(0, 0, 0, 0.035);
  --ui-dmc-danger: var(--aui-red, #f04438);
  --ui-dmc-danger-glow: color-mix(in srgb, var(--aui-red, #f04438) 8%, transparent);
  --ui-dmc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 12px 32px -8px rgba(0, 0, 0, 0.16));
  --ui-dmc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-dmc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-dmc-radius: calc(var(--aui-radius-lg, 10px) + 2px);
  --ui-dmc-row-radius: calc(var(--aui-radius-sm, 5px) + 3px);

  position: relative;
  display: inline-flex;
  min-width: 0;
}

/* The menu: a white card in the top layer, a 0.5px edge and a soft drop */
.ui-dmc__panel {
  position: fixed;
  inset: auto;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  min-width: 168px;
  /* Fits its content up to 320px \u2013 long items shorten with \u2026 (full text on hover) instead of stretching it; the width prop lifts the cap */
  max-width: min(320px, calc(100vw - 16px));
  max-height: calc(100vh - 16px);
  margin: 0;
  padding: 4px;
  border: 0;
  border-radius: var(--ui-dmc-radius);
  background: var(--ui-dmc-surface);
  box-shadow: var(--ui-dmc-shadow);
  color: var(--ui-dmc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  text-align: start;
  overflow: visible;
  -webkit-font-smoothing: antialiased;
  transform-origin: top left;
  animation: ui-dmc-in 220ms var(--ui-dmc-ease) both;
}
.ui-dmc__panel::backdrop { display: none; }
.ui-dmc__panel[data-align="end"] { transform-origin: top right; }
.ui-dmc__panel[data-side="top"] { transform-origin: bottom left; animation-name: ui-dmc-in-up; }
.ui-dmc__panel[data-side="top"][data-align="end"] { transform-origin: bottom right; }
.ui-dmc__panel[data-side="right"] { transform-origin: top left; animation-name: ui-dmc-in-side; animation-duration: 160ms; }
.ui-dmc__panel[data-side="left"] { transform-origin: top right; animation-name: ui-dmc-in-side; animation-duration: 160ms; }

.ui-dmc__title { display: block; flex: none; padding: 6px 10px 4px; font-size: 12px; line-height: 16px; font-weight: 500; color: var(--ui-dmc-faint); }

/* The rows; a long menu scrolls inside the card */
.ui-dmc__list {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: start;
  gap: 1px;
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
}
.ui-dmc__list:focus { outline: none; }

/* One soft highlight that glides between the rows */
.ui-dmc__glow {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  border-radius: var(--ui-dmc-row-radius);
  background: var(--ui-dmc-glow);
  pointer-events: none;
  transition: transform 180ms var(--ui-dmc-ease), height 180ms var(--ui-dmc-ease), background-color 120ms ease;
}
.ui-dmc__glow[data-danger] { background: var(--ui-dmc-danger-glow); }

.ui-dmc__item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 9px;
  box-sizing: border-box;
  min-width: 0;
  min-height: 32px;
  padding: 0 10px;
  border-radius: var(--ui-dmc-row-radius);
  color: var(--ui-dmc-text);
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: color 120ms ease;
}
.ui-dmc__item[data-rich] { min-height: 44px; padding: 6px 10px; }
.ui-dmc__item:focus { outline: none; color: var(--ui-dmc-ink); }
.ui-dmc__item:focus-visible { outline: 2px solid var(--ui-dmc-focus); outline-offset: -2px; }
/* The item whose submenu is open keeps a highlight while the focus is in the submenu */
.ui-dmc__item[data-open] { color: var(--ui-dmc-ink); }
.ui-dmc__item[data-open]:not(:focus) { background: var(--ui-dmc-glow); }
.ui-dmc__item[aria-checked="true"] { color: var(--ui-dmc-ink); font-weight: 500; }
.ui-dmc__item[data-danger], .ui-dmc__item[data-danger]:focus { color: var(--ui-dmc-danger); }
.ui-dmc__item[aria-disabled="true"] { color: var(--ui-dmc-faint); cursor: default; }

.ui-dmc__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-dmc-icon); transition: color 120ms ease; }
.ui-dmc__icon > svg { display: block; width: 15px; height: 15px; }
.ui-dmc__icon[data-logo] > svg, .ui-dmc__icon[data-logo] > img { width: 14px; height: 14px; }
.ui-dmc__item:focus .ui-dmc__icon:not([data-logo]), .ui-dmc__item[data-open] .ui-dmc__icon:not([data-logo]) { color: var(--ui-dmc-ink); }
.ui-dmc__item[data-danger] .ui-dmc__icon { color: var(--ui-dmc-danger); }
.ui-dmc__item[aria-disabled="true"] .ui-dmc__icon { opacity: 0.5; color: var(--ui-dmc-icon); }

/* Long names stay on one line \u2013 the full name on hover */
.ui-dmc__label { display: grid; flex: 1; gap: 1px; min-width: 0; }
.ui-dmc__text, .ui-dmc__desc { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-dmc__desc { font-size: 12px; line-height: 16px; font-weight: 400; color: var(--ui-dmc-faint); }

.ui-dmc__kbd { flex: none; padding-left: 16px; font: inherit; font-size: 12px; font-weight: 400; letter-spacing: 0.04em; color: var(--ui-dmc-faint); }
.ui-dmc__more, .ui-dmc__check { display: grid; flex: none; place-items: center; width: 14px; height: 14px; }
.ui-dmc__more { color: var(--ui-dmc-faint); }
.ui-dmc__check { color: var(--ui-dmc-ink); }
.ui-dmc__more > svg, .ui-dmc__check > svg { display: block; width: 14px; height: 14px; }
.ui-dmc__tick { stroke-dasharray: 1; animation: ui-dmc-draw 280ms 40ms var(--ui-dmc-ease) both; }

.ui-dmc__sep { display: block; height: 1px; margin: 4px 6px; background: var(--ui-dmc-line); }
.ui-dmc__empty { display: block; padding: 6px 8px; color: var(--ui-dmc-faint); }

@keyframes ui-dmc-in { from { opacity: 0; transform: scale(0.96) translateY(-4px); } }
@keyframes ui-dmc-in-up { from { opacity: 0; transform: scale(0.96) translateY(4px); } }
@keyframes ui-dmc-in-side { from { opacity: 0; transform: scale(0.98); } }
@keyframes ui-dmc-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }

/* Touch screens: rows a finger can hit */
@media (pointer: coarse) {
  .ui-dmc__item { min-height: 40px; }
  .ui-dmc__item[data-rich] { min-height: 48px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-dmc__panel, .ui-dmc__tick { animation-duration: 1ms; }
  .ui-dmc__glow, .ui-dmc__item, .ui-dmc__icon { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-dmc {
  --ui-dmc-surface: var(--aui-overlay, var(--aui-surface, #1b1b1e));
  --ui-dmc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-dmc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-dmc-icon: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-dmc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.28));
  --ui-dmc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-dmc-glow: rgba(255, 255, 255, 0.06);
  --ui-dmc-danger: var(--aui-red, #ff6b5f);
  --ui-dmc-danger-glow: color-mix(in srgb, var(--aui-red, #ff6b5f) 14%, transparent);
  --ui-dmc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.14)), 0 12px 32px -8px rgba(0, 0, 0, 0.6));
  --ui-dmc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;var Xi=O(me(),1),Xe=O(ee(),1);function Yi({title:e,text:t,action:a,icon:i=Ko,bare:n,tall:r,className:o,...s}){return(0,Xe.jsxs)(Xe.Fragment,{children:[(0,Xe.jsx)("style",{href:"ui-empty-state-clean",precedence:"default",children:Go}),(0,Xe.jsxs)("div",{className:["ui-estc",o].filter(Boolean).join(" "),"data-bare":n||void 0,"data-tall":r||void 0,...s,children:[i!=null&&i!==!1&&(0,Xe.jsx)("span",{className:"ui-estc__icon","aria-hidden":"true",children:(0,Xe.jsx)(jo,{icon:i})}),(0,Xe.jsx)("p",{className:"ui-estc__title",children:e}),t!=null&&t!==!1&&(0,Xe.jsx)("p",{className:"ui-estc__text",children:t}),a!=null&&a!==!1&&(0,Xe.jsx)("div",{className:"ui-estc__action",children:a})]})]})}var Vo=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function jo({icon:e}){return Vo(e)?(0,Xe.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],n)=>(0,Xi.createElement)(t,{...i,key:String(a??n),..."strokeWidth"in i?{strokeWidth:Uo}:null}))}):(0,Xe.jsx)(Xe.Fragment,{children:e})}var Uo=1.9,Ka={stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.5"},Ko=[["path",{d:"M8 17H16",...Ka}],["path",{d:"M8 13H12",...Ka}],["path",{d:"M13 2.5V3C13 5.82843 13 7.24264 13.8787 8.12132C14.7574 9 16.1716 9 19 9H19.5M20 10.6569V14C20 17.7712 20 19.6569 18.8284 20.8284C17.6569 22 15.7712 22 12 22C8.22876 22 6.34315 22 5.17157 20.8284C4 19.6569 4 17.7712 4 14V9.45584C4 6.21082 4 4.58831 4.88607 3.48933C5.06508 3.26731 5.26731 3.06508 5.48933 2.88607C6.58831 2 8.21082 2 11.4558 2C12.1614 2 12.5141 2 12.8372 2.11401C12.9044 2.13772 12.9702 2.165 13.0345 2.19575C13.3436 2.34355 13.593 2.593 14.0919 3.09188L18.8284 7.82843C19.4065 8.40649 19.6955 8.69552 19.8478 9.06306C20 9.4306 20 9.83935 20 10.6569Z",...Ka}]],Go=`
/* Colors as variables \u2013 override them on .ui-estc (see Theming in the docs) */
.ui-estc {
  --ui-estc-title: var(--aui-ink, #000000);
  --ui-estc-text: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-estc-icon: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-estc-tile: var(--aui-subtle, rgba(0, 0, 0, 0.04));
  --ui-estc-frame: rgba(0, 0, 0, 0.02);
  --ui-estc-line: var(--aui-border, rgba(0, 0, 0, 0.06));

  display: flex;
  flex-direction: column;
  align-items: center;
  box-sizing: border-box;
  min-width: 0;
  padding: 48px 24px 52px;
  border-radius: calc(var(--aui-radius-lg, 10px) + 2px);
  background: var(--ui-estc-frame);
  box-shadow: inset 0 0 0 0.5px var(--ui-estc-line);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  text-align: center;
  -webkit-font-smoothing: antialiased;
}
/* bare: no frame \u2013 the panel or page around it is the frame */
.ui-estc[data-bare] {
  padding: 0;
  background: none;
  box-shadow: none;
}
/* tall: fills its parent's height, the content in the middle */
.ui-estc[data-tall] {
  justify-content: center;
  min-height: 100%;
}

.ui-estc__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 42px;
  height: 42px;
  border-radius: 11px;
  background: var(--ui-estc-tile);
  color: var(--ui-estc-icon);
}
.ui-estc__icon > svg,
.ui-estc__icon > img {
  display: block;
  width: 18px;
  height: 18px;
}
.ui-estc__title {
  max-width: 100%;
  margin: 0;
  font-weight: 500;
  color: var(--ui-estc-title);
  overflow-wrap: anywhere;
}
.ui-estc__icon + .ui-estc__title { margin-top: 16px; }
.ui-estc__text {
  max-width: 430px;
  margin: 4px 0 0;
  color: var(--ui-estc-text);
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.ui-estc__action {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 18px;
}

/* Small screens: a tighter frame */
@media (max-width: 560px) {
  .ui-estc:not([data-bare]) {
    padding: 36px 18px 40px;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-estc {
  --ui-estc-title: var(--aui-ink, #ffffff);
  --ui-estc-text: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-estc-icon: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-estc-tile: var(--aui-subtle, rgba(255, 255, 255, 0.06));
  --ui-estc-frame: rgba(255, 255, 255, 0.03);
  --ui-estc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
}
`;var Nt=O(me(),1),wt=O(ee(),1);function Zi({label:e,hint:t,error:a,required:i=!1,optional:n=!1,counter:r,disabled:o=!1,htmlFor:s,className:l,children:p,...c}){let v=(0,Nt.useId)();if(typeof p!="function"&&!(0,Nt.isValidElement)(p)){let E=Nt.Children.toArray(p);E.length===1&&(0,Nt.isValidElement)(E[0])&&(p=E[0])}let b=typeof p=="function"?null:(0,Nt.isValidElement)(p)?p:null,f=b?.props??{},T=typeof f.id=="string"&&f.id||s||`${v}-control`,M=`${v}-label`,y=`${v}-message`,x=`${v}-count`,S=!!a,I=na(a)?a:na(t)?t:null,_=na(r),D=[typeof f["aria-describedby"]=="string"?f["aria-describedby"]:null,I?y:null,_?x:null].filter(Boolean).join(" ")||void 0,j={id:T,"aria-describedby":D,"aria-invalid":S||void 0,"aria-required":i||void 0,labelId:M,disabled:o||void 0},h=null;if(typeof p=="function")h=p(j);else if(b){let E=typeof b.type=="string"?b.type:null,R=E!==null&&Xo.includes(E),C=f["aria-label"]!=null||f["aria-labelledby"]!=null;h=(0,Nt.cloneElement)(b,{id:T,"aria-describedby":D,"aria-invalid":S||f["aria-invalid"]||void 0,"aria-required":i||f["aria-required"]||void 0,...R&&i?{required:!0}:null,...E!==null&&!R&&!C&&e!=null?{"aria-labelledby":M}:null,...o?{disabled:!0}:null})}return(0,wt.jsxs)("div",{...c,className:["ui-fldc",l].filter(Boolean).join(" "),"data-invalid":S||void 0,"data-disabled":o||void 0,children:[(0,wt.jsx)("style",{href:"ui-form-field-clean",precedence:"default",children:Yo}),e!=null&&(0,wt.jsxs)("div",{className:"ui-fldc__head",children:[(0,wt.jsxs)("label",{className:"ui-fldc__label",id:M,htmlFor:T,children:[e,i&&(0,wt.jsx)("span",{className:"ui-fldc__required","aria-hidden":"true",children:"*"})]}),n&&!i&&(0,wt.jsx)("span",{className:"ui-fldc__optional",children:X("aui.optional")})]}),h,(I||_)&&(0,wt.jsxs)("div",{className:"ui-fldc__foot",children:[(0,wt.jsx)("p",{className:"ui-fldc__message",id:y,dir:"auto","aria-live":na(a)?"polite":void 0,children:I},na(a)?"error":"hint"),_&&(0,wt.jsx)("span",{className:"ui-fldc__count",id:x,children:r})]})]})}var Xo=["input","select","textarea"],na=e=>e!=null&&typeof e!="boolean"&&e!=="",Yo=`
/* Colors and motion as variables \u2013 override them on .ui-fldc (see Theming in the docs) */
.ui-fldc {
  --ui-fldc-title: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-fldc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-fldc-muted: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-fldc-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-fldc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.3));
  --ui-fldc-danger: var(--aui-danger, #c4320a);
  --ui-fldc-ease: cubic-bezier(0.22, 1, 0.36, 1);

  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-fldc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-fldc[data-disabled] { opacity: 0.55; }

.ui-fldc__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
.ui-fldc__label { min-width: 0; font-weight: 500; color: var(--ui-fldc-title); overflow-wrap: anywhere; cursor: default; }
/* The required mark: quiet, right after the last word, never alone on a line */
.ui-fldc__required { margin-inline-start: 2px; color: var(--ui-fldc-subtle); font-weight: 400; white-space: nowrap; }
.ui-fldc__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-fldc-subtle); }

/* Under the control: the hint, or the error in its place, and the count */
.ui-fldc__foot { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
.ui-fldc__message {
  flex: 1;
  min-width: 0;
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-fldc-subtle);
  overflow-wrap: anywhere;
  animation: ui-fldc-message 260ms var(--ui-fldc-ease);
}
.ui-fldc[data-invalid] .ui-fldc__message { color: var(--ui-fldc-danger); }
.ui-fldc__count { flex: none; margin-inline-start: auto; font-size: 12px; line-height: 16px; font-variant-numeric: tabular-nums; color: var(--ui-fldc-faint); white-space: nowrap; }

@keyframes ui-fldc-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-fldc__message { animation-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-fldc {
  --ui-fldc-title: var(--aui-ink, rgba(255, 255, 255, 0.92));
  --ui-fldc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-fldc-muted: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-fldc-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-fldc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-fldc-danger: var(--aui-danger, #ff8a7a);
}
`;var Ji=O(me(),1),gt=O(ee(),1);function Qi({icon:e,label:t,variant:a="ghost",size:i="md",pressed:n,title:r,className:o,type:s="button",...l}){let p=Zo.includes(a)?a:"ghost",c=i==="sm"?"sm":"md";return(0,gt.jsxs)(gt.Fragment,{children:[(0,gt.jsx)("style",{href:"ui-icon-button-clean",precedence:"default",children:ts}),(0,gt.jsx)("button",{type:s,className:["ui-icbc",o].filter(Boolean).join(" "),"data-variant":p,"data-size":c,"aria-label":t,title:r??t,"aria-pressed":n,...l,children:(0,gt.jsx)("span",{className:"ui-icbc__icon","aria-hidden":"true",children:(0,gt.jsx)(Qo,{icon:e})})})]})}var Zo=["ghost","secondary","primary"],Jo=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function Qo({icon:e}){return Jo(e)?(0,gt.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],n)=>(0,Ji.createElement)(t,{...i,key:String(a??n),..."strokeWidth"in i?{strokeWidth:es}:null}))}):(0,gt.jsx)(gt.Fragment,{children:e})}var es=1.9,ts=`
/* Colors as variables \u2013 override them on .ui-icbc (see Theming in the docs) */
.ui-icbc {
  --ui-icbc-icon: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-icbc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-icbc-wash: rgba(0, 0, 0, 0.04);
  --ui-icbc-pressed: var(--aui-subtle, rgba(0, 0, 0, 0.06));
  --ui-icbc-surface: var(--aui-surface, #ffffff);
  --ui-icbc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-icbc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 2px 6px -1px rgba(0, 0, 0, 0.08), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-icbc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-icbc-solid: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-icbc-solid-hover: rgba(0, 0, 0, 0.8);
  --ui-icbc-on-solid: var(--aui-on-primary, #fcfcfc);
  --ui-icbc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-icbc-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --size: 28px;
  --icon: 15px;
  --radius: var(--aui-radius, 6px);

  position: relative;
  display: inline-grid;
  place-items: center;
  flex: none;
  box-sizing: border-box;
  width: var(--size);
  height: var(--size);
  padding: 0;
  margin: 0;
  border: 0;
  border-radius: var(--radius);
  background: transparent;
  color: var(--ui-icbc-icon);
  font: inherit;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition:
    background-color 140ms ease,
    color 140ms ease,
    box-shadow 140ms ease,
    transform 160ms var(--ui-icbc-ease),
    opacity 140ms ease;
}
.ui-icbc[data-size="sm"] {
  --size: 24px;
  --icon: 14px;
}

.ui-icbc__icon {
  display: grid;
  place-items: center;
  width: var(--icon);
  height: var(--icon);
  pointer-events: none;
}
.ui-icbc__icon > svg,
.ui-icbc__icon > img {
  display: block;
  width: 100%;
  height: 100%;
}

/* ghost: just the icon, a soft wash on hover */
.ui-icbc[data-variant="ghost"]:hover:not(:disabled) {
  background: var(--ui-icbc-wash);
  color: var(--ui-icbc-ink);
}
.ui-icbc[data-variant="ghost"][aria-pressed="true"] {
  background: var(--ui-icbc-pressed);
  color: var(--ui-icbc-ink);
}

/* secondary: the white tool with the card's hairline shadow */
.ui-icbc[data-variant="secondary"] {
  background: var(--ui-icbc-surface);
  box-shadow: var(--ui-icbc-shadow);
}
.ui-icbc[data-variant="secondary"]:hover:not(:disabled) {
  box-shadow: var(--ui-icbc-shadow-hover);
  color: var(--ui-icbc-ink);
}
/* Pressed sinks into a gray fill with only the hairline left */
.ui-icbc[data-variant="secondary"][aria-pressed="true"] {
  background: var(--ui-icbc-pressed);
  box-shadow: inset 0 0 0 0.5px var(--ui-icbc-line);
  color: var(--ui-icbc-ink);
}

/* primary: a dark chip */
.ui-icbc[data-variant="primary"] {
  background: var(--ui-icbc-solid);
  color: var(--ui-icbc-on-solid);
}
.ui-icbc[data-variant="primary"]:hover:not(:disabled) {
  background: var(--ui-icbc-solid-hover);
}

.ui-icbc:active:not(:disabled) {
  transform: scale(0.94);
}
.ui-icbc:focus-visible {
  outline: 2px solid var(--ui-icbc-focus);
  outline-offset: 2px;
}
.ui-icbc:disabled {
  opacity: 0.4;
  cursor: default;
}

/* Touch screens: the look stays, an invisible ring around it takes the tap (36 \xD7 36 at least) */
@media (pointer: coarse) {
  .ui-icbc::after {
    content: "";
    position: absolute;
    inset: -4px;
  }
  .ui-icbc[data-size="sm"]::after {
    inset: -6px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ui-icbc {
    transition-duration: 1ms;
  }
  .ui-icbc:active:not(:disabled) {
    transform: none;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-icbc {
  --ui-icbc-icon: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-icbc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-icbc-wash: rgba(255, 255, 255, 0.06);
  --ui-icbc-pressed: var(--aui-subtle, rgba(255, 255, 255, 0.09));
  --ui-icbc-surface: var(--aui-surface, #1b1b1e);
  --ui-icbc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.1)), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-icbc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.16)), 0 2px 6px rgba(0, 0, 0, 0.4);
  --ui-icbc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-icbc-solid: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-icbc-solid-hover: rgba(255, 255, 255, 0.82);
  --ui-icbc-on-solid: var(--aui-on-primary, #161618);
  --ui-icbc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}

/* Hover of the dark chip follows its fill \u2013 also a brand color from --aui-primary */
@supports (color: color-mix(in srgb, red 50%, transparent)) {
  .ui-icbc {
    --ui-icbc-solid-hover: color-mix(in srgb, var(--ui-icbc-solid) 91%, transparent);
  }
}
`;var en=O(me(),1),mt=O(ee(),1);function as({keys:e,size:t="sm",platform:a,className:i,children:n,...r}){let o=us(),s=a==="mac"||a==="other"?a:o,p=(e==null?[]:(typeof e=="string"?[e]:[...e]).filter(c=>typeof c=="string"&&c.trim()!=="")).map(c=>os(c,s));return!p.length&&(n==null||n===!1||n==="")?null:(0,mt.jsxs)(mt.Fragment,{children:[(0,mt.jsx)("style",{href:"ui-kbd-clean",precedence:"default",children:ls}),(0,mt.jsx)("kbd",{className:["ui-kbdc",i].filter(Boolean).join(" "),"data-size":t==="md"?"md":"sm","data-os":s,...r,children:p.length?(0,mt.jsxs)(mt.Fragment,{children:[(0,mt.jsx)("span",{className:"ui-kbdc__keys","aria-hidden":"true",children:p.map((c,v)=>(0,mt.jsx)("span",{className:"ui-kbdc__key","data-glyph":c.glyph?"":void 0,children:c.label},v))}),(0,mt.jsx)("span",{className:"ui-kbdc__sr",children:p.map(c=>c.spoken).join(" ")})]}):n})]})}var is={mod:{mac:"\u2318",other:"Ctrl",spoken:["Command","Control"],glyph:!0},cmd:{mac:"\u2318",other:"\u2318",spoken:["Command","Command"],glyph:!0},ctrl:{mac:"\u2303",other:"Ctrl",spoken:["Control","Control"],glyph:!0},alt:{mac:"\u2325",other:"Alt",spoken:["Option","Alt"],glyph:!0},shift:{mac:"\u21E7",other:"Shift",spoken:["Shift","Shift"],glyph:!0},enter:{mac:"\u21B5",other:"Enter",spoken:["Return","Enter"],glyph:!0},esc:{mac:"Esc",other:"Esc",spoken:["Escape","Escape"]},tab:{mac:"Tab",other:"Tab",spoken:["Tab","Tab"]},space:{mac:"Space",other:"Space",spoken:["Space","Space"]},backspace:{mac:"\u232B",other:"Backspace",spoken:["Delete","Backspace"],glyph:!0},delete:{mac:"\u2326",other:"Del",spoken:["Forward delete","Delete"],glyph:!0},up:{mac:"\u2191",other:"\u2191",spoken:["Up arrow","Up arrow"],glyph:!0},down:{mac:"\u2193",other:"\u2193",spoken:["Down arrow","Down arrow"],glyph:!0},left:{mac:"\u2190",other:"\u2190",spoken:["Left arrow","Left arrow"],glyph:!0},right:{mac:"\u2192",other:"\u2192",spoken:["Right arrow","Right arrow"],glyph:!0},pageup:{mac:"PgUp",other:"PgUp",spoken:["Page up","Page up"]},pagedown:{mac:"PgDn",other:"PgDn",spoken:["Page down","Page down"]},home:{mac:"Home",other:"Home",spoken:["Home","Home"]},end:{mac:"End",other:"End",spoken:["End","End"]}},ns={command:"cmd",meta:"cmd","\u2318":"cmd",control:"ctrl",option:"alt",opt:"alt",return:"enter",escape:"esc",del:"delete",arrowup:"up",arrowdown:"down",arrowleft:"left",arrowright:"right",pgup:"pageup",pgdn:"pagedown"},rs={".":"Period",",":"Comma","/":"Slash","\\":"Backslash","?":"Question mark","[":"Left bracket","]":"Right bracket","-":"Minus","+":"Plus","=":"Equals",";":"Semicolon","'":"Quote","`":"Backtick"},os=(e,t)=>{let a=e.trim(),i=ns[a.toLowerCase()]??a.toLowerCase(),n=is[i];if(n){let o=t==="mac",s=Fa(o?n.mac:n.other);return{label:s,spoken:Fa(n.spoken[o?0:1]),glyph:!!n.glyph&&s.length===1}}let r=a.length===1?a.toUpperCase():a;return{label:r,spoken:rs[a]??r,glyph:!1}},ss=()=>()=>{},cs=()=>{if(typeof navigator>"u")return!1;let e=navigator;return/mac|iphone|ipad|ipod/i.test(e.userAgentData?.platform||e.platform||e.userAgent||"")},us=()=>(0,en.useSyncExternalStore)(ss,cs,()=>!1)?"mac":"other",ls=`
/* Colors as variables \u2013 override them on .ui-kbdc (see Theming in the docs). The chip takes its tint from the text
   around it, so it reads on white, in dark mode and on a dark button alike */
.ui-kbdc {
  --ui-kbdc-bg: color-mix(in srgb, currentColor 7%, transparent);
  --ui-kbdc-edge: color-mix(in srgb, currentColor 6%, transparent);
  --h: 16px;
  --pad: 4px;

  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: var(--h);
  height: var(--h);
  margin: 0;
  padding: 0 var(--pad);
  border-radius: calc(var(--aui-radius-sm, 5px) - 1px);
  background: var(--ui-kbdc-bg);
  box-shadow: inset 0 0 0 0.5px var(--ui-kbdc-edge);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 10.5px;
  font-weight: 500;
  font-style: normal;
  line-height: 1;
  letter-spacing: 0.02em;
  white-space: nowrap;
  vertical-align: middle;
  font-variant-numeric: tabular-nums;
  -webkit-font-smoothing: antialiased;
  user-select: none;
}
.ui-kbdc[data-size="md"] {
  --h: 20px;
  --pad: 5px;
  border-radius: var(--aui-radius-sm, 5px);
  font-size: 12px;
}

/* A combo sits in one chip: \u2318K close together, "Ctrl K" with a small space \u2013 left to right even in RTL text, like
   the keys are pressed */
.ui-kbdc__keys {
  display: inline-flex;
  align-items: center;
  gap: 1px;
  direction: ltr;
  unicode-bidi: isolate;
}
.ui-kbdc[data-os="other"] .ui-kbdc__keys { gap: 3px; }
/* \u2318 \u21E7 \u2325 and arrows look small next to letters in most fonts \u2013 a touch larger */
.ui-kbdc__key[data-glyph] { font-size: 1.1em; }

/* Read by screen readers, not drawn */
.ui-kbdc__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}
.ui-kbdc:has(.ui-kbdc__sr) { position: relative; }

/* Windows high contrast: the tint is dropped, an edge keeps the chip visible */
@media (forced-colors: active) {
  .ui-kbdc { border: 1px solid CanvasText; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> \u2013 the tint follows the light text */
:where(.dark, [data-theme="dark"]) .ui-kbdc {
  --ui-kbdc-bg: color-mix(in srgb, currentColor 10%, transparent);
  --ui-kbdc-edge: color-mix(in srgb, currentColor 8%, transparent);
}
`;var Mt=O(me(),1),se=O(ee(),1),tn=12;function ds({notices:e,onDismiss:t,className:a}){let[i,n]=(0,Mt.useState)(e),[r,o]=(0,Mt.useState)(new Set),s=(0,Mt.useRef)(new Set),[l,p]=(0,Mt.useState)(e);e!==l&&(p(e),n(e.filter(x=>!s.current.has(x.id))));let[c,v]=(0,Mt.useState)({}),b=(0,Mt.useRef)(new Map),f=i.filter(x=>!r.has(x.id)),T=Math.min(f.length-1,2);(0,Mt.useLayoutEffect)(()=>{let x=()=>{let I={};b.current.forEach((_,D)=>I[D]=_.scrollHeight+_.offsetHeight-_.clientHeight),v(I)};x();let S=new ResizeObserver(x);return b.current.forEach(I=>S.observe(I)),()=>S.disconnect()},[i]);let M=x=>{o(S=>new Set(S).add(x.id)),t?.(x),window.setTimeout(()=>{s.current.add(x.id),n(S=>S.filter(I=>I.id!==x.id)),o(S=>{let I=new Set(S);return I.delete(x.id),I})},320)},y=f[0]?c[f[0].id]??0:0;return(0,se.jsxs)(se.Fragment,{children:[(0,se.jsx)("style",{href:"ui-notification-stack-clean",precedence:"default",children:ms}),(0,se.jsx)("section",{className:["ui-nsc",a].filter(Boolean).join(" "),"aria-label":X("aui.notifications"),style:{height:f.length?y+T*tn:0},children:i.map(x=>{let S=f.findIndex(E=>E.id===x.id),I=S===-1,_=Math.max(0,S);if(!I&&_>3)return null;let D=!I&&_>0,j=I||_===0?0:y-Math.min(c[x.id]??y,y)+Math.min(_,2)*tn,h=I?1:1-Math.min(_,2)*.05;return(0,se.jsxs)("article",{ref:E=>{E?b.current.set(x.id,E):b.current.delete(x.id)},className:"ui-nsc__card","data-depth":I?void 0:_,"data-leaving":I||void 0,"aria-labelledby":`${x.id}-title`,"aria-hidden":D||void 0,inert:D||I,style:{zIndex:I?10:10-_,transform:I?void 0:`translateY(${j}px) scale(${h})`,opacity:_>2?0:void 0,maxHeight:D&&y?y:void 0},children:[(0,se.jsx)(ps,{kind:x.pattern??"orbit"}),(0,se.jsxs)("div",{className:"ui-nsc__body",children:[(0,se.jsxs)("div",{className:"ui-nsc__top",children:[x.badge?(0,se.jsx)("span",{className:"ui-nsc__badge",dir:"auto",title:x.badge,children:x.badge}):(0,se.jsx)("span",{}),(0,se.jsx)("button",{type:"button",className:"ui-nsc__close","aria-label":X("aui.dismiss",{title:x.title}),onClick:E=>{E.stopPropagation(),M(x)},children:(0,se.jsx)(fs,{})})]}),(0,se.jsx)("h3",{id:`${x.id}-title`,className:"ui-nsc__title",dir:"auto",children:x.title}),(0,se.jsx)("p",{className:"ui-nsc__text",dir:"auto",children:x.text}),x.action&&(x.action.href?(0,se.jsxs)("a",{className:"ui-nsc__btn",dir:"auto",href:x.action.href,onClick:x.action.onClick,...x.action.external?{target:"_blank",rel:"noreferrer"}:{},children:[x.action.label,x.action.external&&(0,se.jsx)(gs,{})]}):(0,se.jsx)("button",{type:"button",className:"ui-nsc__btn",dir:"auto",onClick:x.action.onClick,children:x.action.label}))]})]},x.id)})})]})}function ps({kind:e}){return(0,se.jsxs)("svg",{className:"ui-nsc__pattern",viewBox:"0 0 220 160",fill:"none","aria-hidden":"true",children:[e==="orbit"&&(0,se.jsxs)(se.Fragment,{children:[(0,se.jsx)("circle",{cx:"190",cy:"10",r:"46"}),(0,se.jsx)("circle",{cx:"190",cy:"10",r:"86"}),(0,se.jsx)("circle",{cx:"190",cy:"10",r:"128"}),(0,se.jsx)("path",{d:"M60 160 220 0M0 58h220M150 0v160"}),(0,se.jsx)("circle",{cx:"150",cy:"58",r:"3.5",className:"ui-nsc__dot"})]}),e==="grid"&&(0,se.jsxs)(se.Fragment,{children:[[30,60,90,120,150,180,210].map(t=>(0,se.jsx)("path",{d:`M${t} 0v160`},`x${t}`)),[20,50,80,110,140].map(t=>(0,se.jsx)("path",{d:`M0 ${t}h220`},`y${t}`)),(0,se.jsx)("rect",{x:"150",y:"50",width:"30",height:"30",className:"ui-nsc__fill"}),(0,se.jsx)("circle",{cx:"180",cy:"50",r:"3.5",className:"ui-nsc__dot"})]}),e==="rays"&&(0,se.jsxs)(se.Fragment,{children:[[0,1,2,3,4,5,6,7].map(t=>(0,se.jsx)("path",{d:`M210 6 L${210-Math.cos(t*Math.PI/16)*230} ${6+Math.sin(t*Math.PI/16)*230}`},t)),(0,se.jsx)("path",{d:"M120 6a90 90 0 0 0 90 90"}),(0,se.jsx)("circle",{cx:"146",cy:"70",r:"3.5",className:"ui-nsc__dot"})]})]})}var fs=()=>(0,se.jsx)("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round","aria-hidden":"true",children:(0,se.jsx)("path",{d:"m4 4 8 8M12 4l-8 8"})}),gs=()=>(0,se.jsx)("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,se.jsx)("path",{d:"M5 11 11 5M6 5h5v5"})}),ms=`
/* Colors and motion as variables \u2013 override them on .ui-nsc */
.ui-nsc {
  --ui-nsc-card: var(--aui-surface, #ffffff);
  --ui-nsc-strong: var(--aui-ink, #000000);
  --ui-nsc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-nsc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-nsc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-nsc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-nsc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-nsc-fill: var(--aui-subtle, rgba(0, 0, 0, 0.06));
  --ui-nsc-art: rgba(0, 0, 0, 0.07);
  --ui-nsc-accent: rgba(0, 96, 226, 0.765);
  --ui-nsc-accent-bg: rgba(0, 96, 226, 0.05);
  --ui-nsc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-nsc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-nsc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 3px 0 rgba(0, 0, 0, 0.07);
  --ui-nsc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  position: relative;
  box-sizing: border-box;
  container-type: inline-size;
  width: 100%;
  max-width: 380px;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-nsc-ink);
  text-align: left;
  -webkit-font-smoothing: antialiased;
  transition: height 460ms var(--ui-nsc-ease);
}
.ui-nsc *, .ui-nsc *::before, .ui-nsc *::after { box-sizing: border-box; }
:where(.ui-nsc) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
:where(.ui-nsc) svg { flex: none; }
.ui-nsc button:focus-visible,
.ui-nsc a:focus-visible { outline: 2px solid var(--ui-nsc-focus); outline-offset: 2px; }

/* One white card per notice \u2013 the edge is a shadow, not a border */
.ui-nsc__card {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  overflow: hidden;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--ui-nsc-card);
  box-shadow: var(--aui-shadow-card, var(--ui-nsc-shadow));
  transform-origin: 50% 100%;
  transition:
    transform 460ms var(--ui-nsc-ease),
    opacity 300ms ease,
    box-shadow 300ms ease;
}
/* Cards behind show only their edge */
.ui-nsc__card > * { transition: opacity 260ms ease; }
.ui-nsc__card:not([data-depth="0"]) > * { opacity: 0; }
.ui-nsc__card[data-leaving] {
  opacity: 0;
  transform: translateX(40px) scale(0.98) !important;
  transition: transform 320ms var(--ui-nsc-ease), opacity 240ms ease;
}

/* Quiet hairline art in the top-right corner, with one blue mark */
.ui-nsc__pattern {
  position: absolute;
  top: 0;
  right: 0;
  width: 220px;
  height: 160px;
  stroke: var(--ui-nsc-art);
  stroke-width: 0.75;
  pointer-events: none;
  -webkit-mask-image: radial-gradient(120% 110% at 100% 0%, #000 20%, transparent 70%);
  mask-image: radial-gradient(120% 110% at 100% 0%, #000 20%, transparent 70%);
}
.ui-nsc__dot { fill: var(--ui-nsc-accent); stroke: none; }
.ui-nsc__fill { fill: var(--ui-nsc-accent-bg); }

.ui-nsc__body {
  position: relative;
  padding: 12px 12px 16px 16px;
}
.ui-nsc__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 28px;
  margin-bottom: 8px;
}
/* Tiny label: tinted fill, 10px uppercase */
.ui-nsc__badge {
  padding: 2px 6px;
  border-radius: var(--aui-radius-sm, 5px);
  background: var(--ui-nsc-fill);
  font-size: 10px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  color: var(--ui-nsc-text);
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
/* Ghost icon button */
.ui-nsc__close {
  display: grid;
  flex: none;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  transition: background-color 140ms ease, color 140ms ease;
}
:where(.ui-nsc) .ui-nsc__close { color: var(--ui-nsc-icon); }
.ui-nsc__close:hover { background: var(--ui-nsc-wash); color: var(--ui-nsc-ink); }
.ui-nsc__title {
  margin: 0;
  padding-right: 4px;
  font-size: 15px;
  font-weight: 500;
  line-height: 24px;
  color: var(--ui-nsc-strong);
  text-align: start;
  overflow-wrap: anywhere;
}
.ui-nsc__text {
  margin: 2px 0 0;
  padding-right: 4px;
  max-width: 38ch;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-nsc-text);
  text-align: start;
  overflow-wrap: anywhere;
  white-space: pre-line;
}
/* Secondary button: white with the card's hairline shadow */
.ui-nsc__btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  /* Grows with a long label instead of leaving the card */
  min-height: 28px;
  max-width: 100%;
  margin-top: 12px;
  padding: 4px 10px;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
  text-align: start;
  overflow-wrap: anywhere;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  text-decoration: none;
  transition: background-color 140ms ease, box-shadow 140ms ease, transform 160ms var(--ui-nsc-ease);
}
:where(.ui-nsc) .ui-nsc__btn { background: var(--ui-nsc-card); box-shadow: var(--ui-nsc-shadow); color: var(--ui-nsc-strong); }
.ui-nsc__btn:has(svg) { padding: 4px 8px 4px 10px; }
.ui-nsc__btn:hover { box-shadow: var(--ui-nsc-shadow-hover); }
.ui-nsc__btn:active { transform: scale(0.97); }
.ui-nsc__btn svg { color: var(--ui-nsc-icon); }

/* Narrow stacks (phones) */
@container (max-width: 340px) {
  .ui-nsc__body { padding: 10px 10px 14px 14px; }
  .ui-nsc__text { max-width: none; }
}
/* Touch screens: bigger tap targets */
@media (pointer: coarse) {
  .ui-nsc__close { width: 36px; height: 36px; margin: -4px -4px -4px 0; }
  .ui-nsc__btn { min-height: 36px; padding: 8px 14px; }
  .ui-nsc__btn:has(svg) { padding: 8px 12px 8px 14px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-nsc, .ui-nsc__card, .ui-nsc__card > * { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-nsc {
  --ui-nsc-card: var(--aui-surface, #1c1c1e);
  --ui-nsc-strong: var(--aui-ink, #ffffff);
  --ui-nsc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-nsc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-nsc-icon: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-nsc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-nsc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-nsc-fill: var(--aui-subtle, rgba(255, 255, 255, 0.08));
  --ui-nsc-art: rgba(255, 255, 255, 0.07);
  --ui-nsc-accent: var(--aui-blue, #4fb0fe);
  --ui-nsc-accent-bg: rgba(77, 141, 255, 0.1);
  --ui-nsc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-nsc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.1)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-nsc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.16)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
}
:where(.dark, [data-theme="dark"]) .ui-nsc .ui-nsc__btn { background: rgba(255, 255, 255, 0.04); }
`;var Ye=O(me(),1),ze=O(ee(),1);function an({value:e,defaultValue:t=null,onValueChange:a,min:i,max:n,step:r=1,largeStep:o,unit:s,prefix:l,locale:p,formatOptions:c,label:v,hint:b,error:f,optional:T=!1,size:M="md",className:y,inputClassName:x,id:S,name:I,form:_,disabled:D,readOnly:j,placeholder:h,onKeyDown:E,onBlur:R,ref:C,"aria-describedby":z,...u}){let g=(0,Ye.useId)(),k=S??`${g}-input`,q=`${g}-message`,w=(0,Ye.useRef)(null),[B,A]=(0,Ye.useState)(t),N=e!==void 0,H=N?e:B,K=H!=null&&Number.isFinite(H)?H:null,[F,$]=(0,Ye.useState)(null),G=r>0&&Number.isFinite(r)?r:1,Z=o&&o>0?o:G*10,d=i??-1/0,L=n??1/0,U=(0,Ye.useMemo)(()=>{try{return new Intl.NumberFormat(p,c)}catch{return new Intl.NumberFormat($e(),c)}},[p,c]),V=c?.style==="percent",Y=(0,Ye.useMemo)(()=>vs(U),[U]),J=F??(K===null?"":U.format(K)),de=!!f||u["aria-invalid"]===!0||u["aria-invalid"]==="true",je=va(f)?f:va(b)?b:null,xe=hs.includes(M)?M:"md",ae=v==null&&!u["aria-label"]&&!u["aria-labelledby"]&&typeof h=="string"?h:void 0,ce=P=>Math.min(L,Math.max(d,P)),fe=P=>{N||A(P),P!==K&&a?.(P)},Se=P=>{let Q=P.replace(/[\s  ]/g,"");if(Q==="")return null;Y.group&&(Q=Q.split(Y.group).join("")),Y.decimal!=="."&&(Q=Q.split(Y.decimal).join("."));let re=/^[-−]|[-−]$|^\(.*\)$/.test(Q);if(Q=Q.replace(/[^\d.]/g,""),Q===""||Q==="."||(Q.match(/\./g)?.length??0)>1)return NaN;let ue=Number(Q)*(re?-1:1);return V?ue/100:ue},st=()=>{if(F===null)return;let P=Se(F);if($(null),P===null)return fe(null);Number.isFinite(P)&&fe(ce(Ga(P,G)))},Ce=(P,Q=G)=>{if(D||j)return;let re=F!==null?Se(F):K,ue=re!==null&&Number.isFinite(re)?re:null,Te=Number.isFinite(d)?d:0,Qe;if(ue===null)Qe=ce(Number.isFinite(d)?d:0);else if(Q!==G)Qe=ce(Ga(Te+Math.round((ue+P*Q-Te)/G)*G,G));else{let Lt=(ue-Te)/Q,Bt=P>0?Math.floor(Lt+1e-9)+1:Math.ceil(Lt-1e-9)-1;Qe=ce(Ga(Te+Bt*Q,Q))}if($(null),Qe===ue){F!==null&&fe(Qe);return}fe(Qe),Xa(w.current,P)},Oe=K!==null&&K<=d,ct=K!==null&&K>=L,nt=(0,Ye.useRef)(null),ut=()=>{nt.current&&window.clearTimeout(nt.current.timer),nt.current=null},_t=(0,Ye.useRef)(Ce);_t.current=Ce;let Dt=P=>{ut(),_t.current(P);let Q=re=>{nt.current={dir:P,timer:window.setTimeout(()=>{_t.current(P),Q(re>=400?120:Math.max(40,re*.9))},re)}};Q(400)};(0,Ye.useEffect)(()=>ut,[]),(0,Ye.useEffect)(()=>{nt.current&&(nt.current.dir>0&&ct||nt.current.dir<0&&Oe)&&ut()},[ct,Oe]);let te=typeof s=="string"?s:"",ne=K===null?void 0:`${typeof l=="string"?l:""}${U.format(K)}${te?` ${te}`:""}`,W=P=>{let Q=D||j||(P>0?ct:Oe);return(0,ze.jsx)("button",{type:"button",className:"ui-nmic__step",tabIndex:-1,"aria-label":P>0?X("aui.increase"):X("aui.decrease"),"aria-controls":k,"aria-disabled":Q||void 0,disabled:D,onPointerDown:re=>{re.button===0&&(re.preventDefault(),Q||Dt(P))},onPointerUp:ut,onPointerLeave:ut,onPointerCancel:ut,onContextMenu:re=>re.preventDefault(),onClick:re=>{re.detail===0&&!Q&&Ce(P)},children:P>0?(0,ze.jsx)(_s,{}):(0,ze.jsx)(xs,{})})};return(0,ze.jsxs)("div",{className:["ui-nmic",y].filter(Boolean).join(" "),"data-size":xe,"data-invalid":de||void 0,"data-disabled":D||void 0,"data-readonly":j||void 0,children:[(0,ze.jsx)("style",{href:"ui-number-input-clean",precedence:"default",children:ws}),v!=null&&(0,ze.jsxs)("div",{className:"ui-nmic__head",children:[(0,ze.jsx)("label",{className:"ui-nmic__label",htmlFor:k,children:v}),T&&(0,ze.jsx)("span",{className:"ui-nmic__optional",children:X("aui.optional")})]}),(0,ze.jsxs)("div",{className:"ui-nmic__box",onPointerDown:P=>{P.target===w.current||P.target.closest("button")||(P.preventDefault(),w.current?.focus())},children:[l!=null&&(0,ze.jsx)("span",{className:"ui-nmic__affix","data-side":"start",children:l}),(0,ze.jsx)("input",{...u,ref:P=>{w.current=P,typeof C=="function"?C(P):C&&(C.current=P)},id:k,className:["ui-nmic__input",x].filter(Boolean).join(" "),type:"text",inputMode:d<0?"text":!Number.isInteger(G)||Y.decimals||V?"decimal":"numeric",role:"spinbutton",autoComplete:"off",autoCorrect:"off",spellCheck:!1,value:J,placeholder:h,disabled:D,readOnly:j,form:_,"aria-label":u["aria-label"]??ae,"aria-valuenow":K??void 0,"aria-valuemin":Number.isFinite(d)?d:void 0,"aria-valuemax":Number.isFinite(L)?L:void 0,"aria-valuetext":ne,"aria-invalid":de||void 0,"aria-describedby":[z,je?q:null].filter(Boolean).join(" ")||void 0,style:{width:`calc(${Math.max(2,(J||h||"").length)}ch + 2px)`,...u.style},onChange:P=>$(P.target.value.replace(bs,"")),onBlur:P=>{st(),R?.(P)},onKeyDown:P=>{if(E?.(P),P.defaultPrevented||P.nativeEvent.isComposing)return;let Q={ArrowUp:()=>Ce(1),ArrowDown:()=>Ce(-1),PageUp:()=>Ce(1,Z),PageDown:()=>Ce(-1,Z),Enter:()=>st(),Escape:()=>$(null)};Number.isFinite(d)&&(Q.Home=()=>($(null),fe(d),Xa(w.current,-1))),Number.isFinite(L)&&(Q.End=()=>($(null),fe(L),Xa(w.current,1)));let re=Q[P.key];!re||j||P.key==="Escape"&&F===null||(P.key!=="Enter"&&P.preventDefault(),re())}}),s!=null&&(0,ze.jsx)("span",{className:"ui-nmic__affix","data-side":"end",children:s}),(0,ze.jsxs)("span",{className:"ui-nmic__steps",children:[W(-1),W(1)]})]}),I&&(0,ze.jsx)("input",{type:"hidden",name:I,form:_,value:K??"",disabled:D}),je&&(0,ze.jsx)("p",{className:"ui-nmic__message",id:q,dir:"auto","aria-live":va(f)?"polite":void 0,children:je},va(f)?"error":"hint")]})}var hs=["sm","md","lg"],bs=/[^\d.,'’\s  \-−%]/g,va=e=>e!=null&&typeof e!="boolean"&&e!=="";function vs(e){let t=e.formatToParts(-12345.6789);return{group:t.find(a=>a.type==="group")?.value??"",decimal:t.find(a=>a.type==="decimal")?.value??".",decimals:(e.resolvedOptions().minimumFractionDigits??0)>0}}function Ga(e,t){let a=Math.max(10,(String(t).split(".")[1]??"").length);return Number(e.toFixed(Math.min(a,15)))}function Xa(e,t){!e||typeof e.animate!="function"||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||e.animate([{transform:`translateY(${t*5}px)`,opacity:.35,filter:"blur(1.5px)"},{transform:"none",opacity:1,filter:"none"}],{duration:220,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}function xs(){return(0,ze.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:(0,ze.jsx)("path",{d:"M20 12H4"})})}function _s(){return(0,ze.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:(0,ze.jsx)("path",{d:"M12 4v16M20 12H4"})})}var ws=`
/* Colors and motion as variables \u2013 override them on .ui-nmic (see Theming in the docs) */
.ui-nmic {
  --ui-nmic-title: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-nmic-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-nmic-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-nmic-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.3));
  --ui-nmic-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-nmic-surface: var(--aui-surface, #ffffff);
  --ui-nmic-wash: rgba(0, 0, 0, 0.04);
  --ui-nmic-press: rgba(0, 0, 0, 0.07);
  --ui-nmic-readonly: rgba(0, 0, 0, 0.02);
  --ui-nmic-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-nmic-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.13)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-nmic-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(0, 0, 0, 0.28)), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-nmic-danger: var(--aui-danger, #c4320a);
  --ui-nmic-danger-edge: color-mix(in srgb, var(--aui-red, #f04438) 55%, transparent);
  --ui-nmic-danger-edge-focus: rgba(229, 72, 77, 0.8);
  --ui-nmic-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-nmic-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --h: 32px;
  --px: 10px;
  --fs: 13px;
  --radius: var(--aui-radius, 7px);

  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-nmic-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-nmic[data-size="sm"] { --h: 28px; --px: 8px; --radius: calc(var(--aui-radius, 7px) - 1px); }
.ui-nmic[data-size="lg"] { --h: 36px; --px: 12px; --fs: 14px; --radius: calc(var(--aui-radius, 7px) + 1px); }
/* Touch screens: a comfortable tap height, and 16px text so iOS doesn't zoom in on focus */
@media (pointer: coarse) {
  .ui-nmic { --fs: 16px; }
  .ui-nmic[data-size="sm"] { --h: 36px; }
  .ui-nmic[data-size="md"] { --h: 40px; }
  .ui-nmic[data-size="lg"] { --h: 44px; }
}

.ui-nmic__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
.ui-nmic__label { min-width: 0; font-weight: 500; color: var(--ui-nmic-title); overflow-wrap: anywhere; cursor: default; }
.ui-nmic__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-nmic-subtle); }

/* The box: white, a hairline shadow as its edge; hover and focus only make that edge firmer \u2013 no ring */
.ui-nmic__box {
  display: flex;
  align-items: center;
  gap: 4px;
  box-sizing: border-box;
  height: var(--h);
  min-width: 0;
  padding-inline: var(--px) 4px;
  border-radius: var(--radius);
  background: var(--ui-nmic-surface);
  box-shadow: var(--ui-nmic-shadow);
  cursor: text;
  transition: box-shadow 140ms ease, background-color 140ms ease;
}
.ui-nmic__box:hover { box-shadow: var(--ui-nmic-shadow-hover); }
.ui-nmic__box:has(.ui-nmic__input:focus) { box-shadow: var(--ui-nmic-shadow-focus); }
.ui-nmic[data-invalid] .ui-nmic__box { box-shadow: 0 0 0 1px var(--ui-nmic-danger-edge), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-nmic[data-invalid] .ui-nmic__box:has(.ui-nmic__input:focus) { box-shadow: 0 0 0 1px var(--ui-nmic-danger-edge-focus), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-nmic[data-readonly] .ui-nmic__box { background: var(--ui-nmic-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.08); cursor: default; }
.ui-nmic[data-disabled] .ui-nmic__box { background: var(--ui-nmic-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06); cursor: not-allowed; }
.ui-nmic[data-disabled] { opacity: 0.55; }

/* The value: as wide as its text (set inline), so the unit follows it; it shrinks before the buttons do */
.ui-nmic__input {
  flex: 0 1 auto;
  min-width: 2ch;
  max-width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  font: inherit;
  font-size: var(--fs);
  font-variant-numeric: tabular-nums;
  color: var(--ui-nmic-ink);
  text-overflow: ellipsis;
  -webkit-appearance: none;
  appearance: none;
}
.ui-nmic__input::placeholder { color: var(--ui-nmic-faint); opacity: 1; }
.ui-nmic__input:disabled { cursor: not-allowed; }

/* Prefix and unit: quiet text right against the value */
.ui-nmic__affix {
  display: inline-flex;
  flex: 0 1 auto;
  align-items: center;
  min-width: 0;
  max-width: 40%;
  font-size: var(--fs);
  color: var(--ui-nmic-subtle);
  white-space: nowrap;
  user-select: none;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ui-nmic__affix[data-side="start"] { margin-inline-end: -2px; }
.ui-nmic__affix > svg { display: block; width: 16px; height: 16px; flex: none; color: var(--ui-nmic-icon); }

/* \u2212 and +: two small ghost buttons at the end */
.ui-nmic__steps { display: flex; flex: none; gap: 2px; margin-inline-start: auto; padding-inline-start: 4px; }
.ui-nmic__step {
  display: grid;
  place-items: center;
  position: relative;
  width: calc(var(--h) - 8px);
  height: calc(var(--h) - 8px);
  max-width: 26px;
  max-height: 26px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: calc(var(--radius) - 3px);
  background: transparent;
  color: var(--ui-nmic-icon);
  cursor: pointer;
  touch-action: manipulation;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-nmic__step:hover:not([aria-disabled]):not(:disabled) { background: var(--ui-nmic-wash); color: var(--ui-nmic-ink); }
.ui-nmic__step:active:not([aria-disabled]):not(:disabled) { background: var(--ui-nmic-press); }
.ui-nmic__step:focus-visible { outline: 2px solid var(--ui-nmic-focus); outline-offset: -2px; }
.ui-nmic__step[aria-disabled], .ui-nmic__step:disabled { opacity: 0.35; cursor: default; }
.ui-nmic__step svg { display: block; transition: transform 120ms var(--ui-nmic-ease); }
.ui-nmic__step:active:not([aria-disabled]):not(:disabled) svg { transform: scale(0.86); }
.ui-nmic[data-readonly] .ui-nmic__steps { display: none; }
/* Touch screens: bigger buttons and a hit area that reaches past them */
@media (pointer: coarse) {
  .ui-nmic__step { width: 32px; height: 32px; max-width: none; max-height: none; }
  .ui-nmic__step::before { content: ""; position: absolute; inset: -4px 0; }
}

/* Under the field: the hint, or the error in its place */
.ui-nmic__message {
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-nmic-subtle);
  overflow-wrap: anywhere;
  animation: ui-nmic-message 260ms var(--ui-nmic-ease);
}
.ui-nmic[data-invalid] .ui-nmic__message { color: var(--ui-nmic-danger); }

@keyframes ui-nmic-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-nmic * { animation-duration: 1ms !important; transition-duration: 1ms !important; }
  .ui-nmic__box { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-nmic {
  --ui-nmic-title: var(--aui-ink, rgba(255, 255, 255, 0.92));
  --ui-nmic-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-nmic-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-nmic-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-nmic-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-nmic-surface: var(--aui-surface, #1c1c1e);
  --ui-nmic-wash: rgba(255, 255, 255, 0.07);
  --ui-nmic-press: rgba(255, 255, 255, 0.11);
  --ui-nmic-readonly: rgba(255, 255, 255, 0.03);
  --ui-nmic-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-nmic-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-nmic-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(255, 255, 255, 0.3)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-nmic-danger: var(--aui-danger, #ff8a7a);
  --ui-nmic-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 50%, transparent);
  --ui-nmic-danger-edge-focus: rgba(255, 99, 105, 0.75);
  --ui-nmic-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-nmic[data-readonly] .ui-nmic__box,
:where(.dark, [data-theme="dark"]) .ui-nmic[data-disabled] .ui-nmic__box { box-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.12); }
`;var be=O(me(),1),ye=O(ee(),1),Ya=e=>String(e).padStart(2,"0"),ys=e=>e>=86400?`${Math.floor(e/86400)}d ${Math.floor(e%86400/3600)}h`:e>=3600?`${Math.floor(e/3600)}:${Ya(Math.floor(e%3600/60))}:${Ya(e%60)}`:`${Math.floor(e/60)}:${Ya(e%60)}`,ks=24,Es=e=>e.normalize("NFKC").replace(/[\u0660-\u0669]/g,t=>String(t.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,t=>String(t.charCodeAt(0)-1776)),Ns=()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,nn={check:"M5.5 12.5l4 4L18.5 8",alert:"M12 8v4.5M12 16h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z"};function Ms({length:e=6,separator:t=!1,numeric:a=!0,value:i,defaultValue:n="",onChange:r,onComplete:o,status:s="idle",errorMessage:l=X("aui.otp.error"),clearOnError:p=!0,successLabel:c=X("aui.otp.verified"),onResend:v,resendIn:b=30,align:f="start",disabled:T=!1,autoFocus:M=!1,label:y=X("aui.otp.label"),className:x}){let S=Number.isFinite(e)?Math.min(ks,Math.max(1,Math.floor(e))):6,I=Number.isFinite(b)&&b>0?Math.floor(b):0,_=W=>{let P="";for(let Q of Es(String(W??""))){let re=a?/[0-9]/.test(Q)?Q:"":/[a-z0-9]/i.test(Q)?Q.toUpperCase():"";re&&P.length<S&&(P+=re)}return P},[D,j]=(0,be.useState)(()=>_(n)),h=_(i??D),[E,R]=(0,be.useState)(Math.min(h.length,S-1)),[C,z]=(0,be.useState)(!1),[u,g]=(0,be.useState)(!1),[k,q]=(0,be.useState)(!1),[w,B]=(0,be.useState)(!1),[A,N]=(0,be.useState)(I),[H,K]=(0,be.useState)(""),F=(0,be.useRef)(null),$=(0,be.useRef)(null),G=(0,be.useRef)(null),Z=(0,be.useRef)(null),d=(0,be.useRef)(null),L=(0,be.useRef)([]),U=(0,be.useRef)([]),V=(0,be.useId)(),Y=(0,be.useRef)(h),J=(0,be.useRef)([]),de=(0,be.useRef)([]),je=(0,be.useRef)(0);if(Y.current!==h){let W=Y.current,P=[...h].map((ue,Te)=>ue!==W[Te]),Q=P.indexOf(!0),re=P.filter(Boolean).length>1;P.forEach((ue,Te)=>{ue&&(J.current[Te]=++je.current,de.current[Te]=re?(Te-Q)*45:0)}),Y.current=h}let xe=Math.min(E,h.length,S-1),ae=t===!0?Math.floor(S/2):typeof t=="number"?t:0,ce=s==="verifying"||s==="success",fe=ce||w||T,Se=s==="error"&&u,st=!ce&&!T&&(C||h.length>0&&h.length<S),Ce=(W,P,Q=!0)=>{i===void 0&&j(W),W!==h&&r?.(W),R(Math.max(0,Math.min(P,W.length,S-1))),Q&&(u&&W.length&&g(!1),W.length===S&&W!==h&&o?.(W))},Oe=W=>{if(fe)return;let P=W.value,Q=W.selectionStart??P.length,re=_(P),ue=_(P.slice(0,Q)).length;if(re===h){W.value=h,_t();return}Ce(re,ue)},ct=W=>{if(W.preventDefault(),fe)return;let P=_(W.clipboardData.getData("text"));if(!P)return;if(P.length>=S)return Ce(P.slice(0,S),S-1);let Q=(h.slice(0,xe)+P+h.slice(xe+P.length)).slice(0,S);Ce(Q,xe+P.length)},nt=W=>{let P=Math.min(h.length,S-1),Q={ArrowLeft:xe-1,ArrowRight:xe+1,Home:0,End:P,ArrowUp:0,ArrowDown:P};W.key in Q&&!W.shiftKey&&!W.metaKey&&(W.preventDefault(),R(Math.max(0,Math.min(Q[W.key],P))))},ut=W=>{let P=L.current.findIndex(Q=>Q&&W<Q.getBoundingClientRect().right+4);P<0&&(P=S-1),R(Math.min(P,h.length,S-1)),requestAnimationFrame(_t)},_t=()=>{let W=F.current;if(!W||document.activeElement!==W)return;let P=Math.min(E,h.length,S-1);P<h.length?W.setSelectionRange(P,P+1):W.setSelectionRange(P,P)};(0,be.useLayoutEffect)(_t),(0,be.useEffect)(()=>{M&&F.current?.focus({preventScroll:!0})},[M]),(0,be.useLayoutEffect)(()=>{let W=G.current,P=L.current[xe];if(W&&P){let ue=!W.dataset.ready;ue&&(W.style.transition="none"),W.style.width=`${P.offsetWidth}px`,W.style.height=`${P.offsetHeight}px`,W.style.transform=`translate(${P.offsetLeft}px, ${P.offsetTop}px)`,ue&&(W.dataset.ready="1",W.offsetWidth,W.style.transition="")}let Q=Z.current,re=$.current;if(Q&&re&&d.current){let ue=s==="success"?d.current.offsetWidth:re.offsetWidth;Q.style.width=`${ue}px`;let Te=re.parentElement?.parentElement,Qe=0;if(Te&&ue>re.offsetWidth){let Lt=Te.getBoundingClientRect(),Bt=re.getBoundingClientRect(),Vt=Bt.left+Bt.width/2-ue/2;Qe=Math.min(Math.max(Vt,Lt.left),Lt.right-ue)-Vt}Q.style.marginLeft=Qe?`${Qe}px`:""}}),(0,be.useEffect)(()=>{let W=$.current;if(!W)return;let P=new ResizeObserver(()=>{let Q=G.current,re=L.current[xe];Q&&re&&(Q.style.width=`${re.offsetWidth}px`,Q.style.height=`${re.offsetHeight}px`,Q.style.transform=`translate(${re.offsetLeft}px, ${re.offsetTop}px)`),Z.current&&s!=="success"&&(Z.current.style.width=`${W.offsetWidth}px`)});return P.observe(W),()=>P.disconnect()},[xe,s]);let Dt=(0,be.useRef)(s);(0,be.useEffect)(()=>{let W=Dt.current;if(Dt.current=s,s!==W){if(s==="verifying"&&K(X("aui.otp.verifying")),s==="success"&&K(c),s!=="error"){g(!1);return}g(!0),K(typeof l=="string"?l:X("aui.otp.errorShort")),Ns()||$.current?.animate([{transform:"none"},{transform:"translateX(-6px)"},{transform:"translateX(5px)"},{transform:"translateX(-3px)"},{transform:"translateX(2px)"},{transform:"none"}],{duration:420,easing:"ease-out"}),p&&(B(!0),U.current.push(window.setTimeout(()=>q(!0),700),window.setTimeout(()=>{q(!1),B(!1),Ce("",0,!1)},980)))}},[s]),(0,be.useEffect)(()=>()=>U.current.forEach(clearTimeout),[]),(0,be.useEffect)(()=>{if(A<=0){v&&I>0&&K(X("aui.otp.canResend"));return}let W=window.setTimeout(()=>N(P=>P-1),1e3);return()=>clearTimeout(W)},[A]);let te=()=>{v?.(),N(I),K(X("aui.otp.newCode"))},ne=[];for(let W=0;W<S;W++){ae>0&&ae<S&&W===ae&&ne.push((0,ye.jsx)("span",{className:"ui-otpc__sep"},"sep"));let P=h[W];ne.push((0,ye.jsx)("span",{ref:Q=>{L.current[W]=Q},className:"ui-otpc__box","data-filled":P?"":void 0,style:{"--i":W},children:P&&(0,ye.jsx)("span",{className:"ui-otpc__char",style:{animationDelay:`${de.current[W]??0}ms`},children:P},J.current[W])},W))}return(0,ye.jsxs)("div",{className:["ui-otpc",x].filter(Boolean).join(" "),"data-status":s,"data-error":Se||void 0,"data-align":f,"data-disabled":T||void 0,children:[(0,ye.jsx)("style",{href:"ui-otp-input-clean",precedence:"default",children:Cs}),(0,ye.jsx)("div",{className:"ui-otpc__field",children:(0,ye.jsxs)("div",{ref:$,className:"ui-otpc__slots",dir:"ltr","data-clearing":k||void 0,style:{"--n":S,"--sep-w":ae>0&&ae<S?"calc(var(--ui-otpc-gap) + 8px)":"0px"},children:[ne,(0,ye.jsx)("span",{ref:G,className:"ui-otpc__ring","data-show":st||void 0,"aria-hidden":"true",children:(0,ye.jsx)("span",{className:"ui-otpc__caret","data-show":C&&!h[xe]&&!fe||void 0})}),(0,ye.jsx)("span",{ref:Z,className:"ui-otpc__pill","aria-hidden":"true",children:(0,ye.jsxs)("span",{ref:d,className:"ui-otpc__pill-inner",children:[(0,ye.jsx)("svg",{viewBox:"0 0 24 24",className:"ui-otpc__check","aria-hidden":"true",children:(0,ye.jsx)("path",{d:nn.check,pathLength:1})}),(0,ye.jsx)("span",{className:"ui-otpc__pill-text",title:c,children:c})]})}),(0,ye.jsx)("input",{ref:F,className:"ui-otpc__input",type:"text",value:h,inputMode:a?"numeric":"text",pattern:a?"[0-9]*":void 0,autoComplete:"one-time-code",autoCapitalize:a?"off":"characters",autoCorrect:"off",spellCheck:!1,enterKeyHint:"done","aria-label":`${y}, ${X(a?"aui.otp.digits":"aui.otp.characters",{count:S})}`,"aria-invalid":Se||void 0,"aria-describedby":Se?`${V}-msg`:void 0,disabled:T,readOnly:ce||w,onChange:W=>Oe(W.currentTarget),onPaste:ct,onKeyDown:nt,onFocus:()=>{z(!0),requestAnimationFrame(_t)},onBlur:()=>z(!1),onPointerUp:W=>ut(W.clientX),onSelect:W=>{let P=W.currentTarget,Q=xe<h.length?[xe,xe+1]:[xe,xe];(P.selectionStart!==Q[0]||P.selectionEnd!==Q[1])&&_t()}})]})}),(0,ye.jsx)("div",{className:"ui-otpc__msg","data-show":Se||void 0,children:(0,ye.jsx)("div",{className:"ui-otpc__msg-inner",children:(0,ye.jsxs)("p",{id:`${V}-msg`,className:"ui-otpc__msg-text",children:[(0,ye.jsx)("svg",{viewBox:"0 0 24 24",className:"ui-otpc__alert","aria-hidden":"true",children:(0,ye.jsx)("path",{d:nn.alert})}),(0,ye.jsx)("span",{children:l})]})})}),v&&(0,ye.jsxs)("div",{className:"ui-otpc__resend","data-hidden":s==="success"||void 0,children:[(0,ye.jsx)("span",{className:"ui-otpc__resend-q",children:X("aui.otp.didntGet")})," ",A>0?(0,ye.jsxs)("span",{className:"ui-otpc__swap ui-otpc__wait",children:[X("aui.otp.resendIn"),"\xA0",(0,ye.jsx)("span",{className:"ui-otpc__time",children:ys(A)})]},"wait"):(0,ye.jsx)("button",{type:"button",className:"ui-otpc__swap ui-otpc__resend-btn",onClick:te,disabled:T||ce,children:X("aui.otp.resend")},"go")]}),(0,ye.jsx)("span",{className:"ui-otpc__live","aria-live":"polite",children:H})]})}var Cs=`
/* Colors, size and motion as variables \u2013 override them on .ui-otpc */
.ui-otpc {
  --ui-otpc-box: 40px;
  --ui-otpc-gap: 8px;
  --ui-otpc-card: var(--aui-surface, #ffffff);
  --ui-otpc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-otpc-strong: #000000;
  --ui-otpc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-otpc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-otpc-faint: rgba(0, 0, 0, 0.27);
  --ui-otpc-icon: rgba(0, 0, 0, 0.447);
  --ui-otpc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-otpc-fill: rgba(0, 0, 0, 0.06);
  --ui-otpc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-otpc-shine: rgba(255, 255, 255, 0.82);
  --ui-otpc-accent: rgba(0, 96, 226, 0.765);
  --ui-otpc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-otpc-halo: rgba(0, 96, 226, 0.35);
  --ui-otpc-danger: var(--aui-red, #f04438);
  --ui-otpc-success: var(--aui-success, #1e8a4f);
  --ui-otpc-danger-tint: color-mix(in srgb, var(--aui-red, #f04438) 8%, transparent);
  --ui-otpc-success-tint: color-mix(in srgb, var(--aui-green, #5fc88a) 8%, transparent);
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-otpc-lift: 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-otpc-shadow: var(--aui-shadow-card, 0 0 0 0.5px var(--ui-otpc-line), var(--ui-otpc-lift));
  --ui-otpc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  container-type: inline-size;
  display: grid;
  justify-self: stretch; /* it sizes the boxes from its own width, so it must never shrink to fit them */
  width: 100%;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-otpc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-otpc *, .ui-otpc *::before, .ui-otpc *::after { box-sizing: border-box; }
:where(.ui-otpc) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; }
.ui-otpc[data-align="center"] { justify-items: center; text-align: center; }
.ui-otpc[data-disabled] { opacity: 0.55; }

.ui-otpc__field { display: flex; min-width: 0; padding: 3px 0; }
.ui-otpc[data-align="center"] .ui-otpc__field { justify-content: center; }

/* The cells scale down to fit their container (phones at 320px), up to --ui-otpc-box */
.ui-otpc__slots {
  --size: min(var(--ui-otpc-box), calc((100cqi - 6px - (var(--n) - 1) * var(--ui-otpc-gap) - var(--sep-w)) / var(--n)));
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--ui-otpc-gap);
}
/* White cells with the card's hairline shadow */
.ui-otpc__box {
  position: relative;
  display: grid;
  place-items: center;
  flex: none;
  width: var(--size);
  height: calc(var(--size) * 1.1);
  overflow: hidden;
  border-radius: calc(var(--size) * 0.2);
  background: var(--ui-otpc-card);
  box-shadow: var(--ui-otpc-shadow);
  font-size: min(15px, calc(var(--size) * 0.375));
  line-height: 24px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: var(--ui-otpc-ink);
  transition: box-shadow 220ms ease, background-color 220ms ease, color 220ms ease, transform 380ms var(--ui-otpc-ease), opacity 260ms ease;
}
.ui-otpc__sep { flex: none; width: 8px; height: 1px; border-radius: 1px; background: var(--ui-otpc-faint); transition: opacity 200ms ease; }

/* Digits pop in \u2013 a small lift out of a blur, no bounce */
.ui-otpc__char { display: block; animation: ui-otpc-pop 280ms var(--ui-otpc-ease) both; }
.ui-otpc__slots[data-clearing] .ui-otpc__char { animation: ui-otpc-out 240ms ease both; animation-delay: calc((var(--n) - var(--i)) * 22ms) !important; }

/* One blue outline glides from cell to cell; its thin caret blinks softly in an empty cell */
.ui-otpc__ring {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1;
  display: grid;
  place-items: center;
  border-radius: calc(var(--size) * 0.2);
  box-shadow: 0 0 0 0.5px var(--ui-otpc-accent), 0 0 0 2px var(--ui-otpc-halo);
  opacity: 0;
  pointer-events: none;
  transition: transform 260ms var(--ui-otpc-ease), width 260ms var(--ui-otpc-ease), opacity 180ms ease, box-shadow 220ms ease;
}
.ui-otpc__ring[data-show] { opacity: 1; }
.ui-otpc__caret { width: 1px; height: 18px; max-height: 42%; border-radius: 1px; background: var(--ui-otpc-accent); opacity: 0; }
.ui-otpc__caret[data-show] { animation: ui-otpc-blink 1.1s ease-in-out infinite; }

/* The real input lies over the cells, invisible \u2013 it takes taps, keys, paste and SMS autofill */
.ui-otpc__input {
  position: absolute;
  inset: 0;
  z-index: 2;
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  outline: none;
  background: transparent;
  color: transparent;
  -webkit-text-fill-color: transparent;
  caret-color: transparent;
  font-size: 16px; /* iOS doesn't zoom into inputs of 16px and up */
  letter-spacing: -1em;
  cursor: text;
  appearance: none;
}
.ui-otpc__input::selection { background: transparent; }
.ui-otpc__input:-webkit-autofill { -webkit-box-shadow: 0 0 0 100px transparent inset; transition: background-color 9999s; }
.ui-otpc__input[readonly], .ui-otpc__input:disabled { cursor: default; }

/* Verifying: the digits turn gray and a lighter band passes over the cells, one after another */
.ui-otpc__box::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(100deg, transparent 20%, var(--ui-otpc-shine) 50%, transparent 80%);
  transform: translateX(-120%);
  opacity: 0;
  pointer-events: none;
}
.ui-otpc[data-status="verifying"] .ui-otpc__box::after { opacity: 1; animation: ui-otpc-shimmer 1.3s ease-in-out infinite; animation-delay: calc(var(--i) * 70ms); }
.ui-otpc[data-status="verifying"] .ui-otpc__box { background: var(--ui-otpc-wash); box-shadow: 0 0 0 0.5px var(--ui-otpc-line); color: var(--ui-otpc-text); }

/* Error: no red strokes \u2013 the cells get a faint red fill and the digits turn red */
.ui-otpc[data-error] .ui-otpc__box { background: var(--ui-otpc-danger-tint); color: var(--ui-otpc-danger); }

/* Success: the cells slide together and fade while one frame morphs into the "Verified" chip */
.ui-otpc__pill {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 1;
  display: grid;
  place-items: center;
  height: calc(var(--size) * 1.1);
  overflow: hidden;
  border-radius: calc(var(--size) * 0.2);
  background: var(--ui-otpc-card);
  box-shadow: var(--ui-otpc-shadow);
  opacity: 0;
  transform: translate(-50%, -50%);
  pointer-events: none;
  transition: width 300ms var(--ui-otpc-ease), background-color 300ms ease, opacity 160ms ease 140ms;
}
.ui-otpc__pill-inner {
  display: inline-flex;
  max-width: 100cqi; /* a long label shortens instead of leaving the field */
  align-items: center;
  gap: 6px;
  padding: 0 14px 0 12px;
  font-size: 13px;
  line-height: 20px;
  font-weight: 500;
  white-space: nowrap;
  color: var(--ui-otpc-ink);
  opacity: 0;
  transition: opacity 160ms ease;
}
.ui-otpc__pill-text { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-otpc__check { width: 16px; height: 16px; flex: none; fill: none; stroke: var(--ui-otpc-success); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.ui-otpc__check path { stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset 120ms ease; }
.ui-otpc[data-status="success"] .ui-otpc__box {
  transform: translateX(calc(((var(--n) - 1) / 2 - var(--i)) * (var(--size) + var(--ui-otpc-gap)))) scale(0.7);
  opacity: 0;
  transition: transform 340ms var(--ui-otpc-ease), opacity 220ms ease 120ms;
}
.ui-otpc[data-status="success"] .ui-otpc__sep { opacity: 0; }
.ui-otpc[data-status="success"] .ui-otpc__pill {
  background: var(--ui-otpc-success-tint);
  opacity: 1;
  transition: width 460ms var(--ui-otpc-ease) 220ms, background-color 300ms ease 300ms, opacity 160ms ease 120ms;
}
.ui-otpc[data-status="success"] .ui-otpc__pill-inner { opacity: 1; transition: opacity 240ms ease 460ms; }
.ui-otpc[data-status="success"] .ui-otpc__check path { stroke-dashoffset: 0; transition: stroke-dashoffset 380ms var(--ui-otpc-ease) 560ms; }

/* The error message grows in below, then folds away */
.ui-otpc__msg { display: grid; grid-template-rows: 0fr; width: 100%; transition: grid-template-rows 300ms var(--ui-otpc-ease); }
.ui-otpc__msg[data-show] { grid-template-rows: 1fr; }
.ui-otpc__msg-inner { min-height: 0; overflow: hidden; }
.ui-otpc__msg-text {
  margin: 0;
  overflow-wrap: anywhere;
  padding-top: 8px;
  font-size: 12px;
  line-height: 16px;
  text-wrap: balance;
  color: var(--ui-otpc-text);
  opacity: 0;
  transform: translateY(-4px);
  transition: opacity 200ms ease, transform 300ms var(--ui-otpc-ease);
}
.ui-otpc__msg[data-show] .ui-otpc__msg-text { opacity: 1; transform: none; transition-delay: 60ms; }
/* The icon sits inline, so a wrapped message stays centered with it */
.ui-otpc__alert { display: inline-block; width: 14px; height: 14px; margin-right: 6px; vertical-align: -3px; fill: none; stroke: var(--ui-otpc-danger); stroke-width: 1.7; stroke-linecap: round; }

/* Resend: a countdown that turns into a tab-style button */
.ui-otpc__resend {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 8px;
  min-height: 28px;
  margin-top: 12px;
  font-size: 12px;
  line-height: 16px;
  font-variant-numeric: tabular-nums;
  color: var(--ui-otpc-muted);
  transition: opacity 220ms ease;
}
.ui-otpc[data-align="center"] .ui-otpc__resend { justify-content: center; }
.ui-otpc__resend[data-hidden] { opacity: 0; visibility: hidden; transition: opacity 220ms ease, visibility 0s 220ms; }
.ui-otpc__swap { display: inline-block; animation: ui-otpc-in 260ms var(--ui-otpc-ease) both; }
.ui-otpc__wait { color: var(--ui-otpc-text); }
.ui-otpc__time { display: inline-block; min-width: 3.4ch; text-align: left; color: var(--ui-otpc-ink); }
.ui-otpc__resend-btn {
  position: relative;
  padding: 4px 10px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  box-shadow: inset 0 0 0 0.5px var(--ui-otpc-line);
  font-size: 13px;
  line-height: 20px;
  font-weight: 500;
  color: var(--ui-otpc-text);
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-otpc__resend-btn:hover { background: var(--ui-otpc-wash); color: var(--ui-otpc-ink); }
.ui-otpc__resend-btn:active { background: var(--ui-otpc-fill); }
.ui-otpc__resend-btn:focus-visible { outline: 2px solid var(--ui-otpc-focus); outline-offset: 2px; }
.ui-otpc__resend-btn:disabled { color: var(--aui-placeholder, var(--ui-otpc-faint)); background: none; cursor: default; }
.ui-otpc__live { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

@keyframes ui-otpc-pop { from { opacity: 0; transform: translateY(4px) scale(0.7); filter: blur(3px); } to { opacity: 1; transform: none; filter: none; } }
@keyframes ui-otpc-out { to { opacity: 0; transform: translateY(-4px) scale(0.8); filter: blur(2px); } }
@keyframes ui-otpc-blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
@keyframes ui-otpc-shimmer { 0% { transform: translateX(-120%); } 55%, 100% { transform: translateX(120%); } }
@keyframes ui-otpc-in { from { opacity: 0; transform: translateY(3px); filter: blur(2px); } to { opacity: 1; transform: none; filter: none; } }

/* Narrow containers (phones): tighter gaps, the question before "Resend" drops first */
@container (max-width: 340px) {
  .ui-otpc__slots { --ui-otpc-gap: 6px; }
  .ui-otpc__sep { width: 6px; }
}
@container (max-width: 250px) {
  .ui-otpc__resend-q { display: none; }
}
/* Touch screens: a taller Resend button */
@media (hover: none) and (pointer: coarse) {
  .ui-otpc__resend-btn { padding: 7px 12px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-otpc *, .ui-otpc *::before, .ui-otpc *::after { animation: none !important; transition: none !important; }
  .ui-otpc__caret[data-show] { opacity: 1; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-otpc {
  --ui-otpc-card: var(--aui-surface, #1c1c1e);
  --ui-otpc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-otpc-strong: #ffffff;
  --ui-otpc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-otpc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-otpc-faint: rgba(255, 255, 255, 0.3);
  --ui-otpc-icon: rgba(255, 255, 255, 0.5);
  --ui-otpc-line: var(--aui-border, rgba(255, 255, 255, 0.1));
  --ui-otpc-fill: rgba(255, 255, 255, 0.08);
  --ui-otpc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.03));
  --ui-otpc-shine: rgba(255, 255, 255, 0.1);
  --ui-otpc-accent: var(--aui-blue, #4fb0fe);
  --ui-otpc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-otpc-halo: rgba(77, 141, 255, 0.5);
  --ui-otpc-danger: var(--aui-red, #ff6b5f);
  --ui-otpc-success: var(--aui-green, #5fc88a);
  --ui-otpc-danger-tint: color-mix(in srgb, var(--aui-red, #ff6b5f) 14%, transparent);
  --ui-otpc-success-tint: color-mix(in srgb, var(--aui-green, #7dcf9f) 14%, transparent);
  --ui-otpc-lift: 0 1px 2px 0 rgba(0, 0, 0, 0.4);
}
`;var yt=O(me(),1),Ot=O(ee(),1);function Ts({open:e,onClose:t,children:a,side:i="bottom",align:n="start",offset:r=10,anchor:o,title:s,description:l,width:p,focusOnOpen:c=!0,unstyled:v,className:b,style:f,role:T="dialog",ref:M,...y}){let x=(0,yt.useId)(),S=`${x}-title`,I=`${x}-desc`,_=(0,yt.useRef)(null),D=(0,yt.useRef)(t);D.current=t;let j=(0,yt.useRef)(!e);e||(j.current=!0);let h=()=>o?.current??_.current?.parentElement??null,E=C=>!!C&&(!!_.current?.contains(C)||!!h()?.contains(C));if((0,yt.useLayoutEffect)(()=>{let C=_.current;if(!e||!C)return;As(C);let z=()=>{let g=h();g&&zs(C,g.getBoundingClientRect(),i,n,r)};z(),window.addEventListener("resize",z),window.addEventListener("scroll",z,!0);let u=typeof ResizeObserver>"u"?null:new ResizeObserver(z);return u?.observe(C),()=>{window.removeEventListener("resize",z),window.removeEventListener("scroll",z,!0),u?.disconnect(),Rs(C)}},[e,i,n,r]),(0,yt.useEffect)(()=>{let C=_.current;if(!e||!C)return;c&&j.current&&!C.contains(document.activeElement)&&(Ls(C)??C).focus({preventScroll:!0});let z=rn(h(),C),u=C.contains(document.activeElement),g=()=>u=!0,k=q=>u=!!q.relatedTarget&&C.contains(q.relatedTarget);return C.addEventListener("focusin",g),C.addEventListener("focusout",k),()=>{C.removeEventListener("focusin",g),C.removeEventListener("focusout",k),u&&Ss(z)}},[e]),(0,yt.useEffect)(()=>{if(!e)return;let C=g=>{E(g.target)||D.current()},z=g=>{if(g.key!=="Escape"||g.defaultPrevented)return;let k=g.target?.closest?.("[popover]");if(k&&k!==_.current&&_.current?.contains(k))return;g.preventDefault(),g.stopPropagation();let q=E(document.activeElement),w=rn(h(),_.current);D.current(),q&&w?.focus({preventScroll:!0})},u=g=>{let k=g.relatedTarget;E(g.target)&&k&&!E(k)&&D.current()};return document.addEventListener("pointerdown",C,!0),window.addEventListener("keydown",z,!0),document.addEventListener("focusout",u),()=>{document.removeEventListener("pointerdown",C,!0),window.removeEventListener("keydown",z,!0),document.removeEventListener("focusout",u)}},[e]),!e)return null;let R=Yt(s)||Yt(l);return(0,Ot.jsxs)("div",{...y,ref:C=>{_.current=C,typeof M=="function"?M(C):M&&(M.current=C)},className:["ui-popc",b].filter(Boolean).join(" "),"data-unstyled":v||void 0,role:T,"aria-labelledby":Yt(s)?S:y["aria-labelledby"],"aria-describedby":Yt(l)?I:y["aria-describedby"],tabIndex:-1,popover:"manual","data-side":i,"data-align":n,style:p!=null?{...f,width:p,maxWidth:"calc(100vw - 16px)"}:f,children:[(0,Ot.jsx)("style",{href:"ui-popover-clean",precedence:"default",children:Ps}),R&&(0,Ot.jsxs)("div",{className:"ui-popc__head",children:[Yt(s)&&(0,Ot.jsx)("p",{className:"ui-popc__title",id:S,children:s}),Yt(l)&&(0,Ot.jsx)("p",{className:"ui-popc__desc",id:I,children:l})]}),a]})}var Yt=e=>e!=null&&typeof e!="boolean"&&e!=="",Ls=e=>[...e.querySelectorAll("input, textarea, select, button, [href], [tabindex]")].find(t=>t.tabIndex>=0&&!t.disabled&&t.getClientRects().length>0);function rn(e,t){if(!e)return null;if(e.matches("button, [href], input, [tabindex]"))return e;for(let a of e.querySelectorAll("button, [href], input, [tabindex]"))if(!t?.contains(a))return a;return null}var Ss=e=>window.setTimeout(()=>{let t=document.activeElement;e?.isConnected&&(!t||t===document.body)&&e.focus({preventScroll:!0})});function As(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function Rs(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function zs(e,t,a,i,n){let o=document.documentElement.clientWidth||window.innerWidth,s=window.innerHeight;e.style.maxHeight="";let l=e.offsetWidth,p=e.offsetHeight,c={bottom:s-t.bottom-n-8,top:t.top-n-8,right:o-t.right-n-8,left:t.left-n-8},v={top:"bottom",bottom:"top",left:"right",right:"left"},b=a,f=i;c[b]<(b==="top"||b==="bottom"?p:l)&&c[v[b]]>c[b]&&(b=v[b]),(b==="left"||b==="right")&&c[b]<l&&(b=c.bottom>=c.top?"bottom":"top");let T,M;if(b==="top"||b==="bottom"){let y=Math.min(p,Math.max(120,c[b]));T=b==="bottom"?t.bottom+n:t.top-n-y,M=f==="start"?t.left:f==="end"?t.right-l:t.left+t.width/2-l/2,f==="start"&&M+l>o-8&&t.right-l>=8?(f="end",M=t.right-l):f==="end"&&M<8&&t.left+l<=o-8&&(f="start",M=t.left),M=Math.min(Math.max(8,M),o-8-l),p>y&&(e.style.maxHeight=`${y}px`)}else M=b==="right"?t.right+n:t.left-n-l,T=f==="start"?t.top:f==="end"?t.bottom-p:t.top+t.height/2-p/2,f==="start"&&T+p>s-8&&t.bottom-p>=8?(f="end",T=t.bottom-p):f==="end"&&T<8&&t.top+p<=s-8&&(f="start",T=t.top),T=Math.min(Math.max(8,T),Math.max(8,s-8-p)),p>s-16&&(e.style.maxHeight=`${s-16}px`);e.style.top=`${Math.round(T)}px`,e.style.left=`${Math.round(M)}px`,e.dataset.side=b,e.dataset.align=f}var Ps=`
/* Colors and motion as variables \u2013 override them on .ui-popc (see Theming in the docs) */
.ui-popc {
  --ui-popc-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-popc-strong: var(--aui-ink, #000000);
  --ui-popc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-popc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-popc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 12px 32px -8px rgba(0, 0, 0, 0.16));
  --ui-popc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A white card in the top layer: a 0.5px edge and a soft drop */
  position: fixed;
  inset: auto;
  z-index: 1000;
  display: block;
  box-sizing: border-box;
  max-height: calc(100vh - 16px);
  margin: 0;
  border: 0;
  transform-origin: top left;
  animation: ui-popc-in 220ms var(--ui-popc-ease) both;
  max-width: calc(100vw - 16px);
}
/* Unstyled: the browser's popover look switched off at no weight, so any class of yours wins */
:where(.ui-popc) { padding: 0; background: none; color: inherit; overflow: visible; }
/* The card itself \u2013 left out with unstyled, so your own classes draw it */
.ui-popc:not([data-unstyled]) {
  /* Fits its content up to 360px \u2013 a long URL or name wraps instead of stretching it; the width prop lifts the cap */
  max-width: min(360px, calc(100vw - 16px));
  padding: 14px;
  border-radius: calc(var(--aui-radius-lg, 10px) + 2px);
  background: var(--ui-popc-surface);
  box-shadow: var(--ui-popc-shadow);
  color: var(--ui-popc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  text-align: start;
  overflow: auto;
  overscroll-behavior: contain;
  -webkit-font-smoothing: antialiased;
}
.ui-popc::backdrop { display: none; }
.ui-popc:focus { outline: none; }
.ui-popc *, .ui-popc *::before, .ui-popc *::after { box-sizing: border-box; }

/* It grows out of the side and edge it is attached to */
.ui-popc[data-align="end"] { transform-origin: top right; }
.ui-popc[data-align="center"] { transform-origin: top center; }
.ui-popc[data-side="top"] { transform-origin: bottom left; animation-name: ui-popc-in-up; }
.ui-popc[data-side="top"][data-align="end"] { transform-origin: bottom right; }
.ui-popc[data-side="top"][data-align="center"] { transform-origin: bottom center; }
.ui-popc[data-side="right"] { transform-origin: top left; animation-name: ui-popc-in-right; }
.ui-popc[data-side="right"][data-align="end"] { transform-origin: bottom left; }
.ui-popc[data-side="right"][data-align="center"] { transform-origin: center left; }
.ui-popc[data-side="left"] { transform-origin: top right; animation-name: ui-popc-in-left; }
.ui-popc[data-side="left"][data-align="end"] { transform-origin: bottom right; }
.ui-popc[data-side="left"][data-align="center"] { transform-origin: center right; }

.ui-popc__head { display: grid; gap: 2px; min-width: 0; }
.ui-popc__head:not(:last-child) { margin-bottom: 12px; }
.ui-popc__title { margin: 0; font-weight: 500; color: var(--ui-popc-strong); overflow-wrap: anywhere; }
.ui-popc__desc { margin: 0; font-size: 12px; line-height: 16px; color: var(--ui-popc-muted); overflow-wrap: anywhere; }

@keyframes ui-popc-in { from { opacity: 0; transform: scale(0.96) translateY(-4px); } }
@keyframes ui-popc-in-up { from { opacity: 0; transform: scale(0.96) translateY(4px); } }
@keyframes ui-popc-in-right { from { opacity: 0; transform: scale(0.96) translateX(-4px); } }
@keyframes ui-popc-in-left { from { opacity: 0; transform: scale(0.96) translateX(4px); } }

/* Touch screens: 15px text, so it reads like the rest of a phone UI */
@media (pointer: coarse) {
  .ui-popc { padding: 16px; font-size: 15px; line-height: 22px; }
  .ui-popc__desc { font-size: 13px; line-height: 18px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-popc { animation-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-popc {
  --ui-popc-surface: var(--aui-overlay, var(--aui-surface, #1b1b1e));
  --ui-popc-strong: var(--aui-ink, #ffffff);
  --ui-popc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-popc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-popc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.14)), 0 12px 32px -8px rgba(0, 0, 0, 0.6));
  color-scheme: dark;
}
`;var Pt=O(me(),1),Ie=O(ee(),1);function on({title:e=X("aui.gettingStarted"),steps:t,autoPlay:a=!1,interval:i=2200,onChange:n,className:r}){let[o,s]=(0,Pt.useState)(()=>new Set(t.filter(y=>y.done).map(y=>y.id))),[l,p]=(0,Pt.useState)(a),c=(0,Pt.useRef)(new Set(t.map(y=>y.id))),v=t.map(y=>y.id).join("|");(0,Pt.useEffect)(()=>{let y=t.filter(x=>!c.current.has(x.id));y.forEach(x=>c.current.add(x.id)),y.some(x=>x.done)&&s(x=>new Set([...x,...y.filter(S=>S.done).map(S=>S.id)]))},[v]);let b=t.length,f=t.filter(y=>o.has(y.id)).length,T=b?f/b:0,M=y=>{let x=new Set(o);x.has(y)?x.delete(y):x.add(y),s(x),n?.(t.map(S=>({...S,done:x.has(S.id)})))};return(0,Pt.useEffect)(()=>{if(!l)return;let y=t.find(S=>!o.has(S.id)),x=window.setTimeout(()=>{y?M(y.id):s(new Set(t.filter(S=>S.done).map(S=>S.id)))},y?i:i*2);return()=>clearTimeout(x)},[l,o]),(0,Ie.jsxs)("div",{className:["ui-progressc",r].filter(Boolean).join(" "),"data-complete":f===b||void 0,onPointerDown:()=>p(!1),onKeyDown:()=>p(!1),children:[(0,Ie.jsx)("style",{href:"ui-progress-tracker-clean",precedence:"default",children:Is}),(0,Ie.jsxs)("div",{className:"ui-progressc__head",children:[(0,Ie.jsx)("h3",{className:"ui-progressc__title",dir:"auto",title:e,children:e}),(0,Ie.jsxs)("span",{className:"ui-progressc__count","aria-hidden":"true",children:[(0,Ie.jsx)("span",{className:"ui-progressc__digit",children:xa.format(f)},f),"/",xa.format(b)]})]}),(0,Ie.jsx)("div",{className:"ui-progressc__bar",role:"progressbar","aria-label":e,"aria-valuemin":0,"aria-valuemax":b,"aria-valuenow":f,"aria-valuetext":X("aui.progressDone",{count:xa.format(f),total:xa.format(b)}),children:(0,Ie.jsx)("span",{className:"ui-progressc__fill",style:{transform:`scaleX(${T})`},children:(0,Ie.jsx)("span",{className:"ui-progressc__shine"},f)})}),(0,Ie.jsx)("ul",{className:"ui-progressc__list",children:t.map((y,x)=>{let S=o.has(y.id);return(0,Ie.jsx)("li",{style:{animationDelay:`${180+Math.min(x,12)*90}ms`},children:(0,Ie.jsxs)("button",{type:"button",role:"checkbox","aria-checked":S,className:"ui-progressc__step",onClick:()=>M(y.id),children:[(0,Ie.jsx)("span",{className:"ui-progressc__check","aria-hidden":"true",children:(0,Ie.jsx)("svg",{viewBox:"0 0 24 24",children:(0,Ie.jsx)("path",{d:"M6.5 12.5l3.5 3.5 7.5-8",pathLength:1})})}),(0,Ie.jsx)("span",{className:"ui-progressc__label",title:y.label||void 0,children:(0,Ie.jsx)("span",{dir:"auto",children:y.label||"\xA0"})}),y.icon&&(0,Ie.jsx)("span",{className:"ui-progressc__icon","aria-hidden":"true",children:y.icon})]})},y.id)})})]})}var xa=new Intl.NumberFormat("en"),Is=`
/* Colors and motion as variables \u2013 override them on .ui-progressc (see Theming in the docs) */
.ui-progressc {
  --ui-pgc-card: var(--aui-surface, #ffffff);
  --ui-pgc-strong: var(--aui-ink, #000000);
  --ui-pgc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-pgc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-pgc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-pgc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-pgc-ring: var(--aui-border-strong, rgba(0, 0, 0, 0.2));
  --ui-pgc-track: rgba(0, 0, 0, 0.06);
  --ui-pgc-hover: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-pgc-accent: rgba(0, 96, 226, 0.765);
  --ui-pgc-on-accent: #ffffff;
  --ui-pgc-shine: rgba(255, 255, 255, 0.82);
  --ui-pgc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-pgc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-pgc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  container-type: inline-size;
  box-sizing: border-box;
  width: 100%;
  max-width: 340px;
  padding: 14px 6px 6px;
  background: var(--ui-pgc-card);
  border-radius: var(--aui-radius-lg, 10px);
  box-shadow: var(--ui-pgc-shadow);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-pgc-ink);
  text-align: left;
  -webkit-font-smoothing: antialiased;
}
.ui-progressc *,
.ui-progressc *::before,
.ui-progressc *::after {
  box-sizing: border-box;
}
:where(.ui-progressc) button {
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  letter-spacing: inherit;
  color: inherit;
  cursor: pointer;
}

/* Header: the title and a quiet counter */
.ui-progressc__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding: 0 10px;
}
.ui-progressc__title {
  margin: 0;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--ui-pgc-strong);
  font-size: 15px;
  font-weight: 500;
  line-height: 24px;
}
.ui-progressc__count {
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-pgc-muted);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
/* The number rolls in from below whenever it changes */
.ui-progressc__digit {
  display: inline-block;
  color: var(--ui-pgc-ink);
  animation: ui-progressc-roll 560ms var(--ui-pgc-ease);
}

/* A thin blue bar on a gray track */
.ui-progressc__bar {
  position: relative;
  height: 4px;
  margin: 10px 10px 8px;
  border-radius: 2px;
  background: var(--ui-pgc-track);
  overflow: hidden;
}
.ui-progressc__fill {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--ui-pgc-accent);
  transform-origin: 0 50%;
  overflow: hidden;
  transition: transform 1100ms var(--ui-pgc-ease);
}
/* A light band \u2013 always lighter than the bar \u2013 sweeps across */
.ui-progressc__shine {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent 30%, var(--ui-pgc-shine) 50%, transparent 70%) 0 0 / 220% 100%
    no-repeat;
  animation: ui-progressc-shine 1400ms ease-out both;
}

.ui-progressc__list {
  display: grid;
  /* One column that never grows past the card, so long labels shorten instead of pushing rows out */
  grid-template-columns: minmax(0, 1fr);
  gap: 0;
  margin: 0;
  padding: 0;
  list-style: none;
}
/* On mount the card settles in, then the rows fade up one after another */
.ui-progressc {
  animation: ui-progressc-in 520ms var(--ui-pgc-ease) both;
}
.ui-progressc__list > li {
  position: relative;
  animation: ui-progressc-row-in 640ms var(--ui-pgc-ease) both;
}

.ui-progressc__step {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 6px 10px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  background: transparent;
  font-size: 13px;
  line-height: 20px;
  text-align: left;
  transition: background-color 90ms ease-out;
}
.ui-progressc__step:hover {
  background: var(--ui-pgc-hover);
}
.ui-progressc__step:focus-visible {
  outline: 2px solid var(--ui-pgc-focus);
  outline-offset: -2px;
}

/* Checkbox: a hairline ring that fills blue and pops, then the tick draws itself */
.ui-progressc__check {
  position: relative;
  flex: none;
  display: grid;
  place-items: center;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: transparent;
  box-shadow: inset 0 0 0 1px var(--ui-pgc-ring);
  transition:
    background-color 220ms var(--ui-pgc-ease),
    box-shadow 220ms var(--ui-pgc-ease);
}
.ui-progressc__check svg {
  width: 12px;
  height: 12px;
  fill: none;
  stroke: var(--ui-pgc-on-accent);
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  transition: stroke-dashoffset 120ms ease-in;
}
.ui-progressc__step[aria-checked="true"] .ui-progressc__check {
  background: var(--ui-pgc-accent);
  box-shadow: inset 0 0 0 1px transparent;
  animation: ui-progressc-pop 560ms var(--ui-pgc-ease);
}
.ui-progressc__step[aria-checked="true"] .ui-progressc__check svg {
  stroke-dashoffset: 0;
  transition: stroke-dashoffset 420ms var(--ui-pgc-ease) 160ms;
}

/* Label: grays out while a thin line strikes through it */
.ui-progressc__label {
  flex: 1;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 300ms ease;
}
.ui-progressc__label > span {
  background: linear-gradient(var(--ui-pgc-faint), var(--ui-pgc-faint)) 0 60% / 0% 1px no-repeat;
  transition: background-size 380ms var(--ui-pgc-ease);
}
.ui-progressc__step[aria-checked="true"] .ui-progressc__label {
  color: var(--ui-pgc-muted);
}
.ui-progressc__step[aria-checked="true"] .ui-progressc__label > span {
  background-size: 100% 1px;
  transition: background-size 620ms var(--ui-pgc-ease) 220ms;
}

.ui-progressc__icon {
  flex: none;
  display: grid;
  place-items: center;
  width: 16px;
  height: 16px;
  color: var(--ui-pgc-icon);
  transition: opacity 300ms ease;
}
/* Any icon \u2013 an svg or an image of any shape \u2013 fits its 16px tile */
.ui-progressc__icon {
  overflow: hidden;
}
.ui-progressc__icon > :is(svg, img) {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.ui-progressc__step[aria-checked="true"] .ui-progressc__icon {
  opacity: 0.45;
}

/* Touch screens: taller rows */
@media (pointer: coarse) {
  .ui-progressc__step {
    padding-top: 10px;
    padding-bottom: 10px;
  }
}
/* Narrow cards: a little less inset */
@container (max-width: 300px) {
  .ui-progressc__head { padding: 0 8px; }
  .ui-progressc__bar { margin-left: 8px; margin-right: 8px; }
  .ui-progressc__step { padding-left: 8px; padding-right: 8px; }
}

@keyframes ui-progressc-pop {
  0% { transform: scale(0.9); }
  60% { transform: scale(1.08); }
  100% { transform: scale(1); }
}
@keyframes ui-progressc-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
}
@keyframes ui-progressc-row-in {
  from {
    opacity: 0;
    filter: blur(3px);
    transform: translateY(8px);
  }
}
@keyframes ui-progressc-roll {
  from { opacity: 0; transform: translateY(60%); }
  to { opacity: 1; transform: none; }
}
@keyframes ui-progressc-shine {
  from { background-position: 120% 0; opacity: 1; }
  to { background-position: -20% 0; opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-progressc,
  .ui-progressc *,
  .ui-progressc *::before,
  .ui-progressc *::after {
    animation: none !important;
    transition-duration: 1ms !important;
    transition-delay: 0ms !important;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-progressc {
  --ui-pgc-card: var(--aui-surface, #1c1c1e);
  --ui-pgc-strong: var(--aui-ink, #ffffff);
  --ui-pgc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-pgc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-pgc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-pgc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-pgc-ring: var(--aui-border-strong, rgba(255, 255, 255, 0.24));
  --ui-pgc-track: rgba(255, 255, 255, 0.08);
  --ui-pgc-hover: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-pgc-accent: var(--aui-blue, #4fb0fe);
  --ui-pgc-on-accent: #ffffff;
  --ui-pgc-shine: #ffffff;
  --ui-pgc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-pgc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4));
}
`;var qe=O(me(),1),It=O(ee(),1);function Hs({orientation:e="vertical",type:t="hover",fade:a=!1,maxHeight:i,viewportRef:n,onScroll:r,className:o,style:s,children:l,"aria-label":p,"aria-labelledby":c,ref:v,...b}){let f=(0,qe.useRef)(null),T=(0,qe.useRef)(null),M=(0,qe.useRef)(null),y=(0,qe.useRef)({y:null,x:null}),x=(0,qe.useRef)(0),S=(0,qe.useRef)(null),[I,_]=(0,qe.useState)(!1),D=e!=="horizontal",j=e!=="vertical",h=(0,qe.useCallback)(()=>{let w=T.current,B=f.current;if(!w||!B)return;let A=getComputedStyle(B),N=A.direction==="rtl",H=parseFloat(A.getPropertyValue("--ui-sac-fade"))||24,K={y:D&&w.scrollHeight-w.clientHeight>1,x:j&&w.scrollWidth-w.clientWidth>1};for(let F of["y","x"]){B.toggleAttribute(`data-scroll-${F}`,K[F]);let $=y.current[F],G=$?.parentElement;if(!K[F]||!$||!G)continue;let Z=F==="y"?w.clientHeight:w.clientWidth,d=F==="y"?w.scrollHeight:w.scrollWidth,L=Math.abs(F==="y"?w.scrollTop:w.scrollLeft),U=F==="y"?G.clientHeight:G.clientWidth,V=Math.max(Math.min(24,U),Math.round(U*Z/d)),Y=d-Z>0?(U-V)*Math.min(L,d-Z)/(d-Z):0;F==="y"?($.style.height=`${V}px`,$.style.transform=`translate3d(0, ${Y}px, 0)`):($.style.width=`${V}px`,$.style.transform=`translate3d(${N?-Y:Y}px, 0, 0)`);let J=d-Z-L;B.style.setProperty(`--ui-sac-${F}-start`,`${Math.min(L,H)}px`),B.style.setProperty(`--ui-sac-${F}-end`,`${Math.min(Math.max(J,0),H)}px`)}K.y||(B.style.setProperty("--ui-sac-y-start","0px"),B.style.setProperty("--ui-sac-y-end","0px")),K.x||(B.style.setProperty("--ui-sac-x-start","0px"),B.style.setProperty("--ui-sac-x-end","0px")),_(K.x||K.y)},[j,D]);(0,qe.useLayoutEffect)(()=>{if(h(),typeof ResizeObserver>"u")return;let w=new ResizeObserver(()=>h());return T.current&&w.observe(T.current),M.current&&w.observe(M.current),()=>w.disconnect()},[h]),(0,qe.useEffect)(()=>()=>window.clearTimeout(x.current),[]);let E=w=>{h();let B=f.current;B&&(B.setAttribute("data-scrolling",""),window.clearTimeout(x.current),x.current=window.setTimeout(()=>B.removeAttribute("data-scrolling"),800)),r?.(w)},R=w=>B=>{let A=T.current,N=y.current[w],H=N?.parentElement;if(B.button!==0||!A||!N||!H)return;B.preventDefault(),B.stopPropagation();let K=H.getBoundingClientRect(),F=w==="y"?K.height/(H.offsetHeight||1):K.width/(H.offsetWidth||1),$=w==="y"?H.clientHeight:H.clientWidth,G=w==="y"?N.offsetHeight:N.offsetWidth,Z=w==="y"?A.scrollHeight-A.clientHeight:A.scrollWidth-A.clientWidth;S.current={axis:w,from:w==="y"?B.clientY:B.clientX,start:w==="y"?A.scrollTop:A.scrollLeft,per:Z/Math.max(1,$-G)/(F||1)},N.setPointerCapture(B.pointerId),f.current?.setAttribute("data-dragging","")},C=w=>{let B=S.current,A=T.current;if(!B||!A)return;let N=((B.axis==="y"?w.clientY:w.clientX)-B.from)*B.per;B.axis==="y"?A.scrollTop=B.start+N:A.scrollLeft=B.start+N},z=()=>{S.current=null,f.current?.removeAttribute("data-dragging")},u=w=>B=>{let A=T.current,N=y.current[w];if(B.button!==0||!A||!N||B.target===N)return;B.preventDefault();let H=N.getBoundingClientRect(),K=w==="y"?B.clientY<H.top:getComputedStyle(A).direction==="rtl"?B.clientX>H.right:B.clientX<H.left,F=(w==="y"?A.clientHeight:A.clientWidth)*.9*(K?-1:1),$=w==="x"&&getComputedStyle(A).direction==="rtl"?-1:1,G=!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;A.scrollBy({[w==="y"?"top":"left"]:F*$,behavior:G?"smooth":"auto"})},g=(0,qe.useCallback)(w=>{T.current=w,sn(n,w)},[n]),k=(0,qe.useCallback)(w=>{f.current=w,sn(v,w)},[v]),q=w=>(0,It.jsx)("div",{className:"ui-sac__bar","data-axis":w,"aria-hidden":"true",onPointerDown:u(w),children:(0,It.jsx)("div",{className:"ui-sac__thumb",ref:B=>{y.current[w]=B},onPointerDown:R(w),onPointerMove:C,onPointerUp:z,onPointerCancel:z,onLostPointerCapture:z})});return(0,It.jsxs)("div",{ref:k,className:["ui-sac",o].filter(Boolean).join(" "),"data-orientation":e,"data-type":t,"data-fade":a?"":void 0,style:i!=null?{maxHeight:i,...s}:s,...b,children:[(0,It.jsx)("style",{href:"ui-scroll-area-clean",precedence:"default",children:Ds}),(0,It.jsx)("div",{ref:g,className:"ui-sac__viewport",tabIndex:I?0:void 0,role:p||c?"region":void 0,"aria-label":p,"aria-labelledby":c,onScroll:E,children:(0,It.jsx)("div",{ref:M,className:"ui-sac__content",children:l})}),D&&q("y"),j&&q("x")]})}function sn(e,t){typeof e=="function"?e(t):e&&(e.current=t)}var Ds=`
/* The fades' lengths animate as you near an end */
@property --ui-sac-y-start { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-sac-y-end { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-sac-x-start { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-sac-x-end { syntax: "<length>"; inherits: true; initial-value: 0px; }

/* Colors and sizes as variables \u2013 override them on .ui-sac (see Theming in the docs) */
.ui-sac {
  --ui-sac-thumb: rgba(0, 0, 0, 0.2);
  --ui-sac-thumb-hover: rgba(0, 0, 0, 0.34);
  --ui-sac-thumb-active: rgba(0, 0, 0, 0.45);
  --ui-sac-size: 5px;
  --ui-sac-size-hover: 7px;
  --ui-sac-inset: 2px;
  --ui-sac-fade: 24px;
  --ui-sac-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-sac-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A column, so a height or max-height on the box is what the viewport fills */
  position: relative;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}
.ui-sac *, .ui-sac *::before, .ui-sac *::after { box-sizing: border-box; }

/* The element that scrolls: the browser's own scrolling, its bar hidden \u2013 ours is drawn on top */
.ui-sac__viewport {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  border-radius: inherit;
  overflow: hidden;
  overscroll-behavior: contain;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
}
.ui-sac__viewport::-webkit-scrollbar { display: none; }
.ui-sac[data-orientation="vertical"] > .ui-sac__viewport { overflow-y: auto; }
.ui-sac[data-orientation="horizontal"] > .ui-sac__viewport { overflow-x: auto; }
.ui-sac[data-orientation="both"] > .ui-sac__viewport { overflow: auto; }
.ui-sac__viewport:focus { outline: none; }
/* Inside the box, so no card edge or overflow cuts it */
.ui-sac__viewport:focus-visible { outline: 2px solid var(--ui-sac-focus); outline-offset: -2px; }

/* Sideways the content keeps its natural width, so a wide row really overflows; text still wraps at the box */
.ui-sac:not([data-orientation="vertical"]) .ui-sac__content { min-width: fit-content; }

/* Soft fades where there is more \u2013 a mask, so it works on any background */
.ui-sac[data-fade][data-scroll-y] > .ui-sac__viewport {
  -webkit-mask-image: linear-gradient(to bottom, transparent, #000 var(--ui-sac-y-start), #000 calc(100% - var(--ui-sac-y-end)), transparent);
  mask-image: linear-gradient(to bottom, transparent, #000 var(--ui-sac-y-start), #000 calc(100% - var(--ui-sac-y-end)), transparent);
}
.ui-sac[data-fade][data-scroll-x]:not([data-scroll-y]) > .ui-sac__viewport {
  -webkit-mask-image: linear-gradient(to right, transparent, #000 var(--ui-sac-x-start), #000 calc(100% - var(--ui-sac-x-end)), transparent);
  mask-image: linear-gradient(to right, transparent, #000 var(--ui-sac-x-start), #000 calc(100% - var(--ui-sac-x-end)), transparent);
}
.ui-sac[data-fade][dir="rtl"][data-scroll-x]:not([data-scroll-y]) > .ui-sac__viewport,
[dir="rtl"] .ui-sac[data-fade][data-scroll-x]:not([data-scroll-y]) > .ui-sac__viewport {
  -webkit-mask-image: linear-gradient(to left, transparent, #000 var(--ui-sac-x-start), #000 calc(100% - var(--ui-sac-x-end)), transparent);
  mask-image: linear-gradient(to left, transparent, #000 var(--ui-sac-x-start), #000 calc(100% - var(--ui-sac-x-end)), transparent);
}
.ui-sac[data-fade] {
  transition: --ui-sac-y-start 160ms ease, --ui-sac-y-end 160ms ease, --ui-sac-x-start 160ms ease, --ui-sac-x-end 160ms ease;
}

/* The bar: a 10px strip over the content's edge, the thumb in it \u2013 hidden until there is something to scroll */
.ui-sac__bar {
  position: absolute;
  z-index: 1;
  display: none;
  opacity: 0;
  touch-action: none;
  user-select: none;
  transition: opacity 280ms var(--ui-sac-ease);
}
.ui-sac__bar[data-axis="y"] { top: var(--ui-sac-inset); bottom: var(--ui-sac-inset); inset-inline-end: 0; width: 10px; }
.ui-sac__bar[data-axis="x"] { left: var(--ui-sac-inset); right: var(--ui-sac-inset); bottom: 0; height: 10px; }
/* Both bars: each stops short of the corner the other one runs into */
.ui-sac[data-scroll-y][data-scroll-x] > .ui-sac__bar[data-axis="y"] { bottom: 10px; }
.ui-sac[data-scroll-y][data-scroll-x] > .ui-sac__bar[data-axis="x"] { inset-inline-end: 10px; }
.ui-sac[data-scroll-y] > .ui-sac__bar[data-axis="y"], .ui-sac[data-scroll-x] > .ui-sac__bar[data-axis="x"] { display: block; }

.ui-sac__thumb {
  position: absolute;
  border-radius: 999px;
  background: var(--ui-sac-thumb);
  cursor: default;
  transition: background-color 150ms ease, width 150ms var(--ui-sac-ease), height 150ms var(--ui-sac-ease);
  will-change: transform;
}
/* A wider, invisible grab area around the thin thumb */
.ui-sac__thumb::before { content: ""; position: absolute; inset: -4px; }
.ui-sac__bar[data-axis="y"] > .ui-sac__thumb { top: 0; inset-inline-end: var(--ui-sac-inset); width: var(--ui-sac-size); }
.ui-sac__bar[data-axis="x"] > .ui-sac__thumb { inset-inline-start: 0; bottom: var(--ui-sac-inset); height: var(--ui-sac-size); }
.ui-sac__bar[data-axis="y"]:hover > .ui-sac__thumb, .ui-sac[data-dragging] > .ui-sac__bar[data-axis="y"] > .ui-sac__thumb { width: var(--ui-sac-size-hover); }
.ui-sac__bar[data-axis="x"]:hover > .ui-sac__thumb, .ui-sac[data-dragging] > .ui-sac__bar[data-axis="x"] > .ui-sac__thumb { height: var(--ui-sac-size-hover); }
.ui-sac__bar:hover > .ui-sac__thumb { background: var(--ui-sac-thumb-hover); }
.ui-sac[data-dragging] .ui-sac__thumb { background: var(--ui-sac-thumb-active); }
.ui-sac[data-dragging] { user-select: none; }

/* When it shows: hover \u2013 while the pointer is over the box or it scrolls \xB7 scroll \u2013 only while it scrolls \xB7 always */
.ui-sac[data-type="always"] > .ui-sac__bar,
.ui-sac[data-scrolling] > .ui-sac__bar,
.ui-sac[data-dragging] > .ui-sac__bar { opacity: 1; transition-duration: 120ms; }
@media (hover: hover) {
  .ui-sac[data-type="hover"]:hover > .ui-sac__bar { opacity: 1; transition-duration: 120ms; }
}
/* Faded out it lets the pointer through to the content under it */
.ui-sac > .ui-sac__bar { pointer-events: none; }
.ui-sac:is([data-type="always"], [data-scrolling], [data-dragging]) > .ui-sac__bar { pointer-events: auto; }
@media (hover: hover) {
  .ui-sac[data-type="hover"]:hover > .ui-sac__bar { pointer-events: auto; }
}

/* Touch screens: the finger scrolls the content \u2013 the bar only shows where you are, a little thicker */
@media (pointer: coarse) {
  .ui-sac { --ui-sac-size: 4px; --ui-sac-size-hover: 4px; }
  .ui-sac > .ui-sac__bar { pointer-events: none; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-sac__bar, .ui-sac__thumb, .ui-sac[data-fade] { transition-duration: 1ms !important; }
}

/* Windows high contrast: the thumb keeps a system color */
@media (forced-colors: active) {
  .ui-sac__thumb { background: CanvasText; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-sac {
  --ui-sac-thumb: rgba(255, 255, 255, 0.2);
  --ui-sac-thumb-hover: rgba(255, 255, 255, 0.34);
  --ui-sac-thumb-active: rgba(255, 255, 255, 0.46);
  --ui-sac-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;var Fe=O(me(),1),rt=O(ee(),1);function Za({options:e,value:t,defaultValue:a,onChange:i,size:n="md",variant:r="buttons",fullWidth:o=!1,kind:s="radio",disabled:l=!1,"aria-label":p,"aria-labelledby":c,className:v}){let b=(0,Fe.useMemo)(()=>{let d=new Set;return(Array.isArray(e)?e:[]).filter(L=>!L||L.value==null||d.has(String(L.value))?!1:(d.add(String(L.value)),!0))},[e]),f=n==="sm"||n==="lg"?n:"md",T=r==="tray"||r==="underline"?r:"buttons",[M,y]=(0,Fe.useState)(()=>a??b.find(d=>!d.disabled)?.value),x=t!==void 0?t:M,S=(0,Fe.useRef)(null),I=(0,Fe.useRef)(null),_=(0,Fe.useRef)(null),D=(0,Fe.useRef)(null),j=(0,Fe.useRef)(x);j.current=x;let h=(0,Fe.useRef)(!1),E=(0,Fe.useRef)(0),R=(0,Fe.useRef)(void 0),C=(0,Fe.useRef)(null),z=()=>Array.from(_.current?.querySelectorAll(":scope > .ui-segc__opt")??[]),u=b.findIndex(d=>d.value===x),g=u>=0?u:b.findIndex(d=>!d.disabled),k=d=>{let L=b.find(U=>U.value===d);!L||L.disabled||l||d===j.current||(j.current=d,t===void 0&&y(d),i?.(d))},q=()=>{let d=z();if(!d.length||!_.current)return;let L=getComputedStyle(d[0]),U=parseFloat(L.paddingLeft)+parseFloat(L.paddingRight),V=d.map(Y=>Y.firstElementChild.offsetWidth+U);o?(_.current.style.setProperty("--ui-segc-min",`${Math.max(...V)}px`),d.forEach(Y=>Y.style.width="")):d.forEach((Y,J)=>Y.style.width=`${V[J]}px`)},w=d=>{let L=_.current,U=D.current;if(!L||!U)return;let V=L.querySelector(":scope > .ui-segc__opt[data-active]");if(!V||!V.offsetWidth){U.style.opacity="0";return}let Y=V.offsetLeft,J=V.offsetWidth;if(T==="underline"){let xe=V.firstElementChild;Y+=xe.offsetLeft,J=xe.offsetWidth}let de=!U.dataset.ready||!d&&!h.current,je=parseFloat(U.style.left)||0;!de&&Y!==je&&(U.dataset.dir=Y>je?"right":"left"),de&&(U.style.transition="none"),U.style.opacity="1",U.style.left=`${Y}px`,U.style.right=`${L.clientWidth-Y-J}px`,de&&(U.dataset.ready="1",U.offsetWidth,U.style.transition="")},B=()=>{let d=I.current;if(!d)return;let L=d.scrollWidth-d.clientWidth;S.current?.toggleAttribute("data-overflow",L>1),d.style.setProperty("--ui-segc-fade-l",d.scrollLeft>1?"24px":"0px"),d.style.setProperty("--ui-segc-fade-r",d.scrollLeft<L-1?"24px":"0px")},A=d=>{let L=I.current,U=_.current,V=U?.querySelector(":scope > .ui-segc__opt[data-active]");if(!L||!U||!V||L.scrollWidth<=L.clientWidth+1)return;let Y=U.offsetLeft+V.offsetLeft-(L.clientWidth-V.offsetWidth)/2;L.scrollTo({left:Math.max(0,Y),behavior:d?"smooth":"auto"})};(0,Fe.useLayoutEffect)(()=>{let d=_.current,L=I.current;if(!d||!L)return;let U=()=>{q(),w(!1),B()};U();let V=requestAnimationFrame(()=>S.current?.setAttribute("data-ready","")),Y=0,J=new ResizeObserver(()=>{cancelAnimationFrame(Y),Y=requestAnimationFrame(U)});return J.observe(L),J.observe(d),d.querySelectorAll(".ui-segc__opt, .ui-segc__content").forEach(de=>J.observe(de)),()=>{J.disconnect(),cancelAnimationFrame(Y),cancelAnimationFrame(V)}},[b.length,o,T,f]),(0,Fe.useLayoutEffect)(()=>{if(R.current===x)return;let d=R.current===void 0;R.current=x,d||(h.current=!0,clearTimeout(E.current),E.current=window.setTimeout(()=>h.current=!1,240)),w(!d),A(!d);let L=_.current;!d&&L&&L.contains(document.activeElement)&&z()[u]?.focus({preventScroll:!0})},[x]),(0,Fe.useEffect)(()=>()=>clearTimeout(E.current),[]);let N=d=>{let L=b.filter(de=>!de.disabled);if(!L.length||l)return;let U=s==="radio"?["ArrowLeft","ArrowUp"]:["ArrowLeft"],V=s==="radio"?["ArrowRight","ArrowDown"]:["ArrowRight"],Y=L.findIndex(de=>de.value===j.current),J;U.includes(d.key)?J=L[(Y-1+L.length)%L.length]:V.includes(d.key)?J=L[(Y+1)%L.length]:d.key==="Home"?J=L[0]:d.key==="End"&&(J=L[L.length-1]),J&&(d.preventDefault(),k(J.value),z()[b.indexOf(J)]?.focus())},H=d=>{let L=-1,U=1/0;return z().forEach((V,Y)=>{let J=V.getBoundingClientRect(),de=d<J.left?J.left-d:d>J.right?d-J.right:0;de<U&&(U=de,L=Y)}),b[L]},K=()=>{C.current=null,S.current?.removeAttribute("data-pressed")},F=d=>{if(l||d.button!==0)return;let L=H(d.clientX);if(!L||L.disabled)return;let U=d.pointerType==="touch",V=!U||L.value===j.current;if(C.current={id:d.pointerId,touch:U,drag:V,x:d.clientX,moved:!1},V&&S.current?.setAttribute("data-pressed",""),!U){k(L.value);try{d.currentTarget.setPointerCapture(d.pointerId)}catch{}}},$=d=>{let L=C.current;if(!L||L.id!==d.pointerId||!L.moved&&Math.abs(d.clientX-L.x)<(L.touch?8:3)||(L.moved=!0,!L.drag))return;let U=H(d.clientX);U&&!U.disabled&&k(U.value)},G=d=>{let L=C.current;if(!(!L||L.id!==d.pointerId)){if(L.touch&&!L.moved){let U=H(d.clientX);U&&k(U.value)}K()}},Z=s==="tabs";return(0,rt.jsxs)("div",{ref:S,className:["ui-segc",v].filter(Boolean).join(" "),"data-size":f,"data-variant":T,"data-full":o||void 0,"data-disabled":l||void 0,children:[(0,rt.jsx)("style",{href:"ui-segmented-control-clean",precedence:"default",children:Fs}),(0,rt.jsx)("div",{ref:I,className:"ui-segc__scroller",onScroll:B,children:(0,rt.jsxs)("div",{ref:_,className:"ui-segc__track",role:Z?"tablist":"radiogroup","aria-label":p,"aria-labelledby":c,"aria-disabled":l||void 0,"aria-orientation":Z?"horizontal":void 0,onKeyDown:N,onPointerDown:F,onPointerMove:$,onPointerUp:G,onPointerCancel:K,onLostPointerCapture:K,children:[(0,rt.jsx)("span",{ref:D,className:"ui-segc__pill","aria-hidden":"true"}),b.map((d,L)=>{let U=L===u,V=d.label??(d.icon?null:String(d.value)),Y=Bs(d.count);return(0,rt.jsx)("button",{type:"button",className:"ui-segc__opt",role:Z?"tab":"radio","aria-checked":Z?void 0:U,"aria-selected":Z?U:void 0,"aria-controls":Z?d.controls:void 0,"aria-label":d.ariaLabel,"data-active":U||void 0,disabled:d.disabled||l,tabIndex:L===g?0:-1,onClick:()=>k(d.value),children:(0,rt.jsxs)("span",{className:"ui-segc__content",children:[d.icon&&(0,rt.jsx)("span",{className:"ui-segc__icon",onErrorCapture:J=>J.target.style.visibility="hidden",children:d.icon}),V!=null&&(0,rt.jsx)("span",{className:"ui-segc__label",dir:"auto",children:V}),Y!=null&&Y!==""&&(0,rt.jsx)("span",{className:"ui-segc__count",children:Y},String(Y)),d.badge!=null&&(0,rt.jsx)("span",{className:"ui-segc__badge",children:d.badge})]})},String(d.value))})]})})]})}var Bs=e=>typeof e=="number"?Number.isFinite(e)?e.toLocaleString($e()):null:e,Fs=`
/* Animatable custom properties: the equal segment width and the soft edges glide too */
@property --ui-segc-min { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-segc-fade-l { syntax: "<length>"; inherits: false; initial-value: 0px; }
@property --ui-segc-fade-r { syntax: "<length>"; inherits: false; initial-value: 0px; }

.ui-segc {
  --ui-segc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-segc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-segc-hover-text: rgba(0, 0, 0, 0.75);
  --ui-segc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-segc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-segc-fill: rgba(0, 0, 0, 0.06);
  --ui-segc-track: var(--aui-subtle, rgba(0, 0, 0, 0.04));
  --ui-segc-card: var(--aui-surface, #ffffff);
  --ui-segc-card-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-segc-accent: rgba(0, 96, 226, 0.765);
  --ui-segc-accent-soft: rgba(0, 96, 226, 0.08);
  --ui-segc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-segc-ease: cubic-bezier(0.25, 0.9, 0.3, 1);
  /* Size: md \u2013 28px chips, 4px 10px */
  --ui-segc-h: 28px;
  --ui-segc-px: 10px;
  --ui-segc-fs: 13px;
  --ui-segc-lh: 20px;
  --ui-segc-icon: 16px;
  --ui-segc-gap: 8px;
  --ui-segc-pad: 2px;
  --ui-segc-ring: 4px;
  box-sizing: border-box;
  display: inline-flex;
  max-width: 100%;
  min-width: 0;
  vertical-align: middle;
  border-radius: calc(var(--aui-radius, 7px) + 1px);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--ui-segc-fs);
  font-weight: 500;
  line-height: var(--ui-segc-lh);
  color: var(--ui-segc-text);
  -webkit-font-smoothing: antialiased;
}
.ui-segc[data-size="sm"] { --ui-segc-h: 24px; --ui-segc-px: 8px; --ui-segc-fs: 12px; --ui-segc-lh: 16px; --ui-segc-icon: 14px; --ui-segc-gap: 6px; }
.ui-segc[data-size="lg"] { --ui-segc-h: 32px; --ui-segc-px: 12px; --ui-segc-icon: 16px; --ui-segc-gap: 8px; }
.ui-segc[data-full] { display: flex; width: 100%; }
.ui-segc[data-disabled] { opacity: 0.5; pointer-events: none; }
.ui-segc *, .ui-segc *::before, .ui-segc *::after { box-sizing: border-box; }
:where(.ui-segc) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; }
:where(.ui-segc) svg { display: block; flex: none; }

/* Scrolls sideways only when it doesn't fit; the padding keeps focus rings from being cut off */
.ui-segc__scroller {
  position: relative;
  flex: 1;
  min-width: 0;
  overflow-x: auto;
  overflow-y: hidden;
  padding: var(--ui-segc-pad);
  border-radius: inherit;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
  -webkit-mask-image: linear-gradient(to right, transparent, #000 var(--ui-segc-fade-l), #000 calc(100% - var(--ui-segc-fade-r)), transparent);
  mask-image: linear-gradient(to right, transparent, #000 var(--ui-segc-fade-l), #000 calc(100% - var(--ui-segc-fade-r)), transparent);
  transition: --ui-segc-fade-l 160ms ease, --ui-segc-fade-r 160ms ease;
}
.ui-segc__scroller::-webkit-scrollbar { display: none; }

.ui-segc__track {
  position: relative;
  display: flex;
  width: max-content;
  min-width: 100%;
  /* Horizontal drags move the indicator; vertical ones still scroll the page */
  touch-action: pan-y;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}
/* When it scrolls, swipes scroll it instead of dragging the indicator */
.ui-segc[data-overflow] .ui-segc__track { touch-action: pan-x pan-y; }
/* Equal segments, each as wide as the widest one needs */
.ui-segc[data-full] .ui-segc__track { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(var(--ui-segc-min), 1fr); }
.ui-segc[data-ready] .ui-segc__track { transition: --ui-segc-min 200ms var(--ui-segc-ease); }

/* An option */
.ui-segc__opt {
  position: relative;
  z-index: 1;
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  height: var(--ui-segc-h);
  padding: 0 var(--ui-segc-px);
  overflow: clip;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
  white-space: nowrap;
  /* Hover washes are short and crisp, in and out */
  transition: color 90ms ease, background-color 90ms ease;
}
.ui-segc[data-ready]:not([data-full]) .ui-segc__opt { transition: color 90ms ease, background-color 90ms ease, width 200ms var(--ui-segc-ease); }
.ui-segc__opt[data-active] { color: var(--ui-segc-ink); }
.ui-segc__opt:disabled { opacity: 0.4; cursor: not-allowed; }
.ui-segc__opt:focus-visible { outline: 2px solid var(--ui-segc-focus); outline-offset: -2px; }
@media (hover: hover) {
  .ui-segc__opt:not([data-active]):not(:disabled):hover { background-color: var(--ui-segc-wash); }
}

.ui-segc__content { display: inline-flex; flex: none; align-items: center; gap: 6px; }
.ui-segc[data-size="sm"] .ui-segc__content { gap: 5px; }
.ui-segc__icon { display: grid; place-items: center; width: var(--ui-segc-icon); height: var(--ui-segc-icon); color: var(--aui-muted, rgba(0, 0, 0, 0.447)); transition: color 90ms ease; }
.ui-segc__opt[data-active] .ui-segc__icon { color: var(--ui-segc-ink); }
.ui-segc__icon svg, .ui-segc__icon img { width: 100%; height: 100%; }
/* Images fill the tile without leaving it, whatever their shape */
.ui-segc__icon { overflow: hidden; }
.ui-segc__icon img { display: block; object-fit: contain; }
.ui-segc__label { display: block; }

.ui-segc__count {
  display: inline-grid;
  place-items: center;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: var(--aui-radius-sm, 5px);
  background: var(--ui-segc-fill);
  font-size: 11px;
  line-height: 16px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: var(--ui-segc-text);
  animation: ui-segc-in 200ms var(--ui-segc-ease) both;
}
.ui-segc__opt[data-active] .ui-segc__count { background: var(--ui-segc-card); box-shadow: 0 0 0 0.5px var(--ui-segc-line); color: var(--ui-segc-ink); }
.ui-segc[data-size="sm"] .ui-segc__count { min-width: 14px; height: 14px; padding: 0 3px; border-radius: calc(var(--aui-radius-sm, 5px) - 1px); font-size: 10px; line-height: 14px; }
.ui-segc__badge {
  display: inline-flex;
  align-items: center;
  height: 18px;
  padding: 0 6px;
  border-radius: var(--aui-radius-sm, 5px);
  background: var(--ui-segc-accent-soft);
  font-size: 11px;
  line-height: 16px;
  font-weight: 500;
  color: var(--ui-segc-accent);
}
.ui-segc[data-size="sm"] .ui-segc__badge { height: 16px; padding: 0 5px; font-size: 10px; }

/* The indicator: left and right edges slide separately \u2013 the one facing the target leads a touch. Short and crisp */
.ui-segc__pill {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 100%;
  z-index: 0;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
  background: var(--ui-segc-fill);
  opacity: 0;
  pointer-events: none;
  transition: left 200ms var(--ui-segc-ease), right 200ms var(--ui-segc-ease), scale 120ms var(--ui-segc-ease), opacity 120ms ease;
}
.ui-segc__pill[data-dir="right"] { transition-duration: 220ms, 160ms, 120ms, 120ms; }
.ui-segc__pill[data-dir="left"] { transition-duration: 160ms, 220ms, 120ms, 120ms; }
/* Press feedback: the indicator gives a little while held or dragged */
.ui-segc[data-pressed]:not([data-variant="underline"]) .ui-segc__pill { scale: 0.97; }

/* Buttons (default): separate chips with a hairline; the light-gray fill slides to the active one.
   The control reaches a few px past its box so focus rings are never clipped, and still lines up with its neighbours */
.ui-segc[data-variant="buttons"] { --ui-segc-pad: var(--ui-segc-ring); margin: calc(var(--ui-segc-ring) * -1); max-width: calc(100% + var(--ui-segc-ring) * 2); }
.ui-segc[data-variant="buttons"][data-full] { width: calc(100% + var(--ui-segc-ring) * 2); }
.ui-segc[data-variant="buttons"] .ui-segc__track { gap: var(--ui-segc-gap); }
.ui-segc[data-variant="buttons"] .ui-segc__opt { box-shadow: inset 0 0 0 0.5px var(--ui-segc-line); }
.ui-segc[data-variant="buttons"] .ui-segc__opt:focus-visible { outline-offset: 2px; }

/* Tray: a compact light-gray track with a white raised pill */
.ui-segc[data-variant="tray"] { background: var(--ui-segc-track); }
.ui-segc[data-variant="tray"] .ui-segc__opt { height: calc(var(--ui-segc-h) - var(--ui-segc-pad) * 2); }
.ui-segc[data-variant="tray"] .ui-segc__pill { background: var(--ui-segc-card); box-shadow: var(--ui-segc-card-shadow); }

/* Underline: text tabs on a hairline */
.ui-segc[data-variant="underline"] { --ui-segc-px: 2px; --ui-segc-gap: 20px; border-radius: 0; box-shadow: inset 0 -0.5px 0 var(--ui-segc-line); }
.ui-segc[data-variant="underline"] .ui-segc__scroller { padding: 0; }
.ui-segc[data-variant="underline"]:not([data-full]) .ui-segc__track { gap: var(--ui-segc-gap); }
.ui-segc[data-variant="underline"][data-full] { --ui-segc-px: 10px; }
.ui-segc[data-variant="underline"] .ui-segc__opt { height: calc(var(--ui-segc-h) + 6px); }
.ui-segc[data-variant="underline"] .ui-segc__opt:focus-visible { outline-offset: -2px; }
.ui-segc[data-variant="underline"] .ui-segc__pill { top: auto; height: 1.5px; border-radius: 1.5px 1.5px 0 0; background: var(--ui-segc-ink); }
@media (hover: hover) {
  .ui-segc[data-variant="underline"] .ui-segc__opt:not([data-active]):not(:disabled):hover { background-color: transparent; color: var(--ui-segc-hover-text); }
}

@keyframes ui-segc-in { from { opacity: 0; transform: translateY(2px); filter: blur(2px); } to { opacity: 1; transform: none; filter: none; } }

/* Touch screens: every option at least 40px tall */
@media (hover: none) and (pointer: coarse) {
  .ui-segc[data-size] { --ui-segc-h: 40px; }
  .ui-segc[data-size="lg"] { --ui-segc-h: 44px; }
  .ui-segc[data-variant="tray"][data-size] { --ui-segc-h: 44px; }
  .ui-segc[data-variant="underline"] .ui-segc__opt { height: var(--ui-segc-h); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-segc *, .ui-segc *::before, .ui-segc *::after { animation: none !important; transition: none !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-segc {
  --ui-segc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-segc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-segc-hover-text: rgba(255, 255, 255, 0.78);
  --ui-segc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-segc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-segc-fill: rgba(255, 255, 255, 0.08);
  --ui-segc-track: var(--aui-subtle, rgba(255, 255, 255, 0.05));
  --ui-segc-card: var(--aui-surface, #2c2c2f);
  --ui-segc-card-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-segc-accent: var(--aui-blue, #4fb0fe);
  --ui-segc-accent-soft: rgba(77, 141, 255, 0.14);
  --ui-segc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-segc__icon { color: var(--aui-muted, rgba(255, 255, 255, 0.46)); }
:where(.dark, [data-theme="dark"]) .ui-segc__opt[data-active] .ui-segc__icon { color: var(--ui-segc-ink); }
`;var ht=O(ee(),1);function Os({orientation:e="horizontal",decorative:t=!0,label:a,className:i,...n}){let r=e==="vertical",o=!r&&a!=null&&a!==!1&&a!=="",s=o&&(typeof a=="string"||typeof a=="number")?String(a):void 0,l=t?o?{}:{role:"none"}:{role:"separator","aria-orientation":r?"vertical":void 0,"aria-label":s};return(0,ht.jsxs)(ht.Fragment,{children:[(0,ht.jsx)("style",{href:"ui-separator-clean",precedence:"default",children:Ws}),(0,ht.jsx)("div",{className:["ui-sepc",i].filter(Boolean).join(" "),"data-orientation":r?"vertical":"horizontal","data-label":o?"":void 0,...l,...n,children:o&&(0,ht.jsxs)(ht.Fragment,{children:[(0,ht.jsx)("span",{className:"ui-sepc__line","aria-hidden":"true"}),(0,ht.jsx)("span",{className:"ui-sepc__label",children:a}),(0,ht.jsx)("span",{className:"ui-sepc__line","aria-hidden":"true"})]})})]})}var Ws=`
/* Colors as variables \u2013 override them on .ui-sepc (see Theming in the docs) */
.ui-sepc {
  --ui-sepc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-sepc-text: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-sepc-weight: 0.5px;
  flex: none;
  box-sizing: border-box;
}

/* A line across: a border, so it stays one crisp device pixel on any screen */
.ui-sepc[data-orientation="horizontal"]:not([data-label]) {
  width: 100%;
  height: 0;
  border-top: var(--ui-sepc-weight) solid var(--ui-sepc-line);
}

/* Upright between tools: 16px high, centred in its row \u2013 set height to change it */
.ui-sepc[data-orientation="vertical"] {
  display: inline-block;
  align-self: center;
  width: 0;
  vertical-align: middle;
  height: 16px;
  border-inline-start: var(--ui-sepc-weight) solid var(--ui-sepc-line);
}

/* With a label: line \xB7 word \xB7 line, the word in the middle */
.ui-sepc[data-label] {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-sepc-text);
  -webkit-font-smoothing: antialiased;
}
.ui-sepc__line {
  flex: 1 1 0;
  min-width: 12px;
  height: 0;
  border-top: var(--ui-sepc-weight) solid var(--ui-sepc-line);
}
/* A long label wraps inside the middle rather than pushing the lines out */
.ui-sepc__label {
  flex: 0 1 auto;
  min-width: 0;
  max-width: 80%;
  text-align: center;
  overflow-wrap: anywhere;
}

/* Windows high contrast: the line keeps a system color */
@media (forced-colors: active) {
  .ui-sepc { --ui-sepc-line: CanvasText; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-sepc {
  --ui-sepc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-sepc-text: var(--aui-muted, rgba(255, 255, 255, 0.45));
}
`;var Ct=O(ee(),1);function Ja({width:e="100%",height:t=12,radius:a,line:i,className:n,style:r,...o}){let s=(0,Ct.jsx)("span",{...i?{}:o,className:["ui-sklc",i?null:n].filter(Boolean).join(" "),style:{width:e,height:t,borderRadius:a,...i?null:r},"aria-hidden":"true"});return(0,Ct.jsxs)(Ct.Fragment,{children:[(0,Ct.jsx)("style",{href:"ui-skeleton-clean",precedence:"default",children:cn}),i?(0,Ct.jsx)("span",{...o,className:["ui-sklc__line",n].filter(Boolean).join(" "),style:{height:i===!0?"1lh":i,...r},"aria-hidden":"true",children:s}):s]})}function $s({label:e=X("aui.loading"),className:t,children:a,...i}){return(0,Ct.jsxs)("div",{...i,className:["ui-sklc-loading",t].filter(Boolean).join(" "),role:"status","aria-busy":"true","aria-label":e,children:[(0,Ct.jsx)("style",{href:"ui-skeleton-clean",precedence:"default",children:cn}),a]})}var cn=`
/* Colors and motion as variables \u2013 override them on .ui-sklc (see Theming in the docs) */
.ui-sklc {
  --ui-sklc-fill: rgba(0, 0, 0, 0.06);
  --ui-sklc-sheen: rgba(255, 255, 255, 0.7);
  --ui-sklc-speed: 1.6s;
  --ui-sklc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  position: relative;
  display: block;
  flex: none;
  box-sizing: border-box;
  max-width: 100%;
  overflow: hidden;
  border-radius: var(--aui-radius-sm, 6px);
  background: var(--ui-sklc-fill);
}
/* The sheen: every skeleton sweeps at the same time, so a whole list breathes as one */
.ui-sklc::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, var(--ui-sklc-sheen), transparent);
  translate: -100% 0;
  animation: ui-sklc-sweep var(--ui-sklc-speed) var(--ui-sklc-ease) infinite;
}
@keyframes ui-sklc-sweep { 60%, 100% { translate: 100% 0; } }

/* line: a box one text line tall, the shape centered in it */
.ui-sklc__line { display: flex; align-items: center; min-width: 0; max-width: 100%; }

/* The wrapper fades in a beat late \u2013 a load under 150ms never shows the skeletons at all */
.ui-sklc-loading { --ui-sklc-delay: 150ms; animation: ui-sklc-in 300ms ease var(--ui-sklc-delay) both; }
@keyframes ui-sklc-in { from { opacity: 0; } }

@media (prefers-reduced-motion: reduce) {
  .ui-sklc::after { display: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-sklc {
  --ui-sklc-fill: rgba(255, 255, 255, 0.09);
  --ui-sklc-sheen: rgba(255, 255, 255, 0.06);
}
`;var un=O(me(),1),bt=O(ee(),1);function qs({label:e,description:t,placement:a="start",size:i="md",className:n,id:r,disabled:o,ref:s,"aria-describedby":l,...p}){let c=(0,un.useId)(),v=r??`${c}-input`,b=`${c}-desc`;return(0,bt.jsxs)("div",{className:["ui-swc",n].filter(Boolean).join(" "),"data-placement":a==="end"?"end":"start","data-size":i==="sm"?"sm":"md","data-disabled":o||void 0,children:[(0,bt.jsx)("style",{href:"ui-switch-clean",precedence:"default",children:Vs}),(0,bt.jsxs)("label",{className:"ui-swc__row",htmlFor:v,children:[(0,bt.jsxs)("span",{className:"ui-swc__control",children:[(0,bt.jsx)("input",{...p,ref:s,id:v,type:"checkbox",role:"switch",className:"ui-swc__input",disabled:o,"aria-describedby":[l,t?b:null].filter(Boolean).join(" ")||void 0}),(0,bt.jsx)("span",{className:"ui-swc__track","aria-hidden":"true",children:(0,bt.jsx)("span",{className:"ui-swc__thumb"})})]}),(e!=null||t!=null)&&(0,bt.jsxs)("span",{className:"ui-swc__text",children:[e!=null&&(0,bt.jsx)("span",{className:"ui-swc__label",children:e}),t!=null&&(0,bt.jsx)("span",{className:"ui-swc__desc",id:b,children:t})]})]})]})}var Vs=`
/* Colors and motion as variables \u2013 override them on .ui-swc (see Theming in the docs) */
.ui-swc {
  --ui-swc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-swc-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-swc-off: rgba(0, 0, 0, 0.12);
  --ui-swc-off-hover: rgba(0, 0, 0, 0.18);
  --ui-swc-on: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-swc-on-hover: color-mix(in srgb, var(--ui-swc-on) 88%, #000000);
  --ui-swc-thumb: #ffffff;
  --ui-swc-thumb-shadow: 0 1px 2px rgba(0, 0, 0, 0.18), 0 0 0 0.5px rgba(0, 0, 0, 0.04);
  --ui-swc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-swc-ease: cubic-bezier(0.22, 1, 0.36, 1);

  /* The track: --w \xD7 --h, the thumb --h minus 4px */
  --w: 32px;
  --h: 20px;

  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-swc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-swc[data-size="sm"] { --w: 26px; --h: 16px; }

.ui-swc__row { display: flex; align-items: flex-start; gap: 10px; min-width: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
/* At the end: the text first, the switch on the far right */
.ui-swc[data-placement="end"] .ui-swc__row { flex-direction: row-reverse; justify-content: space-between; gap: 16px; }
.ui-swc[data-disabled] .ui-swc__row { cursor: not-allowed; opacity: 0.5; }

/* The switch sits on the first line of the label, centered on it */
.ui-swc__control { position: relative; display: grid; flex: none; place-items: center; height: max(var(--h), 20px); }
.ui-swc__input { position: absolute; inset: -6px; width: calc(100% + 12px); height: calc(100% + 12px); margin: 0; opacity: 0; cursor: inherit; }
.ui-swc__track {
  position: relative;
  display: block;
  width: var(--w);
  height: var(--h);
  border-radius: 999px;
  background: var(--ui-swc-off);
  pointer-events: none;
  transition: background-color 200ms ease;
}
.ui-swc__thumb {
  position: absolute;
  top: 2px;
  left: 2px;
  width: calc(var(--h) - 4px);
  height: calc(var(--h) - 4px);
  border-radius: 999px;
  background: var(--ui-swc-thumb);
  box-shadow: var(--ui-swc-thumb-shadow);
  transition: transform 260ms var(--ui-swc-ease), width 160ms var(--ui-swc-ease);
}
.ui-swc__row:hover .ui-swc__input:not(:disabled):not(:checked) + .ui-swc__track { background: var(--ui-swc-off-hover); }
.ui-swc__input:checked + .ui-swc__track { background: var(--ui-swc-on); }
.ui-swc__row:hover .ui-swc__input:not(:disabled):checked + .ui-swc__track { background: var(--ui-swc-on-hover); }
.ui-swc__input:checked + .ui-swc__track .ui-swc__thumb { transform: translateX(calc(var(--w) - var(--h))); }
/* Pressed: the thumb stretches toward where it's going */
.ui-swc__input:active:not(:disabled) + .ui-swc__track .ui-swc__thumb { width: calc(var(--h) + 1px); }
.ui-swc__input:active:not(:disabled):checked + .ui-swc__track .ui-swc__thumb { transform: translateX(calc(var(--w) - var(--h) - 5px)); }
.ui-swc__input:focus-visible + .ui-swc__track { outline: 2px solid var(--ui-swc-focus); outline-offset: 2px; }

.ui-swc__text { display: grid; flex: 1; min-width: 0; }
.ui-swc__label { color: var(--ui-swc-ink); overflow-wrap: anywhere; }
.ui-swc__desc { font-size: 12px; line-height: 16px; color: var(--ui-swc-subtle); overflow-wrap: anywhere; }

/* Touch screens: a bigger switch and 15px text */
@media (pointer: coarse) {
  .ui-swc { --w: 40px; --h: 24px; font-size: 15px; line-height: 22px; }
  .ui-swc[data-size="sm"] { --w: 34px; --h: 20px; }
  .ui-swc__control { height: max(var(--h), 22px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-swc__track, .ui-swc__thumb { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-swc {
  --ui-swc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-swc-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-swc-off: rgba(255, 255, 255, 0.16);
  --ui-swc-off-hover: rgba(255, 255, 255, 0.22);
  --ui-swc-on: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-swc-on-hover: color-mix(in srgb, var(--ui-swc-on) 88%, #ffffff);
  --ui-swc-thumb: #ffffff;
  --ui-swc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-swc__input:checked + .ui-swc__track .ui-swc__thumb { background: var(--aui-on-primary, #161618); box-shadow: none; }
`;var vt=O(me(),1),He=O(ee(),1);function ln({value:e,defaultValue:t=[],onChange:a,label:i,hint:n,error:r,optional:o=!1,placeholder:s=X("aui.tag.add"),validate:l,normalize:p=I=>I.trim(),splitOnSpace:c=!1,max:v,avatar:b=!1,disabled:f=!1,name:T,id:M,className:y,"aria-label":x,ref:S}){let I=(0,vt.useId)(),_=M??`${I}-input`,D=`${I}-label`,j=`${I}-message`,h=`${I}-live`,[E,R]=(0,vt.useState)(t),C=e??E,[z,u]=(0,vt.useState)(""),[g,k]=(0,vt.useState)(""),[q,w]=(0,vt.useState)(!1),[B,A]=(0,vt.useState)(null),[N,H]=(0,vt.useState)(""),K=(0,vt.useRef)(null),F=(0,vt.useRef)(null),$=v!=null&&C.length>=v,G=r!=null&&typeof r!="boolean"&&r!==""?r:g||null,Z=!!r||!!g,d=G??(n!=null&&typeof n!="boolean"&&n!==""?n:null),L=c?/[\s,;]+/:/[,;\n]+/,U=ae=>{e===void 0&&R(ae),a?.(ae)},V=(ae,ce="")=>{let fe=ae.split(L).map(p).filter(Boolean);if(!fe.length){u(ce);return}let Se=[],st=[],Ce="";for(let Oe of fe){let ct=l?l(Oe):!0;ct!==!0?(st.push(Oe),Ce||(Ce=ct)):C.includes(Oe)||Se.includes(Oe)?A({tag:Oe,n:Date.now()}):v!=null&&C.length+Se.length>=v?(st.push(Oe),Ce||(Ce=X("aui.tag.upTo",{max:v}))):Se.push(Oe)}Se.length&&(U([...C,...Se]),H(Se.length===1?X("aui.tag.added",{tag:Se[0]}):X("aui.tag.addedMany",{count:Se.length}))),u([st.join(c?" ":", "),ce].filter(Boolean).join(c?" ":", ")),k(Ce)},Y=(ae,ce=!0)=>{U(C.filter(fe=>fe!==ae)),H(X("aui.tag.removed",{tag:ae})),ce&&K.current?.focus()},J=()=>[...F.current?.querySelectorAll(".ui-tagc__chip")??[]],de=ae=>{if(ae.nativeEvent.isComposing)return;let ce=ae.key===","||ae.key===";"||c&&ae.key===" ";if((ae.key==="Enter"||ae.key==="Tab"||ce)&&z.trim()){ae.preventDefault(),V(z);return}if(ce){ae.preventDefault();return}if(ae.key==="Backspace"&&!z&&C.length){ae.preventDefault(),q?(Y(C[C.length-1]),w(!1)):w(!0);return}if(ae.key==="ArrowLeft"&&ae.currentTarget.selectionStart===0&&C.length){ae.preventDefault(),J().at(-1)?.focus();return}ae.key==="Escape"&&z&&(ae.preventDefault(),u(""),k("")),w(!1)},je=(ae,ce)=>{let fe=J();if(ae.key==="ArrowLeft")ae.preventDefault(),fe[Math.max(0,ce-1)]?.focus();else if(ae.key==="ArrowRight")ae.preventDefault(),ce+1<fe.length?fe[ce+1].focus():K.current?.focus();else if(ae.key==="Backspace"||ae.key==="Delete"){ae.preventDefault();let Se=fe[ce+1]??null;Y(C[ce],!1),window.setTimeout(()=>Se&&Se.isConnected?Se.focus():K.current?.focus())}},xe=ae=>{let ce=ae.clipboardData.getData("text");L.test(ce.trim())&&(ae.preventDefault(),V(z+(z?c?" ":",":"")+ce))};return(0,He.jsxs)("div",{className:["ui-tagc",y].filter(Boolean).join(" "),"data-invalid":Z||void 0,"data-disabled":f||void 0,children:[(0,He.jsx)("style",{href:"ui-tag-input-clean",precedence:"default",children:js}),i!=null&&(0,He.jsxs)("div",{className:"ui-tagc__head",children:[(0,He.jsx)("label",{className:"ui-tagc__label",id:D,htmlFor:_,children:i}),o&&(0,He.jsx)("span",{className:"ui-tagc__optional",children:X("aui.optional")})]}),(0,He.jsxs)("div",{ref:F,className:"ui-tagc__box",onPointerDown:ae=>{ae.target===ae.currentTarget&&(ae.preventDefault(),K.current?.focus())},children:[C.map((ae,ce)=>(0,He.jsxs)("span",{className:"ui-tagc__chip",tabIndex:-1,title:ae,"data-armed":q&&ce===C.length-1||void 0,"data-flash":B?.tag===ae?B.n:void 0,onKeyDown:fe=>je(fe,ce),onAnimationEnd:fe=>fe.animationName==="ui-tagc-flash"&&A(null),children:[b&&(0,He.jsx)("span",{className:"ui-tagc__avatar","aria-hidden":"true",children:(Array.from(ae)[0]??"").toUpperCase()}),(0,He.jsx)("span",{className:"ui-tagc__text",children:ae}),!f&&(0,He.jsx)("button",{type:"button",className:"ui-tagc__remove",tabIndex:-1,"aria-label":X("aui.tag.remove",{tag:ae}),onPointerDown:fe=>fe.preventDefault(),onClick:()=>Y(ae),children:(0,He.jsx)("svg",{viewBox:"0 0 12 12",width:"10",height:"10","aria-hidden":"true",children:(0,He.jsx)("path",{d:"M3 3l6 6M9 3l-6 6"})})})]},ae)),(0,He.jsx)("input",{ref:ae=>{K.current=ae,typeof S=="function"?S(ae):S&&(S.current=ae)},id:_,className:"ui-tagc__input",value:z,placeholder:$?"":C.length?X("aui.tag.addMore"):s,disabled:f||$,dir:"auto",autoComplete:"off",spellCheck:!1,"aria-label":x,"aria-invalid":Z||void 0,"aria-describedby":[d?j:null,h].filter(Boolean).join(" "),onChange:ae=>{let ce=ae.target.value;w(!1),g&&k("");let fe=ce.split(L);fe.length>1?V(fe.slice(0,-1).join(","),fe[fe.length-1]):u(ce)},onKeyDown:de,onPaste:xe,onBlur:()=>{w(!1),z.trim()&&V(z)}})]}),T&&C.map(ae=>(0,He.jsx)("input",{type:"hidden",name:T,value:ae},ae)),(d||v!=null)&&(0,He.jsxs)("div",{className:"ui-tagc__foot",children:[d&&(0,He.jsx)("p",{className:"ui-tagc__message",id:j,"aria-live":G?"polite":void 0,children:d},G?"error":"hint"),v!=null&&(0,He.jsxs)("span",{className:"ui-tagc__count","data-full":$||void 0,children:[C.length,"/",v]})]}),(0,He.jsx)("span",{className:"ui-tagc__sr",id:h,role:"status",children:N})]})}var js=`
/* Colors and motion as variables \u2013 override them on .ui-tagc (see Theming in the docs) */
.ui-tagc {
  --ui-tagc-title: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tagc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tagc-muted: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-tagc-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-tagc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.3));
  --ui-tagc-surface: var(--aui-surface, #ffffff);
  --ui-tagc-chip: rgba(0, 0, 0, 0.045);
  --ui-tagc-chip-edge: rgba(0, 0, 0, 0.06);
  --ui-tagc-chip-armed: rgba(0, 0, 0, 0.1);
  --ui-tagc-avatar: rgba(0, 0, 0, 0.08);
  --ui-tagc-flash: rgba(0, 96, 226, 0.14);
  --ui-tagc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-tagc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.13)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-tagc-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(0, 0, 0, 0.28)), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-tagc-danger: var(--aui-danger, #c4320a);
  --ui-tagc-danger-edge: color-mix(in srgb, var(--aui-red, #f04438) 55%, transparent);
  --ui-tagc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tagc-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --fs: 13px;

  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-tagc-ink);
  -webkit-font-smoothing: antialiased;
}
@media (pointer: coarse) {
  .ui-tagc { --fs: 16px; }
}

.ui-tagc__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
.ui-tagc__label { min-width: 0; font-weight: 500; color: var(--ui-tagc-title); overflow-wrap: anywhere; cursor: default; }
.ui-tagc__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-tagc-subtle); }

/* The box: the Text Field's look; chips wrap onto new lines and it grows with them */
.ui-tagc__box {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  box-sizing: border-box;
  min-height: 32px;
  min-width: 0;
  max-height: 156px;
  padding: 3px 4px;
  border-radius: var(--aui-radius, 7px);
  background: var(--ui-tagc-surface);
  box-shadow: var(--ui-tagc-shadow);
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  cursor: text;
  transition: box-shadow 140ms ease;
}
.ui-tagc__box:hover { box-shadow: var(--ui-tagc-shadow-hover); }
.ui-tagc__box:focus-within { box-shadow: var(--ui-tagc-shadow-focus); }
.ui-tagc[data-invalid] .ui-tagc__box { box-shadow: 0 0 0 1px var(--ui-tagc-danger-edge), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-tagc[data-disabled] { opacity: 0.55; }
.ui-tagc[data-disabled] .ui-tagc__box { cursor: not-allowed; }

/* A chip: a soft gray pill with the text and a small \xD7 */
.ui-tagc__chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  max-width: 100%;
  height: 24px;
  box-sizing: border-box;
  padding: 0 3px 0 8px;
  border-radius: 5px;
  background: var(--ui-tagc-chip);
  box-shadow: inset 0 0 0 0.5px var(--ui-tagc-chip-edge);
  font-size: 12.5px;
  color: var(--ui-tagc-ink);
  outline: none;
  animation: ui-tagc-in 220ms var(--ui-tagc-ease) both;
  transition: background-color 140ms ease;
}
.ui-tagc__chip:has(.ui-tagc__avatar) { padding-left: 3px; }
.ui-tagc__chip:focus-visible { outline: 2px solid var(--ui-tagc-focus); outline-offset: 2px; }
.ui-tagc__chip[data-armed] { background: var(--ui-tagc-chip-armed); }
.ui-tagc__chip[data-flash] { animation: ui-tagc-flash 700ms ease; }
.ui-tagc__avatar { display: grid; flex: none; place-items: center; width: 18px; height: 18px; border-radius: 50%; background: var(--ui-tagc-avatar); font-size: 10px; font-weight: 500; color: var(--ui-tagc-muted); }
.ui-tagc__text { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-tagc__remove {
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: 18px;
  height: 18px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--ui-tagc-subtle);
  cursor: pointer;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-tagc__remove::before { content: ""; position: absolute; inset: -4px; }
.ui-tagc__remove:hover { background: var(--ui-tagc-chip-armed); color: var(--ui-tagc-ink); }
.ui-tagc__remove svg { display: block; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; }

.ui-tagc__input {
  flex: 1 0 80px;
  min-width: 80px;
  height: 24px;
  margin: 0;
  padding: 0 6px;
  border: 0;
  outline: 0;
  background: transparent;
  font: inherit;
  font-size: var(--fs);
  color: var(--ui-tagc-ink);
}
.ui-tagc__input::placeholder { color: var(--ui-tagc-faint); opacity: 1; }
.ui-tagc__input:disabled { cursor: not-allowed; }

.ui-tagc__foot { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
.ui-tagc__message { flex: 1; min-width: 0; margin: 0; font-size: 12px; line-height: 16px; color: var(--ui-tagc-subtle); overflow-wrap: anywhere; animation: ui-tagc-message 260ms var(--ui-tagc-ease); }
.ui-tagc[data-invalid] .ui-tagc__message { color: var(--ui-tagc-danger); }
.ui-tagc__count { flex: none; margin-left: auto; font-size: 12px; line-height: 16px; font-variant-numeric: tabular-nums; color: var(--ui-tagc-faint); }
.ui-tagc__count[data-full] { color: var(--ui-tagc-muted); }
.ui-tagc__sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }

/* Touch screens: taller chips and a bigger \xD7 */
@media (pointer: coarse) {
  .ui-tagc__box { min-height: 40px; }
  .ui-tagc__chip { height: 30px; font-size: 14px; }
  .ui-tagc__remove { width: 24px; height: 24px; }
  .ui-tagc__input { height: 30px; }
}

@keyframes ui-tagc-in {
  from { opacity: 0; transform: scale(0.85); filter: blur(2px); }
}
@keyframes ui-tagc-flash {
  20%, 60% { background: var(--ui-tagc-flash); }
}
@keyframes ui-tagc-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tagc * { animation-duration: 1ms !important; transition-duration: 1ms !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tagc {
  --ui-tagc-title: var(--aui-ink, rgba(255, 255, 255, 0.92));
  --ui-tagc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tagc-muted: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-tagc-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-tagc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-tagc-surface: var(--aui-surface, #1c1c1e);
  --ui-tagc-chip: rgba(255, 255, 255, 0.07);
  --ui-tagc-chip-edge: rgba(255, 255, 255, 0.08);
  --ui-tagc-chip-armed: rgba(255, 255, 255, 0.14);
  --ui-tagc-avatar: rgba(255, 255, 255, 0.12);
  --ui-tagc-flash: rgba(77, 141, 255, 0.28);
  --ui-tagc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tagc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tagc-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(255, 255, 255, 0.3)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tagc-danger: var(--aui-danger, #ff8a7a);
  --ui-tagc-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 50%, transparent);
  --ui-tagc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;var Ze=O(me(),1),De=O(ee(),1);function dn({label:e,hint:t,error:a,optional:i=!1,counter:n=!1,minRows:r=3,maxRows:o=10,expandable:s=!1,expandedRows:l=16,expanded:p,onExpandedChange:c,onSubmitShortcut:v,className:b,inputClassName:f,id:T,value:M,defaultValue:y,onChange:x,onKeyDown:S,disabled:I,readOnly:_,maxLength:D,ref:j,"aria-describedby":h,...E}){let R=(0,Ze.useId)(),C=T??`${R}-input`,z=`${R}-message`,u=`${R}-count`,g=(0,Ze.useRef)(null),[k,q]=(0,Ze.useState)(String(y??"")),w=M!=null?String(M):k,[B,A]=(0,Ze.useState)(!1),N=s&&(p??B),[H,K]=(0,Ze.useState)(!1),F=(0,Ze.useRef)(0);(0,Ze.useEffect)(()=>()=>window.clearTimeout(F.current),[]);let $=!!a||E["aria-invalid"]===!0||E["aria-invalid"]==="true",G=_a(a)?a:_a(t)?t:null,Z=n&&typeof D=="number",d=e==null&&!E["aria-label"]&&!E["aria-labelledby"]&&typeof E.placeholder=="string"?E.placeholder:void 0,L=()=>{let V=g.current;if(!V)return;let Y=getComputedStyle(V),J=parseFloat(Y.lineHeight)||20,de=parseFloat(Y.paddingTop)+parseFloat(Y.paddingBottom),je=(N?Math.max(l,r):r)*J+de,xe=(N?Math.max(l,o):Math.max(o,r))*J+de,ae=V.style.height;V.style.height="auto";let ce=V.scrollHeight,fe=Math.min(Math.max(ce,je),xe);V.style.height=ae,V.offsetHeight,V.style.height=`${fe}px`,V.style.overflowY=ce>xe+1?"auto":"hidden"};(0,Ze.useLayoutEffect)(L,[w,N,r,o,l]),(0,Ze.useEffect)(()=>{let V=g.current;if(!V||typeof ResizeObserver>"u")return;let Y=V.clientWidth,J=new ResizeObserver(()=>{V.clientWidth!==Y&&(Y=V.clientWidth,L())}),de=window.matchMedia("(pointer: coarse)");return de.addEventListener("change",L),J.observe(V),()=>{J.disconnect(),de.removeEventListener("change",L)}}),(0,Ze.useEffect)(()=>{let V=g.current?.form;if(!V||M!==void 0)return;let Y=()=>window.setTimeout(()=>q(g.current?.value??""));return V.addEventListener("reset",Y),()=>V.removeEventListener("reset",Y)},[M]);let U=()=>{let V=!N;K(!0),window.clearTimeout(F.current),F.current=window.setTimeout(()=>K(!1),320),p===void 0&&A(V),c?.(V)};return(0,De.jsxs)("div",{className:["ui-tac",b].filter(Boolean).join(" "),"data-invalid":$||void 0,"data-disabled":I||void 0,"data-readonly":_||void 0,"data-expandable":s||void 0,children:[(0,De.jsx)("style",{href:"ui-text-area-clean",precedence:"default",children:Gs}),e!=null&&(0,De.jsxs)("div",{className:"ui-tac__head",children:[(0,De.jsx)("label",{className:"ui-tac__label",htmlFor:C,children:e}),i&&(0,De.jsx)("span",{className:"ui-tac__optional",children:X("aui.optional")})]}),(0,De.jsxs)("div",{className:"ui-tac__box",children:[(0,De.jsx)("textarea",{...E,ref:V=>{g.current=V,typeof j=="function"?j(V):j&&(j.current=V)},id:C,className:["ui-tac__input",f].filter(Boolean).join(" "),rows:r,value:M,defaultValue:y,disabled:I,readOnly:_,maxLength:D,dir:E.dir??"auto","aria-label":E["aria-label"]??d,"aria-invalid":$||void 0,"aria-describedby":[h,G?z:null,Z?u:null].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":v?"Meta+Enter Control+Enter":E["aria-keyshortcuts"],"data-gliding":H||void 0,onChange:V=>{M===void 0&&q(V.target.value),x?.(V)},onKeyDown:V=>{v&&V.key==="Enter"&&(V.metaKey||V.ctrlKey)&&!V.nativeEvent.isComposing&&(V.preventDefault(),v(V.currentTarget.value)),S?.(V)}}),s&&!I&&(0,De.jsx)("button",{type:"button",className:"ui-tac__expand","aria-label":N?X("aui.lessRoom"):X("aui.moreRoom"),"aria-pressed":N,"aria-controls":C,onClick:U,children:(0,De.jsx)("span",{className:"ui-tac__swap",children:N?(0,De.jsx)(Ks,{}):(0,De.jsx)(Us,{})},N?"less":"more")})]}),(G||Z)&&(0,De.jsxs)("div",{className:"ui-tac__foot",children:[(0,De.jsx)("p",{className:"ui-tac__message",id:z,dir:"auto","aria-live":_a(a)?"polite":void 0,children:G},_a(a)?"error":"hint"),Z&&(0,De.jsxs)("span",{className:"ui-tac__count",id:u,"data-full":w.length===D||void 0,"data-over":w.length>D||void 0,children:[w.length.toLocaleString($e()),"/",D.toLocaleString($e())]})]})]})}var _a=e=>e!=null&&typeof e!="boolean"&&e!=="";function Us(){return(0,De.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,De.jsx)("path",{d:"M16.5 3h4.5v4.5M21 3l-6 6M7.5 21H3v-4.5M3 21l6-6"})})}function Ks(){return(0,De.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,De.jsx)("path",{d:"M14.5 5v4.5H19M14.5 9.5 20 4M9.5 19v-4.5H5M9.5 14.5 4 20"})})}var Gs=`
/* Colors and motion as variables \u2013 override them on .ui-tac (see Theming in the docs) */
.ui-tac {
  --ui-tac-title: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tac-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tac-muted: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-tac-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-tac-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.3));
  --ui-tac-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-tac-surface: var(--aui-surface, #ffffff);
  --ui-tac-wash: rgba(0, 0, 0, 0.04);
  --ui-tac-readonly: rgba(0, 0, 0, 0.02);
  --ui-tac-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-tac-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.13)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-tac-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(0, 0, 0, 0.28)), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-tac-danger: var(--aui-danger, #c4320a);
  --ui-tac-danger-edge: color-mix(in srgb, var(--aui-red, #f04438) 55%, transparent);
  --ui-tac-danger-edge-focus: rgba(229, 72, 77, 0.8);
  --ui-tac-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tac-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --fs: 13px;
  --lh: 20px;

  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-tac-ink);
  -webkit-font-smoothing: antialiased;
}
/* Touch screens: 16px text, so iOS doesn't zoom in on focus */
@media (pointer: coarse) {
  .ui-tac { --fs: 16px; --lh: 24px; }
}

.ui-tac__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
.ui-tac__label { min-width: 0; font-weight: 500; color: var(--ui-tac-title); overflow-wrap: anywhere; cursor: default; }
.ui-tac__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-tac-subtle); }

/* The box: white, a hairline shadow as its edge; hover and focus only make that edge firmer */
.ui-tac__box {
  position: relative;
  display: flex;
  min-width: 0;
  border-radius: var(--aui-radius, 8px);
  background: var(--ui-tac-surface);
  box-shadow: var(--ui-tac-shadow);
  cursor: text;
  transition: box-shadow 140ms ease, background-color 140ms ease;
}
.ui-tac__box:hover { box-shadow: var(--ui-tac-shadow-hover); }
.ui-tac__box:focus-within { box-shadow: var(--ui-tac-shadow-focus); }
.ui-tac[data-invalid] .ui-tac__box { box-shadow: 0 0 0 1px var(--ui-tac-danger-edge), 0 1px 2px 0 rgba(0, 0, 0, 0.05); animation: ui-tac-nudge 320ms var(--ui-tac-ease); }
.ui-tac[data-invalid] .ui-tac__box:focus-within { box-shadow: 0 0 0 1px var(--ui-tac-danger-edge-focus), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-tac[data-readonly] .ui-tac__box { background: var(--ui-tac-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.08); cursor: default; }
.ui-tac[data-disabled] .ui-tac__box { background: var(--ui-tac-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06); cursor: not-allowed; }
.ui-tac[data-disabled] { opacity: 0.55; }

.ui-tac__input {
  display: block;
  flex: 1;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  margin: 0;
  padding: 7px 10px;
  border: 0;
  border-radius: inherit;
  outline: 0;
  background: transparent;
  font: inherit;
  font-size: var(--fs);
  line-height: var(--lh);
  color: var(--ui-tac-ink);
  overflow-wrap: anywhere;
  resize: none;
  overflow-y: hidden;
  scrollbar-width: thin;
  -webkit-appearance: none;
  appearance: none;
}
/* The corner button keeps clear of the text */
.ui-tac[data-expandable] .ui-tac__input { padding-inline-end: 36px; }
.ui-tac__input::placeholder { color: var(--ui-tac-faint); opacity: 1; }
.ui-tac__input:disabled { cursor: not-allowed; }
.ui-tac__input[data-gliding] { transition: height 300ms var(--ui-tac-ease); }

/* More room: a small ghost button in the top corner */
.ui-tac__expand {
  position: absolute;
  top: 4px;
  inset-inline-end: 4px;
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--ui-tac-icon);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-tac__expand:hover { background: var(--ui-tac-wash); color: var(--ui-tac-ink); }
.ui-tac__expand:focus-visible { outline: 2px solid var(--ui-tac-focus); outline-offset: -2px; }
.ui-tac__expand svg { display: block; }
.ui-tac__swap { display: grid; animation: ui-tac-swap 280ms var(--ui-tac-ease); }
@media (pointer: coarse) {
  .ui-tac__expand { width: 32px; height: 32px; }
  .ui-tac__expand::before { content: ""; position: absolute; inset: -4px; }
  .ui-tac[data-expandable] .ui-tac__input { padding-inline-end: 42px; }
}

/* Under the field: the hint, or the error in its place, and the count */
.ui-tac__foot { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
.ui-tac__message {
  flex: 1;
  min-width: 0;
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-tac-subtle);
  overflow-wrap: anywhere;
  animation: ui-tac-message 260ms var(--ui-tac-ease);
}
.ui-tac[data-invalid] .ui-tac__message { color: var(--ui-tac-danger); }
.ui-tac__count { flex: none; margin-left: auto; font-size: 12px; line-height: 16px; font-variant-numeric: tabular-nums; color: var(--ui-tac-faint); transition: color 140ms ease; }
.ui-tac__count[data-full] { color: var(--ui-tac-muted); }
.ui-tac__count[data-over] { color: var(--ui-tac-danger); }

@keyframes ui-tac-nudge {
  30% { transform: translateX(-3px); }
  65% { transform: translateX(2px); }
}
@keyframes ui-tac-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}
@keyframes ui-tac-swap {
  from { opacity: 0; transform: scale(0.6); filter: blur(2px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tac *, .ui-tac[data-invalid] .ui-tac__box { animation-duration: 1ms !important; }
  .ui-tac__box, .ui-tac__input[data-gliding] { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tac {
  --ui-tac-title: var(--aui-ink, rgba(255, 255, 255, 0.92));
  --ui-tac-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tac-muted: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-tac-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-tac-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-tac-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-tac-surface: var(--aui-surface, #1c1c1e);
  --ui-tac-wash: rgba(255, 255, 255, 0.07);
  --ui-tac-readonly: rgba(255, 255, 255, 0.03);
  --ui-tac-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tac-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tac-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(255, 255, 255, 0.3)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tac-danger: var(--aui-danger, #ff8a7a);
  --ui-tac-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 50%, transparent);
  --ui-tac-danger-edge-focus: rgba(255, 99, 105, 0.75);
  --ui-tac-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-tac[data-readonly] .ui-tac__box,
:where(.dark, [data-theme="dark"]) .ui-tac[data-disabled] .ui-tac__box { box-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.12); }
`;var xt=O(me(),1),le=O(ee(),1);function pn({label:e,hint:t,error:a,prefix:i,suffix:n,size:r="md",optional:o=!1,clearable:s=!1,copyable:l=!1,counter:p=!1,onClear:c,onKeyDown:v,className:b,inputClassName:f,id:T,type:M="text",value:y,defaultValue:x,onChange:S,disabled:I,readOnly:_,maxLength:D,ref:j,"aria-describedby":h,...E}){let R=(0,xt.useId)(),C=T??`${R}-input`,z=`${R}-message`,u=`${R}-count`,g=(0,xt.useRef)(null),[k,q]=(0,xt.useState)(String(x??"")),w=y!=null?String(y):k,B=M==="password",[A,N]=(0,xt.useState)(!1),[H,K]=(0,xt.useState)(!1),F=(0,xt.useRef)(0);(0,xt.useEffect)(()=>()=>window.clearTimeout(F.current),[]);let $=!!a||E["aria-invalid"]===!0||E["aria-invalid"]==="true",G=wa(a)?a:wa(t)?t:null,Z=p&&typeof D=="number",d=e==null&&!E["aria-label"]&&!E["aria-labelledby"]&&typeof E.placeholder=="string"?E.placeholder:void 0;(0,xt.useEffect)(()=>{let J=g.current?.form;if(!J||y!==void 0)return;let de=()=>window.setTimeout(()=>q(g.current?.value??""));return J.addEventListener("reset",de),()=>J.removeEventListener("reset",de)},[y]);let L=s&&!I&&!_&&w.length>0,U=Xs.includes(r)?r:"md",V=()=>{let J=g.current;J&&(Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set?.call(J,""),J.dispatchEvent(new Event("input",{bubbles:!0})),J.focus(),c?.())},Y=async()=>{try{await navigator.clipboard.writeText(w)}catch{g.current?.select();return}K(!0),window.clearTimeout(F.current),F.current=window.setTimeout(()=>K(!1),1600)};return(0,le.jsxs)("div",{className:["ui-tfc",b].filter(Boolean).join(" "),"data-size":U,"data-invalid":$||void 0,"data-disabled":I||void 0,"data-readonly":_||void 0,children:[(0,le.jsx)("style",{href:"ui-text-field-clean",precedence:"default",children:tc}),e!=null&&(0,le.jsxs)("div",{className:"ui-tfc__head",children:[(0,le.jsx)("label",{className:"ui-tfc__label",htmlFor:C,children:e}),o&&(0,le.jsx)("span",{className:"ui-tfc__optional",children:X("aui.optional")})]}),(0,le.jsxs)("div",{className:"ui-tfc__box",onPointerDown:J=>{J.target===g.current||J.target.closest("button")||(J.preventDefault(),g.current?.focus())},children:[i!=null&&(0,le.jsx)("span",{className:"ui-tfc__affix","data-side":"start",children:typeof i=="string"?(0,le.jsx)("span",{className:"ui-tfc__affix-text",children:i}):i}),(0,le.jsx)("input",{...E,ref:J=>{g.current=J,typeof j=="function"?j(J):j&&(j.current=J)},id:C,className:["ui-tfc__input",f].filter(Boolean).join(" "),type:B&&A?"text":M,value:y,defaultValue:x,disabled:I,readOnly:_,maxLength:D,"aria-label":E["aria-label"]??d,"aria-invalid":$||void 0,"aria-describedby":[h,G?z:null,Z?u:null].filter(Boolean).join(" ")||void 0,dir:E.dir??"auto","data-revealed":B?A?"true":"false":void 0,onKeyDown:J=>{J.key==="Escape"&&L&&(J.preventDefault(),V()),v?.(J)},onChange:J=>{y===void 0&&q(J.target.value),S?.(J)}}),n!=null&&(0,le.jsx)("span",{className:"ui-tfc__affix","data-side":"end",children:n}),L&&(0,le.jsx)("button",{type:"button",className:"ui-tfc__action","aria-label":X("aui.clear"),tabIndex:-1,onClick:V,children:(0,le.jsx)(Ys,{})}),B&&!I&&(0,le.jsx)("button",{type:"button",className:"ui-tfc__action","aria-label":A?X("aui.hidePassword"):X("aui.showPassword"),"aria-pressed":A,onClick:()=>N(J=>!J),children:(0,le.jsx)("span",{className:"ui-tfc__swap",children:A?(0,le.jsx)(Js,{}):(0,le.jsx)(Zs,{})},A?"hide":"show")}),l&&(0,le.jsx)("button",{type:"button",className:"ui-tfc__action","data-copied":H||void 0,"aria-label":H?X("aui.copied"):X("aui.copy"),onClick:Y,disabled:I||!w,children:(0,le.jsx)("span",{className:"ui-tfc__swap",children:H?(0,le.jsx)(ec,{}):(0,le.jsx)(Qs,{})},H?"done":"copy")}),l&&(0,le.jsx)("span",{className:"ui-tfc__sr",role:"status",children:H?X("aui.copied"):""})]}),(G||Z)&&(0,le.jsxs)("div",{className:"ui-tfc__foot",children:[(0,le.jsx)("p",{className:"ui-tfc__message",id:z,dir:"auto","aria-live":wa(a)?"polite":void 0,children:G},wa(a)?"error":"hint"),Z&&(0,le.jsxs)("span",{className:"ui-tfc__count",id:u,"data-full":w.length===D||void 0,"data-over":w.length>D||void 0,children:[w.length,"/",D]})]})]})}var Xs=["sm","md","lg"],wa=e=>e!=null&&typeof e!="boolean"&&e!=="";function Ys(){return(0,le.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"currentColor","aria-hidden":"true",children:(0,le.jsx)("path",{d:"M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm3.53 12.22a.75.75 0 1 1-1.06 1.06L12 13.06l-2.47 2.47a.75.75 0 0 1-1.06-1.06L10.94 12 8.47 9.53a.75.75 0 0 1 1.06-1.06L12 10.94l2.47-2.47a.75.75 0 1 1 1.06 1.06L13.06 12l2.47 2.47Z"})})}function Zs(){return(0,le.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,le.jsx)("path",{d:"M21.544 11.045C21.848 11.471 22 11.685 22 12c0 .316-.152.529-.456.955C20.178 14.871 16.689 19 12 19c-4.69 0-8.178-4.13-9.544-6.045C2.152 12.529 2 12.315 2 12c0-.316.152-.529.456-.955C3.822 9.129 7.311 5 12 5c4.69 0 8.178 4.13 9.544 6.045Z"}),(0,le.jsx)("path",{d:"M15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z"})]})}function Js(){return(0,le.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,le.jsx)("path",{d:"M19.439 15.439c.996-.91 1.719-1.82 2.105-2.36.304-.426.456-.64.456-.955 0-.316-.152-.529-.456-.955C20.178 9.253 16.689 5.124 12 5.124c-.908 0-1.77.155-2.582.418M6.74 6.869c-2.09 1.267-3.6 3.083-4.284 4.04-.304.426-.456.64-.456.955 0 .316.152.529.456.955C3.822 14.735 7.311 18.864 12 18.864c2.008 0 3.786-.757 5.26-1.746"}),(0,le.jsx)("path",{d:"M9.858 10a2.98 2.98 0 0 0-.858 2.124 3 3 0 0 0 5.124 2.12M3 3l18 18"})]})}function Qs(){return(0,le.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,le.jsx)("path",{d:"M9 15c0-2.828 0-4.243.879-5.121C10.757 9 12.172 9 15 9h1c2.828 0 4.243 0 5.121.879C22 10.757 22 12.172 22 15v1c0 2.828 0 4.243-.879 5.121C20.243 22 18.828 22 16 22h-1c-2.828 0-4.243 0-5.121-.879C9 20.243 9 18.828 9 16v-1Z"}),(0,le.jsx)("path",{d:"M17 9c-.003-2.957-.047-4.489-.908-5.538a4 4 0 0 0-.554-.554C14.43 2 12.788 2 9.5 2c-3.287 0-4.931 0-6.038.908a4 4 0 0 0-.554.554C2 4.57 2 6.212 2 9.5c0 3.287 0 4.931.908 6.038a4 4 0 0 0 .554.554c1.05.86 2.58.906 5.538.908"})]})}function ec(){return(0,le.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,le.jsx)("path",{className:"ui-tfc__check",d:"M5 12.5 9.5 17 19 7",pathLength:1})})}var tc=`
/* Colors and motion as variables \u2013 override them on .ui-tfc (see Theming in the docs) */
.ui-tfc {
  --ui-tfc-title: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tfc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tfc-muted: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-tfc-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-tfc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.3));
  --ui-tfc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-tfc-surface: var(--aui-surface, #ffffff);
  --ui-tfc-wash: rgba(0, 0, 0, 0.04);
  --ui-tfc-readonly: rgba(0, 0, 0, 0.02);
  --ui-tfc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-tfc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.13)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-tfc-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(0, 0, 0, 0.28)), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-tfc-danger: var(--aui-danger, #c4320a);
  --ui-tfc-danger-edge: color-mix(in srgb, var(--aui-red, #f04438) 55%, transparent);
  --ui-tfc-danger-edge-focus: rgba(229, 72, 77, 0.8);
  --ui-tfc-success: var(--aui-success, #1e8a4f);
  --ui-tfc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tfc-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --h: 32px;
  --px: 10px;
  --fs: 13px;
  --radius: var(--aui-radius, 7px);

  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-tfc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-tfc[data-size="sm"] { --h: 28px; --px: 8px; --fs: 13px; --radius: calc(var(--aui-radius, 7px) - 1px); }
.ui-tfc[data-size="lg"] { --h: 36px; --px: 12px; --fs: 14px; --radius: calc(var(--aui-radius, 7px) + 1px); }
/* Touch screens: a comfortable tap height, and 16px text so iOS doesn't zoom in on focus */
@media (pointer: coarse) {
  .ui-tfc { --fs: 16px; }
  .ui-tfc[data-size="sm"] { --h: 34px; }
  .ui-tfc[data-size="md"] { --h: 38px; }
  .ui-tfc[data-size="lg"] { --h: 40px; }
}

.ui-tfc__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
.ui-tfc__label { min-width: 0; font-weight: 500; color: var(--ui-tfc-title); overflow-wrap: anywhere; cursor: default; }
.ui-tfc__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-tfc-subtle); }

/* The box: white, a hairline shadow as its edge; hover and focus only make that edge firmer */
.ui-tfc__box {
  display: flex;
  align-items: center;
  gap: 6px;
  box-sizing: border-box;
  height: var(--h);
  min-width: 0;
  padding-block: 0;
  padding-inline: var(--px) calc(var(--px) - 4px);
  border-radius: var(--radius);
  background: var(--ui-tfc-surface);
  box-shadow: var(--ui-tfc-shadow);
  cursor: text;
  transition: box-shadow 140ms ease, background-color 140ms ease;
}
/* Without a button at the end, both sides sit at the same distance */
.ui-tfc__box:not(:has(.ui-tfc__action)) { padding-inline-end: var(--px); }
.ui-tfc__box:hover { box-shadow: var(--ui-tfc-shadow-hover); }
.ui-tfc__box:focus-within { box-shadow: var(--ui-tfc-shadow-focus); }
.ui-tfc[data-invalid] .ui-tfc__box { box-shadow: 0 0 0 1px var(--ui-tfc-danger-edge), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-tfc[data-invalid] .ui-tfc__box:focus-within { box-shadow: 0 0 0 1px var(--ui-tfc-danger-edge-focus), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-tfc[data-readonly] .ui-tfc__box { background: var(--ui-tfc-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.08); cursor: default; }
.ui-tfc[data-disabled] .ui-tfc__box { background: var(--ui-tfc-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06); cursor: not-allowed; }
.ui-tfc[data-disabled] { opacity: 0.55; }
.ui-tfc[data-invalid] .ui-tfc__box { animation: ui-tfc-nudge 320ms var(--ui-tfc-ease); }

.ui-tfc__input {
  flex: 1;
  min-width: 0;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  font: inherit;
  font-size: var(--fs);
  color: var(--ui-tfc-ink);
  text-overflow: ellipsis;
  -webkit-appearance: none;
  appearance: none;
}
/* Next to a prefix or suffix the value keeps at least 6em \u2013 they shrink first */
.ui-tfc__box:has(> .ui-tfc__affix) .ui-tfc__input { flex: 1 0 6em; min-width: 6em; }
.ui-tfc__input::placeholder { color: var(--ui-tfc-faint); opacity: 1; }
.ui-tfc__input:disabled { cursor: not-allowed; }
.ui-tfc__input[type="search"]::-webkit-search-cancel-button { display: none; }
.ui-tfc__input[type="number"] { -moz-appearance: textfield; font-variant-numeric: tabular-nums; }
.ui-tfc__input[type="number"]::-webkit-inner-spin-button,
.ui-tfc__input[type="number"]::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
/* Revealing a password: the characters come out of a short blur */
.ui-tfc__input[data-revealed] { animation: ui-tfc-reveal 260ms var(--ui-tfc-ease); }
.ui-tfc__input[data-revealed="false"] { animation-name: ui-tfc-reveal-hide; }

/* Prefix and suffix: quiet text or an icon inside the box */
.ui-tfc__affix {
  display: inline-flex;
  flex: 0 1 auto;
  align-items: center;
  min-width: 0;
  max-width: 70%;
  font-size: var(--fs);
  color: var(--ui-tfc-subtle);
  white-space: nowrap;
  user-select: none;
  overflow: hidden;
  text-overflow: ellipsis;
}
/* Text right against the value, as if it were part of it ("https://" + "acme") */
.ui-tfc__affix[data-side="start"] { margin-inline-end: -6px; }
.ui-tfc__affix[data-side="end"] { max-width: 40%; margin-inline-start: -6px; }
/* A long prefix loses its start: "\u2026/workspaces/" stays next to the value */
.ui-tfc__affix-text { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ui-tfc__affix[data-side="start"]:dir(ltr) .ui-tfc__affix-text { direction: rtl; text-align: left; }
.ui-tfc__affix[data-side="start"]:dir(ltr) .ui-tfc__affix-text::after { content: "\\200E"; }
/* An icon keeps its distance */
.ui-tfc__affix[data-side]:has(> svg) { margin: 0; color: var(--ui-tfc-icon); }
.ui-tfc__affix > svg { display: block; width: 16px; height: 16px; flex: none; }

/* Clear, reveal and copy: small ghost buttons at the end */
.ui-tfc__action {
  display: grid;
  place-items: center;
  flex: none;
  width: calc(var(--h) - 8px);
  height: calc(var(--h) - 8px);
  position: relative;
  max-width: 26px;
  max-height: 26px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--ui-tfc-icon);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-tfc__action + .ui-tfc__action { margin-left: -4px; }
/* Touch screens: bigger buttons and a hit area that reaches past them */
@media (pointer: coarse) {
  .ui-tfc__action { width: 32px; height: 32px; max-width: none; max-height: none; }
  .ui-tfc__action::before { content: ""; position: absolute; inset: -4px; }
}
.ui-tfc__action:hover:not(:disabled) { background: var(--ui-tfc-wash); color: var(--ui-tfc-ink); }
.ui-tfc__action:focus-visible { outline: 2px solid var(--ui-tfc-focus); outline-offset: -2px; }
.ui-tfc__action:disabled { opacity: 0.4; cursor: default; }
.ui-tfc__action[data-copied] { color: var(--ui-tfc-success); }
.ui-tfc__action svg { display: block; }
.ui-tfc__swap { display: grid; animation: ui-tfc-swap 280ms var(--ui-tfc-ease); }
.ui-tfc__check { stroke-dasharray: 1; animation: ui-tfc-draw 320ms 60ms var(--ui-tfc-ease) both; }

/* Under the field: the hint, or the error in its place, and the count */
.ui-tfc__foot { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
.ui-tfc__message {
  flex: 1;
  min-width: 0;
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-tfc-subtle);
  overflow-wrap: anywhere;
  animation: ui-tfc-message 260ms var(--ui-tfc-ease);
}
.ui-tfc[data-invalid] .ui-tfc__message { color: var(--ui-tfc-danger); }
.ui-tfc__count { flex: none; margin-left: auto; font-size: 12px; line-height: 16px; font-variant-numeric: tabular-nums; color: var(--ui-tfc-faint); transition: color 140ms ease; }
.ui-tfc__count[data-over] { color: var(--ui-tfc-danger); }
.ui-tfc__sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
.ui-tfc__count[data-full] { color: var(--ui-tfc-muted); }

@keyframes ui-tfc-nudge {
  30% { transform: translateX(-3px); }
  65% { transform: translateX(2px); }
}
@keyframes ui-tfc-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}
@keyframes ui-tfc-reveal {
  from { filter: blur(4px); opacity: 0.4; }
}
@keyframes ui-tfc-reveal-hide {
  from { filter: blur(3px); opacity: 0.5; }
}
@keyframes ui-tfc-swap {
  from { opacity: 0; transform: scale(0.6); filter: blur(2px); }
}
@keyframes ui-tfc-draw {
  from { stroke-dashoffset: 1; }
  to { stroke-dashoffset: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tfc *, .ui-tfc[data-invalid] .ui-tfc__box { animation-duration: 1ms !important; }
  .ui-tfc__box { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tfc {
  --ui-tfc-title: var(--aui-ink, rgba(255, 255, 255, 0.92));
  --ui-tfc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tfc-muted: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-tfc-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-tfc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-tfc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-tfc-surface: var(--aui-surface, #1c1c1e);
  --ui-tfc-wash: rgba(255, 255, 255, 0.07);
  --ui-tfc-readonly: rgba(255, 255, 255, 0.03);
  --ui-tfc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tfc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tfc-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(255, 255, 255, 0.3)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tfc-danger: var(--aui-danger, #ff8a7a);
  --ui-tfc-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 50%, transparent);
  --ui-tfc-danger-edge-focus: rgba(255, 99, 105, 0.75);
  --ui-tfc-success: var(--aui-success, #7dcf9f);
  --ui-tfc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-tfc[data-readonly] .ui-tfc__box,
:where(.dark, [data-theme="dark"]) .ui-tfc[data-disabled] .ui-tfc__box { box-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.12); }
`;var Re=O(me(),1),kt=O(ee(),1),ac=300,ic=120,Tt={current:null,warmUntil:0};function fn({content:e,shortcut:t,children:a,side:i="top",align:n="center",offset:r=10,delay:o=500,disabled:s,open:l,onOpenChange:p,className:c}){let v=(0,Re.useId)(),b=`${v}-tip`,f=`${v}-keys`,T=(0,Re.useRef)(null),M=(0,Re.useRef)(null),y=(0,Re.useRef)(0),x=(0,Re.useRef)(!1),[S,I]=(0,Re.useState)(!1),[_,D]=(0,Re.useState)(!1),[j,h]=(0,Re.useState)(!1),E=e==null||typeof e=="boolean"||e==="",R=!s&&!E&&(l??S),C=(0,Re.useRef)(()=>{});C.current=N=>{window.clearTimeout(y.current),l===void 0&&I(N),N!==R&&p?.(N)};let z=(0,Re.useRef)({close:()=>C.current(!1)}),u=N=>{window.clearTimeout(y.current);let H=T.current;if(s||E||x.current||!H||H.getAttribute("aria-expanded")==="true")return;let K=Tt.current&&Tt.current!==z.current||Date.now()<Tt.warmUntil;N||K?(D(!!K),C.current(!0)):y.current=window.setTimeout(()=>{D(!1),C.current(!0)},Math.max(0,o))},g=(N=!1)=>{window.clearTimeout(y.current),N?y.current=window.setTimeout(()=>C.current(!1),ic):C.current(!1)};if((0,Re.useEffect)(()=>{if(!R)return;let N=z.current;Tt.current&&Tt.current!==N&&Tt.current.close(),Tt.current=N;let H=T.current,K=(H?.getAttribute("aria-label")||H?.textContent||"").trim();return h(typeof e=="string"&&e.trim()===K),()=>{Tt.current===N&&(Tt.current=null,Tt.warmUntil=Date.now()+ac)}},[R]),(0,Re.useEffect)(()=>()=>window.clearTimeout(y.current),[]),(0,Re.useLayoutEffect)(()=>{let N=M.current;if(!R||!N)return;nc(N);let H=()=>{let F=T.current;F&&oc(N,F,i,n,r)};H(),window.addEventListener("resize",H),window.addEventListener("scroll",H,!0);let K=typeof ResizeObserver>"u"?null:new ResizeObserver(H);return K?.observe(N),()=>{window.removeEventListener("resize",H),window.removeEventListener("scroll",H,!0),K?.disconnect(),rc(N)}},[R,i,n,r]),(0,Re.useEffect)(()=>{if(!R)return;let N=H=>{H.key!=="Escape"||H.defaultPrevented||(H.preventDefault(),H.stopPropagation(),x.current=!0,C.current(!1))};return window.addEventListener("keydown",N,!0),()=>window.removeEventListener("keydown",N,!0)},[R]),!(0,Re.isValidElement)(a))return(0,kt.jsx)(kt.Fragment,{children:a});let k=a.props,q=(N,H)=>k[N]?.(H),w=(N,H)=>K=>{q(N,K),K.defaultPrevented||H(K)},B=[k["aria-describedby"],R&&(j?t?f:null:b)].filter(Boolean).join(" ")||void 0,A=(0,Re.cloneElement)(a,{ref:N=>{T.current=N;let H=k.ref;typeof H=="function"?H(N):H&&(H.current=N)},"aria-describedby":B,onPointerEnter:w("onPointerEnter",N=>{N.pointerType!=="touch"&&u(!1)}),onPointerLeave:w("onPointerLeave",N=>{x.current=!1,N.pointerType!=="touch"&&g(!0)}),onPointerDown:w("onPointerDown",()=>{x.current=!0,g()}),onClick:w("onClick",()=>{x.current=!0,g()}),onFocus:w("onFocus",N=>{let H=!0;try{H=N.currentTarget.matches(":focus-visible")}catch{}H&&u(!0)}),onBlur:w("onBlur",()=>{x.current=!1,g()})});return(0,kt.jsxs)(kt.Fragment,{children:[A,R&&(0,kt.jsxs)("span",{ref:M,id:b,role:"tooltip",className:["ui-tipc",c].filter(Boolean).join(" "),popover:"manual","data-side":i,"data-instant":_||void 0,onPointerEnter:()=>window.clearTimeout(y.current),onPointerLeave:()=>g(!0),children:[(0,kt.jsx)("style",{href:"ui-tooltip-clean",precedence:"default",children:sc}),(0,kt.jsx)("span",{className:"ui-tipc__text",dir:"auto",children:e}),t&&(0,kt.jsx)("kbd",{className:"ui-tipc__keys",id:f,children:t})]})]})}function nc(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function rc(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function oc(e,t,a,i,n){let o=t.getBoundingClientRect(),s=document.documentElement.clientWidth||window.innerWidth,l=window.innerHeight,p=e.offsetWidth,c=e.offsetHeight,v={bottom:l-o.bottom-n-8,top:o.top-n-8,right:s-o.right-n-8,left:o.left-n-8},b={top:"bottom",bottom:"top",left:"right",right:"left"},f=a;v[f]<(f==="top"||f==="bottom"?c:p)&&v[b[f]]>v[f]&&(f=b[f]),(f==="left"||f==="right")&&v[f]<p&&(f=v.top>=c||v.top>=v.bottom?"top":"bottom");let T=getComputedStyle(t).direction==="rtl",M=(f==="top"||f==="bottom")&&T&&i!=="center"?i==="start"?"end":"start":i,y,x;f==="top"||f==="bottom"?(y=f==="bottom"?o.bottom+n:o.top-n-c,x=M==="start"?o.left:M==="end"?o.right-p:o.left+o.width/2-p/2,x=Math.min(Math.max(8,x),s-8-p)):(x=f==="right"?o.right+n:o.left-n-p,y=M==="start"?o.top:M==="end"?o.bottom-c:o.top+o.height/2-c/2,y=Math.min(Math.max(8,y),Math.max(8,l-8-c))),e.style.top=`${Math.round(y)}px`,e.style.left=`${Math.round(x)}px`,e.dataset.side=f}var sc=`
/* Colors and motion as variables \u2013 override them on .ui-tipc (see Theming in the docs) */
.ui-tipc {
  --ui-tipc-bg: rgba(24, 24, 27, 0.92);
  --ui-tipc-ink: #fcfcfc;
  --ui-tipc-muted: rgba(255, 255, 255, 0.6);
  --ui-tipc-shadow: 0 4px 12px -4px rgba(0, 0, 0, 0.24);
  --ui-tipc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A small dark label in the top layer \u2013 it fits its text and wraps at 240px */
  position: fixed;
  inset: auto;
  z-index: 1001;
  display: flex;
  align-items: baseline;
  gap: 6px;
  box-sizing: border-box;
  width: max-content;
  max-width: min(240px, calc(100vw - 16px));
  margin: 0;
  padding: 4px 8px;
  border: 0;
  border-radius: var(--aui-radius, 6px);
  background: var(--ui-tipc-bg);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  box-shadow: var(--ui-tipc-shadow);
  color: var(--ui-tipc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  text-align: start;
  white-space: normal;
  overflow: visible;
  -webkit-font-smoothing: antialiased;
  animation: ui-tipc-in 140ms var(--ui-tipc-ease) both;
}
.ui-tipc::backdrop { display: none; }
.ui-tipc__text { min-width: 0; overflow-wrap: anywhere; }
/* The shortcut: quieter, never broken across lines */
.ui-tipc__keys {
  flex: none;
  margin: 0;
  font: inherit;
  font-feature-settings: "tnum";
  letter-spacing: 0.02em;
  color: var(--ui-tipc-muted);
  white-space: nowrap;
}

/* It drifts in 2px from the trigger's side; a neighbour in the skip-delay window shows at once */
.ui-tipc[data-side="bottom"] { animation-name: ui-tipc-in-down; }
.ui-tipc[data-side="left"] { animation-name: ui-tipc-in-left; }
.ui-tipc[data-side="right"] { animation-name: ui-tipc-in-right; }
.ui-tipc[data-instant] { animation: none; }
@keyframes ui-tipc-in { from { opacity: 0; transform: translateY(2px); } }
@keyframes ui-tipc-in-down { from { opacity: 0; transform: translateY(-2px); } }
@keyframes ui-tipc-in-left { from { opacity: 0; transform: translateX(2px); } }
@keyframes ui-tipc-in-right { from { opacity: 0; transform: translateX(-2px); } }

/* Touch screens (a tablet with a mouse or pen): a little larger type */
@media (pointer: coarse) {
  .ui-tipc { padding: 5px 9px; font-size: 13px; line-height: 18px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tipc { animation: none; }
}

/* Dark mode: a light label \u2013 follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tipc {
  --ui-tipc-bg: rgba(250, 250, 250, 0.94);
  --ui-tipc-ink: #111113;
  --ui-tipc-muted: rgba(0, 0, 0, 0.5);
  --ui-tipc-shadow: 0 4px 12px -4px rgba(0, 0, 0, 0.6);
  color-scheme: dark;
}
`;var Ve=O(me(),1),Ue=O(ee(),1);function gn({items:e,expanded:t,defaultExpanded:a,onExpandedChange:i,selected:n,defaultSelected:r=null,onSelect:o,guides:s=!0,emptyText:l=X("aui.empty"),"aria-label":p,"aria-labelledby":c,className:v}){let b=(0,Ve.useId)(),f=(0,Ve.useRef)(null),T=(0,Ve.useRef)(new Map),{roots:M,byId:y}=(0,Ve.useMemo)(()=>cc(e),[e]),[x,S]=(0,Ve.useState)(()=>Array.isArray(a)?a:[]),I=t!==void 0?Array.isArray(t)?t:[]:x,_=(0,Ve.useMemo)(()=>new Set(I.map(String)),[I]),[D,j]=(0,Ve.useState)(r),h=n!==void 0?n:D,[E,R]=(0,Ve.useState)(null),C=(0,Ve.useRef)(new Set),z=(0,Ve.useMemo)(()=>{let F=[],$=G=>{for(let Z of G)F.push(Z),Z.kids&&_.has(Z.id)&&$(Z.kids)};return $(M),F},[M,_]),u=z.filter(F=>!F.node.disabled),g=(F,$)=>{if(_.has(F)===$)return;let G=$?[...I,F]:I.filter(Z=>String(Z)!==F);t===void 0&&S(G),i?.(G)},k=F=>{let $=F.filter(Z=>!_.has(Z));if(!$.length)return;let G=[...I,...$];t===void 0&&S(G),i?.(G)},q=F=>{F.node.disabled||(n===void 0&&j(F.id),o?.(F.id,F.node))},w=F=>{F&&T.current.get(F)?.focus()},B=(u.find(F=>F.id===E)??u.find(F=>F.id===h)??u[0])?.id;(0,Ve.useEffect)(()=>{let F=document.activeElement;if(!F||!f.current?.contains(F)||F.getAttribute("role")!=="treeitem")return;let $=F.dataset.id,G=new Set(z.map(Z=>Z.id));if(!($&&G.has($))){for(;$&&!G.has($);)$=y.get($)?.parent;$&&w($)}},[z,y]);let A=(0,Ve.useRef)({text:"",at:0}),N=(F,$)=>{let G=Date.now(),Z=A.current;Z.text=G-Z.at>700?F:Z.text+F,Z.at=G;let d=Z.text.toLocaleLowerCase(),L=[...d].every(Y=>Y===d[0]),U=L?d[0]:d,V=L?$+1:$;for(let Y=0;Y<u.length;Y++){let J=u[(V+Y+u.length)%u.length];if(String(J.node.label??"").trimStart().toLocaleLowerCase().startsWith(U))return w(J.id)}},H=F=>{let $=F.target;if($.getAttribute("role")!=="treeitem"||F.ctrlKey||F.metaKey||F.altKey)return;let G=y.get($.dataset.id??"");if(!G)return;let Z=u.indexOf(G),d=f.current?getComputedStyle(f.current).direction==="rtl":!1,L=d?"ArrowLeft":"ArrowRight",U=d?"ArrowRight":"ArrowLeft",V=G.kids!==null&&_.has(G.id),Y=!0;switch(F.key){case"ArrowDown":w(u[Z+1]?.id);break;case"ArrowUp":w(Z>0?u[Z-1].id:void 0);break;case"Home":w(u[0]?.id);break;case"End":w(u[u.length-1]?.id);break;case L:G.kids&&!G.node.disabled&&(V?w(G.kids.find(J=>!J.node.disabled)?.id):g(G.id,!0));break;case U:V?g(G.id,!1):w(G.parent??void 0);break;case"Enter":q(G),G.kids&&!G.node.disabled&&g(G.id,!V);break;case" ":q(G);break;case"*":{let J=G.parent?y.get(G.parent)?.kids??[]:M;k(J.filter(de=>de.kids&&!de.node.disabled).map(de=>de.id));break}default:F.key.length===1&&/\S/.test(F.key)?N(F.key,Z):Y=!1}Y&&F.preventDefault()},K=F=>F.map($=>{let G=$.kids!==null,Z=G&&_.has($.id);Z&&C.current.add($.id);let d=!!$.node.disabled,L=`${b}-l${$.n}`,U=`${b}-m${$.n}`,V=Z&&$.node.openIcon!=null?$.node.openIcon:$.node.icon;return(0,Ue.jsxs)("li",{ref:Y=>{Y?T.current.set($.id,Y):T.current.delete($.id)},role:"treeitem",className:"ui-tvc__item","data-id":$.id,"aria-level":$.depth+1,"aria-posinset":$.pos,"aria-setsize":$.size,"aria-expanded":G?Z:void 0,"aria-selected":$.id===h,"aria-disabled":d||void 0,"aria-labelledby":L,"aria-describedby":$.node.meta!=null?U:void 0,tabIndex:$.id===B?0:-1,onFocus:Y=>{Y.target===Y.currentTarget&&R($.id)},children:[(0,Ue.jsxs)("div",{className:"ui-tvc__row",style:{"--ui-tvc-d":$.depth},onMouseDown:d?Y=>Y.preventDefault():void 0,onClick:()=>{d||(q($),G&&g($.id,!Z))},children:[(0,Ue.jsx)("span",{className:"ui-tvc__chev","aria-hidden":"true",onClick:G?Y=>{Y.stopPropagation(),d||g($.id,!Z)}:void 0,children:G&&(0,Ue.jsx)(uc,{})}),V!=null&&(0,Ue.jsx)("span",{className:"ui-tvc__icon","aria-hidden":"true",children:V}),(0,Ue.jsx)("span",{className:"ui-tvc__label",id:L,dir:"auto",title:$.node.label,children:$.node.label}),$.node.meta!=null&&(0,Ue.jsx)("span",{className:"ui-tvc__meta",id:U,dir:"auto",children:$.node.meta})]}),G&&(0,Ue.jsx)("div",{className:"ui-tvc__fold","data-open":Z||void 0,children:(0,Ue.jsx)("ul",{role:"group",className:"ui-tvc__group",style:{"--ui-tvc-d":$.depth+1},children:(Z||C.current.has($.id))&&($.kids.length?K($.kids):(0,Ue.jsx)("li",{role:"none",className:"ui-tvc__empty",style:{"--ui-tvc-d":$.depth+1},children:l}))})})]},$.id)});return(0,Ue.jsxs)("ul",{ref:f,role:"tree","aria-label":p,"aria-labelledby":c,className:["ui-tvc",v].filter(Boolean).join(" "),"data-guides":s||void 0,onKeyDown:H,children:[(0,Ue.jsx)("style",{href:"ui-tree-view-clean",precedence:"default",children:lc}),K(M)]})}function cc(e){let t=new Map,a=0,i=(n,r,o)=>{let s=[];for(let l of Array.isArray(n)?n:[]){if(!l||l.id==null)continue;let p=String(l.id);if(t.has(p))continue;let c={node:l,id:p,n:a++,depth:r,parent:o,pos:0,size:0,kids:null};t.set(p,c),s.push(c)}return s.forEach((l,p)=>{l.pos=p+1,l.size=s.length,l.kids=Array.isArray(l.node.children)?i(l.node.children,r+1,l.id):null}),s};return{roots:i(e,0,null),byId:t}}var uc=()=>(0,Ue.jsx)("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:(0,Ue.jsx)("path",{d:"M9 6c0 0 6 4.42 6 6s-6 6-6 6",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})}),lc=`
/* Colors and motion as variables \u2013 override them on .ui-tvc (see Theming in the docs) */
.ui-tvc {
  --ui-tvc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tvc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-tvc-meta: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-tvc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-tvc-wash: rgba(0, 0, 0, 0.03);
  --ui-tvc-fill: rgba(0, 0, 0, 0.06);
  --ui-tvc-guide: rgba(0, 0, 0, 0.07);
  --ui-tvc-guide-on: rgba(0, 0, 0, 0.2);
  --ui-tvc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tvc-ease: var(--aui-ease, cubic-bezier(0.25, 0.9, 0.3, 1));
  /* Sizes: 28px rows, 16px per level */
  --ui-tvc-h: 28px;
  --ui-tvc-pad: 6px;
  --ui-tvc-indent: 16px;
  --ui-tvc-chev: 16px;
  --ui-tvc-r: var(--aui-radius, 6px);

  display: block;
  box-sizing: border-box;
  min-width: 0;
  margin: 0;
  padding: 0;
  list-style: none;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-tvc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-tvc *, .ui-tvc *::before, .ui-tvc *::after { box-sizing: border-box; }
.ui-tvc__group { position: relative; min-height: 0; margin: 0; padding: 0; list-style: none; overflow: hidden; }
.ui-tvc__item { display: block; margin: 0; padding: 0; }

/* A row: chevron, glyph, name, meta \u2013 one fixed height; deeper levels indent (at most to 45% of the width) */
.ui-tvc__row {
  display: flex;
  align-items: center;
  gap: 4px;
  height: var(--ui-tvc-h);
  padding-inline: calc(var(--ui-tvc-pad) + min(var(--ui-tvc-d, 0) * var(--ui-tvc-indent), 45%)) var(--ui-tvc-pad);
  overflow: hidden;
  border-radius: var(--ui-tvc-r);
  cursor: pointer;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 90ms ease;
}
.ui-tvc__item[aria-selected="true"] > .ui-tvc__row { background: var(--ui-tvc-fill); }
@media (hover: hover) {
  .ui-tvc__item:not([aria-selected="true"]):not([aria-disabled="true"]) > .ui-tvc__row:hover { background: var(--ui-tvc-wash); }
  .ui-tvc__row:hover .ui-tvc__chev { color: var(--ui-tvc-meta); }
}
.ui-tvc__item[aria-disabled="true"] > .ui-tvc__row { opacity: 0.4; cursor: not-allowed; }

/* The ring sits on the row, inside it \u2013 never around the open branch below */
.ui-tvc__item:focus { outline: none; }
.ui-tvc__item:focus-visible > .ui-tvc__row { outline: 2px solid var(--ui-tvc-focus); outline-offset: -2px; }

.ui-tvc__chev {
  display: grid;
  flex: none;
  place-items: center;
  width: var(--ui-tvc-chev);
  height: var(--ui-tvc-chev);
  color: var(--ui-tvc-faint);
  transition: transform 200ms var(--ui-tvc-ease), color 90ms ease;
}
.ui-tvc__chev svg { display: block; }
.ui-tvc__chev:dir(rtl) svg { transform: scaleX(-1); }
.ui-tvc__item[aria-expanded="true"] > .ui-tvc__row > .ui-tvc__chev { transform: rotate(90deg); }
.ui-tvc__item[aria-expanded="true"] > .ui-tvc__row > .ui-tvc__chev:dir(rtl) { transform: rotate(-90deg); }

.ui-tvc__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; margin-inline-end: 4px; overflow: hidden; color: var(--ui-tvc-icon); }
.ui-tvc__icon svg, .ui-tvc__icon img { display: block; width: 100%; height: 100%; object-fit: contain; }
.ui-tvc__item[aria-selected="true"] > .ui-tvc__row .ui-tvc__icon { color: var(--ui-tvc-ink); }

/* Long names end in \u2026 \u2013 the full name on hover */
.ui-tvc__label { flex: 1 1 auto; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-tvc__meta {
  flex: none;
  max-width: 45%;
  margin-inline-start: 8px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-tvc-meta);
  font-variant-numeric: tabular-nums;
}

/* A branch grows and shrinks in height; closed, its rows are hidden from the keyboard and screen readers too */
.ui-tvc__fold {
  display: grid;
  grid-template-rows: 0fr;
  visibility: hidden;
  transition: grid-template-rows 220ms var(--ui-tvc-ease), visibility 0s linear 220ms;
}
.ui-tvc__fold[data-open] { grid-template-rows: 1fr; visibility: visible; transition: grid-template-rows 220ms var(--ui-tvc-ease), visibility 0s; }

/* Guides: a thin line under each open branch's chevron \u2013 darker where the selected row is */
.ui-tvc[data-guides] .ui-tvc__group::before {
  content: "";
  position: absolute;
  top: 2px;
  bottom: 2px;
  inset-inline-start: calc(var(--ui-tvc-pad) + min((var(--ui-tvc-d) - 1) * var(--ui-tvc-indent), 45%) + var(--ui-tvc-chev) / 2 - 0.5px);
  width: 1px;
  background: var(--ui-tvc-guide);
  pointer-events: none;
  transition: background-color 160ms ease;
}
.ui-tvc[data-guides] .ui-tvc__group:has(> .ui-tvc__item[aria-selected="true"])::before { background: var(--ui-tvc-guide-on); }

.ui-tvc__empty {
  display: flex;
  align-items: center;
  height: var(--ui-tvc-h);
  padding-inline: calc(var(--ui-tvc-pad) + min(var(--ui-tvc-d, 0) * var(--ui-tvc-indent), 45%) + var(--ui-tvc-chev) + 4px) var(--ui-tvc-pad);
  font-size: 12px;
  color: var(--ui-tvc-faint);
  white-space: nowrap;
}

/* Touch screens: rows at least 36px tall */
@media (pointer: coarse) {
  .ui-tvc { --ui-tvc-h: 36px; --ui-tvc-indent: 18px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-tvc__row, .ui-tvc__chev, .ui-tvc__fold, .ui-tvc__fold[data-open], .ui-tvc[data-guides] .ui-tvc__group::before { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tvc {
  --ui-tvc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tvc-icon: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-tvc-meta: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-tvc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.28));
  --ui-tvc-wash: rgba(255, 255, 255, 0.04);
  --ui-tvc-fill: rgba(255, 255, 255, 0.08);
  --ui-tvc-guide: rgba(255, 255, 255, 0.08);
  --ui-tvc-guide-on: rgba(255, 255, 255, 0.24);
  --ui-tvc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;var we=O(me(),1);var Le=O(me(),1);var bn=O(me(),1),at=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Zt=(e,t,a)=>typeof e?.animate=="function"?e.animate(t,a):null,Qa=".ui-dmc__panel, .ui-popc, .ui-tipc, .ui-bcrc__menu, .ob-menu, .ob-prompt",ei=".ob-sheet, .ob-scrim",ra=".ob-etapa",ai="cubic-bezier(0.4, 0, 0.7, 0.4)",vn="cubic-bezier(0.22, 1, 0.36, 1)",dc=".ob-app, .ob-shell, .ob-shell__detail",mn={top:"0 4px",bottom:"0 -4px",left:"4px 0",right:"-4px 0"},ii=new WeakMap;function ya(e){let t=e.cloneNode(!0),a=[e,...e.querySelectorAll("*")],i=[t,...t.querySelectorAll("*")];a.forEach((n,r)=>{"value"in n&&n.localName!=="button"&&n.localName!=="li"&&(i[r].value=n.value),n.checked&&(i[r].checked=!0)}),t.rolar=()=>a.forEach((n,r)=>{ii.get(n)&&(i[r].scrollTop=ii.get(n))});for(let n of[t,...t.querySelectorAll("[id]")])n.removeAttribute("id");for(let n of t.querySelectorAll(".ob-traco :is(line, circle)"))n.style.stroke="currentColor";return t.setAttribute("aria-hidden","true"),t.setAttribute("data-copia",""),t.inert=!0,t}function ka(e,t,a,i=ai){let n=Zt(e,t,{duration:a,easing:i,fill:"forwards"}),r=()=>e.remove();if(!n)return r();n.onfinish=r,setTimeout(r,a*3)}function pc(e,t){let a=ya(e);t.appendChild(a),a.hasAttribute("popover")&&"showPopover"in a&&a.showPopover(),a.rolar(),ka(a,[{opacity:1,translate:"0 0",scale:1},{opacity:0,translate:mn[e.dataset.side]??mn.bottom,scale:.98}],e.matches(".ui-tipc")?110:160)}var Qt=new WeakMap;function fc(e,t){let a=ya(e),i=e.matches(".ob-scrim");t.appendChild(a),a.rolar();let n=Qt.get(e);ka(a,i?[{opacity:e.style.opacity||1},{opacity:0}]:[{translate:e.style.translate||"0 0"},{translate:"0 105%"}],n?.ms??(i?240:260),n?.curva)}function ti(e,t){let a=ya(e),i=a.querySelector(".ob-step"),n=(e.matches(ra)?e:t).classList.contains("ob-touch");t.appendChild(a),a.rolar(),i&&(i.style.setProperty("animation","none","important"),n?Zt(i,[{translate:"0 0"},{translate:"0 calc(100% + 48px)"}],{duration:260,easing:ai,fill:"forwards"}):Zt(i,[{opacity:1,scale:1},{opacity:0,scale:.98}],{duration:150,easing:"ease-in",fill:"forwards"}));for(let r of a.children)!r.matches(".ob-etapa__rola")&&!a.matches(".ob-etapa__rola")&&(r.style.animation="none",Zt(r,[{opacity:1},{opacity:0}],{duration:n?240:180,easing:ai,fill:"forwards"}));ka(a,[{visibility:"visible"},{visibility:"visible"}],n?260:180)}function gc(e,t,a){let i=ya(e);t.insertBefore(i,a&&a.parentNode===t?a:null);let n=i.offsetWidth,r=parseFloat(getComputedStyle(t).columnGap)||0;i.style.overflow="hidden",i.style.minWidth="0",ka(i,[{width:n+"px",opacity:1,scale:1},{opacity:0,offset:.6},{width:"0px",paddingInline:"0px",marginInlineEnd:-r+"px",opacity:0,scale:.9}],220)}var hn=e=>Zt(e,e.matches(".ob-topo, .ob-appbar")?[{opacity:0},{opacity:1}]:[{opacity:0,translate:"0 12px"},{opacity:1,translate:"0 0"}],{duration:320,easing:vn});function mc(e){if(at())return;let t=new Set(e.filter(i=>[...i.removedNodes].some(n=>n.nodeType===1&&!n.matches(Qa+", "+ei)&&!n.hasAttribute("data-copia"))).map(i=>i.target)),a=e.some(i=>[...i.addedNodes].some(n=>n.nodeType===1&&n.matches(".ui-tipc[data-instant]")));for(let i of e){let n=i.target;if(n.isConnected){if(i.type==="attributes"){if(n.getAttribute("aria-selected")==="true"&&i.oldValue!=="true"&&n.matches(".ob-item"))for(let r of n.closest(".ob-shell")?.querySelector(".ob-shell__detail")?.children??[])r.getAnimations?.().length||hn(r);continue}if(t.has(n)&&n.matches?.(dc))for(let r of i.addedNodes)r.nodeType===1&&r.isConnected&&!r.hasAttribute("data-copia")&&!r.matches(Qa+", "+ei+", .ob-tabbar, .ui-dlgc, style, script")&&hn(r);for(let r of i.removedNodes)r.nodeType!==1||r.isConnected||r.hasAttribute("data-copia")||(r.matches(Qa)?a&&r.matches(".ui-tipc")||pc(r,n):r.matches(ei)?fc(r,n):r.matches(ra)?ti(r,n):r.querySelector(ra)?ti(r.querySelector(ra),n):r.matches(".ob-etapa__rola")&&n.matches(ra)?ti(r,n):r.matches(".ui-tagc__chip")&&gc(r,n,i.nextSibling));for(let r of i.addedNodes)r.nodeType!==1||r.localName!=="svg"||!r.isConnected||!n.closest("button")||n.closest(".ob-item, .ob-nav, .ob-conta")||e.some(o=>o.target===n&&[...o.removedNodes].some(s=>s.localName==="svg"))&&Zt(r,[{opacity:0,scale:.5},{opacity:1,scale:1}],{duration:260,easing:vn})}}}typeof MutationObserver=="function"&&typeof document=="object"&&!globalThis.__obMovimento&&(globalThis.__obMovimento=new MutationObserver(mc),globalThis.__obMovimento.observe(document,{childList:!0,subtree:!0,attributes:!0,attributeOldValue:!0,attributeFilter:["aria-selected"]}),document.addEventListener("scroll",e=>{e.target!==document&&ii.set(e.target,e.target.scrollTop)},{capture:!0,passive:!0}));function Jt(e,t=document.activeElement){if(typeof document.startViewTransition!="function"||document.visibilityState!=="visible"||at())return e();let a=!1,i=()=>{a||(a=!0,e())};setTimeout(i,200);let n=document.documentElement,r=t&&t!==document.body&&t!==n?t.getBoundingClientRect():null;if(r?.width){let l=r.left+r.width/2,p=r.top+r.height/2;n.style.setProperty("--theme-x",l+"px"),n.style.setProperty("--theme-y",p+"px"),n.style.setProperty("--theme-r",Math.hypot(Math.max(l,innerWidth-l),Math.max(p,innerHeight-p))+"px"),n.dataset.themeCircling=""}else delete n.dataset.themeCircling;let o=document.startViewTransition(()=>(i(),new Promise(l=>setTimeout(l,30)))),s=Jt.vez=o;o.finished.catch(()=>{}).finally(()=>{Jt.vez===s&&delete n.dataset.themeCircling});for(let l of[o.ready,o.finished,o.updateCallbackDone])l.catch(()=>{})}var _e=O(ee(),1),hc=["sm","md","lg"],Ea=e=>e!=null&&typeof e!="boolean"&&e!=="",xn=340,_n=240,bc=360,wn="cubic-bezier(0.3, 0.8, 0.3, 1)",yn=24,oa=8,vc=300,xc=()=>(0,_e.jsx)("span",{className:"ui-selc__chevron","aria-hidden":"true",children:(0,_e.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:(0,_e.jsx)("path",{d:"m7 9.500 5 5 5-5"})})});function kn({options:e,value:t,defaultValue:a=null,onChange:i,placeholder:n,label:r,hint:o,error:s,optional:l=!1,size:p="md",disabled:c=!1,name:v,required:b,id:f,className:T,"aria-label":M,ref:y}){dt();let x=Array.isArray(e)?e:[],S=(0,Le.useId)(),I=f??S+"-trigger",_=S+"-list",D=S+"-label",j=S+"-message",h=te=>S+"-option-"+te,E=n??X("aui.choose"),[R,C]=(0,Le.useState)(a),z=t!==void 0?t:R,u=x.findIndex(te=>te.value===z),g=x[u]??null,[k,q]=(0,Le.useState)(!1),[w,B]=(0,Le.useState)(!1),[A,N]=(0,Le.useState)(-1),[H,K]=(0,Le.useState)(null),[F,$]=(0,Le.useState)(null),[G,Z]=(0,Le.useState)(null),d=(0,Le.useRef)(null),L=(0,Le.useRef)(null),U=(0,Le.useRef)(null),V=(0,Le.useRef)({texto:"",em:0}),Y=(0,Le.useRef)(0),J=(0,Le.useRef)(null),de=!!s,je=Ea(s)?s:Ea(o)?o:null,xe=te=>te>=0&&te<x.length&&!x[te].disabled,ae=(te,ne)=>{for(let W=te+ne;W>=0&&W<x.length;W+=ne)if(xe(W))return W;return te},ce=()=>ae(-1,1),fe=()=>{let te=ae(x.length,-1);return te===x.length?-1:te},Se=()=>{c||!x.length||(clearTimeout(Y.current),w&&(J.current?.cancel(),K(null)),B(!1),N(xe(u)?u:ce()),q(!0))},st=()=>{J.current&&(J.current.onfinish=null),clearTimeout(Y.current),q(!1),B(!1),K(null),Z(null),$(null)},Ce=(te=!0)=>{clearTimeout(Y.current),te&&d.current?.focus({preventScroll:!0});let ne=L.current;if(!ne||at())return st();B(!0);let W=ne.offsetHeight;J.current?.cancel(),J.current=ne.animate([{height:W+"px"},{height:d.current.offsetHeight+"px"}],{duration:_n,easing:wn,fill:"forwards"}),J.current.onfinish=st,Y.current=setTimeout(st,_n*2.5)},Oe=te=>{if(!xe(te)||w)return;let ne=x[te],W=ne.value!==z;if(t===void 0&&C(ne.value),W&&i?.(ne.value,ne),!!k){if(N(te),d.current?.focus({preventScroll:!0}),clearTimeout(Y.current),!W||at())return Ce();Y.current=setTimeout(Ce,bc)}};(0,Le.useEffect)(()=>()=>clearTimeout(Y.current),[]);let ct=(te=!1)=>{let ne=d.current,W=L.current;if(!ne||!W)return;let P=ne.currentCSSZoom??1,Q=ne.closest("[data-janela]")?.getBoundingClientRect(),re=jt=>({top:jt.top/P,bottom:jt.bottom/P,left:jt.left/P,right:jt.right/P}),ue={...re(ne.getBoundingClientRect()),width:ne.offsetWidth,height:ne.offsetHeight},Te=re({top:Math.max(0,Q?.top??0),bottom:Math.min(window.innerHeight,Q?.bottom??1/0),left:Math.max(0,Q?.left??0),right:Math.min(window.innerWidth,Q?.right??1/0)}),Qe=ue.height+U.current.scrollHeight,Lt=Te.bottom-ue.top-oa,Bt=ue.bottom-Te.top-oa,Vt=Lt<Math.min(Qe,ue.height+160)&&Bt>Lt,Sa=Math.max(ue.width,180),xi=Math.min(Qe,ue.height+vc,Math.max(ue.height+120,Vt?Bt:Lt));K(jt=>({sobe:Vt,width:Sa,height:xi,rosto:ue.height,rolavel:Qe>xi+1&&(te||at()||!!jt?.rolavel),left:Math.max(Te.left+oa,ue.left+Sa<=Te.right-oa?ue.left:Math.min(ue.right,Te.right-oa)-Sa),...Vt?{bottom:window.innerHeight/P-ue.bottom}:{top:ue.top}}))};(0,Le.useLayoutEffect)(()=>{if(!k||w)return;let te=L.current;te&&"showPopover"in te&&!te.matches(":popover-open")&&te.showPopover(),ct();let ne=W=>{W?.target instanceof Node&&te?.contains(W.target)||ct()};return window.addEventListener("resize",ne),window.addEventListener("scroll",ne,!0),()=>{window.removeEventListener("resize",ne),window.removeEventListener("scroll",ne,!0)}},[k,w]);let nt=!!H;(0,Le.useLayoutEffect)(()=>{if(!k||!nt||at())return;J.current=L.current.animate([{height:H.rosto+"px"},{height:H.height+"px"}],{duration:xn,easing:wn});let te=setTimeout(()=>ct(!0),xn);return()=>clearTimeout(te)},[k,nt]),(0,Le.useEffect)(()=>{if(!k)return;let te=ne=>{!d.current?.contains(ne.target)&&!L.current?.contains(ne.target)&&Ce(!1)};return document.addEventListener("pointerdown",te,!0),()=>document.removeEventListener("pointerdown",te,!0)},[k]),(0,Le.useLayoutEffect)(()=>{if(!k)return;let te=re=>U.current?.querySelector(`[data-index="${re}"]`),ne=te(u),W=te(A);ne&&$(ne.offsetTop+(ne.offsetHeight-yn)/2),Z(W?{top:W.offsetTop,height:W.offsetHeight}:null);let P=U.current,Q=H?H.height-H.rosto:0;W&&Q&&(W.offsetTop<P.scrollTop?P.scrollTop=W.offsetTop-2:W.offsetTop+W.offsetHeight>P.scrollTop+Q&&(P.scrollTop=W.offsetTop+W.offsetHeight-Q+10))},[k,nt,A,u]);let ut=te=>{let ne=Date.now(),W=V.current;W.texto=ne-W.em>700?te:W.texto+te,W.em=ne;let P=W.texto.toLowerCase(),Q=k?A:u,re=x.length;for(let ue=0;ue<re;ue++){let Te=(ue+Q+(P.length===1?1:0)+re)%re;if(xe(Te)&&String(x[Te].label).toLowerCase().startsWith(P))return k?N(Te):Oe(Te)}},_t=te=>{if(c)return;let ne=te.key.length===1&&!te.metaKey&&!te.ctrlKey&&!te.altKey;if(!k||w){["ArrowDown","ArrowUp","Enter"," "].includes(te.key)?(te.preventDefault(),Se()):ne&&ut(te.key);return}let W={ArrowDown:()=>N(P=>ae(P,1)),ArrowUp:()=>N(P=>ae(P,-1)),Home:()=>N(ce()),PageUp:()=>N(ce()),End:()=>N(fe()),PageDown:()=>N(fe()),Enter:()=>Oe(A),Escape:()=>{te.stopPropagation(),Ce()}}[te.key];W?(te.preventDefault(),W()):te.key===" "?(te.preventDefault(),Date.now()-V.current.em<700?ut(" "):Oe(A)):te.key==="Tab"?Ce(!1):ne&&ut(te.key)},Dt=(0,_e.jsxs)(_e.Fragment,{children:[g?.icon&&(0,_e.jsx)("span",{className:"ui-selc__icon","aria-hidden":"true",children:g.icon}),(0,_e.jsx)("span",{className:"ui-selc__value","data-empty":g?void 0:"",title:typeof g?.label=="string"?g.label:void 0,children:g?g.label:E}),(0,_e.jsx)(xc,{})]});return(0,_e.jsxs)("div",{className:["ui-selc",T].filter(Boolean).join(" "),"data-size":hc.includes(p)?p:"md","data-open":k&&!w||void 0,"data-invalid":de||void 0,"data-disabled":c||void 0,children:[r!=null&&(0,_e.jsxs)("div",{className:"ui-selc__head",children:[(0,_e.jsx)("label",{className:"ui-selc__label",id:D,htmlFor:I,children:r}),l&&(0,_e.jsx)("span",{className:"ui-selc__optional",children:X("aui.optional")})]}),(0,_e.jsx)("button",{ref:te=>{d.current=te,typeof y=="function"?y(te):y&&(y.current=te)},id:I,type:"button",className:"ui-selc__trigger",role:"combobox","aria-haspopup":"listbox","aria-expanded":k&&!w,"aria-controls":_,"aria-activedescendant":k&&A>=0?h(A):void 0,"aria-label":M,"aria-labelledby":M?void 0:r!=null?D+" "+I:void 0,"aria-describedby":je?j:void 0,"aria-invalid":de||void 0,"aria-required":b||void 0,disabled:c,onClick:()=>k&&!w?Ce():Se(),onKeyDown:_t,children:Dt}),v&&(0,_e.jsx)("input",{type:"hidden",name:v,value:z??""}),k&&(0,_e.jsxs)("div",{ref:L,className:"ui-selc__list",popover:"manual","data-up":H?.sobe||void 0,"data-saindo":w||void 0,"data-rolavel":H?.rolavel&&!w||void 0,style:H?{top:H.top,bottom:H.bottom,left:H.left,width:H.width,height:H.height}:{visibility:"hidden"},onPointerDown:te=>te.preventDefault(),children:[(0,_e.jsx)("div",{className:"ui-selc__rosto","aria-hidden":"true",style:{height:H?.rosto},onClick:()=>Ce(),children:Dt}),(0,_e.jsx)("div",{ref:U,className:"ui-selc__rola",id:_,role:"listbox","aria-labelledby":r!=null?D:void 0,"aria-label":r==null?M??E:void 0,children:(0,_e.jsxs)("span",{className:"ui-selc__corpo",role:"presentation",children:[(0,_e.jsx)("span",{className:"ui-selc__trilho","aria-hidden":"true"}),(0,_e.jsx)("span",{className:"ui-selc__marca","aria-hidden":"true","data-fora":F===null||u<0||void 0,style:{height:yn,transform:`translateY(${F??0}px)`}}),G&&(0,_e.jsx)("span",{className:"ui-selc__glow","aria-hidden":"true",style:{transform:`translateY(${G.top}px)`,height:G.height}}),x.map((te,ne)=>(0,_e.jsxs)("span",{id:h(ne),className:"ui-selc__option",role:"option","data-index":ne,"aria-selected":ne===u,"aria-disabled":te.disabled||void 0,onPointerMove:()=>xe(ne)&&!w&&ne!==A&&N(ne),onClick:()=>Oe(ne),children:[te.icon&&(0,_e.jsx)("span",{className:"ui-selc__icon","aria-hidden":"true",children:te.icon}),(0,_e.jsxs)("span",{className:"ui-selc__text",children:[(0,_e.jsx)("span",{className:"ui-selc__option-label",children:te.label}),te.description&&(0,_e.jsx)("span",{className:"ui-selc__option-hint",children:te.description})]})]},te.value))]})})]}),je&&(0,_e.jsx)("p",{className:"ui-selc__message",id:j,"aria-live":Ea(s)?"polite":void 0,children:je},Ea(s)?"error":"hint")]})}var Je=O(me(),1);var it=O(ee(),1),Rt=10,At=12,En=13,_c=620,ea=(e,t,a)=>e+(t-e)*a,Et=(e,t,a)=>Math.min(a,Math.max(t,e)),wc=e=>1-(1-e)**4;function yc(e,t,a){let i=e.length,n=[];for(let r=0;r<i;r++){let o=r?At+Rt:0,s=0,l=0;for(;r+s<i&&(!s||l+e[r+s]+s*Rt<=t-o-(r+s+1<i?At+Rt:0));)l+=e[r+s++];let p=r+s>=i,c=(t-o-(p?0:At+Rt)-l-(s-1)*Rt)/s,v=o,b=e.map((f,T)=>{if(T<r)return{x:0,w:At,h:At,s:T===r-1?1:0};if(T>=r+s)return{x:t-At,w:At,h:At,s:T===r+s?1:0};let M={x:v,w:f+c,h:a,s:1};return v+=M.w+Rt,M});if(n.push(Object.assign(b,{n:s})),p)break}return n}function kc({options:e,current:t,onPick:a,size:i,kind:n,disabled:r,className:o,aoCaber:s,...l}){let p=(0,Je.useRef)(null),c=(0,Je.useRef)(null);c.current??(c.current={p:0,alvo:0,L:[],nat:[],W:0,H:0,anim:0,roda:0,dedo:null,arrastou:!1});let v=e.findIndex(h=>h.value===t),b=(0,Je.useRef)(null);b.current={options:e,ativo:v,onPick:a,aoCaber:s};let f=()=>[...p.current.querySelectorAll(":scope > .ob-fil__opt")],T=()=>c.current.L.length-1,M=()=>{let{L:h,nat:E,W:R,H:C,p:z}=c.current,u=R-2*(At+Rt);if(!h.length)return;let g=Et(z,0,T()),k=Math.floor(g),q=Math.min(T(),k+1),w=g-k,B=z<0?-z*26:z>T()?(T()-z)*26:0;f().forEach((A,N)=>{let H=h[k][N],K=h[q][N];if(!H||!K)return;let F=ea(H.w,K.w,w),$=ea(H.h,K.h,w),G=ea(H.s,K.s,w),Z=Et(F/E[N],0,1),d=A.firstElementChild,L=Et(F/Math.min(E[N],u),0,1);A.style.width=`${F}px`,A.style.height=`${$}px`,A.style.transform=`translate(${ea(H.x,K.x,w)+B}px, ${(C-$)/2}px) scale(${G})`,A.style.opacity=G<.02?"0":"1",A.style.pointerEvents=G<.5?"none":"",A.toggleAttribute("data-bolinha",L<.5),d.style.transform=`translate(-50%, -50%) scale(${Z})`,d.style.opacity=Et((L-.5)/.4,0,1)})},y=(h,E)=>{let R=c.current,C=R.p,z=performance.now();if(R.alvo=Et(h,0,T()),cancelAnimationFrame(R.anim),E||at()||C===R.alvo){R.p=R.alvo,M();return}let u=g=>{let k=Et((g-z)/_c,0,1);R.p=ea(C,R.alvo,wc(k)),M(),k<1&&(R.anim=requestAnimationFrame(u))};R.anim=requestAnimationFrame(u)},x=(h,E)=>{let R=c.current,C=Math.round(R.alvo),z=R.L[C]?.n??1;if(h<0)return y(C,E);let u=Et(h-1,0,T()),g=h<u+(R.L[u]?.n??1);y(h>C&&h<C+z-1?C:g?u:h,E)};(0,Je.useLayoutEffect)(()=>{let h=p.current,E=c.current,R=()=>{let u=h.clientWidth,g=h.clientHeight,k=f().map(B=>B.firstElementChild.offsetWidth+2*En);if(!u||!k.length)return;let q=parseFloat(getComputedStyle(h).getPropertyValue("--ob-fil-px"))||14;if(k.reduce((B,A)=>B+A-2*En+2*q,0)+(k.length-1)*Rt<=u)return b.current.aoCaber();if(u===E.W&&g===E.H&&k.join()===E.nat.join())return;let w=!E.L.length;Object.assign(E,{W:u,H:g,nat:k,L:yc(k,u,g)}),E.alvo=Et(Math.round(E.alvo),0,T()),w?x(b.current.ativo,!0):y(E.alvo,!0)};R();let C=0,z=new ResizeObserver(()=>{cancelAnimationFrame(C),C=requestAnimationFrame(R)});return z.observe(h),f().forEach(u=>z.observe(u.firstElementChild)),()=>{z.disconnect(),cancelAnimationFrame(C),cancelAnimationFrame(E.anim),clearTimeout(E.roda)}},[e.map(h=>h.value).join(`
`)]);let S=(0,Je.useRef)(t);(0,Je.useLayoutEffect)(()=>{S.current!==t&&(S.current=t,x(v),p.current.contains(document.activeElement)&&f()[v]?.focus({preventScroll:!0}))},[t]),(0,Je.useEffect)(()=>{let h=p.current,E=c.current,R=()=>{let k=Et(Math.floor(E.p),0,T());return(E.L[k]?.[k]?.w??90)+Rt},C=k=>{E.arrastou=!1,!(k.button||r)&&(E.dedo={id:k.pointerId,x:k.clientX,u:k.clientX,t:k.timeStamp,v:0,anda:!1})},z=k=>{let q=E.dedo;if(!q||q.id!==k.pointerId)return;if(!q.anda){if(Math.abs(k.clientX-q.x)<6)return;q.anda=E.arrastou=!0,q.u=k.clientX,cancelAnimationFrame(E.anim);try{h.setPointerCapture(q.id)}catch{}}let w=k.clientX-q.u,B=E.p<0||E.p>T();q.v=ea(q.v,w/Math.max(1,k.timeStamp-q.t),.5),q.u=k.clientX,q.t=k.timeStamp,E.p=Et(E.p-w/R()/(B?3:1),-.7,T()+.7),M()},u=k=>{let q=E.dedo;!q||q.id!==k.pointerId||(E.dedo=null,q.anda&&y(Math.round(E.p-(k.timeStamp-q.t>80?0:q.v*2.2))))},g=k=>{let q=Math.abs(k.deltaX)>Math.abs(k.deltaY)?k.deltaX:k.shiftKey?k.deltaY:0;!q||r||(k.preventDefault(),cancelAnimationFrame(E.anim),E.p=Et(E.p+q/R(),-.3,T()+.3),M(),clearTimeout(E.roda),E.roda=setTimeout(()=>y(Math.round(E.p)),130))};return h.addEventListener("pointerdown",C),h.addEventListener("pointermove",z),h.addEventListener("pointerup",u),h.addEventListener("pointercancel",u),h.addEventListener("wheel",g,{passive:!1}),()=>{h.removeEventListener("pointerdown",C),h.removeEventListener("pointermove",z),h.removeEventListener("pointerup",u),h.removeEventListener("pointercancel",u),h.removeEventListener("wheel",g)}},[r]);let I=(h,E)=>{if(!c.current.arrastou){if(h.detail&&h.currentTarget.hasAttribute("data-bolinha")){let R=Math.round(c.current.alvo),C=c.current.L[R].n;return y(E<R?R-C:R+Math.max(1,C-1))}a(e[E])}},_=h=>{let E=e.filter(g=>!g.disabled),R=E.findIndex(g=>g.value===t),C=E.length;if(!C||r)return;let z={ArrowRight:1,ArrowLeft:-1,...n==="tabs"?{}:{ArrowDown:1,ArrowUp:-1}}[h.key],u=z?E[(R+z+C)%C]:h.key==="Home"?E[0]:h.key==="End"?E[C-1]:null;u&&(h.preventDefault(),u.value===t?x(v):a(u),f()[e.indexOf(u)]?.focus({preventScroll:!0}))},D=n==="tabs",j=v>=0?v:e.findIndex(h=>!h.disabled);return(0,it.jsx)("div",{ref:p,className:["ob-fil",o].filter(Boolean).join(" "),"data-size":i,"data-disabled":r||void 0,role:D?"tablist":"radiogroup","aria-disabled":r||void 0,onKeyDown:_,...l,children:e.map((h,E)=>(0,it.jsx)("button",{type:"button",className:"ob-fil__opt",role:D?"tab":"radio","aria-checked":D?void 0:E===v,"aria-selected":D?E===v:void 0,"aria-controls":D?h.controls:void 0,"aria-label":h.ariaLabel,"data-active":E===v||void 0,disabled:h.disabled||r,tabIndex:E===j?0:-1,onClick:R=>I(R,E),onFocus:R=>R.currentTarget.matches(":focus-visible")&&x(E),children:(0,it.jsxs)("span",{className:"ob-fil__txt",children:[h.icon,(h.label??!h.icon)!==!1&&(0,it.jsx)("span",{className:"ob-fil__nome",children:h.label??String(h.value)}),h.count!=null&&h.count!==""&&(0,it.jsx)("small",{children:h.count}),h.badge]})},String(h.value)))})}function Nn(e){let{options:t,value:a,defaultValue:i,onChange:n,variant:r,fullWidth:o,size:s="md",kind:l="radio",disabled:p=!1,className:c}=e,v=!o&&r!=="tray"&&r!=="underline",b=(Array.isArray(t)?t:[]).filter((_,D,j)=>_&&_.value!=null&&j.findIndex(h=>h&&h.value===_.value)===D),[f,T]=(0,Je.useState)(()=>i??b.find(_=>!_.disabled)?.value),[M,y]=(0,Je.useState)(!1),x=(0,Je.useRef)(null),S=a!==void 0?a:f,I=_=>{_!==S&&(a===void 0&&T(_),n?.(_))};return(0,Je.useLayoutEffect)(()=>{if(!v||M)return;let _=x.current?.previousElementSibling?.querySelector?.(".ui-segc__scroller");if(!_)return;let D=()=>{_.clientWidth&&_.scrollWidth>_.clientWidth+1&&y(!0)};D();let j=new ResizeObserver(D);return j.observe(_),j.observe(_.firstElementChild),()=>j.disconnect()}),v?M?(0,it.jsx)(kc,{options:b,current:S,onPick:_=>!_.disabled&&I(_.value),size:s,kind:l,disabled:p,className:c,"aria-label":e["aria-label"],"aria-labelledby":e["aria-labelledby"],aoCaber:()=>y(!1)}):(0,it.jsxs)(it.Fragment,{children:[(0,it.jsx)(Za,{...e,value:S,onChange:I}),(0,it.jsx)("i",{ref:x,hidden:!0})]}):(0,it.jsx)(Za,{...e})}var $t=O(me(),1),Wt=O(ee(),1);function Cn(e){let{items:t,size:a="md",variant:i="buttons",disabled:n=!1,"aria-label":r,"aria-labelledby":o,className:s}=e,l=e.type==="single",p=(0,$t.useMemo)(()=>{let h=new Set;return(Array.isArray(t)?t:[]).filter(E=>!E||E.value==null||h.has(String(E.value))?!1:(h.add(String(E.value)),!0))},[t]),c=a==="sm"||a==="lg"?a:"md",v=i==="tray"?"tray":"buttons",[b,f]=(0,$t.useState)(()=>Mn(e.defaultValue)),T=e.value!==void 0,M=T?Mn(e.value):b,y=(0,$t.useRef)(null),[x,S]=(0,$t.useState)(null),I=h=>{let E=p.find(z=>z.value===h);if(!E||E.disabled||n)return;let R=M.includes(h),C=l?R?[]:[h]:p.map(z=>z.value).filter(z=>z===h?!R:M.includes(z));T||f(C),e.type==="single"?e.onChange?.(C[0]??null):e.onChange?.(C)},_=p.filter(h=>!h.disabled&&!n),D=_.find(h=>h.value===x)?.value??_.find(h=>M.includes(h.value))?.value??_[0]?.value,j=h=>{if(!_.length||h.altKey||h.ctrlKey||h.metaKey)return;let E=Array.from(y.current?.querySelectorAll(":scope > .ui-tglc__item:not(:disabled)")??[]),R=E.indexOf(document.activeElement);if(R<0)return;let C=y.current?getComputedStyle(y.current).direction==="rtl":!1,z=C?"ArrowLeft":"ArrowRight",u=C?"ArrowRight":"ArrowLeft",g=-1;h.key===z||h.key==="ArrowDown"?g=(R+1)%E.length:h.key===u||h.key==="ArrowUp"?g=(R-1+E.length)%E.length:h.key==="Home"?g=0:h.key==="End"&&(g=E.length-1),!(g<0)&&(h.preventDefault(),E[g].focus())};return(0,Wt.jsxs)("div",{ref:y,role:"group","aria-label":r,"aria-labelledby":o,"aria-disabled":n||void 0,className:["ui-tglc",s].filter(Boolean).join(" "),"data-size":c,"data-variant":v,"data-disabled":n||void 0,onKeyDown:j,children:[(0,Wt.jsx)("style",{href:"ui-toggle-group-clean",precedence:"default",children:Ec}),p.map(h=>{let E=M.includes(h.value),R=h.label??(h.icon?null:String(h.value)),C=R==null;return(0,Wt.jsxs)("button",{type:"button",className:"ui-tglc__item","aria-pressed":E,"aria-label":h.ariaLabel,title:C?h.ariaLabel:void 0,"data-icon-only":C||void 0,disabled:h.disabled||n,tabIndex:h.value===D?0:-1,onFocus:()=>S(h.value),onClick:()=>I(h.value),children:[h.icon!=null&&(0,Wt.jsx)("span",{className:"ui-tglc__icon","aria-hidden":"true",children:h.icon}),R!=null&&(0,Wt.jsx)("span",{className:"ui-tglc__label",dir:"auto",children:R})]},String(h.value))})]})}function Mn(e){return Array.isArray(e)?e.filter(t=>t!=null):e==null?[]:[e]}var Ec=`
/* Colors as variables \u2013 override them on .ui-tglc (see Theming in the docs) */
.ui-tglc {
  --ui-tglc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tglc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-tglc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-tglc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-tglc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-tglc-fill: rgba(0, 0, 0, 0.06);
  --ui-tglc-track: var(--aui-subtle, rgba(0, 0, 0, 0.04));
  --ui-tglc-card: var(--aui-surface, #ffffff);
  --ui-tglc-card-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-tglc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tglc-ease: cubic-bezier(0.25, 0.9, 0.3, 1);
  /* Size: md \u2013 28px chips, 4px 10px */
  --ui-tglc-h: 28px;
  --ui-tglc-px: 10px;
  --ui-tglc-fs: 13px;
  --ui-tglc-lh: 20px;
  --ui-tglc-icon-size: 16px;
  --ui-tglc-gap: 8px;
  --ui-tglc-pad: 2px;
  --ui-tglc-r: var(--aui-radius, 6px);

  box-sizing: border-box;
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--ui-tglc-gap);
  max-width: 100%;
  min-width: 0;
  vertical-align: middle;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--ui-tglc-fs);
  font-weight: 500;
  line-height: var(--ui-tglc-lh);
  color: var(--ui-tglc-text);
  -webkit-font-smoothing: antialiased;
}
.ui-tglc[data-size="sm"] { --ui-tglc-h: 24px; --ui-tglc-px: 8px; --ui-tglc-fs: 12px; --ui-tglc-lh: 16px; --ui-tglc-icon-size: 14px; --ui-tglc-gap: 6px; }
.ui-tglc[data-size="lg"] { --ui-tglc-h: 32px; --ui-tglc-px: 12px; }
.ui-tglc[data-disabled] { opacity: 0.5; }
.ui-tglc *, .ui-tglc *::before, .ui-tglc *::after { box-sizing: border-box; }
/* Nothing to show \u2013 no empty track */
.ui-tglc:not(:has(> .ui-tglc__item)) { display: none; }

/* An item: the fill is its own layer, so it can grow in from the middle */
.ui-tglc__item {
  position: relative;
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  gap: 6px;
  max-width: 100%;
  min-width: var(--ui-tglc-h);
  height: var(--ui-tglc-h);
  margin: 0;
  padding: 0 var(--ui-tglc-px);
  border: 0;
  border-radius: var(--ui-tglc-r);
  background: transparent;
  color: inherit;
  font: inherit;
  white-space: nowrap;
  cursor: pointer;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: color 90ms ease, background-color 90ms ease, transform 160ms var(--ui-tglc-ease);
}
.ui-tglc__item::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--ui-tglc-fill);
  opacity: 0;
  transform: scale(0.88);
  pointer-events: none;
  transition: opacity 120ms ease, transform 200ms var(--ui-tglc-ease);
}
.ui-tglc__item[aria-pressed="true"] { color: var(--ui-tglc-ink); }
.ui-tglc__item[aria-pressed="true"]::before { opacity: 1; transform: none; }
.ui-tglc__item[data-icon-only] { padding: 0; width: var(--ui-tglc-h); }
.ui-tglc__item:active:not(:disabled) { transform: scale(0.96); }
.ui-tglc__item:disabled { opacity: 0.4; cursor: not-allowed; }
.ui-tglc[data-disabled] .ui-tglc__item:disabled { opacity: 1; }
.ui-tglc__item:focus-visible { outline: 2px solid var(--ui-tglc-focus); outline-offset: 2px; }
@media (hover: hover) {
  .ui-tglc__item:not([aria-pressed="true"]):not(:disabled):hover { background-color: var(--ui-tglc-wash); color: var(--ui-tglc-ink); }
}

.ui-tglc__icon, .ui-tglc__label { position: relative; z-index: 1; }
.ui-tglc__icon { display: grid; flex: none; place-items: center; width: var(--ui-tglc-icon-size); height: var(--ui-tglc-icon-size); overflow: hidden; color: var(--ui-tglc-icon); transition: color 90ms ease; }
.ui-tglc__icon svg, .ui-tglc__icon img { display: block; width: 100%; height: 100%; object-fit: contain; }
.ui-tglc__item[aria-pressed="true"] .ui-tglc__icon { color: var(--ui-tglc-ink); }
@media (hover: hover) {
  .ui-tglc__item:not(:disabled):hover .ui-tglc__icon { color: var(--ui-tglc-ink); }
}
/* Long labels end in \u2026 instead of pushing the row wider than its container */
.ui-tglc__label { min-width: 0; overflow: hidden; text-overflow: ellipsis; }

/* Buttons (default): separate chips with a hairline; many of them wrap onto the next line */
.ui-tglc[data-variant="buttons"] .ui-tglc__item { box-shadow: inset 0 0 0 0.5px var(--ui-tglc-line); }

/* Tray: a compact light-gray track; pressed items are raised in white */
.ui-tglc[data-variant="tray"] {
  flex-wrap: nowrap;
  gap: 0;
  padding: var(--ui-tglc-pad);
  overflow-x: auto;
  border-radius: calc(var(--ui-tglc-r) + var(--ui-tglc-pad));
  background: var(--ui-tglc-track);
  scrollbar-width: none;
}
.ui-tglc[data-variant="tray"]::-webkit-scrollbar { display: none; }
.ui-tglc[data-variant="tray"] .ui-tglc__item { --ui-tglc-h-in: calc(var(--ui-tglc-h) - var(--ui-tglc-pad) * 2); height: var(--ui-tglc-h-in); min-width: var(--ui-tglc-h-in); }
.ui-tglc[data-variant="tray"] .ui-tglc__item[data-icon-only] { width: var(--ui-tglc-h-in); }
.ui-tglc[data-variant="tray"] .ui-tglc__item::before { background: var(--ui-tglc-card); box-shadow: var(--ui-tglc-card-shadow); }
.ui-tglc[data-variant="tray"] .ui-tglc__item:focus-visible { outline-offset: -2px; }
@media (hover: hover) {
  .ui-tglc[data-variant="tray"] .ui-tglc__item:not([aria-pressed="true"]):not(:disabled):hover { background-color: transparent; }
}

/* Touch screens: every item at least 36px tall */
@media (pointer: coarse) {
  .ui-tglc[data-size] { --ui-tglc-h: 36px; }
  .ui-tglc[data-size="lg"] { --ui-tglc-h: 40px; }
  .ui-tglc[data-variant="tray"][data-size] { --ui-tglc-h: 40px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-tglc__item, .ui-tglc__item::before, .ui-tglc__icon { transition: none; }
  .ui-tglc__item:active:not(:disabled) { transform: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tglc {
  --ui-tglc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tglc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-tglc-icon: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-tglc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-tglc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-tglc-fill: rgba(255, 255, 255, 0.08);
  --ui-tglc-track: var(--aui-subtle, rgba(255, 255, 255, 0.05));
  --ui-tglc-card: var(--aui-surface, #2c2c2f);
  --ui-tglc-card-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-tglc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;var sa="http://www.w3.org/2000/svg",ri=(e,t,a,i)=>n=>{if(n<=0)return 0;if(n>=1)return 1;let r=0,o=1,s=n;for(let l=0;l<22;l++)s=(r+o)/2,3*(1-s)**2*s*e+3*(1-s)*s*s*a+s**3<n?r=s:o=s;return 3*(1-s)**2*s*t+3*(1-s)*s*s*i+s**3},Nc=[ri(.4,.1,.2,1),.7],Mc=[ri(.5,0,.2,1),.7],Cc=[ri(.4,0,.5,1),.55],Tn=[Nc,Mc,Cc],Na={repouso:{comp:.18,giro:.1},espera:{comp:.27,giro:1/.6}},Tc=.5,ni={menor:90,maior:170,passo:1.1},Lc=.15,Sc=.45,Ac=0,Ln=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Rc=e=>(1-(1-Math.min(1,e))**3)/3;function Ma(e,t,{direto:a=!1,prende:i=!1,chapado:n=!1,ritmo:r=[1,1,1]}={}){let o=[],s=e.map(u=>{let g=document.createElementNS(sa,"svg"),k=document.createElementNS(sa,t().raio?"circle":"line");if(g.setAttribute("class","ob-traco"),g.setAttribute("aria-hidden","true"),g.setAttribute("focusable","false"),!n){let q=document.createElementNS(sa,"linearGradient"),w="ob-luz-"+ ++Ac,B=!!t().raio;q.id=w,q.setAttribute("gradientUnits","userSpaceOnUse"),B||q.setAttribute("spreadMethod","repeat");for(let N=0;N<=12;N++){let H=N/12,K=B?(2*H-1)**2:Math.cos(Math.PI*H)**2,F=document.createElementNS(sa,"stop");F.setAttribute("offset",H.toFixed(4)),F.setAttribute("stop-color","currentColor"),F.falta=(1-Tc)*(1-K),q.append(F)}let A=document.createElementNS(sa,"defs");A.append(q),g.append(A),k.style.stroke=`url(#${w})`,o.push(q)}return g.append(k),u.append(g),k}),l=0,p=0,c=0,v=null,b="",f=0,T=0,M=0,y=0,x=0,S=0,I=-1,_=0,D=()=>!n&&(!!Na[b]&&!Ln()||_>0),j=()=>!n&&(_>0||S!==(D()?1:0)),h=()=>{let u=t();S!==I&&(I=S,o.forEach(g=>[...g.children].forEach(k=>k.setAttribute("stop-opacity",(1-S*k.falta).toFixed(3))))),s.forEach((g,k)=>{let q=Math.max(0,Math.min(1,p*s.length-k));if(g.style.visibility=q<.004?"hidden":"visible",g.setAttribute("stroke-width",u.grosso),u.raio){let w=u.centro,B=2*Math.PI*u.raio;if(g.setAttribute("cx",w),g.setAttribute("cy",w),g.setAttribute("r",u.raio),g.setAttribute("transform",`rotate(${(l%1*360-90).toFixed(2)} ${w} ${w})`),o[k]){let A=u.raio*Math.SQRT1_2;o[k].setAttribute("x1",w-A),o[k].setAttribute("y1",w+A),o[k].setAttribute("x2",w+A),o[k].setAttribute("y2",w-A),o[k].setAttribute("gradientTransform",`rotate(${(90-l%1*360).toFixed(2)} ${w} ${w})`)}q>.9995?g.removeAttribute("stroke-dasharray"):g.setAttribute("stroke-dasharray",(q*B).toFixed(2)+" "+B.toFixed(2))}else{if(o[k]){let A=u.comprimento+4,N=Math.max(ni.menor,Math.min(ni.maior,A*s.length/2));o[k].setAttribute("x1",0),o[k].setAttribute("x2",N),o[k].setAttribute("y1",0),o[k].setAttribute("y2",0),o[k].setAttribute("gradientTransform",`translate(${(x*N-k*A).toFixed(2)} 0)`)}let w=u.borda,B=u.fim??w;g.setAttribute("y1",u.alto/2),g.setAttribute("y2",u.alto/2),g.setAttribute("x1",w),g.setAttribute("x2",(w+Math.max(.01,(u.comprimento-B-w)*q+(u.fim?(B-w)*(1-q):0))).toFixed(2))}})},E=u=>{let{de:g,para:k,curva:q,dura:w}=v,B=u/w,A=q(B);if(p=g.comp+(k.comp-g.comp)*A,k.giro){let N=g.comp?Math.min(1,u/.3):1;c=g.giro+(k.giro-g.giro)*N}else{let N=g.giro*w;l=g.ini+N*Rc(B)+(k.ini-g.ini-N/3)*A,c=B>=1?0:g.giro*(1-Math.min(1,B))**2}},R=()=>{f||(M=0,f=requestAnimationFrame(z))},C=()=>{if(clearTimeout(T),v){let u=v.para;p=u.comp,l=u.giro?0:u.ini,c=0}l%=1,v=null,h(),j()&&R()},z=u=>{f=0,y++;let g=M?Math.min(.1,(u-M)/1e3):0;if(M=u,v&&(v.s+=g,E(v.s),v.s>=Math.max(v.dura,.3))){let k=v.para;if(!k.giro)return C();v=null,c=k.giro}c&&(!v||v.para.giro)&&(l+=c*g),j()&&(_=Math.max(0,_-g),x=(x+ni.passo*g)%1,S=D()?Math.min(1,S+g/Lc):Math.max(0,S-g/Sc)),h(),(v||c||j())&&(f=requestAnimationFrame(z))};return{desenha:h,vai(u){if(u===b)return;b=u;let g=u==="cheio"?1:u==="nada"?0:Na[u]?.comp??Math.max(0,Math.min(1,u)),k=g<p?2:Na[u]?0:1,q=Tn[k][0],w=Tn[k][1]*r[k],B=l+c*w/3,A={comp:g,giro:Na[u]?.giro??0,ini:u==="nada"||i?B:Math.ceil(B-1e-6)};if(v={de:{ini:l,comp:p,giro:c},para:A,curva:q,dura:w,s:0},Ln()||document.hidden)return _=0,S=D()?1:0,C();if(_=a?.35:w,a)return C();R();let N=y;clearTimeout(T),T=setTimeout(()=>{y===N&&(_=0,S=D()?1:0,C())},600)},fim(){cancelAnimationFrame(f),clearTimeout(T),s.forEach(u=>u.parentNode.remove())}}}var Ht=null,We=null,An=0,ui=0,oi=null,si=e=>(e??"").replace(/\s+/g," ").trim(),zc=e=>[e,...e.querySelectorAll("*")].some(t=>t.scrollWidth>t.clientWidth+1&&t.clientWidth>0&&getComputedStyle(t).overflowX!=="visible"),Pc=(e,t)=>si(e.textContent).includes(si(t))&&!zc(e);function Sn(e){let t=e.getAttribute("title");e.removeAttribute("title"),e.dataset.dica=t,t&&!e.hasAttribute("aria-label")&&!e.hasAttribute("aria-labelledby")&&!si(e.textContent)&&e.setAttribute("aria-label",t)}function Rn(e){let t=e.getBoundingClientRect(),a=We.offsetWidth,i=We.offsetHeight,n=10,r=8,o=t.top-n-i>=r;We.dataset.side=o?"top":"bottom",We.style.top=Math.round(o?t.top-n-i:t.bottom+n)+"px",We.style.left=Math.round(Math.min(Math.max(r,t.left+t.width/2-a/2),document.documentElement.clientWidth-r-a))+"px"}function Ic(){let e=Ht,t=e?.dataset.dica;!t||!e.isConnected||Pc(e,t)||e.getAttribute("aria-expanded")==="true"||(We=document.createElement("span"),We.className="ui-tipc ob-nota",We.setAttribute("popover","manual"),We.setAttribute("aria-hidden","true"),Date.now()<ui&&(We.dataset.instant=""),We.textContent=t,(e.closest(".ob")??document.body).appendChild(We),We.showPopover?.(),Rn(e))}function Ca(){clearTimeout(An),We&&(We.remove(),We=null,ui=Date.now()+300)}function ci(){Ca(),oi?.disconnect(),Ht=null}function Hc(e){Ht&&!(Ht.isConnected&&Ht.contains(e.target))&&ci();let t=e.target.closest?.("[title], [data-dica]");if(!(!t||t===Ht||!t.closest(".ob"))){Ht&&ci();for(let a=t;a&&a.nodeType===1;a=a.parentElement)a.hasAttribute("title")&&Sn(a);e.pointerType==="touch"||t.closest(".ob-dica")||(Ht=t,oi=new MutationObserver(()=>{t.hasAttribute("title")&&(Sn(t),We&&(We.textContent=t.dataset.dica,Rn(t)))}),oi.observe(t,{attributes:!0,attributeFilter:["title"]}),An=setTimeout(Ic,Date.now()<ui?0:500))}}typeof document=="object"&&typeof document.addEventListener=="function"&&typeof MutationObserver=="function"&&!globalThis.__obDica&&(globalThis.__obDica=!0,document.addEventListener("pointerover",Hc,!0),document.documentElement?.addEventListener("pointerleave",ci),document.addEventListener("pointerdown",Ca,!0),document.addEventListener("scroll",Ca,!0),document.addEventListener("keydown",Ca,!0));var li="data-ponteiro",Dc=["Shift","Control","Alt","Meta","CapsLock"];if(typeof document<"u"){let e=document.documentElement;e.setAttribute(li,""),addEventListener("pointerdown",()=>e.setAttribute(li,""),!0),addEventListener("keydown",t=>{!Dc.includes(t.key)&&!t.metaKey&&!t.ctrlKey&&e.removeAttribute(li)},!0)}var m=O(ee(),1),ca={search:()=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("circle",{cx:"11",cy:"11",r:"6.5"}),(0,m.jsx)("path",{d:"m20 20-4.2-4.2"})]}),key:()=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("circle",{cx:"8",cy:"15.5",r:"4"}),(0,m.jsx)("path",{d:"M11 12.5 20 3.5M16 7.5l3 3M13.5 10l2 2"})]}),lock:()=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("rect",{x:"5",y:"11",width:"14",height:"10",rx:"2.5"}),(0,m.jsx)("path",{d:"M8 11V8a4 4 0 0 1 8 0v3"})]}),card:()=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2.5"}),(0,m.jsx)("path",{d:"M3 10h18M7 15h4"})]}),note:()=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("path",{d:"M7 3h8l4 4v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"}),(0,m.jsx)("path",{d:"M9 11h6M9 15h4"})]}),identity:()=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2.5"}),(0,m.jsx)("circle",{cx:"9",cy:"11",r:"2"}),(0,m.jsx)("path",{d:"M6 16a3 3 0 0 1 6 0M15 10h3M15 14h3"})]}),person:()=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("circle",{cx:"12",cy:"8",r:"3.5"}),(0,m.jsx)("path",{d:"M5 20a7 7 0 0 1 14 0"})]}),passkey:()=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("circle",{cx:"9",cy:"8",r:"3.5"}),(0,m.jsx)("path",{d:"M2.5 20a6.5 6.5 0 0 1 10-5.4"}),(0,m.jsx)("circle",{cx:"18",cy:"13",r:"2.5"}),(0,m.jsx)("path",{d:"M18 15.5V21l1.5-1.5"})]}),terminal:()=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2.5"}),(0,m.jsx)("path",{d:"m7 10 3 2.5L7 15M12.5 15H17"})]}),copy:()=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("rect",{x:"8",y:"8",width:"12",height:"12",rx:"2.5"}),(0,m.jsx)("path",{d:"M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"})]}),eye:()=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}),(0,m.jsx)("circle",{cx:"12",cy:"12",r:"3"})]}),"eye-off":()=>(0,m.jsx)(m.Fragment,{children:(0,m.jsx)("path",{d:"M4 4l16 16M10 5.7a9.4 9.4 0 0 1 2-.2c6 0 9.500 6.500 9.500 6.500a15.800 15.800 0 0 1-2.700 3.400M6.400 7.500A15.600 15.600 0 0 0 2.500 12S6 18.500 12 18.500a9.300 9.300 0 0 0 3.600-.700"})}),refresh:()=>(0,m.jsx)(m.Fragment,{children:(0,m.jsx)("path",{d:"M20 11a8 8 0 0 0-14.500-3.500L4 9M4 4v5h5M4 13a8 8 0 0 0 14.500 3.500L20 15M20 20v-5h-5"})}),star:()=>(0,m.jsx)(m.Fragment,{children:(0,m.jsx)("path",{d:"m12 3.500 2.600 5.300 5.900.900-4.300 4.100 1 5.800L12 16.900l-5.200 2.700 1-5.800L3.500 9.700l5.900-.900z"})}),shield:()=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("path",{d:"M12 3 5 6v5.500c0 4.300 2.900 7.900 7 9.500 4.100-1.600 7-5.200 7-9.500V6z"}),(0,m.jsx)("path",{d:"m9 12 2.200 2.200L15 10.500"})]}),plus:()=>(0,m.jsx)(m.Fragment,{children:(0,m.jsx)("path",{d:"M12 5v14M5 12h14"})}),"chevron-down":()=>(0,m.jsx)(m.Fragment,{children:(0,m.jsx)("path",{d:"m6 9 6 6 6-6"})}),back:()=>(0,m.jsx)(m.Fragment,{children:(0,m.jsx)("path",{d:"m15 6-6 6 6 6"})}),settings:()=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("circle",{cx:"12",cy:"12",r:"3"}),(0,m.jsx)("path",{d:"M12 2.5v3M12 18.5v3M21.5 12h-3M5.5 12h-3M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1M18.7 18.7l-2.1-2.1M7.4 7.4 5.3 5.3"})]}),vault:()=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2.5"}),(0,m.jsx)("circle",{cx:"12",cy:"12",r:"3"}),(0,m.jsx)("path",{d:"M12 9V7.500M12 16.500V15"})]}),open:()=>(0,m.jsx)(m.Fragment,{children:(0,m.jsx)("path",{d:"M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"})}),alert:()=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("path",{d:"M12 4 2.500 20h19z"}),(0,m.jsx)("path",{d:"M12 10v4.500M12 17.500v.100"})]}),check:()=>(0,m.jsx)(m.Fragment,{children:(0,m.jsx)("path",{d:"m5 12.500 4.500 4.500L19 7.500"})}),x:()=>(0,m.jsx)(m.Fragment,{children:(0,m.jsx)("path",{d:"M6 6l12 12M18 6 6 18"})}),minus:()=>(0,m.jsx)(m.Fragment,{children:(0,m.jsx)("path",{d:"M5 12h14"})}),square:()=>(0,m.jsx)(m.Fragment,{children:(0,m.jsx)("rect",{x:"5",y:"5",width:"14",height:"14",rx:"1.500"})}),fingerprint:()=>(0,m.jsx)(m.Fragment,{children:(0,m.jsx)("path",{d:"M7 4.800A9 9 0 0 1 21 12v2M3.600 9A9 9 0 0 0 3 12v3M8 19a8 8 0 0 1-.500-3v-4a4.500 4.500 0 0 1 9 0v2a12 12 0 0 1-1 5M12 12v3a10 10 0 0 0 .800 4"})}),face:()=>(0,m.jsx)(m.Fragment,{children:(0,m.jsx)("path",{d:"M3.5 8V6.5a3 3 0 0 1 3-3H8M16 3.5h1.5a3 3 0 0 1 3 3V8M20.5 16v1.5a3 3 0 0 1-3 3H16M8 20.5H6.5a3 3 0 0 1-3-3V16M8 8.8v1.5M16 8.8v1.5M12.4 9v3.4a.8.8 0 0 1-.8.8h-.3M8.7 15.8a4.7 4.7 0 0 0 6.6 0"})}),share:()=>(0,m.jsx)(m.Fragment,{children:(0,m.jsx)("path",{d:"M12 15V3.500M8 7l4-3.500L16 7M5 12v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"})}),edit:()=>(0,m.jsx)(m.Fragment,{children:(0,m.jsx)("path",{d:"M4 20h4L19 9l-4-4L4 16zM13.500 6.500l4 4"})}),all:()=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("rect",{x:"3",y:"3",width:"7.500",height:"7.500",rx:"2"}),(0,m.jsx)("rect",{x:"13.500",y:"3",width:"7.500",height:"7.500",rx:"2"}),(0,m.jsx)("rect",{x:"3",y:"13.500",width:"7.500",height:"7.500",rx:"2"}),(0,m.jsx)("rect",{x:"13.500",y:"13.500",width:"7.500",height:"7.500",rx:"2"})]}),wand:()=>(0,m.jsx)(m.Fragment,{children:(0,m.jsx)("path",{d:"M4 20 15 9M13 7l4 4M17.500 3v3M16 4.500h3M20 10v2M19 11h2"})}),archive:()=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("rect",{x:"3",y:"4",width:"18",height:"5",rx:"1.500"}),(0,m.jsx)("path",{d:"M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4"})]}),trash:()=>(0,m.jsx)(m.Fragment,{children:(0,m.jsx)("path",{d:"M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M10 11v6M14 11v6"})}),tag:()=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("path",{d:"M3 12V5a2 2 0 0 1 2-2h7l9 9-9 9z"}),(0,m.jsx)("circle",{cx:"8",cy:"8",r:"1.500"})]}),people:()=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("circle",{cx:"9",cy:"8",r:"3.500"}),(0,m.jsx)("path",{d:"M2.500 20a6.500 6.500 0 0 1 13 0M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.500a6.500 6.500 0 0 1 3.500 5.500"})]}),history:()=>(0,m.jsx)(m.Fragment,{children:(0,m.jsx)("path",{d:"M3.500 12a8.500 8.500 0 1 0 2.700-6.200L3.500 8M3.500 3.500V8H8M12 7.500V12l3 2"})}),link:()=>(0,m.jsx)(m.Fragment,{children:(0,m.jsx)("path",{d:"M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"})}),globe:()=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("circle",{cx:"12",cy:"12",r:"9"}),(0,m.jsx)("path",{d:"M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"})]}),download:()=>(0,m.jsx)(m.Fragment,{children:(0,m.jsx)("path",{d:"M12 3.500V15M8 11.500l4 3.500 4-3.500M5 20h14"})}),device:()=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("rect",{x:"3",y:"4",width:"18",height:"12",rx:"2"}),(0,m.jsx)("path",{d:"M8 20h8M12 16v4"})]}),bolt:()=>(0,m.jsx)(m.Fragment,{children:(0,m.jsx)("path",{d:"M13 3 5 13.500h6L10 21l8-10.500h-6z"})}),ship:()=>(0,m.jsx)(m.Fragment,{children:(0,m.jsx)("path",{d:"M12 3.600 18.600 20 12 16.600 5.400 20z",fill:"currentColor"})}),snake:()=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("path",{d:"M4 19.500h11.500a3.750 3.750 0 0 0 0-7.500h-7a3.750 3.750 0 0 1 0-7.500H16"}),(0,m.jsx)("circle",{cx:"19",cy:"4.500",r:"1.800",fill:"currentColor"})]}),volume:()=>(0,m.jsx)(m.Fragment,{children:(0,m.jsx)("path",{d:"M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9.200a4 4 0 0 1 0 5.600M18 6.700a7.500 7.500 0 0 1 0 10.600"})}),"volume-off":()=>(0,m.jsx)(m.Fragment,{children:(0,m.jsx)("path",{d:"M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"})}),more:()=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("circle",{cx:"5",cy:"12",r:"1.200"}),(0,m.jsx)("circle",{cx:"12",cy:"12",r:"1.200"}),(0,m.jsx)("circle",{cx:"19",cy:"12",r:"1.200"})]}),clip:()=>(0,m.jsx)(m.Fragment,{children:(0,m.jsx)("path",{d:"M20 11.500 12.500 19a5 5 0 0 1-7-7L13 4.500a3.500 3.500 0 0 1 5 5L10.500 17a2 2 0 0 1-3-3L14 7.500"})}),fill:()=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("rect",{x:"2",y:"5.5",width:"20",height:"13",rx:"4"}),(0,m.jsx)("circle",{cx:"7.500",cy:"12",r:"1.300",fill:"currentColor",stroke:"none"}),(0,m.jsx)("circle",{cx:"11.700",cy:"12",r:"1.300",fill:"currentColor",stroke:"none"}),(0,m.jsx)("path",{d:"M16.500 9.500v5"})]}),scan:()=>(0,m.jsx)(m.Fragment,{children:(0,m.jsx)("path",{d:"M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M4 12h16"})}),"arrow-right":()=>(0,m.jsx)(m.Fragment,{children:(0,m.jsx)("path",{d:"M5 12h14M13 6l6 6-6 6"})}),sun:()=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("circle",{cx:"12",cy:"12",r:"4"}),(0,m.jsx)("path",{d:"M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M18.400 5.600 17 7M7 17l-1.400 1.400"})]}),moon:()=>(0,m.jsx)(m.Fragment,{children:(0,m.jsx)("path",{d:"M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z"})})},zn={search:[.25,.25],key:[0,-.5],lock:[0,.5],person:[0,.25],passkey:[-.5,.75],check:[0,.24],fingerprint:[0,-.86],share:[0,-.23],edit:[-.51,.5],wand:[.5,-.49],trash:[-.07,.5],people:[0,.25],download:[.04,-.25],bolt:[-.5,0],clip:[.25,-.27],moon:[-.34,.34]};var Hn=O(me(),1),ie=O(ee(),1);function ot({name:e,size:t=16,...a}){let i=ca[e];if(!i)return null;let[n,r]=zn[e]??[0,0];return(0,ie.jsx)("svg",{width:t,height:t,viewBox:`${n} ${r} 24 24`,fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",...a,children:i()},e)}var Dn=Object.keys(ca),ua=(e,t)=>e==="blipen"?(0,ie.jsx)(di,{size:t??14}):typeof e=="string"?(0,ie.jsx)(ot,{name:e,size:t}):e,Bc=e=>{e.preventDefault(),e.stopPropagation()};function Bn({icon:e,iconRight:t,loading:a,onClick:i,...n}){let r=a?{"data-loading":!0,"aria-busy":!0,"aria-disabled":!0}:null;return(0,ie.jsx)(Hi,{icon:a&&e?(0,ie.jsx)(fi,{size:18}):ua(e),iconRight:ua(t),onClick:a?Bc:i,...n,...r})}function Fn({icon:e,...t}){return(0,ie.jsx)(Qi,{icon:ua(e),...t})}function On({children:e,...t}){let a=(0,we.isValidElement)(e)?e:Hn.Children.toArray(e)[0]??e,i=(0,we.isValidElement)(a)&&typeof a.type!="string";return(0,ie.jsx)(fn,{...t,children:i?(0,ie.jsx)("span",{className:"ob-dica",children:a}):a})}function Wn({icon:e,...t}){return(0,ie.jsx)(Wa,{icon:ua(e,12),...t})}function $n({icon:e,...t}){return(0,ie.jsx)(Yi,{icon:e===void 0?void 0:ua(e,20),...t})}var Fc=260,Pn=e=>e!=null&&typeof e!="boolean"&&e!=="";function qt(e){return function(a){let{error:i,hint:n,className:r}=a,o=Pn(i),s=(0,we.useRef)(null),[l,p]=(0,we.useState)(o),[c,v]=(0,we.useState)(!1);return o&&(s.current=i),l!==o&&(p(o),v(l&&!o&&!i&&!Pn(n))),(0,we.useEffect)(()=>{if(!c)return;let b=setTimeout(()=>v(!1),Fc);return()=>clearTimeout(b)},[c]),(0,ie.jsx)(e,{...a,error:c?s.current:i,className:[r,c&&"ob-fechando"].filter(Boolean).join(" ")||void 0})}}var Oc=qt(pn),qn=qt(dn),Vn=qt(kn),jn=qt(an),Un=qt(ln),Kn=qt(Zi),Gn=qt(Di);function Xn({prefixIcon:e,suffixIcon:t,prefix:a,suffix:i,...n}){return(0,ie.jsx)(Oc,{prefix:e?(0,ie.jsx)(ot,{name:e}):a,suffix:t?(0,ie.jsx)(ot,{name:t}):i,...n})}function Yn(e){let t=(0,we.useRef)(null),a=e.type==="single"&&e.variant==="tray";return(0,we.useLayoutEffect)(()=>{let i=t.current?.querySelector(".ui-tglc");if(!a||!i)return;let n=document.createElement("span");n.className="ob-peca",n.setAttribute("aria-hidden","true");let r=null,o=()=>{let p=i.querySelector('.ui-tglc__item[aria-pressed="true"]');if(!p){n.dataset.fora="",r=null;return}let c=p.offsetLeft,v=i.clientWidth-c-p.offsetWidth;n.dataset.lado=r===null?"":c>r?"direita":c<r?"esquerda":n.dataset.lado,n.style.left=c+"px",n.style.right=v+"px",delete n.dataset.fora,r=c};i.dataset.desliza="",i.append(n),o();let s=new MutationObserver(o),l=new ResizeObserver(o);return s.observe(i,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["aria-pressed"]}),l.observe(i),()=>{s.disconnect(),l.disconnect(),n.remove(),delete i.dataset.desliza}},[a]),(0,ie.jsx)("span",{ref:t,style:{display:"contents"},children:(0,ie.jsx)(Cn,{...e})})}function di({size:e=16,...t}){return(0,ie.jsxs)("svg",{viewBox:"8 6 31.5 36",width:e*31.5/36,height:e,fill:"currentColor",role:"img","aria-label":"Blipen",style:{display:"block",flex:"none"},...t,children:[(0,ie.jsx)("rect",{x:"8",y:"6",width:"12",height:"36",rx:"3"}),(0,ie.jsx)("path",{d:"M25 6h5a8 8 0 0 1 0 16h-5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z",opacity:".42"}),(0,ie.jsx)("path",{d:"M25 25h6a8.5 8.5 0 0 1 0 17h-6a2 2 0 0 1-2-2V27a2 2 0 0 1 2-2z"})]})}function Zn({initial:e,icon:t,src:a,size:i="md"}){let n=i==="lg"?30:i==="sm"?18:22,r="ob-tile ob-tile--mark"+(i!=="md"?" ob-tile--"+i:"");return(0,ie.jsx)("span",{className:r,"aria-hidden":"true",children:a?(0,ie.jsx)("img",{src:a,alt:"",width:n,height:n}):t?(0,ie.jsx)(ot,{name:t,size:n}):e})}function Jn(e,t,a){let i=(0,we.useRef)(null);(0,we.useLayoutEffect)(()=>{let n=i.current=a(e.current),r=new ResizeObserver(()=>n.desenha());return r.observe(e.current),()=>{r.disconnect(),n.fim(),i.current=null}},[]),(0,we.useLayoutEffect)(()=>{i.current?.vai(t)},[t])}function pi({destino:e,size:t,raio:a,grosso:i,classe:n="",prende:r,chapado:o,ritmo:s}){let l=(0,we.useRef)(null);return Jn(l,e,p=>Ma([p],()=>({raio:a,grosso:i,centro:t/2}),{prende:r,chapado:o,ritmo:s})),(0,ie.jsx)("span",{ref:l,className:"ob-anel "+n,"aria-hidden":"true",style:{"--anel":t+"px"}})}function fi({size:e=18,label:t,className:a,...i}){return(0,ie.jsx)("span",{...i,className:["ob-giro",a].filter(Boolean).join(" "),...t?{role:"status","aria-label":t}:{"aria-hidden":!0},children:(0,ie.jsx)(pi,{destino:"espera",size:e,raio:e*.36,grosso:Math.max(2,e*.11)},e)})}var Qn=e=>({comprimento:e.clientWidth,alto:e.clientHeight,grosso:4,borda:e.clientHeight/2});function er({value:e,max:t=100,label:a,valueText:i,showValue:n=!0,hint:r,className:o,"aria-label":s,...l}){dt();let p=(0,we.useRef)(null),c=(0,we.useId)(),v=Number(t)>0?Number(t):100,b=e==null||e===""||Number.isNaN(Number(e)),f=b?0:Math.max(0,Math.min(1,Number(e)/v)),T=i??lt(f,{style:"percent",maximumFractionDigits:0});return Jn(p,b?"nada":f,M=>Ma([M],()=>Qn(M))),(0,ie.jsxs)("div",{...l,className:["ob-barra",o].filter(Boolean).join(" "),"data-espera":b||void 0,children:[a!=null&&(0,ie.jsxs)("div",{className:"ob-barra__topo",children:[(0,ie.jsx)("span",{id:c,children:a}),n&&!b&&(0,ie.jsx)("span",{className:"ob-barra__valor","aria-hidden":"true",children:T})]}),(0,ie.jsx)("div",{ref:p,className:"ob-barra__trilho",role:"progressbar","aria-label":a==null?s:void 0,"aria-labelledby":a!=null?c:void 0,"aria-valuemin":0,"aria-valuemax":v,"aria-valuenow":b?void 0:Math.max(0,Math.min(v,Number(e))),"aria-valuetext":b?void 0:String(T),"aria-describedby":r!=null?c+"-dica":void 0}),r!=null&&(0,ie.jsx)("p",{id:c+"-dica",className:"ob-barra__dica",children:r})]})}function tr(e){let t=(0,we.useRef)(null);return(0,we.useLayoutEffect)(()=>{let a=t.current.querySelector(".ui-progressc__bar"),i=Ma([a],()=>Qn(a)),n=()=>i.vai(Number(a.getAttribute("aria-valuenow"))/(Number(a.getAttribute("aria-valuemax"))||1));n();let r=new MutationObserver(n),o=new ResizeObserver(()=>i.desenha());return r.observe(a,{attributes:!0,attributeFilter:["aria-valuenow","aria-valuemax"]}),o.observe(a),()=>{r.disconnect(),o.disconnect(),i.fim()}},[]),(0,ie.jsx)("div",{ref:t,className:"ob-etapas",children:(0,ie.jsx)(on,{...e})})}function ar({value:e,max:t=100,caption:a,state:i="idle",icon:n="fingerprint",label:r,onClick:o}){let s=e!=null,l=s?Math.min(1,Math.max(0,Number(e)/Number(t)||0)):i==="done"?"cheio":i==="reading"?"espera":"repouso",p=(0,ie.jsx)(pi,{destino:l,size:184,raio:80,grosso:4.6,classe:"ob-anel--dial"});return s?(0,ie.jsxs)("div",{className:"ob-dial ob-dial--gauge",role:"img","aria-label":r??e+" / "+t,children:[p,(0,ie.jsxs)("span",{className:"ob-dial__knob",children:[(0,ie.jsx)("strong",{children:e},e),a?(0,ie.jsx)("small",{children:a}):null]})]}):(0,ie.jsxs)("button",{type:"button",className:"ob-dial","data-state":i,"aria-label":r,"aria-busy":i==="reading"||void 0,onClick:o,children:[p,(0,ie.jsxs)("span",{className:"ob-dial__knob",children:[(0,ie.jsx)("span",{className:"ob-dial__icone",children:(0,ie.jsx)(ot,{name:n,size:44})}),(0,ie.jsx)("span",{className:"ob-dial__certo",children:(0,ie.jsx)(ot,{name:"check",size:44})})]})]})}var Wc=[.36,.72,.78];function ir({state:e="idle",icon:t="arrow-right",label:a,onClick:i}){let[n,r]=(0,we.useState)(!0);(0,we.useEffect)(()=>{if(e==="idle")return r(!0);if(r(!1),e!=="done")return;let s=setTimeout(()=>r(!0),1010);return()=>clearTimeout(s)},[e]);let o=e==="idle"||e==="done"&&n;return(0,ie.jsxs)("button",{type:"button",className:"ob-next","data-ocupado":o?void 0:"","aria-label":a,"aria-busy":e==="reading"||void 0,onClick:i,children:[(0,ie.jsx)(pi,{chapado:!0,destino:o?"nada":e==="done"?"cheio":"espera",size:84,raio:40,grosso:3.4,classe:"ob-anel--fora",prende:!0,ritmo:Wc}),(0,ie.jsx)(ot,{name:t,size:22,strokeWidth:"2.2"})]})}function nr({theme:e="light",label:t,onChange:a,egg:i}){let n=!!i||e==="dark";return(0,ie.jsx)("button",{type:"button",className:"ob-theme",role:"switch","aria-checked":n,"aria-label":t,onClick:r=>a&&Jt(()=>a(n?"light":"dark"),r.currentTarget),children:(0,ie.jsx)("span",{children:i?(0,ie.jsx)(ot,{name:i,size:14,strokeWidth:"2.2"}):(0,ie.jsx)(ot,{name:n?"moon":"sun",size:14,strokeWidth:"2.2"})})})}var $c={duration:340,easing:"cubic-bezier(0.22, 1, 0.36, 1)"},qc=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,In=new WeakMap;function rr(e,t,a){(0,we.useLayoutEffect)(()=>{let i=e.current,n=i?.closest(a);if(!t||!n)return;let r=In.get(n);if(In.set(n,i),!r||r===i||!r.isConnected||qc()||!i.animate)return;let o=r.getBoundingClientRect();r.getAnimations?.().forEach(v=>v.cancel());let s=i.getBoundingClientRect();if(!o.width||!s.width)return;let l=s.width/i.offsetWidth||1,p=(o.left-s.left)/l,c=(o.top-s.top)/l;i.animate([{transform:`translate(${p}px, ${c}px)`,width:o.width/l+"px"},{transform:"none",width:i.offsetWidth+"px"}],$c)},[t])}function or(e){let t=(0,we.useRef)(null),a=(0,we.useRef)(null);return(0,we.useLayoutEffect)(()=>{let i=t.current,n=a.current,r=null,o=null,s=()=>{let c=i.querySelector('[aria-selected="true"] > .ui-tvc__row'),v=c&&c.offsetHeight>0&&!c.closest(".ui-tvc__fold:not([data-open])");if(n.dataset.visivel=v?"sim":"nao",!v){r=null;return}let b=i.getBoundingClientRect().width/i.offsetWidth||1,f=Math.round((c.getBoundingClientRect().top-i.getBoundingClientRect().top)/b);if(c===r&&f===o)return;let T=r&&c!==r;n.style.transitionProperty=T?"":"opacity",n.style.height=c.offsetHeight+"px",n.style.transform=`translateY(${f}px)`,r=c,o=f};s();let l=new MutationObserver(s);l.observe(i,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["aria-selected","data-open"]});let p=new ResizeObserver(s);return p.observe(i),()=>{l.disconnect(),p.disconnect()}},[]),(0,ie.jsxs)("div",{ref:t,className:"ob-arvore",children:[(0,ie.jsx)("span",{ref:a,className:"ob-arvore__marca","aria-hidden":"true"}),(0,ie.jsx)(gn,{...e})]})}function sr({icon:e,label:t,current:a=!1,badge:i,onClick:n,...r}){let o=(0,we.useRef)(null);return rr(o,a,".ob-tabbar, nav"),(0,ie.jsxs)("button",{type:"button",className:"ob-tab","aria-current":a?"page":void 0,onClick:n,...r,children:[(0,ie.jsx)("span",{ref:o,className:"ob-marca","aria-hidden":"true"}),(0,ie.jsxs)("span",{className:"ob-tab__icon",children:[(0,ie.jsx)(ot,{name:e,size:20}),i!=null&&i!==""&&(0,ie.jsx)("span",{className:"ob-tab__badge",children:(0,ie.jsx)(Wa,{tone:"warning",count:Number(i)})})]}),(0,ie.jsx)("span",{className:"ob-tab__label",children:t})]})}function cr({icon:e,label:t,count:a,current:i=!1,href:n="#",children:r,...o}){let s=(0,we.useRef)(null);return rr(s,i,"nav, aside, .ob-shell__side, .ob-settings__nav, .ob-card"),(0,ie.jsxs)("a",{className:"ob-nav",href:n,"aria-current":i?"page":void 0,...o,children:[(0,ie.jsx)("span",{ref:s,className:"ob-marca","aria-hidden":"true"}),e&&(0,ie.jsx)(ot,{name:e}),(0,ie.jsx)("span",{className:"ob-nav__label",children:t??r}),a!=null&&(0,ie.jsx)("span",{className:"ob-nav__count",children:a})]})}var ur=O(me(),1);var Ta=e=>typeof e=="number"&&Number.isFinite(e),gi=e=>lt(e,e!==0&&Math.abs(e)<.01?{maximumSignificantDigits:3}:void 0);function la(e,t){return t==="%"?lt(e/100,{style:"percent",maximumFractionDigits:2}):gi(e)+(t?" "+t:"")}var Me=O(ee(),1),Vc=({rumo:e})=>(0,Me.jsx)("svg",{className:"ob-indicador__sinal",viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:ca[e==="same"?"minus":"arrow-right"]()}),mi=({espera:e,largura:t,altura:a,children:i,...n})=>(0,Me.jsxs)("div",{...n,"data-espera":e||void 0,children:[e?(0,Me.jsx)("div",{className:"ob-indicador__guarda",children:i}):i,e&&(0,Me.jsx)(Ja,{className:"ob-indicador__esqueleto",width:t,height:a,"aria-hidden":"true"})]});function lr({label:e,value:t,change:a,changeUnit:i,period:n,betterWhen:r="higher",chart:o,footer:s,loading:l=!1,className:p,...c}){dt();let v=(0,ur.useId)(),b=t==null||t===""||Number.isNaN(t),f=b?"\u2013":typeof t=="number"?gi(t):String(t),T=f.length>15?"pequeno":f.length>9?"medio":void 0,M=Ta(a),y=!M||a===0?"same":a>0?"up":"down",x=y==="same"?"neutro":y==="up"==(r!=="lower")?"bom":"ruim",S=M||l&&(a!==void 0||n!=null),I=M||l?la(Math.abs(M?a:10),i):"",_=M&&a===0;return(0,Me.jsxs)("div",{...c,className:["ob-indicador",p].filter(Boolean).join(" "),role:"group","aria-labelledby":v,children:[(0,Me.jsx)("p",{id:v,className:"ob-indicador__rotulo",children:e}),l&&(0,Me.jsx)("span",{className:"ob-sr",role:"status",children:X("aui.loading")}),(0,Me.jsx)(mi,{espera:l,largura:"min(96px, 60%)",altura:24,className:"ob-indicador__valor","data-tamanho":T,children:b?(0,Me.jsxs)(Me.Fragment,{children:[(0,Me.jsx)("span",{"aria-hidden":"true",children:f}),(0,Me.jsx)("span",{className:"ob-sr",children:X("aui.noValue")})]}):f}),S&&(0,Me.jsxs)(mi,{espera:l,largura:"min(150px, 80%)",altura:12,className:"ob-indicador__linha",children:[(0,Me.jsxs)("span",{className:"ob-indicador__mudanca","data-tom":x,"data-rumo":y,children:[(0,Me.jsx)(Vc,{rumo:y}),_?X("aui.change.same"):(0,Me.jsxs)(Me.Fragment,{children:[(0,Me.jsx)("span",{"aria-hidden":"true",children:I}),(0,Me.jsx)("span",{className:"ob-sr",children:X("aui.change."+y,{amount:I})})]})]}),n!=null&&(0,Me.jsxs)(Me.Fragment,{children:[" ",(0,Me.jsx)("span",{children:n})]})]}),o!=null&&(0,Me.jsx)(mi,{espera:l,largura:"100%",altura:10,className:"ob-indicador__grafico",children:o}),s!=null&&(0,Me.jsx)("div",{className:"ob-indicador__pe",children:s})]})}var pr=O(me(),1);var pe=O(ee(),1),jc=200,Uc=48,Kc=5,Gc={p:200,m:380,g:620},Xc=7,Yc=140,Zc=14;function Jc(e){let t=Math.min(...e),a=Math.max(...e);if(t===a){let p=Math.abs(t)>=1?Math.max(1,Math.abs(t)*.1):Math.abs(t)||1;t=t>=0?Math.max(0,t-p):t-p,a+=p}let i=p=>Number(p.toPrecision(15)),n=i((a-t)/3),r=10**Math.floor(Math.log10(n)),o=[1,2,5,10].map(p=>i(p*r)).find(p=>p>=n)??10*r;e.every(Number.isInteger)&&(o=Math.max(1,o));let s=Math.floor(i(t/o)),l=Math.ceil(i(a/o));return Array.from({length:l-s+1},(p,c)=>i((s+c)*o))}function Qc(e,t){if(t==="%")return e.map(a=>la(a,"%"));if(Math.max(...e.map(Math.abs))>=1e4){let a=e.map(i=>lt(i,{notation:"compact",maximumFractionDigits:2}));if(new Set(a).size===a.length)return a}return e.map(a=>lt(a,{maximumFractionDigits:20}))}function eu(e){let t=Math.max(...e.map(i=>String(i).length)),a=Math.min(Yc,t*Xc);return Object.entries(Gc).map(([i,n])=>[i,Math.max(1,Math.ceil((a+Zc)*(e.length-1)/(n-a)))])}function dr(e){let t=[];return e.forEach((a,i)=>{a!==null&&(i>0&&e[i-1]!==null?t.at(-1).push(i):t.push([i]))}),t}function fr({label:e,labels:t,current:a,previous:i,currentLabel:n,previousLabel:r,unit:o,height:s,compact:l=!1,initialPoint:p,className:c,...v}){dt();let[b,f]=(0,pr.useState)(null),T=t.length,M=s??(l?Uc:jc),y=d=>t.map((L,U)=>Ta(d?.[U])?d[U]:null),x=[{nome:n??X("aui.trend.current"),tipo:"atual",valores:y(a)}];i&&x.push({nome:r??X("aui.trend.previous"),tipo:"anterior",valores:y(i)});let S=x.flatMap(d=>d.valores).filter(d=>d!==null),I=["ob-grafico",l&&"ob-grafico--mini",c].filter(Boolean).join(" ");if(!S.length)return(0,pe.jsx)("div",{...v,className:I,role:"group","aria-label":e,children:(0,pe.jsx)("p",{className:"ob-grafico__vazio",style:{height:M},children:X("aui.trend.empty")})});let _=l?[]:Jc(S),D=l?[]:Qc(_,o),j=l?Math.min(...S):_[0],h=l?Math.max(...S):_.at(-1),E=l?Kc:0,R=d=>T===1?50:Number((d/(T-1)*100).toFixed(3)),C=d=>Number((h===j?M/2:E+(h-d)/(h-j)*(M-E*2)).toFixed(2)),z=Number.isInteger(p)&&p>=0&&p<T?p:null,u=b!==null&&b<T,g=u?b:z,k=z??t.findLastIndex((d,L)=>x.some(U=>U.valores[L]!==null)),q=(d,L)=>d.valores[L]===null?X("aui.noValue"):la(d.valores[L],o),w=g??k,B=`${t[w]}: `+x.map(d=>(x.length>1?d.nome+" ":"")+q(d,w)).join(", "),A=d=>{let L=d.currentTarget.getBoundingClientRect();L.width&&f(Math.max(0,Math.min(T-1,Math.round((d.clientX-L.left)/L.width*(T-1)))))},N=d=>{if(!(d.altKey||d.ctrlKey||d.metaKey)){if(d.key==="Escape"){if(!u)return;f(null),d.stopPropagation()}else{let L={ArrowRight:w+1,ArrowUp:w+1,ArrowLeft:w-1,ArrowDown:w-1,Home:0,End:T-1}[d.key];if(L===void 0)return;f(Math.max(0,Math.min(T-1,L)))}d.preventDefault()}},H=g===null?[]:x.map(d=>d.valores[g]).filter(d=>d!==null).map(C),K=H.length?Math.min(...H):M/2,F=H.length?Math.max(...H):M/2,$=d=>({left:R(d)+"%","--desliza":-R(d)+"%"}),G=K>=M-F?{bottom:M-K+14}:{top:F+14},Z=l?[]:eu(t);return(0,pe.jsxs)("div",{...v,className:I,children:[!l&&x.length>1&&(0,pe.jsx)("div",{className:"ob-grafico__legenda","aria-hidden":"true",children:x.map(d=>(0,pe.jsxs)("span",{children:[(0,pe.jsx)("i",{className:"ob-grafico__amostra","data-serie":d.tipo}),d.nome]},d.tipo))}),(0,pe.jsxs)("div",{className:"ob-grafico__corpo",children:[!l&&(0,pe.jsx)("div",{className:"ob-grafico__valores","aria-hidden":"true",style:{height:M},children:_.map((d,L)=>(0,pe.jsx)("span",{style:{top:C(d)},suppressHydrationWarning:!0,children:D[L]},d))}),(0,pe.jsxs)("div",{className:"ob-grafico__area","data-mexendo":u||void 0,style:{height:M},tabIndex:0,role:"slider","aria-label":e,"aria-orientation":"horizontal","aria-valuemin":1,"aria-valuemax":T,"aria-valuenow":w+1,"aria-valuetext":B,onPointerMove:A,onPointerDown:A,onPointerLeave:d=>{d.pointerType!=="touch"&&f(null)},onFocus:()=>f(d=>d??k),onBlur:()=>f(null),onKeyDown:N,children:[_.map(d=>(0,pe.jsx)("span",{className:"ob-grafico__apoio","data-zero":d===0&&j<0||void 0,style:{top:C(d)}},d)),g!==null&&(u||!l)&&(0,pe.jsx)("span",{className:"ob-grafico__guia",style:{left:R(g)+"%"}}),(0,pe.jsx)("svg",{className:"ob-grafico__linhas",viewBox:`0 0 100 ${M}`,preserveAspectRatio:"none","aria-hidden":"true",focusable:"false",children:[...x].reverse().map(d=>(0,pe.jsx)("path",{"data-serie":d.tipo,vectorEffect:"non-scaling-stroke",d:dr(d.valores).filter(L=>L.length>1).map(L=>"M"+L.map(U=>`${R(U)} ${C(d.valores[U])}`).join("L")).join("")},d.tipo))}),[...x].reverse().flatMap(d=>dr(d.valores).filter(L=>L.length===1).map(([L])=>(0,pe.jsx)("span",{className:"ob-grafico__ponto","data-serie":d.tipo,style:{left:R(L)+"%",top:C(d.valores[L])}},d.tipo+L))),g!==null&&[...x].reverse().map(d=>d.valores[g]!==null&&(0,pe.jsx)("span",{className:"ob-grafico__ponto","data-marcado":"","data-serie":d.tipo,style:{left:R(g)+"%",top:C(d.valores[g])}},d.tipo)),g!==null&&(u||!l)&&(0,pe.jsxs)("div",{className:"ob-grafico__etiqueta","aria-hidden":"true",style:{...$(g),...G},children:[(0,pe.jsx)("span",{className:"ob-grafico__quando",children:t[g]}),x.map(d=>(0,pe.jsxs)("span",{className:"ob-grafico__par",children:[x.length>1&&(0,pe.jsxs)("span",{className:"ob-grafico__nome",children:[(0,pe.jsx)("i",{className:"ob-grafico__amostra","data-serie":d.tipo}),d.nome]}),(0,pe.jsx)("strong",{children:q(d,g)})]},d.tipo))]})]}),!l&&(0,pe.jsx)("div",{className:"ob-grafico__datas","aria-hidden":"true",children:t.map((d,L)=>{let U=Z.filter(([,V])=>(T-1-L)%V===0).map(([V])=>V).join(" ");return U&&(0,pe.jsx)("span",{"data-cabe":U,style:$(L),children:d},L)})})]}),(0,pe.jsx)("div",{className:"ob-sr",children:(0,pe.jsxs)("table",{children:[(0,pe.jsx)("caption",{children:e}),(0,pe.jsx)("thead",{children:(0,pe.jsxs)("tr",{children:[(0,pe.jsx)("td",{}),x.map(d=>(0,pe.jsx)("th",{scope:"col",children:d.nome},d.tipo))]})}),(0,pe.jsx)("tbody",{children:t.map((d,L)=>(0,pe.jsxs)("tr",{children:[(0,pe.jsx)("th",{scope:"row",children:d}),x.map(U=>(0,pe.jsx)("td",{children:q(U,L)},U.tipo))]},L))})]})})]})}var tu=1/3,gr=.5,mr=4,au=12,hr=24,iu=6,br={duration:380,easing:"cubic-bezier(0.22, 1, 0.36, 1)"},nu="button, a, input, select, textarea, label, [role='button'], [contenteditable]",vr=e=>hr*(1-1/(1+e/(hr*2))),ru=e=>parseFloat(getComputedStyle(e).translate.split(" ")[1])||0;function ou(e){let t=e.previousElementSibling;for(;t&&!t.matches(".ob-scrim");)t=t.previousElementSibling;return t}function xr(e){for(let t of e?.getAnimations?.()??[])(t.animationName?/^ob-(folha-sobe|gaveta-cor)$/.test(t.animationName):t.id==="ob-folha")&&t.cancel()}var he=null;function su(e){he.y=e,he.folha.style.translate=`0 ${e}px`,he.veu&&(he.veu.style.opacity=String(1-Math.min(1,Math.max(0,e)/he.altura)))}function hi(e,t,a){let i=t?.style.opacity||"1";e.style.translate="",t&&(t.style.opacity="");let n=()=>{he?.folha!==e&&e.removeAttribute("data-puxa")};if(at()||!a||typeof e.animate!="function")return n();let r=e.animate([{translate:`0 ${a}px`},{translate:"0 0"}],{...br,id:"ob-folha"});r.onfinish=n,t?.animate([{opacity:i},{opacity:1}],{...br,id:"ob-folha"})}function cu({folha:e,veu:t,altura:a,y:i},n){let r=Math.max(1,a-i),o=Math.round(Math.min(260,Math.max(120,n>0?r/n:260))),s={ms:o,curva:`cubic-bezier(0.3, ${(.3*Math.min(2,Math.max(0,n)*o/r)).toFixed(3)}, 0.7, 0.9)`};Qt.set(e,s),Qt.set(t,s),t.click(),setTimeout(()=>{Qt.delete(e),Qt.delete(t),e.isConnected&&he?.folha!==e&&hi(e,t,i)},120)}function uu(e){if(he||!e.isPrimary||e.button!==0)return;let t=e.target.closest?.(".ob-sheet"),a=t?.querySelector(":scope > .ob-sheet__grip");if(!a||t.closest("[data-copia]"))return;let i=e.target===a;if(!i&&(!a.nextElementSibling?.contains(e.target)||e.target.closest(nu)))return;let n=ou(t),r=t.getBoundingClientRect(),o=ru(t),s=n&&getComputedStyle(n).opacity;xr(t),xr(n),he={id:e.pointerId,folha:t,veu:n,barra:a,naBarra:i,y:o,altura:t.offsetHeight,escala:r.height/t.offsetHeight||1,base:o,inicio:e.clientY,andou:!1,pontos:[[e.timeStamp,e.clientY]],podeFechar:!!n?.matches("button:not(:disabled)")},t.setAttribute("data-puxa",""),i&&a.setAttribute("data-toque",""),o&&(t.style.translate=`0 ${o}px`,n&&(n.style.opacity=s))}function lu(e){if(!he||e.pointerId!==he.id)return;let t=(e.clientY-he.inicio)/he.escala;if(!he.andou){if(Math.abs(t)<mr)return;he.andou=!0,he.inicio+=Math.sign(t)*mr*he.escala,he.barra.setAttribute("data-toque","");try{he.folha.setPointerCapture(he.id)}catch{}}for(he.pontos.push([e.timeStamp,e.clientY]);he.pontos.length>2&&e.timeStamp-he.pontos[0][0]>80;)he.pontos.shift();let a=he.base+(e.clientY-he.inicio)/he.escala;su(a<0?at()?0:-vr(-a):he.podeFechar?a:at()?0:vr(a))}function _r(e){if(!he||e.pointerId!==he.id)return;let t=he;he=null;let{folha:a,veu:i,barra:n,y:r}=t;if(setTimeout(()=>{he?.barra!==n&&n.removeAttribute("data-toque")},t.andou?0:180),!a.isConnected)return;if(!t.andou){if(r||!t.naBarra||e.type!=="pointerup"||at())return hi(a,i,r);let v=a.animate([{translate:"0 0"},{translate:`0 ${iu}px`,offset:.35},{translate:"0 0"}],{duration:320,easing:"ease-out",id:"ob-folha"});v.onfinish=()=>{he?.folha!==a&&a.removeAttribute("data-puxa")};return}let[o,s]=t.pontos[0],p=e.timeStamp-t.pontos.at(-1)[0]>80||e.timeStamp<=o?0:(t.pontos.at(-1)[1]-s)/t.escala/(e.timeStamp-o);e.type==="pointerup"&&t.podeFechar&&r>=au&&(p>=gr||r>=t.altura*tu&&p>-gr)?cu(t,p):hi(a,i,r)}typeof document=="object"&&!globalThis.__obFolha&&(globalThis.__obFolha=!0,document.addEventListener("pointerdown",uu),document.addEventListener("pointermove",lu,{passive:!0}),document.addEventListener("pointerup",_r),document.addEventListener("pointercancel",_r));var ke=null,du=(e,t,a)=>[...e.querySelectorAll(".ob-tab")].find(i=>{let n=i.getBoundingClientRect();return t>=n.left&&t<=n.right&&a>=n.top&&a<=n.bottom});function wr(e){if(ke.aba===e&&ke.quadro)return;if(ke.aba=e,!e){ke.quadro?.remove(),ke.quadro=null;return}ke.quadro||(ke.quadro=document.createElement("div"),ke.quadro.className="ob-aba-grande",ke.quadro.setAttribute("aria-hidden","true"),ke.barra.closest(".ob-app").append(ke.quadro));let t=document.createElement("span");t.textContent=e.querySelector(".ob-tab__label")?.textContent??"",ke.quadro.replaceChildren(e.querySelector(".ob-tab__icon svg").cloneNode(!0),t)}function La(){ke&&(clearTimeout(ke.espera),ke.quadro?.remove(),ke=null)}function pu(e){if(!e.isPrimary||e.button!==0)return;La();let t=e.target.closest?.('.ob-app[data-letra="grande"] .ob-tabbar .ob-tab');t&&(ke={id:e.pointerId,barra:t.closest(".ob-tabbar"),x:e.clientX,y:e.clientY,aba:null,quadro:null,viu:!1},ke.espera=setTimeout(()=>{ke.viu=!0,wr(t)},500))}function fu(e){!ke||e.pointerId!==ke.id||(ke.viu?wr(du(ke.barra,e.clientX,e.clientY)):Math.hypot(e.clientX-ke.x,e.clientY-ke.y)>10&&La())}function gu(e){if(!ke||e.pointerId!==ke.id)return;let{viu:t,aba:a}=ke;if(La(),!t)return;let i=n=>{n.isTrusted&&(n.preventDefault(),n.stopPropagation())};addEventListener("click",i,!0),setTimeout(()=>removeEventListener("click",i,!0),80),a?.click()}typeof document<"u"&&(addEventListener("pointerdown",pu,!0),addEventListener("pointermove",fu,!0),addEventListener("pointerup",gu,!0),addEventListener("pointercancel",e=>{ke?.id===e.pointerId&&La()},!0),addEventListener("contextmenu",e=>{e.target.closest?.('.ob-app[data-letra="grande"] .ob-tabbar')&&e.preventDefault()},!0));var mu=".ob-titlebar",hu=":scope > .ob-titlebar, :scope > * > .ob-titlebar",bi=new Set,vi=null,da=null;function bu(){let e=[...document.getElementsByClassName("ob-etapa")].filter(i=>i.querySelector(":scope > .ob-etapa__rola")&&!i.closest("[data-copia]")).pop()??null;if(e===vi)return;bi.forEach(i=>{i.inert=!1}),bi.clear();let t=vi;if(vi=e,!e){da?.isConnected&&da.focus({preventScroll:!0}),da=null;return}t||(da=document.activeElement===document.body?null:document.activeElement);for(let i=e;i.parentElement&&!i.matches(".ob-app")&&i.parentElement.closest(".ob");i=i.parentElement)for(let n of i.parentElement.children)n!==i&&!n.inert&&!n.hasAttribute("data-copia")&&!n.matches("style, script")&&!n.matches(mu)&&!n.querySelector(hu)&&(n.inert=!0,bi.add(n));let a=e.querySelector(".ob-step");a&&da&&(a.tabIndex=-1,a.focus({preventScroll:!0}))}typeof MutationObserver=="function"&&typeof document=="object"&&!globalThis.__obEtapa&&(globalThis.__obEtapa=new MutationObserver(bu),globalThis.__obEtapa.observe(document,{childList:!0,subtree:!0}));return Tr(vu);})();

window.BlipenUI = Object.assign({}, __BlipenUI);
