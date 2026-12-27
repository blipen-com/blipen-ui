/*!
 * Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE
 * Includes affectUI, Copyright (c) 2026 Florian Höller (adfects), and Hugeicons, Copyright (c) 2025 Hugeicons | MIT License: see THIRD_PARTY_NOTICES.md
 * The Blipen name and symbol are not covered by the license: see TRADEMARKS.md
 */
var __BlipenUI=(()=>{var lr=Object.create;var ca=Object.defineProperty;var dr=Object.getOwnPropertyDescriptor;var pr=Object.getOwnPropertyNames;var fr=Object.getPrototypeOf,gr=Object.prototype.hasOwnProperty;var fi=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(a){throw t=0,a}},hr=(e,t)=>{for(var a in t)ca(e,a,{get:t[a],enumerable:!0})},gi=(e,t,a,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of pr(t))!gr.call(e,i)&&i!==a&&ca(e,i,{get:()=>t[i],enumerable:!(n=dr(t,i))||n.enumerable});return e};var $=(e,t,a)=>(a=e!=null?lr(fr(e)):{},gi(t||!e||!e.__esModule?ca(a,"default",{value:e,enumerable:!0}):a,e)),mr=e=>gi(ca({},"__esModule",{value:!0}),e);var he=fi(hi=>{var br=["Children","Component","Fragment","PureComponent","StrictMode","Suspense","cloneElement","createContext","createElement","createRef","forwardRef","isValidElement","lazy","memo","startTransition","useCallback","useContext","useDebugValue","useDeferredValue","useEffect","useId","useImperativeHandle","useInsertionEffect","useLayoutEffect","useMemo","useReducer","useRef","useState","useSyncExternalStore","useTransition","version"];br.forEach(function(e){Object.defineProperty(hi,e,{enumerable:!0,get:function(){return window.React[e]}})})});var ae=fi(Qt=>{var mi=new Set;function vr(e){var t=e.href;if(typeof document<"u"&&!mi.has(t)){mi.add(t);var a=document.createElement("style");a.setAttribute("data-aui",t),a.textContent=Array.isArray(e.children)?e.children.join(""):String(e.children==null?"":e.children),document.head.appendChild(a)}return null}function Na(e,t,a,n){var i=window.React;if(e==="style"&&t&&t.precedence&&t.href)return i.createElement(vr,{href:t.href,children:t.children});var r={},o;for(var s in t)s==="children"?o=t[s]:r[s]=t[s];return a!==void 0&&(r.key=a),o===void 0?i.createElement(e,r):n&&Array.isArray(o)?i.createElement.apply(i,[e,r].concat(o)):i.createElement(e,r,o)}Object.defineProperty(Qt,"Fragment",{enumerable:!0,get:function(){return window.React.Fragment}});Qt.jsx=function(e,t,a){return Na(e,t,a,!1)};Qt.jsxs=function(e,t,a){return Na(e,t,a,!0)};Qt.jsxDEV=function(e,t,a){return Na(e,t,a,Array.isArray(t&&t.children))}});var Yc={};hr(Yc,{AlertDialog:()=>bo,Avatar:()=>yi,AvatarGroup:()=>wr,Badge:()=>Pn,BlipenMark:()=>oi,Breadcrumb:()=>Hr,Button:()=>Rn,Card:()=>Jr,CardContent:()=>eo,CardFooter:()=>to,CardHeader:()=>Qr,Checkbox:()=>Wn,CodeBlock:()=>no,Dial:()=>Xn,Dialog:()=>mo,DropdownMenu:()=>ko,EmptyState:()=>In,FormField:()=>On,Icon:()=>nt,IconButton:()=>An,ItemMark:()=>jn,Kbd:()=>jo,Loading:()=>Rs,LocaleRoot:()=>Ia,NavItem:()=>tr,NextButton:()=>Yn,NotificationStack:()=>Qo,NumberInput:()=>Bn,OtpInput:()=>gs,Popover:()=>ms,ProgressBar:()=>Kn,ProgressTracker:()=>Gn,ScrollArea:()=>Es,SegmentedControl:()=>vn,Select:()=>Dn,Separator:()=>Ts,Skeleton:()=>Ls,Spinner:()=>ci,Switch:()=>As,TabItem:()=>er,TagInput:()=>Fn,TextArea:()=>Hn,TextField:()=>$n,ThemeSwitch:()=>Zn,ToggleGroup:()=>qn,Tooltip:()=>zn,TreeView:()=>Qn,addMessages:()=>za,formatNumber:()=>Vt,getLocale:()=>Oe,getLocales:()=>Aa,iconNames:()=>Ln,isRtl:()=>la,matchLocale:()=>Ht,setLocale:()=>Ra,t:()=>Z,trocaTema:()=>Yt,useLocale:()=>Lt});var jt=$(he(),1),La=$(ae(),1),qt={"pt-BR":{"aui.optional":"Opcional","aui.clear":"Limpar","aui.showPassword":"Mostrar senha","aui.hidePassword":"Ocultar senha","aui.copy":"Copiar","aui.copied":"Copiado","aui.copyCode":"Copiar c\xF3digo","aui.code":"C\xF3digo","aui.codeRegion":"{label}, c\xF3digo","aui.close":"Fechar","aui.confirm":"Confirmar","aui.cancel":"Cancelar","aui.nothingHere":"Nada por aqui ainda","aui.loading":"Carregando","aui.choose":"Escolha\u2026","aui.breadcrumb":"Caminho","aui.showMoreCrumbs":{one:"Mostrar mais {count} n\xEDvel",other:"Mostrar mais {count} n\xEDveis"},"aui.moreCrumbs":"Mais n\xEDveis","aui.notifications":"Notifica\xE7\xF5es","aui.dismiss":"Dispensar: {title}","aui.increase":"Aumentar","aui.decrease":"Diminuir","aui.otp.error":"Esse c\xF3digo n\xE3o funcionou. Tente de novo.","aui.otp.errorShort":"Esse c\xF3digo n\xE3o funcionou","aui.otp.verified":"Verificado","aui.otp.label":"C\xF3digo de verifica\xE7\xE3o","aui.otp.verifying":"Verificando o c\xF3digo","aui.otp.canResend":"Voc\xEA j\xE1 pode reenviar o c\xF3digo","aui.otp.newCode":"Um novo c\xF3digo est\xE1 a caminho","aui.otp.digits":{one:"{count} d\xEDgito",other:"{count} d\xEDgitos"},"aui.otp.characters":{one:"{count} caractere",other:"{count} caracteres"},"aui.otp.didntGet":"N\xE3o recebeu o c\xF3digo?","aui.otp.resendIn":"Reenviar em","aui.otp.resend":"Reenviar c\xF3digo","aui.gettingStarted":"Primeiros passos","aui.progressDone":"{count} de {total} conclu\xEDdos","aui.tag.add":"Adicionar\u2026","aui.tag.addMore":"Adicionar mais\u2026","aui.tag.upTo":"No m\xE1ximo {max} de cada vez.","aui.tag.added":"Adicionado: {tag}","aui.tag.addedMany":"{count} adicionados","aui.tag.removed":"Removido: {tag}","aui.tag.remove":"Remover: {tag}","aui.lessRoom":"Menos espa\xE7o","aui.moreRoom":"Mais espa\xE7o","aui.empty":"Vazio","aui.avatar.more":"mais {count}","aui.avatar.online":"online","aui.avatar.away":"ausente","aui.avatar.busy":"ocupado"},en:{"aui.optional":"Optional","aui.clear":"Clear","aui.showPassword":"Show password","aui.hidePassword":"Hide password","aui.copy":"Copy","aui.copied":"Copied","aui.copyCode":"Copy code","aui.code":"Code","aui.codeRegion":"{label}, code","aui.close":"Close","aui.confirm":"Confirm","aui.cancel":"Cancel","aui.nothingHere":"Nothing here yet","aui.loading":"Loading","aui.choose":"Choose\u2026","aui.breadcrumb":"Breadcrumb","aui.showMoreCrumbs":{one:"Show {count} more crumb",other:"Show {count} more crumbs"},"aui.moreCrumbs":"More crumbs","aui.notifications":"Notifications","aui.dismiss":"Dismiss: {title}","aui.increase":"Increase","aui.decrease":"Decrease","aui.otp.error":"That code didn't work. Try again.","aui.otp.errorShort":"That code didn't work","aui.otp.verified":"Verified","aui.otp.label":"Verification code","aui.otp.verifying":"Verifying code","aui.otp.canResend":"You can resend the code now","aui.otp.newCode":"A new code is on its way","aui.otp.digits":{one:"{count} digit",other:"{count} digits"},"aui.otp.characters":{one:"{count} character",other:"{count} characters"},"aui.otp.didntGet":"Didn't get a code?","aui.otp.resendIn":"Resend in","aui.otp.resend":"Resend code","aui.gettingStarted":"Getting started","aui.progressDone":"{count} of {total} done","aui.tag.add":"Add\u2026","aui.tag.addMore":"Add more\u2026","aui.tag.upTo":"Up to {max} at a time.","aui.tag.added":"Added: {tag}","aui.tag.addedMany":"{count} added","aui.tag.removed":"Removed: {tag}","aui.tag.remove":"Remove: {tag}","aui.lessRoom":"Less room","aui.moreRoom":"More room","aui.empty":"Empty","aui.avatar.more":"{count} more","aui.avatar.online":"online","aui.avatar.away":"away","aui.avatar.busy":"busy"},es:{"aui.optional":"Opcional","aui.clear":"Borrar","aui.showPassword":"Mostrar contrase\xF1a","aui.hidePassword":"Ocultar contrase\xF1a","aui.copy":"Copiar","aui.copied":"Copiado","aui.copyCode":"Copiar c\xF3digo","aui.code":"C\xF3digo","aui.codeRegion":"{label}, c\xF3digo","aui.close":"Cerrar","aui.confirm":"Confirmar","aui.cancel":"Cancelar","aui.nothingHere":"Todav\xEDa no hay nada aqu\xED","aui.loading":"Cargando","aui.choose":"Elige\u2026","aui.breadcrumb":"Ruta","aui.showMoreCrumbs":{one:"Mostrar {count} nivel m\xE1s",other:"Mostrar {count} niveles m\xE1s"},"aui.moreCrumbs":"M\xE1s niveles","aui.notifications":"Notificaciones","aui.dismiss":"Descartar: {title}","aui.increase":"Aumentar","aui.decrease":"Disminuir","aui.otp.error":"Ese c\xF3digo no funcion\xF3. Int\xE9ntalo de nuevo.","aui.otp.errorShort":"Ese c\xF3digo no funcion\xF3","aui.otp.verified":"Verificado","aui.otp.label":"C\xF3digo de verificaci\xF3n","aui.otp.verifying":"Verificando el c\xF3digo","aui.otp.canResend":"Ya puedes reenviar el c\xF3digo","aui.otp.newCode":"Un c\xF3digo nuevo est\xE1 en camino","aui.otp.digits":{one:"{count} d\xEDgito",other:"{count} d\xEDgitos"},"aui.otp.characters":{one:"{count} car\xE1cter",other:"{count} caracteres"},"aui.otp.didntGet":"\xBFNo recibiste el c\xF3digo?","aui.otp.resendIn":"Reenviar en","aui.otp.resend":"Reenviar c\xF3digo","aui.gettingStarted":"Primeros pasos","aui.progressDone":"{count} de {total} completados","aui.tag.add":"A\xF1adir\u2026","aui.tag.addMore":"A\xF1adir m\xE1s\u2026","aui.tag.upTo":"Hasta {max} a la vez.","aui.tag.added":"A\xF1adido: {tag}","aui.tag.addedMany":"{count} a\xF1adidos","aui.tag.removed":"Quitado: {tag}","aui.tag.remove":"Quitar: {tag}","aui.lessRoom":"Menos espacio","aui.moreRoom":"M\xE1s espacio","aui.empty":"Vac\xEDo","aui.avatar.more":"{count} m\xE1s","aui.avatar.online":"en l\xEDnea","aui.avatar.away":"ausente","aui.avatar.busy":"ocupado"},fr:{"aui.optional":"Facultatif","aui.clear":"Effacer","aui.showPassword":"Afficher le mot de passe","aui.hidePassword":"Masquer le mot de passe","aui.copy":"Copier","aui.copied":"Copi\xE9","aui.copyCode":"Copier le code","aui.code":"Code","aui.codeRegion":"{label}, code","aui.close":"Fermer","aui.confirm":"Confirmer","aui.cancel":"Annuler","aui.nothingHere":"Rien ici pour l'instant","aui.loading":"Chargement","aui.choose":"Choisir\u2026","aui.breadcrumb":"Fil d'Ariane","aui.showMoreCrumbs":{one:"Afficher {count} niveau de plus",other:"Afficher {count} niveaux de plus"},"aui.moreCrumbs":"Autres niveaux","aui.notifications":"Notifications","aui.dismiss":"Ignorer\xA0: {title}","aui.increase":"Augmenter","aui.decrease":"Diminuer","aui.otp.error":"Ce code n'a pas fonctionn\xE9. R\xE9essayez.","aui.otp.errorShort":"Ce code n'a pas fonctionn\xE9","aui.otp.verified":"V\xE9rifi\xE9","aui.otp.label":"Code de v\xE9rification","aui.otp.verifying":"V\xE9rification du code","aui.otp.canResend":"Vous pouvez renvoyer le code","aui.otp.newCode":"Un nouveau code est en route","aui.otp.digits":{one:"{count} chiffre",other:"{count} chiffres"},"aui.otp.characters":{one:"{count} caract\xE8re",other:"{count} caract\xE8res"},"aui.otp.didntGet":"Vous n'avez pas re\xE7u le code\xA0?","aui.otp.resendIn":"Renvoyer dans","aui.otp.resend":"Renvoyer le code","aui.gettingStarted":"Premiers pas","aui.progressDone":"{count} sur {total} termin\xE9s","aui.tag.add":"Ajouter\u2026","aui.tag.addMore":"Ajouter encore\u2026","aui.tag.upTo":"{max} \xE0 la fois au maximum.","aui.tag.added":"Ajout\xE9\xA0: {tag}","aui.tag.addedMany":"{count} ajout\xE9s","aui.tag.removed":"Retir\xE9\xA0: {tag}","aui.tag.remove":"Retirer\xA0: {tag}","aui.lessRoom":"Moins de place","aui.moreRoom":"Plus de place","aui.empty":"Vide","aui.avatar.more":"{count} de plus","aui.avatar.online":"en ligne","aui.avatar.away":"absent","aui.avatar.busy":"occup\xE9"},de:{"aui.optional":"Optional","aui.clear":"L\xF6schen","aui.showPassword":"Passwort anzeigen","aui.hidePassword":"Passwort verbergen","aui.copy":"Kopieren","aui.copied":"Kopiert","aui.copyCode":"Code kopieren","aui.code":"Code","aui.codeRegion":"{label}, Code","aui.close":"Schlie\xDFen","aui.confirm":"Best\xE4tigen","aui.cancel":"Abbrechen","aui.nothingHere":"Hier ist noch nichts","aui.loading":"Wird geladen","aui.choose":"Ausw\xE4hlen\u2026","aui.breadcrumb":"Pfad","aui.showMoreCrumbs":{one:"{count} weitere Ebene anzeigen",other:"{count} weitere Ebenen anzeigen"},"aui.moreCrumbs":"Weitere Ebenen","aui.notifications":"Mitteilungen","aui.dismiss":"Schlie\xDFen: {title}","aui.increase":"Erh\xF6hen","aui.decrease":"Verringern","aui.otp.error":"Dieser Code hat nicht funktioniert. Versuch es noch einmal.","aui.otp.errorShort":"Dieser Code hat nicht funktioniert","aui.otp.verified":"Best\xE4tigt","aui.otp.label":"Best\xE4tigungscode","aui.otp.verifying":"Code wird gepr\xFCft","aui.otp.canResend":"Du kannst den Code jetzt erneut senden","aui.otp.newCode":"Ein neuer Code ist unterwegs","aui.otp.digits":{one:"{count} Ziffer",other:"{count} Ziffern"},"aui.otp.characters":{one:"{count} Zeichen",other:"{count} Zeichen"},"aui.otp.didntGet":"Keinen Code erhalten?","aui.otp.resendIn":"Erneut senden in","aui.otp.resend":"Code erneut senden","aui.gettingStarted":"Erste Schritte","aui.progressDone":"{count} von {total} erledigt","aui.tag.add":"Hinzuf\xFCgen\u2026","aui.tag.addMore":"Weitere hinzuf\xFCgen\u2026","aui.tag.upTo":"H\xF6chstens {max} auf einmal.","aui.tag.added":"Hinzugef\xFCgt: {tag}","aui.tag.addedMany":"{count} hinzugef\xFCgt","aui.tag.removed":"Entfernt: {tag}","aui.tag.remove":"Entfernen: {tag}","aui.lessRoom":"Weniger Platz","aui.moreRoom":"Mehr Platz","aui.empty":"Leer","aui.avatar.more":"{count} weitere","aui.avatar.online":"online","aui.avatar.away":"abwesend","aui.avatar.busy":"besch\xE4ftigt"},it:{"aui.optional":"Facoltativo","aui.clear":"Cancella","aui.showPassword":"Mostra password","aui.hidePassword":"Nascondi password","aui.copy":"Copia","aui.copied":"Copiato","aui.copyCode":"Copia codice","aui.code":"Codice","aui.codeRegion":"{label}, codice","aui.close":"Chiudi","aui.confirm":"Conferma","aui.cancel":"Annulla","aui.nothingHere":"Qui non c'\xE8 ancora niente","aui.loading":"Caricamento","aui.choose":"Scegli\u2026","aui.breadcrumb":"Percorso","aui.showMoreCrumbs":{one:"Mostra {count} altro livello",other:"Mostra altri {count} livelli"},"aui.moreCrumbs":"Altri livelli","aui.notifications":"Notifiche","aui.dismiss":"Ignora: {title}","aui.increase":"Aumenta","aui.decrease":"Diminuisci","aui.otp.error":"Il codice non ha funzionato. Riprova.","aui.otp.errorShort":"Il codice non ha funzionato","aui.otp.verified":"Verificato","aui.otp.label":"Codice di verifica","aui.otp.verifying":"Verifica del codice in corso","aui.otp.canResend":"Ora puoi inviare di nuovo il codice","aui.otp.newCode":"Un nuovo codice \xE8 in arrivo","aui.otp.digits":{one:"{count} cifra",other:"{count} cifre"},"aui.otp.characters":{one:"{count} carattere",other:"{count} caratteri"},"aui.otp.didntGet":"Non hai ricevuto il codice?","aui.otp.resendIn":"Invia di nuovo tra","aui.otp.resend":"Invia di nuovo il codice","aui.gettingStarted":"Primi passi","aui.progressDone":"{count} di {total} completati","aui.tag.add":"Aggiungi\u2026","aui.tag.addMore":"Aggiungi altri\u2026","aui.tag.upTo":"Al massimo {max} alla volta.","aui.tag.added":"Aggiunto: {tag}","aui.tag.addedMany":"{count} aggiunti","aui.tag.removed":"Rimosso: {tag}","aui.tag.remove":"Rimuovi: {tag}","aui.lessRoom":"Meno spazio","aui.moreRoom":"Pi\xF9 spazio","aui.empty":"Vuoto","aui.avatar.more":"altri {count}","aui.avatar.online":"online","aui.avatar.away":"assente","aui.avatar.busy":"occupato"}},Ca={"pt-BR":{Space:"Espa\xE7o",Command:"Command",Control:"Control",Option:"Option",Return:"Return",Escape:"Escape",Delete:"Delete","Forward delete":"Delete para a frente","Up arrow":"Seta para cima","Down arrow":"Seta para baixo","Left arrow":"Seta para a esquerda","Right arrow":"Seta para a direita","Page up":"Page up","Page down":"Page down"},es:{Shift:"May\xFAs",Enter:"Intro",Space:"Espacio",Backspace:"Retroceso",Del:"Supr",Home:"Inicio",End:"Fin",PgUp:"Re P\xE1g",PgDn:"Av P\xE1g",Command:"Comando",Control:"Control",Option:"Opci\xF3n",Return:"Retorno",Escape:"Escape",Delete:"Suprimir","Forward delete":"Suprimir hacia delante","Up arrow":"Flecha arriba","Down arrow":"Flecha abajo","Left arrow":"Flecha izquierda","Right arrow":"Flecha derecha","Page up":"Retroceder p\xE1gina","Page down":"Avanzar p\xE1gina"},fr:{Shift:"Maj",Enter:"Entr\xE9e",Esc:"\xC9chap",Space:"Espace",Backspace:"Retour arri\xE8re",Del:"Suppr",Home:"D\xE9but",End:"Fin",PgUp:"Pg pr\xE9c",PgDn:"Pg suiv",Command:"Commande",Control:"Contr\xF4le",Option:"Option",Return:"Retour",Escape:"\xC9chappement",Delete:"Supprimer","Forward delete":"Supprimer vers l'avant","Up arrow":"Fl\xE8che vers le haut","Down arrow":"Fl\xE8che vers le bas","Left arrow":"Fl\xE8che vers la gauche","Right arrow":"Fl\xE8che vers la droite","Page up":"Page pr\xE9c\xE9dente","Page down":"Page suivante"},de:{Ctrl:"Strg",Shift:"Umschalt",Space:"Leertaste",Backspace:"R\xFCcktaste",Del:"Entf",Home:"Pos1",End:"Ende",PgUp:"Bild\u2191",PgDn:"Bild\u2193",Command:"Befehl",Control:"Steuerung",Option:"Wahl",Return:"Zeilenschalter",Escape:"Escape",Delete:"L\xF6schen","Forward delete":"Entfernen","Up arrow":"Pfeil nach oben","Down arrow":"Pfeil nach unten","Left arrow":"Pfeil nach links","Right arrow":"Pfeil nach rechts","Page up":"Bild auf","Page down":"Bild ab"},it:{Shift:"Maiusc",Enter:"Invio",Space:"Spazio",Del:"Canc",Home:"Inizio",End:"Fine",PgUp:"Pag\u2191",PgDn:"Pag\u2193",Command:"Comando",Control:"Controllo",Option:"Opzione",Return:"Invio",Escape:"Esc",Delete:"Elimina","Forward delete":"Canc","Up arrow":"Freccia su","Down arrow":"Freccia gi\xF9","Left arrow":"Freccia sinistra","Right arrow":"Freccia destra","Page up":"Pagina su","Page down":"Pagina gi\xF9"}},xr=new Set(["ar","he","fa","ur"]),Ta="en",St=null,ua=new Set,Sa=typeof document>"u",bi=null,vi=()=>bi??(bi=(0,jt.createContext)(null));function Ht(e){if(!e)return null;let t=String(e).replace("_","-").toLowerCase(),a=Object.keys(qt);return a.find(n=>n.toLowerCase()===t)??a.find(n=>n.toLowerCase().split("-")[0]===t.split("-")[0])??null}function Oe(){if(Sa){let a=null;try{a=(0,jt.useContext)(vi())}catch{}return a??St??Ta}if(St)return St;let e=document.documentElement.lang,t=typeof navigator<"u"?navigator.language:"";return Ht(e)??Ht(t)??Ta}function Ra(e){let t=Ht(e);return!t||t===St?Oe():(St=t,ua.forEach(a=>a()),St)}function Aa(){return Object.keys(qt)}function za(e,t,a){qt[e]={...qt[e]??{},...t},a&&(Ca[e]={...Ca[e]??{},...a}),ua.forEach(n=>n())}function la(e=Oe()){return xr.has(String(e).toLowerCase().split("-")[0])}function Z(e,t){let a=Oe(),n=qt[a]?.[e]??qt[Ta][e];if(n==null)return e;if(typeof n=="object"){let i="other";try{i=new Intl.PluralRules(a).select(Number(t?.count))}catch{}n=n[i]??n.other??""}return t?n.replace(/\{(\w+)\}/g,(i,r)=>{let o=t[r];return o==null?i:r==="count"&&typeof o=="number"?Vt(o):String(o)}):n}function Pa(e){return Ca[Oe()]?.[e]??e}function Vt(e,t){try{return new Intl.NumberFormat(Oe(),t).format(e)}catch{return String(e)}}var _r=e=>(ua.add(e),()=>ua.delete(e));function Lt(){return(0,jt.useSyncExternalStore)(_r,Oe,Oe)}function Ia({locale:e,children:t,...a}){let n=Ht(e);!Sa&&n&&n!==St&&(St=n);let i=Lt(),r=Sa&&n?n:i,o=vi().Provider;return(0,La.jsx)(o,{value:r,children:(0,La.jsx)("div",{lang:r,dir:la(r)?"rtl":"ltr",style:{display:"contents"},...a,children:t},r)})}var Nt=$(he(),1),Se=$(ae(),1);function yi({name:e,src:t,size:a=32,shape:n,status:i,kind:r="person",seed:o,color:s,working:d,className:f,style:c,...b}){let[h,g]=(0,Nt.useState)(null),[C,L]=(0,Nt.useState)(null),y=r==="agent",v=ki.includes(a)?a:32,T=n==="circle"||n==="square"?n:y?"square":"circle",D=(o??e??"").trim(),x=!!t&&h!==t,I=x&&C===t,V=e?.trim(),p=b["aria-label"]??(V?i&&xi[i]?`${V}, ${Z("aui.avatar."+i)}`:V:void 0);return(0,Se.jsxs)(Se.Fragment,{children:[(0,Se.jsx)("style",{href:"ui-avatar-clean",precedence:"default",children:Ei}),(0,Se.jsxs)("span",{className:["ui-avtc",f].filter(Boolean).join(" "),"data-size":v,"data-shape":T,"data-kind":y?"agent":"person","data-hue":y||!D?void 0:yr(D),"data-ready":I?"":void 0,"data-working":y&&d?"":void 0,role:p?"img":void 0,"aria-label":p,"aria-hidden":p?void 0:!0,style:y&&s?{"--ui-avtc-mark":s,...c}:c,...b,children:[(0,Se.jsxs)("span",{className:"ui-avtc__face",children:[y?(0,Se.jsx)(Sr,{cells:Tr(D||"agent")}):(0,Se.jsx)(Nr,{name:e??""}),x&&(0,Se.jsx)("img",{className:"ui-avtc__img",src:t,alt:"",loading:"lazy",decoding:"async",draggable:!1,onLoad:()=>L(t),onError:()=>g(t),ref:k=>{k?.complete&&k.naturalWidth>0&&L(t)}})]}),i&&xi[i]&&(0,Se.jsx)("span",{className:"ui-avtc__status","data-status":i,"aria-hidden":"true"})]})]})}function wr({max:e=4,size:t=32,total:a,className:n,children:i,...r}){let o=Nt.Children.toArray(i).filter(Nt.isValidElement),s=ki.includes(t)?t:32,d=Math.max(1,Math.floor(Number.isFinite(e)?e:4)),f=Math.max(o.length,Math.floor(Number.isFinite(a)?a:0)),c=o.slice(0,d),b=f-c.length,h=c[c.length-1]?.props.shape??(c[c.length-1]?.props.kind==="agent"?"square":"circle");return(0,Se.jsxs)(Se.Fragment,{children:[(0,Se.jsx)("style",{href:"ui-avatar-clean",precedence:"default",children:Ei}),(0,Se.jsxs)("div",{role:"group",className:["ui-avtc__group",n].filter(Boolean).join(" "),"data-size":s,...r,children:[c.map(g=>g.type===yi||typeof g.type=="object"?(0,Nt.cloneElement)(g,{size:s}):g),b>0&&(0,Se.jsx)("span",{className:"ui-avtc__more","data-shape":h,role:"img","aria-label":Z("aui.avatar.more",{count:b}),children:b>99?"99+":`+${b}`})]})]})}var ki=[20,24,32,40],xi={online:"online",away:"away",busy:"busy"},yr=e=>{let t=7;for(let a of e)t=t*31+a.codePointAt(0)>>>0;return String(t%8)},da,_i=e=>{if(da===void 0){let t=Intl.Segmenter;da=t?new t(void 0,{granularity:"grapheme"}):null}return da?Array.from(da.segment(e),t=>t.segment):Array.from(e)},wi=/[\p{L}\p{N}]/u,kr=/\p{Extended_Pictographic}|\p{Regional_Indicator}/u,Er=/^(jr|sr|ii|iii|iv|vi|phd|md|esq)\.?$/i;function Mr(e){let t=e.trim().split(/\s+/).filter(Boolean);if(!t.length)return"";let a=_i(t[0])[0];if(a&&kr.test(a)&&!wi.test(a))return a;let n=t.filter((r,o,s)=>!(o>0&&o===s.length-1&&Er.test(r))).map(r=>_i(r).find(o=>wi.test(o))).filter(r=>!!r);return n.length?(n.length>1?n[0]+n[n.length-1]:n[0]).toLocaleUpperCase():a??""}function Nr({name:e}){let t=Mr(e);return(0,Se.jsx)("span",{className:"ui-avtc__initials",dir:"auto","aria-hidden":"true",children:t||(0,Se.jsxs)("svg",{className:"ui-avtc__anon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round",children:[(0,Se.jsx)("path",{d:"M20 21C19.713 17.269 16.729 14.315 12.995 14.066L12 14C11.645 14.01 11.313 14.023 11.001 14.038C7.3 14.219 4.284 17.306 4 21"}),(0,Se.jsx)("circle",{cx:"12",cy:"7",r:"4"})]})})}var Cr=[0,120,240,120,240,360,240,360,480],Tr=e=>{let t=0;for(let a of e)t=t*31+a.charCodeAt(0)>>>0;for(let a=0;a<64;a++){let n=t>>a%26&63,i=[0,1,2].flatMap(r=>{let o=n>>r*2&1,s=n>>r*2+1&1;return[o,s,o]});if(i.filter(Boolean).length>=5)return i;t=t*1103515245+12345>>>0}return[1,0,1,0,1,0,1,0,1]};function Sr({cells:e}){return(0,Se.jsx)("span",{className:"ui-avtc__mark","aria-hidden":"true",children:e.map((t,a)=>(0,Se.jsx)("i",{"data-on":t?"":void 0,style:{animationDelay:`${Cr[a]}ms`}},a))})}var Ei=`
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
`;var Mi=$(he(),1),Je=$(ae(),1);function Ha({tone:e="neutral",size:t="sm",dot:a,live:n,icon:i,count:r,max:o=99,className:s,children:d,...f}){let c=Lr.includes(e)?e:"neutral",b=t==="md"?"md":"sm",h=typeof r=="number"&&Number.isFinite(r),g=h?null:n||a?"dot":i!=null&&i!==!1?"icon":null;return!h&&!g&&(d==null||d===!1||d==="")?null:(0,Je.jsxs)(Je.Fragment,{children:[(0,Je.jsx)("style",{href:"ui-badge-clean",precedence:"default",children:Ir}),(0,Je.jsxs)("span",{className:["ui-bdgc",s].filter(Boolean).join(" "),"data-tone":c,"data-size":b,"data-count":h?"":void 0,"data-lead":g??void 0,...f,children:[g==="dot"&&(0,Je.jsx)("span",{className:"ui-bdgc__dot","data-live":n?"":void 0,"aria-hidden":"true"}),g==="icon"&&(0,Je.jsx)("span",{className:"ui-bdgc__icon","aria-hidden":"true",children:(0,Je.jsx)(zr,{icon:i})}),h?Rr(r,o):(0,Je.jsx)("span",{className:"ui-bdgc__label",children:d})]})]})}var Lr=["neutral","info","success","warning","danger","purple"],Rr=(e,t)=>{let a=Math.max(0,Math.floor(e)),n=Math.max(0,Math.floor(Number.isFinite(t)?t:99)),i=r=>new Intl.NumberFormat().format(r);return a>n?`${i(n)}+`:i(a)},Ar=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function zr({icon:e}){return Ar(e)?(0,Je.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...n}],i)=>(0,Mi.createElement)(t,{...n,key:String(a??i),..."strokeWidth"in n?{strokeWidth:Pr}:null}))}):(0,Je.jsx)(Je.Fragment,{children:e})}var Pr=2,Ir=`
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
`;var He=$(he(),1),oe=$(ae(),1);function Hr({items:e,separator:t="slash",maxItems:a=4,className:n,"aria-label":i=Z("aui.breadcrumb"),ref:r,...o}){let s=(0,He.useRef)(null),d=e.length,f=d>Math.max(2,a)?d-Math.max(2,a):0,[c,b]=(0,He.useState)(0),[,h]=(0,He.useState)(0),g=e.map(x=>x.label).join("\0")+`|${a}`,[C,L]=(0,He.useState)(g);C!==g&&(L(g),b(0));let y=Math.min(Math.max(0,d-2),f+c),v=e.slice(1,1+y);if((0,He.useLayoutEffect)(()=>{let x=s.current;!x||y>=d-2||Br(x)>x.clientWidth+1&&b(I=>I+1)}),(0,He.useEffect)(()=>{let x=s.current;if(!x||typeof ResizeObserver>"u")return;let I=x.clientWidth,V=new ResizeObserver(()=>{Math.abs(x.clientWidth-I)<1||(I=x.clientWidth,b(0),h(I))});return V.observe(x),()=>V.disconnect()},[d===0]),d===0)return null;let T=x=>(0,oe.jsx)("li",{className:"ui-bcrc__sep",role:"presentation","aria-hidden":"true",children:t==="slash"?"/":t==="chevron"?(0,oe.jsx)(qr,{}):t},x),D=[];return e.forEach((x,I)=>{if(I>0&&I<=y){I===1&&(D.push(T("s-more")),D.push((0,oe.jsx)("li",{className:"ui-bcrc__item",children:(0,oe.jsx)(Or,{items:v})},"more")));return}I>0&&D.push(T(`s-${I}`));let V=I===d-1;D.push((0,oe.jsx)("li",{className:"ui-bcrc__item","data-current":V||void 0,children:(0,oe.jsx)(Dr,{item:x,current:V})},`${I}-${x.label}`))}),(0,oe.jsxs)("nav",{...o,ref:r,"aria-label":i,className:["ui-bcrc",n].filter(Boolean).join(" "),"data-tight":y>=d-2&&d>2?"":void 0,children:[(0,oe.jsx)("style",{href:"ui-breadcrumb-clean",precedence:"default",children:Ur}),(0,oe.jsx)("ol",{ref:s,className:"ui-bcrc__list",children:D})]})}function Dr({item:e,current:t}){let a=(0,oe.jsxs)(oe.Fragment,{children:[e.icon!=null&&(0,oe.jsx)("span",{className:"ui-bcrc__icon","aria-hidden":"true",children:(0,oe.jsx)(Ni,{icon:e.icon})}),(0,oe.jsx)("span",{className:"ui-bcrc__label","data-label":"",dir:"auto",children:e.label})]});return t?(0,oe.jsx)("span",{className:"ui-bcrc__current","aria-current":"page",onPointerEnter:pa(e.label),children:a}):e.href?(0,oe.jsx)("a",{className:"ui-bcrc__link",href:e.href,onClick:e.onClick,onPointerEnter:pa(e.label),children:a}):e.onClick?(0,oe.jsx)("button",{type:"button",className:"ui-bcrc__link",onClick:e.onClick,onPointerEnter:pa(e.label),children:a}):(0,oe.jsx)("span",{className:"ui-bcrc__link","data-static":"",onPointerEnter:pa(e.label),children:a})}var pa=e=>t=>{let a=t.currentTarget.querySelector("[data-label]");a&&(a.scrollWidth>a.clientWidth+1?t.currentTarget.title=e:t.currentTarget.removeAttribute("title"))};function Br(e){let t=0;for(let a of Array.from(e.children)){let n=a.querySelector("[data-label]"),i=a.getBoundingClientRect().width;t+=n?i-n.getBoundingClientRect().width+Math.min(n.scrollWidth,Fr):i}return t}var Fr=200;function Or({items:e}){let t=(0,He.useId)(),[a,n]=(0,He.useState)(!1),i=(0,He.useRef)(null),r=(0,He.useRef)(null),o=()=>Array.from(r.current?.querySelectorAll("[role='menuitem']")??[]),s=c=>{n(!1),c&&i.current?.focus({preventScroll:!0})};(0,He.useLayoutEffect)(()=>{let c=r.current,b=i.current;if(!a||!c||!b)return;"showPopover"in c&&!c.matches(":popover-open")&&c.showPopover();let h=()=>Wr(c,b.getBoundingClientRect());return h(),o()[0]?.focus({preventScroll:!0}),window.addEventListener("resize",h),window.addEventListener("scroll",h,!0),()=>{window.removeEventListener("resize",h),window.removeEventListener("scroll",h,!0),"hidePopover"in c&&c.isConnected&&c.matches(":popover-open")&&c.hidePopover()}},[a]),(0,He.useEffect)(()=>{if(!a)return;let c=b=>{let h=b.target;!r.current?.contains(h)&&!i.current?.contains(h)&&n(!1)};return document.addEventListener("pointerdown",c,!0),()=>document.removeEventListener("pointerdown",c,!0)},[a]);let d=c=>{let b=o(),h=b.indexOf(document.activeElement),g=C=>b[(C+b.length)%b.length]?.focus();if(c.key==="ArrowDown")g(h+1);else if(c.key==="ArrowUp")g(h-1);else if(c.key==="Home")g(0);else if(c.key==="End")g(b.length-1);else if(c.key==="Escape")s(!0);else return c.key==="Tab"?n(!1):void 0;c.preventDefault(),c.stopPropagation()},f=c=>b=>{c.onClick?.(b),s(!c.href)};return(0,oe.jsxs)(oe.Fragment,{children:[(0,oe.jsx)("button",{ref:i,type:"button",className:"ui-bcrc__more","aria-label":Z("aui.showMoreCrumbs",{count:e.length}),"aria-haspopup":"menu","aria-expanded":a,"aria-controls":a?`${t}-menu`:void 0,title:e.map(c=>c.label).join(" / "),onClick:()=>n(c=>!c),onKeyDown:c=>{c.key==="ArrowDown"&&!a&&(c.preventDefault(),n(!0))},children:(0,oe.jsx)(jr,{})}),a&&(0,oe.jsx)("div",{ref:r,id:`${t}-menu`,className:"ui-bcrc__menu",role:"menu","aria-label":Z("aui.moreCrumbs"),popover:"manual",onKeyDown:d,children:e.map((c,b)=>{let h=(0,oe.jsxs)(oe.Fragment,{children:[(0,oe.jsx)("span",{className:"ui-bcrc__menu-icon","aria-hidden":"true",children:c.icon!=null?(0,oe.jsx)(Ni,{icon:c.icon}):(0,oe.jsx)(Vr,{})}),(0,oe.jsx)("span",{className:"ui-bcrc__menu-label",dir:"auto",children:c.label})]}),g={"--depth":Math.min(b,3)};return c.href?(0,oe.jsx)("a",{role:"menuitem",tabIndex:-1,className:"ui-bcrc__menu-item",style:g,href:c.href,title:c.label,onClick:f(c),children:h},b):(0,oe.jsx)("button",{type:"button",role:"menuitem",tabIndex:-1,className:"ui-bcrc__menu-item",style:g,title:c.label,"aria-disabled":c.onClick?void 0:!0,onClick:c.onClick?f(c):void 0,children:h},b)})})]})}function Wr(e,t){let i=document.documentElement.clientWidth||window.innerWidth,r=window.innerHeight;e.style.maxHeight="";let o=e.offsetWidth,s=e.offsetHeight,d=r-t.bottom-6-8,f=t.top-6-8,c=d>=s||d>=f,b=Math.max(120,Math.min(s,c?d:f)),g=getComputedStyle(e).direction==="rtl"?t.right-o:t.left-4;g=Math.min(Math.max(8,g),i-8-o),e.style.top=`${Math.round(c?t.bottom+6:t.top-6-b)}px`,e.style.left=`${Math.round(g)}px`,s>b&&(e.style.maxHeight=`${b}px`),e.dataset.side=c?"bottom":"top"}var $r=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function Ni({icon:e}){return $r(e)?(0,oe.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...n}],i)=>(0,He.createElement)(t,{...n,key:String(a??i)}))}):(0,oe.jsx)(oe.Fragment,{children:e})}function qr(){return(0,oe.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:(0,oe.jsx)("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function jr(){return(0,oe.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","aria-hidden":"true",children:(0,oe.jsx)("path",{d:"M6 12.5V12m12 .5V12m-6 .5V12m-5 .5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Zm12 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0Zm-6 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"})})}function Vr(){return(0,oe.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:[(0,oe.jsx)("path",{d:"M19 15h-7c-3.77 0-5.66 0-6.83-1.17C4 12.66 4 10.77 4 7V4"}),(0,oe.jsx)("path",{d:"M15 20s5-3.68 5-5-5-5-5-5"})]})}var Ur=`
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
`;var ct=$(he(),1),Qe=$(ae(),1);function Si({variant:e="primary",size:t="md",loading:a=!1,icon:n,iconRight:i,children:r,className:o,disabled:s,onClick:d,onPointerEnter:f,type:c="button",ref:b,...h}){let g=typeof r=="string"?r:void 0,C=r!=null&&r!==!1&&r!=="",L=!C&&!!(n||i),y=Kr.includes(e)?e:"primary",v=Gr.includes(t)?t:"md",T=(0,ct.useRef)(null),D=(0,ct.useRef)(0),[x,I]=(0,ct.useState)(!1);(0,ct.useEffect)(()=>I(!0),[]);let V=g??"label",p=a&&n?"spinner":Ti(n),k=Ti(i),R=`${V}|${p}|${k}`,M=(0,ct.useRef)(R);return(0,ct.useLayoutEffect)(()=>{let z=T.current;if(!z)return;let u=z.getBoundingClientRect().width,m=D.current,_=M.current!==R;D.current=u,M.current=R,!(!_||!m||Math.abs(m-u)<.5)&&(window.matchMedia("(prefers-reduced-motion: reduce)").matches||z.animate([{width:`${m}px`,whiteSpace:"nowrap"},{width:`${u}px`,whiteSpace:"nowrap"}],{duration:480,easing:"cubic-bezier(0.25, 1, 0.5, 1)"}))}),(0,Qe.jsxs)(Qe.Fragment,{children:[(0,Qe.jsx)("style",{href:"ui-button-clean",precedence:"default",children:Zr}),(0,Qe.jsxs)("button",{type:c,className:["ui-buttonc",o].filter(Boolean).join(" "),"data-variant":y,"data-size":v,"data-loading":a||void 0,"data-icon-only":L||void 0,"data-icon-left":!L&&!!n||void 0,"data-icon-right":!L&&!!i||void 0,"data-ready":x||void 0,ref:z=>{T.current=z,typeof b=="function"?b(z):b&&(b.current=z)},disabled:s,"aria-busy":a||void 0,"aria-disabled":a||void 0,onClick:z=>{if(a){z.preventDefault();return}d?.(z)},onPointerEnter:z=>{let u=z.currentTarget.querySelector(".ui-buttonc__label");u&&g&&!h.title&&(u.title=u.scrollWidth>u.clientWidth+1?g:""),f?.(z)},...h,children:[n&&(0,Qe.jsx)("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:Ci,children:a?(0,Qe.jsx)(Xr,{}):n},`icon-${p}`),C&&(0,Qe.jsx)("span",{className:"ui-buttonc__label","data-text":g,dir:"auto",children:r},`label-${V}`),i&&(0,Qe.jsx)("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:Ci,children:i},`icon-right-${k}`)]})]})}var Kr=["primary","secondary","ghost","destructive"],Gr=["sm","md","lg"],Ci=e=>{e.target instanceof HTMLImageElement&&(e.target.style.visibility="hidden")},Xr=()=>(0,Qe.jsxs)("svg",{className:"ui-buttonc__spinner",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",children:[(0,Qe.jsx)("circle",{cx:"12",cy:"12",r:"8.5",opacity:.2}),(0,Qe.jsx)("path",{d:"M12 3.5a8.5 8.5 0 0 1 8.5 8.5"})]}),Da=new WeakMap,Yr=1;function Ti(e){if(!(0,ct.isValidElement)(e)||typeof e.type=="string")return 0;let t=e.type;return Da.has(t)||Da.set(t,Yr++),Da.get(t)}var Zr=`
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
`;var Ve=$(ae(),1);function Jr({as:e="div",interactive:t,selected:a,className:n,children:i,...r}){let o=["div","section","article","li"].includes(e)?e:"div";return(0,Ve.jsxs)(Ve.Fragment,{children:[(0,Ve.jsx)("style",{href:"ui-card-clean",precedence:"default",children:ao}),(0,Ve.jsx)(o,{className:["ui-crdc",n].filter(Boolean).join(" "),"data-interactive":t?"":void 0,"data-selected":a?"":void 0,...r,children:i})]})}function Qr({title:e,description:t,icon:a,action:n,titleAs:i="h3",className:r,children:o,...s}){let d=["h2","h3","h4","p"].includes(i)?i:"h3",f=c=>c!=null&&c!==!1&&c!=="";return(0,Ve.jsxs)("div",{className:["ui-crdc__head",r].filter(Boolean).join(" "),...s,children:[f(a)&&(0,Ve.jsx)("span",{className:"ui-crdc__icon",children:a}),(0,Ve.jsxs)("div",{className:"ui-crdc__titles",children:[f(e)&&(0,Ve.jsx)(d,{className:"ui-crdc__title",children:e}),f(t)&&(0,Ve.jsx)("p",{className:"ui-crdc__desc",children:t}),o]}),f(n)&&(0,Ve.jsx)("div",{className:"ui-crdc__action",children:n})]})}function eo({className:e,...t}){return(0,Ve.jsx)("div",{className:["ui-crdc__body",e].filter(Boolean).join(" "),...t})}function to({className:e,...t}){return(0,Ve.jsx)("div",{className:["ui-crdc__foot",e].filter(Boolean).join(" "),...t})}var ao=`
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
`;var Ut=$(he(),1),Ue=$(ae(),1);function Li({label:e,description:t,indeterminate:a=!1,error:n,variant:i="plain",className:r,id:o,disabled:s,ref:d,"aria-describedby":f,...c}){let b=(0,Ut.useId)(),h=o??`${b}-input`,g=`${b}-desc`,C=`${b}-error`,L=(0,Ut.useRef)(null),y=n!=null&&typeof n!="boolean"&&n!=="";return(0,Ut.useEffect)(()=>{L.current&&(L.current.indeterminate=a)},[a]),(0,Ue.jsxs)("div",{className:["ui-chkc",r].filter(Boolean).join(" "),"data-variant":i==="card"?"card":"plain","data-invalid":n?!0:void 0,"data-disabled":s||void 0,children:[(0,Ue.jsx)("style",{href:"ui-checkbox-clean",precedence:"default",children:io}),(0,Ue.jsxs)("label",{className:"ui-chkc__row",htmlFor:h,children:[(0,Ue.jsxs)("span",{className:"ui-chkc__control",children:[(0,Ue.jsx)("input",{...c,ref:v=>{L.current=v,v&&(v.indeterminate=a),typeof d=="function"?d(v):d&&(d.current=v)},id:h,type:"checkbox",className:"ui-chkc__input",disabled:s,"aria-invalid":n?!0:void 0,"aria-describedby":[f,t?g:null,y?C:null].filter(Boolean).join(" ")||void 0,"data-indeterminate":a||void 0}),(0,Ue.jsx)("span",{className:"ui-chkc__box","aria-hidden":"true",children:(0,Ue.jsxs)("svg",{className:"ui-chkc__mark",viewBox:"0 0 16 16",width:"16",height:"16",children:[(0,Ue.jsx)("path",{className:"ui-chkc__tick",d:"M4 8.5 6.75 11.25 12 5",pathLength:1}),(0,Ue.jsx)("path",{className:"ui-chkc__dash",d:"M4.5 8h7",pathLength:1})]})})]}),(e!=null||t!=null)&&(0,Ue.jsxs)("span",{className:"ui-chkc__text",children:[e!=null&&(0,Ue.jsx)("span",{className:"ui-chkc__label",children:e}),t!=null&&(0,Ue.jsx)("span",{className:"ui-chkc__desc",id:g,children:t})]})]}),y&&(0,Ue.jsx)("p",{className:"ui-chkc__error",id:C,"aria-live":"polite",children:n})]})}var io=`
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
`;var ut=$(he(),1),Ae=$(ae(),1);function no({code:e,language:t,filename:a,showLineNumbers:n=!1,highlightLines:i,wrap:r=!1,maxHeight:o,copyable:s=!0,onCopy:d,className:f,style:c}){let b=typeof e=="string"?e:e==null?"":String(e),h=b.replace(/\r\n?/g,`
`).replace(/\n$/,""),g=so(t),C=(0,ut.useMemo)(()=>fo(po(h,g)),[h,g]),L=(0,ut.useMemo)(()=>new Set(Array.isArray(i)?i:[]),[i]),y=a||co(t),v=(0,ut.useRef)(null),[T,D]=(0,ut.useState)(!1),[x,I]=(0,ut.useState)(!1);(0,ut.useLayoutEffect)(()=>{let R=v.current;if(!R)return;let M=()=>D(R.scrollWidth>R.clientWidth+1||R.scrollHeight>R.clientHeight+1);M();let z=new ResizeObserver(M);return z.observe(R),R.firstElementChild&&z.observe(R.firstElementChild),()=>z.disconnect()},[h,r,o,n]),(0,ut.useEffect)(()=>{if(!x)return;let R=window.setTimeout(()=>I(!1),1400);return()=>window.clearTimeout(R)},[x]);let V=()=>go(b).then(R=>{R&&(I(!0),d?.(b))}),p=!!y||s,k=String(C.length).length;return(0,Ae.jsxs)("figure",{className:["ui-codec",f].filter(Boolean).join(" "),"data-wrap":r||void 0,"data-numbers":n||void 0,style:{...c,"--ui-codec-digits":k},children:[(0,Ae.jsx)("style",{href:"ui-code-block-clean",precedence:"default",children:ho}),p&&(0,Ae.jsxs)("figcaption",{className:"ui-codec__head",children:[(0,Ae.jsx)("span",{className:"ui-codec__label",dir:"auto",title:y||void 0,children:y}),s&&(0,Ae.jsxs)("button",{type:"button",className:"ui-codec__copy","data-copied":x||void 0,"aria-label":x?Z("aui.copied"):Z("aui.copyCode"),title:x?Z("aui.copied"):Z("aui.copyCode"),onClick:V,children:[(0,Ae.jsxs)("svg",{className:"ui-codec__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[(0,Ae.jsx)("rect",{x:"5.5",y:"5.5",width:"8.5",height:"8.5",rx:"2"}),(0,Ae.jsx)("path",{d:"M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25"})]}),(0,Ae.jsx)("svg",{className:"ui-codec__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:(0,Ae.jsx)("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9"})})]})]}),s&&(0,Ae.jsx)("span",{className:"ui-codec__sr",role:"status",children:x?Z("aui.copied"):""}),(0,Ae.jsx)("div",{ref:v,className:"ui-codec__scroll",style:o!=null?{maxHeight:o}:void 0,tabIndex:T?0:void 0,role:T?"region":void 0,"aria-label":T?Z("aui.codeRegion",{label:y||Z("aui.code")}):void 0,children:(0,Ae.jsx)("pre",{className:"ui-codec__pre",dir:"ltr",children:(0,Ae.jsx)("code",{className:"ui-codec__code",children:C.map((R,M)=>(0,Ae.jsxs)("span",{className:"ui-codec__line","data-marked":L.has(M+1)||void 0,children:[n&&(0,Ae.jsx)("span",{className:"ui-codec__ln","aria-hidden":"true",children:M+1}),(0,Ae.jsx)("span",{className:"ui-codec__text",children:R.map(([z,u],m)=>z?(0,Ae.jsx)("span",{className:`ui-codec__t-${z}`,children:u},m):u)})]},M))})})})]})}var ro={ts:"js",tsx:"js",typescript:"js",js:"js",jsx:"js",javascript:"js",mjs:"js",cjs:"js",json:"json",jsonc:"json",bash:"bash",sh:"bash",shell:"bash",zsh:"bash",console:"bash",python:"python",py:"python"},oo={ts:"TypeScript",typescript:"TypeScript",tsx:"TSX",js:"JavaScript",javascript:"JavaScript",jsx:"JSX",mjs:"JavaScript",cjs:"JavaScript",json:"JSON",jsonc:"JSON",bash:"Bash",sh:"Shell",shell:"Shell",zsh:"Zsh",console:"Terminal",python:"Python",py:"Python"},so=e=>e?ro[e.toLowerCase()]??null:null,co=e=>e?oo[e.toLowerCase()]??e:"",Ba="(?![\\s\\S])",Ri=`\\/\\*[\\s\\S]*?(?:\\*\\/|${Ba})`,uo={js:[["com",`\\/\\/[^\\n]*|${Ri}`],["str","\"(?:[^\"\\\\\\n]|\\\\.)*\"?|'(?:[^'\\\\\\n]|\\\\.)*'?|`(?:[^`\\\\]|\\\\[\\s\\S])*`?"],["num","\\b0[xXbBoO][\\da-fA-F_]+n?\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?n?\\b"],["lit","\\b(?:true|false|null|undefined|NaN|Infinity)\\b"],["kw","\\b(?:abstract|as|async|await|break|case|catch|class|const|continue|debugger|declare|default|delete|do|else|enum|export|extends|finally|for|from|function|if|implements|import|in|instanceof|interface|keyof|let|new|of|private|protected|public|readonly|return|satisfies|static|super|switch|this|throw|try|type|typeof|var|void|while|with|yield)\\b"],["fn","(?<![\\w$])[A-Za-z_$][\\w$]*(?=\\s*\\()"]],json:[["com",`\\/\\/[^\\n]*|${Ri}`],["key",'"(?:[^"\\\\\\n]|\\\\.)*"(?=\\s*:)'],["str",'"(?:[^"\\\\\\n]|\\\\.)*"?'],["num","-?\\b\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b"],["lit","\\b(?:true|false|null)\\b"]],bash:[["com","(?<![^\\s;|&(])#[^\\n]*"],["str",`"(?:[^"\\\\]|\\\\[\\s\\S])*"?|'[^']*'?`],["var","\\$\\{[^}\\n]*\\}?|\\$[A-Za-z_]\\w*|\\$[0-9@#?*$!-]"],["kw","\\b(?:if|then|else|elif|fi|for|in|do|done|while|until|case|esac|function|return|export|local|readonly|unset|exit)\\b"],["fn","(?<=^[ \\t]*|[|;&(][ \\t]*)[A-Za-z_.\\/~][\\w.\\/~+-]*(?![\\w=])"]],python:[["com","#[^\\n]*"],["str",`(?:\\b[rRbBuUfF]{1,2})?(?:"""[\\s\\S]*?(?:"""|${Ba})|'''[\\s\\S]*?(?:'''|${Ba})|"(?:[^"\\\\\\n]|\\\\.)*"?|'(?:[^'\\\\\\n]|\\\\.)*'?)`],["fn","@[A-Za-z_][\\w.]*"],["num","\\b0[xXoObB][\\da-fA-F_]+\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?j?\\b"],["lit","\\b(?:True|False|None|self|cls)\\b"],["kw","\\b(?:and|as|assert|async|await|break|case|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|match|nonlocal|not|or|pass|raise|return|try|while|with|yield)\\b"],["fn","\\b[A-Za-z_]\\w*(?=\\s*\\()"]]},Ai=new Map;function lo(e){let t=Ai.get(e);if(!t){let a=uo[e];t={re:new RegExp(a.map(([,n])=>`(${n})`).join("|"),"gm"),kinds:a.map(([n])=>n)},Ai.set(e,t)}return t}function po(e,t){if(!t||!e)return[[null,e]];let{re:a,kinds:n}=lo(t);a.lastIndex=0;let i=[],r=0,o;for(;o=a.exec(e);){if(!o[0]){a.lastIndex++;continue}o.index>r&&i.push([null,e.slice(r,o.index)]);let s=o.findIndex((d,f)=>f>0&&d!==void 0);i.push([n[s-1]??null,o[0]]),r=o.index+o[0].length}return r<e.length&&i.push([null,e.slice(r)]),i}function fo(e){let t=[[]];for(let[a,n]of e)n.split(`
`).forEach((i,r)=>{r&&t.push([]),i&&t[t.length-1].push([a,i])});return t}async function go(e){try{return await navigator.clipboard.writeText(e),!0}catch{let t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.cssText="position:fixed;opacity:0;pointer-events:none",document.body.appendChild(t),t.select();let a=!1;try{a=document.execCommand("copy")}catch{a=!1}return t.remove(),a}}var ho=`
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
`;var ke=$(he(),1),Ee=$(ae(),1);function mo({open:e,defaultOpen:t,onOpenChange:a,trigger:n,title:i,description:r,size:o="md",width:s,initialFocus:d,contained:f,children:c,footer:b,closeOnBackdrop:h=!0,closeButton:g=!0,closeLabel:C=Z("aui.close"),...L}){let[y,v,T]=Ii(e,t,a);return(0,Ee.jsxs)(Ee.Fragment,{children:[Hi(n,y,v,T),(0,Ee.jsx)(Pi,{...L,open:y,onDismiss:()=>v(!1),title:i,description:r,size:o,width:s,initialFocus:d,contained:f,closeOnBackdrop:h,opener:T,close:g?{label:C,onClick:()=>v(!1)}:void 0,footer:b,children:c})]})}function bo({open:e,defaultOpen:t,onOpenChange:a,trigger:n,title:i,description:r,size:o="sm",width:s,initialFocus:d,contained:f,children:c,confirmLabel:b=Z("aui.confirm"),cancelLabel:h=Z("aui.cancel"),onConfirm:g,onCancel:C,danger:L,...y}){let[v,T,D]=Ii(e,t,a),[x,I]=(0,ke.useState)(!1),V=(0,ke.useRef)(null),p=()=>{x||(C?.(),T(!1))},k=async()=>{if(x)return;let R=g?.();if(!R||typeof R.then!="function")return T(!1);I(!0);try{await R,T(!1)}catch{}finally{I(!1)}};return(0,Ee.jsxs)(Ee.Fragment,{children:[Hi(n,v,T,D),(0,Ee.jsx)(Pi,{...y,alert:!0,open:v,onDismiss:p,title:i,description:r,size:o,width:s,initialFocus:d??V,contained:f,closeOnBackdrop:!1,busy:x,opener:D,footer:(0,Ee.jsxs)(Ee.Fragment,{children:[(0,Ee.jsx)("button",{ref:V,type:"button",className:"ui-dlgc__btn",disabled:x,onClick:p,children:h}),(0,Ee.jsxs)("button",{type:"button",className:"ui-dlgc__btn","data-tone":L?"danger":"primary","data-busy":x||void 0,"aria-disabled":x||void 0,onClick:k,children:[(0,Ee.jsx)("span",{className:"ui-dlgc__btn-label",children:b}),x&&(0,Ee.jsx)("span",{className:"ui-dlgc__spin","aria-hidden":"true"})]})]}),children:c})]})}var Oa=200;function Pi({open:e,onDismiss:t,title:a,description:n,size:i="md",width:r,initialFocus:o,contained:s,closeOnBackdrop:d,opener:f,alert:c,busy:b,close:h,footer:g,children:C,className:L,style:y,...v}){let T=(0,ke.useId)(),D=`${T}-title`,x=`${T}-desc`,I=(0,ke.useRef)(null),V=(0,ke.useRef)(null),p=(0,ke.useRef)(t);p.current=t;let k=(0,ke.useRef)(b);k.current=b;let R=(0,ke.useRef)(e),[M,z]=(0,ke.useState)(e),[u,m]=(0,ke.useState)(!1),[_,q]=(0,ke.useState)(e);e!==_&&(q(e),e?(z(!0),m(!1)):M&&m(!0)),(0,ke.useEffect)(()=>{if(!u)return;let E=window.setTimeout(()=>{z(!1),m(!1)},zi()?0:Oa);return()=>window.clearTimeout(E)},[u]),(0,ke.useLayoutEffect)(()=>{let E=I.current;if(!M||!E)return;let B=f.current??document.activeElement;f.current=null;let G=!s;E.open||(G?E.showModal():E.show()),G&&_o(),(G||!R.current)&&(o?.current??E.querySelector("[data-autofocus]")??Fa(E.querySelector(".ui-dlgc__body"))??Fa(E.querySelector(".ui-dlgc__foot"))??Fa(E)??V.current)?.focus({preventScroll:!0}),R.current=!1;let O=Y=>{Y.preventDefault(),k.current||p.current()},W=()=>{if(!E.open){if(!k.current)return p.current();G?E.showModal():E.show()}},U=Y=>{Y.key==="Escape"&&(Y.stopPropagation(),!G&&!Y.defaultPrevented&&O(Y)),Y.key==="Tab"&&!G&&xo(Y,E)};return E.addEventListener("cancel",O),E.addEventListener("close",W),E.addEventListener("keydown",U),()=>{E.removeEventListener("cancel",O),E.removeEventListener("close",W),E.removeEventListener("keydown",U);let Y=E.contains(document.activeElement);E.open&&E.close(),G&&wo();let N=document.activeElement;B?.isConnected&&(Y||!N||N===document.body)&&B.focus({preventScroll:!0})}},[M]);let w=(0,ke.useRef)(!1),H=E=>{let B=w.current&&E.target===E.currentTarget;if(w.current=!1,!(!B||u)){if(d&&!b)return p.current();zi()||V.current?.animate([{transform:"scale(1)"},{transform:"scale(1.012)"},{transform:"scale(1)"}],{duration:240,easing:"ease-out"})}};if(!M)return null;let S=r!=null?{"--ui-dlgc-w":typeof r=="number"?`${r}px`:r}:void 0;return(0,Ee.jsxs)("dialog",{...v,ref:I,className:["ui-dlgc",L].filter(Boolean).join(" "),style:y,role:c?"alertdialog":v.role,"aria-modal":s?!0:void 0,"aria-labelledby":D,"aria-describedby":fa(n)?x:v["aria-describedby"],"aria-busy":b||void 0,"data-contained":s||void 0,"data-leaving":u||void 0,onPointerDown:E=>w.current=E.target===E.currentTarget,onClick:H,children:[(0,Ee.jsx)("style",{href:"ui-dialog-clean",precedence:"default",children:yo}),(0,Ee.jsxs)("div",{ref:V,className:"ui-dlgc__panel","data-size":i,"data-alert":c||void 0,tabIndex:-1,style:S,children:[(0,Ee.jsxs)("div",{className:"ui-dlgc__head",children:[(0,Ee.jsxs)("div",{className:"ui-dlgc__heading",children:[(0,Ee.jsx)("h2",{className:"ui-dlgc__title",id:D,children:a}),fa(n)&&(0,Ee.jsx)("p",{className:"ui-dlgc__desc",id:x,children:n})]}),h&&(0,Ee.jsx)("button",{type:"button",className:"ui-dlgc__close","aria-label":h.label,title:h.label,onClick:h.onClick,children:(0,Ee.jsx)("svg",{viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",focusable:"false",children:(0,Ee.jsx)("path",{d:"M18 6L6.00081 17.9992M17.9992 18L6 6.00085",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round"})})})]}),fa(C)&&(0,Ee.jsx)("div",{className:"ui-dlgc__body",children:C}),fa(g)&&(0,Ee.jsx)("div",{className:"ui-dlgc__foot",children:g})]})]})}function Ii(e,t,a){let[n,i]=(0,ke.useState)(t??!1),r=(0,ke.useRef)(null),o=e!==void 0,s=o?e:n;return[s,f=>{f!==s&&(o||i(f),a?.(f))},r]}function Hi(e,t,a,n){return e&&!(0,ke.isValidElement)(e)&&(e=ke.Children.toArray(e)[0]),(0,ke.isValidElement)(e)?(0,ke.cloneElement)(e,{"aria-haspopup":"dialog","aria-expanded":t,onClick:i=>{e.props.onClick?.(i),!i.defaultPrevented&&(n.current=i.currentTarget,a(!0))}}):null}var fa=e=>e!=null&&typeof e!="boolean"&&e!=="",zi=()=>typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,vo="input, textarea, select, button, [href], [tabindex], [contenteditable='true']",Di=e=>e?[...e.querySelectorAll(vo)].filter(t=>t.tabIndex>=0&&!t.disabled&&t.getClientRects().length>0):[],Fa=e=>Di(e)[0]??null;function xo(e,t){let a=Di(t);if(!a.length)return e.preventDefault();let n=a[0],i=a[a.length-1],r=document.activeElement,o=!r||!a.includes(r);e.shiftKey&&(r===n||o)?(e.preventDefault(),i.focus()):!e.shiftKey&&(r===i||o)&&(e.preventDefault(),n.focus())}var Wa=0,ea=null;function _o(){if(Wa++>0)return;let e=document.documentElement,t=window.innerWidth-e.clientWidth;ea={overflow:e.style.overflow,gutter:e.style.scrollbarGutter},e.style.overflow="hidden",t>0&&(e.style.scrollbarGutter="stable")}function wo(){if(--Wa>0||!ea)return;Wa=0;let e=document.documentElement;e.style.overflow=ea.overflow,e.style.scrollbarGutter=ea.gutter,ea=null}var yo=`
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
.ui-dlgc[data-leaving] { pointer-events: none; animation: ui-dlgc-scrim-out ${Oa}ms ease both; }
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
  .ui-dlgc[data-leaving] .ui-dlgc__panel { animation: ui-dlgc-sheet-out ${Oa}ms cubic-bezier(0.4, 0, 1, 1) both; }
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
`;var be=$(he(),1),fe=$(ae(),1);function ko({trigger:e,items:t,align:a="start",side:n="bottom",title:i,header:r,open:o,defaultOpen:s=!1,onOpenChange:d,menuClassName:f,width:c,empty:b=Z("aui.nothingHere"),className:h,"aria-label":g}){let C=(0,be.useId)(),L=`${C}-trigger`,y=`${C}-menu`,v=`${C}-title`,[T,D]=(0,be.useState)(s),x=o??T,I=(0,be.useRef)(null),V=(0,be.useRef)(null),p=(0,be.useRef)("first"),k=(0,be.useRef)(!x);x||(k.current=!0);let R=(0,be.useRef)(L),M=Array.isArray(t)?t.filter(Boolean):[],z=S=>{S!==x&&(o===void 0&&D(S),d?.(S))},u=()=>Mo(I.current,V.current),m=S=>{S==="now"&&u()?.focus({preventScroll:!0}),z(!1),S===!0&&No(u())},_=S=>{p.current=S?.detail?"menu":"first",z(!x)};(0,be.useEffect)(()=>{let S=u();S&&(S.id||(S.id=L),S.hasAttribute("aria-haspopup")||S.setAttribute("aria-haspopup","menu"),R.current=S.id)},[]),(0,be.useLayoutEffect)(()=>{let S=V.current;if(!x||!S)return;Fi(S);let E=()=>I.current&&Wi(S,I.current.getBoundingClientRect(),n,a,10);E(),window.addEventListener("resize",E),window.addEventListener("scroll",E,!0);let B=typeof ResizeObserver>"u"?null:new ResizeObserver(E);return B?.observe(S),()=>{window.removeEventListener("resize",E),window.removeEventListener("scroll",E,!0),B?.disconnect(),Oi(S)}},[x,n,a]),(0,be.useEffect)(()=>{if(!x)return;let S=V.current?.querySelector(":scope > .ui-dmc__list"),E=p.current;if(!S||!k.current)return;if(E==="menu")return S.focus({preventScroll:!0});let B=ta(S),G=B.find(O=>O.getAttribute("aria-checked")==="true");Kt((E==="last"?B[B.length-1]:G??B[0])??S)},[x]),(0,be.useEffect)(()=>{if(!x)return;let S=E=>{I.current?.contains(E.target)||m(!1)};return document.addEventListener("pointerdown",S,!0),()=>document.removeEventListener("pointerdown",S,!0)});let q=S=>{x||S.key!=="ArrowDown"&&S.key!=="ArrowUp"||V.current?.contains(S.target)||(S.preventDefault(),p.current=S.key==="ArrowUp"?"last":"first",z(!0))},w=S=>{let E=S.relatedTarget;x&&E&&!I.current?.contains(E)&&m(!1)},H={id:L,"aria-haspopup":"menu","aria-expanded":x,"aria-controls":x?y:void 0,onClick:_};return(0,fe.jsxs)("span",{ref:I,className:["ui-dmc",h].filter(Boolean).join(" "),onKeyDown:q,onBlur:w,children:[(0,fe.jsx)("style",{href:"ui-dropdown-menu-clean",precedence:"default",children:Ro}),e({open:x,toggle:_,triggerProps:H}),x&&(0,fe.jsxs)("div",{ref:V,className:["ui-dmc__panel",f].filter(Boolean).join(" "),popover:"manual","data-side":n,"data-align":a,style:c!=null?{width:c,maxWidth:"calc(100vw - 16px)"}:void 0,children:[r,i&&(0,fe.jsx)("span",{className:"ui-dmc__title",id:v,children:i}),(0,fe.jsx)(Bi,{id:y,items:M,empty:b,labelledBy:i?v:g?void 0:R.current,label:i?void 0:g,onPick:()=>m(!0),onClose:m})]})]})}function Bi({id:e,items:t,empty:a,labelledBy:n,label:i,onPick:r,onClose:o,onBack:s}){let d=(0,be.useId)(),f=(0,be.useRef)(null),[c,b]=(0,be.useState)(null),[h,g]=(0,be.useState)(null),C=(0,be.useRef)(0),L=(0,be.useRef)(null),y=(0,be.useRef)({text:"",at:0});(0,be.useEffect)(()=>()=>window.clearTimeout(C.current),[]);let v=()=>{window.clearTimeout(C.current),L.current=null},T=(u,m,_)=>{window.clearTimeout(C.current),L.current=_,C.current=window.setTimeout(()=>{L.current=null,u()},m)},D=u=>f.current?.querySelector(`:scope > [data-index="${u}"]`)??null,x=(u,m)=>{v(),g(_=>_?.index===u?m?{index:u,focus:m}:_:{index:u,focus:m}),m&&h?.index===u&&Kt(ta(document.getElementById(`${d}-sub`)?.querySelector(".ui-dmc__list")??null)[0])},I=()=>{let u=h?.index;g(null),u!=null&&Kt(D(u))},V=(u,m)=>{let _=t[u];if(!(!_||_.disabled)){if(_.submenu){!m&&h?.index===u&&!h.focus?g(null):x(u,m);return}_.onSelect?.(),_.keepOpen||r()}},p=u=>{let m=Date.now();y.current.text=m-y.current.at>700?u:y.current.text+u,y.current.at=m;let _=y.current.text.toLowerCase(),q=ta(f.current),w=q.indexOf(document.activeElement),H=_.length===1?w+1:Math.max(w,0);for(let S=0;S<q.length;S++){let E=q[(H+S)%q.length];if((t[Number(E.dataset.index)]?.label??"").toLowerCase().startsWith(_))return Kt(E)}},k=u=>{let m=ta(f.current),_=m.indexOf(document.activeElement),q=_>=0?Number(m[_].dataset.index):-1,w=q>=0?t[q]:void 0,H=()=>{u.preventDefault(),u.stopPropagation()},S=E=>{H(),h&&g(null),m.length&&Kt(m[(E+m.length)%m.length])};switch(u.key){case"ArrowDown":return S(_+1);case"ArrowUp":return S(_<0?-1:_-1);case"Home":case"PageUp":return S(0);case"End":case"PageDown":return S(-1);case"ArrowRight":w?.submenu&&(H(),x(q,!0));return;case"ArrowLeft":s&&(H(),s());return;case"Escape":return H(),s?s():o("now");case"Enter":case" ":return H(),u.key===" "&&Date.now()-y.current.at<700?p(" "):V(q,!0);case"Tab":return o("now");default:u.key.length===1&&!u.metaKey&&!u.ctrlKey&&!u.altKey&&(H(),p(u.key))}},R=u=>{let m=u.target;if(m===f.current||m.parentElement!==f.current)return b(null);b({top:m.offsetTop,height:m.offsetHeight,danger:m.hasAttribute("data-danger")})},M=u=>{let m=u.relatedTarget;(!m||m.parentElement!==f.current)&&b(null)},z=h?t[h.index]?.submenu:void 0;return(0,fe.jsxs)(fe.Fragment,{children:[(0,fe.jsxs)("div",{ref:f,id:e,className:"ui-dmc__list",role:"menu","aria-orientation":"vertical","aria-labelledby":n,"aria-label":i,tabIndex:-1,onKeyDown:k,onFocus:R,onBlur:M,onPointerLeave:()=>{v(),f.current?.contains(document.activeElement)&&document.activeElement!==f.current&&f.current?.focus({preventScroll:!0})},children:[c&&(0,fe.jsx)("span",{className:"ui-dmc__glow","aria-hidden":"true","data-danger":c.danger||void 0,style:{transform:`translateY(${c.top}px)`,height:c.height}}),t.length===0&&(0,fe.jsx)("span",{className:"ui-dmc__empty",children:a}),t.map((u,m)=>{let _=u.checked!==void 0&&!u.submenu,q=_?u.type==="checkbox"?"menuitemcheckbox":"menuitemradio":"menuitem",w=h?.index===m;return(0,fe.jsxs)(be.Fragment,{children:[u.divider&&m>0&&(0,fe.jsx)("span",{className:"ui-dmc__sep",role:"separator"}),(0,fe.jsxs)("div",{className:"ui-dmc__item",role:q,tabIndex:-1,"data-index":m,"aria-checked":_?!!u.checked:void 0,"aria-disabled":u.disabled||void 0,"aria-haspopup":u.submenu?"menu":void 0,"aria-expanded":u.submenu?w:void 0,"aria-controls":u.submenu&&w?`${d}-sub-list`:void 0,"data-danger":u.danger||void 0,"data-rich":u.description?"":void 0,"data-open":w||void 0,onPointerDown:H=>H.preventDefault(),onPointerMove:H=>{let S=H.currentTarget;if(u.disabled){document.activeElement!==f.current&&f.current?.focus({preventScroll:!0});return}document.activeElement!==S&&S.focus({preventScroll:!0}),u.submenu?w?v():L.current!==m&&T(()=>x(m,!1),90,m):h?L.current!==-1&&T(()=>g(null),220,-1):v()},onClick:H=>V(m,H.detail===0),children:[(u.logo||u.icon)&&(0,fe.jsx)("span",{className:"ui-dmc__icon","data-logo":u.logo?"":void 0,"aria-hidden":"true",children:u.logo??(0,fe.jsx)(To,{icon:u.icon})}),(0,fe.jsxs)("span",{className:"ui-dmc__label",children:[(0,fe.jsx)("span",{className:"ui-dmc__text",title:u.label,children:u.label}),u.description&&(0,fe.jsx)("span",{className:"ui-dmc__desc",title:u.description,children:u.description})]}),u.shortcut&&(0,fe.jsx)("kbd",{className:"ui-dmc__kbd",children:u.shortcut}),u.submenu&&(0,fe.jsx)("span",{className:"ui-dmc__more","aria-hidden":"true",children:(0,fe.jsx)(So,{})}),_&&(0,fe.jsx)("span",{className:"ui-dmc__check","aria-hidden":"true",children:u.checked&&(0,fe.jsx)(Lo,{})})]})]},`${m}-${u.label}`)})]}),h&&z&&(0,fe.jsx)(Eo,{id:`${d}-sub`,listId:`${d}-sub-list`,row:()=>D(h.index),items:z,focus:h.focus,label:t[h.index]?.label,onEnter:()=>v(),onBack:I,onPick:r,onClose:o})]})}function Eo({id:e,listId:t,row:a,items:n,focus:i,label:r,onEnter:o,onBack:s,onPick:d,onClose:f}){let c=(0,be.useRef)(null);return(0,be.useLayoutEffect)(()=>{let b=c.current;if(!b)return;Fi(b);let h=()=>{let g=a()?.getBoundingClientRect();g&&Wi(b,new DOMRect(g.left-4,g.top-4,g.width+8,g.height+8),"right","start",4)};return h(),window.addEventListener("resize",h),window.addEventListener("scroll",h,!0),()=>{window.removeEventListener("resize",h),window.removeEventListener("scroll",h,!0),Oi(b)}},[]),(0,be.useEffect)(()=>{i&&Kt(ta(c.current?.querySelector(".ui-dmc__list")??null)[0])},[i]),(0,fe.jsx)("div",{ref:c,id:e,className:"ui-dmc__panel","data-sub":"",popover:"manual",onPointerEnter:o,children:(0,fe.jsx)(Bi,{id:t,items:n,label:r,onPick:d,onClose:f,onBack:s})})}var ta=e=>e?[...e.querySelectorAll(':scope > [role^="menuitem"]:not([aria-disabled="true"])')]:[];function Kt(e){e&&(e.focus({preventScroll:!0}),e.scrollIntoView?.({block:"nearest"}))}function Mo(e,t){if(!e)return null;let a=e.querySelectorAll("button, [href], input, [tabindex]");for(let n of a)if(!t?.contains(n))return n;return null}var No=e=>window.setTimeout(()=>{let t=document.activeElement;e?.isConnected&&(!t||t===document.body)&&e.focus({preventScroll:!0})});function Fi(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function Oi(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function Wi(e,t,a,n,i){e.style.setProperty("--ui-dmc-trigger-w",`${Math.round(t.width)}px`);let o=document.documentElement.clientWidth||window.innerWidth,s=window.innerHeight;e.style.maxHeight="";let d=e.offsetWidth,f=e.offsetHeight,c={bottom:s-t.bottom-i-8,top:t.top-i-8,right:o-t.right-i-8,left:t.left-i-8},b={top:"bottom",bottom:"top",left:"right",right:"left"},h=a,g=n,C,L,y=h==="top"||h==="bottom";if(c[h]<(y?f:d)&&c[b[h]]>c[h]&&(h=b[h]),!y&&c[h]<d)h="bottom",C=t.bottom-2,L=Math.min(Math.max(8,t.left+16),o-8-d),e.style.maxHeight=`${Math.max(120,s-C-8)}px`;else if(h==="top"||h==="bottom"){let v=Math.min(f,Math.max(120,c[h]));C=h==="bottom"?t.bottom+i:t.top-i-v,L=g==="start"?t.left:t.right-d,g==="start"&&L+d>o-8&&t.right-d>=8?(g="end",L=t.right-d):g==="end"&&L<8&&t.left+d<=o-8&&(g="start",L=t.left),L=Math.min(Math.max(8,L),o-8-d),f>v&&(e.style.maxHeight=`${v}px`)}else L=h==="right"?t.right+i:t.left-i-d,C=g==="start"?t.top:t.bottom-f,C+f>s-8&&(C=Math.max(8,s-8-f)),C<8&&(C=8),f>s-16&&(e.style.maxHeight=`${s-16}px`);e.style.top=`${Math.round(C)}px`,e.style.left=`${Math.round(L)}px`,e.dataset.side=h,e.dataset.align=g}var Co=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function To({icon:e}){return Co(e)?(0,fe.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...n}],i)=>(0,be.createElement)(t,{...n,key:String(a??i)}))}):(0,fe.jsx)(fe.Fragment,{children:e})}function So(){return(0,fe.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,fe.jsx)("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function Lo(){return(0,fe.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,fe.jsx)("path",{className:"ui-dmc__tick",d:"M5 14 8.5 17.5 19 6.5",pathLength:1})})}var Ro=`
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
`;var $i=$(he(),1),Ke=$(ae(),1);function qi({title:e,text:t,action:a,icon:n=Io,bare:i,tall:r,className:o,...s}){return(0,Ke.jsxs)(Ke.Fragment,{children:[(0,Ke.jsx)("style",{href:"ui-empty-state-clean",precedence:"default",children:Ho}),(0,Ke.jsxs)("div",{className:["ui-estc",o].filter(Boolean).join(" "),"data-bare":i||void 0,"data-tall":r||void 0,...s,children:[n!=null&&n!==!1&&(0,Ke.jsx)("span",{className:"ui-estc__icon","aria-hidden":"true",children:(0,Ke.jsx)(zo,{icon:n})}),(0,Ke.jsx)("p",{className:"ui-estc__title",children:e}),t!=null&&t!==!1&&(0,Ke.jsx)("p",{className:"ui-estc__text",children:t}),a!=null&&a!==!1&&(0,Ke.jsx)("div",{className:"ui-estc__action",children:a})]})]})}var Ao=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function zo({icon:e}){return Ao(e)?(0,Ke.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...n}],i)=>(0,$i.createElement)(t,{...n,key:String(a??i),..."strokeWidth"in n?{strokeWidth:Po}:null}))}):(0,Ke.jsx)(Ke.Fragment,{children:e})}var Po=1.9,$a={stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.5"},Io=[["path",{d:"M8 17H16",...$a}],["path",{d:"M8 13H12",...$a}],["path",{d:"M13 2.5V3C13 5.82843 13 7.24264 13.8787 8.12132C14.7574 9 16.1716 9 19 9H19.5M20 10.6569V14C20 17.7712 20 19.6569 18.8284 20.8284C17.6569 22 15.7712 22 12 22C8.22876 22 6.34315 22 5.17157 20.8284C4 19.6569 4 17.7712 4 14V9.45584C4 6.21082 4 4.58831 4.88607 3.48933C5.06508 3.26731 5.26731 3.06508 5.48933 2.88607C6.58831 2 8.21082 2 11.4558 2C12.1614 2 12.5141 2 12.8372 2.11401C12.9044 2.13772 12.9702 2.165 13.0345 2.19575C13.3436 2.34355 13.593 2.593 14.0919 3.09188L18.8284 7.82843C19.4065 8.40649 19.6955 8.69552 19.8478 9.06306C20 9.4306 20 9.83935 20 10.6569Z",...$a}]],Ho=`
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
`;var wt=$(he(),1),bt=$(ae(),1);function ji({label:e,hint:t,error:a,required:n=!1,optional:i=!1,counter:r,disabled:o=!1,htmlFor:s,className:d,children:f,...c}){let b=(0,wt.useId)();if(typeof f!="function"&&!(0,wt.isValidElement)(f)){let k=wt.Children.toArray(f);k.length===1&&(0,wt.isValidElement)(k[0])&&(f=k[0])}let h=typeof f=="function"?null:(0,wt.isValidElement)(f)?f:null,g=h?.props??{},C=typeof g.id=="string"&&g.id||s||`${b}-control`,L=`${b}-label`,y=`${b}-message`,v=`${b}-count`,T=!!a,D=aa(a)?a:aa(t)?t:null,x=aa(r),I=[typeof g["aria-describedby"]=="string"?g["aria-describedby"]:null,D?y:null,x?v:null].filter(Boolean).join(" ")||void 0,V={id:C,"aria-describedby":I,"aria-invalid":T||void 0,"aria-required":n||void 0,labelId:L,disabled:o||void 0},p=null;if(typeof f=="function")p=f(V);else if(h){let k=typeof h.type=="string"?h.type:null,R=k!==null&&Do.includes(k),M=g["aria-label"]!=null||g["aria-labelledby"]!=null;p=(0,wt.cloneElement)(h,{id:C,"aria-describedby":I,"aria-invalid":T||g["aria-invalid"]||void 0,"aria-required":n||g["aria-required"]||void 0,...R&&n?{required:!0}:null,...k!==null&&!R&&!M&&e!=null?{"aria-labelledby":L}:null,...o?{disabled:!0}:null})}return(0,bt.jsxs)("div",{...c,className:["ui-fldc",d].filter(Boolean).join(" "),"data-invalid":T||void 0,"data-disabled":o||void 0,children:[(0,bt.jsx)("style",{href:"ui-form-field-clean",precedence:"default",children:Bo}),e!=null&&(0,bt.jsxs)("div",{className:"ui-fldc__head",children:[(0,bt.jsxs)("label",{className:"ui-fldc__label",id:L,htmlFor:C,children:[e,n&&(0,bt.jsx)("span",{className:"ui-fldc__required","aria-hidden":"true",children:"*"})]}),i&&!n&&(0,bt.jsx)("span",{className:"ui-fldc__optional",children:Z("aui.optional")})]}),p,(D||x)&&(0,bt.jsxs)("div",{className:"ui-fldc__foot",children:[(0,bt.jsx)("p",{className:"ui-fldc__message",id:y,dir:"auto","aria-live":aa(a)?"polite":void 0,children:D},aa(a)?"error":"hint"),x&&(0,bt.jsx)("span",{className:"ui-fldc__count",id:v,children:r})]})]})}var Do=["input","select","textarea"],aa=e=>e!=null&&typeof e!="boolean"&&e!=="",Bo=`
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
`;var Vi=$(he(),1),lt=$(ae(),1);function Ui({icon:e,label:t,variant:a="ghost",size:n="md",pressed:i,title:r,className:o,type:s="button",...d}){let f=Fo.includes(a)?a:"ghost",c=n==="sm"?"sm":"md";return(0,lt.jsxs)(lt.Fragment,{children:[(0,lt.jsx)("style",{href:"ui-icon-button-clean",precedence:"default",children:qo}),(0,lt.jsx)("button",{type:s,className:["ui-icbc",o].filter(Boolean).join(" "),"data-variant":f,"data-size":c,"aria-label":t,title:r??t,"aria-pressed":i,...d,children:(0,lt.jsx)("span",{className:"ui-icbc__icon","aria-hidden":"true",children:(0,lt.jsx)(Wo,{icon:e})})})]})}var Fo=["ghost","secondary","primary"],Oo=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function Wo({icon:e}){return Oo(e)?(0,lt.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...n}],i)=>(0,Vi.createElement)(t,{...n,key:String(a??i),..."strokeWidth"in n?{strokeWidth:$o}:null}))}):(0,lt.jsx)(lt.Fragment,{children:e})}var $o=1.9,qo=`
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
`;var Ki=$(he(),1),dt=$(ae(),1);function jo({keys:e,size:t="sm",platform:a,className:n,children:i,...r}){let o=Zo(),s=a==="mac"||a==="other"?a:o,f=(e==null?[]:(typeof e=="string"?[e]:[...e]).filter(c=>typeof c=="string"&&c.trim()!=="")).map(c=>Go(c,s));return!f.length&&(i==null||i===!1||i==="")?null:(0,dt.jsxs)(dt.Fragment,{children:[(0,dt.jsx)("style",{href:"ui-kbd-clean",precedence:"default",children:Jo}),(0,dt.jsx)("kbd",{className:["ui-kbdc",n].filter(Boolean).join(" "),"data-size":t==="md"?"md":"sm","data-os":s,...r,children:f.length?(0,dt.jsxs)(dt.Fragment,{children:[(0,dt.jsx)("span",{className:"ui-kbdc__keys","aria-hidden":"true",children:f.map((c,b)=>(0,dt.jsx)("span",{className:"ui-kbdc__key","data-glyph":c.glyph?"":void 0,children:c.label},b))}),(0,dt.jsx)("span",{className:"ui-kbdc__sr",children:f.map(c=>c.spoken).join(" ")})]}):i})]})}var Vo={mod:{mac:"\u2318",other:"Ctrl",spoken:["Command","Control"],glyph:!0},cmd:{mac:"\u2318",other:"\u2318",spoken:["Command","Command"],glyph:!0},ctrl:{mac:"\u2303",other:"Ctrl",spoken:["Control","Control"],glyph:!0},alt:{mac:"\u2325",other:"Alt",spoken:["Option","Alt"],glyph:!0},shift:{mac:"\u21E7",other:"Shift",spoken:["Shift","Shift"],glyph:!0},enter:{mac:"\u21B5",other:"Enter",spoken:["Return","Enter"],glyph:!0},esc:{mac:"Esc",other:"Esc",spoken:["Escape","Escape"]},tab:{mac:"Tab",other:"Tab",spoken:["Tab","Tab"]},space:{mac:"Space",other:"Space",spoken:["Space","Space"]},backspace:{mac:"\u232B",other:"Backspace",spoken:["Delete","Backspace"],glyph:!0},delete:{mac:"\u2326",other:"Del",spoken:["Forward delete","Delete"],glyph:!0},up:{mac:"\u2191",other:"\u2191",spoken:["Up arrow","Up arrow"],glyph:!0},down:{mac:"\u2193",other:"\u2193",spoken:["Down arrow","Down arrow"],glyph:!0},left:{mac:"\u2190",other:"\u2190",spoken:["Left arrow","Left arrow"],glyph:!0},right:{mac:"\u2192",other:"\u2192",spoken:["Right arrow","Right arrow"],glyph:!0},pageup:{mac:"PgUp",other:"PgUp",spoken:["Page up","Page up"]},pagedown:{mac:"PgDn",other:"PgDn",spoken:["Page down","Page down"]},home:{mac:"Home",other:"Home",spoken:["Home","Home"]},end:{mac:"End",other:"End",spoken:["End","End"]}},Uo={command:"cmd",meta:"cmd","\u2318":"cmd",control:"ctrl",option:"alt",opt:"alt",return:"enter",escape:"esc",del:"delete",arrowup:"up",arrowdown:"down",arrowleft:"left",arrowright:"right",pgup:"pageup",pgdn:"pagedown"},Ko={".":"Period",",":"Comma","/":"Slash","\\":"Backslash","?":"Question mark","[":"Left bracket","]":"Right bracket","-":"Minus","+":"Plus","=":"Equals",";":"Semicolon","'":"Quote","`":"Backtick"},Go=(e,t)=>{let a=e.trim(),n=Uo[a.toLowerCase()]??a.toLowerCase(),i=Vo[n];if(i){let o=t==="mac",s=Pa(o?i.mac:i.other);return{label:s,spoken:Pa(i.spoken[o?0:1]),glyph:!!i.glyph&&s.length===1}}let r=a.length===1?a.toUpperCase():a;return{label:r,spoken:Ko[a]??r,glyph:!1}},Xo=()=>()=>{},Yo=()=>{if(typeof navigator>"u")return!1;let e=navigator;return/mac|iphone|ipad|ipod/i.test(e.userAgentData?.platform||e.platform||e.userAgent||"")},Zo=()=>(0,Ki.useSyncExternalStore)(Xo,Yo,()=>!1)?"mac":"other",Jo=`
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
`;var yt=$(he(),1),se=$(ae(),1),Gi=12;function Qo({notices:e,onDismiss:t,className:a}){let[n,i]=(0,yt.useState)(e),[r,o]=(0,yt.useState)(new Set),s=(0,yt.useRef)(new Set),[d,f]=(0,yt.useState)(e);e!==d&&(f(e),i(e.filter(v=>!s.current.has(v.id))));let[c,b]=(0,yt.useState)({}),h=(0,yt.useRef)(new Map),g=n.filter(v=>!r.has(v.id)),C=Math.min(g.length-1,2);(0,yt.useLayoutEffect)(()=>{let v=()=>{let D={};h.current.forEach((x,I)=>D[I]=x.scrollHeight+x.offsetHeight-x.clientHeight),b(D)};v();let T=new ResizeObserver(v);return h.current.forEach(D=>T.observe(D)),()=>T.disconnect()},[n]);let L=v=>{o(T=>new Set(T).add(v.id)),t?.(v),window.setTimeout(()=>{s.current.add(v.id),i(T=>T.filter(D=>D.id!==v.id)),o(T=>{let D=new Set(T);return D.delete(v.id),D})},320)},y=g[0]?c[g[0].id]??0:0;return(0,se.jsxs)(se.Fragment,{children:[(0,se.jsx)("style",{href:"ui-notification-stack-clean",precedence:"default",children:is}),(0,se.jsx)("section",{className:["ui-nsc",a].filter(Boolean).join(" "),"aria-label":Z("aui.notifications"),style:{height:g.length?y+C*Gi:0},children:n.map(v=>{let T=g.findIndex(k=>k.id===v.id),D=T===-1,x=Math.max(0,T);if(!D&&x>3)return null;let I=!D&&x>0,V=D||x===0?0:y-Math.min(c[v.id]??y,y)+Math.min(x,2)*Gi,p=D?1:1-Math.min(x,2)*.05;return(0,se.jsxs)("article",{ref:k=>{k?h.current.set(v.id,k):h.current.delete(v.id)},className:"ui-nsc__card","data-depth":D?void 0:x,"data-leaving":D||void 0,"aria-labelledby":`${v.id}-title`,"aria-hidden":I||void 0,inert:I||D,style:{zIndex:D?10:10-x,transform:D?void 0:`translateY(${V}px) scale(${p})`,opacity:x>2?0:void 0,maxHeight:I&&y?y:void 0},children:[(0,se.jsx)(es,{kind:v.pattern??"orbit"}),(0,se.jsxs)("div",{className:"ui-nsc__body",children:[(0,se.jsxs)("div",{className:"ui-nsc__top",children:[v.badge?(0,se.jsx)("span",{className:"ui-nsc__badge",dir:"auto",title:v.badge,children:v.badge}):(0,se.jsx)("span",{}),(0,se.jsx)("button",{type:"button",className:"ui-nsc__close","aria-label":Z("aui.dismiss",{title:v.title}),onClick:k=>{k.stopPropagation(),L(v)},children:(0,se.jsx)(ts,{})})]}),(0,se.jsx)("h3",{id:`${v.id}-title`,className:"ui-nsc__title",dir:"auto",children:v.title}),(0,se.jsx)("p",{className:"ui-nsc__text",dir:"auto",children:v.text}),v.action&&(v.action.href?(0,se.jsxs)("a",{className:"ui-nsc__btn",dir:"auto",href:v.action.href,onClick:v.action.onClick,...v.action.external?{target:"_blank",rel:"noreferrer"}:{},children:[v.action.label,v.action.external&&(0,se.jsx)(as,{})]}):(0,se.jsx)("button",{type:"button",className:"ui-nsc__btn",dir:"auto",onClick:v.action.onClick,children:v.action.label}))]})]},v.id)})})]})}function es({kind:e}){return(0,se.jsxs)("svg",{className:"ui-nsc__pattern",viewBox:"0 0 220 160",fill:"none","aria-hidden":"true",children:[e==="orbit"&&(0,se.jsxs)(se.Fragment,{children:[(0,se.jsx)("circle",{cx:"190",cy:"10",r:"46"}),(0,se.jsx)("circle",{cx:"190",cy:"10",r:"86"}),(0,se.jsx)("circle",{cx:"190",cy:"10",r:"128"}),(0,se.jsx)("path",{d:"M60 160 220 0M0 58h220M150 0v160"}),(0,se.jsx)("circle",{cx:"150",cy:"58",r:"3.5",className:"ui-nsc__dot"})]}),e==="grid"&&(0,se.jsxs)(se.Fragment,{children:[[30,60,90,120,150,180,210].map(t=>(0,se.jsx)("path",{d:`M${t} 0v160`},`x${t}`)),[20,50,80,110,140].map(t=>(0,se.jsx)("path",{d:`M0 ${t}h220`},`y${t}`)),(0,se.jsx)("rect",{x:"150",y:"50",width:"30",height:"30",className:"ui-nsc__fill"}),(0,se.jsx)("circle",{cx:"180",cy:"50",r:"3.5",className:"ui-nsc__dot"})]}),e==="rays"&&(0,se.jsxs)(se.Fragment,{children:[[0,1,2,3,4,5,6,7].map(t=>(0,se.jsx)("path",{d:`M210 6 L${210-Math.cos(t*Math.PI/16)*230} ${6+Math.sin(t*Math.PI/16)*230}`},t)),(0,se.jsx)("path",{d:"M120 6a90 90 0 0 0 90 90"}),(0,se.jsx)("circle",{cx:"146",cy:"70",r:"3.5",className:"ui-nsc__dot"})]})]})}var ts=()=>(0,se.jsx)("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round","aria-hidden":"true",children:(0,se.jsx)("path",{d:"m4 4 8 8M12 4l-8 8"})}),as=()=>(0,se.jsx)("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,se.jsx)("path",{d:"M5 11 11 5M6 5h5v5"})}),is=`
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
`;var Ge=$(he(),1),Re=$(ae(),1);function Xi({value:e,defaultValue:t=null,onValueChange:a,min:n,max:i,step:r=1,largeStep:o,unit:s,prefix:d,locale:f,formatOptions:c,label:b,hint:h,error:g,optional:C=!1,size:L="md",className:y,inputClassName:v,id:T,name:D,form:x,disabled:I,readOnly:V,placeholder:p,onKeyDown:k,onBlur:R,ref:M,"aria-describedby":z,...u}){let m=(0,Ge.useId)(),_=T??`${m}-input`,q=`${m}-message`,w=(0,Ge.useRef)(null),[H,S]=(0,Ge.useState)(t),E=e!==void 0,B=E?e:H,G=B!=null&&Number.isFinite(B)?B:null,[O,W]=(0,Ge.useState)(null),U=r>0&&Number.isFinite(r)?r:1,Y=o&&o>0?o:U*10,N=n??-1/0,P=i??1/0,J=(0,Ge.useMemo)(()=>{try{return new Intl.NumberFormat(f,c)}catch{return new Intl.NumberFormat(Oe(),c)}},[f,c]),j=c?.style==="percent",K=(0,Ge.useMemo)(()=>os(J),[J]),X=O??(G===null?"":J.format(G)),de=!!g||u["aria-invalid"]===!0||u["aria-invalid"]==="true",qe=ga(g)?g:ga(h)?h:null,ve=ns.includes(L)?L:"md",te=b==null&&!u["aria-label"]&&!u["aria-labelledby"]&&typeof p=="string"?p:void 0,ce=A=>Math.min(P,Math.max(N,A)),pe=A=>{E||S(A),A!==G&&a?.(A)},Te=A=>{let Q=A.replace(/[\s  ]/g,"");if(Q==="")return null;K.group&&(Q=Q.split(K.group).join("")),K.decimal!=="."&&(Q=Q.split(K.decimal).join("."));let re=/^[-−]|[-−]$|^\(.*\)$/.test(Q);if(Q=Q.replace(/[^\d.]/g,""),Q===""||Q==="."||(Q.match(/\./g)?.length??0)>1)return NaN;let ue=Number(Q)*(re?-1:1);return j?ue/100:ue},rt=()=>{if(O===null)return;let A=Te(O);if(W(null),A===null)return pe(null);Number.isFinite(A)&&pe(ce(qa(A,U)))},Me=(A,Q=U)=>{if(I||V)return;let re=O!==null?Te(O):G,ue=re!==null&&Number.isFinite(re)?re:null,Ne=Number.isFinite(N)?N:0,Ze;if(ue===null)Ze=ce(Number.isFinite(N)?N:0);else if(Q!==U)Ze=ce(qa(Ne+Math.round((ue+A*Q-Ne)/U)*U,U));else{let Mt=(ue-Ne)/Q,It=A>0?Math.floor(Mt+1e-9)+1:Math.ceil(Mt-1e-9)-1;Ze=ce(qa(Ne+It*Q,Q))}if(W(null),Ze===ue){O!==null&&pe(Ze);return}pe(Ze),ja(w.current,A)},Be=G!==null&&G<=N,ot=G!==null&&G>=P,at=(0,Ge.useRef)(null),st=()=>{at.current&&window.clearTimeout(at.current.timer),at.current=null},mt=(0,Ge.useRef)(Me);mt.current=Me;let Pt=A=>{st(),mt.current(A);let Q=re=>{at.current={dir:A,timer:window.setTimeout(()=>{mt.current(A),Q(re>=400?120:Math.max(40,re*.9))},re)}};Q(400)};(0,Ge.useEffect)(()=>st,[]),(0,Ge.useEffect)(()=>{at.current&&(at.current.dir>0&&ot||at.current.dir<0&&Be)&&st()},[ot,Be]);let ee=typeof s=="string"?s:"",ne=G===null?void 0:`${typeof d=="string"?d:""}${J.format(G)}${ee?` ${ee}`:""}`,F=A=>{let Q=I||V||(A>0?ot:Be);return(0,Re.jsx)("button",{type:"button",className:"ui-nmic__step",tabIndex:-1,"aria-label":A>0?Z("aui.increase"):Z("aui.decrease"),"aria-controls":_,"aria-disabled":Q||void 0,disabled:I,onPointerDown:re=>{re.button===0&&(re.preventDefault(),Q||Pt(A))},onPointerUp:st,onPointerLeave:st,onPointerCancel:st,onContextMenu:re=>re.preventDefault(),onClick:re=>{re.detail===0&&!Q&&Me(A)},children:A>0?(0,Re.jsx)(cs,{}):(0,Re.jsx)(ss,{})})};return(0,Re.jsxs)("div",{className:["ui-nmic",y].filter(Boolean).join(" "),"data-size":ve,"data-invalid":de||void 0,"data-disabled":I||void 0,"data-readonly":V||void 0,children:[(0,Re.jsx)("style",{href:"ui-number-input-clean",precedence:"default",children:us}),b!=null&&(0,Re.jsxs)("div",{className:"ui-nmic__head",children:[(0,Re.jsx)("label",{className:"ui-nmic__label",htmlFor:_,children:b}),C&&(0,Re.jsx)("span",{className:"ui-nmic__optional",children:Z("aui.optional")})]}),(0,Re.jsxs)("div",{className:"ui-nmic__box",onPointerDown:A=>{A.target===w.current||A.target.closest("button")||(A.preventDefault(),w.current?.focus())},children:[d!=null&&(0,Re.jsx)("span",{className:"ui-nmic__affix","data-side":"start",children:d}),(0,Re.jsx)("input",{...u,ref:A=>{w.current=A,typeof M=="function"?M(A):M&&(M.current=A)},id:_,className:["ui-nmic__input",v].filter(Boolean).join(" "),type:"text",inputMode:N<0?"text":!Number.isInteger(U)||K.decimals||j?"decimal":"numeric",role:"spinbutton",autoComplete:"off",autoCorrect:"off",spellCheck:!1,value:X,placeholder:p,disabled:I,readOnly:V,form:x,"aria-label":u["aria-label"]??te,"aria-valuenow":G??void 0,"aria-valuemin":Number.isFinite(N)?N:void 0,"aria-valuemax":Number.isFinite(P)?P:void 0,"aria-valuetext":ne,"aria-invalid":de||void 0,"aria-describedby":[z,qe?q:null].filter(Boolean).join(" ")||void 0,style:{width:`calc(${Math.max(2,(X||p||"").length)}ch + 2px)`,...u.style},onChange:A=>W(A.target.value.replace(rs,"")),onBlur:A=>{rt(),R?.(A)},onKeyDown:A=>{if(k?.(A),A.defaultPrevented||A.nativeEvent.isComposing)return;let Q={ArrowUp:()=>Me(1),ArrowDown:()=>Me(-1),PageUp:()=>Me(1,Y),PageDown:()=>Me(-1,Y),Enter:()=>rt(),Escape:()=>W(null)};Number.isFinite(N)&&(Q.Home=()=>(W(null),pe(N),ja(w.current,-1))),Number.isFinite(P)&&(Q.End=()=>(W(null),pe(P),ja(w.current,1)));let re=Q[A.key];!re||V||A.key==="Escape"&&O===null||(A.key!=="Enter"&&A.preventDefault(),re())}}),s!=null&&(0,Re.jsx)("span",{className:"ui-nmic__affix","data-side":"end",children:s}),(0,Re.jsxs)("span",{className:"ui-nmic__steps",children:[F(-1),F(1)]})]}),D&&(0,Re.jsx)("input",{type:"hidden",name:D,form:x,value:G??"",disabled:I}),qe&&(0,Re.jsx)("p",{className:"ui-nmic__message",id:q,dir:"auto","aria-live":ga(g)?"polite":void 0,children:qe},ga(g)?"error":"hint")]})}var ns=["sm","md","lg"],rs=/[^\d.,'’\s  \-−%]/g,ga=e=>e!=null&&typeof e!="boolean"&&e!=="";function os(e){let t=e.formatToParts(-12345.6789);return{group:t.find(a=>a.type==="group")?.value??"",decimal:t.find(a=>a.type==="decimal")?.value??".",decimals:(e.resolvedOptions().minimumFractionDigits??0)>0}}function qa(e,t){let a=Math.max(10,(String(t).split(".")[1]??"").length);return Number(e.toFixed(Math.min(a,15)))}function ja(e,t){!e||typeof e.animate!="function"||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||e.animate([{transform:`translateY(${t*5}px)`,opacity:.35,filter:"blur(1.5px)"},{transform:"none",opacity:1,filter:"none"}],{duration:220,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}function ss(){return(0,Re.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:(0,Re.jsx)("path",{d:"M20 12H4"})})}function cs(){return(0,Re.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:(0,Re.jsx)("path",{d:"M12 4v16M20 12H4"})})}var us=`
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
`;var me=$(he(),1),we=$(ae(),1),Va=e=>String(e).padStart(2,"0"),ls=e=>e>=86400?`${Math.floor(e/86400)}d ${Math.floor(e%86400/3600)}h`:e>=3600?`${Math.floor(e/3600)}:${Va(Math.floor(e%3600/60))}:${Va(e%60)}`:`${Math.floor(e/60)}:${Va(e%60)}`,ds=24,ps=e=>e.normalize("NFKC").replace(/[\u0660-\u0669]/g,t=>String(t.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,t=>String(t.charCodeAt(0)-1776)),fs=()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,Yi={check:"M5.5 12.5l4 4L18.5 8",alert:"M12 8v4.5M12 16h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z"};function gs({length:e=6,separator:t=!1,numeric:a=!0,value:n,defaultValue:i="",onChange:r,onComplete:o,status:s="idle",errorMessage:d=Z("aui.otp.error"),clearOnError:f=!0,successLabel:c=Z("aui.otp.verified"),onResend:b,resendIn:h=30,align:g="start",disabled:C=!1,autoFocus:L=!1,label:y=Z("aui.otp.label"),className:v}){let T=Number.isFinite(e)?Math.min(ds,Math.max(1,Math.floor(e))):6,D=Number.isFinite(h)&&h>0?Math.floor(h):0,x=F=>{let A="";for(let Q of ps(String(F??""))){let re=a?/[0-9]/.test(Q)?Q:"":/[a-z0-9]/i.test(Q)?Q.toUpperCase():"";re&&A.length<T&&(A+=re)}return A},[I,V]=(0,me.useState)(()=>x(i)),p=x(n??I),[k,R]=(0,me.useState)(Math.min(p.length,T-1)),[M,z]=(0,me.useState)(!1),[u,m]=(0,me.useState)(!1),[_,q]=(0,me.useState)(!1),[w,H]=(0,me.useState)(!1),[S,E]=(0,me.useState)(D),[B,G]=(0,me.useState)(""),O=(0,me.useRef)(null),W=(0,me.useRef)(null),U=(0,me.useRef)(null),Y=(0,me.useRef)(null),N=(0,me.useRef)(null),P=(0,me.useRef)([]),J=(0,me.useRef)([]),j=(0,me.useId)(),K=(0,me.useRef)(p),X=(0,me.useRef)([]),de=(0,me.useRef)([]),qe=(0,me.useRef)(0);if(K.current!==p){let F=K.current,A=[...p].map((ue,Ne)=>ue!==F[Ne]),Q=A.indexOf(!0),re=A.filter(Boolean).length>1;A.forEach((ue,Ne)=>{ue&&(X.current[Ne]=++qe.current,de.current[Ne]=re?(Ne-Q)*45:0)}),K.current=p}let ve=Math.min(k,p.length,T-1),te=t===!0?Math.floor(T/2):typeof t=="number"?t:0,ce=s==="verifying"||s==="success",pe=ce||w||C,Te=s==="error"&&u,rt=!ce&&!C&&(M||p.length>0&&p.length<T),Me=(F,A,Q=!0)=>{n===void 0&&V(F),F!==p&&r?.(F),R(Math.max(0,Math.min(A,F.length,T-1))),Q&&(u&&F.length&&m(!1),F.length===T&&F!==p&&o?.(F))},Be=F=>{if(pe)return;let A=F.value,Q=F.selectionStart??A.length,re=x(A),ue=x(A.slice(0,Q)).length;if(re===p){F.value=p,mt();return}Me(re,ue)},ot=F=>{if(F.preventDefault(),pe)return;let A=x(F.clipboardData.getData("text"));if(!A)return;if(A.length>=T)return Me(A.slice(0,T),T-1);let Q=(p.slice(0,ve)+A+p.slice(ve+A.length)).slice(0,T);Me(Q,ve+A.length)},at=F=>{let A=Math.min(p.length,T-1),Q={ArrowLeft:ve-1,ArrowRight:ve+1,Home:0,End:A,ArrowUp:0,ArrowDown:A};F.key in Q&&!F.shiftKey&&!F.metaKey&&(F.preventDefault(),R(Math.max(0,Math.min(Q[F.key],A))))},st=F=>{let A=P.current.findIndex(Q=>Q&&F<Q.getBoundingClientRect().right+4);A<0&&(A=T-1),R(Math.min(A,p.length,T-1)),requestAnimationFrame(mt)},mt=()=>{let F=O.current;if(!F||document.activeElement!==F)return;let A=Math.min(k,p.length,T-1);A<p.length?F.setSelectionRange(A,A+1):F.setSelectionRange(A,A)};(0,me.useLayoutEffect)(mt),(0,me.useEffect)(()=>{L&&O.current?.focus({preventScroll:!0})},[L]),(0,me.useLayoutEffect)(()=>{let F=U.current,A=P.current[ve];if(F&&A){let ue=!F.dataset.ready;ue&&(F.style.transition="none"),F.style.width=`${A.offsetWidth}px`,F.style.height=`${A.offsetHeight}px`,F.style.transform=`translate(${A.offsetLeft}px, ${A.offsetTop}px)`,ue&&(F.dataset.ready="1",F.offsetWidth,F.style.transition="")}let Q=Y.current,re=W.current;if(Q&&re&&N.current){let ue=s==="success"?N.current.offsetWidth:re.offsetWidth;Q.style.width=`${ue}px`;let Ne=re.parentElement?.parentElement,Ze=0;if(Ne&&ue>re.offsetWidth){let Mt=Ne.getBoundingClientRect(),It=re.getBoundingClientRect(),Wt=It.left+It.width/2-ue/2;Ze=Math.min(Math.max(Wt,Mt.left),Mt.right-ue)-Wt}Q.style.marginLeft=Ze?`${Ze}px`:""}}),(0,me.useEffect)(()=>{let F=W.current;if(!F)return;let A=new ResizeObserver(()=>{let Q=U.current,re=P.current[ve];Q&&re&&(Q.style.width=`${re.offsetWidth}px`,Q.style.height=`${re.offsetHeight}px`,Q.style.transform=`translate(${re.offsetLeft}px, ${re.offsetTop}px)`),Y.current&&s!=="success"&&(Y.current.style.width=`${F.offsetWidth}px`)});return A.observe(F),()=>A.disconnect()},[ve,s]);let Pt=(0,me.useRef)(s);(0,me.useEffect)(()=>{let F=Pt.current;if(Pt.current=s,s!==F){if(s==="verifying"&&G(Z("aui.otp.verifying")),s==="success"&&G(c),s!=="error"){m(!1);return}m(!0),G(typeof d=="string"?d:Z("aui.otp.errorShort")),fs()||W.current?.animate([{transform:"none"},{transform:"translateX(-6px)"},{transform:"translateX(5px)"},{transform:"translateX(-3px)"},{transform:"translateX(2px)"},{transform:"none"}],{duration:420,easing:"ease-out"}),f&&(H(!0),J.current.push(window.setTimeout(()=>q(!0),700),window.setTimeout(()=>{q(!1),H(!1),Me("",0,!1)},980)))}},[s]),(0,me.useEffect)(()=>()=>J.current.forEach(clearTimeout),[]),(0,me.useEffect)(()=>{if(S<=0){b&&D>0&&G(Z("aui.otp.canResend"));return}let F=window.setTimeout(()=>E(A=>A-1),1e3);return()=>clearTimeout(F)},[S]);let ee=()=>{b?.(),E(D),G(Z("aui.otp.newCode"))},ne=[];for(let F=0;F<T;F++){te>0&&te<T&&F===te&&ne.push((0,we.jsx)("span",{className:"ui-otpc__sep"},"sep"));let A=p[F];ne.push((0,we.jsx)("span",{ref:Q=>{P.current[F]=Q},className:"ui-otpc__box","data-filled":A?"":void 0,style:{"--i":F},children:A&&(0,we.jsx)("span",{className:"ui-otpc__char",style:{animationDelay:`${de.current[F]??0}ms`},children:A},X.current[F])},F))}return(0,we.jsxs)("div",{className:["ui-otpc",v].filter(Boolean).join(" "),"data-status":s,"data-error":Te||void 0,"data-align":g,"data-disabled":C||void 0,children:[(0,we.jsx)("style",{href:"ui-otp-input-clean",precedence:"default",children:hs}),(0,we.jsx)("div",{className:"ui-otpc__field",children:(0,we.jsxs)("div",{ref:W,className:"ui-otpc__slots",dir:"ltr","data-clearing":_||void 0,style:{"--n":T,"--sep-w":te>0&&te<T?"calc(var(--ui-otpc-gap) + 8px)":"0px"},children:[ne,(0,we.jsx)("span",{ref:U,className:"ui-otpc__ring","data-show":rt||void 0,"aria-hidden":"true",children:(0,we.jsx)("span",{className:"ui-otpc__caret","data-show":M&&!p[ve]&&!pe||void 0})}),(0,we.jsx)("span",{ref:Y,className:"ui-otpc__pill","aria-hidden":"true",children:(0,we.jsxs)("span",{ref:N,className:"ui-otpc__pill-inner",children:[(0,we.jsx)("svg",{viewBox:"0 0 24 24",className:"ui-otpc__check","aria-hidden":"true",children:(0,we.jsx)("path",{d:Yi.check,pathLength:1})}),(0,we.jsx)("span",{className:"ui-otpc__pill-text",title:c,children:c})]})}),(0,we.jsx)("input",{ref:O,className:"ui-otpc__input",type:"text",value:p,inputMode:a?"numeric":"text",pattern:a?"[0-9]*":void 0,autoComplete:"one-time-code",autoCapitalize:a?"off":"characters",autoCorrect:"off",spellCheck:!1,enterKeyHint:"done","aria-label":`${y}, ${Z(a?"aui.otp.digits":"aui.otp.characters",{count:T})}`,"aria-invalid":Te||void 0,"aria-describedby":Te?`${j}-msg`:void 0,disabled:C,readOnly:ce||w,onChange:F=>Be(F.currentTarget),onPaste:ot,onKeyDown:at,onFocus:()=>{z(!0),requestAnimationFrame(mt)},onBlur:()=>z(!1),onPointerUp:F=>st(F.clientX),onSelect:F=>{let A=F.currentTarget,Q=ve<p.length?[ve,ve+1]:[ve,ve];(A.selectionStart!==Q[0]||A.selectionEnd!==Q[1])&&mt()}})]})}),(0,we.jsx)("div",{className:"ui-otpc__msg","data-show":Te||void 0,children:(0,we.jsx)("div",{className:"ui-otpc__msg-inner",children:(0,we.jsxs)("p",{id:`${j}-msg`,className:"ui-otpc__msg-text",children:[(0,we.jsx)("svg",{viewBox:"0 0 24 24",className:"ui-otpc__alert","aria-hidden":"true",children:(0,we.jsx)("path",{d:Yi.alert})}),(0,we.jsx)("span",{children:d})]})})}),b&&(0,we.jsxs)("div",{className:"ui-otpc__resend","data-hidden":s==="success"||void 0,children:[(0,we.jsx)("span",{className:"ui-otpc__resend-q",children:Z("aui.otp.didntGet")})," ",S>0?(0,we.jsxs)("span",{className:"ui-otpc__swap ui-otpc__wait",children:[Z("aui.otp.resendIn"),"\xA0",(0,we.jsx)("span",{className:"ui-otpc__time",children:ls(S)})]},"wait"):(0,we.jsx)("button",{type:"button",className:"ui-otpc__swap ui-otpc__resend-btn",onClick:ee,disabled:C||ce,children:Z("aui.otp.resend")},"go")]}),(0,we.jsx)("span",{className:"ui-otpc__live","aria-live":"polite",children:B})]})}var hs=`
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
`;var vt=$(he(),1),Dt=$(ae(),1);function ms({open:e,onClose:t,children:a,side:n="bottom",align:i="start",offset:r=10,anchor:o,title:s,description:d,width:f,focusOnOpen:c=!0,unstyled:b,className:h,style:g,role:C="dialog",ref:L,...y}){let v=(0,vt.useId)(),T=`${v}-title`,D=`${v}-desc`,x=(0,vt.useRef)(null),I=(0,vt.useRef)(t);I.current=t;let V=(0,vt.useRef)(!e);e||(V.current=!0);let p=()=>o?.current??x.current?.parentElement??null,k=M=>!!M&&(!!x.current?.contains(M)||!!p()?.contains(M));if((0,vt.useLayoutEffect)(()=>{let M=x.current;if(!e||!M)return;xs(M);let z=()=>{let m=p();m&&ws(M,m.getBoundingClientRect(),n,i,r)};z(),window.addEventListener("resize",z),window.addEventListener("scroll",z,!0);let u=typeof ResizeObserver>"u"?null:new ResizeObserver(z);return u?.observe(M),()=>{window.removeEventListener("resize",z),window.removeEventListener("scroll",z,!0),u?.disconnect(),_s(M)}},[e,n,i,r]),(0,vt.useEffect)(()=>{let M=x.current;if(!e||!M)return;c&&V.current&&!M.contains(document.activeElement)&&(bs(M)??M).focus({preventScroll:!0});let z=Zi(p(),M),u=M.contains(document.activeElement),m=()=>u=!0,_=q=>u=!!q.relatedTarget&&M.contains(q.relatedTarget);return M.addEventListener("focusin",m),M.addEventListener("focusout",_),()=>{M.removeEventListener("focusin",m),M.removeEventListener("focusout",_),u&&vs(z)}},[e]),(0,vt.useEffect)(()=>{if(!e)return;let M=m=>{k(m.target)||I.current()},z=m=>{if(m.key!=="Escape"||m.defaultPrevented)return;let _=m.target?.closest?.("[popover]");if(_&&_!==x.current&&x.current?.contains(_))return;m.preventDefault(),m.stopPropagation();let q=k(document.activeElement),w=Zi(p(),x.current);I.current(),q&&w?.focus({preventScroll:!0})},u=m=>{let _=m.relatedTarget;k(m.target)&&_&&!k(_)&&I.current()};return document.addEventListener("pointerdown",M,!0),window.addEventListener("keydown",z,!0),document.addEventListener("focusout",u),()=>{document.removeEventListener("pointerdown",M,!0),window.removeEventListener("keydown",z,!0),document.removeEventListener("focusout",u)}},[e]),!e)return null;let R=Gt(s)||Gt(d);return(0,Dt.jsxs)("div",{...y,ref:M=>{x.current=M,typeof L=="function"?L(M):L&&(L.current=M)},className:["ui-popc",h].filter(Boolean).join(" "),"data-unstyled":b||void 0,role:C,"aria-labelledby":Gt(s)?T:y["aria-labelledby"],"aria-describedby":Gt(d)?D:y["aria-describedby"],tabIndex:-1,popover:"manual","data-side":n,"data-align":i,style:f!=null?{...g,width:f,maxWidth:"calc(100vw - 16px)"}:g,children:[(0,Dt.jsx)("style",{href:"ui-popover-clean",precedence:"default",children:ys}),R&&(0,Dt.jsxs)("div",{className:"ui-popc__head",children:[Gt(s)&&(0,Dt.jsx)("p",{className:"ui-popc__title",id:T,children:s}),Gt(d)&&(0,Dt.jsx)("p",{className:"ui-popc__desc",id:D,children:d})]}),a]})}var Gt=e=>e!=null&&typeof e!="boolean"&&e!=="",bs=e=>[...e.querySelectorAll("input, textarea, select, button, [href], [tabindex]")].find(t=>t.tabIndex>=0&&!t.disabled&&t.getClientRects().length>0);function Zi(e,t){if(!e)return null;if(e.matches("button, [href], input, [tabindex]"))return e;for(let a of e.querySelectorAll("button, [href], input, [tabindex]"))if(!t?.contains(a))return a;return null}var vs=e=>window.setTimeout(()=>{let t=document.activeElement;e?.isConnected&&(!t||t===document.body)&&e.focus({preventScroll:!0})});function xs(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function _s(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function ws(e,t,a,n,i){let o=document.documentElement.clientWidth||window.innerWidth,s=window.innerHeight;e.style.maxHeight="";let d=e.offsetWidth,f=e.offsetHeight,c={bottom:s-t.bottom-i-8,top:t.top-i-8,right:o-t.right-i-8,left:t.left-i-8},b={top:"bottom",bottom:"top",left:"right",right:"left"},h=a,g=n;c[h]<(h==="top"||h==="bottom"?f:d)&&c[b[h]]>c[h]&&(h=b[h]),(h==="left"||h==="right")&&c[h]<d&&(h=c.bottom>=c.top?"bottom":"top");let C,L;if(h==="top"||h==="bottom"){let y=Math.min(f,Math.max(120,c[h]));C=h==="bottom"?t.bottom+i:t.top-i-y,L=g==="start"?t.left:g==="end"?t.right-d:t.left+t.width/2-d/2,g==="start"&&L+d>o-8&&t.right-d>=8?(g="end",L=t.right-d):g==="end"&&L<8&&t.left+d<=o-8&&(g="start",L=t.left),L=Math.min(Math.max(8,L),o-8-d),f>y&&(e.style.maxHeight=`${y}px`)}else L=h==="right"?t.right+i:t.left-i-d,C=g==="start"?t.top:g==="end"?t.bottom-f:t.top+t.height/2-f/2,g==="start"&&C+f>s-8&&t.bottom-f>=8?(g="end",C=t.bottom-f):g==="end"&&C<8&&t.top+f<=s-8&&(g="start",C=t.top),C=Math.min(Math.max(8,C),Math.max(8,s-8-f)),f>s-16&&(e.style.maxHeight=`${s-16}px`);e.style.top=`${Math.round(C)}px`,e.style.left=`${Math.round(L)}px`,e.dataset.side=h,e.dataset.align=g}var ys=`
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
`;var Rt=$(he(),1),ze=$(ae(),1);function Ji({title:e=Z("aui.gettingStarted"),steps:t,autoPlay:a=!1,interval:n=2200,onChange:i,className:r}){let[o,s]=(0,Rt.useState)(()=>new Set(t.filter(y=>y.done).map(y=>y.id))),[d,f]=(0,Rt.useState)(a),c=(0,Rt.useRef)(new Set(t.map(y=>y.id))),b=t.map(y=>y.id).join("|");(0,Rt.useEffect)(()=>{let y=t.filter(v=>!c.current.has(v.id));y.forEach(v=>c.current.add(v.id)),y.some(v=>v.done)&&s(v=>new Set([...v,...y.filter(T=>T.done).map(T=>T.id)]))},[b]);let h=t.length,g=t.filter(y=>o.has(y.id)).length,C=h?g/h:0,L=y=>{let v=new Set(o);v.has(y)?v.delete(y):v.add(y),s(v),i?.(t.map(T=>({...T,done:v.has(T.id)})))};return(0,Rt.useEffect)(()=>{if(!d)return;let y=t.find(T=>!o.has(T.id)),v=window.setTimeout(()=>{y?L(y.id):s(new Set(t.filter(T=>T.done).map(T=>T.id)))},y?n:n*2);return()=>clearTimeout(v)},[d,o]),(0,ze.jsxs)("div",{className:["ui-progressc",r].filter(Boolean).join(" "),"data-complete":g===h||void 0,onPointerDown:()=>f(!1),onKeyDown:()=>f(!1),children:[(0,ze.jsx)("style",{href:"ui-progress-tracker-clean",precedence:"default",children:ks}),(0,ze.jsxs)("div",{className:"ui-progressc__head",children:[(0,ze.jsx)("h3",{className:"ui-progressc__title",dir:"auto",title:e,children:e}),(0,ze.jsxs)("span",{className:"ui-progressc__count","aria-hidden":"true",children:[(0,ze.jsx)("span",{className:"ui-progressc__digit",children:ha.format(g)},g),"/",ha.format(h)]})]}),(0,ze.jsx)("div",{className:"ui-progressc__bar",role:"progressbar","aria-label":e,"aria-valuemin":0,"aria-valuemax":h,"aria-valuenow":g,"aria-valuetext":Z("aui.progressDone",{count:ha.format(g),total:ha.format(h)}),children:(0,ze.jsx)("span",{className:"ui-progressc__fill",style:{transform:`scaleX(${C})`},children:(0,ze.jsx)("span",{className:"ui-progressc__shine"},g)})}),(0,ze.jsx)("ul",{className:"ui-progressc__list",children:t.map((y,v)=>{let T=o.has(y.id);return(0,ze.jsx)("li",{style:{animationDelay:`${180+Math.min(v,12)*90}ms`},children:(0,ze.jsxs)("button",{type:"button",role:"checkbox","aria-checked":T,className:"ui-progressc__step",onClick:()=>L(y.id),children:[(0,ze.jsx)("span",{className:"ui-progressc__check","aria-hidden":"true",children:(0,ze.jsx)("svg",{viewBox:"0 0 24 24",children:(0,ze.jsx)("path",{d:"M6.5 12.5l3.5 3.5 7.5-8",pathLength:1})})}),(0,ze.jsx)("span",{className:"ui-progressc__label",title:y.label||void 0,children:(0,ze.jsx)("span",{dir:"auto",children:y.label||"\xA0"})}),y.icon&&(0,ze.jsx)("span",{className:"ui-progressc__icon","aria-hidden":"true",children:y.icon})]})},y.id)})})]})}var ha=new Intl.NumberFormat("en"),ks=`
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
`;var We=$(he(),1),At=$(ae(),1);function Es({orientation:e="vertical",type:t="hover",fade:a=!1,maxHeight:n,viewportRef:i,onScroll:r,className:o,style:s,children:d,"aria-label":f,"aria-labelledby":c,ref:b,...h}){let g=(0,We.useRef)(null),C=(0,We.useRef)(null),L=(0,We.useRef)(null),y=(0,We.useRef)({y:null,x:null}),v=(0,We.useRef)(0),T=(0,We.useRef)(null),[D,x]=(0,We.useState)(!1),I=e!=="horizontal",V=e!=="vertical",p=(0,We.useCallback)(()=>{let w=C.current,H=g.current;if(!w||!H)return;let S=getComputedStyle(H),E=S.direction==="rtl",B=parseFloat(S.getPropertyValue("--ui-sac-fade"))||24,G={y:I&&w.scrollHeight-w.clientHeight>1,x:V&&w.scrollWidth-w.clientWidth>1};for(let O of["y","x"]){H.toggleAttribute(`data-scroll-${O}`,G[O]);let W=y.current[O],U=W?.parentElement;if(!G[O]||!W||!U)continue;let Y=O==="y"?w.clientHeight:w.clientWidth,N=O==="y"?w.scrollHeight:w.scrollWidth,P=Math.abs(O==="y"?w.scrollTop:w.scrollLeft),J=O==="y"?U.clientHeight:U.clientWidth,j=Math.max(Math.min(24,J),Math.round(J*Y/N)),K=N-Y>0?(J-j)*Math.min(P,N-Y)/(N-Y):0;O==="y"?(W.style.height=`${j}px`,W.style.transform=`translate3d(0, ${K}px, 0)`):(W.style.width=`${j}px`,W.style.transform=`translate3d(${E?-K:K}px, 0, 0)`);let X=N-Y-P;H.style.setProperty(`--ui-sac-${O}-start`,`${Math.min(P,B)}px`),H.style.setProperty(`--ui-sac-${O}-end`,`${Math.min(Math.max(X,0),B)}px`)}G.y||(H.style.setProperty("--ui-sac-y-start","0px"),H.style.setProperty("--ui-sac-y-end","0px")),G.x||(H.style.setProperty("--ui-sac-x-start","0px"),H.style.setProperty("--ui-sac-x-end","0px")),x(G.x||G.y)},[V,I]);(0,We.useLayoutEffect)(()=>{if(p(),typeof ResizeObserver>"u")return;let w=new ResizeObserver(()=>p());return C.current&&w.observe(C.current),L.current&&w.observe(L.current),()=>w.disconnect()},[p]),(0,We.useEffect)(()=>()=>window.clearTimeout(v.current),[]);let k=w=>{p();let H=g.current;H&&(H.setAttribute("data-scrolling",""),window.clearTimeout(v.current),v.current=window.setTimeout(()=>H.removeAttribute("data-scrolling"),800)),r?.(w)},R=w=>H=>{let S=C.current,E=y.current[w],B=E?.parentElement;if(H.button!==0||!S||!E||!B)return;H.preventDefault(),H.stopPropagation();let G=B.getBoundingClientRect(),O=w==="y"?G.height/(B.offsetHeight||1):G.width/(B.offsetWidth||1),W=w==="y"?B.clientHeight:B.clientWidth,U=w==="y"?E.offsetHeight:E.offsetWidth,Y=w==="y"?S.scrollHeight-S.clientHeight:S.scrollWidth-S.clientWidth;T.current={axis:w,from:w==="y"?H.clientY:H.clientX,start:w==="y"?S.scrollTop:S.scrollLeft,per:Y/Math.max(1,W-U)/(O||1)},E.setPointerCapture(H.pointerId),g.current?.setAttribute("data-dragging","")},M=w=>{let H=T.current,S=C.current;if(!H||!S)return;let E=((H.axis==="y"?w.clientY:w.clientX)-H.from)*H.per;H.axis==="y"?S.scrollTop=H.start+E:S.scrollLeft=H.start+E},z=()=>{T.current=null,g.current?.removeAttribute("data-dragging")},u=w=>H=>{let S=C.current,E=y.current[w];if(H.button!==0||!S||!E||H.target===E)return;H.preventDefault();let B=E.getBoundingClientRect(),G=w==="y"?H.clientY<B.top:getComputedStyle(S).direction==="rtl"?H.clientX>B.right:H.clientX<B.left,O=(w==="y"?S.clientHeight:S.clientWidth)*.9*(G?-1:1),W=w==="x"&&getComputedStyle(S).direction==="rtl"?-1:1,U=!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;S.scrollBy({[w==="y"?"top":"left"]:O*W,behavior:U?"smooth":"auto"})},m=(0,We.useCallback)(w=>{C.current=w,Qi(i,w)},[i]),_=(0,We.useCallback)(w=>{g.current=w,Qi(b,w)},[b]),q=w=>(0,At.jsx)("div",{className:"ui-sac__bar","data-axis":w,"aria-hidden":"true",onPointerDown:u(w),children:(0,At.jsx)("div",{className:"ui-sac__thumb",ref:H=>{y.current[w]=H},onPointerDown:R(w),onPointerMove:M,onPointerUp:z,onPointerCancel:z,onLostPointerCapture:z})});return(0,At.jsxs)("div",{ref:_,className:["ui-sac",o].filter(Boolean).join(" "),"data-orientation":e,"data-type":t,"data-fade":a?"":void 0,style:n!=null?{maxHeight:n,...s}:s,...h,children:[(0,At.jsx)("style",{href:"ui-scroll-area-clean",precedence:"default",children:Ms}),(0,At.jsx)("div",{ref:m,className:"ui-sac__viewport",tabIndex:D?0:void 0,role:f||c?"region":void 0,"aria-label":f,"aria-labelledby":c,onScroll:k,children:(0,At.jsx)("div",{ref:L,className:"ui-sac__content",children:d})}),I&&q("y"),V&&q("x")]})}function Qi(e,t){typeof e=="function"?e(t):e&&(e.current=t)}var Ms=`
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
`;var De=$(he(),1),it=$(ae(),1);function Ua({options:e,value:t,defaultValue:a,onChange:n,size:i="md",variant:r="buttons",fullWidth:o=!1,kind:s="radio",disabled:d=!1,"aria-label":f,"aria-labelledby":c,className:b}){let h=(0,De.useMemo)(()=>{let N=new Set;return(Array.isArray(e)?e:[]).filter(P=>!P||P.value==null||N.has(String(P.value))?!1:(N.add(String(P.value)),!0))},[e]),g=i==="sm"||i==="lg"?i:"md",C=r==="tray"||r==="underline"?r:"buttons",[L,y]=(0,De.useState)(()=>a??h.find(N=>!N.disabled)?.value),v=t!==void 0?t:L,T=(0,De.useRef)(null),D=(0,De.useRef)(null),x=(0,De.useRef)(null),I=(0,De.useRef)(null),V=(0,De.useRef)(v);V.current=v;let p=(0,De.useRef)(!1),k=(0,De.useRef)(0),R=(0,De.useRef)(void 0),M=(0,De.useRef)(null),z=()=>Array.from(x.current?.querySelectorAll(":scope > .ui-segc__opt")??[]),u=h.findIndex(N=>N.value===v),m=u>=0?u:h.findIndex(N=>!N.disabled),_=N=>{let P=h.find(J=>J.value===N);!P||P.disabled||d||N===V.current||(V.current=N,t===void 0&&y(N),n?.(N))},q=()=>{let N=z();if(!N.length||!x.current)return;let P=getComputedStyle(N[0]),J=parseFloat(P.paddingLeft)+parseFloat(P.paddingRight),j=N.map(K=>K.firstElementChild.offsetWidth+J);o?(x.current.style.setProperty("--ui-segc-min",`${Math.max(...j)}px`),N.forEach(K=>K.style.width="")):N.forEach((K,X)=>K.style.width=`${j[X]}px`)},w=N=>{let P=x.current,J=I.current;if(!P||!J)return;let j=P.querySelector(":scope > .ui-segc__opt[data-active]");if(!j||!j.offsetWidth){J.style.opacity="0";return}let K=j.offsetLeft,X=j.offsetWidth;if(C==="underline"){let ve=j.firstElementChild;K+=ve.offsetLeft,X=ve.offsetWidth}let de=!J.dataset.ready||!N&&!p.current,qe=parseFloat(J.style.left)||0;!de&&K!==qe&&(J.dataset.dir=K>qe?"right":"left"),de&&(J.style.transition="none"),J.style.opacity="1",J.style.left=`${K}px`,J.style.right=`${P.clientWidth-K-X}px`,de&&(J.dataset.ready="1",J.offsetWidth,J.style.transition="")},H=()=>{let N=D.current;if(!N)return;let P=N.scrollWidth-N.clientWidth;T.current?.toggleAttribute("data-overflow",P>1),N.style.setProperty("--ui-segc-fade-l",N.scrollLeft>1?"24px":"0px"),N.style.setProperty("--ui-segc-fade-r",N.scrollLeft<P-1?"24px":"0px")},S=N=>{let P=D.current,J=x.current,j=J?.querySelector(":scope > .ui-segc__opt[data-active]");if(!P||!J||!j||P.scrollWidth<=P.clientWidth+1)return;let K=J.offsetLeft+j.offsetLeft-(P.clientWidth-j.offsetWidth)/2;P.scrollTo({left:Math.max(0,K),behavior:N?"smooth":"auto"})};(0,De.useLayoutEffect)(()=>{let N=x.current,P=D.current;if(!N||!P)return;let J=()=>{q(),w(!1),H()};J();let j=requestAnimationFrame(()=>T.current?.setAttribute("data-ready","")),K=0,X=new ResizeObserver(()=>{cancelAnimationFrame(K),K=requestAnimationFrame(J)});return X.observe(P),X.observe(N),N.querySelectorAll(".ui-segc__opt, .ui-segc__content").forEach(de=>X.observe(de)),()=>{X.disconnect(),cancelAnimationFrame(K),cancelAnimationFrame(j)}},[h.length,o,C,g]),(0,De.useLayoutEffect)(()=>{if(R.current===v)return;let N=R.current===void 0;R.current=v,N||(p.current=!0,clearTimeout(k.current),k.current=window.setTimeout(()=>p.current=!1,240)),w(!N),S(!N);let P=x.current;!N&&P&&P.contains(document.activeElement)&&z()[u]?.focus({preventScroll:!0})},[v]),(0,De.useEffect)(()=>()=>clearTimeout(k.current),[]);let E=N=>{let P=h.filter(de=>!de.disabled);if(!P.length||d)return;let J=s==="radio"?["ArrowLeft","ArrowUp"]:["ArrowLeft"],j=s==="radio"?["ArrowRight","ArrowDown"]:["ArrowRight"],K=P.findIndex(de=>de.value===V.current),X;J.includes(N.key)?X=P[(K-1+P.length)%P.length]:j.includes(N.key)?X=P[(K+1)%P.length]:N.key==="Home"?X=P[0]:N.key==="End"&&(X=P[P.length-1]),X&&(N.preventDefault(),_(X.value),z()[h.indexOf(X)]?.focus())},B=N=>{let P=-1,J=1/0;return z().forEach((j,K)=>{let X=j.getBoundingClientRect(),de=N<X.left?X.left-N:N>X.right?N-X.right:0;de<J&&(J=de,P=K)}),h[P]},G=()=>{M.current=null,T.current?.removeAttribute("data-pressed")},O=N=>{if(d||N.button!==0)return;let P=B(N.clientX);if(!P||P.disabled)return;let J=N.pointerType==="touch",j=!J||P.value===V.current;if(M.current={id:N.pointerId,touch:J,drag:j,x:N.clientX,moved:!1},j&&T.current?.setAttribute("data-pressed",""),!J){_(P.value);try{N.currentTarget.setPointerCapture(N.pointerId)}catch{}}},W=N=>{let P=M.current;if(!P||P.id!==N.pointerId||!P.moved&&Math.abs(N.clientX-P.x)<(P.touch?8:3)||(P.moved=!0,!P.drag))return;let J=B(N.clientX);J&&!J.disabled&&_(J.value)},U=N=>{let P=M.current;if(!(!P||P.id!==N.pointerId)){if(P.touch&&!P.moved){let J=B(N.clientX);J&&_(J.value)}G()}},Y=s==="tabs";return(0,it.jsxs)("div",{ref:T,className:["ui-segc",b].filter(Boolean).join(" "),"data-size":g,"data-variant":C,"data-full":o||void 0,"data-disabled":d||void 0,children:[(0,it.jsx)("style",{href:"ui-segmented-control-clean",precedence:"default",children:Cs}),(0,it.jsx)("div",{ref:D,className:"ui-segc__scroller",onScroll:H,children:(0,it.jsxs)("div",{ref:x,className:"ui-segc__track",role:Y?"tablist":"radiogroup","aria-label":f,"aria-labelledby":c,"aria-disabled":d||void 0,"aria-orientation":Y?"horizontal":void 0,onKeyDown:E,onPointerDown:O,onPointerMove:W,onPointerUp:U,onPointerCancel:G,onLostPointerCapture:G,children:[(0,it.jsx)("span",{ref:I,className:"ui-segc__pill","aria-hidden":"true"}),h.map((N,P)=>{let J=P===u,j=N.label??(N.icon?null:String(N.value)),K=Ns(N.count);return(0,it.jsx)("button",{type:"button",className:"ui-segc__opt",role:Y?"tab":"radio","aria-checked":Y?void 0:J,"aria-selected":Y?J:void 0,"aria-controls":Y?N.controls:void 0,"aria-label":N.ariaLabel,"data-active":J||void 0,disabled:N.disabled||d,tabIndex:P===m?0:-1,onClick:()=>_(N.value),children:(0,it.jsxs)("span",{className:"ui-segc__content",children:[N.icon&&(0,it.jsx)("span",{className:"ui-segc__icon",onErrorCapture:X=>X.target.style.visibility="hidden",children:N.icon}),j!=null&&(0,it.jsx)("span",{className:"ui-segc__label",dir:"auto",children:j}),K!=null&&K!==""&&(0,it.jsx)("span",{className:"ui-segc__count",children:K},String(K)),N.badge!=null&&(0,it.jsx)("span",{className:"ui-segc__badge",children:N.badge})]})},String(N.value))})]})})]})}var Ns=e=>typeof e=="number"?Number.isFinite(e)?e.toLocaleString(Oe()):null:e,Cs=`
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
`;var pt=$(ae(),1);function Ts({orientation:e="horizontal",decorative:t=!0,label:a,className:n,...i}){let r=e==="vertical",o=!r&&a!=null&&a!==!1&&a!=="",s=o&&(typeof a=="string"||typeof a=="number")?String(a):void 0,d=t?o?{}:{role:"none"}:{role:"separator","aria-orientation":r?"vertical":void 0,"aria-label":s};return(0,pt.jsxs)(pt.Fragment,{children:[(0,pt.jsx)("style",{href:"ui-separator-clean",precedence:"default",children:Ss}),(0,pt.jsx)("div",{className:["ui-sepc",n].filter(Boolean).join(" "),"data-orientation":r?"vertical":"horizontal","data-label":o?"":void 0,...d,...i,children:o&&(0,pt.jsxs)(pt.Fragment,{children:[(0,pt.jsx)("span",{className:"ui-sepc__line","aria-hidden":"true"}),(0,pt.jsx)("span",{className:"ui-sepc__label",children:a}),(0,pt.jsx)("span",{className:"ui-sepc__line","aria-hidden":"true"})]})})]})}var Ss=`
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
`;var kt=$(ae(),1);function Ls({width:e="100%",height:t=12,radius:a,line:n,className:i,style:r,...o}){let s=(0,kt.jsx)("span",{...n?{}:o,className:["ui-sklc",n?null:i].filter(Boolean).join(" "),style:{width:e,height:t,borderRadius:a,...n?null:r},"aria-hidden":"true"});return(0,kt.jsxs)(kt.Fragment,{children:[(0,kt.jsx)("style",{href:"ui-skeleton-clean",precedence:"default",children:en}),n?(0,kt.jsx)("span",{...o,className:["ui-sklc__line",i].filter(Boolean).join(" "),style:{height:n===!0?"1lh":n,...r},"aria-hidden":"true",children:s}):s]})}function Rs({label:e=Z("aui.loading"),className:t,children:a,...n}){return(0,kt.jsxs)("div",{...n,className:["ui-sklc-loading",t].filter(Boolean).join(" "),role:"status","aria-busy":"true","aria-label":e,children:[(0,kt.jsx)("style",{href:"ui-skeleton-clean",precedence:"default",children:en}),a]})}var en=`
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
`;var tn=$(he(),1),ft=$(ae(),1);function As({label:e,description:t,placement:a="start",size:n="md",className:i,id:r,disabled:o,ref:s,"aria-describedby":d,...f}){let c=(0,tn.useId)(),b=r??`${c}-input`,h=`${c}-desc`;return(0,ft.jsxs)("div",{className:["ui-swc",i].filter(Boolean).join(" "),"data-placement":a==="end"?"end":"start","data-size":n==="sm"?"sm":"md","data-disabled":o||void 0,children:[(0,ft.jsx)("style",{href:"ui-switch-clean",precedence:"default",children:zs}),(0,ft.jsxs)("label",{className:"ui-swc__row",htmlFor:b,children:[(0,ft.jsxs)("span",{className:"ui-swc__control",children:[(0,ft.jsx)("input",{...f,ref:s,id:b,type:"checkbox",role:"switch",className:"ui-swc__input",disabled:o,"aria-describedby":[d,t?h:null].filter(Boolean).join(" ")||void 0}),(0,ft.jsx)("span",{className:"ui-swc__track","aria-hidden":"true",children:(0,ft.jsx)("span",{className:"ui-swc__thumb"})})]}),(e!=null||t!=null)&&(0,ft.jsxs)("span",{className:"ui-swc__text",children:[e!=null&&(0,ft.jsx)("span",{className:"ui-swc__label",children:e}),t!=null&&(0,ft.jsx)("span",{className:"ui-swc__desc",id:h,children:t})]})]})]})}var zs=`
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
`;var gt=$(he(),1),Pe=$(ae(),1);function an({value:e,defaultValue:t=[],onChange:a,label:n,hint:i,error:r,optional:o=!1,placeholder:s=Z("aui.tag.add"),validate:d,normalize:f=D=>D.trim(),splitOnSpace:c=!1,max:b,avatar:h=!1,disabled:g=!1,name:C,id:L,className:y,"aria-label":v,ref:T}){let D=(0,gt.useId)(),x=L??`${D}-input`,I=`${D}-label`,V=`${D}-message`,p=`${D}-live`,[k,R]=(0,gt.useState)(t),M=e??k,[z,u]=(0,gt.useState)(""),[m,_]=(0,gt.useState)(""),[q,w]=(0,gt.useState)(!1),[H,S]=(0,gt.useState)(null),[E,B]=(0,gt.useState)(""),G=(0,gt.useRef)(null),O=(0,gt.useRef)(null),W=b!=null&&M.length>=b,U=r!=null&&typeof r!="boolean"&&r!==""?r:m||null,Y=!!r||!!m,N=U??(i!=null&&typeof i!="boolean"&&i!==""?i:null),P=c?/[\s,;]+/:/[,;\n]+/,J=te=>{e===void 0&&R(te),a?.(te)},j=(te,ce="")=>{let pe=te.split(P).map(f).filter(Boolean);if(!pe.length){u(ce);return}let Te=[],rt=[],Me="";for(let Be of pe){let ot=d?d(Be):!0;ot!==!0?(rt.push(Be),Me||(Me=ot)):M.includes(Be)||Te.includes(Be)?S({tag:Be,n:Date.now()}):b!=null&&M.length+Te.length>=b?(rt.push(Be),Me||(Me=Z("aui.tag.upTo",{max:b}))):Te.push(Be)}Te.length&&(J([...M,...Te]),B(Te.length===1?Z("aui.tag.added",{tag:Te[0]}):Z("aui.tag.addedMany",{count:Te.length}))),u([rt.join(c?" ":", "),ce].filter(Boolean).join(c?" ":", ")),_(Me)},K=(te,ce=!0)=>{J(M.filter(pe=>pe!==te)),B(Z("aui.tag.removed",{tag:te})),ce&&G.current?.focus()},X=()=>[...O.current?.querySelectorAll(".ui-tagc__chip")??[]],de=te=>{if(te.nativeEvent.isComposing)return;let ce=te.key===","||te.key===";"||c&&te.key===" ";if((te.key==="Enter"||te.key==="Tab"||ce)&&z.trim()){te.preventDefault(),j(z);return}if(ce){te.preventDefault();return}if(te.key==="Backspace"&&!z&&M.length){te.preventDefault(),q?(K(M[M.length-1]),w(!1)):w(!0);return}if(te.key==="ArrowLeft"&&te.currentTarget.selectionStart===0&&M.length){te.preventDefault(),X().at(-1)?.focus();return}te.key==="Escape"&&z&&(te.preventDefault(),u(""),_("")),w(!1)},qe=(te,ce)=>{let pe=X();if(te.key==="ArrowLeft")te.preventDefault(),pe[Math.max(0,ce-1)]?.focus();else if(te.key==="ArrowRight")te.preventDefault(),ce+1<pe.length?pe[ce+1].focus():G.current?.focus();else if(te.key==="Backspace"||te.key==="Delete"){te.preventDefault();let Te=pe[ce+1]??null;K(M[ce],!1),window.setTimeout(()=>Te&&Te.isConnected?Te.focus():G.current?.focus())}},ve=te=>{let ce=te.clipboardData.getData("text");P.test(ce.trim())&&(te.preventDefault(),j(z+(z?c?" ":",":"")+ce))};return(0,Pe.jsxs)("div",{className:["ui-tagc",y].filter(Boolean).join(" "),"data-invalid":Y||void 0,"data-disabled":g||void 0,children:[(0,Pe.jsx)("style",{href:"ui-tag-input-clean",precedence:"default",children:Ps}),n!=null&&(0,Pe.jsxs)("div",{className:"ui-tagc__head",children:[(0,Pe.jsx)("label",{className:"ui-tagc__label",id:I,htmlFor:x,children:n}),o&&(0,Pe.jsx)("span",{className:"ui-tagc__optional",children:Z("aui.optional")})]}),(0,Pe.jsxs)("div",{ref:O,className:"ui-tagc__box",onPointerDown:te=>{te.target===te.currentTarget&&(te.preventDefault(),G.current?.focus())},children:[M.map((te,ce)=>(0,Pe.jsxs)("span",{className:"ui-tagc__chip",tabIndex:-1,title:te,"data-armed":q&&ce===M.length-1||void 0,"data-flash":H?.tag===te?H.n:void 0,onKeyDown:pe=>qe(pe,ce),onAnimationEnd:pe=>pe.animationName==="ui-tagc-flash"&&S(null),children:[h&&(0,Pe.jsx)("span",{className:"ui-tagc__avatar","aria-hidden":"true",children:(Array.from(te)[0]??"").toUpperCase()}),(0,Pe.jsx)("span",{className:"ui-tagc__text",children:te}),!g&&(0,Pe.jsx)("button",{type:"button",className:"ui-tagc__remove",tabIndex:-1,"aria-label":Z("aui.tag.remove",{tag:te}),onPointerDown:pe=>pe.preventDefault(),onClick:()=>K(te),children:(0,Pe.jsx)("svg",{viewBox:"0 0 12 12",width:"10",height:"10","aria-hidden":"true",children:(0,Pe.jsx)("path",{d:"M3 3l6 6M9 3l-6 6"})})})]},te)),(0,Pe.jsx)("input",{ref:te=>{G.current=te,typeof T=="function"?T(te):T&&(T.current=te)},id:x,className:"ui-tagc__input",value:z,placeholder:W?"":M.length?Z("aui.tag.addMore"):s,disabled:g||W,dir:"auto",autoComplete:"off",spellCheck:!1,"aria-label":v,"aria-invalid":Y||void 0,"aria-describedby":[N?V:null,p].filter(Boolean).join(" "),onChange:te=>{let ce=te.target.value;w(!1),m&&_("");let pe=ce.split(P);pe.length>1?j(pe.slice(0,-1).join(","),pe[pe.length-1]):u(ce)},onKeyDown:de,onPaste:ve,onBlur:()=>{w(!1),z.trim()&&j(z)}})]}),C&&M.map(te=>(0,Pe.jsx)("input",{type:"hidden",name:C,value:te},te)),(N||b!=null)&&(0,Pe.jsxs)("div",{className:"ui-tagc__foot",children:[N&&(0,Pe.jsx)("p",{className:"ui-tagc__message",id:V,"aria-live":U?"polite":void 0,children:N},U?"error":"hint"),b!=null&&(0,Pe.jsxs)("span",{className:"ui-tagc__count","data-full":W||void 0,children:[M.length,"/",b]})]}),(0,Pe.jsx)("span",{className:"ui-tagc__sr",id:p,role:"status",children:E})]})}var Ps=`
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
`;var Xe=$(he(),1),Ie=$(ae(),1);function nn({label:e,hint:t,error:a,optional:n=!1,counter:i=!1,minRows:r=3,maxRows:o=10,expandable:s=!1,expandedRows:d=16,expanded:f,onExpandedChange:c,onSubmitShortcut:b,className:h,inputClassName:g,id:C,value:L,defaultValue:y,onChange:v,onKeyDown:T,disabled:D,readOnly:x,maxLength:I,ref:V,"aria-describedby":p,...k}){let R=(0,Xe.useId)(),M=C??`${R}-input`,z=`${R}-message`,u=`${R}-count`,m=(0,Xe.useRef)(null),[_,q]=(0,Xe.useState)(String(y??"")),w=L!=null?String(L):_,[H,S]=(0,Xe.useState)(!1),E=s&&(f??H),[B,G]=(0,Xe.useState)(!1),O=(0,Xe.useRef)(0);(0,Xe.useEffect)(()=>()=>window.clearTimeout(O.current),[]);let W=!!a||k["aria-invalid"]===!0||k["aria-invalid"]==="true",U=ma(a)?a:ma(t)?t:null,Y=i&&typeof I=="number",N=e==null&&!k["aria-label"]&&!k["aria-labelledby"]&&typeof k.placeholder=="string"?k.placeholder:void 0,P=()=>{let j=m.current;if(!j)return;let K=getComputedStyle(j),X=parseFloat(K.lineHeight)||20,de=parseFloat(K.paddingTop)+parseFloat(K.paddingBottom),qe=(E?Math.max(d,r):r)*X+de,ve=(E?Math.max(d,o):Math.max(o,r))*X+de,te=j.style.height;j.style.height="auto";let ce=j.scrollHeight,pe=Math.min(Math.max(ce,qe),ve);j.style.height=te,j.offsetHeight,j.style.height=`${pe}px`,j.style.overflowY=ce>ve+1?"auto":"hidden"};(0,Xe.useLayoutEffect)(P,[w,E,r,o,d]),(0,Xe.useEffect)(()=>{let j=m.current;if(!j||typeof ResizeObserver>"u")return;let K=j.clientWidth,X=new ResizeObserver(()=>{j.clientWidth!==K&&(K=j.clientWidth,P())}),de=window.matchMedia("(pointer: coarse)");return de.addEventListener("change",P),X.observe(j),()=>{X.disconnect(),de.removeEventListener("change",P)}}),(0,Xe.useEffect)(()=>{let j=m.current?.form;if(!j||L!==void 0)return;let K=()=>window.setTimeout(()=>q(m.current?.value??""));return j.addEventListener("reset",K),()=>j.removeEventListener("reset",K)},[L]);let J=()=>{let j=!E;G(!0),window.clearTimeout(O.current),O.current=window.setTimeout(()=>G(!1),320),f===void 0&&S(j),c?.(j)};return(0,Ie.jsxs)("div",{className:["ui-tac",h].filter(Boolean).join(" "),"data-invalid":W||void 0,"data-disabled":D||void 0,"data-readonly":x||void 0,"data-expandable":s||void 0,children:[(0,Ie.jsx)("style",{href:"ui-text-area-clean",precedence:"default",children:Ds}),e!=null&&(0,Ie.jsxs)("div",{className:"ui-tac__head",children:[(0,Ie.jsx)("label",{className:"ui-tac__label",htmlFor:M,children:e}),n&&(0,Ie.jsx)("span",{className:"ui-tac__optional",children:Z("aui.optional")})]}),(0,Ie.jsxs)("div",{className:"ui-tac__box",children:[(0,Ie.jsx)("textarea",{...k,ref:j=>{m.current=j,typeof V=="function"?V(j):V&&(V.current=j)},id:M,className:["ui-tac__input",g].filter(Boolean).join(" "),rows:r,value:L,defaultValue:y,disabled:D,readOnly:x,maxLength:I,dir:k.dir??"auto","aria-label":k["aria-label"]??N,"aria-invalid":W||void 0,"aria-describedby":[p,U?z:null,Y?u:null].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":b?"Meta+Enter Control+Enter":k["aria-keyshortcuts"],"data-gliding":B||void 0,onChange:j=>{L===void 0&&q(j.target.value),v?.(j)},onKeyDown:j=>{b&&j.key==="Enter"&&(j.metaKey||j.ctrlKey)&&!j.nativeEvent.isComposing&&(j.preventDefault(),b(j.currentTarget.value)),T?.(j)}}),s&&!D&&(0,Ie.jsx)("button",{type:"button",className:"ui-tac__expand","aria-label":E?Z("aui.lessRoom"):Z("aui.moreRoom"),"aria-pressed":E,"aria-controls":M,onClick:J,children:(0,Ie.jsx)("span",{className:"ui-tac__swap",children:E?(0,Ie.jsx)(Hs,{}):(0,Ie.jsx)(Is,{})},E?"less":"more")})]}),(U||Y)&&(0,Ie.jsxs)("div",{className:"ui-tac__foot",children:[(0,Ie.jsx)("p",{className:"ui-tac__message",id:z,dir:"auto","aria-live":ma(a)?"polite":void 0,children:U},ma(a)?"error":"hint"),Y&&(0,Ie.jsxs)("span",{className:"ui-tac__count",id:u,"data-full":w.length===I||void 0,"data-over":w.length>I||void 0,children:[w.length.toLocaleString(Oe()),"/",I.toLocaleString(Oe())]})]})]})}var ma=e=>e!=null&&typeof e!="boolean"&&e!=="";function Is(){return(0,Ie.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Ie.jsx)("path",{d:"M16.5 3h4.5v4.5M21 3l-6 6M7.5 21H3v-4.5M3 21l6-6"})})}function Hs(){return(0,Ie.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Ie.jsx)("path",{d:"M14.5 5v4.5H19M14.5 9.5 20 4M9.5 19v-4.5H5M9.5 14.5 4 20"})})}var Ds=`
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
`;var ht=$(he(),1),le=$(ae(),1);function rn({label:e,hint:t,error:a,prefix:n,suffix:i,size:r="md",optional:o=!1,clearable:s=!1,copyable:d=!1,counter:f=!1,onClear:c,onKeyDown:b,className:h,inputClassName:g,id:C,type:L="text",value:y,defaultValue:v,onChange:T,disabled:D,readOnly:x,maxLength:I,ref:V,"aria-describedby":p,...k}){let R=(0,ht.useId)(),M=C??`${R}-input`,z=`${R}-message`,u=`${R}-count`,m=(0,ht.useRef)(null),[_,q]=(0,ht.useState)(String(v??"")),w=y!=null?String(y):_,H=L==="password",[S,E]=(0,ht.useState)(!1),[B,G]=(0,ht.useState)(!1),O=(0,ht.useRef)(0);(0,ht.useEffect)(()=>()=>window.clearTimeout(O.current),[]);let W=!!a||k["aria-invalid"]===!0||k["aria-invalid"]==="true",U=ba(a)?a:ba(t)?t:null,Y=f&&typeof I=="number",N=e==null&&!k["aria-label"]&&!k["aria-labelledby"]&&typeof k.placeholder=="string"?k.placeholder:void 0;(0,ht.useEffect)(()=>{let X=m.current?.form;if(!X||y!==void 0)return;let de=()=>window.setTimeout(()=>q(m.current?.value??""));return X.addEventListener("reset",de),()=>X.removeEventListener("reset",de)},[y]);let P=s&&!D&&!x&&w.length>0,J=Bs.includes(r)?r:"md",j=()=>{let X=m.current;X&&(Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set?.call(X,""),X.dispatchEvent(new Event("input",{bubbles:!0})),X.focus(),c?.())},K=async()=>{try{await navigator.clipboard.writeText(w)}catch{m.current?.select();return}G(!0),window.clearTimeout(O.current),O.current=window.setTimeout(()=>G(!1),1600)};return(0,le.jsxs)("div",{className:["ui-tfc",h].filter(Boolean).join(" "),"data-size":J,"data-invalid":W||void 0,"data-disabled":D||void 0,"data-readonly":x||void 0,children:[(0,le.jsx)("style",{href:"ui-text-field-clean",precedence:"default",children:js}),e!=null&&(0,le.jsxs)("div",{className:"ui-tfc__head",children:[(0,le.jsx)("label",{className:"ui-tfc__label",htmlFor:M,children:e}),o&&(0,le.jsx)("span",{className:"ui-tfc__optional",children:Z("aui.optional")})]}),(0,le.jsxs)("div",{className:"ui-tfc__box",onPointerDown:X=>{X.target===m.current||X.target.closest("button")||(X.preventDefault(),m.current?.focus())},children:[n!=null&&(0,le.jsx)("span",{className:"ui-tfc__affix","data-side":"start",children:typeof n=="string"?(0,le.jsx)("span",{className:"ui-tfc__affix-text",children:n}):n}),(0,le.jsx)("input",{...k,ref:X=>{m.current=X,typeof V=="function"?V(X):V&&(V.current=X)},id:M,className:["ui-tfc__input",g].filter(Boolean).join(" "),type:H&&S?"text":L,value:y,defaultValue:v,disabled:D,readOnly:x,maxLength:I,"aria-label":k["aria-label"]??N,"aria-invalid":W||void 0,"aria-describedby":[p,U?z:null,Y?u:null].filter(Boolean).join(" ")||void 0,dir:k.dir??"auto","data-revealed":H?S?"true":"false":void 0,onKeyDown:X=>{X.key==="Escape"&&P&&(X.preventDefault(),j()),b?.(X)},onChange:X=>{y===void 0&&q(X.target.value),T?.(X)}}),i!=null&&(0,le.jsx)("span",{className:"ui-tfc__affix","data-side":"end",children:i}),P&&(0,le.jsx)("button",{type:"button",className:"ui-tfc__action","aria-label":Z("aui.clear"),tabIndex:-1,onClick:j,children:(0,le.jsx)(Fs,{})}),H&&!D&&(0,le.jsx)("button",{type:"button",className:"ui-tfc__action","aria-label":S?Z("aui.hidePassword"):Z("aui.showPassword"),"aria-pressed":S,onClick:()=>E(X=>!X),children:(0,le.jsx)("span",{className:"ui-tfc__swap",children:S?(0,le.jsx)(Ws,{}):(0,le.jsx)(Os,{})},S?"hide":"show")}),d&&(0,le.jsx)("button",{type:"button",className:"ui-tfc__action","data-copied":B||void 0,"aria-label":B?Z("aui.copied"):Z("aui.copy"),onClick:K,disabled:D||!w,children:(0,le.jsx)("span",{className:"ui-tfc__swap",children:B?(0,le.jsx)(qs,{}):(0,le.jsx)($s,{})},B?"done":"copy")}),d&&(0,le.jsx)("span",{className:"ui-tfc__sr",role:"status",children:B?Z("aui.copied"):""})]}),(U||Y)&&(0,le.jsxs)("div",{className:"ui-tfc__foot",children:[(0,le.jsx)("p",{className:"ui-tfc__message",id:z,dir:"auto","aria-live":ba(a)?"polite":void 0,children:U},ba(a)?"error":"hint"),Y&&(0,le.jsxs)("span",{className:"ui-tfc__count",id:u,"data-full":w.length===I||void 0,"data-over":w.length>I||void 0,children:[w.length,"/",I]})]})]})}var Bs=["sm","md","lg"],ba=e=>e!=null&&typeof e!="boolean"&&e!=="";function Fs(){return(0,le.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"currentColor","aria-hidden":"true",children:(0,le.jsx)("path",{d:"M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm3.53 12.22a.75.75 0 1 1-1.06 1.06L12 13.06l-2.47 2.47a.75.75 0 0 1-1.06-1.06L10.94 12 8.47 9.53a.75.75 0 0 1 1.06-1.06L12 10.94l2.47-2.47a.75.75 0 1 1 1.06 1.06L13.06 12l2.47 2.47Z"})})}function Os(){return(0,le.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,le.jsx)("path",{d:"M21.544 11.045C21.848 11.471 22 11.685 22 12c0 .316-.152.529-.456.955C20.178 14.871 16.689 19 12 19c-4.69 0-8.178-4.13-9.544-6.045C2.152 12.529 2 12.315 2 12c0-.316.152-.529.456-.955C3.822 9.129 7.311 5 12 5c4.69 0 8.178 4.13 9.544 6.045Z"}),(0,le.jsx)("path",{d:"M15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z"})]})}function Ws(){return(0,le.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,le.jsx)("path",{d:"M19.439 15.439c.996-.91 1.719-1.82 2.105-2.36.304-.426.456-.64.456-.955 0-.316-.152-.529-.456-.955C20.178 9.253 16.689 5.124 12 5.124c-.908 0-1.77.155-2.582.418M6.74 6.869c-2.09 1.267-3.6 3.083-4.284 4.04-.304.426-.456.64-.456.955 0 .316.152.529.456.955C3.822 14.735 7.311 18.864 12 18.864c2.008 0 3.786-.757 5.26-1.746"}),(0,le.jsx)("path",{d:"M9.858 10a2.98 2.98 0 0 0-.858 2.124 3 3 0 0 0 5.124 2.12M3 3l18 18"})]})}function $s(){return(0,le.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,le.jsx)("path",{d:"M9 15c0-2.828 0-4.243.879-5.121C10.757 9 12.172 9 15 9h1c2.828 0 4.243 0 5.121.879C22 10.757 22 12.172 22 15v1c0 2.828 0 4.243-.879 5.121C20.243 22 18.828 22 16 22h-1c-2.828 0-4.243 0-5.121-.879C9 20.243 9 18.828 9 16v-1Z"}),(0,le.jsx)("path",{d:"M17 9c-.003-2.957-.047-4.489-.908-5.538a4 4 0 0 0-.554-.554C14.43 2 12.788 2 9.5 2c-3.287 0-4.931 0-6.038.908a4 4 0 0 0-.554.554C2 4.57 2 6.212 2 9.5c0 3.287 0 4.931.908 6.038a4 4 0 0 0 .554.554c1.05.86 2.58.906 5.538.908"})]})}function qs(){return(0,le.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,le.jsx)("path",{className:"ui-tfc__check",d:"M5 12.5 9.5 17 19 7",pathLength:1})})}var js=`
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
`;var Le=$(he(),1),xt=$(ae(),1),Vs=300,Us=120,Et={current:null,warmUntil:0};function on({content:e,shortcut:t,children:a,side:n="top",align:i="center",offset:r=10,delay:o=500,disabled:s,open:d,onOpenChange:f,className:c}){let b=(0,Le.useId)(),h=`${b}-tip`,g=`${b}-keys`,C=(0,Le.useRef)(null),L=(0,Le.useRef)(null),y=(0,Le.useRef)(0),v=(0,Le.useRef)(!1),[T,D]=(0,Le.useState)(!1),[x,I]=(0,Le.useState)(!1),[V,p]=(0,Le.useState)(!1),k=e==null||typeof e=="boolean"||e==="",R=!s&&!k&&(d??T),M=(0,Le.useRef)(()=>{});M.current=E=>{window.clearTimeout(y.current),d===void 0&&D(E),E!==R&&f?.(E)};let z=(0,Le.useRef)({close:()=>M.current(!1)}),u=E=>{window.clearTimeout(y.current);let B=C.current;if(s||k||v.current||!B||B.getAttribute("aria-expanded")==="true")return;let G=Et.current&&Et.current!==z.current||Date.now()<Et.warmUntil;E||G?(I(!!G),M.current(!0)):y.current=window.setTimeout(()=>{I(!1),M.current(!0)},Math.max(0,o))},m=(E=!1)=>{window.clearTimeout(y.current),E?y.current=window.setTimeout(()=>M.current(!1),Us):M.current(!1)};if((0,Le.useEffect)(()=>{if(!R)return;let E=z.current;Et.current&&Et.current!==E&&Et.current.close(),Et.current=E;let B=C.current,G=(B?.getAttribute("aria-label")||B?.textContent||"").trim();return p(typeof e=="string"&&e.trim()===G),()=>{Et.current===E&&(Et.current=null,Et.warmUntil=Date.now()+Vs)}},[R]),(0,Le.useEffect)(()=>()=>window.clearTimeout(y.current),[]),(0,Le.useLayoutEffect)(()=>{let E=L.current;if(!R||!E)return;Ks(E);let B=()=>{let O=C.current;O&&Xs(E,O,n,i,r)};B(),window.addEventListener("resize",B),window.addEventListener("scroll",B,!0);let G=typeof ResizeObserver>"u"?null:new ResizeObserver(B);return G?.observe(E),()=>{window.removeEventListener("resize",B),window.removeEventListener("scroll",B,!0),G?.disconnect(),Gs(E)}},[R,n,i,r]),(0,Le.useEffect)(()=>{if(!R)return;let E=B=>{B.key!=="Escape"||B.defaultPrevented||(B.preventDefault(),B.stopPropagation(),v.current=!0,M.current(!1))};return window.addEventListener("keydown",E,!0),()=>window.removeEventListener("keydown",E,!0)},[R]),!(0,Le.isValidElement)(a))return(0,xt.jsx)(xt.Fragment,{children:a});let _=a.props,q=(E,B)=>_[E]?.(B),w=(E,B)=>G=>{q(E,G),G.defaultPrevented||B(G)},H=[_["aria-describedby"],R&&(V?t?g:null:h)].filter(Boolean).join(" ")||void 0,S=(0,Le.cloneElement)(a,{ref:E=>{C.current=E;let B=_.ref;typeof B=="function"?B(E):B&&(B.current=E)},"aria-describedby":H,onPointerEnter:w("onPointerEnter",E=>{E.pointerType!=="touch"&&u(!1)}),onPointerLeave:w("onPointerLeave",E=>{v.current=!1,E.pointerType!=="touch"&&m(!0)}),onPointerDown:w("onPointerDown",()=>{v.current=!0,m()}),onClick:w("onClick",()=>{v.current=!0,m()}),onFocus:w("onFocus",E=>{let B=!0;try{B=E.currentTarget.matches(":focus-visible")}catch{}B&&u(!0)}),onBlur:w("onBlur",()=>{v.current=!1,m()})});return(0,xt.jsxs)(xt.Fragment,{children:[S,R&&(0,xt.jsxs)("span",{ref:L,id:h,role:"tooltip",className:["ui-tipc",c].filter(Boolean).join(" "),popover:"manual","data-side":n,"data-instant":x||void 0,onPointerEnter:()=>window.clearTimeout(y.current),onPointerLeave:()=>m(!0),children:[(0,xt.jsx)("style",{href:"ui-tooltip-clean",precedence:"default",children:Ys}),(0,xt.jsx)("span",{className:"ui-tipc__text",dir:"auto",children:e}),t&&(0,xt.jsx)("kbd",{className:"ui-tipc__keys",id:g,children:t})]})]})}function Ks(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function Gs(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function Xs(e,t,a,n,i){let o=t.getBoundingClientRect(),s=document.documentElement.clientWidth||window.innerWidth,d=window.innerHeight,f=e.offsetWidth,c=e.offsetHeight,b={bottom:d-o.bottom-i-8,top:o.top-i-8,right:s-o.right-i-8,left:o.left-i-8},h={top:"bottom",bottom:"top",left:"right",right:"left"},g=a;b[g]<(g==="top"||g==="bottom"?c:f)&&b[h[g]]>b[g]&&(g=h[g]),(g==="left"||g==="right")&&b[g]<f&&(g=b.top>=c||b.top>=b.bottom?"top":"bottom");let C=getComputedStyle(t).direction==="rtl",L=(g==="top"||g==="bottom")&&C&&n!=="center"?n==="start"?"end":"start":n,y,v;g==="top"||g==="bottom"?(y=g==="bottom"?o.bottom+i:o.top-i-c,v=L==="start"?o.left:L==="end"?o.right-f:o.left+o.width/2-f/2,v=Math.min(Math.max(8,v),s-8-f)):(v=g==="right"?o.right+i:o.left-i-f,y=L==="start"?o.top:L==="end"?o.bottom-c:o.top+o.height/2-c/2,y=Math.min(Math.max(8,y),Math.max(8,d-8-c))),e.style.top=`${Math.round(y)}px`,e.style.left=`${Math.round(v)}px`,e.dataset.side=g}var Ys=`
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
`;var $e=$(he(),1),je=$(ae(),1);function sn({items:e,expanded:t,defaultExpanded:a,onExpandedChange:n,selected:i,defaultSelected:r=null,onSelect:o,guides:s=!0,emptyText:d=Z("aui.empty"),"aria-label":f,"aria-labelledby":c,className:b}){let h=(0,$e.useId)(),g=(0,$e.useRef)(null),C=(0,$e.useRef)(new Map),{roots:L,byId:y}=(0,$e.useMemo)(()=>Zs(e),[e]),[v,T]=(0,$e.useState)(()=>Array.isArray(a)?a:[]),D=t!==void 0?Array.isArray(t)?t:[]:v,x=(0,$e.useMemo)(()=>new Set(D.map(String)),[D]),[I,V]=(0,$e.useState)(r),p=i!==void 0?i:I,[k,R]=(0,$e.useState)(null),M=(0,$e.useRef)(new Set),z=(0,$e.useMemo)(()=>{let O=[],W=U=>{for(let Y of U)O.push(Y),Y.kids&&x.has(Y.id)&&W(Y.kids)};return W(L),O},[L,x]),u=z.filter(O=>!O.node.disabled),m=(O,W)=>{if(x.has(O)===W)return;let U=W?[...D,O]:D.filter(Y=>String(Y)!==O);t===void 0&&T(U),n?.(U)},_=O=>{let W=O.filter(Y=>!x.has(Y));if(!W.length)return;let U=[...D,...W];t===void 0&&T(U),n?.(U)},q=O=>{O.node.disabled||(i===void 0&&V(O.id),o?.(O.id,O.node))},w=O=>{O&&C.current.get(O)?.focus()},H=(u.find(O=>O.id===k)??u.find(O=>O.id===p)??u[0])?.id;(0,$e.useEffect)(()=>{let O=document.activeElement;if(!O||!g.current?.contains(O)||O.getAttribute("role")!=="treeitem")return;let W=O.dataset.id,U=new Set(z.map(Y=>Y.id));if(!(W&&U.has(W))){for(;W&&!U.has(W);)W=y.get(W)?.parent;W&&w(W)}},[z,y]);let S=(0,$e.useRef)({text:"",at:0}),E=(O,W)=>{let U=Date.now(),Y=S.current;Y.text=U-Y.at>700?O:Y.text+O,Y.at=U;let N=Y.text.toLocaleLowerCase(),P=[...N].every(K=>K===N[0]),J=P?N[0]:N,j=P?W+1:W;for(let K=0;K<u.length;K++){let X=u[(j+K+u.length)%u.length];if(String(X.node.label??"").trimStart().toLocaleLowerCase().startsWith(J))return w(X.id)}},B=O=>{let W=O.target;if(W.getAttribute("role")!=="treeitem"||O.ctrlKey||O.metaKey||O.altKey)return;let U=y.get(W.dataset.id??"");if(!U)return;let Y=u.indexOf(U),N=g.current?getComputedStyle(g.current).direction==="rtl":!1,P=N?"ArrowLeft":"ArrowRight",J=N?"ArrowRight":"ArrowLeft",j=U.kids!==null&&x.has(U.id),K=!0;switch(O.key){case"ArrowDown":w(u[Y+1]?.id);break;case"ArrowUp":w(Y>0?u[Y-1].id:void 0);break;case"Home":w(u[0]?.id);break;case"End":w(u[u.length-1]?.id);break;case P:U.kids&&!U.node.disabled&&(j?w(U.kids.find(X=>!X.node.disabled)?.id):m(U.id,!0));break;case J:j?m(U.id,!1):w(U.parent??void 0);break;case"Enter":q(U),U.kids&&!U.node.disabled&&m(U.id,!j);break;case" ":q(U);break;case"*":{let X=U.parent?y.get(U.parent)?.kids??[]:L;_(X.filter(de=>de.kids&&!de.node.disabled).map(de=>de.id));break}default:O.key.length===1&&/\S/.test(O.key)?E(O.key,Y):K=!1}K&&O.preventDefault()},G=O=>O.map(W=>{let U=W.kids!==null,Y=U&&x.has(W.id);Y&&M.current.add(W.id);let N=!!W.node.disabled,P=`${h}-l${W.n}`,J=`${h}-m${W.n}`,j=Y&&W.node.openIcon!=null?W.node.openIcon:W.node.icon;return(0,je.jsxs)("li",{ref:K=>{K?C.current.set(W.id,K):C.current.delete(W.id)},role:"treeitem",className:"ui-tvc__item","data-id":W.id,"aria-level":W.depth+1,"aria-posinset":W.pos,"aria-setsize":W.size,"aria-expanded":U?Y:void 0,"aria-selected":W.id===p,"aria-disabled":N||void 0,"aria-labelledby":P,"aria-describedby":W.node.meta!=null?J:void 0,tabIndex:W.id===H?0:-1,onFocus:K=>{K.target===K.currentTarget&&R(W.id)},children:[(0,je.jsxs)("div",{className:"ui-tvc__row",style:{"--ui-tvc-d":W.depth},onMouseDown:N?K=>K.preventDefault():void 0,onClick:()=>{N||(q(W),U&&m(W.id,!Y))},children:[(0,je.jsx)("span",{className:"ui-tvc__chev","aria-hidden":"true",onClick:U?K=>{K.stopPropagation(),N||m(W.id,!Y)}:void 0,children:U&&(0,je.jsx)(Js,{})}),j!=null&&(0,je.jsx)("span",{className:"ui-tvc__icon","aria-hidden":"true",children:j}),(0,je.jsx)("span",{className:"ui-tvc__label",id:P,dir:"auto",title:W.node.label,children:W.node.label}),W.node.meta!=null&&(0,je.jsx)("span",{className:"ui-tvc__meta",id:J,dir:"auto",children:W.node.meta})]}),U&&(0,je.jsx)("div",{className:"ui-tvc__fold","data-open":Y||void 0,children:(0,je.jsx)("ul",{role:"group",className:"ui-tvc__group",style:{"--ui-tvc-d":W.depth+1},children:(Y||M.current.has(W.id))&&(W.kids.length?G(W.kids):(0,je.jsx)("li",{role:"none",className:"ui-tvc__empty",style:{"--ui-tvc-d":W.depth+1},children:d}))})})]},W.id)});return(0,je.jsxs)("ul",{ref:g,role:"tree","aria-label":f,"aria-labelledby":c,className:["ui-tvc",b].filter(Boolean).join(" "),"data-guides":s||void 0,onKeyDown:B,children:[(0,je.jsx)("style",{href:"ui-tree-view-clean",precedence:"default",children:Qs}),G(L)]})}function Zs(e){let t=new Map,a=0,n=(i,r,o)=>{let s=[];for(let d of Array.isArray(i)?i:[]){if(!d||d.id==null)continue;let f=String(d.id);if(t.has(f))continue;let c={node:d,id:f,n:a++,depth:r,parent:o,pos:0,size:0,kids:null};t.set(f,c),s.push(c)}return s.forEach((d,f)=>{d.pos=f+1,d.size=s.length,d.kids=Array.isArray(d.node.children)?n(d.node.children,r+1,d.id):null}),s};return{roots:n(e,0,null),byId:t}}var Js=()=>(0,je.jsx)("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:(0,je.jsx)("path",{d:"M9 6c0 0 6 4.42 6 6s-6 6-6 6",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})}),Qs=`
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
`;var _e=$(he(),1);var Ce=$(he(),1);var ln=$(he(),1),et=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Xt=(e,t,a)=>typeof e?.animate=="function"?e.animate(t,a):null,Ka=".ui-dmc__panel, .ui-popc, .ui-tipc, .ui-bcrc__menu, .ob-menu, .ob-prompt",Ga=".ob-sheet, .ob-scrim",ia=".ob-etapa",Ya="cubic-bezier(0.4, 0, 0.7, 0.4)",dn="cubic-bezier(0.22, 1, 0.36, 1)",ec=".ob-app, .ob-shell, .ob-shell__detail",cn={top:"0 4px",bottom:"0 -4px",left:"4px 0",right:"-4px 0"},Za=new WeakMap;function va(e){let t=e.cloneNode(!0),a=[e,...e.querySelectorAll("*")],n=[t,...t.querySelectorAll("*")];a.forEach((i,r)=>{"value"in i&&i.localName!=="button"&&i.localName!=="li"&&(n[r].value=i.value),i.checked&&(n[r].checked=!0)}),t.rolar=()=>a.forEach((i,r)=>{Za.get(i)&&(n[r].scrollTop=Za.get(i))});for(let i of[t,...t.querySelectorAll("[id]")])i.removeAttribute("id");for(let i of t.querySelectorAll(".ob-traco :is(line, circle)"))i.style.stroke="currentColor";return t.setAttribute("aria-hidden","true"),t.setAttribute("data-copia",""),t.inert=!0,t}function xa(e,t,a,n=Ya){let i=Xt(e,t,{duration:a,easing:n,fill:"forwards"}),r=()=>e.remove();if(!i)return r();i.onfinish=r,setTimeout(r,a*3)}function tc(e,t){let a=va(e);t.appendChild(a),a.hasAttribute("popover")&&"showPopover"in a&&a.showPopover(),a.rolar(),xa(a,[{opacity:1,translate:"0 0",scale:1},{opacity:0,translate:cn[e.dataset.side]??cn.bottom,scale:.98}],e.matches(".ui-tipc")?110:160)}var Zt=new WeakMap;function ac(e,t){let a=va(e),n=e.matches(".ob-scrim");t.appendChild(a),a.rolar();let i=Zt.get(e);xa(a,n?[{opacity:e.style.opacity||1},{opacity:0}]:[{translate:e.style.translate||"0 0"},{translate:"0 105%"}],i?.ms??(n?240:260),i?.curva)}function Xa(e,t){let a=va(e),n=a.querySelector(".ob-step"),i=(e.matches(ia)?e:t).classList.contains("ob-touch");t.appendChild(a),a.rolar(),n&&(n.style.setProperty("animation","none","important"),i?Xt(n,[{translate:"0 0"},{translate:"0 calc(100% + 48px)"}],{duration:260,easing:Ya,fill:"forwards"}):Xt(n,[{opacity:1,scale:1},{opacity:0,scale:.98}],{duration:150,easing:"ease-in",fill:"forwards"}));for(let r of a.children)!r.matches(".ob-etapa__rola")&&!a.matches(".ob-etapa__rola")&&(r.style.animation="none",Xt(r,[{opacity:1},{opacity:0}],{duration:i?240:180,easing:Ya,fill:"forwards"}));xa(a,[{visibility:"visible"},{visibility:"visible"}],i?260:180)}function ic(e,t,a){let n=va(e);t.insertBefore(n,a&&a.parentNode===t?a:null);let i=n.offsetWidth,r=parseFloat(getComputedStyle(t).columnGap)||0;n.style.overflow="hidden",n.style.minWidth="0",xa(n,[{width:i+"px",opacity:1,scale:1},{opacity:0,offset:.6},{width:"0px",paddingInline:"0px",marginInlineEnd:-r+"px",opacity:0,scale:.9}],220)}var un=e=>Xt(e,e.matches(".ob-topo, .ob-appbar")?[{opacity:0},{opacity:1}]:[{opacity:0,translate:"0 12px"},{opacity:1,translate:"0 0"}],{duration:320,easing:dn});function nc(e){if(et())return;let t=new Set(e.filter(n=>[...n.removedNodes].some(i=>i.nodeType===1&&!i.matches(Ka+", "+Ga)&&!i.hasAttribute("data-copia"))).map(n=>n.target)),a=e.some(n=>[...n.addedNodes].some(i=>i.nodeType===1&&i.matches(".ui-tipc[data-instant]")));for(let n of e){let i=n.target;if(i.isConnected){if(n.type==="attributes"){if(i.getAttribute("aria-selected")==="true"&&n.oldValue!=="true"&&i.matches(".ob-item"))for(let r of i.closest(".ob-shell")?.querySelector(".ob-shell__detail")?.children??[])r.getAnimations?.().length||un(r);continue}if(t.has(i)&&i.matches?.(ec))for(let r of n.addedNodes)r.nodeType===1&&r.isConnected&&!r.hasAttribute("data-copia")&&!r.matches(Ka+", "+Ga+", .ob-tabbar, .ui-dlgc, style, script")&&un(r);for(let r of n.removedNodes)r.nodeType!==1||r.isConnected||r.hasAttribute("data-copia")||(r.matches(Ka)?a&&r.matches(".ui-tipc")||tc(r,i):r.matches(Ga)?ac(r,i):r.matches(ia)?Xa(r,i):r.querySelector(ia)?Xa(r.querySelector(ia),i):r.matches(".ob-etapa__rola")&&i.matches(ia)?Xa(r,i):r.matches(".ui-tagc__chip")&&ic(r,i,n.nextSibling));for(let r of n.addedNodes)r.nodeType!==1||r.localName!=="svg"||!r.isConnected||!i.closest("button")||i.closest(".ob-item, .ob-nav, .ob-conta")||e.some(o=>o.target===i&&[...o.removedNodes].some(s=>s.localName==="svg"))&&Xt(r,[{opacity:0,scale:.5},{opacity:1,scale:1}],{duration:260,easing:dn})}}}typeof MutationObserver=="function"&&typeof document=="object"&&!globalThis.__obMovimento&&(globalThis.__obMovimento=new MutationObserver(nc),globalThis.__obMovimento.observe(document,{childList:!0,subtree:!0,attributes:!0,attributeOldValue:!0,attributeFilter:["aria-selected"]}),document.addEventListener("scroll",e=>{e.target!==document&&Za.set(e.target,e.target.scrollTop)},{capture:!0,passive:!0}));function Yt(e,t=document.activeElement){if(typeof document.startViewTransition!="function"||document.visibilityState!=="visible"||et())return e();let a=!1,n=()=>{a||(a=!0,e())};setTimeout(n,200);let i=document.documentElement,r=t&&t!==document.body&&t!==i?t.getBoundingClientRect():null;if(r?.width){let d=r.left+r.width/2,f=r.top+r.height/2;i.style.setProperty("--theme-x",d+"px"),i.style.setProperty("--theme-y",f+"px"),i.style.setProperty("--theme-r",Math.hypot(Math.max(d,innerWidth-d),Math.max(f,innerHeight-f))+"px"),i.dataset.themeCircling=""}else delete i.dataset.themeCircling;let o=document.startViewTransition(()=>(n(),new Promise(d=>setTimeout(d,30)))),s=Yt.vez=o;o.finished.catch(()=>{}).finally(()=>{Yt.vez===s&&delete i.dataset.themeCircling});for(let d of[o.ready,o.finished,o.updateCallbackDone])d.catch(()=>{})}var xe=$(ae(),1),rc=["sm","md","lg"],_a=e=>e!=null&&typeof e!="boolean"&&e!=="",pn=340,fn=240,oc=360,gn="cubic-bezier(0.3, 0.8, 0.3, 1)",hn=24,na=8,sc=300,cc=()=>(0,xe.jsx)("span",{className:"ui-selc__chevron","aria-hidden":"true",children:(0,xe.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:(0,xe.jsx)("path",{d:"m7 9.500 5 5 5-5"})})});function mn({options:e,value:t,defaultValue:a=null,onChange:n,placeholder:i,label:r,hint:o,error:s,optional:d=!1,size:f="md",disabled:c=!1,name:b,required:h,id:g,className:C,"aria-label":L,ref:y}){Lt();let v=Array.isArray(e)?e:[],T=(0,Ce.useId)(),D=g??T+"-trigger",x=T+"-list",I=T+"-label",V=T+"-message",p=ee=>T+"-option-"+ee,k=i??Z("aui.choose"),[R,M]=(0,Ce.useState)(a),z=t!==void 0?t:R,u=v.findIndex(ee=>ee.value===z),m=v[u]??null,[_,q]=(0,Ce.useState)(!1),[w,H]=(0,Ce.useState)(!1),[S,E]=(0,Ce.useState)(-1),[B,G]=(0,Ce.useState)(null),[O,W]=(0,Ce.useState)(null),[U,Y]=(0,Ce.useState)(null),N=(0,Ce.useRef)(null),P=(0,Ce.useRef)(null),J=(0,Ce.useRef)(null),j=(0,Ce.useRef)({texto:"",em:0}),K=(0,Ce.useRef)(0),X=(0,Ce.useRef)(null),de=!!s,qe=_a(s)?s:_a(o)?o:null,ve=ee=>ee>=0&&ee<v.length&&!v[ee].disabled,te=(ee,ne)=>{for(let F=ee+ne;F>=0&&F<v.length;F+=ne)if(ve(F))return F;return ee},ce=()=>te(-1,1),pe=()=>{let ee=te(v.length,-1);return ee===v.length?-1:ee},Te=()=>{c||!v.length||(clearTimeout(K.current),w&&(X.current?.cancel(),G(null)),H(!1),E(ve(u)?u:ce()),q(!0))},rt=()=>{X.current&&(X.current.onfinish=null),clearTimeout(K.current),q(!1),H(!1),G(null),Y(null),W(null)},Me=(ee=!0)=>{clearTimeout(K.current),ee&&N.current?.focus({preventScroll:!0});let ne=P.current;if(!ne||et())return rt();H(!0);let F=ne.offsetHeight;X.current?.cancel(),X.current=ne.animate([{height:F+"px"},{height:N.current.offsetHeight+"px"}],{duration:fn,easing:gn,fill:"forwards"}),X.current.onfinish=rt,K.current=setTimeout(rt,fn*2.5)},Be=ee=>{if(!ve(ee)||w)return;let ne=v[ee],F=ne.value!==z;if(t===void 0&&M(ne.value),F&&n?.(ne.value,ne),!!_){if(E(ee),N.current?.focus({preventScroll:!0}),clearTimeout(K.current),!F||et())return Me();K.current=setTimeout(Me,oc)}};(0,Ce.useEffect)(()=>()=>clearTimeout(K.current),[]);let ot=(ee=!1)=>{let ne=N.current,F=P.current;if(!ne||!F)return;let A=ne.currentCSSZoom??1,Q=ne.closest("[data-janela]")?.getBoundingClientRect(),re=$t=>({top:$t.top/A,bottom:$t.bottom/A,left:$t.left/A,right:$t.right/A}),ue={...re(ne.getBoundingClientRect()),width:ne.offsetWidth,height:ne.offsetHeight},Ne=re({top:Math.max(0,Q?.top??0),bottom:Math.min(window.innerHeight,Q?.bottom??1/0),left:Math.max(0,Q?.left??0),right:Math.min(window.innerWidth,Q?.right??1/0)}),Ze=ue.height+J.current.scrollHeight,Mt=Ne.bottom-ue.top-na,It=ue.bottom-Ne.top-na,Wt=Mt<Math.min(Ze,ue.height+160)&&It>Mt,Ma=Math.max(ue.width,180),pi=Math.min(Ze,ue.height+sc,Math.max(ue.height+120,Wt?It:Mt));G($t=>({sobe:Wt,width:Ma,height:pi,rosto:ue.height,rolavel:Ze>pi+1&&(ee||et()||!!$t?.rolavel),left:Math.max(Ne.left+na,ue.left+Ma<=Ne.right-na?ue.left:Math.min(ue.right,Ne.right-na)-Ma),...Wt?{bottom:window.innerHeight/A-ue.bottom}:{top:ue.top}}))};(0,Ce.useLayoutEffect)(()=>{if(!_||w)return;let ee=P.current;ee&&"showPopover"in ee&&!ee.matches(":popover-open")&&ee.showPopover(),ot();let ne=F=>{F?.target instanceof Node&&ee?.contains(F.target)||ot()};return window.addEventListener("resize",ne),window.addEventListener("scroll",ne,!0),()=>{window.removeEventListener("resize",ne),window.removeEventListener("scroll",ne,!0)}},[_,w]);let at=!!B;(0,Ce.useLayoutEffect)(()=>{if(!_||!at||et())return;X.current=P.current.animate([{height:B.rosto+"px"},{height:B.height+"px"}],{duration:pn,easing:gn});let ee=setTimeout(()=>ot(!0),pn);return()=>clearTimeout(ee)},[_,at]),(0,Ce.useEffect)(()=>{if(!_)return;let ee=ne=>{!N.current?.contains(ne.target)&&!P.current?.contains(ne.target)&&Me(!1)};return document.addEventListener("pointerdown",ee,!0),()=>document.removeEventListener("pointerdown",ee,!0)},[_]),(0,Ce.useLayoutEffect)(()=>{if(!_)return;let ee=re=>J.current?.querySelector(`[data-index="${re}"]`),ne=ee(u),F=ee(S);ne&&W(ne.offsetTop+(ne.offsetHeight-hn)/2),Y(F?{top:F.offsetTop,height:F.offsetHeight}:null);let A=J.current,Q=B?B.height-B.rosto:0;F&&Q&&(F.offsetTop<A.scrollTop?A.scrollTop=F.offsetTop-2:F.offsetTop+F.offsetHeight>A.scrollTop+Q&&(A.scrollTop=F.offsetTop+F.offsetHeight-Q+10))},[_,at,S,u]);let st=ee=>{let ne=Date.now(),F=j.current;F.texto=ne-F.em>700?ee:F.texto+ee,F.em=ne;let A=F.texto.toLowerCase(),Q=_?S:u,re=v.length;for(let ue=0;ue<re;ue++){let Ne=(ue+Q+(A.length===1?1:0)+re)%re;if(ve(Ne)&&String(v[Ne].label).toLowerCase().startsWith(A))return _?E(Ne):Be(Ne)}},mt=ee=>{if(c)return;let ne=ee.key.length===1&&!ee.metaKey&&!ee.ctrlKey&&!ee.altKey;if(!_||w){["ArrowDown","ArrowUp","Enter"," "].includes(ee.key)?(ee.preventDefault(),Te()):ne&&st(ee.key);return}let F={ArrowDown:()=>E(A=>te(A,1)),ArrowUp:()=>E(A=>te(A,-1)),Home:()=>E(ce()),PageUp:()=>E(ce()),End:()=>E(pe()),PageDown:()=>E(pe()),Enter:()=>Be(S),Escape:()=>{ee.stopPropagation(),Me()}}[ee.key];F?(ee.preventDefault(),F()):ee.key===" "?(ee.preventDefault(),Date.now()-j.current.em<700?st(" "):Be(S)):ee.key==="Tab"?Me(!1):ne&&st(ee.key)},Pt=(0,xe.jsxs)(xe.Fragment,{children:[m?.icon&&(0,xe.jsx)("span",{className:"ui-selc__icon","aria-hidden":"true",children:m.icon}),(0,xe.jsx)("span",{className:"ui-selc__value","data-empty":m?void 0:"",title:typeof m?.label=="string"?m.label:void 0,children:m?m.label:k}),(0,xe.jsx)(cc,{})]});return(0,xe.jsxs)("div",{className:["ui-selc",C].filter(Boolean).join(" "),"data-size":rc.includes(f)?f:"md","data-open":_&&!w||void 0,"data-invalid":de||void 0,"data-disabled":c||void 0,children:[r!=null&&(0,xe.jsxs)("div",{className:"ui-selc__head",children:[(0,xe.jsx)("label",{className:"ui-selc__label",id:I,htmlFor:D,children:r}),d&&(0,xe.jsx)("span",{className:"ui-selc__optional",children:Z("aui.optional")})]}),(0,xe.jsx)("button",{ref:ee=>{N.current=ee,typeof y=="function"?y(ee):y&&(y.current=ee)},id:D,type:"button",className:"ui-selc__trigger",role:"combobox","aria-haspopup":"listbox","aria-expanded":_&&!w,"aria-controls":x,"aria-activedescendant":_&&S>=0?p(S):void 0,"aria-label":L,"aria-labelledby":L?void 0:r!=null?I+" "+D:void 0,"aria-describedby":qe?V:void 0,"aria-invalid":de||void 0,"aria-required":h||void 0,disabled:c,onClick:()=>_&&!w?Me():Te(),onKeyDown:mt,children:Pt}),b&&(0,xe.jsx)("input",{type:"hidden",name:b,value:z??""}),_&&(0,xe.jsxs)("div",{ref:P,className:"ui-selc__list",popover:"manual","data-up":B?.sobe||void 0,"data-saindo":w||void 0,"data-rolavel":B?.rolavel&&!w||void 0,style:B?{top:B.top,bottom:B.bottom,left:B.left,width:B.width,height:B.height}:{visibility:"hidden"},onPointerDown:ee=>ee.preventDefault(),children:[(0,xe.jsx)("div",{className:"ui-selc__rosto","aria-hidden":"true",style:{height:B?.rosto},onClick:()=>Me(),children:Pt}),(0,xe.jsx)("div",{ref:J,className:"ui-selc__rola",id:x,role:"listbox","aria-labelledby":r!=null?I:void 0,"aria-label":r==null?L??k:void 0,children:(0,xe.jsxs)("span",{className:"ui-selc__corpo",role:"presentation",children:[(0,xe.jsx)("span",{className:"ui-selc__trilho","aria-hidden":"true"}),(0,xe.jsx)("span",{className:"ui-selc__marca","aria-hidden":"true","data-fora":O===null||u<0||void 0,style:{height:hn,transform:`translateY(${O??0}px)`}}),U&&(0,xe.jsx)("span",{className:"ui-selc__glow","aria-hidden":"true",style:{transform:`translateY(${U.top}px)`,height:U.height}}),v.map((ee,ne)=>(0,xe.jsxs)("span",{id:p(ne),className:"ui-selc__option",role:"option","data-index":ne,"aria-selected":ne===u,"aria-disabled":ee.disabled||void 0,onPointerMove:()=>ve(ne)&&!w&&ne!==S&&E(ne),onClick:()=>Be(ne),children:[ee.icon&&(0,xe.jsx)("span",{className:"ui-selc__icon","aria-hidden":"true",children:ee.icon}),(0,xe.jsxs)("span",{className:"ui-selc__text",children:[(0,xe.jsx)("span",{className:"ui-selc__option-label",children:ee.label}),ee.description&&(0,xe.jsx)("span",{className:"ui-selc__option-hint",children:ee.description})]})]},ee.value))]})})]}),qe&&(0,xe.jsx)("p",{className:"ui-selc__message",id:V,"aria-live":_a(s)?"polite":void 0,children:qe},_a(s)?"error":"hint")]})}var Ye=$(he(),1);var tt=$(ae(),1),Tt=10,Ct=12,bn=13,uc=620,Jt=(e,t,a)=>e+(t-e)*a,_t=(e,t,a)=>Math.min(a,Math.max(t,e)),lc=e=>1-(1-e)**4;function dc(e,t,a){let n=e.length,i=[];for(let r=0;r<n;r++){let o=r?Ct+Tt:0,s=0,d=0;for(;r+s<n&&(!s||d+e[r+s]+s*Tt<=t-o-(r+s+1<n?Ct+Tt:0));)d+=e[r+s++];let f=r+s>=n,c=(t-o-(f?0:Ct+Tt)-d-(s-1)*Tt)/s,b=o,h=e.map((g,C)=>{if(C<r)return{x:0,w:Ct,h:Ct,s:C===r-1?1:0};if(C>=r+s)return{x:t-Ct,w:Ct,h:Ct,s:C===r+s?1:0};let L={x:b,w:g+c,h:a,s:1};return b+=L.w+Tt,L});if(i.push(Object.assign(h,{n:s})),f)break}return i}function pc({options:e,current:t,onPick:a,size:n,kind:i,disabled:r,className:o,aoCaber:s,...d}){let f=(0,Ye.useRef)(null),c=(0,Ye.useRef)(null);c.current??(c.current={p:0,alvo:0,L:[],nat:[],W:0,H:0,anim:0,roda:0,dedo:null,arrastou:!1});let b=e.findIndex(p=>p.value===t),h=(0,Ye.useRef)(null);h.current={options:e,ativo:b,onPick:a,aoCaber:s};let g=()=>[...f.current.querySelectorAll(":scope > .ob-fil__opt")],C=()=>c.current.L.length-1,L=()=>{let{L:p,nat:k,W:R,H:M,p:z}=c.current,u=R-2*(Ct+Tt);if(!p.length)return;let m=_t(z,0,C()),_=Math.floor(m),q=Math.min(C(),_+1),w=m-_,H=z<0?-z*26:z>C()?(C()-z)*26:0;g().forEach((S,E)=>{let B=p[_][E],G=p[q][E];if(!B||!G)return;let O=Jt(B.w,G.w,w),W=Jt(B.h,G.h,w),U=Jt(B.s,G.s,w),Y=_t(O/k[E],0,1),N=S.firstElementChild,P=_t(O/Math.min(k[E],u),0,1);S.style.width=`${O}px`,S.style.height=`${W}px`,S.style.transform=`translate(${Jt(B.x,G.x,w)+H}px, ${(M-W)/2}px) scale(${U})`,S.style.opacity=U<.02?"0":"1",S.style.pointerEvents=U<.5?"none":"",S.toggleAttribute("data-bolinha",P<.5),N.style.transform=`translate(-50%, -50%) scale(${Y})`,N.style.opacity=_t((P-.5)/.4,0,1)})},y=(p,k)=>{let R=c.current,M=R.p,z=performance.now();if(R.alvo=_t(p,0,C()),cancelAnimationFrame(R.anim),k||et()||M===R.alvo){R.p=R.alvo,L();return}let u=m=>{let _=_t((m-z)/uc,0,1);R.p=Jt(M,R.alvo,lc(_)),L(),_<1&&(R.anim=requestAnimationFrame(u))};R.anim=requestAnimationFrame(u)},v=(p,k)=>{let R=c.current,M=Math.round(R.alvo),z=R.L[M]?.n??1;if(p<0)return y(M,k);let u=_t(p-1,0,C()),m=p<u+(R.L[u]?.n??1);y(p>M&&p<M+z-1?M:m?u:p,k)};(0,Ye.useLayoutEffect)(()=>{let p=f.current,k=c.current,R=()=>{let u=p.clientWidth,m=p.clientHeight,_=g().map(H=>H.firstElementChild.offsetWidth+2*bn);if(!u||!_.length)return;let q=parseFloat(getComputedStyle(p).getPropertyValue("--ob-fil-px"))||14;if(_.reduce((H,S)=>H+S-2*bn+2*q,0)+(_.length-1)*Tt<=u)return h.current.aoCaber();if(u===k.W&&m===k.H&&_.join()===k.nat.join())return;let w=!k.L.length;Object.assign(k,{W:u,H:m,nat:_,L:dc(_,u,m)}),k.alvo=_t(Math.round(k.alvo),0,C()),w?v(h.current.ativo,!0):y(k.alvo,!0)};R();let M=0,z=new ResizeObserver(()=>{cancelAnimationFrame(M),M=requestAnimationFrame(R)});return z.observe(p),g().forEach(u=>z.observe(u.firstElementChild)),()=>{z.disconnect(),cancelAnimationFrame(M),cancelAnimationFrame(k.anim),clearTimeout(k.roda)}},[e.map(p=>p.value).join(`
`)]);let T=(0,Ye.useRef)(t);(0,Ye.useLayoutEffect)(()=>{T.current!==t&&(T.current=t,v(b),f.current.contains(document.activeElement)&&g()[b]?.focus({preventScroll:!0}))},[t]),(0,Ye.useEffect)(()=>{let p=f.current,k=c.current,R=()=>{let _=_t(Math.floor(k.p),0,C());return(k.L[_]?.[_]?.w??90)+Tt},M=_=>{k.arrastou=!1,!(_.button||r)&&(k.dedo={id:_.pointerId,x:_.clientX,u:_.clientX,t:_.timeStamp,v:0,anda:!1})},z=_=>{let q=k.dedo;if(!q||q.id!==_.pointerId)return;if(!q.anda){if(Math.abs(_.clientX-q.x)<6)return;q.anda=k.arrastou=!0,q.u=_.clientX,cancelAnimationFrame(k.anim);try{p.setPointerCapture(q.id)}catch{}}let w=_.clientX-q.u,H=k.p<0||k.p>C();q.v=Jt(q.v,w/Math.max(1,_.timeStamp-q.t),.5),q.u=_.clientX,q.t=_.timeStamp,k.p=_t(k.p-w/R()/(H?3:1),-.7,C()+.7),L()},u=_=>{let q=k.dedo;!q||q.id!==_.pointerId||(k.dedo=null,q.anda&&y(Math.round(k.p-(_.timeStamp-q.t>80?0:q.v*2.2))))},m=_=>{let q=Math.abs(_.deltaX)>Math.abs(_.deltaY)?_.deltaX:_.shiftKey?_.deltaY:0;!q||r||(_.preventDefault(),cancelAnimationFrame(k.anim),k.p=_t(k.p+q/R(),-.3,C()+.3),L(),clearTimeout(k.roda),k.roda=setTimeout(()=>y(Math.round(k.p)),130))};return p.addEventListener("pointerdown",M),p.addEventListener("pointermove",z),p.addEventListener("pointerup",u),p.addEventListener("pointercancel",u),p.addEventListener("wheel",m,{passive:!1}),()=>{p.removeEventListener("pointerdown",M),p.removeEventListener("pointermove",z),p.removeEventListener("pointerup",u),p.removeEventListener("pointercancel",u),p.removeEventListener("wheel",m)}},[r]);let D=(p,k)=>{if(!c.current.arrastou){if(p.detail&&p.currentTarget.hasAttribute("data-bolinha")){let R=Math.round(c.current.alvo),M=c.current.L[R].n;return y(k<R?R-M:R+Math.max(1,M-1))}a(e[k])}},x=p=>{let k=e.filter(m=>!m.disabled),R=k.findIndex(m=>m.value===t),M=k.length;if(!M||r)return;let z={ArrowRight:1,ArrowLeft:-1,...i==="tabs"?{}:{ArrowDown:1,ArrowUp:-1}}[p.key],u=z?k[(R+z+M)%M]:p.key==="Home"?k[0]:p.key==="End"?k[M-1]:null;u&&(p.preventDefault(),u.value===t?v(b):a(u),g()[e.indexOf(u)]?.focus({preventScroll:!0}))},I=i==="tabs",V=b>=0?b:e.findIndex(p=>!p.disabled);return(0,tt.jsx)("div",{ref:f,className:["ob-fil",o].filter(Boolean).join(" "),"data-size":n,"data-disabled":r||void 0,role:I?"tablist":"radiogroup","aria-disabled":r||void 0,onKeyDown:x,...d,children:e.map((p,k)=>(0,tt.jsx)("button",{type:"button",className:"ob-fil__opt",role:I?"tab":"radio","aria-checked":I?void 0:k===b,"aria-selected":I?k===b:void 0,"aria-controls":I?p.controls:void 0,"aria-label":p.ariaLabel,"data-active":k===b||void 0,disabled:p.disabled||r,tabIndex:k===V?0:-1,onClick:R=>D(R,k),onFocus:R=>R.currentTarget.matches(":focus-visible")&&v(k),children:(0,tt.jsxs)("span",{className:"ob-fil__txt",children:[p.icon,(p.label??!p.icon)!==!1&&(0,tt.jsx)("span",{className:"ob-fil__nome",children:p.label??String(p.value)}),p.count!=null&&p.count!==""&&(0,tt.jsx)("small",{children:p.count}),p.badge]})},String(p.value)))})}function vn(e){let{options:t,value:a,defaultValue:n,onChange:i,variant:r,fullWidth:o,size:s="md",kind:d="radio",disabled:f=!1,className:c}=e,b=!o&&r!=="tray"&&r!=="underline",h=(Array.isArray(t)?t:[]).filter((x,I,V)=>x&&x.value!=null&&V.findIndex(p=>p&&p.value===x.value)===I),[g,C]=(0,Ye.useState)(()=>n??h.find(x=>!x.disabled)?.value),[L,y]=(0,Ye.useState)(!1),v=(0,Ye.useRef)(null),T=a!==void 0?a:g,D=x=>{x!==T&&(a===void 0&&C(x),i?.(x))};return(0,Ye.useLayoutEffect)(()=>{if(!b||L)return;let x=v.current?.previousElementSibling?.querySelector?.(".ui-segc__scroller");if(!x)return;let I=()=>{x.clientWidth&&x.scrollWidth>x.clientWidth+1&&y(!0)};I();let V=new ResizeObserver(I);return V.observe(x),V.observe(x.firstElementChild),()=>V.disconnect()}),b?L?(0,tt.jsx)(pc,{options:h,current:T,onPick:x=>!x.disabled&&D(x.value),size:s,kind:d,disabled:f,className:c,"aria-label":e["aria-label"],"aria-labelledby":e["aria-labelledby"],aoCaber:()=>y(!1)}):(0,tt.jsxs)(tt.Fragment,{children:[(0,tt.jsx)(Ua,{...e,value:T,onChange:D}),(0,tt.jsx)("i",{ref:v,hidden:!0})]}):(0,tt.jsx)(Ua,{...e})}var Ft=$(he(),1),Bt=$(ae(),1);function _n(e){let{items:t,size:a="md",variant:n="buttons",disabled:i=!1,"aria-label":r,"aria-labelledby":o,className:s}=e,d=e.type==="single",f=(0,Ft.useMemo)(()=>{let p=new Set;return(Array.isArray(t)?t:[]).filter(k=>!k||k.value==null||p.has(String(k.value))?!1:(p.add(String(k.value)),!0))},[t]),c=a==="sm"||a==="lg"?a:"md",b=n==="tray"?"tray":"buttons",[h,g]=(0,Ft.useState)(()=>xn(e.defaultValue)),C=e.value!==void 0,L=C?xn(e.value):h,y=(0,Ft.useRef)(null),[v,T]=(0,Ft.useState)(null),D=p=>{let k=f.find(z=>z.value===p);if(!k||k.disabled||i)return;let R=L.includes(p),M=d?R?[]:[p]:f.map(z=>z.value).filter(z=>z===p?!R:L.includes(z));C||g(M),e.type==="single"?e.onChange?.(M[0]??null):e.onChange?.(M)},x=f.filter(p=>!p.disabled&&!i),I=x.find(p=>p.value===v)?.value??x.find(p=>L.includes(p.value))?.value??x[0]?.value,V=p=>{if(!x.length||p.altKey||p.ctrlKey||p.metaKey)return;let k=Array.from(y.current?.querySelectorAll(":scope > .ui-tglc__item:not(:disabled)")??[]),R=k.indexOf(document.activeElement);if(R<0)return;let M=y.current?getComputedStyle(y.current).direction==="rtl":!1,z=M?"ArrowLeft":"ArrowRight",u=M?"ArrowRight":"ArrowLeft",m=-1;p.key===z||p.key==="ArrowDown"?m=(R+1)%k.length:p.key===u||p.key==="ArrowUp"?m=(R-1+k.length)%k.length:p.key==="Home"?m=0:p.key==="End"&&(m=k.length-1),!(m<0)&&(p.preventDefault(),k[m].focus())};return(0,Bt.jsxs)("div",{ref:y,role:"group","aria-label":r,"aria-labelledby":o,"aria-disabled":i||void 0,className:["ui-tglc",s].filter(Boolean).join(" "),"data-size":c,"data-variant":b,"data-disabled":i||void 0,onKeyDown:V,children:[(0,Bt.jsx)("style",{href:"ui-toggle-group-clean",precedence:"default",children:fc}),f.map(p=>{let k=L.includes(p.value),R=p.label??(p.icon?null:String(p.value)),M=R==null;return(0,Bt.jsxs)("button",{type:"button",className:"ui-tglc__item","aria-pressed":k,"aria-label":p.ariaLabel,title:M?p.ariaLabel:void 0,"data-icon-only":M||void 0,disabled:p.disabled||i,tabIndex:p.value===I?0:-1,onFocus:()=>T(p.value),onClick:()=>D(p.value),children:[p.icon!=null&&(0,Bt.jsx)("span",{className:"ui-tglc__icon","aria-hidden":"true",children:p.icon}),R!=null&&(0,Bt.jsx)("span",{className:"ui-tglc__label",dir:"auto",children:R})]},String(p.value))})]})}function xn(e){return Array.isArray(e)?e.filter(t=>t!=null):e==null?[]:[e]}var fc=`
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
`;var ra="http://www.w3.org/2000/svg",Qa=(e,t,a,n)=>i=>{if(i<=0)return 0;if(i>=1)return 1;let r=0,o=1,s=i;for(let d=0;d<22;d++)s=(r+o)/2,3*(1-s)**2*s*e+3*(1-s)*s*s*a+s**3<i?r=s:o=s;return 3*(1-s)**2*s*t+3*(1-s)*s*s*n+s**3},gc=[Qa(.4,.1,.2,1),.7],hc=[Qa(.5,0,.2,1),.7],mc=[Qa(.4,0,.5,1),.55],wn=[gc,hc,mc],wa={repouso:{comp:.18,giro:.1},espera:{comp:.27,giro:1/.6}},bc=.5,Ja={menor:90,maior:170,passo:1.1},vc=.15,xc=.45,_c=0,yn=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,wc=e=>(1-(1-Math.min(1,e))**3)/3;function ya(e,t,{direto:a=!1,prende:n=!1,chapado:i=!1,ritmo:r=[1,1,1]}={}){let o=[],s=e.map(u=>{let m=document.createElementNS(ra,"svg"),_=document.createElementNS(ra,t().raio?"circle":"line");if(m.setAttribute("class","ob-traco"),m.setAttribute("aria-hidden","true"),m.setAttribute("focusable","false"),!i){let q=document.createElementNS(ra,"linearGradient"),w="ob-luz-"+ ++_c,H=!!t().raio;q.id=w,q.setAttribute("gradientUnits","userSpaceOnUse"),H||q.setAttribute("spreadMethod","repeat");for(let E=0;E<=12;E++){let B=E/12,G=H?(2*B-1)**2:Math.cos(Math.PI*B)**2,O=document.createElementNS(ra,"stop");O.setAttribute("offset",B.toFixed(4)),O.setAttribute("stop-color","currentColor"),O.falta=(1-bc)*(1-G),q.append(O)}let S=document.createElementNS(ra,"defs");S.append(q),m.append(S),_.style.stroke=`url(#${w})`,o.push(q)}return m.append(_),u.append(m),_}),d=0,f=0,c=0,b=null,h="",g=0,C=0,L=0,y=0,v=0,T=0,D=-1,x=0,I=()=>!i&&(!!wa[h]&&!yn()||x>0),V=()=>!i&&(x>0||T!==(I()?1:0)),p=()=>{let u=t();T!==D&&(D=T,o.forEach(m=>[...m.children].forEach(_=>_.setAttribute("stop-opacity",(1-T*_.falta).toFixed(3))))),s.forEach((m,_)=>{let q=Math.max(0,Math.min(1,f*s.length-_));if(m.style.visibility=q<.004?"hidden":"visible",m.setAttribute("stroke-width",u.grosso),u.raio){let w=u.centro,H=2*Math.PI*u.raio;if(m.setAttribute("cx",w),m.setAttribute("cy",w),m.setAttribute("r",u.raio),m.setAttribute("transform",`rotate(${(d%1*360-90).toFixed(2)} ${w} ${w})`),o[_]){let S=u.raio*Math.SQRT1_2;o[_].setAttribute("x1",w-S),o[_].setAttribute("y1",w+S),o[_].setAttribute("x2",w+S),o[_].setAttribute("y2",w-S),o[_].setAttribute("gradientTransform",`rotate(${(90-d%1*360).toFixed(2)} ${w} ${w})`)}q>.9995?m.removeAttribute("stroke-dasharray"):m.setAttribute("stroke-dasharray",(q*H).toFixed(2)+" "+H.toFixed(2))}else{if(o[_]){let S=u.comprimento+4,E=Math.max(Ja.menor,Math.min(Ja.maior,S*s.length/2));o[_].setAttribute("x1",0),o[_].setAttribute("x2",E),o[_].setAttribute("y1",0),o[_].setAttribute("y2",0),o[_].setAttribute("gradientTransform",`translate(${(v*E-_*S).toFixed(2)} 0)`)}let w=u.borda,H=u.fim??w;m.setAttribute("y1",u.alto/2),m.setAttribute("y2",u.alto/2),m.setAttribute("x1",w),m.setAttribute("x2",(w+Math.max(.01,(u.comprimento-H-w)*q+(u.fim?(H-w)*(1-q):0))).toFixed(2))}})},k=u=>{let{de:m,para:_,curva:q,dura:w}=b,H=u/w,S=q(H);if(f=m.comp+(_.comp-m.comp)*S,_.giro){let E=m.comp?Math.min(1,u/.3):1;c=m.giro+(_.giro-m.giro)*E}else{let E=m.giro*w;d=m.ini+E*wc(H)+(_.ini-m.ini-E/3)*S,c=H>=1?0:m.giro*(1-Math.min(1,H))**2}},R=()=>{g||(L=0,g=requestAnimationFrame(z))},M=()=>{if(clearTimeout(C),b){let u=b.para;f=u.comp,d=u.giro?0:u.ini,c=0}d%=1,b=null,p(),V()&&R()},z=u=>{g=0,y++;let m=L?Math.min(.1,(u-L)/1e3):0;if(L=u,b&&(b.s+=m,k(b.s),b.s>=Math.max(b.dura,.3))){let _=b.para;if(!_.giro)return M();b=null,c=_.giro}c&&(!b||b.para.giro)&&(d+=c*m),V()&&(x=Math.max(0,x-m),v=(v+Ja.passo*m)%1,T=I()?Math.min(1,T+m/vc):Math.max(0,T-m/xc)),p(),(b||c||V())&&(g=requestAnimationFrame(z))};return{desenha:p,vai(u){if(u===h)return;h=u;let m=u==="cheio"?1:u==="nada"?0:wa[u]?.comp??Math.max(0,Math.min(1,u)),_=m<f?2:wa[u]?0:1,q=wn[_][0],w=wn[_][1]*r[_],H=d+c*w/3,S={comp:m,giro:wa[u]?.giro??0,ini:u==="nada"||n?H:Math.ceil(H-1e-6)};if(b={de:{ini:d,comp:f,giro:c},para:S,curva:q,dura:w,s:0},yn()||document.hidden)return x=0,T=I()?1:0,M();if(x=a?.35:w,a)return M();R();let E=y;clearTimeout(C),C=setTimeout(()=>{y===E&&(x=0,T=I()?1:0,M())},600)},fim(){cancelAnimationFrame(g),clearTimeout(C),s.forEach(u=>u.parentNode.remove())}}}var zt=null,Fe=null,En=0,ii=0,ei=null,ti=e=>(e??"").replace(/\s+/g," ").trim(),yc=e=>[e,...e.querySelectorAll("*")].some(t=>t.scrollWidth>t.clientWidth+1&&t.clientWidth>0&&getComputedStyle(t).overflowX!=="visible"),kc=(e,t)=>ti(e.textContent).includes(ti(t))&&!yc(e);function kn(e){let t=e.getAttribute("title");e.removeAttribute("title"),e.dataset.dica=t,t&&!e.hasAttribute("aria-label")&&!e.hasAttribute("aria-labelledby")&&!ti(e.textContent)&&e.setAttribute("aria-label",t)}function Mn(e){let t=e.getBoundingClientRect(),a=Fe.offsetWidth,n=Fe.offsetHeight,i=10,r=8,o=t.top-i-n>=r;Fe.dataset.side=o?"top":"bottom",Fe.style.top=Math.round(o?t.top-i-n:t.bottom+i)+"px",Fe.style.left=Math.round(Math.min(Math.max(r,t.left+t.width/2-a/2),document.documentElement.clientWidth-r-a))+"px"}function Ec(){let e=zt,t=e?.dataset.dica;!t||!e.isConnected||kc(e,t)||e.getAttribute("aria-expanded")==="true"||(Fe=document.createElement("span"),Fe.className="ui-tipc ob-nota",Fe.setAttribute("popover","manual"),Fe.setAttribute("aria-hidden","true"),Date.now()<ii&&(Fe.dataset.instant=""),Fe.textContent=t,(e.closest(".ob")??document.body).appendChild(Fe),Fe.showPopover?.(),Mn(e))}function ka(){clearTimeout(En),Fe&&(Fe.remove(),Fe=null,ii=Date.now()+300)}function ai(){ka(),ei?.disconnect(),zt=null}function Mc(e){zt&&!(zt.isConnected&&zt.contains(e.target))&&ai();let t=e.target.closest?.("[title], [data-dica]");if(!(!t||t===zt||!t.closest(".ob"))){zt&&ai();for(let a=t;a&&a.nodeType===1;a=a.parentElement)a.hasAttribute("title")&&kn(a);e.pointerType==="touch"||t.closest(".ob-dica")||(zt=t,ei=new MutationObserver(()=>{t.hasAttribute("title")&&(kn(t),Fe&&(Fe.textContent=t.dataset.dica,Mn(t)))}),ei.observe(t,{attributes:!0,attributeFilter:["title"]}),En=setTimeout(Ec,Date.now()<ii?0:500))}}typeof document=="object"&&typeof document.addEventListener=="function"&&typeof MutationObserver=="function"&&!globalThis.__obDica&&(globalThis.__obDica=!0,document.addEventListener("pointerover",Mc,!0),document.documentElement?.addEventListener("pointerleave",ai),document.addEventListener("pointerdown",ka,!0),document.addEventListener("scroll",ka,!0),document.addEventListener("keydown",ka,!0));var ni="data-ponteiro",Nc=["Shift","Control","Alt","Meta","CapsLock"];if(typeof document<"u"){let e=document.documentElement;e.setAttribute(ni,""),addEventListener("pointerdown",()=>e.setAttribute(ni,""),!0),addEventListener("keydown",t=>{!Nc.includes(t.key)&&!t.metaKey&&!t.ctrlKey&&e.removeAttribute(ni)},!0)}var l=$(ae(),1),ri={search:()=>(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("circle",{cx:"11",cy:"11",r:"6.5"}),(0,l.jsx)("path",{d:"m20 20-4.2-4.2"})]}),key:()=>(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("circle",{cx:"8",cy:"15.5",r:"4"}),(0,l.jsx)("path",{d:"M11 12.5 20 3.5M16 7.5l3 3M13.5 10l2 2"})]}),lock:()=>(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("rect",{x:"5",y:"11",width:"14",height:"10",rx:"2.5"}),(0,l.jsx)("path",{d:"M8 11V8a4 4 0 0 1 8 0v3"})]}),card:()=>(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2.5"}),(0,l.jsx)("path",{d:"M3 10h18M7 15h4"})]}),note:()=>(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("path",{d:"M7 3h8l4 4v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"}),(0,l.jsx)("path",{d:"M9 11h6M9 15h4"})]}),identity:()=>(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2.5"}),(0,l.jsx)("circle",{cx:"9",cy:"11",r:"2"}),(0,l.jsx)("path",{d:"M6 16a3 3 0 0 1 6 0M15 10h3M15 14h3"})]}),person:()=>(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("circle",{cx:"12",cy:"8",r:"3.5"}),(0,l.jsx)("path",{d:"M5 20a7 7 0 0 1 14 0"})]}),passkey:()=>(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("circle",{cx:"9",cy:"8",r:"3.5"}),(0,l.jsx)("path",{d:"M2.5 20a6.5 6.5 0 0 1 10-5.4"}),(0,l.jsx)("circle",{cx:"18",cy:"13",r:"2.5"}),(0,l.jsx)("path",{d:"M18 15.5V21l1.5-1.5"})]}),terminal:()=>(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2.5"}),(0,l.jsx)("path",{d:"m7 10 3 2.5L7 15M12.5 15H17"})]}),copy:()=>(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("rect",{x:"8",y:"8",width:"12",height:"12",rx:"2.5"}),(0,l.jsx)("path",{d:"M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"})]}),eye:()=>(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}),(0,l.jsx)("circle",{cx:"12",cy:"12",r:"3"})]}),"eye-off":()=>(0,l.jsx)(l.Fragment,{children:(0,l.jsx)("path",{d:"M4 4l16 16M10 5.7a9.4 9.4 0 0 1 2-.2c6 0 9.500 6.500 9.500 6.500a15.800 15.800 0 0 1-2.700 3.400M6.400 7.500A15.600 15.600 0 0 0 2.500 12S6 18.500 12 18.500a9.300 9.300 0 0 0 3.600-.700"})}),refresh:()=>(0,l.jsx)(l.Fragment,{children:(0,l.jsx)("path",{d:"M20 11a8 8 0 0 0-14.500-3.500L4 9M4 4v5h5M4 13a8 8 0 0 0 14.500 3.500L20 15M20 20v-5h-5"})}),star:()=>(0,l.jsx)(l.Fragment,{children:(0,l.jsx)("path",{d:"m12 3.500 2.600 5.300 5.900.900-4.300 4.100 1 5.800L12 16.900l-5.200 2.700 1-5.800L3.500 9.700l5.900-.900z"})}),shield:()=>(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("path",{d:"M12 3 5 6v5.500c0 4.300 2.900 7.900 7 9.500 4.100-1.600 7-5.200 7-9.500V6z"}),(0,l.jsx)("path",{d:"m9 12 2.200 2.200L15 10.500"})]}),plus:()=>(0,l.jsx)(l.Fragment,{children:(0,l.jsx)("path",{d:"M12 5v14M5 12h14"})}),"chevron-down":()=>(0,l.jsx)(l.Fragment,{children:(0,l.jsx)("path",{d:"m6 9 6 6 6-6"})}),back:()=>(0,l.jsx)(l.Fragment,{children:(0,l.jsx)("path",{d:"m15 6-6 6 6 6"})}),settings:()=>(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("circle",{cx:"12",cy:"12",r:"3"}),(0,l.jsx)("path",{d:"M12 2.5v3M12 18.5v3M21.5 12h-3M5.5 12h-3M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1M18.7 18.7l-2.1-2.1M7.4 7.4 5.3 5.3"})]}),vault:()=>(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2.5"}),(0,l.jsx)("circle",{cx:"12",cy:"12",r:"3"}),(0,l.jsx)("path",{d:"M12 9V7.500M12 16.500V15"})]}),open:()=>(0,l.jsx)(l.Fragment,{children:(0,l.jsx)("path",{d:"M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"})}),alert:()=>(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("path",{d:"M12 4 2.500 20h19z"}),(0,l.jsx)("path",{d:"M12 10v4.500M12 17.500v.100"})]}),check:()=>(0,l.jsx)(l.Fragment,{children:(0,l.jsx)("path",{d:"m5 12.500 4.500 4.500L19 7.500"})}),x:()=>(0,l.jsx)(l.Fragment,{children:(0,l.jsx)("path",{d:"M6 6l12 12M18 6 6 18"})}),minus:()=>(0,l.jsx)(l.Fragment,{children:(0,l.jsx)("path",{d:"M5 12h14"})}),square:()=>(0,l.jsx)(l.Fragment,{children:(0,l.jsx)("rect",{x:"5",y:"5",width:"14",height:"14",rx:"1.500"})}),fingerprint:()=>(0,l.jsx)(l.Fragment,{children:(0,l.jsx)("path",{d:"M7 4.800A9 9 0 0 1 21 12v2M3.600 9A9 9 0 0 0 3 12v3M8 19a8 8 0 0 1-.500-3v-4a4.500 4.500 0 0 1 9 0v2a12 12 0 0 1-1 5M12 12v3a10 10 0 0 0 .800 4"})}),face:()=>(0,l.jsx)(l.Fragment,{children:(0,l.jsx)("path",{d:"M3.5 8V6.5a3 3 0 0 1 3-3H8M16 3.5h1.5a3 3 0 0 1 3 3V8M20.5 16v1.5a3 3 0 0 1-3 3H16M8 20.5H6.5a3 3 0 0 1-3-3V16M8 8.8v1.5M16 8.8v1.5M12.4 9v3.4a.8.8 0 0 1-.8.8h-.3M8.7 15.8a4.7 4.7 0 0 0 6.6 0"})}),share:()=>(0,l.jsx)(l.Fragment,{children:(0,l.jsx)("path",{d:"M12 15V3.500M8 7l4-3.500L16 7M5 12v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"})}),edit:()=>(0,l.jsx)(l.Fragment,{children:(0,l.jsx)("path",{d:"M4 20h4L19 9l-4-4L4 16zM13.500 6.500l4 4"})}),all:()=>(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("rect",{x:"3",y:"3",width:"7.500",height:"7.500",rx:"2"}),(0,l.jsx)("rect",{x:"13.500",y:"3",width:"7.500",height:"7.500",rx:"2"}),(0,l.jsx)("rect",{x:"3",y:"13.500",width:"7.500",height:"7.500",rx:"2"}),(0,l.jsx)("rect",{x:"13.500",y:"13.500",width:"7.500",height:"7.500",rx:"2"})]}),wand:()=>(0,l.jsx)(l.Fragment,{children:(0,l.jsx)("path",{d:"M4 20 15 9M13 7l4 4M17.500 3v3M16 4.500h3M20 10v2M19 11h2"})}),archive:()=>(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("rect",{x:"3",y:"4",width:"18",height:"5",rx:"1.500"}),(0,l.jsx)("path",{d:"M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4"})]}),trash:()=>(0,l.jsx)(l.Fragment,{children:(0,l.jsx)("path",{d:"M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M10 11v6M14 11v6"})}),tag:()=>(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("path",{d:"M3 12V5a2 2 0 0 1 2-2h7l9 9-9 9z"}),(0,l.jsx)("circle",{cx:"8",cy:"8",r:"1.500"})]}),people:()=>(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("circle",{cx:"9",cy:"8",r:"3.500"}),(0,l.jsx)("path",{d:"M2.500 20a6.500 6.500 0 0 1 13 0M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.500a6.500 6.500 0 0 1 3.500 5.500"})]}),history:()=>(0,l.jsx)(l.Fragment,{children:(0,l.jsx)("path",{d:"M3.500 12a8.500 8.500 0 1 0 2.700-6.200L3.500 8M3.500 3.500V8H8M12 7.500V12l3 2"})}),link:()=>(0,l.jsx)(l.Fragment,{children:(0,l.jsx)("path",{d:"M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"})}),globe:()=>(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("circle",{cx:"12",cy:"12",r:"9"}),(0,l.jsx)("path",{d:"M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"})]}),download:()=>(0,l.jsx)(l.Fragment,{children:(0,l.jsx)("path",{d:"M12 3.500V15M8 11.500l4 3.500 4-3.500M5 20h14"})}),device:()=>(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("rect",{x:"3",y:"4",width:"18",height:"12",rx:"2"}),(0,l.jsx)("path",{d:"M8 20h8M12 16v4"})]}),bolt:()=>(0,l.jsx)(l.Fragment,{children:(0,l.jsx)("path",{d:"M13 3 5 13.500h6L10 21l8-10.500h-6z"})}),ship:()=>(0,l.jsx)(l.Fragment,{children:(0,l.jsx)("path",{d:"M12 3.600 18.600 20 12 16.600 5.400 20z",fill:"currentColor"})}),snake:()=>(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("path",{d:"M4 19.500h11.500a3.750 3.750 0 0 0 0-7.500h-7a3.750 3.750 0 0 1 0-7.500H16"}),(0,l.jsx)("circle",{cx:"19",cy:"4.500",r:"1.800",fill:"currentColor"})]}),volume:()=>(0,l.jsx)(l.Fragment,{children:(0,l.jsx)("path",{d:"M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9.200a4 4 0 0 1 0 5.600M18 6.700a7.500 7.500 0 0 1 0 10.600"})}),"volume-off":()=>(0,l.jsx)(l.Fragment,{children:(0,l.jsx)("path",{d:"M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"})}),more:()=>(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("circle",{cx:"5",cy:"12",r:"1.200"}),(0,l.jsx)("circle",{cx:"12",cy:"12",r:"1.200"}),(0,l.jsx)("circle",{cx:"19",cy:"12",r:"1.200"})]}),clip:()=>(0,l.jsx)(l.Fragment,{children:(0,l.jsx)("path",{d:"M20 11.500 12.500 19a5 5 0 0 1-7-7L13 4.500a3.500 3.500 0 0 1 5 5L10.500 17a2 2 0 0 1-3-3L14 7.500"})}),fill:()=>(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("rect",{x:"2",y:"5.5",width:"20",height:"13",rx:"4"}),(0,l.jsx)("circle",{cx:"7.500",cy:"12",r:"1.300",fill:"currentColor",stroke:"none"}),(0,l.jsx)("circle",{cx:"11.700",cy:"12",r:"1.300",fill:"currentColor",stroke:"none"}),(0,l.jsx)("path",{d:"M16.500 9.500v5"})]}),scan:()=>(0,l.jsx)(l.Fragment,{children:(0,l.jsx)("path",{d:"M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M4 12h16"})}),"arrow-right":()=>(0,l.jsx)(l.Fragment,{children:(0,l.jsx)("path",{d:"M5 12h14M13 6l6 6-6 6"})}),sun:()=>(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("circle",{cx:"12",cy:"12",r:"4"}),(0,l.jsx)("path",{d:"M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M18.400 5.600 17 7M7 17l-1.400 1.400"})]}),moon:()=>(0,l.jsx)(l.Fragment,{children:(0,l.jsx)("path",{d:"M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z"})})},Nn={search:[.25,.25],key:[0,-.5],lock:[0,.5],person:[0,.25],passkey:[-.5,.75],check:[0,.24],fingerprint:[0,-.86],share:[0,-.23],edit:[-.51,.5],wand:[.5,-.49],trash:[-.07,.5],people:[0,.25],download:[.04,-.25],bolt:[-.5,0],clip:[.25,-.27],moon:[-.34,.34]};var Sn=$(he(),1),ie=$(ae(),1);function nt({name:e,size:t=16,...a}){let n=ri[e];if(!n)return null;let[i,r]=Nn[e]??[0,0];return(0,ie.jsx)("svg",{width:t,height:t,viewBox:`${i} ${r} 24 24`,fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",...a,children:n()},e)}var Ln=Object.keys(ri),oa=(e,t)=>e==="blipen"?(0,ie.jsx)(oi,{size:t??14}):typeof e=="string"?(0,ie.jsx)(nt,{name:e,size:t}):e,Cc=e=>{e.preventDefault(),e.stopPropagation()};function Rn({icon:e,iconRight:t,loading:a,onClick:n,...i}){let r=a?{"data-loading":!0,"aria-busy":!0,"aria-disabled":!0}:null;return(0,ie.jsx)(Si,{icon:a&&e?(0,ie.jsx)(ci,{size:18}):oa(e),iconRight:oa(t),onClick:a?Cc:n,...i,...r})}function An({icon:e,...t}){return(0,ie.jsx)(Ui,{icon:oa(e),...t})}function zn({children:e,...t}){let a=(0,_e.isValidElement)(e)?e:Sn.Children.toArray(e)[0]??e,n=(0,_e.isValidElement)(a)&&typeof a.type!="string";return(0,ie.jsx)(on,{...t,children:n?(0,ie.jsx)("span",{className:"ob-dica",children:a}):a})}function Pn({icon:e,...t}){return(0,ie.jsx)(Ha,{icon:oa(e,12),...t})}function In({icon:e,...t}){return(0,ie.jsx)(qi,{icon:e===void 0?void 0:oa(e,20),...t})}var Tc=260,Cn=e=>e!=null&&typeof e!="boolean"&&e!=="";function Ot(e){return function(a){let{error:n,hint:i,className:r}=a,o=Cn(n),s=(0,_e.useRef)(null),[d,f]=(0,_e.useState)(o),[c,b]=(0,_e.useState)(!1);return o&&(s.current=n),d!==o&&(f(o),b(d&&!o&&!n&&!Cn(i))),(0,_e.useEffect)(()=>{if(!c)return;let h=setTimeout(()=>b(!1),Tc);return()=>clearTimeout(h)},[c]),(0,ie.jsx)(e,{...a,error:c?s.current:n,className:[r,c&&"ob-fechando"].filter(Boolean).join(" ")||void 0})}}var Sc=Ot(rn),Hn=Ot(nn),Dn=Ot(mn),Bn=Ot(Xi),Fn=Ot(an),On=Ot(ji),Wn=Ot(Li);function $n({prefixIcon:e,suffixIcon:t,prefix:a,suffix:n,...i}){return(0,ie.jsx)(Sc,{prefix:e?(0,ie.jsx)(nt,{name:e}):a,suffix:t?(0,ie.jsx)(nt,{name:t}):n,...i})}function qn(e){let t=(0,_e.useRef)(null),a=e.type==="single"&&e.variant==="tray";return(0,_e.useLayoutEffect)(()=>{let n=t.current?.querySelector(".ui-tglc");if(!a||!n)return;let i=document.createElement("span");i.className="ob-peca",i.setAttribute("aria-hidden","true");let r=null,o=()=>{let f=n.querySelector('.ui-tglc__item[aria-pressed="true"]');if(!f){i.dataset.fora="",r=null;return}let c=f.offsetLeft,b=n.clientWidth-c-f.offsetWidth;i.dataset.lado=r===null?"":c>r?"direita":c<r?"esquerda":i.dataset.lado,i.style.left=c+"px",i.style.right=b+"px",delete i.dataset.fora,r=c};n.dataset.desliza="",n.append(i),o();let s=new MutationObserver(o),d=new ResizeObserver(o);return s.observe(n,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["aria-pressed"]}),d.observe(n),()=>{s.disconnect(),d.disconnect(),i.remove(),delete n.dataset.desliza}},[a]),(0,ie.jsx)("span",{ref:t,style:{display:"contents"},children:(0,ie.jsx)(_n,{...e})})}function oi({size:e=16,...t}){return(0,ie.jsxs)("svg",{viewBox:"8 6 31.5 36",width:e*31.5/36,height:e,fill:"currentColor",role:"img","aria-label":"Blipen",style:{display:"block",flex:"none"},...t,children:[(0,ie.jsx)("rect",{x:"8",y:"6",width:"12",height:"36",rx:"3"}),(0,ie.jsx)("path",{d:"M25 6h5a8 8 0 0 1 0 16h-5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z",opacity:".42"}),(0,ie.jsx)("path",{d:"M25 25h6a8.5 8.5 0 0 1 0 17h-6a2 2 0 0 1-2-2V27a2 2 0 0 1 2-2z"})]})}function jn({initial:e,icon:t,src:a,size:n="md"}){let i=n==="lg"?30:n==="sm"?18:22,r="ob-tile ob-tile--mark"+(n!=="md"?" ob-tile--"+n:"");return(0,ie.jsx)("span",{className:r,"aria-hidden":"true",children:a?(0,ie.jsx)("img",{src:a,alt:"",width:i,height:i}):t?(0,ie.jsx)(nt,{name:t,size:i}):e})}function Vn(e,t,a){let n=(0,_e.useRef)(null);(0,_e.useLayoutEffect)(()=>{let i=n.current=a(e.current),r=new ResizeObserver(()=>i.desenha());return r.observe(e.current),()=>{r.disconnect(),i.fim(),n.current=null}},[]),(0,_e.useLayoutEffect)(()=>{n.current?.vai(t)},[t])}function si({destino:e,size:t,raio:a,grosso:n,classe:i="",prende:r,chapado:o,ritmo:s}){let d=(0,_e.useRef)(null);return Vn(d,e,f=>ya([f],()=>({raio:a,grosso:n,centro:t/2}),{prende:r,chapado:o,ritmo:s})),(0,ie.jsx)("span",{ref:d,className:"ob-anel "+i,"aria-hidden":"true",style:{"--anel":t+"px"}})}function ci({size:e=18,label:t,className:a,...n}){return(0,ie.jsx)("span",{...n,className:["ob-giro",a].filter(Boolean).join(" "),...t?{role:"status","aria-label":t}:{"aria-hidden":!0},children:(0,ie.jsx)(si,{destino:"espera",size:e,raio:e*.36,grosso:Math.max(2,e*.11)},e)})}var Un=e=>({comprimento:e.clientWidth,alto:e.clientHeight,grosso:4,borda:e.clientHeight/2});function Kn({value:e,max:t=100,label:a,valueText:n,showValue:i=!0,hint:r,className:o,"aria-label":s,...d}){Lt();let f=(0,_e.useRef)(null),c=(0,_e.useId)(),b=Number(t)>0?Number(t):100,h=e==null||e===""||Number.isNaN(Number(e)),g=h?0:Math.max(0,Math.min(1,Number(e)/b)),C=n??Vt(g,{style:"percent",maximumFractionDigits:0});return Vn(f,h?"nada":g,L=>ya([L],()=>Un(L))),(0,ie.jsxs)("div",{...d,className:["ob-barra",o].filter(Boolean).join(" "),"data-espera":h||void 0,children:[a!=null&&(0,ie.jsxs)("div",{className:"ob-barra__topo",children:[(0,ie.jsx)("span",{id:c,children:a}),i&&!h&&(0,ie.jsx)("span",{className:"ob-barra__valor","aria-hidden":"true",children:C})]}),(0,ie.jsx)("div",{ref:f,className:"ob-barra__trilho",role:"progressbar","aria-label":a==null?s:void 0,"aria-labelledby":a!=null?c:void 0,"aria-valuemin":0,"aria-valuemax":b,"aria-valuenow":h?void 0:Math.max(0,Math.min(b,Number(e))),"aria-valuetext":h?void 0:String(C),"aria-describedby":r!=null?c+"-dica":void 0}),r!=null&&(0,ie.jsx)("p",{id:c+"-dica",className:"ob-barra__dica",children:r})]})}function Gn(e){let t=(0,_e.useRef)(null);return(0,_e.useLayoutEffect)(()=>{let a=t.current.querySelector(".ui-progressc__bar"),n=ya([a],()=>Un(a)),i=()=>n.vai(Number(a.getAttribute("aria-valuenow"))/(Number(a.getAttribute("aria-valuemax"))||1));i();let r=new MutationObserver(i),o=new ResizeObserver(()=>n.desenha());return r.observe(a,{attributes:!0,attributeFilter:["aria-valuenow","aria-valuemax"]}),o.observe(a),()=>{r.disconnect(),o.disconnect(),n.fim()}},[]),(0,ie.jsx)("div",{ref:t,className:"ob-etapas",children:(0,ie.jsx)(Ji,{...e})})}function Xn({value:e,max:t=100,caption:a,state:n="idle",icon:i="fingerprint",label:r,onClick:o}){let s=e!=null,d=s?Math.min(1,Math.max(0,Number(e)/Number(t)||0)):n==="done"?"cheio":n==="reading"?"espera":"repouso",f=(0,ie.jsx)(si,{destino:d,size:184,raio:80,grosso:4.6,classe:"ob-anel--dial"});return s?(0,ie.jsxs)("div",{className:"ob-dial ob-dial--gauge",role:"img","aria-label":r??e+" / "+t,children:[f,(0,ie.jsxs)("span",{className:"ob-dial__knob",children:[(0,ie.jsx)("strong",{children:e},e),a?(0,ie.jsx)("small",{children:a}):null]})]}):(0,ie.jsxs)("button",{type:"button",className:"ob-dial","data-state":n,"aria-label":r,"aria-busy":n==="reading"||void 0,onClick:o,children:[f,(0,ie.jsxs)("span",{className:"ob-dial__knob",children:[(0,ie.jsx)("span",{className:"ob-dial__icone",children:(0,ie.jsx)(nt,{name:i,size:44})}),(0,ie.jsx)("span",{className:"ob-dial__certo",children:(0,ie.jsx)(nt,{name:"check",size:44})})]})]})}var Lc=[.36,.72,.78];function Yn({state:e="idle",icon:t="arrow-right",label:a,onClick:n}){let[i,r]=(0,_e.useState)(!0);(0,_e.useEffect)(()=>{if(e==="idle")return r(!0);if(r(!1),e!=="done")return;let s=setTimeout(()=>r(!0),1010);return()=>clearTimeout(s)},[e]);let o=e==="idle"||e==="done"&&i;return(0,ie.jsxs)("button",{type:"button",className:"ob-next","data-ocupado":o?void 0:"","aria-label":a,"aria-busy":e==="reading"||void 0,onClick:n,children:[(0,ie.jsx)(si,{chapado:!0,destino:o?"nada":e==="done"?"cheio":"espera",size:84,raio:40,grosso:3.4,classe:"ob-anel--fora",prende:!0,ritmo:Lc}),(0,ie.jsx)(nt,{name:t,size:22,strokeWidth:"2.2"})]})}function Zn({theme:e="light",label:t,onChange:a,egg:n}){let i=!!n||e==="dark";return(0,ie.jsx)("button",{type:"button",className:"ob-theme",role:"switch","aria-checked":i,"aria-label":t,onClick:r=>a&&Yt(()=>a(i?"light":"dark"),r.currentTarget),children:(0,ie.jsx)("span",{children:n?(0,ie.jsx)(nt,{name:n,size:14,strokeWidth:"2.2"}):(0,ie.jsx)(nt,{name:i?"moon":"sun",size:14,strokeWidth:"2.2"})})})}var Rc={duration:340,easing:"cubic-bezier(0.22, 1, 0.36, 1)"},Ac=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Tn=new WeakMap;function Jn(e,t,a){(0,_e.useLayoutEffect)(()=>{let n=e.current,i=n?.closest(a);if(!t||!i)return;let r=Tn.get(i);if(Tn.set(i,n),!r||r===n||!r.isConnected||Ac()||!n.animate)return;let o=r.getBoundingClientRect();r.getAnimations?.().forEach(b=>b.cancel());let s=n.getBoundingClientRect();if(!o.width||!s.width)return;let d=s.width/n.offsetWidth||1,f=(o.left-s.left)/d,c=(o.top-s.top)/d;n.animate([{transform:`translate(${f}px, ${c}px)`,width:o.width/d+"px"},{transform:"none",width:n.offsetWidth+"px"}],Rc)},[t])}function Qn(e){let t=(0,_e.useRef)(null),a=(0,_e.useRef)(null);return(0,_e.useLayoutEffect)(()=>{let n=t.current,i=a.current,r=null,o=null,s=()=>{let c=n.querySelector('[aria-selected="true"] > .ui-tvc__row'),b=c&&c.offsetHeight>0&&!c.closest(".ui-tvc__fold:not([data-open])");if(i.dataset.visivel=b?"sim":"nao",!b){r=null;return}let h=n.getBoundingClientRect().width/n.offsetWidth||1,g=Math.round((c.getBoundingClientRect().top-n.getBoundingClientRect().top)/h);if(c===r&&g===o)return;let C=r&&c!==r;i.style.transitionProperty=C?"":"opacity",i.style.height=c.offsetHeight+"px",i.style.transform=`translateY(${g}px)`,r=c,o=g};s();let d=new MutationObserver(s);d.observe(n,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["aria-selected","data-open"]});let f=new ResizeObserver(s);return f.observe(n),()=>{d.disconnect(),f.disconnect()}},[]),(0,ie.jsxs)("div",{ref:t,className:"ob-arvore",children:[(0,ie.jsx)("span",{ref:a,className:"ob-arvore__marca","aria-hidden":"true"}),(0,ie.jsx)(sn,{...e})]})}function er({icon:e,label:t,current:a=!1,badge:n,onClick:i,...r}){let o=(0,_e.useRef)(null);return Jn(o,a,".ob-tabbar, nav"),(0,ie.jsxs)("button",{type:"button",className:"ob-tab","aria-current":a?"page":void 0,onClick:i,...r,children:[(0,ie.jsx)("span",{ref:o,className:"ob-marca","aria-hidden":"true"}),(0,ie.jsxs)("span",{className:"ob-tab__icon",children:[(0,ie.jsx)(nt,{name:e,size:20}),n!=null&&n!==""&&(0,ie.jsx)("span",{className:"ob-tab__badge",children:(0,ie.jsx)(Ha,{tone:"warning",count:Number(n)})})]}),(0,ie.jsx)("span",{className:"ob-tab__label",children:t})]})}function tr({icon:e,label:t,count:a,current:n=!1,href:i="#",children:r,...o}){let s=(0,_e.useRef)(null);return Jn(s,n,"nav, aside, .ob-shell__side, .ob-settings__nav, .ob-card"),(0,ie.jsxs)("a",{className:"ob-nav",href:i,"aria-current":n?"page":void 0,...o,children:[(0,ie.jsx)("span",{ref:s,className:"ob-marca","aria-hidden":"true"}),e&&(0,ie.jsx)(nt,{name:e}),(0,ie.jsx)("span",{className:"ob-nav__label",children:t??r}),a!=null&&(0,ie.jsx)("span",{className:"ob-nav__count",children:a})]})}var zc=1/3,ar=.5,ir=4,Pc=12,nr=24,Ic=6,rr={duration:380,easing:"cubic-bezier(0.22, 1, 0.36, 1)"},Hc="button, a, input, select, textarea, label, [role='button'], [contenteditable]",or=e=>nr*(1-1/(1+e/(nr*2))),Dc=e=>parseFloat(getComputedStyle(e).translate.split(" ")[1])||0;function Bc(e){let t=e.previousElementSibling;for(;t&&!t.matches(".ob-scrim");)t=t.previousElementSibling;return t}function sr(e){for(let t of e?.getAnimations?.()??[])(t.animationName?/^ob-(folha-sobe|gaveta-cor)$/.test(t.animationName):t.id==="ob-folha")&&t.cancel()}var ge=null;function Fc(e){ge.y=e,ge.folha.style.translate=`0 ${e}px`,ge.veu&&(ge.veu.style.opacity=String(1-Math.min(1,Math.max(0,e)/ge.altura)))}function ui(e,t,a){let n=t?.style.opacity||"1";e.style.translate="",t&&(t.style.opacity="");let i=()=>{ge?.folha!==e&&e.removeAttribute("data-puxa")};if(et()||!a||typeof e.animate!="function")return i();let r=e.animate([{translate:`0 ${a}px`},{translate:"0 0"}],{...rr,id:"ob-folha"});r.onfinish=i,t?.animate([{opacity:n},{opacity:1}],{...rr,id:"ob-folha"})}function Oc({folha:e,veu:t,altura:a,y:n},i){let r=Math.max(1,a-n),o=Math.round(Math.min(260,Math.max(120,i>0?r/i:260))),s={ms:o,curva:`cubic-bezier(0.3, ${(.3*Math.min(2,Math.max(0,i)*o/r)).toFixed(3)}, 0.7, 0.9)`};Zt.set(e,s),Zt.set(t,s),t.click(),setTimeout(()=>{Zt.delete(e),Zt.delete(t),e.isConnected&&ge?.folha!==e&&ui(e,t,n)},120)}function Wc(e){if(ge||!e.isPrimary||e.button!==0)return;let t=e.target.closest?.(".ob-sheet"),a=t?.querySelector(":scope > .ob-sheet__grip");if(!a||t.closest("[data-copia]"))return;let n=e.target===a;if(!n&&(!a.nextElementSibling?.contains(e.target)||e.target.closest(Hc)))return;let i=Bc(t),r=t.getBoundingClientRect(),o=Dc(t),s=i&&getComputedStyle(i).opacity;sr(t),sr(i),ge={id:e.pointerId,folha:t,veu:i,barra:a,naBarra:n,y:o,altura:t.offsetHeight,escala:r.height/t.offsetHeight||1,base:o,inicio:e.clientY,andou:!1,pontos:[[e.timeStamp,e.clientY]],podeFechar:!!i?.matches("button:not(:disabled)")},t.setAttribute("data-puxa",""),n&&a.setAttribute("data-toque",""),o&&(t.style.translate=`0 ${o}px`,i&&(i.style.opacity=s))}function $c(e){if(!ge||e.pointerId!==ge.id)return;let t=(e.clientY-ge.inicio)/ge.escala;if(!ge.andou){if(Math.abs(t)<ir)return;ge.andou=!0,ge.inicio+=Math.sign(t)*ir*ge.escala,ge.barra.setAttribute("data-toque","");try{ge.folha.setPointerCapture(ge.id)}catch{}}for(ge.pontos.push([e.timeStamp,e.clientY]);ge.pontos.length>2&&e.timeStamp-ge.pontos[0][0]>80;)ge.pontos.shift();let a=ge.base+(e.clientY-ge.inicio)/ge.escala;Fc(a<0?et()?0:-or(-a):ge.podeFechar?a:et()?0:or(a))}function cr(e){if(!ge||e.pointerId!==ge.id)return;let t=ge;ge=null;let{folha:a,veu:n,barra:i,y:r}=t;if(setTimeout(()=>{ge?.barra!==i&&i.removeAttribute("data-toque")},t.andou?0:180),!a.isConnected)return;if(!t.andou){if(r||!t.naBarra||e.type!=="pointerup"||et())return ui(a,n,r);let b=a.animate([{translate:"0 0"},{translate:`0 ${Ic}px`,offset:.35},{translate:"0 0"}],{duration:320,easing:"ease-out",id:"ob-folha"});b.onfinish=()=>{ge?.folha!==a&&a.removeAttribute("data-puxa")};return}let[o,s]=t.pontos[0],f=e.timeStamp-t.pontos.at(-1)[0]>80||e.timeStamp<=o?0:(t.pontos.at(-1)[1]-s)/t.escala/(e.timeStamp-o);e.type==="pointerup"&&t.podeFechar&&r>=Pc&&(f>=ar||r>=t.altura*zc&&f>-ar)?Oc(t,f):ui(a,n,r)}typeof document=="object"&&!globalThis.__obFolha&&(globalThis.__obFolha=!0,document.addEventListener("pointerdown",Wc),document.addEventListener("pointermove",$c,{passive:!0}),document.addEventListener("pointerup",cr),document.addEventListener("pointercancel",cr));var ye=null,qc=(e,t,a)=>[...e.querySelectorAll(".ob-tab")].find(n=>{let i=n.getBoundingClientRect();return t>=i.left&&t<=i.right&&a>=i.top&&a<=i.bottom});function ur(e){if(ye.aba===e&&ye.quadro)return;if(ye.aba=e,!e){ye.quadro?.remove(),ye.quadro=null;return}ye.quadro||(ye.quadro=document.createElement("div"),ye.quadro.className="ob-aba-grande",ye.quadro.setAttribute("aria-hidden","true"),ye.barra.closest(".ob-app").append(ye.quadro));let t=document.createElement("span");t.textContent=e.querySelector(".ob-tab__label")?.textContent??"",ye.quadro.replaceChildren(e.querySelector(".ob-tab__icon svg").cloneNode(!0),t)}function Ea(){ye&&(clearTimeout(ye.espera),ye.quadro?.remove(),ye=null)}function jc(e){if(!e.isPrimary||e.button!==0)return;Ea();let t=e.target.closest?.('.ob-app[data-letra="grande"] .ob-tabbar .ob-tab');t&&(ye={id:e.pointerId,barra:t.closest(".ob-tabbar"),x:e.clientX,y:e.clientY,aba:null,quadro:null,viu:!1},ye.espera=setTimeout(()=>{ye.viu=!0,ur(t)},500))}function Vc(e){!ye||e.pointerId!==ye.id||(ye.viu?ur(qc(ye.barra,e.clientX,e.clientY)):Math.hypot(e.clientX-ye.x,e.clientY-ye.y)>10&&Ea())}function Uc(e){if(!ye||e.pointerId!==ye.id)return;let{viu:t,aba:a}=ye;if(Ea(),!t)return;let n=i=>{i.isTrusted&&(i.preventDefault(),i.stopPropagation())};addEventListener("click",n,!0),setTimeout(()=>removeEventListener("click",n,!0),80),a?.click()}typeof document<"u"&&(addEventListener("pointerdown",jc,!0),addEventListener("pointermove",Vc,!0),addEventListener("pointerup",Uc,!0),addEventListener("pointercancel",e=>{ye?.id===e.pointerId&&Ea()},!0),addEventListener("contextmenu",e=>{e.target.closest?.('.ob-app[data-letra="grande"] .ob-tabbar')&&e.preventDefault()},!0));var Kc=".ob-titlebar",Gc=":scope > .ob-titlebar, :scope > * > .ob-titlebar",li=new Set,di=null,sa=null;function Xc(){let e=[...document.getElementsByClassName("ob-etapa")].filter(n=>n.querySelector(":scope > .ob-etapa__rola")&&!n.closest("[data-copia]")).pop()??null;if(e===di)return;li.forEach(n=>{n.inert=!1}),li.clear();let t=di;if(di=e,!e){sa?.isConnected&&sa.focus({preventScroll:!0}),sa=null;return}t||(sa=document.activeElement===document.body?null:document.activeElement);for(let n=e;n.parentElement&&!n.matches(".ob-app")&&n.parentElement.closest(".ob");n=n.parentElement)for(let i of n.parentElement.children)i!==n&&!i.inert&&!i.hasAttribute("data-copia")&&!i.matches("style, script")&&!i.matches(Kc)&&!i.querySelector(Gc)&&(i.inert=!0,li.add(i));let a=e.querySelector(".ob-step");a&&sa&&(a.tabIndex=-1,a.focus({preventScroll:!0}))}typeof MutationObserver=="function"&&typeof document=="object"&&!globalThis.__obEtapa&&(globalThis.__obEtapa=new MutationObserver(Xc),globalThis.__obEtapa.observe(document,{childList:!0,subtree:!0}));return mr(Yc);})();

window.BlipenUI = Object.assign({}, __BlipenUI);
