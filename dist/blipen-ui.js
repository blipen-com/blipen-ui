/*!
 * Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE
 * Includes affectUI, Copyright (c) 2026 Florian Höller (adfects), and Hugeicons, Copyright (c) 2025 Hugeicons | MIT License: see THIRD_PARTY_NOTICES.md
 * The Blipen name and symbol are not covered by the license: see TRADEMARKS.md
 */
var __BlipenUI=(()=>{var kc=Object.create;var xi=Object.defineProperty;var Mc=Object.getOwnPropertyDescriptor;var Nc=Object.getOwnPropertyNames;var Ec=Object.getPrototypeOf,Cc=Object.prototype.hasOwnProperty;var _o=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(a){throw t=0,a}},Tc=(e,t)=>{for(var a in t)xi(e,a,{get:t[a],enumerable:!0})},wo=(e,t,a,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of Nc(t))!Cc.call(e,n)&&n!==a&&xi(e,n,{get:()=>t[n],enumerable:!(i=Mc(t,n))||i.enumerable});return e};var j=(e,t,a)=>(a=e!=null?kc(Ec(e)):{},wo(t||!e||!e.__esModule?xi(a,"default",{value:e,enumerable:!0}):a,e)),Sc=e=>wo(xi({},"__esModule",{value:!0}),e);var ce=_o(ko=>{var Ac=["Children","Component","Fragment","PureComponent","StrictMode","Suspense","cloneElement","createContext","createElement","createRef","forwardRef","isValidElement","lazy","memo","startTransition","useCallback","useContext","useDebugValue","useDeferredValue","useEffect","useId","useImperativeHandle","useInsertionEffect","useLayoutEffect","useMemo","useReducer","useRef","useState","useSyncExternalStore","useTransition","version"];Ac.forEach(function(e){Object.defineProperty(ko,e,{enumerable:!0,get:function(){return window.React[e]}})})});var Q=_o(ti=>{var Mo=new Set;function Lc(e){var t=e.href;if(typeof document<"u"&&!Mo.has(t)){Mo.add(t);var a=document.createElement("style");a.setAttribute("data-aui",t),a.textContent=Array.isArray(e.children)?e.children.join(""):String(e.children==null?"":e.children),document.head.appendChild(a)}return null}function Ji(e,t,a,i){var n=window.React;if(e==="style"&&t&&t.precedence&&t.href)return n.createElement(Lc,{href:t.href,children:t.children});var o={},r;for(var s in t)s==="children"?r=t[s]:o[s]=t[s];return a!==void 0&&(o.key=a),r===void 0?n.createElement(e,o):i&&Array.isArray(r)?n.createElement.apply(n,[e,o].concat(r)):n.createElement(e,o,r)}Object.defineProperty(ti,"Fragment",{enumerable:!0,get:function(){return window.React.Fragment}});ti.jsx=function(e,t,a){return Ji(e,t,a,!1)};ti.jsxs=function(e,t,a){return Ji(e,t,a,!0)};ti.jsxDEV=function(e,t,a){return Ji(e,t,a,Array.isArray(t&&t.children))}});var Hf={};Tc(Hf,{ActionButton:()=>Ps,AlertDialog:()=>Tu,ArcSlider:()=>js,AskBar:()=>xs,Avatar:()=>Ao,AvatarGroup:()=>Pc,Badge:()=>Ir,BlipenMark:()=>Bn,Breadcrumb:()=>Yc,Button:()=>Dn,Calendar:()=>Xs,Card:()=>du,CardContent:()=>fu,CardFooter:()=>mu,CardHeader:()=>pu,Checkbox:()=>Wr,CodeBlock:()=>bu,Conversation:()=>Ls,DayStrip:()=>Rs,Dial:()=>Xr,Dialog:()=>hn,DropdownMenu:()=>Pu,Dropzone:()=>ho,EmptyState:()=>Dr,FeatureGrid:()=>Is,FileItem:()=>go,FileUpload:()=>fc,FormField:()=>qr,GoalGauge:()=>gs,Icon:()=>dt,IconButton:()=>Rr,ItemMark:()=>Vr,Kbd:()=>tl,Keypad:()=>Gs,Loading:()=>Ol,LocaleRoot:()=>un,NavItem:()=>ts,NextButton:()=>Fn,NotificationStack:()=>ll,NumberInput:()=>Fr,OtpInput:()=>Nl,PeriodPicker:()=>Fs,PermissionDial:()=>Pi,PermissionFlow:()=>is,PermissionRow:()=>qn,Popover:()=>yn,PricingTable:()=>ls,ProgressBar:()=>Gr,ProgressTracker:()=>Yr,RankBars:()=>bs,ScrollArea:()=>Pl,ScrollSelect:()=>Os,SegmentedControl:()=>Va,Select:()=>Hr,Separator:()=>Hl,Skeleton:()=>wn,Spinner:()=>Hn,StageFunnel:()=>vs,StatCard:()=>ps,StepDots:()=>Wn,Switch:()=>kn,TabItem:()=>es,TagInput:()=>Or,TextArea:()=>Br,TextField:()=>$r,ThemeSwitch:()=>Zr,ToggleGroup:()=>jr,Tooltip:()=>Pr,TreeView:()=>Jr,TrendChart:()=>hs,VoiceBar:()=>As,VoiceDial:()=>Ss,addMessages:()=>sn,formatNumber:()=>Ie,getLocale:()=>We,getLocales:()=>rn,iconNames:()=>zr,isRtl:()=>Tt,matchLocale:()=>Na,setLocale:()=>on,t:()=>E,trocaTema:()=>Wa,useLocale:()=>de});var Ha=j(ce(),1),nn=j(Q(),1),Ba={"pt-BR":{"aui.optional":"Opcional","aui.clear":"Limpar","aui.showPassword":"Mostrar senha","aui.hidePassword":"Ocultar senha","aui.copy":"Copiar","aui.copied":"Copiado","aui.copyCode":"Copiar c\xF3digo","aui.code":"C\xF3digo","aui.codeRegion":"{label}, c\xF3digo","aui.close":"Fechar","aui.confirm":"Confirmar","aui.cancel":"Cancelar","aui.nothingHere":"Nada por aqui ainda","aui.loading":"Carregando","aui.noValue":"sem valor","aui.trend.empty":"Ainda n\xE3o h\xE1 valores","aui.trend.current":"Atual","aui.trend.previous":"Anterior","aui.change.up":"subiu {amount}","aui.change.down":"caiu {amount}","aui.change.same":"sem mudan\xE7a","aui.goal.of":"{percent} da meta","aui.goal.name":"Meta","aui.goal.left":{one:"Falta {amount}",other:"Faltam {amount}"},"aui.goal.met":"Meta batida","aui.goal.over":"{amount} acima da meta","aui.funnel.loss":"Maior perda:","aui.funnel.step":"de {from} para {to}","aui.funnel.pass":"{percent} passam para a pr\xF3xima etapa","aui.ask.label":"Fa\xE7a um pedido","aui.ask.placeholder":"O que voc\xEA quer ver?","aui.ask.send":"Enviar pedido","aui.ask.thinking":"Pensando no pedido","aui.ask.review":"O que vai mudar","aui.ask.becomes":"passa a ser","aui.ask.apply":"Aplicar","aui.ask.discard":"Descartar","aui.ask.undo":"Desfazer","aui.ask.done":"Pronto","aui.ask.nothing":"Nada precisa mudar.","aui.ask.failed":"N\xE3o deu certo agora. Tente de novo.","aui.dictate":"Ditar","aui.dictate.stop":"Parar de ditar","aui.voice.idle":"Pronto","aui.voice.listening":"Ouvindo","aui.voice.thinking":"Pensando","aui.voice.speaking":"Falando","aui.voice.start":"Falar com o assistente","aui.voice.stop":"Parar de ouvir","aui.voice.hush":"Parar a resposta","aui.voice.hint":"Toque e diga o que precisa","aui.chat.label":"Conversa","aui.chat.message":"Mensagem","aui.chat.placeholder":"Escreva uma mensagem","aui.chat.send":"Enviar mensagem","aui.chat.waiting":"Escrevendo","aui.chat.mine":"Voc\xEA:","aui.chat.theirs":"Resposta:","aui.chat.failed":"A mensagem n\xE3o foi enviada. Tente de novo.","aui.day.in":"{name} em {time}","aui.day.changed":"{name} mudou: {was} {time}","aui.day.done":"Nada mais por hoje","aui.day.past":"j\xE1 passou","aui.action.retry":"Tentar de novo","aui.period.choose":"Escolha o m\xEAs","aui.period.prevYear":"Ano anterior","aui.period.nextYear":"Pr\xF3ximo ano","aui.period.months":"Meses de {year}","aui.choose":"Escolha\u2026","aui.breadcrumb":"Caminho","aui.showMoreCrumbs":{one:"Mostrar mais {count} n\xEDvel",other:"Mostrar mais {count} n\xEDveis"},"aui.moreCrumbs":"Mais n\xEDveis","aui.notifications":"Notifica\xE7\xF5es","aui.dismiss":"Dispensar: {title}","aui.increase":"Aumentar","aui.decrease":"Diminuir","aui.otp.error":"Esse c\xF3digo n\xE3o funcionou. Tente de novo.","aui.otp.errorShort":"Esse c\xF3digo n\xE3o funcionou","aui.otp.verified":"Verificado","aui.otp.label":"C\xF3digo de verifica\xE7\xE3o","aui.otp.verifying":"Verificando o c\xF3digo","aui.otp.canResend":"Voc\xEA j\xE1 pode reenviar o c\xF3digo","aui.otp.newCode":"Um novo c\xF3digo est\xE1 a caminho","aui.otp.digits":{one:"{count} d\xEDgito",other:"{count} d\xEDgitos"},"aui.otp.characters":{one:"{count} caractere",other:"{count} caracteres"},"aui.otp.didntGet":"N\xE3o recebeu o c\xF3digo?","aui.otp.resendIn":"Reenviar em","aui.otp.resend":"Reenviar c\xF3digo","aui.keypad.label":"Teclado num\xE9rico","aui.keypad.delete":"Apagar","aui.keypad.typed":"{count} de {total} d\xEDgitos","aui.gettingStarted":"Primeiros passos","aui.progressDone":"{count} de {total} conclu\xEDdos","aui.price.plans":"Planos","aui.price.period":"Cobran\xE7a","aui.price.month":"Mensal","aui.price.year":"Anual","aui.price.perMonth":"/m\xEAs","aui.price.perMonthLong":"por m\xEAs","aui.price.save":"Economize {percent}","aui.price.saves":"economia de {amount}","aui.price.billedMonth":"Cobran\xE7a mensal","aui.price.billedYear":"Cobran\xE7a anual","aui.price.seats":"Pessoas","aui.price.seatsCount":{one:"{count} pessoa",other:"{count} pessoas"},"aui.price.choose":"Escolher {plan}","aui.price.go":"Ver o plano {plan}","aui.price.welcome":"Boas-vindas ao plano {plan}","aui.price.back":"Ver os planos","aui.arc.off":"Desligado","aui.cal.label":"Calend\xE1rio","aui.cal.view":"Ver por","aui.cal.week":"Semana","aui.cal.month":"M\xEAs","aui.cal.prevWeek":"Semana anterior","aui.cal.nextWeek":"Pr\xF3xima semana","aui.cal.prevMonth":"M\xEAs anterior","aui.cal.nextMonth":"Pr\xF3ximo m\xEAs","aui.cal.add":"Adicionar neste dia","aui.cal.empty":"Nada marcado","aui.cal.events":{one:"{count} compromisso",other:"{count} compromissos"},"aui.cal.more":"mais {count}","aui.file.title":"Enviar arquivos","aui.file.help":"Arraste ou escolha no aparelho","aui.file.count":{one:"{count} arquivo \xB7 adicione mais quando quiser",other:"{count} arquivos \xB7 adicione mais quando quiser"},"aui.file.drop":"Solte arquivos aqui","aui.file.orPick":"ou escolha no aparelho","aui.file.pick":"Escolher arquivos","aui.file.release":"Solte para enviar","aui.file.upTo":"at\xE9 {size}","aui.file.images":"imagens","aui.file.videos":"v\xEDdeos","aui.file.audio":"\xE1udio","aui.file.badType":"{name} n\xE3o entra aqui. Envie {types}.","aui.file.tooBig":"{name} \xE9 grande demais. O limite \xE9 {size}.","aui.file.onlyOne":"S\xF3 cabe um arquivo aqui. Escolha um de cada vez.","aui.file.rejected":{one:"{count} arquivo n\xE3o entrou. Confira o tipo e o tamanho.",other:"{count} arquivos n\xE3o entraram. Confira o tipo e o tamanho."},"aui.file.waiting":"Na fila","aui.file.uploading":"Enviando","aui.file.sent":"{sent} de {total}","aui.file.left":{one:"falta {time}",other:"faltam {time}"},"aui.file.done":"Enviado","aui.file.failed":"N\xE3o foi enviado","aui.file.open":"Ver: {name}","aui.file.cancel":"Cancelar: {name}","aui.file.remove":"Remover: {name}","aui.file.retry":"Tentar de novo: {name}","aui.file.finish":"Concluir","aui.file.allDone":"Tudo enviado","aui.step":"Etapa {step} de {total}","aui.perm.label":"Permiss\xF5es","aui.perm.allowed":"Permitido","aui.perm.notAllowed":"N\xE3o permitido","aui.perm.waiting":"Aguardando\u2026","aui.perm.skip":"Pular","aui.perm.next":"Continuar","aui.perm.finish":"Concluir","aui.perm.done":"Conclu\xEDdo","aui.perm.allSet":"Tudo pronto","aui.tag.add":"Adicionar\u2026","aui.tag.addMore":"Adicionar mais\u2026","aui.tag.upTo":"No m\xE1ximo {max} de cada vez.","aui.tag.added":"Adicionado: {tag}","aui.tag.addedMany":"{count} adicionados","aui.tag.removed":"Removido: {tag}","aui.tag.remove":"Remover: {tag}","aui.lessRoom":"Menos espa\xE7o","aui.moreRoom":"Mais espa\xE7o","aui.empty":"Vazio","aui.avatar.more":"mais {count}","aui.avatar.online":"online","aui.avatar.away":"ausente","aui.avatar.busy":"ocupado"},en:{"aui.optional":"Optional","aui.clear":"Clear","aui.showPassword":"Show password","aui.hidePassword":"Hide password","aui.copy":"Copy","aui.copied":"Copied","aui.copyCode":"Copy code","aui.code":"Code","aui.codeRegion":"{label}, code","aui.close":"Close","aui.confirm":"Confirm","aui.cancel":"Cancel","aui.nothingHere":"Nothing here yet","aui.loading":"Loading","aui.noValue":"no value","aui.trend.empty":"No values yet","aui.trend.current":"Current","aui.trend.previous":"Previous","aui.change.up":"up {amount}","aui.change.down":"down {amount}","aui.change.same":"no change","aui.goal.of":"{percent} of goal","aui.goal.name":"Goal","aui.goal.left":"{amount} to go","aui.goal.met":"Goal reached","aui.goal.over":"{amount} over goal","aui.funnel.loss":"Biggest drop:","aui.funnel.step":"from {from} to {to}","aui.funnel.pass":"{percent} move on to the next stage","aui.ask.label":"Ask for something","aui.ask.placeholder":"What do you want to see?","aui.ask.send":"Send request","aui.ask.thinking":"Working on your request","aui.ask.review":"What will change","aui.ask.becomes":"becomes","aui.ask.apply":"Apply","aui.ask.discard":"Discard","aui.ask.undo":"Undo","aui.ask.done":"Done","aui.ask.nothing":"Nothing needs to change.","aui.ask.failed":"That didn't work. Try again.","aui.dictate":"Dictate","aui.dictate.stop":"Stop dictating","aui.voice.idle":"Ready","aui.voice.listening":"Listening","aui.voice.thinking":"Thinking","aui.voice.speaking":"Speaking","aui.voice.start":"Talk to the assistant","aui.voice.stop":"Stop listening","aui.voice.hush":"Stop the answer","aui.voice.hint":"Tap and say what you need","aui.chat.label":"Conversation","aui.chat.message":"Message","aui.chat.placeholder":"Write a message","aui.chat.send":"Send message","aui.chat.waiting":"Typing","aui.chat.mine":"You:","aui.chat.theirs":"Reply:","aui.chat.failed":"The message was not sent. Try again.","aui.day.in":"{name} in {time}","aui.day.changed":"{name} changed: {was} {time}","aui.day.done":"Nothing else today","aui.day.past":"already past","aui.action.retry":"Try again","aui.period.choose":"Choose a month","aui.period.prevYear":"Previous year","aui.period.nextYear":"Next year","aui.period.months":"Months of {year}","aui.choose":"Choose\u2026","aui.breadcrumb":"Breadcrumb","aui.showMoreCrumbs":{one:"Show {count} more crumb",other:"Show {count} more crumbs"},"aui.moreCrumbs":"More crumbs","aui.notifications":"Notifications","aui.dismiss":"Dismiss: {title}","aui.increase":"Increase","aui.decrease":"Decrease","aui.otp.error":"That code didn't work. Try again.","aui.otp.errorShort":"That code didn't work","aui.otp.verified":"Verified","aui.otp.label":"Verification code","aui.otp.verifying":"Verifying code","aui.otp.canResend":"You can resend the code now","aui.otp.newCode":"A new code is on its way","aui.otp.digits":{one:"{count} digit",other:"{count} digits"},"aui.otp.characters":{one:"{count} character",other:"{count} characters"},"aui.otp.didntGet":"Didn't get a code?","aui.otp.resendIn":"Resend in","aui.otp.resend":"Resend code","aui.keypad.label":"Number pad","aui.keypad.delete":"Delete","aui.keypad.typed":"{count} of {total} digits","aui.gettingStarted":"Getting started","aui.progressDone":"{count} of {total} done","aui.price.plans":"Plans","aui.price.period":"Billing","aui.price.month":"Monthly","aui.price.year":"Yearly","aui.price.perMonth":"/mo","aui.price.perMonthLong":"per month","aui.price.save":"Save {percent}","aui.price.saves":"save {amount}","aui.price.billedMonth":"Billed monthly","aui.price.billedYear":"Billed yearly","aui.price.seats":"Seats","aui.price.seatsCount":{one:"{count} seat",other:"{count} seats"},"aui.price.choose":"Choose {plan}","aui.price.go":"See the {plan} plan","aui.price.welcome":"Welcome to {plan}","aui.price.back":"See the plans","aui.arc.off":"Off","aui.cal.label":"Calendar","aui.cal.view":"View by","aui.cal.week":"Week","aui.cal.month":"Month","aui.cal.prevWeek":"Previous week","aui.cal.nextWeek":"Next week","aui.cal.prevMonth":"Previous month","aui.cal.nextMonth":"Next month","aui.cal.add":"Add to this day","aui.cal.empty":"Nothing planned","aui.cal.events":{one:"{count} event",other:"{count} events"},"aui.cal.more":"{count} more","aui.file.title":"Upload files","aui.file.help":"Drag and drop or browse your device","aui.file.count":{one:"{count} file \xB7 add more anytime",other:"{count} files \xB7 add more anytime"},"aui.file.drop":"Drop files here","aui.file.orPick":"or browse your device","aui.file.pick":"Choose files","aui.file.release":"Release to upload","aui.file.upTo":"up to {size}","aui.file.images":"images","aui.file.videos":"videos","aui.file.audio":"audio","aui.file.badType":"{name} can't go here. Send {types}.","aui.file.tooBig":"{name} is too big. The limit is {size}.","aui.file.onlyOne":"Only one file fits here. Choose one at a time.","aui.file.rejected":{one:"{count} file was left out. Check its type and size.",other:"{count} files were left out. Check their type and size."},"aui.file.waiting":"Waiting","aui.file.uploading":"Uploading","aui.file.sent":"{sent} of {total}","aui.file.left":"{time} left","aui.file.done":"Uploaded","aui.file.failed":"Not uploaded","aui.file.open":"View: {name}","aui.file.cancel":"Cancel: {name}","aui.file.remove":"Remove: {name}","aui.file.retry":"Try again: {name}","aui.file.finish":"Done","aui.file.allDone":"All files uploaded","aui.step":"Step {step} of {total}","aui.perm.label":"Permissions","aui.perm.allowed":"Allowed","aui.perm.notAllowed":"Not allowed","aui.perm.waiting":"Waiting\u2026","aui.perm.skip":"Skip","aui.perm.next":"Continue","aui.perm.finish":"Finish","aui.perm.done":"All done","aui.perm.allSet":"You\u2019re all set","aui.tag.add":"Add\u2026","aui.tag.addMore":"Add more\u2026","aui.tag.upTo":"Up to {max} at a time.","aui.tag.added":"Added: {tag}","aui.tag.addedMany":"{count} added","aui.tag.removed":"Removed: {tag}","aui.tag.remove":"Remove: {tag}","aui.lessRoom":"Less room","aui.moreRoom":"More room","aui.empty":"Empty","aui.avatar.more":"{count} more","aui.avatar.online":"online","aui.avatar.away":"away","aui.avatar.busy":"busy"},es:{"aui.optional":"Opcional","aui.clear":"Borrar","aui.showPassword":"Mostrar contrase\xF1a","aui.hidePassword":"Ocultar contrase\xF1a","aui.copy":"Copiar","aui.copied":"Copiado","aui.copyCode":"Copiar c\xF3digo","aui.code":"C\xF3digo","aui.codeRegion":"{label}, c\xF3digo","aui.close":"Cerrar","aui.confirm":"Confirmar","aui.cancel":"Cancelar","aui.nothingHere":"Todav\xEDa no hay nada aqu\xED","aui.loading":"Cargando","aui.noValue":"sin valor","aui.trend.empty":"Todav\xEDa no hay valores","aui.trend.current":"Actual","aui.trend.previous":"Anterior","aui.change.up":"subi\xF3 {amount}","aui.change.down":"baj\xF3 {amount}","aui.change.same":"sin cambios","aui.goal.of":"{percent} del objetivo","aui.goal.name":"Objetivo","aui.goal.left":{one:"Falta {amount}",other:"Faltan {amount}"},"aui.goal.met":"Objetivo cumplido","aui.goal.over":"{amount} por encima del objetivo","aui.funnel.loss":"Mayor p\xE9rdida:","aui.funnel.step":"de {from} a {to}","aui.funnel.pass":"{percent} pasan a la siguiente etapa","aui.ask.label":"Haz una petici\xF3n","aui.ask.placeholder":"\xBFQu\xE9 quieres ver?","aui.ask.send":"Enviar petici\xF3n","aui.ask.thinking":"Preparando la respuesta","aui.ask.review":"Qu\xE9 va a cambiar","aui.ask.becomes":"pasa a ser","aui.ask.apply":"Aplicar","aui.ask.discard":"Descartar","aui.ask.undo":"Deshacer","aui.ask.done":"Listo","aui.ask.nothing":"No hace falta cambiar nada.","aui.ask.failed":"No ha funcionado. Int\xE9ntalo de nuevo.","aui.dictate":"Dictar","aui.dictate.stop":"Dejar de dictar","aui.voice.idle":"Listo","aui.voice.listening":"Escuchando","aui.voice.thinking":"Pensando","aui.voice.speaking":"Hablando","aui.voice.start":"Hablar con el asistente","aui.voice.stop":"Dejar de escuchar","aui.voice.hush":"Detener la respuesta","aui.voice.hint":"Toca y di qu\xE9 necesitas","aui.chat.label":"Conversaci\xF3n","aui.chat.message":"Mensaje","aui.chat.placeholder":"Escribe un mensaje","aui.chat.send":"Enviar mensaje","aui.chat.waiting":"Escribiendo","aui.chat.mine":"T\xFA:","aui.chat.theirs":"Respuesta:","aui.chat.failed":"El mensaje no se ha enviado. Int\xE9ntalo de nuevo.","aui.day.in":"{name} en {time}","aui.day.changed":"{name} cambi\xF3: {was} {time}","aui.day.done":"Nada m\xE1s por hoy","aui.day.past":"ya pas\xF3","aui.action.retry":"Reintentar","aui.period.choose":"Elige el mes","aui.period.prevYear":"A\xF1o anterior","aui.period.nextYear":"A\xF1o siguiente","aui.period.months":"Meses de {year}","aui.choose":"Elige\u2026","aui.breadcrumb":"Ruta","aui.showMoreCrumbs":{one:"Mostrar {count} nivel m\xE1s",other:"Mostrar {count} niveles m\xE1s"},"aui.moreCrumbs":"M\xE1s niveles","aui.notifications":"Notificaciones","aui.dismiss":"Descartar: {title}","aui.increase":"Aumentar","aui.decrease":"Disminuir","aui.otp.error":"Ese c\xF3digo no funcion\xF3. Int\xE9ntalo de nuevo.","aui.otp.errorShort":"Ese c\xF3digo no funcion\xF3","aui.otp.verified":"Verificado","aui.otp.label":"C\xF3digo de verificaci\xF3n","aui.otp.verifying":"Verificando el c\xF3digo","aui.otp.canResend":"Ya puedes reenviar el c\xF3digo","aui.otp.newCode":"Un c\xF3digo nuevo est\xE1 en camino","aui.otp.digits":{one:"{count} d\xEDgito",other:"{count} d\xEDgitos"},"aui.otp.characters":{one:"{count} car\xE1cter",other:"{count} caracteres"},"aui.otp.didntGet":"\xBFNo recibiste el c\xF3digo?","aui.otp.resendIn":"Reenviar en","aui.otp.resend":"Reenviar c\xF3digo","aui.keypad.label":"Teclado num\xE9rico","aui.keypad.delete":"Borrar","aui.keypad.typed":"{count} de {total} d\xEDgitos","aui.gettingStarted":"Primeros pasos","aui.progressDone":"{count} de {total} completados","aui.price.plans":"Planes","aui.price.period":"Facturaci\xF3n","aui.price.month":"Mensual","aui.price.year":"Anual","aui.price.perMonth":"/mes","aui.price.perMonthLong":"al mes","aui.price.save":"Ahorra {percent}","aui.price.saves":"ahorras {amount}","aui.price.billedMonth":"Facturaci\xF3n mensual","aui.price.billedYear":"Facturaci\xF3n anual","aui.price.seats":"Personas","aui.price.seatsCount":{one:"{count} persona",other:"{count} personas"},"aui.price.choose":"Elegir {plan}","aui.price.go":"Ver el plan {plan}","aui.price.welcome":"Te damos la bienvenida al plan {plan}","aui.price.back":"Ver los planes","aui.arc.off":"Apagado","aui.cal.label":"Calendario","aui.cal.view":"Ver por","aui.cal.week":"Semana","aui.cal.month":"Mes","aui.cal.prevWeek":"Semana anterior","aui.cal.nextWeek":"Semana siguiente","aui.cal.prevMonth":"Mes anterior","aui.cal.nextMonth":"Mes siguiente","aui.cal.add":"A\xF1adir a este d\xEDa","aui.cal.empty":"Nada previsto","aui.cal.events":{one:"{count} evento",other:"{count} eventos"},"aui.cal.more":"{count} m\xE1s","aui.file.title":"Subir archivos","aui.file.help":"Arrastra o elige en tu dispositivo","aui.file.count":{one:"{count} archivo \xB7 a\xF1ade m\xE1s cuando quieras",other:"{count} archivos \xB7 a\xF1ade m\xE1s cuando quieras"},"aui.file.drop":"Suelta archivos aqu\xED","aui.file.orPick":"o elige en tu dispositivo","aui.file.pick":"Elegir archivos","aui.file.release":"Suelta para subir","aui.file.upTo":"hasta {size}","aui.file.images":"im\xE1genes","aui.file.videos":"v\xEDdeos","aui.file.audio":"audio","aui.file.badType":"{name} no se admite aqu\xED. Env\xEDa {types}.","aui.file.tooBig":"{name} es demasiado grande. El l\xEDmite es {size}.","aui.file.onlyOne":"Aqu\xED solo cabe un archivo. Elige uno cada vez.","aui.file.rejected":{one:"{count} archivo qued\xF3 fuera. Revisa el tipo y el tama\xF1o.",other:"{count} archivos quedaron fuera. Revisa el tipo y el tama\xF1o."},"aui.file.waiting":"En cola","aui.file.uploading":"Subiendo","aui.file.sent":"{sent} de {total}","aui.file.left":{one:"falta {time}",other:"faltan {time}"},"aui.file.done":"Subido","aui.file.failed":"No se subi\xF3","aui.file.open":"Ver: {name}","aui.file.cancel":"Cancelar: {name}","aui.file.remove":"Quitar: {name}","aui.file.retry":"Reintentar: {name}","aui.file.finish":"Listo","aui.file.allDone":"Todo subido","aui.step":"Paso {step} de {total}","aui.perm.label":"Permisos","aui.perm.allowed":"Permitido","aui.perm.notAllowed":"No permitido","aui.perm.waiting":"Esperando\u2026","aui.perm.skip":"Omitir","aui.perm.next":"Continuar","aui.perm.finish":"Finalizar","aui.perm.done":"Completado","aui.perm.allSet":"Todo listo","aui.tag.add":"A\xF1adir\u2026","aui.tag.addMore":"A\xF1adir m\xE1s\u2026","aui.tag.upTo":"Hasta {max} a la vez.","aui.tag.added":"A\xF1adido: {tag}","aui.tag.addedMany":"{count} a\xF1adidos","aui.tag.removed":"Quitado: {tag}","aui.tag.remove":"Quitar: {tag}","aui.lessRoom":"Menos espacio","aui.moreRoom":"M\xE1s espacio","aui.empty":"Vac\xEDo","aui.avatar.more":"{count} m\xE1s","aui.avatar.online":"en l\xEDnea","aui.avatar.away":"ausente","aui.avatar.busy":"ocupado"},fr:{"aui.optional":"Facultatif","aui.clear":"Effacer","aui.showPassword":"Afficher le mot de passe","aui.hidePassword":"Masquer le mot de passe","aui.copy":"Copier","aui.copied":"Copi\xE9","aui.copyCode":"Copier le code","aui.code":"Code","aui.codeRegion":"{label}, code","aui.close":"Fermer","aui.confirm":"Confirmer","aui.cancel":"Annuler","aui.nothingHere":"Rien ici pour l'instant","aui.loading":"Chargement","aui.noValue":"aucune valeur","aui.trend.empty":"Aucune valeur pour l'instant","aui.trend.current":"Actuel","aui.trend.previous":"Pr\xE9c\xE9dent","aui.change.up":"en hausse de {amount}","aui.change.down":"en baisse de {amount}","aui.change.same":"aucun changement","aui.goal.of":"{percent} de l'objectif","aui.goal.name":"Objectif","aui.goal.left":"Encore {amount}","aui.goal.met":"Objectif atteint","aui.goal.over":"{amount} au-dessus de l'objectif","aui.funnel.loss":"Plus grosse perte :","aui.funnel.step":"de {from} \xE0 {to}","aui.funnel.pass":"{percent} passent \xE0 l'\xE9tape suivante","aui.ask.label":"Faire une demande","aui.ask.placeholder":"Que voulez-vous voir ?","aui.ask.send":"Envoyer la demande","aui.ask.thinking":"Demande en cours","aui.ask.review":"Ce qui va changer","aui.ask.becomes":"devient","aui.ask.apply":"Appliquer","aui.ask.discard":"Abandonner","aui.ask.undo":"Annuler","aui.ask.done":"Termin\xE9","aui.ask.nothing":"Rien n'a besoin de changer.","aui.ask.failed":"Cela n'a pas fonctionn\xE9. R\xE9essayez.","aui.dictate":"Dicter","aui.dictate.stop":"Arr\xEAter la dict\xE9e","aui.voice.idle":"Pr\xEAt","aui.voice.listening":"\xC0 l'\xE9coute","aui.voice.thinking":"R\xE9flexion","aui.voice.speaking":"R\xE9ponse","aui.voice.start":"Parler \xE0 l'assistant","aui.voice.stop":"Arr\xEAter l'\xE9coute","aui.voice.hush":"Arr\xEAter la r\xE9ponse","aui.voice.hint":"Touchez et dites ce qu'il vous faut","aui.chat.label":"Conversation","aui.chat.message":"Message","aui.chat.placeholder":"\xC9crivez un message","aui.chat.send":"Envoyer le message","aui.chat.waiting":"En train d'\xE9crire","aui.chat.mine":"Vous :","aui.chat.theirs":"R\xE9ponse :","aui.chat.failed":"Le message n'a pas \xE9t\xE9 envoy\xE9. R\xE9essayez.","aui.day.in":"{name} dans {time}","aui.day.changed":"Nouvel horaire pour {name} : {was} {time}","aui.day.done":"Plus rien aujourd'hui","aui.day.past":"d\xE9j\xE0 pass\xE9","aui.action.retry":"R\xE9essayer","aui.period.choose":"Choisissez un mois","aui.period.prevYear":"Ann\xE9e pr\xE9c\xE9dente","aui.period.nextYear":"Ann\xE9e suivante","aui.period.months":"Mois de {year}","aui.choose":"Choisir\u2026","aui.breadcrumb":"Fil d'Ariane","aui.showMoreCrumbs":{one:"Afficher {count} niveau de plus",other:"Afficher {count} niveaux de plus"},"aui.moreCrumbs":"Autres niveaux","aui.notifications":"Notifications","aui.dismiss":"Ignorer\xA0: {title}","aui.increase":"Augmenter","aui.decrease":"Diminuer","aui.otp.error":"Ce code n'a pas fonctionn\xE9. R\xE9essayez.","aui.otp.errorShort":"Ce code n'a pas fonctionn\xE9","aui.otp.verified":"V\xE9rifi\xE9","aui.otp.label":"Code de v\xE9rification","aui.otp.verifying":"V\xE9rification du code","aui.otp.canResend":"Vous pouvez renvoyer le code","aui.otp.newCode":"Un nouveau code est en route","aui.otp.digits":{one:"{count} chiffre",other:"{count} chiffres"},"aui.otp.characters":{one:"{count} caract\xE8re",other:"{count} caract\xE8res"},"aui.otp.didntGet":"Vous n'avez pas re\xE7u le code\xA0?","aui.otp.resendIn":"Renvoyer dans","aui.otp.resend":"Renvoyer le code","aui.keypad.label":"Pav\xE9 num\xE9rique","aui.keypad.delete":"Effacer","aui.keypad.typed":"{count} chiffres sur {total}","aui.gettingStarted":"Premiers pas","aui.progressDone":"{count} sur {total} termin\xE9s","aui.price.plans":"Forfaits","aui.price.period":"Facturation","aui.price.month":"Mensuel","aui.price.year":"Annuel","aui.price.perMonth":"/mois","aui.price.perMonthLong":"par mois","aui.price.save":"\xC9conomisez {percent}","aui.price.saves":"{amount} d'\xE9conomie","aui.price.billedMonth":"Facturation mensuelle","aui.price.billedYear":"Facturation annuelle","aui.price.seats":"Personnes","aui.price.seatsCount":{one:"{count} personne",other:"{count} personnes"},"aui.price.choose":"Choisir {plan}","aui.price.go":"Voir le forfait {plan}","aui.price.welcome":"Bienvenue dans le forfait {plan}","aui.price.back":"Voir les forfaits","aui.arc.off":"\xC9teint","aui.cal.label":"Calendrier","aui.cal.view":"Afficher par","aui.cal.week":"Semaine","aui.cal.month":"Mois","aui.cal.prevWeek":"Semaine pr\xE9c\xE9dente","aui.cal.nextWeek":"Semaine suivante","aui.cal.prevMonth":"Mois pr\xE9c\xE9dent","aui.cal.nextMonth":"Mois suivant","aui.cal.add":"Ajouter \xE0 ce jour","aui.cal.empty":"Rien de pr\xE9vu","aui.cal.events":{one:"{count} \xE9v\xE9nement",other:"{count} \xE9v\xE9nements"},"aui.cal.more":"{count} de plus","aui.file.title":"Envoyer des fichiers","aui.file.help":"Glissez ou choisissez sur votre appareil","aui.file.count":{one:"{count} fichier \xB7 ajoutez-en quand vous voulez",other:"{count} fichiers \xB7 ajoutez-en quand vous voulez"},"aui.file.drop":"D\xE9posez vos fichiers ici","aui.file.orPick":"ou choisissez sur votre appareil","aui.file.pick":"Choisir des fichiers","aui.file.release":"Rel\xE2chez pour envoyer","aui.file.upTo":"jusqu'\xE0 {size}","aui.file.images":"images","aui.file.videos":"vid\xE9os","aui.file.audio":"audio","aui.file.badType":"{name} n'est pas accept\xE9 ici. Envoyez {types}.","aui.file.tooBig":"{name} est trop lourd. La limite est de {size}.","aui.file.onlyOne":"Un seul fichier tient ici. Choisissez-en un \xE0 la fois.","aui.file.rejected":{one:"{count} fichier a \xE9t\xE9 \xE9cart\xE9. V\xE9rifiez son type et sa taille.",other:"{count} fichiers ont \xE9t\xE9 \xE9cart\xE9s. V\xE9rifiez leur type et leur taille."},"aui.file.waiting":"En attente","aui.file.uploading":"Envoi en cours","aui.file.sent":"{sent} sur {total}","aui.file.left":{one:"reste {time}",other:"restent {time}"},"aui.file.done":"Envoy\xE9","aui.file.failed":"Non envoy\xE9","aui.file.open":"Voir : {name}","aui.file.cancel":"Annuler : {name}","aui.file.remove":"Retirer : {name}","aui.file.retry":"R\xE9essayer : {name}","aui.file.finish":"Terminer","aui.file.allDone":"Tout est envoy\xE9","aui.step":"\xC9tape {step} sur {total}","aui.perm.label":"Autorisations","aui.perm.allowed":"Autoris\xE9","aui.perm.notAllowed":"Non autoris\xE9","aui.perm.waiting":"En attente\u2026","aui.perm.skip":"Passer","aui.perm.next":"Continuer","aui.perm.finish":"Terminer","aui.perm.done":"Termin\xE9","aui.perm.allSet":"Tout est pr\xEAt","aui.tag.add":"Ajouter\u2026","aui.tag.addMore":"Ajouter encore\u2026","aui.tag.upTo":"{max} \xE0 la fois au maximum.","aui.tag.added":"Ajout\xE9\xA0: {tag}","aui.tag.addedMany":"{count} ajout\xE9s","aui.tag.removed":"Retir\xE9\xA0: {tag}","aui.tag.remove":"Retirer\xA0: {tag}","aui.lessRoom":"Moins de place","aui.moreRoom":"Plus de place","aui.empty":"Vide","aui.avatar.more":"{count} de plus","aui.avatar.online":"en ligne","aui.avatar.away":"absent","aui.avatar.busy":"occup\xE9"},de:{"aui.optional":"Optional","aui.clear":"L\xF6schen","aui.showPassword":"Passwort anzeigen","aui.hidePassword":"Passwort verbergen","aui.copy":"Kopieren","aui.copied":"Kopiert","aui.copyCode":"Code kopieren","aui.code":"Code","aui.codeRegion":"{label}, Code","aui.close":"Schlie\xDFen","aui.confirm":"Best\xE4tigen","aui.cancel":"Abbrechen","aui.nothingHere":"Hier ist noch nichts","aui.loading":"Wird geladen","aui.noValue":"kein Wert","aui.trend.empty":"Noch keine Werte","aui.trend.current":"Aktuell","aui.trend.previous":"Vorher","aui.change.up":"um {amount} gestiegen","aui.change.down":"um {amount} gesunken","aui.change.same":"unver\xE4ndert","aui.goal.of":"{percent} des Ziels","aui.goal.name":"Ziel","aui.goal.left":"Noch {amount}","aui.goal.met":"Ziel erreicht","aui.goal.over":"{amount} \xFCber dem Ziel","aui.funnel.loss":"Gr\xF6\xDFter Verlust:","aui.funnel.step":"von {from} zu {to}","aui.funnel.pass":"{percent} kommen in die n\xE4chste Phase","aui.ask.label":"Anfrage stellen","aui.ask.placeholder":"Was m\xF6chten Sie sehen?","aui.ask.send":"Anfrage senden","aui.ask.thinking":"Anfrage wird bearbeitet","aui.ask.review":"Das \xE4ndert sich","aui.ask.becomes":"wird zu","aui.ask.apply":"Anwenden","aui.ask.discard":"Verwerfen","aui.ask.undo":"R\xFCckg\xE4ngig","aui.ask.done":"Fertig","aui.ask.nothing":"Es muss nichts ge\xE4ndert werden.","aui.ask.failed":"Das hat nicht geklappt. Versuchen Sie es noch einmal.","aui.dictate":"Diktieren","aui.dictate.stop":"Diktat beenden","aui.voice.idle":"Bereit","aui.voice.listening":"H\xF6rt zu","aui.voice.thinking":"Denkt nach","aui.voice.speaking":"Spricht","aui.voice.start":"Mit dem Assistenten sprechen","aui.voice.stop":"Zuh\xF6ren beenden","aui.voice.hush":"Antwort stoppen","aui.voice.hint":"Tippen und sagen, was Sie brauchen","aui.chat.label":"Unterhaltung","aui.chat.message":"Nachricht","aui.chat.placeholder":"Nachricht schreiben","aui.chat.send":"Nachricht senden","aui.chat.waiting":"Schreibt","aui.chat.mine":"Sie:","aui.chat.theirs":"Antwort:","aui.chat.failed":"Die Nachricht wurde nicht gesendet. Versuchen Sie es noch einmal.","aui.day.in":"{name} in {time}","aui.day.changed":"{name} ge\xE4ndert: {was} {time}","aui.day.done":"Heute nichts mehr","aui.day.past":"schon vorbei","aui.action.retry":"Erneut versuchen","aui.period.choose":"Monat w\xE4hlen","aui.period.prevYear":"Vorheriges Jahr","aui.period.nextYear":"N\xE4chstes Jahr","aui.period.months":"Monate {year}","aui.choose":"Ausw\xE4hlen\u2026","aui.breadcrumb":"Pfad","aui.showMoreCrumbs":{one:"{count} weitere Ebene anzeigen",other:"{count} weitere Ebenen anzeigen"},"aui.moreCrumbs":"Weitere Ebenen","aui.notifications":"Mitteilungen","aui.dismiss":"Schlie\xDFen: {title}","aui.increase":"Erh\xF6hen","aui.decrease":"Verringern","aui.otp.error":"Dieser Code hat nicht funktioniert. Versuch es noch einmal.","aui.otp.errorShort":"Dieser Code hat nicht funktioniert","aui.otp.verified":"Best\xE4tigt","aui.otp.label":"Best\xE4tigungscode","aui.otp.verifying":"Code wird gepr\xFCft","aui.otp.canResend":"Du kannst den Code jetzt erneut senden","aui.otp.newCode":"Ein neuer Code ist unterwegs","aui.otp.digits":{one:"{count} Ziffer",other:"{count} Ziffern"},"aui.otp.characters":{one:"{count} Zeichen",other:"{count} Zeichen"},"aui.otp.didntGet":"Keinen Code erhalten?","aui.otp.resendIn":"Erneut senden in","aui.otp.resend":"Code erneut senden","aui.keypad.label":"Ziffernblock","aui.keypad.delete":"L\xF6schen","aui.keypad.typed":"{count} von {total} Ziffern","aui.gettingStarted":"Erste Schritte","aui.progressDone":"{count} von {total} erledigt","aui.price.plans":"Tarife","aui.price.period":"Abrechnung","aui.price.month":"Monatlich","aui.price.year":"J\xE4hrlich","aui.price.perMonth":"/Monat","aui.price.perMonthLong":"pro Monat","aui.price.save":"{percent} sparen","aui.price.saves":"{amount} gespart","aui.price.billedMonth":"Monatliche Abrechnung","aui.price.billedYear":"J\xE4hrliche Abrechnung","aui.price.seats":"Personen","aui.price.seatsCount":{one:"{count} Person",other:"{count} Personen"},"aui.price.choose":"{plan} w\xE4hlen","aui.price.go":"Tarif {plan} ansehen","aui.price.welcome":"Willkommen im Tarif {plan}","aui.price.back":"Tarife ansehen","aui.arc.off":"Aus","aui.cal.label":"Kalender","aui.cal.view":"Ansicht","aui.cal.week":"Woche","aui.cal.month":"Monat","aui.cal.prevWeek":"Vorherige Woche","aui.cal.nextWeek":"N\xE4chste Woche","aui.cal.prevMonth":"Vorheriger Monat","aui.cal.nextMonth":"N\xE4chster Monat","aui.cal.add":"An diesem Tag hinzuf\xFCgen","aui.cal.empty":"Nichts geplant","aui.cal.events":{one:"{count} Termin",other:"{count} Termine"},"aui.cal.more":{one:"{count} weiterer",other:"{count} weitere"},"aui.file.title":"Dateien hochladen","aui.file.help":"Hierher ziehen oder auf dem Ger\xE4t ausw\xE4hlen","aui.file.count":{one:"{count} Datei \xB7 jederzeit weitere hinzuf\xFCgen",other:"{count} Dateien \xB7 jederzeit weitere hinzuf\xFCgen"},"aui.file.drop":"Dateien hier ablegen","aui.file.orPick":"oder auf dem Ger\xE4t ausw\xE4hlen","aui.file.pick":"Dateien ausw\xE4hlen","aui.file.release":"Zum Hochladen loslassen","aui.file.upTo":"bis {size}","aui.file.images":"Bilder","aui.file.videos":"Videos","aui.file.audio":"Audio","aui.file.badType":"{name} passt hier nicht. Erlaubt: {types}.","aui.file.tooBig":"{name} ist zu gro\xDF. Die Grenze liegt bei {size}.","aui.file.onlyOne":"Hier passt nur eine Datei. W\xE4hle eine nach der anderen.","aui.file.rejected":{one:"{count} Datei wurde ausgelassen. Pr\xFCfe Typ und Gr\xF6\xDFe.",other:"{count} Dateien wurden ausgelassen. Pr\xFCfe Typ und Gr\xF6\xDFe."},"aui.file.waiting":"Wartet","aui.file.uploading":"Wird hochgeladen","aui.file.sent":"{sent} von {total}","aui.file.left":"noch {time}","aui.file.done":"Hochgeladen","aui.file.failed":"Nicht hochgeladen","aui.file.open":"Ansehen: {name}","aui.file.cancel":"Abbrechen: {name}","aui.file.remove":"Entfernen: {name}","aui.file.retry":"Erneut versuchen: {name}","aui.file.finish":"Fertig","aui.file.allDone":"Alles hochgeladen","aui.step":"Schritt {step} von {total}","aui.perm.label":"Berechtigungen","aui.perm.allowed":"Erlaubt","aui.perm.notAllowed":"Nicht erlaubt","aui.perm.waiting":"Warten\u2026","aui.perm.skip":"\xDCberspringen","aui.perm.next":"Weiter","aui.perm.finish":"Fertigstellen","aui.perm.done":"Abgeschlossen","aui.perm.allSet":"Alles bereit","aui.tag.add":"Hinzuf\xFCgen\u2026","aui.tag.addMore":"Weitere hinzuf\xFCgen\u2026","aui.tag.upTo":"H\xF6chstens {max} auf einmal.","aui.tag.added":"Hinzugef\xFCgt: {tag}","aui.tag.addedMany":"{count} hinzugef\xFCgt","aui.tag.removed":"Entfernt: {tag}","aui.tag.remove":"Entfernen: {tag}","aui.lessRoom":"Weniger Platz","aui.moreRoom":"Mehr Platz","aui.empty":"Leer","aui.avatar.more":"{count} weitere","aui.avatar.online":"online","aui.avatar.away":"abwesend","aui.avatar.busy":"besch\xE4ftigt"},it:{"aui.optional":"Facoltativo","aui.clear":"Cancella","aui.showPassword":"Mostra password","aui.hidePassword":"Nascondi password","aui.copy":"Copia","aui.copied":"Copiato","aui.copyCode":"Copia codice","aui.code":"Codice","aui.codeRegion":"{label}, codice","aui.close":"Chiudi","aui.confirm":"Conferma","aui.cancel":"Annulla","aui.nothingHere":"Qui non c'\xE8 ancora niente","aui.loading":"Caricamento","aui.noValue":"nessun valore","aui.trend.empty":"Non ci sono ancora valori","aui.trend.current":"Attuale","aui.trend.previous":"Precedente","aui.change.up":"in aumento di {amount}","aui.change.down":"in calo di {amount}","aui.change.same":"invariato","aui.goal.of":"{percent} dell'obiettivo","aui.goal.name":"Obiettivo","aui.goal.left":{one:"Manca {amount}",other:"Mancano {amount}"},"aui.goal.met":"Obiettivo raggiunto","aui.goal.over":"{amount} oltre l'obiettivo","aui.funnel.loss":"Perdita maggiore:","aui.funnel.step":"da {from} a {to}","aui.funnel.pass":"Il {percent} passa alla fase successiva","aui.ask.label":"Fai una richiesta","aui.ask.placeholder":"Che cosa vuoi vedere?","aui.ask.send":"Invia richiesta","aui.ask.thinking":"Richiesta in corso","aui.ask.review":"Che cosa cambia","aui.ask.becomes":"diventa","aui.ask.apply":"Applica","aui.ask.discard":"Scarta","aui.ask.undo":"Annulla","aui.ask.done":"Fatto","aui.ask.nothing":"Non serve cambiare niente.","aui.ask.failed":"Non ha funzionato. Riprova.","aui.dictate":"Detta","aui.dictate.stop":"Interrompi la dettatura","aui.voice.idle":"Pronto","aui.voice.listening":"In ascolto","aui.voice.thinking":"In elaborazione","aui.voice.speaking":"Risposta","aui.voice.start":"Parla con l'assistente","aui.voice.stop":"Interrompi l'ascolto","aui.voice.hush":"Interrompi la risposta","aui.voice.hint":"Tocca e di' che cosa ti serve","aui.chat.label":"Conversazione","aui.chat.message":"Messaggio","aui.chat.placeholder":"Scrivi un messaggio","aui.chat.send":"Invia messaggio","aui.chat.waiting":"Sta scrivendo","aui.chat.mine":"Tu:","aui.chat.theirs":"Risposta:","aui.chat.failed":"Il messaggio non \xE8 stato inviato. Riprova.","aui.day.in":"{name} tra {time}","aui.day.changed":"Nuovo orario per {name}: {was} {time}","aui.day.done":"Nient'altro per oggi","aui.day.past":"gi\xE0 passato","aui.action.retry":"Riprova","aui.period.choose":"Scegli il mese","aui.period.prevYear":"Anno precedente","aui.period.nextYear":"Anno successivo","aui.period.months":"Mesi del {year}","aui.choose":"Scegli\u2026","aui.breadcrumb":"Percorso","aui.showMoreCrumbs":{one:"Mostra {count} altro livello",other:"Mostra altri {count} livelli"},"aui.moreCrumbs":"Altri livelli","aui.notifications":"Notifiche","aui.dismiss":"Ignora: {title}","aui.increase":"Aumenta","aui.decrease":"Diminuisci","aui.otp.error":"Il codice non ha funzionato. Riprova.","aui.otp.errorShort":"Il codice non ha funzionato","aui.otp.verified":"Verificato","aui.otp.label":"Codice di verifica","aui.otp.verifying":"Verifica del codice in corso","aui.otp.canResend":"Ora puoi inviare di nuovo il codice","aui.otp.newCode":"Un nuovo codice \xE8 in arrivo","aui.otp.digits":{one:"{count} cifra",other:"{count} cifre"},"aui.otp.characters":{one:"{count} carattere",other:"{count} caratteri"},"aui.otp.didntGet":"Non hai ricevuto il codice?","aui.otp.resendIn":"Invia di nuovo tra","aui.otp.resend":"Invia di nuovo il codice","aui.keypad.label":"Tastierino numerico","aui.keypad.delete":"Cancella","aui.keypad.typed":"{count} cifre su {total}","aui.gettingStarted":"Primi passi","aui.progressDone":"{count} di {total} completati","aui.price.plans":"Piani","aui.price.period":"Fatturazione","aui.price.month":"Mensile","aui.price.year":"Annuale","aui.price.perMonth":"/mese","aui.price.perMonthLong":"al mese","aui.price.save":"Risparmia {percent}","aui.price.saves":"risparmi {amount}","aui.price.billedMonth":"Fatturazione mensile","aui.price.billedYear":"Fatturazione annuale","aui.price.seats":"Persone","aui.price.seatsCount":{one:"{count} persona",other:"{count} persone"},"aui.price.choose":"Scegli {plan}","aui.price.go":"Vedi il piano {plan}","aui.price.welcome":"Ti diamo il benvenuto nel piano {plan}","aui.price.back":"Vedi i piani","aui.arc.off":"Spento","aui.cal.label":"Calendario","aui.cal.view":"Vedi per","aui.cal.week":"Settimana","aui.cal.month":"Mese","aui.cal.prevWeek":"Settimana precedente","aui.cal.nextWeek":"Settimana successiva","aui.cal.prevMonth":"Mese precedente","aui.cal.nextMonth":"Mese successivo","aui.cal.add":"Aggiungi a questo giorno","aui.cal.empty":"Niente in programma","aui.cal.events":{one:"{count} evento",other:"{count} eventi"},"aui.cal.more":{one:"un altro",other:"altri {count}"},"aui.file.title":"Carica file","aui.file.help":"Trascina o scegli dal dispositivo","aui.file.count":{one:"{count} file \xB7 aggiungine altri quando vuoi",other:"{count} file \xB7 aggiungine altri quando vuoi"},"aui.file.drop":"Rilascia i file qui","aui.file.orPick":"o scegli dal dispositivo","aui.file.pick":"Scegli i file","aui.file.release":"Rilascia per caricare","aui.file.upTo":"fino a {size}","aui.file.images":"immagini","aui.file.videos":"video","aui.file.audio":"audio","aui.file.badType":"{name} non va bene qui. Invia {types}.","aui.file.tooBig":"{name} \xE8 troppo grande. Il limite \xE8 {size}.","aui.file.onlyOne":"Qui ci sta un solo file. Scegline uno alla volta.","aui.file.rejected":{one:"{count} file \xE8 rimasto fuori. Controlla tipo e dimensione.",other:"{count} file sono rimasti fuori. Controlla tipo e dimensione."},"aui.file.waiting":"In coda","aui.file.uploading":"Caricamento","aui.file.sent":"{sent} di {total}","aui.file.left":{one:"manca {time}",other:"mancano {time}"},"aui.file.done":"Caricato","aui.file.failed":"Non caricato","aui.file.open":"Vedi: {name}","aui.file.cancel":"Annulla: {name}","aui.file.remove":"Rimuovi: {name}","aui.file.retry":"Riprova: {name}","aui.file.finish":"Fine","aui.file.allDone":"Tutto caricato","aui.step":"Passaggio {step} di {total}","aui.perm.label":"Autorizzazioni","aui.perm.allowed":"Consentito","aui.perm.notAllowed":"Non consentito","aui.perm.waiting":"In attesa\u2026","aui.perm.skip":"Salta","aui.perm.next":"Continua","aui.perm.finish":"Fine","aui.perm.done":"Completato","aui.perm.allSet":"Tutto pronto","aui.tag.add":"Aggiungi\u2026","aui.tag.addMore":"Aggiungi altri\u2026","aui.tag.upTo":"Al massimo {max} alla volta.","aui.tag.added":"Aggiunto: {tag}","aui.tag.addedMany":"{count} aggiunti","aui.tag.removed":"Rimosso: {tag}","aui.tag.remove":"Rimuovi: {tag}","aui.lessRoom":"Meno spazio","aui.moreRoom":"Pi\xF9 spazio","aui.empty":"Vuoto","aui.avatar.more":"altri {count}","aui.avatar.online":"online","aui.avatar.away":"assente","aui.avatar.busy":"occupato"}},en={"pt-BR":{Space:"Espa\xE7o",Command:"Command",Control:"Control",Option:"Option",Return:"Return",Escape:"Escape",Delete:"Delete","Forward delete":"Delete para a frente","Up arrow":"Seta para cima","Down arrow":"Seta para baixo","Left arrow":"Seta para a esquerda","Right arrow":"Seta para a direita","Page up":"Page up","Page down":"Page down"},es:{Shift:"May\xFAs",Enter:"Intro",Space:"Espacio",Backspace:"Retroceso",Del:"Supr",Home:"Inicio",End:"Fin",PgUp:"Re P\xE1g",PgDn:"Av P\xE1g",Command:"Comando",Control:"Control",Option:"Opci\xF3n",Return:"Retorno",Escape:"Escape",Delete:"Suprimir","Forward delete":"Suprimir hacia delante","Up arrow":"Flecha arriba","Down arrow":"Flecha abajo","Left arrow":"Flecha izquierda","Right arrow":"Flecha derecha","Page up":"Retroceder p\xE1gina","Page down":"Avanzar p\xE1gina"},fr:{Shift:"Maj",Enter:"Entr\xE9e",Esc:"\xC9chap",Space:"Espace",Backspace:"Retour arri\xE8re",Del:"Suppr",Home:"D\xE9but",End:"Fin",PgUp:"Pg pr\xE9c",PgDn:"Pg suiv",Command:"Commande",Control:"Contr\xF4le",Option:"Option",Return:"Retour",Escape:"\xC9chappement",Delete:"Supprimer","Forward delete":"Supprimer vers l'avant","Up arrow":"Fl\xE8che vers le haut","Down arrow":"Fl\xE8che vers le bas","Left arrow":"Fl\xE8che vers la gauche","Right arrow":"Fl\xE8che vers la droite","Page up":"Page pr\xE9c\xE9dente","Page down":"Page suivante"},de:{Ctrl:"Strg",Shift:"Umschalt",Space:"Leertaste",Backspace:"R\xFCcktaste",Del:"Entf",Home:"Pos1",End:"Ende",PgUp:"Bild\u2191",PgDn:"Bild\u2193",Command:"Befehl",Control:"Steuerung",Option:"Wahl",Return:"Zeilenschalter",Escape:"Escape",Delete:"L\xF6schen","Forward delete":"Entfernen","Up arrow":"Pfeil nach oben","Down arrow":"Pfeil nach unten","Left arrow":"Pfeil nach links","Right arrow":"Pfeil nach rechts","Page up":"Bild auf","Page down":"Bild ab"},it:{Shift:"Maiusc",Enter:"Invio",Space:"Spazio",Del:"Canc",Home:"Inizio",End:"Fine",PgUp:"Pag\u2191",PgDn:"Pag\u2193",Command:"Comando",Control:"Controllo",Option:"Opzione",Return:"Invio",Escape:"Esc",Delete:"Elimina","Forward delete":"Canc","Up arrow":"Freccia su","Down arrow":"Freccia gi\xF9","Left arrow":"Freccia sinistra","Right arrow":"Freccia destra","Page up":"Pagina su","Page down":"Pagina gi\xF9"}},zc=new Set(["ar","he","fa","ur"]),tn="en",ga=null,yi=new Set,an=typeof document>"u",No=null,Eo=()=>No??(No=(0,Ha.createContext)(null));function Na(e){if(!e)return null;let t=String(e).replace("_","-").toLowerCase(),a=Object.keys(Ba);return a.find(i=>i.toLowerCase()===t)??a.find(i=>i.toLowerCase().split("-")[0]===t.split("-")[0])??null}function We(){if(an){let a=null;try{a=(0,Ha.useContext)(Eo())}catch{}return a??ga??tn}if(ga)return ga;let e=document.documentElement.lang,t=typeof navigator<"u"?navigator.language:"";return Na(e)??Na(t)??tn}function on(e){let t=Na(e);return!t||t===ga?We():(ga=t,yi.forEach(a=>a()),ga)}function rn(){return Object.keys(Ba)}function sn(e,t,a){Ba[e]={...Ba[e]??{},...t},a&&(en[e]={...en[e]??{},...a}),yi.forEach(i=>i())}function Tt(e=We()){return zc.has(String(e).toLowerCase().split("-")[0])}function E(e,t){let a=We(),i=Ba[a]?.[e]??Ba[tn][e];if(i==null)return e;if(typeof i=="object"){let n="other";try{n=new Intl.PluralRules(a).select(Number(t?.count))}catch{}i=i[n]??i.other??""}return t?i.replace(/\{(\w+)\}/g,(n,o)=>{let r=t[o];return r==null?n:o==="count"&&typeof r=="number"?Ie(r):String(r)}):i}function cn(e){return en[We()]?.[e]??e}function Ie(e,t){try{return new Intl.NumberFormat(We(),t).format(e)}catch{return String(e)}}var Rc=e=>(yi.add(e),()=>yi.delete(e));function de(){return(0,Ha.useSyncExternalStore)(Rc,We,We)}function un({locale:e,children:t,...a}){let i=Na(e);!an&&i&&i!==ga&&(ga=i);let n=de(),o=an&&i?i:n,r=Eo().Provider;return(0,nn.jsx)(r,{value:o,children:(0,nn.jsx)("div",{lang:o,dir:Tt(o)?"rtl":"ltr",style:{display:"contents"},...a,children:t},o)})}var da=j(ce(),1),Ke=j(Q(),1);function Ao({name:e,src:t,size:a=32,shape:i,status:n,kind:o="person",seed:r,color:s,working:c,className:l,style:u,...p}){let[d,f]=(0,da.useState)(null),[k,N]=(0,da.useState)(null),g=o==="agent",y=Lo.includes(a)?a:32,R=i==="circle"||i==="square"?i:g?"square":"circle",I=(r??e??"").trim(),M=!!t&&d!==t,B=M&&k===t,q=e?.trim(),b=p["aria-label"]??(q?n&&Co[n]?`${q}, ${E("aui.avatar."+n)}`:q:void 0);return(0,Ke.jsxs)(Ke.Fragment,{children:[(0,Ke.jsx)("style",{href:"ui-avatar-clean",precedence:"default",children:zo}),(0,Ke.jsxs)("span",{className:["ui-avtc",l].filter(Boolean).join(" "),"data-size":y,"data-shape":R,"data-kind":g?"agent":"person","data-hue":g||!I?void 0:Ic(I),"data-ready":B?"":void 0,"data-working":g&&c?"":void 0,role:b?"img":void 0,"aria-label":b,"aria-hidden":b?void 0:!0,style:g&&s?{"--ui-avtc-mark":s,...u}:u,...p,children:[(0,Ke.jsxs)("span",{className:"ui-avtc__face",children:[g?(0,Ke.jsx)(Wc,{cells:qc(I||"agent")}):(0,Ke.jsx)(Fc,{name:e??""}),M&&(0,Ke.jsx)("img",{className:"ui-avtc__img",src:t,alt:"",loading:"lazy",decoding:"async",draggable:!1,onLoad:()=>N(t),onError:()=>f(t),ref:C=>{C?.complete&&C.naturalWidth>0&&N(t)}})]}),n&&Co[n]&&(0,Ke.jsx)("span",{className:"ui-avtc__status","data-status":n,"aria-hidden":"true"})]})]})}function Pc({max:e=4,size:t=32,total:a,className:i,children:n,...o}){let r=da.Children.toArray(n).filter(da.isValidElement),s=Lo.includes(t)?t:32,c=Math.max(1,Math.floor(Number.isFinite(e)?e:4)),l=Math.max(r.length,Math.floor(Number.isFinite(a)?a:0)),u=r.slice(0,c),p=l-u.length,d=u[u.length-1]?.props.shape??(u[u.length-1]?.props.kind==="agent"?"square":"circle");return(0,Ke.jsxs)(Ke.Fragment,{children:[(0,Ke.jsx)("style",{href:"ui-avatar-clean",precedence:"default",children:zo}),(0,Ke.jsxs)("div",{role:"group",className:["ui-avtc__group",i].filter(Boolean).join(" "),"data-size":s,...o,children:[u.map(f=>f.type===Ao||typeof f.type=="object"?(0,da.cloneElement)(f,{size:s}):f),p>0&&(0,Ke.jsx)("span",{className:"ui-avtc__more","data-shape":d,role:"img","aria-label":E("aui.avatar.more",{count:p}),children:p>99?"99+":`+${p}`})]})]})}var Lo=[20,24,32,40],Co={online:"online",away:"away",busy:"busy"},Ic=e=>{let t=7;for(let a of e)t=t*31+a.codePointAt(0)>>>0;return String(t%8)},_i,To=e=>{if(_i===void 0){let t=Intl.Segmenter;_i=t?new t(void 0,{granularity:"grapheme"}):null}return _i?Array.from(_i.segment(e),t=>t.segment):Array.from(e)},So=/[\p{L}\p{N}]/u,Dc=/\p{Extended_Pictographic}|\p{Regional_Indicator}/u,Bc=/^(jr|sr|ii|iii|iv|vi|phd|md|esq)\.?$/i;function Hc(e){let t=e.trim().split(/\s+/).filter(Boolean);if(!t.length)return"";let a=To(t[0])[0];if(a&&Dc.test(a)&&!So.test(a))return a;let i=t.filter((o,r,s)=>!(r>0&&r===s.length-1&&Bc.test(o))).map(o=>To(o).find(r=>So.test(r))).filter(o=>!!o);return i.length?(i.length>1?i[0]+i[i.length-1]:i[0]).toLocaleUpperCase():a??""}function Fc({name:e}){let t=Hc(e);return(0,Ke.jsx)("span",{className:"ui-avtc__initials",dir:"auto","aria-hidden":"true",children:t||(0,Ke.jsxs)("svg",{className:"ui-avtc__anon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round",children:[(0,Ke.jsx)("path",{d:"M20 21C19.713 17.269 16.729 14.315 12.995 14.066L12 14C11.645 14.01 11.313 14.023 11.001 14.038C7.3 14.219 4.284 17.306 4 21"}),(0,Ke.jsx)("circle",{cx:"12",cy:"7",r:"4"})]})})}var Oc=[0,120,240,120,240,360,240,360,480],qc=e=>{let t=0;for(let a of e)t=t*31+a.charCodeAt(0)>>>0;for(let a=0;a<64;a++){let i=t>>a%26&63,n=[0,1,2].flatMap(o=>{let r=i>>o*2&1,s=i>>o*2+1&1;return[r,s,r]});if(n.filter(Boolean).length>=5)return n;t=t*1103515245+12345>>>0}return[1,0,1,0,1,0,1,0,1]};function Wc({cells:e}){return(0,Ke.jsx)("span",{className:"ui-avtc__mark","aria-hidden":"true",children:e.map((t,a)=>(0,Ke.jsx)("i",{"data-on":t?"":void 0,style:{animationDelay:`${Oc[a]}ms`}},a))})}var zo=`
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
`;var Ro=j(ce(),1),St=j(Q(),1);function ba({tone:e="neutral",size:t="sm",dot:a,live:i,icon:n,count:o,max:r=99,className:s,children:c,...l}){let u=$c.includes(e)?e:"neutral",p=t==="md"?"md":"sm",d=typeof o=="number"&&Number.isFinite(o),f=d?null:i||a?"dot":n!=null&&n!==!1?"icon":null;return!d&&!f&&(c==null||c===!1||c==="")?null:(0,St.jsxs)(St.Fragment,{children:[(0,St.jsx)("style",{href:"ui-badge-clean",precedence:"default",children:Gc}),(0,St.jsxs)("span",{className:["ui-bdgc",s].filter(Boolean).join(" "),"data-tone":u,"data-size":p,"data-count":d?"":void 0,"data-lead":f??void 0,...l,children:[f==="dot"&&(0,St.jsx)("span",{className:"ui-bdgc__dot","data-live":i?"":void 0,"aria-hidden":"true"}),f==="icon"&&(0,St.jsx)("span",{className:"ui-bdgc__icon","aria-hidden":"true",children:(0,St.jsx)(Uc,{icon:n})}),d?jc(o,r):(0,St.jsx)("span",{className:"ui-bdgc__label",children:c})]})]})}var $c=["neutral","info","success","warning","danger","purple"],jc=(e,t)=>{let a=Math.max(0,Math.floor(e)),i=Math.max(0,Math.floor(Number.isFinite(t)?t:99)),n=o=>new Intl.NumberFormat().format(o);return a>i?`${n(i)}+`:n(a)},Vc=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function Uc({icon:e}){return Vc(e)?(0,St.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],n)=>(0,Ro.createElement)(t,{...i,key:String(a??n),..."strokeWidth"in i?{strokeWidth:Kc}:null}))}):(0,St.jsx)(St.Fragment,{children:e})}var Kc=2,Gc=`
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
`;var rt=j(ce(),1),me=j(Q(),1);function Yc({items:e,separator:t="slash",maxItems:a=4,className:i,"aria-label":n=E("aui.breadcrumb"),ref:o,...r}){let s=(0,rt.useRef)(null),c=e.length,l=c>Math.max(2,a)?c-Math.max(2,a):0,[u,p]=(0,rt.useState)(0),[,d]=(0,rt.useState)(0),f=e.map(M=>M.label).join("\0")+`|${a}`,[k,N]=(0,rt.useState)(f);k!==f&&(N(f),p(0));let g=Math.min(Math.max(0,c-2),l+u),y=e.slice(1,1+g);if((0,rt.useLayoutEffect)(()=>{let M=s.current;!M||g>=c-2||Zc(M)>M.clientWidth+1&&p(B=>B+1)}),(0,rt.useEffect)(()=>{let M=s.current;if(!M||typeof ResizeObserver>"u")return;let B=M.clientWidth,q=new ResizeObserver(()=>{Math.abs(M.clientWidth-B)<1||(B=M.clientWidth,p(0),d(B))});return q.observe(M),()=>q.disconnect()},[c===0]),c===0)return null;let R=M=>(0,me.jsx)("li",{className:"ui-bcrc__sep",role:"presentation","aria-hidden":"true",children:t==="slash"?"/":t==="chevron"?(0,me.jsx)(au,{}):t},M),I=[];return e.forEach((M,B)=>{if(B>0&&B<=g){B===1&&(I.push(R("s-more")),I.push((0,me.jsx)("li",{className:"ui-bcrc__item",children:(0,me.jsx)(Jc,{items:y})},"more")));return}B>0&&I.push(R(`s-${B}`));let q=B===c-1;I.push((0,me.jsx)("li",{className:"ui-bcrc__item","data-current":q||void 0,children:(0,me.jsx)(Xc,{item:M,current:q})},`${B}-${M.label}`))}),(0,me.jsxs)("nav",{...r,ref:o,"aria-label":n,className:["ui-bcrc",i].filter(Boolean).join(" "),"data-tight":g>=c-2&&c>2?"":void 0,children:[(0,me.jsx)("style",{href:"ui-breadcrumb-clean",precedence:"default",children:ou}),(0,me.jsx)("ol",{ref:s,className:"ui-bcrc__list",children:I})]})}function Xc({item:e,current:t}){let a=(0,me.jsxs)(me.Fragment,{children:[e.icon!=null&&(0,me.jsx)("span",{className:"ui-bcrc__icon","aria-hidden":"true",children:(0,me.jsx)(Po,{icon:e.icon})}),(0,me.jsx)("span",{className:"ui-bcrc__label","data-label":"",dir:"auto",children:e.label})]});return t?(0,me.jsx)("span",{className:"ui-bcrc__current","aria-current":"page",onPointerEnter:wi(e.label),children:a}):e.href?(0,me.jsx)("a",{className:"ui-bcrc__link",href:e.href,onClick:e.onClick,onPointerEnter:wi(e.label),children:a}):e.onClick?(0,me.jsx)("button",{type:"button",className:"ui-bcrc__link",onClick:e.onClick,onPointerEnter:wi(e.label),children:a}):(0,me.jsx)("span",{className:"ui-bcrc__link","data-static":"",onPointerEnter:wi(e.label),children:a})}var wi=e=>t=>{let a=t.currentTarget.querySelector("[data-label]");a&&(a.scrollWidth>a.clientWidth+1?t.currentTarget.title=e:t.currentTarget.removeAttribute("title"))};function Zc(e){let t=0;for(let a of Array.from(e.children)){let i=a.querySelector("[data-label]"),n=a.getBoundingClientRect().width;t+=i?n-i.getBoundingClientRect().width+Math.min(i.scrollWidth,Qc):n}return t}var Qc=200;function Jc({items:e}){let t=(0,rt.useId)(),[a,i]=(0,rt.useState)(!1),n=(0,rt.useRef)(null),o=(0,rt.useRef)(null),r=()=>Array.from(o.current?.querySelectorAll("[role='menuitem']")??[]),s=u=>{i(!1),u&&n.current?.focus({preventScroll:!0})};(0,rt.useLayoutEffect)(()=>{let u=o.current,p=n.current;if(!a||!u||!p)return;"showPopover"in u&&!u.matches(":popover-open")&&u.showPopover();let d=()=>eu(u,p.getBoundingClientRect());return d(),r()[0]?.focus({preventScroll:!0}),window.addEventListener("resize",d),window.addEventListener("scroll",d,!0),()=>{window.removeEventListener("resize",d),window.removeEventListener("scroll",d,!0),"hidePopover"in u&&u.isConnected&&u.matches(":popover-open")&&u.hidePopover()}},[a]),(0,rt.useEffect)(()=>{if(!a)return;let u=p=>{let d=p.target;!o.current?.contains(d)&&!n.current?.contains(d)&&i(!1)};return document.addEventListener("pointerdown",u,!0),()=>document.removeEventListener("pointerdown",u,!0)},[a]);let c=u=>{let p=r(),d=p.indexOf(document.activeElement),f=k=>p[(k+p.length)%p.length]?.focus();if(u.key==="ArrowDown")f(d+1);else if(u.key==="ArrowUp")f(d-1);else if(u.key==="Home")f(0);else if(u.key==="End")f(p.length-1);else if(u.key==="Escape")s(!0);else return u.key==="Tab"?i(!1):void 0;u.preventDefault(),u.stopPropagation()},l=u=>p=>{u.onClick?.(p),s(!u.href)};return(0,me.jsxs)(me.Fragment,{children:[(0,me.jsx)("button",{ref:n,type:"button",className:"ui-bcrc__more","aria-label":E("aui.showMoreCrumbs",{count:e.length}),"aria-haspopup":"menu","aria-expanded":a,"aria-controls":a?`${t}-menu`:void 0,title:e.map(u=>u.label).join(" / "),onClick:()=>i(u=>!u),onKeyDown:u=>{u.key==="ArrowDown"&&!a&&(u.preventDefault(),i(!0))},children:(0,me.jsx)(iu,{})}),a&&(0,me.jsx)("div",{ref:o,id:`${t}-menu`,className:"ui-bcrc__menu",role:"menu","aria-label":E("aui.moreCrumbs"),popover:"manual",onKeyDown:c,children:e.map((u,p)=>{let d=(0,me.jsxs)(me.Fragment,{children:[(0,me.jsx)("span",{className:"ui-bcrc__menu-icon","aria-hidden":"true",children:u.icon!=null?(0,me.jsx)(Po,{icon:u.icon}):(0,me.jsx)(nu,{})}),(0,me.jsx)("span",{className:"ui-bcrc__menu-label",dir:"auto",children:u.label})]}),f={"--depth":Math.min(p,3)};return u.href?(0,me.jsx)("a",{role:"menuitem",tabIndex:-1,className:"ui-bcrc__menu-item",style:f,href:u.href,title:u.label,onClick:l(u),children:d},p):(0,me.jsx)("button",{type:"button",role:"menuitem",tabIndex:-1,className:"ui-bcrc__menu-item",style:f,title:u.label,"aria-disabled":u.onClick?void 0:!0,onClick:u.onClick?l(u):void 0,children:d},p)})})]})}function eu(e,t){let n=document.documentElement.clientWidth||window.innerWidth,o=window.innerHeight;e.style.maxHeight="";let r=e.offsetWidth,s=e.offsetHeight,c=o-t.bottom-6-8,l=t.top-6-8,u=c>=s||c>=l,p=Math.max(120,Math.min(s,u?c:l)),f=getComputedStyle(e).direction==="rtl"?t.right-r:t.left-4;f=Math.min(Math.max(8,f),n-8-r),e.style.top=`${Math.round(u?t.bottom+6:t.top-6-p)}px`,e.style.left=`${Math.round(f)}px`,s>p&&(e.style.maxHeight=`${p}px`),e.dataset.side=u?"bottom":"top"}var tu=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function Po({icon:e}){return tu(e)?(0,me.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],n)=>(0,rt.createElement)(t,{...i,key:String(a??n)}))}):(0,me.jsx)(me.Fragment,{children:e})}function au(){return(0,me.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:(0,me.jsx)("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function iu(){return(0,me.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","aria-hidden":"true",children:(0,me.jsx)("path",{d:"M6 12.5V12m12 .5V12m-6 .5V12m-5 .5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Zm12 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0Zm-6 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"})})}function nu(){return(0,me.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:[(0,me.jsx)("path",{d:"M19 15h-7c-3.77 0-5.66 0-6.83-1.17C4 12.66 4 10.77 4 7V4"}),(0,me.jsx)("path",{d:"M15 20s5-3.68 5-5-5-5-5-5"})]})}var ou=`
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
`;var Ft=j(ce(),1),At=j(Q(),1);function ut({variant:e="primary",size:t="md",loading:a=!1,icon:i,iconRight:n,children:o,className:r,disabled:s,onClick:c,onPointerEnter:l,type:u="button",ref:p,...d}){let f=typeof o=="string"?o:void 0,k=o!=null&&o!==!1&&o!=="",N=!k&&!!(i||n),g=ru.includes(e)?e:"primary",y=su.includes(t)?t:"md",R=(0,Ft.useRef)(null),I=(0,Ft.useRef)(0),[M,B]=(0,Ft.useState)(!1);(0,Ft.useEffect)(()=>B(!0),[]);let q=f??"label",b=a&&i?"spinner":Do(i),C=Do(n),x=`${q}|${b}|${C}`,S=(0,Ft.useRef)(x);return(0,Ft.useLayoutEffect)(()=>{let D=R.current;if(!D)return;let _=D.getBoundingClientRect().width,m=I.current,v=S.current!==x;I.current=_,S.current=x,!(!v||!m||Math.abs(m-_)<.5)&&(window.matchMedia("(prefers-reduced-motion: reduce)").matches||D.animate([{width:`${m}px`,whiteSpace:"nowrap"},{width:`${_}px`,whiteSpace:"nowrap"}],{duration:480,easing:"cubic-bezier(0.25, 1, 0.5, 1)"}))}),(0,At.jsxs)(At.Fragment,{children:[(0,At.jsx)("style",{href:"ui-button-clean",precedence:"default",children:lu}),(0,At.jsxs)("button",{type:u,className:["ui-buttonc",r].filter(Boolean).join(" "),"data-variant":g,"data-size":y,"data-loading":a||void 0,"data-icon-only":N||void 0,"data-icon-left":!N&&!!i||void 0,"data-icon-right":!N&&!!n||void 0,"data-ready":M||void 0,ref:D=>{R.current=D,typeof p=="function"?p(D):p&&(p.current=D)},disabled:s,"aria-busy":a||void 0,"aria-disabled":a||void 0,onClick:D=>{if(a){D.preventDefault();return}c?.(D)},onPointerEnter:D=>{let _=D.currentTarget.querySelector(".ui-buttonc__label");_&&f&&!d.title&&(_.title=_.scrollWidth>_.clientWidth+1?f:""),l?.(D)},...d,children:[i&&(0,At.jsx)("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:Io,children:a?(0,At.jsx)(cu,{}):i},`icon-${b}`),k&&(0,At.jsx)("span",{className:"ui-buttonc__label","data-text":f,dir:"auto",children:o},`label-${q}`),n&&(0,At.jsx)("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:Io,children:n},`icon-right-${C}`)]})]})}var ru=["primary","secondary","ghost","destructive"],su=["sm","md","lg"],Io=e=>{e.target instanceof HTMLImageElement&&(e.target.style.visibility="hidden")},cu=()=>(0,At.jsxs)("svg",{className:"ui-buttonc__spinner",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",children:[(0,At.jsx)("circle",{cx:"12",cy:"12",r:"8.5",opacity:.2}),(0,At.jsx)("path",{d:"M12 3.5a8.5 8.5 0 0 1 8.5 8.5"})]}),ln=new WeakMap,uu=1;function Do(e){if(!(0,Ft.isValidElement)(e)||typeof e.type=="string")return 0;let t=e.type;return ln.has(t)||ln.set(t,uu++),ln.get(t)}var lu=`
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
`;var xt=j(Q(),1);function du({as:e="div",interactive:t,selected:a,className:i,children:n,...o}){let r=["div","section","article","li"].includes(e)?e:"div";return(0,xt.jsxs)(xt.Fragment,{children:[(0,xt.jsx)("style",{href:"ui-card-clean",precedence:"default",children:hu}),(0,xt.jsx)(r,{className:["ui-crdc",i].filter(Boolean).join(" "),"data-interactive":t?"":void 0,"data-selected":a?"":void 0,...o,children:n})]})}function pu({title:e,description:t,icon:a,action:i,titleAs:n="h3",className:o,children:r,...s}){let c=["h2","h3","h4","p"].includes(n)?n:"h3",l=u=>u!=null&&u!==!1&&u!=="";return(0,xt.jsxs)("div",{className:["ui-crdc__head",o].filter(Boolean).join(" "),...s,children:[l(a)&&(0,xt.jsx)("span",{className:"ui-crdc__icon",children:a}),(0,xt.jsxs)("div",{className:"ui-crdc__titles",children:[l(e)&&(0,xt.jsx)(c,{className:"ui-crdc__title",children:e}),l(t)&&(0,xt.jsx)("p",{className:"ui-crdc__desc",children:t}),r]}),l(i)&&(0,xt.jsx)("div",{className:"ui-crdc__action",children:i})]})}function fu({className:e,...t}){return(0,xt.jsx)("div",{className:["ui-crdc__body",e].filter(Boolean).join(" "),...t})}function mu({className:e,...t}){return(0,xt.jsx)("div",{className:["ui-crdc__foot",e].filter(Boolean).join(" "),...t})}var hu=`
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
`;var Fa=j(ce(),1),yt=j(Q(),1);function Bo({label:e,description:t,indeterminate:a=!1,error:i,variant:n="plain",className:o,id:r,disabled:s,ref:c,"aria-describedby":l,...u}){let p=(0,Fa.useId)(),d=r??`${p}-input`,f=`${p}-desc`,k=`${p}-error`,N=(0,Fa.useRef)(null),g=i!=null&&typeof i!="boolean"&&i!=="";return(0,Fa.useEffect)(()=>{N.current&&(N.current.indeterminate=a)},[a]),(0,yt.jsxs)("div",{className:["ui-chkc",o].filter(Boolean).join(" "),"data-variant":n==="card"?"card":"plain","data-invalid":i?!0:void 0,"data-disabled":s||void 0,children:[(0,yt.jsx)("style",{href:"ui-checkbox-clean",precedence:"default",children:gu}),(0,yt.jsxs)("label",{className:"ui-chkc__row",htmlFor:d,children:[(0,yt.jsxs)("span",{className:"ui-chkc__control",children:[(0,yt.jsx)("input",{...u,ref:y=>{N.current=y,y&&(y.indeterminate=a),typeof c=="function"?c(y):c&&(c.current=y)},id:d,type:"checkbox",className:"ui-chkc__input",disabled:s,"aria-invalid":i?!0:void 0,"aria-describedby":[l,t?f:null,g?k:null].filter(Boolean).join(" ")||void 0,"data-indeterminate":a||void 0}),(0,yt.jsx)("span",{className:"ui-chkc__box","aria-hidden":"true",children:(0,yt.jsxs)("svg",{className:"ui-chkc__mark",viewBox:"0 0 16 16",width:"16",height:"16",children:[(0,yt.jsx)("path",{className:"ui-chkc__tick",d:"M4 8.5 6.75 11.25 12 5",pathLength:1}),(0,yt.jsx)("path",{className:"ui-chkc__dash",d:"M4.5 8h7",pathLength:1})]})})]}),(e!=null||t!=null)&&(0,yt.jsxs)("span",{className:"ui-chkc__text",children:[e!=null&&(0,yt.jsx)("span",{className:"ui-chkc__label",children:e}),t!=null&&(0,yt.jsx)("span",{className:"ui-chkc__desc",id:f,children:t})]})]}),g&&(0,yt.jsx)("p",{className:"ui-chkc__error",id:k,"aria-live":"polite",children:i})]})}var gu=`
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
`;var Ot=j(ce(),1),Ze=j(Q(),1);function bu({code:e,language:t,filename:a,showLineNumbers:i=!1,highlightLines:n,wrap:o=!1,maxHeight:r,copyable:s=!0,onCopy:c,className:l,style:u}){let p=typeof e=="string"?e:e==null?"":String(e),d=p.replace(/\r\n?/g,`
`).replace(/\n$/,""),f=yu(t),k=(0,Ot.useMemo)(()=>Nu(Mu(d,f)),[d,f]),N=(0,Ot.useMemo)(()=>new Set(Array.isArray(n)?n:[]),[n]),g=a||_u(t),y=(0,Ot.useRef)(null),[R,I]=(0,Ot.useState)(!1),[M,B]=(0,Ot.useState)(!1);(0,Ot.useLayoutEffect)(()=>{let x=y.current;if(!x)return;let S=()=>I(x.scrollWidth>x.clientWidth+1||x.scrollHeight>x.clientHeight+1);S();let D=new ResizeObserver(S);return D.observe(x),x.firstElementChild&&D.observe(x.firstElementChild),()=>D.disconnect()},[d,o,r,i]),(0,Ot.useEffect)(()=>{if(!M)return;let x=window.setTimeout(()=>B(!1),1400);return()=>window.clearTimeout(x)},[M]);let q=()=>Eu(p).then(x=>{x&&(B(!0),c?.(p))}),b=!!g||s,C=String(k.length).length;return(0,Ze.jsxs)("figure",{className:["ui-codec",l].filter(Boolean).join(" "),"data-wrap":o||void 0,"data-numbers":i||void 0,style:{...u,"--ui-codec-digits":C},children:[(0,Ze.jsx)("style",{href:"ui-code-block-clean",precedence:"default",children:Cu}),b&&(0,Ze.jsxs)("figcaption",{className:"ui-codec__head",children:[(0,Ze.jsx)("span",{className:"ui-codec__label",dir:"auto",title:g||void 0,children:g}),s&&(0,Ze.jsxs)("button",{type:"button",className:"ui-codec__copy","data-copied":M||void 0,"aria-label":M?E("aui.copied"):E("aui.copyCode"),title:M?E("aui.copied"):E("aui.copyCode"),onClick:q,children:[(0,Ze.jsxs)("svg",{className:"ui-codec__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[(0,Ze.jsx)("rect",{x:"5.5",y:"5.5",width:"8.5",height:"8.5",rx:"2"}),(0,Ze.jsx)("path",{d:"M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25"})]}),(0,Ze.jsx)("svg",{className:"ui-codec__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:(0,Ze.jsx)("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9"})})]})]}),s&&(0,Ze.jsx)("span",{className:"ui-codec__sr",role:"status",children:M?E("aui.copied"):""}),(0,Ze.jsx)("div",{ref:y,className:"ui-codec__scroll",style:r!=null?{maxHeight:r}:void 0,tabIndex:R?0:void 0,role:R?"region":void 0,"aria-label":R?E("aui.codeRegion",{label:g||E("aui.code")}):void 0,children:(0,Ze.jsx)("pre",{className:"ui-codec__pre",dir:"ltr",children:(0,Ze.jsx)("code",{className:"ui-codec__code",children:k.map((x,S)=>(0,Ze.jsxs)("span",{className:"ui-codec__line","data-marked":N.has(S+1)||void 0,children:[i&&(0,Ze.jsx)("span",{className:"ui-codec__ln","aria-hidden":"true",children:S+1}),(0,Ze.jsx)("span",{className:"ui-codec__text",children:x.map(([D,_],m)=>D?(0,Ze.jsx)("span",{className:`ui-codec__t-${D}`,children:_},m):_)})]},S))})})})]})}var vu={ts:"js",tsx:"js",typescript:"js",js:"js",jsx:"js",javascript:"js",mjs:"js",cjs:"js",json:"json",jsonc:"json",bash:"bash",sh:"bash",shell:"bash",zsh:"bash",console:"bash",python:"python",py:"python"},xu={ts:"TypeScript",typescript:"TypeScript",tsx:"TSX",js:"JavaScript",javascript:"JavaScript",jsx:"JSX",mjs:"JavaScript",cjs:"JavaScript",json:"JSON",jsonc:"JSON",bash:"Bash",sh:"Shell",shell:"Shell",zsh:"Zsh",console:"Terminal",python:"Python",py:"Python"},yu=e=>e?vu[e.toLowerCase()]??null:null,_u=e=>e?xu[e.toLowerCase()]??e:"",dn="(?![\\s\\S])",Ho=`\\/\\*[\\s\\S]*?(?:\\*\\/|${dn})`,wu={js:[["com",`\\/\\/[^\\n]*|${Ho}`],["str","\"(?:[^\"\\\\\\n]|\\\\.)*\"?|'(?:[^'\\\\\\n]|\\\\.)*'?|`(?:[^`\\\\]|\\\\[\\s\\S])*`?"],["num","\\b0[xXbBoO][\\da-fA-F_]+n?\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?n?\\b"],["lit","\\b(?:true|false|null|undefined|NaN|Infinity)\\b"],["kw","\\b(?:abstract|as|async|await|break|case|catch|class|const|continue|debugger|declare|default|delete|do|else|enum|export|extends|finally|for|from|function|if|implements|import|in|instanceof|interface|keyof|let|new|of|private|protected|public|readonly|return|satisfies|static|super|switch|this|throw|try|type|typeof|var|void|while|with|yield)\\b"],["fn","(?<![\\w$])[A-Za-z_$][\\w$]*(?=\\s*\\()"]],json:[["com",`\\/\\/[^\\n]*|${Ho}`],["key",'"(?:[^"\\\\\\n]|\\\\.)*"(?=\\s*:)'],["str",'"(?:[^"\\\\\\n]|\\\\.)*"?'],["num","-?\\b\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b"],["lit","\\b(?:true|false|null)\\b"]],bash:[["com","(?<![^\\s;|&(])#[^\\n]*"],["str",`"(?:[^"\\\\]|\\\\[\\s\\S])*"?|'[^']*'?`],["var","\\$\\{[^}\\n]*\\}?|\\$[A-Za-z_]\\w*|\\$[0-9@#?*$!-]"],["kw","\\b(?:if|then|else|elif|fi|for|in|do|done|while|until|case|esac|function|return|export|local|readonly|unset|exit)\\b"],["fn","(?<=^[ \\t]*|[|;&(][ \\t]*)[A-Za-z_.\\/~][\\w.\\/~+-]*(?![\\w=])"]],python:[["com","#[^\\n]*"],["str",`(?:\\b[rRbBuUfF]{1,2})?(?:"""[\\s\\S]*?(?:"""|${dn})|'''[\\s\\S]*?(?:'''|${dn})|"(?:[^"\\\\\\n]|\\\\.)*"?|'(?:[^'\\\\\\n]|\\\\.)*'?)`],["fn","@[A-Za-z_][\\w.]*"],["num","\\b0[xXoObB][\\da-fA-F_]+\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?j?\\b"],["lit","\\b(?:True|False|None|self|cls)\\b"],["kw","\\b(?:and|as|assert|async|await|break|case|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|match|nonlocal|not|or|pass|raise|return|try|while|with|yield)\\b"],["fn","\\b[A-Za-z_]\\w*(?=\\s*\\()"]]},Fo=new Map;function ku(e){let t=Fo.get(e);if(!t){let a=wu[e];t={re:new RegExp(a.map(([,i])=>`(${i})`).join("|"),"gm"),kinds:a.map(([i])=>i)},Fo.set(e,t)}return t}function Mu(e,t){if(!t||!e)return[[null,e]];let{re:a,kinds:i}=ku(t);a.lastIndex=0;let n=[],o=0,r;for(;r=a.exec(e);){if(!r[0]){a.lastIndex++;continue}r.index>o&&n.push([null,e.slice(o,r.index)]);let s=r.findIndex((c,l)=>l>0&&c!==void 0);n.push([i[s-1]??null,r[0]]),o=r.index+r[0].length}return o<e.length&&n.push([null,e.slice(o)]),n}function Nu(e){let t=[[]];for(let[a,i]of e)i.split(`
`).forEach((n,o)=>{o&&t.push([]),n&&t[t.length-1].push([a,n])});return t}async function Eu(e){try{return await navigator.clipboard.writeText(e),!0}catch{let t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.cssText="position:fixed;opacity:0;pointer-events:none",document.body.appendChild(t),t.select();let a=!1;try{a=document.execCommand("copy")}catch{a=!1}return t.remove(),a}}var Cu=`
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
`;var Re=j(ce(),1),De=j(Q(),1);function hn({open:e,defaultOpen:t,onOpenChange:a,trigger:i,title:n,description:o,size:r="md",width:s,initialFocus:c,contained:l,children:u,footer:p,closeOnBackdrop:d=!0,closeButton:f=!0,closeLabel:k=E("aui.close"),...N}){let[g,y,R]=Wo(e,t,a);return(0,De.jsxs)(De.Fragment,{children:[$o(i,g,y,R),(0,De.jsx)(qo,{...N,open:g,onDismiss:()=>y(!1),title:n,description:o,size:r,width:s,initialFocus:c,contained:l,closeOnBackdrop:d,opener:R,close:f?{label:k,onClick:()=>y(!1)}:void 0,footer:p,children:u})]})}function Tu({open:e,defaultOpen:t,onOpenChange:a,trigger:i,title:n,description:o,size:r="sm",width:s,initialFocus:c,contained:l,children:u,confirmLabel:p=E("aui.confirm"),cancelLabel:d=E("aui.cancel"),onConfirm:f,onCancel:k,danger:N,...g}){let[y,R,I]=Wo(e,t,a),[M,B]=(0,Re.useState)(!1),q=(0,Re.useRef)(null),b=()=>{M||(k?.(),R(!1))},C=async()=>{if(M)return;let x=f?.();if(!x||typeof x.then!="function")return R(!1);B(!0);try{await x,R(!1)}catch{}finally{B(!1)}};return(0,De.jsxs)(De.Fragment,{children:[$o(i,y,R,I),(0,De.jsx)(qo,{...g,alert:!0,open:y,onDismiss:b,title:n,description:o,size:r,width:s,initialFocus:c??q,contained:l,closeOnBackdrop:!1,busy:M,opener:I,footer:(0,De.jsxs)(De.Fragment,{children:[(0,De.jsx)("button",{ref:q,type:"button",className:"ui-dlgc__btn",disabled:M,onClick:b,children:d}),(0,De.jsxs)("button",{type:"button",className:"ui-dlgc__btn","data-tone":N?"danger":"primary","data-busy":M||void 0,"aria-disabled":M||void 0,onClick:C,children:[(0,De.jsx)("span",{className:"ui-dlgc__btn-label",children:p}),M&&(0,De.jsx)("span",{className:"ui-dlgc__spin","aria-hidden":"true"})]})]}),children:u})]})}var fn=200;function qo({open:e,onDismiss:t,title:a,description:i,size:n="md",width:o,initialFocus:r,contained:s,closeOnBackdrop:c,opener:l,alert:u,busy:p,close:d,footer:f,children:k,className:N,style:g,...y}){let R=(0,Re.useId)(),I=`${R}-title`,M=`${R}-desc`,B=(0,Re.useRef)(null),q=(0,Re.useRef)(null),b=(0,Re.useRef)(t);b.current=t;let C=(0,Re.useRef)(p);C.current=p;let x=(0,Re.useRef)(e),[S,D]=(0,Re.useState)(e),[_,m]=(0,Re.useState)(!1),[v,F]=(0,Re.useState)(e);e!==v&&(F(e),e?(D(!0),m(!1)):S&&m(!0)),(0,Re.useEffect)(()=>{if(!_)return;let z=window.setTimeout(()=>{D(!1),m(!1)},Oo()?0:fn);return()=>window.clearTimeout(z)},[_]),(0,Re.useLayoutEffect)(()=>{let z=B.current;if(!S||!z)return;let H=l.current??document.activeElement;l.current=null;let $=!s;z.open||($?z.showModal():z.show()),$&&Lu(),($||!x.current)&&(r?.current??z.querySelector("[data-autofocus]")??pn(z.querySelector(".ui-dlgc__body"))??pn(z.querySelector(".ui-dlgc__foot"))??pn(z)??q.current)?.focus({preventScroll:!0}),x.current=!1;let V=G=>{G.preventDefault(),C.current||b.current()},P=()=>{if(!z.open){if(!C.current)return b.current();$?z.showModal():z.show()}},O=G=>{G.key==="Escape"&&(G.stopPropagation(),!$&&!G.defaultPrevented&&V(G)),G.key==="Tab"&&!$&&Au(G,z)};return z.addEventListener("cancel",V),z.addEventListener("close",P),z.addEventListener("keydown",O),()=>{z.removeEventListener("cancel",V),z.removeEventListener("close",P),z.removeEventListener("keydown",O);let G=z.contains(document.activeElement);z.open&&z.close(),$&&zu();let w=document.activeElement;H?.isConnected&&(G||!w||w===document.body)&&H.focus({preventScroll:!0})}},[S]);let h=(0,Re.useRef)(!1),T=z=>{let H=h.current&&z.target===z.currentTarget;if(h.current=!1,!(!H||_)){if(c&&!p)return b.current();Oo()||q.current?.animate([{transform:"scale(1)"},{transform:"scale(1.012)"},{transform:"scale(1)"}],{duration:240,easing:"ease-out"})}};if(!S)return null;let L=o!=null?{"--ui-dlgc-w":typeof o=="number"?`${o}px`:o}:void 0;return(0,De.jsxs)("dialog",{...y,ref:B,className:["ui-dlgc",N].filter(Boolean).join(" "),style:g,role:u?"alertdialog":y.role,"aria-modal":s?!0:void 0,"aria-labelledby":I,"aria-describedby":ki(i)?M:y["aria-describedby"],"aria-busy":p||void 0,"data-contained":s||void 0,"data-leaving":_||void 0,onPointerDown:z=>h.current=z.target===z.currentTarget,onClick:T,children:[(0,De.jsx)("style",{href:"ui-dialog-clean",precedence:"default",children:Ru}),(0,De.jsxs)("div",{ref:q,className:"ui-dlgc__panel","data-size":n,"data-alert":u||void 0,tabIndex:-1,style:L,children:[(0,De.jsxs)("div",{className:"ui-dlgc__head",children:[(0,De.jsxs)("div",{className:"ui-dlgc__heading",children:[(0,De.jsx)("h2",{className:"ui-dlgc__title",id:I,children:a}),ki(i)&&(0,De.jsx)("p",{className:"ui-dlgc__desc",id:M,children:i})]}),d&&(0,De.jsx)("button",{type:"button",className:"ui-dlgc__close","aria-label":d.label,title:d.label,onClick:d.onClick,children:(0,De.jsx)("svg",{viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",focusable:"false",children:(0,De.jsx)("path",{d:"M18 6L6.00081 17.9992M17.9992 18L6 6.00085",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round"})})})]}),ki(k)&&(0,De.jsx)("div",{className:"ui-dlgc__body",children:k}),ki(f)&&(0,De.jsx)("div",{className:"ui-dlgc__foot",children:f})]})]})}function Wo(e,t,a){let[i,n]=(0,Re.useState)(t??!1),o=(0,Re.useRef)(null),r=e!==void 0,s=r?e:i;return[s,l=>{l!==s&&(r||n(l),a?.(l))},o]}function $o(e,t,a,i){return e&&!(0,Re.isValidElement)(e)&&(e=Re.Children.toArray(e)[0]),(0,Re.isValidElement)(e)?(0,Re.cloneElement)(e,{"aria-haspopup":"dialog","aria-expanded":t,onClick:n=>{e.props.onClick?.(n),!n.defaultPrevented&&(i.current=n.currentTarget,a(!0))}}):null}var ki=e=>e!=null&&typeof e!="boolean"&&e!=="",Oo=()=>typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,Su="input, textarea, select, button, [href], [tabindex], [contenteditable='true']",jo=e=>e?[...e.querySelectorAll(Su)].filter(t=>t.tabIndex>=0&&!t.disabled&&t.getClientRects().length>0):[],pn=e=>jo(e)[0]??null;function Au(e,t){let a=jo(t);if(!a.length)return e.preventDefault();let i=a[0],n=a[a.length-1],o=document.activeElement,r=!o||!a.includes(o);e.shiftKey&&(o===i||r)?(e.preventDefault(),n.focus()):!e.shiftKey&&(o===n||r)&&(e.preventDefault(),i.focus())}var mn=0,ai=null;function Lu(){if(mn++>0)return;let e=document.documentElement,t=window.innerWidth-e.clientWidth;ai={overflow:e.style.overflow,gutter:e.style.scrollbarGutter},e.style.overflow="hidden",t>0&&(e.style.scrollbarGutter="stable")}function zu(){if(--mn>0||!ai)return;mn=0;let e=document.documentElement;e.style.overflow=ai.overflow,e.style.scrollbarGutter=ai.gutter,ai=null}var Ru=`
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
.ui-dlgc[data-leaving] { pointer-events: none; animation: ui-dlgc-scrim-out ${fn}ms ease both; }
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
  .ui-dlgc[data-leaving] .ui-dlgc__panel { animation: ui-dlgc-sheet-out ${fn}ms cubic-bezier(0.4, 0, 1, 1) both; }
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
`;var Ce=j(ce(),1),we=j(Q(),1);function Pu({trigger:e,items:t,align:a="start",side:i="bottom",title:n,header:o,open:r,defaultOpen:s=!1,onOpenChange:c,menuClassName:l,width:u,empty:p=E("aui.nothingHere"),className:d,"aria-label":f}){let k=(0,Ce.useId)(),N=`${k}-trigger`,g=`${k}-menu`,y=`${k}-title`,[R,I]=(0,Ce.useState)(s),M=r??R,B=(0,Ce.useRef)(null),q=(0,Ce.useRef)(null),b=(0,Ce.useRef)("first"),C=(0,Ce.useRef)(!M);M||(C.current=!0);let x=(0,Ce.useRef)(N),S=Array.isArray(t)?t.filter(Boolean):[],D=L=>{L!==M&&(r===void 0&&I(L),c?.(L))},_=()=>Du(B.current,q.current),m=L=>{L==="now"&&_()?.focus({preventScroll:!0}),D(!1),L===!0&&Bu(_())},v=L=>{b.current=L?.detail?"menu":"first",D(!M)};(0,Ce.useEffect)(()=>{let L=_();L&&(L.id||(L.id=N),L.hasAttribute("aria-haspopup")||L.setAttribute("aria-haspopup","menu"),x.current=L.id)},[]),(0,Ce.useLayoutEffect)(()=>{let L=q.current;if(!M||!L)return;Uo(L);let z=()=>B.current&&Go(L,B.current.getBoundingClientRect(),i,a,10);z(),window.addEventListener("resize",z),window.addEventListener("scroll",z,!0);let H=typeof ResizeObserver>"u"?null:new ResizeObserver(z);return H?.observe(L),()=>{window.removeEventListener("resize",z),window.removeEventListener("scroll",z,!0),H?.disconnect(),Ko(L)}},[M,i,a]),(0,Ce.useEffect)(()=>{if(!M)return;let L=q.current?.querySelector(":scope > .ui-dmc__list"),z=b.current;if(!L||!C.current)return;if(z==="menu")return L.focus({preventScroll:!0});let H=ii(L),$=H.find(V=>V.getAttribute("aria-checked")==="true");Oa((z==="last"?H[H.length-1]:$??H[0])??L)},[M]),(0,Ce.useEffect)(()=>{if(!M)return;let L=z=>{B.current?.contains(z.target)||m(!1)};return document.addEventListener("pointerdown",L,!0),()=>document.removeEventListener("pointerdown",L,!0)});let F=L=>{M||L.key!=="ArrowDown"&&L.key!=="ArrowUp"||q.current?.contains(L.target)||(L.preventDefault(),b.current=L.key==="ArrowUp"?"last":"first",D(!0))},h=L=>{let z=L.relatedTarget;M&&z&&!B.current?.contains(z)&&m(!1)},T={id:N,"aria-haspopup":"menu","aria-expanded":M,"aria-controls":M?g:void 0,onClick:v};return(0,we.jsxs)("span",{ref:B,className:["ui-dmc",d].filter(Boolean).join(" "),onKeyDown:F,onBlur:h,children:[(0,we.jsx)("style",{href:"ui-dropdown-menu-clean",precedence:"default",children:Wu}),e({open:M,toggle:v,triggerProps:T}),M&&(0,we.jsxs)("div",{ref:q,className:["ui-dmc__panel",l].filter(Boolean).join(" "),popover:"manual","data-side":i,"data-align":a,style:u!=null?{width:u,maxWidth:"calc(100vw - 16px)"}:void 0,children:[o,n&&(0,we.jsx)("span",{className:"ui-dmc__title",id:y,children:n}),(0,we.jsx)(Vo,{id:g,items:S,empty:p,labelledBy:n?y:f?void 0:x.current,label:n?void 0:f,onPick:()=>m(!0),onClose:m})]})]})}function Vo({id:e,items:t,empty:a,labelledBy:i,label:n,onPick:o,onClose:r,onBack:s}){let c=(0,Ce.useId)(),l=(0,Ce.useRef)(null),[u,p]=(0,Ce.useState)(null),[d,f]=(0,Ce.useState)(null),k=(0,Ce.useRef)(0),N=(0,Ce.useRef)(null),g=(0,Ce.useRef)({text:"",at:0});(0,Ce.useEffect)(()=>()=>window.clearTimeout(k.current),[]);let y=()=>{window.clearTimeout(k.current),N.current=null},R=(_,m,v)=>{window.clearTimeout(k.current),N.current=v,k.current=window.setTimeout(()=>{N.current=null,_()},m)},I=_=>l.current?.querySelector(`:scope > [data-index="${_}"]`)??null,M=(_,m)=>{y(),f(v=>v?.index===_?m?{index:_,focus:m}:v:{index:_,focus:m}),m&&d?.index===_&&Oa(ii(document.getElementById(`${c}-sub`)?.querySelector(".ui-dmc__list")??null)[0])},B=()=>{let _=d?.index;f(null),_!=null&&Oa(I(_))},q=(_,m)=>{let v=t[_];if(!(!v||v.disabled)){if(v.submenu){!m&&d?.index===_&&!d.focus?f(null):M(_,m);return}v.onSelect?.(),v.keepOpen||o()}},b=_=>{let m=Date.now();g.current.text=m-g.current.at>700?_:g.current.text+_,g.current.at=m;let v=g.current.text.toLowerCase(),F=ii(l.current),h=F.indexOf(document.activeElement),T=v.length===1?h+1:Math.max(h,0);for(let L=0;L<F.length;L++){let z=F[(T+L)%F.length];if((t[Number(z.dataset.index)]?.label??"").toLowerCase().startsWith(v))return Oa(z)}},C=_=>{let m=ii(l.current),v=m.indexOf(document.activeElement),F=v>=0?Number(m[v].dataset.index):-1,h=F>=0?t[F]:void 0,T=()=>{_.preventDefault(),_.stopPropagation()},L=z=>{T(),d&&f(null),m.length&&Oa(m[(z+m.length)%m.length])};switch(_.key){case"ArrowDown":return L(v+1);case"ArrowUp":return L(v<0?-1:v-1);case"Home":case"PageUp":return L(0);case"End":case"PageDown":return L(-1);case"ArrowRight":h?.submenu&&(T(),M(F,!0));return;case"ArrowLeft":s&&(T(),s());return;case"Escape":return T(),s?s():r("now");case"Enter":case" ":return T(),_.key===" "&&Date.now()-g.current.at<700?b(" "):q(F,!0);case"Tab":return r("now");default:_.key.length===1&&!_.metaKey&&!_.ctrlKey&&!_.altKey&&(T(),b(_.key))}},x=_=>{let m=_.target;if(m===l.current||m.parentElement!==l.current)return p(null);p({top:m.offsetTop,height:m.offsetHeight,danger:m.hasAttribute("data-danger")})},S=_=>{let m=_.relatedTarget;(!m||m.parentElement!==l.current)&&p(null)},D=d?t[d.index]?.submenu:void 0;return(0,we.jsxs)(we.Fragment,{children:[(0,we.jsxs)("div",{ref:l,id:e,className:"ui-dmc__list",role:"menu","aria-orientation":"vertical","aria-labelledby":i,"aria-label":n,tabIndex:-1,onKeyDown:C,onFocus:x,onBlur:S,onPointerLeave:()=>{y(),l.current?.contains(document.activeElement)&&document.activeElement!==l.current&&l.current?.focus({preventScroll:!0})},children:[u&&(0,we.jsx)("span",{className:"ui-dmc__glow","aria-hidden":"true","data-danger":u.danger||void 0,style:{transform:`translateY(${u.top}px)`,height:u.height}}),t.length===0&&(0,we.jsx)("span",{className:"ui-dmc__empty",children:a}),t.map((_,m)=>{let v=_.checked!==void 0&&!_.submenu,F=v?_.type==="checkbox"?"menuitemcheckbox":"menuitemradio":"menuitem",h=d?.index===m;return(0,we.jsxs)(Ce.Fragment,{children:[_.divider&&m>0&&(0,we.jsx)("span",{className:"ui-dmc__sep",role:"separator"}),(0,we.jsxs)("div",{className:"ui-dmc__item",role:F,tabIndex:-1,"data-index":m,"aria-checked":v?!!_.checked:void 0,"aria-disabled":_.disabled||void 0,"aria-haspopup":_.submenu?"menu":void 0,"aria-expanded":_.submenu?h:void 0,"aria-controls":_.submenu&&h?`${c}-sub-list`:void 0,"data-danger":_.danger||void 0,"data-rich":_.description?"":void 0,"data-open":h||void 0,onPointerDown:T=>T.preventDefault(),onPointerMove:T=>{let L=T.currentTarget;if(_.disabled){document.activeElement!==l.current&&l.current?.focus({preventScroll:!0});return}document.activeElement!==L&&L.focus({preventScroll:!0}),_.submenu?h?y():N.current!==m&&R(()=>M(m,!1),90,m):d?N.current!==-1&&R(()=>f(null),220,-1):y()},onClick:T=>q(m,T.detail===0),children:[(_.logo||_.icon)&&(0,we.jsx)("span",{className:"ui-dmc__icon","data-logo":_.logo?"":void 0,"aria-hidden":"true",children:_.logo??(0,we.jsx)(Fu,{icon:_.icon})}),(0,we.jsxs)("span",{className:"ui-dmc__label",children:[(0,we.jsx)("span",{className:"ui-dmc__text",title:_.label,children:_.label}),_.description&&(0,we.jsx)("span",{className:"ui-dmc__desc",title:_.description,children:_.description})]}),_.shortcut&&(0,we.jsx)("kbd",{className:"ui-dmc__kbd",children:_.shortcut}),_.submenu&&(0,we.jsx)("span",{className:"ui-dmc__more","aria-hidden":"true",children:(0,we.jsx)(Ou,{})}),v&&(0,we.jsx)("span",{className:"ui-dmc__check","aria-hidden":"true",children:_.checked&&(0,we.jsx)(qu,{})})]})]},`${m}-${_.label}`)})]}),d&&D&&(0,we.jsx)(Iu,{id:`${c}-sub`,listId:`${c}-sub-list`,row:()=>I(d.index),items:D,focus:d.focus,label:t[d.index]?.label,onEnter:()=>y(),onBack:B,onPick:o,onClose:r})]})}function Iu({id:e,listId:t,row:a,items:i,focus:n,label:o,onEnter:r,onBack:s,onPick:c,onClose:l}){let u=(0,Ce.useRef)(null);return(0,Ce.useLayoutEffect)(()=>{let p=u.current;if(!p)return;Uo(p);let d=()=>{let f=a()?.getBoundingClientRect();f&&Go(p,new DOMRect(f.left-4,f.top-4,f.width+8,f.height+8),"right","start",4)};return d(),window.addEventListener("resize",d),window.addEventListener("scroll",d,!0),()=>{window.removeEventListener("resize",d),window.removeEventListener("scroll",d,!0),Ko(p)}},[]),(0,Ce.useEffect)(()=>{n&&Oa(ii(u.current?.querySelector(".ui-dmc__list")??null)[0])},[n]),(0,we.jsx)("div",{ref:u,id:e,className:"ui-dmc__panel","data-sub":"",popover:"manual",onPointerEnter:r,children:(0,we.jsx)(Vo,{id:t,items:i,label:o,onPick:c,onClose:l,onBack:s})})}var ii=e=>e?[...e.querySelectorAll(':scope > [role^="menuitem"]:not([aria-disabled="true"])')]:[];function Oa(e){e&&(e.focus({preventScroll:!0}),e.scrollIntoView?.({block:"nearest"}))}function Du(e,t){if(!e)return null;let a=e.querySelectorAll("button, [href], input, [tabindex]");for(let i of a)if(!t?.contains(i))return i;return null}var Bu=e=>window.setTimeout(()=>{let t=document.activeElement;e?.isConnected&&(!t||t===document.body)&&e.focus({preventScroll:!0})});function Uo(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function Ko(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function Go(e,t,a,i,n){e.style.setProperty("--ui-dmc-trigger-w",`${Math.round(t.width)}px`);let r=document.documentElement.clientWidth||window.innerWidth,s=window.innerHeight;e.style.maxHeight="";let c=e.offsetWidth,l=e.offsetHeight,u={bottom:s-t.bottom-n-8,top:t.top-n-8,right:r-t.right-n-8,left:t.left-n-8},p={top:"bottom",bottom:"top",left:"right",right:"left"},d=a,f=i,k,N,g=d==="top"||d==="bottom";if(u[d]<(g?l:c)&&u[p[d]]>u[d]&&(d=p[d]),!g&&u[d]<c)d="bottom",k=t.bottom-2,N=Math.min(Math.max(8,t.left+16),r-8-c),e.style.maxHeight=`${Math.max(120,s-k-8)}px`;else if(d==="top"||d==="bottom"){let y=Math.min(l,Math.max(120,u[d]));k=d==="bottom"?t.bottom+n:t.top-n-y,N=f==="start"?t.left:t.right-c,f==="start"&&N+c>r-8&&t.right-c>=8?(f="end",N=t.right-c):f==="end"&&N<8&&t.left+c<=r-8&&(f="start",N=t.left),N=Math.min(Math.max(8,N),r-8-c),l>y&&(e.style.maxHeight=`${y}px`)}else N=d==="right"?t.right+n:t.left-n-c,k=f==="start"?t.top:t.bottom-l,k+l>s-8&&(k=Math.max(8,s-8-l)),k<8&&(k=8),l>s-16&&(e.style.maxHeight=`${s-16}px`);e.style.top=`${Math.round(k)}px`,e.style.left=`${Math.round(N)}px`,e.dataset.side=d,e.dataset.align=f}var Hu=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function Fu({icon:e}){return Hu(e)?(0,we.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],n)=>(0,Ce.createElement)(t,{...i,key:String(a??n)}))}):(0,we.jsx)(we.Fragment,{children:e})}function Ou(){return(0,we.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,we.jsx)("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function qu(){return(0,we.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,we.jsx)("path",{className:"ui-dmc__tick",d:"M5 14 8.5 17.5 19 6.5",pathLength:1})})}var Wu=`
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
`;var Yo=j(ce(),1),_t=j(Q(),1);function Xo({title:e,text:t,action:a,icon:i=Uu,bare:n,tall:o,className:r,...s}){return(0,_t.jsxs)(_t.Fragment,{children:[(0,_t.jsx)("style",{href:"ui-empty-state-clean",precedence:"default",children:Ku}),(0,_t.jsxs)("div",{className:["ui-estc",r].filter(Boolean).join(" "),"data-bare":n||void 0,"data-tall":o||void 0,...s,children:[i!=null&&i!==!1&&(0,_t.jsx)("span",{className:"ui-estc__icon","aria-hidden":"true",children:(0,_t.jsx)(ju,{icon:i})}),(0,_t.jsx)("p",{className:"ui-estc__title",children:e}),t!=null&&t!==!1&&(0,_t.jsx)("p",{className:"ui-estc__text",children:t}),a!=null&&a!==!1&&(0,_t.jsx)("div",{className:"ui-estc__action",children:a})]})]})}var $u=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function ju({icon:e}){return $u(e)?(0,_t.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],n)=>(0,Yo.createElement)(t,{...i,key:String(a??n),..."strokeWidth"in i?{strokeWidth:Vu}:null}))}):(0,_t.jsx)(_t.Fragment,{children:e})}var Vu=1.9,gn={stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.5"},Uu=[["path",{d:"M8 17H16",...gn}],["path",{d:"M8 13H12",...gn}],["path",{d:"M13 2.5V3C13 5.82843 13 7.24264 13.8787 8.12132C14.7574 9 16.1716 9 19 9H19.5M20 10.6569V14C20 17.7712 20 19.6569 18.8284 20.8284C17.6569 22 15.7712 22 12 22C8.22876 22 6.34315 22 5.17157 20.8284C4 19.6569 4 17.7712 4 14V9.45584C4 6.21082 4 4.58831 4.88607 3.48933C5.06508 3.26731 5.26731 3.06508 5.48933 2.88607C6.58831 2 8.21082 2 11.4558 2C12.1614 2 12.5141 2 12.8372 2.11401C12.9044 2.13772 12.9702 2.165 13.0345 2.19575C13.3436 2.34355 13.593 2.593 14.0919 3.09188L18.8284 7.82843C19.4065 8.40649 19.6955 8.69552 19.8478 9.06306C20 9.4306 20 9.83935 20 10.6569Z",...gn}]],Ku=`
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
`;var oa=j(ce(),1),Qt=j(Q(),1);function Zo({label:e,hint:t,error:a,required:i=!1,optional:n=!1,counter:o,disabled:r=!1,htmlFor:s,className:c,children:l,...u}){let p=(0,oa.useId)();if(typeof l!="function"&&!(0,oa.isValidElement)(l)){let C=oa.Children.toArray(l);C.length===1&&(0,oa.isValidElement)(C[0])&&(l=C[0])}let d=typeof l=="function"?null:(0,oa.isValidElement)(l)?l:null,f=d?.props??{},k=typeof f.id=="string"&&f.id||s||`${p}-control`,N=`${p}-label`,g=`${p}-message`,y=`${p}-count`,R=!!a,I=ni(a)?a:ni(t)?t:null,M=ni(o),B=[typeof f["aria-describedby"]=="string"?f["aria-describedby"]:null,I?g:null,M?y:null].filter(Boolean).join(" ")||void 0,q={id:k,"aria-describedby":B,"aria-invalid":R||void 0,"aria-required":i||void 0,labelId:N,disabled:r||void 0},b=null;if(typeof l=="function")b=l(q);else if(d){let C=typeof d.type=="string"?d.type:null,x=C!==null&&Gu.includes(C),S=f["aria-label"]!=null||f["aria-labelledby"]!=null;b=(0,oa.cloneElement)(d,{id:k,"aria-describedby":B,"aria-invalid":R||f["aria-invalid"]||void 0,"aria-required":i||f["aria-required"]||void 0,...x&&i?{required:!0}:null,...C!==null&&!x&&!S&&e!=null?{"aria-labelledby":N}:null,...r?{disabled:!0}:null})}return(0,Qt.jsxs)("div",{...u,className:["ui-fldc",c].filter(Boolean).join(" "),"data-invalid":R||void 0,"data-disabled":r||void 0,children:[(0,Qt.jsx)("style",{href:"ui-form-field-clean",precedence:"default",children:Yu}),e!=null&&(0,Qt.jsxs)("div",{className:"ui-fldc__head",children:[(0,Qt.jsxs)("label",{className:"ui-fldc__label",id:N,htmlFor:k,children:[e,i&&(0,Qt.jsx)("span",{className:"ui-fldc__required","aria-hidden":"true",children:"*"})]}),n&&!i&&(0,Qt.jsx)("span",{className:"ui-fldc__optional",children:E("aui.optional")})]}),b,(I||M)&&(0,Qt.jsxs)("div",{className:"ui-fldc__foot",children:[(0,Qt.jsx)("p",{className:"ui-fldc__message",id:g,dir:"auto","aria-live":ni(a)?"polite":void 0,children:I},ni(a)?"error":"hint"),M&&(0,Qt.jsx)("span",{className:"ui-fldc__count",id:y,children:o})]})]})}var Gu=["input","select","textarea"],ni=e=>e!=null&&typeof e!="boolean"&&e!=="",Yu=`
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
`;var Qo=j(ce(),1),qt=j(Q(),1);function Wt({icon:e,label:t,variant:a="ghost",size:i="md",pressed:n,title:o,className:r,type:s="button",...c}){let l=Xu.includes(a)?a:"ghost",u=i==="sm"?"sm":"md";return(0,qt.jsxs)(qt.Fragment,{children:[(0,qt.jsx)("style",{href:"ui-icon-button-clean",precedence:"default",children:el}),(0,qt.jsx)("button",{type:s,className:["ui-icbc",r].filter(Boolean).join(" "),"data-variant":l,"data-size":u,"aria-label":t,title:o??t,"aria-pressed":n,...c,children:(0,qt.jsx)("span",{className:"ui-icbc__icon","aria-hidden":"true",children:(0,qt.jsx)(Qu,{icon:e})})})]})}var Xu=["ghost","secondary","primary"],Zu=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function Qu({icon:e}){return Zu(e)?(0,qt.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],n)=>(0,Qo.createElement)(t,{...i,key:String(a??n),..."strokeWidth"in i?{strokeWidth:Ju}:null}))}):(0,qt.jsx)(qt.Fragment,{children:e})}var Ju=1.9,el=`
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
`;var Jo=j(ce(),1),$t=j(Q(),1);function tl({keys:e,size:t="sm",platform:a,className:i,children:n,...o}){let r=cl(),s=a==="mac"||a==="other"?a:r,l=(e==null?[]:(typeof e=="string"?[e]:[...e]).filter(u=>typeof u=="string"&&u.trim()!=="")).map(u=>ol(u,s));return!l.length&&(n==null||n===!1||n==="")?null:(0,$t.jsxs)($t.Fragment,{children:[(0,$t.jsx)("style",{href:"ui-kbd-clean",precedence:"default",children:ul}),(0,$t.jsx)("kbd",{className:["ui-kbdc",i].filter(Boolean).join(" "),"data-size":t==="md"?"md":"sm","data-os":s,...o,children:l.length?(0,$t.jsxs)($t.Fragment,{children:[(0,$t.jsx)("span",{className:"ui-kbdc__keys","aria-hidden":"true",children:l.map((u,p)=>(0,$t.jsx)("span",{className:"ui-kbdc__key","data-glyph":u.glyph?"":void 0,children:u.label},p))}),(0,$t.jsx)("span",{className:"ui-kbdc__sr",children:l.map(u=>u.spoken).join(" ")})]}):n})]})}var al={mod:{mac:"\u2318",other:"Ctrl",spoken:["Command","Control"],glyph:!0},cmd:{mac:"\u2318",other:"\u2318",spoken:["Command","Command"],glyph:!0},ctrl:{mac:"\u2303",other:"Ctrl",spoken:["Control","Control"],glyph:!0},alt:{mac:"\u2325",other:"Alt",spoken:["Option","Alt"],glyph:!0},shift:{mac:"\u21E7",other:"Shift",spoken:["Shift","Shift"],glyph:!0},enter:{mac:"\u21B5",other:"Enter",spoken:["Return","Enter"],glyph:!0},esc:{mac:"Esc",other:"Esc",spoken:["Escape","Escape"]},tab:{mac:"Tab",other:"Tab",spoken:["Tab","Tab"]},space:{mac:"Space",other:"Space",spoken:["Space","Space"]},backspace:{mac:"\u232B",other:"Backspace",spoken:["Delete","Backspace"],glyph:!0},delete:{mac:"\u2326",other:"Del",spoken:["Forward delete","Delete"],glyph:!0},up:{mac:"\u2191",other:"\u2191",spoken:["Up arrow","Up arrow"],glyph:!0},down:{mac:"\u2193",other:"\u2193",spoken:["Down arrow","Down arrow"],glyph:!0},left:{mac:"\u2190",other:"\u2190",spoken:["Left arrow","Left arrow"],glyph:!0},right:{mac:"\u2192",other:"\u2192",spoken:["Right arrow","Right arrow"],glyph:!0},pageup:{mac:"PgUp",other:"PgUp",spoken:["Page up","Page up"]},pagedown:{mac:"PgDn",other:"PgDn",spoken:["Page down","Page down"]},home:{mac:"Home",other:"Home",spoken:["Home","Home"]},end:{mac:"End",other:"End",spoken:["End","End"]}},il={command:"cmd",meta:"cmd","\u2318":"cmd",control:"ctrl",option:"alt",opt:"alt",return:"enter",escape:"esc",del:"delete",arrowup:"up",arrowdown:"down",arrowleft:"left",arrowright:"right",pgup:"pageup",pgdn:"pagedown"},nl={".":"Period",",":"Comma","/":"Slash","\\":"Backslash","?":"Question mark","[":"Left bracket","]":"Right bracket","-":"Minus","+":"Plus","=":"Equals",";":"Semicolon","'":"Quote","`":"Backtick"},ol=(e,t)=>{let a=e.trim(),i=il[a.toLowerCase()]??a.toLowerCase(),n=al[i];if(n){let r=t==="mac",s=cn(r?n.mac:n.other);return{label:s,spoken:cn(n.spoken[r?0:1]),glyph:!!n.glyph&&s.length===1}}let o=a.length===1?a.toUpperCase():a;return{label:o,spoken:nl[a]??o,glyph:!1}},rl=()=>()=>{},sl=()=>{if(typeof navigator>"u")return!1;let e=navigator;return/mac|iphone|ipad|ipod/i.test(e.userAgentData?.platform||e.platform||e.userAgent||"")},cl=()=>(0,Jo.useSyncExternalStore)(rl,sl,()=>!1)?"mac":"other",ul=`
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
`;var ra=j(ce(),1),he=j(Q(),1),er=12;function ll({notices:e,onDismiss:t,className:a}){let[i,n]=(0,ra.useState)(e),[o,r]=(0,ra.useState)(new Set),s=(0,ra.useRef)(new Set),[c,l]=(0,ra.useState)(e);e!==c&&(l(e),n(e.filter(y=>!s.current.has(y.id))));let[u,p]=(0,ra.useState)({}),d=(0,ra.useRef)(new Map),f=i.filter(y=>!o.has(y.id)),k=Math.min(f.length-1,2);(0,ra.useLayoutEffect)(()=>{let y=()=>{let I={};d.current.forEach((M,B)=>I[B]=M.scrollHeight+M.offsetHeight-M.clientHeight),p(I)};y();let R=new ResizeObserver(y);return d.current.forEach(I=>R.observe(I)),()=>R.disconnect()},[i]);let N=y=>{r(R=>new Set(R).add(y.id)),t?.(y),window.setTimeout(()=>{s.current.add(y.id),n(R=>R.filter(I=>I.id!==y.id)),r(R=>{let I=new Set(R);return I.delete(y.id),I})},320)},g=f[0]?u[f[0].id]??0:0;return(0,he.jsxs)(he.Fragment,{children:[(0,he.jsx)("style",{href:"ui-notification-stack-clean",precedence:"default",children:ml}),(0,he.jsx)("section",{className:["ui-nsc",a].filter(Boolean).join(" "),"aria-label":E("aui.notifications"),style:{height:f.length?g+k*er:0},children:i.map(y=>{let R=f.findIndex(C=>C.id===y.id),I=R===-1,M=Math.max(0,R);if(!I&&M>3)return null;let B=!I&&M>0,q=I||M===0?0:g-Math.min(u[y.id]??g,g)+Math.min(M,2)*er,b=I?1:1-Math.min(M,2)*.05;return(0,he.jsxs)("article",{ref:C=>{C?d.current.set(y.id,C):d.current.delete(y.id)},className:"ui-nsc__card","data-depth":I?void 0:M,"data-leaving":I||void 0,"aria-labelledby":`${y.id}-title`,"aria-hidden":B||void 0,inert:B||I,style:{zIndex:I?10:10-M,transform:I?void 0:`translateY(${q}px) scale(${b})`,opacity:M>2?0:void 0,maxHeight:B&&g?g:void 0},children:[(0,he.jsx)(dl,{kind:y.pattern??"orbit"}),(0,he.jsxs)("div",{className:"ui-nsc__body",children:[(0,he.jsxs)("div",{className:"ui-nsc__top",children:[y.badge?(0,he.jsx)("span",{className:"ui-nsc__badge",dir:"auto",title:y.badge,children:y.badge}):(0,he.jsx)("span",{}),(0,he.jsx)("button",{type:"button",className:"ui-nsc__close","aria-label":E("aui.dismiss",{title:y.title}),onClick:C=>{C.stopPropagation(),N(y)},children:(0,he.jsx)(pl,{})})]}),(0,he.jsx)("h3",{id:`${y.id}-title`,className:"ui-nsc__title",dir:"auto",children:y.title}),(0,he.jsx)("p",{className:"ui-nsc__text",dir:"auto",children:y.text}),y.action&&(y.action.href?(0,he.jsxs)("a",{className:"ui-nsc__btn",dir:"auto",href:y.action.href,onClick:y.action.onClick,...y.action.external?{target:"_blank",rel:"noreferrer"}:{},children:[y.action.label,y.action.external&&(0,he.jsx)(fl,{})]}):(0,he.jsx)("button",{type:"button",className:"ui-nsc__btn",dir:"auto",onClick:y.action.onClick,children:y.action.label}))]})]},y.id)})})]})}function dl({kind:e}){return(0,he.jsxs)("svg",{className:"ui-nsc__pattern",viewBox:"0 0 220 160",fill:"none","aria-hidden":"true",children:[e==="orbit"&&(0,he.jsxs)(he.Fragment,{children:[(0,he.jsx)("circle",{cx:"190",cy:"10",r:"46"}),(0,he.jsx)("circle",{cx:"190",cy:"10",r:"86"}),(0,he.jsx)("circle",{cx:"190",cy:"10",r:"128"}),(0,he.jsx)("path",{d:"M60 160 220 0M0 58h220M150 0v160"}),(0,he.jsx)("circle",{cx:"150",cy:"58",r:"3.5",className:"ui-nsc__dot"})]}),e==="grid"&&(0,he.jsxs)(he.Fragment,{children:[[30,60,90,120,150,180,210].map(t=>(0,he.jsx)("path",{d:`M${t} 0v160`},`x${t}`)),[20,50,80,110,140].map(t=>(0,he.jsx)("path",{d:`M0 ${t}h220`},`y${t}`)),(0,he.jsx)("rect",{x:"150",y:"50",width:"30",height:"30",className:"ui-nsc__fill"}),(0,he.jsx)("circle",{cx:"180",cy:"50",r:"3.5",className:"ui-nsc__dot"})]}),e==="rays"&&(0,he.jsxs)(he.Fragment,{children:[[0,1,2,3,4,5,6,7].map(t=>(0,he.jsx)("path",{d:`M210 6 L${210-Math.cos(t*Math.PI/16)*230} ${6+Math.sin(t*Math.PI/16)*230}`},t)),(0,he.jsx)("path",{d:"M120 6a90 90 0 0 0 90 90"}),(0,he.jsx)("circle",{cx:"146",cy:"70",r:"3.5",className:"ui-nsc__dot"})]})]})}var pl=()=>(0,he.jsx)("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round","aria-hidden":"true",children:(0,he.jsx)("path",{d:"m4 4 8 8M12 4l-8 8"})}),fl=()=>(0,he.jsx)("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,he.jsx)("path",{d:"M5 11 11 5M6 5h5v5"})}),ml=`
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
`;var wt=j(ce(),1),Xe=j(Q(),1);function tr({value:e,defaultValue:t=null,onValueChange:a,min:i,max:n,step:o=1,largeStep:r,unit:s,prefix:c,locale:l,formatOptions:u,label:p,hint:d,error:f,optional:k=!1,size:N="md",className:g,inputClassName:y,id:R,name:I,form:M,disabled:B,readOnly:q,placeholder:b,onKeyDown:C,onBlur:x,ref:S,"aria-describedby":D,..._}){let m=(0,wt.useId)(),v=R??`${m}-input`,F=`${m}-message`,h=(0,wt.useRef)(null),[T,L]=(0,wt.useState)(t),z=e!==void 0,H=z?e:T,$=H!=null&&Number.isFinite(H)?H:null,[V,P]=(0,wt.useState)(null),O=o>0&&Number.isFinite(o)?o:1,G=r&&r>0?r:O*10,w=i??-1/0,W=n??1/0,J=(0,wt.useMemo)(()=>{try{return new Intl.NumberFormat(l,u)}catch{return new Intl.NumberFormat(We(),u)}},[l,u]),Z=u?.style==="percent",ee=(0,wt.useMemo)(()=>bl(J),[J]),K=V??($===null?"":J.format($)),le=!!f||_["aria-invalid"]===!0||_["aria-invalid"]==="true",He=Mi(f)?f:Mi(d)?d:null,Ue=hl.includes(N)?N:"md",ae=p==null&&!_["aria-label"]&&!_["aria-labelledby"]&&typeof b=="string"?b:void 0,ie=U=>Math.min(W,Math.max(w,U)),se=U=>{z||L(U),U!==$&&a?.(U)},Fe=U=>{let te=U.replace(/[\s  ]/g,"");if(te==="")return null;ee.group&&(te=te.split(ee.group).join("")),ee.decimal!=="."&&(te=te.split(ee.decimal).join("."));let re=/^[-−]|[-−]$|^\(.*\)$/.test(te);if(te=te.replace(/[^\d.]/g,""),te===""||te==="."||(te.match(/\./g)?.length??0)>1)return NaN;let fe=Number(te)*(re?-1:1);return Z?fe/100:fe},ct=()=>{if(V===null)return;let U=Fe(V);if(P(null),U===null)return se(null);Number.isFinite(U)&&se(ie(bn(U,O)))},Ee=(U,te=O)=>{if(B||q)return;let re=V!==null?Fe(V):$,fe=re!==null&&Number.isFinite(re)?re:null,Ae=Number.isFinite(w)?w:0,ot;if(fe===null)ot=ie(Number.isFinite(w)?w:0);else if(te!==O)ot=ie(bn(Ae+Math.round((fe+U*te-Ae)/O)*O,O));else{let na=(fe-Ae)/te,Ma=U>0?Math.floor(na+1e-9)+1:Math.ceil(na-1e-9)-1;ot=ie(bn(Ae+Ma*te,te))}if(P(null),ot===fe){V!==null&&se(ot);return}se(ot),vn(h.current,U)},Oe=$!==null&&$<=w,bt=$!==null&&$>=W,Et=(0,wt.useRef)(null),Ct=()=>{Et.current&&window.clearTimeout(Et.current.timer),Et.current=null},ka=(0,wt.useRef)(Ee);ka.current=Ee;let ia=U=>{Ct(),ka.current(U);let te=re=>{Et.current={dir:U,timer:window.setTimeout(()=>{ka.current(U),te(re>=400?120:Math.max(40,re*.9))},re)}};te(400)};(0,wt.useEffect)(()=>Ct,[]),(0,wt.useEffect)(()=>{Et.current&&(Et.current.dir>0&&bt||Et.current.dir<0&&Oe)&&Ct()},[bt,Oe]);let ne=typeof s=="string"?s:"",pe=$===null?void 0:`${typeof c=="string"?c:""}${J.format($)}${ne?` ${ne}`:""}`,ge=U=>{let te=B||q||(U>0?bt:Oe);return(0,Xe.jsx)("button",{type:"button",className:"ui-nmic__step",tabIndex:-1,"aria-label":U>0?E("aui.increase"):E("aui.decrease"),"aria-controls":v,"aria-disabled":te||void 0,disabled:B,onPointerDown:re=>{re.button===0&&(re.preventDefault(),te||ia(U))},onPointerUp:Ct,onPointerLeave:Ct,onPointerCancel:Ct,onContextMenu:re=>re.preventDefault(),onClick:re=>{re.detail===0&&!te&&Ee(U)},children:U>0?(0,Xe.jsx)(xl,{}):(0,Xe.jsx)(vl,{})})};return(0,Xe.jsxs)("div",{className:["ui-nmic",g].filter(Boolean).join(" "),"data-size":Ue,"data-invalid":le||void 0,"data-disabled":B||void 0,"data-readonly":q||void 0,children:[(0,Xe.jsx)("style",{href:"ui-number-input-clean",precedence:"default",children:yl}),p!=null&&(0,Xe.jsxs)("div",{className:"ui-nmic__head",children:[(0,Xe.jsx)("label",{className:"ui-nmic__label",htmlFor:v,children:p}),k&&(0,Xe.jsx)("span",{className:"ui-nmic__optional",children:E("aui.optional")})]}),(0,Xe.jsxs)("div",{className:"ui-nmic__box",onPointerDown:U=>{U.target===h.current||U.target.closest("button")||(U.preventDefault(),h.current?.focus())},children:[c!=null&&(0,Xe.jsx)("span",{className:"ui-nmic__affix","data-side":"start",children:c}),(0,Xe.jsx)("input",{..._,ref:U=>{h.current=U,typeof S=="function"?S(U):S&&(S.current=U)},id:v,className:["ui-nmic__input",y].filter(Boolean).join(" "),type:"text",inputMode:w<0?"text":!Number.isInteger(O)||ee.decimals||Z?"decimal":"numeric",role:"spinbutton",autoComplete:"off",autoCorrect:"off",spellCheck:!1,value:K,placeholder:b,disabled:B,readOnly:q,form:M,"aria-label":_["aria-label"]??ae,"aria-valuenow":$??void 0,"aria-valuemin":Number.isFinite(w)?w:void 0,"aria-valuemax":Number.isFinite(W)?W:void 0,"aria-valuetext":pe,"aria-invalid":le||void 0,"aria-describedby":[D,He?F:null].filter(Boolean).join(" ")||void 0,style:{width:`calc(${Math.max(2,(K||b||"").length)}ch + 2px)`,..._.style},onChange:U=>P(U.target.value.replace(gl,"")),onBlur:U=>{ct(),x?.(U)},onKeyDown:U=>{if(C?.(U),U.defaultPrevented||U.nativeEvent.isComposing)return;let te={ArrowUp:()=>Ee(1),ArrowDown:()=>Ee(-1),PageUp:()=>Ee(1,G),PageDown:()=>Ee(-1,G),Enter:()=>ct(),Escape:()=>P(null)};Number.isFinite(w)&&(te.Home=()=>(P(null),se(w),vn(h.current,-1))),Number.isFinite(W)&&(te.End=()=>(P(null),se(W),vn(h.current,1)));let re=te[U.key];!re||q||U.key==="Escape"&&V===null||(U.key!=="Enter"&&U.preventDefault(),re())}}),s!=null&&(0,Xe.jsx)("span",{className:"ui-nmic__affix","data-side":"end",children:s}),(0,Xe.jsxs)("span",{className:"ui-nmic__steps",children:[ge(-1),ge(1)]})]}),I&&(0,Xe.jsx)("input",{type:"hidden",name:I,form:M,value:$??"",disabled:B}),He&&(0,Xe.jsx)("p",{className:"ui-nmic__message",id:F,dir:"auto","aria-live":Mi(f)?"polite":void 0,children:He},Mi(f)?"error":"hint")]})}var hl=["sm","md","lg"],gl=/[^\d.,'’\s  \-−%]/g,Mi=e=>e!=null&&typeof e!="boolean"&&e!=="";function bl(e){let t=e.formatToParts(-12345.6789);return{group:t.find(a=>a.type==="group")?.value??"",decimal:t.find(a=>a.type==="decimal")?.value??".",decimals:(e.resolvedOptions().minimumFractionDigits??0)>0}}function bn(e,t){let a=Math.max(10,(String(t).split(".")[1]??"").length);return Number(e.toFixed(Math.min(a,15)))}function vn(e,t){!e||typeof e.animate!="function"||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||e.animate([{transform:`translateY(${t*5}px)`,opacity:.35,filter:"blur(1.5px)"},{transform:"none",opacity:1,filter:"none"}],{duration:220,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}function vl(){return(0,Xe.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:(0,Xe.jsx)("path",{d:"M20 12H4"})})}function xl(){return(0,Xe.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:(0,Xe.jsx)("path",{d:"M12 4v16M20 12H4"})})}var yl=`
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
`;var Me=j(ce(),1),Le=j(Q(),1),xn=e=>String(e).padStart(2,"0"),_l=e=>e>=86400?`${Math.floor(e/86400)}d ${Math.floor(e%86400/3600)}h`:e>=3600?`${Math.floor(e/3600)}:${xn(Math.floor(e%3600/60))}:${xn(e%60)}`:`${Math.floor(e/60)}:${xn(e%60)}`,wl=24,kl=e=>e.normalize("NFKC").replace(/[\u0660-\u0669]/g,t=>String(t.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,t=>String(t.charCodeAt(0)-1776)),Ml=()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,ar={check:"M5.5 12.5l4 4L18.5 8",alert:"M12 8v4.5M12 16h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z"};function Nl({length:e=6,separator:t=!1,numeric:a=!0,value:i,defaultValue:n="",onChange:o,onComplete:r,status:s="idle",errorMessage:c=E("aui.otp.error"),clearOnError:l=!0,successLabel:u=E("aui.otp.verified"),onResend:p,resendIn:d=30,align:f="start",disabled:k=!1,autoFocus:N=!1,label:g=E("aui.otp.label"),className:y}){let R=Number.isFinite(e)?Math.min(wl,Math.max(1,Math.floor(e))):6,I=Number.isFinite(d)&&d>0?Math.floor(d):0,M=U=>{let te="";for(let re of kl(String(U??""))){let fe=a?/[0-9]/.test(re)?re:"":/[a-z0-9]/i.test(re)?re.toUpperCase():"";fe&&te.length<R&&(te+=fe)}return te},[B,q]=(0,Me.useState)(()=>M(n)),b=M(i??B),[C,x]=(0,Me.useState)(Math.min(b.length,R-1)),[S,D]=(0,Me.useState)(!1),[_,m]=(0,Me.useState)(!1),[v,F]=(0,Me.useState)(!1),[h,T]=(0,Me.useState)(!1),[L,z]=(0,Me.useState)(I),[H,$]=(0,Me.useState)(""),V=(0,Me.useRef)(null),P=(0,Me.useRef)(null),O=(0,Me.useRef)(null),G=(0,Me.useRef)(null),w=(0,Me.useRef)(null),W=(0,Me.useRef)([]),J=(0,Me.useRef)([]),Z=(0,Me.useId)(),ee=(0,Me.useRef)(b),K=(0,Me.useRef)([]),le=(0,Me.useRef)([]),He=(0,Me.useRef)(0),Ue=(0,Me.useRef)(null);if(ee.current!==b){let U=ee.current,te=[...b].map((Ae,ot)=>Ae!==U[ot]),re=te.indexOf(!0),fe=te.filter(Boolean).length>1;te.forEach((Ae,ot)=>{Ae&&(K.current[ot]=++He.current,le.current[ot]=fe?(ot-re)*45:0)}),ee.current=b,Ue.current!==b&&x(Math.min(b.length,R-1)),Ue.current=null}let ae=Math.min(C,b.length,R-1),ie=t===!0?Math.floor(R/2):typeof t=="number"?t:0,se=s==="verifying"||s==="success",Fe=se||h||k,ct=s==="error"&&_,Ee=!se&&!k&&(S||b.length>0&&b.length<R),Oe=(U,te,re=!0)=>{Ue.current=U,i===void 0&&q(U),U!==b&&o?.(U),x(Math.max(0,Math.min(te,U.length,R-1))),re&&(_&&U.length&&m(!1),U.length===R&&U!==b&&r?.(U))},bt=U=>{if(Fe)return;let te=U.value,re=U.selectionStart??te.length,fe=M(te),Ae=M(te.slice(0,re)).length;if(fe===b){U.value=b,ia();return}Oe(fe,Ae)},Et=U=>{if(U.preventDefault(),Fe)return;let te=M(U.clipboardData.getData("text"));if(!te)return;if(te.length>=R)return Oe(te.slice(0,R),R-1);let re=(b.slice(0,ae)+te+b.slice(ae+te.length)).slice(0,R);Oe(re,ae+te.length)},Ct=U=>{let te=Math.min(b.length,R-1),re={ArrowLeft:ae-1,ArrowRight:ae+1,Home:0,End:te,ArrowUp:0,ArrowDown:te};U.key in re&&!U.shiftKey&&!U.metaKey&&(U.preventDefault(),x(Math.max(0,Math.min(re[U.key],te))))},ka=U=>{let te=W.current.findIndex(re=>re&&U<re.getBoundingClientRect().right+4);te<0&&(te=R-1),x(Math.min(te,b.length,R-1)),requestAnimationFrame(ia)},ia=()=>{let U=V.current;if(!U||document.activeElement!==U)return;let te=Math.min(C,b.length,R-1);te<b.length?U.setSelectionRange(te,te+1):U.setSelectionRange(te,te)};(0,Me.useLayoutEffect)(ia),(0,Me.useEffect)(()=>{N&&V.current?.focus({preventScroll:!0})},[N]),(0,Me.useLayoutEffect)(()=>{let U=O.current,te=W.current[ae];if(U&&te){let Ae=!U.dataset.ready;Ae&&(U.style.transition="none"),U.style.width=`${te.offsetWidth}px`,U.style.height=`${te.offsetHeight}px`,U.style.transform=`translate(${te.offsetLeft}px, ${te.offsetTop}px)`,Ae&&(U.dataset.ready="1",U.offsetWidth,U.style.transition="")}let re=G.current,fe=P.current;if(re&&fe&&w.current){let Ae=s==="success"?w.current.offsetWidth:fe.offsetWidth;re.style.width=`${Ae}px`;let ot=fe.parentElement?.parentElement,na=0;if(ot&&Ae>fe.offsetWidth){let Ma=ot.getBoundingClientRect(),Pa=fe.getBoundingClientRect(),Ia=Pa.left+Pa.width/2-Ae/2;na=Math.min(Math.max(Ia,Ma.left),Ma.right-Ae)-Ia}re.style.marginLeft=na?`${na}px`:""}}),(0,Me.useEffect)(()=>{let U=P.current;if(!U)return;let te=new ResizeObserver(()=>{let re=O.current,fe=W.current[ae];re&&fe&&(re.style.width=`${fe.offsetWidth}px`,re.style.height=`${fe.offsetHeight}px`,re.style.transform=`translate(${fe.offsetLeft}px, ${fe.offsetTop}px)`),G.current&&s!=="success"&&(G.current.style.width=`${U.offsetWidth}px`)});return te.observe(U),()=>te.disconnect()},[ae,s]);let ne=(0,Me.useRef)(s);(0,Me.useEffect)(()=>{let U=ne.current;if(ne.current=s,s!==U){if(s==="verifying"&&$(E("aui.otp.verifying")),s==="success"&&$(u),s!=="error"){m(!1);return}m(!0),$(typeof c=="string"?c:E("aui.otp.errorShort")),Ml()||P.current?.animate([{transform:"none"},{transform:"translateX(-6px)"},{transform:"translateX(5px)"},{transform:"translateX(-3px)"},{transform:"translateX(2px)"},{transform:"none"}],{duration:420,easing:"ease-out"}),l&&(T(!0),J.current.push(window.setTimeout(()=>F(!0),700),window.setTimeout(()=>{F(!1),T(!1),Oe("",0,!1)},980)))}},[s]),(0,Me.useEffect)(()=>()=>J.current.forEach(clearTimeout),[]),(0,Me.useEffect)(()=>{if(L<=0){p&&I>0&&$(E("aui.otp.canResend"));return}let U=window.setTimeout(()=>z(te=>te-1),1e3);return()=>clearTimeout(U)},[L]);let pe=()=>{p?.(),z(I),$(E("aui.otp.newCode"))},ge=[];for(let U=0;U<R;U++){ie>0&&ie<R&&U===ie&&ge.push((0,Le.jsx)("span",{className:"ui-otpc__sep"},"sep"));let te=b[U];ge.push((0,Le.jsx)("span",{ref:re=>{W.current[U]=re},className:"ui-otpc__box","data-filled":te?"":void 0,style:{"--i":U},children:te&&(0,Le.jsx)("span",{className:"ui-otpc__char",style:{animationDelay:`${le.current[U]??0}ms`},children:te},K.current[U])},U))}return(0,Le.jsxs)("div",{className:["ui-otpc",y].filter(Boolean).join(" "),"data-status":s,"data-error":ct||void 0,"data-align":f,"data-disabled":k||void 0,children:[(0,Le.jsx)("style",{href:"ui-otp-input-clean",precedence:"default",children:El}),(0,Le.jsx)("div",{className:"ui-otpc__field",children:(0,Le.jsxs)("div",{ref:P,className:"ui-otpc__slots",dir:"ltr","data-clearing":v||void 0,style:{"--n":R,"--sep-w":ie>0&&ie<R?"calc(var(--ui-otpc-gap) + 8px)":"0px"},children:[ge,(0,Le.jsx)("span",{ref:O,className:"ui-otpc__ring","data-show":Ee||void 0,"aria-hidden":"true",children:(0,Le.jsx)("span",{className:"ui-otpc__caret","data-show":S&&!b[ae]&&!Fe||void 0})}),(0,Le.jsx)("span",{ref:G,className:"ui-otpc__pill","aria-hidden":"true",children:(0,Le.jsxs)("span",{ref:w,className:"ui-otpc__pill-inner",children:[(0,Le.jsx)("svg",{viewBox:"0 0 24 24",className:"ui-otpc__check","aria-hidden":"true",children:(0,Le.jsx)("path",{d:ar.check,pathLength:1})}),(0,Le.jsx)("span",{className:"ui-otpc__pill-text",title:u,children:u})]})}),(0,Le.jsx)("input",{ref:V,className:"ui-otpc__input",type:"text",value:b,inputMode:a?"numeric":"text",pattern:a?"[0-9]*":void 0,autoComplete:"one-time-code",autoCapitalize:a?"off":"characters",autoCorrect:"off",spellCheck:!1,enterKeyHint:"done","aria-label":`${g}, ${E(a?"aui.otp.digits":"aui.otp.characters",{count:R})}`,"aria-invalid":ct||void 0,"aria-describedby":ct?`${Z}-msg`:void 0,disabled:k,readOnly:se||h,onChange:U=>bt(U.currentTarget),onPaste:Et,onKeyDown:Ct,onFocus:()=>{D(!0),requestAnimationFrame(ia)},onBlur:()=>D(!1),onPointerUp:U=>ka(U.clientX),onSelect:U=>{let te=U.currentTarget,re=ae<b.length?[ae,ae+1]:[ae,ae];(te.selectionStart!==re[0]||te.selectionEnd!==re[1])&&ia()}})]})}),(0,Le.jsx)("div",{className:"ui-otpc__msg","data-show":ct||void 0,children:(0,Le.jsx)("div",{className:"ui-otpc__msg-inner",children:(0,Le.jsxs)("p",{id:`${Z}-msg`,className:"ui-otpc__msg-text",children:[(0,Le.jsx)("svg",{viewBox:"0 0 24 24",className:"ui-otpc__alert","aria-hidden":"true",children:(0,Le.jsx)("path",{d:ar.alert})}),(0,Le.jsx)("span",{children:c})]})})}),p&&(0,Le.jsxs)("div",{className:"ui-otpc__resend","data-hidden":s==="success"||void 0,children:[(0,Le.jsx)("span",{className:"ui-otpc__resend-q",children:E("aui.otp.didntGet")})," ",L>0?(0,Le.jsxs)("span",{className:"ui-otpc__swap ui-otpc__wait",children:[E("aui.otp.resendIn"),"\xA0",(0,Le.jsx)("span",{className:"ui-otpc__time",children:_l(L)})]},"wait"):(0,Le.jsx)("button",{type:"button",className:"ui-otpc__swap ui-otpc__resend-btn",onClick:pe,disabled:k||se,children:E("aui.otp.resend")},"go")]}),(0,Le.jsx)("span",{className:"ui-otpc__live","aria-live":"polite",children:H})]})}var El=`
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
`;var Jt=j(ce(),1),Ea=j(Q(),1);function yn({open:e,onClose:t,children:a,side:i="bottom",align:n="start",offset:o=10,anchor:r,title:s,description:c,width:l,focusOnOpen:u=!0,unstyled:p,className:d,style:f,role:k="dialog",ref:N,...g}){let y=(0,Jt.useId)(),R=`${y}-title`,I=`${y}-desc`,M=(0,Jt.useRef)(null),B=(0,Jt.useRef)(t);B.current=t;let q=(0,Jt.useRef)(!e);e||(q.current=!0);let b=()=>r?.current??M.current?.parentElement??null,C=S=>!!S&&(!!M.current?.contains(S)||!!b()?.contains(S));if((0,Jt.useLayoutEffect)(()=>{let S=M.current;if(!e||!S)return;Sl(S);let D=()=>{let m=b();m&&Ll(S,m.getBoundingClientRect(),i,n,o)};D(),window.addEventListener("resize",D),window.addEventListener("scroll",D,!0);let _=typeof ResizeObserver>"u"?null:new ResizeObserver(D);return _?.observe(S),()=>{window.removeEventListener("resize",D),window.removeEventListener("scroll",D,!0),_?.disconnect(),Al(S)}},[e,i,n,o]),(0,Jt.useEffect)(()=>{let S=M.current;if(!e||!S)return;u&&q.current&&!S.contains(document.activeElement)&&(Cl(S)??S).focus({preventScroll:!0});let D=ir(b(),S),_=S.contains(document.activeElement),m=()=>_=!0,v=F=>_=!!F.relatedTarget&&S.contains(F.relatedTarget);return S.addEventListener("focusin",m),S.addEventListener("focusout",v),()=>{S.removeEventListener("focusin",m),S.removeEventListener("focusout",v),_&&Tl(D)}},[e]),(0,Jt.useEffect)(()=>{if(!e)return;let S=m=>{C(m.target)||B.current()},D=m=>{if(m.key!=="Escape"||m.defaultPrevented)return;let v=m.target?.closest?.("[popover]");if(v&&v!==M.current&&M.current?.contains(v))return;m.preventDefault(),m.stopPropagation();let F=C(document.activeElement),h=ir(b(),M.current);B.current(),F&&h?.focus({preventScroll:!0})},_=m=>{let v=m.relatedTarget;C(m.target)&&v&&!C(v)&&B.current()};return document.addEventListener("pointerdown",S,!0),window.addEventListener("keydown",D,!0),document.addEventListener("focusout",_),()=>{document.removeEventListener("pointerdown",S,!0),window.removeEventListener("keydown",D,!0),document.removeEventListener("focusout",_)}},[e]),!e)return null;let x=qa(s)||qa(c);return(0,Ea.jsxs)("div",{...g,ref:S=>{M.current=S,typeof N=="function"?N(S):N&&(N.current=S)},className:["ui-popc",d].filter(Boolean).join(" "),"data-unstyled":p||void 0,role:k,"aria-labelledby":qa(s)?R:g["aria-labelledby"],"aria-describedby":qa(c)?I:g["aria-describedby"],tabIndex:-1,popover:"manual","data-side":i,"data-align":n,style:l!=null?{...f,width:l,maxWidth:"calc(100vw - 16px)"}:f,children:[(0,Ea.jsx)("style",{href:"ui-popover-clean",precedence:"default",children:zl}),x&&(0,Ea.jsxs)("div",{className:"ui-popc__head",children:[qa(s)&&(0,Ea.jsx)("p",{className:"ui-popc__title",id:R,children:s}),qa(c)&&(0,Ea.jsx)("p",{className:"ui-popc__desc",id:I,children:c})]}),a]})}var qa=e=>e!=null&&typeof e!="boolean"&&e!=="",Cl=e=>[...e.querySelectorAll("input, textarea, select, button, [href], [tabindex]")].find(t=>t.tabIndex>=0&&!t.disabled&&t.getClientRects().length>0);function ir(e,t){if(!e)return null;if(e.matches("button, [href], input, [tabindex]"))return e;for(let a of e.querySelectorAll("button, [href], input, [tabindex]"))if(!t?.contains(a))return a;return null}var Tl=e=>window.setTimeout(()=>{let t=document.activeElement;e?.isConnected&&(!t||t===document.body)&&e.focus({preventScroll:!0})});function Sl(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function Al(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function Ll(e,t,a,i,n){let r=document.documentElement.clientWidth||window.innerWidth,s=window.innerHeight;e.style.maxHeight="";let c=e.offsetWidth,l=e.offsetHeight,u={bottom:s-t.bottom-n-8,top:t.top-n-8,right:r-t.right-n-8,left:t.left-n-8},p={top:"bottom",bottom:"top",left:"right",right:"left"},d=a,f=i;u[d]<(d==="top"||d==="bottom"?l:c)&&u[p[d]]>u[d]&&(d=p[d]),(d==="left"||d==="right")&&u[d]<c&&(d=u.bottom>=u.top?"bottom":"top");let k,N;if(d==="top"||d==="bottom"){let g=Math.min(l,Math.max(120,u[d]));k=d==="bottom"?t.bottom+n:t.top-n-g,N=f==="start"?t.left:f==="end"?t.right-c:t.left+t.width/2-c/2,f==="start"&&N+c>r-8&&t.right-c>=8?(f="end",N=t.right-c):f==="end"&&N<8&&t.left+c<=r-8&&(f="start",N=t.left),N=Math.min(Math.max(8,N),r-8-c),l>g&&(e.style.maxHeight=`${g}px`)}else N=d==="right"?t.right+n:t.left-n-c,k=f==="start"?t.top:f==="end"?t.bottom-l:t.top+t.height/2-l/2,f==="start"&&k+l>s-8&&t.bottom-l>=8?(f="end",k=t.bottom-l):f==="end"&&k<8&&t.top+l<=s-8&&(f="start",k=t.top),k=Math.min(Math.max(8,k),Math.max(8,s-8-l)),l>s-16&&(e.style.maxHeight=`${s-16}px`);e.style.top=`${Math.round(k)}px`,e.style.left=`${Math.round(N)}px`,e.dataset.side=d,e.dataset.align=f}var zl=`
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
`;var va=j(ce(),1),Qe=j(Q(),1);function nr({title:e=E("aui.gettingStarted"),steps:t,autoPlay:a=!1,interval:i=2200,onChange:n,className:o}){let[r,s]=(0,va.useState)(()=>new Set(t.filter(g=>g.done).map(g=>g.id))),[c,l]=(0,va.useState)(a),u=(0,va.useRef)(new Set(t.map(g=>g.id))),p=t.map(g=>g.id).join("|");(0,va.useEffect)(()=>{let g=t.filter(y=>!u.current.has(y.id));g.forEach(y=>u.current.add(y.id)),g.some(y=>y.done)&&s(y=>new Set([...y,...g.filter(R=>R.done).map(R=>R.id)]))},[p]);let d=t.length,f=t.filter(g=>r.has(g.id)).length,k=d?f/d:0,N=g=>{let y=new Set(r);y.has(g)?y.delete(g):y.add(g),s(y),n?.(t.map(R=>({...R,done:y.has(R.id)})))};return(0,va.useEffect)(()=>{if(!c)return;let g=t.find(R=>!r.has(R.id)),y=window.setTimeout(()=>{g?N(g.id):s(new Set(t.filter(R=>R.done).map(R=>R.id)))},g?i:i*2);return()=>clearTimeout(y)},[c,r]),(0,Qe.jsxs)("div",{className:["ui-progressc",o].filter(Boolean).join(" "),"data-complete":f===d||void 0,onPointerDown:()=>l(!1),onKeyDown:()=>l(!1),children:[(0,Qe.jsx)("style",{href:"ui-progress-tracker-clean",precedence:"default",children:Rl}),(0,Qe.jsxs)("div",{className:"ui-progressc__head",children:[(0,Qe.jsx)("h3",{className:"ui-progressc__title",dir:"auto",title:e,children:e}),(0,Qe.jsxs)("span",{className:"ui-progressc__count","aria-hidden":"true",children:[(0,Qe.jsx)("span",{className:"ui-progressc__digit",children:Ni.format(f)},f),"/",Ni.format(d)]})]}),(0,Qe.jsx)("div",{className:"ui-progressc__bar",role:"progressbar","aria-label":e,"aria-valuemin":0,"aria-valuemax":d,"aria-valuenow":f,"aria-valuetext":E("aui.progressDone",{count:Ni.format(f),total:Ni.format(d)}),children:(0,Qe.jsx)("span",{className:"ui-progressc__fill",style:{transform:`scaleX(${k})`},children:(0,Qe.jsx)("span",{className:"ui-progressc__shine"},f)})}),(0,Qe.jsx)("ul",{className:"ui-progressc__list",children:t.map((g,y)=>{let R=r.has(g.id);return(0,Qe.jsx)("li",{style:{animationDelay:`${180+Math.min(y,12)*90}ms`},children:(0,Qe.jsxs)("button",{type:"button",role:"checkbox","aria-checked":R,className:"ui-progressc__step",onClick:()=>N(g.id),children:[(0,Qe.jsx)("span",{className:"ui-progressc__check","aria-hidden":"true",children:(0,Qe.jsx)("svg",{viewBox:"0 0 24 24",children:(0,Qe.jsx)("path",{d:"M6.5 12.5l3.5 3.5 7.5-8",pathLength:1})})}),(0,Qe.jsx)("span",{className:"ui-progressc__label",title:g.label||void 0,children:(0,Qe.jsx)("span",{dir:"auto",children:g.label||"\xA0"})}),g.icon&&(0,Qe.jsx)("span",{className:"ui-progressc__icon","aria-hidden":"true",children:g.icon})]})},g.id)})})]})}var Ni=new Intl.NumberFormat("en"),Rl=`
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
`;var ft=j(ce(),1),xa=j(Q(),1);function Pl({orientation:e="vertical",type:t="hover",fade:a=!1,maxHeight:i,viewportRef:n,onScroll:o,className:r,style:s,children:c,"aria-label":l,"aria-labelledby":u,ref:p,...d}){let f=(0,ft.useRef)(null),k=(0,ft.useRef)(null),N=(0,ft.useRef)(null),g=(0,ft.useRef)({y:null,x:null}),y=(0,ft.useRef)(0),R=(0,ft.useRef)(null),[I,M]=(0,ft.useState)(!1),B=e!=="horizontal",q=e!=="vertical",b=(0,ft.useCallback)(()=>{let h=k.current,T=f.current;if(!h||!T)return;let L=getComputedStyle(T),z=L.direction==="rtl",H=parseFloat(L.getPropertyValue("--ui-sac-fade"))||24,$={y:B&&h.scrollHeight-h.clientHeight>1,x:q&&h.scrollWidth-h.clientWidth>1};for(let V of["y","x"]){T.toggleAttribute(`data-scroll-${V}`,$[V]);let P=g.current[V],O=P?.parentElement;if(!$[V]||!P||!O)continue;let G=V==="y"?h.clientHeight:h.clientWidth,w=V==="y"?h.scrollHeight:h.scrollWidth,W=Math.abs(V==="y"?h.scrollTop:h.scrollLeft),J=V==="y"?O.clientHeight:O.clientWidth,Z=Math.max(Math.min(24,J),Math.round(J*G/w)),ee=w-G>0?(J-Z)*Math.min(W,w-G)/(w-G):0;V==="y"?(P.style.height=`${Z}px`,P.style.transform=`translate3d(0, ${ee}px, 0)`):(P.style.width=`${Z}px`,P.style.transform=`translate3d(${z?-ee:ee}px, 0, 0)`);let K=w-G-W;T.style.setProperty(`--ui-sac-${V}-start`,`${Math.min(W,H)}px`),T.style.setProperty(`--ui-sac-${V}-end`,`${Math.min(Math.max(K,0),H)}px`)}$.y||(T.style.setProperty("--ui-sac-y-start","0px"),T.style.setProperty("--ui-sac-y-end","0px")),$.x||(T.style.setProperty("--ui-sac-x-start","0px"),T.style.setProperty("--ui-sac-x-end","0px")),M($.x||$.y)},[q,B]);(0,ft.useLayoutEffect)(()=>{if(b(),typeof ResizeObserver>"u")return;let h=new ResizeObserver(()=>b());return k.current&&h.observe(k.current),N.current&&h.observe(N.current),()=>h.disconnect()},[b]),(0,ft.useEffect)(()=>()=>window.clearTimeout(y.current),[]);let C=h=>{b();let T=f.current;T&&(T.setAttribute("data-scrolling",""),window.clearTimeout(y.current),y.current=window.setTimeout(()=>T.removeAttribute("data-scrolling"),800)),o?.(h)},x=h=>T=>{let L=k.current,z=g.current[h],H=z?.parentElement;if(T.button!==0||!L||!z||!H)return;T.preventDefault(),T.stopPropagation();let $=H.getBoundingClientRect(),V=h==="y"?$.height/(H.offsetHeight||1):$.width/(H.offsetWidth||1),P=h==="y"?H.clientHeight:H.clientWidth,O=h==="y"?z.offsetHeight:z.offsetWidth,G=h==="y"?L.scrollHeight-L.clientHeight:L.scrollWidth-L.clientWidth;R.current={axis:h,from:h==="y"?T.clientY:T.clientX,start:h==="y"?L.scrollTop:L.scrollLeft,per:G/Math.max(1,P-O)/(V||1)},z.setPointerCapture(T.pointerId),f.current?.setAttribute("data-dragging","")},S=h=>{let T=R.current,L=k.current;if(!T||!L)return;let z=((T.axis==="y"?h.clientY:h.clientX)-T.from)*T.per;T.axis==="y"?L.scrollTop=T.start+z:L.scrollLeft=T.start+z},D=()=>{R.current=null,f.current?.removeAttribute("data-dragging")},_=h=>T=>{let L=k.current,z=g.current[h];if(T.button!==0||!L||!z||T.target===z)return;T.preventDefault();let H=z.getBoundingClientRect(),$=h==="y"?T.clientY<H.top:getComputedStyle(L).direction==="rtl"?T.clientX>H.right:T.clientX<H.left,V=(h==="y"?L.clientHeight:L.clientWidth)*.9*($?-1:1),P=h==="x"&&getComputedStyle(L).direction==="rtl"?-1:1,O=!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;L.scrollBy({[h==="y"?"top":"left"]:V*P,behavior:O?"smooth":"auto"})},m=(0,ft.useCallback)(h=>{k.current=h,or(n,h)},[n]),v=(0,ft.useCallback)(h=>{f.current=h,or(p,h)},[p]),F=h=>(0,xa.jsx)("div",{className:"ui-sac__bar","data-axis":h,"aria-hidden":"true",onPointerDown:_(h),children:(0,xa.jsx)("div",{className:"ui-sac__thumb",ref:T=>{g.current[h]=T},onPointerDown:x(h),onPointerMove:S,onPointerUp:D,onPointerCancel:D,onLostPointerCapture:D})});return(0,xa.jsxs)("div",{ref:v,className:["ui-sac",r].filter(Boolean).join(" "),"data-orientation":e,"data-type":t,"data-fade":a?"":void 0,style:i!=null?{maxHeight:i,...s}:s,...d,children:[(0,xa.jsx)("style",{href:"ui-scroll-area-clean",precedence:"default",children:Il}),(0,xa.jsx)("div",{ref:m,className:"ui-sac__viewport",tabIndex:I?0:void 0,role:l||u?"region":void 0,"aria-label":l,"aria-labelledby":u,onScroll:C,children:(0,xa.jsx)("div",{ref:N,className:"ui-sac__content",children:c})}),B&&F("y"),q&&F("x")]})}function or(e,t){typeof e=="function"?e(t):e&&(e.current=t)}var Il=`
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
`;var st=j(ce(),1),Rt=j(Q(),1);function _n({options:e,value:t,defaultValue:a,onChange:i,size:n="md",variant:o="buttons",fullWidth:r=!1,kind:s="radio",disabled:c=!1,"aria-label":l,"aria-labelledby":u,className:p}){let d=(0,st.useMemo)(()=>{let w=new Set;return(Array.isArray(e)?e:[]).filter(W=>!W||W.value==null||w.has(String(W.value))?!1:(w.add(String(W.value)),!0))},[e]),f=n==="sm"||n==="lg"?n:"md",k=o==="tray"||o==="underline"?o:"buttons",[N,g]=(0,st.useState)(()=>a??d.find(w=>!w.disabled)?.value),y=t!==void 0?t:N,R=(0,st.useRef)(null),I=(0,st.useRef)(null),M=(0,st.useRef)(null),B=(0,st.useRef)(null),q=(0,st.useRef)(y);q.current=y;let b=(0,st.useRef)(!1),C=(0,st.useRef)(0),x=(0,st.useRef)(void 0),S=(0,st.useRef)(null),D=()=>Array.from(M.current?.querySelectorAll(":scope > .ui-segc__opt")??[]),_=d.findIndex(w=>w.value===y),m=_>=0?_:d.findIndex(w=>!w.disabled),v=w=>{let W=d.find(J=>J.value===w);!W||W.disabled||c||w===q.current||(q.current=w,t===void 0&&g(w),i?.(w))},F=()=>{let w=D();if(!w.length||!M.current)return;let W=getComputedStyle(w[0]),J=parseFloat(W.paddingLeft)+parseFloat(W.paddingRight),Z=w.map(ee=>ee.firstElementChild.offsetWidth+J);r?(M.current.style.setProperty("--ui-segc-min",`${Math.max(...Z)}px`),w.forEach(ee=>ee.style.width="")):w.forEach((ee,K)=>ee.style.width=`${Z[K]}px`)},h=w=>{let W=M.current,J=B.current;if(!W||!J)return;let Z=W.querySelector(":scope > .ui-segc__opt[data-active]");if(!Z||!Z.offsetWidth){J.style.opacity="0";return}let ee=Z.offsetLeft,K=Z.offsetWidth;if(k==="underline"){let Ue=Z.firstElementChild;ee+=Ue.offsetLeft,K=Ue.offsetWidth}let le=!J.dataset.ready||!w&&!b.current,He=parseFloat(J.style.left)||0;!le&&ee!==He&&(J.dataset.dir=ee>He?"right":"left"),le&&(J.style.transition="none"),J.style.opacity="1",J.style.left=`${ee}px`,J.style.right=`${W.clientWidth-ee-K}px`,le&&(J.dataset.ready="1",J.offsetWidth,J.style.transition="")},T=()=>{let w=I.current;if(!w)return;let W=w.scrollWidth-w.clientWidth;R.current?.toggleAttribute("data-overflow",W>1),w.style.setProperty("--ui-segc-fade-l",w.scrollLeft>1?"24px":"0px"),w.style.setProperty("--ui-segc-fade-r",w.scrollLeft<W-1?"24px":"0px")},L=w=>{let W=I.current,J=M.current,Z=J?.querySelector(":scope > .ui-segc__opt[data-active]");if(!W||!J||!Z||W.scrollWidth<=W.clientWidth+1)return;let ee=J.offsetLeft+Z.offsetLeft-(W.clientWidth-Z.offsetWidth)/2;W.scrollTo({left:Math.max(0,ee),behavior:w?"smooth":"auto"})};(0,st.useLayoutEffect)(()=>{let w=M.current,W=I.current;if(!w||!W)return;let J=()=>{F(),h(!1),T()};J();let Z=requestAnimationFrame(()=>R.current?.setAttribute("data-ready","")),ee=0,K=new ResizeObserver(()=>{cancelAnimationFrame(ee),ee=requestAnimationFrame(J)});return K.observe(W),K.observe(w),w.querySelectorAll(".ui-segc__opt, .ui-segc__content").forEach(le=>K.observe(le)),()=>{K.disconnect(),cancelAnimationFrame(ee),cancelAnimationFrame(Z)}},[d.length,r,k,f]),(0,st.useLayoutEffect)(()=>{if(x.current===y)return;let w=x.current===void 0;x.current=y,w||(b.current=!0,clearTimeout(C.current),C.current=window.setTimeout(()=>b.current=!1,240)),h(!w),L(!w);let W=M.current;!w&&W&&W.contains(document.activeElement)&&D()[_]?.focus({preventScroll:!0})},[y]),(0,st.useEffect)(()=>()=>clearTimeout(C.current),[]);let z=w=>{let W=d.filter(le=>!le.disabled);if(!W.length||c)return;let J=s==="radio"?["ArrowLeft","ArrowUp"]:["ArrowLeft"],Z=s==="radio"?["ArrowRight","ArrowDown"]:["ArrowRight"],ee=W.findIndex(le=>le.value===q.current),K;J.includes(w.key)?K=W[(ee-1+W.length)%W.length]:Z.includes(w.key)?K=W[(ee+1)%W.length]:w.key==="Home"?K=W[0]:w.key==="End"&&(K=W[W.length-1]),K&&(w.preventDefault(),v(K.value),D()[d.indexOf(K)]?.focus())},H=w=>{let W=-1,J=1/0;return D().forEach((Z,ee)=>{let K=Z.getBoundingClientRect(),le=w<K.left?K.left-w:w>K.right?w-K.right:0;le<J&&(J=le,W=ee)}),d[W]},$=()=>{S.current=null,R.current?.removeAttribute("data-pressed")},V=w=>{if(c||w.button!==0)return;let W=H(w.clientX);if(!W||W.disabled)return;let J=w.pointerType==="touch",Z=!J||W.value===q.current;if(S.current={id:w.pointerId,touch:J,drag:Z,x:w.clientX,moved:!1},Z&&R.current?.setAttribute("data-pressed",""),!J){v(W.value);try{w.currentTarget.setPointerCapture(w.pointerId)}catch{}}},P=w=>{let W=S.current;if(!W||W.id!==w.pointerId||!W.moved&&Math.abs(w.clientX-W.x)<(W.touch?8:3)||(W.moved=!0,!W.drag))return;let J=H(w.clientX);J&&!J.disabled&&v(J.value)},O=w=>{let W=S.current;if(!(!W||W.id!==w.pointerId)){if(W.touch&&!W.moved){let J=H(w.clientX);J&&v(J.value)}$()}},G=s==="tabs";return(0,Rt.jsxs)("div",{ref:R,className:["ui-segc",p].filter(Boolean).join(" "),"data-size":f,"data-variant":k,"data-full":r||void 0,"data-disabled":c||void 0,children:[(0,Rt.jsx)("style",{href:"ui-segmented-control-clean",precedence:"default",children:Bl}),(0,Rt.jsx)("div",{ref:I,className:"ui-segc__scroller",onScroll:T,children:(0,Rt.jsxs)("div",{ref:M,className:"ui-segc__track",role:G?"tablist":"radiogroup","aria-label":l,"aria-labelledby":u,"aria-disabled":c||void 0,"aria-orientation":G?"horizontal":void 0,onKeyDown:z,onPointerDown:V,onPointerMove:P,onPointerUp:O,onPointerCancel:$,onLostPointerCapture:$,children:[(0,Rt.jsx)("span",{ref:B,className:"ui-segc__pill","aria-hidden":"true"}),d.map((w,W)=>{let J=W===_,Z=w.label??(w.icon?null:String(w.value)),ee=Dl(w.count);return(0,Rt.jsx)("button",{type:"button",className:"ui-segc__opt",role:G?"tab":"radio","aria-checked":G?void 0:J,"aria-selected":G?J:void 0,"aria-controls":G?w.controls:void 0,"aria-label":w.ariaLabel,"data-active":J||void 0,disabled:w.disabled||c,tabIndex:W===m?0:-1,onClick:()=>v(w.value),children:(0,Rt.jsxs)("span",{className:"ui-segc__content",children:[w.icon&&(0,Rt.jsx)("span",{className:"ui-segc__icon",onErrorCapture:K=>K.target.style.visibility="hidden",children:w.icon}),Z!=null&&(0,Rt.jsx)("span",{className:"ui-segc__label",dir:"auto",children:Z}),ee!=null&&ee!==""&&(0,Rt.jsx)("span",{className:"ui-segc__count",children:ee},String(ee)),w.badge!=null&&(0,Rt.jsx)("span",{className:"ui-segc__badge",children:w.badge})]})},String(w.value))})]})})]})}var Dl=e=>typeof e=="number"?Number.isFinite(e)?e.toLocaleString(We()):null:e,Bl=`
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
`;var jt=j(Q(),1);function Hl({orientation:e="horizontal",decorative:t=!0,label:a,className:i,...n}){let o=e==="vertical",r=!o&&a!=null&&a!==!1&&a!=="",s=r&&(typeof a=="string"||typeof a=="number")?String(a):void 0,c=t?r?{}:{role:"none"}:{role:"separator","aria-orientation":o?"vertical":void 0,"aria-label":s};return(0,jt.jsxs)(jt.Fragment,{children:[(0,jt.jsx)("style",{href:"ui-separator-clean",precedence:"default",children:Fl}),(0,jt.jsx)("div",{className:["ui-sepc",i].filter(Boolean).join(" "),"data-orientation":o?"vertical":"horizontal","data-label":r?"":void 0,...c,...n,children:r&&(0,jt.jsxs)(jt.Fragment,{children:[(0,jt.jsx)("span",{className:"ui-sepc__line","aria-hidden":"true"}),(0,jt.jsx)("span",{className:"ui-sepc__label",children:a}),(0,jt.jsx)("span",{className:"ui-sepc__line","aria-hidden":"true"})]})})]})}var Fl=`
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
`;var sa=j(Q(),1);function wn({width:e="100%",height:t=12,radius:a,line:i,className:n,style:o,...r}){let s=(0,sa.jsx)("span",{...i?{}:r,className:["ui-sklc",i?null:n].filter(Boolean).join(" "),style:{width:e,height:t,borderRadius:a,...i?null:o},"aria-hidden":"true"});return(0,sa.jsxs)(sa.Fragment,{children:[(0,sa.jsx)("style",{href:"ui-skeleton-clean",precedence:"default",children:rr}),i?(0,sa.jsx)("span",{...r,className:["ui-sklc__line",n].filter(Boolean).join(" "),style:{height:i===!0?"1lh":i,...o},"aria-hidden":"true",children:s}):s]})}function Ol({label:e=E("aui.loading"),className:t,children:a,...i}){return(0,sa.jsxs)("div",{...i,className:["ui-sklc-loading",t].filter(Boolean).join(" "),role:"status","aria-busy":"true","aria-label":e,children:[(0,sa.jsx)("style",{href:"ui-skeleton-clean",precedence:"default",children:rr}),a]})}var rr=`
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
`;var sr=j(ce(),1),Vt=j(Q(),1);function kn({label:e,description:t,placement:a="start",size:i="md",className:n,id:o,disabled:r,ref:s,"aria-describedby":c,...l}){let u=(0,sr.useId)(),p=o??`${u}-input`,d=`${u}-desc`;return(0,Vt.jsxs)("div",{className:["ui-swc",n].filter(Boolean).join(" "),"data-placement":a==="end"?"end":"start","data-size":i==="sm"?"sm":"md","data-disabled":r||void 0,children:[(0,Vt.jsx)("style",{href:"ui-switch-clean",precedence:"default",children:ql}),(0,Vt.jsxs)("label",{className:"ui-swc__row",htmlFor:p,children:[(0,Vt.jsxs)("span",{className:"ui-swc__control",children:[(0,Vt.jsx)("input",{...l,ref:s,id:p,type:"checkbox",role:"switch",className:"ui-swc__input",disabled:r,"aria-describedby":[c,t?d:null].filter(Boolean).join(" ")||void 0}),(0,Vt.jsx)("span",{className:"ui-swc__track","aria-hidden":"true",children:(0,Vt.jsx)("span",{className:"ui-swc__thumb"})})]}),(e!=null||t!=null)&&(0,Vt.jsxs)("span",{className:"ui-swc__text",children:[e!=null&&(0,Vt.jsx)("span",{className:"ui-swc__label",children:e}),t!=null&&(0,Vt.jsx)("span",{className:"ui-swc__desc",id:d,children:t})]})]})]})}var ql=`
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
`;var Ut=j(ce(),1),Je=j(Q(),1);function cr({value:e,defaultValue:t=[],onChange:a,label:i,hint:n,error:o,optional:r=!1,placeholder:s=E("aui.tag.add"),validate:c,normalize:l=I=>I.trim(),splitOnSpace:u=!1,max:p,avatar:d=!1,disabled:f=!1,name:k,id:N,className:g,"aria-label":y,ref:R}){let I=(0,Ut.useId)(),M=N??`${I}-input`,B=`${I}-label`,q=`${I}-message`,b=`${I}-live`,[C,x]=(0,Ut.useState)(t),S=e??C,[D,_]=(0,Ut.useState)(""),[m,v]=(0,Ut.useState)(""),[F,h]=(0,Ut.useState)(!1),[T,L]=(0,Ut.useState)(null),[z,H]=(0,Ut.useState)(""),$=(0,Ut.useRef)(null),V=(0,Ut.useRef)(null),P=p!=null&&S.length>=p,O=o!=null&&typeof o!="boolean"&&o!==""?o:m||null,G=!!o||!!m,w=O??(n!=null&&typeof n!="boolean"&&n!==""?n:null),W=u?/[\s,;]+/:/[,;\n]+/,J=ae=>{e===void 0&&x(ae),a?.(ae)},Z=(ae,ie="")=>{let se=ae.split(W).map(l).filter(Boolean);if(!se.length){_(ie);return}let Fe=[],ct=[],Ee="";for(let Oe of se){let bt=c?c(Oe):!0;bt!==!0?(ct.push(Oe),Ee||(Ee=bt)):S.includes(Oe)||Fe.includes(Oe)?L({tag:Oe,n:Date.now()}):p!=null&&S.length+Fe.length>=p?(ct.push(Oe),Ee||(Ee=E("aui.tag.upTo",{max:p}))):Fe.push(Oe)}Fe.length&&(J([...S,...Fe]),H(Fe.length===1?E("aui.tag.added",{tag:Fe[0]}):E("aui.tag.addedMany",{count:Fe.length}))),_([ct.join(u?" ":", "),ie].filter(Boolean).join(u?" ":", ")),v(Ee)},ee=(ae,ie=!0)=>{J(S.filter(se=>se!==ae)),H(E("aui.tag.removed",{tag:ae})),ie&&$.current?.focus()},K=()=>[...V.current?.querySelectorAll(".ui-tagc__chip")??[]],le=ae=>{if(ae.nativeEvent.isComposing)return;let ie=ae.key===","||ae.key===";"||u&&ae.key===" ";if((ae.key==="Enter"||ae.key==="Tab"||ie)&&D.trim()){ae.preventDefault(),Z(D);return}if(ie){ae.preventDefault();return}if(ae.key==="Backspace"&&!D&&S.length){ae.preventDefault(),F?(ee(S[S.length-1]),h(!1)):h(!0);return}if(ae.key==="ArrowLeft"&&ae.currentTarget.selectionStart===0&&S.length){ae.preventDefault(),K().at(-1)?.focus();return}ae.key==="Escape"&&D&&(ae.preventDefault(),_(""),v("")),h(!1)},He=(ae,ie)=>{let se=K();if(ae.key==="ArrowLeft")ae.preventDefault(),se[Math.max(0,ie-1)]?.focus();else if(ae.key==="ArrowRight")ae.preventDefault(),ie+1<se.length?se[ie+1].focus():$.current?.focus();else if(ae.key==="Backspace"||ae.key==="Delete"){ae.preventDefault();let Fe=se[ie+1]??null;ee(S[ie],!1),window.setTimeout(()=>Fe&&Fe.isConnected?Fe.focus():$.current?.focus())}},Ue=ae=>{let ie=ae.clipboardData.getData("text");W.test(ie.trim())&&(ae.preventDefault(),Z(D+(D?u?" ":",":"")+ie))};return(0,Je.jsxs)("div",{className:["ui-tagc",g].filter(Boolean).join(" "),"data-invalid":G||void 0,"data-disabled":f||void 0,children:[(0,Je.jsx)("style",{href:"ui-tag-input-clean",precedence:"default",children:Wl}),i!=null&&(0,Je.jsxs)("div",{className:"ui-tagc__head",children:[(0,Je.jsx)("label",{className:"ui-tagc__label",id:B,htmlFor:M,children:i}),r&&(0,Je.jsx)("span",{className:"ui-tagc__optional",children:E("aui.optional")})]}),(0,Je.jsxs)("div",{ref:V,className:"ui-tagc__box",onPointerDown:ae=>{ae.target===ae.currentTarget&&(ae.preventDefault(),$.current?.focus())},children:[S.map((ae,ie)=>(0,Je.jsxs)("span",{className:"ui-tagc__chip",tabIndex:-1,title:ae,"data-armed":F&&ie===S.length-1||void 0,"data-flash":T?.tag===ae?T.n:void 0,onKeyDown:se=>He(se,ie),onAnimationEnd:se=>se.animationName==="ui-tagc-flash"&&L(null),children:[d&&(0,Je.jsx)("span",{className:"ui-tagc__avatar","aria-hidden":"true",children:(Array.from(ae)[0]??"").toUpperCase()}),(0,Je.jsx)("span",{className:"ui-tagc__text",children:ae}),!f&&(0,Je.jsx)("button",{type:"button",className:"ui-tagc__remove",tabIndex:-1,"aria-label":E("aui.tag.remove",{tag:ae}),onPointerDown:se=>se.preventDefault(),onClick:()=>ee(ae),children:(0,Je.jsx)("svg",{viewBox:"0 0 12 12",width:"10",height:"10","aria-hidden":"true",children:(0,Je.jsx)("path",{d:"M3 3l6 6M9 3l-6 6"})})})]},ae)),(0,Je.jsx)("input",{ref:ae=>{$.current=ae,typeof R=="function"?R(ae):R&&(R.current=ae)},id:M,className:"ui-tagc__input",value:D,placeholder:P?"":S.length?E("aui.tag.addMore"):s,disabled:f||P,dir:"auto",autoComplete:"off",spellCheck:!1,"aria-label":y,"aria-invalid":G||void 0,"aria-describedby":[w?q:null,b].filter(Boolean).join(" "),onChange:ae=>{let ie=ae.target.value;h(!1),m&&v("");let se=ie.split(W);se.length>1?Z(se.slice(0,-1).join(","),se[se.length-1]):_(ie)},onKeyDown:le,onPaste:Ue,onBlur:()=>{h(!1),D.trim()&&Z(D)}})]}),k&&S.map(ae=>(0,Je.jsx)("input",{type:"hidden",name:k,value:ae},ae)),(w||p!=null)&&(0,Je.jsxs)("div",{className:"ui-tagc__foot",children:[w&&(0,Je.jsx)("p",{className:"ui-tagc__message",id:q,"aria-live":O?"polite":void 0,children:w},O?"error":"hint"),p!=null&&(0,Je.jsxs)("span",{className:"ui-tagc__count","data-full":P||void 0,children:[S.length,"/",p]})]}),(0,Je.jsx)("span",{className:"ui-tagc__sr",id:b,role:"status",children:z})]})}var Wl=`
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
`;var kt=j(ce(),1),et=j(Q(),1);function ur({label:e,hint:t,error:a,optional:i=!1,counter:n=!1,minRows:o=3,maxRows:r=10,expandable:s=!1,expandedRows:c=16,expanded:l,onExpandedChange:u,onSubmitShortcut:p,className:d,inputClassName:f,id:k,value:N,defaultValue:g,onChange:y,onKeyDown:R,disabled:I,readOnly:M,maxLength:B,ref:q,"aria-describedby":b,...C}){let x=(0,kt.useId)(),S=k??`${x}-input`,D=`${x}-message`,_=`${x}-count`,m=(0,kt.useRef)(null),[v,F]=(0,kt.useState)(String(g??"")),h=N!=null?String(N):v,[T,L]=(0,kt.useState)(!1),z=s&&(l??T),[H,$]=(0,kt.useState)(!1),V=(0,kt.useRef)(0);(0,kt.useEffect)(()=>()=>window.clearTimeout(V.current),[]);let P=!!a||C["aria-invalid"]===!0||C["aria-invalid"]==="true",O=Ei(a)?a:Ei(t)?t:null,G=n&&typeof B=="number",w=e==null&&!C["aria-label"]&&!C["aria-labelledby"]&&typeof C.placeholder=="string"?C.placeholder:void 0,W=()=>{let Z=m.current;if(!Z)return;let ee=getComputedStyle(Z),K=parseFloat(ee.lineHeight)||20,le=parseFloat(ee.paddingTop)+parseFloat(ee.paddingBottom),He=(z?Math.max(c,o):o)*K+le,Ue=(z?Math.max(c,r):Math.max(r,o))*K+le,ae=Z.style.height;Z.style.height="auto";let ie=Z.scrollHeight,se=Math.min(Math.max(ie,He),Ue);Z.style.height=ae,Z.offsetHeight,Z.style.height=`${se}px`,Z.style.overflowY=ie>Ue+1?"auto":"hidden"};(0,kt.useLayoutEffect)(W,[h,z,o,r,c]),(0,kt.useEffect)(()=>{let Z=m.current;if(!Z||typeof ResizeObserver>"u")return;let ee=Z.clientWidth,K=new ResizeObserver(()=>{Z.clientWidth!==ee&&(ee=Z.clientWidth,W())}),le=window.matchMedia("(pointer: coarse)");return le.addEventListener("change",W),K.observe(Z),()=>{K.disconnect(),le.removeEventListener("change",W)}}),(0,kt.useEffect)(()=>{let Z=m.current?.form;if(!Z||N!==void 0)return;let ee=()=>window.setTimeout(()=>F(m.current?.value??""));return Z.addEventListener("reset",ee),()=>Z.removeEventListener("reset",ee)},[N]);let J=()=>{let Z=!z;$(!0),window.clearTimeout(V.current),V.current=window.setTimeout(()=>$(!1),320),l===void 0&&L(Z),u?.(Z)};return(0,et.jsxs)("div",{className:["ui-tac",d].filter(Boolean).join(" "),"data-invalid":P||void 0,"data-disabled":I||void 0,"data-readonly":M||void 0,"data-expandable":s||void 0,children:[(0,et.jsx)("style",{href:"ui-text-area-clean",precedence:"default",children:Vl}),e!=null&&(0,et.jsxs)("div",{className:"ui-tac__head",children:[(0,et.jsx)("label",{className:"ui-tac__label",htmlFor:S,children:e}),i&&(0,et.jsx)("span",{className:"ui-tac__optional",children:E("aui.optional")})]}),(0,et.jsxs)("div",{className:"ui-tac__box",children:[(0,et.jsx)("textarea",{...C,ref:Z=>{m.current=Z,typeof q=="function"?q(Z):q&&(q.current=Z)},id:S,className:["ui-tac__input",f].filter(Boolean).join(" "),rows:o,value:N,defaultValue:g,disabled:I,readOnly:M,maxLength:B,dir:C.dir??"auto","aria-label":C["aria-label"]??w,"aria-invalid":P||void 0,"aria-describedby":[b,O?D:null,G?_:null].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":p?"Meta+Enter Control+Enter":C["aria-keyshortcuts"],"data-gliding":H||void 0,onChange:Z=>{N===void 0&&F(Z.target.value),y?.(Z)},onKeyDown:Z=>{p&&Z.key==="Enter"&&(Z.metaKey||Z.ctrlKey)&&!Z.nativeEvent.isComposing&&(Z.preventDefault(),p(Z.currentTarget.value)),R?.(Z)}}),s&&!I&&(0,et.jsx)("button",{type:"button",className:"ui-tac__expand","aria-label":z?E("aui.lessRoom"):E("aui.moreRoom"),"aria-pressed":z,"aria-controls":S,onClick:J,children:(0,et.jsx)("span",{className:"ui-tac__swap",children:z?(0,et.jsx)(jl,{}):(0,et.jsx)($l,{})},z?"less":"more")})]}),(O||G)&&(0,et.jsxs)("div",{className:"ui-tac__foot",children:[(0,et.jsx)("p",{className:"ui-tac__message",id:D,dir:"auto","aria-live":Ei(a)?"polite":void 0,children:O},Ei(a)?"error":"hint"),G&&(0,et.jsxs)("span",{className:"ui-tac__count",id:_,"data-full":h.length===B||void 0,"data-over":h.length>B||void 0,children:[h.length.toLocaleString(We()),"/",B.toLocaleString(We())]})]})]})}var Ei=e=>e!=null&&typeof e!="boolean"&&e!=="";function $l(){return(0,et.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,et.jsx)("path",{d:"M16.5 3h4.5v4.5M21 3l-6 6M7.5 21H3v-4.5M3 21l6-6"})})}function jl(){return(0,et.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,et.jsx)("path",{d:"M14.5 5v4.5H19M14.5 9.5 20 4M9.5 19v-4.5H5M9.5 14.5 4 20"})})}var Vl=`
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
`;var Kt=j(ce(),1),ve=j(Q(),1);function lr({label:e,hint:t,error:a,prefix:i,suffix:n,size:o="md",optional:r=!1,clearable:s=!1,copyable:c=!1,counter:l=!1,onClear:u,onKeyDown:p,className:d,inputClassName:f,id:k,type:N="text",value:g,defaultValue:y,onChange:R,disabled:I,readOnly:M,maxLength:B,ref:q,"aria-describedby":b,...C}){let x=(0,Kt.useId)(),S=k??`${x}-input`,D=`${x}-message`,_=`${x}-count`,m=(0,Kt.useRef)(null),[v,F]=(0,Kt.useState)(String(y??"")),h=g!=null?String(g):v,T=N==="password",[L,z]=(0,Kt.useState)(!1),[H,$]=(0,Kt.useState)(!1),V=(0,Kt.useRef)(0);(0,Kt.useEffect)(()=>()=>window.clearTimeout(V.current),[]);let P=!!a||C["aria-invalid"]===!0||C["aria-invalid"]==="true",O=Ci(a)?a:Ci(t)?t:null,G=l&&typeof B=="number",w=e==null&&!C["aria-label"]&&!C["aria-labelledby"]&&typeof C.placeholder=="string"?C.placeholder:void 0;(0,Kt.useEffect)(()=>{let K=m.current?.form;if(!K||g!==void 0)return;let le=()=>window.setTimeout(()=>F(m.current?.value??""));return K.addEventListener("reset",le),()=>K.removeEventListener("reset",le)},[g]);let W=s&&!I&&!M&&h.length>0,J=Ul.includes(o)?o:"md",Z=()=>{let K=m.current;K&&(Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set?.call(K,""),K.dispatchEvent(new Event("input",{bubbles:!0})),K.focus(),u?.())},ee=async()=>{try{await navigator.clipboard.writeText(h)}catch{m.current?.select();return}$(!0),window.clearTimeout(V.current),V.current=window.setTimeout(()=>$(!1),1600)};return(0,ve.jsxs)("div",{className:["ui-tfc",d].filter(Boolean).join(" "),"data-size":J,"data-invalid":P||void 0,"data-disabled":I||void 0,"data-readonly":M||void 0,children:[(0,ve.jsx)("style",{href:"ui-text-field-clean",precedence:"default",children:Ql}),e!=null&&(0,ve.jsxs)("div",{className:"ui-tfc__head",children:[(0,ve.jsx)("label",{className:"ui-tfc__label",htmlFor:S,children:e}),r&&(0,ve.jsx)("span",{className:"ui-tfc__optional",children:E("aui.optional")})]}),(0,ve.jsxs)("div",{className:"ui-tfc__box",onPointerDown:K=>{K.target===m.current||K.target.closest("button")||(K.preventDefault(),m.current?.focus())},children:[i!=null&&(0,ve.jsx)("span",{className:"ui-tfc__affix","data-side":"start",children:typeof i=="string"?(0,ve.jsx)("span",{className:"ui-tfc__affix-text",children:i}):i}),(0,ve.jsx)("input",{...C,ref:K=>{m.current=K,typeof q=="function"?q(K):q&&(q.current=K)},id:S,className:["ui-tfc__input",f].filter(Boolean).join(" "),type:T&&L?"text":N,value:g,defaultValue:y,disabled:I,readOnly:M,maxLength:B,"aria-label":C["aria-label"]??w,"aria-invalid":P||void 0,"aria-describedby":[b,O?D:null,G?_:null].filter(Boolean).join(" ")||void 0,dir:C.dir??"auto","data-revealed":T?L?"true":"false":void 0,onKeyDown:K=>{K.key==="Escape"&&W&&(K.preventDefault(),Z()),p?.(K)},onChange:K=>{g===void 0&&F(K.target.value),R?.(K)}}),n!=null&&(0,ve.jsx)("span",{className:"ui-tfc__affix","data-side":"end",children:n}),W&&(0,ve.jsx)("button",{type:"button",className:"ui-tfc__action","aria-label":E("aui.clear"),tabIndex:-1,onClick:Z,children:(0,ve.jsx)(Kl,{})}),T&&!I&&(0,ve.jsx)("button",{type:"button",className:"ui-tfc__action","aria-label":L?E("aui.hidePassword"):E("aui.showPassword"),"aria-pressed":L,onClick:()=>z(K=>!K),children:(0,ve.jsx)("span",{className:"ui-tfc__swap",children:L?(0,ve.jsx)(Yl,{}):(0,ve.jsx)(Gl,{})},L?"hide":"show")}),c&&(0,ve.jsx)("button",{type:"button",className:"ui-tfc__action","data-copied":H||void 0,"aria-label":H?E("aui.copied"):E("aui.copy"),onClick:ee,disabled:I||!h,children:(0,ve.jsx)("span",{className:"ui-tfc__swap",children:H?(0,ve.jsx)(Zl,{}):(0,ve.jsx)(Xl,{})},H?"done":"copy")}),c&&(0,ve.jsx)("span",{className:"ui-tfc__sr",role:"status",children:H?E("aui.copied"):""})]}),(O||G)&&(0,ve.jsxs)("div",{className:"ui-tfc__foot",children:[(0,ve.jsx)("p",{className:"ui-tfc__message",id:D,dir:"auto","aria-live":Ci(a)?"polite":void 0,children:O},Ci(a)?"error":"hint"),G&&(0,ve.jsxs)("span",{className:"ui-tfc__count",id:_,"data-full":h.length===B||void 0,"data-over":h.length>B||void 0,children:[h.length,"/",B]})]})]})}var Ul=["sm","md","lg"],Ci=e=>e!=null&&typeof e!="boolean"&&e!=="";function Kl(){return(0,ve.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"currentColor","aria-hidden":"true",children:(0,ve.jsx)("path",{d:"M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm3.53 12.22a.75.75 0 1 1-1.06 1.06L12 13.06l-2.47 2.47a.75.75 0 0 1-1.06-1.06L10.94 12 8.47 9.53a.75.75 0 0 1 1.06-1.06L12 10.94l2.47-2.47a.75.75 0 1 1 1.06 1.06L13.06 12l2.47 2.47Z"})})}function Gl(){return(0,ve.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,ve.jsx)("path",{d:"M21.544 11.045C21.848 11.471 22 11.685 22 12c0 .316-.152.529-.456.955C20.178 14.871 16.689 19 12 19c-4.69 0-8.178-4.13-9.544-6.045C2.152 12.529 2 12.315 2 12c0-.316.152-.529.456-.955C3.822 9.129 7.311 5 12 5c4.69 0 8.178 4.13 9.544 6.045Z"}),(0,ve.jsx)("path",{d:"M15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z"})]})}function Yl(){return(0,ve.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,ve.jsx)("path",{d:"M19.439 15.439c.996-.91 1.719-1.82 2.105-2.36.304-.426.456-.64.456-.955 0-.316-.152-.529-.456-.955C20.178 9.253 16.689 5.124 12 5.124c-.908 0-1.77.155-2.582.418M6.74 6.869c-2.09 1.267-3.6 3.083-4.284 4.04-.304.426-.456.64-.456.955 0 .316.152.529.456.955C3.822 14.735 7.311 18.864 12 18.864c2.008 0 3.786-.757 5.26-1.746"}),(0,ve.jsx)("path",{d:"M9.858 10a2.98 2.98 0 0 0-.858 2.124 3 3 0 0 0 5.124 2.12M3 3l18 18"})]})}function Xl(){return(0,ve.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,ve.jsx)("path",{d:"M9 15c0-2.828 0-4.243.879-5.121C10.757 9 12.172 9 15 9h1c2.828 0 4.243 0 5.121.879C22 10.757 22 12.172 22 15v1c0 2.828 0 4.243-.879 5.121C20.243 22 18.828 22 16 22h-1c-2.828 0-4.243 0-5.121-.879C9 20.243 9 18.828 9 16v-1Z"}),(0,ve.jsx)("path",{d:"M17 9c-.003-2.957-.047-4.489-.908-5.538a4 4 0 0 0-.554-.554C14.43 2 12.788 2 9.5 2c-3.287 0-4.931 0-6.038.908a4 4 0 0 0-.554.554C2 4.57 2 6.212 2 9.5c0 3.287 0 4.931.908 6.038a4 4 0 0 0 .554.554c1.05.86 2.58.906 5.538.908"})]})}function Zl(){return(0,ve.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,ve.jsx)("path",{className:"ui-tfc__check",d:"M5 12.5 9.5 17 19 7",pathLength:1})})}var Ql=`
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
`;var Ge=j(ce(),1),ea=j(Q(),1),Jl=300,ed=120,ca={current:null,warmUntil:0};function dr({content:e,shortcut:t,children:a,side:i="top",align:n="center",offset:o=10,delay:r=500,disabled:s,open:c,onOpenChange:l,className:u}){let p=(0,Ge.useId)(),d=`${p}-tip`,f=`${p}-keys`,k=(0,Ge.useRef)(null),N=(0,Ge.useRef)(null),g=(0,Ge.useRef)(0),y=(0,Ge.useRef)(!1),[R,I]=(0,Ge.useState)(!1),[M,B]=(0,Ge.useState)(!1),[q,b]=(0,Ge.useState)(!1),C=e==null||typeof e=="boolean"||e==="",x=!s&&!C&&(c??R),S=(0,Ge.useRef)(()=>{});S.current=z=>{window.clearTimeout(g.current),c===void 0&&I(z),z!==x&&l?.(z)};let D=(0,Ge.useRef)({close:()=>S.current(!1)}),_=z=>{window.clearTimeout(g.current);let H=k.current;if(s||C||y.current||!H||H.getAttribute("aria-expanded")==="true")return;let $=ca.current&&ca.current!==D.current||Date.now()<ca.warmUntil;z||$?(B(!!$),S.current(!0)):g.current=window.setTimeout(()=>{B(!1),S.current(!0)},Math.max(0,r))},m=(z=!1)=>{window.clearTimeout(g.current),z?g.current=window.setTimeout(()=>S.current(!1),ed):S.current(!1)};if((0,Ge.useEffect)(()=>{if(!x)return;let z=D.current;ca.current&&ca.current!==z&&ca.current.close(),ca.current=z;let H=k.current,$=(H?.getAttribute("aria-label")||H?.textContent||"").trim();return b(typeof e=="string"&&e.trim()===$),()=>{ca.current===z&&(ca.current=null,ca.warmUntil=Date.now()+Jl)}},[x]),(0,Ge.useEffect)(()=>()=>window.clearTimeout(g.current),[]),(0,Ge.useLayoutEffect)(()=>{let z=N.current;if(!x||!z)return;td(z);let H=()=>{let V=k.current;V&&id(z,V,i,n,o)};H(),window.addEventListener("resize",H),window.addEventListener("scroll",H,!0);let $=typeof ResizeObserver>"u"?null:new ResizeObserver(H);return $?.observe(z),()=>{window.removeEventListener("resize",H),window.removeEventListener("scroll",H,!0),$?.disconnect(),ad(z)}},[x,i,n,o]),(0,Ge.useEffect)(()=>{if(!x)return;let z=H=>{H.key!=="Escape"||H.defaultPrevented||(H.preventDefault(),H.stopPropagation(),y.current=!0,S.current(!1))};return window.addEventListener("keydown",z,!0),()=>window.removeEventListener("keydown",z,!0)},[x]),!(0,Ge.isValidElement)(a))return(0,ea.jsx)(ea.Fragment,{children:a});let v=a.props,F=(z,H)=>v[z]?.(H),h=(z,H)=>$=>{F(z,$),$.defaultPrevented||H($)},T=[v["aria-describedby"],x&&(q?t?f:null:d)].filter(Boolean).join(" ")||void 0,L=(0,Ge.cloneElement)(a,{ref:z=>{k.current=z;let H=v.ref;typeof H=="function"?H(z):H&&(H.current=z)},"aria-describedby":T,onPointerEnter:h("onPointerEnter",z=>{z.pointerType!=="touch"&&_(!1)}),onPointerLeave:h("onPointerLeave",z=>{y.current=!1,z.pointerType!=="touch"&&m(!0)}),onPointerDown:h("onPointerDown",()=>{y.current=!0,m()}),onClick:h("onClick",()=>{y.current=!0,m()}),onFocus:h("onFocus",z=>{let H=!0;try{H=z.currentTarget.matches(":focus-visible")}catch{}H&&_(!0)}),onBlur:h("onBlur",()=>{y.current=!1,m()})});return(0,ea.jsxs)(ea.Fragment,{children:[L,x&&(0,ea.jsxs)("span",{ref:N,id:d,role:"tooltip",className:["ui-tipc",u].filter(Boolean).join(" "),popover:"manual","data-side":i,"data-instant":M||void 0,onPointerEnter:()=>window.clearTimeout(g.current),onPointerLeave:()=>m(!0),children:[(0,ea.jsx)("style",{href:"ui-tooltip-clean",precedence:"default",children:nd}),(0,ea.jsx)("span",{className:"ui-tipc__text",dir:"auto",children:e}),t&&(0,ea.jsx)("kbd",{className:"ui-tipc__keys",id:f,children:t})]})]})}function td(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function ad(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function id(e,t,a,i,n){let r=t.getBoundingClientRect(),s=document.documentElement.clientWidth||window.innerWidth,c=window.innerHeight,l=e.offsetWidth,u=e.offsetHeight,p={bottom:c-r.bottom-n-8,top:r.top-n-8,right:s-r.right-n-8,left:r.left-n-8},d={top:"bottom",bottom:"top",left:"right",right:"left"},f=a;p[f]<(f==="top"||f==="bottom"?u:l)&&p[d[f]]>p[f]&&(f=d[f]),(f==="left"||f==="right")&&p[f]<l&&(f=p.top>=u||p.top>=p.bottom?"top":"bottom");let k=getComputedStyle(t).direction==="rtl",N=(f==="top"||f==="bottom")&&k&&i!=="center"?i==="start"?"end":"start":i,g,y;f==="top"||f==="bottom"?(g=f==="bottom"?r.bottom+n:r.top-n-u,y=N==="start"?r.left:N==="end"?r.right-l:r.left+r.width/2-l/2,y=Math.min(Math.max(8,y),s-8-l)):(y=f==="right"?r.right+n:r.left-n-l,g=N==="start"?r.top:N==="end"?r.bottom-u:r.top+r.height/2-u/2,g=Math.min(Math.max(8,g),Math.max(8,c-8-u))),e.style.top=`${Math.round(g)}px`,e.style.left=`${Math.round(y)}px`,e.dataset.side=f}var nd=`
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
`;var mt=j(ce(),1),vt=j(Q(),1);function pr({items:e,expanded:t,defaultExpanded:a,onExpandedChange:i,selected:n,defaultSelected:o=null,onSelect:r,guides:s=!0,emptyText:c=E("aui.empty"),"aria-label":l,"aria-labelledby":u,className:p}){let d=(0,mt.useId)(),f=(0,mt.useRef)(null),k=(0,mt.useRef)(new Map),{roots:N,byId:g}=(0,mt.useMemo)(()=>od(e),[e]),[y,R]=(0,mt.useState)(()=>Array.isArray(a)?a:[]),I=t!==void 0?Array.isArray(t)?t:[]:y,M=(0,mt.useMemo)(()=>new Set(I.map(String)),[I]),[B,q]=(0,mt.useState)(o),b=n!==void 0?n:B,[C,x]=(0,mt.useState)(null),S=(0,mt.useRef)(new Set),D=(0,mt.useMemo)(()=>{let V=[],P=O=>{for(let G of O)V.push(G),G.kids&&M.has(G.id)&&P(G.kids)};return P(N),V},[N,M]),_=D.filter(V=>!V.node.disabled),m=(V,P)=>{if(M.has(V)===P)return;let O=P?[...I,V]:I.filter(G=>String(G)!==V);t===void 0&&R(O),i?.(O)},v=V=>{let P=V.filter(G=>!M.has(G));if(!P.length)return;let O=[...I,...P];t===void 0&&R(O),i?.(O)},F=V=>{V.node.disabled||(n===void 0&&q(V.id),r?.(V.id,V.node))},h=V=>{V&&k.current.get(V)?.focus()},T=(_.find(V=>V.id===C)??_.find(V=>V.id===b)??_[0])?.id;(0,mt.useEffect)(()=>{let V=document.activeElement;if(!V||!f.current?.contains(V)||V.getAttribute("role")!=="treeitem")return;let P=V.dataset.id,O=new Set(D.map(G=>G.id));if(!(P&&O.has(P))){for(;P&&!O.has(P);)P=g.get(P)?.parent;P&&h(P)}},[D,g]);let L=(0,mt.useRef)({text:"",at:0}),z=(V,P)=>{let O=Date.now(),G=L.current;G.text=O-G.at>700?V:G.text+V,G.at=O;let w=G.text.toLocaleLowerCase(),W=[...w].every(ee=>ee===w[0]),J=W?w[0]:w,Z=W?P+1:P;for(let ee=0;ee<_.length;ee++){let K=_[(Z+ee+_.length)%_.length];if(String(K.node.label??"").trimStart().toLocaleLowerCase().startsWith(J))return h(K.id)}},H=V=>{let P=V.target;if(P.getAttribute("role")!=="treeitem"||V.ctrlKey||V.metaKey||V.altKey)return;let O=g.get(P.dataset.id??"");if(!O)return;let G=_.indexOf(O),w=f.current?getComputedStyle(f.current).direction==="rtl":!1,W=w?"ArrowLeft":"ArrowRight",J=w?"ArrowRight":"ArrowLeft",Z=O.kids!==null&&M.has(O.id),ee=!0;switch(V.key){case"ArrowDown":h(_[G+1]?.id);break;case"ArrowUp":h(G>0?_[G-1].id:void 0);break;case"Home":h(_[0]?.id);break;case"End":h(_[_.length-1]?.id);break;case W:O.kids&&!O.node.disabled&&(Z?h(O.kids.find(K=>!K.node.disabled)?.id):m(O.id,!0));break;case J:Z?m(O.id,!1):h(O.parent??void 0);break;case"Enter":F(O),O.kids&&!O.node.disabled&&m(O.id,!Z);break;case" ":F(O);break;case"*":{let K=O.parent?g.get(O.parent)?.kids??[]:N;v(K.filter(le=>le.kids&&!le.node.disabled).map(le=>le.id));break}default:V.key.length===1&&/\S/.test(V.key)?z(V.key,G):ee=!1}ee&&V.preventDefault()},$=V=>V.map(P=>{let O=P.kids!==null,G=O&&M.has(P.id);G&&S.current.add(P.id);let w=!!P.node.disabled,W=`${d}-l${P.n}`,J=`${d}-m${P.n}`,Z=G&&P.node.openIcon!=null?P.node.openIcon:P.node.icon;return(0,vt.jsxs)("li",{ref:ee=>{ee?k.current.set(P.id,ee):k.current.delete(P.id)},role:"treeitem",className:"ui-tvc__item","data-id":P.id,"aria-level":P.depth+1,"aria-posinset":P.pos,"aria-setsize":P.size,"aria-expanded":O?G:void 0,"aria-selected":P.id===b,"aria-disabled":w||void 0,"aria-labelledby":W,"aria-describedby":P.node.meta!=null?J:void 0,tabIndex:P.id===T?0:-1,onFocus:ee=>{ee.target===ee.currentTarget&&x(P.id)},children:[(0,vt.jsxs)("div",{className:"ui-tvc__row",style:{"--ui-tvc-d":P.depth},onMouseDown:w?ee=>ee.preventDefault():void 0,onClick:()=>{w||(F(P),O&&m(P.id,!G))},children:[(0,vt.jsx)("span",{className:"ui-tvc__chev","aria-hidden":"true",onClick:O?ee=>{ee.stopPropagation(),w||m(P.id,!G)}:void 0,children:O&&(0,vt.jsx)(rd,{})}),Z!=null&&(0,vt.jsx)("span",{className:"ui-tvc__icon","aria-hidden":"true",children:Z}),(0,vt.jsx)("span",{className:"ui-tvc__label",id:W,dir:"auto",title:P.node.label,children:P.node.label}),P.node.meta!=null&&(0,vt.jsx)("span",{className:"ui-tvc__meta",id:J,dir:"auto",children:P.node.meta})]}),O&&(0,vt.jsx)("div",{className:"ui-tvc__fold","data-open":G||void 0,children:(0,vt.jsx)("ul",{role:"group",className:"ui-tvc__group",style:{"--ui-tvc-d":P.depth+1},children:(G||S.current.has(P.id))&&(P.kids.length?$(P.kids):(0,vt.jsx)("li",{role:"none",className:"ui-tvc__empty",style:{"--ui-tvc-d":P.depth+1},children:c}))})})]},P.id)});return(0,vt.jsxs)("ul",{ref:f,role:"tree","aria-label":l,"aria-labelledby":u,className:["ui-tvc",p].filter(Boolean).join(" "),"data-guides":s||void 0,onKeyDown:H,children:[(0,vt.jsx)("style",{href:"ui-tree-view-clean",precedence:"default",children:sd}),$(N)]})}function od(e){let t=new Map,a=0,i=(n,o,r)=>{let s=[];for(let c of Array.isArray(n)?n:[]){if(!c||c.id==null)continue;let l=String(c.id);if(t.has(l))continue;let u={node:c,id:l,n:a++,depth:o,parent:r,pos:0,size:0,kids:null};t.set(l,u),s.push(u)}return s.forEach((c,l)=>{c.pos=l+1,c.size=s.length,c.kids=Array.isArray(c.node.children)?i(c.node.children,o+1,c.id):null}),s};return{roots:i(e,0,null),byId:t}}var rd=()=>(0,vt.jsx)("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:(0,vt.jsx)("path",{d:"M9 6c0 0 6 4.42 6 6s-6 6-6 6",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})}),sd=`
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
`;var xe=j(ce(),1);var Ve=j(ce(),1);var ri=j(ce(),1),ye=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Ca=(e,t,a)=>typeof e?.animate=="function"?e.animate(t,a):null,Mn=".ui-dmc__panel, .ui-popc, .ui-tipc, .ui-bcrc__menu, .ob-menu, .ob-prompt",Nn=".ob-sheet, .ob-scrim",oi=".ob-etapa",Cn="cubic-bezier(0.4, 0, 0.7, 0.4)",hr="cubic-bezier(0.22, 1, 0.36, 1)",cd=".ob-app, .ob-shell, .ob-shell__detail",fr={top:"0 4px",bottom:"0 -4px",left:"4px 0",right:"-4px 0"},Tn=new WeakMap;function Ti(e){let t=e.cloneNode(!0),a=[e,...e.querySelectorAll("*")],i=[t,...t.querySelectorAll("*")];a.forEach((n,o)=>{"value"in n&&n.localName!=="button"&&n.localName!=="li"&&(i[o].value=n.value),n.checked&&(i[o].checked=!0)}),t.rolar=()=>a.forEach((n,o)=>{Tn.get(n)&&(i[o].scrollTop=Tn.get(n))});for(let n of[t,...t.querySelectorAll("[id]")])n.removeAttribute("id");for(let n of t.querySelectorAll(".ob-traco :is(line, circle)"))n.style.stroke="currentColor";return t.setAttribute("aria-hidden","true"),t.setAttribute("data-copia",""),t.inert=!0,t}function Si(e,t,a,i=Cn){let n=Ca(e,t,{duration:a,easing:i,fill:"forwards"}),o=()=>e.remove();if(!n)return o();n.onfinish=o,setTimeout(o,a*3)}function ud(e,t){let a=Ti(e);t.appendChild(a),a.hasAttribute("popover")&&"showPopover"in a&&a.showPopover(),a.rolar(),Si(a,[{opacity:1,translate:"0 0",scale:1},{opacity:0,translate:fr[e.dataset.side]??fr.bottom,scale:.98}],e.matches(".ui-tipc")?110:160)}var $a=new WeakMap;function ld(e,t){let a=Ti(e),i=e.matches(".ob-scrim");t.appendChild(a),a.rolar();let n=$a.get(e);Si(a,i?[{opacity:e.style.opacity||1},{opacity:0}]:[{translate:e.style.translate||"0 0"},{translate:"0 105%"}],n?.ms??(i?240:260),n?.curva)}function En(e,t){let a=Ti(e),i=a.querySelector(".ob-step"),n=(e.matches(oi)?e:t).classList.contains("ob-touch");t.appendChild(a),a.rolar(),i&&(i.style.setProperty("animation","none","important"),n?Ca(i,[{translate:"0 0"},{translate:"0 calc(100% + 48px)"}],{duration:260,easing:Cn,fill:"forwards"}):Ca(i,[{opacity:1,scale:1},{opacity:0,scale:.98}],{duration:150,easing:"ease-in",fill:"forwards"}));for(let o of a.children)!o.matches(".ob-etapa__rola")&&!a.matches(".ob-etapa__rola")&&(o.style.animation="none",Ca(o,[{opacity:1},{opacity:0}],{duration:n?240:180,easing:Cn,fill:"forwards"}));Si(a,[{visibility:"visible"},{visibility:"visible"}],n?260:180)}function dd(e,t,a){let i=Ti(e);t.insertBefore(i,a&&a.parentNode===t?a:null);let n=i.offsetWidth,o=parseFloat(getComputedStyle(t).columnGap)||0;i.style.overflow="hidden",i.style.minWidth="0",Si(i,[{width:n+"px",opacity:1,scale:1},{opacity:0,offset:.6},{width:"0px",paddingInline:"0px",marginInlineEnd:-o+"px",opacity:0,scale:.9}],220)}var mr=e=>Ca(e,e.matches(".ob-topo, .ob-appbar")?[{opacity:0},{opacity:1}]:[{opacity:0,translate:"0 12px"},{opacity:1,translate:"0 0"}],{duration:320,easing:hr});function pd(e){if(ye())return;let t=new Set(e.filter(i=>[...i.removedNodes].some(n=>n.nodeType===1&&!n.matches(Mn+", "+Nn)&&!n.hasAttribute("data-copia"))).map(i=>i.target)),a=e.some(i=>[...i.addedNodes].some(n=>n.nodeType===1&&n.matches(".ui-tipc[data-instant]")));for(let i of e){let n=i.target;if(n.isConnected){if(i.type==="attributes"){if(n.getAttribute("aria-selected")==="true"&&i.oldValue!=="true"&&n.matches(".ob-item"))for(let o of n.closest(".ob-shell")?.querySelector(".ob-shell__detail")?.children??[])o.getAnimations?.().length||mr(o);continue}if(t.has(n)&&n.matches?.(cd))for(let o of i.addedNodes)o.nodeType===1&&o.isConnected&&!o.hasAttribute("data-copia")&&!o.matches(Mn+", "+Nn+", .ob-tabbar, .ui-dlgc, style, script")&&mr(o);for(let o of i.removedNodes)o.nodeType!==1||o.isConnected||o.hasAttribute("data-copia")||(o.matches(Mn)?a&&o.matches(".ui-tipc")||ud(o,n):o.matches(Nn)?ld(o,n):o.matches(oi)?En(o,n):o.querySelector(oi)?En(o.querySelector(oi),n):o.matches(".ob-etapa__rola")&&n.matches(oi)?En(o,n):o.matches(".ui-tagc__chip")&&dd(o,n,i.nextSibling));for(let o of i.addedNodes)o.nodeType!==1||o.localName!=="svg"||!o.isConnected||!n.closest("button")||n.closest(".ob-item, .ob-nav, .ob-conta")||e.some(r=>r.target===n&&[...r.removedNodes].some(s=>s.localName==="svg"))&&Ca(o,[{opacity:0,scale:.5},{opacity:1,scale:1}],{duration:260,easing:hr})}}}typeof MutationObserver=="function"&&typeof document=="object"&&!globalThis.__obMovimento&&(globalThis.__obMovimento=new MutationObserver(pd),globalThis.__obMovimento.observe(document,{childList:!0,subtree:!0,attributes:!0,attributeOldValue:!0,attributeFilter:["aria-selected"]}),document.addEventListener("scroll",e=>{e.target!==document&&Tn.set(e.target,e.target.scrollTop)},{capture:!0,passive:!0}));function si(...e){let t=(0,ri.useRef)(null),a=(0,ri.useRef)(!0);return(0,ri.useLayoutEffect)(()=>{if(a.current){a.current=!1;return}ye()||Ca(t.current,[{opacity:0,filter:"blur(5px)"},{opacity:1,filter:"blur(0)"}],{duration:280,easing:"ease-out"})},e),t}function Wa(e,t=document.activeElement){if(typeof document.startViewTransition!="function"||document.visibilityState!=="visible"||ye())return e();let a=!1,i=()=>{a||(a=!0,e())};setTimeout(i,200);let n=document.documentElement,o=t&&t!==document.body&&t!==n?t.getBoundingClientRect():null;if(o?.width){let c=o.left+o.width/2,l=o.top+o.height/2;n.style.setProperty("--theme-x",c+"px"),n.style.setProperty("--theme-y",l+"px"),n.style.setProperty("--theme-r",Math.hypot(Math.max(c,innerWidth-c),Math.max(l,innerHeight-l))+"px"),n.dataset.themeCircling=""}else delete n.dataset.themeCircling;let r=document.startViewTransition(()=>(i(),new Promise(c=>setTimeout(c,30)))),s=Wa.vez=r;r.finished.catch(()=>{}).finally(()=>{Wa.vez===s&&delete n.dataset.themeCircling});for(let c of[r.ready,r.finished,r.updateCallbackDone])c.catch(()=>{})}var Se=j(Q(),1),fd=["sm","md","lg"],Ai=e=>e!=null&&typeof e!="boolean"&&e!=="",gr=340,br=240,md=360,vr="cubic-bezier(0.3, 0.8, 0.3, 1)",xr=24,ci=8,hd=300,gd=()=>(0,Se.jsx)("span",{className:"ui-selc__chevron","aria-hidden":"true",children:(0,Se.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:(0,Se.jsx)("path",{d:"m7 9.500 5 5 5-5"})})});function yr({options:e,value:t,defaultValue:a=null,onChange:i,placeholder:n,label:o,hint:r,error:s,optional:c=!1,size:l="md",disabled:u=!1,name:p,required:d,id:f,className:k,"aria-label":N,ref:g}){de();let y=Array.isArray(e)?e:[],R=(0,Ve.useId)(),I=f??R+"-trigger",M=R+"-list",B=R+"-label",q=R+"-message",b=ne=>R+"-option-"+ne,C=n??E("aui.choose"),[x,S]=(0,Ve.useState)(a),D=t!==void 0?t:x,_=y.findIndex(ne=>ne.value===D),m=y[_]??null,[v,F]=(0,Ve.useState)(!1),[h,T]=(0,Ve.useState)(!1),[L,z]=(0,Ve.useState)(-1),[H,$]=(0,Ve.useState)(null),[V,P]=(0,Ve.useState)(null),[O,G]=(0,Ve.useState)(null),w=(0,Ve.useRef)(null),W=(0,Ve.useRef)(null),J=(0,Ve.useRef)(null),Z=(0,Ve.useRef)({texto:"",em:0}),ee=(0,Ve.useRef)(0),K=(0,Ve.useRef)(null),le=!!s,He=Ai(s)?s:Ai(r)?r:null,Ue=ne=>ne>=0&&ne<y.length&&!y[ne].disabled,ae=(ne,pe)=>{for(let ge=ne+pe;ge>=0&&ge<y.length;ge+=pe)if(Ue(ge))return ge;return ne},ie=()=>ae(-1,1),se=()=>{let ne=ae(y.length,-1);return ne===y.length?-1:ne},Fe=()=>{u||!y.length||(clearTimeout(ee.current),h&&(K.current?.cancel(),$(null)),T(!1),z(Ue(_)?_:ie()),F(!0))},ct=()=>{K.current&&(K.current.onfinish=null),clearTimeout(ee.current),F(!1),T(!1),$(null),G(null),P(null)},Ee=(ne=!0)=>{clearTimeout(ee.current),ne&&w.current?.focus({preventScroll:!0});let pe=W.current;if(!pe||ye())return ct();T(!0);let ge=pe.offsetHeight;K.current?.cancel(),K.current=pe.animate([{height:ge+"px"},{height:w.current.offsetHeight+"px"}],{duration:br,easing:vr,fill:"forwards"}),K.current.onfinish=ct,ee.current=setTimeout(ct,br*2.5)},Oe=ne=>{if(!Ue(ne)||h)return;let pe=y[ne],ge=pe.value!==D;if(t===void 0&&S(pe.value),ge&&i?.(pe.value,pe),!!v){if(z(ne),w.current?.focus({preventScroll:!0}),clearTimeout(ee.current),!ge||ye())return Ee();ee.current=setTimeout(Ee,md)}};(0,Ve.useEffect)(()=>()=>clearTimeout(ee.current),[]);let bt=(ne=!1)=>{let pe=w.current,ge=W.current;if(!pe||!ge)return;let U=pe.currentCSSZoom??1,te=pe.closest("[data-janela]")?.getBoundingClientRect(),re=Da=>({top:Da.top/U,bottom:Da.bottom/U,left:Da.left/U,right:Da.right/U}),fe={...re(pe.getBoundingClientRect()),width:pe.offsetWidth,height:pe.offsetHeight},Ae=re({top:Math.max(0,te?.top??0),bottom:Math.min(window.innerHeight,te?.bottom??1/0),left:Math.max(0,te?.left??0),right:Math.min(window.innerWidth,te?.right??1/0)}),ot=fe.height+J.current.scrollHeight,na=Ae.bottom-fe.top-ci,Ma=fe.bottom-Ae.top-ci,Pa=na<Math.min(ot,fe.height+160)&&Ma>na,Ia=Math.max(fe.width,180),yo=Math.min(ot,fe.height+hd,Math.max(fe.height+120,Pa?Ma:na));$(Da=>({sobe:Pa,width:Ia,height:yo,rosto:fe.height,rolavel:ot>yo+1&&(ne||ye()||!!Da?.rolavel),left:Math.max(Ae.left+ci,fe.left+Ia<=Ae.right-ci?fe.left:Math.min(fe.right,Ae.right-ci)-Ia),...Pa?{bottom:window.innerHeight/U-fe.bottom}:{top:fe.top}}))};(0,Ve.useLayoutEffect)(()=>{if(!v||h)return;let ne=W.current;ne&&"showPopover"in ne&&!ne.matches(":popover-open")&&ne.showPopover(),bt();let pe=ge=>{ge?.target instanceof Node&&ne?.contains(ge.target)||bt()};return window.addEventListener("resize",pe),window.addEventListener("scroll",pe,!0),()=>{window.removeEventListener("resize",pe),window.removeEventListener("scroll",pe,!0)}},[v,h]);let Et=!!H;(0,Ve.useLayoutEffect)(()=>{if(!v||!Et||ye())return;K.current=W.current.animate([{height:H.rosto+"px"},{height:H.height+"px"}],{duration:gr,easing:vr});let ne=setTimeout(()=>bt(!0),gr);return()=>clearTimeout(ne)},[v,Et]),(0,Ve.useEffect)(()=>{if(!v)return;let ne=pe=>{!w.current?.contains(pe.target)&&!W.current?.contains(pe.target)&&Ee(!1)};return document.addEventListener("pointerdown",ne,!0),()=>document.removeEventListener("pointerdown",ne,!0)},[v]),(0,Ve.useLayoutEffect)(()=>{if(!v)return;let ne=re=>J.current?.querySelector(`[data-index="${re}"]`),pe=ne(_),ge=ne(L);pe&&P(pe.offsetTop+(pe.offsetHeight-xr)/2),G(ge?{top:ge.offsetTop,height:ge.offsetHeight}:null);let U=J.current,te=H?H.height-H.rosto:0;ge&&te&&(ge.offsetTop<U.scrollTop?U.scrollTop=ge.offsetTop-2:ge.offsetTop+ge.offsetHeight>U.scrollTop+te&&(U.scrollTop=ge.offsetTop+ge.offsetHeight-te+10))},[v,Et,L,_]);let Ct=ne=>{let pe=Date.now(),ge=Z.current;ge.texto=pe-ge.em>700?ne:ge.texto+ne,ge.em=pe;let U=ge.texto.toLowerCase(),te=v?L:_,re=y.length;for(let fe=0;fe<re;fe++){let Ae=(fe+te+(U.length===1?1:0)+re)%re;if(Ue(Ae)&&String(y[Ae].label).toLowerCase().startsWith(U))return v?z(Ae):Oe(Ae)}},ka=ne=>{if(u)return;let pe=ne.key.length===1&&!ne.metaKey&&!ne.ctrlKey&&!ne.altKey;if(!v||h){["ArrowDown","ArrowUp","Enter"," "].includes(ne.key)?(ne.preventDefault(),Fe()):pe&&Ct(ne.key);return}let ge={ArrowDown:()=>z(U=>ae(U,1)),ArrowUp:()=>z(U=>ae(U,-1)),Home:()=>z(ie()),PageUp:()=>z(ie()),End:()=>z(se()),PageDown:()=>z(se()),Enter:()=>Oe(L),Escape:()=>{ne.stopPropagation(),Ee()}}[ne.key];ge?(ne.preventDefault(),ge()):ne.key===" "?(ne.preventDefault(),Date.now()-Z.current.em<700?Ct(" "):Oe(L)):ne.key==="Tab"?Ee(!1):pe&&Ct(ne.key)},ia=(0,Se.jsxs)(Se.Fragment,{children:[m?.icon&&(0,Se.jsx)("span",{className:"ui-selc__icon","aria-hidden":"true",children:m.icon}),(0,Se.jsx)("span",{className:"ui-selc__value","data-empty":m?void 0:"",title:typeof m?.label=="string"?m.label:void 0,children:m?m.label:C}),(0,Se.jsx)(gd,{})]});return(0,Se.jsxs)("div",{className:["ui-selc",k].filter(Boolean).join(" "),"data-size":fd.includes(l)?l:"md","data-open":v&&!h||void 0,"data-invalid":le||void 0,"data-disabled":u||void 0,children:[o!=null&&(0,Se.jsxs)("div",{className:"ui-selc__head",children:[(0,Se.jsx)("label",{className:"ui-selc__label",id:B,htmlFor:I,children:o}),c&&(0,Se.jsx)("span",{className:"ui-selc__optional",children:E("aui.optional")})]}),(0,Se.jsx)("button",{ref:ne=>{w.current=ne,typeof g=="function"?g(ne):g&&(g.current=ne)},id:I,type:"button",className:"ui-selc__trigger",role:"combobox","aria-haspopup":"listbox","aria-expanded":v&&!h,"aria-controls":M,"aria-activedescendant":v&&L>=0?b(L):void 0,"aria-label":N,"aria-labelledby":N?void 0:o!=null?B+" "+I:void 0,"aria-describedby":He?q:void 0,"aria-invalid":le||void 0,"aria-required":d||void 0,disabled:u,onClick:()=>v&&!h?Ee():Fe(),onKeyDown:ka,children:ia}),p&&(0,Se.jsx)("input",{type:"hidden",name:p,value:D??""}),v&&(0,Se.jsxs)("div",{ref:W,className:"ui-selc__list",popover:"manual","data-up":H?.sobe||void 0,"data-saindo":h||void 0,"data-rolavel":H?.rolavel&&!h||void 0,style:H?{top:H.top,bottom:H.bottom,left:H.left,width:H.width,height:H.height}:{visibility:"hidden"},onPointerDown:ne=>ne.preventDefault(),children:[(0,Se.jsx)("div",{className:"ui-selc__rosto","aria-hidden":"true",style:{height:H?.rosto},onClick:()=>Ee(),children:ia}),(0,Se.jsx)("div",{ref:J,className:"ui-selc__rola",id:M,role:"listbox","aria-labelledby":o!=null?B:void 0,"aria-label":o==null?N??C:void 0,children:(0,Se.jsxs)("span",{className:"ui-selc__corpo",role:"presentation",children:[(0,Se.jsx)("span",{className:"ui-selc__trilho","aria-hidden":"true"}),(0,Se.jsx)("span",{className:"ui-selc__marca","aria-hidden":"true","data-fora":V===null||_<0||void 0,style:{height:xr,transform:`translateY(${V??0}px)`}}),O&&(0,Se.jsx)("span",{className:"ui-selc__glow","aria-hidden":"true",style:{transform:`translateY(${O.top}px)`,height:O.height}}),y.map((ne,pe)=>(0,Se.jsxs)("span",{id:b(pe),className:"ui-selc__option",role:"option","data-index":pe,"aria-selected":pe===_,"aria-disabled":ne.disabled||void 0,onPointerMove:()=>Ue(pe)&&!h&&pe!==L&&z(pe),onClick:()=>Oe(pe),children:[ne.icon&&(0,Se.jsx)("span",{className:"ui-selc__icon","aria-hidden":"true",children:ne.icon}),(0,Se.jsxs)("span",{className:"ui-selc__text",children:[(0,Se.jsx)("span",{className:"ui-selc__option-label",children:ne.label}),ne.description&&(0,Se.jsx)("span",{className:"ui-selc__option-hint",children:ne.description})]})]},ne.value))]})})]}),He&&(0,Se.jsx)("p",{className:"ui-selc__message",id:q,"aria-live":Ai(s)?"polite":void 0,children:He},Ai(s)?"error":"hint")]})}var Mt=j(ce(),1);var Lt=j(Q(),1),fa=10,pa=12,_r=13,bd=620,ja=(e,t,a)=>e+(t-e)*a,ta=(e,t,a)=>Math.min(a,Math.max(t,e)),vd=e=>1-(1-e)**4;function xd(e,t,a){let i=e.length,n=[];for(let o=0;o<i;o++){let r=o?pa+fa:0,s=0,c=0;for(;o+s<i&&(!s||c+e[o+s]+s*fa<=t-r-(o+s+1<i?pa+fa:0));)c+=e[o+s++];let l=o+s>=i,u=(t-r-(l?0:pa+fa)-c-(s-1)*fa)/s,p=r,d=e.map((f,k)=>{if(k<o)return{x:0,w:pa,h:pa,s:k===o-1?1:0};if(k>=o+s)return{x:t-pa,w:pa,h:pa,s:k===o+s?1:0};let N={x:p,w:f+u,h:a,s:1};return p+=N.w+fa,N});if(n.push(Object.assign(d,{n:s})),l)break}return n}function yd({options:e,current:t,onPick:a,size:i,kind:n,disabled:o,className:r,aoCaber:s,...c}){let l=(0,Mt.useRef)(null),u=(0,Mt.useRef)(null);u.current??(u.current={p:0,alvo:0,L:[],nat:[],W:0,H:0,anim:0,roda:0,dedo:null,arrastou:!1});let p=e.findIndex(b=>b.value===t),d=(0,Mt.useRef)(null);d.current={options:e,ativo:p,onPick:a,aoCaber:s};let f=()=>[...l.current.querySelectorAll(":scope > .ob-fil__opt")],k=()=>u.current.L.length-1,N=()=>{let{L:b,nat:C,W:x,H:S,p:D}=u.current,_=x-2*(pa+fa);if(!b.length)return;let m=ta(D,0,k()),v=Math.floor(m),F=Math.min(k(),v+1),h=m-v,T=D<0?-D*26:D>k()?(k()-D)*26:0;f().forEach((L,z)=>{let H=b[v][z],$=b[F][z];if(!H||!$)return;let V=ja(H.w,$.w,h),P=ja(H.h,$.h,h),O=ja(H.s,$.s,h),G=ta(V/C[z],0,1),w=L.firstElementChild,W=ta(V/Math.min(C[z],_),0,1);L.style.width=`${V}px`,L.style.height=`${P}px`,L.style.transform=`translate(${ja(H.x,$.x,h)+T}px, ${(S-P)/2}px) scale(${O})`,L.style.opacity=O<.02?"0":"1",L.style.pointerEvents=O<.5?"none":"",L.toggleAttribute("data-bolinha",W<.5),w.style.transform=`translate(-50%, -50%) scale(${G})`,w.style.opacity=ta((W-.5)/.4,0,1)})},g=(b,C)=>{let x=u.current,S=x.p,D=performance.now();if(x.alvo=ta(b,0,k()),cancelAnimationFrame(x.anim),C||ye()||S===x.alvo){x.p=x.alvo,N();return}let _=m=>{let v=ta((m-D)/bd,0,1);x.p=ja(S,x.alvo,vd(v)),N(),v<1&&(x.anim=requestAnimationFrame(_))};x.anim=requestAnimationFrame(_)},y=(b,C)=>{let x=u.current,S=Math.round(x.alvo),D=x.L[S]?.n??1;if(b<0)return g(S,C);let _=ta(b-1,0,k()),m=b<_+(x.L[_]?.n??1);g(b>S&&b<S+D-1?S:m?_:b,C)};(0,Mt.useLayoutEffect)(()=>{let b=l.current,C=u.current,x=()=>{let _=b.clientWidth,m=b.clientHeight,v=f().map(T=>T.firstElementChild.offsetWidth+2*_r);if(!_||!v.length)return;let F=parseFloat(getComputedStyle(b).getPropertyValue("--ob-fil-px"))||14;if(v.reduce((T,L)=>T+L-2*_r+2*F,0)+(v.length-1)*fa<=_)return d.current.aoCaber();if(_===C.W&&m===C.H&&v.join()===C.nat.join())return;let h=!C.L.length;Object.assign(C,{W:_,H:m,nat:v,L:xd(v,_,m)}),C.alvo=ta(Math.round(C.alvo),0,k()),h?y(d.current.ativo,!0):g(C.alvo,!0)};x();let S=0,D=new ResizeObserver(()=>{cancelAnimationFrame(S),S=requestAnimationFrame(x)});return D.observe(b),f().forEach(_=>D.observe(_.firstElementChild)),()=>{D.disconnect(),cancelAnimationFrame(S),cancelAnimationFrame(C.anim),clearTimeout(C.roda)}},[e.map(b=>b.value).join(`
`)]);let R=(0,Mt.useRef)(t);(0,Mt.useLayoutEffect)(()=>{R.current!==t&&(R.current=t,y(p),l.current.contains(document.activeElement)&&f()[p]?.focus({preventScroll:!0}))},[t]),(0,Mt.useEffect)(()=>{let b=l.current,C=u.current,x=()=>{let v=ta(Math.floor(C.p),0,k());return(C.L[v]?.[v]?.w??90)+fa},S=v=>{C.arrastou=!1,!(v.button||o)&&(C.dedo={id:v.pointerId,x:v.clientX,u:v.clientX,t:v.timeStamp,v:0,anda:!1})},D=v=>{let F=C.dedo;if(!F||F.id!==v.pointerId)return;if(!F.anda){if(Math.abs(v.clientX-F.x)<6)return;F.anda=C.arrastou=!0,F.u=v.clientX,cancelAnimationFrame(C.anim);try{b.setPointerCapture(F.id)}catch{}}let h=v.clientX-F.u,T=C.p<0||C.p>k();F.v=ja(F.v,h/Math.max(1,v.timeStamp-F.t),.5),F.u=v.clientX,F.t=v.timeStamp,C.p=ta(C.p-h/x()/(T?3:1),-.7,k()+.7),N()},_=v=>{let F=C.dedo;!F||F.id!==v.pointerId||(C.dedo=null,F.anda&&g(Math.round(C.p-(v.timeStamp-F.t>80?0:F.v*2.2))))},m=v=>{let F=Math.abs(v.deltaX)>Math.abs(v.deltaY)?v.deltaX:v.shiftKey?v.deltaY:0;!F||o||(v.preventDefault(),cancelAnimationFrame(C.anim),C.p=ta(C.p+F/x(),-.3,k()+.3),N(),clearTimeout(C.roda),C.roda=setTimeout(()=>g(Math.round(C.p)),130))};return b.addEventListener("pointerdown",S),b.addEventListener("pointermove",D),b.addEventListener("pointerup",_),b.addEventListener("pointercancel",_),b.addEventListener("wheel",m,{passive:!1}),()=>{b.removeEventListener("pointerdown",S),b.removeEventListener("pointermove",D),b.removeEventListener("pointerup",_),b.removeEventListener("pointercancel",_),b.removeEventListener("wheel",m)}},[o]);let I=(b,C)=>{if(!u.current.arrastou){if(b.detail&&b.currentTarget.hasAttribute("data-bolinha")){let x=Math.round(u.current.alvo),S=u.current.L[x].n;return g(C<x?x-S:x+Math.max(1,S-1))}a(e[C])}},M=b=>{let C=e.filter(m=>!m.disabled),x=C.findIndex(m=>m.value===t),S=C.length;if(!S||o)return;let D={ArrowRight:1,ArrowLeft:-1,...n==="tabs"?{}:{ArrowDown:1,ArrowUp:-1}}[b.key],_=D?C[(x+D+S)%S]:b.key==="Home"?C[0]:b.key==="End"?C[S-1]:null;_&&(b.preventDefault(),_.value===t?y(p):a(_),f()[e.indexOf(_)]?.focus({preventScroll:!0}))},B=n==="tabs",q=p>=0?p:e.findIndex(b=>!b.disabled);return(0,Lt.jsx)("div",{ref:l,className:["ob-fil",r].filter(Boolean).join(" "),"data-size":i,"data-disabled":o||void 0,role:B?"tablist":"radiogroup","aria-disabled":o||void 0,onKeyDown:M,...c,children:e.map((b,C)=>(0,Lt.jsx)("button",{type:"button",className:"ob-fil__opt",role:B?"tab":"radio","aria-checked":B?void 0:C===p,"aria-selected":B?C===p:void 0,"aria-controls":B?b.controls:void 0,"aria-label":b.ariaLabel,"data-active":C===p||void 0,disabled:b.disabled||o,tabIndex:C===q?0:-1,onClick:x=>I(x,C),onFocus:x=>x.currentTarget.matches(":focus-visible")&&y(C),children:(0,Lt.jsxs)("span",{className:"ob-fil__txt",children:[b.icon,(b.label??!b.icon)!==!1&&(0,Lt.jsx)("span",{className:"ob-fil__nome",children:b.label??String(b.value)}),b.count!=null&&b.count!==""&&(0,Lt.jsx)("small",{children:b.count}),b.badge]})},String(b.value)))})}function Va(e){let{options:t,value:a,defaultValue:i,onChange:n,variant:o,fullWidth:r,size:s="md",kind:c="radio",disabled:l=!1,className:u}=e,p=!r&&o!=="tray"&&o!=="underline",d=(Array.isArray(t)?t:[]).filter((M,B,q)=>M&&M.value!=null&&q.findIndex(b=>b&&b.value===M.value)===B),[f,k]=(0,Mt.useState)(()=>i??d.find(M=>!M.disabled)?.value),[N,g]=(0,Mt.useState)(!1),y=(0,Mt.useRef)(null),R=a!==void 0?a:f,I=M=>{M!==R&&(a===void 0&&k(M),n?.(M))};return(0,Mt.useLayoutEffect)(()=>{if(!p||N)return;let M=y.current?.previousElementSibling?.querySelector?.(".ui-segc__scroller");if(!M)return;let B=()=>{M.clientWidth&&M.scrollWidth>M.clientWidth+1&&g(!0)};B();let q=new ResizeObserver(B);return q.observe(M),q.observe(M.firstElementChild),()=>q.disconnect()}),p?N?(0,Lt.jsx)(yd,{options:d,current:R,onPick:M=>!M.disabled&&I(M.value),size:s,kind:c,disabled:l,className:u,"aria-label":e["aria-label"],"aria-labelledby":e["aria-labelledby"],aoCaber:()=>g(!1)}):(0,Lt.jsxs)(Lt.Fragment,{children:[(0,Lt.jsx)(_n,{...e,value:R,onChange:I}),(0,Lt.jsx)("i",{ref:y,hidden:!0})]}):(0,Lt.jsx)(_n,{...e})}var Sa=j(ce(),1),Ta=j(Q(),1);function kr(e){let{items:t,size:a="md",variant:i="buttons",disabled:n=!1,"aria-label":o,"aria-labelledby":r,className:s}=e,c=e.type==="single",l=(0,Sa.useMemo)(()=>{let b=new Set;return(Array.isArray(t)?t:[]).filter(C=>!C||C.value==null||b.has(String(C.value))?!1:(b.add(String(C.value)),!0))},[t]),u=a==="sm"||a==="lg"?a:"md",p=i==="tray"?"tray":"buttons",[d,f]=(0,Sa.useState)(()=>wr(e.defaultValue)),k=e.value!==void 0,N=k?wr(e.value):d,g=(0,Sa.useRef)(null),[y,R]=(0,Sa.useState)(null),I=b=>{let C=l.find(D=>D.value===b);if(!C||C.disabled||n)return;let x=N.includes(b),S=c?x?[]:[b]:l.map(D=>D.value).filter(D=>D===b?!x:N.includes(D));k||f(S),e.type==="single"?e.onChange?.(S[0]??null):e.onChange?.(S)},M=l.filter(b=>!b.disabled&&!n),B=M.find(b=>b.value===y)?.value??M.find(b=>N.includes(b.value))?.value??M[0]?.value,q=b=>{if(!M.length||b.altKey||b.ctrlKey||b.metaKey)return;let C=Array.from(g.current?.querySelectorAll(":scope > .ui-tglc__item:not(:disabled)")??[]),x=C.indexOf(document.activeElement);if(x<0)return;let S=g.current?getComputedStyle(g.current).direction==="rtl":!1,D=S?"ArrowLeft":"ArrowRight",_=S?"ArrowRight":"ArrowLeft",m=-1;b.key===D||b.key==="ArrowDown"?m=(x+1)%C.length:b.key===_||b.key==="ArrowUp"?m=(x-1+C.length)%C.length:b.key==="Home"?m=0:b.key==="End"&&(m=C.length-1),!(m<0)&&(b.preventDefault(),C[m].focus())};return(0,Ta.jsxs)("div",{ref:g,role:"group","aria-label":o,"aria-labelledby":r,"aria-disabled":n||void 0,className:["ui-tglc",s].filter(Boolean).join(" "),"data-size":u,"data-variant":p,"data-disabled":n||void 0,onKeyDown:q,children:[(0,Ta.jsx)("style",{href:"ui-toggle-group-clean",precedence:"default",children:_d}),l.map(b=>{let C=N.includes(b.value),x=b.label??(b.icon?null:String(b.value)),S=x==null;return(0,Ta.jsxs)("button",{type:"button",className:"ui-tglc__item","aria-pressed":C,"aria-label":b.ariaLabel,title:S?b.ariaLabel:void 0,"data-icon-only":S||void 0,disabled:b.disabled||n,tabIndex:b.value===B?0:-1,onFocus:()=>R(b.value),onClick:()=>I(b.value),children:[b.icon!=null&&(0,Ta.jsx)("span",{className:"ui-tglc__icon","aria-hidden":"true",children:b.icon}),x!=null&&(0,Ta.jsx)("span",{className:"ui-tglc__label",dir:"auto",children:x})]},String(b.value))})]})}function wr(e){return Array.isArray(e)?e.filter(t=>t!=null):e==null?[]:[e]}var _d=`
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
`;var ui="http://www.w3.org/2000/svg",An=(e,t,a,i)=>n=>{if(n<=0)return 0;if(n>=1)return 1;let o=0,r=1,s=n;for(let c=0;c<22;c++)s=(o+r)/2,3*(1-s)**2*s*e+3*(1-s)*s*s*a+s**3<n?o=s:r=s;return 3*(1-s)**2*s*t+3*(1-s)*s*s*i+s**3},wd=[An(.4,.1,.2,1),.7],kd=[An(.5,0,.2,1),.7],Md=[An(.4,0,.5,1),.55],Mr=[wd,kd,Md],Li={repouso:{comp:.18,giro:.1},espera:{comp:.27,giro:1/.6}},Nd=.5,Sn={menor:90,maior:170,passo:1.1},Ed=.15,Cd=.45,Td=0,Nr=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Sd=e=>(1-(1-Math.min(1,e))**3)/3;function Pt(e,t,{direto:a=!1,prende:i=!1,chapado:n=!1,comeco:o=0,ritmo:r=[1,1,1]}={}){let s=[],c=e.map(m=>{let v=document.createElementNS(ui,"svg"),F=document.createElementNS(ui,t().raio?"circle":"line");if(v.setAttribute("class","ob-traco"),v.setAttribute("aria-hidden","true"),v.setAttribute("focusable","false"),!n){let h=document.createElementNS(ui,"linearGradient"),T="ob-luz-"+ ++Td,L=!!t().raio;h.id=T,h.setAttribute("gradientUnits","userSpaceOnUse"),L||h.setAttribute("spreadMethod","repeat");for(let H=0;H<=12;H++){let $=H/12,V=L?(2*$-1)**2:Math.cos(Math.PI*$)**2,P=document.createElementNS(ui,"stop");P.setAttribute("offset",$.toFixed(4)),P.setAttribute("stop-color","currentColor"),P.falta=(1-Nd)*(1-V),h.append(P)}let z=document.createElementNS(ui,"defs");z.append(h),v.append(z),F.style.stroke=`url(#${T})`,s.push(h)}return v.append(F),m.append(v),F}),l=0,u=0,p=0,d=null,f="",k=0,N=0,g=0,y=0,R=0,I=0,M=-1,B=0,q=()=>!n&&(!!Li[f]&&!Nr()||B>0),b=()=>!n&&(B>0||I!==(q()?1:0)),C=()=>{let m=t();I!==M&&(M=I,s.forEach(v=>[...v.children].forEach(F=>F.setAttribute("stop-opacity",(1-I*F.falta).toFixed(3))))),c.forEach((v,F)=>{let h=Math.max(0,Math.min(1,u*c.length-F));if(v.style.visibility=h<.004?"hidden":"visible",v.setAttribute("stroke-width",m.grosso),m.raio){let T=m.centro,L=2*Math.PI*m.raio;if(v.setAttribute("cx",T),v.setAttribute("cy",T),v.setAttribute("r",m.raio),v.setAttribute("transform",`rotate(${(l%1*360-90+o).toFixed(2)} ${T} ${T})`),s[F]){let z=m.raio*Math.SQRT1_2;s[F].setAttribute("x1",T-z),s[F].setAttribute("y1",T+z),s[F].setAttribute("x2",T+z),s[F].setAttribute("y2",T-z),s[F].setAttribute("gradientTransform",`rotate(${(90-l%1*360).toFixed(2)} ${T} ${T})`)}h>.9995?v.removeAttribute("stroke-dasharray"):v.setAttribute("stroke-dasharray",(h*L).toFixed(2)+" "+L.toFixed(2))}else{if(s[F]){let z=m.comprimento+4,H=Math.max(Sn.menor,Math.min(Sn.maior,z*c.length/2));s[F].setAttribute("x1",0),s[F].setAttribute("x2",H),s[F].setAttribute("y1",0),s[F].setAttribute("y2",0),s[F].setAttribute("gradientTransform",`translate(${(R*H-F*z).toFixed(2)} 0)`)}let T=m.borda,L=m.fim??T;v.setAttribute("y1",m.alto/2),v.setAttribute("y2",m.alto/2),v.setAttribute("x1",T),v.setAttribute("x2",(T+Math.max(.01,(m.comprimento-L-T)*h+(m.fim?(L-T)*(1-h):0))).toFixed(2))}})},x=m=>{let{de:v,para:F,curva:h,dura:T}=d,L=m/T,z=h(L);if(u=v.comp+(F.comp-v.comp)*z,F.giro){let H=v.comp?Math.min(1,m/.3):1;p=v.giro+(F.giro-v.giro)*H}else{let H=v.giro*T;l=v.ini+H*Sd(L)+(F.ini-v.ini-H/3)*z,p=L>=1?0:v.giro*(1-Math.min(1,L))**2}},S=()=>{k||(g=0,k=requestAnimationFrame(_))},D=()=>{if(clearTimeout(N),d){let m=d.para;u=m.comp,l=m.giro?0:m.ini,p=0}l%=1,d=null,C(),b()&&S()},_=m=>{k=0,y++;let v=g?Math.min(.1,(m-g)/1e3):0;if(g=m,d&&(d.s+=v,x(d.s),d.s>=Math.max(d.dura,.3))){let F=d.para;if(!F.giro)return D();d=null,p=F.giro}p&&(!d||d.para.giro)&&(l+=p*v),b()&&(B=Math.max(0,B-v),R=(R+Sn.passo*v)%1,I=q()?Math.min(1,I+v/Ed):Math.max(0,I-v/Cd)),C(),(d||p||b())&&(k=requestAnimationFrame(_))};return{desenha:C,vai(m){if(m===f)return;f=m;let v=m==="cheio"?1:m==="nada"?0:Li[m]?.comp??Math.max(0,Math.min(1,m)),F=v<u?2:Li[m]?0:1,h=Mr[F][0],T=Mr[F][1]*r[F],L=l+p*T/3,z={comp:v,giro:Li[m]?.giro??0,ini:m==="nada"||i?L:Math.ceil(L-1e-6)};if(d={de:{ini:l,comp:u,giro:p},para:z,curva:h,dura:T,s:0},Nr()||document.hidden)return B=0,I=q()?1:0,D();if(B=a?.35:T,a)return D();S();let H=y;clearTimeout(N),N=setTimeout(()=>{y===H&&(B=0,I=q()?1:0,D())},600)},fim(){cancelAnimationFrame(k),clearTimeout(N),c.forEach(m=>m.parentNode.remove())}}}var ya=null,lt=null,Cr=0,Pn=0,Ln=null,zn=e=>(e??"").replace(/\s+/g," ").trim(),Ad=e=>[e,...e.querySelectorAll("*")].some(t=>t.scrollWidth>t.clientWidth+1&&t.clientWidth>0&&getComputedStyle(t).overflowX!=="visible"),Ld=(e,t)=>zn(e.textContent).includes(zn(t))&&!Ad(e);function Er(e){let t=e.getAttribute("title");e.removeAttribute("title"),e.dataset.dica=t,t&&!e.hasAttribute("aria-label")&&!e.hasAttribute("aria-labelledby")&&!zn(e.textContent)&&e.setAttribute("aria-label",t)}function Tr(e){let t=e.getBoundingClientRect(),a=lt.offsetWidth,i=lt.offsetHeight,n=10,o=8,r=t.top-n-i>=o;lt.dataset.side=r?"top":"bottom",lt.style.top=Math.round(r?t.top-n-i:t.bottom+n)+"px",lt.style.left=Math.round(Math.min(Math.max(o,t.left+t.width/2-a/2),document.documentElement.clientWidth-o-a))+"px"}function zd(){let e=ya,t=e?.dataset.dica;!t||!e.isConnected||Ld(e,t)||e.getAttribute("aria-expanded")==="true"||(lt=document.createElement("span"),lt.className="ui-tipc ob-nota",lt.setAttribute("popover","manual"),lt.setAttribute("aria-hidden","true"),Date.now()<Pn&&(lt.dataset.instant=""),lt.textContent=t,(e.closest(".ob")??document.body).appendChild(lt),lt.showPopover?.(),Tr(e))}function zi(){clearTimeout(Cr),lt&&(lt.remove(),lt=null,Pn=Date.now()+300)}function Rn(){zi(),Ln?.disconnect(),ya=null}function Rd(e){ya&&!(ya.isConnected&&ya.contains(e.target))&&Rn();let t=e.target.closest?.("[title], [data-dica]");if(!(!t||t===ya||!t.closest(".ob"))){ya&&Rn();for(let a=t;a&&a.nodeType===1;a=a.parentElement)a.hasAttribute("title")&&Er(a);e.pointerType==="touch"||t.closest(".ob-dica")||(ya=t,Ln=new MutationObserver(()=>{t.hasAttribute("title")&&(Er(t),lt&&(lt.textContent=t.dataset.dica,Tr(t)))}),Ln.observe(t,{attributes:!0,attributeFilter:["title"]}),Cr=setTimeout(zd,Date.now()<Pn?0:500))}}typeof document=="object"&&typeof document.addEventListener=="function"&&typeof MutationObserver=="function"&&!globalThis.__obDica&&(globalThis.__obDica=!0,document.addEventListener("pointerover",Rd,!0),document.documentElement?.addEventListener("pointerleave",Rn),document.addEventListener("pointerdown",zi,!0),document.addEventListener("scroll",zi,!0),document.addEventListener("keydown",zi,!0));var In="data-ponteiro",Pd=["Shift","Control","Alt","Meta","CapsLock"];if(typeof document<"u"){let e=document.documentElement;e.setAttribute(In,""),addEventListener("pointerdown",()=>e.setAttribute(In,""),!0),addEventListener("keydown",t=>{!Pd.includes(t.key)&&!t.metaKey&&!t.ctrlKey&&e.removeAttribute(In)},!0)}var A=j(Q(),1),Ye={search:()=>(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("circle",{cx:"11",cy:"11",r:"6.5"}),(0,A.jsx)("path",{d:"m20 20-4.2-4.2"})]}),key:()=>(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("circle",{cx:"8",cy:"15.5",r:"4"}),(0,A.jsx)("path",{d:"M11 12.5 20 3.5M16 7.5l3 3M13.5 10l2 2"})]}),lock:()=>(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("rect",{x:"5",y:"11",width:"14",height:"10",rx:"2.5"}),(0,A.jsx)("path",{d:"M8 11V8a4 4 0 0 1 8 0v3"})]}),card:()=>(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2.5"}),(0,A.jsx)("path",{d:"M3 10h18M7 15h4"})]}),note:()=>(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("path",{d:"M7 3h8l4 4v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"}),(0,A.jsx)("path",{d:"M9 11h6M9 15h4"})]}),identity:()=>(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2.5"}),(0,A.jsx)("circle",{cx:"9",cy:"11",r:"2"}),(0,A.jsx)("path",{d:"M6 16a3 3 0 0 1 6 0M15 10h3M15 14h3"})]}),person:()=>(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("circle",{cx:"12",cy:"8",r:"3.5"}),(0,A.jsx)("path",{d:"M5 20a7 7 0 0 1 14 0"})]}),passkey:()=>(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("circle",{cx:"9",cy:"8",r:"3.5"}),(0,A.jsx)("path",{d:"M2.5 20a6.5 6.5 0 0 1 10-5.4"}),(0,A.jsx)("circle",{cx:"18",cy:"13",r:"2.5"}),(0,A.jsx)("path",{d:"M18 15.5V21l1.5-1.5"})]}),terminal:()=>(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2.5"}),(0,A.jsx)("path",{d:"m7 10 3 2.5L7 15M12.5 15H17"})]}),copy:()=>(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("rect",{x:"8",y:"8",width:"12",height:"12",rx:"2.5"}),(0,A.jsx)("path",{d:"M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"})]}),eye:()=>(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}),(0,A.jsx)("circle",{cx:"12",cy:"12",r:"3"})]}),"eye-off":()=>(0,A.jsx)(A.Fragment,{children:(0,A.jsx)("path",{d:"M4 4l16 16M10 5.7a9.4 9.4 0 0 1 2-.2c6 0 9.500 6.500 9.500 6.500a15.800 15.800 0 0 1-2.700 3.400M6.400 7.500A15.600 15.600 0 0 0 2.500 12S6 18.500 12 18.500a9.300 9.300 0 0 0 3.600-.700"})}),refresh:()=>(0,A.jsx)(A.Fragment,{children:(0,A.jsx)("path",{d:"M20 11a8 8 0 0 0-14.500-3.500L4 9M4 4v5h5M4 13a8 8 0 0 0 14.500 3.500L20 15M20 20v-5h-5"})}),star:()=>(0,A.jsx)(A.Fragment,{children:(0,A.jsx)("path",{d:"m12 3.500 2.600 5.300 5.900.900-4.300 4.100 1 5.800L12 16.900l-5.200 2.700 1-5.800L3.500 9.700l5.900-.900z"})}),shield:()=>(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("path",{d:"M12 3 5 6v5.500c0 4.300 2.900 7.900 7 9.500 4.100-1.600 7-5.200 7-9.500V6z"}),(0,A.jsx)("path",{d:"m9 12 2.200 2.200L15 10.500"})]}),plus:()=>(0,A.jsx)(A.Fragment,{children:(0,A.jsx)("path",{d:"M12 5v14M5 12h14"})}),"chevron-down":()=>(0,A.jsx)(A.Fragment,{children:(0,A.jsx)("path",{d:"m6 9 6 6 6-6"})}),back:()=>(0,A.jsx)(A.Fragment,{children:(0,A.jsx)("path",{d:"m15 6-6 6 6 6"})}),settings:()=>(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("circle",{cx:"12",cy:"12",r:"3"}),(0,A.jsx)("path",{d:"M12 2.5v3M12 18.5v3M21.5 12h-3M5.5 12h-3M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1M18.7 18.7l-2.1-2.1M7.4 7.4 5.3 5.3"})]}),vault:()=>(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2.5"}),(0,A.jsx)("circle",{cx:"12",cy:"12",r:"3"}),(0,A.jsx)("path",{d:"M12 9V7.500M12 16.500V15"})]}),open:()=>(0,A.jsx)(A.Fragment,{children:(0,A.jsx)("path",{d:"M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"})}),alert:()=>(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("path",{d:"M12 4 2.500 20h19z"}),(0,A.jsx)("path",{d:"M12 10v4.500M12 17.500v.100"})]}),check:()=>(0,A.jsx)(A.Fragment,{children:(0,A.jsx)("path",{d:"m5 12.500 4.500 4.500L19 7.500"})}),backspace:()=>(0,A.jsx)(A.Fragment,{children:(0,A.jsx)("path",{d:"M9 5.500h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9a2 2 0 0 1-1.560-.75L3 12l4.440-5.750A2 2 0 0 1 9 5.500zM11.700 9.700l4.600 4.600M16.300 9.700l-4.600 4.600"})}),x:()=>(0,A.jsx)(A.Fragment,{children:(0,A.jsx)("path",{d:"M6 6l12 12M18 6 6 18"})}),minus:()=>(0,A.jsx)(A.Fragment,{children:(0,A.jsx)("path",{d:"M5 12h14"})}),square:()=>(0,A.jsx)(A.Fragment,{children:(0,A.jsx)("rect",{x:"5",y:"5",width:"14",height:"14",rx:"1.500"})}),fingerprint:()=>(0,A.jsx)(A.Fragment,{children:(0,A.jsx)("path",{d:"M7 4.800A9 9 0 0 1 21 12v2M3.600 9A9 9 0 0 0 3 12v3M8 19a8 8 0 0 1-.500-3v-4a4.500 4.500 0 0 1 9 0v2a12 12 0 0 1-1 5M12 12v3a10 10 0 0 0 .800 4"})}),face:()=>(0,A.jsx)(A.Fragment,{children:(0,A.jsx)("path",{d:"M3.5 8V6.5a3 3 0 0 1 3-3H8M16 3.5h1.5a3 3 0 0 1 3 3V8M20.5 16v1.5a3 3 0 0 1-3 3H16M8 20.5H6.5a3 3 0 0 1-3-3V16M8 8.8v1.5M16 8.8v1.5M12.4 9v3.4a.8.8 0 0 1-.8.8h-.3M8.7 15.8a4.7 4.7 0 0 0 6.6 0"})}),share:()=>(0,A.jsx)(A.Fragment,{children:(0,A.jsx)("path",{d:"M12 15V3.500M8 7l4-3.500L16 7M5 12v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"})}),edit:()=>(0,A.jsx)(A.Fragment,{children:(0,A.jsx)("path",{d:"M4 20h4L19 9l-4-4L4 16zM13.500 6.500l4 4"})}),all:()=>(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("rect",{x:"3",y:"3",width:"7.500",height:"7.500",rx:"2"}),(0,A.jsx)("rect",{x:"13.500",y:"3",width:"7.500",height:"7.500",rx:"2"}),(0,A.jsx)("rect",{x:"3",y:"13.500",width:"7.500",height:"7.500",rx:"2"}),(0,A.jsx)("rect",{x:"13.500",y:"13.500",width:"7.500",height:"7.500",rx:"2"})]}),wand:()=>(0,A.jsx)(A.Fragment,{children:(0,A.jsx)("path",{d:"M4 20 15 9M13 7l4 4M17.500 3v3M16 4.500h3M20 10v2M19 11h2"})}),archive:()=>(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("rect",{x:"3",y:"4",width:"18",height:"5",rx:"1.500"}),(0,A.jsx)("path",{d:"M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4"})]}),trash:()=>(0,A.jsx)(A.Fragment,{children:(0,A.jsx)("path",{d:"M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M10 11v6M14 11v6"})}),tag:()=>(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("path",{d:"M3 12V5a2 2 0 0 1 2-2h7l9 9-9 9z"}),(0,A.jsx)("circle",{cx:"8",cy:"8",r:"1.500"})]}),people:()=>(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("circle",{cx:"9",cy:"8",r:"3.500"}),(0,A.jsx)("path",{d:"M2.500 20a6.500 6.500 0 0 1 13 0M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.500a6.500 6.500 0 0 1 3.500 5.500"})]}),history:()=>(0,A.jsx)(A.Fragment,{children:(0,A.jsx)("path",{d:"M3.500 12a8.500 8.500 0 1 0 2.700-6.200L3.500 8M3.500 3.500V8H8M12 7.500V12l3 2"})}),link:()=>(0,A.jsx)(A.Fragment,{children:(0,A.jsx)("path",{d:"M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"})}),globe:()=>(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("circle",{cx:"12",cy:"12",r:"9"}),(0,A.jsx)("path",{d:"M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"})]}),download:()=>(0,A.jsx)(A.Fragment,{children:(0,A.jsx)("path",{d:"M12 3.500V15M8 11.500l4 3.500 4-3.500M5 20h14"})}),device:()=>(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("rect",{x:"3",y:"4",width:"18",height:"12",rx:"2"}),(0,A.jsx)("path",{d:"M8 20h8M12 16v4"})]}),bolt:()=>(0,A.jsx)(A.Fragment,{children:(0,A.jsx)("path",{d:"M13 3 5 13.500h6L10 21l8-10.500h-6z"})}),ship:()=>(0,A.jsx)(A.Fragment,{children:(0,A.jsx)("path",{d:"M12 3.600 18.600 20 12 16.600 5.400 20z",fill:"currentColor"})}),snake:()=>(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("path",{d:"M4 19.500h11.500a3.750 3.750 0 0 0 0-7.500h-7a3.750 3.750 0 0 1 0-7.500H16"}),(0,A.jsx)("circle",{cx:"19",cy:"4.500",r:"1.800",fill:"currentColor"})]}),mic:()=>(0,A.jsx)(A.Fragment,{children:(0,A.jsx)("path",{d:"M12 3a3 3 0 0 1 3 3v5.500a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"})}),volume:()=>(0,A.jsx)(A.Fragment,{children:(0,A.jsx)("path",{d:"M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9.200a4 4 0 0 1 0 5.600M18 6.700a7.500 7.500 0 0 1 0 10.600"})}),"volume-off":()=>(0,A.jsx)(A.Fragment,{children:(0,A.jsx)("path",{d:"M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"})}),more:()=>(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("circle",{cx:"5",cy:"12",r:"1.200"}),(0,A.jsx)("circle",{cx:"12",cy:"12",r:"1.200"}),(0,A.jsx)("circle",{cx:"19",cy:"12",r:"1.200"})]}),clip:()=>(0,A.jsx)(A.Fragment,{children:(0,A.jsx)("path",{d:"M20 11.500 12.500 19a5 5 0 0 1-7-7L13 4.500a3.500 3.500 0 0 1 5 5L10.500 17a2 2 0 0 1-3-3L14 7.500"})}),fill:()=>(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("rect",{x:"2",y:"5.5",width:"20",height:"13",rx:"4"}),(0,A.jsx)("circle",{cx:"7.500",cy:"12",r:"1.300",fill:"currentColor",stroke:"none"}),(0,A.jsx)("circle",{cx:"11.700",cy:"12",r:"1.300",fill:"currentColor",stroke:"none"}),(0,A.jsx)("path",{d:"M16.500 9.500v5"})]}),scan:()=>(0,A.jsx)(A.Fragment,{children:(0,A.jsx)("path",{d:"M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M4 12h16"})}),"arrow-right":()=>(0,A.jsx)(A.Fragment,{children:(0,A.jsx)("path",{d:"M5 12h14M13 6l6 6-6 6"})}),bell:()=>(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("path",{d:"M6 15.500V10a6 6 0 0 1 12 0v5.500l1.500 1.500h-15z"}),(0,A.jsx)("path",{d:"M10 20h4"})]}),pin:()=>(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("path",{d:"M12 21c-4-4.400-6.500-7.700-6.500-11.500a6.500 6.500 0 0 1 13 0c0 3.800-2.500 7.100-6.500 11.500z"}),(0,A.jsx)("circle",{cx:"12",cy:"9.5",r:"2.3"})]}),camera:()=>(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("path",{d:"M5.500 7.300h2.200L9.300 5h5.400l1.600 2.300h2.200A2.500 2.500 0 0 1 21 9.800v6.700a2.500 2.500 0 0 1-2.500 2.500h-13A2.500 2.500 0 0 1 3 16.500V9.800a2.500 2.500 0 0 1 2.500-2.500z"}),(0,A.jsx)("circle",{cx:"12",cy:"12.8",r:"3.2"})]}),sun:()=>(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("circle",{cx:"12",cy:"12",r:"4"}),(0,A.jsx)("path",{d:"M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M18.400 5.600 17 7M7 17l-1.400 1.400"})]}),moon:()=>(0,A.jsx)(A.Fragment,{children:(0,A.jsx)("path",{d:"M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z"})})},Ri={search:[.25,.25],key:[0,-.5],lock:[0,.5],person:[0,.25],passkey:[-.5,.75],check:[0,.24],fingerprint:[0,-.86],share:[0,-.23],edit:[-.51,.5],wand:[.5,-.49],trash:[-.07,.5],people:[0,.25],download:[.04,-.25],bolt:[-.5,0],clip:[.25,-.27],moon:[-.34,.34]};var Lr=j(ce(),1),Y=j(Q(),1);function dt({name:e,size:t=16,...a}){let i=Ye[e];if(!i)return null;let[n,o]=Ri[e]??[0,0];return(0,Y.jsx)("svg",{width:t,height:t,viewBox:`${n} ${o} 24 24`,fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",...a,children:i()},e)}var zr=Object.keys(Ye),li=(e,t)=>e==="blipen"?(0,Y.jsx)(Bn,{size:t??14}):typeof e=="string"?(0,Y.jsx)(dt,{name:e,size:t}):e,Id=e=>{e.preventDefault(),e.stopPropagation()};function Dn({icon:e,iconRight:t,loading:a,onClick:i,...n}){let o=a?{"data-loading":!0,"aria-busy":!0,"aria-disabled":!0}:null;return(0,Y.jsx)(ut,{icon:a&&e?(0,Y.jsx)(Hn,{size:18}):li(e),iconRight:li(t),onClick:a?Id:i,...n,...o})}function Rr({icon:e,...t}){return(0,Y.jsx)(Wt,{icon:li(e),...t})}function Pr({children:e,...t}){let a=(0,xe.isValidElement)(e)?e:Lr.Children.toArray(e)[0]??e,i=(0,xe.isValidElement)(a)&&typeof a.type!="string";return(0,Y.jsx)(dr,{...t,children:i?(0,Y.jsx)("span",{className:"ob-dica",children:a}):a})}function Ir({icon:e,...t}){return(0,Y.jsx)(ba,{icon:li(e,12),...t})}function Dr({icon:e,...t}){return(0,Y.jsx)(Xo,{icon:e===void 0?void 0:li(e,20),...t})}var Dd=260,Sr=e=>e!=null&&typeof e!="boolean"&&e!=="";function Aa(e){return function(a){let{error:i,hint:n,className:o}=a,r=Sr(i),s=(0,xe.useRef)(null),[c,l]=(0,xe.useState)(r),[u,p]=(0,xe.useState)(!1);return r&&(s.current=i),c!==r&&(l(r),p(c&&!r&&!i&&!Sr(n))),(0,xe.useEffect)(()=>{if(!u)return;let d=setTimeout(()=>p(!1),Dd);return()=>clearTimeout(d)},[u]),(0,Y.jsx)(e,{...a,error:u?s.current:i,className:[o,u&&"ob-fechando"].filter(Boolean).join(" ")||void 0})}}var Bd=Aa(lr),Br=Aa(ur),Hr=Aa(yr),Fr=Aa(tr),Or=Aa(cr),qr=Aa(Zo),Wr=Aa(Bo);function $r({prefixIcon:e,suffixIcon:t,prefix:a,suffix:i,...n}){return(0,Y.jsx)(Bd,{prefix:e?(0,Y.jsx)(dt,{name:e}):a,suffix:t?(0,Y.jsx)(dt,{name:t}):i,...n})}function jr(e){let t=(0,xe.useRef)(null),a=e.type==="single"&&e.variant==="tray";return(0,xe.useLayoutEffect)(()=>{let i=t.current?.querySelector(".ui-tglc");if(!a||!i)return;let n=document.createElement("span");n.className="ob-peca",n.setAttribute("aria-hidden","true");let o=null,r=()=>{let l=i.querySelector('.ui-tglc__item[aria-pressed="true"]');if(!l){n.dataset.fora="",o=null;return}let u=l.offsetLeft,p=i.clientWidth-u-l.offsetWidth;n.dataset.lado=o===null?"":u>o?"direita":u<o?"esquerda":n.dataset.lado,n.style.left=u+"px",n.style.right=p+"px",delete n.dataset.fora,o=u};i.dataset.desliza="",i.append(n),r();let s=new MutationObserver(r),c=new ResizeObserver(r);return s.observe(i,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["aria-pressed"]}),c.observe(i),()=>{s.disconnect(),c.disconnect(),n.remove(),delete i.dataset.desliza}},[a]),(0,Y.jsx)("span",{ref:t,style:{display:"contents"},children:(0,Y.jsx)(kr,{...e})})}function Bn({size:e=16,...t}){return(0,Y.jsxs)("svg",{viewBox:"8 6 31.5 36",width:e*31.5/36,height:e,fill:"currentColor",role:"img","aria-label":"Blipen",style:{display:"block",flex:"none"},...t,children:[(0,Y.jsx)("rect",{x:"8",y:"6",width:"12",height:"36",rx:"3"}),(0,Y.jsx)("path",{d:"M25 6h5a8 8 0 0 1 0 16h-5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z",opacity:".42"}),(0,Y.jsx)("path",{d:"M25 25h6a8.5 8.5 0 0 1 0 17h-6a2 2 0 0 1-2-2V27a2 2 0 0 1 2-2z"})]})}function Vr({initial:e,icon:t,src:a,size:i="md"}){let n=i==="lg"?30:i==="sm"?18:22,o="ob-tile ob-tile--mark"+(i!=="md"?" ob-tile--"+i:"");return(0,Y.jsx)("span",{className:o,"aria-hidden":"true",children:a?(0,Y.jsx)("img",{src:a,alt:"",width:n,height:n}):t?(0,Y.jsx)(dt,{name:t,size:n}):e})}function Ur(e,t,a){let i=(0,xe.useRef)(null);(0,xe.useLayoutEffect)(()=>{let n=i.current=a(e.current),o=new ResizeObserver(()=>n.desenha());return o.observe(e.current),()=>{o.disconnect(),n.fim(),i.current=null}},[]),(0,xe.useLayoutEffect)(()=>{i.current?.vai(t)},[t])}function Ii({destino:e,size:t,raio:a,grosso:i,classe:n="",prende:o,chapado:r,ritmo:s}){let c=(0,xe.useRef)(null);return Ur(c,e,l=>Pt([l],()=>({raio:a,grosso:i,centro:t/2}),{prende:o,chapado:r,ritmo:s})),(0,Y.jsx)("span",{ref:c,className:"ob-anel "+n,"aria-hidden":"true",style:{"--anel":t+"px"}})}function Hn({size:e=18,label:t,className:a,...i}){return(0,Y.jsx)("span",{...i,className:["ob-giro",a].filter(Boolean).join(" "),...t?{role:"status","aria-label":t}:{"aria-hidden":!0},children:(0,Y.jsx)(Ii,{destino:"espera",size:e,raio:e*.36,grosso:Math.max(2,e*.11)},e)})}var Kr=e=>({comprimento:e.clientWidth,alto:e.clientHeight,grosso:4,borda:e.clientHeight/2});function Gr({value:e,max:t=100,label:a,valueText:i,showValue:n=!0,hint:o,className:r,"aria-label":s,...c}){de();let l=(0,xe.useRef)(null),u=(0,xe.useId)(),p=Number(t)>0?Number(t):100,d=e==null||e===""||Number.isNaN(Number(e)),f=d?0:Math.max(0,Math.min(1,Number(e)/p)),k=i??Ie(f,{style:"percent",maximumFractionDigits:0});return Ur(l,d?"nada":f,N=>Pt([N],()=>Kr(N))),(0,Y.jsxs)("div",{...c,className:["ob-barra",r].filter(Boolean).join(" "),"data-espera":d||void 0,children:[a!=null&&(0,Y.jsxs)("div",{className:"ob-barra__topo",children:[(0,Y.jsx)("span",{id:u,children:a}),n&&!d&&(0,Y.jsx)("span",{className:"ob-barra__valor","aria-hidden":"true",children:k})]}),(0,Y.jsx)("div",{ref:l,className:"ob-barra__trilho",role:"progressbar","aria-label":a==null?s:void 0,"aria-labelledby":a!=null?u:void 0,"aria-valuemin":0,"aria-valuemax":p,"aria-valuenow":d?void 0:Math.max(0,Math.min(p,Number(e))),"aria-valuetext":d?void 0:String(k),"aria-describedby":o!=null?u+"-dica":void 0}),o!=null&&(0,Y.jsx)("p",{id:u+"-dica",className:"ob-barra__dica",children:o})]})}function Yr(e){let t=(0,xe.useRef)(null);return(0,xe.useLayoutEffect)(()=>{let a=t.current.querySelector(".ui-progressc__bar"),i=Pt([a],()=>Kr(a)),n=()=>i.vai(Number(a.getAttribute("aria-valuenow"))/(Number(a.getAttribute("aria-valuemax"))||1));n();let o=new MutationObserver(n),r=new ResizeObserver(()=>i.desenha());return o.observe(a,{attributes:!0,attributeFilter:["aria-valuenow","aria-valuemax"]}),r.observe(a),()=>{o.disconnect(),r.disconnect(),i.fim()}},[]),(0,Y.jsx)("div",{ref:t,className:"ob-etapas",children:(0,Y.jsx)(nr,{...e})})}function Xr({value:e,max:t=100,caption:a,state:i="idle",icon:n="fingerprint",label:o,onClick:r}){let s=e!=null,c=s?Math.min(1,Math.max(0,Number(e)/Number(t)||0)):i==="done"?"cheio":i==="reading"?"espera":"repouso",l=(0,Y.jsx)(Ii,{destino:c,size:184,raio:80,grosso:4.6,classe:"ob-anel--dial"});return s?(0,Y.jsxs)("div",{className:"ob-dial ob-dial--gauge",role:"img","aria-label":o??e+" / "+t,children:[l,(0,Y.jsxs)("span",{className:"ob-dial__knob",children:[(0,Y.jsx)("strong",{children:e},e),a?(0,Y.jsx)("small",{children:a}):null]})]}):(0,Y.jsxs)("button",{type:"button",className:"ob-dial","data-state":i,"aria-label":o,"aria-busy":i==="reading"||void 0,onClick:r,children:[l,(0,Y.jsxs)("span",{className:"ob-dial__knob",children:[(0,Y.jsx)("span",{className:"ob-dial__icone",children:(0,Y.jsx)(dt,{name:n,size:44})}),(0,Y.jsx)("span",{className:"ob-dial__certo",children:(0,Y.jsx)(dt,{name:"check",size:44})})]})]})}var Hd=[.36,.72,.78];function Fn({state:e="idle",icon:t="arrow-right",label:a,onClick:i}){let[n,o]=(0,xe.useState)(!0);(0,xe.useEffect)(()=>{if(e==="idle")return o(!0);if(o(!1),e!=="done")return;let s=setTimeout(()=>o(!0),1010);return()=>clearTimeout(s)},[e]);let r=e==="idle"||e==="done"&&n;return(0,Y.jsxs)("button",{type:"button",className:"ob-next","data-ocupado":r?void 0:"","aria-label":a,"aria-busy":e==="reading"||void 0,onClick:i,children:[(0,Y.jsx)(Ii,{chapado:!0,destino:r?"nada":e==="done"?"cheio":"espera",size:84,raio:40,grosso:3.4,classe:"ob-anel--fora",prende:!0,ritmo:Hd}),(0,Y.jsx)(dt,{name:t,size:22,strokeWidth:"2.2"})]})}function Zr({theme:e="light",label:t,onChange:a,egg:i}){let n=!!i||e==="dark";return(0,Y.jsx)("button",{type:"button",className:"ob-theme",role:"switch","aria-checked":n,"aria-label":t,onClick:o=>a&&Wa(()=>a(n?"light":"dark"),o.currentTarget),children:(0,Y.jsx)("span",{children:i?(0,Y.jsx)(dt,{name:i,size:14,strokeWidth:"2.2"}):(0,Y.jsx)(dt,{name:n?"moon":"sun",size:14,strokeWidth:"2.2"})})})}var Fd={duration:340,easing:"cubic-bezier(0.22, 1, 0.36, 1)"},Od=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Ar=new WeakMap;function Qr(e,t,a){(0,xe.useLayoutEffect)(()=>{let i=e.current,n=i?.closest(a);if(!t||!n)return;let o=Ar.get(n);if(Ar.set(n,i),!o||o===i||!o.isConnected||Od()||!i.animate)return;let r=o.getBoundingClientRect();o.getAnimations?.().forEach(p=>p.cancel());let s=i.getBoundingClientRect();if(!r.width||!s.width)return;let c=s.width/i.offsetWidth||1,l=(r.left-s.left)/c,u=(r.top-s.top)/c;i.animate([{transform:`translate(${l}px, ${u}px)`,width:r.width/c+"px"},{transform:"none",width:i.offsetWidth+"px"}],Fd)},[t])}function Jr(e){let t=(0,xe.useRef)(null),a=(0,xe.useRef)(null);return(0,xe.useLayoutEffect)(()=>{let i=t.current,n=a.current,o=null,r=null,s=()=>{let u=i.querySelector('[aria-selected="true"] > .ui-tvc__row'),p=u&&u.offsetHeight>0&&!u.closest(".ui-tvc__fold:not([data-open])");if(n.dataset.visivel=p?"sim":"nao",!p){o=null;return}let d=i.getBoundingClientRect().width/i.offsetWidth||1,f=Math.round((u.getBoundingClientRect().top-i.getBoundingClientRect().top)/d);if(u===o&&f===r)return;let k=o&&u!==o;n.style.transitionProperty=k?"":"opacity",n.style.height=u.offsetHeight+"px",n.style.transform=`translateY(${f}px)`,o=u,r=f};s();let c=new MutationObserver(s);c.observe(i,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["aria-selected","data-open"]});let l=new ResizeObserver(s);return l.observe(i),()=>{c.disconnect(),l.disconnect()}},[]),(0,Y.jsxs)("div",{ref:t,className:"ob-arvore",children:[(0,Y.jsx)("span",{ref:a,className:"ob-arvore__marca","aria-hidden":"true"}),(0,Y.jsx)(pr,{...e})]})}function es({icon:e,label:t,current:a=!1,badge:i,onClick:n,...o}){let r=(0,xe.useRef)(null);return Qr(r,a,".ob-tabbar, nav"),(0,Y.jsxs)("button",{type:"button",className:"ob-tab","aria-current":a?"page":void 0,onClick:n,...o,children:[(0,Y.jsx)("span",{ref:r,className:"ob-marca","aria-hidden":"true"}),(0,Y.jsxs)("span",{className:"ob-tab__icon",children:[(0,Y.jsx)(dt,{name:e,size:20}),i!=null&&i!==""&&(0,Y.jsx)("span",{className:"ob-tab__badge",children:(0,Y.jsx)(ba,{tone:"warning",count:Number(i)})})]}),(0,Y.jsx)("span",{className:"ob-tab__label",children:t})]})}function ts({icon:e,label:t,count:a,current:i=!1,href:n="#",children:o,...r}){let s=(0,xe.useRef)(null);return Qr(s,i,"nav, aside, .ob-shell__side, .ob-settings__nav, .ob-card"),(0,Y.jsxs)("a",{className:"ob-nav",href:n,"aria-current":i?"page":void 0,...r,children:[(0,Y.jsx)("span",{ref:s,className:"ob-marca","aria-hidden":"true"}),e&&(0,Y.jsx)(dt,{name:e}),(0,Y.jsx)("span",{className:"ob-nav__label",children:t??o}),a!=null&&(0,Y.jsx)("span",{className:"ob-nav__count",children:a})]})}function as(e){let[t,a]=(0,xe.useState)(e),[i,n]=(0,xe.useState)(0);return t!==e&&(a(e),n(i+1)),i}var On=e=>as(e)>0;function Pi({icon:e="bell",on:t=!1,denied:a=!1,count:i,done:n=!1,className:o,...r}){let s=On(t),c=a&&!t&&!n,l=as(c);return(0,Y.jsxs)("span",{...r,className:["ob-dial ob-sinal",o].filter(Boolean).join(" "),"data-state":n?"done":"idle","data-icone":e,"data-on":t||void 0,"data-acorda":t&&s||void 0,"data-cala":c&&l>0||void 0,"aria-hidden":"true",children:[(0,Y.jsx)(Ii,{destino:n?"cheio":"nada",size:184,raio:80,grosso:4.6,classe:"ob-anel--dial"}),(0,Y.jsxs)("span",{className:"ob-dial__knob",children:[(0,Y.jsx)("span",{className:"ob-sinal__luz"}),(0,Y.jsxs)("span",{className:"ob-dial__icone",children:[(0,Y.jsx)(dt,{name:e,size:44},l),c&&(0,Y.jsxs)("svg",{className:"ob-sinal__risco",viewBox:"0 0 24 24",width:"44",height:"44","aria-hidden":"true",children:[(0,Y.jsx)("path",{d:"M4.2 3.2 20.8 19.8",pathLength:"1"}),(0,Y.jsx)("path",{d:"M3.5 3.5 20.5 20.5",pathLength:"1"})]},"risco"+l)]}),(0,Y.jsx)("span",{className:"ob-dial__certo",children:(0,Y.jsx)(dt,{name:"check",size:44})}),e==="pin"&&(0,Y.jsx)("span",{className:"ob-sinal__onda"}),i!=null&&(0,Y.jsx)("span",{className:"ob-sinal__conta",children:i})]})]})}function qn({icon:e,label:t,allowed:a=!1,busy:i=!1,disabled:n,allowedText:o,notAllowedText:r,onChange:s,className:c,...l}){de();let u=i?E("aui.perm.waiting"):a?o??E("aui.perm.allowed"):r??E("aui.perm.notAllowed"),p=On(u);return(0,Y.jsxs)("div",{...l,className:["ob-permissao",c].filter(Boolean).join(" "),"data-allowed":a||void 0,"data-disabled":n||void 0,children:[e&&(0,Y.jsx)(dt,{name:e,size:18}),(0,Y.jsx)(kn,{placement:"end",label:t,description:(0,Y.jsx)("span",{className:"ob-permissao__estado","data-entra":p||void 0,children:u},u),checked:a,disabled:n,"aria-busy":i||void 0,onChange:d=>!i&&s?.(d.target.checked)})]})}function Wn({step:e=1,total:t,className:a,...i}){return de(),(0,Y.jsx)("span",{role:"img","aria-label":E("aui.step",{step:e,total:t}),...i,className:["ob-pontos",a].filter(Boolean).join(" "),children:Array.from({length:t},(n,o)=>(0,Y.jsx)("i",{"data-atual":o+1===e||void 0},o))})}function is({steps:e,granted:t,defaultGranted:a=[],defaultStep:i=1,onChange:n,onRequest:o,onSkip:r,onDone:s,doneTitle:c,doneText:l,className:u,style:p,"aria-label":d}){de();let f=e.length,[k,N]=(0,xe.useState)(a),[g,y]=(0,xe.useState)(i),[R,I]=(0,xe.useState)([]),[M,B]=(0,xe.useState)([]),q=t??k,b=(0,xe.useRef)(q),C=(0,xe.useRef)(new Set);(0,xe.useLayoutEffect)(()=>{b.current=q},[q]);let x=Math.max(1,Math.min(f+1,g)),S=x>f,D=On(x),_=(h,T)=>{let L=b.current.filter(z=>z!==h).concat(T?h:[]);t===void 0&&(b.current=L,N(L)),n?.(L)},m=async(h,T)=>{if(!T||!o)return _(h,T);if(C.current.has(h))return;C.current.add(h),I([...C.current]),B(z=>z.filter(H=>H!==h));let L=!1;try{L=await o(h)===!0}catch{}C.current.delete(h),I([...C.current]),L?_(h,!0):B(z=>[...z,h])},v=S?c??E("aui.perm.allSet"):e[x-1].title,F=S?E("aui.perm.done"):E("aui.step",{step:x,total:f});return(0,Y.jsxs)("section",{className:["ob-fluxo",u].filter(Boolean).join(" "),"aria-label":d??E("aui.perm.label"),style:{...p,"--passo":x-1},children:[(0,Y.jsxs)("div",{className:"ob-fluxo__topo",children:[(0,Y.jsx)("span",{className:"ob-fluxo__conta","data-entra":D||void 0,"aria-hidden":"true",children:F},F),(0,Y.jsxs)("span",{className:"ob-sr",role:"status",children:[F+". ",v]}),r&&!S&&(0,Y.jsx)(Dn,{variant:"ghost",size:"sm",onClick:()=>r(q),children:E("aui.perm.skip")})]}),(0,Y.jsxs)("div",{className:"ob-fluxo__trilho",children:[e.map((h,T)=>(0,Y.jsxs)("div",{className:"ob-fluxo__etapa","data-fora":T!==x-1||void 0,children:[(0,Y.jsx)(Pi,{icon:h.icon,on:q.includes(h.id),denied:M.includes(h.id),count:h.count}),(0,Y.jsxs)("div",{className:"ob-fluxo__texto",children:[(0,Y.jsx)("h2",{className:"text-heading",children:h.title}),h.text!=null&&(0,Y.jsx)("p",{children:h.text})]}),(0,Y.jsx)(qn,{icon:h.icon,label:h.label,allowed:q.includes(h.id),busy:R.includes(h.id),onChange:L=>m(h.id,L)})]},h.id)),(0,Y.jsxs)("div",{className:"ob-fluxo__etapa","data-fora":!S||void 0,children:[(0,Y.jsx)(Pi,{done:S}),(0,Y.jsxs)("div",{className:"ob-fluxo__texto",children:[(0,Y.jsx)("h2",{className:"text-heading",children:c??E("aui.perm.allSet")}),l!=null&&(0,Y.jsx)("p",{children:l})]}),(0,Y.jsx)("ul",{className:"ob-fluxo__resumo","data-entra":S&&D||void 0,children:e.map((h,T)=>{let L=q.includes(h.id);return(0,Y.jsxs)("li",{"data-allowed":L||void 0,style:{"--i":T},children:[(0,Y.jsx)(dt,{name:h.icon,size:20}),(0,Y.jsxs)("span",{className:"ob-sr",children:[h.label,": ",E(L?"aui.perm.allowed":"aui.perm.notAllowed")]}),L&&(0,Y.jsx)("span",{className:"ob-fluxo__certo",children:(0,Y.jsx)(dt,{name:"check",size:12,strokeWidth:"2.6"})})]},h.id)})})]})]}),(0,Y.jsxs)("div",{className:"ob-fluxo__pe",children:[!S&&(0,Y.jsx)(Wn,{step:x,total:f,"aria-hidden":"true"}),(!S||s)&&(0,Y.jsx)(Fn,{label:E(S?"aui.perm.finish":"aui.perm.next"),onClick:()=>S?s(q):y(x+1)})]})]})}var ke=j(ce(),1);var oe=j(Q(),1),qd=(...e)=>e.filter(Boolean).join(" "),$n=({nome:e,size:t=20,...a})=>Ye[e]?(0,oe.jsx)("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",...a,children:Ye[e]()}):null,ns=e=>Math.round(e*100)/100;function Wd(e,t,a=1){let i=typeof e.price=="number"?{month:e.price}:e.price;if(!i)return null;let n=t==="year"&&i.year!=null,o=n?i.year:i.month,r=n&&i.year<i.month;return{total:ns(o*a),anual:n,desconto:r?1-i.year/i.month:0,economia:r?ns((i.month-i.year)*12*a):0}}var us=e=>({style:"currency",currency:e,trailingZeroDisplay:"stripIfInteger"});function $d(e,t,a){let i=new Intl.NumberFormat(a,us(t)).formatToParts(e),n=(...r)=>i.filter(s=>r.includes(s.type)).map(s=>s.value).join(""),o=r=>i.findIndex(s=>s.type===r);return{simbolo:n("currency"),antes:o("currency")<o("integer"),inteiro:[...n("integer","group")].reverse(),fracao:[...n("decimal","fraction")]}}function os(e){let t=(0,ke.useRef)([]),a=e.map(i=>({c:i})).concat(t.current.slice(e.length).map(({c:i})=>({c:i,fora:!0})));return(0,ke.useLayoutEffect)(()=>{t.current=a}),a}function rs({c:e,fora:t,ordem:a}){let i=/\d/.test(e);return(0,oe.jsx)("span",{className:"ob-preco__casa","data-fora":t||void 0,style:{"--ordem":a},children:i?(0,oe.jsx)("span",{className:"ob-preco__fita",style:{"--n":Number(e)},children:"0123456789".split("").map(n=>(0,oe.jsx)("i",{children:n},n))}):(0,oe.jsx)("span",{className:"ob-preco__fita",children:(0,oe.jsx)("i",{children:e})})})}function jd({valor:e,moeda:t}){let{simbolo:a,antes:i,inteiro:n,fracao:o}=$d(e,t,de()),r=os(n),s=os(o),[c,l]=(0,ke.useState)(!1);(0,ke.useEffect)(()=>l(!0),[]);let u=(0,oe.jsx)("span",{className:"ob-preco__simbolo",children:a});return(0,oe.jsxs)("span",{className:"ob-preco__valor",dir:"ltr","data-pronto":c||void 0,children:[i&&u,(0,oe.jsx)("span",{className:"ob-preco__casas",children:r.map((p,d)=>(0,oe.jsx)(rs,{...p,ordem:r.length-1-d},d)).reverse()}),s.length>0&&(0,oe.jsx)("span",{className:"ob-preco__casas ob-preco__casas--fracao",children:s.map((p,d)=>(0,oe.jsx)(rs,{...p,ordem:r.length+d},d))}),!i&&u]})}function Vd({plano:e,valor:t,muda:a,preco:i}){let n=(0,ke.useRef)(null),o=(0,ke.useRef)(null),r=(0,ke.useId)(),{min:s=1,max:c,label:l}=e.seats;(0,ke.useLayoutEffect)(()=>{let p=n.current,d=o.current=Pt([p],()=>({comprimento:p.clientWidth,alto:p.clientHeight,grosso:4,borda:p.clientHeight/2,fim:13}),{direto:!0}),f=new ResizeObserver(()=>d.desenha());return f.observe(p),()=>{f.disconnect(),d.fim()}},[]),(0,ke.useLayoutEffect)(()=>{o.current.vai((t-s)/(c-s||1))},[t,s,c]);let u=E("aui.price.seatsCount",{count:t});return(0,oe.jsxs)("div",{className:"ob-preco__pessoas",children:[(0,oe.jsxs)("div",{className:"ob-preco__linha",children:[(0,oe.jsx)("label",{htmlFor:r,children:l??E("aui.price.seats")}),(0,oe.jsx)("span",{"data-mais":t>s||void 0,"aria-hidden":"true",children:u})]}),(0,oe.jsxs)("span",{className:"ob-regua",children:[(0,oe.jsx)("span",{ref:n,className:"ob-regua__trilho","aria-hidden":"true"}),(0,oe.jsx)("input",{id:r,className:"ob-range",type:"range",min:s,max:c,value:t,"aria-valuetext":`${u}, ${i}`,onChange:p=>a(Number(p.target.value))})]})]})}function Ud({aberto:e}){let t=(0,ke.useRef)(null),a=(0,ke.useRef)(null);return(0,ke.useLayoutEffect)(()=>{let i=a.current=Pt([t.current],()=>({raio:59,grosso:4,centro:64}));return i.desenha(),()=>i.fim()},[]),(0,ke.useEffect)(()=>{if(!e)return a.current.vai("nada");let i=setTimeout(()=>a.current?.vai("cheio"),ye()?0:240);return()=>clearTimeout(i)},[e]),(0,oe.jsxs)("span",{className:"ob-preco__feito","aria-hidden":"true",children:[(0,oe.jsx)("span",{ref:t,className:"ob-anel",style:{"--anel":"128px"}}),(0,oe.jsx)("span",{className:"ob-preco__botao",children:(0,oe.jsx)($n,{nome:"check",size:34})})]})}var ss={duration:230,easing:"cubic-bezier(0.5, 0, 0.9, 0.6)",fill:"forwards"},Kd={duration:460,easing:"cubic-bezier(0.22, 1, 0.36, 1)"},Di=e=>({transform:`perspective(1100px) rotateY(${e}deg)`});function Gd({plano:e,moeda:t,periodo:a,pessoas:i,mudaPessoas:n,escolhe:o,ocupado:r,verso:s,confirma:c,fundo:l}){let u=(0,ke.useRef)(null),p=(0,ke.useRef)(null),[d,f]=(0,ke.useState)(s),k=(0,ke.useRef)(!0),N=(0,ke.useRef)(!1),g=Wd(e,a,i),y=E("aui.price.perMonth"),R=q=>Ie(q,us(t)),I=g?`${R(g.total)} ${E("aui.price.perMonthLong")}`:e.priceLabel;(0,ke.useLayoutEffect)(()=>{if(d===s)return;let q=u.current,b=()=>{N.current=q.contains(document.activeElement),f(s)};if(ye()||!q.animate)return b();let C=q.animate([Di(0),Di(90)],ss),x=setTimeout(b,ss.duration);return()=>{clearTimeout(x),C.cancel()}},[s,d]),(0,ke.useLayoutEffect)(()=>{if(k.current){k.current=!1;return}N.current&&(d?p.current:u.current.querySelector(".ob-preco__acao button"))?.focus({preventScroll:!0}),ye()||u.current.animate?.([Di(-90),Di(0)],Kd)},[d]),(0,ke.useLayoutEffect)(()=>{u.current.inert=l},[l]);let M=[g&&g.total>0&&E(g.anual?"aui.price.billedYear":"aui.price.billedMonth"),e.seats&&E("aui.price.seatsCount",{count:i}),g?R(g.total)+y:e.priceLabel].filter(Boolean).join(" \xB7 "),B={plan:e.id,period:g?.anual?"year":"month",seats:e.seats?i:void 0,total:g?.total};return(0,oe.jsxs)("div",{ref:u,className:"ob-preco","data-verso":d||void 0,"data-destaque":e.featured||void 0,children:[(0,oe.jsxs)("div",{className:"ob-preco__face",children:[(0,oe.jsxs)("div",{className:"ob-preco__topo",children:[e.icon!=null&&(0,oe.jsx)("span",{className:"ob-tile ob-preco__icone","aria-hidden":"true",children:typeof e.icon=="string"?(0,oe.jsx)($n,{nome:e.icon}):e.icon}),(0,oe.jsxs)("div",{className:"ob-preco__nome",children:[(0,oe.jsxs)("div",{className:"ob-preco__titulo",children:[(0,oe.jsx)("h3",{children:e.name}),e.badge!=null&&(0,oe.jsx)(ba,{tone:"info",children:e.badge})]}),e.description!=null&&(0,oe.jsx)("p",{children:e.description})]})]}),(0,oe.jsxs)("div",{className:"ob-preco__quanto",children:[g?(0,oe.jsxs)("p",{className:"ob-preco__conta",children:[(0,oe.jsx)("span",{className:"ob-oculto",children:I}),(0,oe.jsxs)("span",{className:"ob-preco__numero","aria-hidden":"true",children:[(0,oe.jsx)(jd,{valor:g.total,moeda:t}),(0,oe.jsx)("span",{className:"ob-preco__por",children:y})]}),g.desconto>0&&(0,oe.jsx)(ba,{tone:"info",className:"ob-preco__desconto",children:E("aui.price.save",{percent:Ie(g.desconto,{style:"percent",maximumFractionDigits:0})})})]}):(0,oe.jsx)("p",{className:"ob-preco__conta",children:(0,oe.jsx)("span",{className:"ob-preco__combinar",children:e.priceLabel})}),(0,oe.jsx)("p",{className:"ob-preco__nota",children:e.note??(g&&g.total>0?[E(g.anual?"aui.price.billedYear":"aui.price.billedMonth"),g.economia>0&&E("aui.price.saves",{amount:R(g.economia)})].filter(Boolean).join(" \xB7 "):null)})]}),(0,oe.jsxs)("div",{className:"ob-preco__meio",children:[e.seats&&(0,oe.jsx)(Vd,{plano:e,valor:i,muda:n,preco:I}),e.text!=null&&(0,oe.jsx)("p",{children:e.text})]}),(0,oe.jsx)("ul",{className:"ob-preco__tem",children:e.features?.map((q,b)=>(0,oe.jsxs)("li",{style:{"--i":b},children:[(0,oe.jsx)("span",{className:"ob-preco__marca",children:(0,oe.jsx)($n,{nome:"check",size:12,strokeWidth:"3"})}),(0,oe.jsx)("span",{children:q})]},b))}),(0,oe.jsx)("div",{className:"ob-preco__acao",children:e.action??(0,oe.jsx)(ut,{variant:e.featured?"primary":"secondary",size:"lg",loading:r,onClick:()=>o(B),children:e.chooseLabel??E("aui.price.choose",{plan:e.name})})})]}),(0,oe.jsxs)("div",{className:"ob-preco__face ob-preco__face--verso",children:[(0,oe.jsxs)("div",{className:"ob-preco__fim",children:[(0,oe.jsx)(Ud,{aberto:d}),(0,oe.jsx)("h3",{ref:p,tabIndex:-1,children:c?.title??E("aui.price.welcome",{plan:e.name})}),(0,oe.jsx)("p",{children:c?.text??M})]}),(0,oe.jsx)("div",{className:"ob-preco__acao",children:(0,oe.jsx)(ut,{variant:"secondary",size:"lg",onClick:()=>c.segue(B),children:c?.label??E("aui.price.back")})})]})]})}function cs(e,t,a){let[i,n]=(0,ke.useState)(t),o=e??i;return[o,r=>{r!==o&&(n(r),a?.(r))}]}function ls({plans:e,currency:t,period:a,defaultPeriod:i="month",onPeriodChange:n,plan:o,defaultPlan:r,onPlanChange:s,onChoose:c,confirmation:l,layout:u="auto",className:p,style:d,"aria-label":f}){de();let[k,N]=cs(a,i,n),[g,y]=cs(o,r??(e.find(P=>P.featured)??e[0])?.id,s),[R,I]=(0,ke.useState)({}),[M,B]=(0,ke.useState)(null),[q,b]=(0,ke.useState)(null),[C,x]=(0,ke.useState)(null),S=(0,ke.useRef)(null),D=(0,ke.useRef)(null),_=(0,ke.useRef)(null),m=(0,ke.useRef)(!1),v=Math.max(0,e.findIndex(P=>P.id===g)),F=e.some(P=>P.price?.year!=null),h=P=>{let O=e[Math.max(0,Math.min(e.length-1,P))];O&&(y(O.id),q!==null&&q!==O.id&&b(null))};(0,ke.useLayoutEffect)(()=>{let P=()=>x(getComputedStyle(D.current).getPropertyValue("--fila").trim()==="1"),O=new ResizeObserver(P);return P(),O.observe(S.current),()=>O.disconnect()},[u,e.length]);let T=async P=>{if(M===null){y(P.plan),B(P.plan);try{c&&await c(P)!==!1&&b(P.plan)}finally{B(null)}}},L=P=>{m.current=!1,!(C||!P.isPrimary||P.button!==0||P.target.closest(".ob-regua"))&&(_.current={id:P.pointerId,x:P.clientX,y:P.clientY,passo:D.current.firstElementChild.offsetWidth*.8*(Tt(We())?-1:1),anda:!1,quanto:0,v:0,ux:P.clientX,ut:P.timeStamp})},z=P=>{let O=_.current,G=D.current;if(!O||O.id!==P.pointerId)return;let w=P.clientX-O.x;if(!O.anda){if(Math.abs(P.clientY-O.y)>10&&Math.abs(w)<10){_.current=null;return}if(Math.abs(w)<8)return;O.anda=m.current=!0,G.dataset.arrasta="",P.currentTarget.setPointerCapture(P.pointerId)}P.timeStamp>O.ut&&(O.v=(P.clientX-O.ux)/(P.timeStamp-O.ut),O.ux=P.clientX,O.ut=P.timeStamp);let W=w/O.passo,J=W>0?v:e.length-1-v;Math.abs(W)>J&&(W=Math.sign(W)*(J+(Math.abs(W)-J)*.22)),O.quanto=W,G.style.setProperty("--arrasto",W.toFixed(4))},H=P=>{let O=_.current,G=D.current;if(!O||O.id!==P.pointerId||(_.current=null,!O.anda))return;delete G.dataset.arrasta,G.style.setProperty("--arrasto","0");let w=P.timeStamp-O.ut<80?O.v*Math.sign(O.passo):0,W=Math.round(O.quanto)||(Math.abs(O.quanto)>.25||Math.abs(w)>.35?Math.sign(O.quanto):0);P.type==="pointerup"&&W&&h(v-W)},$=P=>{let O={ArrowRight:1,ArrowLeft:-1}[P.key]*(Tt(We())?-1:1),G=P.key==="Home"?0:P.key==="End"?e.length-1:v+O;Number.isNaN(G)||!e[G]||(P.preventDefault(),h(G),P.currentTarget.children[G].focus())},V=P=>{l?.onContinue?l.onContinue(P):b(null)};return(0,oe.jsxs)("section",{ref:S,className:qd("ob-precos",p),style:d,"data-layout":u,"data-planos":e.length,"aria-label":f??E("aui.price.plans"),children:[F&&(0,oe.jsx)("div",{className:"ob-precos__periodo",children:(0,oe.jsx)(Va,{"aria-label":E("aui.price.period"),variant:"tray",size:"md",value:k,onChange:N,options:[{value:"month",label:E("aui.price.month")},{value:"year",label:E("aui.price.year")}]})}),(0,oe.jsx)("div",{className:"ob-precos__palco",onPointerDown:L,onPointerMove:z,onPointerUp:H,onPointerCancel:H,onClickCapture:P=>{m.current&&(m.current=!1,P.preventDefault(),P.stopPropagation())},children:(0,oe.jsx)("ul",{ref:D,className:"ob-precos__trilho",children:e.map((P,O)=>(0,oe.jsx)("li",{className:"ob-precos__item","data-frente":O===v||void 0,style:{"--d":O-v,zIndex:e.length-Math.abs(O-v)},onClick:C===!1&&O!==v?()=>h(O):void 0,children:(0,oe.jsx)(Gd,{plano:P,moeda:t,periodo:k,pessoas:R[P.id]??P.seats?.defaultValue??P.seats?.min??1,mudaPessoas:G=>I(w=>({...w,[P.id]:G})),escolhe:T,ocupado:M===P.id,verso:q===P.id,confirma:{...l,segue:V},fundo:C===!1&&O!==v})},P.id))})}),e.length>1&&(0,oe.jsx)("div",{className:"ob-precos__pontos",role:"group","aria-label":E("aui.price.plans"),onKeyDown:$,children:e.map((P,O)=>(0,oe.jsx)("button",{type:"button","aria-label":E("aui.price.go",{plan:P.name}),"aria-current":O===v||void 0,onClick:()=>h(O),children:(0,oe.jsx)("i",{})},P.id))})]})}var ds=j(ce(),1);var tt=e=>typeof e=="number"&&Number.isFinite(e),ma=e=>Ie(e,e!==0&&Math.abs(e)<.01?{maximumSignificantDigits:3}:void 0);function di(e,t){return t==="%"?Ie(e/100,{style:"percent",maximumFractionDigits:2}):ma(e)+(t?" "+t:"")}var Be=j(Q(),1),Yd=({rumo:e})=>(0,Be.jsx)("svg",{className:"ob-indicador__sinal",viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:Ye[e==="same"?"minus":"arrow-right"]()}),jn=({espera:e,largura:t,altura:a,children:i,...n})=>(0,Be.jsxs)("div",{...n,"data-espera":e||void 0,children:[e?(0,Be.jsx)("div",{className:"ob-indicador__guarda",children:i}):i,e&&(0,Be.jsx)(wn,{className:"ob-indicador__esqueleto",width:t,height:a,"aria-hidden":"true"})]});function ps({label:e,value:t,change:a,changeUnit:i,period:n,betterWhen:o="higher",chart:r,footer:s,loading:c=!1,className:l,...u}){de();let p=(0,ds.useId)(),d=t==null||t===""||Number.isNaN(t),f=d?"\u2013":typeof t=="number"?ma(t):String(t),k=f.length>15?"pequeno":f.length>9?"medio":void 0,N=tt(a),g=!N||a===0?"same":a>0?"up":"down",y=g==="same"?"neutro":g==="up"==(o!=="lower")?"bom":"ruim",R=N||c&&(a!==void 0||n!=null),I=N||c?di(Math.abs(N?a:10),i):"",M=N&&a===0;return(0,Be.jsxs)("div",{...u,className:["ob-indicador",l].filter(Boolean).join(" "),role:"group","aria-labelledby":p,children:[(0,Be.jsx)("p",{id:p,className:"ob-indicador__rotulo",children:e}),c&&(0,Be.jsx)("span",{className:"ob-sr",role:"status",children:E("aui.loading")}),(0,Be.jsx)(jn,{espera:c,largura:"min(96px, 60%)",altura:24,className:"ob-indicador__valor","data-tamanho":k,children:d?(0,Be.jsxs)(Be.Fragment,{children:[(0,Be.jsx)("span",{"aria-hidden":"true",children:f}),(0,Be.jsx)("span",{className:"ob-sr",children:E("aui.noValue")})]}):f}),R&&(0,Be.jsxs)(jn,{espera:c,largura:"min(150px, 80%)",altura:12,className:"ob-indicador__linha",children:[(0,Be.jsxs)("span",{className:"ob-indicador__mudanca","data-tom":y,"data-rumo":g,children:[(0,Be.jsx)(Yd,{rumo:g}),M?E("aui.change.same"):(0,Be.jsxs)(Be.Fragment,{children:[(0,Be.jsx)("span",{"aria-hidden":"true",children:I}),(0,Be.jsx)("span",{className:"ob-sr",children:E("aui.change."+g,{amount:I})})]})]}),n!=null&&(0,Be.jsxs)(Be.Fragment,{children:[" ",(0,Be.jsx)("span",{children:n})]})]}),r!=null&&(0,Be.jsx)(jn,{espera:c,largura:"100%",altura:10,className:"ob-indicador__grafico",children:r}),s!=null&&(0,Be.jsx)("div",{className:"ob-indicador__pe",children:s})]})}var ms=j(ce(),1);var _e=j(Q(),1),Xd=200,Zd=48,Qd=5,Jd={p:200,m:380,g:620},ep=7,tp=140,ap=14;function ip(e){let t=Math.min(...e),a=Math.max(...e);if(t===a){let l=Math.abs(t)>=1?Math.max(1,Math.abs(t)*.1):Math.abs(t)||1;t=t>=0?Math.max(0,t-l):t-l,a+=l}let i=l=>Number(l.toPrecision(15)),n=i((a-t)/3),o=10**Math.floor(Math.log10(n)),r=[1,2,5,10].map(l=>i(l*o)).find(l=>l>=n)??10*o;e.every(Number.isInteger)&&(r=Math.max(1,r));let s=Math.floor(i(t/r)),c=Math.ceil(i(a/r));return Array.from({length:c-s+1},(l,u)=>i((s+u)*r))}function np(e,t){if(t==="%")return e.map(a=>di(a,"%"));if(Math.max(...e.map(Math.abs))>=1e4){let a=e.map(i=>Ie(i,{notation:"compact",maximumFractionDigits:2}));if(new Set(a).size===a.length)return a}return e.map(a=>Ie(a,{maximumFractionDigits:20}))}function op(e){let t=Math.max(...e.map(i=>String(i).length)),a=Math.min(tp,t*ep);return Object.entries(Jd).map(([i,n])=>[i,Math.max(1,Math.ceil((a+ap)*(e.length-1)/(n-a)))])}function fs(e){let t=[];return e.forEach((a,i)=>{a!==null&&(i>0&&e[i-1]!==null?t.at(-1).push(i):t.push([i]))}),t}function hs({label:e,labels:t,current:a,previous:i,currentLabel:n,previousLabel:o,unit:r,height:s,compact:c=!1,initialPoint:l,className:u,...p}){de();let[d,f]=(0,ms.useState)(null),k=t.length,N=s??(c?Zd:Xd),g=w=>t.map((W,J)=>tt(w?.[J])?w[J]:null),y=[{nome:n??E("aui.trend.current"),tipo:"atual",valores:g(a)}];i&&y.push({nome:o??E("aui.trend.previous"),tipo:"anterior",valores:g(i)});let R=y.flatMap(w=>w.valores).filter(w=>w!==null),I=["ob-grafico",c&&"ob-grafico--mini",u].filter(Boolean).join(" ");if(!R.length)return(0,_e.jsx)("div",{...p,className:I,role:"group","aria-label":e,children:(0,_e.jsx)("p",{className:"ob-grafico__vazio",style:{height:N},children:E("aui.trend.empty")})});let M=c?[]:ip(R),B=c?[]:np(M,r),q=c?Math.min(...R):M[0],b=c?Math.max(...R):M.at(-1),C=c?Qd:0,x=w=>k===1?50:Number((w/(k-1)*100).toFixed(3)),S=w=>Number((b===q?N/2:C+(b-w)/(b-q)*(N-C*2)).toFixed(2)),D=Number.isInteger(l)&&l>=0&&l<k?l:null,_=d!==null&&d<k,m=_?d:D,v=D??t.findLastIndex((w,W)=>y.some(J=>J.valores[W]!==null)),F=(w,W)=>w.valores[W]===null?E("aui.noValue"):di(w.valores[W],r),h=m??v,T=`${t[h]}: `+y.map(w=>(y.length>1?w.nome+" ":"")+F(w,h)).join(", "),L=w=>{let W=w.currentTarget.getBoundingClientRect();W.width&&f(Math.max(0,Math.min(k-1,Math.round((w.clientX-W.left)/W.width*(k-1)))))},z=w=>{if(!(w.altKey||w.ctrlKey||w.metaKey)){if(w.key==="Escape"){if(!_)return;f(null),w.stopPropagation()}else{let W={ArrowRight:h+1,ArrowUp:h+1,ArrowLeft:h-1,ArrowDown:h-1,Home:0,End:k-1}[w.key];if(W===void 0)return;f(Math.max(0,Math.min(k-1,W)))}w.preventDefault()}},H=m===null?[]:y.map(w=>w.valores[m]).filter(w=>w!==null).map(S),$=H.length?Math.min(...H):N/2,V=H.length?Math.max(...H):N/2,P=w=>({left:x(w)+"%","--desliza":-x(w)+"%"}),O=$>=N-V?{bottom:N-$+14}:{top:V+14},G=c?[]:op(t);return(0,_e.jsxs)("div",{...p,className:I,children:[!c&&y.length>1&&(0,_e.jsx)("div",{className:"ob-grafico__legenda","aria-hidden":"true",children:y.map(w=>(0,_e.jsxs)("span",{children:[(0,_e.jsx)("i",{className:"ob-grafico__amostra","data-serie":w.tipo}),w.nome]},w.tipo))}),(0,_e.jsxs)("div",{className:"ob-grafico__corpo",children:[!c&&(0,_e.jsx)("div",{className:"ob-grafico__valores","aria-hidden":"true",style:{height:N},children:M.map((w,W)=>(0,_e.jsx)("span",{style:{top:S(w)},suppressHydrationWarning:!0,children:B[W]},w))}),(0,_e.jsxs)("div",{className:"ob-grafico__area","data-mexendo":_||void 0,style:{height:N},tabIndex:0,role:"slider","aria-label":e,"aria-orientation":"horizontal","aria-valuemin":1,"aria-valuemax":k,"aria-valuenow":h+1,"aria-valuetext":T,onPointerMove:L,onPointerDown:L,onPointerLeave:w=>{w.pointerType!=="touch"&&f(null)},onFocus:()=>f(w=>w??v),onBlur:()=>f(null),onKeyDown:z,children:[M.map(w=>(0,_e.jsx)("span",{className:"ob-grafico__apoio","data-zero":w===0&&q<0||void 0,style:{top:S(w)}},w)),m!==null&&(_||!c)&&(0,_e.jsx)("span",{className:"ob-grafico__guia",style:{left:x(m)+"%"}}),(0,_e.jsx)("svg",{className:"ob-grafico__linhas",viewBox:`0 0 100 ${N}`,preserveAspectRatio:"none","aria-hidden":"true",focusable:"false",children:[...y].reverse().map(w=>(0,_e.jsx)("path",{"data-serie":w.tipo,vectorEffect:"non-scaling-stroke",d:fs(w.valores).filter(W=>W.length>1).map(W=>"M"+W.map(J=>`${x(J)} ${S(w.valores[J])}`).join("L")).join("")},w.tipo))}),[...y].reverse().flatMap(w=>fs(w.valores).filter(W=>W.length===1).map(([W])=>(0,_e.jsx)("span",{className:"ob-grafico__ponto","data-serie":w.tipo,style:{left:x(W)+"%",top:S(w.valores[W])}},w.tipo+W))),m!==null&&[...y].reverse().map(w=>w.valores[m]!==null&&(0,_e.jsx)("span",{className:"ob-grafico__ponto","data-marcado":"","data-serie":w.tipo,style:{left:x(m)+"%",top:S(w.valores[m])}},w.tipo)),m!==null&&(_||!c)&&(0,_e.jsxs)("div",{className:"ob-grafico__etiqueta","aria-hidden":"true",style:{...P(m),...O},children:[(0,_e.jsx)("span",{className:"ob-grafico__quando",children:t[m]}),y.map(w=>(0,_e.jsxs)("span",{className:"ob-grafico__par",children:[y.length>1&&(0,_e.jsxs)("span",{className:"ob-grafico__nome",children:[(0,_e.jsx)("i",{className:"ob-grafico__amostra","data-serie":w.tipo}),w.nome]}),(0,_e.jsx)("strong",{children:F(w,m)})]},w.tipo))]})]}),!c&&(0,_e.jsx)("div",{className:"ob-grafico__datas","aria-hidden":"true",children:t.map((w,W)=>{let J=G.filter(([,Z])=>(k-1-W)%Z===0).map(([Z])=>Z).join(" ");return J&&(0,_e.jsx)("span",{"data-cabe":J,style:P(W),children:w},W)})})]}),(0,_e.jsx)("div",{className:"ob-sr",children:(0,_e.jsxs)("table",{children:[(0,_e.jsx)("caption",{children:e}),(0,_e.jsx)("thead",{children:(0,_e.jsxs)("tr",{children:[(0,_e.jsx)("td",{}),y.map(w=>(0,_e.jsx)("th",{scope:"col",children:w.nome},w.tipo))]})}),(0,_e.jsx)("tbody",{children:t.map((w,W)=>(0,_e.jsxs)("tr",{children:[(0,_e.jsx)("th",{scope:"row",children:w}),y.map(J=>(0,_e.jsx)("td",{children:F(J,W)},J.tipo))]},W))})]})})]})}var Hi=j(ce(),1);var ha=j(ce(),1);var Vn=700;function Ua(e,t,a,i){let n=(0,ha.useRef)(null);(0,ha.useLayoutEffect)(()=>{let o=e.current,r=n.current=Pt([o],()=>a(o),{prende:!0,...i}),s=new ResizeObserver(()=>r.desenha());return s.observe(o),()=>{s.disconnect(),r.fim(),n.current=null}},[]),(0,ha.useLayoutEffect)(()=>{n.current?.vai(t)},[t])}function Ka(e){let[t,a]=(0,ha.useState)(e),i=(0,ha.useRef)(e);return(0,ha.useLayoutEffect)(()=>{let n=i.current;if(Object.is(n,e))return;let o=()=>{i.current=e,a(e)};if(typeof n!="number"||typeof e!="number"||ye()||document.hidden)return o();let r=Number.isInteger(e)?1:100,s=0,c=0,l=u=>{c||(c=u);let p=Math.min(1,(u-c)/Vn);if(p>=1)return o();i.current=Math.round((n+(e-n)*(1-(1-p)**3))*r)/r,a(i.current),s=requestAnimationFrame(l)};return s=requestAnimationFrame(l),()=>cancelAnimationFrame(s)},[e]),t}var $e=j(Q(),1),Ga=240,Bi=96,rp=1.25,pi=(e,t)=>{let a=e*Math.PI/180;return[120+t*Math.sin(a),120-t*Math.cos(a)].map(i=>i.toFixed(2))},sp=`M${pi(-Ga/2,Bi).join(" ")}A${Bi} ${Bi} 0 1 1 ${pi(Ga/2,Bi).join(" ")}`,cp=[["s",3,"shade"],["l",-3,"light"]],up=({id:e})=>(0,$e.jsxs)("filter",{id:e,x:"-10%",y:"-10%",width:"120%",height:"120%",colorInterpolationFilters:"sRGB",children:[cp.map(([t,a,i])=>[(0,$e.jsx)("feFlood",{style:{floodColor:`var(--color-relief-${i})`},result:t},t),(0,$e.jsx)("feComposite",{in:t,in2:"SourceAlpha",operator:"out",result:t+1},t+1),(0,$e.jsx)("feGaussianBlur",{in:t+1,stdDeviation:"3",result:t+2},t+2),(0,$e.jsx)("feOffset",{in:t+2,dx:a,dy:a,result:t+3},t+3),(0,$e.jsx)("feComposite",{in:t+3,in2:"SourceAlpha",operator:"in",result:t+4},t+4)]),(0,$e.jsxs)("feMerge",{children:[(0,$e.jsx)("feMergeNode",{in:"SourceGraphic"}),(0,$e.jsx)("feMergeNode",{in:"s4"}),(0,$e.jsx)("feMergeNode",{in:"l4"})]})]}),lp=(e,t)=>{let a=Number((e/t*100).toPrecision(12));return e<t?Math.min(99,Math.round(a)):Math.floor(a)};function gs({value:e,goal:t,max:a,label:i,goalLabel:n,format:o=ma,className:r,...s}){de();let c=(0,Hi.useRef)(null),l="ob-meta"+(0,Hi.useId)().replace(/\W/g,""),u=tt(e),p=tt(t)&&t>0?t:null,d=Math.max(p??0,tt(a)?a:(p??(u?Math.abs(e):0))*rp)||1,f=u?Math.max(0,Math.min(1,e/d)):0,k=Ka(u?e:null);Ua(c,f*Ga/360,S=>({raio:S.clientWidth*.4,grosso:S.clientWidth*.021,centro:S.clientWidth/2}),{comeco:-Ga/2});let N=S=>E("aui.goal.of",{percent:Ie(lp(S,p)/100,{style:"percent",maximumFractionDigits:0})}),g=!u||!p?null:e===p?E("aui.goal.met"):e<p?E("aui.goal.left",{count:p-e,amount:o(p-e)}):E("aui.goal.over",{amount:o(e-p)}),y=u?String(o(e)):"\u2014",R=-Ga/2+Ga*(p??0)/d,[I,M]=pi(R,115),B=Math.sin(R*Math.PI/180),[q,b]=pi(R,85),[C,x]=pi(R,107);return(0,$e.jsxs)("div",{...s,className:["ob-meta",r].filter(Boolean).join(" "),role:"meter","aria-label":i,"aria-valuemin":0,"aria-valuemax":d,"aria-valuenow":u?Math.max(0,Math.min(d,e)):0,"aria-valuetext":u?[y,p&&N(e),g].filter(Boolean).join(", "):E("aui.noValue"),children:[(0,$e.jsxs)("div",{className:"ob-meta__arco",style:{"--letras":y.length},children:[(0,$e.jsxs)("svg",{viewBox:"0 0 240 196","aria-hidden":"true",focusable:"false",children:[(0,$e.jsx)(up,{id:l}),(0,$e.jsx)("path",{d:sp,filter:`url(#${l})`})]}),(0,$e.jsx)("span",{ref:c,className:"ob-meta__traco"}),p&&(0,$e.jsx)("svg",{viewBox:"0 0 240 196","aria-hidden":"true",focusable:"false",children:(0,$e.jsx)("line",{x1:q,y1:b,x2:C,y2:x})}),p&&(0,$e.jsx)("small",{className:"ob-meta__nome","data-lado":B>.35?"fim":B<-.35?"comeco":void 0,style:{left:I/240*100+"%",top:M/196*100+"%"},children:n??E("aui.goal.name")}),(0,$e.jsxs)("span",{className:"ob-meta__meio",children:[(0,$e.jsx)("strong",{children:k===null||!u?y:o(k)}),u&&p&&(0,$e.jsx)("span",{children:N(k??e)})]})]}),g&&(0,$e.jsx)("p",{className:"ob-meta__falta",children:g})]})}var _a=j(ce(),1);var It=j(Q(),1),dp=e=>[...e].sort((t,a)=>(tt(a.value)?a.value:-1/0)-(tt(t.value)?t.value:-1/0)||0);function pp({item:e,topo:t,primeiro:a,format:i}){let n=(0,_a.useRef)(null),o=tt(e.value),r=Ka(o?e.value:null);return Ua(n,o&&t>0?Math.max(0,e.value/t):0,s=>({comprimento:s.clientWidth,alto:s.clientHeight,grosso:4,borda:s.clientHeight/2})),(0,It.jsxs)("li",{"data-id":e.id,"data-primeiro":a||void 0,children:[(0,It.jsx)("span",{className:"ob-ranking__nome",children:e.label}),(0,It.jsx)("span",{ref:n,className:"ob-ranking__sulco","aria-hidden":"true"}),(0,It.jsx)("b",{className:"ob-ranking__valor",children:o?i(r??e.value):(0,It.jsxs)(It.Fragment,{children:[(0,It.jsx)("span",{"aria-hidden":"true",children:"\u2014"}),(0,It.jsx)("span",{className:"ob-sr",children:E("aui.noValue")})]})})]})}function bs({items:e,label:t,format:a=ma,className:i,...n}){de();let o=(0,_a.useRef)(null),r=(0,_a.useRef)(new Map),s=(0,_a.useRef)(new Map),c=dp(e),l=tt(c[0]?.value)?c[0].value:0,u=JSON.stringify(c.map(p=>p.id));return(0,_a.useLayoutEffect)(()=>{let p=r.current,d=new Map;for(let f of o.current.children){let k=f.dataset.id,N=f.offsetTop;if(d.set(k,N),!p.has(k)||ye()||typeof f.animate!="function")continue;let g=parseFloat(getComputedStyle(f).translate.split(" ")[1])||0,y=p.get(k)+g-N;s.current.get(k)?.cancel(),Math.abs(y)>.5&&s.current.set(k,f.animate([{translate:`0 ${y}px`},{translate:"0 0"}],{duration:Vn,easing:"cubic-bezier(0.5, 0, 0.2, 1)"}))}r.current=d},[u]),(0,_a.useLayoutEffect)(()=>{let p=new ResizeObserver(()=>{r.current=new Map([...o.current.children].map(d=>[d.dataset.id,d.offsetTop]))});return p.observe(o.current),()=>p.disconnect()},[]),(0,It.jsx)("ol",{...n,ref:o,role:"list","aria-label":t,className:["ob-ranking",i].filter(Boolean).join(" "),children:c.map((p,d)=>(0,It.jsx)(pp,{item:p,topo:l,primeiro:d===0&&l>0,format:a},p.id))})}var at=j(Q(),1);function fp(e){let t=e.slice(1).map((i,n)=>tt(i)&&tt(e[n])&&e[n]>0?i/e[n]:null),a=Math.min(...t.filter(i=>i!==null));return{taxas:t,pior:a<1?t.indexOf(a):-1}}function mp({etapa:e,topo:t,taxa:a,pior:i,format:n}){let o=tt(e.value),r=Ka(o?e.value:null),s=a==null?null:Ie(a,{style:"percent",maximumFractionDigits:0});return(0,at.jsxs)("li",{children:[(0,at.jsx)("strong",{children:o?n(r??e.value):(0,at.jsxs)(at.Fragment,{children:[(0,at.jsx)("span",{"aria-hidden":"true",children:"\u2014"}),(0,at.jsx)("span",{className:"ob-sr",children:E("aui.noValue")})]})}),(0,at.jsx)("span",{className:"ob-funil__tubo","data-vazio":!(o&&e.value>0)||void 0,style:{"--parte":o&&t>0?Math.max(0,e.value/t):0},"aria-hidden":"true",children:(0,at.jsx)("i",{})}),(0,at.jsx)("span",{className:"ob-funil__nome",children:e.label}),s&&(0,at.jsxs)("span",{className:"ob-funil__passa","data-pior":i||void 0,children:[(0,at.jsx)("span",{"aria-hidden":"true",children:s}),(0,at.jsx)("span",{className:"ob-sr",children:E("aui.funnel.pass",{percent:s})})]})]})}function vs({stages:e,label:t,format:a=ma,unit:i,className:n,...o}){de();let r=e.map(d=>d.value),{taxas:s,pior:c}=fp(r),l=Math.max(0,...r.filter(tt)),u=c<0?0:r[c]-r[c+1],p=typeof i=="function"?i(u):i;return(0,at.jsxs)("div",{...o,className:["ob-funil",n].filter(Boolean).join(" "),role:"group","aria-label":t,children:[(0,at.jsx)("ol",{role:"list",style:{"--etapas":e.length},children:e.map((d,f)=>(0,at.jsx)(mp,{etapa:d,topo:l,taxa:s[f],pior:f===c,format:a},d.id??f))}),c>=0&&(0,at.jsxs)("p",{children:[E("aui.funnel.loss")," ",(0,at.jsx)("b",{children:E("aui.funnel.step",{from:e[c].label,to:e[c+1].label})}),", ",a(u),p?" "+p:""]})]})}var gt=j(ce(),1);var wa=j(ce(),1);var ht=j(Q(),1),Gt=({nome:e,size:t=18})=>typeof e!="string"?e??null:Ye[e]?(0,ht.jsx)("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:Ye[e]()}):null;function Un(){let e=(0,wa.useRef)(null);return Ua(e,"espera",()=>({raio:6.5,grosso:2,centro:9})),(0,ht.jsx)("span",{className:"ob-giro","aria-hidden":"true",children:(0,ht.jsx)("span",{ref:e,className:"ob-anel",style:{"--anel":"18px"}})})}var Ya=(...e)=>t=>e.forEach(a=>{typeof a=="function"?a(t):a&&(a.current=t)}),Fi=(e,t)=>E(e).split(/\{(\w+)\}/).map((a,i)=>(0,ht.jsx)(wa.Fragment,{children:i%2?t[a]:a},i));function Oi({botao:e,rotulo:t,vazio:a,parado:i,espera:n,onDictate:o,dictating:r,disabled:s}){let c=!!o&&!n&&(r||a);return(0,ht.jsx)("button",{ref:e,type:c?"button":"submit",className:"ob-pede__envia",onClick:c&&!s?o:void 0,"aria-label":c?E(r?"aui.dictate.stop":"aui.dictate"):t,"aria-disabled":(c?s:i)||void 0,children:n?(0,ht.jsx)(Un,{}):(0,ht.jsx)(Gt,{nome:c?r?"square":"mic":"arrow-right"})})}function qi({erro:e,children:t}){let[a,i]=(0,wa.useState)(e);(0,wa.useEffect)(()=>{e&&i(e)},[e]);let n=e||a;return(0,ht.jsxs)("div",{className:"ob-falha","data-erro":e?"":void 0,children:[t,(0,ht.jsx)("div",{className:"ob-falha__gaveta","aria-hidden":e?void 0:!0,children:(0,ht.jsx)("p",{children:n&&(0,ht.jsxs)(ht.Fragment,{children:[(0,ht.jsx)(Gt,{nome:"alert",size:16}),(0,ht.jsx)("span",{children:n})]})})})]})}var Pe=j(Q(),1);function xs({onAsk:e,onApply:t,onUndo:a,onDiscard:i,suggestions:n=[],onDictate:o,dictating:r=!1,value:s,defaultValue:c="",onChange:l,label:u,placeholder:p,disabled:d=!1,className:f,style:k,ref:N,...g}){de();let[y,R]=(0,gt.useState)(c),I=s??y,[M,B]=(0,gt.useState)("livre"),[q,b]=(0,gt.useState)(null),[C,x]=(0,gt.useState)(!1),[S,D]=(0,gt.useState)(!1),_=(0,gt.useRef)(null),m=(0,gt.useRef)(null),v=(0,gt.useRef)(null),F=(0,gt.useRef)(null),h=(0,gt.useRef)(null),T=(0,gt.useId)(),L=K=>{s===void 0&&R(K),l?.(K)},z=()=>{F.current?.abort(),F.current=null},H=(K,le=null)=>{B(K),b(le),D(!1)};(0,gt.useEffect)(()=>z,[]),(0,gt.useEffect)(()=>{h.current?.current?.focus({preventScroll:!0}),h.current=null},[M]);let $=async K=>{if(!K.trim()||C)return;z();let le=F.current=new AbortController;H("pensa");try{let He=await e(K.trim(),{signal:le.signal});if(le.signal.aborted)return;typeof He=="string"?H("texto",{answer:He}):He?.changes?.length?H("confere",He):H("texto",{answer:He?.answer??E("aui.ask.nothing")})}catch{le.signal.aborted||H("texto",{answer:E("aui.ask.failed")})}},V=async(K,le)=>{if(!C){x(!0),D(!1);try{await K?.(q),le()}catch{D(!0)}finally{x(!1)}}},P=()=>V(t,()=>{h.current=a?v:_,L(""),H("feito",q)}),O=()=>V(a,()=>{h.current=_,H("livre")}),G=()=>{C||(h.current=_,i?.(q),H("livre"))},w=K=>{K.key!=="Escape"||M!=="pensa"&&M!=="confere"||C||(K.preventDefault(),K.stopPropagation(),M==="confere"?G():(z(),H("livre")))},W=q?.changes??[],J=q?.done??E("aui.ask.done"),Z=d||!I.trim()||M==="pensa",ee=S?E("aui.ask.failed"):M==="pensa"?E("aui.ask.thinking"):M==="texto"?q.answer:M==="feito"?J:M==="confere"?[E("aui.ask.review"),...W.map(K=>`${K.label}: ${K.from!=null?K.from+" "+E("aui.ask.becomes")+" ":""}${K.to}`)].join(". "):"";return(0,Pe.jsxs)("div",{className:["ob-pede",f].filter(Boolean).join(" "),style:k,onKeyDown:w,children:[(0,Pe.jsx)("span",{className:"ob-sr",role:"status",children:ee}),M==="confere"&&(0,Pe.jsxs)("div",{className:"ob-pede__muda",role:"group","aria-labelledby":T,children:[(0,Pe.jsx)("h3",{id:T,children:E("aui.ask.review")}),(0,Pe.jsx)("dl",{children:W.map((K,le)=>(0,Pe.jsxs)("div",{children:[(0,Pe.jsx)("dt",{children:K.label}),(0,Pe.jsxs)("dd",{children:[K.from!=null&&(0,Pe.jsxs)(Pe.Fragment,{children:[(0,Pe.jsx)("s",{children:K.from}),(0,Pe.jsxs)("span",{className:"ob-sr",children:[" ",E("aui.ask.becomes")," "]})]}),K.to]})]},K.id??le))}),S&&(0,Pe.jsx)("p",{children:E("aui.ask.failed")}),(0,Pe.jsxs)("div",{className:"ob-pede__botoes",children:[(0,Pe.jsx)(ut,{size:"md",loading:C,onClick:P,children:E("aui.ask.apply")}),(0,Pe.jsx)(ut,{size:"md",variant:"ghost",onClick:G,children:E("aui.ask.discard")})]})]}),(M==="texto"||M==="feito")&&(0,Pe.jsxs)("div",{className:"ob-pede__resposta",children:[(0,Pe.jsx)("p",{children:S?E("aui.ask.failed"):M==="feito"?J:q.answer}),M==="feito"&&a&&(0,Pe.jsx)(ut,{ref:v,size:"sm",variant:"secondary",loading:C,onClick:O,children:E("aui.ask.undo")})]}),(0,Pe.jsxs)("form",{className:"ob-pede__campo",onSubmit:K=>{K.preventDefault(),Z||$(I)},children:[(0,Pe.jsx)(Gt,{nome:"wand"}),(0,Pe.jsx)("input",{...g,disabled:d,ref:Ya(_,N),type:"text",autoComplete:"off",enterKeyHint:"send","aria-label":u??E("aui.ask.label"),placeholder:p??E("aui.ask.placeholder"),value:I,onChange:K=>L(K.target.value)}),(0,Pe.jsx)(Oi,{botao:m,rotulo:E("aui.ask.send"),vazio:!I.trim(),parado:Z,espera:M==="pensa",onDictate:o,dictating:r,disabled:d})]}),n.length>0&&M!=="confere"&&(0,Pe.jsx)("div",{className:"ob-pede__ideias",children:n.map(K=>(0,Pe.jsx)(ut,{size:"sm",variant:"secondary",disabled:d,onClick:()=>{m.current.focus({preventScroll:!0}),L(K),$(K)},children:K},K))})]})}var Dt=j(ce(),1);var je=j(Q(),1),fi=64,$i=104,hp=82,Kn=90,gp=13,bp=60,Wi=30,Gn=60,vp=1.8,Xn={idle:"aui.voice.start",listening:"aui.voice.stop",thinking:"aui.cancel",speaking:"aui.voice.hush"},ys=["listening","thinking","speaking"],ws=e=>[Math.sin(e*2*Math.PI),-Math.cos(e*2*Math.PI)],Xa=e=>e.toFixed(2),Yn=(e,t)=>{let[a,i]=ws(e/fi);return[Xa($i+a*t),Xa($i+i*t)]},_s=(e,t)=>{let[a,i]=Yn(e,hp),[n,o]=Yn(e,t);return{x1:a,y1:i,x2:n,y2:o}};function ks(e,t,a,i=0){let n=.05+.15*e+.05*a,o=28,r=Array.from({length:o},(c,l)=>{let u=l/o,[p,d]=ws(u),f=(27+5*e)*(1-i)*(1+n*Math.sin(6*Math.PI*u+t*1.7)+n*.8*Math.sin(4*Math.PI*u-t*1.2));return[$i+p*f,$i+d*f]}),s=(c,l)=>Xa((c[0]+l[0])/2)+" "+Xa((c[1]+l[1])/2);return"M"+s(r[o-1],r[0])+r.map((c,l)=>"Q"+Xa(c[0])+" "+Xa(c[1])+" "+s(c,r[(l+1)%o])).join("")+"Z"}function xp(e,t){let a=typeof e=="function"?e():e;return tt(a)?Math.min(1,Math.max(0,a)):.28+.14*Math.sin(t*2.6)}var yp=e=>e.toque?.34*Math.sin(2*Math.PI*(1-e.toque))*e.toque:0;function _p(e,t){let a=(t.listening+t.speaking)*t.voz,i=e.querySelectorAll(".ob-voz__viva");for(let n=0;n<fi;n++){let o=.5+.5*Math.sin(n*.9+t.t*7)*Math.sin(n*.37-t.t*4),r=((t.t*.8-n/fi)%1+1)%1,[s,c]=Yn(n,Kn+gp*a*o);i[n].setAttribute("x2",s),i[n].setAttribute("y2",c),i[n].style.opacity=Math.min(1,(t.listening+t.speaking)*(.35+.65*o)+t.thinking*Math.max(0,1-r/.32)).toFixed(3)}e.lastElementChild.setAttribute("d",ks(a,t.t,t.thinking,yp(t)))}function wp(e,t){let a=o=>{let r=Math.min(o*Gn,t.som.length-1.001),s=Math.floor(r);return t.som[s]+(t.som[s+1]-t.som[s])*(r-s)},i=.5+.5*Math.sin(t.t*2.6),n=e.children;for(let o=0;o<Wi;o++){let r=o/(Wi-1),s=Math.abs(r-.5),c=t.listening*a((Wi-1-o)*.055)+t.speaking*a(s*1.6)*(1-.6*s)+t.thinking*.42*Math.exp(-(((r-i)/.12)**2));n[o].style.transform=`scaleY(${(.1+.9*Math.min(1,c)).toFixed(3)})`}}function Ms(e,t,a){let i=(0,Dt.useRef)(null),n=(0,Dt.useRef)(t),o=(0,Dt.useRef)(null);return(0,Dt.useEffect)(()=>{n.current=t}),(0,Dt.useEffect)(()=>{let r={t:1.2,voz:0,toque:0,listening:0,thinking:0,speaking:0,state:"idle",som:new Array(Math.ceil(vp*Gn)).fill(0)},s=0,c=0,l=0,u=p=>{let d=c?Math.min(.05,(p-c)/1e3):0,f=xp(n.current,r.t);for(c=p,r.t+=d,r.voz+=(f-r.voz)*Math.min(1,d*(f>r.voz?20:9)),l+=d*Gn;l>=1;l--)r.som.pop(),r.som.unshift(r.voz);r.toque=Math.max(0,r.toque-d/.5);let k=r.toque>0;for(let N of ys){let g=r.state===N?1:0;r[N]+=(g-r[N])*Math.min(1,d*7),Math.abs(g-r[N])<.004&&(r[N]=g),(g||r[N])&&(k=!0)}a(i.current,r),s=k?requestAnimationFrame(u):0,k||(r.voz=0,r.som.fill(0))};return o.current={vai(p){if(r.state=p,!ye())return this.liga();for(let d of ys)r[d]=p===d?1:0;r.voz=.5,r.som.forEach((d,f)=>{r.som[f]=.25+.35*Math.abs(Math.sin(f*.21))}),a(i.current,r)},toca(){ye()||(r.toque=1,this.liga())},liga(){s||(c=0,s=requestAnimationFrame(u))}},()=>{cancelAnimationFrame(s),o.current=null}},[]),(0,Dt.useEffect)(()=>{o.current?.vai(e)},[e]),{alvo:i,toca:()=>o.current?.toca()}}function Ns(e,t,a){!ye()&&typeof e.animate=="function"&&e.animate([{offset:.3,transform:`scale(${t})`,boxShadow:`var(${a})`}],{duration:420,easing:"cubic-bezier(0.3, 0, 0.3, 1)"})}function kp({espera:e,children:t}){let[a]=(0,Dt.useState)(e);return(0,je.jsx)("span",{className:"ob-voz__palavra",style:{animationDelay:a+"ms"},children:t})}function Mp({texto:e}){let t=(0,Dt.useRef)(0),a=e.trim().split(/\s+/);return(0,Dt.useEffect)(()=>{t.current=a.length}),a.map((i,n)=>(0,je.jsxs)("span",{children:[n?" ":"",(0,je.jsx)(kp,{espera:Math.max(0,n-t.current)*bp,children:i})]},n))}function Es(e){let t=Xn[e]?e:"idle",[a,i]=(0,Dt.useState)({agora:t,n:0,mudou:!1});return a.agora!==t&&i({agora:t,n:a.n+(t==="listening"||t==="speaking"?1:0),mudou:!0}),{agora:t,vez:a.n,mudou:a.mudou}}function Cs({agora:e,vez:t,text:a,hint:i}){let n=typeof a=="string"?a.trim():"";return(0,je.jsxs)("div",{className:"ob-voz__fala",children:[(0,je.jsx)("span",{role:"status",children:(0,je.jsx)(ba,{tone:e==="idle"?"neutral":"info",dot:!0,children:E("aui.voice."+e)})}),(0,je.jsx)("p",{"data-quieta":e==="idle"||e==="thinking"||void 0,children:n?(0,je.jsx)(Mp,{texto:n},t):e==="idle"?i??E("aui.voice.hint"):null})]})}var Ts=(...e)=>e.filter(Boolean).join(" ");function Ss({state:e="idle",level:t,text:a,hint:i,disabled:n=!1,onClick:o,className:r,style:s,...c}){de();let{agora:l,vez:u}=Es(e),{alvo:p,toca:d}=Ms(l,t,_p);return(0,je.jsxs)("div",{className:Ts("ob-voz",r),style:s,children:[(0,je.jsx)("button",{type:"button","aria-label":E(Xn[l]),...c,disabled:n,className:"ob-voz__botao","data-estado":l,onClick:f=>{Ns(f.currentTarget,.94,"--shadow-raised-sm"),d(),o?.(f)},children:(0,je.jsxs)("svg",{ref:p,viewBox:"0 0 208 208","aria-hidden":"true",focusable:"false",children:[Array.from({length:fi},(f,k)=>(0,je.jsx)("line",{..._s(k,Kn)},k)),Array.from({length:fi},(f,k)=>(0,je.jsx)("line",{className:"ob-voz__viva",..._s(k,Kn),style:{opacity:0}},"v"+k)),(0,je.jsx)("path",{d:ks(0,1.2,0)})]})}),(0,je.jsx)(Cs,{agora:l,vez:u,text:a,hint:i})]})}function As({state:e="idle",level:t,text:a,hint:i,disabled:n=!1,onClick:o,className:r,style:s,...c}){de();let{agora:l,vez:u,mudou:p}=Es(e),{alvo:d}=Ms(l,t,wp),f=l==="idle";return(0,je.jsxs)("div",{className:Ts("ob-voz ob-voz--fita",r),style:s,children:[(0,je.jsxs)("div",{className:"ob-voz__fita","data-estado":l,"data-parada":n||void 0,children:[(0,je.jsx)("button",{type:"button","aria-label":E(Xn[l]),...c,disabled:n,onClick:k=>{Ns(k.currentTarget,.88,"--shadow-inset-sm"),o?.(k)},children:(0,je.jsx)("span",{"data-entra":p||void 0,children:(0,je.jsx)(Gt,{nome:f?"mic":"square",size:20})},String(f))}),(0,je.jsx)("div",{ref:d,className:"ob-voz__barras","aria-hidden":"true",children:Array.from({length:Wi},(k,N)=>(0,je.jsx)("i",{},N))})]}),(0,je.jsx)(Cs,{agora:l,vez:u,text:a,hint:i})]})}var nt=j(ce(),1);var it=j(Q(),1);function Np({de:e,quem:t,nova:a,children:i}){let[n]=(0,nt.useState)(a);return(0,it.jsxs)("div",{className:"ob-conversa__balao","data-de":e,"data-entra":n||void 0,children:[(0,it.jsxs)("span",{className:"ob-sr",children:[t," "]}),i]})}function Ls({messages:e,onSend:t,waiting:a=!1,theirName:i,label:n,suggestions:o=[],onDictate:r,dictating:s=!1,value:c,defaultValue:l="",onChange:u,placeholder:p,disabled:d=!1,className:f,style:k,ref:N,...g}){de();let[y,R]=(0,nt.useState)(l),I=c??y,M=(0,nt.useRef)(I),[B,q]=(0,nt.useState)(!1),[b,C]=(0,nt.useState)(!1),[x,S]=(0,nt.useState)(!1),D=(0,nt.useRef)(null),_=(0,nt.useRef)(null),m=(0,nt.useRef)(null),v=(0,nt.useRef)(!1),F=(0,nt.useRef)(!0),h=(0,nt.useRef)(0),T=(0,nt.useRef)(null);(0,nt.useEffect)(()=>{M.current=I}),(0,nt.useEffect)(()=>S(!0),[]);let L=O=>{M.current=O,c===void 0&&R(O),u?.(O)},z=e.at(-1),H=e.length+"|"+(z?.id??"")+"|"+a;(0,nt.useLayoutEffect)(()=>{let O=D.current,G=T.current!==null&&T.current!==H,w=G&&z?.from==="me"&&T.current.split("|")[1]!==String(z.id);(F.current||w)&&(F.current=!0,O.scrollTo({top:O.scrollHeight,behavior:G&&!ye()?"smooth":"auto"})),T.current=H});let $=O=>{let G=O.currentTarget;G.scrollHeight-G.clientHeight-G.scrollTop<24?F.current=!0:G.scrollTop<h.current&&(F.current=!1),h.current=G.scrollTop},V=async O=>{let G=O.trim();if(!(!G||v.current||d)){v.current=!0,C(!1),L("");try{let w=t(G);typeof w?.then=="function"&&(q(!0),await w)}catch{L([G,M.current].filter(Boolean).join(" ")),C(!0)}finally{v.current=!1,q(!1)}}},P=!I.trim();return(0,it.jsxs)("div",{className:["ob-conversa",f].filter(Boolean).join(" "),style:k,children:[(0,it.jsxs)("div",{ref:D,className:"ob-conversa__rola",role:"log","aria-label":n??E("aui.chat.label"),tabIndex:0,onScroll:$,children:[e.map(O=>(0,it.jsx)(Np,{de:O.from,nova:x,quem:O.from==="me"?E("aui.chat.mine"):i?i+":":E("aui.chat.theirs"),children:O.text},O.id)),a&&(0,it.jsxs)("div",{className:"ob-conversa__balao","data-de":"them","data-entra":x||void 0,children:[(0,it.jsx)("span",{className:"ob-sr",children:E("aui.chat.waiting")}),(0,it.jsxs)("span",{className:"ob-conversa__espera","aria-hidden":"true",children:[(0,it.jsx)("i",{}),(0,it.jsx)("i",{}),(0,it.jsx)("i",{})]})]})]}),(0,it.jsx)("span",{className:"ob-sr",role:"status",children:b?E("aui.chat.failed"):""}),(0,it.jsx)(qi,{erro:b?E("aui.chat.failed"):null,children:(0,it.jsxs)("form",{className:"ob-pede__campo ob-conversa__campo",onSubmit:O=>{O.preventDefault(),!P&&(V(I),_.current.focus({preventScroll:!0}))},children:[(0,it.jsx)("input",{...g,disabled:d,ref:Ya(_,N),type:"text",autoComplete:"off",enterKeyHint:"send","aria-invalid":b||void 0,"aria-label":E("aui.chat.message"),placeholder:p??E("aui.chat.placeholder"),value:I,onChange:O=>{C(!1),L(O.target.value)}}),(0,it.jsx)(Oi,{botao:m,rotulo:E("aui.chat.send"),vazio:P,parado:d||P||B,espera:B,onDictate:r,dictating:s,disabled:d})]})}),o.length>0&&(0,it.jsx)("div",{className:"ob-pede__ideias",children:o.map(O=>(0,it.jsx)(ut,{size:"sm",variant:"secondary",disabled:d,onClick:()=>{m.current.focus({preventScroll:!0}),V(O)},children:O},O))})]})}var hi=j(ce(),1);var Te=j(Q(),1),Zn=4;function mi(e){if(e instanceof Date)return Number.isNaN(e.getTime())?null:e.getHours()*60+e.getMinutes();let t=/^(\d{1,2}):(\d{2})$/.exec(e??"");return t&&t[1]<24&&t[2]<60?t[1]*60+ +t[2]:null}var zs=(e,t)=>Ie(e,{style:"unit",unit:t,unitDisplay:"short"}),Ep=e=>[e>=60&&zs(Math.floor(e/60),"hour"),(e%60>0||e<60)&&zs(e%60,"minute")].filter(Boolean).join(" ");function Cp(e,t){let a=e.map(r=>({...r,min:mi(r.time)})).sort((r,s)=>(r.min??1/0)-(s.min??1/0)||0),i=r=>t!==null&&r.min!==null&&r.min<=t,n=t===null?-1:a.findIndex(r=>r.min!==null&&r.min>t),o=Math.max(0,Math.min((n<0?t===null?0:a.length:n)-1,a.length-Zn));return a.map((r,s)=>({...r,passou:i(r),proximo:s===n})).slice(o,o+Zn)}var Tp=e=>new Intl.DateTimeFormat(We(),{hour:"numeric",minute:"2-digit",timeZone:"UTC"}).formatToParts(new Date(Date.UTC(2e3,0,1,0,e)));function ji(e,t,a){let i=mi(e);if(i===null||t)return t&&i!==null?t(e):e;let n=Tp(i);if(!a)return n.map(s=>s.value).join("");let o=n.filter(s=>s.type!=="dayPeriod").map(s=>s.value).join("").trim(),r=n.find(s=>s.type==="dayPeriod")?.value;return r?(0,Te.jsxs)(Te.Fragment,{children:[(0,Te.jsx)("span",{children:o})," ",(0,Te.jsx)("small",{children:r})]}):o}function Sp({time:e,format:t}){let[a,i]=(0,hi.useState)({time:e,n:0});a.time!==e&&i({time:e,n:a.n+1});let n=mi(e);return(0,Te.jsx)("time",{className:"ob-dia__hora","data-muda":a.n>0||void 0,dateTime:n===null?void 0:String(Math.floor(n/60)).padStart(2,"0")+":"+String(n%60).padStart(2,"0"),children:ji(e,t,!0)},a.n)}function Rs({items:e=[],now:t,label:a,doneText:i,loading:n=!1,format:o,className:r,...s}){de();let[c,l]=(0,hi.useState)(null),u=t!==void 0;(0,hi.useEffect)(()=>{if(u)return;let R=()=>l(mi(new Date)),I=setInterval(R,1e4);return R(),()=>clearInterval(I)},[u]);let p=u?mi(t):c,d=n?[]:Cp(e,p),f=d.find(R=>R.was!=null&&!R.passou),k=d.find(R=>R.proximo),N=p!==null&&!k,g=f&&{name:(0,Te.jsx)("b",{children:f.label}),was:(0,Te.jsxs)(Te.Fragment,{children:[(0,Te.jsx)("s",{children:ji(f.was,o)}),(0,Te.jsxs)("span",{className:"ob-sr",children:[" ",E("aui.ask.becomes")]})]}),time:(0,Te.jsx)("b",{children:ji(f.time,o)})},y=Array.from({length:Math.min(Zn,e.length||3)},(R,I)=>I);return(0,Te.jsxs)("div",{...s,className:["ob-dia",r].filter(Boolean).join(" "),"aria-busy":n||void 0,children:[(0,Te.jsx)("span",{className:"ob-sr",role:"status",children:n?E("aui.loading"):f?Fi("aui.day.changed",{...g,was:(0,Te.jsxs)(Te.Fragment,{children:[ji(f.was,o)," ",E("aui.ask.becomes")]})}):""}),n?(0,Te.jsx)("div",{className:"ob-dia__colunas","data-vazia":"","aria-hidden":"true",style:{"--colunas":y.length},children:y.map(R=>(0,Te.jsxs)("div",{children:[(0,Te.jsx)("i",{}),(0,Te.jsx)("i",{}),(0,Te.jsx)("i",{})]},R))}):d.length>0&&(0,Te.jsx)("ol",{className:"ob-dia__colunas",role:"list","aria-label":a,style:{"--colunas":d.length},children:d.map((R,I)=>(0,Te.jsxs)("li",{"data-passou":R.passou||void 0,"data-proximo":R.proximo||void 0,children:[(0,Te.jsx)(Gt,{nome:R.icon,size:22}),(0,Te.jsx)(Sp,{time:R.time,format:o}),(0,Te.jsx)("span",{className:"ob-dia__nome",children:R.label}),R.passou&&(0,Te.jsx)("span",{className:"ob-sr",children:E("aui.day.past")})]},R.id??I))}),(0,Te.jsx)("p",{children:n?null:g?Fi("aui.day.changed",g):k?Fi("aui.day.in",{name:(0,Te.jsx)("b",{children:k.label}),time:Ep(k.min-p)}):N||!e.length?i??E("aui.day.done"):null})]})}var Bt=j(ce(),1);var Nt=j(Q(),1);function Ps({children:e,icon:t="plus",onAction:a,onUndo:i,busyLabel:n,doneLabel:o,errorText:r,defaultDone:s=!1,disabled:c=!1,className:l,style:u,ref:p,...d}){de();let[f,k]=(0,Bt.useState)(s?"feito":"livre"),[N,g]=(0,Bt.useState)(null),[y,R]=(0,Bt.useState)(!1),I=(0,Bt.useRef)(null),M=(0,Bt.useRef)(null),B=(0,Bt.useRef)(null),q=(0,Bt.useRef)(null),b=(0,Bt.useRef)(!1),C=(0,Bt.useRef)(!1),x=f==="feito"||f==="desfaz";(0,Bt.useEffect)(()=>{C.current&&(C.current=!1,(x?q.current??B.current:M.current)?.focus({preventScroll:!0}))},[x]);let S=async(h,T,L)=>{if(!(b.current||c)){b.current=!0,R(!0),g(null),k(T);try{await h?.(),C.current=!!I.current?.contains(document.activeElement),k(L)}catch(z){g((typeof r=="function"?r(z):r)??E("aui.ask.failed")),k(T==="faz"?"livre":"feito")}finally{b.current=!1}}},D=o??E("aui.ask.done"),_=n??e,m=N&&!x,v=x?D:f==="faz"?_:m?E("aui.action.retry"):e,F=(0,Nt.jsxs)("span",{"data-entra":y||void 0,children:[f==="faz"?(0,Nt.jsx)(Un,{}):(0,Nt.jsx)(Gt,{nome:x?"check":m?"refresh":t}),(0,Nt.jsx)("span",{children:v})]},x?"feito":f+!!m);return(0,Nt.jsxs)("div",{ref:I,className:["ob-acao",l].filter(Boolean).join(" "),style:u,children:[(0,Nt.jsx)("span",{className:"ob-sr",role:"status",children:N??(y?f==="faz"?_:f==="feito"?D:"":"")}),(0,Nt.jsx)(qi,{erro:N,children:(0,Nt.jsxs)("div",{className:"ob-acao__linha","data-feito":x||void 0,children:[x?(0,Nt.jsx)("div",{ref:B,className:"ob-acao__peca","data-feito":"",tabIndex:-1,children:F}):(0,Nt.jsx)("button",{...d,ref:Ya(M,p),type:"button",className:"ob-acao__peca",disabled:c,"aria-busy":f==="faz"||void 0,"aria-disabled":f==="faz"||void 0,onClick:()=>S(a,"faz","feito"),children:F}),i&&(0,Nt.jsx)("div",{className:"ob-acao__desfaz",children:(0,Nt.jsx)("div",{children:(0,Nt.jsx)(ut,{ref:q,variant:"secondary",size:"lg",loading:f==="desfaz",disabled:c,onClick:()=>S(i,"desfaz","livre"),children:E("aui.ask.undo")})})})]})})]})}var La=j(Q(),1);function Ap(e,t,a){let i=t%a,n=a===3&&i===1&&t>1?4:i;return e<t-n?6/a:n===1?6:3}function Is({items:e,label:t,className:a,...i}){let n=e.filter(s=>s.main),o=e.filter(s=>!s.main),r=(s,c,l,u)=>(0,La.jsxs)("li",{"data-grande":u||void 0,style:{"--vao":Ap(c,l.length,u?3:2)},children:[(0,La.jsx)(Gt,{nome:s.icon,size:u?24:16}),(0,La.jsx)("span",{children:s.label})]},s.id??s.label);return(0,La.jsx)("div",{...i,className:["ob-incluido",a].filter(Boolean).join(" "),children:(0,La.jsxs)("ul",{role:"list","aria-label":t,children:[n.map((s,c,l)=>r(s,c,l,!0)),o.map((s,c,l)=>r(s,c,l,!1))]})})}var Yt=j(ce(),1);var zt=j(Q(),1),Ds=({nome:e})=>(0,zt.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:Ye[e]()}),Lp=()=>()=>{},zp=()=>(0,Yt.useSyncExternalStore)(Lp,()=>!1,()=>!0),Qn=e=>{let t=typeof e=="string"&&/^(\d{4})-(0[1-9]|1[0-2])$/.exec(e);return t?t[1]*12+(t[2]-1):null},Bs=e=>String(Math.floor(e/12)).padStart(4,"0")+"-"+String(e%12+1).padStart(2,"0"),Hs=()=>{let e=new Date;return e.getFullYear()*12+e.getMonth()};function Fs({value:e,defaultValue:t,onChange:a,min:i,max:n,label:o,align:r="start",size:s="md",disabled:c,defaultOpen:l=!1,className:u,...p}){let d=de(),f=zp(),[k,N]=(0,Yt.useState)(t),[g,y]=(0,Yt.useState)(l),R=Qn(e===void 0?k:e),I=Qn(i)??0,M=n===null?1/0:Qn(n)??(f?1/0:Hs()),B=$=>Math.max(I,Math.min(M,$)),[q,b]=(0,Yt.useState)(null),C=(0,Yt.useRef)(null),x=(0,Yt.useRef)(null),S=(0,Yt.useRef)(!1),D=q??B(R??(M===1/0?f?24312:Hs():M)),_=Math.floor(D/12),m=si(_),v=$=>{b(null),S.current=$,y($)},F=$=>{S.current=!0,b(B($))};(0,Yt.useEffect)(()=>{S.current&&g&&C.current?.querySelector('.ob-periodo__mes[tabindex="0"]')?.focus({preventScroll:!0}),S.current=!1},[g,D]);let h=$=>{$!==R&&(e===void 0&&N(Bs($)),a?.(Bs($))),x.current?.focus({preventScroll:!0}),v(!1)},T=$=>{if($.altKey||$.ctrlKey||$.metaKey)return;let V=Tt(d)?-1:1,P={ArrowLeft:D-V,ArrowRight:D+V,ArrowUp:D-4,ArrowDown:D+4,Home:_*12,End:_*12+11,PageUp:D-12,PageDown:D+12}[$.key];P!==void 0&&($.preventDefault(),F(P))},L=($,V)=>new Intl.DateTimeFormat(d,{timeZone:"UTC",...V}).format(Date.UTC(Math.floor($/12),$%12,1)),z=$=>{let V=L($,{month:"long",year:"numeric"});return V.charAt(0).toLocaleUpperCase(d)+V.slice(1)},H=R===null?E("aui.period.choose"):z(R);return(0,zt.jsxs)("div",{...p,className:["ob-periodo",u].filter(Boolean).join(" "),children:[(0,zt.jsx)(ut,{ref:x,variant:"secondary",size:s,disabled:c,"aria-haspopup":"dialog","aria-expanded":g,"aria-label":o?`${o}: ${H}`:void 0,onClick:()=>v(!g),children:H}),(0,zt.jsxs)(yn,{ref:C,open:g,onClose:()=>v(!1),align:r,offset:10,width:300,focusOnOpen:!1,"aria-label":o??E("aui.period.choose"),children:[(0,zt.jsxs)("div",{className:"ob-periodo__ano",children:[(0,zt.jsx)(Wt,{size:"sm",className:"ob-periodo__volta",icon:(0,zt.jsx)(Ds,{nome:"back"}),label:E("aui.period.prevYear"),disabled:_*12<=I,onClick:()=>b(B(D-12))}),(0,zt.jsx)("span",{ref:m,"aria-live":"polite",children:_}),(0,zt.jsx)(Wt,{size:"sm",className:"ob-periodo__segue",icon:(0,zt.jsx)(Ds,{nome:"back"}),label:E("aui.period.nextYear"),disabled:_*12+12>M,onClick:()=>b(B(D+12))})]}),(0,zt.jsx)("div",{className:"ob-periodo__meses",role:"group","aria-label":E("aui.period.months",{year:_}),onKeyDown:T,children:Array.from({length:12},($,V)=>{let P=_*12+V;return(0,zt.jsx)("button",{type:"button",className:"ob-periodo__mes",tabIndex:P===D?0:-1,disabled:P<I||P>M,"aria-pressed":P===R,"aria-label":z(P),onClick:()=>h(P),children:L(P,{month:"short"}).replace(/\.$/,"")},V)})})]})]})}var Ki=j(ce(),1);var Xt=j(ce(),1);var Zt=270,ua=-135,Jn=45,eo=120,Rp=200,Za=(e,t,a)=>Math.min(a,Math.max(t,e)),to=e=>{let[t,a=0]=String(e).split("e");return Za((t.split(".")[1]??"").length-a,0,12)};function Vi({value:e,defaultValue:t,onChange:a,min:i,max:n,step:o,format:r,salta:s,folga:c=0,recolhido:l=!1}){let u=n-i>0?n-i:0,p=o>0?o:1,d=Math.max(to(p),to(i)),f=Math.floor(u/p+1e-9),k=h=>+(i+Za(Math.round((h-i)/p)||0,0,f)*p).toFixed(d),N=r??(h=>Ie(h,{minimumFractionDigits:to(p),maximumFractionDigits:d})),g=h=>u?(h-i)/u:0,[y,R]=(0,Xt.useState)(t??i),I=k(e!==void 0?e:y),M=l?0:g(I),B=(0,Xt.useRef)(null),q=(0,Xt.useRef)(null),b=(0,Xt.useRef)(null),C=N(I),[x]=(0,Xt.useState)(()=>({pos:M,alvo:M,quadro:0,ritmo:eo,dito:I,recolhido:l,inicio:{pos:M,texto:C}}));Object.assign(x,{campo:B,disco:q,atual:I,passo:p,escreve:N,passos:f,pontas:[N(i),N(k(n))],textoEm:h=>N(k(i+h*u))});let S=()=>{if(ye())return x.pos=x.alvo,x.desenha(1/0);if(x.quadro)return;let h,T=L=>{let z=h===void 0?16:Math.min(50,L-h),H=x.alvo-x.pos;h=L,x.pos=Math.abs(H)<8e-4?x.alvo:x.pos+H*(1-Math.exp(-z/x.ritmo));let $=x.desenha(z);x.quadro=x.pos===x.alvo&&!$?0:requestAnimationFrame(T)};x.quadro=requestAnimationFrame(T)};(0,Xt.useLayoutEffect)(()=>{(I!==x.dito||l!==x.recolhido)&&(x.ritmo=eo,x.dito=I,x.recolhido=l),x.alvo=M,x.pos!==x.alvo?S():x.quadro||x.desenha(1/0)}),(0,Xt.useEffect)(()=>()=>{cancelAnimationFrame(x.quadro),x.quadro=0},[x]);let D=(h,T)=>{let L=k(h);x.ritmo=T,L!==x.dito&&(x.dito=L,e===void 0&&R(L),a?.(L))};x.gira=(h,T)=>D(i+Za(h,0,1)*u,T);let _=h=>{let T=q.current.getBoundingClientRect(),L=h.clientX-T.left-T.width/2,z=h.clientY-T.top-T.height/2;return{a:Math.atan2(L,-z)*180/Math.PI,d:Math.hypot(L,z)*2/T.width}},m=h=>{if(h.button!==0||b.current||B.current.matches(":disabled"))return;let T=_(h);B.current.focus({preventScroll:!0});try{q.current.setPointerCapture(h.pointerId)}catch{}b.current={id:h.pointerId,a:T.a,bruto:g(I)},q.current.dataset.pega="",T.d>s&&Math.abs(T.a-ua-g(I)*Zt)>=c&&x.gira(b.current.bruto=Za((T.a-ua)/Zt,0,1),eo)},v=h=>{let T=b.current;if(!T||T.id!==h.pointerId)return;let L=_(h);if(L.d<.12){T.a=null;return}if(T.a!==null){let z=(L.a-T.a+540)%360-180;z&&x.gira(T.bruto=Za(T.bruto+z/Zt,-1/3,4/3),Jn)}T.a=L.a},F=h=>{b.current?.id===h.pointerId&&(b.current=null,delete q.current.dataset.pega)};return(0,Xt.useEffect)(()=>{let h=q.current,T={t:-1/0,meu:!1,bruto:0},L=H=>{H.timeStamp-T.t>Rp&&(T.meu=h.contains(H.target)?null:!1),T.t=H.timeStamp},z=H=>{if(T.meu===!1||H.ctrlKey||B.current.matches(":disabled"))return;let $=H.deltaMode===1?16:H.deltaMode===2?400:1,V=(Math.abs(H.deltaY)>=Math.abs(H.deltaX)?-H.deltaY:H.deltaX)*$;V&&(T.meu===null&&(T.bruto=x.alvo,T.meu=V>0?x.alvo<1:x.alvo>0,!T.meu)||(H.preventDefault(),T.bruto=Za(T.bruto+V/Math.min(2e3,Math.max(1,x.passos)*100),0,1),x.gira(T.bruto,Jn)))};return window.addEventListener("wheel",L,{capture:!0,passive:!0}),h.addEventListener("wheel",z,{passive:!1}),()=>{window.removeEventListener("wheel",L,{capture:!0}),h.removeEventListener("wheel",z)}},[x]),x.noCampo={type:"range",dir:"ltr",min:i,max:n,step:p,value:I,onChange:h=>D(h.target.valueAsNumber,Jn)},x.noDisco={ref:q,"aria-hidden":"true",onMouseDown:h=>h.preventDefault(),onPointerDown:m,onPointerMove:v,onPointerUp:F,onPointerCancel:F,onLostPointerCapture:F},x}var Ui=(e,t)=>a=>{if(e.current=a,typeof t=="function")return t(a);t&&(t.current=a)};var pt=j(Q(),1),Qa=51,Pp=75,Ip=Array.from({length:Qa},(e,t)=>{let a=ua+t*Zt/(Qa-1),i=a*Math.PI/180;return{"--a":+a.toFixed(2)+"deg","--lx":+(Math.cos(i)+Math.sin(i)).toFixed(3),"--ly":+(Math.cos(i)-Math.sin(i)).toFixed(3)}}),Dp=(()=>{let t=(a,i)=>{let n=i*2*Math.PI/48;return(100+a*Math.sin(n)).toFixed(2)+" "+(100-a*Math.cos(n)).toFixed(2)};return"M"+t(91,0)+Array.from({length:48},(a,i)=>"Q"+t(107,i+.5)+" "+t(91,i+1)).join("")+"Z"})();function Os({value:e,defaultValue:t,onChange:a,min:i=0,max:n=100,step:o=1,label:r,format:s,size:c="md",disabled:l=!1,name:u,id:p,className:d,style:f,ref:k,...N}){de();let g=Vi({value:e,defaultValue:t,onChange:a,min:i,max:n,step:o,format:s,salta:.78}),{inicio:y,disco:R,pontas:I,atual:M}=g,B=Math.round(y.pos*(Qa-1)),q=(0,Ki.useRef)(null),[b]=(0,Ki.useState)(()=>({indice:B,calor:Array.from({length:Qa},(x,S)=>+(S===B))}));g.desenha=x=>{let S=R.current?.querySelectorAll(".ob-roda__risco");if(!S)return!1;let D=b.indice,_=b.indice=Math.round(g.pos*(Qa-1));for(let v=0;v<Qa;v++){let F=v>=Math.min(D,_)&&v<=Math.max(D,_)&&D!==_,h=v===_||F&&x!==1/0?1:b.calor[v]*Math.exp(-x/Pp);h<.02&&(h=0),h!==b.calor[v]&&(S[v].lastChild.style.opacity=+(b.calor[v]=h).toFixed(3)),F&&S[v].toggleAttribute("data-cheio",v<_)}R.current.style.setProperty("--giro",(ua+g.pos*Zt).toFixed(2)+"deg");let m=g.textoEm(g.pos);return q.current.textContent!==m&&(q.current.textContent=m),b.calor.some((v,F)=>v!==+(F===_))};let C=Math.max(...I.map(x=>x.length));return(0,pt.jsxs)("div",{className:["ob-roda",d].filter(Boolean).join(" "),"data-size":c,style:f,children:[(0,pt.jsx)("input",{...N,...g.noCampo,ref:Ui(g.campo,k),className:"ob-roda__campo",id:p,name:u,disabled:l,"aria-label":N["aria-label"]??(N["aria-labelledby"]?void 0:r),"aria-valuetext":g.escreve(M)}),(0,pt.jsxs)("div",{...g.noDisco,className:"ob-roda__disco",children:[Ip.map((x,S)=>(0,pt.jsx)("i",{className:"ob-roda__risco",style:x,"data-cheio":S<B?"":void 0,children:(0,pt.jsx)("b",{style:{opacity:S===B?1:0}})},S)),(0,pt.jsx)("span",{className:"ob-roda__sulco"}),(0,pt.jsx)("span",{className:"ob-roda__borda",children:(0,pt.jsx)("svg",{viewBox:"0 0 200 200",focusable:"false",children:(0,pt.jsx)("path",{d:Dp})})}),(0,pt.jsx)("span",{className:"ob-roda__aro"}),(0,pt.jsx)("i",{className:"ob-roda__marca"}),(0,pt.jsxs)("span",{className:"ob-roda__poco",children:[(0,pt.jsx)("strong",{ref:q,"data-letras":C>7?"muitas":C>5?"seis":C>3?"quatro":void 0,children:y.texto}),r!=null&&(0,pt.jsx)("small",{children:r})]}),(0,pt.jsx)("span",{className:"ob-roda__ponta",children:I[0]}),(0,pt.jsx)("span",{className:"ob-roda__ponta",children:I[1]})]})]})}var la=j(ce(),1);var qe=j(Q(),1),Gi=61,ao=Zt/(Gi-1),qs={md:280,sm:208},Bp=90,Hp=Array.from({length:Gi},(e,t)=>{let a=(ua+t*ao)*Math.PI/180,i=n=>(100+n*Math.sin(a)).toFixed(2)+" "+(100-n*Math.cos(a)).toFixed(2);return"M"+i(92)+"L"+i(98)}).join(""),Ws=e=>(0,qe.jsx)("svg",{...e,viewBox:"0 0 200 200",focusable:"false",children:(0,qe.jsx)("path",{d:Hp})}),Fp=({nome:e,size:t=14})=>(0,qe.jsx)("svg",{width:t,height:t,viewBox:(Ri[e]??[0,0]).join(" ")+" 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:Ye[e]?.()}),$s=e=>e>7?"muitas":e>5?"seis":e>3?"quatro":void 0;function js({value:e,defaultValue:t,onChange:a,min:i=0,max:n=100,step:o=1,label:r,icon:s,detail:c,unit:l,format:u,off:p=!1,offText:d,size:f="md",disabled:k=!1,id:N,name:g,className:y,style:R,ref:I,...M}){de();let B=Vi({value:e,defaultValue:t,onChange:a,min:i,max:n,step:o,format:u,salta:.6,folga:8,recolhido:p}),{inicio:q,disco:b,pontas:C,atual:x}=B,S=(0,la.useRef)(null),D=(0,la.useRef)(null),_=(0,la.useRef)(null),m=(0,la.useRef)(-1/0),v=(0,la.useRef)(q.pos),F=(0,la.useId)(),h=si(r,s),T=si(c),L=d??E("aui.arc.off"),z=Math.max(...C.map($=>$.length)),H=($,V,P)=>{let O=_.current,G=O.textContent,w=performance.now();if(G===$||(O.textContent=$,P===1/0||w-m.current<Bp||typeof O.animate!="function"))return;m.current=w;for(let K of O.parentNode.querySelectorAll("[data-copia]"))K.remove();let W=O.cloneNode(!1),J=V?1:-1,Z={duration:260,easing:"cubic-bezier(0.22, 1, 0.36, 1)"};W.textContent=G,W.setAttribute("data-copia",""),O.parentNode.append(W);let ee=W.animate([{opacity:1,translate:"0 0",filter:"blur(0)"},{opacity:0,translate:`0 ${-55*J}%`,filter:"blur(4px)"}],{...Z,fill:"forwards"});ee.onfinish=ee.oncancel=()=>W.remove(),O.getAnimations().forEach(K=>K.cancel()),O.animate([{opacity:0,translate:`0 ${55*J}%`,filter:"blur(4px)"},{opacity:1,translate:"0 0",filter:"blur(0)"}],Z)};return B.desenha=$=>{if(!b.current)return!1;let V=Math.round(B.pos*(Gi-1)),P=b.current.style;return P.setProperty("--giro",(ua+B.pos*Zt).toFixed(2)+"deg"),P.setProperty("--risco",(V*ao).toFixed(2)+"deg"),D.current?.vai(B.pos*Zt/360),p||H(B.textoEm(B.pos),B.pos>v.current,$),v.current=B.pos,!1},(0,la.useLayoutEffect)(()=>{let $=qs[f]??qs.md,V=Pt([S.current],()=>({raio:$*.335,grosso:$*.025,centro:$/2}),{direto:!0,prende:!0,comeco:ua});return D.current=V,V.vai(B.pos*Zt/360),()=>{V.fim(),D.current=null}},[f,B]),(0,qe.jsxs)("div",{className:["ob-arco",y].filter(Boolean).join(" "),"data-size":f,"data-off":p||void 0,style:R,children:[(0,qe.jsx)("input",{...M,...B.noCampo,ref:Ui(B.campo,I),className:"ob-arco__campo",id:N,name:g,disabled:k||p,"aria-label":M["aria-label"]??(M["aria-labelledby"]?void 0:r),"aria-valuetext":p?L:B.escreve(x)+(l??""),"aria-describedby":[M["aria-describedby"],c!=null&&F].filter(Boolean).join(" ")||void 0}),(0,qe.jsxs)("div",{...B.noDisco,className:"ob-arco__disco","data-parado":k&&!p||void 0,style:{"--giro":(ua+q.pos*Zt).toFixed(2)+"deg","--risco":(Math.round(q.pos*(Gi-1))*ao).toFixed(2)+"deg"},children:[(0,qe.jsx)("span",{className:"ob-arco__prato"}),(0,qe.jsx)(Ws,{className:"ob-arco__riscos"}),(0,qe.jsx)(Ws,{className:"ob-arco__riscos ob-arco__riscos--cheios"}),(0,qe.jsx)("i",{className:"ob-arco__ponta"}),(0,qe.jsx)("span",{className:"ob-arco__sulco"}),(0,qe.jsx)("span",{ref:S,className:"ob-arco__traco"}),(0,qe.jsxs)("span",{className:"ob-arco__meio",children:[(r!=null||s)&&(0,qe.jsxs)("span",{ref:h,className:"ob-arco__nome",children:[s&&(0,qe.jsx)(Fp,{nome:s}),r]}),(0,qe.jsxs)("span",{className:"ob-arco__valor",children:[(0,qe.jsxs)("span",{className:"ob-arco__ligado","data-letras":$s(z),children:[(0,qe.jsx)("span",{className:"ob-arco__numero",children:(0,qe.jsx)("strong",{ref:_,children:q.texto})}),l&&(0,qe.jsx)("small",{children:l})]}),(0,qe.jsx)("span",{className:"ob-arco__desligado","data-letras":$s(L.length),children:L})]}),c!=null&&(0,qe.jsx)("span",{ref:T,id:F,className:"ob-arco__nota",children:c})]}),(0,qe.jsx)("i",{className:"ob-arco__bola",children:(0,qe.jsx)("b",{})})]})]})}var Ja=j(ce(),1);var aa=j(Q(),1),Op={2:"ABC",3:"DEF",4:"GHI",5:"JKL",6:"MNO",7:"PQRS",8:"TUV",9:"WXYZ"},qp=140,Wp=450,$p=80,io={ArrowLeft:-1,ArrowRight:1,ArrowUp:-3,ArrowDown:3},Vs=({nome:e})=>(0,aa.jsx)("svg",{className:"ob-icon",viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false",children:Ye[e]()}),no=new WeakMap;function Us(e){clearTimeout(no.get(e)?.relogio),no.set(e,{desde:performance.now()}),e.dataset.funda=""}function Ks(e){let t=no.get(e);t&&(t.relogio=setTimeout(()=>{delete e.dataset.funda},Math.max(0,qp-(performance.now()-t.desde))))}function Gs({value:e,defaultValue:t="",onChange:a,length:i,onComplete:n,letters:o=!0,action:r,disabled:s=!1,className:c,...l}){de();let[u,p]=(0,Ja.useState)(t),d=String((e!==void 0?e:u)??""),[f,k]=(0,Ja.useState)(!1),[N]=(0,Ja.useState)(()=>({dedos:new Map,feitas:new Set,repete:0})),g=i>=1?Math.floor(i):1/0,y=m=>{e===void 0&&p(m),k(!0),a?.(m),m.length===g&&m.length>d.length&&n?.(m)},R=m=>{s||(m==="acao"?r?.onClick?.():m==="apaga"?d&&y(d.slice(0,-1)):d.length<g&&y(d+m))};N.toca=R,(0,Ja.useEffect)(()=>()=>clearTimeout(N.repete),[N]);let I=m=>m.target.closest("[data-tecla]"),M=m=>{Us(m),Ks(m)},B=m=>{let v=I(m);if(!v||m.button!==0||s)return;N.dedos.set(m.pointerId,v),Us(v);let{tecla:F}=v.dataset;if(F==="acao"||(N.feitas.add(v),R(F),F!=="apaga"))return;let h=()=>{N.toca("apaga"),N.repete=setTimeout(h,$p)};clearTimeout(N.repete),N.repete=setTimeout(h,Wp)},q=m=>{let v=N.dedos.get(m.pointerId);!v||m.type==="pointerout"&&v.contains(m.relatedTarget)||(N.dedos.delete(m.pointerId),v.dataset.tecla==="apaga"&&clearTimeout(N.repete),Ks(v))},b=m=>{let v=I(m);!v||N.feitas.delete(v)&&m.detail>0||s||(m.detail===0&&M(v),R(v.dataset.tecla))},C=m=>{let v=I(m);m.preventDefault(),v&&!document.activeElement?.matches("input, textarea, [contenteditable]")&&v.focus({preventScroll:!0})},x=["1","2","3","4","5","6","7","8","9",r?"acao":null,"0","apaga"],S=m=>{if(m.ctrlKey||m.metaKey||m.altKey)return;let v=h=>m.currentTarget.querySelector(`[data-tecla="${h}"]`);if(io[m.key]){m.preventDefault();let h=x.indexOf(I(m)?.dataset.tecla),T=h+io[m.key],L=Math.abs(io[m.key])===3||Math.floor(T/3)===Math.floor(h/3);h>=0&&L&&x[T]&&v(x[T]).focus();return}let F=/^[0-9]$/.test(m.key)?m.key:m.key==="Backspace"||m.key==="Delete"?"apaga":null;F&&(m.preventDefault(),!(s||m.repeat&&F!=="apaga")&&(M(v(F)),R(F)))},D=f?g===1/0?E("aui.otp.digits",{count:d.length}):E("aui.keypad.typed",{count:d.length,total:g}):"",_={acao:r?.label,apaga:E("aui.keypad.delete")};return(0,aa.jsxs)("div",{...l,role:"group",dir:"ltr","aria-label":l["aria-label"]??(l["aria-labelledby"]?void 0:E("aui.keypad.label")),className:["ob-teclado",c].filter(Boolean).join(" "),"data-disabled":s||void 0,onPointerDown:B,onPointerUp:q,onPointerCancel:q,onPointerOut:q,onMouseDown:C,onClick:b,onKeyDown:S,children:[x.map(m=>m===null?(0,aa.jsx)("span",{},"vaga"):(0,aa.jsxs)("button",{type:"button",className:"ob-teclado__tecla","data-tecla":m,"data-vazio":m==="apaga"&&!d||void 0,"aria-label":_[m],title:_[m],"aria-disabled":s||void 0,children:[m==="apaga"?(0,aa.jsx)(Vs,{nome:"backspace"}):m==="acao"?typeof r.icon=="string"?(0,aa.jsx)(Vs,{nome:r.icon}):r.icon:(0,aa.jsx)("b",{children:m}),o&&m>"0"&&m<="9"&&(0,aa.jsx)("small",{"aria-hidden":"true",children:Op[m]??"\xA0"})]},m)),(0,aa.jsx)("span",{className:"ob-sr","aria-live":"polite",children:D})]})}var Ht=j(ce(),1);var be=j(Q(),1),jp=()=>()=>{},Vp=()=>(0,Ht.useSyncExternalStore)(jp,()=>!1,()=>!0),Yi=864e5,oo=3,Ra=e=>new Date(e*Yi),za=e=>Ra(e).toISOString().slice(0,10);function ro(e){if(typeof e!="string"||!/^\d{4}-\d\d-\d\d$/.test(e))return null;let t=Date.parse(e+"T00:00:00Z")/Yi;return Number.isInteger(t)&&za(t)===e?t:null}var Up=()=>{let e=new Date;return Math.round(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())/Yi)},gi=(e,t,a)=>{let i=Ra(e);return Date.UTC(i.getUTCFullYear(),i.getUTCMonth()+t,a)/Yi},so=(e,t)=>Math.min(gi(e,t,Ra(e).getUTCDate()),gi(e,t+1,0));function Kp(e,t){let a=gi(e,0,1),i=gi(e,1,0),n=a-(Ra(a).getUTCDay()-t+7)%7;return{primeiro:a,ultimo:i,inicio:n,semanas:Math.floor((i-n)/7)+1,linha:Math.floor((e-n)/7),coluna:(e-n)%7}}var Ys=(e,t)=>e.charAt(0).toLocaleUpperCase(t)+e.slice(1),co=({nome:e})=>(0,be.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:Ye[e]()});function Xs({value:e,defaultValue:t,onChange:a,view:i,defaultView:n="week",onViewChange:o,events:r=[],onAdd:s,addLabel:c,action:l,today:u,weekStart:p,className:d,style:f,"aria-label":k}){let N=de(),g=Vp(),y=(0,Ht.useRef)(null),R=(0,Ht.useRef)(!1),[I,M]=(0,Ht.useState)(t),[B,q]=(0,Ht.useState)(n),b=ro(u)??(g?null:Up()),C=ro(e)??ro(I)??b,x=C??0,S=(i??B)==="month"?"month":"week",D=S==="month",_=p??(/^(pt|en)\b/.test(N)?0:1),{primeiro:m,ultimo:v,inicio:F,semanas:h,linha:T,coluna:L}=Kp(x,_),[z,H]=(0,Ht.useState)(C),[$,V]=(0,Ht.useState)(!1),[P,O]=(0,Ht.useState)();z!==C&&(H(C),z!==null&&(V(!0),gi(z,0,1)!==m&&O(x>z?"frente":"tras")));let G=ie=>{ie!==C&&(e===void 0&&M(za(ie)),a?.(za(ie)))},w=ie=>{R.current=!0,G(ie)},W=ie=>G(D?so(x,ie):x+7*ie);(0,Ht.useLayoutEffect)(()=>{R.current&&y.current.querySelector(".ob-cal__botao[data-escolhido]")?.focus({preventScroll:!0}),R.current=!1},[C]);let J=ie=>{if(ie.altKey||ie.ctrlKey||ie.metaKey)return;let se=Tt(N)?-1:1,Fe={ArrowLeft:x-se,ArrowRight:x+se,ArrowUp:x-7,ArrowDown:x+7,Home:x-L,End:x-L+6,PageUp:so(x,-1),PageDown:so(x,1)}[ie.key];Fe!==void 0&&(ie.preventDefault(),w(Fe))},Z=(ie,se)=>new Intl.DateTimeFormat(N,{timeZone:"UTC",...se}).format(Ra(ie)),ee=new Map;for(let ie of r)ee.set(ie.date,[...ee.get(ie.date)??[],ie]);let K=[...ee.get(za(x))??[]].sort((ie,se)=>(ie.time??"").localeCompare(se.time??"")),le=K.length>oo?oo-1:oo,He=K.slice(0,le),Ue=K.length-He.length,ae=Ys(Z(x,{month:"long",year:"numeric"}),N);return(0,be.jsxs)("section",{ref:y,className:["ob-cal",d].filter(Boolean).join(" "),"aria-label":k??E("aui.cal.label"),"data-vaga":C===null||void 0,style:{"--semanas":D?h:1,"--linha":T,"--disco":D?T:0,"--coluna":L,"--itens":Math.max(1,He.length+(Ue?1:0)),...f},children:[(0,be.jsxs)("div",{className:"ob-cal__topo",children:[(0,be.jsx)(Va,{variant:"tray",size:"sm","aria-label":E("aui.cal.view"),value:S,onChange:ie=>{i===void 0&&q(ie),o?.(ie)},options:[{value:"week",label:E("aui.cal.week")},{value:"month",label:E("aui.cal.month")}]}),(0,be.jsxs)("div",{className:"ob-cal__acoes",children:[(0,be.jsx)(Wt,{variant:"secondary",className:"ob-cal__volta",icon:(0,be.jsx)(co,{nome:"back"}),label:E(D?"aui.cal.prevMonth":"aui.cal.prevWeek"),onClick:()=>W(-1)}),(0,be.jsx)(Wt,{variant:"secondary",className:"ob-cal__segue",icon:(0,be.jsx)(co,{nome:"back"}),label:E(D?"aui.cal.nextMonth":"aui.cal.nextWeek"),onClick:()=>W(1)}),l]})]}),(0,be.jsxs)("time",{className:"ob-cal__data",dateTime:C===null?void 0:za(x),children:[(0,be.jsx)("span",{className:"ob-cal__numero","data-entra":$||void 0,children:Ra(x).getUTCDate()},"n"+x)," ",(0,be.jsxs)("span",{className:"ob-cal__nome","data-entra":$||void 0,children:[(0,be.jsx)("strong",{children:Ys(Z(x,{weekday:"long"}),N)})," ",(0,be.jsx)("small",{children:ae})]},"d"+x)]}),(0,be.jsxs)("div",{className:"ob-cal__sulco",role:"grid","aria-label":ae,onKeyDown:J,children:[(0,be.jsx)("div",{className:"ob-cal__semana ob-cal__letras",role:"row",children:Array.from({length:7},(ie,se)=>(0,be.jsx)("span",{role:"columnheader","aria-label":Z(F+se,{weekday:"long"}),children:Z(F+se,{weekday:"narrow"})},se))}),(0,be.jsxs)("div",{className:"ob-cal__janela",role:"rowgroup",children:[(0,be.jsx)("span",{className:"ob-cal__disco","aria-hidden":"true"}),(0,be.jsx)("div",{className:"ob-cal__dias",role:"presentation","data-entra":P,children:Array.from({length:h},(ie,se)=>(0,be.jsx)("div",{className:"ob-cal__semana",role:"row","data-fora":!D&&se!==T||void 0,children:Array.from({length:7},(Fe,ct)=>{let Ee=F+se*7+ct,Oe=ee.get(za(Ee))?.length??0,bt=Ee===C;return(0,be.jsx)("div",{role:"gridcell","aria-selected":bt,children:(0,be.jsxs)("button",{type:"button",className:"ob-cal__botao",tabIndex:bt?0:-1,onClick:()=>w(Ee),"data-escolhido":bt||void 0,"data-outro":Ee<m||Ee>v||void 0,"aria-current":Ee===b?"date":void 0,"aria-label":[Z(Ee,{dateStyle:"full"}),Oe?E("aui.cal.events",{count:Oe}):""].filter(Boolean).join(", "),children:[Ra(Ee).getUTCDate(),Oe>0&&(0,be.jsx)("span",{className:"ob-cal__pontos","aria-hidden":"true",children:Array.from({length:Math.min(3,Oe)},(Et,Ct)=>(0,be.jsx)("i",{},Ct))})]})},ct)})},se))},m)]})]}),(0,be.jsxs)("div",{className:"ob-cal__pe",children:[(0,be.jsx)("div",{className:"ob-cal__agenda","aria-live":"polite",children:(0,be.jsxs)("ul",{"data-entra":$||void 0,children:[He.map((ie,se)=>(0,be.jsxs)("li",{children:[ie.time&&(0,be.jsx)("time",{children:ie.time}),(0,be.jsx)("b",{children:ie.title}),ie.place&&(0,be.jsx)("span",{children:ie.place})]},ie.id??se)),!K.length&&(0,be.jsx)("li",{children:(0,be.jsx)("span",{children:E("aui.cal.empty")})}),Ue>0&&(0,be.jsx)("li",{children:(0,be.jsx)("span",{children:E("aui.cal.more",{count:Ue})})})]},x)}),s&&(0,be.jsx)(Wt,{variant:"primary",className:"ob-cal__mais",icon:(0,be.jsx)(co,{nome:"plus"}),label:c??E("aui.cal.add"),onClick:()=>s(za(x))})]})]})}var ue=j(ce(),1);var X=j(Q(),1),mc=j(ce(),1),Xi=(...e)=>e.filter(Boolean).join(" "),ei=({nome:e,size:t=16,grosso:a=1.9})=>(0,X.jsx)("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:a,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:Ye[e]()}),Gp=["byte","kilobyte","megabyte","gigabyte","terabyte"],oc=e=>Math.min(4,Math.floor(Math.log10(Math.max(1,e))/3+1e-9)),rc=(e,t)=>t>1&&e/1e3**t<100?1:0,mo=e=>{let t=oc(e);return Ie(e/1e3**t,{style:"unit",unit:Gp[t],unitDisplay:t?"short":"long",maximumFractionDigits:rc(e,t)})},Yp=(e,t)=>{let a=oc(t),i=rc(t,a);return Ie(e/1e3**a,{minimumFractionDigits:i,maximumFractionDigits:i})},Xp=(e,t)=>{try{return new Intl.NumberFormat(We(),{style:"unit",unit:t,unitDisplay:"narrow"}).formatToParts(e).filter(a=>a.type!=="literal").map(a=>a.value).join("\xA0")}catch{return`${e}`}},Zp=e=>{let t=e>=60,a=t?Math.round(e/60):e;return E("aui.file.left",{count:a,time:Xp(a,t?"minute":"second")})},Qp=e=>{let t=e.lastIndexOf(".");return t>0&&e.length-t<=6?[e.slice(0,t),e.slice(t)]:[e,""]},sc=e=>(e??"").split(",").map(t=>t.trim().toLowerCase()).filter(Boolean);function Jp({name:e,type:t=""},a){let i=sc(a),n=e.toLowerCase(),o=t.toLowerCase();return!i.length||i.some(r=>r==="*/*"?!0:r.startsWith(".")?n.endsWith(r):r.endsWith("/*")?o?o.startsWith(r.slice(0,-1)):Zi(e)+"/*"===r:o===r)}var Zs={"image/*":"aui.file.images","video/*":"aui.file.videos","audio/*":"aui.file.audio"};function cc(e){let t=[...new Set(sc(e).filter(a=>a!=="*/*").map(a=>Zs[a]?E(Zs[a]):a.replace(/^\.|^.*\//,"").toUpperCase()))];try{return new Intl.ListFormat(We(),{type:"disjunction"}).format(t)}catch{return t.join(", ")}}function ef(e,t,a){if(e.length>1)return E("aui.file.rejected",{count:e.length});let[{file:i,reason:n}]=e;return n==="type"?E("aui.file.badType",{name:i.name,types:cc(t)}):n==="size"?E("aui.file.tooBig",{name:i.name,size:mo(a)}):E("aui.file.onlyOne")}var bi=(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)("path",{d:"M13.500 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.500z"}),(0,X.jsx)("path",{d:"M13.500 3v3.500a2 2 0 0 0 2 2H19"})]}),tf={image:(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)("rect",{x:"3",y:"4.500",width:"18",height:"15",rx:"2.500"}),(0,X.jsx)("circle",{cx:"8.300",cy:"9.500",r:"1.500"}),(0,X.jsx)("path",{d:"m3.500 17.500 4.700-4.200 3.200 2.800 4.300-4.600 5 5"})]}),video:(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)("rect",{x:"3",y:"4.500",width:"18",height:"15",rx:"2.500"}),(0,X.jsx)("path",{d:"M10 9v6l5-3z"})]}),audio:(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)("circle",{cx:"6.500",cy:"17.500",r:"2.500"}),(0,X.jsx)("circle",{cx:"17",cy:"15.500",r:"2.500"}),(0,X.jsx)("path",{d:"M9 17.500V6l10.500-2.200v11.700"})]}),pdf:(0,X.jsxs)(X.Fragment,{children:[bi,(0,X.jsx)("path",{d:"M8.300 17.800c2.500-1 4-3.900 4-5.800 0-1.300-1.500-1.300-1.500 0 0 2.100 2.200 4.200 4.900 4.200"})]}),text:(0,X.jsxs)(X.Fragment,{children:[bi,(0,X.jsx)("path",{d:"M9 12.500h6M9 16.500h4"})]}),sheet:(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2.500"}),(0,X.jsx)("path",{d:"M3 9.300h18M3 14.700h18M9.500 9.300V20"})]}),slides:(0,X.jsx)(X.Fragment,{children:(0,X.jsx)("path",{d:"M3 4h18M4.500 4v10a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V4M12 16v4.500M8.500 20.500h7M9 12v-1.500M12 12V8M15 12V9.500"})}),zip:(0,X.jsxs)(X.Fragment,{children:[bi,(0,X.jsx)("path",{d:"M9.500 5.800v.400M9.500 9.300v.400"}),(0,X.jsx)("rect",{x:"7.800",y:"12.700",width:"3.400",height:"5",rx:"1.200"})]}),code:(0,X.jsxs)(X.Fragment,{children:[bi,(0,X.jsx)("path",{d:"m10 12-2 2.300 2 2.300M14 12l2 2.300-2 2.300"})]}),key:Ye.key(),file:bi},Qs=Object.fromEntries(Object.entries({image:"png jpg jpeg gif webp avif heic heif svg bmp tif tiff ico psd ai raw dng",video:"mp4 mov m4v avi mkv webm mpg mpeg wmv",audio:"mp3 wav m4a aac ogg oga flac aiff opus wma",pdf:"pdf",text:"txt md rtf doc docx odt pages epub",sheet:"xls xlsx xlsm ods csv tsv numbers",slides:"ppt pptx odp key",zip:"zip rar 7z tar gz tgz bz2 xz",code:"js mjs ts jsx tsx json html htm css xml yml yaml toml sql py go rb php java kt swift c h cpp cs rs sh",key:"pem crt cer der p12 pfx p8 pub ppk"}).flatMap(([e,t])=>t.split(" ").map(a=>[a,e]))),Zi=(e,t="")=>{let a=e.slice(e.lastIndexOf(".")+1).toLowerCase(),i=t.split("/")[0];return e.includes(".")&&Object.hasOwn(Qs,a)&&Qs[a]||(["image","video","audio","text"].includes(i)?i:"file")},uo=144,Js=new WeakMap,ec=Promise.resolve(),af=e=>new Promise((t,a)=>{let i=new FileReader;i.onerror=a,i.onload=()=>{let n=new Image;n.onload=()=>t(n),n.onerror=a,n.src=i.result},i.readAsDataURL(e)}),uc=e=>createImageBitmap(e).catch(()=>af(e));async function nf(e,t){let a=await uc(e),{width:i,height:n}=a,o=uo/Math.min(i,n),r=document.createElement("canvas"),s=r.getContext("2d");return r.width=Math.min(i*o,uo*1.5),r.height=Math.min(n*o,uo*1.5),t.w=i,t.h=n,s.imageSmoothingQuality="high",s.drawImage(a,(r.width-i*o)/2,(r.height-n*o)/2,i*o,n*o),a.close?.(),r}function lc(e){let t=Js.get(e);return t||(Js.set(e,t={pronta:null}),t.espera=ec=ec.then(()=>nf(e,t)).then(a=>{t.pronta=a},()=>{})),t}function dc({nome:e,file:t,src:a,size:i=26,aoVer:n}){let o=Zi(e,t?.type),r=!a&&o==="image"&&typeof Blob<"u"&&t instanceof Blob?t:null,s=(0,ue.useRef)(null),c=(0,ue.useRef)(null),[l,u]=(0,ue.useState)(null),[p,d]=(0,ue.useState)(null);return(0,ue.useLayoutEffect)(()=>{if(!r)return;let f=!0,k=lc(r),N=g=>{let y=s.current;!f||!y||!k.pronta||(y.width=k.pronta.width,y.height=k.pronta.height,y.getContext("2d").drawImage(k.pronta,0,0),u(r),n?.(r),g&&!ye()&&y.animate([{opacity:0},{opacity:1}],{duration:200,easing:"ease"}))};return k.pronta?N(!1):k.espera.then(()=>N(!0)),()=>{f=!1}},[r]),(0,ue.useEffect)(()=>{let f=c.current;f?.complete&&!f.naturalWidth&&f.getAttribute("src")&&f.decode?.().catch(()=>d(a))},[a]),a&&p!==a?(0,X.jsx)("img",{ref:c,src:a,alt:"",onError:()=>d(a)}):(0,X.jsxs)(X.Fragment,{children:[!(r&&l===r)&&(0,X.jsx)("svg",{width:i,height:i,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.75,strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","data-familia":o,children:tf[o]}),r&&(0,X.jsx)("canvas",{ref:s,hidden:l!==r})]})}var of=140,rf=6,lo=16,po=e=>Array.from(e.dataTransfer?.types??[]).includes("Files"),pc=(e,t,a)=>Math.max(t,Math.min(a,e));function sf(e,t){let[a,i]=(0,ue.useState)(null),n=(0,ue.useRef)({x:0,vx:0});return(0,ue.useEffect)(()=>{let o,r=()=>{clearTimeout(o),i(null)},s=l=>{if(!po(l))return;!l.defaultPrevented&&!l.target.closest?.("input, textarea, [contenteditable]")&&(l.preventDefault(),l.dataTransfer.dropEffect="none");let u=e.current;if(!u||t)return;let p=u.getBoundingClientRect(),{clientX:d,clientY:f}=l,k=n.current;n.current={x:d,vx:k.vx*.7+(d-k.x)*.3};let N=u.contains(l.target),g=Math.hypot(Math.max(p.left-d,0,d-p.right),Math.max(p.top-f,0,f-p.bottom)),y=d-(p.left+p.width/2),R=f-(p.top+p.height/2),I=Math.hypot(y,R)||1,M=Math.min(1,I/60)*rf;u.style.setProperty("--puxa-x",(y/I*M).toFixed(1)+"px"),u.style.setProperty("--puxa-y",(R/I*M).toFixed(1)+"px"),i(N?"sobre":g<of?"perto":null),clearTimeout(o),o=setTimeout(r,700)},c=l=>{l.relatedTarget||r()};return addEventListener("dragover",s),addEventListener("dragleave",c),addEventListener("drop",r),addEventListener("dragend",r),()=>{r(),removeEventListener("dragover",s),removeEventListener("dragleave",c),removeEventListener("drop",r),removeEventListener("dragend",r)}},[t]),[t?null:a,n]}function cf({file:e,x:t,y:a,giro:i,ordem:n,aoChegar:o}){let r=(0,ue.useRef)(null);return(0,ue.useLayoutEffect)(()=>{let s=r.current,c=s.parentElement.querySelector(".ob-solta__disco"),l=s.parentElement.getBoundingClientRect(),u=c.getBoundingClientRect(),p=(g,y)=>`translate(${g}px, ${y}px)`,d=u.left-l.left+u.width/2,f=u.top-l.top+u.height/2,k=s.animate([{transform:`${p(t,a)} rotate(${i}deg) scale(0.9)`,opacity:0},{transform:`${p(t,a-8)} rotate(${i}deg) scale(1)`,opacity:1,offset:.22,easing:"cubic-bezier(0.5, 0, 0.3, 1)"},{transform:`${p(d,f)} rotate(${-i/3}deg) scale(0.42)`,opacity:1,offset:.86},{transform:`${p(d,f)} rotate(0deg) scale(0.2)`,opacity:0}],{duration:520,delay:n*70,fill:"both"}),N=setTimeout(o,1200);return k.onfinish=o,()=>{clearTimeout(N),k.onfinish=null,k.cancel()}},[]),(0,X.jsx)("span",{ref:r,className:"ob-solta__voo","aria-hidden":"true",children:(0,X.jsx)(dc,{nome:e.name,file:e,size:30})})}var uf=320;function ho({onFiles:e,onReject:t,accept:a,maxSize:i,multiple:n=!0,disabled:o=!1,label:r,activeLabel:s,hint:c,error:l,name:u,className:p,style:d,"aria-label":f}){de();let k=(0,ue.useId)(),N=(0,ue.useRef)(null),g=(0,ue.useRef)(null),[y,R]=sf(N,o),[I,M]=(0,ue.useState)([]),[B,q]=(0,ue.useState)(!1),[b,C]=(0,ue.useState)(null),x=(0,ue.useRef)(0),S=l||b&&ef(b,a,i)||null,[D,_]=(0,ue.useState)(S);S&&S!==D&&_(S),(0,ue.useEffect)(()=>{if(S||!D)return;let T=setTimeout(()=>_(null),uf);return()=>clearTimeout(T)},[S,D]),(0,ue.useEffect)(()=>{if(!B)return;let T=setTimeout(()=>q(!1),220);return()=>clearTimeout(T)},[B]);let m=(T,L)=>{if(!T.length||o)return;let z=[],H=[];for(let $ of T){let V=Jp($,a)?i!=null&&$.size>i?"size":!n&&z.length?"count":null:"type";V?H.push({file:$,reason:V}):z.push($)}if(C(H.length?H:null),H.length&&t?.(H),!!z.length){if(L&&!ye()){let $=N.current.getBoundingClientRect(),V=pc(R.current.vx*1.2,-lo,lo)||lo/2;M(P=>[...P,...z.slice(0,3).map((O,G)=>({key:++x.current,file:O,ordem:G,giro:V+G*9,x:L.x-$.left+G*14,y:L.y-$.top-G*6}))])}else q(!0);e?.(z)}},v=T=>{M(L=>L.filter(z=>z.key!==T)),q(!0)},F=[a&&cc(a),i!=null&&E("aui.file.upTo",{size:mo(i)})].filter(Boolean).join(" \xB7 "),h=c??F.charAt(0).toUpperCase()+F.slice(1);return(0,X.jsxs)("div",{ref:N,className:Xi("ob-solta",p),style:d,"data-onde":y??void 0,"data-engole":B||void 0,"data-invalid":S?!0:void 0,"data-disabled":o||void 0,onDragOver:T=>{po(T)&&(T.preventDefault(),T.dataTransfer.dropEffect=o?"none":"copy")},onDrop:T=>{po(T)&&(T.preventDefault(),m([...T.dataTransfer.files],{x:T.clientX,y:T.clientY}))},children:[(0,X.jsxs)("button",{type:"button",className:"ob-solta__area",disabled:o,"aria-label":f,"aria-describedby":Xi(h&&k+"-dica",S&&k+"-aviso")||void 0,onClick:()=>g.current.click(),children:[(0,X.jsx)("span",{className:"ob-solta__disco",children:(0,X.jsx)(ei,{nome:"share",size:22})}),(0,X.jsxs)("span",{className:"ob-solta__nome",children:[(0,X.jsx)("span",{"data-vez":"parado",children:r??(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)("span",{className:"ob-solta__mouse",children:[E("aui.file.drop"),(0,X.jsxs)("span",{className:"ob-oculto",children:[" ",E("aui.file.orPick")]})]}),(0,X.jsx)("span",{className:"ob-solta__toque",children:E("aui.file.pick")})]})}),(0,X.jsx)("span",{"data-vez":"sobre","aria-hidden":"true",children:s??E("aui.file.release")})]}),h&&(0,X.jsx)("span",{id:k+"-dica",className:"ob-solta__dica",children:h})]}),(0,X.jsx)("input",{ref:g,type:"file",hidden:!0,tabIndex:-1,"aria-hidden":"true",name:u,accept:a,multiple:n,disabled:o,onChange:T=>{m([...T.target.files]),u||(T.target.value="")}}),(0,X.jsx)("div",{className:"ob-solta__gaveta",role:"alert",children:(0,X.jsx)("div",{children:(S??D)&&(0,X.jsx)("p",{id:k+"-aviso",children:S??D})})}),I.map(T=>(0,mc.createElement)(cf,{...T,key:T.key,aoChegar:()=>v(T.key)}))]})}var tc=2e5,lf=2400,df=/\.(txt|md|csv|tsv|log)$/i;function pf(e,t,a){let i=Zi(e,t?.type),n=typeof Blob<"u"&&t instanceof Blob;return(a?i==="image"||i==="file"&&!n:i==="image"&&n)?"imagem":!n||i==="key"?null:i==="code"||df.test(e)||i==="text"&&t.type==="text/plain"?"texto":["pdf","video","audio"].includes(i)?"aba":null}var ac={pdf:"application/pdf",mp4:"video/mp4",m4v:"video/mp4",mov:"video/quicktime",webm:"video/webm",mp3:"audio/mpeg",m4a:"audio/mp4",wav:"audio/wav",ogg:"audio/ogg",flac:"audio/flac",aac:"audio/aac"};function ff(e,t){let a=Zi(e,t.type),i=/^(video|audio)\/[\w.+-]+$/.test(t.type)?t.type:null,n=URL.createObjectURL(new Blob([t],{type:a==="pdf"?ac.pdf:ac[e.split(".").pop().toLowerCase()]??i??"application/octet-stream"}));open(n,"_blank","noopener"),setTimeout(()=>URL.revokeObjectURL(n),6e4)}function mf({file:e,nome:t}){let a=(0,ue.useRef)(null);return(0,ue.useLayoutEffect)(()=>{let i=a.current,n=lc(e),o=/svg/.test(e.type)||/\.svg$/i.test(t),r=Math.min(o?9:1,(o?1200:lf)/Math.max(n.w,n.h)),s=!0;return i.width=Math.max(1,n.w*r),i.height=Math.max(1,n.h*r),uc(e).then(c=>{if(s){let l=i.getContext("2d");l.imageSmoothingQuality="high",l.drawImage(c,0,0,i.width,i.height),ye()||i.animate([{opacity:0},{opacity:1}],{duration:200,easing:"ease"})}c.close?.()},()=>{}),()=>{s=!1}},[e]),(0,X.jsx)("canvas",{ref:a,role:"img","aria-label":t})}function hf({file:e,nome:t}){let[a,i]=(0,ue.useState)("");return(0,ue.useEffect)(()=>{let n=!0;return e.slice(0,tc).text().then(o=>{n&&i(e.size>tc?o+"\u2026":o)},()=>{}),()=>{n=!1}},[e]),(0,X.jsx)("pre",{tabIndex:0,role:"region","aria-label":t,children:a})}function gf(e,t,a){let i=(0,ue.useRef)(null),[n,o]=(0,ue.useState)(null);return(0,ue.useEffect)(()=>{if(!a||!(e>=0)||!t){i.current=null,o(null);return}let r=performance.now(),s=i.current;if(!s||e<s.loaded){i.current={agora:r,loaded:e},o(null);return}let c=(r-s.agora)/1e3,l=e-s.loaded;e>=t?o(null):c>.5&&l>0&&o(Math.ceil((t-e)/(l/c)))},[e,t,a]),n}var bf=110;function vf({parte:e,nome:t}){let a=(0,ue.useRef)(null),i=(0,ue.useRef)(null),n=e==null,o=e??0,[r]=(0,ue.useState)(()=>({pos:o,alvo:o,quadro:0}));(0,ue.useLayoutEffect)(()=>{let c=a.current,l=i.current=Pt([c],()=>({comprimento:c.clientWidth,alto:c.clientHeight,grosso:4,borda:c.clientHeight/2}),{direto:!0}),u=new ResizeObserver(()=>l.desenha());return u.observe(c),()=>{cancelAnimationFrame(r.quadro),r.quadro=0,u.disconnect(),l.fim(),i.current=null}},[r]),(0,ue.useLayoutEffect)(()=>{if(r.alvo=o,(n||ye())&&(r.pos=o),n||r.pos===o){cancelAnimationFrame(r.quadro),r.quadro=0,i.current?.vai(n?"nada":o);return}if(r.quadro)return;let c,l=u=>{let p=c===void 0?16:Math.min(50,u-c),d=r.alvo-r.pos;c=u,r.pos=Math.abs(d)<.002?r.alvo:r.pos+d*(1-Math.exp(-p/bf)),i.current?.vai(r.pos),r.quadro=r.pos===r.alvo?0:requestAnimationFrame(l)};r.quadro=requestAnimationFrame(l)},[o,n,r]);let s=n?void 0:Math.round(e*100);return(0,X.jsx)("div",{className:"ob-barra","data-espera":n||void 0,children:(0,X.jsx)("div",{ref:a,className:"ob-barra__trilho",role:"progressbar","aria-label":t,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":s})})}var fo=({status:e,error:t,loaded:a,size:i})=>e??(t?"error":a==null||i!=null&&a>=i?"done":"uploading");function go({name:e,file:t,size:a,loaded:i,status:n,error:o,src:r,secondsLeft:s,onOpen:c,onRemove:l,onRetry:u,className:p,style:d}){de();let f=fo({status:n,error:o,loaded:i,size:a}),k=f==="uploading",[N,g]=Qp(e),y=gf(i,a,k),R=s??y,I=f==="waiting"?0:f==="done"?1:a>0&&i!=null?pc(i/a,0,1):k?null:0,[M,B]=(0,ue.useState)(null),[q,b]=(0,ue.useState)(null),C=pf(e,t,r),x=c?()=>c():C==="aba"?()=>ff(e,t):C==="texto"||C==="imagem"&&(r||M===t)?()=>b(!0):null,[S,D]=(0,ue.useState)(f),[_,m]=(0,ue.useState)(!1);S!==f&&(D(f),m(!0));let v=a!=null&&mo(a),F={waiting:[v,E("aui.file.waiting")],uploading:[v&&i!=null?E("aui.file.sent",{sent:Yp(Math.min(i,a),a),total:v}):v||E("aui.file.uploading"),R>0&&Zp(R)],done:[v,(0,X.jsxs)("span",{className:"ob-arquivo__feito",children:[(0,X.jsx)(ei,{nome:"check",size:12,grosso:2.6}),E("aui.file.done")]},"feito")],error:[(0,X.jsx)("span",{className:"ob-arquivo__erro",children:o||E("aui.file.failed")},"erro")]}[f].filter(Boolean),h=(0,X.jsxs)("span",{className:"ob-arquivo__troca",children:[(0,X.jsx)(ei,{nome:"x"}),(0,X.jsx)(ei,{nome:"check",grosso:2.4})]});return(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)("div",{className:Xi("ob-arquivo",p),style:d,role:"group","aria-label":e,"data-estado":f,children:[x&&(0,X.jsx)("button",{type:"button",className:"ob-arquivo__abre","aria-label":E("aui.file.open",{name:e}),"aria-haspopup":c||C==="aba"?void 0:"dialog",onClick:x}),(0,X.jsx)("span",{className:"ob-arquivo__marca","aria-hidden":"true",children:(0,X.jsx)(dc,{nome:e,file:t,src:r,aoVer:B})}),(0,X.jsxs)("div",{className:"ob-arquivo__texto",children:[(0,X.jsxs)("p",{className:"ob-arquivo__nome",children:[(0,X.jsx)("span",{children:N}),(0,X.jsx)("span",{children:g}),I!=null&&f!=="error"&&(0,X.jsx)("span",{className:"ob-arquivo__parte","aria-hidden":"true",children:Ie(I,{style:"percent",maximumFractionDigits:0})})]}),(0,X.jsx)("p",{className:"ob-arquivo__meta","data-entra":_||void 0,children:F.flatMap((T,L)=>L?[" \xB7 ",T]:[T])},f),(0,X.jsx)("div",{className:"ob-arquivo__barra","aria-hidden":k?void 0:!0,children:(0,X.jsx)(vf,{parte:I,nome:e})})]}),(0,X.jsxs)("div",{className:"ob-arquivo__acoes",children:[f==="error"&&u&&(0,X.jsx)(Wt,{icon:(0,X.jsx)(ei,{nome:"refresh"}),label:E("aui.file.retry",{name:e}),onClick:()=>u()}),l?(0,X.jsx)(Wt,{className:"ob-arquivo__botao",icon:h,label:E(k||f==="waiting"?"aui.file.cancel":"aui.file.remove",{name:e}),onClick:()=>l()}):(0,X.jsx)("span",{className:"ob-arquivo__botao ob-arquivo__selo","aria-hidden":"true",children:h})]})]}),q!=null&&(0,X.jsx)(hn,{className:"ob-visor",size:"lg",open:q,onOpenChange:b,title:e,description:v||void 0,children:C==="texto"?(0,X.jsx)(hf,{file:t,nome:e}):r?(0,X.jsx)("img",{src:r,alt:e}):C==="imagem"&&(0,X.jsx)(mf,{file:t,nome:e})})]})}var ic="cubic-bezier(0.22, 1, 0.36, 1)",xf=[];function yf({sai:e,pronta:t,aoSair:a,children:i}){let n=(0,ue.useRef)(null),o=(r,s)=>({marginBottom:-(r.offsetHeight+parseFloat(getComputedStyle(r).marginTop))+"px",opacity:0,transform:s});return(0,ue.useLayoutEffect)(()=>{t.current&&!ye()&&n.current.animate([o(n.current,"translateY(-10px) scale(0.97)"),{}],{duration:420,easing:ic})},[]),(0,ue.useLayoutEffect)(()=>{let r=n.current;if(!e)return;if(r.contains(document.activeElement)){let l=u=>{let p=r[u];for(;p&&p.inert;)p=p[u];return p?.querySelector(".ob-arquivo__acoes button")};(l("nextElementSibling")??l("previousElementSibling")??r.closest(".ob-envio").querySelector(".ob-solta__area"))?.focus({preventScroll:!0})}if(r.inert=!0,ye())return a();let s=r.animate([{},{opacity:0,transform:`translateX(${Tt()?-28:28}px)`,offset:.45},o(r,`translateX(${Tt()?-28:28}px)`)],{duration:380,easing:ic,fill:"forwards"}),c=setTimeout(a,900);return s.onfinish=a,()=>{clearTimeout(c),s.onfinish=null,s.cancel(),r.inert=!1}},[e]),(0,X.jsx)("li",{ref:n,children:i})}function nc(e,t){let a=t.map(n=>({file:n,sai:!1})),i=n=>a.findIndex(o=>o.file.id===n);return e.forEach(({file:n},o)=>{i(n.id)<0&&a.splice(o?i(e[o-1].file.id)+1:0,0,{file:n,sai:!0})}),a}function fc({files:e=xf,onAdd:t,onReject:a,onOpen:i,onRemove:n,onRetry:o,title:r,description:s,label:c,hint:l,accept:u,maxSize:p,multiple:d=!0,disabled:f,error:k,onDone:N,done:g=!1,doneLabel:y,doneMessage:R,className:I,style:M,"aria-label":B}){de();let q=(0,ue.useId)(),b=(0,ue.useRef)(!1),C=(0,ue.useRef)(null),[x,S]=(0,ue.useState)(""),[D,_]=(0,ue.useState)(e),[m,v]=(0,ue.useState)(()=>nc([],e));D!==e&&(_(e),v(nc(m,e))),(0,ue.useEffect)(()=>{b.current=!0},[]),(0,ue.useEffect)(()=>{let L=new Map(e.map($=>[$.id,fo($)])),z=C.current;if(C.current=L,!z)return;let H=e.filter($=>z.has($.id)&&z.get($.id)!==L.get($.id)).map($=>({done:`${E("aui.file.done")}: ${$.name}`,error:`${$.name}: ${$.error||E("aui.file.failed")}`})[L.get($.id)]).filter(Boolean);H.length&&S(H.join(". "))},[e]);let F=r===void 0?E("aui.file.title"):r,h=e.some(L=>["waiting","uploading"].includes(fo(L))),T=s===void 0?e.length?E("aui.file.count",{count:e.length}):E("aui.file.help"):s;return(0,X.jsxs)("section",{className:Xi("ob-envio",I),style:M,"aria-labelledby":B||F==null?void 0:q,"aria-label":B,children:[F!=null&&(0,X.jsx)("h2",{id:q,className:"ob-envio__titulo",children:F}),T!=null&&(0,X.jsx)("p",{className:"ob-envio__apoio","aria-live":"polite",children:T}),(0,X.jsx)(ho,{onFiles:t,onReject:a,accept:u,maxSize:p,multiple:d,disabled:f,label:c,hint:l,error:k}),(0,X.jsx)("ul",{className:"ob-envio__lista",children:m.map(({file:{id:L,...z},sai:H})=>(0,X.jsx)(yf,{sai:H,pronta:b,aoSair:()=>v($=>$.filter(V=>!(V.sai&&V.file.id===L))),children:(0,X.jsx)(go,{...z,onOpen:i&&(()=>i(L)),onRemove:n&&(()=>n(L)),onRetry:o&&(()=>o(L))})},L))}),(0,X.jsx)("span",{className:"ob-oculto",role:"status",children:x}),N&&(0,X.jsx)(ut,{className:"ob-envio__fim",variant:"primary",size:"lg",disabled:h||f,"data-feito":g||void 0,"aria-disabled":g||void 0,icon:g?(0,X.jsx)(ei,{nome:"check",grosso:2.4}):void 0,onClick:()=>{g||N()},children:g?R??E("aui.file.allDone"):y??E("aui.file.finish")})]})}var _f=1/3,hc=.5,gc=4,wf=12,bc=24,kf=6,vc={duration:380,easing:"cubic-bezier(0.22, 1, 0.36, 1)"},Mf="button, a, input, select, textarea, label, [role='button'], [contenteditable]",xc=e=>bc*(1-1/(1+e/(bc*2))),Nf=e=>parseFloat(getComputedStyle(e).translate.split(" ")[1])||0;function Ef(e){let t=e.previousElementSibling;for(;t&&!t.matches(".ob-scrim");)t=t.previousElementSibling;return t}function yc(e){for(let t of e?.getAnimations?.()??[])(t.animationName?/^ob-(folha-sobe|gaveta-cor)$/.test(t.animationName):t.id==="ob-folha")&&t.cancel()}var Ne=null;function Cf(e){Ne.y=e,Ne.folha.style.translate=`0 ${e}px`,Ne.veu&&(Ne.veu.style.opacity=String(1-Math.min(1,Math.max(0,e)/Ne.altura)))}function bo(e,t,a){let i=t?.style.opacity||"1";e.style.translate="",t&&(t.style.opacity="");let n=()=>{Ne?.folha!==e&&e.removeAttribute("data-puxa")};if(ye()||!a||typeof e.animate!="function")return n();let o=e.animate([{translate:`0 ${a}px`},{translate:"0 0"}],{...vc,id:"ob-folha"});o.onfinish=n,t?.animate([{opacity:i},{opacity:1}],{...vc,id:"ob-folha"})}function Tf({folha:e,veu:t,altura:a,y:i},n){let o=Math.max(1,a-i),r=Math.round(Math.min(260,Math.max(120,n>0?o/n:260))),s={ms:r,curva:`cubic-bezier(0.3, ${(.3*Math.min(2,Math.max(0,n)*r/o)).toFixed(3)}, 0.7, 0.9)`};$a.set(e,s),$a.set(t,s),t.click(),setTimeout(()=>{$a.delete(e),$a.delete(t),e.isConnected&&Ne?.folha!==e&&bo(e,t,i)},120)}function Sf(e){if(Ne||!e.isPrimary||e.button!==0)return;let t=e.target.closest?.(".ob-sheet"),a=t?.querySelector(":scope > .ob-sheet__grip");if(!a||t.closest("[data-copia]"))return;let i=e.target===a;if(!i&&(!a.nextElementSibling?.contains(e.target)||e.target.closest(Mf)))return;let n=Ef(t),o=t.getBoundingClientRect(),r=Nf(t),s=n&&getComputedStyle(n).opacity;yc(t),yc(n),Ne={id:e.pointerId,folha:t,veu:n,barra:a,naBarra:i,y:r,altura:t.offsetHeight,escala:o.height/t.offsetHeight||1,base:r,inicio:e.clientY,andou:!1,pontos:[[e.timeStamp,e.clientY]],podeFechar:!!n?.matches("button:not(:disabled)")},t.setAttribute("data-puxa",""),i&&a.setAttribute("data-toque",""),r&&(t.style.translate=`0 ${r}px`,n&&(n.style.opacity=s))}function Af(e){if(!Ne||e.pointerId!==Ne.id)return;let t=(e.clientY-Ne.inicio)/Ne.escala;if(!Ne.andou){if(Math.abs(t)<gc)return;Ne.andou=!0,Ne.inicio+=Math.sign(t)*gc*Ne.escala,Ne.barra.setAttribute("data-toque","");try{Ne.folha.setPointerCapture(Ne.id)}catch{}}for(Ne.pontos.push([e.timeStamp,e.clientY]);Ne.pontos.length>2&&e.timeStamp-Ne.pontos[0][0]>80;)Ne.pontos.shift();let a=Ne.base+(e.clientY-Ne.inicio)/Ne.escala;Cf(a<0?ye()?0:-xc(-a):Ne.podeFechar?a:ye()?0:xc(a))}function _c(e){if(!Ne||e.pointerId!==Ne.id)return;let t=Ne;Ne=null;let{folha:a,veu:i,barra:n,y:o}=t;if(setTimeout(()=>{Ne?.barra!==n&&n.removeAttribute("data-toque")},t.andou?0:180),!a.isConnected)return;if(!t.andou){if(o||!t.naBarra||e.type!=="pointerup"||ye())return bo(a,i,o);let p=a.animate([{translate:"0 0"},{translate:`0 ${kf}px`,offset:.35},{translate:"0 0"}],{duration:320,easing:"ease-out",id:"ob-folha"});p.onfinish=()=>{Ne?.folha!==a&&a.removeAttribute("data-puxa")};return}let[r,s]=t.pontos[0],l=e.timeStamp-t.pontos.at(-1)[0]>80||e.timeStamp<=r?0:(t.pontos.at(-1)[1]-s)/t.escala/(e.timeStamp-r);e.type==="pointerup"&&t.podeFechar&&o>=wf&&(l>=hc||o>=t.altura*_f&&l>-hc)?Tf(t,l):bo(a,i,o)}typeof document=="object"&&!globalThis.__obFolha&&(globalThis.__obFolha=!0,document.addEventListener("pointerdown",Sf),document.addEventListener("pointermove",Af,{passive:!0}),document.addEventListener("pointerup",_c),document.addEventListener("pointercancel",_c));var ze=null,Lf=(e,t,a)=>[...e.querySelectorAll(".ob-tab")].find(i=>{let n=i.getBoundingClientRect();return t>=n.left&&t<=n.right&&a>=n.top&&a<=n.bottom});function wc(e){if(ze.aba===e&&ze.quadro)return;if(ze.aba=e,!e){ze.quadro?.remove(),ze.quadro=null;return}ze.quadro||(ze.quadro=document.createElement("div"),ze.quadro.className="ob-aba-grande",ze.quadro.setAttribute("aria-hidden","true"),ze.barra.closest(".ob-app").append(ze.quadro));let t=document.createElement("span");t.textContent=e.querySelector(".ob-tab__label")?.textContent??"",ze.quadro.replaceChildren(e.querySelector(".ob-tab__icon svg").cloneNode(!0),t)}function Qi(){ze&&(clearTimeout(ze.espera),ze.quadro?.remove(),ze=null)}function zf(e){if(!e.isPrimary||e.button!==0)return;Qi();let t=e.target.closest?.('.ob-app[data-letra="grande"] .ob-tabbar .ob-tab');t&&(ze={id:e.pointerId,barra:t.closest(".ob-tabbar"),x:e.clientX,y:e.clientY,aba:null,quadro:null,viu:!1},ze.espera=setTimeout(()=>{ze.viu=!0,wc(t)},500))}function Rf(e){!ze||e.pointerId!==ze.id||(ze.viu?wc(Lf(ze.barra,e.clientX,e.clientY)):Math.hypot(e.clientX-ze.x,e.clientY-ze.y)>10&&Qi())}function Pf(e){if(!ze||e.pointerId!==ze.id)return;let{viu:t,aba:a}=ze;if(Qi(),!t)return;let i=n=>{n.isTrusted&&(n.preventDefault(),n.stopPropagation())};addEventListener("click",i,!0),setTimeout(()=>removeEventListener("click",i,!0),80),a?.click()}typeof document<"u"&&(addEventListener("pointerdown",zf,!0),addEventListener("pointermove",Rf,!0),addEventListener("pointerup",Pf,!0),addEventListener("pointercancel",e=>{ze?.id===e.pointerId&&Qi()},!0),addEventListener("contextmenu",e=>{e.target.closest?.('.ob-app[data-letra="grande"] .ob-tabbar')&&e.preventDefault()},!0));var If=".ob-titlebar",Df=":scope > .ob-titlebar, :scope > * > .ob-titlebar",vo=new Set,xo=null,vi=null;function Bf(){let e=[...document.getElementsByClassName("ob-etapa")].filter(i=>i.querySelector(":scope > .ob-etapa__rola")&&!i.closest("[data-copia]")).pop()??null;if(e===xo)return;vo.forEach(i=>{i.inert=!1}),vo.clear();let t=xo;if(xo=e,!e){vi?.isConnected&&vi.focus({preventScroll:!0}),vi=null;return}t||(vi=document.activeElement===document.body?null:document.activeElement);for(let i=e;i.parentElement&&!i.matches(".ob-app")&&i.parentElement.closest(".ob");i=i.parentElement)for(let n of i.parentElement.children)n!==i&&!n.inert&&!n.hasAttribute("data-copia")&&!n.matches("style, script")&&!n.matches(If)&&!n.querySelector(Df)&&(n.inert=!0,vo.add(n));let a=e.querySelector(".ob-step");a&&vi&&(a.tabIndex=-1,a.focus({preventScroll:!0}))}typeof MutationObserver=="function"&&typeof document=="object"&&!globalThis.__obEtapa&&(globalThis.__obEtapa=new MutationObserver(Bf),globalThis.__obEtapa.observe(document,{childList:!0,subtree:!0}));return Sc(Hf);})();

window.BlipenUI = Object.assign({}, __BlipenUI);
