/*!
 * Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE
 * Includes affectUI, Copyright (c) 2026 Florian Höller (adfects), and Hugeicons, Copyright (c) 2025 Hugeicons | MIT License: see THIRD_PARTY_NOTICES.md
 * The Blipen name and symbol are not covered by the license: see TRADEMARKS.md
 */
var __BlipenUI=(()=>{var ts=Object.create;var Wa=Object.defineProperty;var as=Object.getOwnPropertyDescriptor;var is=Object.getOwnPropertyNames;var ns=Object.getPrototypeOf,os=Object.prototype.hasOwnProperty;var En=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(a){throw t=0,a}},rs=(e,t)=>{for(var a in t)Wa(e,a,{get:t[a],enumerable:!0})},Cn=(e,t,a,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of is(t))!os.call(e,n)&&n!==a&&Wa(e,n,{get:()=>t[n],enumerable:!(i=as(t,n))||i.enumerable});return e};var V=(e,t,a)=>(a=e!=null?ts(ns(e)):{},Cn(t||!e||!e.__esModule?Wa(a,"default",{value:e,enumerable:!0}):a,e)),ss=e=>Cn(Wa({},"__esModule",{value:!0}),e);var de=En(Tn=>{var cs=["Children","Component","Fragment","PureComponent","StrictMode","Suspense","cloneElement","createContext","createElement","createRef","forwardRef","isValidElement","lazy","memo","startTransition","useCallback","useContext","useDebugValue","useDeferredValue","useEffect","useId","useImperativeHandle","useInsertionEffect","useLayoutEffect","useMemo","useReducer","useRef","useState","useSyncExternalStore","useTransition","version"];cs.forEach(function(e){Object.defineProperty(Tn,e,{enumerable:!0,get:function(){return window.React[e]}})})});var te=En(Ta=>{var Sn=new Set;function us(e){var t=e.href;if(typeof document<"u"&&!Sn.has(t)){Sn.add(t);var a=document.createElement("style");a.setAttribute("data-aui",t),a.textContent=Array.isArray(e.children)?e.children.join(""):String(e.children==null?"":e.children),document.head.appendChild(a)}return null}function fi(e,t,a,i){var n=window.React;if(e==="style"&&t&&t.precedence&&t.href)return n.createElement(us,{href:t.href,children:t.children});var o={},r;for(var s in t)s==="children"?r=t[s]:o[s]=t[s];return a!==void 0&&(o.key=a),r===void 0?n.createElement(e,o):i&&Array.isArray(r)?n.createElement.apply(n,[e,o].concat(r)):n.createElement(e,o,r)}Object.defineProperty(Ta,"Fragment",{enumerable:!0,get:function(){return window.React.Fragment}});Ta.jsx=function(e,t,a){return fi(e,t,a,!1)};Ta.jsxs=function(e,t,a){return fi(e,t,a,!0)};Ta.jsxDEV=function(e,t,a){return fi(e,t,a,Array.isArray(t&&t.children))}});var Fd={};rs(Fd,{AlertDialog:()=>sc,ArcSlider:()=>Nr,Avatar:()=>In,AvatarGroup:()=>ps,Badge:()=>Wo,BlipenMark:()=>Gi,Breadcrumb:()=>Cs,Button:()=>Yi,Calendar:()=>Ar,Card:()=>$s,CardContent:()=>Vs,CardFooter:()=>Us,CardHeader:()=>js,Checkbox:()=>Yo,CodeBlock:()=>Gs,Dial:()=>ar,Dialog:()=>rc,DropdownMenu:()=>fc,Dropzone:()=>_n,EmptyState:()=>qo,FileItem:()=>yn,FileUpload:()=>Vr,FormField:()=>Ko,Icon:()=>tt,IconButton:()=>Fo,ItemMark:()=>Zo,Kbd:()=>Pc,Keypad:()=>Sr,Loading:()=>_u,LocaleRoot:()=>wi,NavItem:()=>sr,NextButton:()=>Zi,NotificationStack:()=>$c,NumberInput:()=>Vo,OtpInput:()=>nu,PermissionDial:()=>ai,PermissionFlow:()=>cr,PermissionRow:()=>Qi,Popover:()=>ru,PricingTable:()=>gr,ProgressBar:()=>er,ProgressTracker:()=>tr,ScrollArea:()=>mu,ScrollSelect:()=>yr,SegmentedControl:()=>ka,Select:()=>jo,Separator:()=>vu,Skeleton:()=>zi,Spinner:()=>Xi,StatCard:()=>br,StepDots:()=>en,Switch:()=>Pi,TabItem:()=>rr,TagInput:()=>Uo,TextArea:()=>$o,TextField:()=>Go,ThemeSwitch:()=>ir,ToggleGroup:()=>Xo,Tooltip:()=>Oo,TreeView:()=>or,TrendChart:()=>_r,addMessages:()=>_i,formatNumber:()=>$e,getLocale:()=>Oe,getLocales:()=>xi,iconNames:()=>Bo,isRtl:()=>yt,matchLocale:()=>aa,setLocale:()=>vi,t:()=>I,trocaTema:()=>_a,useLocale:()=>Ee});var ga=V(de(),1),bi=V(te(),1),ma={"pt-BR":{"aui.optional":"Opcional","aui.clear":"Limpar","aui.showPassword":"Mostrar senha","aui.hidePassword":"Ocultar senha","aui.copy":"Copiar","aui.copied":"Copiado","aui.copyCode":"Copiar c\xF3digo","aui.code":"C\xF3digo","aui.codeRegion":"{label}, c\xF3digo","aui.close":"Fechar","aui.confirm":"Confirmar","aui.cancel":"Cancelar","aui.nothingHere":"Nada por aqui ainda","aui.loading":"Carregando","aui.noValue":"sem valor","aui.trend.empty":"Ainda n\xE3o h\xE1 valores","aui.trend.current":"Atual","aui.trend.previous":"Anterior","aui.change.up":"subiu {amount}","aui.change.down":"caiu {amount}","aui.change.same":"sem mudan\xE7a","aui.choose":"Escolha\u2026","aui.breadcrumb":"Caminho","aui.showMoreCrumbs":{one:"Mostrar mais {count} n\xEDvel",other:"Mostrar mais {count} n\xEDveis"},"aui.moreCrumbs":"Mais n\xEDveis","aui.notifications":"Notifica\xE7\xF5es","aui.dismiss":"Dispensar: {title}","aui.increase":"Aumentar","aui.decrease":"Diminuir","aui.otp.error":"Esse c\xF3digo n\xE3o funcionou. Tente de novo.","aui.otp.errorShort":"Esse c\xF3digo n\xE3o funcionou","aui.otp.verified":"Verificado","aui.otp.label":"C\xF3digo de verifica\xE7\xE3o","aui.otp.verifying":"Verificando o c\xF3digo","aui.otp.canResend":"Voc\xEA j\xE1 pode reenviar o c\xF3digo","aui.otp.newCode":"Um novo c\xF3digo est\xE1 a caminho","aui.otp.digits":{one:"{count} d\xEDgito",other:"{count} d\xEDgitos"},"aui.otp.characters":{one:"{count} caractere",other:"{count} caracteres"},"aui.otp.didntGet":"N\xE3o recebeu o c\xF3digo?","aui.otp.resendIn":"Reenviar em","aui.otp.resend":"Reenviar c\xF3digo","aui.keypad.label":"Teclado num\xE9rico","aui.keypad.delete":"Apagar","aui.keypad.typed":"{count} de {total} d\xEDgitos","aui.gettingStarted":"Primeiros passos","aui.progressDone":"{count} de {total} conclu\xEDdos","aui.price.plans":"Planos","aui.price.period":"Cobran\xE7a","aui.price.month":"Mensal","aui.price.year":"Anual","aui.price.perMonth":"/m\xEAs","aui.price.perMonthLong":"por m\xEAs","aui.price.save":"Economize {percent}","aui.price.saves":"economia de {amount}","aui.price.billedMonth":"Cobran\xE7a mensal","aui.price.billedYear":"Cobran\xE7a anual","aui.price.seats":"Pessoas","aui.price.seatsCount":{one:"{count} pessoa",other:"{count} pessoas"},"aui.price.choose":"Escolher {plan}","aui.price.go":"Ver o plano {plan}","aui.price.welcome":"Boas-vindas ao plano {plan}","aui.price.back":"Ver os planos","aui.arc.off":"Desligado","aui.cal.label":"Calend\xE1rio","aui.cal.view":"Ver por","aui.cal.week":"Semana","aui.cal.month":"M\xEAs","aui.cal.prevWeek":"Semana anterior","aui.cal.nextWeek":"Pr\xF3xima semana","aui.cal.prevMonth":"M\xEAs anterior","aui.cal.nextMonth":"Pr\xF3ximo m\xEAs","aui.cal.add":"Adicionar neste dia","aui.cal.empty":"Nada marcado","aui.cal.events":{one:"{count} compromisso",other:"{count} compromissos"},"aui.cal.more":"mais {count}","aui.file.title":"Enviar arquivos","aui.file.help":"Arraste ou escolha no aparelho","aui.file.count":{one:"{count} arquivo \xB7 adicione mais quando quiser",other:"{count} arquivos \xB7 adicione mais quando quiser"},"aui.file.drop":"Solte arquivos aqui","aui.file.orPick":"ou escolha no aparelho","aui.file.pick":"Escolher arquivos","aui.file.release":"Solte para enviar","aui.file.upTo":"at\xE9 {size}","aui.file.images":"imagens","aui.file.videos":"v\xEDdeos","aui.file.audio":"\xE1udio","aui.file.badType":"{name} n\xE3o entra aqui. Envie {types}.","aui.file.tooBig":"{name} \xE9 grande demais. O limite \xE9 {size}.","aui.file.onlyOne":"S\xF3 cabe um arquivo aqui. Escolha um de cada vez.","aui.file.rejected":{one:"{count} arquivo n\xE3o entrou. Confira o tipo e o tamanho.",other:"{count} arquivos n\xE3o entraram. Confira o tipo e o tamanho."},"aui.file.waiting":"Na fila","aui.file.uploading":"Enviando","aui.file.sent":"{sent} de {total}","aui.file.left":{one:"falta {time}",other:"faltam {time}"},"aui.file.done":"Enviado","aui.file.failed":"N\xE3o foi enviado","aui.file.cancel":"Cancelar: {name}","aui.file.remove":"Remover: {name}","aui.file.retry":"Tentar de novo: {name}","aui.file.finish":"Concluir","aui.file.allDone":"Tudo enviado","aui.step":"Etapa {step} de {total}","aui.perm.label":"Permiss\xF5es","aui.perm.allowed":"Permitido","aui.perm.notAllowed":"N\xE3o permitido","aui.perm.waiting":"Aguardando\u2026","aui.perm.skip":"Pular","aui.perm.next":"Continuar","aui.perm.finish":"Concluir","aui.perm.done":"Conclu\xEDdo","aui.perm.allSet":"Tudo pronto","aui.tag.add":"Adicionar\u2026","aui.tag.addMore":"Adicionar mais\u2026","aui.tag.upTo":"No m\xE1ximo {max} de cada vez.","aui.tag.added":"Adicionado: {tag}","aui.tag.addedMany":"{count} adicionados","aui.tag.removed":"Removido: {tag}","aui.tag.remove":"Remover: {tag}","aui.lessRoom":"Menos espa\xE7o","aui.moreRoom":"Mais espa\xE7o","aui.empty":"Vazio","aui.avatar.more":"mais {count}","aui.avatar.online":"online","aui.avatar.away":"ausente","aui.avatar.busy":"ocupado"},en:{"aui.optional":"Optional","aui.clear":"Clear","aui.showPassword":"Show password","aui.hidePassword":"Hide password","aui.copy":"Copy","aui.copied":"Copied","aui.copyCode":"Copy code","aui.code":"Code","aui.codeRegion":"{label}, code","aui.close":"Close","aui.confirm":"Confirm","aui.cancel":"Cancel","aui.nothingHere":"Nothing here yet","aui.loading":"Loading","aui.noValue":"no value","aui.trend.empty":"No values yet","aui.trend.current":"Current","aui.trend.previous":"Previous","aui.change.up":"up {amount}","aui.change.down":"down {amount}","aui.change.same":"no change","aui.choose":"Choose\u2026","aui.breadcrumb":"Breadcrumb","aui.showMoreCrumbs":{one:"Show {count} more crumb",other:"Show {count} more crumbs"},"aui.moreCrumbs":"More crumbs","aui.notifications":"Notifications","aui.dismiss":"Dismiss: {title}","aui.increase":"Increase","aui.decrease":"Decrease","aui.otp.error":"That code didn't work. Try again.","aui.otp.errorShort":"That code didn't work","aui.otp.verified":"Verified","aui.otp.label":"Verification code","aui.otp.verifying":"Verifying code","aui.otp.canResend":"You can resend the code now","aui.otp.newCode":"A new code is on its way","aui.otp.digits":{one:"{count} digit",other:"{count} digits"},"aui.otp.characters":{one:"{count} character",other:"{count} characters"},"aui.otp.didntGet":"Didn't get a code?","aui.otp.resendIn":"Resend in","aui.otp.resend":"Resend code","aui.keypad.label":"Number pad","aui.keypad.delete":"Delete","aui.keypad.typed":"{count} of {total} digits","aui.gettingStarted":"Getting started","aui.progressDone":"{count} of {total} done","aui.price.plans":"Plans","aui.price.period":"Billing","aui.price.month":"Monthly","aui.price.year":"Yearly","aui.price.perMonth":"/mo","aui.price.perMonthLong":"per month","aui.price.save":"Save {percent}","aui.price.saves":"save {amount}","aui.price.billedMonth":"Billed monthly","aui.price.billedYear":"Billed yearly","aui.price.seats":"Seats","aui.price.seatsCount":{one:"{count} seat",other:"{count} seats"},"aui.price.choose":"Choose {plan}","aui.price.go":"See the {plan} plan","aui.price.welcome":"Welcome to {plan}","aui.price.back":"See the plans","aui.arc.off":"Off","aui.cal.label":"Calendar","aui.cal.view":"View by","aui.cal.week":"Week","aui.cal.month":"Month","aui.cal.prevWeek":"Previous week","aui.cal.nextWeek":"Next week","aui.cal.prevMonth":"Previous month","aui.cal.nextMonth":"Next month","aui.cal.add":"Add to this day","aui.cal.empty":"Nothing planned","aui.cal.events":{one:"{count} event",other:"{count} events"},"aui.cal.more":"{count} more","aui.file.title":"Upload files","aui.file.help":"Drag and drop or browse your device","aui.file.count":{one:"{count} file \xB7 add more anytime",other:"{count} files \xB7 add more anytime"},"aui.file.drop":"Drop files here","aui.file.orPick":"or browse your device","aui.file.pick":"Choose files","aui.file.release":"Release to upload","aui.file.upTo":"up to {size}","aui.file.images":"images","aui.file.videos":"videos","aui.file.audio":"audio","aui.file.badType":"{name} can't go here. Send {types}.","aui.file.tooBig":"{name} is too big. The limit is {size}.","aui.file.onlyOne":"Only one file fits here. Choose one at a time.","aui.file.rejected":{one:"{count} file was left out. Check its type and size.",other:"{count} files were left out. Check their type and size."},"aui.file.waiting":"Waiting","aui.file.uploading":"Uploading","aui.file.sent":"{sent} of {total}","aui.file.left":"{time} left","aui.file.done":"Uploaded","aui.file.failed":"Not uploaded","aui.file.cancel":"Cancel: {name}","aui.file.remove":"Remove: {name}","aui.file.retry":"Try again: {name}","aui.file.finish":"Done","aui.file.allDone":"All files uploaded","aui.step":"Step {step} of {total}","aui.perm.label":"Permissions","aui.perm.allowed":"Allowed","aui.perm.notAllowed":"Not allowed","aui.perm.waiting":"Waiting\u2026","aui.perm.skip":"Skip","aui.perm.next":"Continue","aui.perm.finish":"Finish","aui.perm.done":"All done","aui.perm.allSet":"You\u2019re all set","aui.tag.add":"Add\u2026","aui.tag.addMore":"Add more\u2026","aui.tag.upTo":"Up to {max} at a time.","aui.tag.added":"Added: {tag}","aui.tag.addedMany":"{count} added","aui.tag.removed":"Removed: {tag}","aui.tag.remove":"Remove: {tag}","aui.lessRoom":"Less room","aui.moreRoom":"More room","aui.empty":"Empty","aui.avatar.more":"{count} more","aui.avatar.online":"online","aui.avatar.away":"away","aui.avatar.busy":"busy"},es:{"aui.optional":"Opcional","aui.clear":"Borrar","aui.showPassword":"Mostrar contrase\xF1a","aui.hidePassword":"Ocultar contrase\xF1a","aui.copy":"Copiar","aui.copied":"Copiado","aui.copyCode":"Copiar c\xF3digo","aui.code":"C\xF3digo","aui.codeRegion":"{label}, c\xF3digo","aui.close":"Cerrar","aui.confirm":"Confirmar","aui.cancel":"Cancelar","aui.nothingHere":"Todav\xEDa no hay nada aqu\xED","aui.loading":"Cargando","aui.noValue":"sin valor","aui.trend.empty":"Todav\xEDa no hay valores","aui.trend.current":"Actual","aui.trend.previous":"Anterior","aui.change.up":"subi\xF3 {amount}","aui.change.down":"baj\xF3 {amount}","aui.change.same":"sin cambios","aui.choose":"Elige\u2026","aui.breadcrumb":"Ruta","aui.showMoreCrumbs":{one:"Mostrar {count} nivel m\xE1s",other:"Mostrar {count} niveles m\xE1s"},"aui.moreCrumbs":"M\xE1s niveles","aui.notifications":"Notificaciones","aui.dismiss":"Descartar: {title}","aui.increase":"Aumentar","aui.decrease":"Disminuir","aui.otp.error":"Ese c\xF3digo no funcion\xF3. Int\xE9ntalo de nuevo.","aui.otp.errorShort":"Ese c\xF3digo no funcion\xF3","aui.otp.verified":"Verificado","aui.otp.label":"C\xF3digo de verificaci\xF3n","aui.otp.verifying":"Verificando el c\xF3digo","aui.otp.canResend":"Ya puedes reenviar el c\xF3digo","aui.otp.newCode":"Un c\xF3digo nuevo est\xE1 en camino","aui.otp.digits":{one:"{count} d\xEDgito",other:"{count} d\xEDgitos"},"aui.otp.characters":{one:"{count} car\xE1cter",other:"{count} caracteres"},"aui.otp.didntGet":"\xBFNo recibiste el c\xF3digo?","aui.otp.resendIn":"Reenviar en","aui.otp.resend":"Reenviar c\xF3digo","aui.keypad.label":"Teclado num\xE9rico","aui.keypad.delete":"Borrar","aui.keypad.typed":"{count} de {total} d\xEDgitos","aui.gettingStarted":"Primeros pasos","aui.progressDone":"{count} de {total} completados","aui.price.plans":"Planes","aui.price.period":"Facturaci\xF3n","aui.price.month":"Mensual","aui.price.year":"Anual","aui.price.perMonth":"/mes","aui.price.perMonthLong":"al mes","aui.price.save":"Ahorra {percent}","aui.price.saves":"ahorras {amount}","aui.price.billedMonth":"Facturaci\xF3n mensual","aui.price.billedYear":"Facturaci\xF3n anual","aui.price.seats":"Personas","aui.price.seatsCount":{one:"{count} persona",other:"{count} personas"},"aui.price.choose":"Elegir {plan}","aui.price.go":"Ver el plan {plan}","aui.price.welcome":"Te damos la bienvenida al plan {plan}","aui.price.back":"Ver los planes","aui.arc.off":"Apagado","aui.cal.label":"Calendario","aui.cal.view":"Ver por","aui.cal.week":"Semana","aui.cal.month":"Mes","aui.cal.prevWeek":"Semana anterior","aui.cal.nextWeek":"Semana siguiente","aui.cal.prevMonth":"Mes anterior","aui.cal.nextMonth":"Mes siguiente","aui.cal.add":"A\xF1adir a este d\xEDa","aui.cal.empty":"Nada previsto","aui.cal.events":{one:"{count} evento",other:"{count} eventos"},"aui.cal.more":"{count} m\xE1s","aui.file.title":"Subir archivos","aui.file.help":"Arrastra o elige en tu dispositivo","aui.file.count":{one:"{count} archivo \xB7 a\xF1ade m\xE1s cuando quieras",other:"{count} archivos \xB7 a\xF1ade m\xE1s cuando quieras"},"aui.file.drop":"Suelta archivos aqu\xED","aui.file.orPick":"o elige en tu dispositivo","aui.file.pick":"Elegir archivos","aui.file.release":"Suelta para subir","aui.file.upTo":"hasta {size}","aui.file.images":"im\xE1genes","aui.file.videos":"v\xEDdeos","aui.file.audio":"audio","aui.file.badType":"{name} no se admite aqu\xED. Env\xEDa {types}.","aui.file.tooBig":"{name} es demasiado grande. El l\xEDmite es {size}.","aui.file.onlyOne":"Aqu\xED solo cabe un archivo. Elige uno cada vez.","aui.file.rejected":{one:"{count} archivo qued\xF3 fuera. Revisa el tipo y el tama\xF1o.",other:"{count} archivos quedaron fuera. Revisa el tipo y el tama\xF1o."},"aui.file.waiting":"En cola","aui.file.uploading":"Subiendo","aui.file.sent":"{sent} de {total}","aui.file.left":{one:"falta {time}",other:"faltan {time}"},"aui.file.done":"Subido","aui.file.failed":"No se subi\xF3","aui.file.cancel":"Cancelar: {name}","aui.file.remove":"Quitar: {name}","aui.file.retry":"Reintentar: {name}","aui.file.finish":"Listo","aui.file.allDone":"Todo subido","aui.step":"Paso {step} de {total}","aui.perm.label":"Permisos","aui.perm.allowed":"Permitido","aui.perm.notAllowed":"No permitido","aui.perm.waiting":"Esperando\u2026","aui.perm.skip":"Omitir","aui.perm.next":"Continuar","aui.perm.finish":"Finalizar","aui.perm.done":"Completado","aui.perm.allSet":"Todo listo","aui.tag.add":"A\xF1adir\u2026","aui.tag.addMore":"A\xF1adir m\xE1s\u2026","aui.tag.upTo":"Hasta {max} a la vez.","aui.tag.added":"A\xF1adido: {tag}","aui.tag.addedMany":"{count} a\xF1adidos","aui.tag.removed":"Quitado: {tag}","aui.tag.remove":"Quitar: {tag}","aui.lessRoom":"Menos espacio","aui.moreRoom":"M\xE1s espacio","aui.empty":"Vac\xEDo","aui.avatar.more":"{count} m\xE1s","aui.avatar.online":"en l\xEDnea","aui.avatar.away":"ausente","aui.avatar.busy":"ocupado"},fr:{"aui.optional":"Facultatif","aui.clear":"Effacer","aui.showPassword":"Afficher le mot de passe","aui.hidePassword":"Masquer le mot de passe","aui.copy":"Copier","aui.copied":"Copi\xE9","aui.copyCode":"Copier le code","aui.code":"Code","aui.codeRegion":"{label}, code","aui.close":"Fermer","aui.confirm":"Confirmer","aui.cancel":"Annuler","aui.nothingHere":"Rien ici pour l'instant","aui.loading":"Chargement","aui.noValue":"aucune valeur","aui.trend.empty":"Aucune valeur pour l'instant","aui.trend.current":"Actuel","aui.trend.previous":"Pr\xE9c\xE9dent","aui.change.up":"en hausse de {amount}","aui.change.down":"en baisse de {amount}","aui.change.same":"aucun changement","aui.choose":"Choisir\u2026","aui.breadcrumb":"Fil d'Ariane","aui.showMoreCrumbs":{one:"Afficher {count} niveau de plus",other:"Afficher {count} niveaux de plus"},"aui.moreCrumbs":"Autres niveaux","aui.notifications":"Notifications","aui.dismiss":"Ignorer\xA0: {title}","aui.increase":"Augmenter","aui.decrease":"Diminuer","aui.otp.error":"Ce code n'a pas fonctionn\xE9. R\xE9essayez.","aui.otp.errorShort":"Ce code n'a pas fonctionn\xE9","aui.otp.verified":"V\xE9rifi\xE9","aui.otp.label":"Code de v\xE9rification","aui.otp.verifying":"V\xE9rification du code","aui.otp.canResend":"Vous pouvez renvoyer le code","aui.otp.newCode":"Un nouveau code est en route","aui.otp.digits":{one:"{count} chiffre",other:"{count} chiffres"},"aui.otp.characters":{one:"{count} caract\xE8re",other:"{count} caract\xE8res"},"aui.otp.didntGet":"Vous n'avez pas re\xE7u le code\xA0?","aui.otp.resendIn":"Renvoyer dans","aui.otp.resend":"Renvoyer le code","aui.keypad.label":"Pav\xE9 num\xE9rique","aui.keypad.delete":"Effacer","aui.keypad.typed":"{count} chiffres sur {total}","aui.gettingStarted":"Premiers pas","aui.progressDone":"{count} sur {total} termin\xE9s","aui.price.plans":"Forfaits","aui.price.period":"Facturation","aui.price.month":"Mensuel","aui.price.year":"Annuel","aui.price.perMonth":"/mois","aui.price.perMonthLong":"par mois","aui.price.save":"\xC9conomisez {percent}","aui.price.saves":"{amount} d'\xE9conomie","aui.price.billedMonth":"Facturation mensuelle","aui.price.billedYear":"Facturation annuelle","aui.price.seats":"Personnes","aui.price.seatsCount":{one:"{count} personne",other:"{count} personnes"},"aui.price.choose":"Choisir {plan}","aui.price.go":"Voir le forfait {plan}","aui.price.welcome":"Bienvenue dans le forfait {plan}","aui.price.back":"Voir les forfaits","aui.arc.off":"\xC9teint","aui.cal.label":"Calendrier","aui.cal.view":"Afficher par","aui.cal.week":"Semaine","aui.cal.month":"Mois","aui.cal.prevWeek":"Semaine pr\xE9c\xE9dente","aui.cal.nextWeek":"Semaine suivante","aui.cal.prevMonth":"Mois pr\xE9c\xE9dent","aui.cal.nextMonth":"Mois suivant","aui.cal.add":"Ajouter \xE0 ce jour","aui.cal.empty":"Rien de pr\xE9vu","aui.cal.events":{one:"{count} \xE9v\xE9nement",other:"{count} \xE9v\xE9nements"},"aui.cal.more":"{count} de plus","aui.file.title":"Envoyer des fichiers","aui.file.help":"Glissez ou choisissez sur votre appareil","aui.file.count":{one:"{count} fichier \xB7 ajoutez-en quand vous voulez",other:"{count} fichiers \xB7 ajoutez-en quand vous voulez"},"aui.file.drop":"D\xE9posez vos fichiers ici","aui.file.orPick":"ou choisissez sur votre appareil","aui.file.pick":"Choisir des fichiers","aui.file.release":"Rel\xE2chez pour envoyer","aui.file.upTo":"jusqu'\xE0 {size}","aui.file.images":"images","aui.file.videos":"vid\xE9os","aui.file.audio":"audio","aui.file.badType":"{name} n'est pas accept\xE9 ici. Envoyez {types}.","aui.file.tooBig":"{name} est trop lourd. La limite est de {size}.","aui.file.onlyOne":"Un seul fichier tient ici. Choisissez-en un \xE0 la fois.","aui.file.rejected":{one:"{count} fichier a \xE9t\xE9 \xE9cart\xE9. V\xE9rifiez son type et sa taille.",other:"{count} fichiers ont \xE9t\xE9 \xE9cart\xE9s. V\xE9rifiez leur type et leur taille."},"aui.file.waiting":"En attente","aui.file.uploading":"Envoi en cours","aui.file.sent":"{sent} sur {total}","aui.file.left":{one:"reste {time}",other:"restent {time}"},"aui.file.done":"Envoy\xE9","aui.file.failed":"Non envoy\xE9","aui.file.cancel":"Annuler : {name}","aui.file.remove":"Retirer : {name}","aui.file.retry":"R\xE9essayer : {name}","aui.file.finish":"Terminer","aui.file.allDone":"Tout est envoy\xE9","aui.step":"\xC9tape {step} sur {total}","aui.perm.label":"Autorisations","aui.perm.allowed":"Autoris\xE9","aui.perm.notAllowed":"Non autoris\xE9","aui.perm.waiting":"En attente\u2026","aui.perm.skip":"Passer","aui.perm.next":"Continuer","aui.perm.finish":"Terminer","aui.perm.done":"Termin\xE9","aui.perm.allSet":"Tout est pr\xEAt","aui.tag.add":"Ajouter\u2026","aui.tag.addMore":"Ajouter encore\u2026","aui.tag.upTo":"{max} \xE0 la fois au maximum.","aui.tag.added":"Ajout\xE9\xA0: {tag}","aui.tag.addedMany":"{count} ajout\xE9s","aui.tag.removed":"Retir\xE9\xA0: {tag}","aui.tag.remove":"Retirer\xA0: {tag}","aui.lessRoom":"Moins de place","aui.moreRoom":"Plus de place","aui.empty":"Vide","aui.avatar.more":"{count} de plus","aui.avatar.online":"en ligne","aui.avatar.away":"absent","aui.avatar.busy":"occup\xE9"},de:{"aui.optional":"Optional","aui.clear":"L\xF6schen","aui.showPassword":"Passwort anzeigen","aui.hidePassword":"Passwort verbergen","aui.copy":"Kopieren","aui.copied":"Kopiert","aui.copyCode":"Code kopieren","aui.code":"Code","aui.codeRegion":"{label}, Code","aui.close":"Schlie\xDFen","aui.confirm":"Best\xE4tigen","aui.cancel":"Abbrechen","aui.nothingHere":"Hier ist noch nichts","aui.loading":"Wird geladen","aui.noValue":"kein Wert","aui.trend.empty":"Noch keine Werte","aui.trend.current":"Aktuell","aui.trend.previous":"Vorher","aui.change.up":"um {amount} gestiegen","aui.change.down":"um {amount} gesunken","aui.change.same":"unver\xE4ndert","aui.choose":"Ausw\xE4hlen\u2026","aui.breadcrumb":"Pfad","aui.showMoreCrumbs":{one:"{count} weitere Ebene anzeigen",other:"{count} weitere Ebenen anzeigen"},"aui.moreCrumbs":"Weitere Ebenen","aui.notifications":"Mitteilungen","aui.dismiss":"Schlie\xDFen: {title}","aui.increase":"Erh\xF6hen","aui.decrease":"Verringern","aui.otp.error":"Dieser Code hat nicht funktioniert. Versuch es noch einmal.","aui.otp.errorShort":"Dieser Code hat nicht funktioniert","aui.otp.verified":"Best\xE4tigt","aui.otp.label":"Best\xE4tigungscode","aui.otp.verifying":"Code wird gepr\xFCft","aui.otp.canResend":"Du kannst den Code jetzt erneut senden","aui.otp.newCode":"Ein neuer Code ist unterwegs","aui.otp.digits":{one:"{count} Ziffer",other:"{count} Ziffern"},"aui.otp.characters":{one:"{count} Zeichen",other:"{count} Zeichen"},"aui.otp.didntGet":"Keinen Code erhalten?","aui.otp.resendIn":"Erneut senden in","aui.otp.resend":"Code erneut senden","aui.keypad.label":"Ziffernblock","aui.keypad.delete":"L\xF6schen","aui.keypad.typed":"{count} von {total} Ziffern","aui.gettingStarted":"Erste Schritte","aui.progressDone":"{count} von {total} erledigt","aui.price.plans":"Tarife","aui.price.period":"Abrechnung","aui.price.month":"Monatlich","aui.price.year":"J\xE4hrlich","aui.price.perMonth":"/Monat","aui.price.perMonthLong":"pro Monat","aui.price.save":"{percent} sparen","aui.price.saves":"{amount} gespart","aui.price.billedMonth":"Monatliche Abrechnung","aui.price.billedYear":"J\xE4hrliche Abrechnung","aui.price.seats":"Personen","aui.price.seatsCount":{one:"{count} Person",other:"{count} Personen"},"aui.price.choose":"{plan} w\xE4hlen","aui.price.go":"Tarif {plan} ansehen","aui.price.welcome":"Willkommen im Tarif {plan}","aui.price.back":"Tarife ansehen","aui.arc.off":"Aus","aui.cal.label":"Kalender","aui.cal.view":"Ansicht","aui.cal.week":"Woche","aui.cal.month":"Monat","aui.cal.prevWeek":"Vorherige Woche","aui.cal.nextWeek":"N\xE4chste Woche","aui.cal.prevMonth":"Vorheriger Monat","aui.cal.nextMonth":"N\xE4chster Monat","aui.cal.add":"An diesem Tag hinzuf\xFCgen","aui.cal.empty":"Nichts geplant","aui.cal.events":{one:"{count} Termin",other:"{count} Termine"},"aui.cal.more":{one:"{count} weiterer",other:"{count} weitere"},"aui.file.title":"Dateien hochladen","aui.file.help":"Hierher ziehen oder auf dem Ger\xE4t ausw\xE4hlen","aui.file.count":{one:"{count} Datei \xB7 jederzeit weitere hinzuf\xFCgen",other:"{count} Dateien \xB7 jederzeit weitere hinzuf\xFCgen"},"aui.file.drop":"Dateien hier ablegen","aui.file.orPick":"oder auf dem Ger\xE4t ausw\xE4hlen","aui.file.pick":"Dateien ausw\xE4hlen","aui.file.release":"Zum Hochladen loslassen","aui.file.upTo":"bis {size}","aui.file.images":"Bilder","aui.file.videos":"Videos","aui.file.audio":"Audio","aui.file.badType":"{name} passt hier nicht. Erlaubt: {types}.","aui.file.tooBig":"{name} ist zu gro\xDF. Die Grenze liegt bei {size}.","aui.file.onlyOne":"Hier passt nur eine Datei. W\xE4hle eine nach der anderen.","aui.file.rejected":{one:"{count} Datei wurde ausgelassen. Pr\xFCfe Typ und Gr\xF6\xDFe.",other:"{count} Dateien wurden ausgelassen. Pr\xFCfe Typ und Gr\xF6\xDFe."},"aui.file.waiting":"Wartet","aui.file.uploading":"Wird hochgeladen","aui.file.sent":"{sent} von {total}","aui.file.left":"noch {time}","aui.file.done":"Hochgeladen","aui.file.failed":"Nicht hochgeladen","aui.file.cancel":"Abbrechen: {name}","aui.file.remove":"Entfernen: {name}","aui.file.retry":"Erneut versuchen: {name}","aui.file.finish":"Fertig","aui.file.allDone":"Alles hochgeladen","aui.step":"Schritt {step} von {total}","aui.perm.label":"Berechtigungen","aui.perm.allowed":"Erlaubt","aui.perm.notAllowed":"Nicht erlaubt","aui.perm.waiting":"Warten\u2026","aui.perm.skip":"\xDCberspringen","aui.perm.next":"Weiter","aui.perm.finish":"Fertigstellen","aui.perm.done":"Abgeschlossen","aui.perm.allSet":"Alles bereit","aui.tag.add":"Hinzuf\xFCgen\u2026","aui.tag.addMore":"Weitere hinzuf\xFCgen\u2026","aui.tag.upTo":"H\xF6chstens {max} auf einmal.","aui.tag.added":"Hinzugef\xFCgt: {tag}","aui.tag.addedMany":"{count} hinzugef\xFCgt","aui.tag.removed":"Entfernt: {tag}","aui.tag.remove":"Entfernen: {tag}","aui.lessRoom":"Weniger Platz","aui.moreRoom":"Mehr Platz","aui.empty":"Leer","aui.avatar.more":"{count} weitere","aui.avatar.online":"online","aui.avatar.away":"abwesend","aui.avatar.busy":"besch\xE4ftigt"},it:{"aui.optional":"Facoltativo","aui.clear":"Cancella","aui.showPassword":"Mostra password","aui.hidePassword":"Nascondi password","aui.copy":"Copia","aui.copied":"Copiato","aui.copyCode":"Copia codice","aui.code":"Codice","aui.codeRegion":"{label}, codice","aui.close":"Chiudi","aui.confirm":"Conferma","aui.cancel":"Annulla","aui.nothingHere":"Qui non c'\xE8 ancora niente","aui.loading":"Caricamento","aui.noValue":"nessun valore","aui.trend.empty":"Non ci sono ancora valori","aui.trend.current":"Attuale","aui.trend.previous":"Precedente","aui.change.up":"in aumento di {amount}","aui.change.down":"in calo di {amount}","aui.change.same":"invariato","aui.choose":"Scegli\u2026","aui.breadcrumb":"Percorso","aui.showMoreCrumbs":{one:"Mostra {count} altro livello",other:"Mostra altri {count} livelli"},"aui.moreCrumbs":"Altri livelli","aui.notifications":"Notifiche","aui.dismiss":"Ignora: {title}","aui.increase":"Aumenta","aui.decrease":"Diminuisci","aui.otp.error":"Il codice non ha funzionato. Riprova.","aui.otp.errorShort":"Il codice non ha funzionato","aui.otp.verified":"Verificato","aui.otp.label":"Codice di verifica","aui.otp.verifying":"Verifica del codice in corso","aui.otp.canResend":"Ora puoi inviare di nuovo il codice","aui.otp.newCode":"Un nuovo codice \xE8 in arrivo","aui.otp.digits":{one:"{count} cifra",other:"{count} cifre"},"aui.otp.characters":{one:"{count} carattere",other:"{count} caratteri"},"aui.otp.didntGet":"Non hai ricevuto il codice?","aui.otp.resendIn":"Invia di nuovo tra","aui.otp.resend":"Invia di nuovo il codice","aui.keypad.label":"Tastierino numerico","aui.keypad.delete":"Cancella","aui.keypad.typed":"{count} cifre su {total}","aui.gettingStarted":"Primi passi","aui.progressDone":"{count} di {total} completati","aui.price.plans":"Piani","aui.price.period":"Fatturazione","aui.price.month":"Mensile","aui.price.year":"Annuale","aui.price.perMonth":"/mese","aui.price.perMonthLong":"al mese","aui.price.save":"Risparmia {percent}","aui.price.saves":"risparmi {amount}","aui.price.billedMonth":"Fatturazione mensile","aui.price.billedYear":"Fatturazione annuale","aui.price.seats":"Persone","aui.price.seatsCount":{one:"{count} persona",other:"{count} persone"},"aui.price.choose":"Scegli {plan}","aui.price.go":"Vedi il piano {plan}","aui.price.welcome":"Ti diamo il benvenuto nel piano {plan}","aui.price.back":"Vedi i piani","aui.arc.off":"Spento","aui.cal.label":"Calendario","aui.cal.view":"Vedi per","aui.cal.week":"Settimana","aui.cal.month":"Mese","aui.cal.prevWeek":"Settimana precedente","aui.cal.nextWeek":"Settimana successiva","aui.cal.prevMonth":"Mese precedente","aui.cal.nextMonth":"Mese successivo","aui.cal.add":"Aggiungi a questo giorno","aui.cal.empty":"Niente in programma","aui.cal.events":{one:"{count} evento",other:"{count} eventi"},"aui.cal.more":{one:"un altro",other:"altri {count}"},"aui.file.title":"Carica file","aui.file.help":"Trascina o scegli dal dispositivo","aui.file.count":{one:"{count} file \xB7 aggiungine altri quando vuoi",other:"{count} file \xB7 aggiungine altri quando vuoi"},"aui.file.drop":"Rilascia i file qui","aui.file.orPick":"o scegli dal dispositivo","aui.file.pick":"Scegli i file","aui.file.release":"Rilascia per caricare","aui.file.upTo":"fino a {size}","aui.file.images":"immagini","aui.file.videos":"video","aui.file.audio":"audio","aui.file.badType":"{name} non va bene qui. Invia {types}.","aui.file.tooBig":"{name} \xE8 troppo grande. Il limite \xE8 {size}.","aui.file.onlyOne":"Qui ci sta un solo file. Scegline uno alla volta.","aui.file.rejected":{one:"{count} file \xE8 rimasto fuori. Controlla tipo e dimensione.",other:"{count} file sono rimasti fuori. Controlla tipo e dimensione."},"aui.file.waiting":"In coda","aui.file.uploading":"Caricamento","aui.file.sent":"{sent} di {total}","aui.file.left":{one:"manca {time}",other:"mancano {time}"},"aui.file.done":"Caricato","aui.file.failed":"Non caricato","aui.file.cancel":"Annulla: {name}","aui.file.remove":"Rimuovi: {name}","aui.file.retry":"Riprova: {name}","aui.file.finish":"Fine","aui.file.allDone":"Tutto caricato","aui.step":"Passaggio {step} di {total}","aui.perm.label":"Autorizzazioni","aui.perm.allowed":"Consentito","aui.perm.notAllowed":"Non consentito","aui.perm.waiting":"In attesa\u2026","aui.perm.skip":"Salta","aui.perm.next":"Continua","aui.perm.finish":"Fine","aui.perm.done":"Completato","aui.perm.allSet":"Tutto pronto","aui.tag.add":"Aggiungi\u2026","aui.tag.addMore":"Aggiungi altri\u2026","aui.tag.upTo":"Al massimo {max} alla volta.","aui.tag.added":"Aggiunto: {tag}","aui.tag.addedMany":"{count} aggiunti","aui.tag.removed":"Rimosso: {tag}","aui.tag.remove":"Rimuovi: {tag}","aui.lessRoom":"Meno spazio","aui.moreRoom":"Pi\xF9 spazio","aui.empty":"Vuoto","aui.avatar.more":"altri {count}","aui.avatar.online":"online","aui.avatar.away":"assente","aui.avatar.busy":"occupato"}},mi={"pt-BR":{Space:"Espa\xE7o",Command:"Command",Control:"Control",Option:"Option",Return:"Return",Escape:"Escape",Delete:"Delete","Forward delete":"Delete para a frente","Up arrow":"Seta para cima","Down arrow":"Seta para baixo","Left arrow":"Seta para a esquerda","Right arrow":"Seta para a direita","Page up":"Page up","Page down":"Page down"},es:{Shift:"May\xFAs",Enter:"Intro",Space:"Espacio",Backspace:"Retroceso",Del:"Supr",Home:"Inicio",End:"Fin",PgUp:"Re P\xE1g",PgDn:"Av P\xE1g",Command:"Comando",Control:"Control",Option:"Opci\xF3n",Return:"Retorno",Escape:"Escape",Delete:"Suprimir","Forward delete":"Suprimir hacia delante","Up arrow":"Flecha arriba","Down arrow":"Flecha abajo","Left arrow":"Flecha izquierda","Right arrow":"Flecha derecha","Page up":"Retroceder p\xE1gina","Page down":"Avanzar p\xE1gina"},fr:{Shift:"Maj",Enter:"Entr\xE9e",Esc:"\xC9chap",Space:"Espace",Backspace:"Retour arri\xE8re",Del:"Suppr",Home:"D\xE9but",End:"Fin",PgUp:"Pg pr\xE9c",PgDn:"Pg suiv",Command:"Commande",Control:"Contr\xF4le",Option:"Option",Return:"Retour",Escape:"\xC9chappement",Delete:"Supprimer","Forward delete":"Supprimer vers l'avant","Up arrow":"Fl\xE8che vers le haut","Down arrow":"Fl\xE8che vers le bas","Left arrow":"Fl\xE8che vers la gauche","Right arrow":"Fl\xE8che vers la droite","Page up":"Page pr\xE9c\xE9dente","Page down":"Page suivante"},de:{Ctrl:"Strg",Shift:"Umschalt",Space:"Leertaste",Backspace:"R\xFCcktaste",Del:"Entf",Home:"Pos1",End:"Ende",PgUp:"Bild\u2191",PgDn:"Bild\u2193",Command:"Befehl",Control:"Steuerung",Option:"Wahl",Return:"Zeilenschalter",Escape:"Escape",Delete:"L\xF6schen","Forward delete":"Entfernen","Up arrow":"Pfeil nach oben","Down arrow":"Pfeil nach unten","Left arrow":"Pfeil nach links","Right arrow":"Pfeil nach rechts","Page up":"Bild auf","Page down":"Bild ab"},it:{Shift:"Maiusc",Enter:"Invio",Space:"Spazio",Del:"Canc",Home:"Inizio",End:"Fine",PgUp:"Pag\u2191",PgDn:"Pag\u2193",Command:"Comando",Control:"Controllo",Option:"Opzione",Return:"Invio",Escape:"Esc",Delete:"Elimina","Forward delete":"Canc","Up arrow":"Freccia su","Down arrow":"Freccia gi\xF9","Left arrow":"Freccia sinistra","Right arrow":"Freccia destra","Page up":"Pagina su","Page down":"Pagina gi\xF9"}},ls=new Set(["ar","he","fa","ur"]),gi="en",Xt=null,qa=new Set,hi=typeof document>"u",Ln=null,An=()=>Ln??(Ln=(0,ga.createContext)(null));function aa(e){if(!e)return null;let t=String(e).replace("_","-").toLowerCase(),a=Object.keys(ma);return a.find(i=>i.toLowerCase()===t)??a.find(i=>i.toLowerCase().split("-")[0]===t.split("-")[0])??null}function Oe(){if(hi){let a=null;try{a=(0,ga.useContext)(An())}catch{}return a??Xt??gi}if(Xt)return Xt;let e=document.documentElement.lang,t=typeof navigator<"u"?navigator.language:"";return aa(e)??aa(t)??gi}function vi(e){let t=aa(e);return!t||t===Xt?Oe():(Xt=t,qa.forEach(a=>a()),Xt)}function xi(){return Object.keys(ma)}function _i(e,t,a){ma[e]={...ma[e]??{},...t},a&&(mi[e]={...mi[e]??{},...a}),qa.forEach(i=>i())}function yt(e=Oe()){return ls.has(String(e).toLowerCase().split("-")[0])}function I(e,t){let a=Oe(),i=ma[a]?.[e]??ma[gi][e];if(i==null)return e;if(typeof i=="object"){let n="other";try{n=new Intl.PluralRules(a).select(Number(t?.count))}catch{}i=i[n]??i.other??""}return t?i.replace(/\{(\w+)\}/g,(n,o)=>{let r=t[o];return r==null?n:o==="count"&&typeof r=="number"?$e(r):String(r)}):i}function yi(e){return mi[Oe()]?.[e]??e}function $e(e,t){try{return new Intl.NumberFormat(Oe(),t).format(e)}catch{return String(e)}}var ds=e=>(qa.add(e),()=>qa.delete(e));function Ee(){return(0,ga.useSyncExternalStore)(ds,Oe,Oe)}function wi({locale:e,children:t,...a}){let i=aa(e);!hi&&i&&i!==Xt&&(Xt=i);let n=Ee(),o=hi&&i?i:n,r=An().Provider;return(0,bi.jsx)(r,{value:o,children:(0,bi.jsx)("div",{lang:o,dir:yt(o)?"rtl":"ltr",style:{display:"contents"},...a,children:t},o)})}var Vt=V(de(),1),We=V(te(),1);function In({name:e,src:t,size:a=32,shape:i,status:n,kind:o="person",seed:r,color:s,working:l,className:d,style:c,...f}){let[p,v]=(0,Vt.useState)(null),[S,N]=(0,Vt.useState)(null),_=o==="agent",w=Dn.includes(a)?a:32,R=i==="circle"||i==="square"?i:_?"square":"circle",F=(r??e??"").trim(),k=!!t&&p!==t,D=k&&S===t,O=e?.trim(),h=f["aria-label"]??(O?n&&Rn[n]?`${O}, ${I("aui.avatar."+n)}`:O:void 0);return(0,We.jsxs)(We.Fragment,{children:[(0,We.jsx)("style",{href:"ui-avatar-clean",precedence:"default",children:Hn}),(0,We.jsxs)("span",{className:["ui-avtc",d].filter(Boolean).join(" "),"data-size":w,"data-shape":R,"data-kind":_?"agent":"person","data-hue":_||!F?void 0:fs(F),"data-ready":D?"":void 0,"data-working":_&&l?"":void 0,role:h?"img":void 0,"aria-label":h,"aria-hidden":h?void 0:!0,style:_&&s?{"--ui-avtc-mark":s,...c}:c,...f,children:[(0,We.jsxs)("span",{className:"ui-avtc__face",children:[_?(0,We.jsx)(_s,{cells:xs(F||"agent")}):(0,We.jsx)(bs,{name:e??""}),k&&(0,We.jsx)("img",{className:"ui-avtc__img",src:t,alt:"",loading:"lazy",decoding:"async",draggable:!1,onLoad:()=>N(t),onError:()=>v(t),ref:E=>{E?.complete&&E.naturalWidth>0&&N(t)}})]}),n&&Rn[n]&&(0,We.jsx)("span",{className:"ui-avtc__status","data-status":n,"aria-hidden":"true"})]})]})}function ps({max:e=4,size:t=32,total:a,className:i,children:n,...o}){let r=Vt.Children.toArray(n).filter(Vt.isValidElement),s=Dn.includes(t)?t:32,l=Math.max(1,Math.floor(Number.isFinite(e)?e:4)),d=Math.max(r.length,Math.floor(Number.isFinite(a)?a:0)),c=r.slice(0,l),f=d-c.length,p=c[c.length-1]?.props.shape??(c[c.length-1]?.props.kind==="agent"?"square":"circle");return(0,We.jsxs)(We.Fragment,{children:[(0,We.jsx)("style",{href:"ui-avatar-clean",precedence:"default",children:Hn}),(0,We.jsxs)("div",{role:"group",className:["ui-avtc__group",i].filter(Boolean).join(" "),"data-size":s,...o,children:[c.map(v=>v.type===In||typeof v.type=="object"?(0,Vt.cloneElement)(v,{size:s}):v),f>0&&(0,We.jsx)("span",{className:"ui-avtc__more","data-shape":p,role:"img","aria-label":I("aui.avatar.more",{count:f}),children:f>99?"99+":`+${f}`})]})]})}var Dn=[20,24,32,40],Rn={online:"online",away:"away",busy:"busy"},fs=e=>{let t=7;for(let a of e)t=t*31+a.codePointAt(0)>>>0;return String(t%8)},$a,zn=e=>{if($a===void 0){let t=Intl.Segmenter;$a=t?new t(void 0,{granularity:"grapheme"}):null}return $a?Array.from($a.segment(e),t=>t.segment):Array.from(e)},Pn=/[\p{L}\p{N}]/u,ms=/\p{Extended_Pictographic}|\p{Regional_Indicator}/u,gs=/^(jr|sr|ii|iii|iv|vi|phd|md|esq)\.?$/i;function hs(e){let t=e.trim().split(/\s+/).filter(Boolean);if(!t.length)return"";let a=zn(t[0])[0];if(a&&ms.test(a)&&!Pn.test(a))return a;let i=t.filter((o,r,s)=>!(r>0&&r===s.length-1&&gs.test(o))).map(o=>zn(o).find(r=>Pn.test(r))).filter(o=>!!o);return i.length?(i.length>1?i[0]+i[i.length-1]:i[0]).toLocaleUpperCase():a??""}function bs({name:e}){let t=hs(e);return(0,We.jsx)("span",{className:"ui-avtc__initials",dir:"auto","aria-hidden":"true",children:t||(0,We.jsxs)("svg",{className:"ui-avtc__anon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round",children:[(0,We.jsx)("path",{d:"M20 21C19.713 17.269 16.729 14.315 12.995 14.066L12 14C11.645 14.01 11.313 14.023 11.001 14.038C7.3 14.219 4.284 17.306 4 21"}),(0,We.jsx)("circle",{cx:"12",cy:"7",r:"4"})]})})}var vs=[0,120,240,120,240,360,240,360,480],xs=e=>{let t=0;for(let a of e)t=t*31+a.charCodeAt(0)>>>0;for(let a=0;a<64;a++){let i=t>>a%26&63,n=[0,1,2].flatMap(o=>{let r=i>>o*2&1,s=i>>o*2+1&1;return[r,s,r]});if(n.filter(Boolean).length>=5)return n;t=t*1103515245+12345>>>0}return[1,0,1,0,1,0,1,0,1]};function _s({cells:e}){return(0,We.jsx)("span",{className:"ui-avtc__mark","aria-hidden":"true",children:e.map((t,a)=>(0,We.jsx)("i",{"data-on":t?"":void 0,style:{animationDelay:`${vs[a]}ms`}},a))})}var Hn=`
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
`;var Bn=V(de(),1),ht=V(te(),1);function ha({tone:e="neutral",size:t="sm",dot:a,live:i,icon:n,count:o,max:r=99,className:s,children:l,...d}){let c=ys.includes(e)?e:"neutral",f=t==="md"?"md":"sm",p=typeof o=="number"&&Number.isFinite(o),v=p?null:i||a?"dot":n!=null&&n!==!1?"icon":null;return!p&&!v&&(l==null||l===!1||l==="")?null:(0,ht.jsxs)(ht.Fragment,{children:[(0,ht.jsx)("style",{href:"ui-badge-clean",precedence:"default",children:Es}),(0,ht.jsxs)("span",{className:["ui-bdgc",s].filter(Boolean).join(" "),"data-tone":c,"data-size":f,"data-count":p?"":void 0,"data-lead":v??void 0,...d,children:[v==="dot"&&(0,ht.jsx)("span",{className:"ui-bdgc__dot","data-live":i?"":void 0,"aria-hidden":"true"}),v==="icon"&&(0,ht.jsx)("span",{className:"ui-bdgc__icon","aria-hidden":"true",children:(0,ht.jsx)(Ms,{icon:n})}),p?ws(o,r):(0,ht.jsx)("span",{className:"ui-bdgc__label",children:l})]})]})}var ys=["neutral","info","success","warning","danger","purple"],ws=(e,t)=>{let a=Math.max(0,Math.floor(e)),i=Math.max(0,Math.floor(Number.isFinite(t)?t:99)),n=o=>new Intl.NumberFormat().format(o);return a>i?`${n(i)}+`:n(a)},ks=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function Ms({icon:e}){return ks(e)?(0,ht.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],n)=>(0,Bn.createElement)(t,{...i,key:String(a??n),..."strokeWidth"in i?{strokeWidth:Ns}:null}))}):(0,ht.jsx)(ht.Fragment,{children:e})}var Ns=2,Es=`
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
`;var Ze=V(de(),1),pe=V(te(),1);function Cs({items:e,separator:t="slash",maxItems:a=4,className:i,"aria-label":n=I("aui.breadcrumb"),ref:o,...r}){let s=(0,Ze.useRef)(null),l=e.length,d=l>Math.max(2,a)?l-Math.max(2,a):0,[c,f]=(0,Ze.useState)(0),[,p]=(0,Ze.useState)(0),v=e.map(k=>k.label).join("\0")+`|${a}`,[S,N]=(0,Ze.useState)(v);S!==v&&(N(v),f(0));let _=Math.min(Math.max(0,l-2),d+c),w=e.slice(1,1+_);if((0,Ze.useLayoutEffect)(()=>{let k=s.current;!k||_>=l-2||Ss(k)>k.clientWidth+1&&f(D=>D+1)}),(0,Ze.useEffect)(()=>{let k=s.current;if(!k||typeof ResizeObserver>"u")return;let D=k.clientWidth,O=new ResizeObserver(()=>{Math.abs(k.clientWidth-D)<1||(D=k.clientWidth,f(0),p(D))});return O.observe(k),()=>O.disconnect()},[l===0]),l===0)return null;let R=k=>(0,pe.jsx)("li",{className:"ui-bcrc__sep",role:"presentation","aria-hidden":"true",children:t==="slash"?"/":t==="chevron"?(0,pe.jsx)(Ps,{}):t},k),F=[];return e.forEach((k,D)=>{if(D>0&&D<=_){D===1&&(F.push(R("s-more")),F.push((0,pe.jsx)("li",{className:"ui-bcrc__item",children:(0,pe.jsx)(As,{items:w})},"more")));return}D>0&&F.push(R(`s-${D}`));let O=D===l-1;F.push((0,pe.jsx)("li",{className:"ui-bcrc__item","data-current":O||void 0,children:(0,pe.jsx)(Ts,{item:k,current:O})},`${D}-${k.label}`))}),(0,pe.jsxs)("nav",{...r,ref:o,"aria-label":n,className:["ui-bcrc",i].filter(Boolean).join(" "),"data-tight":_>=l-2&&l>2?"":void 0,children:[(0,pe.jsx)("style",{href:"ui-breadcrumb-clean",precedence:"default",children:Hs}),(0,pe.jsx)("ol",{ref:s,className:"ui-bcrc__list",children:F})]})}function Ts({item:e,current:t}){let a=(0,pe.jsxs)(pe.Fragment,{children:[e.icon!=null&&(0,pe.jsx)("span",{className:"ui-bcrc__icon","aria-hidden":"true",children:(0,pe.jsx)(Fn,{icon:e.icon})}),(0,pe.jsx)("span",{className:"ui-bcrc__label","data-label":"",dir:"auto",children:e.label})]});return t?(0,pe.jsx)("span",{className:"ui-bcrc__current","aria-current":"page",onPointerEnter:ja(e.label),children:a}):e.href?(0,pe.jsx)("a",{className:"ui-bcrc__link",href:e.href,onClick:e.onClick,onPointerEnter:ja(e.label),children:a}):e.onClick?(0,pe.jsx)("button",{type:"button",className:"ui-bcrc__link",onClick:e.onClick,onPointerEnter:ja(e.label),children:a}):(0,pe.jsx)("span",{className:"ui-bcrc__link","data-static":"",onPointerEnter:ja(e.label),children:a})}var ja=e=>t=>{let a=t.currentTarget.querySelector("[data-label]");a&&(a.scrollWidth>a.clientWidth+1?t.currentTarget.title=e:t.currentTarget.removeAttribute("title"))};function Ss(e){let t=0;for(let a of Array.from(e.children)){let i=a.querySelector("[data-label]"),n=a.getBoundingClientRect().width;t+=i?n-i.getBoundingClientRect().width+Math.min(i.scrollWidth,Ls):n}return t}var Ls=200;function As({items:e}){let t=(0,Ze.useId)(),[a,i]=(0,Ze.useState)(!1),n=(0,Ze.useRef)(null),o=(0,Ze.useRef)(null),r=()=>Array.from(o.current?.querySelectorAll("[role='menuitem']")??[]),s=c=>{i(!1),c&&n.current?.focus({preventScroll:!0})};(0,Ze.useLayoutEffect)(()=>{let c=o.current,f=n.current;if(!a||!c||!f)return;"showPopover"in c&&!c.matches(":popover-open")&&c.showPopover();let p=()=>Rs(c,f.getBoundingClientRect());return p(),r()[0]?.focus({preventScroll:!0}),window.addEventListener("resize",p),window.addEventListener("scroll",p,!0),()=>{window.removeEventListener("resize",p),window.removeEventListener("scroll",p,!0),"hidePopover"in c&&c.isConnected&&c.matches(":popover-open")&&c.hidePopover()}},[a]),(0,Ze.useEffect)(()=>{if(!a)return;let c=f=>{let p=f.target;!o.current?.contains(p)&&!n.current?.contains(p)&&i(!1)};return document.addEventListener("pointerdown",c,!0),()=>document.removeEventListener("pointerdown",c,!0)},[a]);let l=c=>{let f=r(),p=f.indexOf(document.activeElement),v=S=>f[(S+f.length)%f.length]?.focus();if(c.key==="ArrowDown")v(p+1);else if(c.key==="ArrowUp")v(p-1);else if(c.key==="Home")v(0);else if(c.key==="End")v(f.length-1);else if(c.key==="Escape")s(!0);else return c.key==="Tab"?i(!1):void 0;c.preventDefault(),c.stopPropagation()},d=c=>f=>{c.onClick?.(f),s(!c.href)};return(0,pe.jsxs)(pe.Fragment,{children:[(0,pe.jsx)("button",{ref:n,type:"button",className:"ui-bcrc__more","aria-label":I("aui.showMoreCrumbs",{count:e.length}),"aria-haspopup":"menu","aria-expanded":a,"aria-controls":a?`${t}-menu`:void 0,title:e.map(c=>c.label).join(" / "),onClick:()=>i(c=>!c),onKeyDown:c=>{c.key==="ArrowDown"&&!a&&(c.preventDefault(),i(!0))},children:(0,pe.jsx)(Is,{})}),a&&(0,pe.jsx)("div",{ref:o,id:`${t}-menu`,className:"ui-bcrc__menu",role:"menu","aria-label":I("aui.moreCrumbs"),popover:"manual",onKeyDown:l,children:e.map((c,f)=>{let p=(0,pe.jsxs)(pe.Fragment,{children:[(0,pe.jsx)("span",{className:"ui-bcrc__menu-icon","aria-hidden":"true",children:c.icon!=null?(0,pe.jsx)(Fn,{icon:c.icon}):(0,pe.jsx)(Ds,{})}),(0,pe.jsx)("span",{className:"ui-bcrc__menu-label",dir:"auto",children:c.label})]}),v={"--depth":Math.min(f,3)};return c.href?(0,pe.jsx)("a",{role:"menuitem",tabIndex:-1,className:"ui-bcrc__menu-item",style:v,href:c.href,title:c.label,onClick:d(c),children:p},f):(0,pe.jsx)("button",{type:"button",role:"menuitem",tabIndex:-1,className:"ui-bcrc__menu-item",style:v,title:c.label,"aria-disabled":c.onClick?void 0:!0,onClick:c.onClick?d(c):void 0,children:p},f)})})]})}function Rs(e,t){let n=document.documentElement.clientWidth||window.innerWidth,o=window.innerHeight;e.style.maxHeight="";let r=e.offsetWidth,s=e.offsetHeight,l=o-t.bottom-6-8,d=t.top-6-8,c=l>=s||l>=d,f=Math.max(120,Math.min(s,c?l:d)),v=getComputedStyle(e).direction==="rtl"?t.right-r:t.left-4;v=Math.min(Math.max(8,v),n-8-r),e.style.top=`${Math.round(c?t.bottom+6:t.top-6-f)}px`,e.style.left=`${Math.round(v)}px`,s>f&&(e.style.maxHeight=`${f}px`),e.dataset.side=c?"bottom":"top"}var zs=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function Fn({icon:e}){return zs(e)?(0,pe.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],n)=>(0,Ze.createElement)(t,{...i,key:String(a??n)}))}):(0,pe.jsx)(pe.Fragment,{children:e})}function Ps(){return(0,pe.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:(0,pe.jsx)("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function Is(){return(0,pe.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","aria-hidden":"true",children:(0,pe.jsx)("path",{d:"M6 12.5V12m12 .5V12m-6 .5V12m-5 .5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Zm12 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0Zm-6 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"})})}function Ds(){return(0,pe.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:[(0,pe.jsx)("path",{d:"M19 15h-7c-3.77 0-5.66 0-6.83-1.17C4 12.66 4 10.77 4 7V4"}),(0,pe.jsx)("path",{d:"M15 20s5-3.68 5-5-5-5-5-5"})]})}var Hs=`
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
`;var wt=V(de(),1),bt=V(te(),1);function ia({variant:e="primary",size:t="md",loading:a=!1,icon:i,iconRight:n,children:o,className:r,disabled:s,onClick:l,onPointerEnter:d,type:c="button",ref:f,...p}){let v=typeof o=="string"?o:void 0,S=o!=null&&o!==!1&&o!=="",N=!S&&!!(i||n),_=Bs.includes(e)?e:"primary",w=Fs.includes(t)?t:"md",R=(0,wt.useRef)(null),F=(0,wt.useRef)(0),[k,D]=(0,wt.useState)(!1);(0,wt.useEffect)(()=>D(!0),[]);let O=v??"label",h=a&&i?"spinner":Wn(i),E=Wn(n),y=`${O}|${h}|${E}`,T=(0,wt.useRef)(y);return(0,wt.useLayoutEffect)(()=>{let H=R.current;if(!H)return;let m=H.getBoundingClientRect().width,u=F.current,g=T.current!==y;F.current=m,T.current=y,!(!g||!u||Math.abs(u-m)<.5)&&(window.matchMedia("(prefers-reduced-motion: reduce)").matches||H.animate([{width:`${u}px`,whiteSpace:"nowrap"},{width:`${m}px`,whiteSpace:"nowrap"}],{duration:480,easing:"cubic-bezier(0.25, 1, 0.5, 1)"}))}),(0,bt.jsxs)(bt.Fragment,{children:[(0,bt.jsx)("style",{href:"ui-button-clean",precedence:"default",children:qs}),(0,bt.jsxs)("button",{type:c,className:["ui-buttonc",r].filter(Boolean).join(" "),"data-variant":_,"data-size":w,"data-loading":a||void 0,"data-icon-only":N||void 0,"data-icon-left":!N&&!!i||void 0,"data-icon-right":!N&&!!n||void 0,"data-ready":k||void 0,ref:H=>{R.current=H,typeof f=="function"?f(H):f&&(f.current=H)},disabled:s,"aria-busy":a||void 0,"aria-disabled":a||void 0,onClick:H=>{if(a){H.preventDefault();return}l?.(H)},onPointerEnter:H=>{let m=H.currentTarget.querySelector(".ui-buttonc__label");m&&v&&!p.title&&(m.title=m.scrollWidth>m.clientWidth+1?v:""),d?.(H)},...p,children:[i&&(0,bt.jsx)("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:On,children:a?(0,bt.jsx)(Os,{}):i},`icon-${h}`),S&&(0,bt.jsx)("span",{className:"ui-buttonc__label","data-text":v,dir:"auto",children:o},`label-${O}`),n&&(0,bt.jsx)("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:On,children:n},`icon-right-${E}`)]})]})}var Bs=["primary","secondary","ghost","destructive"],Fs=["sm","md","lg"],On=e=>{e.target instanceof HTMLImageElement&&(e.target.style.visibility="hidden")},Os=()=>(0,bt.jsxs)("svg",{className:"ui-buttonc__spinner",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",children:[(0,bt.jsx)("circle",{cx:"12",cy:"12",r:"8.5",opacity:.2}),(0,bt.jsx)("path",{d:"M12 3.5a8.5 8.5 0 0 1 8.5 8.5"})]}),ki=new WeakMap,Ws=1;function Wn(e){if(!(0,wt.isValidElement)(e)||typeof e.type=="string")return 0;let t=e.type;return ki.has(t)||ki.set(t,Ws++),ki.get(t)}var qs=`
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
`;var ct=V(te(),1);function $s({as:e="div",interactive:t,selected:a,className:i,children:n,...o}){let r=["div","section","article","li"].includes(e)?e:"div";return(0,ct.jsxs)(ct.Fragment,{children:[(0,ct.jsx)("style",{href:"ui-card-clean",precedence:"default",children:Ks}),(0,ct.jsx)(r,{className:["ui-crdc",i].filter(Boolean).join(" "),"data-interactive":t?"":void 0,"data-selected":a?"":void 0,...o,children:n})]})}function js({title:e,description:t,icon:a,action:i,titleAs:n="h3",className:o,children:r,...s}){let l=["h2","h3","h4","p"].includes(n)?n:"h3",d=c=>c!=null&&c!==!1&&c!=="";return(0,ct.jsxs)("div",{className:["ui-crdc__head",o].filter(Boolean).join(" "),...s,children:[d(a)&&(0,ct.jsx)("span",{className:"ui-crdc__icon",children:a}),(0,ct.jsxs)("div",{className:"ui-crdc__titles",children:[d(e)&&(0,ct.jsx)(l,{className:"ui-crdc__title",children:e}),d(t)&&(0,ct.jsx)("p",{className:"ui-crdc__desc",children:t}),r]}),d(i)&&(0,ct.jsx)("div",{className:"ui-crdc__action",children:i})]})}function Vs({className:e,...t}){return(0,ct.jsx)("div",{className:["ui-crdc__body",e].filter(Boolean).join(" "),...t})}function Us({className:e,...t}){return(0,ct.jsx)("div",{className:["ui-crdc__foot",e].filter(Boolean).join(" "),...t})}var Ks=`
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
`;var ba=V(de(),1),ut=V(te(),1);function qn({label:e,description:t,indeterminate:a=!1,error:i,variant:n="plain",className:o,id:r,disabled:s,ref:l,"aria-describedby":d,...c}){let f=(0,ba.useId)(),p=r??`${f}-input`,v=`${f}-desc`,S=`${f}-error`,N=(0,ba.useRef)(null),_=i!=null&&typeof i!="boolean"&&i!=="";return(0,ba.useEffect)(()=>{N.current&&(N.current.indeterminate=a)},[a]),(0,ut.jsxs)("div",{className:["ui-chkc",o].filter(Boolean).join(" "),"data-variant":n==="card"?"card":"plain","data-invalid":i?!0:void 0,"data-disabled":s||void 0,children:[(0,ut.jsx)("style",{href:"ui-checkbox-clean",precedence:"default",children:Ys}),(0,ut.jsxs)("label",{className:"ui-chkc__row",htmlFor:p,children:[(0,ut.jsxs)("span",{className:"ui-chkc__control",children:[(0,ut.jsx)("input",{...c,ref:w=>{N.current=w,w&&(w.indeterminate=a),typeof l=="function"?l(w):l&&(l.current=w)},id:p,type:"checkbox",className:"ui-chkc__input",disabled:s,"aria-invalid":i?!0:void 0,"aria-describedby":[d,t?v:null,_?S:null].filter(Boolean).join(" ")||void 0,"data-indeterminate":a||void 0}),(0,ut.jsx)("span",{className:"ui-chkc__box","aria-hidden":"true",children:(0,ut.jsxs)("svg",{className:"ui-chkc__mark",viewBox:"0 0 16 16",width:"16",height:"16",children:[(0,ut.jsx)("path",{className:"ui-chkc__tick",d:"M4 8.5 6.75 11.25 12 5",pathLength:1}),(0,ut.jsx)("path",{className:"ui-chkc__dash",d:"M4.5 8h7",pathLength:1})]})})]}),(e!=null||t!=null)&&(0,ut.jsxs)("span",{className:"ui-chkc__text",children:[e!=null&&(0,ut.jsx)("span",{className:"ui-chkc__label",children:e}),t!=null&&(0,ut.jsx)("span",{className:"ui-chkc__desc",id:v,children:t})]})]}),_&&(0,ut.jsx)("p",{className:"ui-chkc__error",id:S,"aria-live":"polite",children:i})]})}var Ys=`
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
`;var kt=V(de(),1),Ue=V(te(),1);function Gs({code:e,language:t,filename:a,showLineNumbers:i=!1,highlightLines:n,wrap:o=!1,maxHeight:r,copyable:s=!0,onCopy:l,className:d,style:c}){let f=typeof e=="string"?e:e==null?"":String(e),p=f.replace(/\r\n?/g,`
`).replace(/\n$/,""),v=Js(t),S=(0,kt.useMemo)(()=>ic(ac(p,v)),[p,v]),N=(0,kt.useMemo)(()=>new Set(Array.isArray(n)?n:[]),[n]),_=a||Qs(t),w=(0,kt.useRef)(null),[R,F]=(0,kt.useState)(!1),[k,D]=(0,kt.useState)(!1);(0,kt.useLayoutEffect)(()=>{let y=w.current;if(!y)return;let T=()=>F(y.scrollWidth>y.clientWidth+1||y.scrollHeight>y.clientHeight+1);T();let H=new ResizeObserver(T);return H.observe(y),y.firstElementChild&&H.observe(y.firstElementChild),()=>H.disconnect()},[p,o,r,i]),(0,kt.useEffect)(()=>{if(!k)return;let y=window.setTimeout(()=>D(!1),1400);return()=>window.clearTimeout(y)},[k]);let O=()=>nc(f).then(y=>{y&&(D(!0),l?.(f))}),h=!!_||s,E=String(S.length).length;return(0,Ue.jsxs)("figure",{className:["ui-codec",d].filter(Boolean).join(" "),"data-wrap":o||void 0,"data-numbers":i||void 0,style:{...c,"--ui-codec-digits":E},children:[(0,Ue.jsx)("style",{href:"ui-code-block-clean",precedence:"default",children:oc}),h&&(0,Ue.jsxs)("figcaption",{className:"ui-codec__head",children:[(0,Ue.jsx)("span",{className:"ui-codec__label",dir:"auto",title:_||void 0,children:_}),s&&(0,Ue.jsxs)("button",{type:"button",className:"ui-codec__copy","data-copied":k||void 0,"aria-label":k?I("aui.copied"):I("aui.copyCode"),title:k?I("aui.copied"):I("aui.copyCode"),onClick:O,children:[(0,Ue.jsxs)("svg",{className:"ui-codec__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[(0,Ue.jsx)("rect",{x:"5.5",y:"5.5",width:"8.5",height:"8.5",rx:"2"}),(0,Ue.jsx)("path",{d:"M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25"})]}),(0,Ue.jsx)("svg",{className:"ui-codec__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:(0,Ue.jsx)("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9"})})]})]}),s&&(0,Ue.jsx)("span",{className:"ui-codec__sr",role:"status",children:k?I("aui.copied"):""}),(0,Ue.jsx)("div",{ref:w,className:"ui-codec__scroll",style:r!=null?{maxHeight:r}:void 0,tabIndex:R?0:void 0,role:R?"region":void 0,"aria-label":R?I("aui.codeRegion",{label:_||I("aui.code")}):void 0,children:(0,Ue.jsx)("pre",{className:"ui-codec__pre",dir:"ltr",children:(0,Ue.jsx)("code",{className:"ui-codec__code",children:S.map((y,T)=>(0,Ue.jsxs)("span",{className:"ui-codec__line","data-marked":N.has(T+1)||void 0,children:[i&&(0,Ue.jsx)("span",{className:"ui-codec__ln","aria-hidden":"true",children:T+1}),(0,Ue.jsx)("span",{className:"ui-codec__text",children:y.map(([H,m],u)=>H?(0,Ue.jsx)("span",{className:`ui-codec__t-${H}`,children:m},u):m)})]},T))})})})]})}var Xs={ts:"js",tsx:"js",typescript:"js",js:"js",jsx:"js",javascript:"js",mjs:"js",cjs:"js",json:"json",jsonc:"json",bash:"bash",sh:"bash",shell:"bash",zsh:"bash",console:"bash",python:"python",py:"python"},Zs={ts:"TypeScript",typescript:"TypeScript",tsx:"TSX",js:"JavaScript",javascript:"JavaScript",jsx:"JSX",mjs:"JavaScript",cjs:"JavaScript",json:"JSON",jsonc:"JSON",bash:"Bash",sh:"Shell",shell:"Shell",zsh:"Zsh",console:"Terminal",python:"Python",py:"Python"},Js=e=>e?Xs[e.toLowerCase()]??null:null,Qs=e=>e?Zs[e.toLowerCase()]??e:"",Mi="(?![\\s\\S])",$n=`\\/\\*[\\s\\S]*?(?:\\*\\/|${Mi})`,ec={js:[["com",`\\/\\/[^\\n]*|${$n}`],["str","\"(?:[^\"\\\\\\n]|\\\\.)*\"?|'(?:[^'\\\\\\n]|\\\\.)*'?|`(?:[^`\\\\]|\\\\[\\s\\S])*`?"],["num","\\b0[xXbBoO][\\da-fA-F_]+n?\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?n?\\b"],["lit","\\b(?:true|false|null|undefined|NaN|Infinity)\\b"],["kw","\\b(?:abstract|as|async|await|break|case|catch|class|const|continue|debugger|declare|default|delete|do|else|enum|export|extends|finally|for|from|function|if|implements|import|in|instanceof|interface|keyof|let|new|of|private|protected|public|readonly|return|satisfies|static|super|switch|this|throw|try|type|typeof|var|void|while|with|yield)\\b"],["fn","(?<![\\w$])[A-Za-z_$][\\w$]*(?=\\s*\\()"]],json:[["com",`\\/\\/[^\\n]*|${$n}`],["key",'"(?:[^"\\\\\\n]|\\\\.)*"(?=\\s*:)'],["str",'"(?:[^"\\\\\\n]|\\\\.)*"?'],["num","-?\\b\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b"],["lit","\\b(?:true|false|null)\\b"]],bash:[["com","(?<![^\\s;|&(])#[^\\n]*"],["str",`"(?:[^"\\\\]|\\\\[\\s\\S])*"?|'[^']*'?`],["var","\\$\\{[^}\\n]*\\}?|\\$[A-Za-z_]\\w*|\\$[0-9@#?*$!-]"],["kw","\\b(?:if|then|else|elif|fi|for|in|do|done|while|until|case|esac|function|return|export|local|readonly|unset|exit)\\b"],["fn","(?<=^[ \\t]*|[|;&(][ \\t]*)[A-Za-z_.\\/~][\\w.\\/~+-]*(?![\\w=])"]],python:[["com","#[^\\n]*"],["str",`(?:\\b[rRbBuUfF]{1,2})?(?:"""[\\s\\S]*?(?:"""|${Mi})|'''[\\s\\S]*?(?:'''|${Mi})|"(?:[^"\\\\\\n]|\\\\.)*"?|'(?:[^'\\\\\\n]|\\\\.)*'?)`],["fn","@[A-Za-z_][\\w.]*"],["num","\\b0[xXoObB][\\da-fA-F_]+\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?j?\\b"],["lit","\\b(?:True|False|None|self|cls)\\b"],["kw","\\b(?:and|as|assert|async|await|break|case|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|match|nonlocal|not|or|pass|raise|return|try|while|with|yield)\\b"],["fn","\\b[A-Za-z_]\\w*(?=\\s*\\()"]]},jn=new Map;function tc(e){let t=jn.get(e);if(!t){let a=ec[e];t={re:new RegExp(a.map(([,i])=>`(${i})`).join("|"),"gm"),kinds:a.map(([i])=>i)},jn.set(e,t)}return t}function ac(e,t){if(!t||!e)return[[null,e]];let{re:a,kinds:i}=tc(t);a.lastIndex=0;let n=[],o=0,r;for(;r=a.exec(e);){if(!r[0]){a.lastIndex++;continue}r.index>o&&n.push([null,e.slice(o,r.index)]);let s=r.findIndex((l,d)=>d>0&&l!==void 0);n.push([i[s-1]??null,r[0]]),o=r.index+r[0].length}return o<e.length&&n.push([null,e.slice(o)]),n}function ic(e){let t=[[]];for(let[a,i]of e)i.split(`
`).forEach((n,o)=>{o&&t.push([]),n&&t[t.length-1].push([a,n])});return t}async function nc(e){try{return await navigator.clipboard.writeText(e),!0}catch{let t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.cssText="position:fixed;opacity:0;pointer-events:none",document.body.appendChild(t),t.select();let a=!1;try{a=document.execCommand("copy")}catch{a=!1}return t.remove(),a}}var oc=`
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
`;var Ae=V(de(),1),Re=V(te(),1);function rc({open:e,defaultOpen:t,onOpenChange:a,trigger:i,title:n,description:o,size:r="md",width:s,initialFocus:l,contained:d,children:c,footer:f,closeOnBackdrop:p=!0,closeButton:v=!0,closeLabel:S=I("aui.close"),...N}){let[_,w,R]=Kn(e,t,a);return(0,Re.jsxs)(Re.Fragment,{children:[Yn(i,_,w,R),(0,Re.jsx)(Un,{...N,open:_,onDismiss:()=>w(!1),title:n,description:o,size:r,width:s,initialFocus:l,contained:d,closeOnBackdrop:p,opener:R,close:v?{label:S,onClick:()=>w(!1)}:void 0,footer:f,children:c})]})}function sc({open:e,defaultOpen:t,onOpenChange:a,trigger:i,title:n,description:o,size:r="sm",width:s,initialFocus:l,contained:d,children:c,confirmLabel:f=I("aui.confirm"),cancelLabel:p=I("aui.cancel"),onConfirm:v,onCancel:S,danger:N,..._}){let[w,R,F]=Kn(e,t,a),[k,D]=(0,Ae.useState)(!1),O=(0,Ae.useRef)(null),h=()=>{k||(S?.(),R(!1))},E=async()=>{if(k)return;let y=v?.();if(!y||typeof y.then!="function")return R(!1);D(!0);try{await y,R(!1)}catch{}finally{D(!1)}};return(0,Re.jsxs)(Re.Fragment,{children:[Yn(i,w,R,F),(0,Re.jsx)(Un,{..._,alert:!0,open:w,onDismiss:h,title:n,description:o,size:r,width:s,initialFocus:l??O,contained:d,closeOnBackdrop:!1,busy:k,opener:F,footer:(0,Re.jsxs)(Re.Fragment,{children:[(0,Re.jsx)("button",{ref:O,type:"button",className:"ui-dlgc__btn",disabled:k,onClick:h,children:p}),(0,Re.jsxs)("button",{type:"button",className:"ui-dlgc__btn","data-tone":N?"danger":"primary","data-busy":k||void 0,"aria-disabled":k||void 0,onClick:E,children:[(0,Re.jsx)("span",{className:"ui-dlgc__btn-label",children:f}),k&&(0,Re.jsx)("span",{className:"ui-dlgc__spin","aria-hidden":"true"})]})]}),children:c})]})}var Ei=200;function Un({open:e,onDismiss:t,title:a,description:i,size:n="md",width:o,initialFocus:r,contained:s,closeOnBackdrop:l,opener:d,alert:c,busy:f,close:p,footer:v,children:S,className:N,style:_,...w}){let R=(0,Ae.useId)(),F=`${R}-title`,k=`${R}-desc`,D=(0,Ae.useRef)(null),O=(0,Ae.useRef)(null),h=(0,Ae.useRef)(t);h.current=t;let E=(0,Ae.useRef)(f);E.current=f;let y=(0,Ae.useRef)(e),[T,H]=(0,Ae.useState)(e),[m,u]=(0,Ae.useState)(!1),[g,q]=(0,Ae.useState)(e);e!==g&&(q(e),e?(H(!0),u(!1)):T&&u(!0)),(0,Ae.useEffect)(()=>{if(!m)return;let L=window.setTimeout(()=>{H(!1),u(!1)},Vn()?0:Ei);return()=>window.clearTimeout(L)},[m]),(0,Ae.useLayoutEffect)(()=>{let L=D.current;if(!T||!L)return;let B=d.current??document.activeElement;d.current=null;let U=!s;L.open||(U?L.showModal():L.show()),U&&lc(),(U||!y.current)&&(r?.current??L.querySelector("[data-autofocus]")??Ni(L.querySelector(".ui-dlgc__body"))??Ni(L.querySelector(".ui-dlgc__foot"))??Ni(L)??O.current)?.focus({preventScroll:!0}),y.current=!1;let j=Y=>{Y.preventDefault(),E.current||h.current()},z=()=>{if(!L.open){if(!E.current)return h.current();U?L.showModal():L.show()}},W=Y=>{Y.key==="Escape"&&(Y.stopPropagation(),!U&&!Y.defaultPrevented&&j(Y)),Y.key==="Tab"&&!U&&uc(Y,L)};return L.addEventListener("cancel",j),L.addEventListener("close",z),L.addEventListener("keydown",W),()=>{L.removeEventListener("cancel",j),L.removeEventListener("close",z),L.removeEventListener("keydown",W);let Y=L.contains(document.activeElement);L.open&&L.close(),U&&dc();let x=document.activeElement;B?.isConnected&&(Y||!x||x===document.body)&&B.focus({preventScroll:!0})}},[T]);let b=(0,Ae.useRef)(!1),C=L=>{let B=b.current&&L.target===L.currentTarget;if(b.current=!1,!(!B||m)){if(l&&!f)return h.current();Vn()||O.current?.animate([{transform:"scale(1)"},{transform:"scale(1.012)"},{transform:"scale(1)"}],{duration:240,easing:"ease-out"})}};if(!T)return null;let A=o!=null?{"--ui-dlgc-w":typeof o=="number"?`${o}px`:o}:void 0;return(0,Re.jsxs)("dialog",{...w,ref:D,className:["ui-dlgc",N].filter(Boolean).join(" "),style:_,role:c?"alertdialog":w.role,"aria-modal":s?!0:void 0,"aria-labelledby":F,"aria-describedby":Va(i)?k:w["aria-describedby"],"aria-busy":f||void 0,"data-contained":s||void 0,"data-leaving":m||void 0,onPointerDown:L=>b.current=L.target===L.currentTarget,onClick:C,children:[(0,Re.jsx)("style",{href:"ui-dialog-clean",precedence:"default",children:pc}),(0,Re.jsxs)("div",{ref:O,className:"ui-dlgc__panel","data-size":n,"data-alert":c||void 0,tabIndex:-1,style:A,children:[(0,Re.jsxs)("div",{className:"ui-dlgc__head",children:[(0,Re.jsxs)("div",{className:"ui-dlgc__heading",children:[(0,Re.jsx)("h2",{className:"ui-dlgc__title",id:F,children:a}),Va(i)&&(0,Re.jsx)("p",{className:"ui-dlgc__desc",id:k,children:i})]}),p&&(0,Re.jsx)("button",{type:"button",className:"ui-dlgc__close","aria-label":p.label,title:p.label,onClick:p.onClick,children:(0,Re.jsx)("svg",{viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",focusable:"false",children:(0,Re.jsx)("path",{d:"M18 6L6.00081 17.9992M17.9992 18L6 6.00085",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round"})})})]}),Va(S)&&(0,Re.jsx)("div",{className:"ui-dlgc__body",children:S}),Va(v)&&(0,Re.jsx)("div",{className:"ui-dlgc__foot",children:v})]})]})}function Kn(e,t,a){let[i,n]=(0,Ae.useState)(t??!1),o=(0,Ae.useRef)(null),r=e!==void 0,s=r?e:i;return[s,d=>{d!==s&&(r||n(d),a?.(d))},o]}function Yn(e,t,a,i){return e&&!(0,Ae.isValidElement)(e)&&(e=Ae.Children.toArray(e)[0]),(0,Ae.isValidElement)(e)?(0,Ae.cloneElement)(e,{"aria-haspopup":"dialog","aria-expanded":t,onClick:n=>{e.props.onClick?.(n),!n.defaultPrevented&&(i.current=n.currentTarget,a(!0))}}):null}var Va=e=>e!=null&&typeof e!="boolean"&&e!=="",Vn=()=>typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,cc="input, textarea, select, button, [href], [tabindex], [contenteditable='true']",Gn=e=>e?[...e.querySelectorAll(cc)].filter(t=>t.tabIndex>=0&&!t.disabled&&t.getClientRects().length>0):[],Ni=e=>Gn(e)[0]??null;function uc(e,t){let a=Gn(t);if(!a.length)return e.preventDefault();let i=a[0],n=a[a.length-1],o=document.activeElement,r=!o||!a.includes(o);e.shiftKey&&(o===i||r)?(e.preventDefault(),n.focus()):!e.shiftKey&&(o===n||r)&&(e.preventDefault(),i.focus())}var Ci=0,Sa=null;function lc(){if(Ci++>0)return;let e=document.documentElement,t=window.innerWidth-e.clientWidth;Sa={overflow:e.style.overflow,gutter:e.style.scrollbarGutter},e.style.overflow="hidden",t>0&&(e.style.scrollbarGutter="stable")}function dc(){if(--Ci>0||!Sa)return;Ci=0;let e=document.documentElement;e.style.overflow=Sa.overflow,e.style.scrollbarGutter=Sa.gutter,Sa=null}var pc=`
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
.ui-dlgc[data-leaving] { pointer-events: none; animation: ui-dlgc-scrim-out ${Ei}ms ease both; }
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
  .ui-dlgc[data-leaving] .ui-dlgc__panel { animation: ui-dlgc-sheet-out ${Ei}ms cubic-bezier(0.4, 0, 1, 1) both; }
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
`;var Ne=V(de(),1),_e=V(te(),1);function fc({trigger:e,items:t,align:a="start",side:i="bottom",title:n,header:o,open:r,defaultOpen:s=!1,onOpenChange:l,menuClassName:d,width:c,empty:f=I("aui.nothingHere"),className:p,"aria-label":v}){let S=(0,Ne.useId)(),N=`${S}-trigger`,_=`${S}-menu`,w=`${S}-title`,[R,F]=(0,Ne.useState)(s),k=r??R,D=(0,Ne.useRef)(null),O=(0,Ne.useRef)(null),h=(0,Ne.useRef)("first"),E=(0,Ne.useRef)(!k);k||(E.current=!0);let y=(0,Ne.useRef)(N),T=Array.isArray(t)?t.filter(Boolean):[],H=A=>{A!==k&&(r===void 0&&F(A),l?.(A))},m=()=>gc(D.current,O.current),u=A=>{A==="now"&&m()?.focus({preventScroll:!0}),H(!1),A===!0&&hc(m())},g=A=>{h.current=A?.detail?"menu":"first",H(!k)};(0,Ne.useEffect)(()=>{let A=m();A&&(A.id||(A.id=N),A.hasAttribute("aria-haspopup")||A.setAttribute("aria-haspopup","menu"),y.current=A.id)},[]),(0,Ne.useLayoutEffect)(()=>{let A=O.current;if(!k||!A)return;Zn(A);let L=()=>D.current&&Qn(A,D.current.getBoundingClientRect(),i,a,10);L(),window.addEventListener("resize",L),window.addEventListener("scroll",L,!0);let B=typeof ResizeObserver>"u"?null:new ResizeObserver(L);return B?.observe(A),()=>{window.removeEventListener("resize",L),window.removeEventListener("scroll",L,!0),B?.disconnect(),Jn(A)}},[k,i,a]),(0,Ne.useEffect)(()=>{if(!k)return;let A=O.current?.querySelector(":scope > .ui-dmc__list"),L=h.current;if(!A||!E.current)return;if(L==="menu")return A.focus({preventScroll:!0});let B=La(A),U=B.find(j=>j.getAttribute("aria-checked")==="true");va((L==="last"?B[B.length-1]:U??B[0])??A)},[k]),(0,Ne.useEffect)(()=>{if(!k)return;let A=L=>{D.current?.contains(L.target)||u(!1)};return document.addEventListener("pointerdown",A,!0),()=>document.removeEventListener("pointerdown",A,!0)});let q=A=>{k||A.key!=="ArrowDown"&&A.key!=="ArrowUp"||O.current?.contains(A.target)||(A.preventDefault(),h.current=A.key==="ArrowUp"?"last":"first",H(!0))},b=A=>{let L=A.relatedTarget;k&&L&&!D.current?.contains(L)&&u(!1)},C={id:N,"aria-haspopup":"menu","aria-expanded":k,"aria-controls":k?_:void 0,onClick:g};return(0,_e.jsxs)("span",{ref:D,className:["ui-dmc",p].filter(Boolean).join(" "),onKeyDown:q,onBlur:b,children:[(0,_e.jsx)("style",{href:"ui-dropdown-menu-clean",precedence:"default",children:yc}),e({open:k,toggle:g,triggerProps:C}),k&&(0,_e.jsxs)("div",{ref:O,className:["ui-dmc__panel",d].filter(Boolean).join(" "),popover:"manual","data-side":i,"data-align":a,style:c!=null?{width:c,maxWidth:"calc(100vw - 16px)"}:void 0,children:[o,n&&(0,_e.jsx)("span",{className:"ui-dmc__title",id:w,children:n}),(0,_e.jsx)(Xn,{id:_,items:T,empty:f,labelledBy:n?w:v?void 0:y.current,label:n?void 0:v,onPick:()=>u(!0),onClose:u})]})]})}function Xn({id:e,items:t,empty:a,labelledBy:i,label:n,onPick:o,onClose:r,onBack:s}){let l=(0,Ne.useId)(),d=(0,Ne.useRef)(null),[c,f]=(0,Ne.useState)(null),[p,v]=(0,Ne.useState)(null),S=(0,Ne.useRef)(0),N=(0,Ne.useRef)(null),_=(0,Ne.useRef)({text:"",at:0});(0,Ne.useEffect)(()=>()=>window.clearTimeout(S.current),[]);let w=()=>{window.clearTimeout(S.current),N.current=null},R=(m,u,g)=>{window.clearTimeout(S.current),N.current=g,S.current=window.setTimeout(()=>{N.current=null,m()},u)},F=m=>d.current?.querySelector(`:scope > [data-index="${m}"]`)??null,k=(m,u)=>{w(),v(g=>g?.index===m?u?{index:m,focus:u}:g:{index:m,focus:u}),u&&p?.index===m&&va(La(document.getElementById(`${l}-sub`)?.querySelector(".ui-dmc__list")??null)[0])},D=()=>{let m=p?.index;v(null),m!=null&&va(F(m))},O=(m,u)=>{let g=t[m];if(!(!g||g.disabled)){if(g.submenu){!u&&p?.index===m&&!p.focus?v(null):k(m,u);return}g.onSelect?.(),g.keepOpen||o()}},h=m=>{let u=Date.now();_.current.text=u-_.current.at>700?m:_.current.text+m,_.current.at=u;let g=_.current.text.toLowerCase(),q=La(d.current),b=q.indexOf(document.activeElement),C=g.length===1?b+1:Math.max(b,0);for(let A=0;A<q.length;A++){let L=q[(C+A)%q.length];if((t[Number(L.dataset.index)]?.label??"").toLowerCase().startsWith(g))return va(L)}},E=m=>{let u=La(d.current),g=u.indexOf(document.activeElement),q=g>=0?Number(u[g].dataset.index):-1,b=q>=0?t[q]:void 0,C=()=>{m.preventDefault(),m.stopPropagation()},A=L=>{C(),p&&v(null),u.length&&va(u[(L+u.length)%u.length])};switch(m.key){case"ArrowDown":return A(g+1);case"ArrowUp":return A(g<0?-1:g-1);case"Home":case"PageUp":return A(0);case"End":case"PageDown":return A(-1);case"ArrowRight":b?.submenu&&(C(),k(q,!0));return;case"ArrowLeft":s&&(C(),s());return;case"Escape":return C(),s?s():r("now");case"Enter":case" ":return C(),m.key===" "&&Date.now()-_.current.at<700?h(" "):O(q,!0);case"Tab":return r("now");default:m.key.length===1&&!m.metaKey&&!m.ctrlKey&&!m.altKey&&(C(),h(m.key))}},y=m=>{let u=m.target;if(u===d.current||u.parentElement!==d.current)return f(null);f({top:u.offsetTop,height:u.offsetHeight,danger:u.hasAttribute("data-danger")})},T=m=>{let u=m.relatedTarget;(!u||u.parentElement!==d.current)&&f(null)},H=p?t[p.index]?.submenu:void 0;return(0,_e.jsxs)(_e.Fragment,{children:[(0,_e.jsxs)("div",{ref:d,id:e,className:"ui-dmc__list",role:"menu","aria-orientation":"vertical","aria-labelledby":i,"aria-label":n,tabIndex:-1,onKeyDown:E,onFocus:y,onBlur:T,onPointerLeave:()=>{w(),d.current?.contains(document.activeElement)&&document.activeElement!==d.current&&d.current?.focus({preventScroll:!0})},children:[c&&(0,_e.jsx)("span",{className:"ui-dmc__glow","aria-hidden":"true","data-danger":c.danger||void 0,style:{transform:`translateY(${c.top}px)`,height:c.height}}),t.length===0&&(0,_e.jsx)("span",{className:"ui-dmc__empty",children:a}),t.map((m,u)=>{let g=m.checked!==void 0&&!m.submenu,q=g?m.type==="checkbox"?"menuitemcheckbox":"menuitemradio":"menuitem",b=p?.index===u;return(0,_e.jsxs)(Ne.Fragment,{children:[m.divider&&u>0&&(0,_e.jsx)("span",{className:"ui-dmc__sep",role:"separator"}),(0,_e.jsxs)("div",{className:"ui-dmc__item",role:q,tabIndex:-1,"data-index":u,"aria-checked":g?!!m.checked:void 0,"aria-disabled":m.disabled||void 0,"aria-haspopup":m.submenu?"menu":void 0,"aria-expanded":m.submenu?b:void 0,"aria-controls":m.submenu&&b?`${l}-sub-list`:void 0,"data-danger":m.danger||void 0,"data-rich":m.description?"":void 0,"data-open":b||void 0,onPointerDown:C=>C.preventDefault(),onPointerMove:C=>{let A=C.currentTarget;if(m.disabled){document.activeElement!==d.current&&d.current?.focus({preventScroll:!0});return}document.activeElement!==A&&A.focus({preventScroll:!0}),m.submenu?b?w():N.current!==u&&R(()=>k(u,!1),90,u):p?N.current!==-1&&R(()=>v(null),220,-1):w()},onClick:C=>O(u,C.detail===0),children:[(m.logo||m.icon)&&(0,_e.jsx)("span",{className:"ui-dmc__icon","data-logo":m.logo?"":void 0,"aria-hidden":"true",children:m.logo??(0,_e.jsx)(vc,{icon:m.icon})}),(0,_e.jsxs)("span",{className:"ui-dmc__label",children:[(0,_e.jsx)("span",{className:"ui-dmc__text",title:m.label,children:m.label}),m.description&&(0,_e.jsx)("span",{className:"ui-dmc__desc",title:m.description,children:m.description})]}),m.shortcut&&(0,_e.jsx)("kbd",{className:"ui-dmc__kbd",children:m.shortcut}),m.submenu&&(0,_e.jsx)("span",{className:"ui-dmc__more","aria-hidden":"true",children:(0,_e.jsx)(xc,{})}),g&&(0,_e.jsx)("span",{className:"ui-dmc__check","aria-hidden":"true",children:m.checked&&(0,_e.jsx)(_c,{})})]})]},`${u}-${m.label}`)})]}),p&&H&&(0,_e.jsx)(mc,{id:`${l}-sub`,listId:`${l}-sub-list`,row:()=>F(p.index),items:H,focus:p.focus,label:t[p.index]?.label,onEnter:()=>w(),onBack:D,onPick:o,onClose:r})]})}function mc({id:e,listId:t,row:a,items:i,focus:n,label:o,onEnter:r,onBack:s,onPick:l,onClose:d}){let c=(0,Ne.useRef)(null);return(0,Ne.useLayoutEffect)(()=>{let f=c.current;if(!f)return;Zn(f);let p=()=>{let v=a()?.getBoundingClientRect();v&&Qn(f,new DOMRect(v.left-4,v.top-4,v.width+8,v.height+8),"right","start",4)};return p(),window.addEventListener("resize",p),window.addEventListener("scroll",p,!0),()=>{window.removeEventListener("resize",p),window.removeEventListener("scroll",p,!0),Jn(f)}},[]),(0,Ne.useEffect)(()=>{n&&va(La(c.current?.querySelector(".ui-dmc__list")??null)[0])},[n]),(0,_e.jsx)("div",{ref:c,id:e,className:"ui-dmc__panel","data-sub":"",popover:"manual",onPointerEnter:r,children:(0,_e.jsx)(Xn,{id:t,items:i,label:o,onPick:l,onClose:d,onBack:s})})}var La=e=>e?[...e.querySelectorAll(':scope > [role^="menuitem"]:not([aria-disabled="true"])')]:[];function va(e){e&&(e.focus({preventScroll:!0}),e.scrollIntoView?.({block:"nearest"}))}function gc(e,t){if(!e)return null;let a=e.querySelectorAll("button, [href], input, [tabindex]");for(let i of a)if(!t?.contains(i))return i;return null}var hc=e=>window.setTimeout(()=>{let t=document.activeElement;e?.isConnected&&(!t||t===document.body)&&e.focus({preventScroll:!0})});function Zn(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function Jn(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function Qn(e,t,a,i,n){e.style.setProperty("--ui-dmc-trigger-w",`${Math.round(t.width)}px`);let r=document.documentElement.clientWidth||window.innerWidth,s=window.innerHeight;e.style.maxHeight="";let l=e.offsetWidth,d=e.offsetHeight,c={bottom:s-t.bottom-n-8,top:t.top-n-8,right:r-t.right-n-8,left:t.left-n-8},f={top:"bottom",bottom:"top",left:"right",right:"left"},p=a,v=i,S,N,_=p==="top"||p==="bottom";if(c[p]<(_?d:l)&&c[f[p]]>c[p]&&(p=f[p]),!_&&c[p]<l)p="bottom",S=t.bottom-2,N=Math.min(Math.max(8,t.left+16),r-8-l),e.style.maxHeight=`${Math.max(120,s-S-8)}px`;else if(p==="top"||p==="bottom"){let w=Math.min(d,Math.max(120,c[p]));S=p==="bottom"?t.bottom+n:t.top-n-w,N=v==="start"?t.left:t.right-l,v==="start"&&N+l>r-8&&t.right-l>=8?(v="end",N=t.right-l):v==="end"&&N<8&&t.left+l<=r-8&&(v="start",N=t.left),N=Math.min(Math.max(8,N),r-8-l),d>w&&(e.style.maxHeight=`${w}px`)}else N=p==="right"?t.right+n:t.left-n-l,S=v==="start"?t.top:t.bottom-d,S+d>s-8&&(S=Math.max(8,s-8-d)),S<8&&(S=8),d>s-16&&(e.style.maxHeight=`${s-16}px`);e.style.top=`${Math.round(S)}px`,e.style.left=`${Math.round(N)}px`,e.dataset.side=p,e.dataset.align=v}var bc=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function vc({icon:e}){return bc(e)?(0,_e.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],n)=>(0,Ne.createElement)(t,{...i,key:String(a??n)}))}):(0,_e.jsx)(_e.Fragment,{children:e})}function xc(){return(0,_e.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,_e.jsx)("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function _c(){return(0,_e.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,_e.jsx)("path",{className:"ui-dmc__tick",d:"M5 14 8.5 17.5 19 6.5",pathLength:1})})}var yc=`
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
`;var eo=V(de(),1),lt=V(te(),1);function to({title:e,text:t,action:a,icon:i=Nc,bare:n,tall:o,className:r,...s}){return(0,lt.jsxs)(lt.Fragment,{children:[(0,lt.jsx)("style",{href:"ui-empty-state-clean",precedence:"default",children:Ec}),(0,lt.jsxs)("div",{className:["ui-estc",r].filter(Boolean).join(" "),"data-bare":n||void 0,"data-tall":o||void 0,...s,children:[i!=null&&i!==!1&&(0,lt.jsx)("span",{className:"ui-estc__icon","aria-hidden":"true",children:(0,lt.jsx)(kc,{icon:i})}),(0,lt.jsx)("p",{className:"ui-estc__title",children:e}),t!=null&&t!==!1&&(0,lt.jsx)("p",{className:"ui-estc__text",children:t}),a!=null&&a!==!1&&(0,lt.jsx)("div",{className:"ui-estc__action",children:a})]})]})}var wc=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function kc({icon:e}){return wc(e)?(0,lt.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],n)=>(0,eo.createElement)(t,{...i,key:String(a??n),..."strokeWidth"in i?{strokeWidth:Mc}:null}))}):(0,lt.jsx)(lt.Fragment,{children:e})}var Mc=1.9,Ti={stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.5"},Nc=[["path",{d:"M8 17H16",...Ti}],["path",{d:"M8 13H12",...Ti}],["path",{d:"M13 2.5V3C13 5.82843 13 7.24264 13.8787 8.12132C14.7574 9 16.1716 9 19 9H19.5M20 10.6569V14C20 17.7712 20 19.6569 18.8284 20.8284C17.6569 22 15.7712 22 12 22C8.22876 22 6.34315 22 5.17157 20.8284C4 19.6569 4 17.7712 4 14V9.45584C4 6.21082 4 4.58831 4.88607 3.48933C5.06508 3.26731 5.26731 3.06508 5.48933 2.88607C6.58831 2 8.21082 2 11.4558 2C12.1614 2 12.5141 2 12.8372 2.11401C12.9044 2.13772 12.9702 2.165 13.0345 2.19575C13.3436 2.34355 13.593 2.593 14.0919 3.09188L18.8284 7.82843C19.4065 8.40649 19.6955 8.69552 19.8478 9.06306C20 9.4306 20 9.83935 20 10.6569Z",...Ti}]],Ec=`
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
`;var Ot=V(de(),1),Rt=V(te(),1);function ao({label:e,hint:t,error:a,required:i=!1,optional:n=!1,counter:o,disabled:r=!1,htmlFor:s,className:l,children:d,...c}){let f=(0,Ot.useId)();if(typeof d!="function"&&!(0,Ot.isValidElement)(d)){let E=Ot.Children.toArray(d);E.length===1&&(0,Ot.isValidElement)(E[0])&&(d=E[0])}let p=typeof d=="function"?null:(0,Ot.isValidElement)(d)?d:null,v=p?.props??{},S=typeof v.id=="string"&&v.id||s||`${f}-control`,N=`${f}-label`,_=`${f}-message`,w=`${f}-count`,R=!!a,F=Aa(a)?a:Aa(t)?t:null,k=Aa(o),D=[typeof v["aria-describedby"]=="string"?v["aria-describedby"]:null,F?_:null,k?w:null].filter(Boolean).join(" ")||void 0,O={id:S,"aria-describedby":D,"aria-invalid":R||void 0,"aria-required":i||void 0,labelId:N,disabled:r||void 0},h=null;if(typeof d=="function")h=d(O);else if(p){let E=typeof p.type=="string"?p.type:null,y=E!==null&&Cc.includes(E),T=v["aria-label"]!=null||v["aria-labelledby"]!=null;h=(0,Ot.cloneElement)(p,{id:S,"aria-describedby":D,"aria-invalid":R||v["aria-invalid"]||void 0,"aria-required":i||v["aria-required"]||void 0,...y&&i?{required:!0}:null,...E!==null&&!y&&!T&&e!=null?{"aria-labelledby":N}:null,...r?{disabled:!0}:null})}return(0,Rt.jsxs)("div",{...c,className:["ui-fldc",l].filter(Boolean).join(" "),"data-invalid":R||void 0,"data-disabled":r||void 0,children:[(0,Rt.jsx)("style",{href:"ui-form-field-clean",precedence:"default",children:Tc}),e!=null&&(0,Rt.jsxs)("div",{className:"ui-fldc__head",children:[(0,Rt.jsxs)("label",{className:"ui-fldc__label",id:N,htmlFor:S,children:[e,i&&(0,Rt.jsx)("span",{className:"ui-fldc__required","aria-hidden":"true",children:"*"})]}),n&&!i&&(0,Rt.jsx)("span",{className:"ui-fldc__optional",children:I("aui.optional")})]}),h,(F||k)&&(0,Rt.jsxs)("div",{className:"ui-fldc__foot",children:[(0,Rt.jsx)("p",{className:"ui-fldc__message",id:_,dir:"auto","aria-live":Aa(a)?"polite":void 0,children:F},Aa(a)?"error":"hint"),k&&(0,Rt.jsx)("span",{className:"ui-fldc__count",id:w,children:o})]})]})}var Cc=["input","select","textarea"],Aa=e=>e!=null&&typeof e!="boolean"&&e!=="",Tc=`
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
`;var io=V(de(),1),Mt=V(te(),1);function Ut({icon:e,label:t,variant:a="ghost",size:i="md",pressed:n,title:o,className:r,type:s="button",...l}){let d=Sc.includes(a)?a:"ghost",c=i==="sm"?"sm":"md";return(0,Mt.jsxs)(Mt.Fragment,{children:[(0,Mt.jsx)("style",{href:"ui-icon-button-clean",precedence:"default",children:zc}),(0,Mt.jsx)("button",{type:s,className:["ui-icbc",r].filter(Boolean).join(" "),"data-variant":d,"data-size":c,"aria-label":t,title:o??t,"aria-pressed":n,...l,children:(0,Mt.jsx)("span",{className:"ui-icbc__icon","aria-hidden":"true",children:(0,Mt.jsx)(Ac,{icon:e})})})]})}var Sc=["ghost","secondary","primary"],Lc=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function Ac({icon:e}){return Lc(e)?(0,Mt.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],n)=>(0,io.createElement)(t,{...i,key:String(a??n),..."strokeWidth"in i?{strokeWidth:Rc}:null}))}):(0,Mt.jsx)(Mt.Fragment,{children:e})}var Rc=1.9,zc=`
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
`;var no=V(de(),1),Nt=V(te(),1);function Pc({keys:e,size:t="sm",platform:a,className:i,children:n,...o}){let r=Wc(),s=a==="mac"||a==="other"?a:r,d=(e==null?[]:(typeof e=="string"?[e]:[...e]).filter(c=>typeof c=="string"&&c.trim()!=="")).map(c=>Bc(c,s));return!d.length&&(n==null||n===!1||n==="")?null:(0,Nt.jsxs)(Nt.Fragment,{children:[(0,Nt.jsx)("style",{href:"ui-kbd-clean",precedence:"default",children:qc}),(0,Nt.jsx)("kbd",{className:["ui-kbdc",i].filter(Boolean).join(" "),"data-size":t==="md"?"md":"sm","data-os":s,...o,children:d.length?(0,Nt.jsxs)(Nt.Fragment,{children:[(0,Nt.jsx)("span",{className:"ui-kbdc__keys","aria-hidden":"true",children:d.map((c,f)=>(0,Nt.jsx)("span",{className:"ui-kbdc__key","data-glyph":c.glyph?"":void 0,children:c.label},f))}),(0,Nt.jsx)("span",{className:"ui-kbdc__sr",children:d.map(c=>c.spoken).join(" ")})]}):n})]})}var Ic={mod:{mac:"\u2318",other:"Ctrl",spoken:["Command","Control"],glyph:!0},cmd:{mac:"\u2318",other:"\u2318",spoken:["Command","Command"],glyph:!0},ctrl:{mac:"\u2303",other:"Ctrl",spoken:["Control","Control"],glyph:!0},alt:{mac:"\u2325",other:"Alt",spoken:["Option","Alt"],glyph:!0},shift:{mac:"\u21E7",other:"Shift",spoken:["Shift","Shift"],glyph:!0},enter:{mac:"\u21B5",other:"Enter",spoken:["Return","Enter"],glyph:!0},esc:{mac:"Esc",other:"Esc",spoken:["Escape","Escape"]},tab:{mac:"Tab",other:"Tab",spoken:["Tab","Tab"]},space:{mac:"Space",other:"Space",spoken:["Space","Space"]},backspace:{mac:"\u232B",other:"Backspace",spoken:["Delete","Backspace"],glyph:!0},delete:{mac:"\u2326",other:"Del",spoken:["Forward delete","Delete"],glyph:!0},up:{mac:"\u2191",other:"\u2191",spoken:["Up arrow","Up arrow"],glyph:!0},down:{mac:"\u2193",other:"\u2193",spoken:["Down arrow","Down arrow"],glyph:!0},left:{mac:"\u2190",other:"\u2190",spoken:["Left arrow","Left arrow"],glyph:!0},right:{mac:"\u2192",other:"\u2192",spoken:["Right arrow","Right arrow"],glyph:!0},pageup:{mac:"PgUp",other:"PgUp",spoken:["Page up","Page up"]},pagedown:{mac:"PgDn",other:"PgDn",spoken:["Page down","Page down"]},home:{mac:"Home",other:"Home",spoken:["Home","Home"]},end:{mac:"End",other:"End",spoken:["End","End"]}},Dc={command:"cmd",meta:"cmd","\u2318":"cmd",control:"ctrl",option:"alt",opt:"alt",return:"enter",escape:"esc",del:"delete",arrowup:"up",arrowdown:"down",arrowleft:"left",arrowright:"right",pgup:"pageup",pgdn:"pagedown"},Hc={".":"Period",",":"Comma","/":"Slash","\\":"Backslash","?":"Question mark","[":"Left bracket","]":"Right bracket","-":"Minus","+":"Plus","=":"Equals",";":"Semicolon","'":"Quote","`":"Backtick"},Bc=(e,t)=>{let a=e.trim(),i=Dc[a.toLowerCase()]??a.toLowerCase(),n=Ic[i];if(n){let r=t==="mac",s=yi(r?n.mac:n.other);return{label:s,spoken:yi(n.spoken[r?0:1]),glyph:!!n.glyph&&s.length===1}}let o=a.length===1?a.toUpperCase():a;return{label:o,spoken:Hc[a]??o,glyph:!1}},Fc=()=>()=>{},Oc=()=>{if(typeof navigator>"u")return!1;let e=navigator;return/mac|iphone|ipad|ipod/i.test(e.userAgentData?.platform||e.platform||e.userAgent||"")},Wc=()=>(0,no.useSyncExternalStore)(Fc,Oc,()=>!1)?"mac":"other",qc=`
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
`;var Wt=V(de(),1),fe=V(te(),1),oo=12;function $c({notices:e,onDismiss:t,className:a}){let[i,n]=(0,Wt.useState)(e),[o,r]=(0,Wt.useState)(new Set),s=(0,Wt.useRef)(new Set),[l,d]=(0,Wt.useState)(e);e!==l&&(d(e),n(e.filter(w=>!s.current.has(w.id))));let[c,f]=(0,Wt.useState)({}),p=(0,Wt.useRef)(new Map),v=i.filter(w=>!o.has(w.id)),S=Math.min(v.length-1,2);(0,Wt.useLayoutEffect)(()=>{let w=()=>{let F={};p.current.forEach((k,D)=>F[D]=k.scrollHeight+k.offsetHeight-k.clientHeight),f(F)};w();let R=new ResizeObserver(w);return p.current.forEach(F=>R.observe(F)),()=>R.disconnect()},[i]);let N=w=>{r(R=>new Set(R).add(w.id)),t?.(w),window.setTimeout(()=>{s.current.add(w.id),n(R=>R.filter(F=>F.id!==w.id)),r(R=>{let F=new Set(R);return F.delete(w.id),F})},320)},_=v[0]?c[v[0].id]??0:0;return(0,fe.jsxs)(fe.Fragment,{children:[(0,fe.jsx)("style",{href:"ui-notification-stack-clean",precedence:"default",children:Kc}),(0,fe.jsx)("section",{className:["ui-nsc",a].filter(Boolean).join(" "),"aria-label":I("aui.notifications"),style:{height:v.length?_+S*oo:0},children:i.map(w=>{let R=v.findIndex(E=>E.id===w.id),F=R===-1,k=Math.max(0,R);if(!F&&k>3)return null;let D=!F&&k>0,O=F||k===0?0:_-Math.min(c[w.id]??_,_)+Math.min(k,2)*oo,h=F?1:1-Math.min(k,2)*.05;return(0,fe.jsxs)("article",{ref:E=>{E?p.current.set(w.id,E):p.current.delete(w.id)},className:"ui-nsc__card","data-depth":F?void 0:k,"data-leaving":F||void 0,"aria-labelledby":`${w.id}-title`,"aria-hidden":D||void 0,inert:D||F,style:{zIndex:F?10:10-k,transform:F?void 0:`translateY(${O}px) scale(${h})`,opacity:k>2?0:void 0,maxHeight:D&&_?_:void 0},children:[(0,fe.jsx)(jc,{kind:w.pattern??"orbit"}),(0,fe.jsxs)("div",{className:"ui-nsc__body",children:[(0,fe.jsxs)("div",{className:"ui-nsc__top",children:[w.badge?(0,fe.jsx)("span",{className:"ui-nsc__badge",dir:"auto",title:w.badge,children:w.badge}):(0,fe.jsx)("span",{}),(0,fe.jsx)("button",{type:"button",className:"ui-nsc__close","aria-label":I("aui.dismiss",{title:w.title}),onClick:E=>{E.stopPropagation(),N(w)},children:(0,fe.jsx)(Vc,{})})]}),(0,fe.jsx)("h3",{id:`${w.id}-title`,className:"ui-nsc__title",dir:"auto",children:w.title}),(0,fe.jsx)("p",{className:"ui-nsc__text",dir:"auto",children:w.text}),w.action&&(w.action.href?(0,fe.jsxs)("a",{className:"ui-nsc__btn",dir:"auto",href:w.action.href,onClick:w.action.onClick,...w.action.external?{target:"_blank",rel:"noreferrer"}:{},children:[w.action.label,w.action.external&&(0,fe.jsx)(Uc,{})]}):(0,fe.jsx)("button",{type:"button",className:"ui-nsc__btn",dir:"auto",onClick:w.action.onClick,children:w.action.label}))]})]},w.id)})})]})}function jc({kind:e}){return(0,fe.jsxs)("svg",{className:"ui-nsc__pattern",viewBox:"0 0 220 160",fill:"none","aria-hidden":"true",children:[e==="orbit"&&(0,fe.jsxs)(fe.Fragment,{children:[(0,fe.jsx)("circle",{cx:"190",cy:"10",r:"46"}),(0,fe.jsx)("circle",{cx:"190",cy:"10",r:"86"}),(0,fe.jsx)("circle",{cx:"190",cy:"10",r:"128"}),(0,fe.jsx)("path",{d:"M60 160 220 0M0 58h220M150 0v160"}),(0,fe.jsx)("circle",{cx:"150",cy:"58",r:"3.5",className:"ui-nsc__dot"})]}),e==="grid"&&(0,fe.jsxs)(fe.Fragment,{children:[[30,60,90,120,150,180,210].map(t=>(0,fe.jsx)("path",{d:`M${t} 0v160`},`x${t}`)),[20,50,80,110,140].map(t=>(0,fe.jsx)("path",{d:`M0 ${t}h220`},`y${t}`)),(0,fe.jsx)("rect",{x:"150",y:"50",width:"30",height:"30",className:"ui-nsc__fill"}),(0,fe.jsx)("circle",{cx:"180",cy:"50",r:"3.5",className:"ui-nsc__dot"})]}),e==="rays"&&(0,fe.jsxs)(fe.Fragment,{children:[[0,1,2,3,4,5,6,7].map(t=>(0,fe.jsx)("path",{d:`M210 6 L${210-Math.cos(t*Math.PI/16)*230} ${6+Math.sin(t*Math.PI/16)*230}`},t)),(0,fe.jsx)("path",{d:"M120 6a90 90 0 0 0 90 90"}),(0,fe.jsx)("circle",{cx:"146",cy:"70",r:"3.5",className:"ui-nsc__dot"})]})]})}var Vc=()=>(0,fe.jsx)("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round","aria-hidden":"true",children:(0,fe.jsx)("path",{d:"m4 4 8 8M12 4l-8 8"})}),Uc=()=>(0,fe.jsx)("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,fe.jsx)("path",{d:"M5 11 11 5M6 5h5v5"})}),Kc=`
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
`;var dt=V(de(),1),je=V(te(),1);function ro({value:e,defaultValue:t=null,onValueChange:a,min:i,max:n,step:o=1,largeStep:r,unit:s,prefix:l,locale:d,formatOptions:c,label:f,hint:p,error:v,optional:S=!1,size:N="md",className:_,inputClassName:w,id:R,name:F,form:k,disabled:D,readOnly:O,placeholder:h,onKeyDown:E,onBlur:y,ref:T,"aria-describedby":H,...m}){let u=(0,dt.useId)(),g=R??`${u}-input`,q=`${u}-message`,b=(0,dt.useRef)(null),[C,A]=(0,dt.useState)(t),L=e!==void 0,B=L?e:C,U=B!=null&&Number.isFinite(B)?B:null,[j,z]=(0,dt.useState)(null),W=o>0&&Number.isFinite(o)?o:1,Y=r&&r>0?r:W*10,x=i??-1/0,P=n??1/0,Z=(0,dt.useMemo)(()=>{try{return new Intl.NumberFormat(d,c)}catch{return new Intl.NumberFormat(Oe(),c)}},[d,c]),G=c?.style==="percent",Q=(0,dt.useMemo)(()=>Xc(Z),[Z]),ee=j??(U===null?"":Z.format(U)),he=!!v||m["aria-invalid"]===!0||m["aria-invalid"]==="true",Ve=Ua(v)?v:Ua(p)?p:null,Fe=Yc.includes(N)?N:"md",ae=f==null&&!m["aria-label"]&&!m["aria-labelledby"]&&typeof h=="string"?h:void 0,ie=$=>Math.min(P,Math.max(x,$)),se=$=>{L||A($),$!==U&&a?.($)},Ie=$=>{let J=$.replace(/[\s  ]/g,"");if(J==="")return null;Q.group&&(J=J.split(Q.group).join("")),Q.decimal!=="."&&(J=J.split(Q.decimal).join("."));let re=/^[-−]|[-−]$|^\(.*\)$/.test(J);if(J=J.replace(/[^\d.]/g,""),J===""||J==="."||(J.match(/\./g)?.length??0)>1)return NaN;let le=Number(J)*(re?-1:1);return G?le/100:le},Qe=()=>{if(j===null)return;let $=Ie(j);if(z(null),$===null)return se(null);Number.isFinite($)&&se(ie(Si($,W)))},Me=($,J=W)=>{if(D||O)return;let re=j!==null?Ie(j):U,le=re!==null&&Number.isFinite(re)?re:null,Te=Number.isFinite(x)?x:0,Xe;if(le===null)Xe=ie(Number.isFinite(x)?x:0);else if(J!==W)Xe=ie(Si(Te+Math.round((le+$*J-Te)/W)*W,W));else{let Ft=(le-Te)/J,ta=$>0?Math.floor(Ft+1e-9)+1:Math.ceil(Ft-1e-9)-1;Xe=ie(Si(Te+ta*J,J))}if(z(null),Xe===le){j!==null&&se(Xe);return}se(Xe),Li(b.current,$)},De=U!==null&&U<=x,rt=U!==null&&U>=P,mt=(0,dt.useRef)(null),gt=()=>{mt.current&&window.clearTimeout(mt.current.timer),mt.current=null},ea=(0,dt.useRef)(Me);ea.current=Me;let Bt=$=>{gt(),ea.current($);let J=re=>{mt.current={dir:$,timer:window.setTimeout(()=>{ea.current($),J(re>=400?120:Math.max(40,re*.9))},re)}};J(400)};(0,dt.useEffect)(()=>gt,[]),(0,dt.useEffect)(()=>{mt.current&&(mt.current.dir>0&&rt||mt.current.dir<0&&De)&&gt()},[rt,De]);let ne=typeof s=="string"?s:"",ce=U===null?void 0:`${typeof l=="string"?l:""}${Z.format(U)}${ne?` ${ne}`:""}`,me=$=>{let J=D||O||($>0?rt:De);return(0,je.jsx)("button",{type:"button",className:"ui-nmic__step",tabIndex:-1,"aria-label":$>0?I("aui.increase"):I("aui.decrease"),"aria-controls":g,"aria-disabled":J||void 0,disabled:D,onPointerDown:re=>{re.button===0&&(re.preventDefault(),J||Bt($))},onPointerUp:gt,onPointerLeave:gt,onPointerCancel:gt,onContextMenu:re=>re.preventDefault(),onClick:re=>{re.detail===0&&!J&&Me($)},children:$>0?(0,je.jsx)(Jc,{}):(0,je.jsx)(Zc,{})})};return(0,je.jsxs)("div",{className:["ui-nmic",_].filter(Boolean).join(" "),"data-size":Fe,"data-invalid":he||void 0,"data-disabled":D||void 0,"data-readonly":O||void 0,children:[(0,je.jsx)("style",{href:"ui-number-input-clean",precedence:"default",children:Qc}),f!=null&&(0,je.jsxs)("div",{className:"ui-nmic__head",children:[(0,je.jsx)("label",{className:"ui-nmic__label",htmlFor:g,children:f}),S&&(0,je.jsx)("span",{className:"ui-nmic__optional",children:I("aui.optional")})]}),(0,je.jsxs)("div",{className:"ui-nmic__box",onPointerDown:$=>{$.target===b.current||$.target.closest("button")||($.preventDefault(),b.current?.focus())},children:[l!=null&&(0,je.jsx)("span",{className:"ui-nmic__affix","data-side":"start",children:l}),(0,je.jsx)("input",{...m,ref:$=>{b.current=$,typeof T=="function"?T($):T&&(T.current=$)},id:g,className:["ui-nmic__input",w].filter(Boolean).join(" "),type:"text",inputMode:x<0?"text":!Number.isInteger(W)||Q.decimals||G?"decimal":"numeric",role:"spinbutton",autoComplete:"off",autoCorrect:"off",spellCheck:!1,value:ee,placeholder:h,disabled:D,readOnly:O,form:k,"aria-label":m["aria-label"]??ae,"aria-valuenow":U??void 0,"aria-valuemin":Number.isFinite(x)?x:void 0,"aria-valuemax":Number.isFinite(P)?P:void 0,"aria-valuetext":ce,"aria-invalid":he||void 0,"aria-describedby":[H,Ve?q:null].filter(Boolean).join(" ")||void 0,style:{width:`calc(${Math.max(2,(ee||h||"").length)}ch + 2px)`,...m.style},onChange:$=>z($.target.value.replace(Gc,"")),onBlur:$=>{Qe(),y?.($)},onKeyDown:$=>{if(E?.($),$.defaultPrevented||$.nativeEvent.isComposing)return;let J={ArrowUp:()=>Me(1),ArrowDown:()=>Me(-1),PageUp:()=>Me(1,Y),PageDown:()=>Me(-1,Y),Enter:()=>Qe(),Escape:()=>z(null)};Number.isFinite(x)&&(J.Home=()=>(z(null),se(x),Li(b.current,-1))),Number.isFinite(P)&&(J.End=()=>(z(null),se(P),Li(b.current,1)));let re=J[$.key];!re||O||$.key==="Escape"&&j===null||($.key!=="Enter"&&$.preventDefault(),re())}}),s!=null&&(0,je.jsx)("span",{className:"ui-nmic__affix","data-side":"end",children:s}),(0,je.jsxs)("span",{className:"ui-nmic__steps",children:[me(-1),me(1)]})]}),F&&(0,je.jsx)("input",{type:"hidden",name:F,form:k,value:U??"",disabled:D}),Ve&&(0,je.jsx)("p",{className:"ui-nmic__message",id:q,dir:"auto","aria-live":Ua(v)?"polite":void 0,children:Ve},Ua(v)?"error":"hint")]})}var Yc=["sm","md","lg"],Gc=/[^\d.,'’\s  \-−%]/g,Ua=e=>e!=null&&typeof e!="boolean"&&e!=="";function Xc(e){let t=e.formatToParts(-12345.6789);return{group:t.find(a=>a.type==="group")?.value??"",decimal:t.find(a=>a.type==="decimal")?.value??".",decimals:(e.resolvedOptions().minimumFractionDigits??0)>0}}function Si(e,t){let a=Math.max(10,(String(t).split(".")[1]??"").length);return Number(e.toFixed(Math.min(a,15)))}function Li(e,t){!e||typeof e.animate!="function"||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||e.animate([{transform:`translateY(${t*5}px)`,opacity:.35,filter:"blur(1.5px)"},{transform:"none",opacity:1,filter:"none"}],{duration:220,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}function Zc(){return(0,je.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:(0,je.jsx)("path",{d:"M20 12H4"})})}function Jc(){return(0,je.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:(0,je.jsx)("path",{d:"M12 4v16M20 12H4"})})}var Qc=`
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
`;var we=V(de(),1),Se=V(te(),1),Ai=e=>String(e).padStart(2,"0"),eu=e=>e>=86400?`${Math.floor(e/86400)}d ${Math.floor(e%86400/3600)}h`:e>=3600?`${Math.floor(e/3600)}:${Ai(Math.floor(e%3600/60))}:${Ai(e%60)}`:`${Math.floor(e/60)}:${Ai(e%60)}`,tu=24,au=e=>e.normalize("NFKC").replace(/[\u0660-\u0669]/g,t=>String(t.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,t=>String(t.charCodeAt(0)-1776)),iu=()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,so={check:"M5.5 12.5l4 4L18.5 8",alert:"M12 8v4.5M12 16h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z"};function nu({length:e=6,separator:t=!1,numeric:a=!0,value:i,defaultValue:n="",onChange:o,onComplete:r,status:s="idle",errorMessage:l=I("aui.otp.error"),clearOnError:d=!0,successLabel:c=I("aui.otp.verified"),onResend:f,resendIn:p=30,align:v="start",disabled:S=!1,autoFocus:N=!1,label:_=I("aui.otp.label"),className:w}){let R=Number.isFinite(e)?Math.min(tu,Math.max(1,Math.floor(e))):6,F=Number.isFinite(p)&&p>0?Math.floor(p):0,k=$=>{let J="";for(let re of au(String($??""))){let le=a?/[0-9]/.test(re)?re:"":/[a-z0-9]/i.test(re)?re.toUpperCase():"";le&&J.length<R&&(J+=le)}return J},[D,O]=(0,we.useState)(()=>k(n)),h=k(i??D),[E,y]=(0,we.useState)(Math.min(h.length,R-1)),[T,H]=(0,we.useState)(!1),[m,u]=(0,we.useState)(!1),[g,q]=(0,we.useState)(!1),[b,C]=(0,we.useState)(!1),[A,L]=(0,we.useState)(F),[B,U]=(0,we.useState)(""),j=(0,we.useRef)(null),z=(0,we.useRef)(null),W=(0,we.useRef)(null),Y=(0,we.useRef)(null),x=(0,we.useRef)(null),P=(0,we.useRef)([]),Z=(0,we.useRef)([]),G=(0,we.useId)(),Q=(0,we.useRef)(h),ee=(0,we.useRef)([]),he=(0,we.useRef)([]),Ve=(0,we.useRef)(0),Fe=(0,we.useRef)(null);if(Q.current!==h){let $=Q.current,J=[...h].map((Te,Xe)=>Te!==$[Xe]),re=J.indexOf(!0),le=J.filter(Boolean).length>1;J.forEach((Te,Xe)=>{Te&&(ee.current[Xe]=++Ve.current,he.current[Xe]=le?(Xe-re)*45:0)}),Q.current=h,Fe.current!==h&&y(Math.min(h.length,R-1)),Fe.current=null}let ae=Math.min(E,h.length,R-1),ie=t===!0?Math.floor(R/2):typeof t=="number"?t:0,se=s==="verifying"||s==="success",Ie=se||b||S,Qe=s==="error"&&m,Me=!se&&!S&&(T||h.length>0&&h.length<R),De=($,J,re=!0)=>{Fe.current=$,i===void 0&&O($),$!==h&&o?.($),y(Math.max(0,Math.min(J,$.length,R-1))),re&&(m&&$.length&&u(!1),$.length===R&&$!==h&&r?.($))},rt=$=>{if(Ie)return;let J=$.value,re=$.selectionStart??J.length,le=k(J),Te=k(J.slice(0,re)).length;if(le===h){$.value=h,Bt();return}De(le,Te)},mt=$=>{if($.preventDefault(),Ie)return;let J=k($.clipboardData.getData("text"));if(!J)return;if(J.length>=R)return De(J.slice(0,R),R-1);let re=(h.slice(0,ae)+J+h.slice(ae+J.length)).slice(0,R);De(re,ae+J.length)},gt=$=>{let J=Math.min(h.length,R-1),re={ArrowLeft:ae-1,ArrowRight:ae+1,Home:0,End:J,ArrowUp:0,ArrowDown:J};$.key in re&&!$.shiftKey&&!$.metaKey&&($.preventDefault(),y(Math.max(0,Math.min(re[$.key],J))))},ea=$=>{let J=P.current.findIndex(re=>re&&$<re.getBoundingClientRect().right+4);J<0&&(J=R-1),y(Math.min(J,h.length,R-1)),requestAnimationFrame(Bt)},Bt=()=>{let $=j.current;if(!$||document.activeElement!==$)return;let J=Math.min(E,h.length,R-1);J<h.length?$.setSelectionRange(J,J+1):$.setSelectionRange(J,J)};(0,we.useLayoutEffect)(Bt),(0,we.useEffect)(()=>{N&&j.current?.focus({preventScroll:!0})},[N]),(0,we.useLayoutEffect)(()=>{let $=W.current,J=P.current[ae];if($&&J){let Te=!$.dataset.ready;Te&&($.style.transition="none"),$.style.width=`${J.offsetWidth}px`,$.style.height=`${J.offsetHeight}px`,$.style.transform=`translate(${J.offsetLeft}px, ${J.offsetTop}px)`,Te&&($.dataset.ready="1",$.offsetWidth,$.style.transition="")}let re=Y.current,le=z.current;if(re&&le&&x.current){let Te=s==="success"?x.current.offsetWidth:le.offsetWidth;re.style.width=`${Te}px`;let Xe=le.parentElement?.parentElement,Ft=0;if(Xe&&Te>le.offsetWidth){let ta=Xe.getBoundingClientRect(),da=le.getBoundingClientRect(),pa=da.left+da.width/2-Te/2;Ft=Math.min(Math.max(pa,ta.left),ta.right-Te)-pa}re.style.marginLeft=Ft?`${Ft}px`:""}}),(0,we.useEffect)(()=>{let $=z.current;if(!$)return;let J=new ResizeObserver(()=>{let re=W.current,le=P.current[ae];re&&le&&(re.style.width=`${le.offsetWidth}px`,re.style.height=`${le.offsetHeight}px`,re.style.transform=`translate(${le.offsetLeft}px, ${le.offsetTop}px)`),Y.current&&s!=="success"&&(Y.current.style.width=`${$.offsetWidth}px`)});return J.observe($),()=>J.disconnect()},[ae,s]);let ne=(0,we.useRef)(s);(0,we.useEffect)(()=>{let $=ne.current;if(ne.current=s,s!==$){if(s==="verifying"&&U(I("aui.otp.verifying")),s==="success"&&U(c),s!=="error"){u(!1);return}u(!0),U(typeof l=="string"?l:I("aui.otp.errorShort")),iu()||z.current?.animate([{transform:"none"},{transform:"translateX(-6px)"},{transform:"translateX(5px)"},{transform:"translateX(-3px)"},{transform:"translateX(2px)"},{transform:"none"}],{duration:420,easing:"ease-out"}),d&&(C(!0),Z.current.push(window.setTimeout(()=>q(!0),700),window.setTimeout(()=>{q(!1),C(!1),De("",0,!1)},980)))}},[s]),(0,we.useEffect)(()=>()=>Z.current.forEach(clearTimeout),[]),(0,we.useEffect)(()=>{if(A<=0){f&&F>0&&U(I("aui.otp.canResend"));return}let $=window.setTimeout(()=>L(J=>J-1),1e3);return()=>clearTimeout($)},[A]);let ce=()=>{f?.(),L(F),U(I("aui.otp.newCode"))},me=[];for(let $=0;$<R;$++){ie>0&&ie<R&&$===ie&&me.push((0,Se.jsx)("span",{className:"ui-otpc__sep"},"sep"));let J=h[$];me.push((0,Se.jsx)("span",{ref:re=>{P.current[$]=re},className:"ui-otpc__box","data-filled":J?"":void 0,style:{"--i":$},children:J&&(0,Se.jsx)("span",{className:"ui-otpc__char",style:{animationDelay:`${he.current[$]??0}ms`},children:J},ee.current[$])},$))}return(0,Se.jsxs)("div",{className:["ui-otpc",w].filter(Boolean).join(" "),"data-status":s,"data-error":Qe||void 0,"data-align":v,"data-disabled":S||void 0,children:[(0,Se.jsx)("style",{href:"ui-otp-input-clean",precedence:"default",children:ou}),(0,Se.jsx)("div",{className:"ui-otpc__field",children:(0,Se.jsxs)("div",{ref:z,className:"ui-otpc__slots",dir:"ltr","data-clearing":g||void 0,style:{"--n":R,"--sep-w":ie>0&&ie<R?"calc(var(--ui-otpc-gap) + 8px)":"0px"},children:[me,(0,Se.jsx)("span",{ref:W,className:"ui-otpc__ring","data-show":Me||void 0,"aria-hidden":"true",children:(0,Se.jsx)("span",{className:"ui-otpc__caret","data-show":T&&!h[ae]&&!Ie||void 0})}),(0,Se.jsx)("span",{ref:Y,className:"ui-otpc__pill","aria-hidden":"true",children:(0,Se.jsxs)("span",{ref:x,className:"ui-otpc__pill-inner",children:[(0,Se.jsx)("svg",{viewBox:"0 0 24 24",className:"ui-otpc__check","aria-hidden":"true",children:(0,Se.jsx)("path",{d:so.check,pathLength:1})}),(0,Se.jsx)("span",{className:"ui-otpc__pill-text",title:c,children:c})]})}),(0,Se.jsx)("input",{ref:j,className:"ui-otpc__input",type:"text",value:h,inputMode:a?"numeric":"text",pattern:a?"[0-9]*":void 0,autoComplete:"one-time-code",autoCapitalize:a?"off":"characters",autoCorrect:"off",spellCheck:!1,enterKeyHint:"done","aria-label":`${_}, ${I(a?"aui.otp.digits":"aui.otp.characters",{count:R})}`,"aria-invalid":Qe||void 0,"aria-describedby":Qe?`${G}-msg`:void 0,disabled:S,readOnly:se||b,onChange:$=>rt($.currentTarget),onPaste:mt,onKeyDown:gt,onFocus:()=>{H(!0),requestAnimationFrame(Bt)},onBlur:()=>H(!1),onPointerUp:$=>ea($.clientX),onSelect:$=>{let J=$.currentTarget,re=ae<h.length?[ae,ae+1]:[ae,ae];(J.selectionStart!==re[0]||J.selectionEnd!==re[1])&&Bt()}})]})}),(0,Se.jsx)("div",{className:"ui-otpc__msg","data-show":Qe||void 0,children:(0,Se.jsx)("div",{className:"ui-otpc__msg-inner",children:(0,Se.jsxs)("p",{id:`${G}-msg`,className:"ui-otpc__msg-text",children:[(0,Se.jsx)("svg",{viewBox:"0 0 24 24",className:"ui-otpc__alert","aria-hidden":"true",children:(0,Se.jsx)("path",{d:so.alert})}),(0,Se.jsx)("span",{children:l})]})})}),f&&(0,Se.jsxs)("div",{className:"ui-otpc__resend","data-hidden":s==="success"||void 0,children:[(0,Se.jsx)("span",{className:"ui-otpc__resend-q",children:I("aui.otp.didntGet")})," ",A>0?(0,Se.jsxs)("span",{className:"ui-otpc__swap ui-otpc__wait",children:[I("aui.otp.resendIn"),"\xA0",(0,Se.jsx)("span",{className:"ui-otpc__time",children:eu(A)})]},"wait"):(0,Se.jsx)("button",{type:"button",className:"ui-otpc__swap ui-otpc__resend-btn",onClick:ce,disabled:S||se,children:I("aui.otp.resend")},"go")]}),(0,Se.jsx)("span",{className:"ui-otpc__live","aria-live":"polite",children:B})]})}var ou=`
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
`;var zt=V(de(),1),na=V(te(),1);function ru({open:e,onClose:t,children:a,side:i="bottom",align:n="start",offset:o=10,anchor:r,title:s,description:l,width:d,focusOnOpen:c=!0,unstyled:f,className:p,style:v,role:S="dialog",ref:N,..._}){let w=(0,zt.useId)(),R=`${w}-title`,F=`${w}-desc`,k=(0,zt.useRef)(null),D=(0,zt.useRef)(t);D.current=t;let O=(0,zt.useRef)(!e);e||(O.current=!0);let h=()=>r?.current??k.current?.parentElement??null,E=T=>!!T&&(!!k.current?.contains(T)||!!h()?.contains(T));if((0,zt.useLayoutEffect)(()=>{let T=k.current;if(!e||!T)return;uu(T);let H=()=>{let u=h();u&&du(T,u.getBoundingClientRect(),i,n,o)};H(),window.addEventListener("resize",H),window.addEventListener("scroll",H,!0);let m=typeof ResizeObserver>"u"?null:new ResizeObserver(H);return m?.observe(T),()=>{window.removeEventListener("resize",H),window.removeEventListener("scroll",H,!0),m?.disconnect(),lu(T)}},[e,i,n,o]),(0,zt.useEffect)(()=>{let T=k.current;if(!e||!T)return;c&&O.current&&!T.contains(document.activeElement)&&(su(T)??T).focus({preventScroll:!0});let H=co(h(),T),m=T.contains(document.activeElement),u=()=>m=!0,g=q=>m=!!q.relatedTarget&&T.contains(q.relatedTarget);return T.addEventListener("focusin",u),T.addEventListener("focusout",g),()=>{T.removeEventListener("focusin",u),T.removeEventListener("focusout",g),m&&cu(H)}},[e]),(0,zt.useEffect)(()=>{if(!e)return;let T=u=>{E(u.target)||D.current()},H=u=>{if(u.key!=="Escape"||u.defaultPrevented)return;let g=u.target?.closest?.("[popover]");if(g&&g!==k.current&&k.current?.contains(g))return;u.preventDefault(),u.stopPropagation();let q=E(document.activeElement),b=co(h(),k.current);D.current(),q&&b?.focus({preventScroll:!0})},m=u=>{let g=u.relatedTarget;E(u.target)&&g&&!E(g)&&D.current()};return document.addEventListener("pointerdown",T,!0),window.addEventListener("keydown",H,!0),document.addEventListener("focusout",m),()=>{document.removeEventListener("pointerdown",T,!0),window.removeEventListener("keydown",H,!0),document.removeEventListener("focusout",m)}},[e]),!e)return null;let y=xa(s)||xa(l);return(0,na.jsxs)("div",{..._,ref:T=>{k.current=T,typeof N=="function"?N(T):N&&(N.current=T)},className:["ui-popc",p].filter(Boolean).join(" "),"data-unstyled":f||void 0,role:S,"aria-labelledby":xa(s)?R:_["aria-labelledby"],"aria-describedby":xa(l)?F:_["aria-describedby"],tabIndex:-1,popover:"manual","data-side":i,"data-align":n,style:d!=null?{...v,width:d,maxWidth:"calc(100vw - 16px)"}:v,children:[(0,na.jsx)("style",{href:"ui-popover-clean",precedence:"default",children:pu}),y&&(0,na.jsxs)("div",{className:"ui-popc__head",children:[xa(s)&&(0,na.jsx)("p",{className:"ui-popc__title",id:R,children:s}),xa(l)&&(0,na.jsx)("p",{className:"ui-popc__desc",id:F,children:l})]}),a]})}var xa=e=>e!=null&&typeof e!="boolean"&&e!=="",su=e=>[...e.querySelectorAll("input, textarea, select, button, [href], [tabindex]")].find(t=>t.tabIndex>=0&&!t.disabled&&t.getClientRects().length>0);function co(e,t){if(!e)return null;if(e.matches("button, [href], input, [tabindex]"))return e;for(let a of e.querySelectorAll("button, [href], input, [tabindex]"))if(!t?.contains(a))return a;return null}var cu=e=>window.setTimeout(()=>{let t=document.activeElement;e?.isConnected&&(!t||t===document.body)&&e.focus({preventScroll:!0})});function uu(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function lu(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function du(e,t,a,i,n){let r=document.documentElement.clientWidth||window.innerWidth,s=window.innerHeight;e.style.maxHeight="";let l=e.offsetWidth,d=e.offsetHeight,c={bottom:s-t.bottom-n-8,top:t.top-n-8,right:r-t.right-n-8,left:t.left-n-8},f={top:"bottom",bottom:"top",left:"right",right:"left"},p=a,v=i;c[p]<(p==="top"||p==="bottom"?d:l)&&c[f[p]]>c[p]&&(p=f[p]),(p==="left"||p==="right")&&c[p]<l&&(p=c.bottom>=c.top?"bottom":"top");let S,N;if(p==="top"||p==="bottom"){let _=Math.min(d,Math.max(120,c[p]));S=p==="bottom"?t.bottom+n:t.top-n-_,N=v==="start"?t.left:v==="end"?t.right-l:t.left+t.width/2-l/2,v==="start"&&N+l>r-8&&t.right-l>=8?(v="end",N=t.right-l):v==="end"&&N<8&&t.left+l<=r-8&&(v="start",N=t.left),N=Math.min(Math.max(8,N),r-8-l),d>_&&(e.style.maxHeight=`${_}px`)}else N=p==="right"?t.right+n:t.left-n-l,S=v==="start"?t.top:v==="end"?t.bottom-d:t.top+t.height/2-d/2,v==="start"&&S+d>s-8&&t.bottom-d>=8?(v="end",S=t.bottom-d):v==="end"&&S<8&&t.top+d<=s-8&&(v="start",S=t.top),S=Math.min(Math.max(8,S),Math.max(8,s-8-d)),d>s-16&&(e.style.maxHeight=`${s-16}px`);e.style.top=`${Math.round(S)}px`,e.style.left=`${Math.round(N)}px`,e.dataset.side=p,e.dataset.align=v}var pu=`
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
`;var Zt=V(de(),1),Ke=V(te(),1);function uo({title:e=I("aui.gettingStarted"),steps:t,autoPlay:a=!1,interval:i=2200,onChange:n,className:o}){let[r,s]=(0,Zt.useState)(()=>new Set(t.filter(_=>_.done).map(_=>_.id))),[l,d]=(0,Zt.useState)(a),c=(0,Zt.useRef)(new Set(t.map(_=>_.id))),f=t.map(_=>_.id).join("|");(0,Zt.useEffect)(()=>{let _=t.filter(w=>!c.current.has(w.id));_.forEach(w=>c.current.add(w.id)),_.some(w=>w.done)&&s(w=>new Set([...w,..._.filter(R=>R.done).map(R=>R.id)]))},[f]);let p=t.length,v=t.filter(_=>r.has(_.id)).length,S=p?v/p:0,N=_=>{let w=new Set(r);w.has(_)?w.delete(_):w.add(_),s(w),n?.(t.map(R=>({...R,done:w.has(R.id)})))};return(0,Zt.useEffect)(()=>{if(!l)return;let _=t.find(R=>!r.has(R.id)),w=window.setTimeout(()=>{_?N(_.id):s(new Set(t.filter(R=>R.done).map(R=>R.id)))},_?i:i*2);return()=>clearTimeout(w)},[l,r]),(0,Ke.jsxs)("div",{className:["ui-progressc",o].filter(Boolean).join(" "),"data-complete":v===p||void 0,onPointerDown:()=>d(!1),onKeyDown:()=>d(!1),children:[(0,Ke.jsx)("style",{href:"ui-progress-tracker-clean",precedence:"default",children:fu}),(0,Ke.jsxs)("div",{className:"ui-progressc__head",children:[(0,Ke.jsx)("h3",{className:"ui-progressc__title",dir:"auto",title:e,children:e}),(0,Ke.jsxs)("span",{className:"ui-progressc__count","aria-hidden":"true",children:[(0,Ke.jsx)("span",{className:"ui-progressc__digit",children:Ka.format(v)},v),"/",Ka.format(p)]})]}),(0,Ke.jsx)("div",{className:"ui-progressc__bar",role:"progressbar","aria-label":e,"aria-valuemin":0,"aria-valuemax":p,"aria-valuenow":v,"aria-valuetext":I("aui.progressDone",{count:Ka.format(v),total:Ka.format(p)}),children:(0,Ke.jsx)("span",{className:"ui-progressc__fill",style:{transform:`scaleX(${S})`},children:(0,Ke.jsx)("span",{className:"ui-progressc__shine"},v)})}),(0,Ke.jsx)("ul",{className:"ui-progressc__list",children:t.map((_,w)=>{let R=r.has(_.id);return(0,Ke.jsx)("li",{style:{animationDelay:`${180+Math.min(w,12)*90}ms`},children:(0,Ke.jsxs)("button",{type:"button",role:"checkbox","aria-checked":R,className:"ui-progressc__step",onClick:()=>N(_.id),children:[(0,Ke.jsx)("span",{className:"ui-progressc__check","aria-hidden":"true",children:(0,Ke.jsx)("svg",{viewBox:"0 0 24 24",children:(0,Ke.jsx)("path",{d:"M6.5 12.5l3.5 3.5 7.5-8",pathLength:1})})}),(0,Ke.jsx)("span",{className:"ui-progressc__label",title:_.label||void 0,children:(0,Ke.jsx)("span",{dir:"auto",children:_.label||"\xA0"})}),_.icon&&(0,Ke.jsx)("span",{className:"ui-progressc__icon","aria-hidden":"true",children:_.icon})]})},_.id)})})]})}var Ka=new Intl.NumberFormat("en"),fu=`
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
`;var it=V(de(),1),Jt=V(te(),1);function mu({orientation:e="vertical",type:t="hover",fade:a=!1,maxHeight:i,viewportRef:n,onScroll:o,className:r,style:s,children:l,"aria-label":d,"aria-labelledby":c,ref:f,...p}){let v=(0,it.useRef)(null),S=(0,it.useRef)(null),N=(0,it.useRef)(null),_=(0,it.useRef)({y:null,x:null}),w=(0,it.useRef)(0),R=(0,it.useRef)(null),[F,k]=(0,it.useState)(!1),D=e!=="horizontal",O=e!=="vertical",h=(0,it.useCallback)(()=>{let b=S.current,C=v.current;if(!b||!C)return;let A=getComputedStyle(C),L=A.direction==="rtl",B=parseFloat(A.getPropertyValue("--ui-sac-fade"))||24,U={y:D&&b.scrollHeight-b.clientHeight>1,x:O&&b.scrollWidth-b.clientWidth>1};for(let j of["y","x"]){C.toggleAttribute(`data-scroll-${j}`,U[j]);let z=_.current[j],W=z?.parentElement;if(!U[j]||!z||!W)continue;let Y=j==="y"?b.clientHeight:b.clientWidth,x=j==="y"?b.scrollHeight:b.scrollWidth,P=Math.abs(j==="y"?b.scrollTop:b.scrollLeft),Z=j==="y"?W.clientHeight:W.clientWidth,G=Math.max(Math.min(24,Z),Math.round(Z*Y/x)),Q=x-Y>0?(Z-G)*Math.min(P,x-Y)/(x-Y):0;j==="y"?(z.style.height=`${G}px`,z.style.transform=`translate3d(0, ${Q}px, 0)`):(z.style.width=`${G}px`,z.style.transform=`translate3d(${L?-Q:Q}px, 0, 0)`);let ee=x-Y-P;C.style.setProperty(`--ui-sac-${j}-start`,`${Math.min(P,B)}px`),C.style.setProperty(`--ui-sac-${j}-end`,`${Math.min(Math.max(ee,0),B)}px`)}U.y||(C.style.setProperty("--ui-sac-y-start","0px"),C.style.setProperty("--ui-sac-y-end","0px")),U.x||(C.style.setProperty("--ui-sac-x-start","0px"),C.style.setProperty("--ui-sac-x-end","0px")),k(U.x||U.y)},[O,D]);(0,it.useLayoutEffect)(()=>{if(h(),typeof ResizeObserver>"u")return;let b=new ResizeObserver(()=>h());return S.current&&b.observe(S.current),N.current&&b.observe(N.current),()=>b.disconnect()},[h]),(0,it.useEffect)(()=>()=>window.clearTimeout(w.current),[]);let E=b=>{h();let C=v.current;C&&(C.setAttribute("data-scrolling",""),window.clearTimeout(w.current),w.current=window.setTimeout(()=>C.removeAttribute("data-scrolling"),800)),o?.(b)},y=b=>C=>{let A=S.current,L=_.current[b],B=L?.parentElement;if(C.button!==0||!A||!L||!B)return;C.preventDefault(),C.stopPropagation();let U=B.getBoundingClientRect(),j=b==="y"?U.height/(B.offsetHeight||1):U.width/(B.offsetWidth||1),z=b==="y"?B.clientHeight:B.clientWidth,W=b==="y"?L.offsetHeight:L.offsetWidth,Y=b==="y"?A.scrollHeight-A.clientHeight:A.scrollWidth-A.clientWidth;R.current={axis:b,from:b==="y"?C.clientY:C.clientX,start:b==="y"?A.scrollTop:A.scrollLeft,per:Y/Math.max(1,z-W)/(j||1)},L.setPointerCapture(C.pointerId),v.current?.setAttribute("data-dragging","")},T=b=>{let C=R.current,A=S.current;if(!C||!A)return;let L=((C.axis==="y"?b.clientY:b.clientX)-C.from)*C.per;C.axis==="y"?A.scrollTop=C.start+L:A.scrollLeft=C.start+L},H=()=>{R.current=null,v.current?.removeAttribute("data-dragging")},m=b=>C=>{let A=S.current,L=_.current[b];if(C.button!==0||!A||!L||C.target===L)return;C.preventDefault();let B=L.getBoundingClientRect(),U=b==="y"?C.clientY<B.top:getComputedStyle(A).direction==="rtl"?C.clientX>B.right:C.clientX<B.left,j=(b==="y"?A.clientHeight:A.clientWidth)*.9*(U?-1:1),z=b==="x"&&getComputedStyle(A).direction==="rtl"?-1:1,W=!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;A.scrollBy({[b==="y"?"top":"left"]:j*z,behavior:W?"smooth":"auto"})},u=(0,it.useCallback)(b=>{S.current=b,lo(n,b)},[n]),g=(0,it.useCallback)(b=>{v.current=b,lo(f,b)},[f]),q=b=>(0,Jt.jsx)("div",{className:"ui-sac__bar","data-axis":b,"aria-hidden":"true",onPointerDown:m(b),children:(0,Jt.jsx)("div",{className:"ui-sac__thumb",ref:C=>{_.current[b]=C},onPointerDown:y(b),onPointerMove:T,onPointerUp:H,onPointerCancel:H,onLostPointerCapture:H})});return(0,Jt.jsxs)("div",{ref:g,className:["ui-sac",r].filter(Boolean).join(" "),"data-orientation":e,"data-type":t,"data-fade":a?"":void 0,style:i!=null?{maxHeight:i,...s}:s,...p,children:[(0,Jt.jsx)("style",{href:"ui-scroll-area-clean",precedence:"default",children:gu}),(0,Jt.jsx)("div",{ref:u,className:"ui-sac__viewport",tabIndex:F?0:void 0,role:d||c?"region":void 0,"aria-label":d,"aria-labelledby":c,onScroll:E,children:(0,Jt.jsx)("div",{ref:N,className:"ui-sac__content",children:l})}),D&&q("y"),O&&q("x")]})}function lo(e,t){typeof e=="function"?e(t):e&&(e.current=t)}var gu=`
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
`;var Je=V(de(),1),xt=V(te(),1);function Ri({options:e,value:t,defaultValue:a,onChange:i,size:n="md",variant:o="buttons",fullWidth:r=!1,kind:s="radio",disabled:l=!1,"aria-label":d,"aria-labelledby":c,className:f}){let p=(0,Je.useMemo)(()=>{let x=new Set;return(Array.isArray(e)?e:[]).filter(P=>!P||P.value==null||x.has(String(P.value))?!1:(x.add(String(P.value)),!0))},[e]),v=n==="sm"||n==="lg"?n:"md",S=o==="tray"||o==="underline"?o:"buttons",[N,_]=(0,Je.useState)(()=>a??p.find(x=>!x.disabled)?.value),w=t!==void 0?t:N,R=(0,Je.useRef)(null),F=(0,Je.useRef)(null),k=(0,Je.useRef)(null),D=(0,Je.useRef)(null),O=(0,Je.useRef)(w);O.current=w;let h=(0,Je.useRef)(!1),E=(0,Je.useRef)(0),y=(0,Je.useRef)(void 0),T=(0,Je.useRef)(null),H=()=>Array.from(k.current?.querySelectorAll(":scope > .ui-segc__opt")??[]),m=p.findIndex(x=>x.value===w),u=m>=0?m:p.findIndex(x=>!x.disabled),g=x=>{let P=p.find(Z=>Z.value===x);!P||P.disabled||l||x===O.current||(O.current=x,t===void 0&&_(x),i?.(x))},q=()=>{let x=H();if(!x.length||!k.current)return;let P=getComputedStyle(x[0]),Z=parseFloat(P.paddingLeft)+parseFloat(P.paddingRight),G=x.map(Q=>Q.firstElementChild.offsetWidth+Z);r?(k.current.style.setProperty("--ui-segc-min",`${Math.max(...G)}px`),x.forEach(Q=>Q.style.width="")):x.forEach((Q,ee)=>Q.style.width=`${G[ee]}px`)},b=x=>{let P=k.current,Z=D.current;if(!P||!Z)return;let G=P.querySelector(":scope > .ui-segc__opt[data-active]");if(!G||!G.offsetWidth){Z.style.opacity="0";return}let Q=G.offsetLeft,ee=G.offsetWidth;if(S==="underline"){let Fe=G.firstElementChild;Q+=Fe.offsetLeft,ee=Fe.offsetWidth}let he=!Z.dataset.ready||!x&&!h.current,Ve=parseFloat(Z.style.left)||0;!he&&Q!==Ve&&(Z.dataset.dir=Q>Ve?"right":"left"),he&&(Z.style.transition="none"),Z.style.opacity="1",Z.style.left=`${Q}px`,Z.style.right=`${P.clientWidth-Q-ee}px`,he&&(Z.dataset.ready="1",Z.offsetWidth,Z.style.transition="")},C=()=>{let x=F.current;if(!x)return;let P=x.scrollWidth-x.clientWidth;R.current?.toggleAttribute("data-overflow",P>1),x.style.setProperty("--ui-segc-fade-l",x.scrollLeft>1?"24px":"0px"),x.style.setProperty("--ui-segc-fade-r",x.scrollLeft<P-1?"24px":"0px")},A=x=>{let P=F.current,Z=k.current,G=Z?.querySelector(":scope > .ui-segc__opt[data-active]");if(!P||!Z||!G||P.scrollWidth<=P.clientWidth+1)return;let Q=Z.offsetLeft+G.offsetLeft-(P.clientWidth-G.offsetWidth)/2;P.scrollTo({left:Math.max(0,Q),behavior:x?"smooth":"auto"})};(0,Je.useLayoutEffect)(()=>{let x=k.current,P=F.current;if(!x||!P)return;let Z=()=>{q(),b(!1),C()};Z();let G=requestAnimationFrame(()=>R.current?.setAttribute("data-ready","")),Q=0,ee=new ResizeObserver(()=>{cancelAnimationFrame(Q),Q=requestAnimationFrame(Z)});return ee.observe(P),ee.observe(x),x.querySelectorAll(".ui-segc__opt, .ui-segc__content").forEach(he=>ee.observe(he)),()=>{ee.disconnect(),cancelAnimationFrame(Q),cancelAnimationFrame(G)}},[p.length,r,S,v]),(0,Je.useLayoutEffect)(()=>{if(y.current===w)return;let x=y.current===void 0;y.current=w,x||(h.current=!0,clearTimeout(E.current),E.current=window.setTimeout(()=>h.current=!1,240)),b(!x),A(!x);let P=k.current;!x&&P&&P.contains(document.activeElement)&&H()[m]?.focus({preventScroll:!0})},[w]),(0,Je.useEffect)(()=>()=>clearTimeout(E.current),[]);let L=x=>{let P=p.filter(he=>!he.disabled);if(!P.length||l)return;let Z=s==="radio"?["ArrowLeft","ArrowUp"]:["ArrowLeft"],G=s==="radio"?["ArrowRight","ArrowDown"]:["ArrowRight"],Q=P.findIndex(he=>he.value===O.current),ee;Z.includes(x.key)?ee=P[(Q-1+P.length)%P.length]:G.includes(x.key)?ee=P[(Q+1)%P.length]:x.key==="Home"?ee=P[0]:x.key==="End"&&(ee=P[P.length-1]),ee&&(x.preventDefault(),g(ee.value),H()[p.indexOf(ee)]?.focus())},B=x=>{let P=-1,Z=1/0;return H().forEach((G,Q)=>{let ee=G.getBoundingClientRect(),he=x<ee.left?ee.left-x:x>ee.right?x-ee.right:0;he<Z&&(Z=he,P=Q)}),p[P]},U=()=>{T.current=null,R.current?.removeAttribute("data-pressed")},j=x=>{if(l||x.button!==0)return;let P=B(x.clientX);if(!P||P.disabled)return;let Z=x.pointerType==="touch",G=!Z||P.value===O.current;if(T.current={id:x.pointerId,touch:Z,drag:G,x:x.clientX,moved:!1},G&&R.current?.setAttribute("data-pressed",""),!Z){g(P.value);try{x.currentTarget.setPointerCapture(x.pointerId)}catch{}}},z=x=>{let P=T.current;if(!P||P.id!==x.pointerId||!P.moved&&Math.abs(x.clientX-P.x)<(P.touch?8:3)||(P.moved=!0,!P.drag))return;let Z=B(x.clientX);Z&&!Z.disabled&&g(Z.value)},W=x=>{let P=T.current;if(!(!P||P.id!==x.pointerId)){if(P.touch&&!P.moved){let Z=B(x.clientX);Z&&g(Z.value)}U()}},Y=s==="tabs";return(0,xt.jsxs)("div",{ref:R,className:["ui-segc",f].filter(Boolean).join(" "),"data-size":v,"data-variant":S,"data-full":r||void 0,"data-disabled":l||void 0,children:[(0,xt.jsx)("style",{href:"ui-segmented-control-clean",precedence:"default",children:bu}),(0,xt.jsx)("div",{ref:F,className:"ui-segc__scroller",onScroll:C,children:(0,xt.jsxs)("div",{ref:k,className:"ui-segc__track",role:Y?"tablist":"radiogroup","aria-label":d,"aria-labelledby":c,"aria-disabled":l||void 0,"aria-orientation":Y?"horizontal":void 0,onKeyDown:L,onPointerDown:j,onPointerMove:z,onPointerUp:W,onPointerCancel:U,onLostPointerCapture:U,children:[(0,xt.jsx)("span",{ref:D,className:"ui-segc__pill","aria-hidden":"true"}),p.map((x,P)=>{let Z=P===m,G=x.label??(x.icon?null:String(x.value)),Q=hu(x.count);return(0,xt.jsx)("button",{type:"button",className:"ui-segc__opt",role:Y?"tab":"radio","aria-checked":Y?void 0:Z,"aria-selected":Y?Z:void 0,"aria-controls":Y?x.controls:void 0,"aria-label":x.ariaLabel,"data-active":Z||void 0,disabled:x.disabled||l,tabIndex:P===u?0:-1,onClick:()=>g(x.value),children:(0,xt.jsxs)("span",{className:"ui-segc__content",children:[x.icon&&(0,xt.jsx)("span",{className:"ui-segc__icon",onErrorCapture:ee=>ee.target.style.visibility="hidden",children:x.icon}),G!=null&&(0,xt.jsx)("span",{className:"ui-segc__label",dir:"auto",children:G}),Q!=null&&Q!==""&&(0,xt.jsx)("span",{className:"ui-segc__count",children:Q},String(Q)),x.badge!=null&&(0,xt.jsx)("span",{className:"ui-segc__badge",children:x.badge})]})},String(x.value))})]})})]})}var hu=e=>typeof e=="number"?Number.isFinite(e)?e.toLocaleString(Oe()):null:e,bu=`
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
`;var Et=V(te(),1);function vu({orientation:e="horizontal",decorative:t=!0,label:a,className:i,...n}){let o=e==="vertical",r=!o&&a!=null&&a!==!1&&a!=="",s=r&&(typeof a=="string"||typeof a=="number")?String(a):void 0,l=t?r?{}:{role:"none"}:{role:"separator","aria-orientation":o?"vertical":void 0,"aria-label":s};return(0,Et.jsxs)(Et.Fragment,{children:[(0,Et.jsx)("style",{href:"ui-separator-clean",precedence:"default",children:xu}),(0,Et.jsx)("div",{className:["ui-sepc",i].filter(Boolean).join(" "),"data-orientation":o?"vertical":"horizontal","data-label":r?"":void 0,...l,...n,children:r&&(0,Et.jsxs)(Et.Fragment,{children:[(0,Et.jsx)("span",{className:"ui-sepc__line","aria-hidden":"true"}),(0,Et.jsx)("span",{className:"ui-sepc__label",children:a}),(0,Et.jsx)("span",{className:"ui-sepc__line","aria-hidden":"true"})]})})]})}var xu=`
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
`;var qt=V(te(),1);function zi({width:e="100%",height:t=12,radius:a,line:i,className:n,style:o,...r}){let s=(0,qt.jsx)("span",{...i?{}:r,className:["ui-sklc",i?null:n].filter(Boolean).join(" "),style:{width:e,height:t,borderRadius:a,...i?null:o},"aria-hidden":"true"});return(0,qt.jsxs)(qt.Fragment,{children:[(0,qt.jsx)("style",{href:"ui-skeleton-clean",precedence:"default",children:po}),i?(0,qt.jsx)("span",{...r,className:["ui-sklc__line",n].filter(Boolean).join(" "),style:{height:i===!0?"1lh":i,...o},"aria-hidden":"true",children:s}):s]})}function _u({label:e=I("aui.loading"),className:t,children:a,...i}){return(0,qt.jsxs)("div",{...i,className:["ui-sklc-loading",t].filter(Boolean).join(" "),role:"status","aria-busy":"true","aria-label":e,children:[(0,qt.jsx)("style",{href:"ui-skeleton-clean",precedence:"default",children:po}),a]})}var po=`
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
`;var fo=V(de(),1),Ct=V(te(),1);function Pi({label:e,description:t,placement:a="start",size:i="md",className:n,id:o,disabled:r,ref:s,"aria-describedby":l,...d}){let c=(0,fo.useId)(),f=o??`${c}-input`,p=`${c}-desc`;return(0,Ct.jsxs)("div",{className:["ui-swc",n].filter(Boolean).join(" "),"data-placement":a==="end"?"end":"start","data-size":i==="sm"?"sm":"md","data-disabled":r||void 0,children:[(0,Ct.jsx)("style",{href:"ui-switch-clean",precedence:"default",children:yu}),(0,Ct.jsxs)("label",{className:"ui-swc__row",htmlFor:f,children:[(0,Ct.jsxs)("span",{className:"ui-swc__control",children:[(0,Ct.jsx)("input",{...d,ref:s,id:f,type:"checkbox",role:"switch",className:"ui-swc__input",disabled:r,"aria-describedby":[l,t?p:null].filter(Boolean).join(" ")||void 0}),(0,Ct.jsx)("span",{className:"ui-swc__track","aria-hidden":"true",children:(0,Ct.jsx)("span",{className:"ui-swc__thumb"})})]}),(e!=null||t!=null)&&(0,Ct.jsxs)("span",{className:"ui-swc__text",children:[e!=null&&(0,Ct.jsx)("span",{className:"ui-swc__label",children:e}),t!=null&&(0,Ct.jsx)("span",{className:"ui-swc__desc",id:p,children:t})]})]})]})}var yu=`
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
`;var Tt=V(de(),1),Ye=V(te(),1);function mo({value:e,defaultValue:t=[],onChange:a,label:i,hint:n,error:o,optional:r=!1,placeholder:s=I("aui.tag.add"),validate:l,normalize:d=F=>F.trim(),splitOnSpace:c=!1,max:f,avatar:p=!1,disabled:v=!1,name:S,id:N,className:_,"aria-label":w,ref:R}){let F=(0,Tt.useId)(),k=N??`${F}-input`,D=`${F}-label`,O=`${F}-message`,h=`${F}-live`,[E,y]=(0,Tt.useState)(t),T=e??E,[H,m]=(0,Tt.useState)(""),[u,g]=(0,Tt.useState)(""),[q,b]=(0,Tt.useState)(!1),[C,A]=(0,Tt.useState)(null),[L,B]=(0,Tt.useState)(""),U=(0,Tt.useRef)(null),j=(0,Tt.useRef)(null),z=f!=null&&T.length>=f,W=o!=null&&typeof o!="boolean"&&o!==""?o:u||null,Y=!!o||!!u,x=W??(n!=null&&typeof n!="boolean"&&n!==""?n:null),P=c?/[\s,;]+/:/[,;\n]+/,Z=ae=>{e===void 0&&y(ae),a?.(ae)},G=(ae,ie="")=>{let se=ae.split(P).map(d).filter(Boolean);if(!se.length){m(ie);return}let Ie=[],Qe=[],Me="";for(let De of se){let rt=l?l(De):!0;rt!==!0?(Qe.push(De),Me||(Me=rt)):T.includes(De)||Ie.includes(De)?A({tag:De,n:Date.now()}):f!=null&&T.length+Ie.length>=f?(Qe.push(De),Me||(Me=I("aui.tag.upTo",{max:f}))):Ie.push(De)}Ie.length&&(Z([...T,...Ie]),B(Ie.length===1?I("aui.tag.added",{tag:Ie[0]}):I("aui.tag.addedMany",{count:Ie.length}))),m([Qe.join(c?" ":", "),ie].filter(Boolean).join(c?" ":", ")),g(Me)},Q=(ae,ie=!0)=>{Z(T.filter(se=>se!==ae)),B(I("aui.tag.removed",{tag:ae})),ie&&U.current?.focus()},ee=()=>[...j.current?.querySelectorAll(".ui-tagc__chip")??[]],he=ae=>{if(ae.nativeEvent.isComposing)return;let ie=ae.key===","||ae.key===";"||c&&ae.key===" ";if((ae.key==="Enter"||ae.key==="Tab"||ie)&&H.trim()){ae.preventDefault(),G(H);return}if(ie){ae.preventDefault();return}if(ae.key==="Backspace"&&!H&&T.length){ae.preventDefault(),q?(Q(T[T.length-1]),b(!1)):b(!0);return}if(ae.key==="ArrowLeft"&&ae.currentTarget.selectionStart===0&&T.length){ae.preventDefault(),ee().at(-1)?.focus();return}ae.key==="Escape"&&H&&(ae.preventDefault(),m(""),g("")),b(!1)},Ve=(ae,ie)=>{let se=ee();if(ae.key==="ArrowLeft")ae.preventDefault(),se[Math.max(0,ie-1)]?.focus();else if(ae.key==="ArrowRight")ae.preventDefault(),ie+1<se.length?se[ie+1].focus():U.current?.focus();else if(ae.key==="Backspace"||ae.key==="Delete"){ae.preventDefault();let Ie=se[ie+1]??null;Q(T[ie],!1),window.setTimeout(()=>Ie&&Ie.isConnected?Ie.focus():U.current?.focus())}},Fe=ae=>{let ie=ae.clipboardData.getData("text");P.test(ie.trim())&&(ae.preventDefault(),G(H+(H?c?" ":",":"")+ie))};return(0,Ye.jsxs)("div",{className:["ui-tagc",_].filter(Boolean).join(" "),"data-invalid":Y||void 0,"data-disabled":v||void 0,children:[(0,Ye.jsx)("style",{href:"ui-tag-input-clean",precedence:"default",children:wu}),i!=null&&(0,Ye.jsxs)("div",{className:"ui-tagc__head",children:[(0,Ye.jsx)("label",{className:"ui-tagc__label",id:D,htmlFor:k,children:i}),r&&(0,Ye.jsx)("span",{className:"ui-tagc__optional",children:I("aui.optional")})]}),(0,Ye.jsxs)("div",{ref:j,className:"ui-tagc__box",onPointerDown:ae=>{ae.target===ae.currentTarget&&(ae.preventDefault(),U.current?.focus())},children:[T.map((ae,ie)=>(0,Ye.jsxs)("span",{className:"ui-tagc__chip",tabIndex:-1,title:ae,"data-armed":q&&ie===T.length-1||void 0,"data-flash":C?.tag===ae?C.n:void 0,onKeyDown:se=>Ve(se,ie),onAnimationEnd:se=>se.animationName==="ui-tagc-flash"&&A(null),children:[p&&(0,Ye.jsx)("span",{className:"ui-tagc__avatar","aria-hidden":"true",children:(Array.from(ae)[0]??"").toUpperCase()}),(0,Ye.jsx)("span",{className:"ui-tagc__text",children:ae}),!v&&(0,Ye.jsx)("button",{type:"button",className:"ui-tagc__remove",tabIndex:-1,"aria-label":I("aui.tag.remove",{tag:ae}),onPointerDown:se=>se.preventDefault(),onClick:()=>Q(ae),children:(0,Ye.jsx)("svg",{viewBox:"0 0 12 12",width:"10",height:"10","aria-hidden":"true",children:(0,Ye.jsx)("path",{d:"M3 3l6 6M9 3l-6 6"})})})]},ae)),(0,Ye.jsx)("input",{ref:ae=>{U.current=ae,typeof R=="function"?R(ae):R&&(R.current=ae)},id:k,className:"ui-tagc__input",value:H,placeholder:z?"":T.length?I("aui.tag.addMore"):s,disabled:v||z,dir:"auto",autoComplete:"off",spellCheck:!1,"aria-label":w,"aria-invalid":Y||void 0,"aria-describedby":[x?O:null,h].filter(Boolean).join(" "),onChange:ae=>{let ie=ae.target.value;b(!1),u&&g("");let se=ie.split(P);se.length>1?G(se.slice(0,-1).join(","),se[se.length-1]):m(ie)},onKeyDown:he,onPaste:Fe,onBlur:()=>{b(!1),H.trim()&&G(H)}})]}),S&&T.map(ae=>(0,Ye.jsx)("input",{type:"hidden",name:S,value:ae},ae)),(x||f!=null)&&(0,Ye.jsxs)("div",{className:"ui-tagc__foot",children:[x&&(0,Ye.jsx)("p",{className:"ui-tagc__message",id:O,"aria-live":W?"polite":void 0,children:x},W?"error":"hint"),f!=null&&(0,Ye.jsxs)("span",{className:"ui-tagc__count","data-full":z||void 0,children:[T.length,"/",f]})]}),(0,Ye.jsx)("span",{className:"ui-tagc__sr",id:h,role:"status",children:L})]})}var wu=`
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
`;var pt=V(de(),1),Ge=V(te(),1);function go({label:e,hint:t,error:a,optional:i=!1,counter:n=!1,minRows:o=3,maxRows:r=10,expandable:s=!1,expandedRows:l=16,expanded:d,onExpandedChange:c,onSubmitShortcut:f,className:p,inputClassName:v,id:S,value:N,defaultValue:_,onChange:w,onKeyDown:R,disabled:F,readOnly:k,maxLength:D,ref:O,"aria-describedby":h,...E}){let y=(0,pt.useId)(),T=S??`${y}-input`,H=`${y}-message`,m=`${y}-count`,u=(0,pt.useRef)(null),[g,q]=(0,pt.useState)(String(_??"")),b=N!=null?String(N):g,[C,A]=(0,pt.useState)(!1),L=s&&(d??C),[B,U]=(0,pt.useState)(!1),j=(0,pt.useRef)(0);(0,pt.useEffect)(()=>()=>window.clearTimeout(j.current),[]);let z=!!a||E["aria-invalid"]===!0||E["aria-invalid"]==="true",W=Ya(a)?a:Ya(t)?t:null,Y=n&&typeof D=="number",x=e==null&&!E["aria-label"]&&!E["aria-labelledby"]&&typeof E.placeholder=="string"?E.placeholder:void 0,P=()=>{let G=u.current;if(!G)return;let Q=getComputedStyle(G),ee=parseFloat(Q.lineHeight)||20,he=parseFloat(Q.paddingTop)+parseFloat(Q.paddingBottom),Ve=(L?Math.max(l,o):o)*ee+he,Fe=(L?Math.max(l,r):Math.max(r,o))*ee+he,ae=G.style.height;G.style.height="auto";let ie=G.scrollHeight,se=Math.min(Math.max(ie,Ve),Fe);G.style.height=ae,G.offsetHeight,G.style.height=`${se}px`,G.style.overflowY=ie>Fe+1?"auto":"hidden"};(0,pt.useLayoutEffect)(P,[b,L,o,r,l]),(0,pt.useEffect)(()=>{let G=u.current;if(!G||typeof ResizeObserver>"u")return;let Q=G.clientWidth,ee=new ResizeObserver(()=>{G.clientWidth!==Q&&(Q=G.clientWidth,P())}),he=window.matchMedia("(pointer: coarse)");return he.addEventListener("change",P),ee.observe(G),()=>{ee.disconnect(),he.removeEventListener("change",P)}}),(0,pt.useEffect)(()=>{let G=u.current?.form;if(!G||N!==void 0)return;let Q=()=>window.setTimeout(()=>q(u.current?.value??""));return G.addEventListener("reset",Q),()=>G.removeEventListener("reset",Q)},[N]);let Z=()=>{let G=!L;U(!0),window.clearTimeout(j.current),j.current=window.setTimeout(()=>U(!1),320),d===void 0&&A(G),c?.(G)};return(0,Ge.jsxs)("div",{className:["ui-tac",p].filter(Boolean).join(" "),"data-invalid":z||void 0,"data-disabled":F||void 0,"data-readonly":k||void 0,"data-expandable":s||void 0,children:[(0,Ge.jsx)("style",{href:"ui-text-area-clean",precedence:"default",children:Nu}),e!=null&&(0,Ge.jsxs)("div",{className:"ui-tac__head",children:[(0,Ge.jsx)("label",{className:"ui-tac__label",htmlFor:T,children:e}),i&&(0,Ge.jsx)("span",{className:"ui-tac__optional",children:I("aui.optional")})]}),(0,Ge.jsxs)("div",{className:"ui-tac__box",children:[(0,Ge.jsx)("textarea",{...E,ref:G=>{u.current=G,typeof O=="function"?O(G):O&&(O.current=G)},id:T,className:["ui-tac__input",v].filter(Boolean).join(" "),rows:o,value:N,defaultValue:_,disabled:F,readOnly:k,maxLength:D,dir:E.dir??"auto","aria-label":E["aria-label"]??x,"aria-invalid":z||void 0,"aria-describedby":[h,W?H:null,Y?m:null].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":f?"Meta+Enter Control+Enter":E["aria-keyshortcuts"],"data-gliding":B||void 0,onChange:G=>{N===void 0&&q(G.target.value),w?.(G)},onKeyDown:G=>{f&&G.key==="Enter"&&(G.metaKey||G.ctrlKey)&&!G.nativeEvent.isComposing&&(G.preventDefault(),f(G.currentTarget.value)),R?.(G)}}),s&&!F&&(0,Ge.jsx)("button",{type:"button",className:"ui-tac__expand","aria-label":L?I("aui.lessRoom"):I("aui.moreRoom"),"aria-pressed":L,"aria-controls":T,onClick:Z,children:(0,Ge.jsx)("span",{className:"ui-tac__swap",children:L?(0,Ge.jsx)(Mu,{}):(0,Ge.jsx)(ku,{})},L?"less":"more")})]}),(W||Y)&&(0,Ge.jsxs)("div",{className:"ui-tac__foot",children:[(0,Ge.jsx)("p",{className:"ui-tac__message",id:H,dir:"auto","aria-live":Ya(a)?"polite":void 0,children:W},Ya(a)?"error":"hint"),Y&&(0,Ge.jsxs)("span",{className:"ui-tac__count",id:m,"data-full":b.length===D||void 0,"data-over":b.length>D||void 0,children:[b.length.toLocaleString(Oe()),"/",D.toLocaleString(Oe())]})]})]})}var Ya=e=>e!=null&&typeof e!="boolean"&&e!=="";function ku(){return(0,Ge.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Ge.jsx)("path",{d:"M16.5 3h4.5v4.5M21 3l-6 6M7.5 21H3v-4.5M3 21l6-6"})})}function Mu(){return(0,Ge.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Ge.jsx)("path",{d:"M14.5 5v4.5H19M14.5 9.5 20 4M9.5 19v-4.5H5M9.5 14.5 4 20"})})}var Nu=`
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
`;var St=V(de(),1),be=V(te(),1);function ho({label:e,hint:t,error:a,prefix:i,suffix:n,size:o="md",optional:r=!1,clearable:s=!1,copyable:l=!1,counter:d=!1,onClear:c,onKeyDown:f,className:p,inputClassName:v,id:S,type:N="text",value:_,defaultValue:w,onChange:R,disabled:F,readOnly:k,maxLength:D,ref:O,"aria-describedby":h,...E}){let y=(0,St.useId)(),T=S??`${y}-input`,H=`${y}-message`,m=`${y}-count`,u=(0,St.useRef)(null),[g,q]=(0,St.useState)(String(w??"")),b=_!=null?String(_):g,C=N==="password",[A,L]=(0,St.useState)(!1),[B,U]=(0,St.useState)(!1),j=(0,St.useRef)(0);(0,St.useEffect)(()=>()=>window.clearTimeout(j.current),[]);let z=!!a||E["aria-invalid"]===!0||E["aria-invalid"]==="true",W=Ga(a)?a:Ga(t)?t:null,Y=d&&typeof D=="number",x=e==null&&!E["aria-label"]&&!E["aria-labelledby"]&&typeof E.placeholder=="string"?E.placeholder:void 0;(0,St.useEffect)(()=>{let ee=u.current?.form;if(!ee||_!==void 0)return;let he=()=>window.setTimeout(()=>q(u.current?.value??""));return ee.addEventListener("reset",he),()=>ee.removeEventListener("reset",he)},[_]);let P=s&&!F&&!k&&b.length>0,Z=Eu.includes(o)?o:"md",G=()=>{let ee=u.current;ee&&(Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set?.call(ee,""),ee.dispatchEvent(new Event("input",{bubbles:!0})),ee.focus(),c?.())},Q=async()=>{try{await navigator.clipboard.writeText(b)}catch{u.current?.select();return}U(!0),window.clearTimeout(j.current),j.current=window.setTimeout(()=>U(!1),1600)};return(0,be.jsxs)("div",{className:["ui-tfc",p].filter(Boolean).join(" "),"data-size":Z,"data-invalid":z||void 0,"data-disabled":F||void 0,"data-readonly":k||void 0,children:[(0,be.jsx)("style",{href:"ui-text-field-clean",precedence:"default",children:Ru}),e!=null&&(0,be.jsxs)("div",{className:"ui-tfc__head",children:[(0,be.jsx)("label",{className:"ui-tfc__label",htmlFor:T,children:e}),r&&(0,be.jsx)("span",{className:"ui-tfc__optional",children:I("aui.optional")})]}),(0,be.jsxs)("div",{className:"ui-tfc__box",onPointerDown:ee=>{ee.target===u.current||ee.target.closest("button")||(ee.preventDefault(),u.current?.focus())},children:[i!=null&&(0,be.jsx)("span",{className:"ui-tfc__affix","data-side":"start",children:typeof i=="string"?(0,be.jsx)("span",{className:"ui-tfc__affix-text",children:i}):i}),(0,be.jsx)("input",{...E,ref:ee=>{u.current=ee,typeof O=="function"?O(ee):O&&(O.current=ee)},id:T,className:["ui-tfc__input",v].filter(Boolean).join(" "),type:C&&A?"text":N,value:_,defaultValue:w,disabled:F,readOnly:k,maxLength:D,"aria-label":E["aria-label"]??x,"aria-invalid":z||void 0,"aria-describedby":[h,W?H:null,Y?m:null].filter(Boolean).join(" ")||void 0,dir:E.dir??"auto","data-revealed":C?A?"true":"false":void 0,onKeyDown:ee=>{ee.key==="Escape"&&P&&(ee.preventDefault(),G()),f?.(ee)},onChange:ee=>{_===void 0&&q(ee.target.value),R?.(ee)}}),n!=null&&(0,be.jsx)("span",{className:"ui-tfc__affix","data-side":"end",children:n}),P&&(0,be.jsx)("button",{type:"button",className:"ui-tfc__action","aria-label":I("aui.clear"),tabIndex:-1,onClick:G,children:(0,be.jsx)(Cu,{})}),C&&!F&&(0,be.jsx)("button",{type:"button",className:"ui-tfc__action","aria-label":A?I("aui.hidePassword"):I("aui.showPassword"),"aria-pressed":A,onClick:()=>L(ee=>!ee),children:(0,be.jsx)("span",{className:"ui-tfc__swap",children:A?(0,be.jsx)(Su,{}):(0,be.jsx)(Tu,{})},A?"hide":"show")}),l&&(0,be.jsx)("button",{type:"button",className:"ui-tfc__action","data-copied":B||void 0,"aria-label":B?I("aui.copied"):I("aui.copy"),onClick:Q,disabled:F||!b,children:(0,be.jsx)("span",{className:"ui-tfc__swap",children:B?(0,be.jsx)(Au,{}):(0,be.jsx)(Lu,{})},B?"done":"copy")}),l&&(0,be.jsx)("span",{className:"ui-tfc__sr",role:"status",children:B?I("aui.copied"):""})]}),(W||Y)&&(0,be.jsxs)("div",{className:"ui-tfc__foot",children:[(0,be.jsx)("p",{className:"ui-tfc__message",id:H,dir:"auto","aria-live":Ga(a)?"polite":void 0,children:W},Ga(a)?"error":"hint"),Y&&(0,be.jsxs)("span",{className:"ui-tfc__count",id:m,"data-full":b.length===D||void 0,"data-over":b.length>D||void 0,children:[b.length,"/",D]})]})]})}var Eu=["sm","md","lg"],Ga=e=>e!=null&&typeof e!="boolean"&&e!=="";function Cu(){return(0,be.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"currentColor","aria-hidden":"true",children:(0,be.jsx)("path",{d:"M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm3.53 12.22a.75.75 0 1 1-1.06 1.06L12 13.06l-2.47 2.47a.75.75 0 0 1-1.06-1.06L10.94 12 8.47 9.53a.75.75 0 0 1 1.06-1.06L12 10.94l2.47-2.47a.75.75 0 1 1 1.06 1.06L13.06 12l2.47 2.47Z"})})}function Tu(){return(0,be.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,be.jsx)("path",{d:"M21.544 11.045C21.848 11.471 22 11.685 22 12c0 .316-.152.529-.456.955C20.178 14.871 16.689 19 12 19c-4.69 0-8.178-4.13-9.544-6.045C2.152 12.529 2 12.315 2 12c0-.316.152-.529.456-.955C3.822 9.129 7.311 5 12 5c4.69 0 8.178 4.13 9.544 6.045Z"}),(0,be.jsx)("path",{d:"M15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z"})]})}function Su(){return(0,be.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,be.jsx)("path",{d:"M19.439 15.439c.996-.91 1.719-1.82 2.105-2.36.304-.426.456-.64.456-.955 0-.316-.152-.529-.456-.955C20.178 9.253 16.689 5.124 12 5.124c-.908 0-1.77.155-2.582.418M6.74 6.869c-2.09 1.267-3.6 3.083-4.284 4.04-.304.426-.456.64-.456.955 0 .316.152.529.456.955C3.822 14.735 7.311 18.864 12 18.864c2.008 0 3.786-.757 5.26-1.746"}),(0,be.jsx)("path",{d:"M9.858 10a2.98 2.98 0 0 0-.858 2.124 3 3 0 0 0 5.124 2.12M3 3l18 18"})]})}function Lu(){return(0,be.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,be.jsx)("path",{d:"M9 15c0-2.828 0-4.243.879-5.121C10.757 9 12.172 9 15 9h1c2.828 0 4.243 0 5.121.879C22 10.757 22 12.172 22 15v1c0 2.828 0 4.243-.879 5.121C20.243 22 18.828 22 16 22h-1c-2.828 0-4.243 0-5.121-.879C9 20.243 9 18.828 9 16v-1Z"}),(0,be.jsx)("path",{d:"M17 9c-.003-2.957-.047-4.489-.908-5.538a4 4 0 0 0-.554-.554C14.43 2 12.788 2 9.5 2c-3.287 0-4.931 0-6.038.908a4 4 0 0 0-.554.554C2 4.57 2 6.212 2 9.5c0 3.287 0 4.931.908 6.038a4 4 0 0 0 .554.554c1.05.86 2.58.906 5.538.908"})]})}function Au(){return(0,be.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,be.jsx)("path",{className:"ui-tfc__check",d:"M5 12.5 9.5 17 19 7",pathLength:1})})}var Ru=`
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
`;var qe=V(de(),1),Pt=V(te(),1),zu=300,Pu=120,$t={current:null,warmUntil:0};function bo({content:e,shortcut:t,children:a,side:i="top",align:n="center",offset:o=10,delay:r=500,disabled:s,open:l,onOpenChange:d,className:c}){let f=(0,qe.useId)(),p=`${f}-tip`,v=`${f}-keys`,S=(0,qe.useRef)(null),N=(0,qe.useRef)(null),_=(0,qe.useRef)(0),w=(0,qe.useRef)(!1),[R,F]=(0,qe.useState)(!1),[k,D]=(0,qe.useState)(!1),[O,h]=(0,qe.useState)(!1),E=e==null||typeof e=="boolean"||e==="",y=!s&&!E&&(l??R),T=(0,qe.useRef)(()=>{});T.current=L=>{window.clearTimeout(_.current),l===void 0&&F(L),L!==y&&d?.(L)};let H=(0,qe.useRef)({close:()=>T.current(!1)}),m=L=>{window.clearTimeout(_.current);let B=S.current;if(s||E||w.current||!B||B.getAttribute("aria-expanded")==="true")return;let U=$t.current&&$t.current!==H.current||Date.now()<$t.warmUntil;L||U?(D(!!U),T.current(!0)):_.current=window.setTimeout(()=>{D(!1),T.current(!0)},Math.max(0,r))},u=(L=!1)=>{window.clearTimeout(_.current),L?_.current=window.setTimeout(()=>T.current(!1),Pu):T.current(!1)};if((0,qe.useEffect)(()=>{if(!y)return;let L=H.current;$t.current&&$t.current!==L&&$t.current.close(),$t.current=L;let B=S.current,U=(B?.getAttribute("aria-label")||B?.textContent||"").trim();return h(typeof e=="string"&&e.trim()===U),()=>{$t.current===L&&($t.current=null,$t.warmUntil=Date.now()+zu)}},[y]),(0,qe.useEffect)(()=>()=>window.clearTimeout(_.current),[]),(0,qe.useLayoutEffect)(()=>{let L=N.current;if(!y||!L)return;Iu(L);let B=()=>{let j=S.current;j&&Hu(L,j,i,n,o)};B(),window.addEventListener("resize",B),window.addEventListener("scroll",B,!0);let U=typeof ResizeObserver>"u"?null:new ResizeObserver(B);return U?.observe(L),()=>{window.removeEventListener("resize",B),window.removeEventListener("scroll",B,!0),U?.disconnect(),Du(L)}},[y,i,n,o]),(0,qe.useEffect)(()=>{if(!y)return;let L=B=>{B.key!=="Escape"||B.defaultPrevented||(B.preventDefault(),B.stopPropagation(),w.current=!0,T.current(!1))};return window.addEventListener("keydown",L,!0),()=>window.removeEventListener("keydown",L,!0)},[y]),!(0,qe.isValidElement)(a))return(0,Pt.jsx)(Pt.Fragment,{children:a});let g=a.props,q=(L,B)=>g[L]?.(B),b=(L,B)=>U=>{q(L,U),U.defaultPrevented||B(U)},C=[g["aria-describedby"],y&&(O?t?v:null:p)].filter(Boolean).join(" ")||void 0,A=(0,qe.cloneElement)(a,{ref:L=>{S.current=L;let B=g.ref;typeof B=="function"?B(L):B&&(B.current=L)},"aria-describedby":C,onPointerEnter:b("onPointerEnter",L=>{L.pointerType!=="touch"&&m(!1)}),onPointerLeave:b("onPointerLeave",L=>{w.current=!1,L.pointerType!=="touch"&&u(!0)}),onPointerDown:b("onPointerDown",()=>{w.current=!0,u()}),onClick:b("onClick",()=>{w.current=!0,u()}),onFocus:b("onFocus",L=>{let B=!0;try{B=L.currentTarget.matches(":focus-visible")}catch{}B&&m(!0)}),onBlur:b("onBlur",()=>{w.current=!1,u()})});return(0,Pt.jsxs)(Pt.Fragment,{children:[A,y&&(0,Pt.jsxs)("span",{ref:N,id:p,role:"tooltip",className:["ui-tipc",c].filter(Boolean).join(" "),popover:"manual","data-side":i,"data-instant":k||void 0,onPointerEnter:()=>window.clearTimeout(_.current),onPointerLeave:()=>u(!0),children:[(0,Pt.jsx)("style",{href:"ui-tooltip-clean",precedence:"default",children:Bu}),(0,Pt.jsx)("span",{className:"ui-tipc__text",dir:"auto",children:e}),t&&(0,Pt.jsx)("kbd",{className:"ui-tipc__keys",id:v,children:t})]})]})}function Iu(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function Du(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function Hu(e,t,a,i,n){let r=t.getBoundingClientRect(),s=document.documentElement.clientWidth||window.innerWidth,l=window.innerHeight,d=e.offsetWidth,c=e.offsetHeight,f={bottom:l-r.bottom-n-8,top:r.top-n-8,right:s-r.right-n-8,left:r.left-n-8},p={top:"bottom",bottom:"top",left:"right",right:"left"},v=a;f[v]<(v==="top"||v==="bottom"?c:d)&&f[p[v]]>f[v]&&(v=p[v]),(v==="left"||v==="right")&&f[v]<d&&(v=f.top>=c||f.top>=f.bottom?"top":"bottom");let S=getComputedStyle(t).direction==="rtl",N=(v==="top"||v==="bottom")&&S&&i!=="center"?i==="start"?"end":"start":i,_,w;v==="top"||v==="bottom"?(_=v==="bottom"?r.bottom+n:r.top-n-c,w=N==="start"?r.left:N==="end"?r.right-d:r.left+r.width/2-d/2,w=Math.min(Math.max(8,w),s-8-d)):(w=v==="right"?r.right+n:r.left-n-d,_=N==="start"?r.top:N==="end"?r.bottom-c:r.top+r.height/2-c/2,_=Math.min(Math.max(8,_),Math.max(8,l-8-c))),e.style.top=`${Math.round(_)}px`,e.style.left=`${Math.round(w)}px`,e.dataset.side=v}var Bu=`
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
`;var nt=V(de(),1),st=V(te(),1);function vo({items:e,expanded:t,defaultExpanded:a,onExpandedChange:i,selected:n,defaultSelected:o=null,onSelect:r,guides:s=!0,emptyText:l=I("aui.empty"),"aria-label":d,"aria-labelledby":c,className:f}){let p=(0,nt.useId)(),v=(0,nt.useRef)(null),S=(0,nt.useRef)(new Map),{roots:N,byId:_}=(0,nt.useMemo)(()=>Fu(e),[e]),[w,R]=(0,nt.useState)(()=>Array.isArray(a)?a:[]),F=t!==void 0?Array.isArray(t)?t:[]:w,k=(0,nt.useMemo)(()=>new Set(F.map(String)),[F]),[D,O]=(0,nt.useState)(o),h=n!==void 0?n:D,[E,y]=(0,nt.useState)(null),T=(0,nt.useRef)(new Set),H=(0,nt.useMemo)(()=>{let j=[],z=W=>{for(let Y of W)j.push(Y),Y.kids&&k.has(Y.id)&&z(Y.kids)};return z(N),j},[N,k]),m=H.filter(j=>!j.node.disabled),u=(j,z)=>{if(k.has(j)===z)return;let W=z?[...F,j]:F.filter(Y=>String(Y)!==j);t===void 0&&R(W),i?.(W)},g=j=>{let z=j.filter(Y=>!k.has(Y));if(!z.length)return;let W=[...F,...z];t===void 0&&R(W),i?.(W)},q=j=>{j.node.disabled||(n===void 0&&O(j.id),r?.(j.id,j.node))},b=j=>{j&&S.current.get(j)?.focus()},C=(m.find(j=>j.id===E)??m.find(j=>j.id===h)??m[0])?.id;(0,nt.useEffect)(()=>{let j=document.activeElement;if(!j||!v.current?.contains(j)||j.getAttribute("role")!=="treeitem")return;let z=j.dataset.id,W=new Set(H.map(Y=>Y.id));if(!(z&&W.has(z))){for(;z&&!W.has(z);)z=_.get(z)?.parent;z&&b(z)}},[H,_]);let A=(0,nt.useRef)({text:"",at:0}),L=(j,z)=>{let W=Date.now(),Y=A.current;Y.text=W-Y.at>700?j:Y.text+j,Y.at=W;let x=Y.text.toLocaleLowerCase(),P=[...x].every(Q=>Q===x[0]),Z=P?x[0]:x,G=P?z+1:z;for(let Q=0;Q<m.length;Q++){let ee=m[(G+Q+m.length)%m.length];if(String(ee.node.label??"").trimStart().toLocaleLowerCase().startsWith(Z))return b(ee.id)}},B=j=>{let z=j.target;if(z.getAttribute("role")!=="treeitem"||j.ctrlKey||j.metaKey||j.altKey)return;let W=_.get(z.dataset.id??"");if(!W)return;let Y=m.indexOf(W),x=v.current?getComputedStyle(v.current).direction==="rtl":!1,P=x?"ArrowLeft":"ArrowRight",Z=x?"ArrowRight":"ArrowLeft",G=W.kids!==null&&k.has(W.id),Q=!0;switch(j.key){case"ArrowDown":b(m[Y+1]?.id);break;case"ArrowUp":b(Y>0?m[Y-1].id:void 0);break;case"Home":b(m[0]?.id);break;case"End":b(m[m.length-1]?.id);break;case P:W.kids&&!W.node.disabled&&(G?b(W.kids.find(ee=>!ee.node.disabled)?.id):u(W.id,!0));break;case Z:G?u(W.id,!1):b(W.parent??void 0);break;case"Enter":q(W),W.kids&&!W.node.disabled&&u(W.id,!G);break;case" ":q(W);break;case"*":{let ee=W.parent?_.get(W.parent)?.kids??[]:N;g(ee.filter(he=>he.kids&&!he.node.disabled).map(he=>he.id));break}default:j.key.length===1&&/\S/.test(j.key)?L(j.key,Y):Q=!1}Q&&j.preventDefault()},U=j=>j.map(z=>{let W=z.kids!==null,Y=W&&k.has(z.id);Y&&T.current.add(z.id);let x=!!z.node.disabled,P=`${p}-l${z.n}`,Z=`${p}-m${z.n}`,G=Y&&z.node.openIcon!=null?z.node.openIcon:z.node.icon;return(0,st.jsxs)("li",{ref:Q=>{Q?S.current.set(z.id,Q):S.current.delete(z.id)},role:"treeitem",className:"ui-tvc__item","data-id":z.id,"aria-level":z.depth+1,"aria-posinset":z.pos,"aria-setsize":z.size,"aria-expanded":W?Y:void 0,"aria-selected":z.id===h,"aria-disabled":x||void 0,"aria-labelledby":P,"aria-describedby":z.node.meta!=null?Z:void 0,tabIndex:z.id===C?0:-1,onFocus:Q=>{Q.target===Q.currentTarget&&y(z.id)},children:[(0,st.jsxs)("div",{className:"ui-tvc__row",style:{"--ui-tvc-d":z.depth},onMouseDown:x?Q=>Q.preventDefault():void 0,onClick:()=>{x||(q(z),W&&u(z.id,!Y))},children:[(0,st.jsx)("span",{className:"ui-tvc__chev","aria-hidden":"true",onClick:W?Q=>{Q.stopPropagation(),x||u(z.id,!Y)}:void 0,children:W&&(0,st.jsx)(Ou,{})}),G!=null&&(0,st.jsx)("span",{className:"ui-tvc__icon","aria-hidden":"true",children:G}),(0,st.jsx)("span",{className:"ui-tvc__label",id:P,dir:"auto",title:z.node.label,children:z.node.label}),z.node.meta!=null&&(0,st.jsx)("span",{className:"ui-tvc__meta",id:Z,dir:"auto",children:z.node.meta})]}),W&&(0,st.jsx)("div",{className:"ui-tvc__fold","data-open":Y||void 0,children:(0,st.jsx)("ul",{role:"group",className:"ui-tvc__group",style:{"--ui-tvc-d":z.depth+1},children:(Y||T.current.has(z.id))&&(z.kids.length?U(z.kids):(0,st.jsx)("li",{role:"none",className:"ui-tvc__empty",style:{"--ui-tvc-d":z.depth+1},children:l}))})})]},z.id)});return(0,st.jsxs)("ul",{ref:v,role:"tree","aria-label":d,"aria-labelledby":c,className:["ui-tvc",f].filter(Boolean).join(" "),"data-guides":s||void 0,onKeyDown:B,children:[(0,st.jsx)("style",{href:"ui-tree-view-clean",precedence:"default",children:Wu}),U(N)]})}function Fu(e){let t=new Map,a=0,i=(n,o,r)=>{let s=[];for(let l of Array.isArray(n)?n:[]){if(!l||l.id==null)continue;let d=String(l.id);if(t.has(d))continue;let c={node:l,id:d,n:a++,depth:o,parent:r,pos:0,size:0,kids:null};t.set(d,c),s.push(c)}return s.forEach((l,d)=>{l.pos=d+1,l.size=s.length,l.kids=Array.isArray(l.node.children)?i(l.node.children,o+1,l.id):null}),s};return{roots:i(e,0,null),byId:t}}var Ou=()=>(0,st.jsx)("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:(0,st.jsx)("path",{d:"M9 6c0 0 6 4.42 6 6s-6 6-6 6",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})}),Wu=`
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
`;var ve=V(de(),1);var Be=V(de(),1);var za=V(de(),1),ze=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,oa=(e,t,a)=>typeof e?.animate=="function"?e.animate(t,a):null,Ii=".ui-dmc__panel, .ui-popc, .ui-tipc, .ui-bcrc__menu, .ob-menu, .ob-prompt",Di=".ob-sheet, .ob-scrim",Ra=".ob-etapa",Bi="cubic-bezier(0.4, 0, 0.7, 0.4)",yo="cubic-bezier(0.22, 1, 0.36, 1)",qu=".ob-app, .ob-shell, .ob-shell__detail",xo={top:"0 4px",bottom:"0 -4px",left:"4px 0",right:"-4px 0"},Fi=new WeakMap;function Xa(e){let t=e.cloneNode(!0),a=[e,...e.querySelectorAll("*")],i=[t,...t.querySelectorAll("*")];a.forEach((n,o)=>{"value"in n&&n.localName!=="button"&&n.localName!=="li"&&(i[o].value=n.value),n.checked&&(i[o].checked=!0)}),t.rolar=()=>a.forEach((n,o)=>{Fi.get(n)&&(i[o].scrollTop=Fi.get(n))});for(let n of[t,...t.querySelectorAll("[id]")])n.removeAttribute("id");for(let n of t.querySelectorAll(".ob-traco :is(line, circle)"))n.style.stroke="currentColor";return t.setAttribute("aria-hidden","true"),t.setAttribute("data-copia",""),t.inert=!0,t}function Za(e,t,a,i=Bi){let n=oa(e,t,{duration:a,easing:i,fill:"forwards"}),o=()=>e.remove();if(!n)return o();n.onfinish=o,setTimeout(o,a*3)}function $u(e,t){let a=Xa(e);t.appendChild(a),a.hasAttribute("popover")&&"showPopover"in a&&a.showPopover(),a.rolar(),Za(a,[{opacity:1,translate:"0 0",scale:1},{opacity:0,translate:xo[e.dataset.side]??xo.bottom,scale:.98}],e.matches(".ui-tipc")?110:160)}var ya=new WeakMap;function ju(e,t){let a=Xa(e),i=e.matches(".ob-scrim");t.appendChild(a),a.rolar();let n=ya.get(e);Za(a,i?[{opacity:e.style.opacity||1},{opacity:0}]:[{translate:e.style.translate||"0 0"},{translate:"0 105%"}],n?.ms??(i?240:260),n?.curva)}function Hi(e,t){let a=Xa(e),i=a.querySelector(".ob-step"),n=(e.matches(Ra)?e:t).classList.contains("ob-touch");t.appendChild(a),a.rolar(),i&&(i.style.setProperty("animation","none","important"),n?oa(i,[{translate:"0 0"},{translate:"0 calc(100% + 48px)"}],{duration:260,easing:Bi,fill:"forwards"}):oa(i,[{opacity:1,scale:1},{opacity:0,scale:.98}],{duration:150,easing:"ease-in",fill:"forwards"}));for(let o of a.children)!o.matches(".ob-etapa__rola")&&!a.matches(".ob-etapa__rola")&&(o.style.animation="none",oa(o,[{opacity:1},{opacity:0}],{duration:n?240:180,easing:Bi,fill:"forwards"}));Za(a,[{visibility:"visible"},{visibility:"visible"}],n?260:180)}function Vu(e,t,a){let i=Xa(e);t.insertBefore(i,a&&a.parentNode===t?a:null);let n=i.offsetWidth,o=parseFloat(getComputedStyle(t).columnGap)||0;i.style.overflow="hidden",i.style.minWidth="0",Za(i,[{width:n+"px",opacity:1,scale:1},{opacity:0,offset:.6},{width:"0px",paddingInline:"0px",marginInlineEnd:-o+"px",opacity:0,scale:.9}],220)}var _o=e=>oa(e,e.matches(".ob-topo, .ob-appbar")?[{opacity:0},{opacity:1}]:[{opacity:0,translate:"0 12px"},{opacity:1,translate:"0 0"}],{duration:320,easing:yo});function Uu(e){if(ze())return;let t=new Set(e.filter(i=>[...i.removedNodes].some(n=>n.nodeType===1&&!n.matches(Ii+", "+Di)&&!n.hasAttribute("data-copia"))).map(i=>i.target)),a=e.some(i=>[...i.addedNodes].some(n=>n.nodeType===1&&n.matches(".ui-tipc[data-instant]")));for(let i of e){let n=i.target;if(n.isConnected){if(i.type==="attributes"){if(n.getAttribute("aria-selected")==="true"&&i.oldValue!=="true"&&n.matches(".ob-item"))for(let o of n.closest(".ob-shell")?.querySelector(".ob-shell__detail")?.children??[])o.getAnimations?.().length||_o(o);continue}if(t.has(n)&&n.matches?.(qu))for(let o of i.addedNodes)o.nodeType===1&&o.isConnected&&!o.hasAttribute("data-copia")&&!o.matches(Ii+", "+Di+", .ob-tabbar, .ui-dlgc, style, script")&&_o(o);for(let o of i.removedNodes)o.nodeType!==1||o.isConnected||o.hasAttribute("data-copia")||(o.matches(Ii)?a&&o.matches(".ui-tipc")||$u(o,n):o.matches(Di)?ju(o,n):o.matches(Ra)?Hi(o,n):o.querySelector(Ra)?Hi(o.querySelector(Ra),n):o.matches(".ob-etapa__rola")&&n.matches(Ra)?Hi(o,n):o.matches(".ui-tagc__chip")&&Vu(o,n,i.nextSibling));for(let o of i.addedNodes)o.nodeType!==1||o.localName!=="svg"||!o.isConnected||!n.closest("button")||n.closest(".ob-item, .ob-nav, .ob-conta")||e.some(r=>r.target===n&&[...r.removedNodes].some(s=>s.localName==="svg"))&&oa(o,[{opacity:0,scale:.5},{opacity:1,scale:1}],{duration:260,easing:yo})}}}typeof MutationObserver=="function"&&typeof document=="object"&&!globalThis.__obMovimento&&(globalThis.__obMovimento=new MutationObserver(Uu),globalThis.__obMovimento.observe(document,{childList:!0,subtree:!0,attributes:!0,attributeOldValue:!0,attributeFilter:["aria-selected"]}),document.addEventListener("scroll",e=>{e.target!==document&&Fi.set(e.target,e.target.scrollTop)},{capture:!0,passive:!0}));function Oi(...e){let t=(0,za.useRef)(null),a=(0,za.useRef)(!0);return(0,za.useLayoutEffect)(()=>{if(a.current){a.current=!1;return}ze()||oa(t.current,[{opacity:0,filter:"blur(5px)"},{opacity:1,filter:"blur(0)"}],{duration:280,easing:"ease-out"})},e),t}function _a(e,t=document.activeElement){if(typeof document.startViewTransition!="function"||document.visibilityState!=="visible"||ze())return e();let a=!1,i=()=>{a||(a=!0,e())};setTimeout(i,200);let n=document.documentElement,o=t&&t!==document.body&&t!==n?t.getBoundingClientRect():null;if(o?.width){let l=o.left+o.width/2,d=o.top+o.height/2;n.style.setProperty("--theme-x",l+"px"),n.style.setProperty("--theme-y",d+"px"),n.style.setProperty("--theme-r",Math.hypot(Math.max(l,innerWidth-l),Math.max(d,innerHeight-d))+"px"),n.dataset.themeCircling=""}else delete n.dataset.themeCircling;let r=document.startViewTransition(()=>(i(),new Promise(l=>setTimeout(l,30)))),s=_a.vez=r;r.finished.catch(()=>{}).finally(()=>{_a.vez===s&&delete n.dataset.themeCircling});for(let l of[r.ready,r.finished,r.updateCallbackDone])l.catch(()=>{})}var Ce=V(te(),1),Ku=["sm","md","lg"],Ja=e=>e!=null&&typeof e!="boolean"&&e!=="",wo=340,ko=240,Yu=360,Mo="cubic-bezier(0.3, 0.8, 0.3, 1)",No=24,Pa=8,Gu=300,Xu=()=>(0,Ce.jsx)("span",{className:"ui-selc__chevron","aria-hidden":"true",children:(0,Ce.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:(0,Ce.jsx)("path",{d:"m7 9.500 5 5 5-5"})})});function Eo({options:e,value:t,defaultValue:a=null,onChange:i,placeholder:n,label:o,hint:r,error:s,optional:l=!1,size:d="md",disabled:c=!1,name:f,required:p,id:v,className:S,"aria-label":N,ref:_}){Ee();let w=Array.isArray(e)?e:[],R=(0,Be.useId)(),F=v??R+"-trigger",k=R+"-list",D=R+"-label",O=R+"-message",h=ne=>R+"-option-"+ne,E=n??I("aui.choose"),[y,T]=(0,Be.useState)(a),H=t!==void 0?t:y,m=w.findIndex(ne=>ne.value===H),u=w[m]??null,[g,q]=(0,Be.useState)(!1),[b,C]=(0,Be.useState)(!1),[A,L]=(0,Be.useState)(-1),[B,U]=(0,Be.useState)(null),[j,z]=(0,Be.useState)(null),[W,Y]=(0,Be.useState)(null),x=(0,Be.useRef)(null),P=(0,Be.useRef)(null),Z=(0,Be.useRef)(null),G=(0,Be.useRef)({texto:"",em:0}),Q=(0,Be.useRef)(0),ee=(0,Be.useRef)(null),he=!!s,Ve=Ja(s)?s:Ja(r)?r:null,Fe=ne=>ne>=0&&ne<w.length&&!w[ne].disabled,ae=(ne,ce)=>{for(let me=ne+ce;me>=0&&me<w.length;me+=ce)if(Fe(me))return me;return ne},ie=()=>ae(-1,1),se=()=>{let ne=ae(w.length,-1);return ne===w.length?-1:ne},Ie=()=>{c||!w.length||(clearTimeout(Q.current),b&&(ee.current?.cancel(),U(null)),C(!1),L(Fe(m)?m:ie()),q(!0))},Qe=()=>{ee.current&&(ee.current.onfinish=null),clearTimeout(Q.current),q(!1),C(!1),U(null),Y(null),z(null)},Me=(ne=!0)=>{clearTimeout(Q.current),ne&&x.current?.focus({preventScroll:!0});let ce=P.current;if(!ce||ze())return Qe();C(!0);let me=ce.offsetHeight;ee.current?.cancel(),ee.current=ce.animate([{height:me+"px"},{height:x.current.offsetHeight+"px"}],{duration:ko,easing:Mo,fill:"forwards"}),ee.current.onfinish=Qe,Q.current=setTimeout(Qe,ko*2.5)},De=ne=>{if(!Fe(ne)||b)return;let ce=w[ne],me=ce.value!==H;if(t===void 0&&T(ce.value),me&&i?.(ce.value,ce),!!g){if(L(ne),x.current?.focus({preventScroll:!0}),clearTimeout(Q.current),!me||ze())return Me();Q.current=setTimeout(Me,Yu)}};(0,Be.useEffect)(()=>()=>clearTimeout(Q.current),[]);let rt=(ne=!1)=>{let ce=x.current,me=P.current;if(!ce||!me)return;let $=ce.currentCSSZoom??1,J=ce.closest("[data-janela]")?.getBoundingClientRect(),re=fa=>({top:fa.top/$,bottom:fa.bottom/$,left:fa.left/$,right:fa.right/$}),le={...re(ce.getBoundingClientRect()),width:ce.offsetWidth,height:ce.offsetHeight},Te=re({top:Math.max(0,J?.top??0),bottom:Math.min(window.innerHeight,J?.bottom??1/0),left:Math.max(0,J?.left??0),right:Math.min(window.innerWidth,J?.right??1/0)}),Xe=le.height+Z.current.scrollHeight,Ft=Te.bottom-le.top-Pa,ta=le.bottom-Te.top-Pa,da=Ft<Math.min(Xe,le.height+160)&&ta>Ft,pa=Math.max(le.width,180),Nn=Math.min(Xe,le.height+Gu,Math.max(le.height+120,da?ta:Ft));U(fa=>({sobe:da,width:pa,height:Nn,rosto:le.height,rolavel:Xe>Nn+1&&(ne||ze()||!!fa?.rolavel),left:Math.max(Te.left+Pa,le.left+pa<=Te.right-Pa?le.left:Math.min(le.right,Te.right-Pa)-pa),...da?{bottom:window.innerHeight/$-le.bottom}:{top:le.top}}))};(0,Be.useLayoutEffect)(()=>{if(!g||b)return;let ne=P.current;ne&&"showPopover"in ne&&!ne.matches(":popover-open")&&ne.showPopover(),rt();let ce=me=>{me?.target instanceof Node&&ne?.contains(me.target)||rt()};return window.addEventListener("resize",ce),window.addEventListener("scroll",ce,!0),()=>{window.removeEventListener("resize",ce),window.removeEventListener("scroll",ce,!0)}},[g,b]);let mt=!!B;(0,Be.useLayoutEffect)(()=>{if(!g||!mt||ze())return;ee.current=P.current.animate([{height:B.rosto+"px"},{height:B.height+"px"}],{duration:wo,easing:Mo});let ne=setTimeout(()=>rt(!0),wo);return()=>clearTimeout(ne)},[g,mt]),(0,Be.useEffect)(()=>{if(!g)return;let ne=ce=>{!x.current?.contains(ce.target)&&!P.current?.contains(ce.target)&&Me(!1)};return document.addEventListener("pointerdown",ne,!0),()=>document.removeEventListener("pointerdown",ne,!0)},[g]),(0,Be.useLayoutEffect)(()=>{if(!g)return;let ne=re=>Z.current?.querySelector(`[data-index="${re}"]`),ce=ne(m),me=ne(A);ce&&z(ce.offsetTop+(ce.offsetHeight-No)/2),Y(me?{top:me.offsetTop,height:me.offsetHeight}:null);let $=Z.current,J=B?B.height-B.rosto:0;me&&J&&(me.offsetTop<$.scrollTop?$.scrollTop=me.offsetTop-2:me.offsetTop+me.offsetHeight>$.scrollTop+J&&($.scrollTop=me.offsetTop+me.offsetHeight-J+10))},[g,mt,A,m]);let gt=ne=>{let ce=Date.now(),me=G.current;me.texto=ce-me.em>700?ne:me.texto+ne,me.em=ce;let $=me.texto.toLowerCase(),J=g?A:m,re=w.length;for(let le=0;le<re;le++){let Te=(le+J+($.length===1?1:0)+re)%re;if(Fe(Te)&&String(w[Te].label).toLowerCase().startsWith($))return g?L(Te):De(Te)}},ea=ne=>{if(c)return;let ce=ne.key.length===1&&!ne.metaKey&&!ne.ctrlKey&&!ne.altKey;if(!g||b){["ArrowDown","ArrowUp","Enter"," "].includes(ne.key)?(ne.preventDefault(),Ie()):ce&&gt(ne.key);return}let me={ArrowDown:()=>L($=>ae($,1)),ArrowUp:()=>L($=>ae($,-1)),Home:()=>L(ie()),PageUp:()=>L(ie()),End:()=>L(se()),PageDown:()=>L(se()),Enter:()=>De(A),Escape:()=>{ne.stopPropagation(),Me()}}[ne.key];me?(ne.preventDefault(),me()):ne.key===" "?(ne.preventDefault(),Date.now()-G.current.em<700?gt(" "):De(A)):ne.key==="Tab"?Me(!1):ce&&gt(ne.key)},Bt=(0,Ce.jsxs)(Ce.Fragment,{children:[u?.icon&&(0,Ce.jsx)("span",{className:"ui-selc__icon","aria-hidden":"true",children:u.icon}),(0,Ce.jsx)("span",{className:"ui-selc__value","data-empty":u?void 0:"",title:typeof u?.label=="string"?u.label:void 0,children:u?u.label:E}),(0,Ce.jsx)(Xu,{})]});return(0,Ce.jsxs)("div",{className:["ui-selc",S].filter(Boolean).join(" "),"data-size":Ku.includes(d)?d:"md","data-open":g&&!b||void 0,"data-invalid":he||void 0,"data-disabled":c||void 0,children:[o!=null&&(0,Ce.jsxs)("div",{className:"ui-selc__head",children:[(0,Ce.jsx)("label",{className:"ui-selc__label",id:D,htmlFor:F,children:o}),l&&(0,Ce.jsx)("span",{className:"ui-selc__optional",children:I("aui.optional")})]}),(0,Ce.jsx)("button",{ref:ne=>{x.current=ne,typeof _=="function"?_(ne):_&&(_.current=ne)},id:F,type:"button",className:"ui-selc__trigger",role:"combobox","aria-haspopup":"listbox","aria-expanded":g&&!b,"aria-controls":k,"aria-activedescendant":g&&A>=0?h(A):void 0,"aria-label":N,"aria-labelledby":N?void 0:o!=null?D+" "+F:void 0,"aria-describedby":Ve?O:void 0,"aria-invalid":he||void 0,"aria-required":p||void 0,disabled:c,onClick:()=>g&&!b?Me():Ie(),onKeyDown:ea,children:Bt}),f&&(0,Ce.jsx)("input",{type:"hidden",name:f,value:H??""}),g&&(0,Ce.jsxs)("div",{ref:P,className:"ui-selc__list",popover:"manual","data-up":B?.sobe||void 0,"data-saindo":b||void 0,"data-rolavel":B?.rolavel&&!b||void 0,style:B?{top:B.top,bottom:B.bottom,left:B.left,width:B.width,height:B.height}:{visibility:"hidden"},onPointerDown:ne=>ne.preventDefault(),children:[(0,Ce.jsx)("div",{className:"ui-selc__rosto","aria-hidden":"true",style:{height:B?.rosto},onClick:()=>Me(),children:Bt}),(0,Ce.jsx)("div",{ref:Z,className:"ui-selc__rola",id:k,role:"listbox","aria-labelledby":o!=null?D:void 0,"aria-label":o==null?N??E:void 0,children:(0,Ce.jsxs)("span",{className:"ui-selc__corpo",role:"presentation",children:[(0,Ce.jsx)("span",{className:"ui-selc__trilho","aria-hidden":"true"}),(0,Ce.jsx)("span",{className:"ui-selc__marca","aria-hidden":"true","data-fora":j===null||m<0||void 0,style:{height:No,transform:`translateY(${j??0}px)`}}),W&&(0,Ce.jsx)("span",{className:"ui-selc__glow","aria-hidden":"true",style:{transform:`translateY(${W.top}px)`,height:W.height}}),w.map((ne,ce)=>(0,Ce.jsxs)("span",{id:h(ce),className:"ui-selc__option",role:"option","data-index":ce,"aria-selected":ce===m,"aria-disabled":ne.disabled||void 0,onPointerMove:()=>Fe(ce)&&!b&&ce!==A&&L(ce),onClick:()=>De(ce),children:[ne.icon&&(0,Ce.jsx)("span",{className:"ui-selc__icon","aria-hidden":"true",children:ne.icon}),(0,Ce.jsxs)("span",{className:"ui-selc__text",children:[(0,Ce.jsx)("span",{className:"ui-selc__option-label",children:ne.label}),ne.description&&(0,Ce.jsx)("span",{className:"ui-selc__option-hint",children:ne.description})]})]},ne.value))]})})]}),Ve&&(0,Ce.jsx)("p",{className:"ui-selc__message",id:O,"aria-live":Ja(s)?"polite":void 0,children:Ve},Ja(s)?"error":"hint")]})}var ft=V(de(),1);var vt=V(te(),1),Yt=10,Kt=12,Co=13,Zu=620,wa=(e,t,a)=>e+(t-e)*a,It=(e,t,a)=>Math.min(a,Math.max(t,e)),Ju=e=>1-(1-e)**4;function Qu(e,t,a){let i=e.length,n=[];for(let o=0;o<i;o++){let r=o?Kt+Yt:0,s=0,l=0;for(;o+s<i&&(!s||l+e[o+s]+s*Yt<=t-r-(o+s+1<i?Kt+Yt:0));)l+=e[o+s++];let d=o+s>=i,c=(t-r-(d?0:Kt+Yt)-l-(s-1)*Yt)/s,f=r,p=e.map((v,S)=>{if(S<o)return{x:0,w:Kt,h:Kt,s:S===o-1?1:0};if(S>=o+s)return{x:t-Kt,w:Kt,h:Kt,s:S===o+s?1:0};let N={x:f,w:v+c,h:a,s:1};return f+=N.w+Yt,N});if(n.push(Object.assign(p,{n:s})),d)break}return n}function el({options:e,current:t,onPick:a,size:i,kind:n,disabled:o,className:r,aoCaber:s,...l}){let d=(0,ft.useRef)(null),c=(0,ft.useRef)(null);c.current??(c.current={p:0,alvo:0,L:[],nat:[],W:0,H:0,anim:0,roda:0,dedo:null,arrastou:!1});let f=e.findIndex(h=>h.value===t),p=(0,ft.useRef)(null);p.current={options:e,ativo:f,onPick:a,aoCaber:s};let v=()=>[...d.current.querySelectorAll(":scope > .ob-fil__opt")],S=()=>c.current.L.length-1,N=()=>{let{L:h,nat:E,W:y,H:T,p:H}=c.current,m=y-2*(Kt+Yt);if(!h.length)return;let u=It(H,0,S()),g=Math.floor(u),q=Math.min(S(),g+1),b=u-g,C=H<0?-H*26:H>S()?(S()-H)*26:0;v().forEach((A,L)=>{let B=h[g][L],U=h[q][L];if(!B||!U)return;let j=wa(B.w,U.w,b),z=wa(B.h,U.h,b),W=wa(B.s,U.s,b),Y=It(j/E[L],0,1),x=A.firstElementChild,P=It(j/Math.min(E[L],m),0,1);A.style.width=`${j}px`,A.style.height=`${z}px`,A.style.transform=`translate(${wa(B.x,U.x,b)+C}px, ${(T-z)/2}px) scale(${W})`,A.style.opacity=W<.02?"0":"1",A.style.pointerEvents=W<.5?"none":"",A.toggleAttribute("data-bolinha",P<.5),x.style.transform=`translate(-50%, -50%) scale(${Y})`,x.style.opacity=It((P-.5)/.4,0,1)})},_=(h,E)=>{let y=c.current,T=y.p,H=performance.now();if(y.alvo=It(h,0,S()),cancelAnimationFrame(y.anim),E||ze()||T===y.alvo){y.p=y.alvo,N();return}let m=u=>{let g=It((u-H)/Zu,0,1);y.p=wa(T,y.alvo,Ju(g)),N(),g<1&&(y.anim=requestAnimationFrame(m))};y.anim=requestAnimationFrame(m)},w=(h,E)=>{let y=c.current,T=Math.round(y.alvo),H=y.L[T]?.n??1;if(h<0)return _(T,E);let m=It(h-1,0,S()),u=h<m+(y.L[m]?.n??1);_(h>T&&h<T+H-1?T:u?m:h,E)};(0,ft.useLayoutEffect)(()=>{let h=d.current,E=c.current,y=()=>{let m=h.clientWidth,u=h.clientHeight,g=v().map(C=>C.firstElementChild.offsetWidth+2*Co);if(!m||!g.length)return;let q=parseFloat(getComputedStyle(h).getPropertyValue("--ob-fil-px"))||14;if(g.reduce((C,A)=>C+A-2*Co+2*q,0)+(g.length-1)*Yt<=m)return p.current.aoCaber();if(m===E.W&&u===E.H&&g.join()===E.nat.join())return;let b=!E.L.length;Object.assign(E,{W:m,H:u,nat:g,L:Qu(g,m,u)}),E.alvo=It(Math.round(E.alvo),0,S()),b?w(p.current.ativo,!0):_(E.alvo,!0)};y();let T=0,H=new ResizeObserver(()=>{cancelAnimationFrame(T),T=requestAnimationFrame(y)});return H.observe(h),v().forEach(m=>H.observe(m.firstElementChild)),()=>{H.disconnect(),cancelAnimationFrame(T),cancelAnimationFrame(E.anim),clearTimeout(E.roda)}},[e.map(h=>h.value).join(`
`)]);let R=(0,ft.useRef)(t);(0,ft.useLayoutEffect)(()=>{R.current!==t&&(R.current=t,w(f),d.current.contains(document.activeElement)&&v()[f]?.focus({preventScroll:!0}))},[t]),(0,ft.useEffect)(()=>{let h=d.current,E=c.current,y=()=>{let g=It(Math.floor(E.p),0,S());return(E.L[g]?.[g]?.w??90)+Yt},T=g=>{E.arrastou=!1,!(g.button||o)&&(E.dedo={id:g.pointerId,x:g.clientX,u:g.clientX,t:g.timeStamp,v:0,anda:!1})},H=g=>{let q=E.dedo;if(!q||q.id!==g.pointerId)return;if(!q.anda){if(Math.abs(g.clientX-q.x)<6)return;q.anda=E.arrastou=!0,q.u=g.clientX,cancelAnimationFrame(E.anim);try{h.setPointerCapture(q.id)}catch{}}let b=g.clientX-q.u,C=E.p<0||E.p>S();q.v=wa(q.v,b/Math.max(1,g.timeStamp-q.t),.5),q.u=g.clientX,q.t=g.timeStamp,E.p=It(E.p-b/y()/(C?3:1),-.7,S()+.7),N()},m=g=>{let q=E.dedo;!q||q.id!==g.pointerId||(E.dedo=null,q.anda&&_(Math.round(E.p-(g.timeStamp-q.t>80?0:q.v*2.2))))},u=g=>{let q=Math.abs(g.deltaX)>Math.abs(g.deltaY)?g.deltaX:g.shiftKey?g.deltaY:0;!q||o||(g.preventDefault(),cancelAnimationFrame(E.anim),E.p=It(E.p+q/y(),-.3,S()+.3),N(),clearTimeout(E.roda),E.roda=setTimeout(()=>_(Math.round(E.p)),130))};return h.addEventListener("pointerdown",T),h.addEventListener("pointermove",H),h.addEventListener("pointerup",m),h.addEventListener("pointercancel",m),h.addEventListener("wheel",u,{passive:!1}),()=>{h.removeEventListener("pointerdown",T),h.removeEventListener("pointermove",H),h.removeEventListener("pointerup",m),h.removeEventListener("pointercancel",m),h.removeEventListener("wheel",u)}},[o]);let F=(h,E)=>{if(!c.current.arrastou){if(h.detail&&h.currentTarget.hasAttribute("data-bolinha")){let y=Math.round(c.current.alvo),T=c.current.L[y].n;return _(E<y?y-T:y+Math.max(1,T-1))}a(e[E])}},k=h=>{let E=e.filter(u=>!u.disabled),y=E.findIndex(u=>u.value===t),T=E.length;if(!T||o)return;let H={ArrowRight:1,ArrowLeft:-1,...n==="tabs"?{}:{ArrowDown:1,ArrowUp:-1}}[h.key],m=H?E[(y+H+T)%T]:h.key==="Home"?E[0]:h.key==="End"?E[T-1]:null;m&&(h.preventDefault(),m.value===t?w(f):a(m),v()[e.indexOf(m)]?.focus({preventScroll:!0}))},D=n==="tabs",O=f>=0?f:e.findIndex(h=>!h.disabled);return(0,vt.jsx)("div",{ref:d,className:["ob-fil",r].filter(Boolean).join(" "),"data-size":i,"data-disabled":o||void 0,role:D?"tablist":"radiogroup","aria-disabled":o||void 0,onKeyDown:k,...l,children:e.map((h,E)=>(0,vt.jsx)("button",{type:"button",className:"ob-fil__opt",role:D?"tab":"radio","aria-checked":D?void 0:E===f,"aria-selected":D?E===f:void 0,"aria-controls":D?h.controls:void 0,"aria-label":h.ariaLabel,"data-active":E===f||void 0,disabled:h.disabled||o,tabIndex:E===O?0:-1,onClick:y=>F(y,E),onFocus:y=>y.currentTarget.matches(":focus-visible")&&w(E),children:(0,vt.jsxs)("span",{className:"ob-fil__txt",children:[h.icon,(h.label??!h.icon)!==!1&&(0,vt.jsx)("span",{className:"ob-fil__nome",children:h.label??String(h.value)}),h.count!=null&&h.count!==""&&(0,vt.jsx)("small",{children:h.count}),h.badge]})},String(h.value)))})}function ka(e){let{options:t,value:a,defaultValue:i,onChange:n,variant:o,fullWidth:r,size:s="md",kind:l="radio",disabled:d=!1,className:c}=e,f=!r&&o!=="tray"&&o!=="underline",p=(Array.isArray(t)?t:[]).filter((k,D,O)=>k&&k.value!=null&&O.findIndex(h=>h&&h.value===k.value)===D),[v,S]=(0,ft.useState)(()=>i??p.find(k=>!k.disabled)?.value),[N,_]=(0,ft.useState)(!1),w=(0,ft.useRef)(null),R=a!==void 0?a:v,F=k=>{k!==R&&(a===void 0&&S(k),n?.(k))};return(0,ft.useLayoutEffect)(()=>{if(!f||N)return;let k=w.current?.previousElementSibling?.querySelector?.(".ui-segc__scroller");if(!k)return;let D=()=>{k.clientWidth&&k.scrollWidth>k.clientWidth+1&&_(!0)};D();let O=new ResizeObserver(D);return O.observe(k),O.observe(k.firstElementChild),()=>O.disconnect()}),f?N?(0,vt.jsx)(el,{options:p,current:R,onPick:k=>!k.disabled&&F(k.value),size:s,kind:l,disabled:d,className:c,"aria-label":e["aria-label"],"aria-labelledby":e["aria-labelledby"],aoCaber:()=>_(!1)}):(0,vt.jsxs)(vt.Fragment,{children:[(0,vt.jsx)(Ri,{...e,value:R,onChange:F}),(0,vt.jsx)("i",{ref:w,hidden:!0})]}):(0,vt.jsx)(Ri,{...e})}var sa=V(de(),1),ra=V(te(),1);function So(e){let{items:t,size:a="md",variant:i="buttons",disabled:n=!1,"aria-label":o,"aria-labelledby":r,className:s}=e,l=e.type==="single",d=(0,sa.useMemo)(()=>{let h=new Set;return(Array.isArray(t)?t:[]).filter(E=>!E||E.value==null||h.has(String(E.value))?!1:(h.add(String(E.value)),!0))},[t]),c=a==="sm"||a==="lg"?a:"md",f=i==="tray"?"tray":"buttons",[p,v]=(0,sa.useState)(()=>To(e.defaultValue)),S=e.value!==void 0,N=S?To(e.value):p,_=(0,sa.useRef)(null),[w,R]=(0,sa.useState)(null),F=h=>{let E=d.find(H=>H.value===h);if(!E||E.disabled||n)return;let y=N.includes(h),T=l?y?[]:[h]:d.map(H=>H.value).filter(H=>H===h?!y:N.includes(H));S||v(T),e.type==="single"?e.onChange?.(T[0]??null):e.onChange?.(T)},k=d.filter(h=>!h.disabled&&!n),D=k.find(h=>h.value===w)?.value??k.find(h=>N.includes(h.value))?.value??k[0]?.value,O=h=>{if(!k.length||h.altKey||h.ctrlKey||h.metaKey)return;let E=Array.from(_.current?.querySelectorAll(":scope > .ui-tglc__item:not(:disabled)")??[]),y=E.indexOf(document.activeElement);if(y<0)return;let T=_.current?getComputedStyle(_.current).direction==="rtl":!1,H=T?"ArrowLeft":"ArrowRight",m=T?"ArrowRight":"ArrowLeft",u=-1;h.key===H||h.key==="ArrowDown"?u=(y+1)%E.length:h.key===m||h.key==="ArrowUp"?u=(y-1+E.length)%E.length:h.key==="Home"?u=0:h.key==="End"&&(u=E.length-1),!(u<0)&&(h.preventDefault(),E[u].focus())};return(0,ra.jsxs)("div",{ref:_,role:"group","aria-label":o,"aria-labelledby":r,"aria-disabled":n||void 0,className:["ui-tglc",s].filter(Boolean).join(" "),"data-size":c,"data-variant":f,"data-disabled":n||void 0,onKeyDown:O,children:[(0,ra.jsx)("style",{href:"ui-toggle-group-clean",precedence:"default",children:tl}),d.map(h=>{let E=N.includes(h.value),y=h.label??(h.icon?null:String(h.value)),T=y==null;return(0,ra.jsxs)("button",{type:"button",className:"ui-tglc__item","aria-pressed":E,"aria-label":h.ariaLabel,title:T?h.ariaLabel:void 0,"data-icon-only":T||void 0,disabled:h.disabled||n,tabIndex:h.value===D?0:-1,onFocus:()=>R(h.value),onClick:()=>F(h.value),children:[h.icon!=null&&(0,ra.jsx)("span",{className:"ui-tglc__icon","aria-hidden":"true",children:h.icon}),y!=null&&(0,ra.jsx)("span",{className:"ui-tglc__label",dir:"auto",children:y})]},String(h.value))})]})}function To(e){return Array.isArray(e)?e.filter(t=>t!=null):e==null?[]:[e]}var tl=`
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
`;var Ia="http://www.w3.org/2000/svg",qi=(e,t,a,i)=>n=>{if(n<=0)return 0;if(n>=1)return 1;let o=0,r=1,s=n;for(let l=0;l<22;l++)s=(o+r)/2,3*(1-s)**2*s*e+3*(1-s)*s*s*a+s**3<n?o=s:r=s;return 3*(1-s)**2*s*t+3*(1-s)*s*s*i+s**3},al=[qi(.4,.1,.2,1),.7],il=[qi(.5,0,.2,1),.7],nl=[qi(.4,0,.5,1),.55],Lo=[al,il,nl],Qa={repouso:{comp:.18,giro:.1},espera:{comp:.27,giro:1/.6}},ol=.5,Wi={menor:90,maior:170,passo:1.1},rl=.15,sl=.45,cl=0,Ao=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,ul=e=>(1-(1-Math.min(1,e))**3)/3;function Dt(e,t,{direto:a=!1,prende:i=!1,chapado:n=!1,ritmo:o=[1,1,1]}={}){let r=[],s=e.map(m=>{let u=document.createElementNS(Ia,"svg"),g=document.createElementNS(Ia,t().raio?"circle":"line");if(u.setAttribute("class","ob-traco"),u.setAttribute("aria-hidden","true"),u.setAttribute("focusable","false"),!n){let q=document.createElementNS(Ia,"linearGradient"),b="ob-luz-"+ ++cl,C=!!t().raio;q.id=b,q.setAttribute("gradientUnits","userSpaceOnUse"),C||q.setAttribute("spreadMethod","repeat");for(let L=0;L<=12;L++){let B=L/12,U=C?(2*B-1)**2:Math.cos(Math.PI*B)**2,j=document.createElementNS(Ia,"stop");j.setAttribute("offset",B.toFixed(4)),j.setAttribute("stop-color","currentColor"),j.falta=(1-ol)*(1-U),q.append(j)}let A=document.createElementNS(Ia,"defs");A.append(q),u.append(A),g.style.stroke=`url(#${b})`,r.push(q)}return u.append(g),m.append(u),g}),l=0,d=0,c=0,f=null,p="",v=0,S=0,N=0,_=0,w=0,R=0,F=-1,k=0,D=()=>!n&&(!!Qa[p]&&!Ao()||k>0),O=()=>!n&&(k>0||R!==(D()?1:0)),h=()=>{let m=t();R!==F&&(F=R,r.forEach(u=>[...u.children].forEach(g=>g.setAttribute("stop-opacity",(1-R*g.falta).toFixed(3))))),s.forEach((u,g)=>{let q=Math.max(0,Math.min(1,d*s.length-g));if(u.style.visibility=q<.004?"hidden":"visible",u.setAttribute("stroke-width",m.grosso),m.raio){let b=m.centro,C=2*Math.PI*m.raio;if(u.setAttribute("cx",b),u.setAttribute("cy",b),u.setAttribute("r",m.raio),u.setAttribute("transform",`rotate(${(l%1*360-90).toFixed(2)} ${b} ${b})`),r[g]){let A=m.raio*Math.SQRT1_2;r[g].setAttribute("x1",b-A),r[g].setAttribute("y1",b+A),r[g].setAttribute("x2",b+A),r[g].setAttribute("y2",b-A),r[g].setAttribute("gradientTransform",`rotate(${(90-l%1*360).toFixed(2)} ${b} ${b})`)}q>.9995?u.removeAttribute("stroke-dasharray"):u.setAttribute("stroke-dasharray",(q*C).toFixed(2)+" "+C.toFixed(2))}else{if(r[g]){let A=m.comprimento+4,L=Math.max(Wi.menor,Math.min(Wi.maior,A*s.length/2));r[g].setAttribute("x1",0),r[g].setAttribute("x2",L),r[g].setAttribute("y1",0),r[g].setAttribute("y2",0),r[g].setAttribute("gradientTransform",`translate(${(w*L-g*A).toFixed(2)} 0)`)}let b=m.borda,C=m.fim??b;u.setAttribute("y1",m.alto/2),u.setAttribute("y2",m.alto/2),u.setAttribute("x1",b),u.setAttribute("x2",(b+Math.max(.01,(m.comprimento-C-b)*q+(m.fim?(C-b)*(1-q):0))).toFixed(2))}})},E=m=>{let{de:u,para:g,curva:q,dura:b}=f,C=m/b,A=q(C);if(d=u.comp+(g.comp-u.comp)*A,g.giro){let L=u.comp?Math.min(1,m/.3):1;c=u.giro+(g.giro-u.giro)*L}else{let L=u.giro*b;l=u.ini+L*ul(C)+(g.ini-u.ini-L/3)*A,c=C>=1?0:u.giro*(1-Math.min(1,C))**2}},y=()=>{v||(N=0,v=requestAnimationFrame(H))},T=()=>{if(clearTimeout(S),f){let m=f.para;d=m.comp,l=m.giro?0:m.ini,c=0}l%=1,f=null,h(),O()&&y()},H=m=>{v=0,_++;let u=N?Math.min(.1,(m-N)/1e3):0;if(N=m,f&&(f.s+=u,E(f.s),f.s>=Math.max(f.dura,.3))){let g=f.para;if(!g.giro)return T();f=null,c=g.giro}c&&(!f||f.para.giro)&&(l+=c*u),O()&&(k=Math.max(0,k-u),w=(w+Wi.passo*u)%1,R=D()?Math.min(1,R+u/rl):Math.max(0,R-u/sl)),h(),(f||c||O())&&(v=requestAnimationFrame(H))};return{desenha:h,vai(m){if(m===p)return;p=m;let u=m==="cheio"?1:m==="nada"?0:Qa[m]?.comp??Math.max(0,Math.min(1,m)),g=u<d?2:Qa[m]?0:1,q=Lo[g][0],b=Lo[g][1]*o[g],C=l+c*b/3,A={comp:u,giro:Qa[m]?.giro??0,ini:m==="nada"||i?C:Math.ceil(C-1e-6)};if(f={de:{ini:l,comp:d,giro:c},para:A,curva:q,dura:b,s:0},Ao()||document.hidden)return k=0,R=D()?1:0,T();if(k=a?.35:b,a)return T();y();let L=_;clearTimeout(S),S=setTimeout(()=>{_===L&&(k=0,R=D()?1:0,T())},600)},fim(){cancelAnimationFrame(v),clearTimeout(S),s.forEach(m=>m.parentNode.remove())}}}var Qt=null,et=null,zo=0,Ui=0,$i=null,ji=e=>(e??"").replace(/\s+/g," ").trim(),ll=e=>[e,...e.querySelectorAll("*")].some(t=>t.scrollWidth>t.clientWidth+1&&t.clientWidth>0&&getComputedStyle(t).overflowX!=="visible"),dl=(e,t)=>ji(e.textContent).includes(ji(t))&&!ll(e);function Ro(e){let t=e.getAttribute("title");e.removeAttribute("title"),e.dataset.dica=t,t&&!e.hasAttribute("aria-label")&&!e.hasAttribute("aria-labelledby")&&!ji(e.textContent)&&e.setAttribute("aria-label",t)}function Po(e){let t=e.getBoundingClientRect(),a=et.offsetWidth,i=et.offsetHeight,n=10,o=8,r=t.top-n-i>=o;et.dataset.side=r?"top":"bottom",et.style.top=Math.round(r?t.top-n-i:t.bottom+n)+"px",et.style.left=Math.round(Math.min(Math.max(o,t.left+t.width/2-a/2),document.documentElement.clientWidth-o-a))+"px"}function pl(){let e=Qt,t=e?.dataset.dica;!t||!e.isConnected||dl(e,t)||e.getAttribute("aria-expanded")==="true"||(et=document.createElement("span"),et.className="ui-tipc ob-nota",et.setAttribute("popover","manual"),et.setAttribute("aria-hidden","true"),Date.now()<Ui&&(et.dataset.instant=""),et.textContent=t,(e.closest(".ob")??document.body).appendChild(et),et.showPopover?.(),Po(e))}function ei(){clearTimeout(zo),et&&(et.remove(),et=null,Ui=Date.now()+300)}function Vi(){ei(),$i?.disconnect(),Qt=null}function fl(e){Qt&&!(Qt.isConnected&&Qt.contains(e.target))&&Vi();let t=e.target.closest?.("[title], [data-dica]");if(!(!t||t===Qt||!t.closest(".ob"))){Qt&&Vi();for(let a=t;a&&a.nodeType===1;a=a.parentElement)a.hasAttribute("title")&&Ro(a);e.pointerType==="touch"||t.closest(".ob-dica")||(Qt=t,$i=new MutationObserver(()=>{t.hasAttribute("title")&&(Ro(t),et&&(et.textContent=t.dataset.dica,Po(t)))}),$i.observe(t,{attributes:!0,attributeFilter:["title"]}),zo=setTimeout(pl,Date.now()<Ui?0:500))}}typeof document=="object"&&typeof document.addEventListener=="function"&&typeof MutationObserver=="function"&&!globalThis.__obDica&&(globalThis.__obDica=!0,document.addEventListener("pointerover",fl,!0),document.documentElement?.addEventListener("pointerleave",Vi),document.addEventListener("pointerdown",ei,!0),document.addEventListener("scroll",ei,!0),document.addEventListener("keydown",ei,!0));var Ki="data-ponteiro",ml=["Shift","Control","Alt","Meta","CapsLock"];if(typeof document<"u"){let e=document.documentElement;e.setAttribute(Ki,""),addEventListener("pointerdown",()=>e.setAttribute(Ki,""),!0),addEventListener("keydown",t=>{!ml.includes(t.key)&&!t.metaKey&&!t.ctrlKey&&e.removeAttribute(Ki)},!0)}var M=V(te(),1),ot={search:()=>(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("circle",{cx:"11",cy:"11",r:"6.5"}),(0,M.jsx)("path",{d:"m20 20-4.2-4.2"})]}),key:()=>(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("circle",{cx:"8",cy:"15.5",r:"4"}),(0,M.jsx)("path",{d:"M11 12.5 20 3.5M16 7.5l3 3M13.5 10l2 2"})]}),lock:()=>(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("rect",{x:"5",y:"11",width:"14",height:"10",rx:"2.5"}),(0,M.jsx)("path",{d:"M8 11V8a4 4 0 0 1 8 0v3"})]}),card:()=>(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2.5"}),(0,M.jsx)("path",{d:"M3 10h18M7 15h4"})]}),note:()=>(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("path",{d:"M7 3h8l4 4v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"}),(0,M.jsx)("path",{d:"M9 11h6M9 15h4"})]}),identity:()=>(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2.5"}),(0,M.jsx)("circle",{cx:"9",cy:"11",r:"2"}),(0,M.jsx)("path",{d:"M6 16a3 3 0 0 1 6 0M15 10h3M15 14h3"})]}),person:()=>(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("circle",{cx:"12",cy:"8",r:"3.5"}),(0,M.jsx)("path",{d:"M5 20a7 7 0 0 1 14 0"})]}),passkey:()=>(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("circle",{cx:"9",cy:"8",r:"3.5"}),(0,M.jsx)("path",{d:"M2.5 20a6.5 6.5 0 0 1 10-5.4"}),(0,M.jsx)("circle",{cx:"18",cy:"13",r:"2.5"}),(0,M.jsx)("path",{d:"M18 15.5V21l1.5-1.5"})]}),terminal:()=>(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2.5"}),(0,M.jsx)("path",{d:"m7 10 3 2.5L7 15M12.5 15H17"})]}),copy:()=>(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("rect",{x:"8",y:"8",width:"12",height:"12",rx:"2.5"}),(0,M.jsx)("path",{d:"M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"})]}),eye:()=>(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}),(0,M.jsx)("circle",{cx:"12",cy:"12",r:"3"})]}),"eye-off":()=>(0,M.jsx)(M.Fragment,{children:(0,M.jsx)("path",{d:"M4 4l16 16M10 5.7a9.4 9.4 0 0 1 2-.2c6 0 9.500 6.500 9.500 6.500a15.800 15.800 0 0 1-2.700 3.400M6.400 7.500A15.600 15.600 0 0 0 2.500 12S6 18.500 12 18.500a9.300 9.300 0 0 0 3.600-.700"})}),refresh:()=>(0,M.jsx)(M.Fragment,{children:(0,M.jsx)("path",{d:"M20 11a8 8 0 0 0-14.500-3.500L4 9M4 4v5h5M4 13a8 8 0 0 0 14.500 3.500L20 15M20 20v-5h-5"})}),star:()=>(0,M.jsx)(M.Fragment,{children:(0,M.jsx)("path",{d:"m12 3.500 2.600 5.300 5.900.900-4.300 4.100 1 5.800L12 16.900l-5.200 2.700 1-5.800L3.500 9.700l5.900-.900z"})}),shield:()=>(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("path",{d:"M12 3 5 6v5.500c0 4.300 2.900 7.900 7 9.500 4.100-1.600 7-5.200 7-9.500V6z"}),(0,M.jsx)("path",{d:"m9 12 2.200 2.200L15 10.500"})]}),plus:()=>(0,M.jsx)(M.Fragment,{children:(0,M.jsx)("path",{d:"M12 5v14M5 12h14"})}),"chevron-down":()=>(0,M.jsx)(M.Fragment,{children:(0,M.jsx)("path",{d:"m6 9 6 6 6-6"})}),back:()=>(0,M.jsx)(M.Fragment,{children:(0,M.jsx)("path",{d:"m15 6-6 6 6 6"})}),settings:()=>(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("circle",{cx:"12",cy:"12",r:"3"}),(0,M.jsx)("path",{d:"M12 2.5v3M12 18.5v3M21.5 12h-3M5.5 12h-3M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1M18.7 18.7l-2.1-2.1M7.4 7.4 5.3 5.3"})]}),vault:()=>(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2.5"}),(0,M.jsx)("circle",{cx:"12",cy:"12",r:"3"}),(0,M.jsx)("path",{d:"M12 9V7.500M12 16.500V15"})]}),open:()=>(0,M.jsx)(M.Fragment,{children:(0,M.jsx)("path",{d:"M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"})}),alert:()=>(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("path",{d:"M12 4 2.500 20h19z"}),(0,M.jsx)("path",{d:"M12 10v4.500M12 17.500v.100"})]}),check:()=>(0,M.jsx)(M.Fragment,{children:(0,M.jsx)("path",{d:"m5 12.500 4.500 4.500L19 7.500"})}),backspace:()=>(0,M.jsx)(M.Fragment,{children:(0,M.jsx)("path",{d:"M9 5.500h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9a2 2 0 0 1-1.560-.75L3 12l4.440-5.750A2 2 0 0 1 9 5.500zM11.700 9.700l4.600 4.600M16.300 9.700l-4.600 4.600"})}),x:()=>(0,M.jsx)(M.Fragment,{children:(0,M.jsx)("path",{d:"M6 6l12 12M18 6 6 18"})}),minus:()=>(0,M.jsx)(M.Fragment,{children:(0,M.jsx)("path",{d:"M5 12h14"})}),square:()=>(0,M.jsx)(M.Fragment,{children:(0,M.jsx)("rect",{x:"5",y:"5",width:"14",height:"14",rx:"1.500"})}),fingerprint:()=>(0,M.jsx)(M.Fragment,{children:(0,M.jsx)("path",{d:"M7 4.800A9 9 0 0 1 21 12v2M3.600 9A9 9 0 0 0 3 12v3M8 19a8 8 0 0 1-.500-3v-4a4.500 4.500 0 0 1 9 0v2a12 12 0 0 1-1 5M12 12v3a10 10 0 0 0 .800 4"})}),face:()=>(0,M.jsx)(M.Fragment,{children:(0,M.jsx)("path",{d:"M3.5 8V6.5a3 3 0 0 1 3-3H8M16 3.5h1.5a3 3 0 0 1 3 3V8M20.5 16v1.5a3 3 0 0 1-3 3H16M8 20.5H6.5a3 3 0 0 1-3-3V16M8 8.8v1.5M16 8.8v1.5M12.4 9v3.4a.8.8 0 0 1-.8.8h-.3M8.7 15.8a4.7 4.7 0 0 0 6.6 0"})}),share:()=>(0,M.jsx)(M.Fragment,{children:(0,M.jsx)("path",{d:"M12 15V3.500M8 7l4-3.500L16 7M5 12v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"})}),edit:()=>(0,M.jsx)(M.Fragment,{children:(0,M.jsx)("path",{d:"M4 20h4L19 9l-4-4L4 16zM13.500 6.500l4 4"})}),all:()=>(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("rect",{x:"3",y:"3",width:"7.500",height:"7.500",rx:"2"}),(0,M.jsx)("rect",{x:"13.500",y:"3",width:"7.500",height:"7.500",rx:"2"}),(0,M.jsx)("rect",{x:"3",y:"13.500",width:"7.500",height:"7.500",rx:"2"}),(0,M.jsx)("rect",{x:"13.500",y:"13.500",width:"7.500",height:"7.500",rx:"2"})]}),wand:()=>(0,M.jsx)(M.Fragment,{children:(0,M.jsx)("path",{d:"M4 20 15 9M13 7l4 4M17.500 3v3M16 4.500h3M20 10v2M19 11h2"})}),archive:()=>(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("rect",{x:"3",y:"4",width:"18",height:"5",rx:"1.500"}),(0,M.jsx)("path",{d:"M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4"})]}),trash:()=>(0,M.jsx)(M.Fragment,{children:(0,M.jsx)("path",{d:"M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M10 11v6M14 11v6"})}),tag:()=>(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("path",{d:"M3 12V5a2 2 0 0 1 2-2h7l9 9-9 9z"}),(0,M.jsx)("circle",{cx:"8",cy:"8",r:"1.500"})]}),people:()=>(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("circle",{cx:"9",cy:"8",r:"3.500"}),(0,M.jsx)("path",{d:"M2.500 20a6.500 6.500 0 0 1 13 0M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.500a6.500 6.500 0 0 1 3.500 5.500"})]}),history:()=>(0,M.jsx)(M.Fragment,{children:(0,M.jsx)("path",{d:"M3.500 12a8.500 8.500 0 1 0 2.700-6.200L3.500 8M3.500 3.500V8H8M12 7.500V12l3 2"})}),link:()=>(0,M.jsx)(M.Fragment,{children:(0,M.jsx)("path",{d:"M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"})}),globe:()=>(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("circle",{cx:"12",cy:"12",r:"9"}),(0,M.jsx)("path",{d:"M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"})]}),download:()=>(0,M.jsx)(M.Fragment,{children:(0,M.jsx)("path",{d:"M12 3.500V15M8 11.500l4 3.500 4-3.500M5 20h14"})}),device:()=>(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("rect",{x:"3",y:"4",width:"18",height:"12",rx:"2"}),(0,M.jsx)("path",{d:"M8 20h8M12 16v4"})]}),bolt:()=>(0,M.jsx)(M.Fragment,{children:(0,M.jsx)("path",{d:"M13 3 5 13.500h6L10 21l8-10.500h-6z"})}),ship:()=>(0,M.jsx)(M.Fragment,{children:(0,M.jsx)("path",{d:"M12 3.600 18.600 20 12 16.600 5.400 20z",fill:"currentColor"})}),snake:()=>(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("path",{d:"M4 19.500h11.500a3.750 3.750 0 0 0 0-7.500h-7a3.750 3.750 0 0 1 0-7.500H16"}),(0,M.jsx)("circle",{cx:"19",cy:"4.500",r:"1.800",fill:"currentColor"})]}),volume:()=>(0,M.jsx)(M.Fragment,{children:(0,M.jsx)("path",{d:"M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9.200a4 4 0 0 1 0 5.600M18 6.700a7.500 7.500 0 0 1 0 10.600"})}),"volume-off":()=>(0,M.jsx)(M.Fragment,{children:(0,M.jsx)("path",{d:"M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"})}),more:()=>(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("circle",{cx:"5",cy:"12",r:"1.200"}),(0,M.jsx)("circle",{cx:"12",cy:"12",r:"1.200"}),(0,M.jsx)("circle",{cx:"19",cy:"12",r:"1.200"})]}),clip:()=>(0,M.jsx)(M.Fragment,{children:(0,M.jsx)("path",{d:"M20 11.500 12.500 19a5 5 0 0 1-7-7L13 4.500a3.500 3.500 0 0 1 5 5L10.500 17a2 2 0 0 1-3-3L14 7.500"})}),fill:()=>(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("rect",{x:"2",y:"5.5",width:"20",height:"13",rx:"4"}),(0,M.jsx)("circle",{cx:"7.500",cy:"12",r:"1.300",fill:"currentColor",stroke:"none"}),(0,M.jsx)("circle",{cx:"11.700",cy:"12",r:"1.300",fill:"currentColor",stroke:"none"}),(0,M.jsx)("path",{d:"M16.500 9.500v5"})]}),scan:()=>(0,M.jsx)(M.Fragment,{children:(0,M.jsx)("path",{d:"M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M4 12h16"})}),"arrow-right":()=>(0,M.jsx)(M.Fragment,{children:(0,M.jsx)("path",{d:"M5 12h14M13 6l6 6-6 6"})}),bell:()=>(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("path",{d:"M6 15.500V10a6 6 0 0 1 12 0v5.500l1.500 1.500h-15z"}),(0,M.jsx)("path",{d:"M10 20h4"})]}),pin:()=>(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("path",{d:"M12 21c-4-4.400-6.500-7.700-6.500-11.500a6.500 6.500 0 0 1 13 0c0 3.800-2.500 7.100-6.500 11.500z"}),(0,M.jsx)("circle",{cx:"12",cy:"9.5",r:"2.3"})]}),camera:()=>(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("path",{d:"M5.500 7.300h2.200L9.300 5h5.400l1.600 2.300h2.200A2.500 2.500 0 0 1 21 9.800v6.700a2.500 2.500 0 0 1-2.500 2.500h-13A2.500 2.500 0 0 1 3 16.500V9.800a2.500 2.500 0 0 1 2.500-2.500z"}),(0,M.jsx)("circle",{cx:"12",cy:"12.8",r:"3.2"})]}),sun:()=>(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("circle",{cx:"12",cy:"12",r:"4"}),(0,M.jsx)("path",{d:"M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M18.400 5.600 17 7M7 17l-1.400 1.400"})]}),moon:()=>(0,M.jsx)(M.Fragment,{children:(0,M.jsx)("path",{d:"M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z"})})},ti={search:[.25,.25],key:[0,-.5],lock:[0,.5],person:[0,.25],passkey:[-.5,.75],check:[0,.24],fingerprint:[0,-.86],share:[0,-.23],edit:[-.51,.5],wand:[.5,-.49],trash:[-.07,.5],people:[0,.25],download:[.04,-.25],bolt:[-.5,0],clip:[.25,-.27],moon:[-.34,.34]};var Ho=V(de(),1),K=V(te(),1);function tt({name:e,size:t=16,...a}){let i=ot[e];if(!i)return null;let[n,o]=ti[e]??[0,0];return(0,K.jsx)("svg",{width:t,height:t,viewBox:`${n} ${o} 24 24`,fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",...a,children:i()},e)}var Bo=Object.keys(ot),Da=(e,t)=>e==="blipen"?(0,K.jsx)(Gi,{size:t??14}):typeof e=="string"?(0,K.jsx)(tt,{name:e,size:t}):e,gl=e=>{e.preventDefault(),e.stopPropagation()};function Yi({icon:e,iconRight:t,loading:a,onClick:i,...n}){let o=a?{"data-loading":!0,"aria-busy":!0,"aria-disabled":!0}:null;return(0,K.jsx)(ia,{icon:a&&e?(0,K.jsx)(Xi,{size:18}):Da(e),iconRight:Da(t),onClick:a?gl:i,...n,...o})}function Fo({icon:e,...t}){return(0,K.jsx)(Ut,{icon:Da(e),...t})}function Oo({children:e,...t}){let a=(0,ve.isValidElement)(e)?e:Ho.Children.toArray(e)[0]??e,i=(0,ve.isValidElement)(a)&&typeof a.type!="string";return(0,K.jsx)(bo,{...t,children:i?(0,K.jsx)("span",{className:"ob-dica",children:a}):a})}function Wo({icon:e,...t}){return(0,K.jsx)(ha,{icon:Da(e,12),...t})}function qo({icon:e,...t}){return(0,K.jsx)(to,{icon:e===void 0?void 0:Da(e,20),...t})}var hl=260,Io=e=>e!=null&&typeof e!="boolean"&&e!=="";function ca(e){return function(a){let{error:i,hint:n,className:o}=a,r=Io(i),s=(0,ve.useRef)(null),[l,d]=(0,ve.useState)(r),[c,f]=(0,ve.useState)(!1);return r&&(s.current=i),l!==r&&(d(r),f(l&&!r&&!i&&!Io(n))),(0,ve.useEffect)(()=>{if(!c)return;let p=setTimeout(()=>f(!1),hl);return()=>clearTimeout(p)},[c]),(0,K.jsx)(e,{...a,error:c?s.current:i,className:[o,c&&"ob-fechando"].filter(Boolean).join(" ")||void 0})}}var bl=ca(ho),$o=ca(go),jo=ca(Eo),Vo=ca(ro),Uo=ca(mo),Ko=ca(ao),Yo=ca(qn);function Go({prefixIcon:e,suffixIcon:t,prefix:a,suffix:i,...n}){return(0,K.jsx)(bl,{prefix:e?(0,K.jsx)(tt,{name:e}):a,suffix:t?(0,K.jsx)(tt,{name:t}):i,...n})}function Xo(e){let t=(0,ve.useRef)(null),a=e.type==="single"&&e.variant==="tray";return(0,ve.useLayoutEffect)(()=>{let i=t.current?.querySelector(".ui-tglc");if(!a||!i)return;let n=document.createElement("span");n.className="ob-peca",n.setAttribute("aria-hidden","true");let o=null,r=()=>{let d=i.querySelector('.ui-tglc__item[aria-pressed="true"]');if(!d){n.dataset.fora="",o=null;return}let c=d.offsetLeft,f=i.clientWidth-c-d.offsetWidth;n.dataset.lado=o===null?"":c>o?"direita":c<o?"esquerda":n.dataset.lado,n.style.left=c+"px",n.style.right=f+"px",delete n.dataset.fora,o=c};i.dataset.desliza="",i.append(n),r();let s=new MutationObserver(r),l=new ResizeObserver(r);return s.observe(i,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["aria-pressed"]}),l.observe(i),()=>{s.disconnect(),l.disconnect(),n.remove(),delete i.dataset.desliza}},[a]),(0,K.jsx)("span",{ref:t,style:{display:"contents"},children:(0,K.jsx)(So,{...e})})}function Gi({size:e=16,...t}){return(0,K.jsxs)("svg",{viewBox:"8 6 31.5 36",width:e*31.5/36,height:e,fill:"currentColor",role:"img","aria-label":"Blipen",style:{display:"block",flex:"none"},...t,children:[(0,K.jsx)("rect",{x:"8",y:"6",width:"12",height:"36",rx:"3"}),(0,K.jsx)("path",{d:"M25 6h5a8 8 0 0 1 0 16h-5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z",opacity:".42"}),(0,K.jsx)("path",{d:"M25 25h6a8.5 8.5 0 0 1 0 17h-6a2 2 0 0 1-2-2V27a2 2 0 0 1 2-2z"})]})}function Zo({initial:e,icon:t,src:a,size:i="md"}){let n=i==="lg"?30:i==="sm"?18:22,o="ob-tile ob-tile--mark"+(i!=="md"?" ob-tile--"+i:"");return(0,K.jsx)("span",{className:o,"aria-hidden":"true",children:a?(0,K.jsx)("img",{src:a,alt:"",width:n,height:n}):t?(0,K.jsx)(tt,{name:t,size:n}):e})}function Jo(e,t,a){let i=(0,ve.useRef)(null);(0,ve.useLayoutEffect)(()=>{let n=i.current=a(e.current),o=new ResizeObserver(()=>n.desenha());return o.observe(e.current),()=>{o.disconnect(),n.fim(),i.current=null}},[]),(0,ve.useLayoutEffect)(()=>{i.current?.vai(t)},[t])}function ii({destino:e,size:t,raio:a,grosso:i,classe:n="",prende:o,chapado:r,ritmo:s}){let l=(0,ve.useRef)(null);return Jo(l,e,d=>Dt([d],()=>({raio:a,grosso:i,centro:t/2}),{prende:o,chapado:r,ritmo:s})),(0,K.jsx)("span",{ref:l,className:"ob-anel "+n,"aria-hidden":"true",style:{"--anel":t+"px"}})}function Xi({size:e=18,label:t,className:a,...i}){return(0,K.jsx)("span",{...i,className:["ob-giro",a].filter(Boolean).join(" "),...t?{role:"status","aria-label":t}:{"aria-hidden":!0},children:(0,K.jsx)(ii,{destino:"espera",size:e,raio:e*.36,grosso:Math.max(2,e*.11)},e)})}var Qo=e=>({comprimento:e.clientWidth,alto:e.clientHeight,grosso:4,borda:e.clientHeight/2});function er({value:e,max:t=100,label:a,valueText:i,showValue:n=!0,hint:o,className:r,"aria-label":s,...l}){Ee();let d=(0,ve.useRef)(null),c=(0,ve.useId)(),f=Number(t)>0?Number(t):100,p=e==null||e===""||Number.isNaN(Number(e)),v=p?0:Math.max(0,Math.min(1,Number(e)/f)),S=i??$e(v,{style:"percent",maximumFractionDigits:0});return Jo(d,p?"nada":v,N=>Dt([N],()=>Qo(N))),(0,K.jsxs)("div",{...l,className:["ob-barra",r].filter(Boolean).join(" "),"data-espera":p||void 0,children:[a!=null&&(0,K.jsxs)("div",{className:"ob-barra__topo",children:[(0,K.jsx)("span",{id:c,children:a}),n&&!p&&(0,K.jsx)("span",{className:"ob-barra__valor","aria-hidden":"true",children:S})]}),(0,K.jsx)("div",{ref:d,className:"ob-barra__trilho",role:"progressbar","aria-label":a==null?s:void 0,"aria-labelledby":a!=null?c:void 0,"aria-valuemin":0,"aria-valuemax":f,"aria-valuenow":p?void 0:Math.max(0,Math.min(f,Number(e))),"aria-valuetext":p?void 0:String(S),"aria-describedby":o!=null?c+"-dica":void 0}),o!=null&&(0,K.jsx)("p",{id:c+"-dica",className:"ob-barra__dica",children:o})]})}function tr(e){let t=(0,ve.useRef)(null);return(0,ve.useLayoutEffect)(()=>{let a=t.current.querySelector(".ui-progressc__bar"),i=Dt([a],()=>Qo(a)),n=()=>i.vai(Number(a.getAttribute("aria-valuenow"))/(Number(a.getAttribute("aria-valuemax"))||1));n();let o=new MutationObserver(n),r=new ResizeObserver(()=>i.desenha());return o.observe(a,{attributes:!0,attributeFilter:["aria-valuenow","aria-valuemax"]}),r.observe(a),()=>{o.disconnect(),r.disconnect(),i.fim()}},[]),(0,K.jsx)("div",{ref:t,className:"ob-etapas",children:(0,K.jsx)(uo,{...e})})}function ar({value:e,max:t=100,caption:a,state:i="idle",icon:n="fingerprint",label:o,onClick:r}){let s=e!=null,l=s?Math.min(1,Math.max(0,Number(e)/Number(t)||0)):i==="done"?"cheio":i==="reading"?"espera":"repouso",d=(0,K.jsx)(ii,{destino:l,size:184,raio:80,grosso:4.6,classe:"ob-anel--dial"});return s?(0,K.jsxs)("div",{className:"ob-dial ob-dial--gauge",role:"img","aria-label":o??e+" / "+t,children:[d,(0,K.jsxs)("span",{className:"ob-dial__knob",children:[(0,K.jsx)("strong",{children:e},e),a?(0,K.jsx)("small",{children:a}):null]})]}):(0,K.jsxs)("button",{type:"button",className:"ob-dial","data-state":i,"aria-label":o,"aria-busy":i==="reading"||void 0,onClick:r,children:[d,(0,K.jsxs)("span",{className:"ob-dial__knob",children:[(0,K.jsx)("span",{className:"ob-dial__icone",children:(0,K.jsx)(tt,{name:n,size:44})}),(0,K.jsx)("span",{className:"ob-dial__certo",children:(0,K.jsx)(tt,{name:"check",size:44})})]})]})}var vl=[.36,.72,.78];function Zi({state:e="idle",icon:t="arrow-right",label:a,onClick:i}){let[n,o]=(0,ve.useState)(!0);(0,ve.useEffect)(()=>{if(e==="idle")return o(!0);if(o(!1),e!=="done")return;let s=setTimeout(()=>o(!0),1010);return()=>clearTimeout(s)},[e]);let r=e==="idle"||e==="done"&&n;return(0,K.jsxs)("button",{type:"button",className:"ob-next","data-ocupado":r?void 0:"","aria-label":a,"aria-busy":e==="reading"||void 0,onClick:i,children:[(0,K.jsx)(ii,{chapado:!0,destino:r?"nada":e==="done"?"cheio":"espera",size:84,raio:40,grosso:3.4,classe:"ob-anel--fora",prende:!0,ritmo:vl}),(0,K.jsx)(tt,{name:t,size:22,strokeWidth:"2.2"})]})}function ir({theme:e="light",label:t,onChange:a,egg:i}){let n=!!i||e==="dark";return(0,K.jsx)("button",{type:"button",className:"ob-theme",role:"switch","aria-checked":n,"aria-label":t,onClick:o=>a&&_a(()=>a(n?"light":"dark"),o.currentTarget),children:(0,K.jsx)("span",{children:i?(0,K.jsx)(tt,{name:i,size:14,strokeWidth:"2.2"}):(0,K.jsx)(tt,{name:n?"moon":"sun",size:14,strokeWidth:"2.2"})})})}var xl={duration:340,easing:"cubic-bezier(0.22, 1, 0.36, 1)"},_l=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Do=new WeakMap;function nr(e,t,a){(0,ve.useLayoutEffect)(()=>{let i=e.current,n=i?.closest(a);if(!t||!n)return;let o=Do.get(n);if(Do.set(n,i),!o||o===i||!o.isConnected||_l()||!i.animate)return;let r=o.getBoundingClientRect();o.getAnimations?.().forEach(f=>f.cancel());let s=i.getBoundingClientRect();if(!r.width||!s.width)return;let l=s.width/i.offsetWidth||1,d=(r.left-s.left)/l,c=(r.top-s.top)/l;i.animate([{transform:`translate(${d}px, ${c}px)`,width:r.width/l+"px"},{transform:"none",width:i.offsetWidth+"px"}],xl)},[t])}function or(e){let t=(0,ve.useRef)(null),a=(0,ve.useRef)(null);return(0,ve.useLayoutEffect)(()=>{let i=t.current,n=a.current,o=null,r=null,s=()=>{let c=i.querySelector('[aria-selected="true"] > .ui-tvc__row'),f=c&&c.offsetHeight>0&&!c.closest(".ui-tvc__fold:not([data-open])");if(n.dataset.visivel=f?"sim":"nao",!f){o=null;return}let p=i.getBoundingClientRect().width/i.offsetWidth||1,v=Math.round((c.getBoundingClientRect().top-i.getBoundingClientRect().top)/p);if(c===o&&v===r)return;let S=o&&c!==o;n.style.transitionProperty=S?"":"opacity",n.style.height=c.offsetHeight+"px",n.style.transform=`translateY(${v}px)`,o=c,r=v};s();let l=new MutationObserver(s);l.observe(i,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["aria-selected","data-open"]});let d=new ResizeObserver(s);return d.observe(i),()=>{l.disconnect(),d.disconnect()}},[]),(0,K.jsxs)("div",{ref:t,className:"ob-arvore",children:[(0,K.jsx)("span",{ref:a,className:"ob-arvore__marca","aria-hidden":"true"}),(0,K.jsx)(vo,{...e})]})}function rr({icon:e,label:t,current:a=!1,badge:i,onClick:n,...o}){let r=(0,ve.useRef)(null);return nr(r,a,".ob-tabbar, nav"),(0,K.jsxs)("button",{type:"button",className:"ob-tab","aria-current":a?"page":void 0,onClick:n,...o,children:[(0,K.jsx)("span",{ref:r,className:"ob-marca","aria-hidden":"true"}),(0,K.jsxs)("span",{className:"ob-tab__icon",children:[(0,K.jsx)(tt,{name:e,size:20}),i!=null&&i!==""&&(0,K.jsx)("span",{className:"ob-tab__badge",children:(0,K.jsx)(ha,{tone:"warning",count:Number(i)})})]}),(0,K.jsx)("span",{className:"ob-tab__label",children:t})]})}function sr({icon:e,label:t,count:a,current:i=!1,href:n="#",children:o,...r}){let s=(0,ve.useRef)(null);return nr(s,i,"nav, aside, .ob-shell__side, .ob-settings__nav, .ob-card"),(0,K.jsxs)("a",{className:"ob-nav",href:n,"aria-current":i?"page":void 0,...r,children:[(0,K.jsx)("span",{ref:s,className:"ob-marca","aria-hidden":"true"}),e&&(0,K.jsx)(tt,{name:e}),(0,K.jsx)("span",{className:"ob-nav__label",children:t??o}),a!=null&&(0,K.jsx)("span",{className:"ob-nav__count",children:a})]})}function Ji(e){let[t,a]=(0,ve.useState)(e),[i,n]=(0,ve.useState)(!1);return t!==e&&(a(e),n(!0)),i}function ai({icon:e="bell",on:t=!1,count:a,done:i=!1,className:n,...o}){let r=Ji(t);return(0,K.jsxs)("span",{...o,className:["ob-dial ob-sinal",n].filter(Boolean).join(" "),"data-state":i?"done":"idle","data-icone":e,"data-on":t||void 0,"data-acorda":t&&r||void 0,"aria-hidden":"true",children:[(0,K.jsx)(ii,{destino:i?"cheio":"nada",size:184,raio:80,grosso:4.6,classe:"ob-anel--dial"}),(0,K.jsxs)("span",{className:"ob-dial__knob",children:[(0,K.jsx)("span",{className:"ob-sinal__luz"}),(0,K.jsx)("span",{className:"ob-dial__icone",children:(0,K.jsx)(tt,{name:e,size:44})}),(0,K.jsx)("span",{className:"ob-dial__certo",children:(0,K.jsx)(tt,{name:"check",size:44})}),e==="pin"&&(0,K.jsx)("span",{className:"ob-sinal__onda"}),a!=null&&(0,K.jsx)("span",{className:"ob-sinal__conta",children:a})]})]})}function Qi({icon:e,label:t,allowed:a=!1,busy:i=!1,disabled:n,allowedText:o,notAllowedText:r,onChange:s,className:l,...d}){Ee();let c=i?I("aui.perm.waiting"):a?o??I("aui.perm.allowed"):r??I("aui.perm.notAllowed"),f=Ji(c);return(0,K.jsxs)("div",{...d,className:["ob-permissao",l].filter(Boolean).join(" "),"data-allowed":a||void 0,"data-disabled":n||void 0,children:[e&&(0,K.jsx)(tt,{name:e,size:18}),(0,K.jsx)(Pi,{placement:"end",label:t,description:(0,K.jsx)("span",{className:"ob-permissao__estado","data-entra":f||void 0,children:c},c),checked:a,disabled:n,"aria-busy":i||void 0,onChange:p=>!i&&s?.(p.target.checked)})]})}function en({step:e=1,total:t,className:a,...i}){return Ee(),(0,K.jsx)("span",{role:"img","aria-label":I("aui.step",{step:e,total:t}),...i,className:["ob-pontos",a].filter(Boolean).join(" "),children:Array.from({length:t},(n,o)=>(0,K.jsx)("i",{"data-atual":o+1===e||void 0},o))})}function cr({steps:e,granted:t,defaultGranted:a=[],defaultStep:i=1,onChange:n,onRequest:o,onSkip:r,onDone:s,doneTitle:l,doneText:d,className:c,style:f,"aria-label":p}){Ee();let v=e.length,[S,N]=(0,ve.useState)(a),[_,w]=(0,ve.useState)(i),[R,F]=(0,ve.useState)([]),k=t??S,D=(0,ve.useRef)(k),O=(0,ve.useRef)(new Set);(0,ve.useLayoutEffect)(()=>{D.current=k},[k]);let h=Math.max(1,Math.min(v+1,_)),E=h>v,y=Ji(h),T=(g,q)=>{let b=D.current.filter(C=>C!==g).concat(q?g:[]);t===void 0&&(D.current=b,N(b)),n?.(b)},H=async(g,q)=>{if(!q||!o)return T(g,q);if(O.current.has(g))return;O.current.add(g),F([...O.current]);let b=!1;try{b=await o(g)===!0}catch{}O.current.delete(g),F([...O.current]),b&&T(g,!0)},m=E?l??I("aui.perm.allSet"):e[h-1].title,u=E?I("aui.perm.done"):I("aui.step",{step:h,total:v});return(0,K.jsxs)("section",{className:["ob-fluxo",c].filter(Boolean).join(" "),"aria-label":p??I("aui.perm.label"),style:{...f,"--passo":h-1},children:[(0,K.jsxs)("div",{className:"ob-fluxo__topo",children:[(0,K.jsx)("span",{className:"ob-fluxo__conta","data-entra":y||void 0,"aria-hidden":"true",children:u},u),(0,K.jsxs)("span",{className:"ob-sr",role:"status",children:[u+". ",m]}),r&&!E&&(0,K.jsx)(Yi,{variant:"ghost",size:"sm",onClick:()=>r(k),children:I("aui.perm.skip")})]}),(0,K.jsxs)("div",{className:"ob-fluxo__trilho",children:[e.map((g,q)=>(0,K.jsxs)("div",{className:"ob-fluxo__etapa","data-fora":q!==h-1||void 0,children:[(0,K.jsx)(ai,{icon:g.icon,on:k.includes(g.id),count:g.count}),(0,K.jsxs)("div",{className:"ob-fluxo__texto",children:[(0,K.jsx)("h2",{className:"text-heading",children:g.title}),g.text!=null&&(0,K.jsx)("p",{children:g.text})]}),(0,K.jsx)(Qi,{icon:g.icon,label:g.label,allowed:k.includes(g.id),busy:R.includes(g.id),onChange:b=>H(g.id,b)})]},g.id)),(0,K.jsxs)("div",{className:"ob-fluxo__etapa","data-fora":!E||void 0,children:[(0,K.jsx)(ai,{done:E}),(0,K.jsxs)("div",{className:"ob-fluxo__texto",children:[(0,K.jsx)("h2",{className:"text-heading",children:l??I("aui.perm.allSet")}),d!=null&&(0,K.jsx)("p",{children:d})]}),(0,K.jsx)("ul",{className:"ob-fluxo__resumo","data-entra":E&&y||void 0,children:e.map((g,q)=>{let b=k.includes(g.id);return(0,K.jsxs)("li",{"data-allowed":b||void 0,style:{"--i":q},children:[(0,K.jsx)(tt,{name:g.icon,size:20}),(0,K.jsxs)("span",{className:"ob-sr",children:[g.label,": ",I(b?"aui.perm.allowed":"aui.perm.notAllowed")]}),b&&(0,K.jsx)("span",{className:"ob-fluxo__certo",children:(0,K.jsx)(tt,{name:"check",size:12,strokeWidth:"2.6"})})]},g.id)})})]})]}),(0,K.jsxs)("div",{className:"ob-fluxo__pe",children:[!E&&(0,K.jsx)(en,{step:h,total:v,"aria-hidden":"true"}),(!E||s)&&(0,K.jsx)(Zi,{label:I(E?"aui.perm.finish":"aui.perm.next"),onClick:()=>E?s(k):w(h+1)})]})]})}var ye=V(de(),1);var oe=V(te(),1),yl=(...e)=>e.filter(Boolean).join(" "),tn=({nome:e,size:t=20,...a})=>ot[e]?(0,oe.jsx)("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",...a,children:ot[e]()}):null,ur=e=>Math.round(e*100)/100;function wl(e,t,a=1){let i=typeof e.price=="number"?{month:e.price}:e.price;if(!i)return null;let n=t==="year"&&i.year!=null,o=n?i.year:i.month,r=n&&i.year<i.month;return{total:ur(o*a),anual:n,desconto:r?1-i.year/i.month:0,economia:r?ur((i.month-i.year)*12*a):0}}var mr=e=>({style:"currency",currency:e,trailingZeroDisplay:"stripIfInteger"});function kl(e,t,a){let i=new Intl.NumberFormat(a,mr(t)).formatToParts(e),n=(...r)=>i.filter(s=>r.includes(s.type)).map(s=>s.value).join(""),o=r=>i.findIndex(s=>s.type===r);return{simbolo:n("currency"),antes:o("currency")<o("integer"),inteiro:[...n("integer","group")].reverse(),fracao:[...n("decimal","fraction")]}}function lr(e){let t=(0,ye.useRef)([]),a=e.map(i=>({c:i})).concat(t.current.slice(e.length).map(({c:i})=>({c:i,fora:!0})));return(0,ye.useLayoutEffect)(()=>{t.current=a}),a}function dr({c:e,fora:t,ordem:a}){let i=/\d/.test(e);return(0,oe.jsx)("span",{className:"ob-preco__casa","data-fora":t||void 0,style:{"--ordem":a},children:i?(0,oe.jsx)("span",{className:"ob-preco__fita",style:{"--n":Number(e)},children:"0123456789".split("").map(n=>(0,oe.jsx)("i",{children:n},n))}):(0,oe.jsx)("span",{className:"ob-preco__fita",children:(0,oe.jsx)("i",{children:e})})})}function Ml({valor:e,moeda:t}){let{simbolo:a,antes:i,inteiro:n,fracao:o}=kl(e,t,Ee()),r=lr(n),s=lr(o),[l,d]=(0,ye.useState)(!1);(0,ye.useEffect)(()=>d(!0),[]);let c=(0,oe.jsx)("span",{className:"ob-preco__simbolo",children:a});return(0,oe.jsxs)("span",{className:"ob-preco__valor",dir:"ltr","data-pronto":l||void 0,children:[i&&c,(0,oe.jsx)("span",{className:"ob-preco__casas",children:r.map((f,p)=>(0,oe.jsx)(dr,{...f,ordem:r.length-1-p},p)).reverse()}),s.length>0&&(0,oe.jsx)("span",{className:"ob-preco__casas ob-preco__casas--fracao",children:s.map((f,p)=>(0,oe.jsx)(dr,{...f,ordem:r.length+p},p))}),!i&&c]})}function Nl({plano:e,valor:t,muda:a,preco:i}){let n=(0,ye.useRef)(null),o=(0,ye.useRef)(null),r=(0,ye.useId)(),{min:s=1,max:l,label:d}=e.seats;(0,ye.useLayoutEffect)(()=>{let f=n.current,p=o.current=Dt([f],()=>({comprimento:f.clientWidth,alto:f.clientHeight,grosso:4,borda:f.clientHeight/2,fim:13}),{direto:!0}),v=new ResizeObserver(()=>p.desenha());return v.observe(f),()=>{v.disconnect(),p.fim()}},[]),(0,ye.useLayoutEffect)(()=>{o.current.vai((t-s)/(l-s||1))},[t,s,l]);let c=I("aui.price.seatsCount",{count:t});return(0,oe.jsxs)("div",{className:"ob-preco__pessoas",children:[(0,oe.jsxs)("div",{className:"ob-preco__linha",children:[(0,oe.jsx)("label",{htmlFor:r,children:d??I("aui.price.seats")}),(0,oe.jsx)("span",{"data-mais":t>s||void 0,"aria-hidden":"true",children:c})]}),(0,oe.jsxs)("span",{className:"ob-regua",children:[(0,oe.jsx)("span",{ref:n,className:"ob-regua__trilho","aria-hidden":"true"}),(0,oe.jsx)("input",{id:r,className:"ob-range",type:"range",min:s,max:l,value:t,"aria-valuetext":`${c}, ${i}`,onChange:f=>a(Number(f.target.value))})]})]})}function El({aberto:e}){let t=(0,ye.useRef)(null),a=(0,ye.useRef)(null);return(0,ye.useLayoutEffect)(()=>{let i=a.current=Dt([t.current],()=>({raio:59,grosso:4,centro:64}));return i.desenha(),()=>i.fim()},[]),(0,ye.useEffect)(()=>{if(!e)return a.current.vai("nada");let i=setTimeout(()=>a.current?.vai("cheio"),ze()?0:240);return()=>clearTimeout(i)},[e]),(0,oe.jsxs)("span",{className:"ob-preco__feito","aria-hidden":"true",children:[(0,oe.jsx)("span",{ref:t,className:"ob-anel",style:{"--anel":"128px"}}),(0,oe.jsx)("span",{className:"ob-preco__botao",children:(0,oe.jsx)(tn,{nome:"check",size:34})})]})}var pr={duration:230,easing:"cubic-bezier(0.5, 0, 0.9, 0.6)",fill:"forwards"},Cl={duration:460,easing:"cubic-bezier(0.22, 1, 0.36, 1)"},ni=e=>({transform:`perspective(1100px) rotateY(${e}deg)`});function Tl({plano:e,moeda:t,periodo:a,pessoas:i,mudaPessoas:n,escolhe:o,ocupado:r,verso:s,confirma:l,fundo:d}){let c=(0,ye.useRef)(null),f=(0,ye.useRef)(null),[p,v]=(0,ye.useState)(s),S=(0,ye.useRef)(!0),N=(0,ye.useRef)(!1),_=wl(e,a,i),w=I("aui.price.perMonth"),R=O=>$e(O,mr(t)),F=_?`${R(_.total)} ${I("aui.price.perMonthLong")}`:e.priceLabel;(0,ye.useLayoutEffect)(()=>{if(p===s)return;let O=c.current,h=()=>{N.current=O.contains(document.activeElement),v(s)};if(ze()||!O.animate)return h();let E=O.animate([ni(0),ni(90)],pr),y=setTimeout(h,pr.duration);return()=>{clearTimeout(y),E.cancel()}},[s,p]),(0,ye.useLayoutEffect)(()=>{if(S.current){S.current=!1;return}N.current&&(p?f.current:c.current.querySelector(".ob-preco__acao button"))?.focus({preventScroll:!0}),ze()||c.current.animate?.([ni(-90),ni(0)],Cl)},[p]),(0,ye.useLayoutEffect)(()=>{c.current.inert=d},[d]);let k=[_&&_.total>0&&I(_.anual?"aui.price.billedYear":"aui.price.billedMonth"),e.seats&&I("aui.price.seatsCount",{count:i}),_?R(_.total)+w:e.priceLabel].filter(Boolean).join(" \xB7 "),D={plan:e.id,period:_?.anual?"year":"month",seats:e.seats?i:void 0,total:_?.total};return(0,oe.jsxs)("div",{ref:c,className:"ob-preco","data-verso":p||void 0,"data-destaque":e.featured||void 0,children:[(0,oe.jsxs)("div",{className:"ob-preco__face",children:[(0,oe.jsxs)("div",{className:"ob-preco__topo",children:[e.icon!=null&&(0,oe.jsx)("span",{className:"ob-tile ob-preco__icone","aria-hidden":"true",children:typeof e.icon=="string"?(0,oe.jsx)(tn,{nome:e.icon}):e.icon}),(0,oe.jsxs)("div",{className:"ob-preco__nome",children:[(0,oe.jsxs)("div",{className:"ob-preco__titulo",children:[(0,oe.jsx)("h3",{children:e.name}),e.badge!=null&&(0,oe.jsx)(ha,{tone:"info",children:e.badge})]}),e.description!=null&&(0,oe.jsx)("p",{children:e.description})]})]}),(0,oe.jsxs)("div",{className:"ob-preco__quanto",children:[_?(0,oe.jsxs)("p",{className:"ob-preco__conta",children:[(0,oe.jsx)("span",{className:"ob-oculto",children:F}),(0,oe.jsxs)("span",{className:"ob-preco__numero","aria-hidden":"true",children:[(0,oe.jsx)(Ml,{valor:_.total,moeda:t}),(0,oe.jsx)("span",{className:"ob-preco__por",children:w})]}),_.desconto>0&&(0,oe.jsx)(ha,{tone:"info",className:"ob-preco__desconto",children:I("aui.price.save",{percent:$e(_.desconto,{style:"percent",maximumFractionDigits:0})})})]}):(0,oe.jsx)("p",{className:"ob-preco__conta",children:(0,oe.jsx)("span",{className:"ob-preco__combinar",children:e.priceLabel})}),(0,oe.jsx)("p",{className:"ob-preco__nota",children:e.note??(_&&_.total>0?[I(_.anual?"aui.price.billedYear":"aui.price.billedMonth"),_.economia>0&&I("aui.price.saves",{amount:R(_.economia)})].filter(Boolean).join(" \xB7 "):null)})]}),(0,oe.jsxs)("div",{className:"ob-preco__meio",children:[e.seats&&(0,oe.jsx)(Nl,{plano:e,valor:i,muda:n,preco:F}),e.text!=null&&(0,oe.jsx)("p",{children:e.text})]}),(0,oe.jsx)("ul",{className:"ob-preco__tem",children:e.features?.map((O,h)=>(0,oe.jsxs)("li",{style:{"--i":h},children:[(0,oe.jsx)("span",{className:"ob-preco__marca",children:(0,oe.jsx)(tn,{nome:"check",size:12,strokeWidth:"3"})}),(0,oe.jsx)("span",{children:O})]},h))}),(0,oe.jsx)("div",{className:"ob-preco__acao",children:e.action??(0,oe.jsx)(ia,{variant:e.featured?"primary":"secondary",size:"lg",loading:r,onClick:()=>o(D),children:e.chooseLabel??I("aui.price.choose",{plan:e.name})})})]}),(0,oe.jsxs)("div",{className:"ob-preco__face ob-preco__face--verso",children:[(0,oe.jsxs)("div",{className:"ob-preco__fim",children:[(0,oe.jsx)(El,{aberto:p}),(0,oe.jsx)("h3",{ref:f,tabIndex:-1,children:l?.title??I("aui.price.welcome",{plan:e.name})}),(0,oe.jsx)("p",{children:l?.text??k})]}),(0,oe.jsx)("div",{className:"ob-preco__acao",children:(0,oe.jsx)(ia,{variant:"secondary",size:"lg",onClick:()=>l.segue(D),children:l?.label??I("aui.price.back")})})]})]})}function fr(e,t,a){let[i,n]=(0,ye.useState)(t),o=e??i;return[o,r=>{r!==o&&(n(r),a?.(r))}]}function gr({plans:e,currency:t,period:a,defaultPeriod:i="month",onPeriodChange:n,plan:o,defaultPlan:r,onPlanChange:s,onChoose:l,confirmation:d,layout:c="auto",className:f,style:p,"aria-label":v}){Ee();let[S,N]=fr(a,i,n),[_,w]=fr(o,r??(e.find(z=>z.featured)??e[0])?.id,s),[R,F]=(0,ye.useState)({}),[k,D]=(0,ye.useState)(null),[O,h]=(0,ye.useState)(null),[E,y]=(0,ye.useState)(null),T=(0,ye.useRef)(null),H=(0,ye.useRef)(null),m=(0,ye.useRef)(null),u=(0,ye.useRef)(!1),g=Math.max(0,e.findIndex(z=>z.id===_)),q=e.some(z=>z.price?.year!=null),b=z=>{let W=e[Math.max(0,Math.min(e.length-1,z))];W&&(w(W.id),O!==null&&O!==W.id&&h(null))};(0,ye.useLayoutEffect)(()=>{let z=()=>y(getComputedStyle(H.current).getPropertyValue("--fila").trim()==="1"),W=new ResizeObserver(z);return z(),W.observe(T.current),()=>W.disconnect()},[c,e.length]);let C=async z=>{if(k===null){w(z.plan),D(z.plan);try{l&&await l(z)!==!1&&h(z.plan)}finally{D(null)}}},A=z=>{u.current=!1,!(E||!z.isPrimary||z.button!==0||z.target.closest(".ob-regua"))&&(m.current={id:z.pointerId,x:z.clientX,y:z.clientY,passo:H.current.firstElementChild.offsetWidth*.8*(yt(Oe())?-1:1),anda:!1,quanto:0,v:0,ux:z.clientX,ut:z.timeStamp})},L=z=>{let W=m.current,Y=H.current;if(!W||W.id!==z.pointerId)return;let x=z.clientX-W.x;if(!W.anda){if(Math.abs(z.clientY-W.y)>10&&Math.abs(x)<10){m.current=null;return}if(Math.abs(x)<8)return;W.anda=u.current=!0,Y.dataset.arrasta="",z.currentTarget.setPointerCapture(z.pointerId)}z.timeStamp>W.ut&&(W.v=(z.clientX-W.ux)/(z.timeStamp-W.ut),W.ux=z.clientX,W.ut=z.timeStamp);let P=x/W.passo,Z=P>0?g:e.length-1-g;Math.abs(P)>Z&&(P=Math.sign(P)*(Z+(Math.abs(P)-Z)*.22)),W.quanto=P,Y.style.setProperty("--arrasto",P.toFixed(4))},B=z=>{let W=m.current,Y=H.current;if(!W||W.id!==z.pointerId||(m.current=null,!W.anda))return;delete Y.dataset.arrasta,Y.style.setProperty("--arrasto","0");let x=z.timeStamp-W.ut<80?W.v*Math.sign(W.passo):0,P=Math.round(W.quanto)||(Math.abs(W.quanto)>.25||Math.abs(x)>.35?Math.sign(W.quanto):0);z.type==="pointerup"&&P&&b(g-P)},U=z=>{let W={ArrowRight:1,ArrowLeft:-1}[z.key]*(yt(Oe())?-1:1),Y=z.key==="Home"?0:z.key==="End"?e.length-1:g+W;Number.isNaN(Y)||!e[Y]||(z.preventDefault(),b(Y),z.currentTarget.children[Y].focus())},j=z=>{d?.onContinue?d.onContinue(z):h(null)};return(0,oe.jsxs)("section",{ref:T,className:yl("ob-precos",f),style:p,"data-layout":c,"data-planos":e.length,"aria-label":v??I("aui.price.plans"),children:[q&&(0,oe.jsx)("div",{className:"ob-precos__periodo",children:(0,oe.jsx)(ka,{"aria-label":I("aui.price.period"),variant:"tray",size:"md",value:S,onChange:N,options:[{value:"month",label:I("aui.price.month")},{value:"year",label:I("aui.price.year")}]})}),(0,oe.jsx)("div",{className:"ob-precos__palco",onPointerDown:A,onPointerMove:L,onPointerUp:B,onPointerCancel:B,onClickCapture:z=>{u.current&&(u.current=!1,z.preventDefault(),z.stopPropagation())},children:(0,oe.jsx)("ul",{ref:H,className:"ob-precos__trilho",children:e.map((z,W)=>(0,oe.jsx)("li",{className:"ob-precos__item","data-frente":W===g||void 0,style:{"--d":W-g,zIndex:e.length-Math.abs(W-g)},onClick:E===!1&&W!==g?()=>b(W):void 0,children:(0,oe.jsx)(Tl,{plano:z,moeda:t,periodo:S,pessoas:R[z.id]??z.seats?.defaultValue??z.seats?.min??1,mudaPessoas:Y=>F(x=>({...x,[z.id]:Y})),escolhe:C,ocupado:k===z.id,verso:O===z.id,confirma:{...d,segue:j},fundo:E===!1&&W!==g})},z.id))})}),e.length>1&&(0,oe.jsx)("div",{className:"ob-precos__pontos",role:"group","aria-label":I("aui.price.plans"),onKeyDown:U,children:e.map((z,W)=>(0,oe.jsx)("button",{type:"button","aria-label":I("aui.price.go",{plan:z.name}),"aria-current":W===g||void 0,onClick:()=>b(W),children:(0,oe.jsx)("i",{})},z.id))})]})}var hr=V(de(),1);var oi=e=>typeof e=="number"&&Number.isFinite(e),an=e=>$e(e,e!==0&&Math.abs(e)<.01?{maximumSignificantDigits:3}:void 0);function Ha(e,t){return t==="%"?$e(e/100,{style:"percent",maximumFractionDigits:2}):an(e)+(t?" "+t:"")}var Pe=V(te(),1),Sl=({rumo:e})=>(0,Pe.jsx)("svg",{className:"ob-indicador__sinal",viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:ot[e==="same"?"minus":"arrow-right"]()}),nn=({espera:e,largura:t,altura:a,children:i,...n})=>(0,Pe.jsxs)("div",{...n,"data-espera":e||void 0,children:[e?(0,Pe.jsx)("div",{className:"ob-indicador__guarda",children:i}):i,e&&(0,Pe.jsx)(zi,{className:"ob-indicador__esqueleto",width:t,height:a,"aria-hidden":"true"})]});function br({label:e,value:t,change:a,changeUnit:i,period:n,betterWhen:o="higher",chart:r,footer:s,loading:l=!1,className:d,...c}){Ee();let f=(0,hr.useId)(),p=t==null||t===""||Number.isNaN(t),v=p?"\u2013":typeof t=="number"?an(t):String(t),S=v.length>15?"pequeno":v.length>9?"medio":void 0,N=oi(a),_=!N||a===0?"same":a>0?"up":"down",w=_==="same"?"neutro":_==="up"==(o!=="lower")?"bom":"ruim",R=N||l&&(a!==void 0||n!=null),F=N||l?Ha(Math.abs(N?a:10),i):"",k=N&&a===0;return(0,Pe.jsxs)("div",{...c,className:["ob-indicador",d].filter(Boolean).join(" "),role:"group","aria-labelledby":f,children:[(0,Pe.jsx)("p",{id:f,className:"ob-indicador__rotulo",children:e}),l&&(0,Pe.jsx)("span",{className:"ob-sr",role:"status",children:I("aui.loading")}),(0,Pe.jsx)(nn,{espera:l,largura:"min(96px, 60%)",altura:24,className:"ob-indicador__valor","data-tamanho":S,children:p?(0,Pe.jsxs)(Pe.Fragment,{children:[(0,Pe.jsx)("span",{"aria-hidden":"true",children:v}),(0,Pe.jsx)("span",{className:"ob-sr",children:I("aui.noValue")})]}):v}),R&&(0,Pe.jsxs)(nn,{espera:l,largura:"min(150px, 80%)",altura:12,className:"ob-indicador__linha",children:[(0,Pe.jsxs)("span",{className:"ob-indicador__mudanca","data-tom":w,"data-rumo":_,children:[(0,Pe.jsx)(Sl,{rumo:_}),k?I("aui.change.same"):(0,Pe.jsxs)(Pe.Fragment,{children:[(0,Pe.jsx)("span",{"aria-hidden":"true",children:F}),(0,Pe.jsx)("span",{className:"ob-sr",children:I("aui.change."+_,{amount:F})})]})]}),n!=null&&(0,Pe.jsxs)(Pe.Fragment,{children:[" ",(0,Pe.jsx)("span",{children:n})]})]}),r!=null&&(0,Pe.jsx)(nn,{espera:l,largura:"100%",altura:10,className:"ob-indicador__grafico",children:r}),s!=null&&(0,Pe.jsx)("div",{className:"ob-indicador__pe",children:s})]})}var xr=V(de(),1);var xe=V(te(),1),Ll=200,Al=48,Rl=5,zl={p:200,m:380,g:620},Pl=7,Il=140,Dl=14;function Hl(e){let t=Math.min(...e),a=Math.max(...e);if(t===a){let d=Math.abs(t)>=1?Math.max(1,Math.abs(t)*.1):Math.abs(t)||1;t=t>=0?Math.max(0,t-d):t-d,a+=d}let i=d=>Number(d.toPrecision(15)),n=i((a-t)/3),o=10**Math.floor(Math.log10(n)),r=[1,2,5,10].map(d=>i(d*o)).find(d=>d>=n)??10*o;e.every(Number.isInteger)&&(r=Math.max(1,r));let s=Math.floor(i(t/r)),l=Math.ceil(i(a/r));return Array.from({length:l-s+1},(d,c)=>i((s+c)*r))}function Bl(e,t){if(t==="%")return e.map(a=>Ha(a,"%"));if(Math.max(...e.map(Math.abs))>=1e4){let a=e.map(i=>$e(i,{notation:"compact",maximumFractionDigits:2}));if(new Set(a).size===a.length)return a}return e.map(a=>$e(a,{maximumFractionDigits:20}))}function Fl(e){let t=Math.max(...e.map(i=>String(i).length)),a=Math.min(Il,t*Pl);return Object.entries(zl).map(([i,n])=>[i,Math.max(1,Math.ceil((a+Dl)*(e.length-1)/(n-a)))])}function vr(e){let t=[];return e.forEach((a,i)=>{a!==null&&(i>0&&e[i-1]!==null?t.at(-1).push(i):t.push([i]))}),t}function _r({label:e,labels:t,current:a,previous:i,currentLabel:n,previousLabel:o,unit:r,height:s,compact:l=!1,initialPoint:d,className:c,...f}){Ee();let[p,v]=(0,xr.useState)(null),S=t.length,N=s??(l?Al:Ll),_=x=>t.map((P,Z)=>oi(x?.[Z])?x[Z]:null),w=[{nome:n??I("aui.trend.current"),tipo:"atual",valores:_(a)}];i&&w.push({nome:o??I("aui.trend.previous"),tipo:"anterior",valores:_(i)});let R=w.flatMap(x=>x.valores).filter(x=>x!==null),F=["ob-grafico",l&&"ob-grafico--mini",c].filter(Boolean).join(" ");if(!R.length)return(0,xe.jsx)("div",{...f,className:F,role:"group","aria-label":e,children:(0,xe.jsx)("p",{className:"ob-grafico__vazio",style:{height:N},children:I("aui.trend.empty")})});let k=l?[]:Hl(R),D=l?[]:Bl(k,r),O=l?Math.min(...R):k[0],h=l?Math.max(...R):k.at(-1),E=l?Rl:0,y=x=>S===1?50:Number((x/(S-1)*100).toFixed(3)),T=x=>Number((h===O?N/2:E+(h-x)/(h-O)*(N-E*2)).toFixed(2)),H=Number.isInteger(d)&&d>=0&&d<S?d:null,m=p!==null&&p<S,u=m?p:H,g=H??t.findLastIndex((x,P)=>w.some(Z=>Z.valores[P]!==null)),q=(x,P)=>x.valores[P]===null?I("aui.noValue"):Ha(x.valores[P],r),b=u??g,C=`${t[b]}: `+w.map(x=>(w.length>1?x.nome+" ":"")+q(x,b)).join(", "),A=x=>{let P=x.currentTarget.getBoundingClientRect();P.width&&v(Math.max(0,Math.min(S-1,Math.round((x.clientX-P.left)/P.width*(S-1)))))},L=x=>{if(!(x.altKey||x.ctrlKey||x.metaKey)){if(x.key==="Escape"){if(!m)return;v(null),x.stopPropagation()}else{let P={ArrowRight:b+1,ArrowUp:b+1,ArrowLeft:b-1,ArrowDown:b-1,Home:0,End:S-1}[x.key];if(P===void 0)return;v(Math.max(0,Math.min(S-1,P)))}x.preventDefault()}},B=u===null?[]:w.map(x=>x.valores[u]).filter(x=>x!==null).map(T),U=B.length?Math.min(...B):N/2,j=B.length?Math.max(...B):N/2,z=x=>({left:y(x)+"%","--desliza":-y(x)+"%"}),W=U>=N-j?{bottom:N-U+14}:{top:j+14},Y=l?[]:Fl(t);return(0,xe.jsxs)("div",{...f,className:F,children:[!l&&w.length>1&&(0,xe.jsx)("div",{className:"ob-grafico__legenda","aria-hidden":"true",children:w.map(x=>(0,xe.jsxs)("span",{children:[(0,xe.jsx)("i",{className:"ob-grafico__amostra","data-serie":x.tipo}),x.nome]},x.tipo))}),(0,xe.jsxs)("div",{className:"ob-grafico__corpo",children:[!l&&(0,xe.jsx)("div",{className:"ob-grafico__valores","aria-hidden":"true",style:{height:N},children:k.map((x,P)=>(0,xe.jsx)("span",{style:{top:T(x)},suppressHydrationWarning:!0,children:D[P]},x))}),(0,xe.jsxs)("div",{className:"ob-grafico__area","data-mexendo":m||void 0,style:{height:N},tabIndex:0,role:"slider","aria-label":e,"aria-orientation":"horizontal","aria-valuemin":1,"aria-valuemax":S,"aria-valuenow":b+1,"aria-valuetext":C,onPointerMove:A,onPointerDown:A,onPointerLeave:x=>{x.pointerType!=="touch"&&v(null)},onFocus:()=>v(x=>x??g),onBlur:()=>v(null),onKeyDown:L,children:[k.map(x=>(0,xe.jsx)("span",{className:"ob-grafico__apoio","data-zero":x===0&&O<0||void 0,style:{top:T(x)}},x)),u!==null&&(m||!l)&&(0,xe.jsx)("span",{className:"ob-grafico__guia",style:{left:y(u)+"%"}}),(0,xe.jsx)("svg",{className:"ob-grafico__linhas",viewBox:`0 0 100 ${N}`,preserveAspectRatio:"none","aria-hidden":"true",focusable:"false",children:[...w].reverse().map(x=>(0,xe.jsx)("path",{"data-serie":x.tipo,vectorEffect:"non-scaling-stroke",d:vr(x.valores).filter(P=>P.length>1).map(P=>"M"+P.map(Z=>`${y(Z)} ${T(x.valores[Z])}`).join("L")).join("")},x.tipo))}),[...w].reverse().flatMap(x=>vr(x.valores).filter(P=>P.length===1).map(([P])=>(0,xe.jsx)("span",{className:"ob-grafico__ponto","data-serie":x.tipo,style:{left:y(P)+"%",top:T(x.valores[P])}},x.tipo+P))),u!==null&&[...w].reverse().map(x=>x.valores[u]!==null&&(0,xe.jsx)("span",{className:"ob-grafico__ponto","data-marcado":"","data-serie":x.tipo,style:{left:y(u)+"%",top:T(x.valores[u])}},x.tipo)),u!==null&&(m||!l)&&(0,xe.jsxs)("div",{className:"ob-grafico__etiqueta","aria-hidden":"true",style:{...z(u),...W},children:[(0,xe.jsx)("span",{className:"ob-grafico__quando",children:t[u]}),w.map(x=>(0,xe.jsxs)("span",{className:"ob-grafico__par",children:[w.length>1&&(0,xe.jsxs)("span",{className:"ob-grafico__nome",children:[(0,xe.jsx)("i",{className:"ob-grafico__amostra","data-serie":x.tipo}),x.nome]}),(0,xe.jsx)("strong",{children:q(x,u)})]},x.tipo))]})]}),!l&&(0,xe.jsx)("div",{className:"ob-grafico__datas","aria-hidden":"true",children:t.map((x,P)=>{let Z=Y.filter(([,G])=>(S-1-P)%G===0).map(([G])=>G).join(" ");return Z&&(0,xe.jsx)("span",{"data-cabe":Z,style:z(P),children:x},P)})})]}),(0,xe.jsx)("div",{className:"ob-sr",children:(0,xe.jsxs)("table",{children:[(0,xe.jsx)("caption",{children:e}),(0,xe.jsx)("thead",{children:(0,xe.jsxs)("tr",{children:[(0,xe.jsx)("td",{}),w.map(x=>(0,xe.jsx)("th",{scope:"col",children:x.nome},x.tipo))]})}),(0,xe.jsx)("tbody",{children:t.map((x,P)=>(0,xe.jsxs)("tr",{children:[(0,xe.jsx)("th",{scope:"row",children:x}),w.map(Z=>(0,xe.jsx)("td",{children:q(Z,P)},Z.tipo))]},P))})]})})]})}var ci=V(de(),1);var Lt=V(de(),1);var At=270,Gt=-135,on=45,rn=120,Ol=200,Ma=(e,t,a)=>Math.min(a,Math.max(t,e)),sn=e=>{let[t,a=0]=String(e).split("e");return Ma((t.split(".")[1]??"").length-a,0,12)};function ri({value:e,defaultValue:t,onChange:a,min:i,max:n,step:o,format:r,salta:s,folga:l=0,recolhido:d=!1}){let c=n-i>0?n-i:0,f=o>0?o:1,p=Math.max(sn(f),sn(i)),v=Math.floor(c/f+1e-9),S=b=>+(i+Ma(Math.round((b-i)/f)||0,0,v)*f).toFixed(p),N=r??(b=>$e(b,{minimumFractionDigits:sn(f),maximumFractionDigits:p})),_=b=>c?(b-i)/c:0,[w,R]=(0,Lt.useState)(t??i),F=S(e!==void 0?e:w),k=d?0:_(F),D=(0,Lt.useRef)(null),O=(0,Lt.useRef)(null),h=(0,Lt.useRef)(null),E=N(F),[y]=(0,Lt.useState)(()=>({pos:k,alvo:k,quadro:0,ritmo:rn,dito:F,recolhido:d,inicio:{pos:k,texto:E}}));Object.assign(y,{campo:D,disco:O,atual:F,passo:f,escreve:N,passos:v,pontas:[N(i),N(S(n))],textoEm:b=>N(S(i+b*c))});let T=()=>{if(ze())return y.pos=y.alvo,y.desenha(1/0);if(y.quadro)return;let b,C=A=>{let L=b===void 0?16:Math.min(50,A-b),B=y.alvo-y.pos;b=A,y.pos=Math.abs(B)<8e-4?y.alvo:y.pos+B*(1-Math.exp(-L/y.ritmo));let U=y.desenha(L);y.quadro=y.pos===y.alvo&&!U?0:requestAnimationFrame(C)};y.quadro=requestAnimationFrame(C)};(0,Lt.useLayoutEffect)(()=>{(F!==y.dito||d!==y.recolhido)&&(y.ritmo=rn,y.dito=F,y.recolhido=d),y.alvo=k,y.pos!==y.alvo?T():y.quadro||y.desenha(1/0)}),(0,Lt.useEffect)(()=>()=>{cancelAnimationFrame(y.quadro),y.quadro=0},[y]);let H=(b,C)=>{let A=S(b);y.ritmo=C,A!==y.dito&&(y.dito=A,e===void 0&&R(A),a?.(A))};y.gira=(b,C)=>H(i+Ma(b,0,1)*c,C);let m=b=>{let C=O.current.getBoundingClientRect(),A=b.clientX-C.left-C.width/2,L=b.clientY-C.top-C.height/2;return{a:Math.atan2(A,-L)*180/Math.PI,d:Math.hypot(A,L)*2/C.width}},u=b=>{if(b.button!==0||h.current||D.current.matches(":disabled"))return;let C=m(b);D.current.focus({preventScroll:!0});try{O.current.setPointerCapture(b.pointerId)}catch{}h.current={id:b.pointerId,a:C.a,bruto:_(F)},O.current.dataset.pega="",C.d>s&&Math.abs(C.a-Gt-_(F)*At)>=l&&y.gira(h.current.bruto=Ma((C.a-Gt)/At,0,1),rn)},g=b=>{let C=h.current;if(!C||C.id!==b.pointerId)return;let A=m(b);if(A.d<.12){C.a=null;return}if(C.a!==null){let L=(A.a-C.a+540)%360-180;L&&y.gira(C.bruto=Ma(C.bruto+L/At,-1/3,4/3),on)}C.a=A.a},q=b=>{h.current?.id===b.pointerId&&(h.current=null,delete O.current.dataset.pega)};return(0,Lt.useEffect)(()=>{let b=O.current,C={t:-1/0,meu:!1,bruto:0},A=B=>{B.timeStamp-C.t>Ol&&(C.meu=b.contains(B.target)?null:!1),C.t=B.timeStamp},L=B=>{if(C.meu===!1||B.ctrlKey||D.current.matches(":disabled"))return;let U=B.deltaMode===1?16:B.deltaMode===2?400:1,j=(Math.abs(B.deltaY)>=Math.abs(B.deltaX)?-B.deltaY:B.deltaX)*U;j&&(C.meu===null&&(C.bruto=y.alvo,C.meu=j>0?y.alvo<1:y.alvo>0,!C.meu)||(B.preventDefault(),C.bruto=Ma(C.bruto+j/Math.min(2e3,Math.max(1,y.passos)*100),0,1),y.gira(C.bruto,on)))};return window.addEventListener("wheel",A,{capture:!0,passive:!0}),b.addEventListener("wheel",L,{passive:!1}),()=>{window.removeEventListener("wheel",A,{capture:!0}),b.removeEventListener("wheel",L)}},[y]),y.noCampo={type:"range",dir:"ltr",min:i,max:n,step:f,value:F,onChange:b=>H(b.target.valueAsNumber,on)},y.noDisco={ref:O,"aria-hidden":"true",onMouseDown:b=>b.preventDefault(),onPointerDown:u,onPointerMove:g,onPointerUp:q,onPointerCancel:q,onLostPointerCapture:q},y}var si=(e,t)=>a=>{if(e.current=a,typeof t=="function")return t(a);t&&(t.current=a)};var at=V(te(),1),Na=51,Wl=75,ql=Array.from({length:Na},(e,t)=>{let a=Gt+t*At/(Na-1),i=a*Math.PI/180;return{"--a":+a.toFixed(2)+"deg","--lx":+(Math.cos(i)+Math.sin(i)).toFixed(3),"--ly":+(Math.cos(i)-Math.sin(i)).toFixed(3)}}),$l=(()=>{let t=(a,i)=>{let n=i*2*Math.PI/48;return(100+a*Math.sin(n)).toFixed(2)+" "+(100-a*Math.cos(n)).toFixed(2)};return"M"+t(91,0)+Array.from({length:48},(a,i)=>"Q"+t(107,i+.5)+" "+t(91,i+1)).join("")+"Z"})();function yr({value:e,defaultValue:t,onChange:a,min:i=0,max:n=100,step:o=1,label:r,format:s,size:l="md",disabled:d=!1,name:c,id:f,className:p,style:v,ref:S,...N}){Ee();let _=ri({value:e,defaultValue:t,onChange:a,min:i,max:n,step:o,format:s,salta:.78}),{inicio:w,disco:R,pontas:F,atual:k}=_,D=Math.round(w.pos*(Na-1)),O=(0,ci.useRef)(null),[h]=(0,ci.useState)(()=>({indice:D,calor:Array.from({length:Na},(y,T)=>+(T===D))}));_.desenha=y=>{let T=R.current?.querySelectorAll(".ob-roda__risco");if(!T)return!1;let H=h.indice,m=h.indice=Math.round(_.pos*(Na-1));for(let g=0;g<Na;g++){let q=g>=Math.min(H,m)&&g<=Math.max(H,m)&&H!==m,b=g===m||q&&y!==1/0?1:h.calor[g]*Math.exp(-y/Wl);b<.02&&(b=0),b!==h.calor[g]&&(T[g].lastChild.style.opacity=+(h.calor[g]=b).toFixed(3)),q&&T[g].toggleAttribute("data-cheio",g<m)}R.current.style.setProperty("--giro",(Gt+_.pos*At).toFixed(2)+"deg");let u=_.textoEm(_.pos);return O.current.textContent!==u&&(O.current.textContent=u),h.calor.some((g,q)=>g!==+(q===m))};let E=Math.max(...F.map(y=>y.length));return(0,at.jsxs)("div",{className:["ob-roda",p].filter(Boolean).join(" "),"data-size":l,style:v,children:[(0,at.jsx)("input",{...N,..._.noCampo,ref:si(_.campo,S),className:"ob-roda__campo",id:f,name:c,disabled:d,"aria-label":N["aria-label"]??(N["aria-labelledby"]?void 0:r),"aria-valuetext":_.escreve(k)}),(0,at.jsxs)("div",{..._.noDisco,className:"ob-roda__disco",children:[ql.map((y,T)=>(0,at.jsx)("i",{className:"ob-roda__risco",style:y,"data-cheio":T<D?"":void 0,children:(0,at.jsx)("b",{style:{opacity:T===D?1:0}})},T)),(0,at.jsx)("span",{className:"ob-roda__sulco"}),(0,at.jsx)("span",{className:"ob-roda__borda",children:(0,at.jsx)("svg",{viewBox:"0 0 200 200",focusable:"false",children:(0,at.jsx)("path",{d:$l})})}),(0,at.jsx)("span",{className:"ob-roda__aro"}),(0,at.jsx)("i",{className:"ob-roda__marca"}),(0,at.jsxs)("span",{className:"ob-roda__poco",children:[(0,at.jsx)("strong",{ref:O,"data-letras":E>7?"muitas":E>5?"seis":E>3?"quatro":void 0,children:w.texto}),r!=null&&(0,at.jsx)("small",{children:r})]}),(0,at.jsx)("span",{className:"ob-roda__ponta",children:F[0]}),(0,at.jsx)("span",{className:"ob-roda__ponta",children:F[1]})]})]})}var jt=V(de(),1);var He=V(te(),1),ui=61,cn=At/(ui-1),wr={md:280,sm:208},jl=90,Vl=Array.from({length:ui},(e,t)=>{let a=(Gt+t*cn)*Math.PI/180,i=n=>(100+n*Math.sin(a)).toFixed(2)+" "+(100-n*Math.cos(a)).toFixed(2);return"M"+i(92)+"L"+i(98)}).join(""),kr=e=>(0,He.jsx)("svg",{...e,viewBox:"0 0 200 200",focusable:"false",children:(0,He.jsx)("path",{d:Vl})}),Ul=({nome:e,size:t=14})=>(0,He.jsx)("svg",{width:t,height:t,viewBox:(ti[e]??[0,0]).join(" ")+" 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:ot[e]?.()}),Mr=e=>e>7?"muitas":e>5?"seis":e>3?"quatro":void 0;function Nr({value:e,defaultValue:t,onChange:a,min:i=0,max:n=100,step:o=1,label:r,icon:s,detail:l,unit:d,format:c,off:f=!1,offText:p,size:v="md",disabled:S=!1,id:N,name:_,className:w,style:R,ref:F,...k}){Ee();let D=ri({value:e,defaultValue:t,onChange:a,min:i,max:n,step:o,format:c,salta:.6,folga:8,recolhido:f}),{inicio:O,disco:h,pontas:E,atual:y}=D,T=(0,jt.useRef)(null),H=(0,jt.useRef)(null),m=(0,jt.useRef)(null),u=(0,jt.useRef)(-1/0),g=(0,jt.useRef)(O.pos),q=(0,jt.useId)(),b=Oi(r,s),C=Oi(l),A=p??I("aui.arc.off"),L=Math.max(...E.map(U=>U.length)),B=(U,j,z)=>{let W=m.current,Y=W.textContent,x=performance.now();if(Y===U||(W.textContent=U,z===1/0||x-u.current<jl||typeof W.animate!="function"))return;u.current=x;for(let ee of W.parentNode.querySelectorAll("[data-copia]"))ee.remove();let P=W.cloneNode(!1),Z=j?1:-1,G={duration:260,easing:"cubic-bezier(0.22, 1, 0.36, 1)"};P.textContent=Y,P.setAttribute("data-copia",""),W.parentNode.append(P);let Q=P.animate([{opacity:1,translate:"0 0",filter:"blur(0)"},{opacity:0,translate:`0 ${-55*Z}%`,filter:"blur(4px)"}],{...G,fill:"forwards"});Q.onfinish=Q.oncancel=()=>P.remove(),W.getAnimations().forEach(ee=>ee.cancel()),W.animate([{opacity:0,translate:`0 ${55*Z}%`,filter:"blur(4px)"},{opacity:1,translate:"0 0",filter:"blur(0)"}],G)};return D.desenha=U=>{if(!h.current)return!1;let j=Math.round(D.pos*(ui-1)),z=h.current.style;return z.setProperty("--giro",(Gt+D.pos*At).toFixed(2)+"deg"),z.setProperty("--risco",(j*cn).toFixed(2)+"deg"),H.current?.vai(D.pos*At/360),f||B(D.textoEm(D.pos),D.pos>g.current,U),g.current=D.pos,!1},(0,jt.useLayoutEffect)(()=>{let U=wr[v]??wr.md,j=Dt([T.current],()=>({raio:U*.335,grosso:U*.025,centro:U/2}),{direto:!0,prende:!0});return H.current=j,j.vai(D.pos*At/360),()=>{j.fim(),H.current=null}},[v,D]),(0,He.jsxs)("div",{className:["ob-arco",w].filter(Boolean).join(" "),"data-size":v,"data-off":f||void 0,style:R,children:[(0,He.jsx)("input",{...k,...D.noCampo,ref:si(D.campo,F),className:"ob-arco__campo",id:N,name:_,disabled:S||f,"aria-label":k["aria-label"]??(k["aria-labelledby"]?void 0:r),"aria-valuetext":f?A:D.escreve(y)+(d??""),"aria-describedby":[k["aria-describedby"],l!=null&&q].filter(Boolean).join(" ")||void 0}),(0,He.jsxs)("div",{...D.noDisco,className:"ob-arco__disco","data-parado":S&&!f||void 0,style:{"--giro":(Gt+O.pos*At).toFixed(2)+"deg","--risco":(Math.round(O.pos*(ui-1))*cn).toFixed(2)+"deg"},children:[(0,He.jsx)("span",{className:"ob-arco__prato"}),(0,He.jsx)(kr,{className:"ob-arco__riscos"}),(0,He.jsx)(kr,{className:"ob-arco__riscos ob-arco__riscos--cheios"}),(0,He.jsx)("i",{className:"ob-arco__ponta"}),(0,He.jsx)("span",{className:"ob-arco__sulco"}),(0,He.jsx)("span",{ref:T,className:"ob-arco__traco"}),(0,He.jsxs)("span",{className:"ob-arco__meio",children:[(r!=null||s)&&(0,He.jsxs)("span",{ref:b,className:"ob-arco__nome",children:[s&&(0,He.jsx)(Ul,{nome:s}),r]}),(0,He.jsxs)("span",{className:"ob-arco__valor",children:[(0,He.jsxs)("span",{className:"ob-arco__ligado","data-letras":Mr(L),children:[(0,He.jsx)("span",{className:"ob-arco__numero",children:(0,He.jsx)("strong",{ref:m,children:O.texto})}),d&&(0,He.jsx)("small",{children:d})]}),(0,He.jsx)("span",{className:"ob-arco__desligado","data-letras":Mr(A.length),children:A})]}),l!=null&&(0,He.jsx)("span",{ref:C,id:q,className:"ob-arco__nota",children:l})]}),(0,He.jsx)("i",{className:"ob-arco__bola",children:(0,He.jsx)("b",{})})]})]})}var Ea=V(de(),1);var Ht=V(te(),1),Kl={2:"ABC",3:"DEF",4:"GHI",5:"JKL",6:"MNO",7:"PQRS",8:"TUV",9:"WXYZ"},Yl=140,Gl=450,Xl=80,un={ArrowLeft:-1,ArrowRight:1,ArrowUp:-3,ArrowDown:3},Er=({nome:e})=>(0,Ht.jsx)("svg",{className:"ob-icon",viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false",children:ot[e]()}),ln=new WeakMap;function Cr(e){clearTimeout(ln.get(e)?.relogio),ln.set(e,{desde:performance.now()}),e.dataset.funda=""}function Tr(e){let t=ln.get(e);t&&(t.relogio=setTimeout(()=>{delete e.dataset.funda},Math.max(0,Yl-(performance.now()-t.desde))))}function Sr({value:e,defaultValue:t="",onChange:a,length:i,onComplete:n,letters:o=!0,action:r,disabled:s=!1,className:l,...d}){Ee();let[c,f]=(0,Ea.useState)(t),p=String((e!==void 0?e:c)??""),[v,S]=(0,Ea.useState)(!1),[N]=(0,Ea.useState)(()=>({dedos:new Map,feitas:new Set,repete:0})),_=i>=1?Math.floor(i):1/0,w=u=>{e===void 0&&f(u),S(!0),a?.(u),u.length===_&&u.length>p.length&&n?.(u)},R=u=>{s||(u==="acao"?r?.onClick?.():u==="apaga"?p&&w(p.slice(0,-1)):p.length<_&&w(p+u))};N.toca=R,(0,Ea.useEffect)(()=>()=>clearTimeout(N.repete),[N]);let F=u=>u.target.closest("[data-tecla]"),k=u=>{Cr(u),Tr(u)},D=u=>{let g=F(u);if(!g||u.button!==0||s)return;N.dedos.set(u.pointerId,g),Cr(g);let{tecla:q}=g.dataset;if(q==="acao"||(N.feitas.add(g),R(q),q!=="apaga"))return;let b=()=>{N.toca("apaga"),N.repete=setTimeout(b,Xl)};clearTimeout(N.repete),N.repete=setTimeout(b,Gl)},O=u=>{let g=N.dedos.get(u.pointerId);!g||u.type==="pointerout"&&g.contains(u.relatedTarget)||(N.dedos.delete(u.pointerId),g.dataset.tecla==="apaga"&&clearTimeout(N.repete),Tr(g))},h=u=>{let g=F(u);!g||N.feitas.delete(g)&&u.detail>0||s||(u.detail===0&&k(g),R(g.dataset.tecla))},E=u=>{let g=F(u);u.preventDefault(),g&&!document.activeElement?.matches("input, textarea, [contenteditable]")&&g.focus({preventScroll:!0})},y=["1","2","3","4","5","6","7","8","9",r?"acao":null,"0","apaga"],T=u=>{if(u.ctrlKey||u.metaKey||u.altKey)return;let g=b=>u.currentTarget.querySelector(`[data-tecla="${b}"]`);if(un[u.key]){u.preventDefault();let b=y.indexOf(F(u)?.dataset.tecla),C=b+un[u.key],A=Math.abs(un[u.key])===3||Math.floor(C/3)===Math.floor(b/3);b>=0&&A&&y[C]&&g(y[C]).focus();return}let q=/^[0-9]$/.test(u.key)?u.key:u.key==="Backspace"||u.key==="Delete"?"apaga":null;q&&(u.preventDefault(),!(s||u.repeat&&q!=="apaga")&&(k(g(q)),R(q)))},H=v?_===1/0?I("aui.otp.digits",{count:p.length}):I("aui.keypad.typed",{count:p.length,total:_}):"",m={acao:r?.label,apaga:I("aui.keypad.delete")};return(0,Ht.jsxs)("div",{...d,role:"group",dir:"ltr","aria-label":d["aria-label"]??(d["aria-labelledby"]?void 0:I("aui.keypad.label")),className:["ob-teclado",l].filter(Boolean).join(" "),"data-disabled":s||void 0,onPointerDown:D,onPointerUp:O,onPointerCancel:O,onPointerOut:O,onMouseDown:E,onClick:h,onKeyDown:T,children:[y.map(u=>u===null?(0,Ht.jsx)("span",{},"vaga"):(0,Ht.jsxs)("button",{type:"button",className:"ob-teclado__tecla","data-tecla":u,"data-vazio":u==="apaga"&&!p||void 0,"aria-label":m[u],title:m[u],"aria-disabled":s||void 0,children:[u==="apaga"?(0,Ht.jsx)(Er,{nome:"backspace"}):u==="acao"?typeof r.icon=="string"?(0,Ht.jsx)(Er,{nome:r.icon}):r.icon:(0,Ht.jsx)("b",{children:u}),o&&u>"0"&&u<="9"&&(0,Ht.jsx)("small",{"aria-hidden":"true",children:Kl[u]??"\xA0"})]},u)),(0,Ht.jsx)("span",{className:"ob-sr","aria-live":"polite",children:H})]})}var _t=V(de(),1);var ge=V(te(),1),Zl=()=>()=>{},Jl=()=>(0,_t.useSyncExternalStore)(Zl,()=>!1,()=>!0),li=864e5,dn=3,la=e=>new Date(e*li),ua=e=>la(e).toISOString().slice(0,10);function pn(e){if(typeof e!="string"||!/^\d{4}-\d\d-\d\d$/.test(e))return null;let t=Date.parse(e+"T00:00:00Z")/li;return Number.isInteger(t)&&ua(t)===e?t:null}var Ql=()=>{let e=new Date;return Math.round(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())/li)},Ba=(e,t,a)=>{let i=la(e);return Date.UTC(i.getUTCFullYear(),i.getUTCMonth()+t,a)/li},fn=(e,t)=>Math.min(Ba(e,t,la(e).getUTCDate()),Ba(e,t+1,0));function ed(e,t){let a=Ba(e,0,1),i=Ba(e,1,0),n=a-(la(a).getUTCDay()-t+7)%7;return{primeiro:a,ultimo:i,inicio:n,semanas:Math.floor((i-n)/7)+1,linha:Math.floor((e-n)/7),coluna:(e-n)%7}}var Lr=(e,t)=>e.charAt(0).toLocaleUpperCase(t)+e.slice(1),mn=({nome:e})=>(0,ge.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:ot[e]()});function Ar({value:e,defaultValue:t,onChange:a,view:i,defaultView:n="week",onViewChange:o,events:r=[],onAdd:s,addLabel:l,action:d,today:c,weekStart:f,className:p,style:v,"aria-label":S}){let N=Ee(),_=Jl(),w=(0,_t.useRef)(null),R=(0,_t.useRef)(!1),[F,k]=(0,_t.useState)(t),[D,O]=(0,_t.useState)(n),h=pn(c)??(_?null:Ql()),E=pn(e)??pn(F)??h,y=E??0,T=(i??D)==="month"?"month":"week",H=T==="month",m=f??(/^(pt|en)\b/.test(N)?0:1),{primeiro:u,ultimo:g,inicio:q,semanas:b,linha:C,coluna:A}=ed(y,m),[L,B]=(0,_t.useState)(E),[U,j]=(0,_t.useState)(!1),[z,W]=(0,_t.useState)();L!==E&&(B(E),L!==null&&(j(!0),Ba(L,0,1)!==u&&W(y>L?"frente":"tras")));let Y=ie=>{ie!==E&&(e===void 0&&k(ua(ie)),a?.(ua(ie)))},x=ie=>{R.current=!0,Y(ie)},P=ie=>Y(H?fn(y,ie):y+7*ie);(0,_t.useLayoutEffect)(()=>{R.current&&w.current.querySelector(".ob-cal__botao[data-escolhido]")?.focus({preventScroll:!0}),R.current=!1},[E]);let Z=ie=>{if(ie.altKey||ie.ctrlKey||ie.metaKey)return;let se=yt(N)?-1:1,Ie={ArrowLeft:y-se,ArrowRight:y+se,ArrowUp:y-7,ArrowDown:y+7,Home:y-A,End:y-A+6,PageUp:fn(y,-1),PageDown:fn(y,1)}[ie.key];Ie!==void 0&&(ie.preventDefault(),x(Ie))},G=(ie,se)=>new Intl.DateTimeFormat(N,{timeZone:"UTC",...se}).format(la(ie)),Q=new Map;for(let ie of r)Q.set(ie.date,[...Q.get(ie.date)??[],ie]);let ee=[...Q.get(ua(y))??[]].sort((ie,se)=>(ie.time??"").localeCompare(se.time??"")),he=ee.length>dn?dn-1:dn,Ve=ee.slice(0,he),Fe=ee.length-Ve.length,ae=Lr(G(y,{month:"long",year:"numeric"}),N);return(0,ge.jsxs)("section",{ref:w,className:["ob-cal",p].filter(Boolean).join(" "),"aria-label":S??I("aui.cal.label"),"data-vaga":E===null||void 0,style:{"--semanas":H?b:1,"--linha":C,"--disco":H?C:0,"--coluna":A,"--itens":Math.max(1,Ve.length+(Fe?1:0)),...v},children:[(0,ge.jsxs)("div",{className:"ob-cal__topo",children:[(0,ge.jsx)(ka,{variant:"tray",size:"sm","aria-label":I("aui.cal.view"),value:T,onChange:ie=>{i===void 0&&O(ie),o?.(ie)},options:[{value:"week",label:I("aui.cal.week")},{value:"month",label:I("aui.cal.month")}]}),(0,ge.jsxs)("div",{className:"ob-cal__acoes",children:[(0,ge.jsx)(Ut,{variant:"secondary",className:"ob-cal__volta",icon:(0,ge.jsx)(mn,{nome:"back"}),label:I(H?"aui.cal.prevMonth":"aui.cal.prevWeek"),onClick:()=>P(-1)}),(0,ge.jsx)(Ut,{variant:"secondary",className:"ob-cal__segue",icon:(0,ge.jsx)(mn,{nome:"back"}),label:I(H?"aui.cal.nextMonth":"aui.cal.nextWeek"),onClick:()=>P(1)}),d]})]}),(0,ge.jsxs)("time",{className:"ob-cal__data",dateTime:E===null?void 0:ua(y),children:[(0,ge.jsx)("span",{className:"ob-cal__numero","data-entra":U||void 0,children:la(y).getUTCDate()},"n"+y)," ",(0,ge.jsxs)("span",{className:"ob-cal__nome","data-entra":U||void 0,children:[(0,ge.jsx)("strong",{children:Lr(G(y,{weekday:"long"}),N)})," ",(0,ge.jsx)("small",{children:ae})]},"d"+y)]}),(0,ge.jsxs)("div",{className:"ob-cal__sulco",role:"grid","aria-label":ae,onKeyDown:Z,children:[(0,ge.jsx)("div",{className:"ob-cal__semana ob-cal__letras",role:"row",children:Array.from({length:7},(ie,se)=>(0,ge.jsx)("span",{role:"columnheader","aria-label":G(q+se,{weekday:"long"}),children:G(q+se,{weekday:"narrow"})},se))}),(0,ge.jsxs)("div",{className:"ob-cal__janela",role:"rowgroup",children:[(0,ge.jsx)("span",{className:"ob-cal__disco","aria-hidden":"true"}),(0,ge.jsx)("div",{className:"ob-cal__dias",role:"presentation","data-entra":z,children:Array.from({length:b},(ie,se)=>(0,ge.jsx)("div",{className:"ob-cal__semana",role:"row","data-fora":!H&&se!==C||void 0,children:Array.from({length:7},(Ie,Qe)=>{let Me=q+se*7+Qe,De=Q.get(ua(Me))?.length??0,rt=Me===E;return(0,ge.jsx)("div",{role:"gridcell","aria-selected":rt,children:(0,ge.jsxs)("button",{type:"button",className:"ob-cal__botao",tabIndex:rt?0:-1,onClick:()=>x(Me),"data-escolhido":rt||void 0,"data-outro":Me<u||Me>g||void 0,"aria-current":Me===h?"date":void 0,"aria-label":[G(Me,{dateStyle:"full"}),De?I("aui.cal.events",{count:De}):""].filter(Boolean).join(", "),children:[la(Me).getUTCDate(),De>0&&(0,ge.jsx)("span",{className:"ob-cal__pontos","aria-hidden":"true",children:Array.from({length:Math.min(3,De)},(mt,gt)=>(0,ge.jsx)("i",{},gt))})]})},Qe)})},se))},u)]})]}),(0,ge.jsxs)("div",{className:"ob-cal__pe",children:[(0,ge.jsx)("div",{className:"ob-cal__agenda","aria-live":"polite",children:(0,ge.jsxs)("ul",{"data-entra":U||void 0,children:[Ve.map((ie,se)=>(0,ge.jsxs)("li",{children:[ie.time&&(0,ge.jsx)("time",{children:ie.time}),(0,ge.jsx)("b",{children:ie.title}),ie.place&&(0,ge.jsx)("span",{children:ie.place})]},ie.id??se)),!ee.length&&(0,ge.jsx)("li",{children:(0,ge.jsx)("span",{children:I("aui.cal.empty")})}),Fe>0&&(0,ge.jsx)("li",{children:(0,ge.jsx)("span",{children:I("aui.cal.more",{count:Fe})})})]},y)}),s&&(0,ge.jsx)(Ut,{variant:"primary",className:"ob-cal__mais",icon:(0,ge.jsx)(mn,{nome:"plus"}),label:l??I("aui.cal.add"),onClick:()=>s(ua(y))})]})]})}var ue=V(de(),1);var X=V(te(),1),Ur=V(de(),1),di=(...e)=>e.filter(Boolean).join(" "),Ca=({nome:e,size:t=16,grosso:a=1.9})=>(0,X.jsx)("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:a,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:ot[e]()}),td=["byte","kilobyte","megabyte","gigabyte","terabyte"],Br=e=>Math.min(4,Math.floor(Math.log10(Math.max(1,e))/3+1e-9)),Fr=(e,t)=>t>1&&e/1e3**t<100?1:0,xn=e=>{let t=Br(e);return $e(e/1e3**t,{style:"unit",unit:td[t],unitDisplay:t?"short":"long",maximumFractionDigits:Fr(e,t)})},ad=(e,t)=>{let a=Br(t),i=Fr(t,a);return $e(e/1e3**a,{minimumFractionDigits:i,maximumFractionDigits:i})},id=(e,t)=>{try{return new Intl.NumberFormat(Oe(),{style:"unit",unit:t,unitDisplay:"narrow"}).formatToParts(e).filter(a=>a.type!=="literal").map(a=>a.value).join("\xA0")}catch{return`${e}`}},nd=e=>{let t=e>=60,a=t?Math.round(e/60):e;return I("aui.file.left",{count:a,time:id(a,t?"minute":"second")})},od=e=>{let t=e.lastIndexOf(".");return t>0&&e.length-t<=6?[e.slice(0,t),e.slice(t)]:[e,""]},Or=e=>(e??"").split(",").map(t=>t.trim().toLowerCase()).filter(Boolean);function rd({name:e,type:t=""},a){let i=Or(a),n=e.toLowerCase(),o=t.toLowerCase();return!i.length||i.some(r=>r==="*/*"?!0:r.startsWith(".")?n.endsWith(r):r.endsWith("/*")?o?o.startsWith(r.slice(0,-1)):qr(e)+"/*"===r:o===r)}var Rr={"image/*":"aui.file.images","video/*":"aui.file.videos","audio/*":"aui.file.audio"};function Wr(e){let t=[...new Set(Or(e).filter(a=>a!=="*/*").map(a=>Rr[a]?I(Rr[a]):a.replace(/^\.|^.*\//,"").toUpperCase()))];try{return new Intl.ListFormat(Oe(),{type:"disjunction"}).format(t)}catch{return t.join(", ")}}function sd(e,t,a){if(e.length>1)return I("aui.file.rejected",{count:e.length});let[{file:i,reason:n}]=e;return n==="type"?I("aui.file.badType",{name:i.name,types:Wr(t)}):n==="size"?I("aui.file.tooBig",{name:i.name,size:xn(a)}):I("aui.file.onlyOne")}var Fa=(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)("path",{d:"M13.500 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.500z"}),(0,X.jsx)("path",{d:"M13.500 3v3.500a2 2 0 0 0 2 2H19"})]}),cd={image:(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)("rect",{x:"3",y:"4.500",width:"18",height:"15",rx:"2.500"}),(0,X.jsx)("circle",{cx:"8.300",cy:"9.500",r:"1.500"}),(0,X.jsx)("path",{d:"m3.500 17.500 4.700-4.200 3.200 2.800 4.300-4.600 5 5"})]}),video:(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)("rect",{x:"3",y:"4.500",width:"18",height:"15",rx:"2.500"}),(0,X.jsx)("path",{d:"M10 9v6l5-3z"})]}),audio:(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)("circle",{cx:"6.500",cy:"17.500",r:"2.500"}),(0,X.jsx)("circle",{cx:"17",cy:"15.500",r:"2.500"}),(0,X.jsx)("path",{d:"M9 17.500V6l10.500-2.200v11.700"})]}),pdf:(0,X.jsxs)(X.Fragment,{children:[Fa,(0,X.jsx)("path",{d:"M8.300 17.800c2.500-1 4-3.900 4-5.800 0-1.300-1.500-1.300-1.500 0 0 2.100 2.200 4.200 4.900 4.200"})]}),text:(0,X.jsxs)(X.Fragment,{children:[Fa,(0,X.jsx)("path",{d:"M9 12.500h6M9 16.500h4"})]}),sheet:(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2.500"}),(0,X.jsx)("path",{d:"M3 9.300h18M3 14.700h18M9.500 9.300V20"})]}),slides:(0,X.jsx)(X.Fragment,{children:(0,X.jsx)("path",{d:"M3 4h18M4.500 4v10a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V4M12 16v4.500M8.500 20.500h7M9 12v-1.500M12 12V8M15 12V9.500"})}),zip:(0,X.jsxs)(X.Fragment,{children:[Fa,(0,X.jsx)("path",{d:"M9.500 5.800v.400M9.500 9.300v.400"}),(0,X.jsx)("rect",{x:"7.800",y:"12.700",width:"3.400",height:"5",rx:"1.200"})]}),code:(0,X.jsxs)(X.Fragment,{children:[Fa,(0,X.jsx)("path",{d:"m10 12-2 2.300 2 2.300M14 12l2 2.300-2 2.300"})]}),key:ot.key(),file:Fa},zr=Object.fromEntries(Object.entries({image:"png jpg jpeg gif webp avif heic heif svg bmp tif tiff ico psd ai raw dng",video:"mp4 mov m4v avi mkv webm mpg mpeg wmv",audio:"mp3 wav m4a aac ogg oga flac aiff opus wma",pdf:"pdf",text:"txt md rtf doc docx odt pages epub",sheet:"xls xlsx xlsm ods csv tsv numbers",slides:"ppt pptx odp key",zip:"zip rar 7z tar gz tgz bz2 xz",code:"js mjs ts jsx tsx json html htm css xml yml yaml toml sql py go rb php java kt swift c h cpp cs rs sh",key:"pem crt cer der p12 pfx p8 pub ppk"}).flatMap(([e,t])=>t.split(" ").map(a=>[a,e]))),qr=(e,t="")=>{let a=e.slice(e.lastIndexOf(".")+1).toLowerCase(),i=t.split("/")[0];return e.includes(".")&&Object.hasOwn(zr,a)&&zr[a]||(["image","video","audio","text"].includes(i)?i:"file")},gn=144,Pr=new WeakMap,Ir=Promise.resolve(),ud=e=>new Promise((t,a)=>{let i=new FileReader;i.onerror=a,i.onload=()=>{let n=new Image;n.onload=()=>t(n),n.onerror=a,n.src=i.result},i.readAsDataURL(e)});async function ld(e){let t=await createImageBitmap(e).catch(()=>ud(e)),{width:a,height:i}=t,n=gn/Math.min(a,i),o=document.createElement("canvas"),r=o.getContext("2d");return o.width=Math.min(a*n,gn*1.5),o.height=Math.min(i*n,gn*1.5),r.imageSmoothingQuality="high",r.drawImage(t,(o.width-a*n)/2,(o.height-i*n)/2,a*n,i*n),t.close?.(),o}function dd(e){let t=Pr.get(e);return t||(Pr.set(e,t={pronta:null}),t.espera=Ir=Ir.then(()=>ld(e)).then(a=>{t.pronta=a},()=>{})),t}function $r({nome:e,file:t,src:a,size:i=26}){let n=qr(e,t?.type),o=!a&&n==="image"&&typeof Blob<"u"&&t instanceof Blob?t:null,r=(0,ue.useRef)(null),s=(0,ue.useRef)(null),[l,d]=(0,ue.useState)(null),[c,f]=(0,ue.useState)(null);return(0,ue.useLayoutEffect)(()=>{if(!o)return;let p=!0,v=dd(o),S=N=>{let _=r.current;!p||!_||!v.pronta||(_.width=v.pronta.width,_.height=v.pronta.height,_.getContext("2d").drawImage(v.pronta,0,0),d(o),N&&!ze()&&_.animate([{opacity:0},{opacity:1}],{duration:200,easing:"ease"}))};return v.pronta?S(!1):v.espera.then(()=>S(!0)),()=>{p=!1}},[o]),(0,ue.useEffect)(()=>{let p=s.current;p?.complete&&!p.naturalWidth&&p.getAttribute("src")&&p.decode?.().catch(()=>f(a))},[a]),a&&c!==a?(0,X.jsx)("img",{ref:s,src:a,alt:"",onError:()=>f(a)}):(0,X.jsxs)(X.Fragment,{children:[!(o&&l===o)&&(0,X.jsx)("svg",{width:i,height:i,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.75,strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","data-familia":n,children:cd[n]}),o&&(0,X.jsx)("canvas",{ref:r,hidden:l!==o})]})}var pd=140,fd=6,hn=16,bn=e=>Array.from(e.dataTransfer?.types??[]).includes("Files"),jr=(e,t,a)=>Math.max(t,Math.min(a,e));function md(e,t){let[a,i]=(0,ue.useState)(null),n=(0,ue.useRef)({x:0,vx:0});return(0,ue.useEffect)(()=>{let o,r=()=>{clearTimeout(o),i(null)},s=d=>{if(!bn(d))return;!d.defaultPrevented&&!d.target.closest?.("input, textarea, [contenteditable]")&&(d.preventDefault(),d.dataTransfer.dropEffect="none");let c=e.current;if(!c||t)return;let f=c.getBoundingClientRect(),{clientX:p,clientY:v}=d,S=n.current;n.current={x:p,vx:S.vx*.7+(p-S.x)*.3};let N=c.contains(d.target),_=Math.hypot(Math.max(f.left-p,0,p-f.right),Math.max(f.top-v,0,v-f.bottom)),w=p-(f.left+f.width/2),R=v-(f.top+f.height/2),F=Math.hypot(w,R)||1,k=Math.min(1,F/60)*fd;c.style.setProperty("--puxa-x",(w/F*k).toFixed(1)+"px"),c.style.setProperty("--puxa-y",(R/F*k).toFixed(1)+"px"),i(N?"sobre":_<pd?"perto":null),clearTimeout(o),o=setTimeout(r,700)},l=d=>{d.relatedTarget||r()};return addEventListener("dragover",s),addEventListener("dragleave",l),addEventListener("drop",r),addEventListener("dragend",r),()=>{r(),removeEventListener("dragover",s),removeEventListener("dragleave",l),removeEventListener("drop",r),removeEventListener("dragend",r)}},[t]),[t?null:a,n]}function gd({file:e,x:t,y:a,giro:i,ordem:n,aoChegar:o}){let r=(0,ue.useRef)(null);return(0,ue.useLayoutEffect)(()=>{let s=r.current,l=s.parentElement.querySelector(".ob-solta__disco"),d=s.parentElement.getBoundingClientRect(),c=l.getBoundingClientRect(),f=(_,w)=>`translate(${_}px, ${w}px)`,p=c.left-d.left+c.width/2,v=c.top-d.top+c.height/2,S=s.animate([{transform:`${f(t,a)} rotate(${i}deg) scale(0.9)`,opacity:0},{transform:`${f(t,a-8)} rotate(${i}deg) scale(1)`,opacity:1,offset:.22,easing:"cubic-bezier(0.5, 0, 0.3, 1)"},{transform:`${f(p,v)} rotate(${-i/3}deg) scale(0.42)`,opacity:1,offset:.86},{transform:`${f(p,v)} rotate(0deg) scale(0.2)`,opacity:0}],{duration:520,delay:n*70,fill:"both"}),N=setTimeout(o,1200);return S.onfinish=o,()=>{clearTimeout(N),S.onfinish=null,S.cancel()}},[]),(0,X.jsx)("span",{ref:r,className:"ob-solta__voo","aria-hidden":"true",children:(0,X.jsx)($r,{nome:e.name,file:e,size:30})})}var hd=320;function _n({onFiles:e,onReject:t,accept:a,maxSize:i,multiple:n=!0,disabled:o=!1,label:r,activeLabel:s,hint:l,error:d,name:c,className:f,style:p,"aria-label":v}){Ee();let S=(0,ue.useId)(),N=(0,ue.useRef)(null),_=(0,ue.useRef)(null),[w,R]=md(N,o),[F,k]=(0,ue.useState)([]),[D,O]=(0,ue.useState)(!1),[h,E]=(0,ue.useState)(null),y=(0,ue.useRef)(0),T=d||h&&sd(h,a,i)||null,[H,m]=(0,ue.useState)(T);T&&T!==H&&m(T),(0,ue.useEffect)(()=>{if(T||!H)return;let C=setTimeout(()=>m(null),hd);return()=>clearTimeout(C)},[T,H]),(0,ue.useEffect)(()=>{if(!D)return;let C=setTimeout(()=>O(!1),220);return()=>clearTimeout(C)},[D]);let u=(C,A)=>{if(!C.length||o)return;let L=[],B=[];for(let U of C){let j=rd(U,a)?i!=null&&U.size>i?"size":!n&&L.length?"count":null:"type";j?B.push({file:U,reason:j}):L.push(U)}if(E(B.length?B:null),B.length&&t?.(B),!!L.length){if(A&&!ze()){let U=N.current.getBoundingClientRect(),j=jr(R.current.vx*1.2,-hn,hn)||hn/2;k(z=>[...z,...L.slice(0,3).map((W,Y)=>({key:++y.current,file:W,ordem:Y,giro:j+Y*9,x:A.x-U.left+Y*14,y:A.y-U.top-Y*6}))])}else O(!0);e?.(L)}},g=C=>{k(A=>A.filter(L=>L.key!==C)),O(!0)},q=[a&&Wr(a),i!=null&&I("aui.file.upTo",{size:xn(i)})].filter(Boolean).join(" \xB7 "),b=l??q.charAt(0).toUpperCase()+q.slice(1);return(0,X.jsxs)("div",{ref:N,className:di("ob-solta",f),style:p,"data-onde":w??void 0,"data-engole":D||void 0,"data-invalid":T?!0:void 0,"data-disabled":o||void 0,onDragOver:C=>{bn(C)&&(C.preventDefault(),C.dataTransfer.dropEffect=o?"none":"copy")},onDrop:C=>{bn(C)&&(C.preventDefault(),u([...C.dataTransfer.files],{x:C.clientX,y:C.clientY}))},children:[(0,X.jsxs)("button",{type:"button",className:"ob-solta__area",disabled:o,"aria-label":v,"aria-describedby":di(b&&S+"-dica",T&&S+"-aviso")||void 0,onClick:()=>_.current.click(),children:[(0,X.jsx)("span",{className:"ob-solta__disco",children:(0,X.jsx)(Ca,{nome:"share",size:22})}),(0,X.jsxs)("span",{className:"ob-solta__nome",children:[(0,X.jsx)("span",{"data-vez":"parado",children:r??(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)("span",{className:"ob-solta__mouse",children:[I("aui.file.drop"),(0,X.jsxs)("span",{className:"ob-oculto",children:[" ",I("aui.file.orPick")]})]}),(0,X.jsx)("span",{className:"ob-solta__toque",children:I("aui.file.pick")})]})}),(0,X.jsx)("span",{"data-vez":"sobre","aria-hidden":"true",children:s??I("aui.file.release")})]}),b&&(0,X.jsx)("span",{id:S+"-dica",className:"ob-solta__dica",children:b})]}),(0,X.jsx)("input",{ref:_,type:"file",hidden:!0,tabIndex:-1,"aria-hidden":"true",name:c,accept:a,multiple:n,disabled:o,onChange:C=>{u([...C.target.files]),c||(C.target.value="")}}),(0,X.jsx)("div",{className:"ob-solta__gaveta",role:"alert",children:(0,X.jsx)("div",{children:(T??H)&&(0,X.jsx)("p",{id:S+"-aviso",children:T??H})})}),F.map(C=>(0,Ur.createElement)(gd,{...C,key:C.key,aoChegar:()=>g(C.key)}))]})}function bd(e,t,a){let i=(0,ue.useRef)(null),[n,o]=(0,ue.useState)(null);return(0,ue.useEffect)(()=>{if(!a||!(e>=0)||!t){i.current=null,o(null);return}let r=performance.now(),s=i.current;if(!s||e<s.loaded){i.current={agora:r,loaded:e},o(null);return}let l=(r-s.agora)/1e3,d=e-s.loaded;e>=t?o(null):l>.5&&d>0&&o(Math.ceil((t-e)/(d/l)))},[e,t,a]),n}var vd=110;function xd({parte:e,nome:t}){let a=(0,ue.useRef)(null),i=(0,ue.useRef)(null),n=e==null,o=e??0,[r]=(0,ue.useState)(()=>({pos:o,alvo:o,quadro:0}));(0,ue.useLayoutEffect)(()=>{let l=a.current,d=i.current=Dt([l],()=>({comprimento:l.clientWidth,alto:l.clientHeight,grosso:4,borda:l.clientHeight/2}),{direto:!0}),c=new ResizeObserver(()=>d.desenha());return c.observe(l),()=>{cancelAnimationFrame(r.quadro),r.quadro=0,c.disconnect(),d.fim(),i.current=null}},[r]),(0,ue.useLayoutEffect)(()=>{if(r.alvo=o,(n||ze())&&(r.pos=o),n||r.pos===o){cancelAnimationFrame(r.quadro),r.quadro=0,i.current?.vai(n?"nada":o);return}if(r.quadro)return;let l,d=c=>{let f=l===void 0?16:Math.min(50,c-l),p=r.alvo-r.pos;l=c,r.pos=Math.abs(p)<.002?r.alvo:r.pos+p*(1-Math.exp(-f/vd)),i.current?.vai(r.pos),r.quadro=r.pos===r.alvo?0:requestAnimationFrame(d)};r.quadro=requestAnimationFrame(d)},[o,n,r]);let s=n?void 0:Math.round(e*100);return(0,X.jsx)("div",{className:"ob-barra","data-espera":n||void 0,children:(0,X.jsx)("div",{ref:a,className:"ob-barra__trilho",role:"progressbar","aria-label":t,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":s})})}var vn=({status:e,error:t,loaded:a,size:i})=>e??(t?"error":a==null||i!=null&&a>=i?"done":"uploading");function yn({name:e,file:t,size:a,loaded:i,status:n,error:o,src:r,secondsLeft:s,onRemove:l,onRetry:d,className:c,style:f}){Ee();let p=vn({status:n,error:o,loaded:i,size:a}),v=p==="uploading",[S,N]=od(e),_=bd(i,a,v),w=s??_,R=p==="waiting"?0:p==="done"?1:a>0&&i!=null?jr(i/a,0,1):v?null:0,[F,k]=(0,ue.useState)(p),[D,O]=(0,ue.useState)(!1);F!==p&&(k(p),O(!0));let h=a!=null&&xn(a),E={waiting:[h,I("aui.file.waiting")],uploading:[h&&i!=null?I("aui.file.sent",{sent:ad(Math.min(i,a),a),total:h}):h||I("aui.file.uploading"),w>0&&nd(w)],done:[h,(0,X.jsxs)("span",{className:"ob-arquivo__feito",children:[(0,X.jsx)(Ca,{nome:"check",size:12,grosso:2.6}),I("aui.file.done")]},"feito")],error:[(0,X.jsx)("span",{className:"ob-arquivo__erro",children:o||I("aui.file.failed")},"erro")]}[p].filter(Boolean),y=(0,X.jsxs)("span",{className:"ob-arquivo__troca",children:[(0,X.jsx)(Ca,{nome:"x"}),(0,X.jsx)(Ca,{nome:"check",grosso:2.4})]});return(0,X.jsxs)("div",{className:di("ob-arquivo",c),style:f,role:"group","aria-label":e,"data-estado":p,children:[(0,X.jsx)("span",{className:"ob-arquivo__marca","aria-hidden":"true",children:(0,X.jsx)($r,{nome:e,file:t,src:r})}),(0,X.jsxs)("div",{className:"ob-arquivo__texto",children:[(0,X.jsxs)("p",{className:"ob-arquivo__nome",children:[(0,X.jsx)("span",{children:S}),(0,X.jsx)("span",{children:N}),R!=null&&p!=="error"&&(0,X.jsx)("span",{className:"ob-arquivo__parte","aria-hidden":"true",children:$e(R,{style:"percent",maximumFractionDigits:0})})]}),(0,X.jsx)("p",{className:"ob-arquivo__meta","data-entra":D||void 0,children:E.flatMap((T,H)=>H?[" \xB7 ",T]:[T])},p),(0,X.jsx)("div",{className:"ob-arquivo__barra","aria-hidden":v?void 0:!0,children:(0,X.jsx)(xd,{parte:R,nome:e})})]}),(0,X.jsxs)("div",{className:"ob-arquivo__acoes",children:[p==="error"&&d&&(0,X.jsx)(Ut,{icon:(0,X.jsx)(Ca,{nome:"refresh"}),label:I("aui.file.retry",{name:e}),onClick:()=>d()}),l?(0,X.jsx)(Ut,{className:"ob-arquivo__botao",icon:y,label:I(v||p==="waiting"?"aui.file.cancel":"aui.file.remove",{name:e}),onClick:()=>l()}):(0,X.jsx)("span",{className:"ob-arquivo__botao ob-arquivo__selo","aria-hidden":"true",children:y})]})]})}var Dr="cubic-bezier(0.22, 1, 0.36, 1)",_d=[];function yd({sai:e,pronta:t,aoSair:a,children:i}){let n=(0,ue.useRef)(null),o=(r,s)=>({marginBottom:-(r.offsetHeight+parseFloat(getComputedStyle(r).marginTop))+"px",opacity:0,transform:s});return(0,ue.useLayoutEffect)(()=>{t.current&&!ze()&&n.current.animate([o(n.current,"translateY(-10px) scale(0.97)"),{}],{duration:420,easing:Dr})},[]),(0,ue.useLayoutEffect)(()=>{let r=n.current;if(!e)return;if(r.contains(document.activeElement)){let d=c=>{let f=r[c];for(;f&&f.inert;)f=f[c];return f?.querySelector(".ob-arquivo__acoes button")};(d("nextElementSibling")??d("previousElementSibling")??r.closest(".ob-envio").querySelector(".ob-solta__area"))?.focus({preventScroll:!0})}if(r.inert=!0,ze())return a();let s=r.animate([{},{opacity:0,transform:`translateX(${yt()?-28:28}px)`,offset:.45},o(r,`translateX(${yt()?-28:28}px)`)],{duration:380,easing:Dr,fill:"forwards"}),l=setTimeout(a,900);return s.onfinish=a,()=>{clearTimeout(l),s.onfinish=null,s.cancel(),r.inert=!1}},[e]),(0,X.jsx)("li",{ref:n,children:i})}function Hr(e,t){let a=t.map(n=>({file:n,sai:!1})),i=n=>a.findIndex(o=>o.file.id===n);return e.forEach(({file:n},o)=>{i(n.id)<0&&a.splice(o?i(e[o-1].file.id)+1:0,0,{file:n,sai:!0})}),a}function Vr({files:e=_d,onAdd:t,onReject:a,onRemove:i,onRetry:n,title:o,description:r,label:s,hint:l,accept:d,maxSize:c,multiple:f=!0,disabled:p,error:v,onDone:S,done:N=!1,doneLabel:_,doneMessage:w,className:R,style:F,"aria-label":k}){Ee();let D=(0,ue.useId)(),O=(0,ue.useRef)(!1),h=(0,ue.useRef)(null),[E,y]=(0,ue.useState)(""),[T,H]=(0,ue.useState)(e),[m,u]=(0,ue.useState)(()=>Hr([],e));T!==e&&(H(e),u(Hr(m,e))),(0,ue.useEffect)(()=>{O.current=!0},[]),(0,ue.useEffect)(()=>{let C=new Map(e.map(B=>[B.id,vn(B)])),A=h.current;if(h.current=C,!A)return;let L=e.filter(B=>A.has(B.id)&&A.get(B.id)!==C.get(B.id)).map(B=>({done:`${I("aui.file.done")}: ${B.name}`,error:`${B.name}: ${B.error||I("aui.file.failed")}`})[C.get(B.id)]).filter(Boolean);L.length&&y(L.join(". "))},[e]);let g=o===void 0?I("aui.file.title"):o,q=e.some(C=>["waiting","uploading"].includes(vn(C))),b=r===void 0?e.length?I("aui.file.count",{count:e.length}):I("aui.file.help"):r;return(0,X.jsxs)("section",{className:di("ob-envio",R),style:F,"aria-labelledby":k||g==null?void 0:D,"aria-label":k,children:[g!=null&&(0,X.jsx)("h2",{id:D,className:"ob-envio__titulo",children:g}),b!=null&&(0,X.jsx)("p",{className:"ob-envio__apoio","aria-live":"polite",children:b}),(0,X.jsx)(_n,{onFiles:t,onReject:a,accept:d,maxSize:c,multiple:f,disabled:p,label:s,hint:l,error:v}),(0,X.jsx)("ul",{className:"ob-envio__lista",children:m.map(({file:{id:C,...A},sai:L})=>(0,X.jsx)(yd,{sai:L,pronta:O,aoSair:()=>u(B=>B.filter(U=>!(U.sai&&U.file.id===C))),children:(0,X.jsx)(yn,{...A,onRemove:i&&(()=>i(C)),onRetry:n&&(()=>n(C))})},C))}),(0,X.jsx)("span",{className:"ob-oculto",role:"status",children:E}),S&&(0,X.jsx)(ia,{className:"ob-envio__fim",variant:"primary",size:"lg",disabled:q||p,"data-feito":N||void 0,"aria-disabled":N||void 0,icon:N?(0,X.jsx)(Ca,{nome:"check",grosso:2.4}):void 0,onClick:()=>{N||S()},children:N?w??I("aui.file.allDone"):_??I("aui.file.finish")})]})}var wd=1/3,Kr=.5,Yr=4,kd=12,Gr=24,Md=6,Xr={duration:380,easing:"cubic-bezier(0.22, 1, 0.36, 1)"},Nd="button, a, input, select, textarea, label, [role='button'], [contenteditable]",Zr=e=>Gr*(1-1/(1+e/(Gr*2))),Ed=e=>parseFloat(getComputedStyle(e).translate.split(" ")[1])||0;function Cd(e){let t=e.previousElementSibling;for(;t&&!t.matches(".ob-scrim");)t=t.previousElementSibling;return t}function Jr(e){for(let t of e?.getAnimations?.()??[])(t.animationName?/^ob-(folha-sobe|gaveta-cor)$/.test(t.animationName):t.id==="ob-folha")&&t.cancel()}var ke=null;function Td(e){ke.y=e,ke.folha.style.translate=`0 ${e}px`,ke.veu&&(ke.veu.style.opacity=String(1-Math.min(1,Math.max(0,e)/ke.altura)))}function wn(e,t,a){let i=t?.style.opacity||"1";e.style.translate="",t&&(t.style.opacity="");let n=()=>{ke?.folha!==e&&e.removeAttribute("data-puxa")};if(ze()||!a||typeof e.animate!="function")return n();let o=e.animate([{translate:`0 ${a}px`},{translate:"0 0"}],{...Xr,id:"ob-folha"});o.onfinish=n,t?.animate([{opacity:i},{opacity:1}],{...Xr,id:"ob-folha"})}function Sd({folha:e,veu:t,altura:a,y:i},n){let o=Math.max(1,a-i),r=Math.round(Math.min(260,Math.max(120,n>0?o/n:260))),s={ms:r,curva:`cubic-bezier(0.3, ${(.3*Math.min(2,Math.max(0,n)*r/o)).toFixed(3)}, 0.7, 0.9)`};ya.set(e,s),ya.set(t,s),t.click(),setTimeout(()=>{ya.delete(e),ya.delete(t),e.isConnected&&ke?.folha!==e&&wn(e,t,i)},120)}function Ld(e){if(ke||!e.isPrimary||e.button!==0)return;let t=e.target.closest?.(".ob-sheet"),a=t?.querySelector(":scope > .ob-sheet__grip");if(!a||t.closest("[data-copia]"))return;let i=e.target===a;if(!i&&(!a.nextElementSibling?.contains(e.target)||e.target.closest(Nd)))return;let n=Cd(t),o=t.getBoundingClientRect(),r=Ed(t),s=n&&getComputedStyle(n).opacity;Jr(t),Jr(n),ke={id:e.pointerId,folha:t,veu:n,barra:a,naBarra:i,y:r,altura:t.offsetHeight,escala:o.height/t.offsetHeight||1,base:r,inicio:e.clientY,andou:!1,pontos:[[e.timeStamp,e.clientY]],podeFechar:!!n?.matches("button:not(:disabled)")},t.setAttribute("data-puxa",""),i&&a.setAttribute("data-toque",""),r&&(t.style.translate=`0 ${r}px`,n&&(n.style.opacity=s))}function Ad(e){if(!ke||e.pointerId!==ke.id)return;let t=(e.clientY-ke.inicio)/ke.escala;if(!ke.andou){if(Math.abs(t)<Yr)return;ke.andou=!0,ke.inicio+=Math.sign(t)*Yr*ke.escala,ke.barra.setAttribute("data-toque","");try{ke.folha.setPointerCapture(ke.id)}catch{}}for(ke.pontos.push([e.timeStamp,e.clientY]);ke.pontos.length>2&&e.timeStamp-ke.pontos[0][0]>80;)ke.pontos.shift();let a=ke.base+(e.clientY-ke.inicio)/ke.escala;Td(a<0?ze()?0:-Zr(-a):ke.podeFechar?a:ze()?0:Zr(a))}function Qr(e){if(!ke||e.pointerId!==ke.id)return;let t=ke;ke=null;let{folha:a,veu:i,barra:n,y:o}=t;if(setTimeout(()=>{ke?.barra!==n&&n.removeAttribute("data-toque")},t.andou?0:180),!a.isConnected)return;if(!t.andou){if(o||!t.naBarra||e.type!=="pointerup"||ze())return wn(a,i,o);let f=a.animate([{translate:"0 0"},{translate:`0 ${Md}px`,offset:.35},{translate:"0 0"}],{duration:320,easing:"ease-out",id:"ob-folha"});f.onfinish=()=>{ke?.folha!==a&&a.removeAttribute("data-puxa")};return}let[r,s]=t.pontos[0],d=e.timeStamp-t.pontos.at(-1)[0]>80||e.timeStamp<=r?0:(t.pontos.at(-1)[1]-s)/t.escala/(e.timeStamp-r);e.type==="pointerup"&&t.podeFechar&&o>=kd&&(d>=Kr||o>=t.altura*wd&&d>-Kr)?Sd(t,d):wn(a,i,o)}typeof document=="object"&&!globalThis.__obFolha&&(globalThis.__obFolha=!0,document.addEventListener("pointerdown",Ld),document.addEventListener("pointermove",Ad,{passive:!0}),document.addEventListener("pointerup",Qr),document.addEventListener("pointercancel",Qr));var Le=null,Rd=(e,t,a)=>[...e.querySelectorAll(".ob-tab")].find(i=>{let n=i.getBoundingClientRect();return t>=n.left&&t<=n.right&&a>=n.top&&a<=n.bottom});function es(e){if(Le.aba===e&&Le.quadro)return;if(Le.aba=e,!e){Le.quadro?.remove(),Le.quadro=null;return}Le.quadro||(Le.quadro=document.createElement("div"),Le.quadro.className="ob-aba-grande",Le.quadro.setAttribute("aria-hidden","true"),Le.barra.closest(".ob-app").append(Le.quadro));let t=document.createElement("span");t.textContent=e.querySelector(".ob-tab__label")?.textContent??"",Le.quadro.replaceChildren(e.querySelector(".ob-tab__icon svg").cloneNode(!0),t)}function pi(){Le&&(clearTimeout(Le.espera),Le.quadro?.remove(),Le=null)}function zd(e){if(!e.isPrimary||e.button!==0)return;pi();let t=e.target.closest?.('.ob-app[data-letra="grande"] .ob-tabbar .ob-tab');t&&(Le={id:e.pointerId,barra:t.closest(".ob-tabbar"),x:e.clientX,y:e.clientY,aba:null,quadro:null,viu:!1},Le.espera=setTimeout(()=>{Le.viu=!0,es(t)},500))}function Pd(e){!Le||e.pointerId!==Le.id||(Le.viu?es(Rd(Le.barra,e.clientX,e.clientY)):Math.hypot(e.clientX-Le.x,e.clientY-Le.y)>10&&pi())}function Id(e){if(!Le||e.pointerId!==Le.id)return;let{viu:t,aba:a}=Le;if(pi(),!t)return;let i=n=>{n.isTrusted&&(n.preventDefault(),n.stopPropagation())};addEventListener("click",i,!0),setTimeout(()=>removeEventListener("click",i,!0),80),a?.click()}typeof document<"u"&&(addEventListener("pointerdown",zd,!0),addEventListener("pointermove",Pd,!0),addEventListener("pointerup",Id,!0),addEventListener("pointercancel",e=>{Le?.id===e.pointerId&&pi()},!0),addEventListener("contextmenu",e=>{e.target.closest?.('.ob-app[data-letra="grande"] .ob-tabbar')&&e.preventDefault()},!0));var Dd=".ob-titlebar",Hd=":scope > .ob-titlebar, :scope > * > .ob-titlebar",kn=new Set,Mn=null,Oa=null;function Bd(){let e=[...document.getElementsByClassName("ob-etapa")].filter(i=>i.querySelector(":scope > .ob-etapa__rola")&&!i.closest("[data-copia]")).pop()??null;if(e===Mn)return;kn.forEach(i=>{i.inert=!1}),kn.clear();let t=Mn;if(Mn=e,!e){Oa?.isConnected&&Oa.focus({preventScroll:!0}),Oa=null;return}t||(Oa=document.activeElement===document.body?null:document.activeElement);for(let i=e;i.parentElement&&!i.matches(".ob-app")&&i.parentElement.closest(".ob");i=i.parentElement)for(let n of i.parentElement.children)n!==i&&!n.inert&&!n.hasAttribute("data-copia")&&!n.matches("style, script")&&!n.matches(Dd)&&!n.querySelector(Hd)&&(n.inert=!0,kn.add(n));let a=e.querySelector(".ob-step");a&&Oa&&(a.tabIndex=-1,a.focus({preventScroll:!0}))}typeof MutationObserver=="function"&&typeof document=="object"&&!globalThis.__obEtapa&&(globalThis.__obEtapa=new MutationObserver(Bd),globalThis.__obEtapa.observe(document,{childList:!0,subtree:!0}));return ss(Fd);})();

window.BlipenUI = Object.assign({}, __BlipenUI);
