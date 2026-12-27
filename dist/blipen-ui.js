/*!
 * Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE
 * Includes affectUI, Copyright (c) 2026 Florian Höller (adfects), and Hugeicons, Copyright (c) 2025 Hugeicons | MIT License: see THIRD_PARTY_NOTICES.md
 * The Blipen name and symbol are not covered by the license: see TRADEMARKS.md
 */
var __BlipenUI=(()=>{var Ps=Object.create;var ii=Object.defineProperty;var Is=Object.getOwnPropertyDescriptor;var Ds=Object.getOwnPropertyNames;var Bs=Object.getPrototypeOf,Hs=Object.prototype.hasOwnProperty;var Un=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(a){throw t=0,a}},Fs=(e,t)=>{for(var a in t)ii(e,a,{get:t[a],enumerable:!0})},Kn=(e,t,a,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of Ds(t))!Hs.call(e,n)&&n!==a&&ii(e,n,{get:()=>t[n],enumerable:!(i=Is(t,n))||i.enumerable});return e};var j=(e,t,a)=>(a=e!=null?Ps(Bs(e)):{},Kn(t||!e||!e.__esModule?ii(a,"default",{value:e,enumerable:!0}):a,e)),Os=e=>Kn(ii({},"__esModule",{value:!0}),e);var ue=Un(Yn=>{var qs=["Children","Component","Fragment","PureComponent","StrictMode","Suspense","cloneElement","createContext","createElement","createRef","forwardRef","isValidElement","lazy","memo","startTransition","useCallback","useContext","useDebugValue","useDeferredValue","useEffect","useId","useImperativeHandle","useInsertionEffect","useLayoutEffect","useMemo","useReducer","useRef","useState","useSyncExternalStore","useTransition","version"];qs.forEach(function(e){Object.defineProperty(Yn,e,{enumerable:!0,get:function(){return window.React[e]}})})});var ee=Un(Wa=>{var Gn=new Set;function Ws(e){var t=e.href;if(typeof document<"u"&&!Gn.has(t)){Gn.add(t);var a=document.createElement("style");a.setAttribute("data-aui",t),a.textContent=Array.isArray(e.children)?e.children.join(""):String(e.children==null?"":e.children),document.head.appendChild(a)}return null}function Ai(e,t,a,i){var n=window.React;if(e==="style"&&t&&t.precedence&&t.href)return n.createElement(Ws,{href:t.href,children:t.children});var o={},r;for(var s in t)s==="children"?r=t[s]:o[s]=t[s];return a!==void 0&&(o.key=a),r===void 0?n.createElement(e,o):i&&Array.isArray(r)?n.createElement.apply(n,[e,o].concat(r)):n.createElement(e,o,r)}Object.defineProperty(Wa,"Fragment",{enumerable:!0,get:function(){return window.React.Fragment}});Wa.jsx=function(e,t,a){return Ai(e,t,a,!1)};Wa.jsxs=function(e,t,a){return Ai(e,t,a,!0)};Wa.jsxDEV=function(e,t,a){return Ai(e,t,a,Array.isArray(t&&t.children))}});var Pp={};Fs(Pp,{AlertDialog:()=>Fc,ArcSlider:()=>ts,AskBar:()=>Ur,Avatar:()=>to,AvatarGroup:()=>Vs,Badge:()=>sr,BlipenMark:()=>hn,Breadcrumb:()=>rc,Button:()=>mn,Calendar:()=>ss,Card:()=>wc,CardContent:()=>Nc,CardFooter:()=>Mc,CardHeader:()=>kc,Checkbox:()=>mr,CodeBlock:()=>Tc,Dial:()=>wr,Dialog:()=>Ui,DropdownMenu:()=>Vc,Dropzone:()=>On,EmptyState:()=>cr,FileItem:()=>qn,FileUpload:()=>Ns,FormField:()=>fr,GoalGauge:()=>Wr,Icon:()=>ot,IconButton:()=>or,ItemMark:()=>br,Kbd:()=>pu,Keypad:()=>os,Loading:()=>Zu,LocaleRoot:()=>Oi,NavItem:()=>Cr,NextButton:()=>bn,NotificationStack:()=>yu,NumberInput:()=>dr,OtpInput:()=>Du,PeriodPicker:()=>Xr,PermissionDial:()=>vi,PermissionFlow:()=>Sr,PermissionRow:()=>xn,Popover:()=>Zi,PricingTable:()=>Dr,ProgressBar:()=>_r,ProgressTracker:()=>yr,RankBars:()=>$r,ScrollArea:()=>Vu,ScrollSelect:()=>Zr,SegmentedControl:()=>Pa,Select:()=>lr,Separator:()=>Gu,Skeleton:()=>Qi,Spinner:()=>gn,StageFunnel:()=>jr,StatCard:()=>Hr,StepDots:()=>_n,Switch:()=>en,TabItem:()=>Er,TagInput:()=>pr,TextArea:()=>ur,TextField:()=>hr,ThemeSwitch:()=>kr,ToggleGroup:()=>gr,Tooltip:()=>rr,TreeView:()=>Mr,TrendChart:()=>qr,addMessages:()=>Hi,formatNumber:()=>Fe,getLocale:()=>$e,getLocales:()=>Bi,iconNames:()=>nr,isRtl:()=>yt,matchLocale:()=>ma,setLocale:()=>Di,t:()=>R,trocaTema:()=>Aa,useLocale:()=>he});var Ea=j(ue(),1),Ii=j(ee(),1),Ma={"pt-BR":{"aui.optional":"Opcional","aui.clear":"Limpar","aui.showPassword":"Mostrar senha","aui.hidePassword":"Ocultar senha","aui.copy":"Copiar","aui.copied":"Copiado","aui.copyCode":"Copiar c\xF3digo","aui.code":"C\xF3digo","aui.codeRegion":"{label}, c\xF3digo","aui.close":"Fechar","aui.confirm":"Confirmar","aui.cancel":"Cancelar","aui.nothingHere":"Nada por aqui ainda","aui.loading":"Carregando","aui.noValue":"sem valor","aui.trend.empty":"Ainda n\xE3o h\xE1 valores","aui.trend.current":"Atual","aui.trend.previous":"Anterior","aui.change.up":"subiu {amount}","aui.change.down":"caiu {amount}","aui.change.same":"sem mudan\xE7a","aui.goal.of":"{percent} da meta","aui.goal.name":"Meta","aui.goal.left":{one:"Falta {amount}",other:"Faltam {amount}"},"aui.goal.met":"Meta batida","aui.goal.over":"{amount} acima da meta","aui.funnel.loss":"Maior perda:","aui.funnel.step":"de {from} para {to}","aui.funnel.pass":"{percent} passam para a pr\xF3xima etapa","aui.ask.label":"Fa\xE7a um pedido","aui.ask.placeholder":"O que voc\xEA quer ver?","aui.ask.send":"Enviar pedido","aui.ask.thinking":"Pensando no pedido","aui.ask.review":"O que vai mudar","aui.ask.becomes":"passa a ser","aui.ask.apply":"Aplicar","aui.ask.discard":"Descartar","aui.ask.undo":"Desfazer","aui.ask.done":"Pronto","aui.ask.nothing":"Nada precisa mudar.","aui.ask.failed":"N\xE3o deu certo agora. Tente de novo.","aui.period.choose":"Escolha o m\xEAs","aui.period.prevYear":"Ano anterior","aui.period.nextYear":"Pr\xF3ximo ano","aui.period.months":"Meses de {year}","aui.choose":"Escolha\u2026","aui.breadcrumb":"Caminho","aui.showMoreCrumbs":{one:"Mostrar mais {count} n\xEDvel",other:"Mostrar mais {count} n\xEDveis"},"aui.moreCrumbs":"Mais n\xEDveis","aui.notifications":"Notifica\xE7\xF5es","aui.dismiss":"Dispensar: {title}","aui.increase":"Aumentar","aui.decrease":"Diminuir","aui.otp.error":"Esse c\xF3digo n\xE3o funcionou. Tente de novo.","aui.otp.errorShort":"Esse c\xF3digo n\xE3o funcionou","aui.otp.verified":"Verificado","aui.otp.label":"C\xF3digo de verifica\xE7\xE3o","aui.otp.verifying":"Verificando o c\xF3digo","aui.otp.canResend":"Voc\xEA j\xE1 pode reenviar o c\xF3digo","aui.otp.newCode":"Um novo c\xF3digo est\xE1 a caminho","aui.otp.digits":{one:"{count} d\xEDgito",other:"{count} d\xEDgitos"},"aui.otp.characters":{one:"{count} caractere",other:"{count} caracteres"},"aui.otp.didntGet":"N\xE3o recebeu o c\xF3digo?","aui.otp.resendIn":"Reenviar em","aui.otp.resend":"Reenviar c\xF3digo","aui.keypad.label":"Teclado num\xE9rico","aui.keypad.delete":"Apagar","aui.keypad.typed":"{count} de {total} d\xEDgitos","aui.gettingStarted":"Primeiros passos","aui.progressDone":"{count} de {total} conclu\xEDdos","aui.price.plans":"Planos","aui.price.period":"Cobran\xE7a","aui.price.month":"Mensal","aui.price.year":"Anual","aui.price.perMonth":"/m\xEAs","aui.price.perMonthLong":"por m\xEAs","aui.price.save":"Economize {percent}","aui.price.saves":"economia de {amount}","aui.price.billedMonth":"Cobran\xE7a mensal","aui.price.billedYear":"Cobran\xE7a anual","aui.price.seats":"Pessoas","aui.price.seatsCount":{one:"{count} pessoa",other:"{count} pessoas"},"aui.price.choose":"Escolher {plan}","aui.price.go":"Ver o plano {plan}","aui.price.welcome":"Boas-vindas ao plano {plan}","aui.price.back":"Ver os planos","aui.arc.off":"Desligado","aui.cal.label":"Calend\xE1rio","aui.cal.view":"Ver por","aui.cal.week":"Semana","aui.cal.month":"M\xEAs","aui.cal.prevWeek":"Semana anterior","aui.cal.nextWeek":"Pr\xF3xima semana","aui.cal.prevMonth":"M\xEAs anterior","aui.cal.nextMonth":"Pr\xF3ximo m\xEAs","aui.cal.add":"Adicionar neste dia","aui.cal.empty":"Nada marcado","aui.cal.events":{one:"{count} compromisso",other:"{count} compromissos"},"aui.cal.more":"mais {count}","aui.file.title":"Enviar arquivos","aui.file.help":"Arraste ou escolha no aparelho","aui.file.count":{one:"{count} arquivo \xB7 adicione mais quando quiser",other:"{count} arquivos \xB7 adicione mais quando quiser"},"aui.file.drop":"Solte arquivos aqui","aui.file.orPick":"ou escolha no aparelho","aui.file.pick":"Escolher arquivos","aui.file.release":"Solte para enviar","aui.file.upTo":"at\xE9 {size}","aui.file.images":"imagens","aui.file.videos":"v\xEDdeos","aui.file.audio":"\xE1udio","aui.file.badType":"{name} n\xE3o entra aqui. Envie {types}.","aui.file.tooBig":"{name} \xE9 grande demais. O limite \xE9 {size}.","aui.file.onlyOne":"S\xF3 cabe um arquivo aqui. Escolha um de cada vez.","aui.file.rejected":{one:"{count} arquivo n\xE3o entrou. Confira o tipo e o tamanho.",other:"{count} arquivos n\xE3o entraram. Confira o tipo e o tamanho."},"aui.file.waiting":"Na fila","aui.file.uploading":"Enviando","aui.file.sent":"{sent} de {total}","aui.file.left":{one:"falta {time}",other:"faltam {time}"},"aui.file.done":"Enviado","aui.file.failed":"N\xE3o foi enviado","aui.file.open":"Ver: {name}","aui.file.cancel":"Cancelar: {name}","aui.file.remove":"Remover: {name}","aui.file.retry":"Tentar de novo: {name}","aui.file.finish":"Concluir","aui.file.allDone":"Tudo enviado","aui.step":"Etapa {step} de {total}","aui.perm.label":"Permiss\xF5es","aui.perm.allowed":"Permitido","aui.perm.notAllowed":"N\xE3o permitido","aui.perm.waiting":"Aguardando\u2026","aui.perm.skip":"Pular","aui.perm.next":"Continuar","aui.perm.finish":"Concluir","aui.perm.done":"Conclu\xEDdo","aui.perm.allSet":"Tudo pronto","aui.tag.add":"Adicionar\u2026","aui.tag.addMore":"Adicionar mais\u2026","aui.tag.upTo":"No m\xE1ximo {max} de cada vez.","aui.tag.added":"Adicionado: {tag}","aui.tag.addedMany":"{count} adicionados","aui.tag.removed":"Removido: {tag}","aui.tag.remove":"Remover: {tag}","aui.lessRoom":"Menos espa\xE7o","aui.moreRoom":"Mais espa\xE7o","aui.empty":"Vazio","aui.avatar.more":"mais {count}","aui.avatar.online":"online","aui.avatar.away":"ausente","aui.avatar.busy":"ocupado"},en:{"aui.optional":"Optional","aui.clear":"Clear","aui.showPassword":"Show password","aui.hidePassword":"Hide password","aui.copy":"Copy","aui.copied":"Copied","aui.copyCode":"Copy code","aui.code":"Code","aui.codeRegion":"{label}, code","aui.close":"Close","aui.confirm":"Confirm","aui.cancel":"Cancel","aui.nothingHere":"Nothing here yet","aui.loading":"Loading","aui.noValue":"no value","aui.trend.empty":"No values yet","aui.trend.current":"Current","aui.trend.previous":"Previous","aui.change.up":"up {amount}","aui.change.down":"down {amount}","aui.change.same":"no change","aui.goal.of":"{percent} of goal","aui.goal.name":"Goal","aui.goal.left":"{amount} to go","aui.goal.met":"Goal reached","aui.goal.over":"{amount} over goal","aui.funnel.loss":"Biggest drop:","aui.funnel.step":"from {from} to {to}","aui.funnel.pass":"{percent} move on to the next stage","aui.ask.label":"Ask for something","aui.ask.placeholder":"What do you want to see?","aui.ask.send":"Send request","aui.ask.thinking":"Working on your request","aui.ask.review":"What will change","aui.ask.becomes":"becomes","aui.ask.apply":"Apply","aui.ask.discard":"Discard","aui.ask.undo":"Undo","aui.ask.done":"Done","aui.ask.nothing":"Nothing needs to change.","aui.ask.failed":"That didn't work. Try again.","aui.period.choose":"Choose a month","aui.period.prevYear":"Previous year","aui.period.nextYear":"Next year","aui.period.months":"Months of {year}","aui.choose":"Choose\u2026","aui.breadcrumb":"Breadcrumb","aui.showMoreCrumbs":{one:"Show {count} more crumb",other:"Show {count} more crumbs"},"aui.moreCrumbs":"More crumbs","aui.notifications":"Notifications","aui.dismiss":"Dismiss: {title}","aui.increase":"Increase","aui.decrease":"Decrease","aui.otp.error":"That code didn't work. Try again.","aui.otp.errorShort":"That code didn't work","aui.otp.verified":"Verified","aui.otp.label":"Verification code","aui.otp.verifying":"Verifying code","aui.otp.canResend":"You can resend the code now","aui.otp.newCode":"A new code is on its way","aui.otp.digits":{one:"{count} digit",other:"{count} digits"},"aui.otp.characters":{one:"{count} character",other:"{count} characters"},"aui.otp.didntGet":"Didn't get a code?","aui.otp.resendIn":"Resend in","aui.otp.resend":"Resend code","aui.keypad.label":"Number pad","aui.keypad.delete":"Delete","aui.keypad.typed":"{count} of {total} digits","aui.gettingStarted":"Getting started","aui.progressDone":"{count} of {total} done","aui.price.plans":"Plans","aui.price.period":"Billing","aui.price.month":"Monthly","aui.price.year":"Yearly","aui.price.perMonth":"/mo","aui.price.perMonthLong":"per month","aui.price.save":"Save {percent}","aui.price.saves":"save {amount}","aui.price.billedMonth":"Billed monthly","aui.price.billedYear":"Billed yearly","aui.price.seats":"Seats","aui.price.seatsCount":{one:"{count} seat",other:"{count} seats"},"aui.price.choose":"Choose {plan}","aui.price.go":"See the {plan} plan","aui.price.welcome":"Welcome to {plan}","aui.price.back":"See the plans","aui.arc.off":"Off","aui.cal.label":"Calendar","aui.cal.view":"View by","aui.cal.week":"Week","aui.cal.month":"Month","aui.cal.prevWeek":"Previous week","aui.cal.nextWeek":"Next week","aui.cal.prevMonth":"Previous month","aui.cal.nextMonth":"Next month","aui.cal.add":"Add to this day","aui.cal.empty":"Nothing planned","aui.cal.events":{one:"{count} event",other:"{count} events"},"aui.cal.more":"{count} more","aui.file.title":"Upload files","aui.file.help":"Drag and drop or browse your device","aui.file.count":{one:"{count} file \xB7 add more anytime",other:"{count} files \xB7 add more anytime"},"aui.file.drop":"Drop files here","aui.file.orPick":"or browse your device","aui.file.pick":"Choose files","aui.file.release":"Release to upload","aui.file.upTo":"up to {size}","aui.file.images":"images","aui.file.videos":"videos","aui.file.audio":"audio","aui.file.badType":"{name} can't go here. Send {types}.","aui.file.tooBig":"{name} is too big. The limit is {size}.","aui.file.onlyOne":"Only one file fits here. Choose one at a time.","aui.file.rejected":{one:"{count} file was left out. Check its type and size.",other:"{count} files were left out. Check their type and size."},"aui.file.waiting":"Waiting","aui.file.uploading":"Uploading","aui.file.sent":"{sent} of {total}","aui.file.left":"{time} left","aui.file.done":"Uploaded","aui.file.failed":"Not uploaded","aui.file.open":"View: {name}","aui.file.cancel":"Cancel: {name}","aui.file.remove":"Remove: {name}","aui.file.retry":"Try again: {name}","aui.file.finish":"Done","aui.file.allDone":"All files uploaded","aui.step":"Step {step} of {total}","aui.perm.label":"Permissions","aui.perm.allowed":"Allowed","aui.perm.notAllowed":"Not allowed","aui.perm.waiting":"Waiting\u2026","aui.perm.skip":"Skip","aui.perm.next":"Continue","aui.perm.finish":"Finish","aui.perm.done":"All done","aui.perm.allSet":"You\u2019re all set","aui.tag.add":"Add\u2026","aui.tag.addMore":"Add more\u2026","aui.tag.upTo":"Up to {max} at a time.","aui.tag.added":"Added: {tag}","aui.tag.addedMany":"{count} added","aui.tag.removed":"Removed: {tag}","aui.tag.remove":"Remove: {tag}","aui.lessRoom":"Less room","aui.moreRoom":"More room","aui.empty":"Empty","aui.avatar.more":"{count} more","aui.avatar.online":"online","aui.avatar.away":"away","aui.avatar.busy":"busy"},es:{"aui.optional":"Opcional","aui.clear":"Borrar","aui.showPassword":"Mostrar contrase\xF1a","aui.hidePassword":"Ocultar contrase\xF1a","aui.copy":"Copiar","aui.copied":"Copiado","aui.copyCode":"Copiar c\xF3digo","aui.code":"C\xF3digo","aui.codeRegion":"{label}, c\xF3digo","aui.close":"Cerrar","aui.confirm":"Confirmar","aui.cancel":"Cancelar","aui.nothingHere":"Todav\xEDa no hay nada aqu\xED","aui.loading":"Cargando","aui.noValue":"sin valor","aui.trend.empty":"Todav\xEDa no hay valores","aui.trend.current":"Actual","aui.trend.previous":"Anterior","aui.change.up":"subi\xF3 {amount}","aui.change.down":"baj\xF3 {amount}","aui.change.same":"sin cambios","aui.goal.of":"{percent} del objetivo","aui.goal.name":"Objetivo","aui.goal.left":{one:"Falta {amount}",other:"Faltan {amount}"},"aui.goal.met":"Objetivo cumplido","aui.goal.over":"{amount} por encima del objetivo","aui.funnel.loss":"Mayor p\xE9rdida:","aui.funnel.step":"de {from} a {to}","aui.funnel.pass":"{percent} pasan a la siguiente etapa","aui.ask.label":"Haz una petici\xF3n","aui.ask.placeholder":"\xBFQu\xE9 quieres ver?","aui.ask.send":"Enviar petici\xF3n","aui.ask.thinking":"Preparando la respuesta","aui.ask.review":"Qu\xE9 va a cambiar","aui.ask.becomes":"pasa a ser","aui.ask.apply":"Aplicar","aui.ask.discard":"Descartar","aui.ask.undo":"Deshacer","aui.ask.done":"Listo","aui.ask.nothing":"No hace falta cambiar nada.","aui.ask.failed":"No ha funcionado. Int\xE9ntalo de nuevo.","aui.period.choose":"Elige el mes","aui.period.prevYear":"A\xF1o anterior","aui.period.nextYear":"A\xF1o siguiente","aui.period.months":"Meses de {year}","aui.choose":"Elige\u2026","aui.breadcrumb":"Ruta","aui.showMoreCrumbs":{one:"Mostrar {count} nivel m\xE1s",other:"Mostrar {count} niveles m\xE1s"},"aui.moreCrumbs":"M\xE1s niveles","aui.notifications":"Notificaciones","aui.dismiss":"Descartar: {title}","aui.increase":"Aumentar","aui.decrease":"Disminuir","aui.otp.error":"Ese c\xF3digo no funcion\xF3. Int\xE9ntalo de nuevo.","aui.otp.errorShort":"Ese c\xF3digo no funcion\xF3","aui.otp.verified":"Verificado","aui.otp.label":"C\xF3digo de verificaci\xF3n","aui.otp.verifying":"Verificando el c\xF3digo","aui.otp.canResend":"Ya puedes reenviar el c\xF3digo","aui.otp.newCode":"Un c\xF3digo nuevo est\xE1 en camino","aui.otp.digits":{one:"{count} d\xEDgito",other:"{count} d\xEDgitos"},"aui.otp.characters":{one:"{count} car\xE1cter",other:"{count} caracteres"},"aui.otp.didntGet":"\xBFNo recibiste el c\xF3digo?","aui.otp.resendIn":"Reenviar en","aui.otp.resend":"Reenviar c\xF3digo","aui.keypad.label":"Teclado num\xE9rico","aui.keypad.delete":"Borrar","aui.keypad.typed":"{count} de {total} d\xEDgitos","aui.gettingStarted":"Primeros pasos","aui.progressDone":"{count} de {total} completados","aui.price.plans":"Planes","aui.price.period":"Facturaci\xF3n","aui.price.month":"Mensual","aui.price.year":"Anual","aui.price.perMonth":"/mes","aui.price.perMonthLong":"al mes","aui.price.save":"Ahorra {percent}","aui.price.saves":"ahorras {amount}","aui.price.billedMonth":"Facturaci\xF3n mensual","aui.price.billedYear":"Facturaci\xF3n anual","aui.price.seats":"Personas","aui.price.seatsCount":{one:"{count} persona",other:"{count} personas"},"aui.price.choose":"Elegir {plan}","aui.price.go":"Ver el plan {plan}","aui.price.welcome":"Te damos la bienvenida al plan {plan}","aui.price.back":"Ver los planes","aui.arc.off":"Apagado","aui.cal.label":"Calendario","aui.cal.view":"Ver por","aui.cal.week":"Semana","aui.cal.month":"Mes","aui.cal.prevWeek":"Semana anterior","aui.cal.nextWeek":"Semana siguiente","aui.cal.prevMonth":"Mes anterior","aui.cal.nextMonth":"Mes siguiente","aui.cal.add":"A\xF1adir a este d\xEDa","aui.cal.empty":"Nada previsto","aui.cal.events":{one:"{count} evento",other:"{count} eventos"},"aui.cal.more":"{count} m\xE1s","aui.file.title":"Subir archivos","aui.file.help":"Arrastra o elige en tu dispositivo","aui.file.count":{one:"{count} archivo \xB7 a\xF1ade m\xE1s cuando quieras",other:"{count} archivos \xB7 a\xF1ade m\xE1s cuando quieras"},"aui.file.drop":"Suelta archivos aqu\xED","aui.file.orPick":"o elige en tu dispositivo","aui.file.pick":"Elegir archivos","aui.file.release":"Suelta para subir","aui.file.upTo":"hasta {size}","aui.file.images":"im\xE1genes","aui.file.videos":"v\xEDdeos","aui.file.audio":"audio","aui.file.badType":"{name} no se admite aqu\xED. Env\xEDa {types}.","aui.file.tooBig":"{name} es demasiado grande. El l\xEDmite es {size}.","aui.file.onlyOne":"Aqu\xED solo cabe un archivo. Elige uno cada vez.","aui.file.rejected":{one:"{count} archivo qued\xF3 fuera. Revisa el tipo y el tama\xF1o.",other:"{count} archivos quedaron fuera. Revisa el tipo y el tama\xF1o."},"aui.file.waiting":"En cola","aui.file.uploading":"Subiendo","aui.file.sent":"{sent} de {total}","aui.file.left":{one:"falta {time}",other:"faltan {time}"},"aui.file.done":"Subido","aui.file.failed":"No se subi\xF3","aui.file.open":"Ver: {name}","aui.file.cancel":"Cancelar: {name}","aui.file.remove":"Quitar: {name}","aui.file.retry":"Reintentar: {name}","aui.file.finish":"Listo","aui.file.allDone":"Todo subido","aui.step":"Paso {step} de {total}","aui.perm.label":"Permisos","aui.perm.allowed":"Permitido","aui.perm.notAllowed":"No permitido","aui.perm.waiting":"Esperando\u2026","aui.perm.skip":"Omitir","aui.perm.next":"Continuar","aui.perm.finish":"Finalizar","aui.perm.done":"Completado","aui.perm.allSet":"Todo listo","aui.tag.add":"A\xF1adir\u2026","aui.tag.addMore":"A\xF1adir m\xE1s\u2026","aui.tag.upTo":"Hasta {max} a la vez.","aui.tag.added":"A\xF1adido: {tag}","aui.tag.addedMany":"{count} a\xF1adidos","aui.tag.removed":"Quitado: {tag}","aui.tag.remove":"Quitar: {tag}","aui.lessRoom":"Menos espacio","aui.moreRoom":"M\xE1s espacio","aui.empty":"Vac\xEDo","aui.avatar.more":"{count} m\xE1s","aui.avatar.online":"en l\xEDnea","aui.avatar.away":"ausente","aui.avatar.busy":"ocupado"},fr:{"aui.optional":"Facultatif","aui.clear":"Effacer","aui.showPassword":"Afficher le mot de passe","aui.hidePassword":"Masquer le mot de passe","aui.copy":"Copier","aui.copied":"Copi\xE9","aui.copyCode":"Copier le code","aui.code":"Code","aui.codeRegion":"{label}, code","aui.close":"Fermer","aui.confirm":"Confirmer","aui.cancel":"Annuler","aui.nothingHere":"Rien ici pour l'instant","aui.loading":"Chargement","aui.noValue":"aucune valeur","aui.trend.empty":"Aucune valeur pour l'instant","aui.trend.current":"Actuel","aui.trend.previous":"Pr\xE9c\xE9dent","aui.change.up":"en hausse de {amount}","aui.change.down":"en baisse de {amount}","aui.change.same":"aucun changement","aui.goal.of":"{percent} de l'objectif","aui.goal.name":"Objectif","aui.goal.left":"Encore {amount}","aui.goal.met":"Objectif atteint","aui.goal.over":"{amount} au-dessus de l'objectif","aui.funnel.loss":"Plus grosse perte :","aui.funnel.step":"de {from} \xE0 {to}","aui.funnel.pass":"{percent} passent \xE0 l'\xE9tape suivante","aui.ask.label":"Faire une demande","aui.ask.placeholder":"Que voulez-vous voir ?","aui.ask.send":"Envoyer la demande","aui.ask.thinking":"Demande en cours","aui.ask.review":"Ce qui va changer","aui.ask.becomes":"devient","aui.ask.apply":"Appliquer","aui.ask.discard":"Abandonner","aui.ask.undo":"Annuler","aui.ask.done":"Termin\xE9","aui.ask.nothing":"Rien n'a besoin de changer.","aui.ask.failed":"Cela n'a pas fonctionn\xE9. R\xE9essayez.","aui.period.choose":"Choisissez un mois","aui.period.prevYear":"Ann\xE9e pr\xE9c\xE9dente","aui.period.nextYear":"Ann\xE9e suivante","aui.period.months":"Mois de {year}","aui.choose":"Choisir\u2026","aui.breadcrumb":"Fil d'Ariane","aui.showMoreCrumbs":{one:"Afficher {count} niveau de plus",other:"Afficher {count} niveaux de plus"},"aui.moreCrumbs":"Autres niveaux","aui.notifications":"Notifications","aui.dismiss":"Ignorer\xA0: {title}","aui.increase":"Augmenter","aui.decrease":"Diminuer","aui.otp.error":"Ce code n'a pas fonctionn\xE9. R\xE9essayez.","aui.otp.errorShort":"Ce code n'a pas fonctionn\xE9","aui.otp.verified":"V\xE9rifi\xE9","aui.otp.label":"Code de v\xE9rification","aui.otp.verifying":"V\xE9rification du code","aui.otp.canResend":"Vous pouvez renvoyer le code","aui.otp.newCode":"Un nouveau code est en route","aui.otp.digits":{one:"{count} chiffre",other:"{count} chiffres"},"aui.otp.characters":{one:"{count} caract\xE8re",other:"{count} caract\xE8res"},"aui.otp.didntGet":"Vous n'avez pas re\xE7u le code\xA0?","aui.otp.resendIn":"Renvoyer dans","aui.otp.resend":"Renvoyer le code","aui.keypad.label":"Pav\xE9 num\xE9rique","aui.keypad.delete":"Effacer","aui.keypad.typed":"{count} chiffres sur {total}","aui.gettingStarted":"Premiers pas","aui.progressDone":"{count} sur {total} termin\xE9s","aui.price.plans":"Forfaits","aui.price.period":"Facturation","aui.price.month":"Mensuel","aui.price.year":"Annuel","aui.price.perMonth":"/mois","aui.price.perMonthLong":"par mois","aui.price.save":"\xC9conomisez {percent}","aui.price.saves":"{amount} d'\xE9conomie","aui.price.billedMonth":"Facturation mensuelle","aui.price.billedYear":"Facturation annuelle","aui.price.seats":"Personnes","aui.price.seatsCount":{one:"{count} personne",other:"{count} personnes"},"aui.price.choose":"Choisir {plan}","aui.price.go":"Voir le forfait {plan}","aui.price.welcome":"Bienvenue dans le forfait {plan}","aui.price.back":"Voir les forfaits","aui.arc.off":"\xC9teint","aui.cal.label":"Calendrier","aui.cal.view":"Afficher par","aui.cal.week":"Semaine","aui.cal.month":"Mois","aui.cal.prevWeek":"Semaine pr\xE9c\xE9dente","aui.cal.nextWeek":"Semaine suivante","aui.cal.prevMonth":"Mois pr\xE9c\xE9dent","aui.cal.nextMonth":"Mois suivant","aui.cal.add":"Ajouter \xE0 ce jour","aui.cal.empty":"Rien de pr\xE9vu","aui.cal.events":{one:"{count} \xE9v\xE9nement",other:"{count} \xE9v\xE9nements"},"aui.cal.more":"{count} de plus","aui.file.title":"Envoyer des fichiers","aui.file.help":"Glissez ou choisissez sur votre appareil","aui.file.count":{one:"{count} fichier \xB7 ajoutez-en quand vous voulez",other:"{count} fichiers \xB7 ajoutez-en quand vous voulez"},"aui.file.drop":"D\xE9posez vos fichiers ici","aui.file.orPick":"ou choisissez sur votre appareil","aui.file.pick":"Choisir des fichiers","aui.file.release":"Rel\xE2chez pour envoyer","aui.file.upTo":"jusqu'\xE0 {size}","aui.file.images":"images","aui.file.videos":"vid\xE9os","aui.file.audio":"audio","aui.file.badType":"{name} n'est pas accept\xE9 ici. Envoyez {types}.","aui.file.tooBig":"{name} est trop lourd. La limite est de {size}.","aui.file.onlyOne":"Un seul fichier tient ici. Choisissez-en un \xE0 la fois.","aui.file.rejected":{one:"{count} fichier a \xE9t\xE9 \xE9cart\xE9. V\xE9rifiez son type et sa taille.",other:"{count} fichiers ont \xE9t\xE9 \xE9cart\xE9s. V\xE9rifiez leur type et leur taille."},"aui.file.waiting":"En attente","aui.file.uploading":"Envoi en cours","aui.file.sent":"{sent} sur {total}","aui.file.left":{one:"reste {time}",other:"restent {time}"},"aui.file.done":"Envoy\xE9","aui.file.failed":"Non envoy\xE9","aui.file.open":"Voir : {name}","aui.file.cancel":"Annuler : {name}","aui.file.remove":"Retirer : {name}","aui.file.retry":"R\xE9essayer : {name}","aui.file.finish":"Terminer","aui.file.allDone":"Tout est envoy\xE9","aui.step":"\xC9tape {step} sur {total}","aui.perm.label":"Autorisations","aui.perm.allowed":"Autoris\xE9","aui.perm.notAllowed":"Non autoris\xE9","aui.perm.waiting":"En attente\u2026","aui.perm.skip":"Passer","aui.perm.next":"Continuer","aui.perm.finish":"Terminer","aui.perm.done":"Termin\xE9","aui.perm.allSet":"Tout est pr\xEAt","aui.tag.add":"Ajouter\u2026","aui.tag.addMore":"Ajouter encore\u2026","aui.tag.upTo":"{max} \xE0 la fois au maximum.","aui.tag.added":"Ajout\xE9\xA0: {tag}","aui.tag.addedMany":"{count} ajout\xE9s","aui.tag.removed":"Retir\xE9\xA0: {tag}","aui.tag.remove":"Retirer\xA0: {tag}","aui.lessRoom":"Moins de place","aui.moreRoom":"Plus de place","aui.empty":"Vide","aui.avatar.more":"{count} de plus","aui.avatar.online":"en ligne","aui.avatar.away":"absent","aui.avatar.busy":"occup\xE9"},de:{"aui.optional":"Optional","aui.clear":"L\xF6schen","aui.showPassword":"Passwort anzeigen","aui.hidePassword":"Passwort verbergen","aui.copy":"Kopieren","aui.copied":"Kopiert","aui.copyCode":"Code kopieren","aui.code":"Code","aui.codeRegion":"{label}, Code","aui.close":"Schlie\xDFen","aui.confirm":"Best\xE4tigen","aui.cancel":"Abbrechen","aui.nothingHere":"Hier ist noch nichts","aui.loading":"Wird geladen","aui.noValue":"kein Wert","aui.trend.empty":"Noch keine Werte","aui.trend.current":"Aktuell","aui.trend.previous":"Vorher","aui.change.up":"um {amount} gestiegen","aui.change.down":"um {amount} gesunken","aui.change.same":"unver\xE4ndert","aui.goal.of":"{percent} des Ziels","aui.goal.name":"Ziel","aui.goal.left":"Noch {amount}","aui.goal.met":"Ziel erreicht","aui.goal.over":"{amount} \xFCber dem Ziel","aui.funnel.loss":"Gr\xF6\xDFter Verlust:","aui.funnel.step":"von {from} zu {to}","aui.funnel.pass":"{percent} kommen in die n\xE4chste Phase","aui.ask.label":"Anfrage stellen","aui.ask.placeholder":"Was m\xF6chten Sie sehen?","aui.ask.send":"Anfrage senden","aui.ask.thinking":"Anfrage wird bearbeitet","aui.ask.review":"Das \xE4ndert sich","aui.ask.becomes":"wird zu","aui.ask.apply":"Anwenden","aui.ask.discard":"Verwerfen","aui.ask.undo":"R\xFCckg\xE4ngig","aui.ask.done":"Fertig","aui.ask.nothing":"Es muss nichts ge\xE4ndert werden.","aui.ask.failed":"Das hat nicht geklappt. Versuchen Sie es noch einmal.","aui.period.choose":"Monat w\xE4hlen","aui.period.prevYear":"Vorheriges Jahr","aui.period.nextYear":"N\xE4chstes Jahr","aui.period.months":"Monate {year}","aui.choose":"Ausw\xE4hlen\u2026","aui.breadcrumb":"Pfad","aui.showMoreCrumbs":{one:"{count} weitere Ebene anzeigen",other:"{count} weitere Ebenen anzeigen"},"aui.moreCrumbs":"Weitere Ebenen","aui.notifications":"Mitteilungen","aui.dismiss":"Schlie\xDFen: {title}","aui.increase":"Erh\xF6hen","aui.decrease":"Verringern","aui.otp.error":"Dieser Code hat nicht funktioniert. Versuch es noch einmal.","aui.otp.errorShort":"Dieser Code hat nicht funktioniert","aui.otp.verified":"Best\xE4tigt","aui.otp.label":"Best\xE4tigungscode","aui.otp.verifying":"Code wird gepr\xFCft","aui.otp.canResend":"Du kannst den Code jetzt erneut senden","aui.otp.newCode":"Ein neuer Code ist unterwegs","aui.otp.digits":{one:"{count} Ziffer",other:"{count} Ziffern"},"aui.otp.characters":{one:"{count} Zeichen",other:"{count} Zeichen"},"aui.otp.didntGet":"Keinen Code erhalten?","aui.otp.resendIn":"Erneut senden in","aui.otp.resend":"Code erneut senden","aui.keypad.label":"Ziffernblock","aui.keypad.delete":"L\xF6schen","aui.keypad.typed":"{count} von {total} Ziffern","aui.gettingStarted":"Erste Schritte","aui.progressDone":"{count} von {total} erledigt","aui.price.plans":"Tarife","aui.price.period":"Abrechnung","aui.price.month":"Monatlich","aui.price.year":"J\xE4hrlich","aui.price.perMonth":"/Monat","aui.price.perMonthLong":"pro Monat","aui.price.save":"{percent} sparen","aui.price.saves":"{amount} gespart","aui.price.billedMonth":"Monatliche Abrechnung","aui.price.billedYear":"J\xE4hrliche Abrechnung","aui.price.seats":"Personen","aui.price.seatsCount":{one:"{count} Person",other:"{count} Personen"},"aui.price.choose":"{plan} w\xE4hlen","aui.price.go":"Tarif {plan} ansehen","aui.price.welcome":"Willkommen im Tarif {plan}","aui.price.back":"Tarife ansehen","aui.arc.off":"Aus","aui.cal.label":"Kalender","aui.cal.view":"Ansicht","aui.cal.week":"Woche","aui.cal.month":"Monat","aui.cal.prevWeek":"Vorherige Woche","aui.cal.nextWeek":"N\xE4chste Woche","aui.cal.prevMonth":"Vorheriger Monat","aui.cal.nextMonth":"N\xE4chster Monat","aui.cal.add":"An diesem Tag hinzuf\xFCgen","aui.cal.empty":"Nichts geplant","aui.cal.events":{one:"{count} Termin",other:"{count} Termine"},"aui.cal.more":{one:"{count} weiterer",other:"{count} weitere"},"aui.file.title":"Dateien hochladen","aui.file.help":"Hierher ziehen oder auf dem Ger\xE4t ausw\xE4hlen","aui.file.count":{one:"{count} Datei \xB7 jederzeit weitere hinzuf\xFCgen",other:"{count} Dateien \xB7 jederzeit weitere hinzuf\xFCgen"},"aui.file.drop":"Dateien hier ablegen","aui.file.orPick":"oder auf dem Ger\xE4t ausw\xE4hlen","aui.file.pick":"Dateien ausw\xE4hlen","aui.file.release":"Zum Hochladen loslassen","aui.file.upTo":"bis {size}","aui.file.images":"Bilder","aui.file.videos":"Videos","aui.file.audio":"Audio","aui.file.badType":"{name} passt hier nicht. Erlaubt: {types}.","aui.file.tooBig":"{name} ist zu gro\xDF. Die Grenze liegt bei {size}.","aui.file.onlyOne":"Hier passt nur eine Datei. W\xE4hle eine nach der anderen.","aui.file.rejected":{one:"{count} Datei wurde ausgelassen. Pr\xFCfe Typ und Gr\xF6\xDFe.",other:"{count} Dateien wurden ausgelassen. Pr\xFCfe Typ und Gr\xF6\xDFe."},"aui.file.waiting":"Wartet","aui.file.uploading":"Wird hochgeladen","aui.file.sent":"{sent} von {total}","aui.file.left":"noch {time}","aui.file.done":"Hochgeladen","aui.file.failed":"Nicht hochgeladen","aui.file.open":"Ansehen: {name}","aui.file.cancel":"Abbrechen: {name}","aui.file.remove":"Entfernen: {name}","aui.file.retry":"Erneut versuchen: {name}","aui.file.finish":"Fertig","aui.file.allDone":"Alles hochgeladen","aui.step":"Schritt {step} von {total}","aui.perm.label":"Berechtigungen","aui.perm.allowed":"Erlaubt","aui.perm.notAllowed":"Nicht erlaubt","aui.perm.waiting":"Warten\u2026","aui.perm.skip":"\xDCberspringen","aui.perm.next":"Weiter","aui.perm.finish":"Fertigstellen","aui.perm.done":"Abgeschlossen","aui.perm.allSet":"Alles bereit","aui.tag.add":"Hinzuf\xFCgen\u2026","aui.tag.addMore":"Weitere hinzuf\xFCgen\u2026","aui.tag.upTo":"H\xF6chstens {max} auf einmal.","aui.tag.added":"Hinzugef\xFCgt: {tag}","aui.tag.addedMany":"{count} hinzugef\xFCgt","aui.tag.removed":"Entfernt: {tag}","aui.tag.remove":"Entfernen: {tag}","aui.lessRoom":"Weniger Platz","aui.moreRoom":"Mehr Platz","aui.empty":"Leer","aui.avatar.more":"{count} weitere","aui.avatar.online":"online","aui.avatar.away":"abwesend","aui.avatar.busy":"besch\xE4ftigt"},it:{"aui.optional":"Facoltativo","aui.clear":"Cancella","aui.showPassword":"Mostra password","aui.hidePassword":"Nascondi password","aui.copy":"Copia","aui.copied":"Copiato","aui.copyCode":"Copia codice","aui.code":"Codice","aui.codeRegion":"{label}, codice","aui.close":"Chiudi","aui.confirm":"Conferma","aui.cancel":"Annulla","aui.nothingHere":"Qui non c'\xE8 ancora niente","aui.loading":"Caricamento","aui.noValue":"nessun valore","aui.trend.empty":"Non ci sono ancora valori","aui.trend.current":"Attuale","aui.trend.previous":"Precedente","aui.change.up":"in aumento di {amount}","aui.change.down":"in calo di {amount}","aui.change.same":"invariato","aui.goal.of":"{percent} dell'obiettivo","aui.goal.name":"Obiettivo","aui.goal.left":{one:"Manca {amount}",other:"Mancano {amount}"},"aui.goal.met":"Obiettivo raggiunto","aui.goal.over":"{amount} oltre l'obiettivo","aui.funnel.loss":"Perdita maggiore:","aui.funnel.step":"da {from} a {to}","aui.funnel.pass":"Il {percent} passa alla fase successiva","aui.ask.label":"Fai una richiesta","aui.ask.placeholder":"Che cosa vuoi vedere?","aui.ask.send":"Invia richiesta","aui.ask.thinking":"Richiesta in corso","aui.ask.review":"Che cosa cambia","aui.ask.becomes":"diventa","aui.ask.apply":"Applica","aui.ask.discard":"Scarta","aui.ask.undo":"Annulla","aui.ask.done":"Fatto","aui.ask.nothing":"Non serve cambiare niente.","aui.ask.failed":"Non ha funzionato. Riprova.","aui.period.choose":"Scegli il mese","aui.period.prevYear":"Anno precedente","aui.period.nextYear":"Anno successivo","aui.period.months":"Mesi del {year}","aui.choose":"Scegli\u2026","aui.breadcrumb":"Percorso","aui.showMoreCrumbs":{one:"Mostra {count} altro livello",other:"Mostra altri {count} livelli"},"aui.moreCrumbs":"Altri livelli","aui.notifications":"Notifiche","aui.dismiss":"Ignora: {title}","aui.increase":"Aumenta","aui.decrease":"Diminuisci","aui.otp.error":"Il codice non ha funzionato. Riprova.","aui.otp.errorShort":"Il codice non ha funzionato","aui.otp.verified":"Verificato","aui.otp.label":"Codice di verifica","aui.otp.verifying":"Verifica del codice in corso","aui.otp.canResend":"Ora puoi inviare di nuovo il codice","aui.otp.newCode":"Un nuovo codice \xE8 in arrivo","aui.otp.digits":{one:"{count} cifra",other:"{count} cifre"},"aui.otp.characters":{one:"{count} carattere",other:"{count} caratteri"},"aui.otp.didntGet":"Non hai ricevuto il codice?","aui.otp.resendIn":"Invia di nuovo tra","aui.otp.resend":"Invia di nuovo il codice","aui.keypad.label":"Tastierino numerico","aui.keypad.delete":"Cancella","aui.keypad.typed":"{count} cifre su {total}","aui.gettingStarted":"Primi passi","aui.progressDone":"{count} di {total} completati","aui.price.plans":"Piani","aui.price.period":"Fatturazione","aui.price.month":"Mensile","aui.price.year":"Annuale","aui.price.perMonth":"/mese","aui.price.perMonthLong":"al mese","aui.price.save":"Risparmia {percent}","aui.price.saves":"risparmi {amount}","aui.price.billedMonth":"Fatturazione mensile","aui.price.billedYear":"Fatturazione annuale","aui.price.seats":"Persone","aui.price.seatsCount":{one:"{count} persona",other:"{count} persone"},"aui.price.choose":"Scegli {plan}","aui.price.go":"Vedi il piano {plan}","aui.price.welcome":"Ti diamo il benvenuto nel piano {plan}","aui.price.back":"Vedi i piani","aui.arc.off":"Spento","aui.cal.label":"Calendario","aui.cal.view":"Vedi per","aui.cal.week":"Settimana","aui.cal.month":"Mese","aui.cal.prevWeek":"Settimana precedente","aui.cal.nextWeek":"Settimana successiva","aui.cal.prevMonth":"Mese precedente","aui.cal.nextMonth":"Mese successivo","aui.cal.add":"Aggiungi a questo giorno","aui.cal.empty":"Niente in programma","aui.cal.events":{one:"{count} evento",other:"{count} eventi"},"aui.cal.more":{one:"un altro",other:"altri {count}"},"aui.file.title":"Carica file","aui.file.help":"Trascina o scegli dal dispositivo","aui.file.count":{one:"{count} file \xB7 aggiungine altri quando vuoi",other:"{count} file \xB7 aggiungine altri quando vuoi"},"aui.file.drop":"Rilascia i file qui","aui.file.orPick":"o scegli dal dispositivo","aui.file.pick":"Scegli i file","aui.file.release":"Rilascia per caricare","aui.file.upTo":"fino a {size}","aui.file.images":"immagini","aui.file.videos":"video","aui.file.audio":"audio","aui.file.badType":"{name} non va bene qui. Invia {types}.","aui.file.tooBig":"{name} \xE8 troppo grande. Il limite \xE8 {size}.","aui.file.onlyOne":"Qui ci sta un solo file. Scegline uno alla volta.","aui.file.rejected":{one:"{count} file \xE8 rimasto fuori. Controlla tipo e dimensione.",other:"{count} file sono rimasti fuori. Controlla tipo e dimensione."},"aui.file.waiting":"In coda","aui.file.uploading":"Caricamento","aui.file.sent":"{sent} di {total}","aui.file.left":{one:"manca {time}",other:"mancano {time}"},"aui.file.done":"Caricato","aui.file.failed":"Non caricato","aui.file.open":"Vedi: {name}","aui.file.cancel":"Annulla: {name}","aui.file.remove":"Rimuovi: {name}","aui.file.retry":"Riprova: {name}","aui.file.finish":"Fine","aui.file.allDone":"Tutto caricato","aui.step":"Passaggio {step} di {total}","aui.perm.label":"Autorizzazioni","aui.perm.allowed":"Consentito","aui.perm.notAllowed":"Non consentito","aui.perm.waiting":"In attesa\u2026","aui.perm.skip":"Salta","aui.perm.next":"Continua","aui.perm.finish":"Fine","aui.perm.done":"Completato","aui.perm.allSet":"Tutto pronto","aui.tag.add":"Aggiungi\u2026","aui.tag.addMore":"Aggiungi altri\u2026","aui.tag.upTo":"Al massimo {max} alla volta.","aui.tag.added":"Aggiunto: {tag}","aui.tag.addedMany":"{count} aggiunti","aui.tag.removed":"Rimosso: {tag}","aui.tag.remove":"Rimuovi: {tag}","aui.lessRoom":"Meno spazio","aui.moreRoom":"Pi\xF9 spazio","aui.empty":"Vuoto","aui.avatar.more":"altri {count}","aui.avatar.online":"online","aui.avatar.away":"assente","aui.avatar.busy":"occupato"}},Ri={"pt-BR":{Space:"Espa\xE7o",Command:"Command",Control:"Control",Option:"Option",Return:"Return",Escape:"Escape",Delete:"Delete","Forward delete":"Delete para a frente","Up arrow":"Seta para cima","Down arrow":"Seta para baixo","Left arrow":"Seta para a esquerda","Right arrow":"Seta para a direita","Page up":"Page up","Page down":"Page down"},es:{Shift:"May\xFAs",Enter:"Intro",Space:"Espacio",Backspace:"Retroceso",Del:"Supr",Home:"Inicio",End:"Fin",PgUp:"Re P\xE1g",PgDn:"Av P\xE1g",Command:"Comando",Control:"Control",Option:"Opci\xF3n",Return:"Retorno",Escape:"Escape",Delete:"Suprimir","Forward delete":"Suprimir hacia delante","Up arrow":"Flecha arriba","Down arrow":"Flecha abajo","Left arrow":"Flecha izquierda","Right arrow":"Flecha derecha","Page up":"Retroceder p\xE1gina","Page down":"Avanzar p\xE1gina"},fr:{Shift:"Maj",Enter:"Entr\xE9e",Esc:"\xC9chap",Space:"Espace",Backspace:"Retour arri\xE8re",Del:"Suppr",Home:"D\xE9but",End:"Fin",PgUp:"Pg pr\xE9c",PgDn:"Pg suiv",Command:"Commande",Control:"Contr\xF4le",Option:"Option",Return:"Retour",Escape:"\xC9chappement",Delete:"Supprimer","Forward delete":"Supprimer vers l'avant","Up arrow":"Fl\xE8che vers le haut","Down arrow":"Fl\xE8che vers le bas","Left arrow":"Fl\xE8che vers la gauche","Right arrow":"Fl\xE8che vers la droite","Page up":"Page pr\xE9c\xE9dente","Page down":"Page suivante"},de:{Ctrl:"Strg",Shift:"Umschalt",Space:"Leertaste",Backspace:"R\xFCcktaste",Del:"Entf",Home:"Pos1",End:"Ende",PgUp:"Bild\u2191",PgDn:"Bild\u2193",Command:"Befehl",Control:"Steuerung",Option:"Wahl",Return:"Zeilenschalter",Escape:"Escape",Delete:"L\xF6schen","Forward delete":"Entfernen","Up arrow":"Pfeil nach oben","Down arrow":"Pfeil nach unten","Left arrow":"Pfeil nach links","Right arrow":"Pfeil nach rechts","Page up":"Bild auf","Page down":"Bild ab"},it:{Shift:"Maiusc",Enter:"Invio",Space:"Spazio",Del:"Canc",Home:"Inizio",End:"Fine",PgUp:"Pag\u2191",PgDn:"Pag\u2193",Command:"Comando",Control:"Controllo",Option:"Opzione",Return:"Invio",Escape:"Esc",Delete:"Elimina","Forward delete":"Canc","Up arrow":"Freccia su","Down arrow":"Freccia gi\xF9","Left arrow":"Freccia sinistra","Right arrow":"Freccia destra","Page up":"Pagina su","Page down":"Pagina gi\xF9"}},$s=new Set(["ar","he","fa","ur"]),zi="en",sa=null,ni=new Set,Pi=typeof document>"u",Xn=null,Zn=()=>Xn??(Xn=(0,Ea.createContext)(null));function ma(e){if(!e)return null;let t=String(e).replace("_","-").toLowerCase(),a=Object.keys(Ma);return a.find(i=>i.toLowerCase()===t)??a.find(i=>i.toLowerCase().split("-")[0]===t.split("-")[0])??null}function $e(){if(Pi){let a=null;try{a=(0,Ea.useContext)(Zn())}catch{}return a??sa??zi}if(sa)return sa;let e=document.documentElement.lang,t=typeof navigator<"u"?navigator.language:"";return ma(e)??ma(t)??zi}function Di(e){let t=ma(e);return!t||t===sa?$e():(sa=t,ni.forEach(a=>a()),sa)}function Bi(){return Object.keys(Ma)}function Hi(e,t,a){Ma[e]={...Ma[e]??{},...t},a&&(Ri[e]={...Ri[e]??{},...a}),ni.forEach(i=>i())}function yt(e=$e()){return $s.has(String(e).toLowerCase().split("-")[0])}function R(e,t){let a=$e(),i=Ma[a]?.[e]??Ma[zi][e];if(i==null)return e;if(typeof i=="object"){let n="other";try{n=new Intl.PluralRules(a).select(Number(t?.count))}catch{}i=i[n]??i.other??""}return t?i.replace(/\{(\w+)\}/g,(n,o)=>{let r=t[o];return r==null?n:o==="count"&&typeof r=="number"?Fe(r):String(r)}):i}function Fi(e){return Ri[$e()]?.[e]??e}function Fe(e,t){try{return new Intl.NumberFormat($e(),t).format(e)}catch{return String(e)}}var js=e=>(ni.add(e),()=>ni.delete(e));function he(){return(0,Ea.useSyncExternalStore)(js,$e,$e)}function Oi({locale:e,children:t,...a}){let i=ma(e);!Pi&&i&&i!==sa&&(sa=i);let n=he(),o=Pi&&i?i:n,r=Zn().Provider;return(0,Ii.jsx)(r,{value:o,children:(0,Ii.jsx)("div",{lang:o,dir:yt(o)?"rtl":"ltr",style:{display:"contents"},...a,children:t},o)})}var aa=j(ue(),1),je=j(ee(),1);function to({name:e,src:t,size:a=32,shape:i,status:n,kind:o="person",seed:r,color:s,working:u,className:l,style:c,...d}){let[p,m]=(0,aa.useState)(null),[L,M]=(0,aa.useState)(null),v=o==="agent",_=ao.includes(a)?a:32,z=i==="circle"||i==="square"?i:v?"square":"circle",D=(r??e??"").trim(),N=!!t&&p!==t,B=N&&L===t,q=e?.trim(),g=d["aria-label"]??(q?n&&Jn[n]?`${q}, ${R("aui.avatar."+n)}`:q:void 0);return(0,je.jsxs)(je.Fragment,{children:[(0,je.jsx)("style",{href:"ui-avatar-clean",precedence:"default",children:io}),(0,je.jsxs)("span",{className:["ui-avtc",l].filter(Boolean).join(" "),"data-size":_,"data-shape":z,"data-kind":v?"agent":"person","data-hue":v||!D?void 0:Us(D),"data-ready":B?"":void 0,"data-working":v&&u?"":void 0,role:g?"img":void 0,"aria-label":g,"aria-hidden":g?void 0:!0,style:v&&s?{"--ui-avtc-mark":s,...c}:c,...d,children:[(0,je.jsxs)("span",{className:"ui-avtc__face",children:[v?(0,je.jsx)(Qs,{cells:Js(D||"agent")}):(0,je.jsx)(Xs,{name:e??""}),N&&(0,je.jsx)("img",{className:"ui-avtc__img",src:t,alt:"",loading:"lazy",decoding:"async",draggable:!1,onLoad:()=>M(t),onError:()=>m(t),ref:E=>{E?.complete&&E.naturalWidth>0&&M(t)}})]}),n&&Jn[n]&&(0,je.jsx)("span",{className:"ui-avtc__status","data-status":n,"aria-hidden":"true"})]})]})}function Vs({max:e=4,size:t=32,total:a,className:i,children:n,...o}){let r=aa.Children.toArray(n).filter(aa.isValidElement),s=ao.includes(t)?t:32,u=Math.max(1,Math.floor(Number.isFinite(e)?e:4)),l=Math.max(r.length,Math.floor(Number.isFinite(a)?a:0)),c=r.slice(0,u),d=l-c.length,p=c[c.length-1]?.props.shape??(c[c.length-1]?.props.kind==="agent"?"square":"circle");return(0,je.jsxs)(je.Fragment,{children:[(0,je.jsx)("style",{href:"ui-avatar-clean",precedence:"default",children:io}),(0,je.jsxs)("div",{role:"group",className:["ui-avtc__group",i].filter(Boolean).join(" "),"data-size":s,...o,children:[c.map(m=>m.type===to||typeof m.type=="object"?(0,aa.cloneElement)(m,{size:s}):m),d>0&&(0,je.jsx)("span",{className:"ui-avtc__more","data-shape":p,role:"img","aria-label":R("aui.avatar.more",{count:d}),children:d>99?"99+":`+${d}`})]})]})}var ao=[20,24,32,40],Jn={online:"online",away:"away",busy:"busy"},Us=e=>{let t=7;for(let a of e)t=t*31+a.codePointAt(0)>>>0;return String(t%8)},oi,Qn=e=>{if(oi===void 0){let t=Intl.Segmenter;oi=t?new t(void 0,{granularity:"grapheme"}):null}return oi?Array.from(oi.segment(e),t=>t.segment):Array.from(e)},eo=/[\p{L}\p{N}]/u,Ks=/\p{Extended_Pictographic}|\p{Regional_Indicator}/u,Ys=/^(jr|sr|ii|iii|iv|vi|phd|md|esq)\.?$/i;function Gs(e){let t=e.trim().split(/\s+/).filter(Boolean);if(!t.length)return"";let a=Qn(t[0])[0];if(a&&Ks.test(a)&&!eo.test(a))return a;let i=t.filter((o,r,s)=>!(r>0&&r===s.length-1&&Ys.test(o))).map(o=>Qn(o).find(r=>eo.test(r))).filter(o=>!!o);return i.length?(i.length>1?i[0]+i[i.length-1]:i[0]).toLocaleUpperCase():a??""}function Xs({name:e}){let t=Gs(e);return(0,je.jsx)("span",{className:"ui-avtc__initials",dir:"auto","aria-hidden":"true",children:t||(0,je.jsxs)("svg",{className:"ui-avtc__anon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round",children:[(0,je.jsx)("path",{d:"M20 21C19.713 17.269 16.729 14.315 12.995 14.066L12 14C11.645 14.01 11.313 14.023 11.001 14.038C7.3 14.219 4.284 17.306 4 21"}),(0,je.jsx)("circle",{cx:"12",cy:"7",r:"4"})]})})}var Zs=[0,120,240,120,240,360,240,360,480],Js=e=>{let t=0;for(let a of e)t=t*31+a.charCodeAt(0)>>>0;for(let a=0;a<64;a++){let i=t>>a%26&63,n=[0,1,2].flatMap(o=>{let r=i>>o*2&1,s=i>>o*2+1&1;return[r,s,r]});if(n.filter(Boolean).length>=5)return n;t=t*1103515245+12345>>>0}return[1,0,1,0,1,0,1,0,1]};function Qs({cells:e}){return(0,je.jsx)("span",{className:"ui-avtc__mark","aria-hidden":"true",children:e.map((t,a)=>(0,je.jsx)("i",{"data-on":t?"":void 0,style:{animationDelay:`${Zs[a]}ms`}},a))})}var io=`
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
`;var no=j(ue(),1),wt=j(ee(),1);function Ca({tone:e="neutral",size:t="sm",dot:a,live:i,icon:n,count:o,max:r=99,className:s,children:u,...l}){let c=ec.includes(e)?e:"neutral",d=t==="md"?"md":"sm",p=typeof o=="number"&&Number.isFinite(o),m=p?null:i||a?"dot":n!=null&&n!==!1?"icon":null;return!p&&!m&&(u==null||u===!1||u==="")?null:(0,wt.jsxs)(wt.Fragment,{children:[(0,wt.jsx)("style",{href:"ui-badge-clean",precedence:"default",children:oc}),(0,wt.jsxs)("span",{className:["ui-bdgc",s].filter(Boolean).join(" "),"data-tone":c,"data-size":d,"data-count":p?"":void 0,"data-lead":m??void 0,...l,children:[m==="dot"&&(0,wt.jsx)("span",{className:"ui-bdgc__dot","data-live":i?"":void 0,"aria-hidden":"true"}),m==="icon"&&(0,wt.jsx)("span",{className:"ui-bdgc__icon","aria-hidden":"true",children:(0,wt.jsx)(ic,{icon:n})}),p?tc(o,r):(0,wt.jsx)("span",{className:"ui-bdgc__label",children:u})]})]})}var ec=["neutral","info","success","warning","danger","purple"],tc=(e,t)=>{let a=Math.max(0,Math.floor(e)),i=Math.max(0,Math.floor(Number.isFinite(t)?t:99)),n=o=>new Intl.NumberFormat().format(o);return a>i?`${n(i)}+`:n(a)},ac=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function ic({icon:e}){return ac(e)?(0,wt.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],n)=>(0,no.createElement)(t,{...i,key:String(a??n),..."strokeWidth"in i?{strokeWidth:nc}:null}))}):(0,wt.jsx)(wt.Fragment,{children:e})}var nc=2,oc=`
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
`;var tt=j(ue(),1),pe=j(ee(),1);function rc({items:e,separator:t="slash",maxItems:a=4,className:i,"aria-label":n=R("aui.breadcrumb"),ref:o,...r}){let s=(0,tt.useRef)(null),u=e.length,l=u>Math.max(2,a)?u-Math.max(2,a):0,[c,d]=(0,tt.useState)(0),[,p]=(0,tt.useState)(0),m=e.map(N=>N.label).join("\0")+`|${a}`,[L,M]=(0,tt.useState)(m);L!==m&&(M(m),d(0));let v=Math.min(Math.max(0,u-2),l+c),_=e.slice(1,1+v);if((0,tt.useLayoutEffect)(()=>{let N=s.current;!N||v>=u-2||cc(N)>N.clientWidth+1&&d(B=>B+1)}),(0,tt.useEffect)(()=>{let N=s.current;if(!N||typeof ResizeObserver>"u")return;let B=N.clientWidth,q=new ResizeObserver(()=>{Math.abs(N.clientWidth-B)<1||(B=N.clientWidth,d(0),p(B))});return q.observe(N),()=>q.disconnect()},[u===0]),u===0)return null;let z=N=>(0,pe.jsx)("li",{className:"ui-bcrc__sep",role:"presentation","aria-hidden":"true",children:t==="slash"?"/":t==="chevron"?(0,pe.jsx)(fc,{}):t},N),D=[];return e.forEach((N,B)=>{if(B>0&&B<=v){B===1&&(D.push(z("s-more")),D.push((0,pe.jsx)("li",{className:"ui-bcrc__item",children:(0,pe.jsx)(lc,{items:_})},"more")));return}B>0&&D.push(z(`s-${B}`));let q=B===u-1;D.push((0,pe.jsx)("li",{className:"ui-bcrc__item","data-current":q||void 0,children:(0,pe.jsx)(sc,{item:N,current:q})},`${B}-${N.label}`))}),(0,pe.jsxs)("nav",{...r,ref:o,"aria-label":n,className:["ui-bcrc",i].filter(Boolean).join(" "),"data-tight":v>=u-2&&u>2?"":void 0,children:[(0,pe.jsx)("style",{href:"ui-breadcrumb-clean",precedence:"default",children:gc}),(0,pe.jsx)("ol",{ref:s,className:"ui-bcrc__list",children:D})]})}function sc({item:e,current:t}){let a=(0,pe.jsxs)(pe.Fragment,{children:[e.icon!=null&&(0,pe.jsx)("span",{className:"ui-bcrc__icon","aria-hidden":"true",children:(0,pe.jsx)(oo,{icon:e.icon})}),(0,pe.jsx)("span",{className:"ui-bcrc__label","data-label":"",dir:"auto",children:e.label})]});return t?(0,pe.jsx)("span",{className:"ui-bcrc__current","aria-current":"page",onPointerEnter:ri(e.label),children:a}):e.href?(0,pe.jsx)("a",{className:"ui-bcrc__link",href:e.href,onClick:e.onClick,onPointerEnter:ri(e.label),children:a}):e.onClick?(0,pe.jsx)("button",{type:"button",className:"ui-bcrc__link",onClick:e.onClick,onPointerEnter:ri(e.label),children:a}):(0,pe.jsx)("span",{className:"ui-bcrc__link","data-static":"",onPointerEnter:ri(e.label),children:a})}var ri=e=>t=>{let a=t.currentTarget.querySelector("[data-label]");a&&(a.scrollWidth>a.clientWidth+1?t.currentTarget.title=e:t.currentTarget.removeAttribute("title"))};function cc(e){let t=0;for(let a of Array.from(e.children)){let i=a.querySelector("[data-label]"),n=a.getBoundingClientRect().width;t+=i?n-i.getBoundingClientRect().width+Math.min(i.scrollWidth,uc):n}return t}var uc=200;function lc({items:e}){let t=(0,tt.useId)(),[a,i]=(0,tt.useState)(!1),n=(0,tt.useRef)(null),o=(0,tt.useRef)(null),r=()=>Array.from(o.current?.querySelectorAll("[role='menuitem']")??[]),s=c=>{i(!1),c&&n.current?.focus({preventScroll:!0})};(0,tt.useLayoutEffect)(()=>{let c=o.current,d=n.current;if(!a||!c||!d)return;"showPopover"in c&&!c.matches(":popover-open")&&c.showPopover();let p=()=>dc(c,d.getBoundingClientRect());return p(),r()[0]?.focus({preventScroll:!0}),window.addEventListener("resize",p),window.addEventListener("scroll",p,!0),()=>{window.removeEventListener("resize",p),window.removeEventListener("scroll",p,!0),"hidePopover"in c&&c.isConnected&&c.matches(":popover-open")&&c.hidePopover()}},[a]),(0,tt.useEffect)(()=>{if(!a)return;let c=d=>{let p=d.target;!o.current?.contains(p)&&!n.current?.contains(p)&&i(!1)};return document.addEventListener("pointerdown",c,!0),()=>document.removeEventListener("pointerdown",c,!0)},[a]);let u=c=>{let d=r(),p=d.indexOf(document.activeElement),m=L=>d[(L+d.length)%d.length]?.focus();if(c.key==="ArrowDown")m(p+1);else if(c.key==="ArrowUp")m(p-1);else if(c.key==="Home")m(0);else if(c.key==="End")m(d.length-1);else if(c.key==="Escape")s(!0);else return c.key==="Tab"?i(!1):void 0;c.preventDefault(),c.stopPropagation()},l=c=>d=>{c.onClick?.(d),s(!c.href)};return(0,pe.jsxs)(pe.Fragment,{children:[(0,pe.jsx)("button",{ref:n,type:"button",className:"ui-bcrc__more","aria-label":R("aui.showMoreCrumbs",{count:e.length}),"aria-haspopup":"menu","aria-expanded":a,"aria-controls":a?`${t}-menu`:void 0,title:e.map(c=>c.label).join(" / "),onClick:()=>i(c=>!c),onKeyDown:c=>{c.key==="ArrowDown"&&!a&&(c.preventDefault(),i(!0))},children:(0,pe.jsx)(mc,{})}),a&&(0,pe.jsx)("div",{ref:o,id:`${t}-menu`,className:"ui-bcrc__menu",role:"menu","aria-label":R("aui.moreCrumbs"),popover:"manual",onKeyDown:u,children:e.map((c,d)=>{let p=(0,pe.jsxs)(pe.Fragment,{children:[(0,pe.jsx)("span",{className:"ui-bcrc__menu-icon","aria-hidden":"true",children:c.icon!=null?(0,pe.jsx)(oo,{icon:c.icon}):(0,pe.jsx)(hc,{})}),(0,pe.jsx)("span",{className:"ui-bcrc__menu-label",dir:"auto",children:c.label})]}),m={"--depth":Math.min(d,3)};return c.href?(0,pe.jsx)("a",{role:"menuitem",tabIndex:-1,className:"ui-bcrc__menu-item",style:m,href:c.href,title:c.label,onClick:l(c),children:p},d):(0,pe.jsx)("button",{type:"button",role:"menuitem",tabIndex:-1,className:"ui-bcrc__menu-item",style:m,title:c.label,"aria-disabled":c.onClick?void 0:!0,onClick:c.onClick?l(c):void 0,children:p},d)})})]})}function dc(e,t){let n=document.documentElement.clientWidth||window.innerWidth,o=window.innerHeight;e.style.maxHeight="";let r=e.offsetWidth,s=e.offsetHeight,u=o-t.bottom-6-8,l=t.top-6-8,c=u>=s||u>=l,d=Math.max(120,Math.min(s,c?u:l)),m=getComputedStyle(e).direction==="rtl"?t.right-r:t.left-4;m=Math.min(Math.max(8,m),n-8-r),e.style.top=`${Math.round(c?t.bottom+6:t.top-6-d)}px`,e.style.left=`${Math.round(m)}px`,s>d&&(e.style.maxHeight=`${d}px`),e.dataset.side=c?"bottom":"top"}var pc=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function oo({icon:e}){return pc(e)?(0,pe.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],n)=>(0,tt.createElement)(t,{...i,key:String(a??n)}))}):(0,pe.jsx)(pe.Fragment,{children:e})}function fc(){return(0,pe.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:(0,pe.jsx)("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function mc(){return(0,pe.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","aria-hidden":"true",children:(0,pe.jsx)("path",{d:"M6 12.5V12m12 .5V12m-6 .5V12m-5 .5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Zm12 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0Zm-6 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"})})}function hc(){return(0,pe.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:[(0,pe.jsx)("path",{d:"M19 15h-7c-3.77 0-5.66 0-6.83-1.17C4 12.66 4 10.77 4 7V4"}),(0,pe.jsx)("path",{d:"M15 20s5-3.68 5-5-5-5-5-5"})]})}var gc=`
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
`;var At=j(ue(),1),kt=j(ee(),1);function Nt({variant:e="primary",size:t="md",loading:a=!1,icon:i,iconRight:n,children:o,className:r,disabled:s,onClick:u,onPointerEnter:l,type:c="button",ref:d,...p}){let m=typeof o=="string"?o:void 0,L=o!=null&&o!==!1&&o!=="",M=!L&&!!(i||n),v=bc.includes(e)?e:"primary",_=vc.includes(t)?t:"md",z=(0,At.useRef)(null),D=(0,At.useRef)(0),[N,B]=(0,At.useState)(!1);(0,At.useEffect)(()=>B(!0),[]);let q=m??"label",g=a&&i?"spinner":so(i),E=so(n),x=`${q}|${g}|${E}`,T=(0,At.useRef)(x);return(0,At.useLayoutEffect)(()=>{let I=z.current;if(!I)return;let w=I.getBoundingClientRect().width,f=D.current,b=T.current!==x;D.current=w,T.current=x,!(!b||!f||Math.abs(f-w)<.5)&&(window.matchMedia("(prefers-reduced-motion: reduce)").matches||I.animate([{width:`${f}px`,whiteSpace:"nowrap"},{width:`${w}px`,whiteSpace:"nowrap"}],{duration:480,easing:"cubic-bezier(0.25, 1, 0.5, 1)"}))}),(0,kt.jsxs)(kt.Fragment,{children:[(0,kt.jsx)("style",{href:"ui-button-clean",precedence:"default",children:yc}),(0,kt.jsxs)("button",{type:c,className:["ui-buttonc",r].filter(Boolean).join(" "),"data-variant":v,"data-size":_,"data-loading":a||void 0,"data-icon-only":M||void 0,"data-icon-left":!M&&!!i||void 0,"data-icon-right":!M&&!!n||void 0,"data-ready":N||void 0,ref:I=>{z.current=I,typeof d=="function"?d(I):d&&(d.current=I)},disabled:s,"aria-busy":a||void 0,"aria-disabled":a||void 0,onClick:I=>{if(a){I.preventDefault();return}u?.(I)},onPointerEnter:I=>{let w=I.currentTarget.querySelector(".ui-buttonc__label");w&&m&&!p.title&&(w.title=w.scrollWidth>w.clientWidth+1?m:""),l?.(I)},...p,children:[i&&(0,kt.jsx)("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:ro,children:a?(0,kt.jsx)(xc,{}):i},`icon-${g}`),L&&(0,kt.jsx)("span",{className:"ui-buttonc__label","data-text":m,dir:"auto",children:o},`label-${q}`),n&&(0,kt.jsx)("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:ro,children:n},`icon-right-${E}`)]})]})}var bc=["primary","secondary","ghost","destructive"],vc=["sm","md","lg"],ro=e=>{e.target instanceof HTMLImageElement&&(e.target.style.visibility="hidden")},xc=()=>(0,kt.jsxs)("svg",{className:"ui-buttonc__spinner",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",children:[(0,kt.jsx)("circle",{cx:"12",cy:"12",r:"8.5",opacity:.2}),(0,kt.jsx)("path",{d:"M12 3.5a8.5 8.5 0 0 1 8.5 8.5"})]}),qi=new WeakMap,_c=1;function so(e){if(!(0,At.isValidElement)(e)||typeof e.type=="string")return 0;let t=e.type;return qi.has(t)||qi.set(t,_c++),qi.get(t)}var yc=`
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
`;var ft=j(ee(),1);function wc({as:e="div",interactive:t,selected:a,className:i,children:n,...o}){let r=["div","section","article","li"].includes(e)?e:"div";return(0,ft.jsxs)(ft.Fragment,{children:[(0,ft.jsx)("style",{href:"ui-card-clean",precedence:"default",children:Ec}),(0,ft.jsx)(r,{className:["ui-crdc",i].filter(Boolean).join(" "),"data-interactive":t?"":void 0,"data-selected":a?"":void 0,...o,children:n})]})}function kc({title:e,description:t,icon:a,action:i,titleAs:n="h3",className:o,children:r,...s}){let u=["h2","h3","h4","p"].includes(n)?n:"h3",l=c=>c!=null&&c!==!1&&c!=="";return(0,ft.jsxs)("div",{className:["ui-crdc__head",o].filter(Boolean).join(" "),...s,children:[l(a)&&(0,ft.jsx)("span",{className:"ui-crdc__icon",children:a}),(0,ft.jsxs)("div",{className:"ui-crdc__titles",children:[l(e)&&(0,ft.jsx)(u,{className:"ui-crdc__title",children:e}),l(t)&&(0,ft.jsx)("p",{className:"ui-crdc__desc",children:t}),r]}),l(i)&&(0,ft.jsx)("div",{className:"ui-crdc__action",children:i})]})}function Nc({className:e,...t}){return(0,ft.jsx)("div",{className:["ui-crdc__body",e].filter(Boolean).join(" "),...t})}function Mc({className:e,...t}){return(0,ft.jsx)("div",{className:["ui-crdc__foot",e].filter(Boolean).join(" "),...t})}var Ec=`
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
`;var Ta=j(ue(),1),mt=j(ee(),1);function co({label:e,description:t,indeterminate:a=!1,error:i,variant:n="plain",className:o,id:r,disabled:s,ref:u,"aria-describedby":l,...c}){let d=(0,Ta.useId)(),p=r??`${d}-input`,m=`${d}-desc`,L=`${d}-error`,M=(0,Ta.useRef)(null),v=i!=null&&typeof i!="boolean"&&i!=="";return(0,Ta.useEffect)(()=>{M.current&&(M.current.indeterminate=a)},[a]),(0,mt.jsxs)("div",{className:["ui-chkc",o].filter(Boolean).join(" "),"data-variant":n==="card"?"card":"plain","data-invalid":i?!0:void 0,"data-disabled":s||void 0,children:[(0,mt.jsx)("style",{href:"ui-checkbox-clean",precedence:"default",children:Cc}),(0,mt.jsxs)("label",{className:"ui-chkc__row",htmlFor:p,children:[(0,mt.jsxs)("span",{className:"ui-chkc__control",children:[(0,mt.jsx)("input",{...c,ref:_=>{M.current=_,_&&(_.indeterminate=a),typeof u=="function"?u(_):u&&(u.current=_)},id:p,type:"checkbox",className:"ui-chkc__input",disabled:s,"aria-invalid":i?!0:void 0,"aria-describedby":[l,t?m:null,v?L:null].filter(Boolean).join(" ")||void 0,"data-indeterminate":a||void 0}),(0,mt.jsx)("span",{className:"ui-chkc__box","aria-hidden":"true",children:(0,mt.jsxs)("svg",{className:"ui-chkc__mark",viewBox:"0 0 16 16",width:"16",height:"16",children:[(0,mt.jsx)("path",{className:"ui-chkc__tick",d:"M4 8.5 6.75 11.25 12 5",pathLength:1}),(0,mt.jsx)("path",{className:"ui-chkc__dash",d:"M4.5 8h7",pathLength:1})]})})]}),(e!=null||t!=null)&&(0,mt.jsxs)("span",{className:"ui-chkc__text",children:[e!=null&&(0,mt.jsx)("span",{className:"ui-chkc__label",children:e}),t!=null&&(0,mt.jsx)("span",{className:"ui-chkc__desc",id:m,children:t})]})]}),v&&(0,mt.jsx)("p",{className:"ui-chkc__error",id:L,"aria-live":"polite",children:i})]})}var Cc=`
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
`;var Rt=j(ue(),1),Ge=j(ee(),1);function Tc({code:e,language:t,filename:a,showLineNumbers:i=!1,highlightLines:n,wrap:o=!1,maxHeight:r,copyable:s=!0,onCopy:u,className:l,style:c}){let d=typeof e=="string"?e:e==null?"":String(e),p=d.replace(/\r\n?/g,`
`).replace(/\n$/,""),m=Ac(t),L=(0,Rt.useMemo)(()=>Dc(Ic(p,m)),[p,m]),M=(0,Rt.useMemo)(()=>new Set(Array.isArray(n)?n:[]),[n]),v=a||Rc(t),_=(0,Rt.useRef)(null),[z,D]=(0,Rt.useState)(!1),[N,B]=(0,Rt.useState)(!1);(0,Rt.useLayoutEffect)(()=>{let x=_.current;if(!x)return;let T=()=>D(x.scrollWidth>x.clientWidth+1||x.scrollHeight>x.clientHeight+1);T();let I=new ResizeObserver(T);return I.observe(x),x.firstElementChild&&I.observe(x.firstElementChild),()=>I.disconnect()},[p,o,r,i]),(0,Rt.useEffect)(()=>{if(!N)return;let x=window.setTimeout(()=>B(!1),1400);return()=>window.clearTimeout(x)},[N]);let q=()=>Bc(d).then(x=>{x&&(B(!0),u?.(d))}),g=!!v||s,E=String(L.length).length;return(0,Ge.jsxs)("figure",{className:["ui-codec",l].filter(Boolean).join(" "),"data-wrap":o||void 0,"data-numbers":i||void 0,style:{...c,"--ui-codec-digits":E},children:[(0,Ge.jsx)("style",{href:"ui-code-block-clean",precedence:"default",children:Hc}),g&&(0,Ge.jsxs)("figcaption",{className:"ui-codec__head",children:[(0,Ge.jsx)("span",{className:"ui-codec__label",dir:"auto",title:v||void 0,children:v}),s&&(0,Ge.jsxs)("button",{type:"button",className:"ui-codec__copy","data-copied":N||void 0,"aria-label":N?R("aui.copied"):R("aui.copyCode"),title:N?R("aui.copied"):R("aui.copyCode"),onClick:q,children:[(0,Ge.jsxs)("svg",{className:"ui-codec__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[(0,Ge.jsx)("rect",{x:"5.5",y:"5.5",width:"8.5",height:"8.5",rx:"2"}),(0,Ge.jsx)("path",{d:"M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25"})]}),(0,Ge.jsx)("svg",{className:"ui-codec__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:(0,Ge.jsx)("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9"})})]})]}),s&&(0,Ge.jsx)("span",{className:"ui-codec__sr",role:"status",children:N?R("aui.copied"):""}),(0,Ge.jsx)("div",{ref:_,className:"ui-codec__scroll",style:r!=null?{maxHeight:r}:void 0,tabIndex:z?0:void 0,role:z?"region":void 0,"aria-label":z?R("aui.codeRegion",{label:v||R("aui.code")}):void 0,children:(0,Ge.jsx)("pre",{className:"ui-codec__pre",dir:"ltr",children:(0,Ge.jsx)("code",{className:"ui-codec__code",children:L.map((x,T)=>(0,Ge.jsxs)("span",{className:"ui-codec__line","data-marked":M.has(T+1)||void 0,children:[i&&(0,Ge.jsx)("span",{className:"ui-codec__ln","aria-hidden":"true",children:T+1}),(0,Ge.jsx)("span",{className:"ui-codec__text",children:x.map(([I,w],f)=>I?(0,Ge.jsx)("span",{className:`ui-codec__t-${I}`,children:w},f):w)})]},T))})})})]})}var Sc={ts:"js",tsx:"js",typescript:"js",js:"js",jsx:"js",javascript:"js",mjs:"js",cjs:"js",json:"json",jsonc:"json",bash:"bash",sh:"bash",shell:"bash",zsh:"bash",console:"bash",python:"python",py:"python"},Lc={ts:"TypeScript",typescript:"TypeScript",tsx:"TSX",js:"JavaScript",javascript:"JavaScript",jsx:"JSX",mjs:"JavaScript",cjs:"JavaScript",json:"JSON",jsonc:"JSON",bash:"Bash",sh:"Shell",shell:"Shell",zsh:"Zsh",console:"Terminal",python:"Python",py:"Python"},Ac=e=>e?Sc[e.toLowerCase()]??null:null,Rc=e=>e?Lc[e.toLowerCase()]??e:"",Wi="(?![\\s\\S])",uo=`\\/\\*[\\s\\S]*?(?:\\*\\/|${Wi})`,zc={js:[["com",`\\/\\/[^\\n]*|${uo}`],["str","\"(?:[^\"\\\\\\n]|\\\\.)*\"?|'(?:[^'\\\\\\n]|\\\\.)*'?|`(?:[^`\\\\]|\\\\[\\s\\S])*`?"],["num","\\b0[xXbBoO][\\da-fA-F_]+n?\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?n?\\b"],["lit","\\b(?:true|false|null|undefined|NaN|Infinity)\\b"],["kw","\\b(?:abstract|as|async|await|break|case|catch|class|const|continue|debugger|declare|default|delete|do|else|enum|export|extends|finally|for|from|function|if|implements|import|in|instanceof|interface|keyof|let|new|of|private|protected|public|readonly|return|satisfies|static|super|switch|this|throw|try|type|typeof|var|void|while|with|yield)\\b"],["fn","(?<![\\w$])[A-Za-z_$][\\w$]*(?=\\s*\\()"]],json:[["com",`\\/\\/[^\\n]*|${uo}`],["key",'"(?:[^"\\\\\\n]|\\\\.)*"(?=\\s*:)'],["str",'"(?:[^"\\\\\\n]|\\\\.)*"?'],["num","-?\\b\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b"],["lit","\\b(?:true|false|null)\\b"]],bash:[["com","(?<![^\\s;|&(])#[^\\n]*"],["str",`"(?:[^"\\\\]|\\\\[\\s\\S])*"?|'[^']*'?`],["var","\\$\\{[^}\\n]*\\}?|\\$[A-Za-z_]\\w*|\\$[0-9@#?*$!-]"],["kw","\\b(?:if|then|else|elif|fi|for|in|do|done|while|until|case|esac|function|return|export|local|readonly|unset|exit)\\b"],["fn","(?<=^[ \\t]*|[|;&(][ \\t]*)[A-Za-z_.\\/~][\\w.\\/~+-]*(?![\\w=])"]],python:[["com","#[^\\n]*"],["str",`(?:\\b[rRbBuUfF]{1,2})?(?:"""[\\s\\S]*?(?:"""|${Wi})|'''[\\s\\S]*?(?:'''|${Wi})|"(?:[^"\\\\\\n]|\\\\.)*"?|'(?:[^'\\\\\\n]|\\\\.)*'?)`],["fn","@[A-Za-z_][\\w.]*"],["num","\\b0[xXoObB][\\da-fA-F_]+\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?j?\\b"],["lit","\\b(?:True|False|None|self|cls)\\b"],["kw","\\b(?:and|as|assert|async|await|break|case|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|match|nonlocal|not|or|pass|raise|return|try|while|with|yield)\\b"],["fn","\\b[A-Za-z_]\\w*(?=\\s*\\()"]]},lo=new Map;function Pc(e){let t=lo.get(e);if(!t){let a=zc[e];t={re:new RegExp(a.map(([,i])=>`(${i})`).join("|"),"gm"),kinds:a.map(([i])=>i)},lo.set(e,t)}return t}function Ic(e,t){if(!t||!e)return[[null,e]];let{re:a,kinds:i}=Pc(t);a.lastIndex=0;let n=[],o=0,r;for(;r=a.exec(e);){if(!r[0]){a.lastIndex++;continue}r.index>o&&n.push([null,e.slice(o,r.index)]);let s=r.findIndex((u,l)=>l>0&&u!==void 0);n.push([i[s-1]??null,r[0]]),o=r.index+r[0].length}return o<e.length&&n.push([null,e.slice(o)]),n}function Dc(e){let t=[[]];for(let[a,i]of e)i.split(`
`).forEach((n,o)=>{o&&t.push([]),n&&t[t.length-1].push([a,n])});return t}async function Bc(e){try{return await navigator.clipboard.writeText(e),!0}catch{let t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.cssText="position:fixed;opacity:0;pointer-events:none",document.body.appendChild(t),t.select();let a=!1;try{a=document.execCommand("copy")}catch{a=!1}return t.remove(),a}}var Hc=`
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
`;var ze=j(ue(),1),Pe=j(ee(),1);function Ui({open:e,defaultOpen:t,onOpenChange:a,trigger:i,title:n,description:o,size:r="md",width:s,initialFocus:u,contained:l,children:c,footer:d,closeOnBackdrop:p=!0,closeButton:m=!0,closeLabel:L=R("aui.close"),...M}){let[v,_,z]=mo(e,t,a);return(0,Pe.jsxs)(Pe.Fragment,{children:[ho(i,v,_,z),(0,Pe.jsx)(fo,{...M,open:v,onDismiss:()=>_(!1),title:n,description:o,size:r,width:s,initialFocus:u,contained:l,closeOnBackdrop:p,opener:z,close:m?{label:L,onClick:()=>_(!1)}:void 0,footer:d,children:c})]})}function Fc({open:e,defaultOpen:t,onOpenChange:a,trigger:i,title:n,description:o,size:r="sm",width:s,initialFocus:u,contained:l,children:c,confirmLabel:d=R("aui.confirm"),cancelLabel:p=R("aui.cancel"),onConfirm:m,onCancel:L,danger:M,...v}){let[_,z,D]=mo(e,t,a),[N,B]=(0,ze.useState)(!1),q=(0,ze.useRef)(null),g=()=>{N||(L?.(),z(!1))},E=async()=>{if(N)return;let x=m?.();if(!x||typeof x.then!="function")return z(!1);B(!0);try{await x,z(!1)}catch{}finally{B(!1)}};return(0,Pe.jsxs)(Pe.Fragment,{children:[ho(i,_,z,D),(0,Pe.jsx)(fo,{...v,alert:!0,open:_,onDismiss:g,title:n,description:o,size:r,width:s,initialFocus:u??q,contained:l,closeOnBackdrop:!1,busy:N,opener:D,footer:(0,Pe.jsxs)(Pe.Fragment,{children:[(0,Pe.jsx)("button",{ref:q,type:"button",className:"ui-dlgc__btn",disabled:N,onClick:g,children:p}),(0,Pe.jsxs)("button",{type:"button",className:"ui-dlgc__btn","data-tone":M?"danger":"primary","data-busy":N||void 0,"aria-disabled":N||void 0,onClick:E,children:[(0,Pe.jsx)("span",{className:"ui-dlgc__btn-label",children:d}),N&&(0,Pe.jsx)("span",{className:"ui-dlgc__spin","aria-hidden":"true"})]})]}),children:c})]})}var ji=200;function fo({open:e,onDismiss:t,title:a,description:i,size:n="md",width:o,initialFocus:r,contained:s,closeOnBackdrop:u,opener:l,alert:c,busy:d,close:p,footer:m,children:L,className:M,style:v,..._}){let z=(0,ze.useId)(),D=`${z}-title`,N=`${z}-desc`,B=(0,ze.useRef)(null),q=(0,ze.useRef)(null),g=(0,ze.useRef)(t);g.current=t;let E=(0,ze.useRef)(d);E.current=d;let x=(0,ze.useRef)(e),[T,I]=(0,ze.useState)(e),[w,f]=(0,ze.useState)(!1),[b,O]=(0,ze.useState)(e);e!==b&&(O(e),e?(I(!0),f(!1)):T&&f(!0)),(0,ze.useEffect)(()=>{if(!w)return;let A=window.setTimeout(()=>{I(!1),f(!1)},po()?0:ji);return()=>window.clearTimeout(A)},[w]),(0,ze.useLayoutEffect)(()=>{let A=B.current;if(!T||!A)return;let F=l.current??document.activeElement;l.current=null;let W=!s;A.open||(W?A.showModal():A.show()),W&&Wc(),(W||!x.current)&&(r?.current??A.querySelector("[data-autofocus]")??$i(A.querySelector(".ui-dlgc__body"))??$i(A.querySelector(".ui-dlgc__foot"))??$i(A)??q.current)?.focus({preventScroll:!0}),x.current=!1;let V=X=>{X.preventDefault(),E.current||g.current()},P=()=>{if(!A.open){if(!E.current)return g.current();W?A.showModal():A.show()}},$=X=>{X.key==="Escape"&&(X.stopPropagation(),!W&&!X.defaultPrevented&&V(X)),X.key==="Tab"&&!W&&qc(X,A)};return A.addEventListener("cancel",V),A.addEventListener("close",P),A.addEventListener("keydown",$),()=>{A.removeEventListener("cancel",V),A.removeEventListener("close",P),A.removeEventListener("keydown",$);let X=A.contains(document.activeElement);A.open&&A.close(),W&&$c();let y=document.activeElement;F?.isConnected&&(X||!y||y===document.body)&&F.focus({preventScroll:!0})}},[T]);let h=(0,ze.useRef)(!1),k=A=>{let F=h.current&&A.target===A.currentTarget;if(h.current=!1,!(!F||w)){if(u&&!d)return g.current();po()||q.current?.animate([{transform:"scale(1)"},{transform:"scale(1.012)"},{transform:"scale(1)"}],{duration:240,easing:"ease-out"})}};if(!T)return null;let C=o!=null?{"--ui-dlgc-w":typeof o=="number"?`${o}px`:o}:void 0;return(0,Pe.jsxs)("dialog",{..._,ref:B,className:["ui-dlgc",M].filter(Boolean).join(" "),style:v,role:c?"alertdialog":_.role,"aria-modal":s?!0:void 0,"aria-labelledby":D,"aria-describedby":si(i)?N:_["aria-describedby"],"aria-busy":d||void 0,"data-contained":s||void 0,"data-leaving":w||void 0,onPointerDown:A=>h.current=A.target===A.currentTarget,onClick:k,children:[(0,Pe.jsx)("style",{href:"ui-dialog-clean",precedence:"default",children:jc}),(0,Pe.jsxs)("div",{ref:q,className:"ui-dlgc__panel","data-size":n,"data-alert":c||void 0,tabIndex:-1,style:C,children:[(0,Pe.jsxs)("div",{className:"ui-dlgc__head",children:[(0,Pe.jsxs)("div",{className:"ui-dlgc__heading",children:[(0,Pe.jsx)("h2",{className:"ui-dlgc__title",id:D,children:a}),si(i)&&(0,Pe.jsx)("p",{className:"ui-dlgc__desc",id:N,children:i})]}),p&&(0,Pe.jsx)("button",{type:"button",className:"ui-dlgc__close","aria-label":p.label,title:p.label,onClick:p.onClick,children:(0,Pe.jsx)("svg",{viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",focusable:"false",children:(0,Pe.jsx)("path",{d:"M18 6L6.00081 17.9992M17.9992 18L6 6.00085",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round"})})})]}),si(L)&&(0,Pe.jsx)("div",{className:"ui-dlgc__body",children:L}),si(m)&&(0,Pe.jsx)("div",{className:"ui-dlgc__foot",children:m})]})]})}function mo(e,t,a){let[i,n]=(0,ze.useState)(t??!1),o=(0,ze.useRef)(null),r=e!==void 0,s=r?e:i;return[s,l=>{l!==s&&(r||n(l),a?.(l))},o]}function ho(e,t,a,i){return e&&!(0,ze.isValidElement)(e)&&(e=ze.Children.toArray(e)[0]),(0,ze.isValidElement)(e)?(0,ze.cloneElement)(e,{"aria-haspopup":"dialog","aria-expanded":t,onClick:n=>{e.props.onClick?.(n),!n.defaultPrevented&&(i.current=n.currentTarget,a(!0))}}):null}var si=e=>e!=null&&typeof e!="boolean"&&e!=="",po=()=>typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,Oc="input, textarea, select, button, [href], [tabindex], [contenteditable='true']",go=e=>e?[...e.querySelectorAll(Oc)].filter(t=>t.tabIndex>=0&&!t.disabled&&t.getClientRects().length>0):[],$i=e=>go(e)[0]??null;function qc(e,t){let a=go(t);if(!a.length)return e.preventDefault();let i=a[0],n=a[a.length-1],o=document.activeElement,r=!o||!a.includes(o);e.shiftKey&&(o===i||r)?(e.preventDefault(),n.focus()):!e.shiftKey&&(o===n||r)&&(e.preventDefault(),i.focus())}var Vi=0,$a=null;function Wc(){if(Vi++>0)return;let e=document.documentElement,t=window.innerWidth-e.clientWidth;$a={overflow:e.style.overflow,gutter:e.style.scrollbarGutter},e.style.overflow="hidden",t>0&&(e.style.scrollbarGutter="stable")}function $c(){if(--Vi>0||!$a)return;Vi=0;let e=document.documentElement;e.style.overflow=$a.overflow,e.style.scrollbarGutter=$a.gutter,$a=null}var jc=`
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
.ui-dlgc[data-leaving] { pointer-events: none; animation: ui-dlgc-scrim-out ${ji}ms ease both; }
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
  .ui-dlgc[data-leaving] .ui-dlgc__panel { animation: ui-dlgc-sheet-out ${ji}ms cubic-bezier(0.4, 0, 1, 1) both; }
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
`;var Te=j(ue(),1),ye=j(ee(),1);function Vc({trigger:e,items:t,align:a="start",side:i="bottom",title:n,header:o,open:r,defaultOpen:s=!1,onOpenChange:u,menuClassName:l,width:c,empty:d=R("aui.nothingHere"),className:p,"aria-label":m}){let L=(0,Te.useId)(),M=`${L}-trigger`,v=`${L}-menu`,_=`${L}-title`,[z,D]=(0,Te.useState)(s),N=r??z,B=(0,Te.useRef)(null),q=(0,Te.useRef)(null),g=(0,Te.useRef)("first"),E=(0,Te.useRef)(!N);N||(E.current=!0);let x=(0,Te.useRef)(M),T=Array.isArray(t)?t.filter(Boolean):[],I=C=>{C!==N&&(r===void 0&&D(C),u?.(C))},w=()=>Kc(B.current,q.current),f=C=>{C==="now"&&w()?.focus({preventScroll:!0}),I(!1),C===!0&&Yc(w())},b=C=>{g.current=C?.detail?"menu":"first",I(!N)};(0,Te.useEffect)(()=>{let C=w();C&&(C.id||(C.id=M),C.hasAttribute("aria-haspopup")||C.setAttribute("aria-haspopup","menu"),x.current=C.id)},[]),(0,Te.useLayoutEffect)(()=>{let C=q.current;if(!N||!C)return;vo(C);let A=()=>B.current&&_o(C,B.current.getBoundingClientRect(),i,a,10);A(),window.addEventListener("resize",A),window.addEventListener("scroll",A,!0);let F=typeof ResizeObserver>"u"?null:new ResizeObserver(A);return F?.observe(C),()=>{window.removeEventListener("resize",A),window.removeEventListener("scroll",A,!0),F?.disconnect(),xo(C)}},[N,i,a]),(0,Te.useEffect)(()=>{if(!N)return;let C=q.current?.querySelector(":scope > .ui-dmc__list"),A=g.current;if(!C||!E.current)return;if(A==="menu")return C.focus({preventScroll:!0});let F=ja(C),W=F.find(V=>V.getAttribute("aria-checked")==="true");Sa((A==="last"?F[F.length-1]:W??F[0])??C)},[N]),(0,Te.useEffect)(()=>{if(!N)return;let C=A=>{B.current?.contains(A.target)||f(!1)};return document.addEventListener("pointerdown",C,!0),()=>document.removeEventListener("pointerdown",C,!0)});let O=C=>{N||C.key!=="ArrowDown"&&C.key!=="ArrowUp"||q.current?.contains(C.target)||(C.preventDefault(),g.current=C.key==="ArrowUp"?"last":"first",I(!0))},h=C=>{let A=C.relatedTarget;N&&A&&!B.current?.contains(A)&&f(!1)},k={id:M,"aria-haspopup":"menu","aria-expanded":N,"aria-controls":N?v:void 0,onClick:b};return(0,ye.jsxs)("span",{ref:B,className:["ui-dmc",p].filter(Boolean).join(" "),onKeyDown:O,onBlur:h,children:[(0,ye.jsx)("style",{href:"ui-dropdown-menu-clean",precedence:"default",children:Qc}),e({open:N,toggle:b,triggerProps:k}),N&&(0,ye.jsxs)("div",{ref:q,className:["ui-dmc__panel",l].filter(Boolean).join(" "),popover:"manual","data-side":i,"data-align":a,style:c!=null?{width:c,maxWidth:"calc(100vw - 16px)"}:void 0,children:[o,n&&(0,ye.jsx)("span",{className:"ui-dmc__title",id:_,children:n}),(0,ye.jsx)(bo,{id:v,items:T,empty:d,labelledBy:n?_:m?void 0:x.current,label:n?void 0:m,onPick:()=>f(!0),onClose:f})]})]})}function bo({id:e,items:t,empty:a,labelledBy:i,label:n,onPick:o,onClose:r,onBack:s}){let u=(0,Te.useId)(),l=(0,Te.useRef)(null),[c,d]=(0,Te.useState)(null),[p,m]=(0,Te.useState)(null),L=(0,Te.useRef)(0),M=(0,Te.useRef)(null),v=(0,Te.useRef)({text:"",at:0});(0,Te.useEffect)(()=>()=>window.clearTimeout(L.current),[]);let _=()=>{window.clearTimeout(L.current),M.current=null},z=(w,f,b)=>{window.clearTimeout(L.current),M.current=b,L.current=window.setTimeout(()=>{M.current=null,w()},f)},D=w=>l.current?.querySelector(`:scope > [data-index="${w}"]`)??null,N=(w,f)=>{_(),m(b=>b?.index===w?f?{index:w,focus:f}:b:{index:w,focus:f}),f&&p?.index===w&&Sa(ja(document.getElementById(`${u}-sub`)?.querySelector(".ui-dmc__list")??null)[0])},B=()=>{let w=p?.index;m(null),w!=null&&Sa(D(w))},q=(w,f)=>{let b=t[w];if(!(!b||b.disabled)){if(b.submenu){!f&&p?.index===w&&!p.focus?m(null):N(w,f);return}b.onSelect?.(),b.keepOpen||o()}},g=w=>{let f=Date.now();v.current.text=f-v.current.at>700?w:v.current.text+w,v.current.at=f;let b=v.current.text.toLowerCase(),O=ja(l.current),h=O.indexOf(document.activeElement),k=b.length===1?h+1:Math.max(h,0);for(let C=0;C<O.length;C++){let A=O[(k+C)%O.length];if((t[Number(A.dataset.index)]?.label??"").toLowerCase().startsWith(b))return Sa(A)}},E=w=>{let f=ja(l.current),b=f.indexOf(document.activeElement),O=b>=0?Number(f[b].dataset.index):-1,h=O>=0?t[O]:void 0,k=()=>{w.preventDefault(),w.stopPropagation()},C=A=>{k(),p&&m(null),f.length&&Sa(f[(A+f.length)%f.length])};switch(w.key){case"ArrowDown":return C(b+1);case"ArrowUp":return C(b<0?-1:b-1);case"Home":case"PageUp":return C(0);case"End":case"PageDown":return C(-1);case"ArrowRight":h?.submenu&&(k(),N(O,!0));return;case"ArrowLeft":s&&(k(),s());return;case"Escape":return k(),s?s():r("now");case"Enter":case" ":return k(),w.key===" "&&Date.now()-v.current.at<700?g(" "):q(O,!0);case"Tab":return r("now");default:w.key.length===1&&!w.metaKey&&!w.ctrlKey&&!w.altKey&&(k(),g(w.key))}},x=w=>{let f=w.target;if(f===l.current||f.parentElement!==l.current)return d(null);d({top:f.offsetTop,height:f.offsetHeight,danger:f.hasAttribute("data-danger")})},T=w=>{let f=w.relatedTarget;(!f||f.parentElement!==l.current)&&d(null)},I=p?t[p.index]?.submenu:void 0;return(0,ye.jsxs)(ye.Fragment,{children:[(0,ye.jsxs)("div",{ref:l,id:e,className:"ui-dmc__list",role:"menu","aria-orientation":"vertical","aria-labelledby":i,"aria-label":n,tabIndex:-1,onKeyDown:E,onFocus:x,onBlur:T,onPointerLeave:()=>{_(),l.current?.contains(document.activeElement)&&document.activeElement!==l.current&&l.current?.focus({preventScroll:!0})},children:[c&&(0,ye.jsx)("span",{className:"ui-dmc__glow","aria-hidden":"true","data-danger":c.danger||void 0,style:{transform:`translateY(${c.top}px)`,height:c.height}}),t.length===0&&(0,ye.jsx)("span",{className:"ui-dmc__empty",children:a}),t.map((w,f)=>{let b=w.checked!==void 0&&!w.submenu,O=b?w.type==="checkbox"?"menuitemcheckbox":"menuitemradio":"menuitem",h=p?.index===f;return(0,ye.jsxs)(Te.Fragment,{children:[w.divider&&f>0&&(0,ye.jsx)("span",{className:"ui-dmc__sep",role:"separator"}),(0,ye.jsxs)("div",{className:"ui-dmc__item",role:O,tabIndex:-1,"data-index":f,"aria-checked":b?!!w.checked:void 0,"aria-disabled":w.disabled||void 0,"aria-haspopup":w.submenu?"menu":void 0,"aria-expanded":w.submenu?h:void 0,"aria-controls":w.submenu&&h?`${u}-sub-list`:void 0,"data-danger":w.danger||void 0,"data-rich":w.description?"":void 0,"data-open":h||void 0,onPointerDown:k=>k.preventDefault(),onPointerMove:k=>{let C=k.currentTarget;if(w.disabled){document.activeElement!==l.current&&l.current?.focus({preventScroll:!0});return}document.activeElement!==C&&C.focus({preventScroll:!0}),w.submenu?h?_():M.current!==f&&z(()=>N(f,!1),90,f):p?M.current!==-1&&z(()=>m(null),220,-1):_()},onClick:k=>q(f,k.detail===0),children:[(w.logo||w.icon)&&(0,ye.jsx)("span",{className:"ui-dmc__icon","data-logo":w.logo?"":void 0,"aria-hidden":"true",children:w.logo??(0,ye.jsx)(Xc,{icon:w.icon})}),(0,ye.jsxs)("span",{className:"ui-dmc__label",children:[(0,ye.jsx)("span",{className:"ui-dmc__text",title:w.label,children:w.label}),w.description&&(0,ye.jsx)("span",{className:"ui-dmc__desc",title:w.description,children:w.description})]}),w.shortcut&&(0,ye.jsx)("kbd",{className:"ui-dmc__kbd",children:w.shortcut}),w.submenu&&(0,ye.jsx)("span",{className:"ui-dmc__more","aria-hidden":"true",children:(0,ye.jsx)(Zc,{})}),b&&(0,ye.jsx)("span",{className:"ui-dmc__check","aria-hidden":"true",children:w.checked&&(0,ye.jsx)(Jc,{})})]})]},`${f}-${w.label}`)})]}),p&&I&&(0,ye.jsx)(Uc,{id:`${u}-sub`,listId:`${u}-sub-list`,row:()=>D(p.index),items:I,focus:p.focus,label:t[p.index]?.label,onEnter:()=>_(),onBack:B,onPick:o,onClose:r})]})}function Uc({id:e,listId:t,row:a,items:i,focus:n,label:o,onEnter:r,onBack:s,onPick:u,onClose:l}){let c=(0,Te.useRef)(null);return(0,Te.useLayoutEffect)(()=>{let d=c.current;if(!d)return;vo(d);let p=()=>{let m=a()?.getBoundingClientRect();m&&_o(d,new DOMRect(m.left-4,m.top-4,m.width+8,m.height+8),"right","start",4)};return p(),window.addEventListener("resize",p),window.addEventListener("scroll",p,!0),()=>{window.removeEventListener("resize",p),window.removeEventListener("scroll",p,!0),xo(d)}},[]),(0,Te.useEffect)(()=>{n&&Sa(ja(c.current?.querySelector(".ui-dmc__list")??null)[0])},[n]),(0,ye.jsx)("div",{ref:c,id:e,className:"ui-dmc__panel","data-sub":"",popover:"manual",onPointerEnter:r,children:(0,ye.jsx)(bo,{id:t,items:i,label:o,onPick:u,onClose:l,onBack:s})})}var ja=e=>e?[...e.querySelectorAll(':scope > [role^="menuitem"]:not([aria-disabled="true"])')]:[];function Sa(e){e&&(e.focus({preventScroll:!0}),e.scrollIntoView?.({block:"nearest"}))}function Kc(e,t){if(!e)return null;let a=e.querySelectorAll("button, [href], input, [tabindex]");for(let i of a)if(!t?.contains(i))return i;return null}var Yc=e=>window.setTimeout(()=>{let t=document.activeElement;e?.isConnected&&(!t||t===document.body)&&e.focus({preventScroll:!0})});function vo(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function xo(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function _o(e,t,a,i,n){e.style.setProperty("--ui-dmc-trigger-w",`${Math.round(t.width)}px`);let r=document.documentElement.clientWidth||window.innerWidth,s=window.innerHeight;e.style.maxHeight="";let u=e.offsetWidth,l=e.offsetHeight,c={bottom:s-t.bottom-n-8,top:t.top-n-8,right:r-t.right-n-8,left:t.left-n-8},d={top:"bottom",bottom:"top",left:"right",right:"left"},p=a,m=i,L,M,v=p==="top"||p==="bottom";if(c[p]<(v?l:u)&&c[d[p]]>c[p]&&(p=d[p]),!v&&c[p]<u)p="bottom",L=t.bottom-2,M=Math.min(Math.max(8,t.left+16),r-8-u),e.style.maxHeight=`${Math.max(120,s-L-8)}px`;else if(p==="top"||p==="bottom"){let _=Math.min(l,Math.max(120,c[p]));L=p==="bottom"?t.bottom+n:t.top-n-_,M=m==="start"?t.left:t.right-u,m==="start"&&M+u>r-8&&t.right-u>=8?(m="end",M=t.right-u):m==="end"&&M<8&&t.left+u<=r-8&&(m="start",M=t.left),M=Math.min(Math.max(8,M),r-8-u),l>_&&(e.style.maxHeight=`${_}px`)}else M=p==="right"?t.right+n:t.left-n-u,L=m==="start"?t.top:t.bottom-l,L+l>s-8&&(L=Math.max(8,s-8-l)),L<8&&(L=8),l>s-16&&(e.style.maxHeight=`${s-16}px`);e.style.top=`${Math.round(L)}px`,e.style.left=`${Math.round(M)}px`,e.dataset.side=p,e.dataset.align=m}var Gc=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function Xc({icon:e}){return Gc(e)?(0,ye.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],n)=>(0,Te.createElement)(t,{...i,key:String(a??n)}))}):(0,ye.jsx)(ye.Fragment,{children:e})}function Zc(){return(0,ye.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,ye.jsx)("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function Jc(){return(0,ye.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,ye.jsx)("path",{className:"ui-dmc__tick",d:"M5 14 8.5 17.5 19 6.5",pathLength:1})})}var Qc=`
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
`;var yo=j(ue(),1),ht=j(ee(),1);function wo({title:e,text:t,action:a,icon:i=iu,bare:n,tall:o,className:r,...s}){return(0,ht.jsxs)(ht.Fragment,{children:[(0,ht.jsx)("style",{href:"ui-empty-state-clean",precedence:"default",children:nu}),(0,ht.jsxs)("div",{className:["ui-estc",r].filter(Boolean).join(" "),"data-bare":n||void 0,"data-tall":o||void 0,...s,children:[i!=null&&i!==!1&&(0,ht.jsx)("span",{className:"ui-estc__icon","aria-hidden":"true",children:(0,ht.jsx)(tu,{icon:i})}),(0,ht.jsx)("p",{className:"ui-estc__title",children:e}),t!=null&&t!==!1&&(0,ht.jsx)("p",{className:"ui-estc__text",children:t}),a!=null&&a!==!1&&(0,ht.jsx)("div",{className:"ui-estc__action",children:a})]})]})}var eu=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function tu({icon:e}){return eu(e)?(0,ht.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],n)=>(0,yo.createElement)(t,{...i,key:String(a??n),..."strokeWidth"in i?{strokeWidth:au}:null}))}):(0,ht.jsx)(ht.Fragment,{children:e})}var au=1.9,Ki={stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.5"},iu=[["path",{d:"M8 17H16",...Ki}],["path",{d:"M8 13H12",...Ki}],["path",{d:"M13 2.5V3C13 5.82843 13 7.24264 13.8787 8.12132C14.7574 9 16.1716 9 19 9H19.5M20 10.6569V14C20 17.7712 20 19.6569 18.8284 20.8284C17.6569 22 15.7712 22 12 22C8.22876 22 6.34315 22 5.17157 20.8284C4 19.6569 4 17.7712 4 14V9.45584C4 6.21082 4 4.58831 4.88607 3.48933C5.06508 3.26731 5.26731 3.06508 5.48933 2.88607C6.58831 2 8.21082 2 11.4558 2C12.1614 2 12.5141 2 12.8372 2.11401C12.9044 2.13772 12.9702 2.165 13.0345 2.19575C13.3436 2.34355 13.593 2.593 14.0919 3.09188L18.8284 7.82843C19.4065 8.40649 19.6955 8.69552 19.8478 9.06306C20 9.4306 20 9.83935 20 10.6569Z",...Ki}]],nu=`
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
`;var Xt=j(ue(),1),$t=j(ee(),1);function ko({label:e,hint:t,error:a,required:i=!1,optional:n=!1,counter:o,disabled:r=!1,htmlFor:s,className:u,children:l,...c}){let d=(0,Xt.useId)();if(typeof l!="function"&&!(0,Xt.isValidElement)(l)){let E=Xt.Children.toArray(l);E.length===1&&(0,Xt.isValidElement)(E[0])&&(l=E[0])}let p=typeof l=="function"?null:(0,Xt.isValidElement)(l)?l:null,m=p?.props??{},L=typeof m.id=="string"&&m.id||s||`${d}-control`,M=`${d}-label`,v=`${d}-message`,_=`${d}-count`,z=!!a,D=Va(a)?a:Va(t)?t:null,N=Va(o),B=[typeof m["aria-describedby"]=="string"?m["aria-describedby"]:null,D?v:null,N?_:null].filter(Boolean).join(" ")||void 0,q={id:L,"aria-describedby":B,"aria-invalid":z||void 0,"aria-required":i||void 0,labelId:M,disabled:r||void 0},g=null;if(typeof l=="function")g=l(q);else if(p){let E=typeof p.type=="string"?p.type:null,x=E!==null&&ou.includes(E),T=m["aria-label"]!=null||m["aria-labelledby"]!=null;g=(0,Xt.cloneElement)(p,{id:L,"aria-describedby":B,"aria-invalid":z||m["aria-invalid"]||void 0,"aria-required":i||m["aria-required"]||void 0,...x&&i?{required:!0}:null,...E!==null&&!x&&!T&&e!=null?{"aria-labelledby":M}:null,...r?{disabled:!0}:null})}return(0,$t.jsxs)("div",{...c,className:["ui-fldc",u].filter(Boolean).join(" "),"data-invalid":z||void 0,"data-disabled":r||void 0,children:[(0,$t.jsx)("style",{href:"ui-form-field-clean",precedence:"default",children:ru}),e!=null&&(0,$t.jsxs)("div",{className:"ui-fldc__head",children:[(0,$t.jsxs)("label",{className:"ui-fldc__label",id:M,htmlFor:L,children:[e,i&&(0,$t.jsx)("span",{className:"ui-fldc__required","aria-hidden":"true",children:"*"})]}),n&&!i&&(0,$t.jsx)("span",{className:"ui-fldc__optional",children:R("aui.optional")})]}),g,(D||N)&&(0,$t.jsxs)("div",{className:"ui-fldc__foot",children:[(0,$t.jsx)("p",{className:"ui-fldc__message",id:v,dir:"auto","aria-live":Va(a)?"polite":void 0,children:D},Va(a)?"error":"hint"),N&&(0,$t.jsx)("span",{className:"ui-fldc__count",id:_,children:o})]})]})}var ou=["input","select","textarea"],Va=e=>e!=null&&typeof e!="boolean"&&e!=="",ru=`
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
`;var No=j(ue(),1),zt=j(ee(),1);function Pt({icon:e,label:t,variant:a="ghost",size:i="md",pressed:n,title:o,className:r,type:s="button",...u}){let l=su.includes(a)?a:"ghost",c=i==="sm"?"sm":"md";return(0,zt.jsxs)(zt.Fragment,{children:[(0,zt.jsx)("style",{href:"ui-icon-button-clean",precedence:"default",children:du}),(0,zt.jsx)("button",{type:s,className:["ui-icbc",r].filter(Boolean).join(" "),"data-variant":l,"data-size":c,"aria-label":t,title:o??t,"aria-pressed":n,...u,children:(0,zt.jsx)("span",{className:"ui-icbc__icon","aria-hidden":"true",children:(0,zt.jsx)(uu,{icon:e})})})]})}var su=["ghost","secondary","primary"],cu=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function uu({icon:e}){return cu(e)?(0,zt.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],n)=>(0,No.createElement)(t,{...i,key:String(a??n),..."strokeWidth"in i?{strokeWidth:lu}:null}))}):(0,zt.jsx)(zt.Fragment,{children:e})}var lu=1.9,du=`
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
`;var Mo=j(ue(),1),It=j(ee(),1);function pu({keys:e,size:t="sm",platform:a,className:i,children:n,...o}){let r=xu(),s=a==="mac"||a==="other"?a:r,l=(e==null?[]:(typeof e=="string"?[e]:[...e]).filter(c=>typeof c=="string"&&c.trim()!=="")).map(c=>gu(c,s));return!l.length&&(n==null||n===!1||n==="")?null:(0,It.jsxs)(It.Fragment,{children:[(0,It.jsx)("style",{href:"ui-kbd-clean",precedence:"default",children:_u}),(0,It.jsx)("kbd",{className:["ui-kbdc",i].filter(Boolean).join(" "),"data-size":t==="md"?"md":"sm","data-os":s,...o,children:l.length?(0,It.jsxs)(It.Fragment,{children:[(0,It.jsx)("span",{className:"ui-kbdc__keys","aria-hidden":"true",children:l.map((c,d)=>(0,It.jsx)("span",{className:"ui-kbdc__key","data-glyph":c.glyph?"":void 0,children:c.label},d))}),(0,It.jsx)("span",{className:"ui-kbdc__sr",children:l.map(c=>c.spoken).join(" ")})]}):n})]})}var fu={mod:{mac:"\u2318",other:"Ctrl",spoken:["Command","Control"],glyph:!0},cmd:{mac:"\u2318",other:"\u2318",spoken:["Command","Command"],glyph:!0},ctrl:{mac:"\u2303",other:"Ctrl",spoken:["Control","Control"],glyph:!0},alt:{mac:"\u2325",other:"Alt",spoken:["Option","Alt"],glyph:!0},shift:{mac:"\u21E7",other:"Shift",spoken:["Shift","Shift"],glyph:!0},enter:{mac:"\u21B5",other:"Enter",spoken:["Return","Enter"],glyph:!0},esc:{mac:"Esc",other:"Esc",spoken:["Escape","Escape"]},tab:{mac:"Tab",other:"Tab",spoken:["Tab","Tab"]},space:{mac:"Space",other:"Space",spoken:["Space","Space"]},backspace:{mac:"\u232B",other:"Backspace",spoken:["Delete","Backspace"],glyph:!0},delete:{mac:"\u2326",other:"Del",spoken:["Forward delete","Delete"],glyph:!0},up:{mac:"\u2191",other:"\u2191",spoken:["Up arrow","Up arrow"],glyph:!0},down:{mac:"\u2193",other:"\u2193",spoken:["Down arrow","Down arrow"],glyph:!0},left:{mac:"\u2190",other:"\u2190",spoken:["Left arrow","Left arrow"],glyph:!0},right:{mac:"\u2192",other:"\u2192",spoken:["Right arrow","Right arrow"],glyph:!0},pageup:{mac:"PgUp",other:"PgUp",spoken:["Page up","Page up"]},pagedown:{mac:"PgDn",other:"PgDn",spoken:["Page down","Page down"]},home:{mac:"Home",other:"Home",spoken:["Home","Home"]},end:{mac:"End",other:"End",spoken:["End","End"]}},mu={command:"cmd",meta:"cmd","\u2318":"cmd",control:"ctrl",option:"alt",opt:"alt",return:"enter",escape:"esc",del:"delete",arrowup:"up",arrowdown:"down",arrowleft:"left",arrowright:"right",pgup:"pageup",pgdn:"pagedown"},hu={".":"Period",",":"Comma","/":"Slash","\\":"Backslash","?":"Question mark","[":"Left bracket","]":"Right bracket","-":"Minus","+":"Plus","=":"Equals",";":"Semicolon","'":"Quote","`":"Backtick"},gu=(e,t)=>{let a=e.trim(),i=mu[a.toLowerCase()]??a.toLowerCase(),n=fu[i];if(n){let r=t==="mac",s=Fi(r?n.mac:n.other);return{label:s,spoken:Fi(n.spoken[r?0:1]),glyph:!!n.glyph&&s.length===1}}let o=a.length===1?a.toUpperCase():a;return{label:o,spoken:hu[a]??o,glyph:!1}},bu=()=>()=>{},vu=()=>{if(typeof navigator>"u")return!1;let e=navigator;return/mac|iphone|ipad|ipod/i.test(e.userAgentData?.platform||e.platform||e.userAgent||"")},xu=()=>(0,Mo.useSyncExternalStore)(bu,vu,()=>!1)?"mac":"other",_u=`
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
`;var Zt=j(ue(),1),fe=j(ee(),1),Eo=12;function yu({notices:e,onDismiss:t,className:a}){let[i,n]=(0,Zt.useState)(e),[o,r]=(0,Zt.useState)(new Set),s=(0,Zt.useRef)(new Set),[u,l]=(0,Zt.useState)(e);e!==u&&(l(e),n(e.filter(_=>!s.current.has(_.id))));let[c,d]=(0,Zt.useState)({}),p=(0,Zt.useRef)(new Map),m=i.filter(_=>!o.has(_.id)),L=Math.min(m.length-1,2);(0,Zt.useLayoutEffect)(()=>{let _=()=>{let D={};p.current.forEach((N,B)=>D[B]=N.scrollHeight+N.offsetHeight-N.clientHeight),d(D)};_();let z=new ResizeObserver(_);return p.current.forEach(D=>z.observe(D)),()=>z.disconnect()},[i]);let M=_=>{r(z=>new Set(z).add(_.id)),t?.(_),window.setTimeout(()=>{s.current.add(_.id),n(z=>z.filter(D=>D.id!==_.id)),r(z=>{let D=new Set(z);return D.delete(_.id),D})},320)},v=m[0]?c[m[0].id]??0:0;return(0,fe.jsxs)(fe.Fragment,{children:[(0,fe.jsx)("style",{href:"ui-notification-stack-clean",precedence:"default",children:Mu}),(0,fe.jsx)("section",{className:["ui-nsc",a].filter(Boolean).join(" "),"aria-label":R("aui.notifications"),style:{height:m.length?v+L*Eo:0},children:i.map(_=>{let z=m.findIndex(E=>E.id===_.id),D=z===-1,N=Math.max(0,z);if(!D&&N>3)return null;let B=!D&&N>0,q=D||N===0?0:v-Math.min(c[_.id]??v,v)+Math.min(N,2)*Eo,g=D?1:1-Math.min(N,2)*.05;return(0,fe.jsxs)("article",{ref:E=>{E?p.current.set(_.id,E):p.current.delete(_.id)},className:"ui-nsc__card","data-depth":D?void 0:N,"data-leaving":D||void 0,"aria-labelledby":`${_.id}-title`,"aria-hidden":B||void 0,inert:B||D,style:{zIndex:D?10:10-N,transform:D?void 0:`translateY(${q}px) scale(${g})`,opacity:N>2?0:void 0,maxHeight:B&&v?v:void 0},children:[(0,fe.jsx)(wu,{kind:_.pattern??"orbit"}),(0,fe.jsxs)("div",{className:"ui-nsc__body",children:[(0,fe.jsxs)("div",{className:"ui-nsc__top",children:[_.badge?(0,fe.jsx)("span",{className:"ui-nsc__badge",dir:"auto",title:_.badge,children:_.badge}):(0,fe.jsx)("span",{}),(0,fe.jsx)("button",{type:"button",className:"ui-nsc__close","aria-label":R("aui.dismiss",{title:_.title}),onClick:E=>{E.stopPropagation(),M(_)},children:(0,fe.jsx)(ku,{})})]}),(0,fe.jsx)("h3",{id:`${_.id}-title`,className:"ui-nsc__title",dir:"auto",children:_.title}),(0,fe.jsx)("p",{className:"ui-nsc__text",dir:"auto",children:_.text}),_.action&&(_.action.href?(0,fe.jsxs)("a",{className:"ui-nsc__btn",dir:"auto",href:_.action.href,onClick:_.action.onClick,..._.action.external?{target:"_blank",rel:"noreferrer"}:{},children:[_.action.label,_.action.external&&(0,fe.jsx)(Nu,{})]}):(0,fe.jsx)("button",{type:"button",className:"ui-nsc__btn",dir:"auto",onClick:_.action.onClick,children:_.action.label}))]})]},_.id)})})]})}function wu({kind:e}){return(0,fe.jsxs)("svg",{className:"ui-nsc__pattern",viewBox:"0 0 220 160",fill:"none","aria-hidden":"true",children:[e==="orbit"&&(0,fe.jsxs)(fe.Fragment,{children:[(0,fe.jsx)("circle",{cx:"190",cy:"10",r:"46"}),(0,fe.jsx)("circle",{cx:"190",cy:"10",r:"86"}),(0,fe.jsx)("circle",{cx:"190",cy:"10",r:"128"}),(0,fe.jsx)("path",{d:"M60 160 220 0M0 58h220M150 0v160"}),(0,fe.jsx)("circle",{cx:"150",cy:"58",r:"3.5",className:"ui-nsc__dot"})]}),e==="grid"&&(0,fe.jsxs)(fe.Fragment,{children:[[30,60,90,120,150,180,210].map(t=>(0,fe.jsx)("path",{d:`M${t} 0v160`},`x${t}`)),[20,50,80,110,140].map(t=>(0,fe.jsx)("path",{d:`M0 ${t}h220`},`y${t}`)),(0,fe.jsx)("rect",{x:"150",y:"50",width:"30",height:"30",className:"ui-nsc__fill"}),(0,fe.jsx)("circle",{cx:"180",cy:"50",r:"3.5",className:"ui-nsc__dot"})]}),e==="rays"&&(0,fe.jsxs)(fe.Fragment,{children:[[0,1,2,3,4,5,6,7].map(t=>(0,fe.jsx)("path",{d:`M210 6 L${210-Math.cos(t*Math.PI/16)*230} ${6+Math.sin(t*Math.PI/16)*230}`},t)),(0,fe.jsx)("path",{d:"M120 6a90 90 0 0 0 90 90"}),(0,fe.jsx)("circle",{cx:"146",cy:"70",r:"3.5",className:"ui-nsc__dot"})]})]})}var ku=()=>(0,fe.jsx)("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round","aria-hidden":"true",children:(0,fe.jsx)("path",{d:"m4 4 8 8M12 4l-8 8"})}),Nu=()=>(0,fe.jsx)("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,fe.jsx)("path",{d:"M5 11 11 5M6 5h5v5"})}),Mu=`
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
`;var gt=j(ue(),1),Ue=j(ee(),1);function Co({value:e,defaultValue:t=null,onValueChange:a,min:i,max:n,step:o=1,largeStep:r,unit:s,prefix:u,locale:l,formatOptions:c,label:d,hint:p,error:m,optional:L=!1,size:M="md",className:v,inputClassName:_,id:z,name:D,form:N,disabled:B,readOnly:q,placeholder:g,onKeyDown:E,onBlur:x,ref:T,"aria-describedby":I,...w}){let f=(0,gt.useId)(),b=z??`${f}-input`,O=`${f}-message`,h=(0,gt.useRef)(null),[k,C]=(0,gt.useState)(t),A=e!==void 0,F=A?e:k,W=F!=null&&Number.isFinite(F)?F:null,[V,P]=(0,gt.useState)(null),$=o>0&&Number.isFinite(o)?o:1,X=r&&r>0?r:$*10,y=i??-1/0,H=n??1/0,J=(0,gt.useMemo)(()=>{try{return new Intl.NumberFormat(l,c)}catch{return new Intl.NumberFormat($e(),c)}},[l,c]),U=c?.style==="percent",Z=(0,gt.useMemo)(()=>Tu(J),[J]),Q=V??(W===null?"":J.format(W)),be=!!m||w["aria-invalid"]===!0||w["aria-invalid"]==="true",Ye=ci(m)?m:ci(p)?p:null,We=Eu.includes(M)?M:"md",ae=d==null&&!w["aria-label"]&&!w["aria-labelledby"]&&typeof g=="string"?g:void 0,ie=K=>Math.min(H,Math.max(y,K)),se=K=>{A||C(K),K!==W&&a?.(K)},De=K=>{let te=K.replace(/[\s  ]/g,"");if(te==="")return null;Z.group&&(te=te.split(Z.group).join("")),Z.decimal!=="."&&(te=te.split(Z.decimal).join("."));let re=/^[-−]|[-−]$|^\(.*\)$/.test(te);if(te=te.replace(/[^\d.]/g,""),te===""||te==="."||(te.match(/\./g)?.length??0)>1)return NaN;let de=Number(te)*(re?-1:1);return U?de/100:de},it=()=>{if(V===null)return;let K=De(V);if(P(null),K===null)return se(null);Number.isFinite(K)&&se(ie(Yi(K,$)))},Ee=(K,te=$)=>{if(B||q)return;let re=V!==null?De(V):W,de=re!==null&&Number.isFinite(re)?re:null,Le=Number.isFinite(y)?y:0,et;if(de===null)et=ie(Number.isFinite(y)?y:0);else if(te!==$)et=ie(Yi(Le+Math.round((de+K*te-Le)/$)*$,$));else{let Gt=(de-Le)/te,fa=K>0?Math.floor(Gt+1e-9)+1:Math.ceil(Gt-1e-9)-1;et=ie(Yi(Le+fa*te,te))}if(P(null),et===de){V!==null&&se(et);return}se(et),Gi(h.current,K)},Be=W!==null&&W<=y,dt=W!==null&&W>=H,xt=(0,gt.useRef)(null),_t=()=>{xt.current&&window.clearTimeout(xt.current.timer),xt.current=null},pa=(0,gt.useRef)(Ee);pa.current=Ee;let Yt=K=>{_t(),pa.current(K);let te=re=>{xt.current={dir:K,timer:window.setTimeout(()=>{pa.current(K),te(re>=400?120:Math.max(40,re*.9))},re)}};te(400)};(0,gt.useEffect)(()=>_t,[]),(0,gt.useEffect)(()=>{xt.current&&(xt.current.dir>0&&dt||xt.current.dir<0&&Be)&&_t()},[dt,Be]);let ne=typeof s=="string"?s:"",le=W===null?void 0:`${typeof u=="string"?u:""}${J.format(W)}${ne?` ${ne}`:""}`,me=K=>{let te=B||q||(K>0?dt:Be);return(0,Ue.jsx)("button",{type:"button",className:"ui-nmic__step",tabIndex:-1,"aria-label":K>0?R("aui.increase"):R("aui.decrease"),"aria-controls":b,"aria-disabled":te||void 0,disabled:B,onPointerDown:re=>{re.button===0&&(re.preventDefault(),te||Yt(K))},onPointerUp:_t,onPointerLeave:_t,onPointerCancel:_t,onContextMenu:re=>re.preventDefault(),onClick:re=>{re.detail===0&&!te&&Ee(K)},children:K>0?(0,Ue.jsx)(Lu,{}):(0,Ue.jsx)(Su,{})})};return(0,Ue.jsxs)("div",{className:["ui-nmic",v].filter(Boolean).join(" "),"data-size":We,"data-invalid":be||void 0,"data-disabled":B||void 0,"data-readonly":q||void 0,children:[(0,Ue.jsx)("style",{href:"ui-number-input-clean",precedence:"default",children:Au}),d!=null&&(0,Ue.jsxs)("div",{className:"ui-nmic__head",children:[(0,Ue.jsx)("label",{className:"ui-nmic__label",htmlFor:b,children:d}),L&&(0,Ue.jsx)("span",{className:"ui-nmic__optional",children:R("aui.optional")})]}),(0,Ue.jsxs)("div",{className:"ui-nmic__box",onPointerDown:K=>{K.target===h.current||K.target.closest("button")||(K.preventDefault(),h.current?.focus())},children:[u!=null&&(0,Ue.jsx)("span",{className:"ui-nmic__affix","data-side":"start",children:u}),(0,Ue.jsx)("input",{...w,ref:K=>{h.current=K,typeof T=="function"?T(K):T&&(T.current=K)},id:b,className:["ui-nmic__input",_].filter(Boolean).join(" "),type:"text",inputMode:y<0?"text":!Number.isInteger($)||Z.decimals||U?"decimal":"numeric",role:"spinbutton",autoComplete:"off",autoCorrect:"off",spellCheck:!1,value:Q,placeholder:g,disabled:B,readOnly:q,form:N,"aria-label":w["aria-label"]??ae,"aria-valuenow":W??void 0,"aria-valuemin":Number.isFinite(y)?y:void 0,"aria-valuemax":Number.isFinite(H)?H:void 0,"aria-valuetext":le,"aria-invalid":be||void 0,"aria-describedby":[I,Ye?O:null].filter(Boolean).join(" ")||void 0,style:{width:`calc(${Math.max(2,(Q||g||"").length)}ch + 2px)`,...w.style},onChange:K=>P(K.target.value.replace(Cu,"")),onBlur:K=>{it(),x?.(K)},onKeyDown:K=>{if(E?.(K),K.defaultPrevented||K.nativeEvent.isComposing)return;let te={ArrowUp:()=>Ee(1),ArrowDown:()=>Ee(-1),PageUp:()=>Ee(1,X),PageDown:()=>Ee(-1,X),Enter:()=>it(),Escape:()=>P(null)};Number.isFinite(y)&&(te.Home=()=>(P(null),se(y),Gi(h.current,-1))),Number.isFinite(H)&&(te.End=()=>(P(null),se(H),Gi(h.current,1)));let re=te[K.key];!re||q||K.key==="Escape"&&V===null||(K.key!=="Enter"&&K.preventDefault(),re())}}),s!=null&&(0,Ue.jsx)("span",{className:"ui-nmic__affix","data-side":"end",children:s}),(0,Ue.jsxs)("span",{className:"ui-nmic__steps",children:[me(-1),me(1)]})]}),D&&(0,Ue.jsx)("input",{type:"hidden",name:D,form:N,value:W??"",disabled:B}),Ye&&(0,Ue.jsx)("p",{className:"ui-nmic__message",id:O,dir:"auto","aria-live":ci(m)?"polite":void 0,children:Ye},ci(m)?"error":"hint")]})}var Eu=["sm","md","lg"],Cu=/[^\d.,'’\s  \-−%]/g,ci=e=>e!=null&&typeof e!="boolean"&&e!=="";function Tu(e){let t=e.formatToParts(-12345.6789);return{group:t.find(a=>a.type==="group")?.value??"",decimal:t.find(a=>a.type==="decimal")?.value??".",decimals:(e.resolvedOptions().minimumFractionDigits??0)>0}}function Yi(e,t){let a=Math.max(10,(String(t).split(".")[1]??"").length);return Number(e.toFixed(Math.min(a,15)))}function Gi(e,t){!e||typeof e.animate!="function"||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||e.animate([{transform:`translateY(${t*5}px)`,opacity:.35,filter:"blur(1.5px)"},{transform:"none",opacity:1,filter:"none"}],{duration:220,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}function Su(){return(0,Ue.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:(0,Ue.jsx)("path",{d:"M20 12H4"})})}function Lu(){return(0,Ue.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:(0,Ue.jsx)("path",{d:"M12 4v16M20 12H4"})})}var Au=`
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
`;var ke=j(ue(),1),Ae=j(ee(),1),Xi=e=>String(e).padStart(2,"0"),Ru=e=>e>=86400?`${Math.floor(e/86400)}d ${Math.floor(e%86400/3600)}h`:e>=3600?`${Math.floor(e/3600)}:${Xi(Math.floor(e%3600/60))}:${Xi(e%60)}`:`${Math.floor(e/60)}:${Xi(e%60)}`,zu=24,Pu=e=>e.normalize("NFKC").replace(/[\u0660-\u0669]/g,t=>String(t.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,t=>String(t.charCodeAt(0)-1776)),Iu=()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,To={check:"M5.5 12.5l4 4L18.5 8",alert:"M12 8v4.5M12 16h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z"};function Du({length:e=6,separator:t=!1,numeric:a=!0,value:i,defaultValue:n="",onChange:o,onComplete:r,status:s="idle",errorMessage:u=R("aui.otp.error"),clearOnError:l=!0,successLabel:c=R("aui.otp.verified"),onResend:d,resendIn:p=30,align:m="start",disabled:L=!1,autoFocus:M=!1,label:v=R("aui.otp.label"),className:_}){let z=Number.isFinite(e)?Math.min(zu,Math.max(1,Math.floor(e))):6,D=Number.isFinite(p)&&p>0?Math.floor(p):0,N=K=>{let te="";for(let re of Pu(String(K??""))){let de=a?/[0-9]/.test(re)?re:"":/[a-z0-9]/i.test(re)?re.toUpperCase():"";de&&te.length<z&&(te+=de)}return te},[B,q]=(0,ke.useState)(()=>N(n)),g=N(i??B),[E,x]=(0,ke.useState)(Math.min(g.length,z-1)),[T,I]=(0,ke.useState)(!1),[w,f]=(0,ke.useState)(!1),[b,O]=(0,ke.useState)(!1),[h,k]=(0,ke.useState)(!1),[C,A]=(0,ke.useState)(D),[F,W]=(0,ke.useState)(""),V=(0,ke.useRef)(null),P=(0,ke.useRef)(null),$=(0,ke.useRef)(null),X=(0,ke.useRef)(null),y=(0,ke.useRef)(null),H=(0,ke.useRef)([]),J=(0,ke.useRef)([]),U=(0,ke.useId)(),Z=(0,ke.useRef)(g),Q=(0,ke.useRef)([]),be=(0,ke.useRef)([]),Ye=(0,ke.useRef)(0),We=(0,ke.useRef)(null);if(Z.current!==g){let K=Z.current,te=[...g].map((Le,et)=>Le!==K[et]),re=te.indexOf(!0),de=te.filter(Boolean).length>1;te.forEach((Le,et)=>{Le&&(Q.current[et]=++Ye.current,be.current[et]=de?(et-re)*45:0)}),Z.current=g,We.current!==g&&x(Math.min(g.length,z-1)),We.current=null}let ae=Math.min(E,g.length,z-1),ie=t===!0?Math.floor(z/2):typeof t=="number"?t:0,se=s==="verifying"||s==="success",De=se||h||L,it=s==="error"&&w,Ee=!se&&!L&&(T||g.length>0&&g.length<z),Be=(K,te,re=!0)=>{We.current=K,i===void 0&&q(K),K!==g&&o?.(K),x(Math.max(0,Math.min(te,K.length,z-1))),re&&(w&&K.length&&f(!1),K.length===z&&K!==g&&r?.(K))},dt=K=>{if(De)return;let te=K.value,re=K.selectionStart??te.length,de=N(te),Le=N(te.slice(0,re)).length;if(de===g){K.value=g,Yt();return}Be(de,Le)},xt=K=>{if(K.preventDefault(),De)return;let te=N(K.clipboardData.getData("text"));if(!te)return;if(te.length>=z)return Be(te.slice(0,z),z-1);let re=(g.slice(0,ae)+te+g.slice(ae+te.length)).slice(0,z);Be(re,ae+te.length)},_t=K=>{let te=Math.min(g.length,z-1),re={ArrowLeft:ae-1,ArrowRight:ae+1,Home:0,End:te,ArrowUp:0,ArrowDown:te};K.key in re&&!K.shiftKey&&!K.metaKey&&(K.preventDefault(),x(Math.max(0,Math.min(re[K.key],te))))},pa=K=>{let te=H.current.findIndex(re=>re&&K<re.getBoundingClientRect().right+4);te<0&&(te=z-1),x(Math.min(te,g.length,z-1)),requestAnimationFrame(Yt)},Yt=()=>{let K=V.current;if(!K||document.activeElement!==K)return;let te=Math.min(E,g.length,z-1);te<g.length?K.setSelectionRange(te,te+1):K.setSelectionRange(te,te)};(0,ke.useLayoutEffect)(Yt),(0,ke.useEffect)(()=>{M&&V.current?.focus({preventScroll:!0})},[M]),(0,ke.useLayoutEffect)(()=>{let K=$.current,te=H.current[ae];if(K&&te){let Le=!K.dataset.ready;Le&&(K.style.transition="none"),K.style.width=`${te.offsetWidth}px`,K.style.height=`${te.offsetHeight}px`,K.style.transform=`translate(${te.offsetLeft}px, ${te.offsetTop}px)`,Le&&(K.dataset.ready="1",K.offsetWidth,K.style.transition="")}let re=X.current,de=P.current;if(re&&de&&y.current){let Le=s==="success"?y.current.offsetWidth:de.offsetWidth;re.style.width=`${Le}px`;let et=de.parentElement?.parentElement,Gt=0;if(et&&Le>de.offsetWidth){let fa=et.getBoundingClientRect(),wa=de.getBoundingClientRect(),ka=wa.left+wa.width/2-Le/2;Gt=Math.min(Math.max(ka,fa.left),fa.right-Le)-ka}re.style.marginLeft=Gt?`${Gt}px`:""}}),(0,ke.useEffect)(()=>{let K=P.current;if(!K)return;let te=new ResizeObserver(()=>{let re=$.current,de=H.current[ae];re&&de&&(re.style.width=`${de.offsetWidth}px`,re.style.height=`${de.offsetHeight}px`,re.style.transform=`translate(${de.offsetLeft}px, ${de.offsetTop}px)`),X.current&&s!=="success"&&(X.current.style.width=`${K.offsetWidth}px`)});return te.observe(K),()=>te.disconnect()},[ae,s]);let ne=(0,ke.useRef)(s);(0,ke.useEffect)(()=>{let K=ne.current;if(ne.current=s,s!==K){if(s==="verifying"&&W(R("aui.otp.verifying")),s==="success"&&W(c),s!=="error"){f(!1);return}f(!0),W(typeof u=="string"?u:R("aui.otp.errorShort")),Iu()||P.current?.animate([{transform:"none"},{transform:"translateX(-6px)"},{transform:"translateX(5px)"},{transform:"translateX(-3px)"},{transform:"translateX(2px)"},{transform:"none"}],{duration:420,easing:"ease-out"}),l&&(k(!0),J.current.push(window.setTimeout(()=>O(!0),700),window.setTimeout(()=>{O(!1),k(!1),Be("",0,!1)},980)))}},[s]),(0,ke.useEffect)(()=>()=>J.current.forEach(clearTimeout),[]),(0,ke.useEffect)(()=>{if(C<=0){d&&D>0&&W(R("aui.otp.canResend"));return}let K=window.setTimeout(()=>A(te=>te-1),1e3);return()=>clearTimeout(K)},[C]);let le=()=>{d?.(),A(D),W(R("aui.otp.newCode"))},me=[];for(let K=0;K<z;K++){ie>0&&ie<z&&K===ie&&me.push((0,Ae.jsx)("span",{className:"ui-otpc__sep"},"sep"));let te=g[K];me.push((0,Ae.jsx)("span",{ref:re=>{H.current[K]=re},className:"ui-otpc__box","data-filled":te?"":void 0,style:{"--i":K},children:te&&(0,Ae.jsx)("span",{className:"ui-otpc__char",style:{animationDelay:`${be.current[K]??0}ms`},children:te},Q.current[K])},K))}return(0,Ae.jsxs)("div",{className:["ui-otpc",_].filter(Boolean).join(" "),"data-status":s,"data-error":it||void 0,"data-align":m,"data-disabled":L||void 0,children:[(0,Ae.jsx)("style",{href:"ui-otp-input-clean",precedence:"default",children:Bu}),(0,Ae.jsx)("div",{className:"ui-otpc__field",children:(0,Ae.jsxs)("div",{ref:P,className:"ui-otpc__slots",dir:"ltr","data-clearing":b||void 0,style:{"--n":z,"--sep-w":ie>0&&ie<z?"calc(var(--ui-otpc-gap) + 8px)":"0px"},children:[me,(0,Ae.jsx)("span",{ref:$,className:"ui-otpc__ring","data-show":Ee||void 0,"aria-hidden":"true",children:(0,Ae.jsx)("span",{className:"ui-otpc__caret","data-show":T&&!g[ae]&&!De||void 0})}),(0,Ae.jsx)("span",{ref:X,className:"ui-otpc__pill","aria-hidden":"true",children:(0,Ae.jsxs)("span",{ref:y,className:"ui-otpc__pill-inner",children:[(0,Ae.jsx)("svg",{viewBox:"0 0 24 24",className:"ui-otpc__check","aria-hidden":"true",children:(0,Ae.jsx)("path",{d:To.check,pathLength:1})}),(0,Ae.jsx)("span",{className:"ui-otpc__pill-text",title:c,children:c})]})}),(0,Ae.jsx)("input",{ref:V,className:"ui-otpc__input",type:"text",value:g,inputMode:a?"numeric":"text",pattern:a?"[0-9]*":void 0,autoComplete:"one-time-code",autoCapitalize:a?"off":"characters",autoCorrect:"off",spellCheck:!1,enterKeyHint:"done","aria-label":`${v}, ${R(a?"aui.otp.digits":"aui.otp.characters",{count:z})}`,"aria-invalid":it||void 0,"aria-describedby":it?`${U}-msg`:void 0,disabled:L,readOnly:se||h,onChange:K=>dt(K.currentTarget),onPaste:xt,onKeyDown:_t,onFocus:()=>{I(!0),requestAnimationFrame(Yt)},onBlur:()=>I(!1),onPointerUp:K=>pa(K.clientX),onSelect:K=>{let te=K.currentTarget,re=ae<g.length?[ae,ae+1]:[ae,ae];(te.selectionStart!==re[0]||te.selectionEnd!==re[1])&&Yt()}})]})}),(0,Ae.jsx)("div",{className:"ui-otpc__msg","data-show":it||void 0,children:(0,Ae.jsx)("div",{className:"ui-otpc__msg-inner",children:(0,Ae.jsxs)("p",{id:`${U}-msg`,className:"ui-otpc__msg-text",children:[(0,Ae.jsx)("svg",{viewBox:"0 0 24 24",className:"ui-otpc__alert","aria-hidden":"true",children:(0,Ae.jsx)("path",{d:To.alert})}),(0,Ae.jsx)("span",{children:u})]})})}),d&&(0,Ae.jsxs)("div",{className:"ui-otpc__resend","data-hidden":s==="success"||void 0,children:[(0,Ae.jsx)("span",{className:"ui-otpc__resend-q",children:R("aui.otp.didntGet")})," ",C>0?(0,Ae.jsxs)("span",{className:"ui-otpc__swap ui-otpc__wait",children:[R("aui.otp.resendIn"),"\xA0",(0,Ae.jsx)("span",{className:"ui-otpc__time",children:Ru(C)})]},"wait"):(0,Ae.jsx)("button",{type:"button",className:"ui-otpc__swap ui-otpc__resend-btn",onClick:le,disabled:L||se,children:R("aui.otp.resend")},"go")]}),(0,Ae.jsx)("span",{className:"ui-otpc__live","aria-live":"polite",children:F})]})}var Bu=`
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
`;var jt=j(ue(),1),ha=j(ee(),1);function Zi({open:e,onClose:t,children:a,side:i="bottom",align:n="start",offset:o=10,anchor:r,title:s,description:u,width:l,focusOnOpen:c=!0,unstyled:d,className:p,style:m,role:L="dialog",ref:M,...v}){let _=(0,jt.useId)(),z=`${_}-title`,D=`${_}-desc`,N=(0,jt.useRef)(null),B=(0,jt.useRef)(t);B.current=t;let q=(0,jt.useRef)(!e);e||(q.current=!0);let g=()=>r?.current??N.current?.parentElement??null,E=T=>!!T&&(!!N.current?.contains(T)||!!g()?.contains(T));if((0,jt.useLayoutEffect)(()=>{let T=N.current;if(!e||!T)return;Ou(T);let I=()=>{let f=g();f&&Wu(T,f.getBoundingClientRect(),i,n,o)};I(),window.addEventListener("resize",I),window.addEventListener("scroll",I,!0);let w=typeof ResizeObserver>"u"?null:new ResizeObserver(I);return w?.observe(T),()=>{window.removeEventListener("resize",I),window.removeEventListener("scroll",I,!0),w?.disconnect(),qu(T)}},[e,i,n,o]),(0,jt.useEffect)(()=>{let T=N.current;if(!e||!T)return;c&&q.current&&!T.contains(document.activeElement)&&(Hu(T)??T).focus({preventScroll:!0});let I=So(g(),T),w=T.contains(document.activeElement),f=()=>w=!0,b=O=>w=!!O.relatedTarget&&T.contains(O.relatedTarget);return T.addEventListener("focusin",f),T.addEventListener("focusout",b),()=>{T.removeEventListener("focusin",f),T.removeEventListener("focusout",b),w&&Fu(I)}},[e]),(0,jt.useEffect)(()=>{if(!e)return;let T=f=>{E(f.target)||B.current()},I=f=>{if(f.key!=="Escape"||f.defaultPrevented)return;let b=f.target?.closest?.("[popover]");if(b&&b!==N.current&&N.current?.contains(b))return;f.preventDefault(),f.stopPropagation();let O=E(document.activeElement),h=So(g(),N.current);B.current(),O&&h?.focus({preventScroll:!0})},w=f=>{let b=f.relatedTarget;E(f.target)&&b&&!E(b)&&B.current()};return document.addEventListener("pointerdown",T,!0),window.addEventListener("keydown",I,!0),document.addEventListener("focusout",w),()=>{document.removeEventListener("pointerdown",T,!0),window.removeEventListener("keydown",I,!0),document.removeEventListener("focusout",w)}},[e]),!e)return null;let x=La(s)||La(u);return(0,ha.jsxs)("div",{...v,ref:T=>{N.current=T,typeof M=="function"?M(T):M&&(M.current=T)},className:["ui-popc",p].filter(Boolean).join(" "),"data-unstyled":d||void 0,role:L,"aria-labelledby":La(s)?z:v["aria-labelledby"],"aria-describedby":La(u)?D:v["aria-describedby"],tabIndex:-1,popover:"manual","data-side":i,"data-align":n,style:l!=null?{...m,width:l,maxWidth:"calc(100vw - 16px)"}:m,children:[(0,ha.jsx)("style",{href:"ui-popover-clean",precedence:"default",children:$u}),x&&(0,ha.jsxs)("div",{className:"ui-popc__head",children:[La(s)&&(0,ha.jsx)("p",{className:"ui-popc__title",id:z,children:s}),La(u)&&(0,ha.jsx)("p",{className:"ui-popc__desc",id:D,children:u})]}),a]})}var La=e=>e!=null&&typeof e!="boolean"&&e!=="",Hu=e=>[...e.querySelectorAll("input, textarea, select, button, [href], [tabindex]")].find(t=>t.tabIndex>=0&&!t.disabled&&t.getClientRects().length>0);function So(e,t){if(!e)return null;if(e.matches("button, [href], input, [tabindex]"))return e;for(let a of e.querySelectorAll("button, [href], input, [tabindex]"))if(!t?.contains(a))return a;return null}var Fu=e=>window.setTimeout(()=>{let t=document.activeElement;e?.isConnected&&(!t||t===document.body)&&e.focus({preventScroll:!0})});function Ou(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function qu(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function Wu(e,t,a,i,n){let r=document.documentElement.clientWidth||window.innerWidth,s=window.innerHeight;e.style.maxHeight="";let u=e.offsetWidth,l=e.offsetHeight,c={bottom:s-t.bottom-n-8,top:t.top-n-8,right:r-t.right-n-8,left:t.left-n-8},d={top:"bottom",bottom:"top",left:"right",right:"left"},p=a,m=i;c[p]<(p==="top"||p==="bottom"?l:u)&&c[d[p]]>c[p]&&(p=d[p]),(p==="left"||p==="right")&&c[p]<u&&(p=c.bottom>=c.top?"bottom":"top");let L,M;if(p==="top"||p==="bottom"){let v=Math.min(l,Math.max(120,c[p]));L=p==="bottom"?t.bottom+n:t.top-n-v,M=m==="start"?t.left:m==="end"?t.right-u:t.left+t.width/2-u/2,m==="start"&&M+u>r-8&&t.right-u>=8?(m="end",M=t.right-u):m==="end"&&M<8&&t.left+u<=r-8&&(m="start",M=t.left),M=Math.min(Math.max(8,M),r-8-u),l>v&&(e.style.maxHeight=`${v}px`)}else M=p==="right"?t.right+n:t.left-n-u,L=m==="start"?t.top:m==="end"?t.bottom-l:t.top+t.height/2-l/2,m==="start"&&L+l>s-8&&t.bottom-l>=8?(m="end",L=t.bottom-l):m==="end"&&L<8&&t.top+l<=s-8&&(m="start",L=t.top),L=Math.min(Math.max(8,L),Math.max(8,s-8-l)),l>s-16&&(e.style.maxHeight=`${s-16}px`);e.style.top=`${Math.round(L)}px`,e.style.left=`${Math.round(M)}px`,e.dataset.side=p,e.dataset.align=m}var $u=`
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
`;var ca=j(ue(),1),Xe=j(ee(),1);function Lo({title:e=R("aui.gettingStarted"),steps:t,autoPlay:a=!1,interval:i=2200,onChange:n,className:o}){let[r,s]=(0,ca.useState)(()=>new Set(t.filter(v=>v.done).map(v=>v.id))),[u,l]=(0,ca.useState)(a),c=(0,ca.useRef)(new Set(t.map(v=>v.id))),d=t.map(v=>v.id).join("|");(0,ca.useEffect)(()=>{let v=t.filter(_=>!c.current.has(_.id));v.forEach(_=>c.current.add(_.id)),v.some(_=>_.done)&&s(_=>new Set([..._,...v.filter(z=>z.done).map(z=>z.id)]))},[d]);let p=t.length,m=t.filter(v=>r.has(v.id)).length,L=p?m/p:0,M=v=>{let _=new Set(r);_.has(v)?_.delete(v):_.add(v),s(_),n?.(t.map(z=>({...z,done:_.has(z.id)})))};return(0,ca.useEffect)(()=>{if(!u)return;let v=t.find(z=>!r.has(z.id)),_=window.setTimeout(()=>{v?M(v.id):s(new Set(t.filter(z=>z.done).map(z=>z.id)))},v?i:i*2);return()=>clearTimeout(_)},[u,r]),(0,Xe.jsxs)("div",{className:["ui-progressc",o].filter(Boolean).join(" "),"data-complete":m===p||void 0,onPointerDown:()=>l(!1),onKeyDown:()=>l(!1),children:[(0,Xe.jsx)("style",{href:"ui-progress-tracker-clean",precedence:"default",children:ju}),(0,Xe.jsxs)("div",{className:"ui-progressc__head",children:[(0,Xe.jsx)("h3",{className:"ui-progressc__title",dir:"auto",title:e,children:e}),(0,Xe.jsxs)("span",{className:"ui-progressc__count","aria-hidden":"true",children:[(0,Xe.jsx)("span",{className:"ui-progressc__digit",children:ui.format(m)},m),"/",ui.format(p)]})]}),(0,Xe.jsx)("div",{className:"ui-progressc__bar",role:"progressbar","aria-label":e,"aria-valuemin":0,"aria-valuemax":p,"aria-valuenow":m,"aria-valuetext":R("aui.progressDone",{count:ui.format(m),total:ui.format(p)}),children:(0,Xe.jsx)("span",{className:"ui-progressc__fill",style:{transform:`scaleX(${L})`},children:(0,Xe.jsx)("span",{className:"ui-progressc__shine"},m)})}),(0,Xe.jsx)("ul",{className:"ui-progressc__list",children:t.map((v,_)=>{let z=r.has(v.id);return(0,Xe.jsx)("li",{style:{animationDelay:`${180+Math.min(_,12)*90}ms`},children:(0,Xe.jsxs)("button",{type:"button",role:"checkbox","aria-checked":z,className:"ui-progressc__step",onClick:()=>M(v.id),children:[(0,Xe.jsx)("span",{className:"ui-progressc__check","aria-hidden":"true",children:(0,Xe.jsx)("svg",{viewBox:"0 0 24 24",children:(0,Xe.jsx)("path",{d:"M6.5 12.5l3.5 3.5 7.5-8",pathLength:1})})}),(0,Xe.jsx)("span",{className:"ui-progressc__label",title:v.label||void 0,children:(0,Xe.jsx)("span",{dir:"auto",children:v.label||"\xA0"})}),v.icon&&(0,Xe.jsx)("span",{className:"ui-progressc__icon","aria-hidden":"true",children:v.icon})]})},v.id)})})]})}var ui=new Intl.NumberFormat("en"),ju=`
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
`;var ut=j(ue(),1),ua=j(ee(),1);function Vu({orientation:e="vertical",type:t="hover",fade:a=!1,maxHeight:i,viewportRef:n,onScroll:o,className:r,style:s,children:u,"aria-label":l,"aria-labelledby":c,ref:d,...p}){let m=(0,ut.useRef)(null),L=(0,ut.useRef)(null),M=(0,ut.useRef)(null),v=(0,ut.useRef)({y:null,x:null}),_=(0,ut.useRef)(0),z=(0,ut.useRef)(null),[D,N]=(0,ut.useState)(!1),B=e!=="horizontal",q=e!=="vertical",g=(0,ut.useCallback)(()=>{let h=L.current,k=m.current;if(!h||!k)return;let C=getComputedStyle(k),A=C.direction==="rtl",F=parseFloat(C.getPropertyValue("--ui-sac-fade"))||24,W={y:B&&h.scrollHeight-h.clientHeight>1,x:q&&h.scrollWidth-h.clientWidth>1};for(let V of["y","x"]){k.toggleAttribute(`data-scroll-${V}`,W[V]);let P=v.current[V],$=P?.parentElement;if(!W[V]||!P||!$)continue;let X=V==="y"?h.clientHeight:h.clientWidth,y=V==="y"?h.scrollHeight:h.scrollWidth,H=Math.abs(V==="y"?h.scrollTop:h.scrollLeft),J=V==="y"?$.clientHeight:$.clientWidth,U=Math.max(Math.min(24,J),Math.round(J*X/y)),Z=y-X>0?(J-U)*Math.min(H,y-X)/(y-X):0;V==="y"?(P.style.height=`${U}px`,P.style.transform=`translate3d(0, ${Z}px, 0)`):(P.style.width=`${U}px`,P.style.transform=`translate3d(${A?-Z:Z}px, 0, 0)`);let Q=y-X-H;k.style.setProperty(`--ui-sac-${V}-start`,`${Math.min(H,F)}px`),k.style.setProperty(`--ui-sac-${V}-end`,`${Math.min(Math.max(Q,0),F)}px`)}W.y||(k.style.setProperty("--ui-sac-y-start","0px"),k.style.setProperty("--ui-sac-y-end","0px")),W.x||(k.style.setProperty("--ui-sac-x-start","0px"),k.style.setProperty("--ui-sac-x-end","0px")),N(W.x||W.y)},[q,B]);(0,ut.useLayoutEffect)(()=>{if(g(),typeof ResizeObserver>"u")return;let h=new ResizeObserver(()=>g());return L.current&&h.observe(L.current),M.current&&h.observe(M.current),()=>h.disconnect()},[g]),(0,ut.useEffect)(()=>()=>window.clearTimeout(_.current),[]);let E=h=>{g();let k=m.current;k&&(k.setAttribute("data-scrolling",""),window.clearTimeout(_.current),_.current=window.setTimeout(()=>k.removeAttribute("data-scrolling"),800)),o?.(h)},x=h=>k=>{let C=L.current,A=v.current[h],F=A?.parentElement;if(k.button!==0||!C||!A||!F)return;k.preventDefault(),k.stopPropagation();let W=F.getBoundingClientRect(),V=h==="y"?W.height/(F.offsetHeight||1):W.width/(F.offsetWidth||1),P=h==="y"?F.clientHeight:F.clientWidth,$=h==="y"?A.offsetHeight:A.offsetWidth,X=h==="y"?C.scrollHeight-C.clientHeight:C.scrollWidth-C.clientWidth;z.current={axis:h,from:h==="y"?k.clientY:k.clientX,start:h==="y"?C.scrollTop:C.scrollLeft,per:X/Math.max(1,P-$)/(V||1)},A.setPointerCapture(k.pointerId),m.current?.setAttribute("data-dragging","")},T=h=>{let k=z.current,C=L.current;if(!k||!C)return;let A=((k.axis==="y"?h.clientY:h.clientX)-k.from)*k.per;k.axis==="y"?C.scrollTop=k.start+A:C.scrollLeft=k.start+A},I=()=>{z.current=null,m.current?.removeAttribute("data-dragging")},w=h=>k=>{let C=L.current,A=v.current[h];if(k.button!==0||!C||!A||k.target===A)return;k.preventDefault();let F=A.getBoundingClientRect(),W=h==="y"?k.clientY<F.top:getComputedStyle(C).direction==="rtl"?k.clientX>F.right:k.clientX<F.left,V=(h==="y"?C.clientHeight:C.clientWidth)*.9*(W?-1:1),P=h==="x"&&getComputedStyle(C).direction==="rtl"?-1:1,$=!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;C.scrollBy({[h==="y"?"top":"left"]:V*P,behavior:$?"smooth":"auto"})},f=(0,ut.useCallback)(h=>{L.current=h,Ao(n,h)},[n]),b=(0,ut.useCallback)(h=>{m.current=h,Ao(d,h)},[d]),O=h=>(0,ua.jsx)("div",{className:"ui-sac__bar","data-axis":h,"aria-hidden":"true",onPointerDown:w(h),children:(0,ua.jsx)("div",{className:"ui-sac__thumb",ref:k=>{v.current[h]=k},onPointerDown:x(h),onPointerMove:T,onPointerUp:I,onPointerCancel:I,onLostPointerCapture:I})});return(0,ua.jsxs)("div",{ref:b,className:["ui-sac",r].filter(Boolean).join(" "),"data-orientation":e,"data-type":t,"data-fade":a?"":void 0,style:i!=null?{maxHeight:i,...s}:s,...p,children:[(0,ua.jsx)("style",{href:"ui-scroll-area-clean",precedence:"default",children:Uu}),(0,ua.jsx)("div",{ref:f,className:"ui-sac__viewport",tabIndex:D?0:void 0,role:l||c?"region":void 0,"aria-label":l,"aria-labelledby":c,onScroll:E,children:(0,ua.jsx)("div",{ref:M,className:"ui-sac__content",children:u})}),B&&O("y"),q&&O("x")]})}function Ao(e,t){typeof e=="function"?e(t):e&&(e.current=t)}var Uu=`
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
`;var at=j(ue(),1),Ct=j(ee(),1);function Ji({options:e,value:t,defaultValue:a,onChange:i,size:n="md",variant:o="buttons",fullWidth:r=!1,kind:s="radio",disabled:u=!1,"aria-label":l,"aria-labelledby":c,className:d}){let p=(0,at.useMemo)(()=>{let y=new Set;return(Array.isArray(e)?e:[]).filter(H=>!H||H.value==null||y.has(String(H.value))?!1:(y.add(String(H.value)),!0))},[e]),m=n==="sm"||n==="lg"?n:"md",L=o==="tray"||o==="underline"?o:"buttons",[M,v]=(0,at.useState)(()=>a??p.find(y=>!y.disabled)?.value),_=t!==void 0?t:M,z=(0,at.useRef)(null),D=(0,at.useRef)(null),N=(0,at.useRef)(null),B=(0,at.useRef)(null),q=(0,at.useRef)(_);q.current=_;let g=(0,at.useRef)(!1),E=(0,at.useRef)(0),x=(0,at.useRef)(void 0),T=(0,at.useRef)(null),I=()=>Array.from(N.current?.querySelectorAll(":scope > .ui-segc__opt")??[]),w=p.findIndex(y=>y.value===_),f=w>=0?w:p.findIndex(y=>!y.disabled),b=y=>{let H=p.find(J=>J.value===y);!H||H.disabled||u||y===q.current||(q.current=y,t===void 0&&v(y),i?.(y))},O=()=>{let y=I();if(!y.length||!N.current)return;let H=getComputedStyle(y[0]),J=parseFloat(H.paddingLeft)+parseFloat(H.paddingRight),U=y.map(Z=>Z.firstElementChild.offsetWidth+J);r?(N.current.style.setProperty("--ui-segc-min",`${Math.max(...U)}px`),y.forEach(Z=>Z.style.width="")):y.forEach((Z,Q)=>Z.style.width=`${U[Q]}px`)},h=y=>{let H=N.current,J=B.current;if(!H||!J)return;let U=H.querySelector(":scope > .ui-segc__opt[data-active]");if(!U||!U.offsetWidth){J.style.opacity="0";return}let Z=U.offsetLeft,Q=U.offsetWidth;if(L==="underline"){let We=U.firstElementChild;Z+=We.offsetLeft,Q=We.offsetWidth}let be=!J.dataset.ready||!y&&!g.current,Ye=parseFloat(J.style.left)||0;!be&&Z!==Ye&&(J.dataset.dir=Z>Ye?"right":"left"),be&&(J.style.transition="none"),J.style.opacity="1",J.style.left=`${Z}px`,J.style.right=`${H.clientWidth-Z-Q}px`,be&&(J.dataset.ready="1",J.offsetWidth,J.style.transition="")},k=()=>{let y=D.current;if(!y)return;let H=y.scrollWidth-y.clientWidth;z.current?.toggleAttribute("data-overflow",H>1),y.style.setProperty("--ui-segc-fade-l",y.scrollLeft>1?"24px":"0px"),y.style.setProperty("--ui-segc-fade-r",y.scrollLeft<H-1?"24px":"0px")},C=y=>{let H=D.current,J=N.current,U=J?.querySelector(":scope > .ui-segc__opt[data-active]");if(!H||!J||!U||H.scrollWidth<=H.clientWidth+1)return;let Z=J.offsetLeft+U.offsetLeft-(H.clientWidth-U.offsetWidth)/2;H.scrollTo({left:Math.max(0,Z),behavior:y?"smooth":"auto"})};(0,at.useLayoutEffect)(()=>{let y=N.current,H=D.current;if(!y||!H)return;let J=()=>{O(),h(!1),k()};J();let U=requestAnimationFrame(()=>z.current?.setAttribute("data-ready","")),Z=0,Q=new ResizeObserver(()=>{cancelAnimationFrame(Z),Z=requestAnimationFrame(J)});return Q.observe(H),Q.observe(y),y.querySelectorAll(".ui-segc__opt, .ui-segc__content").forEach(be=>Q.observe(be)),()=>{Q.disconnect(),cancelAnimationFrame(Z),cancelAnimationFrame(U)}},[p.length,r,L,m]),(0,at.useLayoutEffect)(()=>{if(x.current===_)return;let y=x.current===void 0;x.current=_,y||(g.current=!0,clearTimeout(E.current),E.current=window.setTimeout(()=>g.current=!1,240)),h(!y),C(!y);let H=N.current;!y&&H&&H.contains(document.activeElement)&&I()[w]?.focus({preventScroll:!0})},[_]),(0,at.useEffect)(()=>()=>clearTimeout(E.current),[]);let A=y=>{let H=p.filter(be=>!be.disabled);if(!H.length||u)return;let J=s==="radio"?["ArrowLeft","ArrowUp"]:["ArrowLeft"],U=s==="radio"?["ArrowRight","ArrowDown"]:["ArrowRight"],Z=H.findIndex(be=>be.value===q.current),Q;J.includes(y.key)?Q=H[(Z-1+H.length)%H.length]:U.includes(y.key)?Q=H[(Z+1)%H.length]:y.key==="Home"?Q=H[0]:y.key==="End"&&(Q=H[H.length-1]),Q&&(y.preventDefault(),b(Q.value),I()[p.indexOf(Q)]?.focus())},F=y=>{let H=-1,J=1/0;return I().forEach((U,Z)=>{let Q=U.getBoundingClientRect(),be=y<Q.left?Q.left-y:y>Q.right?y-Q.right:0;be<J&&(J=be,H=Z)}),p[H]},W=()=>{T.current=null,z.current?.removeAttribute("data-pressed")},V=y=>{if(u||y.button!==0)return;let H=F(y.clientX);if(!H||H.disabled)return;let J=y.pointerType==="touch",U=!J||H.value===q.current;if(T.current={id:y.pointerId,touch:J,drag:U,x:y.clientX,moved:!1},U&&z.current?.setAttribute("data-pressed",""),!J){b(H.value);try{y.currentTarget.setPointerCapture(y.pointerId)}catch{}}},P=y=>{let H=T.current;if(!H||H.id!==y.pointerId||!H.moved&&Math.abs(y.clientX-H.x)<(H.touch?8:3)||(H.moved=!0,!H.drag))return;let J=F(y.clientX);J&&!J.disabled&&b(J.value)},$=y=>{let H=T.current;if(!(!H||H.id!==y.pointerId)){if(H.touch&&!H.moved){let J=F(y.clientX);J&&b(J.value)}W()}},X=s==="tabs";return(0,Ct.jsxs)("div",{ref:z,className:["ui-segc",d].filter(Boolean).join(" "),"data-size":m,"data-variant":L,"data-full":r||void 0,"data-disabled":u||void 0,children:[(0,Ct.jsx)("style",{href:"ui-segmented-control-clean",precedence:"default",children:Yu}),(0,Ct.jsx)("div",{ref:D,className:"ui-segc__scroller",onScroll:k,children:(0,Ct.jsxs)("div",{ref:N,className:"ui-segc__track",role:X?"tablist":"radiogroup","aria-label":l,"aria-labelledby":c,"aria-disabled":u||void 0,"aria-orientation":X?"horizontal":void 0,onKeyDown:A,onPointerDown:V,onPointerMove:P,onPointerUp:$,onPointerCancel:W,onLostPointerCapture:W,children:[(0,Ct.jsx)("span",{ref:B,className:"ui-segc__pill","aria-hidden":"true"}),p.map((y,H)=>{let J=H===w,U=y.label??(y.icon?null:String(y.value)),Z=Ku(y.count);return(0,Ct.jsx)("button",{type:"button",className:"ui-segc__opt",role:X?"tab":"radio","aria-checked":X?void 0:J,"aria-selected":X?J:void 0,"aria-controls":X?y.controls:void 0,"aria-label":y.ariaLabel,"data-active":J||void 0,disabled:y.disabled||u,tabIndex:H===f?0:-1,onClick:()=>b(y.value),children:(0,Ct.jsxs)("span",{className:"ui-segc__content",children:[y.icon&&(0,Ct.jsx)("span",{className:"ui-segc__icon",onErrorCapture:Q=>Q.target.style.visibility="hidden",children:y.icon}),U!=null&&(0,Ct.jsx)("span",{className:"ui-segc__label",dir:"auto",children:U}),Z!=null&&Z!==""&&(0,Ct.jsx)("span",{className:"ui-segc__count",children:Z},String(Z)),y.badge!=null&&(0,Ct.jsx)("span",{className:"ui-segc__badge",children:y.badge})]})},String(y.value))})]})})]})}var Ku=e=>typeof e=="number"?Number.isFinite(e)?e.toLocaleString($e()):null:e,Yu=`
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
`;var Dt=j(ee(),1);function Gu({orientation:e="horizontal",decorative:t=!0,label:a,className:i,...n}){let o=e==="vertical",r=!o&&a!=null&&a!==!1&&a!=="",s=r&&(typeof a=="string"||typeof a=="number")?String(a):void 0,u=t?r?{}:{role:"none"}:{role:"separator","aria-orientation":o?"vertical":void 0,"aria-label":s};return(0,Dt.jsxs)(Dt.Fragment,{children:[(0,Dt.jsx)("style",{href:"ui-separator-clean",precedence:"default",children:Xu}),(0,Dt.jsx)("div",{className:["ui-sepc",i].filter(Boolean).join(" "),"data-orientation":o?"vertical":"horizontal","data-label":r?"":void 0,...u,...n,children:r&&(0,Dt.jsxs)(Dt.Fragment,{children:[(0,Dt.jsx)("span",{className:"ui-sepc__line","aria-hidden":"true"}),(0,Dt.jsx)("span",{className:"ui-sepc__label",children:a}),(0,Dt.jsx)("span",{className:"ui-sepc__line","aria-hidden":"true"})]})})]})}var Xu=`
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
`;var Jt=j(ee(),1);function Qi({width:e="100%",height:t=12,radius:a,line:i,className:n,style:o,...r}){let s=(0,Jt.jsx)("span",{...i?{}:r,className:["ui-sklc",i?null:n].filter(Boolean).join(" "),style:{width:e,height:t,borderRadius:a,...i?null:o},"aria-hidden":"true"});return(0,Jt.jsxs)(Jt.Fragment,{children:[(0,Jt.jsx)("style",{href:"ui-skeleton-clean",precedence:"default",children:Ro}),i?(0,Jt.jsx)("span",{...r,className:["ui-sklc__line",n].filter(Boolean).join(" "),style:{height:i===!0?"1lh":i,...o},"aria-hidden":"true",children:s}):s]})}function Zu({label:e=R("aui.loading"),className:t,children:a,...i}){return(0,Jt.jsxs)("div",{...i,className:["ui-sklc-loading",t].filter(Boolean).join(" "),role:"status","aria-busy":"true","aria-label":e,children:[(0,Jt.jsx)("style",{href:"ui-skeleton-clean",precedence:"default",children:Ro}),a]})}var Ro=`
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
`;var zo=j(ue(),1),Bt=j(ee(),1);function en({label:e,description:t,placement:a="start",size:i="md",className:n,id:o,disabled:r,ref:s,"aria-describedby":u,...l}){let c=(0,zo.useId)(),d=o??`${c}-input`,p=`${c}-desc`;return(0,Bt.jsxs)("div",{className:["ui-swc",n].filter(Boolean).join(" "),"data-placement":a==="end"?"end":"start","data-size":i==="sm"?"sm":"md","data-disabled":r||void 0,children:[(0,Bt.jsx)("style",{href:"ui-switch-clean",precedence:"default",children:Ju}),(0,Bt.jsxs)("label",{className:"ui-swc__row",htmlFor:d,children:[(0,Bt.jsxs)("span",{className:"ui-swc__control",children:[(0,Bt.jsx)("input",{...l,ref:s,id:d,type:"checkbox",role:"switch",className:"ui-swc__input",disabled:r,"aria-describedby":[u,t?p:null].filter(Boolean).join(" ")||void 0}),(0,Bt.jsx)("span",{className:"ui-swc__track","aria-hidden":"true",children:(0,Bt.jsx)("span",{className:"ui-swc__thumb"})})]}),(e!=null||t!=null)&&(0,Bt.jsxs)("span",{className:"ui-swc__text",children:[e!=null&&(0,Bt.jsx)("span",{className:"ui-swc__label",children:e}),t!=null&&(0,Bt.jsx)("span",{className:"ui-swc__desc",id:p,children:t})]})]})]})}var Ju=`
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
`;var Ht=j(ue(),1),Ze=j(ee(),1);function Po({value:e,defaultValue:t=[],onChange:a,label:i,hint:n,error:o,optional:r=!1,placeholder:s=R("aui.tag.add"),validate:u,normalize:l=D=>D.trim(),splitOnSpace:c=!1,max:d,avatar:p=!1,disabled:m=!1,name:L,id:M,className:v,"aria-label":_,ref:z}){let D=(0,Ht.useId)(),N=M??`${D}-input`,B=`${D}-label`,q=`${D}-message`,g=`${D}-live`,[E,x]=(0,Ht.useState)(t),T=e??E,[I,w]=(0,Ht.useState)(""),[f,b]=(0,Ht.useState)(""),[O,h]=(0,Ht.useState)(!1),[k,C]=(0,Ht.useState)(null),[A,F]=(0,Ht.useState)(""),W=(0,Ht.useRef)(null),V=(0,Ht.useRef)(null),P=d!=null&&T.length>=d,$=o!=null&&typeof o!="boolean"&&o!==""?o:f||null,X=!!o||!!f,y=$??(n!=null&&typeof n!="boolean"&&n!==""?n:null),H=c?/[\s,;]+/:/[,;\n]+/,J=ae=>{e===void 0&&x(ae),a?.(ae)},U=(ae,ie="")=>{let se=ae.split(H).map(l).filter(Boolean);if(!se.length){w(ie);return}let De=[],it=[],Ee="";for(let Be of se){let dt=u?u(Be):!0;dt!==!0?(it.push(Be),Ee||(Ee=dt)):T.includes(Be)||De.includes(Be)?C({tag:Be,n:Date.now()}):d!=null&&T.length+De.length>=d?(it.push(Be),Ee||(Ee=R("aui.tag.upTo",{max:d}))):De.push(Be)}De.length&&(J([...T,...De]),F(De.length===1?R("aui.tag.added",{tag:De[0]}):R("aui.tag.addedMany",{count:De.length}))),w([it.join(c?" ":", "),ie].filter(Boolean).join(c?" ":", ")),b(Ee)},Z=(ae,ie=!0)=>{J(T.filter(se=>se!==ae)),F(R("aui.tag.removed",{tag:ae})),ie&&W.current?.focus()},Q=()=>[...V.current?.querySelectorAll(".ui-tagc__chip")??[]],be=ae=>{if(ae.nativeEvent.isComposing)return;let ie=ae.key===","||ae.key===";"||c&&ae.key===" ";if((ae.key==="Enter"||ae.key==="Tab"||ie)&&I.trim()){ae.preventDefault(),U(I);return}if(ie){ae.preventDefault();return}if(ae.key==="Backspace"&&!I&&T.length){ae.preventDefault(),O?(Z(T[T.length-1]),h(!1)):h(!0);return}if(ae.key==="ArrowLeft"&&ae.currentTarget.selectionStart===0&&T.length){ae.preventDefault(),Q().at(-1)?.focus();return}ae.key==="Escape"&&I&&(ae.preventDefault(),w(""),b("")),h(!1)},Ye=(ae,ie)=>{let se=Q();if(ae.key==="ArrowLeft")ae.preventDefault(),se[Math.max(0,ie-1)]?.focus();else if(ae.key==="ArrowRight")ae.preventDefault(),ie+1<se.length?se[ie+1].focus():W.current?.focus();else if(ae.key==="Backspace"||ae.key==="Delete"){ae.preventDefault();let De=se[ie+1]??null;Z(T[ie],!1),window.setTimeout(()=>De&&De.isConnected?De.focus():W.current?.focus())}},We=ae=>{let ie=ae.clipboardData.getData("text");H.test(ie.trim())&&(ae.preventDefault(),U(I+(I?c?" ":",":"")+ie))};return(0,Ze.jsxs)("div",{className:["ui-tagc",v].filter(Boolean).join(" "),"data-invalid":X||void 0,"data-disabled":m||void 0,children:[(0,Ze.jsx)("style",{href:"ui-tag-input-clean",precedence:"default",children:Qu}),i!=null&&(0,Ze.jsxs)("div",{className:"ui-tagc__head",children:[(0,Ze.jsx)("label",{className:"ui-tagc__label",id:B,htmlFor:N,children:i}),r&&(0,Ze.jsx)("span",{className:"ui-tagc__optional",children:R("aui.optional")})]}),(0,Ze.jsxs)("div",{ref:V,className:"ui-tagc__box",onPointerDown:ae=>{ae.target===ae.currentTarget&&(ae.preventDefault(),W.current?.focus())},children:[T.map((ae,ie)=>(0,Ze.jsxs)("span",{className:"ui-tagc__chip",tabIndex:-1,title:ae,"data-armed":O&&ie===T.length-1||void 0,"data-flash":k?.tag===ae?k.n:void 0,onKeyDown:se=>Ye(se,ie),onAnimationEnd:se=>se.animationName==="ui-tagc-flash"&&C(null),children:[p&&(0,Ze.jsx)("span",{className:"ui-tagc__avatar","aria-hidden":"true",children:(Array.from(ae)[0]??"").toUpperCase()}),(0,Ze.jsx)("span",{className:"ui-tagc__text",children:ae}),!m&&(0,Ze.jsx)("button",{type:"button",className:"ui-tagc__remove",tabIndex:-1,"aria-label":R("aui.tag.remove",{tag:ae}),onPointerDown:se=>se.preventDefault(),onClick:()=>Z(ae),children:(0,Ze.jsx)("svg",{viewBox:"0 0 12 12",width:"10",height:"10","aria-hidden":"true",children:(0,Ze.jsx)("path",{d:"M3 3l6 6M9 3l-6 6"})})})]},ae)),(0,Ze.jsx)("input",{ref:ae=>{W.current=ae,typeof z=="function"?z(ae):z&&(z.current=ae)},id:N,className:"ui-tagc__input",value:I,placeholder:P?"":T.length?R("aui.tag.addMore"):s,disabled:m||P,dir:"auto",autoComplete:"off",spellCheck:!1,"aria-label":_,"aria-invalid":X||void 0,"aria-describedby":[y?q:null,g].filter(Boolean).join(" "),onChange:ae=>{let ie=ae.target.value;h(!1),f&&b("");let se=ie.split(H);se.length>1?U(se.slice(0,-1).join(","),se[se.length-1]):w(ie)},onKeyDown:be,onPaste:We,onBlur:()=>{h(!1),I.trim()&&U(I)}})]}),L&&T.map(ae=>(0,Ze.jsx)("input",{type:"hidden",name:L,value:ae},ae)),(y||d!=null)&&(0,Ze.jsxs)("div",{className:"ui-tagc__foot",children:[y&&(0,Ze.jsx)("p",{className:"ui-tagc__message",id:q,"aria-live":$?"polite":void 0,children:y},$?"error":"hint"),d!=null&&(0,Ze.jsxs)("span",{className:"ui-tagc__count","data-full":P||void 0,children:[T.length,"/",d]})]}),(0,Ze.jsx)("span",{className:"ui-tagc__sr",id:g,role:"status",children:A})]})}var Qu=`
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
`;var bt=j(ue(),1),Je=j(ee(),1);function Io({label:e,hint:t,error:a,optional:i=!1,counter:n=!1,minRows:o=3,maxRows:r=10,expandable:s=!1,expandedRows:u=16,expanded:l,onExpandedChange:c,onSubmitShortcut:d,className:p,inputClassName:m,id:L,value:M,defaultValue:v,onChange:_,onKeyDown:z,disabled:D,readOnly:N,maxLength:B,ref:q,"aria-describedby":g,...E}){let x=(0,bt.useId)(),T=L??`${x}-input`,I=`${x}-message`,w=`${x}-count`,f=(0,bt.useRef)(null),[b,O]=(0,bt.useState)(String(v??"")),h=M!=null?String(M):b,[k,C]=(0,bt.useState)(!1),A=s&&(l??k),[F,W]=(0,bt.useState)(!1),V=(0,bt.useRef)(0);(0,bt.useEffect)(()=>()=>window.clearTimeout(V.current),[]);let P=!!a||E["aria-invalid"]===!0||E["aria-invalid"]==="true",$=li(a)?a:li(t)?t:null,X=n&&typeof B=="number",y=e==null&&!E["aria-label"]&&!E["aria-labelledby"]&&typeof E.placeholder=="string"?E.placeholder:void 0,H=()=>{let U=f.current;if(!U)return;let Z=getComputedStyle(U),Q=parseFloat(Z.lineHeight)||20,be=parseFloat(Z.paddingTop)+parseFloat(Z.paddingBottom),Ye=(A?Math.max(u,o):o)*Q+be,We=(A?Math.max(u,r):Math.max(r,o))*Q+be,ae=U.style.height;U.style.height="auto";let ie=U.scrollHeight,se=Math.min(Math.max(ie,Ye),We);U.style.height=ae,U.offsetHeight,U.style.height=`${se}px`,U.style.overflowY=ie>We+1?"auto":"hidden"};(0,bt.useLayoutEffect)(H,[h,A,o,r,u]),(0,bt.useEffect)(()=>{let U=f.current;if(!U||typeof ResizeObserver>"u")return;let Z=U.clientWidth,Q=new ResizeObserver(()=>{U.clientWidth!==Z&&(Z=U.clientWidth,H())}),be=window.matchMedia("(pointer: coarse)");return be.addEventListener("change",H),Q.observe(U),()=>{Q.disconnect(),be.removeEventListener("change",H)}}),(0,bt.useEffect)(()=>{let U=f.current?.form;if(!U||M!==void 0)return;let Z=()=>window.setTimeout(()=>O(f.current?.value??""));return U.addEventListener("reset",Z),()=>U.removeEventListener("reset",Z)},[M]);let J=()=>{let U=!A;W(!0),window.clearTimeout(V.current),V.current=window.setTimeout(()=>W(!1),320),l===void 0&&C(U),c?.(U)};return(0,Je.jsxs)("div",{className:["ui-tac",p].filter(Boolean).join(" "),"data-invalid":P||void 0,"data-disabled":D||void 0,"data-readonly":N||void 0,"data-expandable":s||void 0,children:[(0,Je.jsx)("style",{href:"ui-text-area-clean",precedence:"default",children:al}),e!=null&&(0,Je.jsxs)("div",{className:"ui-tac__head",children:[(0,Je.jsx)("label",{className:"ui-tac__label",htmlFor:T,children:e}),i&&(0,Je.jsx)("span",{className:"ui-tac__optional",children:R("aui.optional")})]}),(0,Je.jsxs)("div",{className:"ui-tac__box",children:[(0,Je.jsx)("textarea",{...E,ref:U=>{f.current=U,typeof q=="function"?q(U):q&&(q.current=U)},id:T,className:["ui-tac__input",m].filter(Boolean).join(" "),rows:o,value:M,defaultValue:v,disabled:D,readOnly:N,maxLength:B,dir:E.dir??"auto","aria-label":E["aria-label"]??y,"aria-invalid":P||void 0,"aria-describedby":[g,$?I:null,X?w:null].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":d?"Meta+Enter Control+Enter":E["aria-keyshortcuts"],"data-gliding":F||void 0,onChange:U=>{M===void 0&&O(U.target.value),_?.(U)},onKeyDown:U=>{d&&U.key==="Enter"&&(U.metaKey||U.ctrlKey)&&!U.nativeEvent.isComposing&&(U.preventDefault(),d(U.currentTarget.value)),z?.(U)}}),s&&!D&&(0,Je.jsx)("button",{type:"button",className:"ui-tac__expand","aria-label":A?R("aui.lessRoom"):R("aui.moreRoom"),"aria-pressed":A,"aria-controls":T,onClick:J,children:(0,Je.jsx)("span",{className:"ui-tac__swap",children:A?(0,Je.jsx)(tl,{}):(0,Je.jsx)(el,{})},A?"less":"more")})]}),($||X)&&(0,Je.jsxs)("div",{className:"ui-tac__foot",children:[(0,Je.jsx)("p",{className:"ui-tac__message",id:I,dir:"auto","aria-live":li(a)?"polite":void 0,children:$},li(a)?"error":"hint"),X&&(0,Je.jsxs)("span",{className:"ui-tac__count",id:w,"data-full":h.length===B||void 0,"data-over":h.length>B||void 0,children:[h.length.toLocaleString($e()),"/",B.toLocaleString($e())]})]})]})}var li=e=>e!=null&&typeof e!="boolean"&&e!=="";function el(){return(0,Je.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Je.jsx)("path",{d:"M16.5 3h4.5v4.5M21 3l-6 6M7.5 21H3v-4.5M3 21l6-6"})})}function tl(){return(0,Je.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Je.jsx)("path",{d:"M14.5 5v4.5H19M14.5 9.5 20 4M9.5 19v-4.5H5M9.5 14.5 4 20"})})}var al=`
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
`;var Ft=j(ue(),1),ve=j(ee(),1);function Do({label:e,hint:t,error:a,prefix:i,suffix:n,size:o="md",optional:r=!1,clearable:s=!1,copyable:u=!1,counter:l=!1,onClear:c,onKeyDown:d,className:p,inputClassName:m,id:L,type:M="text",value:v,defaultValue:_,onChange:z,disabled:D,readOnly:N,maxLength:B,ref:q,"aria-describedby":g,...E}){let x=(0,Ft.useId)(),T=L??`${x}-input`,I=`${x}-message`,w=`${x}-count`,f=(0,Ft.useRef)(null),[b,O]=(0,Ft.useState)(String(_??"")),h=v!=null?String(v):b,k=M==="password",[C,A]=(0,Ft.useState)(!1),[F,W]=(0,Ft.useState)(!1),V=(0,Ft.useRef)(0);(0,Ft.useEffect)(()=>()=>window.clearTimeout(V.current),[]);let P=!!a||E["aria-invalid"]===!0||E["aria-invalid"]==="true",$=di(a)?a:di(t)?t:null,X=l&&typeof B=="number",y=e==null&&!E["aria-label"]&&!E["aria-labelledby"]&&typeof E.placeholder=="string"?E.placeholder:void 0;(0,Ft.useEffect)(()=>{let Q=f.current?.form;if(!Q||v!==void 0)return;let be=()=>window.setTimeout(()=>O(f.current?.value??""));return Q.addEventListener("reset",be),()=>Q.removeEventListener("reset",be)},[v]);let H=s&&!D&&!N&&h.length>0,J=il.includes(o)?o:"md",U=()=>{let Q=f.current;Q&&(Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set?.call(Q,""),Q.dispatchEvent(new Event("input",{bubbles:!0})),Q.focus(),c?.())},Z=async()=>{try{await navigator.clipboard.writeText(h)}catch{f.current?.select();return}W(!0),window.clearTimeout(V.current),V.current=window.setTimeout(()=>W(!1),1600)};return(0,ve.jsxs)("div",{className:["ui-tfc",p].filter(Boolean).join(" "),"data-size":J,"data-invalid":P||void 0,"data-disabled":D||void 0,"data-readonly":N||void 0,children:[(0,ve.jsx)("style",{href:"ui-text-field-clean",precedence:"default",children:ul}),e!=null&&(0,ve.jsxs)("div",{className:"ui-tfc__head",children:[(0,ve.jsx)("label",{className:"ui-tfc__label",htmlFor:T,children:e}),r&&(0,ve.jsx)("span",{className:"ui-tfc__optional",children:R("aui.optional")})]}),(0,ve.jsxs)("div",{className:"ui-tfc__box",onPointerDown:Q=>{Q.target===f.current||Q.target.closest("button")||(Q.preventDefault(),f.current?.focus())},children:[i!=null&&(0,ve.jsx)("span",{className:"ui-tfc__affix","data-side":"start",children:typeof i=="string"?(0,ve.jsx)("span",{className:"ui-tfc__affix-text",children:i}):i}),(0,ve.jsx)("input",{...E,ref:Q=>{f.current=Q,typeof q=="function"?q(Q):q&&(q.current=Q)},id:T,className:["ui-tfc__input",m].filter(Boolean).join(" "),type:k&&C?"text":M,value:v,defaultValue:_,disabled:D,readOnly:N,maxLength:B,"aria-label":E["aria-label"]??y,"aria-invalid":P||void 0,"aria-describedby":[g,$?I:null,X?w:null].filter(Boolean).join(" ")||void 0,dir:E.dir??"auto","data-revealed":k?C?"true":"false":void 0,onKeyDown:Q=>{Q.key==="Escape"&&H&&(Q.preventDefault(),U()),d?.(Q)},onChange:Q=>{v===void 0&&O(Q.target.value),z?.(Q)}}),n!=null&&(0,ve.jsx)("span",{className:"ui-tfc__affix","data-side":"end",children:n}),H&&(0,ve.jsx)("button",{type:"button",className:"ui-tfc__action","aria-label":R("aui.clear"),tabIndex:-1,onClick:U,children:(0,ve.jsx)(nl,{})}),k&&!D&&(0,ve.jsx)("button",{type:"button",className:"ui-tfc__action","aria-label":C?R("aui.hidePassword"):R("aui.showPassword"),"aria-pressed":C,onClick:()=>A(Q=>!Q),children:(0,ve.jsx)("span",{className:"ui-tfc__swap",children:C?(0,ve.jsx)(rl,{}):(0,ve.jsx)(ol,{})},C?"hide":"show")}),u&&(0,ve.jsx)("button",{type:"button",className:"ui-tfc__action","data-copied":F||void 0,"aria-label":F?R("aui.copied"):R("aui.copy"),onClick:Z,disabled:D||!h,children:(0,ve.jsx)("span",{className:"ui-tfc__swap",children:F?(0,ve.jsx)(cl,{}):(0,ve.jsx)(sl,{})},F?"done":"copy")}),u&&(0,ve.jsx)("span",{className:"ui-tfc__sr",role:"status",children:F?R("aui.copied"):""})]}),($||X)&&(0,ve.jsxs)("div",{className:"ui-tfc__foot",children:[(0,ve.jsx)("p",{className:"ui-tfc__message",id:I,dir:"auto","aria-live":di(a)?"polite":void 0,children:$},di(a)?"error":"hint"),X&&(0,ve.jsxs)("span",{className:"ui-tfc__count",id:w,"data-full":h.length===B||void 0,"data-over":h.length>B||void 0,children:[h.length,"/",B]})]})]})}var il=["sm","md","lg"],di=e=>e!=null&&typeof e!="boolean"&&e!=="";function nl(){return(0,ve.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"currentColor","aria-hidden":"true",children:(0,ve.jsx)("path",{d:"M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm3.53 12.22a.75.75 0 1 1-1.06 1.06L12 13.06l-2.47 2.47a.75.75 0 0 1-1.06-1.06L10.94 12 8.47 9.53a.75.75 0 0 1 1.06-1.06L12 10.94l2.47-2.47a.75.75 0 1 1 1.06 1.06L13.06 12l2.47 2.47Z"})})}function ol(){return(0,ve.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,ve.jsx)("path",{d:"M21.544 11.045C21.848 11.471 22 11.685 22 12c0 .316-.152.529-.456.955C20.178 14.871 16.689 19 12 19c-4.69 0-8.178-4.13-9.544-6.045C2.152 12.529 2 12.315 2 12c0-.316.152-.529.456-.955C3.822 9.129 7.311 5 12 5c4.69 0 8.178 4.13 9.544 6.045Z"}),(0,ve.jsx)("path",{d:"M15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z"})]})}function rl(){return(0,ve.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,ve.jsx)("path",{d:"M19.439 15.439c.996-.91 1.719-1.82 2.105-2.36.304-.426.456-.64.456-.955 0-.316-.152-.529-.456-.955C20.178 9.253 16.689 5.124 12 5.124c-.908 0-1.77.155-2.582.418M6.74 6.869c-2.09 1.267-3.6 3.083-4.284 4.04-.304.426-.456.64-.456.955 0 .316.152.529.456.955C3.822 14.735 7.311 18.864 12 18.864c2.008 0 3.786-.757 5.26-1.746"}),(0,ve.jsx)("path",{d:"M9.858 10a2.98 2.98 0 0 0-.858 2.124 3 3 0 0 0 5.124 2.12M3 3l18 18"})]})}function sl(){return(0,ve.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,ve.jsx)("path",{d:"M9 15c0-2.828 0-4.243.879-5.121C10.757 9 12.172 9 15 9h1c2.828 0 4.243 0 5.121.879C22 10.757 22 12.172 22 15v1c0 2.828 0 4.243-.879 5.121C20.243 22 18.828 22 16 22h-1c-2.828 0-4.243 0-5.121-.879C9 20.243 9 18.828 9 16v-1Z"}),(0,ve.jsx)("path",{d:"M17 9c-.003-2.957-.047-4.489-.908-5.538a4 4 0 0 0-.554-.554C14.43 2 12.788 2 9.5 2c-3.287 0-4.931 0-6.038.908a4 4 0 0 0-.554.554C2 4.57 2 6.212 2 9.5c0 3.287 0 4.931.908 6.038a4 4 0 0 0 .554.554c1.05.86 2.58.906 5.538.908"})]})}function cl(){return(0,ve.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,ve.jsx)("path",{className:"ui-tfc__check",d:"M5 12.5 9.5 17 19 7",pathLength:1})})}var ul=`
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
`;var Ve=j(ue(),1),Vt=j(ee(),1),ll=300,dl=120,Qt={current:null,warmUntil:0};function Bo({content:e,shortcut:t,children:a,side:i="top",align:n="center",offset:o=10,delay:r=500,disabled:s,open:u,onOpenChange:l,className:c}){let d=(0,Ve.useId)(),p=`${d}-tip`,m=`${d}-keys`,L=(0,Ve.useRef)(null),M=(0,Ve.useRef)(null),v=(0,Ve.useRef)(0),_=(0,Ve.useRef)(!1),[z,D]=(0,Ve.useState)(!1),[N,B]=(0,Ve.useState)(!1),[q,g]=(0,Ve.useState)(!1),E=e==null||typeof e=="boolean"||e==="",x=!s&&!E&&(u??z),T=(0,Ve.useRef)(()=>{});T.current=A=>{window.clearTimeout(v.current),u===void 0&&D(A),A!==x&&l?.(A)};let I=(0,Ve.useRef)({close:()=>T.current(!1)}),w=A=>{window.clearTimeout(v.current);let F=L.current;if(s||E||_.current||!F||F.getAttribute("aria-expanded")==="true")return;let W=Qt.current&&Qt.current!==I.current||Date.now()<Qt.warmUntil;A||W?(B(!!W),T.current(!0)):v.current=window.setTimeout(()=>{B(!1),T.current(!0)},Math.max(0,r))},f=(A=!1)=>{window.clearTimeout(v.current),A?v.current=window.setTimeout(()=>T.current(!1),dl):T.current(!1)};if((0,Ve.useEffect)(()=>{if(!x)return;let A=I.current;Qt.current&&Qt.current!==A&&Qt.current.close(),Qt.current=A;let F=L.current,W=(F?.getAttribute("aria-label")||F?.textContent||"").trim();return g(typeof e=="string"&&e.trim()===W),()=>{Qt.current===A&&(Qt.current=null,Qt.warmUntil=Date.now()+ll)}},[x]),(0,Ve.useEffect)(()=>()=>window.clearTimeout(v.current),[]),(0,Ve.useLayoutEffect)(()=>{let A=M.current;if(!x||!A)return;pl(A);let F=()=>{let V=L.current;V&&ml(A,V,i,n,o)};F(),window.addEventListener("resize",F),window.addEventListener("scroll",F,!0);let W=typeof ResizeObserver>"u"?null:new ResizeObserver(F);return W?.observe(A),()=>{window.removeEventListener("resize",F),window.removeEventListener("scroll",F,!0),W?.disconnect(),fl(A)}},[x,i,n,o]),(0,Ve.useEffect)(()=>{if(!x)return;let A=F=>{F.key!=="Escape"||F.defaultPrevented||(F.preventDefault(),F.stopPropagation(),_.current=!0,T.current(!1))};return window.addEventListener("keydown",A,!0),()=>window.removeEventListener("keydown",A,!0)},[x]),!(0,Ve.isValidElement)(a))return(0,Vt.jsx)(Vt.Fragment,{children:a});let b=a.props,O=(A,F)=>b[A]?.(F),h=(A,F)=>W=>{O(A,W),W.defaultPrevented||F(W)},k=[b["aria-describedby"],x&&(q?t?m:null:p)].filter(Boolean).join(" ")||void 0,C=(0,Ve.cloneElement)(a,{ref:A=>{L.current=A;let F=b.ref;typeof F=="function"?F(A):F&&(F.current=A)},"aria-describedby":k,onPointerEnter:h("onPointerEnter",A=>{A.pointerType!=="touch"&&w(!1)}),onPointerLeave:h("onPointerLeave",A=>{_.current=!1,A.pointerType!=="touch"&&f(!0)}),onPointerDown:h("onPointerDown",()=>{_.current=!0,f()}),onClick:h("onClick",()=>{_.current=!0,f()}),onFocus:h("onFocus",A=>{let F=!0;try{F=A.currentTarget.matches(":focus-visible")}catch{}F&&w(!0)}),onBlur:h("onBlur",()=>{_.current=!1,f()})});return(0,Vt.jsxs)(Vt.Fragment,{children:[C,x&&(0,Vt.jsxs)("span",{ref:M,id:p,role:"tooltip",className:["ui-tipc",c].filter(Boolean).join(" "),popover:"manual","data-side":i,"data-instant":N||void 0,onPointerEnter:()=>window.clearTimeout(v.current),onPointerLeave:()=>f(!0),children:[(0,Vt.jsx)("style",{href:"ui-tooltip-clean",precedence:"default",children:hl}),(0,Vt.jsx)("span",{className:"ui-tipc__text",dir:"auto",children:e}),t&&(0,Vt.jsx)("kbd",{className:"ui-tipc__keys",id:m,children:t})]})]})}function pl(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function fl(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function ml(e,t,a,i,n){let r=t.getBoundingClientRect(),s=document.documentElement.clientWidth||window.innerWidth,u=window.innerHeight,l=e.offsetWidth,c=e.offsetHeight,d={bottom:u-r.bottom-n-8,top:r.top-n-8,right:s-r.right-n-8,left:r.left-n-8},p={top:"bottom",bottom:"top",left:"right",right:"left"},m=a;d[m]<(m==="top"||m==="bottom"?c:l)&&d[p[m]]>d[m]&&(m=p[m]),(m==="left"||m==="right")&&d[m]<l&&(m=d.top>=c||d.top>=d.bottom?"top":"bottom");let L=getComputedStyle(t).direction==="rtl",M=(m==="top"||m==="bottom")&&L&&i!=="center"?i==="start"?"end":"start":i,v,_;m==="top"||m==="bottom"?(v=m==="bottom"?r.bottom+n:r.top-n-c,_=M==="start"?r.left:M==="end"?r.right-l:r.left+r.width/2-l/2,_=Math.min(Math.max(8,_),s-8-l)):(_=m==="right"?r.right+n:r.left-n-l,v=M==="start"?r.top:M==="end"?r.bottom-c:r.top+r.height/2-c/2,v=Math.min(Math.max(8,v),Math.max(8,u-8-c))),e.style.top=`${Math.round(v)}px`,e.style.left=`${Math.round(_)}px`,e.dataset.side=m}var hl=`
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
`;var lt=j(ue(),1),pt=j(ee(),1);function Ho({items:e,expanded:t,defaultExpanded:a,onExpandedChange:i,selected:n,defaultSelected:o=null,onSelect:r,guides:s=!0,emptyText:u=R("aui.empty"),"aria-label":l,"aria-labelledby":c,className:d}){let p=(0,lt.useId)(),m=(0,lt.useRef)(null),L=(0,lt.useRef)(new Map),{roots:M,byId:v}=(0,lt.useMemo)(()=>gl(e),[e]),[_,z]=(0,lt.useState)(()=>Array.isArray(a)?a:[]),D=t!==void 0?Array.isArray(t)?t:[]:_,N=(0,lt.useMemo)(()=>new Set(D.map(String)),[D]),[B,q]=(0,lt.useState)(o),g=n!==void 0?n:B,[E,x]=(0,lt.useState)(null),T=(0,lt.useRef)(new Set),I=(0,lt.useMemo)(()=>{let V=[],P=$=>{for(let X of $)V.push(X),X.kids&&N.has(X.id)&&P(X.kids)};return P(M),V},[M,N]),w=I.filter(V=>!V.node.disabled),f=(V,P)=>{if(N.has(V)===P)return;let $=P?[...D,V]:D.filter(X=>String(X)!==V);t===void 0&&z($),i?.($)},b=V=>{let P=V.filter(X=>!N.has(X));if(!P.length)return;let $=[...D,...P];t===void 0&&z($),i?.($)},O=V=>{V.node.disabled||(n===void 0&&q(V.id),r?.(V.id,V.node))},h=V=>{V&&L.current.get(V)?.focus()},k=(w.find(V=>V.id===E)??w.find(V=>V.id===g)??w[0])?.id;(0,lt.useEffect)(()=>{let V=document.activeElement;if(!V||!m.current?.contains(V)||V.getAttribute("role")!=="treeitem")return;let P=V.dataset.id,$=new Set(I.map(X=>X.id));if(!(P&&$.has(P))){for(;P&&!$.has(P);)P=v.get(P)?.parent;P&&h(P)}},[I,v]);let C=(0,lt.useRef)({text:"",at:0}),A=(V,P)=>{let $=Date.now(),X=C.current;X.text=$-X.at>700?V:X.text+V,X.at=$;let y=X.text.toLocaleLowerCase(),H=[...y].every(Z=>Z===y[0]),J=H?y[0]:y,U=H?P+1:P;for(let Z=0;Z<w.length;Z++){let Q=w[(U+Z+w.length)%w.length];if(String(Q.node.label??"").trimStart().toLocaleLowerCase().startsWith(J))return h(Q.id)}},F=V=>{let P=V.target;if(P.getAttribute("role")!=="treeitem"||V.ctrlKey||V.metaKey||V.altKey)return;let $=v.get(P.dataset.id??"");if(!$)return;let X=w.indexOf($),y=m.current?getComputedStyle(m.current).direction==="rtl":!1,H=y?"ArrowLeft":"ArrowRight",J=y?"ArrowRight":"ArrowLeft",U=$.kids!==null&&N.has($.id),Z=!0;switch(V.key){case"ArrowDown":h(w[X+1]?.id);break;case"ArrowUp":h(X>0?w[X-1].id:void 0);break;case"Home":h(w[0]?.id);break;case"End":h(w[w.length-1]?.id);break;case H:$.kids&&!$.node.disabled&&(U?h($.kids.find(Q=>!Q.node.disabled)?.id):f($.id,!0));break;case J:U?f($.id,!1):h($.parent??void 0);break;case"Enter":O($),$.kids&&!$.node.disabled&&f($.id,!U);break;case" ":O($);break;case"*":{let Q=$.parent?v.get($.parent)?.kids??[]:M;b(Q.filter(be=>be.kids&&!be.node.disabled).map(be=>be.id));break}default:V.key.length===1&&/\S/.test(V.key)?A(V.key,X):Z=!1}Z&&V.preventDefault()},W=V=>V.map(P=>{let $=P.kids!==null,X=$&&N.has(P.id);X&&T.current.add(P.id);let y=!!P.node.disabled,H=`${p}-l${P.n}`,J=`${p}-m${P.n}`,U=X&&P.node.openIcon!=null?P.node.openIcon:P.node.icon;return(0,pt.jsxs)("li",{ref:Z=>{Z?L.current.set(P.id,Z):L.current.delete(P.id)},role:"treeitem",className:"ui-tvc__item","data-id":P.id,"aria-level":P.depth+1,"aria-posinset":P.pos,"aria-setsize":P.size,"aria-expanded":$?X:void 0,"aria-selected":P.id===g,"aria-disabled":y||void 0,"aria-labelledby":H,"aria-describedby":P.node.meta!=null?J:void 0,tabIndex:P.id===k?0:-1,onFocus:Z=>{Z.target===Z.currentTarget&&x(P.id)},children:[(0,pt.jsxs)("div",{className:"ui-tvc__row",style:{"--ui-tvc-d":P.depth},onMouseDown:y?Z=>Z.preventDefault():void 0,onClick:()=>{y||(O(P),$&&f(P.id,!X))},children:[(0,pt.jsx)("span",{className:"ui-tvc__chev","aria-hidden":"true",onClick:$?Z=>{Z.stopPropagation(),y||f(P.id,!X)}:void 0,children:$&&(0,pt.jsx)(bl,{})}),U!=null&&(0,pt.jsx)("span",{className:"ui-tvc__icon","aria-hidden":"true",children:U}),(0,pt.jsx)("span",{className:"ui-tvc__label",id:H,dir:"auto",title:P.node.label,children:P.node.label}),P.node.meta!=null&&(0,pt.jsx)("span",{className:"ui-tvc__meta",id:J,dir:"auto",children:P.node.meta})]}),$&&(0,pt.jsx)("div",{className:"ui-tvc__fold","data-open":X||void 0,children:(0,pt.jsx)("ul",{role:"group",className:"ui-tvc__group",style:{"--ui-tvc-d":P.depth+1},children:(X||T.current.has(P.id))&&(P.kids.length?W(P.kids):(0,pt.jsx)("li",{role:"none",className:"ui-tvc__empty",style:{"--ui-tvc-d":P.depth+1},children:u}))})})]},P.id)});return(0,pt.jsxs)("ul",{ref:m,role:"tree","aria-label":l,"aria-labelledby":c,className:["ui-tvc",d].filter(Boolean).join(" "),"data-guides":s||void 0,onKeyDown:F,children:[(0,pt.jsx)("style",{href:"ui-tree-view-clean",precedence:"default",children:vl}),W(M)]})}function gl(e){let t=new Map,a=0,i=(n,o,r)=>{let s=[];for(let u of Array.isArray(n)?n:[]){if(!u||u.id==null)continue;let l=String(u.id);if(t.has(l))continue;let c={node:u,id:l,n:a++,depth:o,parent:r,pos:0,size:0,kids:null};t.set(l,c),s.push(c)}return s.forEach((u,l)=>{u.pos=l+1,u.size=s.length,u.kids=Array.isArray(u.node.children)?i(u.node.children,o+1,u.id):null}),s};return{roots:i(e,0,null),byId:t}}var bl=()=>(0,pt.jsx)("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:(0,pt.jsx)("path",{d:"M9 6c0 0 6 4.42 6 6s-6 6-6 6",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})}),vl=`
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
`;var xe=j(ue(),1);var qe=j(ue(),1);var Ka=j(ue(),1),Ce=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,ga=(e,t,a)=>typeof e?.animate=="function"?e.animate(t,a):null,tn=".ui-dmc__panel, .ui-popc, .ui-tipc, .ui-bcrc__menu, .ob-menu, .ob-prompt",an=".ob-sheet, .ob-scrim",Ua=".ob-etapa",on="cubic-bezier(0.4, 0, 0.7, 0.4)",qo="cubic-bezier(0.22, 1, 0.36, 1)",xl=".ob-app, .ob-shell, .ob-shell__detail",Fo={top:"0 4px",bottom:"0 -4px",left:"4px 0",right:"-4px 0"},rn=new WeakMap;function pi(e){let t=e.cloneNode(!0),a=[e,...e.querySelectorAll("*")],i=[t,...t.querySelectorAll("*")];a.forEach((n,o)=>{"value"in n&&n.localName!=="button"&&n.localName!=="li"&&(i[o].value=n.value),n.checked&&(i[o].checked=!0)}),t.rolar=()=>a.forEach((n,o)=>{rn.get(n)&&(i[o].scrollTop=rn.get(n))});for(let n of[t,...t.querySelectorAll("[id]")])n.removeAttribute("id");for(let n of t.querySelectorAll(".ob-traco :is(line, circle)"))n.style.stroke="currentColor";return t.setAttribute("aria-hidden","true"),t.setAttribute("data-copia",""),t.inert=!0,t}function fi(e,t,a,i=on){let n=ga(e,t,{duration:a,easing:i,fill:"forwards"}),o=()=>e.remove();if(!n)return o();n.onfinish=o,setTimeout(o,a*3)}function _l(e,t){let a=pi(e);t.appendChild(a),a.hasAttribute("popover")&&"showPopover"in a&&a.showPopover(),a.rolar(),fi(a,[{opacity:1,translate:"0 0",scale:1},{opacity:0,translate:Fo[e.dataset.side]??Fo.bottom,scale:.98}],e.matches(".ui-tipc")?110:160)}var Ra=new WeakMap;function yl(e,t){let a=pi(e),i=e.matches(".ob-scrim");t.appendChild(a),a.rolar();let n=Ra.get(e);fi(a,i?[{opacity:e.style.opacity||1},{opacity:0}]:[{translate:e.style.translate||"0 0"},{translate:"0 105%"}],n?.ms??(i?240:260),n?.curva)}function nn(e,t){let a=pi(e),i=a.querySelector(".ob-step"),n=(e.matches(Ua)?e:t).classList.contains("ob-touch");t.appendChild(a),a.rolar(),i&&(i.style.setProperty("animation","none","important"),n?ga(i,[{translate:"0 0"},{translate:"0 calc(100% + 48px)"}],{duration:260,easing:on,fill:"forwards"}):ga(i,[{opacity:1,scale:1},{opacity:0,scale:.98}],{duration:150,easing:"ease-in",fill:"forwards"}));for(let o of a.children)!o.matches(".ob-etapa__rola")&&!a.matches(".ob-etapa__rola")&&(o.style.animation="none",ga(o,[{opacity:1},{opacity:0}],{duration:n?240:180,easing:on,fill:"forwards"}));fi(a,[{visibility:"visible"},{visibility:"visible"}],n?260:180)}function wl(e,t,a){let i=pi(e);t.insertBefore(i,a&&a.parentNode===t?a:null);let n=i.offsetWidth,o=parseFloat(getComputedStyle(t).columnGap)||0;i.style.overflow="hidden",i.style.minWidth="0",fi(i,[{width:n+"px",opacity:1,scale:1},{opacity:0,offset:.6},{width:"0px",paddingInline:"0px",marginInlineEnd:-o+"px",opacity:0,scale:.9}],220)}var Oo=e=>ga(e,e.matches(".ob-topo, .ob-appbar")?[{opacity:0},{opacity:1}]:[{opacity:0,translate:"0 12px"},{opacity:1,translate:"0 0"}],{duration:320,easing:qo});function kl(e){if(Ce())return;let t=new Set(e.filter(i=>[...i.removedNodes].some(n=>n.nodeType===1&&!n.matches(tn+", "+an)&&!n.hasAttribute("data-copia"))).map(i=>i.target)),a=e.some(i=>[...i.addedNodes].some(n=>n.nodeType===1&&n.matches(".ui-tipc[data-instant]")));for(let i of e){let n=i.target;if(n.isConnected){if(i.type==="attributes"){if(n.getAttribute("aria-selected")==="true"&&i.oldValue!=="true"&&n.matches(".ob-item"))for(let o of n.closest(".ob-shell")?.querySelector(".ob-shell__detail")?.children??[])o.getAnimations?.().length||Oo(o);continue}if(t.has(n)&&n.matches?.(xl))for(let o of i.addedNodes)o.nodeType===1&&o.isConnected&&!o.hasAttribute("data-copia")&&!o.matches(tn+", "+an+", .ob-tabbar, .ui-dlgc, style, script")&&Oo(o);for(let o of i.removedNodes)o.nodeType!==1||o.isConnected||o.hasAttribute("data-copia")||(o.matches(tn)?a&&o.matches(".ui-tipc")||_l(o,n):o.matches(an)?yl(o,n):o.matches(Ua)?nn(o,n):o.querySelector(Ua)?nn(o.querySelector(Ua),n):o.matches(".ob-etapa__rola")&&n.matches(Ua)?nn(o,n):o.matches(".ui-tagc__chip")&&wl(o,n,i.nextSibling));for(let o of i.addedNodes)o.nodeType!==1||o.localName!=="svg"||!o.isConnected||!n.closest("button")||n.closest(".ob-item, .ob-nav, .ob-conta")||e.some(r=>r.target===n&&[...r.removedNodes].some(s=>s.localName==="svg"))&&ga(o,[{opacity:0,scale:.5},{opacity:1,scale:1}],{duration:260,easing:qo})}}}typeof MutationObserver=="function"&&typeof document=="object"&&!globalThis.__obMovimento&&(globalThis.__obMovimento=new MutationObserver(kl),globalThis.__obMovimento.observe(document,{childList:!0,subtree:!0,attributes:!0,attributeOldValue:!0,attributeFilter:["aria-selected"]}),document.addEventListener("scroll",e=>{e.target!==document&&rn.set(e.target,e.target.scrollTop)},{capture:!0,passive:!0}));function Ya(...e){let t=(0,Ka.useRef)(null),a=(0,Ka.useRef)(!0);return(0,Ka.useLayoutEffect)(()=>{if(a.current){a.current=!1;return}Ce()||ga(t.current,[{opacity:0,filter:"blur(5px)"},{opacity:1,filter:"blur(0)"}],{duration:280,easing:"ease-out"})},e),t}function Aa(e,t=document.activeElement){if(typeof document.startViewTransition!="function"||document.visibilityState!=="visible"||Ce())return e();let a=!1,i=()=>{a||(a=!0,e())};setTimeout(i,200);let n=document.documentElement,o=t&&t!==document.body&&t!==n?t.getBoundingClientRect():null;if(o?.width){let u=o.left+o.width/2,l=o.top+o.height/2;n.style.setProperty("--theme-x",u+"px"),n.style.setProperty("--theme-y",l+"px"),n.style.setProperty("--theme-r",Math.hypot(Math.max(u,innerWidth-u),Math.max(l,innerHeight-l))+"px"),n.dataset.themeCircling=""}else delete n.dataset.themeCircling;let r=document.startViewTransition(()=>(i(),new Promise(u=>setTimeout(u,30)))),s=Aa.vez=r;r.finished.catch(()=>{}).finally(()=>{Aa.vez===s&&delete n.dataset.themeCircling});for(let u of[r.ready,r.finished,r.updateCallbackDone])u.catch(()=>{})}var Se=j(ee(),1),Nl=["sm","md","lg"],mi=e=>e!=null&&typeof e!="boolean"&&e!=="",Wo=340,$o=240,Ml=360,jo="cubic-bezier(0.3, 0.8, 0.3, 1)",Vo=24,Ga=8,El=300,Cl=()=>(0,Se.jsx)("span",{className:"ui-selc__chevron","aria-hidden":"true",children:(0,Se.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:(0,Se.jsx)("path",{d:"m7 9.500 5 5 5-5"})})});function Uo({options:e,value:t,defaultValue:a=null,onChange:i,placeholder:n,label:o,hint:r,error:s,optional:u=!1,size:l="md",disabled:c=!1,name:d,required:p,id:m,className:L,"aria-label":M,ref:v}){he();let _=Array.isArray(e)?e:[],z=(0,qe.useId)(),D=m??z+"-trigger",N=z+"-list",B=z+"-label",q=z+"-message",g=ne=>z+"-option-"+ne,E=n??R("aui.choose"),[x,T]=(0,qe.useState)(a),I=t!==void 0?t:x,w=_.findIndex(ne=>ne.value===I),f=_[w]??null,[b,O]=(0,qe.useState)(!1),[h,k]=(0,qe.useState)(!1),[C,A]=(0,qe.useState)(-1),[F,W]=(0,qe.useState)(null),[V,P]=(0,qe.useState)(null),[$,X]=(0,qe.useState)(null),y=(0,qe.useRef)(null),H=(0,qe.useRef)(null),J=(0,qe.useRef)(null),U=(0,qe.useRef)({texto:"",em:0}),Z=(0,qe.useRef)(0),Q=(0,qe.useRef)(null),be=!!s,Ye=mi(s)?s:mi(r)?r:null,We=ne=>ne>=0&&ne<_.length&&!_[ne].disabled,ae=(ne,le)=>{for(let me=ne+le;me>=0&&me<_.length;me+=le)if(We(me))return me;return ne},ie=()=>ae(-1,1),se=()=>{let ne=ae(_.length,-1);return ne===_.length?-1:ne},De=()=>{c||!_.length||(clearTimeout(Z.current),h&&(Q.current?.cancel(),W(null)),k(!1),A(We(w)?w:ie()),O(!0))},it=()=>{Q.current&&(Q.current.onfinish=null),clearTimeout(Z.current),O(!1),k(!1),W(null),X(null),P(null)},Ee=(ne=!0)=>{clearTimeout(Z.current),ne&&y.current?.focus({preventScroll:!0});let le=H.current;if(!le||Ce())return it();k(!0);let me=le.offsetHeight;Q.current?.cancel(),Q.current=le.animate([{height:me+"px"},{height:y.current.offsetHeight+"px"}],{duration:$o,easing:jo,fill:"forwards"}),Q.current.onfinish=it,Z.current=setTimeout(it,$o*2.5)},Be=ne=>{if(!We(ne)||h)return;let le=_[ne],me=le.value!==I;if(t===void 0&&T(le.value),me&&i?.(le.value,le),!!b){if(A(ne),y.current?.focus({preventScroll:!0}),clearTimeout(Z.current),!me||Ce())return Ee();Z.current=setTimeout(Ee,Ml)}};(0,qe.useEffect)(()=>()=>clearTimeout(Z.current),[]);let dt=(ne=!1)=>{let le=y.current,me=H.current;if(!le||!me)return;let K=le.currentCSSZoom??1,te=le.closest("[data-janela]")?.getBoundingClientRect(),re=Na=>({top:Na.top/K,bottom:Na.bottom/K,left:Na.left/K,right:Na.right/K}),de={...re(le.getBoundingClientRect()),width:le.offsetWidth,height:le.offsetHeight},Le=re({top:Math.max(0,te?.top??0),bottom:Math.min(window.innerHeight,te?.bottom??1/0),left:Math.max(0,te?.left??0),right:Math.min(window.innerWidth,te?.right??1/0)}),et=de.height+J.current.scrollHeight,Gt=Le.bottom-de.top-Ga,fa=de.bottom-Le.top-Ga,wa=Gt<Math.min(et,de.height+160)&&fa>Gt,ka=Math.max(de.width,180),Vn=Math.min(et,de.height+El,Math.max(de.height+120,wa?fa:Gt));W(Na=>({sobe:wa,width:ka,height:Vn,rosto:de.height,rolavel:et>Vn+1&&(ne||Ce()||!!Na?.rolavel),left:Math.max(Le.left+Ga,de.left+ka<=Le.right-Ga?de.left:Math.min(de.right,Le.right-Ga)-ka),...wa?{bottom:window.innerHeight/K-de.bottom}:{top:de.top}}))};(0,qe.useLayoutEffect)(()=>{if(!b||h)return;let ne=H.current;ne&&"showPopover"in ne&&!ne.matches(":popover-open")&&ne.showPopover(),dt();let le=me=>{me?.target instanceof Node&&ne?.contains(me.target)||dt()};return window.addEventListener("resize",le),window.addEventListener("scroll",le,!0),()=>{window.removeEventListener("resize",le),window.removeEventListener("scroll",le,!0)}},[b,h]);let xt=!!F;(0,qe.useLayoutEffect)(()=>{if(!b||!xt||Ce())return;Q.current=H.current.animate([{height:F.rosto+"px"},{height:F.height+"px"}],{duration:Wo,easing:jo});let ne=setTimeout(()=>dt(!0),Wo);return()=>clearTimeout(ne)},[b,xt]),(0,qe.useEffect)(()=>{if(!b)return;let ne=le=>{!y.current?.contains(le.target)&&!H.current?.contains(le.target)&&Ee(!1)};return document.addEventListener("pointerdown",ne,!0),()=>document.removeEventListener("pointerdown",ne,!0)},[b]),(0,qe.useLayoutEffect)(()=>{if(!b)return;let ne=re=>J.current?.querySelector(`[data-index="${re}"]`),le=ne(w),me=ne(C);le&&P(le.offsetTop+(le.offsetHeight-Vo)/2),X(me?{top:me.offsetTop,height:me.offsetHeight}:null);let K=J.current,te=F?F.height-F.rosto:0;me&&te&&(me.offsetTop<K.scrollTop?K.scrollTop=me.offsetTop-2:me.offsetTop+me.offsetHeight>K.scrollTop+te&&(K.scrollTop=me.offsetTop+me.offsetHeight-te+10))},[b,xt,C,w]);let _t=ne=>{let le=Date.now(),me=U.current;me.texto=le-me.em>700?ne:me.texto+ne,me.em=le;let K=me.texto.toLowerCase(),te=b?C:w,re=_.length;for(let de=0;de<re;de++){let Le=(de+te+(K.length===1?1:0)+re)%re;if(We(Le)&&String(_[Le].label).toLowerCase().startsWith(K))return b?A(Le):Be(Le)}},pa=ne=>{if(c)return;let le=ne.key.length===1&&!ne.metaKey&&!ne.ctrlKey&&!ne.altKey;if(!b||h){["ArrowDown","ArrowUp","Enter"," "].includes(ne.key)?(ne.preventDefault(),De()):le&&_t(ne.key);return}let me={ArrowDown:()=>A(K=>ae(K,1)),ArrowUp:()=>A(K=>ae(K,-1)),Home:()=>A(ie()),PageUp:()=>A(ie()),End:()=>A(se()),PageDown:()=>A(se()),Enter:()=>Be(C),Escape:()=>{ne.stopPropagation(),Ee()}}[ne.key];me?(ne.preventDefault(),me()):ne.key===" "?(ne.preventDefault(),Date.now()-U.current.em<700?_t(" "):Be(C)):ne.key==="Tab"?Ee(!1):le&&_t(ne.key)},Yt=(0,Se.jsxs)(Se.Fragment,{children:[f?.icon&&(0,Se.jsx)("span",{className:"ui-selc__icon","aria-hidden":"true",children:f.icon}),(0,Se.jsx)("span",{className:"ui-selc__value","data-empty":f?void 0:"",title:typeof f?.label=="string"?f.label:void 0,children:f?f.label:E}),(0,Se.jsx)(Cl,{})]});return(0,Se.jsxs)("div",{className:["ui-selc",L].filter(Boolean).join(" "),"data-size":Nl.includes(l)?l:"md","data-open":b&&!h||void 0,"data-invalid":be||void 0,"data-disabled":c||void 0,children:[o!=null&&(0,Se.jsxs)("div",{className:"ui-selc__head",children:[(0,Se.jsx)("label",{className:"ui-selc__label",id:B,htmlFor:D,children:o}),u&&(0,Se.jsx)("span",{className:"ui-selc__optional",children:R("aui.optional")})]}),(0,Se.jsx)("button",{ref:ne=>{y.current=ne,typeof v=="function"?v(ne):v&&(v.current=ne)},id:D,type:"button",className:"ui-selc__trigger",role:"combobox","aria-haspopup":"listbox","aria-expanded":b&&!h,"aria-controls":N,"aria-activedescendant":b&&C>=0?g(C):void 0,"aria-label":M,"aria-labelledby":M?void 0:o!=null?B+" "+D:void 0,"aria-describedby":Ye?q:void 0,"aria-invalid":be||void 0,"aria-required":p||void 0,disabled:c,onClick:()=>b&&!h?Ee():De(),onKeyDown:pa,children:Yt}),d&&(0,Se.jsx)("input",{type:"hidden",name:d,value:I??""}),b&&(0,Se.jsxs)("div",{ref:H,className:"ui-selc__list",popover:"manual","data-up":F?.sobe||void 0,"data-saindo":h||void 0,"data-rolavel":F?.rolavel&&!h||void 0,style:F?{top:F.top,bottom:F.bottom,left:F.left,width:F.width,height:F.height}:{visibility:"hidden"},onPointerDown:ne=>ne.preventDefault(),children:[(0,Se.jsx)("div",{className:"ui-selc__rosto","aria-hidden":"true",style:{height:F?.rosto},onClick:()=>Ee(),children:Yt}),(0,Se.jsx)("div",{ref:J,className:"ui-selc__rola",id:N,role:"listbox","aria-labelledby":o!=null?B:void 0,"aria-label":o==null?M??E:void 0,children:(0,Se.jsxs)("span",{className:"ui-selc__corpo",role:"presentation",children:[(0,Se.jsx)("span",{className:"ui-selc__trilho","aria-hidden":"true"}),(0,Se.jsx)("span",{className:"ui-selc__marca","aria-hidden":"true","data-fora":V===null||w<0||void 0,style:{height:Vo,transform:`translateY(${V??0}px)`}}),$&&(0,Se.jsx)("span",{className:"ui-selc__glow","aria-hidden":"true",style:{transform:`translateY(${$.top}px)`,height:$.height}}),_.map((ne,le)=>(0,Se.jsxs)("span",{id:g(le),className:"ui-selc__option",role:"option","data-index":le,"aria-selected":le===w,"aria-disabled":ne.disabled||void 0,onPointerMove:()=>We(le)&&!h&&le!==C&&A(le),onClick:()=>Be(le),children:[ne.icon&&(0,Se.jsx)("span",{className:"ui-selc__icon","aria-hidden":"true",children:ne.icon}),(0,Se.jsxs)("span",{className:"ui-selc__text",children:[(0,Se.jsx)("span",{className:"ui-selc__option-label",children:ne.label}),ne.description&&(0,Se.jsx)("span",{className:"ui-selc__option-hint",children:ne.description})]})]},ne.value))]})})]}),Ye&&(0,Se.jsx)("p",{className:"ui-selc__message",id:q,"aria-live":mi(s)?"polite":void 0,children:Ye},mi(s)?"error":"hint")]})}var vt=j(ue(),1);var Mt=j(ee(),1),na=10,ia=12,Ko=13,Tl=620,za=(e,t,a)=>e+(t-e)*a,Ut=(e,t,a)=>Math.min(a,Math.max(t,e)),Sl=e=>1-(1-e)**4;function Ll(e,t,a){let i=e.length,n=[];for(let o=0;o<i;o++){let r=o?ia+na:0,s=0,u=0;for(;o+s<i&&(!s||u+e[o+s]+s*na<=t-r-(o+s+1<i?ia+na:0));)u+=e[o+s++];let l=o+s>=i,c=(t-r-(l?0:ia+na)-u-(s-1)*na)/s,d=r,p=e.map((m,L)=>{if(L<o)return{x:0,w:ia,h:ia,s:L===o-1?1:0};if(L>=o+s)return{x:t-ia,w:ia,h:ia,s:L===o+s?1:0};let M={x:d,w:m+c,h:a,s:1};return d+=M.w+na,M});if(n.push(Object.assign(p,{n:s})),l)break}return n}function Al({options:e,current:t,onPick:a,size:i,kind:n,disabled:o,className:r,aoCaber:s,...u}){let l=(0,vt.useRef)(null),c=(0,vt.useRef)(null);c.current??(c.current={p:0,alvo:0,L:[],nat:[],W:0,H:0,anim:0,roda:0,dedo:null,arrastou:!1});let d=e.findIndex(g=>g.value===t),p=(0,vt.useRef)(null);p.current={options:e,ativo:d,onPick:a,aoCaber:s};let m=()=>[...l.current.querySelectorAll(":scope > .ob-fil__opt")],L=()=>c.current.L.length-1,M=()=>{let{L:g,nat:E,W:x,H:T,p:I}=c.current,w=x-2*(ia+na);if(!g.length)return;let f=Ut(I,0,L()),b=Math.floor(f),O=Math.min(L(),b+1),h=f-b,k=I<0?-I*26:I>L()?(L()-I)*26:0;m().forEach((C,A)=>{let F=g[b][A],W=g[O][A];if(!F||!W)return;let V=za(F.w,W.w,h),P=za(F.h,W.h,h),$=za(F.s,W.s,h),X=Ut(V/E[A],0,1),y=C.firstElementChild,H=Ut(V/Math.min(E[A],w),0,1);C.style.width=`${V}px`,C.style.height=`${P}px`,C.style.transform=`translate(${za(F.x,W.x,h)+k}px, ${(T-P)/2}px) scale(${$})`,C.style.opacity=$<.02?"0":"1",C.style.pointerEvents=$<.5?"none":"",C.toggleAttribute("data-bolinha",H<.5),y.style.transform=`translate(-50%, -50%) scale(${X})`,y.style.opacity=Ut((H-.5)/.4,0,1)})},v=(g,E)=>{let x=c.current,T=x.p,I=performance.now();if(x.alvo=Ut(g,0,L()),cancelAnimationFrame(x.anim),E||Ce()||T===x.alvo){x.p=x.alvo,M();return}let w=f=>{let b=Ut((f-I)/Tl,0,1);x.p=za(T,x.alvo,Sl(b)),M(),b<1&&(x.anim=requestAnimationFrame(w))};x.anim=requestAnimationFrame(w)},_=(g,E)=>{let x=c.current,T=Math.round(x.alvo),I=x.L[T]?.n??1;if(g<0)return v(T,E);let w=Ut(g-1,0,L()),f=g<w+(x.L[w]?.n??1);v(g>T&&g<T+I-1?T:f?w:g,E)};(0,vt.useLayoutEffect)(()=>{let g=l.current,E=c.current,x=()=>{let w=g.clientWidth,f=g.clientHeight,b=m().map(k=>k.firstElementChild.offsetWidth+2*Ko);if(!w||!b.length)return;let O=parseFloat(getComputedStyle(g).getPropertyValue("--ob-fil-px"))||14;if(b.reduce((k,C)=>k+C-2*Ko+2*O,0)+(b.length-1)*na<=w)return p.current.aoCaber();if(w===E.W&&f===E.H&&b.join()===E.nat.join())return;let h=!E.L.length;Object.assign(E,{W:w,H:f,nat:b,L:Ll(b,w,f)}),E.alvo=Ut(Math.round(E.alvo),0,L()),h?_(p.current.ativo,!0):v(E.alvo,!0)};x();let T=0,I=new ResizeObserver(()=>{cancelAnimationFrame(T),T=requestAnimationFrame(x)});return I.observe(g),m().forEach(w=>I.observe(w.firstElementChild)),()=>{I.disconnect(),cancelAnimationFrame(T),cancelAnimationFrame(E.anim),clearTimeout(E.roda)}},[e.map(g=>g.value).join(`
`)]);let z=(0,vt.useRef)(t);(0,vt.useLayoutEffect)(()=>{z.current!==t&&(z.current=t,_(d),l.current.contains(document.activeElement)&&m()[d]?.focus({preventScroll:!0}))},[t]),(0,vt.useEffect)(()=>{let g=l.current,E=c.current,x=()=>{let b=Ut(Math.floor(E.p),0,L());return(E.L[b]?.[b]?.w??90)+na},T=b=>{E.arrastou=!1,!(b.button||o)&&(E.dedo={id:b.pointerId,x:b.clientX,u:b.clientX,t:b.timeStamp,v:0,anda:!1})},I=b=>{let O=E.dedo;if(!O||O.id!==b.pointerId)return;if(!O.anda){if(Math.abs(b.clientX-O.x)<6)return;O.anda=E.arrastou=!0,O.u=b.clientX,cancelAnimationFrame(E.anim);try{g.setPointerCapture(O.id)}catch{}}let h=b.clientX-O.u,k=E.p<0||E.p>L();O.v=za(O.v,h/Math.max(1,b.timeStamp-O.t),.5),O.u=b.clientX,O.t=b.timeStamp,E.p=Ut(E.p-h/x()/(k?3:1),-.7,L()+.7),M()},w=b=>{let O=E.dedo;!O||O.id!==b.pointerId||(E.dedo=null,O.anda&&v(Math.round(E.p-(b.timeStamp-O.t>80?0:O.v*2.2))))},f=b=>{let O=Math.abs(b.deltaX)>Math.abs(b.deltaY)?b.deltaX:b.shiftKey?b.deltaY:0;!O||o||(b.preventDefault(),cancelAnimationFrame(E.anim),E.p=Ut(E.p+O/x(),-.3,L()+.3),M(),clearTimeout(E.roda),E.roda=setTimeout(()=>v(Math.round(E.p)),130))};return g.addEventListener("pointerdown",T),g.addEventListener("pointermove",I),g.addEventListener("pointerup",w),g.addEventListener("pointercancel",w),g.addEventListener("wheel",f,{passive:!1}),()=>{g.removeEventListener("pointerdown",T),g.removeEventListener("pointermove",I),g.removeEventListener("pointerup",w),g.removeEventListener("pointercancel",w),g.removeEventListener("wheel",f)}},[o]);let D=(g,E)=>{if(!c.current.arrastou){if(g.detail&&g.currentTarget.hasAttribute("data-bolinha")){let x=Math.round(c.current.alvo),T=c.current.L[x].n;return v(E<x?x-T:x+Math.max(1,T-1))}a(e[E])}},N=g=>{let E=e.filter(f=>!f.disabled),x=E.findIndex(f=>f.value===t),T=E.length;if(!T||o)return;let I={ArrowRight:1,ArrowLeft:-1,...n==="tabs"?{}:{ArrowDown:1,ArrowUp:-1}}[g.key],w=I?E[(x+I+T)%T]:g.key==="Home"?E[0]:g.key==="End"?E[T-1]:null;w&&(g.preventDefault(),w.value===t?_(d):a(w),m()[e.indexOf(w)]?.focus({preventScroll:!0}))},B=n==="tabs",q=d>=0?d:e.findIndex(g=>!g.disabled);return(0,Mt.jsx)("div",{ref:l,className:["ob-fil",r].filter(Boolean).join(" "),"data-size":i,"data-disabled":o||void 0,role:B?"tablist":"radiogroup","aria-disabled":o||void 0,onKeyDown:N,...u,children:e.map((g,E)=>(0,Mt.jsx)("button",{type:"button",className:"ob-fil__opt",role:B?"tab":"radio","aria-checked":B?void 0:E===d,"aria-selected":B?E===d:void 0,"aria-controls":B?g.controls:void 0,"aria-label":g.ariaLabel,"data-active":E===d||void 0,disabled:g.disabled||o,tabIndex:E===q?0:-1,onClick:x=>D(x,E),onFocus:x=>x.currentTarget.matches(":focus-visible")&&_(E),children:(0,Mt.jsxs)("span",{className:"ob-fil__txt",children:[g.icon,(g.label??!g.icon)!==!1&&(0,Mt.jsx)("span",{className:"ob-fil__nome",children:g.label??String(g.value)}),g.count!=null&&g.count!==""&&(0,Mt.jsx)("small",{children:g.count}),g.badge]})},String(g.value)))})}function Pa(e){let{options:t,value:a,defaultValue:i,onChange:n,variant:o,fullWidth:r,size:s="md",kind:u="radio",disabled:l=!1,className:c}=e,d=!r&&o!=="tray"&&o!=="underline",p=(Array.isArray(t)?t:[]).filter((N,B,q)=>N&&N.value!=null&&q.findIndex(g=>g&&g.value===N.value)===B),[m,L]=(0,vt.useState)(()=>i??p.find(N=>!N.disabled)?.value),[M,v]=(0,vt.useState)(!1),_=(0,vt.useRef)(null),z=a!==void 0?a:m,D=N=>{N!==z&&(a===void 0&&L(N),n?.(N))};return(0,vt.useLayoutEffect)(()=>{if(!d||M)return;let N=_.current?.previousElementSibling?.querySelector?.(".ui-segc__scroller");if(!N)return;let B=()=>{N.clientWidth&&N.scrollWidth>N.clientWidth+1&&v(!0)};B();let q=new ResizeObserver(B);return q.observe(N),q.observe(N.firstElementChild),()=>q.disconnect()}),d?M?(0,Mt.jsx)(Al,{options:p,current:z,onPick:N=>!N.disabled&&D(N.value),size:s,kind:u,disabled:l,className:c,"aria-label":e["aria-label"],"aria-labelledby":e["aria-labelledby"],aoCaber:()=>v(!1)}):(0,Mt.jsxs)(Mt.Fragment,{children:[(0,Mt.jsx)(Ji,{...e,value:z,onChange:D}),(0,Mt.jsx)("i",{ref:_,hidden:!0})]}):(0,Mt.jsx)(Ji,{...e})}var va=j(ue(),1),ba=j(ee(),1);function Go(e){let{items:t,size:a="md",variant:i="buttons",disabled:n=!1,"aria-label":o,"aria-labelledby":r,className:s}=e,u=e.type==="single",l=(0,va.useMemo)(()=>{let g=new Set;return(Array.isArray(t)?t:[]).filter(E=>!E||E.value==null||g.has(String(E.value))?!1:(g.add(String(E.value)),!0))},[t]),c=a==="sm"||a==="lg"?a:"md",d=i==="tray"?"tray":"buttons",[p,m]=(0,va.useState)(()=>Yo(e.defaultValue)),L=e.value!==void 0,M=L?Yo(e.value):p,v=(0,va.useRef)(null),[_,z]=(0,va.useState)(null),D=g=>{let E=l.find(I=>I.value===g);if(!E||E.disabled||n)return;let x=M.includes(g),T=u?x?[]:[g]:l.map(I=>I.value).filter(I=>I===g?!x:M.includes(I));L||m(T),e.type==="single"?e.onChange?.(T[0]??null):e.onChange?.(T)},N=l.filter(g=>!g.disabled&&!n),B=N.find(g=>g.value===_)?.value??N.find(g=>M.includes(g.value))?.value??N[0]?.value,q=g=>{if(!N.length||g.altKey||g.ctrlKey||g.metaKey)return;let E=Array.from(v.current?.querySelectorAll(":scope > .ui-tglc__item:not(:disabled)")??[]),x=E.indexOf(document.activeElement);if(x<0)return;let T=v.current?getComputedStyle(v.current).direction==="rtl":!1,I=T?"ArrowLeft":"ArrowRight",w=T?"ArrowRight":"ArrowLeft",f=-1;g.key===I||g.key==="ArrowDown"?f=(x+1)%E.length:g.key===w||g.key==="ArrowUp"?f=(x-1+E.length)%E.length:g.key==="Home"?f=0:g.key==="End"&&(f=E.length-1),!(f<0)&&(g.preventDefault(),E[f].focus())};return(0,ba.jsxs)("div",{ref:v,role:"group","aria-label":o,"aria-labelledby":r,"aria-disabled":n||void 0,className:["ui-tglc",s].filter(Boolean).join(" "),"data-size":c,"data-variant":d,"data-disabled":n||void 0,onKeyDown:q,children:[(0,ba.jsx)("style",{href:"ui-toggle-group-clean",precedence:"default",children:Rl}),l.map(g=>{let E=M.includes(g.value),x=g.label??(g.icon?null:String(g.value)),T=x==null;return(0,ba.jsxs)("button",{type:"button",className:"ui-tglc__item","aria-pressed":E,"aria-label":g.ariaLabel,title:T?g.ariaLabel:void 0,"data-icon-only":T||void 0,disabled:g.disabled||n,tabIndex:g.value===B?0:-1,onFocus:()=>z(g.value),onClick:()=>D(g.value),children:[g.icon!=null&&(0,ba.jsx)("span",{className:"ui-tglc__icon","aria-hidden":"true",children:g.icon}),x!=null&&(0,ba.jsx)("span",{className:"ui-tglc__label",dir:"auto",children:x})]},String(g.value))})]})}function Yo(e){return Array.isArray(e)?e.filter(t=>t!=null):e==null?[]:[e]}var Rl=`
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
`;var Xa="http://www.w3.org/2000/svg",cn=(e,t,a,i)=>n=>{if(n<=0)return 0;if(n>=1)return 1;let o=0,r=1,s=n;for(let u=0;u<22;u++)s=(o+r)/2,3*(1-s)**2*s*e+3*(1-s)*s*s*a+s**3<n?o=s:r=s;return 3*(1-s)**2*s*t+3*(1-s)*s*s*i+s**3},zl=[cn(.4,.1,.2,1),.7],Pl=[cn(.5,0,.2,1),.7],Il=[cn(.4,0,.5,1),.55],Xo=[zl,Pl,Il],hi={repouso:{comp:.18,giro:.1},espera:{comp:.27,giro:1/.6}},Dl=.5,sn={menor:90,maior:170,passo:1.1},Bl=.15,Hl=.45,Fl=0,Zo=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Ol=e=>(1-(1-Math.min(1,e))**3)/3;function Tt(e,t,{direto:a=!1,prende:i=!1,chapado:n=!1,comeco:o=0,ritmo:r=[1,1,1]}={}){let s=[],u=e.map(f=>{let b=document.createElementNS(Xa,"svg"),O=document.createElementNS(Xa,t().raio?"circle":"line");if(b.setAttribute("class","ob-traco"),b.setAttribute("aria-hidden","true"),b.setAttribute("focusable","false"),!n){let h=document.createElementNS(Xa,"linearGradient"),k="ob-luz-"+ ++Fl,C=!!t().raio;h.id=k,h.setAttribute("gradientUnits","userSpaceOnUse"),C||h.setAttribute("spreadMethod","repeat");for(let F=0;F<=12;F++){let W=F/12,V=C?(2*W-1)**2:Math.cos(Math.PI*W)**2,P=document.createElementNS(Xa,"stop");P.setAttribute("offset",W.toFixed(4)),P.setAttribute("stop-color","currentColor"),P.falta=(1-Dl)*(1-V),h.append(P)}let A=document.createElementNS(Xa,"defs");A.append(h),b.append(A),O.style.stroke=`url(#${k})`,s.push(h)}return b.append(O),f.append(b),O}),l=0,c=0,d=0,p=null,m="",L=0,M=0,v=0,_=0,z=0,D=0,N=-1,B=0,q=()=>!n&&(!!hi[m]&&!Zo()||B>0),g=()=>!n&&(B>0||D!==(q()?1:0)),E=()=>{let f=t();D!==N&&(N=D,s.forEach(b=>[...b.children].forEach(O=>O.setAttribute("stop-opacity",(1-D*O.falta).toFixed(3))))),u.forEach((b,O)=>{let h=Math.max(0,Math.min(1,c*u.length-O));if(b.style.visibility=h<.004?"hidden":"visible",b.setAttribute("stroke-width",f.grosso),f.raio){let k=f.centro,C=2*Math.PI*f.raio;if(b.setAttribute("cx",k),b.setAttribute("cy",k),b.setAttribute("r",f.raio),b.setAttribute("transform",`rotate(${(l%1*360-90+o).toFixed(2)} ${k} ${k})`),s[O]){let A=f.raio*Math.SQRT1_2;s[O].setAttribute("x1",k-A),s[O].setAttribute("y1",k+A),s[O].setAttribute("x2",k+A),s[O].setAttribute("y2",k-A),s[O].setAttribute("gradientTransform",`rotate(${(90-l%1*360).toFixed(2)} ${k} ${k})`)}h>.9995?b.removeAttribute("stroke-dasharray"):b.setAttribute("stroke-dasharray",(h*C).toFixed(2)+" "+C.toFixed(2))}else{if(s[O]){let A=f.comprimento+4,F=Math.max(sn.menor,Math.min(sn.maior,A*u.length/2));s[O].setAttribute("x1",0),s[O].setAttribute("x2",F),s[O].setAttribute("y1",0),s[O].setAttribute("y2",0),s[O].setAttribute("gradientTransform",`translate(${(z*F-O*A).toFixed(2)} 0)`)}let k=f.borda,C=f.fim??k;b.setAttribute("y1",f.alto/2),b.setAttribute("y2",f.alto/2),b.setAttribute("x1",k),b.setAttribute("x2",(k+Math.max(.01,(f.comprimento-C-k)*h+(f.fim?(C-k)*(1-h):0))).toFixed(2))}})},x=f=>{let{de:b,para:O,curva:h,dura:k}=p,C=f/k,A=h(C);if(c=b.comp+(O.comp-b.comp)*A,O.giro){let F=b.comp?Math.min(1,f/.3):1;d=b.giro+(O.giro-b.giro)*F}else{let F=b.giro*k;l=b.ini+F*Ol(C)+(O.ini-b.ini-F/3)*A,d=C>=1?0:b.giro*(1-Math.min(1,C))**2}},T=()=>{L||(v=0,L=requestAnimationFrame(w))},I=()=>{if(clearTimeout(M),p){let f=p.para;c=f.comp,l=f.giro?0:f.ini,d=0}l%=1,p=null,E(),g()&&T()},w=f=>{L=0,_++;let b=v?Math.min(.1,(f-v)/1e3):0;if(v=f,p&&(p.s+=b,x(p.s),p.s>=Math.max(p.dura,.3))){let O=p.para;if(!O.giro)return I();p=null,d=O.giro}d&&(!p||p.para.giro)&&(l+=d*b),g()&&(B=Math.max(0,B-b),z=(z+sn.passo*b)%1,D=q()?Math.min(1,D+b/Bl):Math.max(0,D-b/Hl)),E(),(p||d||g())&&(L=requestAnimationFrame(w))};return{desenha:E,vai(f){if(f===m)return;m=f;let b=f==="cheio"?1:f==="nada"?0:hi[f]?.comp??Math.max(0,Math.min(1,f)),O=b<c?2:hi[f]?0:1,h=Xo[O][0],k=Xo[O][1]*r[O],C=l+d*k/3,A={comp:b,giro:hi[f]?.giro??0,ini:f==="nada"||i?C:Math.ceil(C-1e-6)};if(p={de:{ini:l,comp:c,giro:d},para:A,curva:h,dura:k,s:0},Zo()||document.hidden)return B=0,D=q()?1:0,I();if(B=a?.35:k,a)return I();T();let F=_;clearTimeout(M),M=setTimeout(()=>{_===F&&(B=0,D=q()?1:0,I())},600)},fim(){cancelAnimationFrame(L),clearTimeout(M),u.forEach(f=>f.parentNode.remove())}}}var la=null,nt=null,Qo=0,pn=0,un=null,ln=e=>(e??"").replace(/\s+/g," ").trim(),ql=e=>[e,...e.querySelectorAll("*")].some(t=>t.scrollWidth>t.clientWidth+1&&t.clientWidth>0&&getComputedStyle(t).overflowX!=="visible"),Wl=(e,t)=>ln(e.textContent).includes(ln(t))&&!ql(e);function Jo(e){let t=e.getAttribute("title");e.removeAttribute("title"),e.dataset.dica=t,t&&!e.hasAttribute("aria-label")&&!e.hasAttribute("aria-labelledby")&&!ln(e.textContent)&&e.setAttribute("aria-label",t)}function er(e){let t=e.getBoundingClientRect(),a=nt.offsetWidth,i=nt.offsetHeight,n=10,o=8,r=t.top-n-i>=o;nt.dataset.side=r?"top":"bottom",nt.style.top=Math.round(r?t.top-n-i:t.bottom+n)+"px",nt.style.left=Math.round(Math.min(Math.max(o,t.left+t.width/2-a/2),document.documentElement.clientWidth-o-a))+"px"}function $l(){let e=la,t=e?.dataset.dica;!t||!e.isConnected||Wl(e,t)||e.getAttribute("aria-expanded")==="true"||(nt=document.createElement("span"),nt.className="ui-tipc ob-nota",nt.setAttribute("popover","manual"),nt.setAttribute("aria-hidden","true"),Date.now()<pn&&(nt.dataset.instant=""),nt.textContent=t,(e.closest(".ob")??document.body).appendChild(nt),nt.showPopover?.(),er(e))}function gi(){clearTimeout(Qo),nt&&(nt.remove(),nt=null,pn=Date.now()+300)}function dn(){gi(),un?.disconnect(),la=null}function jl(e){la&&!(la.isConnected&&la.contains(e.target))&&dn();let t=e.target.closest?.("[title], [data-dica]");if(!(!t||t===la||!t.closest(".ob"))){la&&dn();for(let a=t;a&&a.nodeType===1;a=a.parentElement)a.hasAttribute("title")&&Jo(a);e.pointerType==="touch"||t.closest(".ob-dica")||(la=t,un=new MutationObserver(()=>{t.hasAttribute("title")&&(Jo(t),nt&&(nt.textContent=t.dataset.dica,er(t)))}),un.observe(t,{attributes:!0,attributeFilter:["title"]}),Qo=setTimeout($l,Date.now()<pn?0:500))}}typeof document=="object"&&typeof document.addEventListener=="function"&&typeof MutationObserver=="function"&&!globalThis.__obDica&&(globalThis.__obDica=!0,document.addEventListener("pointerover",jl,!0),document.documentElement?.addEventListener("pointerleave",dn),document.addEventListener("pointerdown",gi,!0),document.addEventListener("scroll",gi,!0),document.addEventListener("keydown",gi,!0));var fn="data-ponteiro",Vl=["Shift","Control","Alt","Meta","CapsLock"];if(typeof document<"u"){let e=document.documentElement;e.setAttribute(fn,""),addEventListener("pointerdown",()=>e.setAttribute(fn,""),!0),addEventListener("keydown",t=>{!Vl.includes(t.key)&&!t.metaKey&&!t.ctrlKey&&e.removeAttribute(fn)},!0)}var S=j(ee(),1),Ke={search:()=>(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("circle",{cx:"11",cy:"11",r:"6.5"}),(0,S.jsx)("path",{d:"m20 20-4.2-4.2"})]}),key:()=>(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("circle",{cx:"8",cy:"15.5",r:"4"}),(0,S.jsx)("path",{d:"M11 12.5 20 3.5M16 7.5l3 3M13.5 10l2 2"})]}),lock:()=>(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("rect",{x:"5",y:"11",width:"14",height:"10",rx:"2.5"}),(0,S.jsx)("path",{d:"M8 11V8a4 4 0 0 1 8 0v3"})]}),card:()=>(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2.5"}),(0,S.jsx)("path",{d:"M3 10h18M7 15h4"})]}),note:()=>(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("path",{d:"M7 3h8l4 4v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"}),(0,S.jsx)("path",{d:"M9 11h6M9 15h4"})]}),identity:()=>(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2.5"}),(0,S.jsx)("circle",{cx:"9",cy:"11",r:"2"}),(0,S.jsx)("path",{d:"M6 16a3 3 0 0 1 6 0M15 10h3M15 14h3"})]}),person:()=>(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("circle",{cx:"12",cy:"8",r:"3.5"}),(0,S.jsx)("path",{d:"M5 20a7 7 0 0 1 14 0"})]}),passkey:()=>(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("circle",{cx:"9",cy:"8",r:"3.5"}),(0,S.jsx)("path",{d:"M2.5 20a6.5 6.5 0 0 1 10-5.4"}),(0,S.jsx)("circle",{cx:"18",cy:"13",r:"2.5"}),(0,S.jsx)("path",{d:"M18 15.5V21l1.5-1.5"})]}),terminal:()=>(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2.5"}),(0,S.jsx)("path",{d:"m7 10 3 2.5L7 15M12.5 15H17"})]}),copy:()=>(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("rect",{x:"8",y:"8",width:"12",height:"12",rx:"2.5"}),(0,S.jsx)("path",{d:"M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"})]}),eye:()=>(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}),(0,S.jsx)("circle",{cx:"12",cy:"12",r:"3"})]}),"eye-off":()=>(0,S.jsx)(S.Fragment,{children:(0,S.jsx)("path",{d:"M4 4l16 16M10 5.7a9.4 9.4 0 0 1 2-.2c6 0 9.500 6.500 9.500 6.500a15.800 15.800 0 0 1-2.700 3.400M6.400 7.500A15.600 15.600 0 0 0 2.500 12S6 18.500 12 18.500a9.300 9.300 0 0 0 3.600-.700"})}),refresh:()=>(0,S.jsx)(S.Fragment,{children:(0,S.jsx)("path",{d:"M20 11a8 8 0 0 0-14.500-3.500L4 9M4 4v5h5M4 13a8 8 0 0 0 14.500 3.500L20 15M20 20v-5h-5"})}),star:()=>(0,S.jsx)(S.Fragment,{children:(0,S.jsx)("path",{d:"m12 3.500 2.600 5.300 5.900.900-4.300 4.100 1 5.800L12 16.900l-5.200 2.700 1-5.800L3.500 9.700l5.900-.900z"})}),shield:()=>(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("path",{d:"M12 3 5 6v5.500c0 4.300 2.900 7.900 7 9.500 4.100-1.600 7-5.200 7-9.500V6z"}),(0,S.jsx)("path",{d:"m9 12 2.200 2.200L15 10.500"})]}),plus:()=>(0,S.jsx)(S.Fragment,{children:(0,S.jsx)("path",{d:"M12 5v14M5 12h14"})}),"chevron-down":()=>(0,S.jsx)(S.Fragment,{children:(0,S.jsx)("path",{d:"m6 9 6 6 6-6"})}),back:()=>(0,S.jsx)(S.Fragment,{children:(0,S.jsx)("path",{d:"m15 6-6 6 6 6"})}),settings:()=>(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("circle",{cx:"12",cy:"12",r:"3"}),(0,S.jsx)("path",{d:"M12 2.5v3M12 18.5v3M21.5 12h-3M5.5 12h-3M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1M18.7 18.7l-2.1-2.1M7.4 7.4 5.3 5.3"})]}),vault:()=>(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2.5"}),(0,S.jsx)("circle",{cx:"12",cy:"12",r:"3"}),(0,S.jsx)("path",{d:"M12 9V7.500M12 16.500V15"})]}),open:()=>(0,S.jsx)(S.Fragment,{children:(0,S.jsx)("path",{d:"M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"})}),alert:()=>(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("path",{d:"M12 4 2.500 20h19z"}),(0,S.jsx)("path",{d:"M12 10v4.500M12 17.500v.100"})]}),check:()=>(0,S.jsx)(S.Fragment,{children:(0,S.jsx)("path",{d:"m5 12.500 4.500 4.500L19 7.500"})}),backspace:()=>(0,S.jsx)(S.Fragment,{children:(0,S.jsx)("path",{d:"M9 5.500h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9a2 2 0 0 1-1.560-.75L3 12l4.440-5.750A2 2 0 0 1 9 5.500zM11.700 9.700l4.600 4.600M16.300 9.700l-4.600 4.600"})}),x:()=>(0,S.jsx)(S.Fragment,{children:(0,S.jsx)("path",{d:"M6 6l12 12M18 6 6 18"})}),minus:()=>(0,S.jsx)(S.Fragment,{children:(0,S.jsx)("path",{d:"M5 12h14"})}),square:()=>(0,S.jsx)(S.Fragment,{children:(0,S.jsx)("rect",{x:"5",y:"5",width:"14",height:"14",rx:"1.500"})}),fingerprint:()=>(0,S.jsx)(S.Fragment,{children:(0,S.jsx)("path",{d:"M7 4.800A9 9 0 0 1 21 12v2M3.600 9A9 9 0 0 0 3 12v3M8 19a8 8 0 0 1-.500-3v-4a4.500 4.500 0 0 1 9 0v2a12 12 0 0 1-1 5M12 12v3a10 10 0 0 0 .800 4"})}),face:()=>(0,S.jsx)(S.Fragment,{children:(0,S.jsx)("path",{d:"M3.5 8V6.5a3 3 0 0 1 3-3H8M16 3.5h1.5a3 3 0 0 1 3 3V8M20.5 16v1.5a3 3 0 0 1-3 3H16M8 20.5H6.5a3 3 0 0 1-3-3V16M8 8.8v1.5M16 8.8v1.5M12.4 9v3.4a.8.8 0 0 1-.8.8h-.3M8.7 15.8a4.7 4.7 0 0 0 6.6 0"})}),share:()=>(0,S.jsx)(S.Fragment,{children:(0,S.jsx)("path",{d:"M12 15V3.500M8 7l4-3.500L16 7M5 12v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"})}),edit:()=>(0,S.jsx)(S.Fragment,{children:(0,S.jsx)("path",{d:"M4 20h4L19 9l-4-4L4 16zM13.500 6.500l4 4"})}),all:()=>(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("rect",{x:"3",y:"3",width:"7.500",height:"7.500",rx:"2"}),(0,S.jsx)("rect",{x:"13.500",y:"3",width:"7.500",height:"7.500",rx:"2"}),(0,S.jsx)("rect",{x:"3",y:"13.500",width:"7.500",height:"7.500",rx:"2"}),(0,S.jsx)("rect",{x:"13.500",y:"13.500",width:"7.500",height:"7.500",rx:"2"})]}),wand:()=>(0,S.jsx)(S.Fragment,{children:(0,S.jsx)("path",{d:"M4 20 15 9M13 7l4 4M17.500 3v3M16 4.500h3M20 10v2M19 11h2"})}),archive:()=>(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("rect",{x:"3",y:"4",width:"18",height:"5",rx:"1.500"}),(0,S.jsx)("path",{d:"M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4"})]}),trash:()=>(0,S.jsx)(S.Fragment,{children:(0,S.jsx)("path",{d:"M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M10 11v6M14 11v6"})}),tag:()=>(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("path",{d:"M3 12V5a2 2 0 0 1 2-2h7l9 9-9 9z"}),(0,S.jsx)("circle",{cx:"8",cy:"8",r:"1.500"})]}),people:()=>(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("circle",{cx:"9",cy:"8",r:"3.500"}),(0,S.jsx)("path",{d:"M2.500 20a6.500 6.500 0 0 1 13 0M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.500a6.500 6.500 0 0 1 3.500 5.500"})]}),history:()=>(0,S.jsx)(S.Fragment,{children:(0,S.jsx)("path",{d:"M3.500 12a8.500 8.500 0 1 0 2.700-6.200L3.500 8M3.500 3.500V8H8M12 7.500V12l3 2"})}),link:()=>(0,S.jsx)(S.Fragment,{children:(0,S.jsx)("path",{d:"M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"})}),globe:()=>(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("circle",{cx:"12",cy:"12",r:"9"}),(0,S.jsx)("path",{d:"M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"})]}),download:()=>(0,S.jsx)(S.Fragment,{children:(0,S.jsx)("path",{d:"M12 3.500V15M8 11.500l4 3.500 4-3.500M5 20h14"})}),device:()=>(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("rect",{x:"3",y:"4",width:"18",height:"12",rx:"2"}),(0,S.jsx)("path",{d:"M8 20h8M12 16v4"})]}),bolt:()=>(0,S.jsx)(S.Fragment,{children:(0,S.jsx)("path",{d:"M13 3 5 13.500h6L10 21l8-10.500h-6z"})}),ship:()=>(0,S.jsx)(S.Fragment,{children:(0,S.jsx)("path",{d:"M12 3.600 18.600 20 12 16.600 5.400 20z",fill:"currentColor"})}),snake:()=>(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("path",{d:"M4 19.500h11.500a3.750 3.750 0 0 0 0-7.500h-7a3.750 3.750 0 0 1 0-7.500H16"}),(0,S.jsx)("circle",{cx:"19",cy:"4.500",r:"1.800",fill:"currentColor"})]}),volume:()=>(0,S.jsx)(S.Fragment,{children:(0,S.jsx)("path",{d:"M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9.200a4 4 0 0 1 0 5.600M18 6.700a7.500 7.500 0 0 1 0 10.600"})}),"volume-off":()=>(0,S.jsx)(S.Fragment,{children:(0,S.jsx)("path",{d:"M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"})}),more:()=>(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("circle",{cx:"5",cy:"12",r:"1.200"}),(0,S.jsx)("circle",{cx:"12",cy:"12",r:"1.200"}),(0,S.jsx)("circle",{cx:"19",cy:"12",r:"1.200"})]}),clip:()=>(0,S.jsx)(S.Fragment,{children:(0,S.jsx)("path",{d:"M20 11.500 12.500 19a5 5 0 0 1-7-7L13 4.500a3.500 3.500 0 0 1 5 5L10.500 17a2 2 0 0 1-3-3L14 7.500"})}),fill:()=>(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("rect",{x:"2",y:"5.5",width:"20",height:"13",rx:"4"}),(0,S.jsx)("circle",{cx:"7.500",cy:"12",r:"1.300",fill:"currentColor",stroke:"none"}),(0,S.jsx)("circle",{cx:"11.700",cy:"12",r:"1.300",fill:"currentColor",stroke:"none"}),(0,S.jsx)("path",{d:"M16.500 9.500v5"})]}),scan:()=>(0,S.jsx)(S.Fragment,{children:(0,S.jsx)("path",{d:"M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M4 12h16"})}),"arrow-right":()=>(0,S.jsx)(S.Fragment,{children:(0,S.jsx)("path",{d:"M5 12h14M13 6l6 6-6 6"})}),bell:()=>(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("path",{d:"M6 15.500V10a6 6 0 0 1 12 0v5.500l1.500 1.500h-15z"}),(0,S.jsx)("path",{d:"M10 20h4"})]}),pin:()=>(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("path",{d:"M12 21c-4-4.400-6.500-7.700-6.500-11.500a6.500 6.500 0 0 1 13 0c0 3.800-2.500 7.100-6.500 11.500z"}),(0,S.jsx)("circle",{cx:"12",cy:"9.5",r:"2.3"})]}),camera:()=>(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("path",{d:"M5.500 7.300h2.200L9.300 5h5.400l1.600 2.300h2.200A2.500 2.500 0 0 1 21 9.800v6.700a2.500 2.500 0 0 1-2.500 2.500h-13A2.500 2.500 0 0 1 3 16.500V9.800a2.500 2.500 0 0 1 2.500-2.500z"}),(0,S.jsx)("circle",{cx:"12",cy:"12.8",r:"3.2"})]}),sun:()=>(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("circle",{cx:"12",cy:"12",r:"4"}),(0,S.jsx)("path",{d:"M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M18.400 5.600 17 7M7 17l-1.400 1.400"})]}),moon:()=>(0,S.jsx)(S.Fragment,{children:(0,S.jsx)("path",{d:"M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z"})})},bi={search:[.25,.25],key:[0,-.5],lock:[0,.5],person:[0,.25],passkey:[-.5,.75],check:[0,.24],fingerprint:[0,-.86],share:[0,-.23],edit:[-.51,.5],wand:[.5,-.49],trash:[-.07,.5],people:[0,.25],download:[.04,-.25],bolt:[-.5,0],clip:[.25,-.27],moon:[-.34,.34]};var ir=j(ue(),1),Y=j(ee(),1);function ot({name:e,size:t=16,...a}){let i=Ke[e];if(!i)return null;let[n,o]=bi[e]??[0,0];return(0,Y.jsx)("svg",{width:t,height:t,viewBox:`${n} ${o} 24 24`,fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",...a,children:i()},e)}var nr=Object.keys(Ke),Za=(e,t)=>e==="blipen"?(0,Y.jsx)(hn,{size:t??14}):typeof e=="string"?(0,Y.jsx)(ot,{name:e,size:t}):e,Ul=e=>{e.preventDefault(),e.stopPropagation()};function mn({icon:e,iconRight:t,loading:a,onClick:i,...n}){let o=a?{"data-loading":!0,"aria-busy":!0,"aria-disabled":!0}:null;return(0,Y.jsx)(Nt,{icon:a&&e?(0,Y.jsx)(gn,{size:18}):Za(e),iconRight:Za(t),onClick:a?Ul:i,...n,...o})}function or({icon:e,...t}){return(0,Y.jsx)(Pt,{icon:Za(e),...t})}function rr({children:e,...t}){let a=(0,xe.isValidElement)(e)?e:ir.Children.toArray(e)[0]??e,i=(0,xe.isValidElement)(a)&&typeof a.type!="string";return(0,Y.jsx)(Bo,{...t,children:i?(0,Y.jsx)("span",{className:"ob-dica",children:a}):a})}function sr({icon:e,...t}){return(0,Y.jsx)(Ca,{icon:Za(e,12),...t})}function cr({icon:e,...t}){return(0,Y.jsx)(wo,{icon:e===void 0?void 0:Za(e,20),...t})}var Kl=260,tr=e=>e!=null&&typeof e!="boolean"&&e!=="";function xa(e){return function(a){let{error:i,hint:n,className:o}=a,r=tr(i),s=(0,xe.useRef)(null),[u,l]=(0,xe.useState)(r),[c,d]=(0,xe.useState)(!1);return r&&(s.current=i),u!==r&&(l(r),d(u&&!r&&!i&&!tr(n))),(0,xe.useEffect)(()=>{if(!c)return;let p=setTimeout(()=>d(!1),Kl);return()=>clearTimeout(p)},[c]),(0,Y.jsx)(e,{...a,error:c?s.current:i,className:[o,c&&"ob-fechando"].filter(Boolean).join(" ")||void 0})}}var Yl=xa(Do),ur=xa(Io),lr=xa(Uo),dr=xa(Co),pr=xa(Po),fr=xa(ko),mr=xa(co);function hr({prefixIcon:e,suffixIcon:t,prefix:a,suffix:i,...n}){return(0,Y.jsx)(Yl,{prefix:e?(0,Y.jsx)(ot,{name:e}):a,suffix:t?(0,Y.jsx)(ot,{name:t}):i,...n})}function gr(e){let t=(0,xe.useRef)(null),a=e.type==="single"&&e.variant==="tray";return(0,xe.useLayoutEffect)(()=>{let i=t.current?.querySelector(".ui-tglc");if(!a||!i)return;let n=document.createElement("span");n.className="ob-peca",n.setAttribute("aria-hidden","true");let o=null,r=()=>{let l=i.querySelector('.ui-tglc__item[aria-pressed="true"]');if(!l){n.dataset.fora="",o=null;return}let c=l.offsetLeft,d=i.clientWidth-c-l.offsetWidth;n.dataset.lado=o===null?"":c>o?"direita":c<o?"esquerda":n.dataset.lado,n.style.left=c+"px",n.style.right=d+"px",delete n.dataset.fora,o=c};i.dataset.desliza="",i.append(n),r();let s=new MutationObserver(r),u=new ResizeObserver(r);return s.observe(i,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["aria-pressed"]}),u.observe(i),()=>{s.disconnect(),u.disconnect(),n.remove(),delete i.dataset.desliza}},[a]),(0,Y.jsx)("span",{ref:t,style:{display:"contents"},children:(0,Y.jsx)(Go,{...e})})}function hn({size:e=16,...t}){return(0,Y.jsxs)("svg",{viewBox:"8 6 31.5 36",width:e*31.5/36,height:e,fill:"currentColor",role:"img","aria-label":"Blipen",style:{display:"block",flex:"none"},...t,children:[(0,Y.jsx)("rect",{x:"8",y:"6",width:"12",height:"36",rx:"3"}),(0,Y.jsx)("path",{d:"M25 6h5a8 8 0 0 1 0 16h-5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z",opacity:".42"}),(0,Y.jsx)("path",{d:"M25 25h6a8.5 8.5 0 0 1 0 17h-6a2 2 0 0 1-2-2V27a2 2 0 0 1 2-2z"})]})}function br({initial:e,icon:t,src:a,size:i="md"}){let n=i==="lg"?30:i==="sm"?18:22,o="ob-tile ob-tile--mark"+(i!=="md"?" ob-tile--"+i:"");return(0,Y.jsx)("span",{className:o,"aria-hidden":"true",children:a?(0,Y.jsx)("img",{src:a,alt:"",width:n,height:n}):t?(0,Y.jsx)(ot,{name:t,size:n}):e})}function vr(e,t,a){let i=(0,xe.useRef)(null);(0,xe.useLayoutEffect)(()=>{let n=i.current=a(e.current),o=new ResizeObserver(()=>n.desenha());return o.observe(e.current),()=>{o.disconnect(),n.fim(),i.current=null}},[]),(0,xe.useLayoutEffect)(()=>{i.current?.vai(t)},[t])}function xi({destino:e,size:t,raio:a,grosso:i,classe:n="",prende:o,chapado:r,ritmo:s}){let u=(0,xe.useRef)(null);return vr(u,e,l=>Tt([l],()=>({raio:a,grosso:i,centro:t/2}),{prende:o,chapado:r,ritmo:s})),(0,Y.jsx)("span",{ref:u,className:"ob-anel "+n,"aria-hidden":"true",style:{"--anel":t+"px"}})}function gn({size:e=18,label:t,className:a,...i}){return(0,Y.jsx)("span",{...i,className:["ob-giro",a].filter(Boolean).join(" "),...t?{role:"status","aria-label":t}:{"aria-hidden":!0},children:(0,Y.jsx)(xi,{destino:"espera",size:e,raio:e*.36,grosso:Math.max(2,e*.11)},e)})}var xr=e=>({comprimento:e.clientWidth,alto:e.clientHeight,grosso:4,borda:e.clientHeight/2});function _r({value:e,max:t=100,label:a,valueText:i,showValue:n=!0,hint:o,className:r,"aria-label":s,...u}){he();let l=(0,xe.useRef)(null),c=(0,xe.useId)(),d=Number(t)>0?Number(t):100,p=e==null||e===""||Number.isNaN(Number(e)),m=p?0:Math.max(0,Math.min(1,Number(e)/d)),L=i??Fe(m,{style:"percent",maximumFractionDigits:0});return vr(l,p?"nada":m,M=>Tt([M],()=>xr(M))),(0,Y.jsxs)("div",{...u,className:["ob-barra",r].filter(Boolean).join(" "),"data-espera":p||void 0,children:[a!=null&&(0,Y.jsxs)("div",{className:"ob-barra__topo",children:[(0,Y.jsx)("span",{id:c,children:a}),n&&!p&&(0,Y.jsx)("span",{className:"ob-barra__valor","aria-hidden":"true",children:L})]}),(0,Y.jsx)("div",{ref:l,className:"ob-barra__trilho",role:"progressbar","aria-label":a==null?s:void 0,"aria-labelledby":a!=null?c:void 0,"aria-valuemin":0,"aria-valuemax":d,"aria-valuenow":p?void 0:Math.max(0,Math.min(d,Number(e))),"aria-valuetext":p?void 0:String(L),"aria-describedby":o!=null?c+"-dica":void 0}),o!=null&&(0,Y.jsx)("p",{id:c+"-dica",className:"ob-barra__dica",children:o})]})}function yr(e){let t=(0,xe.useRef)(null);return(0,xe.useLayoutEffect)(()=>{let a=t.current.querySelector(".ui-progressc__bar"),i=Tt([a],()=>xr(a)),n=()=>i.vai(Number(a.getAttribute("aria-valuenow"))/(Number(a.getAttribute("aria-valuemax"))||1));n();let o=new MutationObserver(n),r=new ResizeObserver(()=>i.desenha());return o.observe(a,{attributes:!0,attributeFilter:["aria-valuenow","aria-valuemax"]}),r.observe(a),()=>{o.disconnect(),r.disconnect(),i.fim()}},[]),(0,Y.jsx)("div",{ref:t,className:"ob-etapas",children:(0,Y.jsx)(Lo,{...e})})}function wr({value:e,max:t=100,caption:a,state:i="idle",icon:n="fingerprint",label:o,onClick:r}){let s=e!=null,u=s?Math.min(1,Math.max(0,Number(e)/Number(t)||0)):i==="done"?"cheio":i==="reading"?"espera":"repouso",l=(0,Y.jsx)(xi,{destino:u,size:184,raio:80,grosso:4.6,classe:"ob-anel--dial"});return s?(0,Y.jsxs)("div",{className:"ob-dial ob-dial--gauge",role:"img","aria-label":o??e+" / "+t,children:[l,(0,Y.jsxs)("span",{className:"ob-dial__knob",children:[(0,Y.jsx)("strong",{children:e},e),a?(0,Y.jsx)("small",{children:a}):null]})]}):(0,Y.jsxs)("button",{type:"button",className:"ob-dial","data-state":i,"aria-label":o,"aria-busy":i==="reading"||void 0,onClick:r,children:[l,(0,Y.jsxs)("span",{className:"ob-dial__knob",children:[(0,Y.jsx)("span",{className:"ob-dial__icone",children:(0,Y.jsx)(ot,{name:n,size:44})}),(0,Y.jsx)("span",{className:"ob-dial__certo",children:(0,Y.jsx)(ot,{name:"check",size:44})})]})]})}var Gl=[.36,.72,.78];function bn({state:e="idle",icon:t="arrow-right",label:a,onClick:i}){let[n,o]=(0,xe.useState)(!0);(0,xe.useEffect)(()=>{if(e==="idle")return o(!0);if(o(!1),e!=="done")return;let s=setTimeout(()=>o(!0),1010);return()=>clearTimeout(s)},[e]);let r=e==="idle"||e==="done"&&n;return(0,Y.jsxs)("button",{type:"button",className:"ob-next","data-ocupado":r?void 0:"","aria-label":a,"aria-busy":e==="reading"||void 0,onClick:i,children:[(0,Y.jsx)(xi,{chapado:!0,destino:r?"nada":e==="done"?"cheio":"espera",size:84,raio:40,grosso:3.4,classe:"ob-anel--fora",prende:!0,ritmo:Gl}),(0,Y.jsx)(ot,{name:t,size:22,strokeWidth:"2.2"})]})}function kr({theme:e="light",label:t,onChange:a,egg:i}){let n=!!i||e==="dark";return(0,Y.jsx)("button",{type:"button",className:"ob-theme",role:"switch","aria-checked":n,"aria-label":t,onClick:o=>a&&Aa(()=>a(n?"light":"dark"),o.currentTarget),children:(0,Y.jsx)("span",{children:i?(0,Y.jsx)(ot,{name:i,size:14,strokeWidth:"2.2"}):(0,Y.jsx)(ot,{name:n?"moon":"sun",size:14,strokeWidth:"2.2"})})})}var Xl={duration:340,easing:"cubic-bezier(0.22, 1, 0.36, 1)"},Zl=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,ar=new WeakMap;function Nr(e,t,a){(0,xe.useLayoutEffect)(()=>{let i=e.current,n=i?.closest(a);if(!t||!n)return;let o=ar.get(n);if(ar.set(n,i),!o||o===i||!o.isConnected||Zl()||!i.animate)return;let r=o.getBoundingClientRect();o.getAnimations?.().forEach(d=>d.cancel());let s=i.getBoundingClientRect();if(!r.width||!s.width)return;let u=s.width/i.offsetWidth||1,l=(r.left-s.left)/u,c=(r.top-s.top)/u;i.animate([{transform:`translate(${l}px, ${c}px)`,width:r.width/u+"px"},{transform:"none",width:i.offsetWidth+"px"}],Xl)},[t])}function Mr(e){let t=(0,xe.useRef)(null),a=(0,xe.useRef)(null);return(0,xe.useLayoutEffect)(()=>{let i=t.current,n=a.current,o=null,r=null,s=()=>{let c=i.querySelector('[aria-selected="true"] > .ui-tvc__row'),d=c&&c.offsetHeight>0&&!c.closest(".ui-tvc__fold:not([data-open])");if(n.dataset.visivel=d?"sim":"nao",!d){o=null;return}let p=i.getBoundingClientRect().width/i.offsetWidth||1,m=Math.round((c.getBoundingClientRect().top-i.getBoundingClientRect().top)/p);if(c===o&&m===r)return;let L=o&&c!==o;n.style.transitionProperty=L?"":"opacity",n.style.height=c.offsetHeight+"px",n.style.transform=`translateY(${m}px)`,o=c,r=m};s();let u=new MutationObserver(s);u.observe(i,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["aria-selected","data-open"]});let l=new ResizeObserver(s);return l.observe(i),()=>{u.disconnect(),l.disconnect()}},[]),(0,Y.jsxs)("div",{ref:t,className:"ob-arvore",children:[(0,Y.jsx)("span",{ref:a,className:"ob-arvore__marca","aria-hidden":"true"}),(0,Y.jsx)(Ho,{...e})]})}function Er({icon:e,label:t,current:a=!1,badge:i,onClick:n,...o}){let r=(0,xe.useRef)(null);return Nr(r,a,".ob-tabbar, nav"),(0,Y.jsxs)("button",{type:"button",className:"ob-tab","aria-current":a?"page":void 0,onClick:n,...o,children:[(0,Y.jsx)("span",{ref:r,className:"ob-marca","aria-hidden":"true"}),(0,Y.jsxs)("span",{className:"ob-tab__icon",children:[(0,Y.jsx)(ot,{name:e,size:20}),i!=null&&i!==""&&(0,Y.jsx)("span",{className:"ob-tab__badge",children:(0,Y.jsx)(Ca,{tone:"warning",count:Number(i)})})]}),(0,Y.jsx)("span",{className:"ob-tab__label",children:t})]})}function Cr({icon:e,label:t,count:a,current:i=!1,href:n="#",children:o,...r}){let s=(0,xe.useRef)(null);return Nr(s,i,"nav, aside, .ob-shell__side, .ob-settings__nav, .ob-card"),(0,Y.jsxs)("a",{className:"ob-nav",href:n,"aria-current":i?"page":void 0,...r,children:[(0,Y.jsx)("span",{ref:s,className:"ob-marca","aria-hidden":"true"}),e&&(0,Y.jsx)(ot,{name:e}),(0,Y.jsx)("span",{className:"ob-nav__label",children:t??o}),a!=null&&(0,Y.jsx)("span",{className:"ob-nav__count",children:a})]})}function Tr(e){let[t,a]=(0,xe.useState)(e),[i,n]=(0,xe.useState)(0);return t!==e&&(a(e),n(i+1)),i}var vn=e=>Tr(e)>0;function vi({icon:e="bell",on:t=!1,denied:a=!1,count:i,done:n=!1,className:o,...r}){let s=vn(t),u=a&&!t&&!n,l=Tr(u);return(0,Y.jsxs)("span",{...r,className:["ob-dial ob-sinal",o].filter(Boolean).join(" "),"data-state":n?"done":"idle","data-icone":e,"data-on":t||void 0,"data-acorda":t&&s||void 0,"data-cala":u&&l>0||void 0,"aria-hidden":"true",children:[(0,Y.jsx)(xi,{destino:n?"cheio":"nada",size:184,raio:80,grosso:4.6,classe:"ob-anel--dial"}),(0,Y.jsxs)("span",{className:"ob-dial__knob",children:[(0,Y.jsx)("span",{className:"ob-sinal__luz"}),(0,Y.jsxs)("span",{className:"ob-dial__icone",children:[(0,Y.jsx)(ot,{name:e,size:44},l),u&&(0,Y.jsxs)("svg",{className:"ob-sinal__risco",viewBox:"0 0 24 24",width:"44",height:"44","aria-hidden":"true",children:[(0,Y.jsx)("path",{d:"M4.2 3.2 20.8 19.8",pathLength:"1"}),(0,Y.jsx)("path",{d:"M3.5 3.5 20.5 20.5",pathLength:"1"})]},"risco"+l)]}),(0,Y.jsx)("span",{className:"ob-dial__certo",children:(0,Y.jsx)(ot,{name:"check",size:44})}),e==="pin"&&(0,Y.jsx)("span",{className:"ob-sinal__onda"}),i!=null&&(0,Y.jsx)("span",{className:"ob-sinal__conta",children:i})]})]})}function xn({icon:e,label:t,allowed:a=!1,busy:i=!1,disabled:n,allowedText:o,notAllowedText:r,onChange:s,className:u,...l}){he();let c=i?R("aui.perm.waiting"):a?o??R("aui.perm.allowed"):r??R("aui.perm.notAllowed"),d=vn(c);return(0,Y.jsxs)("div",{...l,className:["ob-permissao",u].filter(Boolean).join(" "),"data-allowed":a||void 0,"data-disabled":n||void 0,children:[e&&(0,Y.jsx)(ot,{name:e,size:18}),(0,Y.jsx)(en,{placement:"end",label:t,description:(0,Y.jsx)("span",{className:"ob-permissao__estado","data-entra":d||void 0,children:c},c),checked:a,disabled:n,"aria-busy":i||void 0,onChange:p=>!i&&s?.(p.target.checked)})]})}function _n({step:e=1,total:t,className:a,...i}){return he(),(0,Y.jsx)("span",{role:"img","aria-label":R("aui.step",{step:e,total:t}),...i,className:["ob-pontos",a].filter(Boolean).join(" "),children:Array.from({length:t},(n,o)=>(0,Y.jsx)("i",{"data-atual":o+1===e||void 0},o))})}function Sr({steps:e,granted:t,defaultGranted:a=[],defaultStep:i=1,onChange:n,onRequest:o,onSkip:r,onDone:s,doneTitle:u,doneText:l,className:c,style:d,"aria-label":p}){he();let m=e.length,[L,M]=(0,xe.useState)(a),[v,_]=(0,xe.useState)(i),[z,D]=(0,xe.useState)([]),[N,B]=(0,xe.useState)([]),q=t??L,g=(0,xe.useRef)(q),E=(0,xe.useRef)(new Set);(0,xe.useLayoutEffect)(()=>{g.current=q},[q]);let x=Math.max(1,Math.min(m+1,v)),T=x>m,I=vn(x),w=(h,k)=>{let C=g.current.filter(A=>A!==h).concat(k?h:[]);t===void 0&&(g.current=C,M(C)),n?.(C)},f=async(h,k)=>{if(!k||!o)return w(h,k);if(E.current.has(h))return;E.current.add(h),D([...E.current]),B(A=>A.filter(F=>F!==h));let C=!1;try{C=await o(h)===!0}catch{}E.current.delete(h),D([...E.current]),C?w(h,!0):B(A=>[...A,h])},b=T?u??R("aui.perm.allSet"):e[x-1].title,O=T?R("aui.perm.done"):R("aui.step",{step:x,total:m});return(0,Y.jsxs)("section",{className:["ob-fluxo",c].filter(Boolean).join(" "),"aria-label":p??R("aui.perm.label"),style:{...d,"--passo":x-1},children:[(0,Y.jsxs)("div",{className:"ob-fluxo__topo",children:[(0,Y.jsx)("span",{className:"ob-fluxo__conta","data-entra":I||void 0,"aria-hidden":"true",children:O},O),(0,Y.jsxs)("span",{className:"ob-sr",role:"status",children:[O+". ",b]}),r&&!T&&(0,Y.jsx)(mn,{variant:"ghost",size:"sm",onClick:()=>r(q),children:R("aui.perm.skip")})]}),(0,Y.jsxs)("div",{className:"ob-fluxo__trilho",children:[e.map((h,k)=>(0,Y.jsxs)("div",{className:"ob-fluxo__etapa","data-fora":k!==x-1||void 0,children:[(0,Y.jsx)(vi,{icon:h.icon,on:q.includes(h.id),denied:N.includes(h.id),count:h.count}),(0,Y.jsxs)("div",{className:"ob-fluxo__texto",children:[(0,Y.jsx)("h2",{className:"text-heading",children:h.title}),h.text!=null&&(0,Y.jsx)("p",{children:h.text})]}),(0,Y.jsx)(xn,{icon:h.icon,label:h.label,allowed:q.includes(h.id),busy:z.includes(h.id),onChange:C=>f(h.id,C)})]},h.id)),(0,Y.jsxs)("div",{className:"ob-fluxo__etapa","data-fora":!T||void 0,children:[(0,Y.jsx)(vi,{done:T}),(0,Y.jsxs)("div",{className:"ob-fluxo__texto",children:[(0,Y.jsx)("h2",{className:"text-heading",children:u??R("aui.perm.allSet")}),l!=null&&(0,Y.jsx)("p",{children:l})]}),(0,Y.jsx)("ul",{className:"ob-fluxo__resumo","data-entra":T&&I||void 0,children:e.map((h,k)=>{let C=q.includes(h.id);return(0,Y.jsxs)("li",{"data-allowed":C||void 0,style:{"--i":k},children:[(0,Y.jsx)(ot,{name:h.icon,size:20}),(0,Y.jsxs)("span",{className:"ob-sr",children:[h.label,": ",R(C?"aui.perm.allowed":"aui.perm.notAllowed")]}),C&&(0,Y.jsx)("span",{className:"ob-fluxo__certo",children:(0,Y.jsx)(ot,{name:"check",size:12,strokeWidth:"2.6"})})]},h.id)})})]})]}),(0,Y.jsxs)("div",{className:"ob-fluxo__pe",children:[!T&&(0,Y.jsx)(_n,{step:x,total:m,"aria-hidden":"true"}),(!T||s)&&(0,Y.jsx)(bn,{label:R(T?"aui.perm.finish":"aui.perm.next"),onClick:()=>T?s(q):_(x+1)})]})]})}var we=j(ue(),1);var oe=j(ee(),1),Jl=(...e)=>e.filter(Boolean).join(" "),yn=({nome:e,size:t=20,...a})=>Ke[e]?(0,oe.jsx)("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",...a,children:Ke[e]()}):null,Lr=e=>Math.round(e*100)/100;function Ql(e,t,a=1){let i=typeof e.price=="number"?{month:e.price}:e.price;if(!i)return null;let n=t==="year"&&i.year!=null,o=n?i.year:i.month,r=n&&i.year<i.month;return{total:Lr(o*a),anual:n,desconto:r?1-i.year/i.month:0,economia:r?Lr((i.month-i.year)*12*a):0}}var Ir=e=>({style:"currency",currency:e,trailingZeroDisplay:"stripIfInteger"});function ed(e,t,a){let i=new Intl.NumberFormat(a,Ir(t)).formatToParts(e),n=(...r)=>i.filter(s=>r.includes(s.type)).map(s=>s.value).join(""),o=r=>i.findIndex(s=>s.type===r);return{simbolo:n("currency"),antes:o("currency")<o("integer"),inteiro:[...n("integer","group")].reverse(),fracao:[...n("decimal","fraction")]}}function Ar(e){let t=(0,we.useRef)([]),a=e.map(i=>({c:i})).concat(t.current.slice(e.length).map(({c:i})=>({c:i,fora:!0})));return(0,we.useLayoutEffect)(()=>{t.current=a}),a}function Rr({c:e,fora:t,ordem:a}){let i=/\d/.test(e);return(0,oe.jsx)("span",{className:"ob-preco__casa","data-fora":t||void 0,style:{"--ordem":a},children:i?(0,oe.jsx)("span",{className:"ob-preco__fita",style:{"--n":Number(e)},children:"0123456789".split("").map(n=>(0,oe.jsx)("i",{children:n},n))}):(0,oe.jsx)("span",{className:"ob-preco__fita",children:(0,oe.jsx)("i",{children:e})})})}function td({valor:e,moeda:t}){let{simbolo:a,antes:i,inteiro:n,fracao:o}=ed(e,t,he()),r=Ar(n),s=Ar(o),[u,l]=(0,we.useState)(!1);(0,we.useEffect)(()=>l(!0),[]);let c=(0,oe.jsx)("span",{className:"ob-preco__simbolo",children:a});return(0,oe.jsxs)("span",{className:"ob-preco__valor",dir:"ltr","data-pronto":u||void 0,children:[i&&c,(0,oe.jsx)("span",{className:"ob-preco__casas",children:r.map((d,p)=>(0,oe.jsx)(Rr,{...d,ordem:r.length-1-p},p)).reverse()}),s.length>0&&(0,oe.jsx)("span",{className:"ob-preco__casas ob-preco__casas--fracao",children:s.map((d,p)=>(0,oe.jsx)(Rr,{...d,ordem:r.length+p},p))}),!i&&c]})}function ad({plano:e,valor:t,muda:a,preco:i}){let n=(0,we.useRef)(null),o=(0,we.useRef)(null),r=(0,we.useId)(),{min:s=1,max:u,label:l}=e.seats;(0,we.useLayoutEffect)(()=>{let d=n.current,p=o.current=Tt([d],()=>({comprimento:d.clientWidth,alto:d.clientHeight,grosso:4,borda:d.clientHeight/2,fim:13}),{direto:!0}),m=new ResizeObserver(()=>p.desenha());return m.observe(d),()=>{m.disconnect(),p.fim()}},[]),(0,we.useLayoutEffect)(()=>{o.current.vai((t-s)/(u-s||1))},[t,s,u]);let c=R("aui.price.seatsCount",{count:t});return(0,oe.jsxs)("div",{className:"ob-preco__pessoas",children:[(0,oe.jsxs)("div",{className:"ob-preco__linha",children:[(0,oe.jsx)("label",{htmlFor:r,children:l??R("aui.price.seats")}),(0,oe.jsx)("span",{"data-mais":t>s||void 0,"aria-hidden":"true",children:c})]}),(0,oe.jsxs)("span",{className:"ob-regua",children:[(0,oe.jsx)("span",{ref:n,className:"ob-regua__trilho","aria-hidden":"true"}),(0,oe.jsx)("input",{id:r,className:"ob-range",type:"range",min:s,max:u,value:t,"aria-valuetext":`${c}, ${i}`,onChange:d=>a(Number(d.target.value))})]})]})}function id({aberto:e}){let t=(0,we.useRef)(null),a=(0,we.useRef)(null);return(0,we.useLayoutEffect)(()=>{let i=a.current=Tt([t.current],()=>({raio:59,grosso:4,centro:64}));return i.desenha(),()=>i.fim()},[]),(0,we.useEffect)(()=>{if(!e)return a.current.vai("nada");let i=setTimeout(()=>a.current?.vai("cheio"),Ce()?0:240);return()=>clearTimeout(i)},[e]),(0,oe.jsxs)("span",{className:"ob-preco__feito","aria-hidden":"true",children:[(0,oe.jsx)("span",{ref:t,className:"ob-anel",style:{"--anel":"128px"}}),(0,oe.jsx)("span",{className:"ob-preco__botao",children:(0,oe.jsx)(yn,{nome:"check",size:34})})]})}var zr={duration:230,easing:"cubic-bezier(0.5, 0, 0.9, 0.6)",fill:"forwards"},nd={duration:460,easing:"cubic-bezier(0.22, 1, 0.36, 1)"},_i=e=>({transform:`perspective(1100px) rotateY(${e}deg)`});function od({plano:e,moeda:t,periodo:a,pessoas:i,mudaPessoas:n,escolhe:o,ocupado:r,verso:s,confirma:u,fundo:l}){let c=(0,we.useRef)(null),d=(0,we.useRef)(null),[p,m]=(0,we.useState)(s),L=(0,we.useRef)(!0),M=(0,we.useRef)(!1),v=Ql(e,a,i),_=R("aui.price.perMonth"),z=q=>Fe(q,Ir(t)),D=v?`${z(v.total)} ${R("aui.price.perMonthLong")}`:e.priceLabel;(0,we.useLayoutEffect)(()=>{if(p===s)return;let q=c.current,g=()=>{M.current=q.contains(document.activeElement),m(s)};if(Ce()||!q.animate)return g();let E=q.animate([_i(0),_i(90)],zr),x=setTimeout(g,zr.duration);return()=>{clearTimeout(x),E.cancel()}},[s,p]),(0,we.useLayoutEffect)(()=>{if(L.current){L.current=!1;return}M.current&&(p?d.current:c.current.querySelector(".ob-preco__acao button"))?.focus({preventScroll:!0}),Ce()||c.current.animate?.([_i(-90),_i(0)],nd)},[p]),(0,we.useLayoutEffect)(()=>{c.current.inert=l},[l]);let N=[v&&v.total>0&&R(v.anual?"aui.price.billedYear":"aui.price.billedMonth"),e.seats&&R("aui.price.seatsCount",{count:i}),v?z(v.total)+_:e.priceLabel].filter(Boolean).join(" \xB7 "),B={plan:e.id,period:v?.anual?"year":"month",seats:e.seats?i:void 0,total:v?.total};return(0,oe.jsxs)("div",{ref:c,className:"ob-preco","data-verso":p||void 0,"data-destaque":e.featured||void 0,children:[(0,oe.jsxs)("div",{className:"ob-preco__face",children:[(0,oe.jsxs)("div",{className:"ob-preco__topo",children:[e.icon!=null&&(0,oe.jsx)("span",{className:"ob-tile ob-preco__icone","aria-hidden":"true",children:typeof e.icon=="string"?(0,oe.jsx)(yn,{nome:e.icon}):e.icon}),(0,oe.jsxs)("div",{className:"ob-preco__nome",children:[(0,oe.jsxs)("div",{className:"ob-preco__titulo",children:[(0,oe.jsx)("h3",{children:e.name}),e.badge!=null&&(0,oe.jsx)(Ca,{tone:"info",children:e.badge})]}),e.description!=null&&(0,oe.jsx)("p",{children:e.description})]})]}),(0,oe.jsxs)("div",{className:"ob-preco__quanto",children:[v?(0,oe.jsxs)("p",{className:"ob-preco__conta",children:[(0,oe.jsx)("span",{className:"ob-oculto",children:D}),(0,oe.jsxs)("span",{className:"ob-preco__numero","aria-hidden":"true",children:[(0,oe.jsx)(td,{valor:v.total,moeda:t}),(0,oe.jsx)("span",{className:"ob-preco__por",children:_})]}),v.desconto>0&&(0,oe.jsx)(Ca,{tone:"info",className:"ob-preco__desconto",children:R("aui.price.save",{percent:Fe(v.desconto,{style:"percent",maximumFractionDigits:0})})})]}):(0,oe.jsx)("p",{className:"ob-preco__conta",children:(0,oe.jsx)("span",{className:"ob-preco__combinar",children:e.priceLabel})}),(0,oe.jsx)("p",{className:"ob-preco__nota",children:e.note??(v&&v.total>0?[R(v.anual?"aui.price.billedYear":"aui.price.billedMonth"),v.economia>0&&R("aui.price.saves",{amount:z(v.economia)})].filter(Boolean).join(" \xB7 "):null)})]}),(0,oe.jsxs)("div",{className:"ob-preco__meio",children:[e.seats&&(0,oe.jsx)(ad,{plano:e,valor:i,muda:n,preco:D}),e.text!=null&&(0,oe.jsx)("p",{children:e.text})]}),(0,oe.jsx)("ul",{className:"ob-preco__tem",children:e.features?.map((q,g)=>(0,oe.jsxs)("li",{style:{"--i":g},children:[(0,oe.jsx)("span",{className:"ob-preco__marca",children:(0,oe.jsx)(yn,{nome:"check",size:12,strokeWidth:"3"})}),(0,oe.jsx)("span",{children:q})]},g))}),(0,oe.jsx)("div",{className:"ob-preco__acao",children:e.action??(0,oe.jsx)(Nt,{variant:e.featured?"primary":"secondary",size:"lg",loading:r,onClick:()=>o(B),children:e.chooseLabel??R("aui.price.choose",{plan:e.name})})})]}),(0,oe.jsxs)("div",{className:"ob-preco__face ob-preco__face--verso",children:[(0,oe.jsxs)("div",{className:"ob-preco__fim",children:[(0,oe.jsx)(id,{aberto:p}),(0,oe.jsx)("h3",{ref:d,tabIndex:-1,children:u?.title??R("aui.price.welcome",{plan:e.name})}),(0,oe.jsx)("p",{children:u?.text??N})]}),(0,oe.jsx)("div",{className:"ob-preco__acao",children:(0,oe.jsx)(Nt,{variant:"secondary",size:"lg",onClick:()=>u.segue(B),children:u?.label??R("aui.price.back")})})]})]})}function Pr(e,t,a){let[i,n]=(0,we.useState)(t),o=e??i;return[o,r=>{r!==o&&(n(r),a?.(r))}]}function Dr({plans:e,currency:t,period:a,defaultPeriod:i="month",onPeriodChange:n,plan:o,defaultPlan:r,onPlanChange:s,onChoose:u,confirmation:l,layout:c="auto",className:d,style:p,"aria-label":m}){he();let[L,M]=Pr(a,i,n),[v,_]=Pr(o,r??(e.find(P=>P.featured)??e[0])?.id,s),[z,D]=(0,we.useState)({}),[N,B]=(0,we.useState)(null),[q,g]=(0,we.useState)(null),[E,x]=(0,we.useState)(null),T=(0,we.useRef)(null),I=(0,we.useRef)(null),w=(0,we.useRef)(null),f=(0,we.useRef)(!1),b=Math.max(0,e.findIndex(P=>P.id===v)),O=e.some(P=>P.price?.year!=null),h=P=>{let $=e[Math.max(0,Math.min(e.length-1,P))];$&&(_($.id),q!==null&&q!==$.id&&g(null))};(0,we.useLayoutEffect)(()=>{let P=()=>x(getComputedStyle(I.current).getPropertyValue("--fila").trim()==="1"),$=new ResizeObserver(P);return P(),$.observe(T.current),()=>$.disconnect()},[c,e.length]);let k=async P=>{if(N===null){_(P.plan),B(P.plan);try{u&&await u(P)!==!1&&g(P.plan)}finally{B(null)}}},C=P=>{f.current=!1,!(E||!P.isPrimary||P.button!==0||P.target.closest(".ob-regua"))&&(w.current={id:P.pointerId,x:P.clientX,y:P.clientY,passo:I.current.firstElementChild.offsetWidth*.8*(yt($e())?-1:1),anda:!1,quanto:0,v:0,ux:P.clientX,ut:P.timeStamp})},A=P=>{let $=w.current,X=I.current;if(!$||$.id!==P.pointerId)return;let y=P.clientX-$.x;if(!$.anda){if(Math.abs(P.clientY-$.y)>10&&Math.abs(y)<10){w.current=null;return}if(Math.abs(y)<8)return;$.anda=f.current=!0,X.dataset.arrasta="",P.currentTarget.setPointerCapture(P.pointerId)}P.timeStamp>$.ut&&($.v=(P.clientX-$.ux)/(P.timeStamp-$.ut),$.ux=P.clientX,$.ut=P.timeStamp);let H=y/$.passo,J=H>0?b:e.length-1-b;Math.abs(H)>J&&(H=Math.sign(H)*(J+(Math.abs(H)-J)*.22)),$.quanto=H,X.style.setProperty("--arrasto",H.toFixed(4))},F=P=>{let $=w.current,X=I.current;if(!$||$.id!==P.pointerId||(w.current=null,!$.anda))return;delete X.dataset.arrasta,X.style.setProperty("--arrasto","0");let y=P.timeStamp-$.ut<80?$.v*Math.sign($.passo):0,H=Math.round($.quanto)||(Math.abs($.quanto)>.25||Math.abs(y)>.35?Math.sign($.quanto):0);P.type==="pointerup"&&H&&h(b-H)},W=P=>{let $={ArrowRight:1,ArrowLeft:-1}[P.key]*(yt($e())?-1:1),X=P.key==="Home"?0:P.key==="End"?e.length-1:b+$;Number.isNaN(X)||!e[X]||(P.preventDefault(),h(X),P.currentTarget.children[X].focus())},V=P=>{l?.onContinue?l.onContinue(P):g(null)};return(0,oe.jsxs)("section",{ref:T,className:Jl("ob-precos",d),style:p,"data-layout":c,"data-planos":e.length,"aria-label":m??R("aui.price.plans"),children:[O&&(0,oe.jsx)("div",{className:"ob-precos__periodo",children:(0,oe.jsx)(Pa,{"aria-label":R("aui.price.period"),variant:"tray",size:"md",value:L,onChange:M,options:[{value:"month",label:R("aui.price.month")},{value:"year",label:R("aui.price.year")}]})}),(0,oe.jsx)("div",{className:"ob-precos__palco",onPointerDown:C,onPointerMove:A,onPointerUp:F,onPointerCancel:F,onClickCapture:P=>{f.current&&(f.current=!1,P.preventDefault(),P.stopPropagation())},children:(0,oe.jsx)("ul",{ref:I,className:"ob-precos__trilho",children:e.map((P,$)=>(0,oe.jsx)("li",{className:"ob-precos__item","data-frente":$===b||void 0,style:{"--d":$-b,zIndex:e.length-Math.abs($-b)},onClick:E===!1&&$!==b?()=>h($):void 0,children:(0,oe.jsx)(od,{plano:P,moeda:t,periodo:L,pessoas:z[P.id]??P.seats?.defaultValue??P.seats?.min??1,mudaPessoas:X=>D(y=>({...y,[P.id]:X})),escolhe:k,ocupado:N===P.id,verso:q===P.id,confirma:{...l,segue:V},fundo:E===!1&&$!==b})},P.id))})}),e.length>1&&(0,oe.jsx)("div",{className:"ob-precos__pontos",role:"group","aria-label":R("aui.price.plans"),onKeyDown:W,children:e.map((P,$)=>(0,oe.jsx)("button",{type:"button","aria-label":R("aui.price.go",{plan:P.name}),"aria-current":$===b||void 0,onClick:()=>h($),children:(0,oe.jsx)("i",{})},P.id))})]})}var Br=j(ue(),1);var rt=e=>typeof e=="number"&&Number.isFinite(e),oa=e=>Fe(e,e!==0&&Math.abs(e)<.01?{maximumSignificantDigits:3}:void 0);function Ja(e,t){return t==="%"?Fe(e/100,{style:"percent",maximumFractionDigits:2}):oa(e)+(t?" "+t:"")}var Ie=j(ee(),1),rd=({rumo:e})=>(0,Ie.jsx)("svg",{className:"ob-indicador__sinal",viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:Ke[e==="same"?"minus":"arrow-right"]()}),wn=({espera:e,largura:t,altura:a,children:i,...n})=>(0,Ie.jsxs)("div",{...n,"data-espera":e||void 0,children:[e?(0,Ie.jsx)("div",{className:"ob-indicador__guarda",children:i}):i,e&&(0,Ie.jsx)(Qi,{className:"ob-indicador__esqueleto",width:t,height:a,"aria-hidden":"true"})]});function Hr({label:e,value:t,change:a,changeUnit:i,period:n,betterWhen:o="higher",chart:r,footer:s,loading:u=!1,className:l,...c}){he();let d=(0,Br.useId)(),p=t==null||t===""||Number.isNaN(t),m=p?"\u2013":typeof t=="number"?oa(t):String(t),L=m.length>15?"pequeno":m.length>9?"medio":void 0,M=rt(a),v=!M||a===0?"same":a>0?"up":"down",_=v==="same"?"neutro":v==="up"==(o!=="lower")?"bom":"ruim",z=M||u&&(a!==void 0||n!=null),D=M||u?Ja(Math.abs(M?a:10),i):"",N=M&&a===0;return(0,Ie.jsxs)("div",{...c,className:["ob-indicador",l].filter(Boolean).join(" "),role:"group","aria-labelledby":d,children:[(0,Ie.jsx)("p",{id:d,className:"ob-indicador__rotulo",children:e}),u&&(0,Ie.jsx)("span",{className:"ob-sr",role:"status",children:R("aui.loading")}),(0,Ie.jsx)(wn,{espera:u,largura:"min(96px, 60%)",altura:24,className:"ob-indicador__valor","data-tamanho":L,children:p?(0,Ie.jsxs)(Ie.Fragment,{children:[(0,Ie.jsx)("span",{"aria-hidden":"true",children:m}),(0,Ie.jsx)("span",{className:"ob-sr",children:R("aui.noValue")})]}):m}),z&&(0,Ie.jsxs)(wn,{espera:u,largura:"min(150px, 80%)",altura:12,className:"ob-indicador__linha",children:[(0,Ie.jsxs)("span",{className:"ob-indicador__mudanca","data-tom":_,"data-rumo":v,children:[(0,Ie.jsx)(rd,{rumo:v}),N?R("aui.change.same"):(0,Ie.jsxs)(Ie.Fragment,{children:[(0,Ie.jsx)("span",{"aria-hidden":"true",children:D}),(0,Ie.jsx)("span",{className:"ob-sr",children:R("aui.change."+v,{amount:D})})]})]}),n!=null&&(0,Ie.jsxs)(Ie.Fragment,{children:[" ",(0,Ie.jsx)("span",{children:n})]})]}),r!=null&&(0,Ie.jsx)(wn,{espera:u,largura:"100%",altura:10,className:"ob-indicador__grafico",children:r}),s!=null&&(0,Ie.jsx)("div",{className:"ob-indicador__pe",children:s})]})}var Or=j(ue(),1);var _e=j(ee(),1),sd=200,cd=48,ud=5,ld={p:200,m:380,g:620},dd=7,pd=140,fd=14;function md(e){let t=Math.min(...e),a=Math.max(...e);if(t===a){let l=Math.abs(t)>=1?Math.max(1,Math.abs(t)*.1):Math.abs(t)||1;t=t>=0?Math.max(0,t-l):t-l,a+=l}let i=l=>Number(l.toPrecision(15)),n=i((a-t)/3),o=10**Math.floor(Math.log10(n)),r=[1,2,5,10].map(l=>i(l*o)).find(l=>l>=n)??10*o;e.every(Number.isInteger)&&(r=Math.max(1,r));let s=Math.floor(i(t/r)),u=Math.ceil(i(a/r));return Array.from({length:u-s+1},(l,c)=>i((s+c)*r))}function hd(e,t){if(t==="%")return e.map(a=>Ja(a,"%"));if(Math.max(...e.map(Math.abs))>=1e4){let a=e.map(i=>Fe(i,{notation:"compact",maximumFractionDigits:2}));if(new Set(a).size===a.length)return a}return e.map(a=>Fe(a,{maximumFractionDigits:20}))}function gd(e){let t=Math.max(...e.map(i=>String(i).length)),a=Math.min(pd,t*dd);return Object.entries(ld).map(([i,n])=>[i,Math.max(1,Math.ceil((a+fd)*(e.length-1)/(n-a)))])}function Fr(e){let t=[];return e.forEach((a,i)=>{a!==null&&(i>0&&e[i-1]!==null?t.at(-1).push(i):t.push([i]))}),t}function qr({label:e,labels:t,current:a,previous:i,currentLabel:n,previousLabel:o,unit:r,height:s,compact:u=!1,initialPoint:l,className:c,...d}){he();let[p,m]=(0,Or.useState)(null),L=t.length,M=s??(u?cd:sd),v=y=>t.map((H,J)=>rt(y?.[J])?y[J]:null),_=[{nome:n??R("aui.trend.current"),tipo:"atual",valores:v(a)}];i&&_.push({nome:o??R("aui.trend.previous"),tipo:"anterior",valores:v(i)});let z=_.flatMap(y=>y.valores).filter(y=>y!==null),D=["ob-grafico",u&&"ob-grafico--mini",c].filter(Boolean).join(" ");if(!z.length)return(0,_e.jsx)("div",{...d,className:D,role:"group","aria-label":e,children:(0,_e.jsx)("p",{className:"ob-grafico__vazio",style:{height:M},children:R("aui.trend.empty")})});let N=u?[]:md(z),B=u?[]:hd(N,r),q=u?Math.min(...z):N[0],g=u?Math.max(...z):N.at(-1),E=u?ud:0,x=y=>L===1?50:Number((y/(L-1)*100).toFixed(3)),T=y=>Number((g===q?M/2:E+(g-y)/(g-q)*(M-E*2)).toFixed(2)),I=Number.isInteger(l)&&l>=0&&l<L?l:null,w=p!==null&&p<L,f=w?p:I,b=I??t.findLastIndex((y,H)=>_.some(J=>J.valores[H]!==null)),O=(y,H)=>y.valores[H]===null?R("aui.noValue"):Ja(y.valores[H],r),h=f??b,k=`${t[h]}: `+_.map(y=>(_.length>1?y.nome+" ":"")+O(y,h)).join(", "),C=y=>{let H=y.currentTarget.getBoundingClientRect();H.width&&m(Math.max(0,Math.min(L-1,Math.round((y.clientX-H.left)/H.width*(L-1)))))},A=y=>{if(!(y.altKey||y.ctrlKey||y.metaKey)){if(y.key==="Escape"){if(!w)return;m(null),y.stopPropagation()}else{let H={ArrowRight:h+1,ArrowUp:h+1,ArrowLeft:h-1,ArrowDown:h-1,Home:0,End:L-1}[y.key];if(H===void 0)return;m(Math.max(0,Math.min(L-1,H)))}y.preventDefault()}},F=f===null?[]:_.map(y=>y.valores[f]).filter(y=>y!==null).map(T),W=F.length?Math.min(...F):M/2,V=F.length?Math.max(...F):M/2,P=y=>({left:x(y)+"%","--desliza":-x(y)+"%"}),$=W>=M-V?{bottom:M-W+14}:{top:V+14},X=u?[]:gd(t);return(0,_e.jsxs)("div",{...d,className:D,children:[!u&&_.length>1&&(0,_e.jsx)("div",{className:"ob-grafico__legenda","aria-hidden":"true",children:_.map(y=>(0,_e.jsxs)("span",{children:[(0,_e.jsx)("i",{className:"ob-grafico__amostra","data-serie":y.tipo}),y.nome]},y.tipo))}),(0,_e.jsxs)("div",{className:"ob-grafico__corpo",children:[!u&&(0,_e.jsx)("div",{className:"ob-grafico__valores","aria-hidden":"true",style:{height:M},children:N.map((y,H)=>(0,_e.jsx)("span",{style:{top:T(y)},suppressHydrationWarning:!0,children:B[H]},y))}),(0,_e.jsxs)("div",{className:"ob-grafico__area","data-mexendo":w||void 0,style:{height:M},tabIndex:0,role:"slider","aria-label":e,"aria-orientation":"horizontal","aria-valuemin":1,"aria-valuemax":L,"aria-valuenow":h+1,"aria-valuetext":k,onPointerMove:C,onPointerDown:C,onPointerLeave:y=>{y.pointerType!=="touch"&&m(null)},onFocus:()=>m(y=>y??b),onBlur:()=>m(null),onKeyDown:A,children:[N.map(y=>(0,_e.jsx)("span",{className:"ob-grafico__apoio","data-zero":y===0&&q<0||void 0,style:{top:T(y)}},y)),f!==null&&(w||!u)&&(0,_e.jsx)("span",{className:"ob-grafico__guia",style:{left:x(f)+"%"}}),(0,_e.jsx)("svg",{className:"ob-grafico__linhas",viewBox:`0 0 100 ${M}`,preserveAspectRatio:"none","aria-hidden":"true",focusable:"false",children:[..._].reverse().map(y=>(0,_e.jsx)("path",{"data-serie":y.tipo,vectorEffect:"non-scaling-stroke",d:Fr(y.valores).filter(H=>H.length>1).map(H=>"M"+H.map(J=>`${x(J)} ${T(y.valores[J])}`).join("L")).join("")},y.tipo))}),[..._].reverse().flatMap(y=>Fr(y.valores).filter(H=>H.length===1).map(([H])=>(0,_e.jsx)("span",{className:"ob-grafico__ponto","data-serie":y.tipo,style:{left:x(H)+"%",top:T(y.valores[H])}},y.tipo+H))),f!==null&&[..._].reverse().map(y=>y.valores[f]!==null&&(0,_e.jsx)("span",{className:"ob-grafico__ponto","data-marcado":"","data-serie":y.tipo,style:{left:x(f)+"%",top:T(y.valores[f])}},y.tipo)),f!==null&&(w||!u)&&(0,_e.jsxs)("div",{className:"ob-grafico__etiqueta","aria-hidden":"true",style:{...P(f),...$},children:[(0,_e.jsx)("span",{className:"ob-grafico__quando",children:t[f]}),_.map(y=>(0,_e.jsxs)("span",{className:"ob-grafico__par",children:[_.length>1&&(0,_e.jsxs)("span",{className:"ob-grafico__nome",children:[(0,_e.jsx)("i",{className:"ob-grafico__amostra","data-serie":y.tipo}),y.nome]}),(0,_e.jsx)("strong",{children:O(y,f)})]},y.tipo))]})]}),!u&&(0,_e.jsx)("div",{className:"ob-grafico__datas","aria-hidden":"true",children:t.map((y,H)=>{let J=X.filter(([,U])=>(L-1-H)%U===0).map(([U])=>U).join(" ");return J&&(0,_e.jsx)("span",{"data-cabe":J,style:P(H),children:y},H)})})]}),(0,_e.jsx)("div",{className:"ob-sr",children:(0,_e.jsxs)("table",{children:[(0,_e.jsx)("caption",{children:e}),(0,_e.jsx)("thead",{children:(0,_e.jsxs)("tr",{children:[(0,_e.jsx)("td",{}),_.map(y=>(0,_e.jsx)("th",{scope:"col",children:y.nome},y.tipo))]})}),(0,_e.jsx)("tbody",{children:t.map((y,H)=>(0,_e.jsxs)("tr",{children:[(0,_e.jsx)("th",{scope:"row",children:y}),_.map(J=>(0,_e.jsx)("td",{children:O(J,H)},J.tipo))]},H))})]})})]})}var wi=j(ue(),1);var ra=j(ue(),1);var kn=700;function Ia(e,t,a,i){let n=(0,ra.useRef)(null);(0,ra.useLayoutEffect)(()=>{let o=e.current,r=n.current=Tt([o],()=>a(o),{prende:!0,...i}),s=new ResizeObserver(()=>r.desenha());return s.observe(o),()=>{s.disconnect(),r.fim(),n.current=null}},[]),(0,ra.useLayoutEffect)(()=>{n.current?.vai(t)},[t])}function Da(e){let[t,a]=(0,ra.useState)(e),i=(0,ra.useRef)(e);return(0,ra.useLayoutEffect)(()=>{let n=i.current;if(Object.is(n,e))return;let o=()=>{i.current=e,a(e)};if(typeof n!="number"||typeof e!="number"||Ce()||document.hidden)return o();let r=Number.isInteger(e)?1:100,s=0,u=0,l=c=>{u||(u=c);let d=Math.min(1,(c-u)/kn);if(d>=1)return o();i.current=Math.round((n+(e-n)*(1-(1-d)**3))*r)/r,a(i.current),s=requestAnimationFrame(l)};return s=requestAnimationFrame(l),()=>cancelAnimationFrame(s)},[e]),t}var Oe=j(ee(),1),Ba=240,yi=96,bd=1.25,Qa=(e,t)=>{let a=e*Math.PI/180;return[120+t*Math.sin(a),120-t*Math.cos(a)].map(i=>i.toFixed(2))},vd=`M${Qa(-Ba/2,yi).join(" ")}A${yi} ${yi} 0 1 1 ${Qa(Ba/2,yi).join(" ")}`,xd=[["s",3,"shade"],["l",-3,"light"]],_d=({id:e})=>(0,Oe.jsxs)("filter",{id:e,x:"-10%",y:"-10%",width:"120%",height:"120%",colorInterpolationFilters:"sRGB",children:[xd.map(([t,a,i])=>[(0,Oe.jsx)("feFlood",{style:{floodColor:`var(--color-relief-${i})`},result:t},t),(0,Oe.jsx)("feComposite",{in:t,in2:"SourceAlpha",operator:"out",result:t+1},t+1),(0,Oe.jsx)("feGaussianBlur",{in:t+1,stdDeviation:"3",result:t+2},t+2),(0,Oe.jsx)("feOffset",{in:t+2,dx:a,dy:a,result:t+3},t+3),(0,Oe.jsx)("feComposite",{in:t+3,in2:"SourceAlpha",operator:"in",result:t+4},t+4)]),(0,Oe.jsxs)("feMerge",{children:[(0,Oe.jsx)("feMergeNode",{in:"SourceGraphic"}),(0,Oe.jsx)("feMergeNode",{in:"s4"}),(0,Oe.jsx)("feMergeNode",{in:"l4"})]})]}),yd=(e,t)=>{let a=Number((e/t*100).toPrecision(12));return e<t?Math.min(99,Math.round(a)):Math.floor(a)};function Wr({value:e,goal:t,max:a,label:i,goalLabel:n,format:o=oa,className:r,...s}){he();let u=(0,wi.useRef)(null),l="ob-meta"+(0,wi.useId)().replace(/\W/g,""),c=rt(e),d=rt(t)&&t>0?t:null,p=Math.max(d??0,rt(a)?a:(d??(c?Math.abs(e):0))*bd)||1,m=c?Math.max(0,Math.min(1,e/p)):0,L=Da(c?e:null);Ia(u,m*Ba/360,T=>({raio:T.clientWidth*.4,grosso:T.clientWidth*.021,centro:T.clientWidth/2}),{comeco:-Ba/2});let M=T=>R("aui.goal.of",{percent:Fe(yd(T,d)/100,{style:"percent",maximumFractionDigits:0})}),v=!c||!d?null:e===d?R("aui.goal.met"):e<d?R("aui.goal.left",{count:d-e,amount:o(d-e)}):R("aui.goal.over",{amount:o(e-d)}),_=c?String(o(e)):"\u2014",z=-Ba/2+Ba*(d??0)/p,[D,N]=Qa(z,115),B=Math.sin(z*Math.PI/180),[q,g]=Qa(z,85),[E,x]=Qa(z,107);return(0,Oe.jsxs)("div",{...s,className:["ob-meta",r].filter(Boolean).join(" "),role:"meter","aria-label":i,"aria-valuemin":0,"aria-valuemax":p,"aria-valuenow":c?Math.max(0,Math.min(p,e)):0,"aria-valuetext":c?[_,d&&M(e),v].filter(Boolean).join(", "):R("aui.noValue"),children:[(0,Oe.jsxs)("div",{className:"ob-meta__arco",style:{"--letras":_.length},children:[(0,Oe.jsxs)("svg",{viewBox:"0 0 240 196","aria-hidden":"true",focusable:"false",children:[(0,Oe.jsx)(_d,{id:l}),(0,Oe.jsx)("path",{d:vd,filter:`url(#${l})`})]}),(0,Oe.jsx)("span",{ref:u,className:"ob-meta__traco"}),d&&(0,Oe.jsx)("svg",{viewBox:"0 0 240 196","aria-hidden":"true",focusable:"false",children:(0,Oe.jsx)("line",{x1:q,y1:g,x2:E,y2:x})}),d&&(0,Oe.jsx)("small",{className:"ob-meta__nome","data-lado":B>.35?"fim":B<-.35?"comeco":void 0,style:{left:D/240*100+"%",top:N/196*100+"%"},children:n??R("aui.goal.name")}),(0,Oe.jsxs)("span",{className:"ob-meta__meio",children:[(0,Oe.jsx)("strong",{children:L===null||!c?_:o(L)}),c&&d&&(0,Oe.jsx)("span",{children:M(L??e)})]})]}),v&&(0,Oe.jsx)("p",{className:"ob-meta__falta",children:v})]})}var da=j(ue(),1);var St=j(ee(),1),wd=e=>[...e].sort((t,a)=>(rt(a.value)?a.value:-1/0)-(rt(t.value)?t.value:-1/0)||0);function kd({item:e,topo:t,primeiro:a,format:i}){let n=(0,da.useRef)(null),o=rt(e.value),r=Da(o?e.value:null);return Ia(n,o&&t>0?Math.max(0,e.value/t):0,s=>({comprimento:s.clientWidth,alto:s.clientHeight,grosso:4,borda:s.clientHeight/2})),(0,St.jsxs)("li",{"data-id":e.id,"data-primeiro":a||void 0,children:[(0,St.jsx)("span",{className:"ob-ranking__nome",children:e.label}),(0,St.jsx)("span",{ref:n,className:"ob-ranking__sulco","aria-hidden":"true"}),(0,St.jsx)("b",{className:"ob-ranking__valor",children:o?i(r??e.value):(0,St.jsxs)(St.Fragment,{children:[(0,St.jsx)("span",{"aria-hidden":"true",children:"\u2014"}),(0,St.jsx)("span",{className:"ob-sr",children:R("aui.noValue")})]})})]})}function $r({items:e,label:t,format:a=oa,className:i,...n}){he();let o=(0,da.useRef)(null),r=(0,da.useRef)(new Map),s=(0,da.useRef)(new Map),u=wd(e),l=rt(u[0]?.value)?u[0].value:0,c=JSON.stringify(u.map(d=>d.id));return(0,da.useLayoutEffect)(()=>{let d=r.current,p=new Map;for(let m of o.current.children){let L=m.dataset.id,M=m.offsetTop;if(p.set(L,M),!d.has(L)||Ce()||typeof m.animate!="function")continue;let v=parseFloat(getComputedStyle(m).translate.split(" ")[1])||0,_=d.get(L)+v-M;s.current.get(L)?.cancel(),Math.abs(_)>.5&&s.current.set(L,m.animate([{translate:`0 ${_}px`},{translate:"0 0"}],{duration:kn,easing:"cubic-bezier(0.5, 0, 0.2, 1)"}))}r.current=p},[c]),(0,da.useLayoutEffect)(()=>{let d=new ResizeObserver(()=>{r.current=new Map([...o.current.children].map(p=>[p.dataset.id,p.offsetTop]))});return d.observe(o.current),()=>d.disconnect()},[]),(0,St.jsx)("ol",{...n,ref:o,role:"list","aria-label":t,className:["ob-ranking",i].filter(Boolean).join(" "),children:u.map((d,p)=>(0,St.jsx)(kd,{item:d,topo:l,primeiro:p===0&&l>0,format:a},d.id))})}var Qe=j(ee(),1);function Nd(e){let t=e.slice(1).map((i,n)=>rt(i)&&rt(e[n])&&e[n]>0?i/e[n]:null),a=Math.min(...t.filter(i=>i!==null));return{taxas:t,pior:a<1?t.indexOf(a):-1}}function Md({etapa:e,topo:t,taxa:a,pior:i,format:n}){let o=rt(e.value),r=Da(o?e.value:null),s=a==null?null:Fe(a,{style:"percent",maximumFractionDigits:0});return(0,Qe.jsxs)("li",{children:[(0,Qe.jsx)("strong",{children:o?n(r??e.value):(0,Qe.jsxs)(Qe.Fragment,{children:[(0,Qe.jsx)("span",{"aria-hidden":"true",children:"\u2014"}),(0,Qe.jsx)("span",{className:"ob-sr",children:R("aui.noValue")})]})}),(0,Qe.jsx)("span",{className:"ob-funil__tubo","data-vazio":!(o&&e.value>0)||void 0,style:{"--parte":o&&t>0?Math.max(0,e.value/t):0},"aria-hidden":"true",children:(0,Qe.jsx)("i",{})}),(0,Qe.jsx)("span",{className:"ob-funil__nome",children:e.label}),s&&(0,Qe.jsxs)("span",{className:"ob-funil__passa","data-pior":i||void 0,children:[(0,Qe.jsx)("span",{"aria-hidden":"true",children:s}),(0,Qe.jsx)("span",{className:"ob-sr",children:R("aui.funnel.pass",{percent:s})})]})]})}function jr({stages:e,label:t,format:a=oa,unit:i,className:n,...o}){he();let r=e.map(p=>p.value),{taxas:s,pior:u}=Nd(r),l=Math.max(0,...r.filter(rt)),c=u<0?0:r[u]-r[u+1],d=typeof i=="function"?i(c):i;return(0,Qe.jsxs)("div",{...o,className:["ob-funil",n].filter(Boolean).join(" "),role:"group","aria-label":t,children:[(0,Qe.jsx)("ol",{role:"list",style:{"--etapas":e.length},children:e.map((p,m)=>(0,Qe.jsx)(Md,{etapa:p,topo:l,taxa:s[m],pior:m===u,format:a},p.id??m))}),u>=0&&(0,Qe.jsxs)("p",{children:[R("aui.funnel.loss")," ",(0,Qe.jsx)("b",{children:R("aui.funnel.step",{from:e[u].label,to:e[u+1].label})}),", ",a(c),d?" "+d:""]})]})}var st=j(ue(),1);var Me=j(ee(),1),Vr=({nome:e})=>(0,Me.jsx)("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:Ke[e]()});function Ed(){let e=(0,st.useRef)(null);return Ia(e,"espera",()=>({raio:6.5,grosso:2,centro:9})),(0,Me.jsx)("span",{className:"ob-giro","aria-hidden":"true",children:(0,Me.jsx)("span",{ref:e,className:"ob-anel",style:{"--anel":"18px"}})})}var Cd=(...e)=>t=>e.forEach(a=>{typeof a=="function"?a(t):a&&(a.current=t)});function Ur({onAsk:e,onApply:t,onUndo:a,onDiscard:i,suggestions:n=[],value:o,defaultValue:r="",onChange:s,label:u,placeholder:l,disabled:c=!1,className:d,style:p,ref:m,...L}){he();let[M,v]=(0,st.useState)(r),_=o??M,[z,D]=(0,st.useState)("livre"),[N,B]=(0,st.useState)(null),[q,g]=(0,st.useState)(!1),[E,x]=(0,st.useState)(!1),T=(0,st.useRef)(null),I=(0,st.useRef)(null),w=(0,st.useRef)(null),f=(0,st.useRef)(null),b=(0,st.useRef)(null),O=(0,st.useId)(),h=U=>{o===void 0&&v(U),s?.(U)},k=()=>{f.current?.abort(),f.current=null},C=(U,Z=null)=>{D(U),B(Z),x(!1)};(0,st.useEffect)(()=>k,[]),(0,st.useEffect)(()=>{b.current?.current?.focus({preventScroll:!0}),b.current=null},[z]);let A=async U=>{if(!U.trim()||q)return;k();let Z=f.current=new AbortController;C("pensa");try{let Q=await e(U.trim(),{signal:Z.signal});if(Z.signal.aborted)return;typeof Q=="string"?C("texto",{answer:Q}):Q?.changes?.length?C("confere",Q):C("texto",{answer:Q?.answer??R("aui.ask.nothing")})}catch{Z.signal.aborted||C("texto",{answer:R("aui.ask.failed")})}},F=async(U,Z)=>{if(!q){g(!0),x(!1);try{await U?.(N),Z()}catch{x(!0)}finally{g(!1)}}},W=()=>F(t,()=>{b.current=a?w:T,h(""),C("feito",N)}),V=()=>F(a,()=>{b.current=T,C("livre")}),P=()=>{q||(b.current=T,i?.(N),C("livre"))},$=U=>{U.key!=="Escape"||z!=="pensa"&&z!=="confere"||q||(U.preventDefault(),U.stopPropagation(),z==="confere"?P():(k(),C("livre")))},X=N?.changes??[],y=N?.done??R("aui.ask.done"),H=c||!_.trim()||z==="pensa",J=E?R("aui.ask.failed"):z==="pensa"?R("aui.ask.thinking"):z==="texto"?N.answer:z==="feito"?y:z==="confere"?[R("aui.ask.review"),...X.map(U=>`${U.label}: ${U.from!=null?U.from+" "+R("aui.ask.becomes")+" ":""}${U.to}`)].join(". "):"";return(0,Me.jsxs)("div",{className:["ob-pede",d].filter(Boolean).join(" "),style:p,onKeyDown:$,children:[(0,Me.jsx)("span",{className:"ob-sr",role:"status",children:J}),z==="confere"&&(0,Me.jsxs)("div",{className:"ob-pede__muda",role:"group","aria-labelledby":O,children:[(0,Me.jsx)("h3",{id:O,children:R("aui.ask.review")}),(0,Me.jsx)("dl",{children:X.map((U,Z)=>(0,Me.jsxs)("div",{children:[(0,Me.jsx)("dt",{children:U.label}),(0,Me.jsxs)("dd",{children:[U.from!=null&&(0,Me.jsxs)(Me.Fragment,{children:[(0,Me.jsx)("s",{children:U.from}),(0,Me.jsxs)("span",{className:"ob-sr",children:[" ",R("aui.ask.becomes")," "]})]}),U.to]})]},U.id??Z))}),E&&(0,Me.jsx)("p",{children:R("aui.ask.failed")}),(0,Me.jsxs)("div",{className:"ob-pede__botoes",children:[(0,Me.jsx)(Nt,{size:"md",loading:q,onClick:W,children:R("aui.ask.apply")}),(0,Me.jsx)(Nt,{size:"md",variant:"ghost",onClick:P,children:R("aui.ask.discard")})]})]}),(z==="texto"||z==="feito")&&(0,Me.jsxs)("div",{className:"ob-pede__resposta",children:[(0,Me.jsx)("p",{children:E?R("aui.ask.failed"):z==="feito"?y:N.answer}),z==="feito"&&a&&(0,Me.jsx)(Nt,{ref:w,size:"sm",variant:"secondary",loading:q,onClick:V,children:R("aui.ask.undo")})]}),(0,Me.jsxs)("form",{className:"ob-pede__campo",onSubmit:U=>{U.preventDefault(),H||A(_)},children:[(0,Me.jsx)(Vr,{nome:"wand"}),(0,Me.jsx)("input",{...L,disabled:c,ref:Cd(T,m),type:"text",autoComplete:"off",enterKeyHint:"send","aria-label":u??R("aui.ask.label"),placeholder:l??R("aui.ask.placeholder"),value:_,onChange:U=>h(U.target.value)}),(0,Me.jsx)("button",{ref:I,type:"submit",className:"ob-pede__envia","aria-label":R("aui.ask.send"),"aria-disabled":H||void 0,children:z==="pensa"?(0,Me.jsx)(Ed,{}):(0,Me.jsx)(Vr,{nome:"arrow-right"})})]}),n.length>0&&z!=="confere"&&(0,Me.jsx)("div",{className:"ob-pede__ideias",children:n.map(U=>(0,Me.jsx)(Nt,{size:"sm",variant:"secondary",disabled:c,onClick:()=>{I.current.focus({preventScroll:!0}),h(U),A(U)},children:U},U))})]})}var Ot=j(ue(),1);var Et=j(ee(),1),Kr=({nome:e})=>(0,Et.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:Ke[e]()}),Td=()=>()=>{},Sd=()=>(0,Ot.useSyncExternalStore)(Td,()=>!1,()=>!0),Nn=e=>{let t=typeof e=="string"&&/^(\d{4})-(0[1-9]|1[0-2])$/.exec(e);return t?t[1]*12+(t[2]-1):null},Yr=e=>String(Math.floor(e/12)).padStart(4,"0")+"-"+String(e%12+1).padStart(2,"0"),Gr=()=>{let e=new Date;return e.getFullYear()*12+e.getMonth()};function Xr({value:e,defaultValue:t,onChange:a,min:i,max:n,label:o,align:r="start",size:s="md",disabled:u,defaultOpen:l=!1,className:c,...d}){let p=he(),m=Sd(),[L,M]=(0,Ot.useState)(t),[v,_]=(0,Ot.useState)(l),z=Nn(e===void 0?L:e),D=Nn(i)??0,N=n===null?1/0:Nn(n)??(m?1/0:Gr()),B=W=>Math.max(D,Math.min(N,W)),[q,g]=(0,Ot.useState)(null),E=(0,Ot.useRef)(null),x=(0,Ot.useRef)(null),T=(0,Ot.useRef)(!1),I=q??B(z??(N===1/0?m?24312:Gr():N)),w=Math.floor(I/12),f=Ya(w),b=W=>{g(null),T.current=W,_(W)},O=W=>{T.current=!0,g(B(W))};(0,Ot.useEffect)(()=>{T.current&&v&&E.current?.querySelector('.ob-periodo__mes[tabindex="0"]')?.focus({preventScroll:!0}),T.current=!1},[v,I]);let h=W=>{W!==z&&(e===void 0&&M(Yr(W)),a?.(Yr(W))),x.current?.focus({preventScroll:!0}),b(!1)},k=W=>{if(W.altKey||W.ctrlKey||W.metaKey)return;let V=yt(p)?-1:1,P={ArrowLeft:I-V,ArrowRight:I+V,ArrowUp:I-4,ArrowDown:I+4,Home:w*12,End:w*12+11,PageUp:I-12,PageDown:I+12}[W.key];P!==void 0&&(W.preventDefault(),O(P))},C=(W,V)=>new Intl.DateTimeFormat(p,{timeZone:"UTC",...V}).format(Date.UTC(Math.floor(W/12),W%12,1)),A=W=>{let V=C(W,{month:"long",year:"numeric"});return V.charAt(0).toLocaleUpperCase(p)+V.slice(1)},F=z===null?R("aui.period.choose"):A(z);return(0,Et.jsxs)("div",{...d,className:["ob-periodo",c].filter(Boolean).join(" "),children:[(0,Et.jsx)(Nt,{ref:x,variant:"secondary",size:s,disabled:u,"aria-haspopup":"dialog","aria-expanded":v,"aria-label":o?`${o}: ${F}`:void 0,onClick:()=>b(!v),children:F}),(0,Et.jsxs)(Zi,{ref:E,open:v,onClose:()=>b(!1),align:r,offset:10,width:300,focusOnOpen:!1,"aria-label":o??R("aui.period.choose"),children:[(0,Et.jsxs)("div",{className:"ob-periodo__ano",children:[(0,Et.jsx)(Pt,{size:"sm",className:"ob-periodo__volta",icon:(0,Et.jsx)(Kr,{nome:"back"}),label:R("aui.period.prevYear"),disabled:w*12<=D,onClick:()=>g(B(I-12))}),(0,Et.jsx)("span",{ref:f,"aria-live":"polite",children:w}),(0,Et.jsx)(Pt,{size:"sm",className:"ob-periodo__segue",icon:(0,Et.jsx)(Kr,{nome:"back"}),label:R("aui.period.nextYear"),disabled:w*12+12>N,onClick:()=>g(B(I+12))})]}),(0,Et.jsx)("div",{className:"ob-periodo__meses",role:"group","aria-label":R("aui.period.months",{year:w}),onKeyDown:k,children:Array.from({length:12},(W,V)=>{let P=w*12+V;return(0,Et.jsx)("button",{type:"button",className:"ob-periodo__mes",tabIndex:P===I?0:-1,disabled:P<D||P>N,"aria-pressed":P===z,"aria-label":A(P),onClick:()=>h(P),children:C(P,{month:"short"}).replace(/\.$/,"")},V)})})]})]})}var Mi=j(ue(),1);var qt=j(ue(),1);var Wt=270,ea=-135,Mn=45,En=120,Ld=200,Ha=(e,t,a)=>Math.min(a,Math.max(t,e)),Cn=e=>{let[t,a=0]=String(e).split("e");return Ha((t.split(".")[1]??"").length-a,0,12)};function ki({value:e,defaultValue:t,onChange:a,min:i,max:n,step:o,format:r,salta:s,folga:u=0,recolhido:l=!1}){let c=n-i>0?n-i:0,d=o>0?o:1,p=Math.max(Cn(d),Cn(i)),m=Math.floor(c/d+1e-9),L=h=>+(i+Ha(Math.round((h-i)/d)||0,0,m)*d).toFixed(p),M=r??(h=>Fe(h,{minimumFractionDigits:Cn(d),maximumFractionDigits:p})),v=h=>c?(h-i)/c:0,[_,z]=(0,qt.useState)(t??i),D=L(e!==void 0?e:_),N=l?0:v(D),B=(0,qt.useRef)(null),q=(0,qt.useRef)(null),g=(0,qt.useRef)(null),E=M(D),[x]=(0,qt.useState)(()=>({pos:N,alvo:N,quadro:0,ritmo:En,dito:D,recolhido:l,inicio:{pos:N,texto:E}}));Object.assign(x,{campo:B,disco:q,atual:D,passo:d,escreve:M,passos:m,pontas:[M(i),M(L(n))],textoEm:h=>M(L(i+h*c))});let T=()=>{if(Ce())return x.pos=x.alvo,x.desenha(1/0);if(x.quadro)return;let h,k=C=>{let A=h===void 0?16:Math.min(50,C-h),F=x.alvo-x.pos;h=C,x.pos=Math.abs(F)<8e-4?x.alvo:x.pos+F*(1-Math.exp(-A/x.ritmo));let W=x.desenha(A);x.quadro=x.pos===x.alvo&&!W?0:requestAnimationFrame(k)};x.quadro=requestAnimationFrame(k)};(0,qt.useLayoutEffect)(()=>{(D!==x.dito||l!==x.recolhido)&&(x.ritmo=En,x.dito=D,x.recolhido=l),x.alvo=N,x.pos!==x.alvo?T():x.quadro||x.desenha(1/0)}),(0,qt.useEffect)(()=>()=>{cancelAnimationFrame(x.quadro),x.quadro=0},[x]);let I=(h,k)=>{let C=L(h);x.ritmo=k,C!==x.dito&&(x.dito=C,e===void 0&&z(C),a?.(C))};x.gira=(h,k)=>I(i+Ha(h,0,1)*c,k);let w=h=>{let k=q.current.getBoundingClientRect(),C=h.clientX-k.left-k.width/2,A=h.clientY-k.top-k.height/2;return{a:Math.atan2(C,-A)*180/Math.PI,d:Math.hypot(C,A)*2/k.width}},f=h=>{if(h.button!==0||g.current||B.current.matches(":disabled"))return;let k=w(h);B.current.focus({preventScroll:!0});try{q.current.setPointerCapture(h.pointerId)}catch{}g.current={id:h.pointerId,a:k.a,bruto:v(D)},q.current.dataset.pega="",k.d>s&&Math.abs(k.a-ea-v(D)*Wt)>=u&&x.gira(g.current.bruto=Ha((k.a-ea)/Wt,0,1),En)},b=h=>{let k=g.current;if(!k||k.id!==h.pointerId)return;let C=w(h);if(C.d<.12){k.a=null;return}if(k.a!==null){let A=(C.a-k.a+540)%360-180;A&&x.gira(k.bruto=Ha(k.bruto+A/Wt,-1/3,4/3),Mn)}k.a=C.a},O=h=>{g.current?.id===h.pointerId&&(g.current=null,delete q.current.dataset.pega)};return(0,qt.useEffect)(()=>{let h=q.current,k={t:-1/0,meu:!1,bruto:0},C=F=>{F.timeStamp-k.t>Ld&&(k.meu=h.contains(F.target)?null:!1),k.t=F.timeStamp},A=F=>{if(k.meu===!1||F.ctrlKey||B.current.matches(":disabled"))return;let W=F.deltaMode===1?16:F.deltaMode===2?400:1,V=(Math.abs(F.deltaY)>=Math.abs(F.deltaX)?-F.deltaY:F.deltaX)*W;V&&(k.meu===null&&(k.bruto=x.alvo,k.meu=V>0?x.alvo<1:x.alvo>0,!k.meu)||(F.preventDefault(),k.bruto=Ha(k.bruto+V/Math.min(2e3,Math.max(1,x.passos)*100),0,1),x.gira(k.bruto,Mn)))};return window.addEventListener("wheel",C,{capture:!0,passive:!0}),h.addEventListener("wheel",A,{passive:!1}),()=>{window.removeEventListener("wheel",C,{capture:!0}),h.removeEventListener("wheel",A)}},[x]),x.noCampo={type:"range",dir:"ltr",min:i,max:n,step:d,value:D,onChange:h=>I(h.target.valueAsNumber,Mn)},x.noDisco={ref:q,"aria-hidden":"true",onMouseDown:h=>h.preventDefault(),onPointerDown:f,onPointerMove:b,onPointerUp:O,onPointerCancel:O,onLostPointerCapture:O},x}var Ni=(e,t)=>a=>{if(e.current=a,typeof t=="function")return t(a);t&&(t.current=a)};var ct=j(ee(),1),Fa=51,Ad=75,Rd=Array.from({length:Fa},(e,t)=>{let a=ea+t*Wt/(Fa-1),i=a*Math.PI/180;return{"--a":+a.toFixed(2)+"deg","--lx":+(Math.cos(i)+Math.sin(i)).toFixed(3),"--ly":+(Math.cos(i)-Math.sin(i)).toFixed(3)}}),zd=(()=>{let t=(a,i)=>{let n=i*2*Math.PI/48;return(100+a*Math.sin(n)).toFixed(2)+" "+(100-a*Math.cos(n)).toFixed(2)};return"M"+t(91,0)+Array.from({length:48},(a,i)=>"Q"+t(107,i+.5)+" "+t(91,i+1)).join("")+"Z"})();function Zr({value:e,defaultValue:t,onChange:a,min:i=0,max:n=100,step:o=1,label:r,format:s,size:u="md",disabled:l=!1,name:c,id:d,className:p,style:m,ref:L,...M}){he();let v=ki({value:e,defaultValue:t,onChange:a,min:i,max:n,step:o,format:s,salta:.78}),{inicio:_,disco:z,pontas:D,atual:N}=v,B=Math.round(_.pos*(Fa-1)),q=(0,Mi.useRef)(null),[g]=(0,Mi.useState)(()=>({indice:B,calor:Array.from({length:Fa},(x,T)=>+(T===B))}));v.desenha=x=>{let T=z.current?.querySelectorAll(".ob-roda__risco");if(!T)return!1;let I=g.indice,w=g.indice=Math.round(v.pos*(Fa-1));for(let b=0;b<Fa;b++){let O=b>=Math.min(I,w)&&b<=Math.max(I,w)&&I!==w,h=b===w||O&&x!==1/0?1:g.calor[b]*Math.exp(-x/Ad);h<.02&&(h=0),h!==g.calor[b]&&(T[b].lastChild.style.opacity=+(g.calor[b]=h).toFixed(3)),O&&T[b].toggleAttribute("data-cheio",b<w)}z.current.style.setProperty("--giro",(ea+v.pos*Wt).toFixed(2)+"deg");let f=v.textoEm(v.pos);return q.current.textContent!==f&&(q.current.textContent=f),g.calor.some((b,O)=>b!==+(O===w))};let E=Math.max(...D.map(x=>x.length));return(0,ct.jsxs)("div",{className:["ob-roda",p].filter(Boolean).join(" "),"data-size":u,style:m,children:[(0,ct.jsx)("input",{...M,...v.noCampo,ref:Ni(v.campo,L),className:"ob-roda__campo",id:d,name:c,disabled:l,"aria-label":M["aria-label"]??(M["aria-labelledby"]?void 0:r),"aria-valuetext":v.escreve(N)}),(0,ct.jsxs)("div",{...v.noDisco,className:"ob-roda__disco",children:[Rd.map((x,T)=>(0,ct.jsx)("i",{className:"ob-roda__risco",style:x,"data-cheio":T<B?"":void 0,children:(0,ct.jsx)("b",{style:{opacity:T===B?1:0}})},T)),(0,ct.jsx)("span",{className:"ob-roda__sulco"}),(0,ct.jsx)("span",{className:"ob-roda__borda",children:(0,ct.jsx)("svg",{viewBox:"0 0 200 200",focusable:"false",children:(0,ct.jsx)("path",{d:zd})})}),(0,ct.jsx)("span",{className:"ob-roda__aro"}),(0,ct.jsx)("i",{className:"ob-roda__marca"}),(0,ct.jsxs)("span",{className:"ob-roda__poco",children:[(0,ct.jsx)("strong",{ref:q,"data-letras":E>7?"muitas":E>5?"seis":E>3?"quatro":void 0,children:_.texto}),r!=null&&(0,ct.jsx)("small",{children:r})]}),(0,ct.jsx)("span",{className:"ob-roda__ponta",children:D[0]}),(0,ct.jsx)("span",{className:"ob-roda__ponta",children:D[1]})]})]})}var ta=j(ue(),1);var He=j(ee(),1),Ei=61,Tn=Wt/(Ei-1),Jr={md:280,sm:208},Pd=90,Id=Array.from({length:Ei},(e,t)=>{let a=(ea+t*Tn)*Math.PI/180,i=n=>(100+n*Math.sin(a)).toFixed(2)+" "+(100-n*Math.cos(a)).toFixed(2);return"M"+i(92)+"L"+i(98)}).join(""),Qr=e=>(0,He.jsx)("svg",{...e,viewBox:"0 0 200 200",focusable:"false",children:(0,He.jsx)("path",{d:Id})}),Dd=({nome:e,size:t=14})=>(0,He.jsx)("svg",{width:t,height:t,viewBox:(bi[e]??[0,0]).join(" ")+" 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:Ke[e]?.()}),es=e=>e>7?"muitas":e>5?"seis":e>3?"quatro":void 0;function ts({value:e,defaultValue:t,onChange:a,min:i=0,max:n=100,step:o=1,label:r,icon:s,detail:u,unit:l,format:c,off:d=!1,offText:p,size:m="md",disabled:L=!1,id:M,name:v,className:_,style:z,ref:D,...N}){he();let B=ki({value:e,defaultValue:t,onChange:a,min:i,max:n,step:o,format:c,salta:.6,folga:8,recolhido:d}),{inicio:q,disco:g,pontas:E,atual:x}=B,T=(0,ta.useRef)(null),I=(0,ta.useRef)(null),w=(0,ta.useRef)(null),f=(0,ta.useRef)(-1/0),b=(0,ta.useRef)(q.pos),O=(0,ta.useId)(),h=Ya(r,s),k=Ya(u),C=p??R("aui.arc.off"),A=Math.max(...E.map(W=>W.length)),F=(W,V,P)=>{let $=w.current,X=$.textContent,y=performance.now();if(X===W||($.textContent=W,P===1/0||y-f.current<Pd||typeof $.animate!="function"))return;f.current=y;for(let Q of $.parentNode.querySelectorAll("[data-copia]"))Q.remove();let H=$.cloneNode(!1),J=V?1:-1,U={duration:260,easing:"cubic-bezier(0.22, 1, 0.36, 1)"};H.textContent=X,H.setAttribute("data-copia",""),$.parentNode.append(H);let Z=H.animate([{opacity:1,translate:"0 0",filter:"blur(0)"},{opacity:0,translate:`0 ${-55*J}%`,filter:"blur(4px)"}],{...U,fill:"forwards"});Z.onfinish=Z.oncancel=()=>H.remove(),$.getAnimations().forEach(Q=>Q.cancel()),$.animate([{opacity:0,translate:`0 ${55*J}%`,filter:"blur(4px)"},{opacity:1,translate:"0 0",filter:"blur(0)"}],U)};return B.desenha=W=>{if(!g.current)return!1;let V=Math.round(B.pos*(Ei-1)),P=g.current.style;return P.setProperty("--giro",(ea+B.pos*Wt).toFixed(2)+"deg"),P.setProperty("--risco",(V*Tn).toFixed(2)+"deg"),I.current?.vai(B.pos*Wt/360),d||F(B.textoEm(B.pos),B.pos>b.current,W),b.current=B.pos,!1},(0,ta.useLayoutEffect)(()=>{let W=Jr[m]??Jr.md,V=Tt([T.current],()=>({raio:W*.335,grosso:W*.025,centro:W/2}),{direto:!0,prende:!0,comeco:ea});return I.current=V,V.vai(B.pos*Wt/360),()=>{V.fim(),I.current=null}},[m,B]),(0,He.jsxs)("div",{className:["ob-arco",_].filter(Boolean).join(" "),"data-size":m,"data-off":d||void 0,style:z,children:[(0,He.jsx)("input",{...N,...B.noCampo,ref:Ni(B.campo,D),className:"ob-arco__campo",id:M,name:v,disabled:L||d,"aria-label":N["aria-label"]??(N["aria-labelledby"]?void 0:r),"aria-valuetext":d?C:B.escreve(x)+(l??""),"aria-describedby":[N["aria-describedby"],u!=null&&O].filter(Boolean).join(" ")||void 0}),(0,He.jsxs)("div",{...B.noDisco,className:"ob-arco__disco","data-parado":L&&!d||void 0,style:{"--giro":(ea+q.pos*Wt).toFixed(2)+"deg","--risco":(Math.round(q.pos*(Ei-1))*Tn).toFixed(2)+"deg"},children:[(0,He.jsx)("span",{className:"ob-arco__prato"}),(0,He.jsx)(Qr,{className:"ob-arco__riscos"}),(0,He.jsx)(Qr,{className:"ob-arco__riscos ob-arco__riscos--cheios"}),(0,He.jsx)("i",{className:"ob-arco__ponta"}),(0,He.jsx)("span",{className:"ob-arco__sulco"}),(0,He.jsx)("span",{ref:T,className:"ob-arco__traco"}),(0,He.jsxs)("span",{className:"ob-arco__meio",children:[(r!=null||s)&&(0,He.jsxs)("span",{ref:h,className:"ob-arco__nome",children:[s&&(0,He.jsx)(Dd,{nome:s}),r]}),(0,He.jsxs)("span",{className:"ob-arco__valor",children:[(0,He.jsxs)("span",{className:"ob-arco__ligado","data-letras":es(A),children:[(0,He.jsx)("span",{className:"ob-arco__numero",children:(0,He.jsx)("strong",{ref:w,children:q.texto})}),l&&(0,He.jsx)("small",{children:l})]}),(0,He.jsx)("span",{className:"ob-arco__desligado","data-letras":es(C.length),children:C})]}),u!=null&&(0,He.jsx)("span",{ref:k,id:O,className:"ob-arco__nota",children:u})]}),(0,He.jsx)("i",{className:"ob-arco__bola",children:(0,He.jsx)("b",{})})]})]})}var Oa=j(ue(),1);var Kt=j(ee(),1),Bd={2:"ABC",3:"DEF",4:"GHI",5:"JKL",6:"MNO",7:"PQRS",8:"TUV",9:"WXYZ"},Hd=140,Fd=450,Od=80,Sn={ArrowLeft:-1,ArrowRight:1,ArrowUp:-3,ArrowDown:3},as=({nome:e})=>(0,Kt.jsx)("svg",{className:"ob-icon",viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false",children:Ke[e]()}),Ln=new WeakMap;function is(e){clearTimeout(Ln.get(e)?.relogio),Ln.set(e,{desde:performance.now()}),e.dataset.funda=""}function ns(e){let t=Ln.get(e);t&&(t.relogio=setTimeout(()=>{delete e.dataset.funda},Math.max(0,Hd-(performance.now()-t.desde))))}function os({value:e,defaultValue:t="",onChange:a,length:i,onComplete:n,letters:o=!0,action:r,disabled:s=!1,className:u,...l}){he();let[c,d]=(0,Oa.useState)(t),p=String((e!==void 0?e:c)??""),[m,L]=(0,Oa.useState)(!1),[M]=(0,Oa.useState)(()=>({dedos:new Map,feitas:new Set,repete:0})),v=i>=1?Math.floor(i):1/0,_=f=>{e===void 0&&d(f),L(!0),a?.(f),f.length===v&&f.length>p.length&&n?.(f)},z=f=>{s||(f==="acao"?r?.onClick?.():f==="apaga"?p&&_(p.slice(0,-1)):p.length<v&&_(p+f))};M.toca=z,(0,Oa.useEffect)(()=>()=>clearTimeout(M.repete),[M]);let D=f=>f.target.closest("[data-tecla]"),N=f=>{is(f),ns(f)},B=f=>{let b=D(f);if(!b||f.button!==0||s)return;M.dedos.set(f.pointerId,b),is(b);let{tecla:O}=b.dataset;if(O==="acao"||(M.feitas.add(b),z(O),O!=="apaga"))return;let h=()=>{M.toca("apaga"),M.repete=setTimeout(h,Od)};clearTimeout(M.repete),M.repete=setTimeout(h,Fd)},q=f=>{let b=M.dedos.get(f.pointerId);!b||f.type==="pointerout"&&b.contains(f.relatedTarget)||(M.dedos.delete(f.pointerId),b.dataset.tecla==="apaga"&&clearTimeout(M.repete),ns(b))},g=f=>{let b=D(f);!b||M.feitas.delete(b)&&f.detail>0||s||(f.detail===0&&N(b),z(b.dataset.tecla))},E=f=>{let b=D(f);f.preventDefault(),b&&!document.activeElement?.matches("input, textarea, [contenteditable]")&&b.focus({preventScroll:!0})},x=["1","2","3","4","5","6","7","8","9",r?"acao":null,"0","apaga"],T=f=>{if(f.ctrlKey||f.metaKey||f.altKey)return;let b=h=>f.currentTarget.querySelector(`[data-tecla="${h}"]`);if(Sn[f.key]){f.preventDefault();let h=x.indexOf(D(f)?.dataset.tecla),k=h+Sn[f.key],C=Math.abs(Sn[f.key])===3||Math.floor(k/3)===Math.floor(h/3);h>=0&&C&&x[k]&&b(x[k]).focus();return}let O=/^[0-9]$/.test(f.key)?f.key:f.key==="Backspace"||f.key==="Delete"?"apaga":null;O&&(f.preventDefault(),!(s||f.repeat&&O!=="apaga")&&(N(b(O)),z(O)))},I=m?v===1/0?R("aui.otp.digits",{count:p.length}):R("aui.keypad.typed",{count:p.length,total:v}):"",w={acao:r?.label,apaga:R("aui.keypad.delete")};return(0,Kt.jsxs)("div",{...l,role:"group",dir:"ltr","aria-label":l["aria-label"]??(l["aria-labelledby"]?void 0:R("aui.keypad.label")),className:["ob-teclado",u].filter(Boolean).join(" "),"data-disabled":s||void 0,onPointerDown:B,onPointerUp:q,onPointerCancel:q,onPointerOut:q,onMouseDown:E,onClick:g,onKeyDown:T,children:[x.map(f=>f===null?(0,Kt.jsx)("span",{},"vaga"):(0,Kt.jsxs)("button",{type:"button",className:"ob-teclado__tecla","data-tecla":f,"data-vazio":f==="apaga"&&!p||void 0,"aria-label":w[f],title:w[f],"aria-disabled":s||void 0,children:[f==="apaga"?(0,Kt.jsx)(as,{nome:"backspace"}):f==="acao"?typeof r.icon=="string"?(0,Kt.jsx)(as,{nome:r.icon}):r.icon:(0,Kt.jsx)("b",{children:f}),o&&f>"0"&&f<="9"&&(0,Kt.jsx)("small",{"aria-hidden":"true",children:Bd[f]??"\xA0"})]},f)),(0,Kt.jsx)("span",{className:"ob-sr","aria-live":"polite",children:I})]})}var Lt=j(ue(),1);var ge=j(ee(),1),qd=()=>()=>{},Wd=()=>(0,Lt.useSyncExternalStore)(qd,()=>!1,()=>!0),Ci=864e5,An=3,ya=e=>new Date(e*Ci),_a=e=>ya(e).toISOString().slice(0,10);function Rn(e){if(typeof e!="string"||!/^\d{4}-\d\d-\d\d$/.test(e))return null;let t=Date.parse(e+"T00:00:00Z")/Ci;return Number.isInteger(t)&&_a(t)===e?t:null}var $d=()=>{let e=new Date;return Math.round(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())/Ci)},ei=(e,t,a)=>{let i=ya(e);return Date.UTC(i.getUTCFullYear(),i.getUTCMonth()+t,a)/Ci},zn=(e,t)=>Math.min(ei(e,t,ya(e).getUTCDate()),ei(e,t+1,0));function jd(e,t){let a=ei(e,0,1),i=ei(e,1,0),n=a-(ya(a).getUTCDay()-t+7)%7;return{primeiro:a,ultimo:i,inicio:n,semanas:Math.floor((i-n)/7)+1,linha:Math.floor((e-n)/7),coluna:(e-n)%7}}var rs=(e,t)=>e.charAt(0).toLocaleUpperCase(t)+e.slice(1),Pn=({nome:e})=>(0,ge.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:Ke[e]()});function ss({value:e,defaultValue:t,onChange:a,view:i,defaultView:n="week",onViewChange:o,events:r=[],onAdd:s,addLabel:u,action:l,today:c,weekStart:d,className:p,style:m,"aria-label":L}){let M=he(),v=Wd(),_=(0,Lt.useRef)(null),z=(0,Lt.useRef)(!1),[D,N]=(0,Lt.useState)(t),[B,q]=(0,Lt.useState)(n),g=Rn(c)??(v?null:$d()),E=Rn(e)??Rn(D)??g,x=E??0,T=(i??B)==="month"?"month":"week",I=T==="month",w=d??(/^(pt|en)\b/.test(M)?0:1),{primeiro:f,ultimo:b,inicio:O,semanas:h,linha:k,coluna:C}=jd(x,w),[A,F]=(0,Lt.useState)(E),[W,V]=(0,Lt.useState)(!1),[P,$]=(0,Lt.useState)();A!==E&&(F(E),A!==null&&(V(!0),ei(A,0,1)!==f&&$(x>A?"frente":"tras")));let X=ie=>{ie!==E&&(e===void 0&&N(_a(ie)),a?.(_a(ie)))},y=ie=>{z.current=!0,X(ie)},H=ie=>X(I?zn(x,ie):x+7*ie);(0,Lt.useLayoutEffect)(()=>{z.current&&_.current.querySelector(".ob-cal__botao[data-escolhido]")?.focus({preventScroll:!0}),z.current=!1},[E]);let J=ie=>{if(ie.altKey||ie.ctrlKey||ie.metaKey)return;let se=yt(M)?-1:1,De={ArrowLeft:x-se,ArrowRight:x+se,ArrowUp:x-7,ArrowDown:x+7,Home:x-C,End:x-C+6,PageUp:zn(x,-1),PageDown:zn(x,1)}[ie.key];De!==void 0&&(ie.preventDefault(),y(De))},U=(ie,se)=>new Intl.DateTimeFormat(M,{timeZone:"UTC",...se}).format(ya(ie)),Z=new Map;for(let ie of r)Z.set(ie.date,[...Z.get(ie.date)??[],ie]);let Q=[...Z.get(_a(x))??[]].sort((ie,se)=>(ie.time??"").localeCompare(se.time??"")),be=Q.length>An?An-1:An,Ye=Q.slice(0,be),We=Q.length-Ye.length,ae=rs(U(x,{month:"long",year:"numeric"}),M);return(0,ge.jsxs)("section",{ref:_,className:["ob-cal",p].filter(Boolean).join(" "),"aria-label":L??R("aui.cal.label"),"data-vaga":E===null||void 0,style:{"--semanas":I?h:1,"--linha":k,"--disco":I?k:0,"--coluna":C,"--itens":Math.max(1,Ye.length+(We?1:0)),...m},children:[(0,ge.jsxs)("div",{className:"ob-cal__topo",children:[(0,ge.jsx)(Pa,{variant:"tray",size:"sm","aria-label":R("aui.cal.view"),value:T,onChange:ie=>{i===void 0&&q(ie),o?.(ie)},options:[{value:"week",label:R("aui.cal.week")},{value:"month",label:R("aui.cal.month")}]}),(0,ge.jsxs)("div",{className:"ob-cal__acoes",children:[(0,ge.jsx)(Pt,{variant:"secondary",className:"ob-cal__volta",icon:(0,ge.jsx)(Pn,{nome:"back"}),label:R(I?"aui.cal.prevMonth":"aui.cal.prevWeek"),onClick:()=>H(-1)}),(0,ge.jsx)(Pt,{variant:"secondary",className:"ob-cal__segue",icon:(0,ge.jsx)(Pn,{nome:"back"}),label:R(I?"aui.cal.nextMonth":"aui.cal.nextWeek"),onClick:()=>H(1)}),l]})]}),(0,ge.jsxs)("time",{className:"ob-cal__data",dateTime:E===null?void 0:_a(x),children:[(0,ge.jsx)("span",{className:"ob-cal__numero","data-entra":W||void 0,children:ya(x).getUTCDate()},"n"+x)," ",(0,ge.jsxs)("span",{className:"ob-cal__nome","data-entra":W||void 0,children:[(0,ge.jsx)("strong",{children:rs(U(x,{weekday:"long"}),M)})," ",(0,ge.jsx)("small",{children:ae})]},"d"+x)]}),(0,ge.jsxs)("div",{className:"ob-cal__sulco",role:"grid","aria-label":ae,onKeyDown:J,children:[(0,ge.jsx)("div",{className:"ob-cal__semana ob-cal__letras",role:"row",children:Array.from({length:7},(ie,se)=>(0,ge.jsx)("span",{role:"columnheader","aria-label":U(O+se,{weekday:"long"}),children:U(O+se,{weekday:"narrow"})},se))}),(0,ge.jsxs)("div",{className:"ob-cal__janela",role:"rowgroup",children:[(0,ge.jsx)("span",{className:"ob-cal__disco","aria-hidden":"true"}),(0,ge.jsx)("div",{className:"ob-cal__dias",role:"presentation","data-entra":P,children:Array.from({length:h},(ie,se)=>(0,ge.jsx)("div",{className:"ob-cal__semana",role:"row","data-fora":!I&&se!==k||void 0,children:Array.from({length:7},(De,it)=>{let Ee=O+se*7+it,Be=Z.get(_a(Ee))?.length??0,dt=Ee===E;return(0,ge.jsx)("div",{role:"gridcell","aria-selected":dt,children:(0,ge.jsxs)("button",{type:"button",className:"ob-cal__botao",tabIndex:dt?0:-1,onClick:()=>y(Ee),"data-escolhido":dt||void 0,"data-outro":Ee<f||Ee>b||void 0,"aria-current":Ee===g?"date":void 0,"aria-label":[U(Ee,{dateStyle:"full"}),Be?R("aui.cal.events",{count:Be}):""].filter(Boolean).join(", "),children:[ya(Ee).getUTCDate(),Be>0&&(0,ge.jsx)("span",{className:"ob-cal__pontos","aria-hidden":"true",children:Array.from({length:Math.min(3,Be)},(xt,_t)=>(0,ge.jsx)("i",{},_t))})]})},it)})},se))},f)]})]}),(0,ge.jsxs)("div",{className:"ob-cal__pe",children:[(0,ge.jsx)("div",{className:"ob-cal__agenda","aria-live":"polite",children:(0,ge.jsxs)("ul",{"data-entra":W||void 0,children:[Ye.map((ie,se)=>(0,ge.jsxs)("li",{children:[ie.time&&(0,ge.jsx)("time",{children:ie.time}),(0,ge.jsx)("b",{children:ie.title}),ie.place&&(0,ge.jsx)("span",{children:ie.place})]},ie.id??se)),!Q.length&&(0,ge.jsx)("li",{children:(0,ge.jsx)("span",{children:R("aui.cal.empty")})}),We>0&&(0,ge.jsx)("li",{children:(0,ge.jsx)("span",{children:R("aui.cal.more",{count:We})})})]},x)}),s&&(0,ge.jsx)(Pt,{variant:"primary",className:"ob-cal__mais",icon:(0,ge.jsx)(Pn,{nome:"plus"}),label:u??R("aui.cal.add"),onClick:()=>s(_a(x))})]})]})}var ce=j(ue(),1);var G=j(ee(),1),Ms=j(ue(),1),Ti=(...e)=>e.filter(Boolean).join(" "),qa=({nome:e,size:t=16,grosso:a=1.9})=>(0,G.jsx)("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:a,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:Ke[e]()}),Vd=["byte","kilobyte","megabyte","gigabyte","terabyte"],gs=e=>Math.min(4,Math.floor(Math.log10(Math.max(1,e))/3+1e-9)),bs=(e,t)=>t>1&&e/1e3**t<100?1:0,Fn=e=>{let t=gs(e);return Fe(e/1e3**t,{style:"unit",unit:Vd[t],unitDisplay:t?"short":"long",maximumFractionDigits:bs(e,t)})},Ud=(e,t)=>{let a=gs(t),i=bs(t,a);return Fe(e/1e3**a,{minimumFractionDigits:i,maximumFractionDigits:i})},Kd=(e,t)=>{try{return new Intl.NumberFormat($e(),{style:"unit",unit:t,unitDisplay:"narrow"}).formatToParts(e).filter(a=>a.type!=="literal").map(a=>a.value).join("\xA0")}catch{return`${e}`}},Yd=e=>{let t=e>=60,a=t?Math.round(e/60):e;return R("aui.file.left",{count:a,time:Kd(a,t?"minute":"second")})},Gd=e=>{let t=e.lastIndexOf(".");return t>0&&e.length-t<=6?[e.slice(0,t),e.slice(t)]:[e,""]},vs=e=>(e??"").split(",").map(t=>t.trim().toLowerCase()).filter(Boolean);function Xd({name:e,type:t=""},a){let i=vs(a),n=e.toLowerCase(),o=t.toLowerCase();return!i.length||i.some(r=>r==="*/*"?!0:r.startsWith(".")?n.endsWith(r):r.endsWith("/*")?o?o.startsWith(r.slice(0,-1)):Si(e)+"/*"===r:o===r)}var cs={"image/*":"aui.file.images","video/*":"aui.file.videos","audio/*":"aui.file.audio"};function xs(e){let t=[...new Set(vs(e).filter(a=>a!=="*/*").map(a=>cs[a]?R(cs[a]):a.replace(/^\.|^.*\//,"").toUpperCase()))];try{return new Intl.ListFormat($e(),{type:"disjunction"}).format(t)}catch{return t.join(", ")}}function Zd(e,t,a){if(e.length>1)return R("aui.file.rejected",{count:e.length});let[{file:i,reason:n}]=e;return n==="type"?R("aui.file.badType",{name:i.name,types:xs(t)}):n==="size"?R("aui.file.tooBig",{name:i.name,size:Fn(a)}):R("aui.file.onlyOne")}var ti=(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)("path",{d:"M13.500 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.500z"}),(0,G.jsx)("path",{d:"M13.500 3v3.500a2 2 0 0 0 2 2H19"})]}),Jd={image:(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)("rect",{x:"3",y:"4.500",width:"18",height:"15",rx:"2.500"}),(0,G.jsx)("circle",{cx:"8.300",cy:"9.500",r:"1.500"}),(0,G.jsx)("path",{d:"m3.500 17.500 4.700-4.200 3.200 2.800 4.300-4.600 5 5"})]}),video:(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)("rect",{x:"3",y:"4.500",width:"18",height:"15",rx:"2.500"}),(0,G.jsx)("path",{d:"M10 9v6l5-3z"})]}),audio:(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)("circle",{cx:"6.500",cy:"17.500",r:"2.500"}),(0,G.jsx)("circle",{cx:"17",cy:"15.500",r:"2.500"}),(0,G.jsx)("path",{d:"M9 17.500V6l10.500-2.200v11.700"})]}),pdf:(0,G.jsxs)(G.Fragment,{children:[ti,(0,G.jsx)("path",{d:"M8.300 17.800c2.500-1 4-3.900 4-5.800 0-1.300-1.500-1.300-1.500 0 0 2.100 2.200 4.200 4.900 4.200"})]}),text:(0,G.jsxs)(G.Fragment,{children:[ti,(0,G.jsx)("path",{d:"M9 12.500h6M9 16.500h4"})]}),sheet:(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2.500"}),(0,G.jsx)("path",{d:"M3 9.300h18M3 14.700h18M9.500 9.300V20"})]}),slides:(0,G.jsx)(G.Fragment,{children:(0,G.jsx)("path",{d:"M3 4h18M4.500 4v10a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V4M12 16v4.500M8.500 20.500h7M9 12v-1.500M12 12V8M15 12V9.500"})}),zip:(0,G.jsxs)(G.Fragment,{children:[ti,(0,G.jsx)("path",{d:"M9.500 5.800v.400M9.500 9.300v.400"}),(0,G.jsx)("rect",{x:"7.800",y:"12.700",width:"3.400",height:"5",rx:"1.200"})]}),code:(0,G.jsxs)(G.Fragment,{children:[ti,(0,G.jsx)("path",{d:"m10 12-2 2.300 2 2.300M14 12l2 2.300-2 2.300"})]}),key:Ke.key(),file:ti},us=Object.fromEntries(Object.entries({image:"png jpg jpeg gif webp avif heic heif svg bmp tif tiff ico psd ai raw dng",video:"mp4 mov m4v avi mkv webm mpg mpeg wmv",audio:"mp3 wav m4a aac ogg oga flac aiff opus wma",pdf:"pdf",text:"txt md rtf doc docx odt pages epub",sheet:"xls xlsx xlsm ods csv tsv numbers",slides:"ppt pptx odp key",zip:"zip rar 7z tar gz tgz bz2 xz",code:"js mjs ts jsx tsx json html htm css xml yml yaml toml sql py go rb php java kt swift c h cpp cs rs sh",key:"pem crt cer der p12 pfx p8 pub ppk"}).flatMap(([e,t])=>t.split(" ").map(a=>[a,e]))),Si=(e,t="")=>{let a=e.slice(e.lastIndexOf(".")+1).toLowerCase(),i=t.split("/")[0];return e.includes(".")&&Object.hasOwn(us,a)&&us[a]||(["image","video","audio","text"].includes(i)?i:"file")},In=144,ls=new WeakMap,ds=Promise.resolve(),Qd=e=>new Promise((t,a)=>{let i=new FileReader;i.onerror=a,i.onload=()=>{let n=new Image;n.onload=()=>t(n),n.onerror=a,n.src=i.result},i.readAsDataURL(e)}),_s=e=>createImageBitmap(e).catch(()=>Qd(e));async function ep(e,t){let a=await _s(e),{width:i,height:n}=a,o=In/Math.min(i,n),r=document.createElement("canvas"),s=r.getContext("2d");return r.width=Math.min(i*o,In*1.5),r.height=Math.min(n*o,In*1.5),t.w=i,t.h=n,s.imageSmoothingQuality="high",s.drawImage(a,(r.width-i*o)/2,(r.height-n*o)/2,i*o,n*o),a.close?.(),r}function ys(e){let t=ls.get(e);return t||(ls.set(e,t={pronta:null}),t.espera=ds=ds.then(()=>ep(e,t)).then(a=>{t.pronta=a},()=>{})),t}function ws({nome:e,file:t,src:a,size:i=26,aoVer:n}){let o=Si(e,t?.type),r=!a&&o==="image"&&typeof Blob<"u"&&t instanceof Blob?t:null,s=(0,ce.useRef)(null),u=(0,ce.useRef)(null),[l,c]=(0,ce.useState)(null),[d,p]=(0,ce.useState)(null);return(0,ce.useLayoutEffect)(()=>{if(!r)return;let m=!0,L=ys(r),M=v=>{let _=s.current;!m||!_||!L.pronta||(_.width=L.pronta.width,_.height=L.pronta.height,_.getContext("2d").drawImage(L.pronta,0,0),c(r),n?.(r),v&&!Ce()&&_.animate([{opacity:0},{opacity:1}],{duration:200,easing:"ease"}))};return L.pronta?M(!1):L.espera.then(()=>M(!0)),()=>{m=!1}},[r]),(0,ce.useEffect)(()=>{let m=u.current;m?.complete&&!m.naturalWidth&&m.getAttribute("src")&&m.decode?.().catch(()=>p(a))},[a]),a&&d!==a?(0,G.jsx)("img",{ref:u,src:a,alt:"",onError:()=>p(a)}):(0,G.jsxs)(G.Fragment,{children:[!(r&&l===r)&&(0,G.jsx)("svg",{width:i,height:i,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.75,strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","data-familia":o,children:Jd[o]}),r&&(0,G.jsx)("canvas",{ref:s,hidden:l!==r})]})}var tp=140,ap=6,Dn=16,Bn=e=>Array.from(e.dataTransfer?.types??[]).includes("Files"),ks=(e,t,a)=>Math.max(t,Math.min(a,e));function ip(e,t){let[a,i]=(0,ce.useState)(null),n=(0,ce.useRef)({x:0,vx:0});return(0,ce.useEffect)(()=>{let o,r=()=>{clearTimeout(o),i(null)},s=l=>{if(!Bn(l))return;!l.defaultPrevented&&!l.target.closest?.("input, textarea, [contenteditable]")&&(l.preventDefault(),l.dataTransfer.dropEffect="none");let c=e.current;if(!c||t)return;let d=c.getBoundingClientRect(),{clientX:p,clientY:m}=l,L=n.current;n.current={x:p,vx:L.vx*.7+(p-L.x)*.3};let M=c.contains(l.target),v=Math.hypot(Math.max(d.left-p,0,p-d.right),Math.max(d.top-m,0,m-d.bottom)),_=p-(d.left+d.width/2),z=m-(d.top+d.height/2),D=Math.hypot(_,z)||1,N=Math.min(1,D/60)*ap;c.style.setProperty("--puxa-x",(_/D*N).toFixed(1)+"px"),c.style.setProperty("--puxa-y",(z/D*N).toFixed(1)+"px"),i(M?"sobre":v<tp?"perto":null),clearTimeout(o),o=setTimeout(r,700)},u=l=>{l.relatedTarget||r()};return addEventListener("dragover",s),addEventListener("dragleave",u),addEventListener("drop",r),addEventListener("dragend",r),()=>{r(),removeEventListener("dragover",s),removeEventListener("dragleave",u),removeEventListener("drop",r),removeEventListener("dragend",r)}},[t]),[t?null:a,n]}function np({file:e,x:t,y:a,giro:i,ordem:n,aoChegar:o}){let r=(0,ce.useRef)(null);return(0,ce.useLayoutEffect)(()=>{let s=r.current,u=s.parentElement.querySelector(".ob-solta__disco"),l=s.parentElement.getBoundingClientRect(),c=u.getBoundingClientRect(),d=(v,_)=>`translate(${v}px, ${_}px)`,p=c.left-l.left+c.width/2,m=c.top-l.top+c.height/2,L=s.animate([{transform:`${d(t,a)} rotate(${i}deg) scale(0.9)`,opacity:0},{transform:`${d(t,a-8)} rotate(${i}deg) scale(1)`,opacity:1,offset:.22,easing:"cubic-bezier(0.5, 0, 0.3, 1)"},{transform:`${d(p,m)} rotate(${-i/3}deg) scale(0.42)`,opacity:1,offset:.86},{transform:`${d(p,m)} rotate(0deg) scale(0.2)`,opacity:0}],{duration:520,delay:n*70,fill:"both"}),M=setTimeout(o,1200);return L.onfinish=o,()=>{clearTimeout(M),L.onfinish=null,L.cancel()}},[]),(0,G.jsx)("span",{ref:r,className:"ob-solta__voo","aria-hidden":"true",children:(0,G.jsx)(ws,{nome:e.name,file:e,size:30})})}var op=320;function On({onFiles:e,onReject:t,accept:a,maxSize:i,multiple:n=!0,disabled:o=!1,label:r,activeLabel:s,hint:u,error:l,name:c,className:d,style:p,"aria-label":m}){he();let L=(0,ce.useId)(),M=(0,ce.useRef)(null),v=(0,ce.useRef)(null),[_,z]=ip(M,o),[D,N]=(0,ce.useState)([]),[B,q]=(0,ce.useState)(!1),[g,E]=(0,ce.useState)(null),x=(0,ce.useRef)(0),T=l||g&&Zd(g,a,i)||null,[I,w]=(0,ce.useState)(T);T&&T!==I&&w(T),(0,ce.useEffect)(()=>{if(T||!I)return;let k=setTimeout(()=>w(null),op);return()=>clearTimeout(k)},[T,I]),(0,ce.useEffect)(()=>{if(!B)return;let k=setTimeout(()=>q(!1),220);return()=>clearTimeout(k)},[B]);let f=(k,C)=>{if(!k.length||o)return;let A=[],F=[];for(let W of k){let V=Xd(W,a)?i!=null&&W.size>i?"size":!n&&A.length?"count":null:"type";V?F.push({file:W,reason:V}):A.push(W)}if(E(F.length?F:null),F.length&&t?.(F),!!A.length){if(C&&!Ce()){let W=M.current.getBoundingClientRect(),V=ks(z.current.vx*1.2,-Dn,Dn)||Dn/2;N(P=>[...P,...A.slice(0,3).map(($,X)=>({key:++x.current,file:$,ordem:X,giro:V+X*9,x:C.x-W.left+X*14,y:C.y-W.top-X*6}))])}else q(!0);e?.(A)}},b=k=>{N(C=>C.filter(A=>A.key!==k)),q(!0)},O=[a&&xs(a),i!=null&&R("aui.file.upTo",{size:Fn(i)})].filter(Boolean).join(" \xB7 "),h=u??O.charAt(0).toUpperCase()+O.slice(1);return(0,G.jsxs)("div",{ref:M,className:Ti("ob-solta",d),style:p,"data-onde":_??void 0,"data-engole":B||void 0,"data-invalid":T?!0:void 0,"data-disabled":o||void 0,onDragOver:k=>{Bn(k)&&(k.preventDefault(),k.dataTransfer.dropEffect=o?"none":"copy")},onDrop:k=>{Bn(k)&&(k.preventDefault(),f([...k.dataTransfer.files],{x:k.clientX,y:k.clientY}))},children:[(0,G.jsxs)("button",{type:"button",className:"ob-solta__area",disabled:o,"aria-label":m,"aria-describedby":Ti(h&&L+"-dica",T&&L+"-aviso")||void 0,onClick:()=>v.current.click(),children:[(0,G.jsx)("span",{className:"ob-solta__disco",children:(0,G.jsx)(qa,{nome:"share",size:22})}),(0,G.jsxs)("span",{className:"ob-solta__nome",children:[(0,G.jsx)("span",{"data-vez":"parado",children:r??(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)("span",{className:"ob-solta__mouse",children:[R("aui.file.drop"),(0,G.jsxs)("span",{className:"ob-oculto",children:[" ",R("aui.file.orPick")]})]}),(0,G.jsx)("span",{className:"ob-solta__toque",children:R("aui.file.pick")})]})}),(0,G.jsx)("span",{"data-vez":"sobre","aria-hidden":"true",children:s??R("aui.file.release")})]}),h&&(0,G.jsx)("span",{id:L+"-dica",className:"ob-solta__dica",children:h})]}),(0,G.jsx)("input",{ref:v,type:"file",hidden:!0,tabIndex:-1,"aria-hidden":"true",name:c,accept:a,multiple:n,disabled:o,onChange:k=>{f([...k.target.files]),c||(k.target.value="")}}),(0,G.jsx)("div",{className:"ob-solta__gaveta",role:"alert",children:(0,G.jsx)("div",{children:(T??I)&&(0,G.jsx)("p",{id:L+"-aviso",children:T??I})})}),D.map(k=>(0,Ms.createElement)(np,{...k,key:k.key,aoChegar:()=>b(k.key)}))]})}var ps=2e5,rp=2400,sp=/\.(txt|md|csv|tsv|log)$/i;function cp(e,t,a){let i=Si(e,t?.type),n=typeof Blob<"u"&&t instanceof Blob;return(a?i==="image"||i==="file"&&!n:i==="image"&&n)?"imagem":!n||i==="key"?null:i==="code"||sp.test(e)||i==="text"&&t.type==="text/plain"?"texto":["pdf","video","audio"].includes(i)?"aba":null}var fs={pdf:"application/pdf",mp4:"video/mp4",m4v:"video/mp4",mov:"video/quicktime",webm:"video/webm",mp3:"audio/mpeg",m4a:"audio/mp4",wav:"audio/wav",ogg:"audio/ogg",flac:"audio/flac",aac:"audio/aac"};function up(e,t){let a=Si(e,t.type),i=/^(video|audio)\/[\w.+-]+$/.test(t.type)?t.type:null,n=URL.createObjectURL(new Blob([t],{type:a==="pdf"?fs.pdf:fs[e.split(".").pop().toLowerCase()]??i??"application/octet-stream"}));open(n,"_blank","noopener"),setTimeout(()=>URL.revokeObjectURL(n),6e4)}function lp({file:e,nome:t}){let a=(0,ce.useRef)(null);return(0,ce.useLayoutEffect)(()=>{let i=a.current,n=ys(e),o=/svg/.test(e.type)||/\.svg$/i.test(t),r=Math.min(o?9:1,(o?1200:rp)/Math.max(n.w,n.h)),s=!0;return i.width=Math.max(1,n.w*r),i.height=Math.max(1,n.h*r),_s(e).then(u=>{if(s){let l=i.getContext("2d");l.imageSmoothingQuality="high",l.drawImage(u,0,0,i.width,i.height),Ce()||i.animate([{opacity:0},{opacity:1}],{duration:200,easing:"ease"})}u.close?.()},()=>{}),()=>{s=!1}},[e]),(0,G.jsx)("canvas",{ref:a,role:"img","aria-label":t})}function dp({file:e,nome:t}){let[a,i]=(0,ce.useState)("");return(0,ce.useEffect)(()=>{let n=!0;return e.slice(0,ps).text().then(o=>{n&&i(e.size>ps?o+"\u2026":o)},()=>{}),()=>{n=!1}},[e]),(0,G.jsx)("pre",{tabIndex:0,role:"region","aria-label":t,children:a})}function pp(e,t,a){let i=(0,ce.useRef)(null),[n,o]=(0,ce.useState)(null);return(0,ce.useEffect)(()=>{if(!a||!(e>=0)||!t){i.current=null,o(null);return}let r=performance.now(),s=i.current;if(!s||e<s.loaded){i.current={agora:r,loaded:e},o(null);return}let u=(r-s.agora)/1e3,l=e-s.loaded;e>=t?o(null):u>.5&&l>0&&o(Math.ceil((t-e)/(l/u)))},[e,t,a]),n}var fp=110;function mp({parte:e,nome:t}){let a=(0,ce.useRef)(null),i=(0,ce.useRef)(null),n=e==null,o=e??0,[r]=(0,ce.useState)(()=>({pos:o,alvo:o,quadro:0}));(0,ce.useLayoutEffect)(()=>{let u=a.current,l=i.current=Tt([u],()=>({comprimento:u.clientWidth,alto:u.clientHeight,grosso:4,borda:u.clientHeight/2}),{direto:!0}),c=new ResizeObserver(()=>l.desenha());return c.observe(u),()=>{cancelAnimationFrame(r.quadro),r.quadro=0,c.disconnect(),l.fim(),i.current=null}},[r]),(0,ce.useLayoutEffect)(()=>{if(r.alvo=o,(n||Ce())&&(r.pos=o),n||r.pos===o){cancelAnimationFrame(r.quadro),r.quadro=0,i.current?.vai(n?"nada":o);return}if(r.quadro)return;let u,l=c=>{let d=u===void 0?16:Math.min(50,c-u),p=r.alvo-r.pos;u=c,r.pos=Math.abs(p)<.002?r.alvo:r.pos+p*(1-Math.exp(-d/fp)),i.current?.vai(r.pos),r.quadro=r.pos===r.alvo?0:requestAnimationFrame(l)};r.quadro=requestAnimationFrame(l)},[o,n,r]);let s=n?void 0:Math.round(e*100);return(0,G.jsx)("div",{className:"ob-barra","data-espera":n||void 0,children:(0,G.jsx)("div",{ref:a,className:"ob-barra__trilho",role:"progressbar","aria-label":t,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":s})})}var Hn=({status:e,error:t,loaded:a,size:i})=>e??(t?"error":a==null||i!=null&&a>=i?"done":"uploading");function qn({name:e,file:t,size:a,loaded:i,status:n,error:o,src:r,secondsLeft:s,onOpen:u,onRemove:l,onRetry:c,className:d,style:p}){he();let m=Hn({status:n,error:o,loaded:i,size:a}),L=m==="uploading",[M,v]=Gd(e),_=pp(i,a,L),z=s??_,D=m==="waiting"?0:m==="done"?1:a>0&&i!=null?ks(i/a,0,1):L?null:0,[N,B]=(0,ce.useState)(null),[q,g]=(0,ce.useState)(null),E=cp(e,t,r),x=u?()=>u():E==="aba"?()=>up(e,t):E==="texto"||E==="imagem"&&(r||N===t)?()=>g(!0):null,[T,I]=(0,ce.useState)(m),[w,f]=(0,ce.useState)(!1);T!==m&&(I(m),f(!0));let b=a!=null&&Fn(a),O={waiting:[b,R("aui.file.waiting")],uploading:[b&&i!=null?R("aui.file.sent",{sent:Ud(Math.min(i,a),a),total:b}):b||R("aui.file.uploading"),z>0&&Yd(z)],done:[b,(0,G.jsxs)("span",{className:"ob-arquivo__feito",children:[(0,G.jsx)(qa,{nome:"check",size:12,grosso:2.6}),R("aui.file.done")]},"feito")],error:[(0,G.jsx)("span",{className:"ob-arquivo__erro",children:o||R("aui.file.failed")},"erro")]}[m].filter(Boolean),h=(0,G.jsxs)("span",{className:"ob-arquivo__troca",children:[(0,G.jsx)(qa,{nome:"x"}),(0,G.jsx)(qa,{nome:"check",grosso:2.4})]});return(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)("div",{className:Ti("ob-arquivo",d),style:p,role:"group","aria-label":e,"data-estado":m,children:[x&&(0,G.jsx)("button",{type:"button",className:"ob-arquivo__abre","aria-label":R("aui.file.open",{name:e}),"aria-haspopup":u||E==="aba"?void 0:"dialog",onClick:x}),(0,G.jsx)("span",{className:"ob-arquivo__marca","aria-hidden":"true",children:(0,G.jsx)(ws,{nome:e,file:t,src:r,aoVer:B})}),(0,G.jsxs)("div",{className:"ob-arquivo__texto",children:[(0,G.jsxs)("p",{className:"ob-arquivo__nome",children:[(0,G.jsx)("span",{children:M}),(0,G.jsx)("span",{children:v}),D!=null&&m!=="error"&&(0,G.jsx)("span",{className:"ob-arquivo__parte","aria-hidden":"true",children:Fe(D,{style:"percent",maximumFractionDigits:0})})]}),(0,G.jsx)("p",{className:"ob-arquivo__meta","data-entra":w||void 0,children:O.flatMap((k,C)=>C?[" \xB7 ",k]:[k])},m),(0,G.jsx)("div",{className:"ob-arquivo__barra","aria-hidden":L?void 0:!0,children:(0,G.jsx)(mp,{parte:D,nome:e})})]}),(0,G.jsxs)("div",{className:"ob-arquivo__acoes",children:[m==="error"&&c&&(0,G.jsx)(Pt,{icon:(0,G.jsx)(qa,{nome:"refresh"}),label:R("aui.file.retry",{name:e}),onClick:()=>c()}),l?(0,G.jsx)(Pt,{className:"ob-arquivo__botao",icon:h,label:R(L||m==="waiting"?"aui.file.cancel":"aui.file.remove",{name:e}),onClick:()=>l()}):(0,G.jsx)("span",{className:"ob-arquivo__botao ob-arquivo__selo","aria-hidden":"true",children:h})]})]}),q!=null&&(0,G.jsx)(Ui,{className:"ob-visor",size:"lg",open:q,onOpenChange:g,title:e,description:b||void 0,children:E==="texto"?(0,G.jsx)(dp,{file:t,nome:e}):r?(0,G.jsx)("img",{src:r,alt:e}):E==="imagem"&&(0,G.jsx)(lp,{file:t,nome:e})})]})}var ms="cubic-bezier(0.22, 1, 0.36, 1)",hp=[];function gp({sai:e,pronta:t,aoSair:a,children:i}){let n=(0,ce.useRef)(null),o=(r,s)=>({marginBottom:-(r.offsetHeight+parseFloat(getComputedStyle(r).marginTop))+"px",opacity:0,transform:s});return(0,ce.useLayoutEffect)(()=>{t.current&&!Ce()&&n.current.animate([o(n.current,"translateY(-10px) scale(0.97)"),{}],{duration:420,easing:ms})},[]),(0,ce.useLayoutEffect)(()=>{let r=n.current;if(!e)return;if(r.contains(document.activeElement)){let l=c=>{let d=r[c];for(;d&&d.inert;)d=d[c];return d?.querySelector(".ob-arquivo__acoes button")};(l("nextElementSibling")??l("previousElementSibling")??r.closest(".ob-envio").querySelector(".ob-solta__area"))?.focus({preventScroll:!0})}if(r.inert=!0,Ce())return a();let s=r.animate([{},{opacity:0,transform:`translateX(${yt()?-28:28}px)`,offset:.45},o(r,`translateX(${yt()?-28:28}px)`)],{duration:380,easing:ms,fill:"forwards"}),u=setTimeout(a,900);return s.onfinish=a,()=>{clearTimeout(u),s.onfinish=null,s.cancel(),r.inert=!1}},[e]),(0,G.jsx)("li",{ref:n,children:i})}function hs(e,t){let a=t.map(n=>({file:n,sai:!1})),i=n=>a.findIndex(o=>o.file.id===n);return e.forEach(({file:n},o)=>{i(n.id)<0&&a.splice(o?i(e[o-1].file.id)+1:0,0,{file:n,sai:!0})}),a}function Ns({files:e=hp,onAdd:t,onReject:a,onOpen:i,onRemove:n,onRetry:o,title:r,description:s,label:u,hint:l,accept:c,maxSize:d,multiple:p=!0,disabled:m,error:L,onDone:M,done:v=!1,doneLabel:_,doneMessage:z,className:D,style:N,"aria-label":B}){he();let q=(0,ce.useId)(),g=(0,ce.useRef)(!1),E=(0,ce.useRef)(null),[x,T]=(0,ce.useState)(""),[I,w]=(0,ce.useState)(e),[f,b]=(0,ce.useState)(()=>hs([],e));I!==e&&(w(e),b(hs(f,e))),(0,ce.useEffect)(()=>{g.current=!0},[]),(0,ce.useEffect)(()=>{let C=new Map(e.map(W=>[W.id,Hn(W)])),A=E.current;if(E.current=C,!A)return;let F=e.filter(W=>A.has(W.id)&&A.get(W.id)!==C.get(W.id)).map(W=>({done:`${R("aui.file.done")}: ${W.name}`,error:`${W.name}: ${W.error||R("aui.file.failed")}`})[C.get(W.id)]).filter(Boolean);F.length&&T(F.join(". "))},[e]);let O=r===void 0?R("aui.file.title"):r,h=e.some(C=>["waiting","uploading"].includes(Hn(C))),k=s===void 0?e.length?R("aui.file.count",{count:e.length}):R("aui.file.help"):s;return(0,G.jsxs)("section",{className:Ti("ob-envio",D),style:N,"aria-labelledby":B||O==null?void 0:q,"aria-label":B,children:[O!=null&&(0,G.jsx)("h2",{id:q,className:"ob-envio__titulo",children:O}),k!=null&&(0,G.jsx)("p",{className:"ob-envio__apoio","aria-live":"polite",children:k}),(0,G.jsx)(On,{onFiles:t,onReject:a,accept:c,maxSize:d,multiple:p,disabled:m,label:u,hint:l,error:L}),(0,G.jsx)("ul",{className:"ob-envio__lista",children:f.map(({file:{id:C,...A},sai:F})=>(0,G.jsx)(gp,{sai:F,pronta:g,aoSair:()=>b(W=>W.filter(V=>!(V.sai&&V.file.id===C))),children:(0,G.jsx)(qn,{...A,onOpen:i&&(()=>i(C)),onRemove:n&&(()=>n(C)),onRetry:o&&(()=>o(C))})},C))}),(0,G.jsx)("span",{className:"ob-oculto",role:"status",children:x}),M&&(0,G.jsx)(Nt,{className:"ob-envio__fim",variant:"primary",size:"lg",disabled:h||m,"data-feito":v||void 0,"aria-disabled":v||void 0,icon:v?(0,G.jsx)(qa,{nome:"check",grosso:2.4}):void 0,onClick:()=>{v||M()},children:v?z??R("aui.file.allDone"):_??R("aui.file.finish")})]})}var bp=1/3,Es=.5,Cs=4,vp=12,Ts=24,xp=6,Ss={duration:380,easing:"cubic-bezier(0.22, 1, 0.36, 1)"},_p="button, a, input, select, textarea, label, [role='button'], [contenteditable]",Ls=e=>Ts*(1-1/(1+e/(Ts*2))),yp=e=>parseFloat(getComputedStyle(e).translate.split(" ")[1])||0;function wp(e){let t=e.previousElementSibling;for(;t&&!t.matches(".ob-scrim");)t=t.previousElementSibling;return t}function As(e){for(let t of e?.getAnimations?.()??[])(t.animationName?/^ob-(folha-sobe|gaveta-cor)$/.test(t.animationName):t.id==="ob-folha")&&t.cancel()}var Ne=null;function kp(e){Ne.y=e,Ne.folha.style.translate=`0 ${e}px`,Ne.veu&&(Ne.veu.style.opacity=String(1-Math.min(1,Math.max(0,e)/Ne.altura)))}function Wn(e,t,a){let i=t?.style.opacity||"1";e.style.translate="",t&&(t.style.opacity="");let n=()=>{Ne?.folha!==e&&e.removeAttribute("data-puxa")};if(Ce()||!a||typeof e.animate!="function")return n();let o=e.animate([{translate:`0 ${a}px`},{translate:"0 0"}],{...Ss,id:"ob-folha"});o.onfinish=n,t?.animate([{opacity:i},{opacity:1}],{...Ss,id:"ob-folha"})}function Np({folha:e,veu:t,altura:a,y:i},n){let o=Math.max(1,a-i),r=Math.round(Math.min(260,Math.max(120,n>0?o/n:260))),s={ms:r,curva:`cubic-bezier(0.3, ${(.3*Math.min(2,Math.max(0,n)*r/o)).toFixed(3)}, 0.7, 0.9)`};Ra.set(e,s),Ra.set(t,s),t.click(),setTimeout(()=>{Ra.delete(e),Ra.delete(t),e.isConnected&&Ne?.folha!==e&&Wn(e,t,i)},120)}function Mp(e){if(Ne||!e.isPrimary||e.button!==0)return;let t=e.target.closest?.(".ob-sheet"),a=t?.querySelector(":scope > .ob-sheet__grip");if(!a||t.closest("[data-copia]"))return;let i=e.target===a;if(!i&&(!a.nextElementSibling?.contains(e.target)||e.target.closest(_p)))return;let n=wp(t),o=t.getBoundingClientRect(),r=yp(t),s=n&&getComputedStyle(n).opacity;As(t),As(n),Ne={id:e.pointerId,folha:t,veu:n,barra:a,naBarra:i,y:r,altura:t.offsetHeight,escala:o.height/t.offsetHeight||1,base:r,inicio:e.clientY,andou:!1,pontos:[[e.timeStamp,e.clientY]],podeFechar:!!n?.matches("button:not(:disabled)")},t.setAttribute("data-puxa",""),i&&a.setAttribute("data-toque",""),r&&(t.style.translate=`0 ${r}px`,n&&(n.style.opacity=s))}function Ep(e){if(!Ne||e.pointerId!==Ne.id)return;let t=(e.clientY-Ne.inicio)/Ne.escala;if(!Ne.andou){if(Math.abs(t)<Cs)return;Ne.andou=!0,Ne.inicio+=Math.sign(t)*Cs*Ne.escala,Ne.barra.setAttribute("data-toque","");try{Ne.folha.setPointerCapture(Ne.id)}catch{}}for(Ne.pontos.push([e.timeStamp,e.clientY]);Ne.pontos.length>2&&e.timeStamp-Ne.pontos[0][0]>80;)Ne.pontos.shift();let a=Ne.base+(e.clientY-Ne.inicio)/Ne.escala;kp(a<0?Ce()?0:-Ls(-a):Ne.podeFechar?a:Ce()?0:Ls(a))}function Rs(e){if(!Ne||e.pointerId!==Ne.id)return;let t=Ne;Ne=null;let{folha:a,veu:i,barra:n,y:o}=t;if(setTimeout(()=>{Ne?.barra!==n&&n.removeAttribute("data-toque")},t.andou?0:180),!a.isConnected)return;if(!t.andou){if(o||!t.naBarra||e.type!=="pointerup"||Ce())return Wn(a,i,o);let d=a.animate([{translate:"0 0"},{translate:`0 ${xp}px`,offset:.35},{translate:"0 0"}],{duration:320,easing:"ease-out",id:"ob-folha"});d.onfinish=()=>{Ne?.folha!==a&&a.removeAttribute("data-puxa")};return}let[r,s]=t.pontos[0],l=e.timeStamp-t.pontos.at(-1)[0]>80||e.timeStamp<=r?0:(t.pontos.at(-1)[1]-s)/t.escala/(e.timeStamp-r);e.type==="pointerup"&&t.podeFechar&&o>=vp&&(l>=Es||o>=t.altura*bp&&l>-Es)?Np(t,l):Wn(a,i,o)}typeof document=="object"&&!globalThis.__obFolha&&(globalThis.__obFolha=!0,document.addEventListener("pointerdown",Mp),document.addEventListener("pointermove",Ep,{passive:!0}),document.addEventListener("pointerup",Rs),document.addEventListener("pointercancel",Rs));var Re=null,Cp=(e,t,a)=>[...e.querySelectorAll(".ob-tab")].find(i=>{let n=i.getBoundingClientRect();return t>=n.left&&t<=n.right&&a>=n.top&&a<=n.bottom});function zs(e){if(Re.aba===e&&Re.quadro)return;if(Re.aba=e,!e){Re.quadro?.remove(),Re.quadro=null;return}Re.quadro||(Re.quadro=document.createElement("div"),Re.quadro.className="ob-aba-grande",Re.quadro.setAttribute("aria-hidden","true"),Re.barra.closest(".ob-app").append(Re.quadro));let t=document.createElement("span");t.textContent=e.querySelector(".ob-tab__label")?.textContent??"",Re.quadro.replaceChildren(e.querySelector(".ob-tab__icon svg").cloneNode(!0),t)}function Li(){Re&&(clearTimeout(Re.espera),Re.quadro?.remove(),Re=null)}function Tp(e){if(!e.isPrimary||e.button!==0)return;Li();let t=e.target.closest?.('.ob-app[data-letra="grande"] .ob-tabbar .ob-tab');t&&(Re={id:e.pointerId,barra:t.closest(".ob-tabbar"),x:e.clientX,y:e.clientY,aba:null,quadro:null,viu:!1},Re.espera=setTimeout(()=>{Re.viu=!0,zs(t)},500))}function Sp(e){!Re||e.pointerId!==Re.id||(Re.viu?zs(Cp(Re.barra,e.clientX,e.clientY)):Math.hypot(e.clientX-Re.x,e.clientY-Re.y)>10&&Li())}function Lp(e){if(!Re||e.pointerId!==Re.id)return;let{viu:t,aba:a}=Re;if(Li(),!t)return;let i=n=>{n.isTrusted&&(n.preventDefault(),n.stopPropagation())};addEventListener("click",i,!0),setTimeout(()=>removeEventListener("click",i,!0),80),a?.click()}typeof document<"u"&&(addEventListener("pointerdown",Tp,!0),addEventListener("pointermove",Sp,!0),addEventListener("pointerup",Lp,!0),addEventListener("pointercancel",e=>{Re?.id===e.pointerId&&Li()},!0),addEventListener("contextmenu",e=>{e.target.closest?.('.ob-app[data-letra="grande"] .ob-tabbar')&&e.preventDefault()},!0));var Ap=".ob-titlebar",Rp=":scope > .ob-titlebar, :scope > * > .ob-titlebar",$n=new Set,jn=null,ai=null;function zp(){let e=[...document.getElementsByClassName("ob-etapa")].filter(i=>i.querySelector(":scope > .ob-etapa__rola")&&!i.closest("[data-copia]")).pop()??null;if(e===jn)return;$n.forEach(i=>{i.inert=!1}),$n.clear();let t=jn;if(jn=e,!e){ai?.isConnected&&ai.focus({preventScroll:!0}),ai=null;return}t||(ai=document.activeElement===document.body?null:document.activeElement);for(let i=e;i.parentElement&&!i.matches(".ob-app")&&i.parentElement.closest(".ob");i=i.parentElement)for(let n of i.parentElement.children)n!==i&&!n.inert&&!n.hasAttribute("data-copia")&&!n.matches("style, script")&&!n.matches(Ap)&&!n.querySelector(Rp)&&(n.inert=!0,$n.add(n));let a=e.querySelector(".ob-step");a&&ai&&(a.tabIndex=-1,a.focus({preventScroll:!0}))}typeof MutationObserver=="function"&&typeof document=="object"&&!globalThis.__obEtapa&&(globalThis.__obEtapa=new MutationObserver(zp),globalThis.__obEtapa.observe(document,{childList:!0,subtree:!0}));return Os(Pp);})();

window.BlipenUI = Object.assign({}, __BlipenUI);
