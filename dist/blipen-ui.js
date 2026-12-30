/*!
 * Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE
 * Includes affectUI, Copyright (c) 2026 Florian Höller (adfects), and Hugeicons, Copyright (c) 2025 Hugeicons | MIT License: see THIRD_PARTY_NOTICES.md
 * The Blipen name and symbol are not covered by the license: see TRADEMARKS.md
 */
var __BlipenUI=(()=>{var Nd=Object.create;var Do=Object.defineProperty;var Md=Object.getOwnPropertyDescriptor;var Cd=Object.getOwnPropertyNames;var Ed=Object.getPrototypeOf,Ad=Object.prototype.hasOwnProperty;var ts=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(a){throw t=0,a}},Td=(e,t)=>{for(var a in t)Do(e,a,{get:t[a],enumerable:!0})},as=(e,t,a,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of Cd(t))!Ad.call(e,o)&&o!==a&&Do(e,o,{get:()=>t[o],enumerable:!(i=Md(t,o))||i.enumerable});return e};var B=(e,t,a)=>(a=e!=null?Nd(Ed(e)):{},as(t||!e||!e.__esModule?Do(a,"default",{value:e,enumerable:!0}):a,e)),Sd=e=>as(Do({},"__esModule",{value:!0}),e);var re=ts(is=>{var Ld=["Children","Component","Fragment","PureComponent","StrictMode","Suspense","cloneElement","createContext","createElement","createRef","forwardRef","isValidElement","lazy","memo","startTransition","useCallback","useContext","useDebugValue","useDeferredValue","useEffect","useId","useImperativeHandle","useInsertionEffect","useLayoutEffect","useMemo","useReducer","useRef","useState","useSyncExternalStore","useTransition","version"];Ld.forEach(function(e){Object.defineProperty(is,e,{enumerable:!0,get:function(){return window.React[e]}})})});var U=ts(lo=>{var os=new Set;function Rd(e){var t=e.href;if(typeof document<"u"&&!os.has(t)){os.add(t);var a=document.createElement("style");a.setAttribute("data-aui",t),a.textContent=Array.isArray(e.children)?e.children.join(""):String(e.children==null?"":e.children),document.head.appendChild(a)}return null}function Ln(e,t,a,i){var o=window.React;if(e==="style"&&t&&t.precedence&&t.href)return o.createElement(Rd,{href:t.href,children:t.children});var r={},n;for(var s in t)s==="children"?n=t[s]:r[s]=t[s];return a!==void 0&&(r.key=a),n===void 0?o.createElement(e,r):i&&Array.isArray(n)?o.createElement.apply(o,[e,r].concat(n)):o.createElement(e,r,n)}Object.defineProperty(lo,"Fragment",{enumerable:!0,get:function(){return window.React.Fragment}});lo.jsx=function(e,t,a){return Ln(e,t,a,!1)};lo.jsxs=function(e,t,a){return Ln(e,t,a,!0)};lo.jsxDEV=function(e,t,a){return Ln(e,t,a,Array.isArray(t&&t.children))}});var hb={};Td(hb,{ActionButton:()=>Cu,AlertDialog:()=>Tp,AmountField:()=>Pu,ArcSlider:()=>ud,AskBar:()=>du,Avatar:()=>wi,AvatarGroup:()=>Id,Badge:()=>Ac,BlipenMark:()=>pr,Breadcrumb:()=>Xd,Button:()=>dr,Calendar:()=>hd,CallPanel:()=>hl,Card:()=>pp,CardContent:()=>fp,CardFooter:()=>hp,CardHeader:()=>mp,Checkbox:()=>Ic,CodeBlock:()=>vp,CodeScanner:()=>Wl,ColorPicker:()=>ad,Conversation:()=>ku,DayList:()=>fl,DayStrip:()=>Mu,Dial:()=>Wc,Dialog:()=>mo,DockBar:()=>ul,DropdownMenu:()=>Ip,Dropzone:()=>Fr,EmptyState:()=>Tc,FeatureGrid:()=>Eu,FileItem:()=>Hr,FileUpload:()=>Ol,FlowChart:()=>Ql,FormField:()=>Pc,GoalGauge:()=>cu,HoldButton:()=>Su,Icon:()=>Lt,IconButton:()=>Cc,ItemMark:()=>Fc,Kbd:()=>am,Keypad:()=>md,LitText:()=>Xu,LoadMore:()=>Tu,Loading:()=>qm,LocaleRoot:()=>On,NavItem:()=>Kc,NextButton:()=>fr,Notice:()=>Au,NotificationStack:()=>dm,NumberInput:()=>Rc,OtpInput:()=>Cm,PeriodPicker:()=>cl,PermissionDial:()=>tn,PermissionFlow:()=>Yc,PermissionRow:()=>gr,PersonPicker:()=>Iu,Popover:()=>Xn,PostCard:()=>$l,PricingTable:()=>au,ProgressBar:()=>qc,ProgressTracker:()=>$c,QrCode:()=>ol,RankBars:()=>uu,Receipt:()=>Du,ReliefText:()=>Yu,ReorderList:()=>Nl,RowActions:()=>ml,ScrollArea:()=>Im,ScrollRuler:()=>nd,ScrollSelect:()=>id,SegmentedControl:()=>Yi,Select:()=>Lc,SendFlight:()=>qu,Separator:()=>Hm,ShareChart:()=>Xl,Skeleton:()=>Qn,Spinner:()=>mr,StageFunnel:()=>lu,StatCard:()=>ou,StepDots:()=>br,Switch:()=>Jn,TabItem:()=>on,TagInput:()=>zc,TextArea:()=>Sc,TextField:()=>Dc,ThemeSwitch:()=>Vc,TimeRange:()=>kl,TimedRequest:()=>gl,ToggleGroup:()=>Bc,Tooltip:()=>Ec,TreeView:()=>Uc,TrendChart:()=>su,VoiceBar:()=>wu,VoiceDial:()=>_u,WalletCard:()=>Kl,WaterSurface:()=>Ku,addMessages:()=>Fn,formatNumber:()=>ge,getLocale:()=>Ke,getLocales:()=>Bn,iconNames:()=>Mc,isRtl:()=>Ot,matchLocale:()=>_i,setLocale:()=>Dn,t:()=>_,trocaTema:()=>Ui,useLocale:()=>ie});var Oi=B(re(),1),In=B(U(),1),Hi={"pt-BR":{"aui.optional":"Opcional","aui.clear":"Limpar","aui.showPassword":"Mostrar senha","aui.hidePassword":"Ocultar senha","aui.copy":"Copiar","aui.copied":"Copiado","aui.copyCode":"Copiar c\xF3digo","aui.code":"C\xF3digo","aui.codeRegion":"{label}, c\xF3digo","aui.close":"Fechar","aui.confirm":"Confirmar","aui.cancel":"Cancelar","aui.nothingHere":"Nada por aqui ainda","aui.loading":"Carregando","aui.noValue":"sem valor","aui.trend.empty":"Ainda n\xE3o h\xE1 valores","aui.trend.current":"Atual","aui.trend.previous":"Anterior","aui.change.up":"subiu {amount}","aui.change.down":"caiu {amount}","aui.change.same":"sem mudan\xE7a","aui.goal.of":"{percent} da meta","aui.goal.name":"Meta","aui.goal.left":{one:"Falta {amount}",other:"Faltam {amount}"},"aui.goal.met":"Meta batida","aui.goal.over":"{amount} acima da meta","aui.funnel.loss":"Maior perda:","aui.funnel.step":"de {from} para {to}","aui.funnel.pass":"{percent} passam para a pr\xF3xima etapa","aui.ask.label":"Fa\xE7a um pedido","aui.ask.placeholder":"O que voc\xEA quer ver?","aui.ask.send":"Enviar pedido","aui.ask.thinking":"Pensando no pedido","aui.ask.review":"O que vai mudar","aui.ask.becomes":"passa a ser","aui.ask.apply":"Aplicar","aui.ask.discard":"Descartar","aui.ask.undo":"Desfazer","aui.ask.done":"Pronto","aui.ask.nothing":"Nada precisa mudar.","aui.ask.failed":"N\xE3o deu certo agora. Tente de novo.","aui.dictate":"Ditar","aui.dictate.stop":"Parar de ditar","aui.voice.idle":"Pronto","aui.voice.listening":"Ouvindo","aui.voice.thinking":"Pensando","aui.voice.speaking":"Falando","aui.voice.start":"Falar com o assistente","aui.voice.stop":"Parar de ouvir","aui.voice.hush":"Parar a resposta","aui.voice.hint":"Toque e diga o que precisa","aui.chat.label":"Conversa","aui.chat.message":"Mensagem","aui.chat.placeholder":"Escreva uma mensagem","aui.chat.send":"Enviar mensagem","aui.chat.waiting":"Escrevendo","aui.chat.mine":"Voc\xEA:","aui.chat.theirs":"Resposta:","aui.chat.failed":"A mensagem n\xE3o foi enviada. Tente de novo.","aui.day.in":"{name} em {time}","aui.day.changed":"{name} mudou: {was} {time}","aui.day.done":"Nada mais por hoje","aui.day.past":"j\xE1 passou","aui.action.retry":"Tentar de novo","aui.more.show":"Ver mais","aui.more.count":"{count} de {total}","aui.more.failed":"N\xE3o deu para buscar o resto.","aui.more.added":{one:"{count} linha nova",other:"{count} linhas novas"},"aui.more.end":"Fim da lista","aui.hold.busy":"Aguarde","aui.hold.hint":"Arraste at\xE9 o fim","aui.hold.again":"Toque de novo para confirmar","aui.hold.retry":"Arrastar e tentar de novo","aui.amount.label":"Valor","aui.amount.left":"Sobram {amount}","aui.amount.short":"Faltam {amount}","aui.amount.balance":"Saldo {amount}","aui.amount.add":"Somar {amount}","aui.amount.all":"Tudo","aui.amount.allLabel":"Usar todo o saldo","aui.amount.over":"Seu saldo \xE9 {amount}. Diminua o valor.","aui.person.label":"Para quem","aui.person.other":"Outra","aui.person.otherLabel":"Outra pessoa","aui.receipt.label":"Comprovante","aui.receipt.done":"Enviado","aui.receipt.pending":"Em an\xE1lise","aui.receipt.failed":"N\xE3o enviado","aui.receipt.copy":"Copiar comprovante","aui.receipt.copyFailed":"N\xE3o deu para copiar","aui.period.choose":"Escolha o m\xEAs","aui.period.prevYear":"Ano anterior","aui.period.nextYear":"Pr\xF3ximo ano","aui.period.months":"Meses de {year}","aui.dock.create":"Criar","aui.row.actions":"A\xE7\xF5es: {name}","aui.call.ringing":"Chamando","aui.call.talking":"Em chamada","aui.call.ended":"Chamada encerrada","aui.call.declined":"Chamada recusada","aui.call.answer":"Atender","aui.call.decline":"Recusar","aui.call.hangUp":"Desligar","aui.call.mic":"Microfone","aui.call.muted":"Sem som","aui.call.mute":"Desligar o microfone","aui.call.speaker":"Alto-falante","aui.timed.left":{one:"Falta {count} segundo",other:"Faltam {count} segundos"},"aui.timed.expired":"O prazo acabou","aui.range.start":"Come\xE7a","aui.range.end":"Termina","aui.range.hour":"{hour}h","aui.order.place":"{n}\xBA","aui.order.at":"{name}: {place}\xBA de {total}","aui.order.move":"Mover {name}, {place}\xBA lugar. Use as setas","aui.scan.hint":"Aponte para o c\xF3digo","aui.scan.found":"C\xF3digo lido","aui.scan.type":"Digitar o c\xF3digo","aui.scan.blocked":"A c\xE2mera est\xE1 desligada para este app","aui.scan.blockedText":"Ligue a c\xE2mera nos ajustes do aparelho.","aui.scan.blockedType":"Ligue a c\xE2mera nos ajustes do aparelho ou digite o c\xF3digo.","aui.scan.settings":"Abrir ajustes","aui.post.pinned":"Fixado","aui.post.like":{one:"Curtir, {count} curtida",other:"Curtir, {count} curtidas"},"aui.post.comments":{one:"{count} coment\xE1rio",other:"{count} coment\xE1rios"},"aui.post.copyLink":"Copiar o link","aui.post.linkCopied":"Link copiado","aui.post.linkFailed":"N\xE3o copiou","aui.post.noComments":"Ningu\xE9m comentou ainda.","aui.post.commentOn":"Comentar em {title}","aui.post.write":"Escreva um coment\xE1rio","aui.post.writeReply":"Escreva sua resposta","aui.post.send":"Enviar coment\xE1rio","aui.post.sendReply":"Enviar resposta","aui.post.failed":"O coment\xE1rio n\xE3o foi enviado. Tente de novo.","aui.post.reply":"Responder","aui.post.replyTo":"Responder a {name}","aui.post.replyingTo":"Respondendo a {name}","aui.post.inReplyTo":"Em resposta a {name}","aui.post.cancelReply":"Cancelar a resposta","aui.post.showReplies":{one:"Ver {count} resposta",other:"Ver {count} respostas"},"aui.post.hideReplies":{one:"Ocultar resposta",other:"Ocultar respostas"},"aui.post.delete":"Apagar seu coment\xE1rio","aui.post.deleted":"Coment\xE1rio apagado","aui.post.photos":{one:"{count} foto",other:"{count} fotos"},"aui.post.photo":"Foto {n} de {total}","aui.post.photoOpen":"Abrir a foto {n} de {total}: {name}","aui.post.photoPrev":"Foto anterior","aui.post.photoNext":"Pr\xF3xima foto","aui.wallet.cards":"Cart\xF5es","aui.wallet.ending":"final","aui.wallet.expires":"validade","aui.wallet.bill":"Fatura atual","aui.wallet.used":"{percent} do limite","aui.wallet.free":"{amount} livres","aui.share.others":"Outros","aui.share.of":"{amount} de {total}","aui.flow.in":"Entrou","aui.flow.out":"Saiu","aui.flow.had":"Tinha","aui.flow.has":"Ficou","aui.flow.left":"Sobrou em {name}","aui.flow.short":"Faltou em {name}","aui.flow.even":"Empatou em {name}","aui.flow.leftPart":"{percent} do que entrou","aui.flow.shortPart":"Saiu {percent} a mais do que entrou","aui.flow.balance":"O que sobrou ou faltou","aui.flow.periods":"Per\xEDodos","aui.flow.prev":"Per\xEDodo anterior","aui.flow.next":"Pr\xF3ximo per\xEDodo","aui.flow.more":"Terminou com {amount} a mais do que tinha.","aui.flow.less":"Terminou com {amount} a menos do que tinha.","aui.flow.same":"Terminou com o mesmo que tinha.","aui.color.label":"Cor","aui.color.hue":"Tom","aui.color.light":"Claridade","aui.color.names":"vermelho,laranja,amarelo,verde-lim\xE3o,verde,verde-\xE1gua,ciano,azul-claro,azul,violeta,magenta,rosa","aui.choose":"Escolha\u2026","aui.breadcrumb":"Caminho","aui.showMoreCrumbs":{one:"Mostrar mais {count} n\xEDvel",other:"Mostrar mais {count} n\xEDveis"},"aui.moreCrumbs":"Mais n\xEDveis","aui.notifications":"Notifica\xE7\xF5es","aui.dismiss":"Dispensar: {title}","aui.increase":"Aumentar","aui.decrease":"Diminuir","aui.otp.error":"Esse c\xF3digo n\xE3o funcionou. Tente de novo.","aui.otp.errorShort":"Esse c\xF3digo n\xE3o funcionou","aui.otp.verified":"Verificado","aui.otp.label":"C\xF3digo de verifica\xE7\xE3o","aui.otp.verifying":"Verificando o c\xF3digo","aui.otp.canResend":"Voc\xEA j\xE1 pode reenviar o c\xF3digo","aui.otp.newCode":"Um novo c\xF3digo est\xE1 a caminho","aui.otp.digits":{one:"{count} d\xEDgito",other:"{count} d\xEDgitos"},"aui.otp.characters":{one:"{count} caractere",other:"{count} caracteres"},"aui.otp.didntGet":"N\xE3o recebeu o c\xF3digo?","aui.otp.resendIn":"Reenviar em","aui.otp.resend":"Reenviar c\xF3digo","aui.keypad.label":"Teclado num\xE9rico","aui.keypad.delete":"Apagar","aui.keypad.typed":"{count} de {total} d\xEDgitos","aui.gettingStarted":"Primeiros passos","aui.progressDone":"{count} de {total} conclu\xEDdos","aui.price.plans":"Planos","aui.price.period":"Cobran\xE7a","aui.price.month":"Mensal","aui.price.year":"Anual","aui.price.perMonth":"/m\xEAs","aui.price.perMonthLong":"por m\xEAs","aui.price.save":"Economize {percent}","aui.price.saves":"economia de {amount}","aui.price.billedMonth":"Cobran\xE7a mensal","aui.price.billedYear":"Cobran\xE7a anual","aui.price.seats":"Pessoas","aui.price.seatsCount":{one:"{count} pessoa",other:"{count} pessoas"},"aui.price.choose":"Escolher {plan}","aui.price.go":"Ver o plano {plan}","aui.price.welcome":"Boas-vindas ao plano {plan}","aui.price.back":"Ver os planos","aui.arc.off":"Desligado","aui.cal.label":"Calend\xE1rio","aui.cal.view":"Ver por","aui.cal.week":"Semana","aui.cal.month":"M\xEAs","aui.cal.prevWeek":"Semana anterior","aui.cal.nextWeek":"Pr\xF3xima semana","aui.cal.prevMonth":"M\xEAs anterior","aui.cal.nextMonth":"Pr\xF3ximo m\xEAs","aui.cal.add":"Adicionar neste dia","aui.cal.empty":"Nada marcado","aui.cal.events":{one:"{count} compromisso",other:"{count} compromissos"},"aui.cal.more":"mais {count}","aui.file.title":"Enviar arquivos","aui.file.help":"Arraste ou escolha no aparelho","aui.file.count":{one:"{count} arquivo \xB7 adicione mais quando quiser",other:"{count} arquivos \xB7 adicione mais quando quiser"},"aui.file.drop":"Solte arquivos aqui","aui.file.orPick":"ou escolha no aparelho","aui.file.pick":"Escolher arquivos","aui.file.release":"Solte para enviar","aui.file.upTo":"at\xE9 {size}","aui.file.images":"imagens","aui.file.videos":"v\xEDdeos","aui.file.audio":"\xE1udio","aui.file.badType":"{name} n\xE3o entra aqui. Envie {types}.","aui.file.tooBig":"{name} \xE9 grande demais. O limite \xE9 {size}.","aui.file.onlyOne":"S\xF3 cabe um arquivo aqui. Escolha um de cada vez.","aui.file.rejected":{one:"{count} arquivo n\xE3o entrou. Confira o tipo e o tamanho.",other:"{count} arquivos n\xE3o entraram. Confira o tipo e o tamanho."},"aui.file.waiting":"Na fila","aui.file.uploading":"Enviando","aui.file.sent":"{sent} de {total}","aui.file.left":{one:"falta {time}",other:"faltam {time}"},"aui.file.done":"Enviado","aui.file.failed":"N\xE3o foi enviado","aui.file.open":"Ver: {name}","aui.file.cancel":"Cancelar: {name}","aui.file.remove":"Remover: {name}","aui.file.retry":"Tentar de novo: {name}","aui.file.finish":"Concluir","aui.file.allDone":"Tudo enviado","aui.step":"Etapa {step} de {total}","aui.perm.label":"Permiss\xF5es","aui.perm.allowed":"Permitido","aui.perm.notAllowed":"N\xE3o permitido","aui.perm.waiting":"Aguardando\u2026","aui.perm.skip":"Pular","aui.perm.next":"Continuar","aui.perm.finish":"Concluir","aui.perm.done":"Conclu\xEDdo","aui.perm.allSet":"Tudo pronto","aui.tag.add":"Adicionar\u2026","aui.tag.addMore":"Adicionar mais\u2026","aui.tag.upTo":"No m\xE1ximo {max} de cada vez.","aui.tag.added":"Adicionado: {tag}","aui.tag.addedMany":"{count} adicionados","aui.tag.removed":"Removido: {tag}","aui.tag.remove":"Remover: {tag}","aui.lessRoom":"Menos espa\xE7o","aui.moreRoom":"Mais espa\xE7o","aui.empty":"Vazio","aui.avatar.more":"mais {count}","aui.avatar.online":"online","aui.avatar.away":"ausente","aui.avatar.busy":"ocupado"},en:{"aui.optional":"Optional","aui.clear":"Clear","aui.showPassword":"Show password","aui.hidePassword":"Hide password","aui.copy":"Copy","aui.copied":"Copied","aui.copyCode":"Copy code","aui.code":"Code","aui.codeRegion":"{label}, code","aui.close":"Close","aui.confirm":"Confirm","aui.cancel":"Cancel","aui.nothingHere":"Nothing here yet","aui.loading":"Loading","aui.noValue":"no value","aui.trend.empty":"No values yet","aui.trend.current":"Current","aui.trend.previous":"Previous","aui.change.up":"up {amount}","aui.change.down":"down {amount}","aui.change.same":"no change","aui.goal.of":"{percent} of goal","aui.goal.name":"Goal","aui.goal.left":"{amount} to go","aui.goal.met":"Goal reached","aui.goal.over":"{amount} over goal","aui.funnel.loss":"Biggest drop:","aui.funnel.step":"from {from} to {to}","aui.funnel.pass":"{percent} move on to the next stage","aui.ask.label":"Ask for something","aui.ask.placeholder":"What do you want to see?","aui.ask.send":"Send request","aui.ask.thinking":"Working on your request","aui.ask.review":"What will change","aui.ask.becomes":"becomes","aui.ask.apply":"Apply","aui.ask.discard":"Discard","aui.ask.undo":"Undo","aui.ask.done":"Done","aui.ask.nothing":"Nothing needs to change.","aui.ask.failed":"That didn't work. Try again.","aui.dictate":"Dictate","aui.dictate.stop":"Stop dictating","aui.voice.idle":"Ready","aui.voice.listening":"Listening","aui.voice.thinking":"Thinking","aui.voice.speaking":"Speaking","aui.voice.start":"Talk to the assistant","aui.voice.stop":"Stop listening","aui.voice.hush":"Stop the answer","aui.voice.hint":"Tap and say what you need","aui.chat.label":"Conversation","aui.chat.message":"Message","aui.chat.placeholder":"Write a message","aui.chat.send":"Send message","aui.chat.waiting":"Typing","aui.chat.mine":"You:","aui.chat.theirs":"Reply:","aui.chat.failed":"The message was not sent. Try again.","aui.day.in":"{name} in {time}","aui.day.changed":"{name} changed: {was} {time}","aui.day.done":"Nothing else today","aui.day.past":"already past","aui.action.retry":"Try again","aui.more.show":"Show more","aui.more.count":"{count} of {total}","aui.more.failed":"Couldn't load the rest.","aui.more.added":{one:"{count} new row",other:"{count} new rows"},"aui.more.end":"End of list","aui.hold.busy":"One moment","aui.hold.hint":"Slide to the end","aui.hold.again":"Tap again to confirm","aui.hold.retry":"Slide to try again","aui.amount.label":"Amount","aui.amount.left":"{amount} left","aui.amount.short":"{amount} short","aui.amount.balance":"Balance {amount}","aui.amount.add":"Add {amount}","aui.amount.all":"All","aui.amount.allLabel":"Use the whole balance","aui.amount.over":"Your balance is {amount}. Lower the amount.","aui.person.label":"Send to","aui.person.other":"Other","aui.person.otherLabel":"Someone else","aui.receipt.label":"Receipt","aui.receipt.done":"Sent","aui.receipt.pending":"Under review","aui.receipt.failed":"Not sent","aui.receipt.copy":"Copy receipt","aui.receipt.copyFailed":"Couldn't copy","aui.period.choose":"Choose a month","aui.period.prevYear":"Previous year","aui.period.nextYear":"Next year","aui.period.months":"Months of {year}","aui.dock.create":"Create","aui.row.actions":"Actions: {name}","aui.call.ringing":"Ringing","aui.call.talking":"On a call","aui.call.ended":"Call ended","aui.call.declined":"Call declined","aui.call.answer":"Answer","aui.call.decline":"Decline","aui.call.hangUp":"Hang up","aui.call.mic":"Mic","aui.call.muted":"Muted","aui.call.mute":"Mute the mic","aui.call.speaker":"Speaker","aui.timed.left":{one:"{count} second left",other:"{count} seconds left"},"aui.timed.expired":"Time's up","aui.range.start":"Starts","aui.range.end":"Ends","aui.range.hour":"{hour}","aui.order.place":"{n}","aui.order.at":"{name}: {place} of {total}","aui.order.move":"Move {name}, position {place}. Use the arrow keys","aui.scan.hint":"Point at the code","aui.scan.found":"Code scanned","aui.scan.type":"Type the code","aui.scan.blocked":"The camera is off for this app","aui.scan.blockedText":"Turn the camera on in your device settings.","aui.scan.blockedType":"Turn the camera on in your device settings, or type the code.","aui.scan.settings":"Open settings","aui.post.pinned":"Pinned","aui.post.like":{one:"Like, {count} like",other:"Like, {count} likes"},"aui.post.comments":{one:"{count} comment",other:"{count} comments"},"aui.post.copyLink":"Copy link","aui.post.linkCopied":"Link copied","aui.post.linkFailed":"Couldn't copy","aui.post.noComments":"No comments yet.","aui.post.commentOn":"Comment on {title}","aui.post.write":"Write a comment","aui.post.writeReply":"Write your reply","aui.post.send":"Send comment","aui.post.sendReply":"Send reply","aui.post.failed":"Your comment wasn't sent. Try again.","aui.post.reply":"Reply","aui.post.replyTo":"Reply to {name}","aui.post.replyingTo":"Replying to {name}","aui.post.inReplyTo":"In reply to {name}","aui.post.cancelReply":"Cancel reply","aui.post.showReplies":{one:"Show {count} reply",other:"Show {count} replies"},"aui.post.hideReplies":{one:"Hide reply",other:"Hide replies"},"aui.post.delete":"Delete your comment","aui.post.deleted":"Comment deleted","aui.post.photos":{one:"{count} photo",other:"{count} photos"},"aui.post.photo":"Photo {n} of {total}","aui.post.photoOpen":"Open photo {n} of {total}: {name}","aui.post.photoPrev":"Previous photo","aui.post.photoNext":"Next photo","aui.wallet.cards":"Cards","aui.wallet.ending":"ending in","aui.wallet.expires":"expires","aui.wallet.bill":"Current bill","aui.wallet.used":"{percent} of the limit","aui.wallet.free":"{amount} left","aui.share.others":"Other","aui.share.of":"{amount} of {total}","aui.flow.in":"In","aui.flow.out":"Out","aui.flow.had":"Start","aui.flow.has":"End","aui.flow.left":"Left over in {name}","aui.flow.short":"Short in {name}","aui.flow.even":"Even in {name}","aui.flow.leftPart":"{percent} of what came in","aui.flow.shortPart":"{percent} more went out than came in","aui.flow.balance":"What was left or short","aui.flow.periods":"Periods","aui.flow.prev":"Previous period","aui.flow.next":"Next period","aui.flow.more":"Ended with {amount} more than at the start.","aui.flow.less":"Ended with {amount} less than at the start.","aui.flow.same":"Ended with the same as at the start.","aui.color.label":"Color","aui.color.hue":"Hue","aui.color.light":"Lightness","aui.color.names":"red,orange,yellow,lime,green,mint,cyan,sky blue,blue,violet,magenta,pink","aui.choose":"Choose\u2026","aui.breadcrumb":"Breadcrumb","aui.showMoreCrumbs":{one:"Show {count} more crumb",other:"Show {count} more crumbs"},"aui.moreCrumbs":"More crumbs","aui.notifications":"Notifications","aui.dismiss":"Dismiss: {title}","aui.increase":"Increase","aui.decrease":"Decrease","aui.otp.error":"That code didn't work. Try again.","aui.otp.errorShort":"That code didn't work","aui.otp.verified":"Verified","aui.otp.label":"Verification code","aui.otp.verifying":"Verifying code","aui.otp.canResend":"You can resend the code now","aui.otp.newCode":"A new code is on its way","aui.otp.digits":{one:"{count} digit",other:"{count} digits"},"aui.otp.characters":{one:"{count} character",other:"{count} characters"},"aui.otp.didntGet":"Didn't get a code?","aui.otp.resendIn":"Resend in","aui.otp.resend":"Resend code","aui.keypad.label":"Number pad","aui.keypad.delete":"Delete","aui.keypad.typed":"{count} of {total} digits","aui.gettingStarted":"Getting started","aui.progressDone":"{count} of {total} done","aui.price.plans":"Plans","aui.price.period":"Billing","aui.price.month":"Monthly","aui.price.year":"Yearly","aui.price.perMonth":"/mo","aui.price.perMonthLong":"per month","aui.price.save":"Save {percent}","aui.price.saves":"save {amount}","aui.price.billedMonth":"Billed monthly","aui.price.billedYear":"Billed yearly","aui.price.seats":"Seats","aui.price.seatsCount":{one:"{count} seat",other:"{count} seats"},"aui.price.choose":"Choose {plan}","aui.price.go":"See the {plan} plan","aui.price.welcome":"Welcome to {plan}","aui.price.back":"See the plans","aui.arc.off":"Off","aui.cal.label":"Calendar","aui.cal.view":"View by","aui.cal.week":"Week","aui.cal.month":"Month","aui.cal.prevWeek":"Previous week","aui.cal.nextWeek":"Next week","aui.cal.prevMonth":"Previous month","aui.cal.nextMonth":"Next month","aui.cal.add":"Add to this day","aui.cal.empty":"Nothing planned","aui.cal.events":{one:"{count} event",other:"{count} events"},"aui.cal.more":"{count} more","aui.file.title":"Upload files","aui.file.help":"Drag and drop or browse your device","aui.file.count":{one:"{count} file \xB7 add more anytime",other:"{count} files \xB7 add more anytime"},"aui.file.drop":"Drop files here","aui.file.orPick":"or browse your device","aui.file.pick":"Choose files","aui.file.release":"Release to upload","aui.file.upTo":"up to {size}","aui.file.images":"images","aui.file.videos":"videos","aui.file.audio":"audio","aui.file.badType":"{name} can't go here. Send {types}.","aui.file.tooBig":"{name} is too big. The limit is {size}.","aui.file.onlyOne":"Only one file fits here. Choose one at a time.","aui.file.rejected":{one:"{count} file was left out. Check its type and size.",other:"{count} files were left out. Check their type and size."},"aui.file.waiting":"Waiting","aui.file.uploading":"Uploading","aui.file.sent":"{sent} of {total}","aui.file.left":"{time} left","aui.file.done":"Uploaded","aui.file.failed":"Not uploaded","aui.file.open":"View: {name}","aui.file.cancel":"Cancel: {name}","aui.file.remove":"Remove: {name}","aui.file.retry":"Try again: {name}","aui.file.finish":"Done","aui.file.allDone":"All files uploaded","aui.step":"Step {step} of {total}","aui.perm.label":"Permissions","aui.perm.allowed":"Allowed","aui.perm.notAllowed":"Not allowed","aui.perm.waiting":"Waiting\u2026","aui.perm.skip":"Skip","aui.perm.next":"Continue","aui.perm.finish":"Finish","aui.perm.done":"All done","aui.perm.allSet":"You\u2019re all set","aui.tag.add":"Add\u2026","aui.tag.addMore":"Add more\u2026","aui.tag.upTo":"Up to {max} at a time.","aui.tag.added":"Added: {tag}","aui.tag.addedMany":"{count} added","aui.tag.removed":"Removed: {tag}","aui.tag.remove":"Remove: {tag}","aui.lessRoom":"Less room","aui.moreRoom":"More room","aui.empty":"Empty","aui.avatar.more":"{count} more","aui.avatar.online":"online","aui.avatar.away":"away","aui.avatar.busy":"busy"},es:{"aui.optional":"Opcional","aui.clear":"Borrar","aui.showPassword":"Mostrar contrase\xF1a","aui.hidePassword":"Ocultar contrase\xF1a","aui.copy":"Copiar","aui.copied":"Copiado","aui.copyCode":"Copiar c\xF3digo","aui.code":"C\xF3digo","aui.codeRegion":"{label}, c\xF3digo","aui.close":"Cerrar","aui.confirm":"Confirmar","aui.cancel":"Cancelar","aui.nothingHere":"Todav\xEDa no hay nada aqu\xED","aui.loading":"Cargando","aui.noValue":"sin valor","aui.trend.empty":"Todav\xEDa no hay valores","aui.trend.current":"Actual","aui.trend.previous":"Anterior","aui.change.up":"subi\xF3 {amount}","aui.change.down":"baj\xF3 {amount}","aui.change.same":"sin cambios","aui.goal.of":"{percent} del objetivo","aui.goal.name":"Objetivo","aui.goal.left":{one:"Falta {amount}",other:"Faltan {amount}"},"aui.goal.met":"Objetivo cumplido","aui.goal.over":"{amount} por encima del objetivo","aui.funnel.loss":"Mayor p\xE9rdida:","aui.funnel.step":"de {from} a {to}","aui.funnel.pass":"{percent} pasan a la siguiente etapa","aui.ask.label":"Haz una petici\xF3n","aui.ask.placeholder":"\xBFQu\xE9 quieres ver?","aui.ask.send":"Enviar petici\xF3n","aui.ask.thinking":"Preparando la respuesta","aui.ask.review":"Qu\xE9 va a cambiar","aui.ask.becomes":"pasa a ser","aui.ask.apply":"Aplicar","aui.ask.discard":"Descartar","aui.ask.undo":"Deshacer","aui.ask.done":"Listo","aui.ask.nothing":"No hace falta cambiar nada.","aui.ask.failed":"No ha funcionado. Int\xE9ntalo de nuevo.","aui.dictate":"Dictar","aui.dictate.stop":"Dejar de dictar","aui.voice.idle":"Listo","aui.voice.listening":"Escuchando","aui.voice.thinking":"Pensando","aui.voice.speaking":"Hablando","aui.voice.start":"Hablar con el asistente","aui.voice.stop":"Dejar de escuchar","aui.voice.hush":"Detener la respuesta","aui.voice.hint":"Toca y di qu\xE9 necesitas","aui.chat.label":"Conversaci\xF3n","aui.chat.message":"Mensaje","aui.chat.placeholder":"Escribe un mensaje","aui.chat.send":"Enviar mensaje","aui.chat.waiting":"Escribiendo","aui.chat.mine":"T\xFA:","aui.chat.theirs":"Respuesta:","aui.chat.failed":"El mensaje no se ha enviado. Int\xE9ntalo de nuevo.","aui.day.in":"{name} en {time}","aui.day.changed":"{name} cambi\xF3: {was} {time}","aui.day.done":"Nada m\xE1s por hoy","aui.day.past":"ya pas\xF3","aui.action.retry":"Reintentar","aui.more.show":"Ver m\xE1s","aui.more.count":"{count} de {total}","aui.more.failed":"No se pudo cargar el resto.","aui.more.added":{one:"{count} fila nueva",other:"{count} filas nuevas"},"aui.more.end":"Fin de la lista","aui.hold.busy":"Un momento","aui.hold.hint":"Desliza hasta el final","aui.hold.again":"Toca otra vez para confirmar","aui.hold.retry":"Desliza para reintentar","aui.amount.label":"Importe","aui.amount.left":"Quedan {amount}","aui.amount.short":"Faltan {amount}","aui.amount.balance":"Saldo {amount}","aui.amount.add":"Sumar {amount}","aui.amount.all":"Todo","aui.amount.allLabel":"Usar todo el saldo","aui.amount.over":"Tu saldo es {amount}. Reduce el importe.","aui.person.label":"Para qui\xE9n","aui.person.other":"Otra","aui.person.otherLabel":"Otra persona","aui.receipt.label":"Comprobante","aui.receipt.done":"Enviado","aui.receipt.pending":"En revisi\xF3n","aui.receipt.failed":"No enviado","aui.receipt.copy":"Copiar comprobante","aui.receipt.copyFailed":"No se pudo copiar","aui.period.choose":"Elige el mes","aui.period.prevYear":"A\xF1o anterior","aui.period.nextYear":"A\xF1o siguiente","aui.period.months":"Meses de {year}","aui.dock.create":"Crear","aui.row.actions":"Acciones: {name}","aui.call.ringing":"Llamando","aui.call.talking":"En llamada","aui.call.ended":"Llamada finalizada","aui.call.declined":"Llamada rechazada","aui.call.answer":"Responder","aui.call.decline":"Rechazar","aui.call.hangUp":"Colgar","aui.call.mic":"Micr\xF3fono","aui.call.muted":"Silenciado","aui.call.mute":"Silenciar el micr\xF3fono","aui.call.speaker":"Altavoz","aui.timed.left":{one:"Queda {count} segundo",other:"Quedan {count} segundos"},"aui.timed.expired":"Se acab\xF3 el tiempo","aui.range.start":"Empieza","aui.range.end":"Termina","aui.range.hour":"{hour} h","aui.order.place":"{n}.\xBA","aui.order.at":"{name}: {place} de {total}","aui.order.move":"Mover {name}, posici\xF3n {place}. Usa las flechas","aui.scan.hint":"Apunta al c\xF3digo","aui.scan.found":"C\xF3digo le\xEDdo","aui.scan.type":"Escribir el c\xF3digo","aui.scan.blocked":"La c\xE1mara est\xE1 desactivada para esta app","aui.scan.blockedText":"Activa la c\xE1mara en los ajustes del dispositivo.","aui.scan.blockedType":"Activa la c\xE1mara en los ajustes del dispositivo o escribe el c\xF3digo.","aui.scan.settings":"Abrir ajustes","aui.post.pinned":"Fijado","aui.post.like":{one:"Me gusta, {count} persona",other:"Me gusta, {count} personas"},"aui.post.comments":{one:"{count} comentario",other:"{count} comentarios"},"aui.post.copyLink":"Copiar enlace","aui.post.linkCopied":"Enlace copiado","aui.post.linkFailed":"No se copi\xF3","aui.post.noComments":"A\xFAn no hay comentarios.","aui.post.commentOn":"Comentar en {title}","aui.post.write":"Escribe un comentario","aui.post.writeReply":"Escribe tu respuesta","aui.post.send":"Enviar comentario","aui.post.sendReply":"Enviar respuesta","aui.post.failed":"No se envi\xF3 el comentario. Int\xE9ntalo de nuevo.","aui.post.reply":"Responder","aui.post.replyTo":"Responder a {name}","aui.post.replyingTo":"Respondiendo a {name}","aui.post.inReplyTo":"En respuesta a {name}","aui.post.cancelReply":"Cancelar la respuesta","aui.post.showReplies":{one:"Ver {count} respuesta",other:"Ver {count} respuestas"},"aui.post.hideReplies":{one:"Ocultar respuesta",other:"Ocultar respuestas"},"aui.post.delete":"Eliminar tu comentario","aui.post.deleted":"Comentario eliminado","aui.post.photos":{one:"{count} foto",other:"{count} fotos"},"aui.post.photo":"Foto {n} de {total}","aui.post.photoOpen":"Abrir la foto {n} de {total}: {name}","aui.post.photoPrev":"Foto anterior","aui.post.photoNext":"Foto siguiente","aui.wallet.cards":"Tarjetas","aui.wallet.ending":"terminada en","aui.wallet.expires":"caduca","aui.wallet.bill":"Factura actual","aui.wallet.used":"{percent} del l\xEDmite","aui.wallet.free":"{amount} disponibles","aui.share.others":"Otros","aui.share.of":"{amount} de {total}","aui.flow.in":"Entr\xF3","aui.flow.out":"Sali\xF3","aui.flow.had":"Hab\xEDa","aui.flow.has":"Qued\xF3","aui.flow.left":"Sobr\xF3 en {name}","aui.flow.short":"Falt\xF3 en {name}","aui.flow.even":"Empate en {name}","aui.flow.leftPart":"{percent} de lo que entr\xF3","aui.flow.shortPart":"Sali\xF3 un {percent} m\xE1s de lo que entr\xF3","aui.flow.balance":"Lo que sobr\xF3 o falt\xF3","aui.flow.periods":"Per\xEDodos","aui.flow.prev":"Per\xEDodo anterior","aui.flow.next":"Per\xEDodo siguiente","aui.flow.more":"Termin\xF3 con {amount} m\xE1s de lo que hab\xEDa.","aui.flow.less":"Termin\xF3 con {amount} menos de lo que hab\xEDa.","aui.flow.same":"Termin\xF3 con lo mismo que hab\xEDa.","aui.color.label":"Color","aui.color.hue":"Tono","aui.color.light":"Claridad","aui.color.names":"rojo,naranja,amarillo,lima,verde,verde agua,cian,celeste,azul,violeta,magenta,rosa","aui.choose":"Elige\u2026","aui.breadcrumb":"Ruta","aui.showMoreCrumbs":{one:"Mostrar {count} nivel m\xE1s",other:"Mostrar {count} niveles m\xE1s"},"aui.moreCrumbs":"M\xE1s niveles","aui.notifications":"Notificaciones","aui.dismiss":"Descartar: {title}","aui.increase":"Aumentar","aui.decrease":"Disminuir","aui.otp.error":"Ese c\xF3digo no funcion\xF3. Int\xE9ntalo de nuevo.","aui.otp.errorShort":"Ese c\xF3digo no funcion\xF3","aui.otp.verified":"Verificado","aui.otp.label":"C\xF3digo de verificaci\xF3n","aui.otp.verifying":"Verificando el c\xF3digo","aui.otp.canResend":"Ya puedes reenviar el c\xF3digo","aui.otp.newCode":"Un c\xF3digo nuevo est\xE1 en camino","aui.otp.digits":{one:"{count} d\xEDgito",other:"{count} d\xEDgitos"},"aui.otp.characters":{one:"{count} car\xE1cter",other:"{count} caracteres"},"aui.otp.didntGet":"\xBFNo recibiste el c\xF3digo?","aui.otp.resendIn":"Reenviar en","aui.otp.resend":"Reenviar c\xF3digo","aui.keypad.label":"Teclado num\xE9rico","aui.keypad.delete":"Borrar","aui.keypad.typed":"{count} de {total} d\xEDgitos","aui.gettingStarted":"Primeros pasos","aui.progressDone":"{count} de {total} completados","aui.price.plans":"Planes","aui.price.period":"Facturaci\xF3n","aui.price.month":"Mensual","aui.price.year":"Anual","aui.price.perMonth":"/mes","aui.price.perMonthLong":"al mes","aui.price.save":"Ahorra {percent}","aui.price.saves":"ahorras {amount}","aui.price.billedMonth":"Facturaci\xF3n mensual","aui.price.billedYear":"Facturaci\xF3n anual","aui.price.seats":"Personas","aui.price.seatsCount":{one:"{count} persona",other:"{count} personas"},"aui.price.choose":"Elegir {plan}","aui.price.go":"Ver el plan {plan}","aui.price.welcome":"Te damos la bienvenida al plan {plan}","aui.price.back":"Ver los planes","aui.arc.off":"Apagado","aui.cal.label":"Calendario","aui.cal.view":"Ver por","aui.cal.week":"Semana","aui.cal.month":"Mes","aui.cal.prevWeek":"Semana anterior","aui.cal.nextWeek":"Semana siguiente","aui.cal.prevMonth":"Mes anterior","aui.cal.nextMonth":"Mes siguiente","aui.cal.add":"A\xF1adir a este d\xEDa","aui.cal.empty":"Nada previsto","aui.cal.events":{one:"{count} evento",other:"{count} eventos"},"aui.cal.more":"{count} m\xE1s","aui.file.title":"Subir archivos","aui.file.help":"Arrastra o elige en tu dispositivo","aui.file.count":{one:"{count} archivo \xB7 a\xF1ade m\xE1s cuando quieras",other:"{count} archivos \xB7 a\xF1ade m\xE1s cuando quieras"},"aui.file.drop":"Suelta archivos aqu\xED","aui.file.orPick":"o elige en tu dispositivo","aui.file.pick":"Elegir archivos","aui.file.release":"Suelta para subir","aui.file.upTo":"hasta {size}","aui.file.images":"im\xE1genes","aui.file.videos":"v\xEDdeos","aui.file.audio":"audio","aui.file.badType":"{name} no se admite aqu\xED. Env\xEDa {types}.","aui.file.tooBig":"{name} es demasiado grande. El l\xEDmite es {size}.","aui.file.onlyOne":"Aqu\xED solo cabe un archivo. Elige uno cada vez.","aui.file.rejected":{one:"{count} archivo qued\xF3 fuera. Revisa el tipo y el tama\xF1o.",other:"{count} archivos quedaron fuera. Revisa el tipo y el tama\xF1o."},"aui.file.waiting":"En cola","aui.file.uploading":"Subiendo","aui.file.sent":"{sent} de {total}","aui.file.left":{one:"falta {time}",other:"faltan {time}"},"aui.file.done":"Subido","aui.file.failed":"No se subi\xF3","aui.file.open":"Ver: {name}","aui.file.cancel":"Cancelar: {name}","aui.file.remove":"Quitar: {name}","aui.file.retry":"Reintentar: {name}","aui.file.finish":"Listo","aui.file.allDone":"Todo subido","aui.step":"Paso {step} de {total}","aui.perm.label":"Permisos","aui.perm.allowed":"Permitido","aui.perm.notAllowed":"No permitido","aui.perm.waiting":"Esperando\u2026","aui.perm.skip":"Omitir","aui.perm.next":"Continuar","aui.perm.finish":"Finalizar","aui.perm.done":"Completado","aui.perm.allSet":"Todo listo","aui.tag.add":"A\xF1adir\u2026","aui.tag.addMore":"A\xF1adir m\xE1s\u2026","aui.tag.upTo":"Hasta {max} a la vez.","aui.tag.added":"A\xF1adido: {tag}","aui.tag.addedMany":"{count} a\xF1adidos","aui.tag.removed":"Quitado: {tag}","aui.tag.remove":"Quitar: {tag}","aui.lessRoom":"Menos espacio","aui.moreRoom":"M\xE1s espacio","aui.empty":"Vac\xEDo","aui.avatar.more":"{count} m\xE1s","aui.avatar.online":"en l\xEDnea","aui.avatar.away":"ausente","aui.avatar.busy":"ocupado"},fr:{"aui.optional":"Facultatif","aui.clear":"Effacer","aui.showPassword":"Afficher le mot de passe","aui.hidePassword":"Masquer le mot de passe","aui.copy":"Copier","aui.copied":"Copi\xE9","aui.copyCode":"Copier le code","aui.code":"Code","aui.codeRegion":"{label}, code","aui.close":"Fermer","aui.confirm":"Confirmer","aui.cancel":"Annuler","aui.nothingHere":"Rien ici pour l'instant","aui.loading":"Chargement","aui.noValue":"aucune valeur","aui.trend.empty":"Aucune valeur pour l'instant","aui.trend.current":"Actuel","aui.trend.previous":"Pr\xE9c\xE9dent","aui.change.up":"en hausse de {amount}","aui.change.down":"en baisse de {amount}","aui.change.same":"aucun changement","aui.goal.of":"{percent} de l'objectif","aui.goal.name":"Objectif","aui.goal.left":"Encore {amount}","aui.goal.met":"Objectif atteint","aui.goal.over":"{amount} au-dessus de l'objectif","aui.funnel.loss":"Plus grosse perte :","aui.funnel.step":"de {from} \xE0 {to}","aui.funnel.pass":"{percent} passent \xE0 l'\xE9tape suivante","aui.ask.label":"Faire une demande","aui.ask.placeholder":"Que voulez-vous voir ?","aui.ask.send":"Envoyer la demande","aui.ask.thinking":"Demande en cours","aui.ask.review":"Ce qui va changer","aui.ask.becomes":"devient","aui.ask.apply":"Appliquer","aui.ask.discard":"Abandonner","aui.ask.undo":"Annuler","aui.ask.done":"Termin\xE9","aui.ask.nothing":"Rien n'a besoin de changer.","aui.ask.failed":"Cela n'a pas fonctionn\xE9. R\xE9essayez.","aui.dictate":"Dicter","aui.dictate.stop":"Arr\xEAter la dict\xE9e","aui.voice.idle":"Pr\xEAt","aui.voice.listening":"\xC0 l'\xE9coute","aui.voice.thinking":"R\xE9flexion","aui.voice.speaking":"R\xE9ponse","aui.voice.start":"Parler \xE0 l'assistant","aui.voice.stop":"Arr\xEAter l'\xE9coute","aui.voice.hush":"Arr\xEAter la r\xE9ponse","aui.voice.hint":"Touchez et dites ce qu'il vous faut","aui.chat.label":"Conversation","aui.chat.message":"Message","aui.chat.placeholder":"\xC9crivez un message","aui.chat.send":"Envoyer le message","aui.chat.waiting":"En train d'\xE9crire","aui.chat.mine":"Vous :","aui.chat.theirs":"R\xE9ponse :","aui.chat.failed":"Le message n'a pas \xE9t\xE9 envoy\xE9. R\xE9essayez.","aui.day.in":"{name} dans {time}","aui.day.changed":"Nouvel horaire pour {name} : {was} {time}","aui.day.done":"Plus rien aujourd'hui","aui.day.past":"d\xE9j\xE0 pass\xE9","aui.action.retry":"R\xE9essayer","aui.more.show":"Voir plus","aui.more.count":"{count} sur {total}","aui.more.failed":"Impossible de charger la suite.","aui.more.added":{one:"{count} nouvelle ligne",other:"{count} nouvelles lignes"},"aui.more.end":"Fin de la liste","aui.hold.busy":"Un instant","aui.hold.hint":"Glissez jusqu'au bout","aui.hold.again":"Touchez encore pour confirmer","aui.hold.retry":"Glisser pour r\xE9essayer","aui.amount.label":"Montant","aui.amount.left":"Il reste {amount}","aui.amount.short":"Il manque {amount}","aui.amount.balance":"Solde {amount}","aui.amount.add":"Ajouter {amount}","aui.amount.all":"Tout","aui.amount.allLabel":"Utiliser tout le solde","aui.amount.over":"Votre solde est de {amount}. R\xE9duisez le montant.","aui.person.label":"\xC0 qui","aui.person.other":"Autre","aui.person.otherLabel":"Une autre personne","aui.receipt.label":"Re\xE7u","aui.receipt.done":"Envoy\xE9","aui.receipt.pending":"En cours d'examen","aui.receipt.failed":"Non envoy\xE9","aui.receipt.copy":"Copier le re\xE7u","aui.receipt.copyFailed":"Impossible de copier","aui.period.choose":"Choisissez un mois","aui.period.prevYear":"Ann\xE9e pr\xE9c\xE9dente","aui.period.nextYear":"Ann\xE9e suivante","aui.period.months":"Mois de {year}","aui.dock.create":"Cr\xE9er","aui.row.actions":"Actions : {name}","aui.call.ringing":"Appel entrant","aui.call.talking":"En communication","aui.call.ended":"Appel termin\xE9","aui.call.declined":"Appel refus\xE9","aui.call.answer":"R\xE9pondre","aui.call.decline":"Refuser","aui.call.hangUp":"Raccrocher","aui.call.mic":"Micro","aui.call.muted":"Coup\xE9","aui.call.mute":"Couper le micro","aui.call.speaker":"Haut-parleur","aui.timed.left":{one:"Il reste {count} seconde",other:"Il reste {count} secondes"},"aui.timed.expired":"Le d\xE9lai est \xE9coul\xE9","aui.range.start":"D\xE9but","aui.range.end":"Fin","aui.range.hour":"{hour} h","aui.order.place":"{n}","aui.order.at":"{name} : {place} sur {total}","aui.order.move":"D\xE9placer {name}, position {place}. Utilisez les fl\xE8ches","aui.scan.hint":"Visez le code","aui.scan.found":"Code lu","aui.scan.type":"Saisir le code","aui.scan.blocked":"L\u2019appareil photo est d\xE9sactiv\xE9 pour cette app","aui.scan.blockedText":"Activez l\u2019appareil photo dans les r\xE9glages de l\u2019appareil.","aui.scan.blockedType":"Activez l\u2019appareil photo dans les r\xE9glages de l\u2019appareil ou saisissez le code.","aui.scan.settings":"Ouvrir les r\xE9glages","aui.post.pinned":"\xC9pingl\xE9","aui.post.like":{one:"J\u2019aime, {count} mention",other:"J\u2019aime, {count} mentions"},"aui.post.comments":{one:"{count} commentaire",other:"{count} commentaires"},"aui.post.copyLink":"Copier le lien","aui.post.linkCopied":"Lien copi\xE9","aui.post.linkFailed":"\xC9chec de la copie","aui.post.noComments":"Aucun commentaire pour l\u2019instant.","aui.post.commentOn":"Commenter {title}","aui.post.write":"\xC9crivez un commentaire","aui.post.writeReply":"\xC9crivez votre r\xE9ponse","aui.post.send":"Envoyer le commentaire","aui.post.sendReply":"Envoyer la r\xE9ponse","aui.post.failed":"Le commentaire n\u2019a pas \xE9t\xE9 envoy\xE9. R\xE9essayez.","aui.post.reply":"R\xE9pondre","aui.post.replyTo":"R\xE9pondre \xE0 {name}","aui.post.replyingTo":"R\xE9ponse \xE0 {name}","aui.post.inReplyTo":"En r\xE9ponse \xE0 {name}","aui.post.cancelReply":"Annuler la r\xE9ponse","aui.post.showReplies":{one:"Voir {count} r\xE9ponse",other:"Voir {count} r\xE9ponses"},"aui.post.hideReplies":{one:"Masquer la r\xE9ponse",other:"Masquer les r\xE9ponses"},"aui.post.delete":"Supprimer votre commentaire","aui.post.deleted":"Commentaire supprim\xE9","aui.post.photos":{one:"{count} photo",other:"{count} photos"},"aui.post.photo":"Photo {n} sur {total}","aui.post.photoOpen":"Ouvrir la photo {n} sur {total} : {name}","aui.post.photoPrev":"Photo pr\xE9c\xE9dente","aui.post.photoNext":"Photo suivante","aui.wallet.cards":"Cartes","aui.wallet.ending":"se terminant par","aui.wallet.expires":"expire","aui.wallet.bill":"Facture en cours","aui.wallet.used":"{percent} du plafond","aui.wallet.free":"{amount} disponibles","aui.share.others":"Autres","aui.share.of":"{amount} sur {total}","aui.flow.in":"Entr\xE9es","aui.flow.out":"Sorties","aui.flow.had":"D\xE9but","aui.flow.has":"Fin","aui.flow.left":"Exc\xE9dent : {name}","aui.flow.short":"D\xE9ficit : {name}","aui.flow.even":"\xC0 l\u2019\xE9quilibre : {name}","aui.flow.leftPart":"{percent} des entr\xE9es","aui.flow.shortPart":"{percent} de sorties en plus que d\u2019entr\xE9es","aui.flow.balance":"Exc\xE9dent ou d\xE9ficit","aui.flow.periods":"P\xE9riodes","aui.flow.prev":"P\xE9riode pr\xE9c\xE9dente","aui.flow.next":"P\xE9riode suivante","aui.flow.more":"Termin\xE9 avec {amount} de plus qu\u2019au d\xE9but.","aui.flow.less":"Termin\xE9 avec {amount} de moins qu\u2019au d\xE9but.","aui.flow.same":"Termin\xE9 avec autant qu\u2019au d\xE9but.","aui.color.label":"Couleur","aui.color.hue":"Teinte","aui.color.light":"Clart\xE9","aui.color.names":"rouge,orange,jaune,citron vert,vert,vert d\u2019eau,cyan,bleu ciel,bleu,violet,magenta,rose","aui.choose":"Choisir\u2026","aui.breadcrumb":"Fil d'Ariane","aui.showMoreCrumbs":{one:"Afficher {count} niveau de plus",other:"Afficher {count} niveaux de plus"},"aui.moreCrumbs":"Autres niveaux","aui.notifications":"Notifications","aui.dismiss":"Ignorer\xA0: {title}","aui.increase":"Augmenter","aui.decrease":"Diminuer","aui.otp.error":"Ce code n'a pas fonctionn\xE9. R\xE9essayez.","aui.otp.errorShort":"Ce code n'a pas fonctionn\xE9","aui.otp.verified":"V\xE9rifi\xE9","aui.otp.label":"Code de v\xE9rification","aui.otp.verifying":"V\xE9rification du code","aui.otp.canResend":"Vous pouvez renvoyer le code","aui.otp.newCode":"Un nouveau code est en route","aui.otp.digits":{one:"{count} chiffre",other:"{count} chiffres"},"aui.otp.characters":{one:"{count} caract\xE8re",other:"{count} caract\xE8res"},"aui.otp.didntGet":"Vous n'avez pas re\xE7u le code\xA0?","aui.otp.resendIn":"Renvoyer dans","aui.otp.resend":"Renvoyer le code","aui.keypad.label":"Pav\xE9 num\xE9rique","aui.keypad.delete":"Effacer","aui.keypad.typed":"{count} chiffres sur {total}","aui.gettingStarted":"Premiers pas","aui.progressDone":"{count} sur {total} termin\xE9s","aui.price.plans":"Forfaits","aui.price.period":"Facturation","aui.price.month":"Mensuel","aui.price.year":"Annuel","aui.price.perMonth":"/mois","aui.price.perMonthLong":"par mois","aui.price.save":"\xC9conomisez {percent}","aui.price.saves":"{amount} d'\xE9conomie","aui.price.billedMonth":"Facturation mensuelle","aui.price.billedYear":"Facturation annuelle","aui.price.seats":"Personnes","aui.price.seatsCount":{one:"{count} personne",other:"{count} personnes"},"aui.price.choose":"Choisir {plan}","aui.price.go":"Voir le forfait {plan}","aui.price.welcome":"Bienvenue dans le forfait {plan}","aui.price.back":"Voir les forfaits","aui.arc.off":"\xC9teint","aui.cal.label":"Calendrier","aui.cal.view":"Afficher par","aui.cal.week":"Semaine","aui.cal.month":"Mois","aui.cal.prevWeek":"Semaine pr\xE9c\xE9dente","aui.cal.nextWeek":"Semaine suivante","aui.cal.prevMonth":"Mois pr\xE9c\xE9dent","aui.cal.nextMonth":"Mois suivant","aui.cal.add":"Ajouter \xE0 ce jour","aui.cal.empty":"Rien de pr\xE9vu","aui.cal.events":{one:"{count} \xE9v\xE9nement",other:"{count} \xE9v\xE9nements"},"aui.cal.more":"{count} de plus","aui.file.title":"Envoyer des fichiers","aui.file.help":"Glissez ou choisissez sur votre appareil","aui.file.count":{one:"{count} fichier \xB7 ajoutez-en quand vous voulez",other:"{count} fichiers \xB7 ajoutez-en quand vous voulez"},"aui.file.drop":"D\xE9posez vos fichiers ici","aui.file.orPick":"ou choisissez sur votre appareil","aui.file.pick":"Choisir des fichiers","aui.file.release":"Rel\xE2chez pour envoyer","aui.file.upTo":"jusqu'\xE0 {size}","aui.file.images":"images","aui.file.videos":"vid\xE9os","aui.file.audio":"audio","aui.file.badType":"{name} n'est pas accept\xE9 ici. Envoyez {types}.","aui.file.tooBig":"{name} est trop lourd. La limite est de {size}.","aui.file.onlyOne":"Un seul fichier tient ici. Choisissez-en un \xE0 la fois.","aui.file.rejected":{one:"{count} fichier a \xE9t\xE9 \xE9cart\xE9. V\xE9rifiez son type et sa taille.",other:"{count} fichiers ont \xE9t\xE9 \xE9cart\xE9s. V\xE9rifiez leur type et leur taille."},"aui.file.waiting":"En attente","aui.file.uploading":"Envoi en cours","aui.file.sent":"{sent} sur {total}","aui.file.left":{one:"reste {time}",other:"restent {time}"},"aui.file.done":"Envoy\xE9","aui.file.failed":"Non envoy\xE9","aui.file.open":"Voir : {name}","aui.file.cancel":"Annuler : {name}","aui.file.remove":"Retirer : {name}","aui.file.retry":"R\xE9essayer : {name}","aui.file.finish":"Terminer","aui.file.allDone":"Tout est envoy\xE9","aui.step":"\xC9tape {step} sur {total}","aui.perm.label":"Autorisations","aui.perm.allowed":"Autoris\xE9","aui.perm.notAllowed":"Non autoris\xE9","aui.perm.waiting":"En attente\u2026","aui.perm.skip":"Passer","aui.perm.next":"Continuer","aui.perm.finish":"Terminer","aui.perm.done":"Termin\xE9","aui.perm.allSet":"Tout est pr\xEAt","aui.tag.add":"Ajouter\u2026","aui.tag.addMore":"Ajouter encore\u2026","aui.tag.upTo":"{max} \xE0 la fois au maximum.","aui.tag.added":"Ajout\xE9\xA0: {tag}","aui.tag.addedMany":"{count} ajout\xE9s","aui.tag.removed":"Retir\xE9\xA0: {tag}","aui.tag.remove":"Retirer\xA0: {tag}","aui.lessRoom":"Moins de place","aui.moreRoom":"Plus de place","aui.empty":"Vide","aui.avatar.more":"{count} de plus","aui.avatar.online":"en ligne","aui.avatar.away":"absent","aui.avatar.busy":"occup\xE9"},de:{"aui.optional":"Optional","aui.clear":"L\xF6schen","aui.showPassword":"Passwort anzeigen","aui.hidePassword":"Passwort verbergen","aui.copy":"Kopieren","aui.copied":"Kopiert","aui.copyCode":"Code kopieren","aui.code":"Code","aui.codeRegion":"{label}, Code","aui.close":"Schlie\xDFen","aui.confirm":"Best\xE4tigen","aui.cancel":"Abbrechen","aui.nothingHere":"Hier ist noch nichts","aui.loading":"Wird geladen","aui.noValue":"kein Wert","aui.trend.empty":"Noch keine Werte","aui.trend.current":"Aktuell","aui.trend.previous":"Vorher","aui.change.up":"um {amount} gestiegen","aui.change.down":"um {amount} gesunken","aui.change.same":"unver\xE4ndert","aui.goal.of":"{percent} des Ziels","aui.goal.name":"Ziel","aui.goal.left":"Noch {amount}","aui.goal.met":"Ziel erreicht","aui.goal.over":"{amount} \xFCber dem Ziel","aui.funnel.loss":"Gr\xF6\xDFter Verlust:","aui.funnel.step":"von {from} zu {to}","aui.funnel.pass":"{percent} kommen in die n\xE4chste Phase","aui.ask.label":"Anfrage stellen","aui.ask.placeholder":"Was m\xF6chten Sie sehen?","aui.ask.send":"Anfrage senden","aui.ask.thinking":"Anfrage wird bearbeitet","aui.ask.review":"Das \xE4ndert sich","aui.ask.becomes":"wird zu","aui.ask.apply":"Anwenden","aui.ask.discard":"Verwerfen","aui.ask.undo":"R\xFCckg\xE4ngig","aui.ask.done":"Fertig","aui.ask.nothing":"Es muss nichts ge\xE4ndert werden.","aui.ask.failed":"Das hat nicht geklappt. Versuchen Sie es noch einmal.","aui.dictate":"Diktieren","aui.dictate.stop":"Diktat beenden","aui.voice.idle":"Bereit","aui.voice.listening":"H\xF6rt zu","aui.voice.thinking":"Denkt nach","aui.voice.speaking":"Spricht","aui.voice.start":"Mit dem Assistenten sprechen","aui.voice.stop":"Zuh\xF6ren beenden","aui.voice.hush":"Antwort stoppen","aui.voice.hint":"Tippen und sagen, was Sie brauchen","aui.chat.label":"Unterhaltung","aui.chat.message":"Nachricht","aui.chat.placeholder":"Nachricht schreiben","aui.chat.send":"Nachricht senden","aui.chat.waiting":"Schreibt","aui.chat.mine":"Sie:","aui.chat.theirs":"Antwort:","aui.chat.failed":"Die Nachricht wurde nicht gesendet. Versuchen Sie es noch einmal.","aui.day.in":"{name} in {time}","aui.day.changed":"{name} ge\xE4ndert: {was} {time}","aui.day.done":"Heute nichts mehr","aui.day.past":"schon vorbei","aui.action.retry":"Erneut versuchen","aui.more.show":"Mehr anzeigen","aui.more.count":"{count} von {total}","aui.more.failed":"Der Rest konnte nicht geladen werden.","aui.more.added":{one:"{count} neue Zeile",other:"{count} neue Zeilen"},"aui.more.end":"Ende der Liste","aui.hold.busy":"Einen Moment","aui.hold.hint":"Bis zum Ende ziehen","aui.hold.again":"Zum Best\xE4tigen noch einmal tippen","aui.hold.retry":"Ziehen und erneut versuchen","aui.amount.label":"Betrag","aui.amount.left":"Noch {amount}","aui.amount.short":"Es fehlen {amount}","aui.amount.balance":"Guthaben {amount}","aui.amount.add":"{amount} hinzuf\xFCgen","aui.amount.all":"Alles","aui.amount.allLabel":"Das ganze Guthaben verwenden","aui.amount.over":"Dein Guthaben betr\xE4gt {amount}. Verringere den Betrag.","aui.person.label":"An wen","aui.person.other":"Andere","aui.person.otherLabel":"Eine andere Person","aui.receipt.label":"Beleg","aui.receipt.done":"Gesendet","aui.receipt.pending":"In Pr\xFCfung","aui.receipt.failed":"Nicht gesendet","aui.receipt.copy":"Beleg kopieren","aui.receipt.copyFailed":"Kopieren nicht m\xF6glich","aui.period.choose":"Monat w\xE4hlen","aui.period.prevYear":"Vorheriges Jahr","aui.period.nextYear":"N\xE4chstes Jahr","aui.period.months":"Monate {year}","aui.dock.create":"Erstellen","aui.row.actions":"Aktionen: {name}","aui.call.ringing":"Klingelt","aui.call.talking":"Im Gespr\xE4ch","aui.call.ended":"Anruf beendet","aui.call.declined":"Anruf abgelehnt","aui.call.answer":"Annehmen","aui.call.decline":"Ablehnen","aui.call.hangUp":"Auflegen","aui.call.mic":"Mikrofon","aui.call.muted":"Stumm","aui.call.mute":"Mikrofon stummschalten","aui.call.speaker":"Lautsprecher","aui.timed.left":{one:"Noch {count} Sekunde",other:"Noch {count} Sekunden"},"aui.timed.expired":"Die Zeit ist abgelaufen","aui.range.start":"Beginn","aui.range.end":"Ende","aui.range.hour":"{hour}","aui.order.place":"{n}.","aui.order.at":"{name}: {place} von {total}","aui.order.move":"{name} verschieben, Position {place}. Mit den Pfeiltasten","aui.scan.hint":"Auf den Code richten","aui.scan.found":"Code gelesen","aui.scan.type":"Code eingeben","aui.scan.blocked":"Die Kamera ist f\xFCr diese App ausgeschaltet","aui.scan.blockedText":"Schalte die Kamera in den Ger\xE4teeinstellungen ein.","aui.scan.blockedType":"Schalte die Kamera in den Ger\xE4teeinstellungen ein oder gib den Code ein.","aui.scan.settings":"Einstellungen \xF6ffnen","aui.post.pinned":"Angeheftet","aui.post.like":{one:"Gef\xE4llt mir, {count} Person",other:"Gef\xE4llt mir, {count} Personen"},"aui.post.comments":{one:"{count} Kommentar",other:"{count} Kommentare"},"aui.post.copyLink":"Link kopieren","aui.post.linkCopied":"Link kopiert","aui.post.linkFailed":"Nicht kopiert","aui.post.noComments":"Noch keine Kommentare.","aui.post.commentOn":"{title} kommentieren","aui.post.write":"Kommentar schreiben","aui.post.writeReply":"Antwort schreiben","aui.post.send":"Kommentar senden","aui.post.sendReply":"Antwort senden","aui.post.failed":"Der Kommentar wurde nicht gesendet. Versuche es erneut.","aui.post.reply":"Antworten","aui.post.replyTo":"{name} antworten","aui.post.replyingTo":"Antwort an {name}","aui.post.inReplyTo":"Als Antwort an {name}","aui.post.cancelReply":"Antwort abbrechen","aui.post.showReplies":{one:"{count} Antwort zeigen",other:"{count} Antworten zeigen"},"aui.post.hideReplies":{one:"Antwort ausblenden",other:"Antworten ausblenden"},"aui.post.delete":"Deinen Kommentar l\xF6schen","aui.post.deleted":"Kommentar gel\xF6scht","aui.post.photos":{one:"{count} Foto",other:"{count} Fotos"},"aui.post.photo":"Foto {n} von {total}","aui.post.photoOpen":"Foto {n} von {total} \xF6ffnen: {name}","aui.post.photoPrev":"Vorheriges Foto","aui.post.photoNext":"N\xE4chstes Foto","aui.wallet.cards":"Karten","aui.wallet.ending":"endet auf","aui.wallet.expires":"g\xFCltig bis","aui.wallet.bill":"Aktuelle Abrechnung","aui.wallet.used":"{percent} des Limits","aui.wallet.free":"{amount} verf\xFCgbar","aui.share.others":"Sonstiges","aui.share.of":"{amount} von {total}","aui.flow.in":"Eingang","aui.flow.out":"Ausgang","aui.flow.had":"Anfang","aui.flow.has":"Ende","aui.flow.left":"\xDCberschuss: {name}","aui.flow.short":"Fehlbetrag: {name}","aui.flow.even":"Ausgeglichen: {name}","aui.flow.leftPart":"{percent} der Eing\xE4nge","aui.flow.shortPart":"{percent} mehr Ausg\xE4nge als Eing\xE4nge","aui.flow.balance":"\xDCberschuss oder Fehlbetrag","aui.flow.periods":"Zeitr\xE4ume","aui.flow.prev":"Vorheriger Zeitraum","aui.flow.next":"N\xE4chster Zeitraum","aui.flow.more":"Am Ende {amount} mehr als am Anfang.","aui.flow.less":"Am Ende {amount} weniger als am Anfang.","aui.flow.same":"Am Ende so viel wie am Anfang.","aui.color.label":"Farbe","aui.color.hue":"Farbton","aui.color.light":"Helligkeit","aui.color.names":"Rot,Orange,Gelb,Limette,Gr\xFCn,Mint,Cyan,Himmelblau,Blau,Violett,Magenta,Rosa","aui.choose":"Ausw\xE4hlen\u2026","aui.breadcrumb":"Pfad","aui.showMoreCrumbs":{one:"{count} weitere Ebene anzeigen",other:"{count} weitere Ebenen anzeigen"},"aui.moreCrumbs":"Weitere Ebenen","aui.notifications":"Mitteilungen","aui.dismiss":"Schlie\xDFen: {title}","aui.increase":"Erh\xF6hen","aui.decrease":"Verringern","aui.otp.error":"Dieser Code hat nicht funktioniert. Versuch es noch einmal.","aui.otp.errorShort":"Dieser Code hat nicht funktioniert","aui.otp.verified":"Best\xE4tigt","aui.otp.label":"Best\xE4tigungscode","aui.otp.verifying":"Code wird gepr\xFCft","aui.otp.canResend":"Du kannst den Code jetzt erneut senden","aui.otp.newCode":"Ein neuer Code ist unterwegs","aui.otp.digits":{one:"{count} Ziffer",other:"{count} Ziffern"},"aui.otp.characters":{one:"{count} Zeichen",other:"{count} Zeichen"},"aui.otp.didntGet":"Keinen Code erhalten?","aui.otp.resendIn":"Erneut senden in","aui.otp.resend":"Code erneut senden","aui.keypad.label":"Ziffernblock","aui.keypad.delete":"L\xF6schen","aui.keypad.typed":"{count} von {total} Ziffern","aui.gettingStarted":"Erste Schritte","aui.progressDone":"{count} von {total} erledigt","aui.price.plans":"Tarife","aui.price.period":"Abrechnung","aui.price.month":"Monatlich","aui.price.year":"J\xE4hrlich","aui.price.perMonth":"/Monat","aui.price.perMonthLong":"pro Monat","aui.price.save":"{percent} sparen","aui.price.saves":"{amount} gespart","aui.price.billedMonth":"Monatliche Abrechnung","aui.price.billedYear":"J\xE4hrliche Abrechnung","aui.price.seats":"Personen","aui.price.seatsCount":{one:"{count} Person",other:"{count} Personen"},"aui.price.choose":"{plan} w\xE4hlen","aui.price.go":"Tarif {plan} ansehen","aui.price.welcome":"Willkommen im Tarif {plan}","aui.price.back":"Tarife ansehen","aui.arc.off":"Aus","aui.cal.label":"Kalender","aui.cal.view":"Ansicht","aui.cal.week":"Woche","aui.cal.month":"Monat","aui.cal.prevWeek":"Vorherige Woche","aui.cal.nextWeek":"N\xE4chste Woche","aui.cal.prevMonth":"Vorheriger Monat","aui.cal.nextMonth":"N\xE4chster Monat","aui.cal.add":"An diesem Tag hinzuf\xFCgen","aui.cal.empty":"Nichts geplant","aui.cal.events":{one:"{count} Termin",other:"{count} Termine"},"aui.cal.more":{one:"{count} weiterer",other:"{count} weitere"},"aui.file.title":"Dateien hochladen","aui.file.help":"Hierher ziehen oder auf dem Ger\xE4t ausw\xE4hlen","aui.file.count":{one:"{count} Datei \xB7 jederzeit weitere hinzuf\xFCgen",other:"{count} Dateien \xB7 jederzeit weitere hinzuf\xFCgen"},"aui.file.drop":"Dateien hier ablegen","aui.file.orPick":"oder auf dem Ger\xE4t ausw\xE4hlen","aui.file.pick":"Dateien ausw\xE4hlen","aui.file.release":"Zum Hochladen loslassen","aui.file.upTo":"bis {size}","aui.file.images":"Bilder","aui.file.videos":"Videos","aui.file.audio":"Audio","aui.file.badType":"{name} passt hier nicht. Erlaubt: {types}.","aui.file.tooBig":"{name} ist zu gro\xDF. Die Grenze liegt bei {size}.","aui.file.onlyOne":"Hier passt nur eine Datei. W\xE4hle eine nach der anderen.","aui.file.rejected":{one:"{count} Datei wurde ausgelassen. Pr\xFCfe Typ und Gr\xF6\xDFe.",other:"{count} Dateien wurden ausgelassen. Pr\xFCfe Typ und Gr\xF6\xDFe."},"aui.file.waiting":"Wartet","aui.file.uploading":"Wird hochgeladen","aui.file.sent":"{sent} von {total}","aui.file.left":"noch {time}","aui.file.done":"Hochgeladen","aui.file.failed":"Nicht hochgeladen","aui.file.open":"Ansehen: {name}","aui.file.cancel":"Abbrechen: {name}","aui.file.remove":"Entfernen: {name}","aui.file.retry":"Erneut versuchen: {name}","aui.file.finish":"Fertig","aui.file.allDone":"Alles hochgeladen","aui.step":"Schritt {step} von {total}","aui.perm.label":"Berechtigungen","aui.perm.allowed":"Erlaubt","aui.perm.notAllowed":"Nicht erlaubt","aui.perm.waiting":"Warten\u2026","aui.perm.skip":"\xDCberspringen","aui.perm.next":"Weiter","aui.perm.finish":"Fertigstellen","aui.perm.done":"Abgeschlossen","aui.perm.allSet":"Alles bereit","aui.tag.add":"Hinzuf\xFCgen\u2026","aui.tag.addMore":"Weitere hinzuf\xFCgen\u2026","aui.tag.upTo":"H\xF6chstens {max} auf einmal.","aui.tag.added":"Hinzugef\xFCgt: {tag}","aui.tag.addedMany":"{count} hinzugef\xFCgt","aui.tag.removed":"Entfernt: {tag}","aui.tag.remove":"Entfernen: {tag}","aui.lessRoom":"Weniger Platz","aui.moreRoom":"Mehr Platz","aui.empty":"Leer","aui.avatar.more":"{count} weitere","aui.avatar.online":"online","aui.avatar.away":"abwesend","aui.avatar.busy":"besch\xE4ftigt"},it:{"aui.optional":"Facoltativo","aui.clear":"Cancella","aui.showPassword":"Mostra password","aui.hidePassword":"Nascondi password","aui.copy":"Copia","aui.copied":"Copiato","aui.copyCode":"Copia codice","aui.code":"Codice","aui.codeRegion":"{label}, codice","aui.close":"Chiudi","aui.confirm":"Conferma","aui.cancel":"Annulla","aui.nothingHere":"Qui non c'\xE8 ancora niente","aui.loading":"Caricamento","aui.noValue":"nessun valore","aui.trend.empty":"Non ci sono ancora valori","aui.trend.current":"Attuale","aui.trend.previous":"Precedente","aui.change.up":"in aumento di {amount}","aui.change.down":"in calo di {amount}","aui.change.same":"invariato","aui.goal.of":"{percent} dell'obiettivo","aui.goal.name":"Obiettivo","aui.goal.left":{one:"Manca {amount}",other:"Mancano {amount}"},"aui.goal.met":"Obiettivo raggiunto","aui.goal.over":"{amount} oltre l'obiettivo","aui.funnel.loss":"Perdita maggiore:","aui.funnel.step":"da {from} a {to}","aui.funnel.pass":"Il {percent} passa alla fase successiva","aui.ask.label":"Fai una richiesta","aui.ask.placeholder":"Che cosa vuoi vedere?","aui.ask.send":"Invia richiesta","aui.ask.thinking":"Richiesta in corso","aui.ask.review":"Che cosa cambia","aui.ask.becomes":"diventa","aui.ask.apply":"Applica","aui.ask.discard":"Scarta","aui.ask.undo":"Annulla","aui.ask.done":"Fatto","aui.ask.nothing":"Non serve cambiare niente.","aui.ask.failed":"Non ha funzionato. Riprova.","aui.dictate":"Detta","aui.dictate.stop":"Interrompi la dettatura","aui.voice.idle":"Pronto","aui.voice.listening":"In ascolto","aui.voice.thinking":"In elaborazione","aui.voice.speaking":"Risposta","aui.voice.start":"Parla con l'assistente","aui.voice.stop":"Interrompi l'ascolto","aui.voice.hush":"Interrompi la risposta","aui.voice.hint":"Tocca e di' che cosa ti serve","aui.chat.label":"Conversazione","aui.chat.message":"Messaggio","aui.chat.placeholder":"Scrivi un messaggio","aui.chat.send":"Invia messaggio","aui.chat.waiting":"Sta scrivendo","aui.chat.mine":"Tu:","aui.chat.theirs":"Risposta:","aui.chat.failed":"Il messaggio non \xE8 stato inviato. Riprova.","aui.day.in":"{name} tra {time}","aui.day.changed":"Nuovo orario per {name}: {was} {time}","aui.day.done":"Nient'altro per oggi","aui.day.past":"gi\xE0 passato","aui.action.retry":"Riprova","aui.more.show":"Mostra altro","aui.more.count":"{count} di {total}","aui.more.failed":"Impossibile caricare il resto.","aui.more.added":{one:"{count} nuova riga",other:"{count} nuove righe"},"aui.more.end":"Fine dell'elenco","aui.hold.busy":"Un momento","aui.hold.hint":"Scorri fino alla fine","aui.hold.again":"Tocca di nuovo per confermare","aui.hold.retry":"Scorri per riprovare","aui.amount.label":"Importo","aui.amount.left":"Restano {amount}","aui.amount.short":"Mancano {amount}","aui.amount.balance":"Saldo {amount}","aui.amount.add":"Aggiungi {amount}","aui.amount.all":"Tutto","aui.amount.allLabel":"Usa tutto il saldo","aui.amount.over":"Il tuo saldo \xE8 {amount}. Riduci l'importo.","aui.person.label":"A chi","aui.person.other":"Altra","aui.person.otherLabel":"Un'altra persona","aui.receipt.label":"Ricevuta","aui.receipt.done":"Inviato","aui.receipt.pending":"In verifica","aui.receipt.failed":"Non inviato","aui.receipt.copy":"Copia ricevuta","aui.receipt.copyFailed":"Impossibile copiare","aui.period.choose":"Scegli il mese","aui.period.prevYear":"Anno precedente","aui.period.nextYear":"Anno successivo","aui.period.months":"Mesi del {year}","aui.dock.create":"Crea","aui.row.actions":"Azioni: {name}","aui.call.ringing":"In arrivo","aui.call.talking":"In chiamata","aui.call.ended":"Chiamata terminata","aui.call.declined":"Chiamata rifiutata","aui.call.answer":"Rispondi","aui.call.decline":"Rifiuta","aui.call.hangUp":"Riaggancia","aui.call.mic":"Microfono","aui.call.muted":"Muto","aui.call.mute":"Disattiva il microfono","aui.call.speaker":"Vivavoce","aui.timed.left":{one:"Manca {count} secondo",other:"Mancano {count} secondi"},"aui.timed.expired":"Il tempo \xE8 scaduto","aui.range.start":"Inizio","aui.range.end":"Fine","aui.range.hour":"{hour}","aui.order.place":"{n}\xBA","aui.order.at":"{name}: {place} di {total}","aui.order.move":"Sposta {name}, posizione {place}. Usa le frecce","aui.scan.hint":"Inquadra il codice","aui.scan.found":"Codice letto","aui.scan.type":"Digita il codice","aui.scan.blocked":"La fotocamera \xE8 disattivata per questa app","aui.scan.blockedText":"Attiva la fotocamera nelle impostazioni del dispositivo.","aui.scan.blockedType":"Attiva la fotocamera nelle impostazioni del dispositivo o digita il codice.","aui.scan.settings":"Apri impostazioni","aui.post.pinned":"Fissato","aui.post.like":{one:"Mi piace, {count} persona",other:"Mi piace, {count} persone"},"aui.post.comments":{one:"{count} commento",other:"{count} commenti"},"aui.post.copyLink":"Copia link","aui.post.linkCopied":"Link copiato","aui.post.linkFailed":"Non copiato","aui.post.noComments":"Ancora nessun commento.","aui.post.commentOn":"Commenta {title}","aui.post.write":"Scrivi un commento","aui.post.writeReply":"Scrivi la risposta","aui.post.send":"Invia commento","aui.post.sendReply":"Invia risposta","aui.post.failed":"Il commento non \xE8 stato inviato. Riprova.","aui.post.reply":"Rispondi","aui.post.replyTo":"Rispondi a {name}","aui.post.replyingTo":"Risposta a {name}","aui.post.inReplyTo":"In risposta a {name}","aui.post.cancelReply":"Annulla la risposta","aui.post.showReplies":{one:"Mostra {count} risposta",other:"Mostra {count} risposte"},"aui.post.hideReplies":{one:"Nascondi risposta",other:"Nascondi risposte"},"aui.post.delete":"Elimina il tuo commento","aui.post.deleted":"Commento eliminato","aui.post.photos":{one:"{count} foto",other:"{count} foto"},"aui.post.photo":"Foto {n} di {total}","aui.post.photoOpen":"Apri la foto {n} di {total}: {name}","aui.post.photoPrev":"Foto precedente","aui.post.photoNext":"Foto successiva","aui.wallet.cards":"Carte","aui.wallet.ending":"che termina con","aui.wallet.expires":"scade","aui.wallet.bill":"Estratto conto attuale","aui.wallet.used":"{percent} del limite","aui.wallet.free":"{amount} disponibili","aui.share.others":"Altro","aui.share.of":"{amount} di {total}","aui.flow.in":"Entrate","aui.flow.out":"Uscite","aui.flow.had":"Inizio","aui.flow.has":"Fine","aui.flow.left":"Avanzo: {name}","aui.flow.short":"Disavanzo: {name}","aui.flow.even":"In pari: {name}","aui.flow.leftPart":"{percent} delle entrate","aui.flow.shortPart":"{percent} di uscite in pi\xF9 delle entrate","aui.flow.balance":"Avanzo o disavanzo","aui.flow.periods":"Periodi","aui.flow.prev":"Periodo precedente","aui.flow.next":"Periodo successivo","aui.flow.more":"Finito con {amount} in pi\xF9 rispetto all\u2019inizio.","aui.flow.less":"Finito con {amount} in meno rispetto all\u2019inizio.","aui.flow.same":"Finito con lo stesso importo dell\u2019inizio.","aui.color.label":"Colore","aui.color.hue":"Tonalit\xE0","aui.color.light":"Luminosit\xE0","aui.color.names":"rosso,arancione,giallo,lime,verde,verde acqua,ciano,celeste,blu,viola,magenta,rosa","aui.choose":"Scegli\u2026","aui.breadcrumb":"Percorso","aui.showMoreCrumbs":{one:"Mostra {count} altro livello",other:"Mostra altri {count} livelli"},"aui.moreCrumbs":"Altri livelli","aui.notifications":"Notifiche","aui.dismiss":"Ignora: {title}","aui.increase":"Aumenta","aui.decrease":"Diminuisci","aui.otp.error":"Il codice non ha funzionato. Riprova.","aui.otp.errorShort":"Il codice non ha funzionato","aui.otp.verified":"Verificato","aui.otp.label":"Codice di verifica","aui.otp.verifying":"Verifica del codice in corso","aui.otp.canResend":"Ora puoi inviare di nuovo il codice","aui.otp.newCode":"Un nuovo codice \xE8 in arrivo","aui.otp.digits":{one:"{count} cifra",other:"{count} cifre"},"aui.otp.characters":{one:"{count} carattere",other:"{count} caratteri"},"aui.otp.didntGet":"Non hai ricevuto il codice?","aui.otp.resendIn":"Invia di nuovo tra","aui.otp.resend":"Invia di nuovo il codice","aui.keypad.label":"Tastierino numerico","aui.keypad.delete":"Cancella","aui.keypad.typed":"{count} cifre su {total}","aui.gettingStarted":"Primi passi","aui.progressDone":"{count} di {total} completati","aui.price.plans":"Piani","aui.price.period":"Fatturazione","aui.price.month":"Mensile","aui.price.year":"Annuale","aui.price.perMonth":"/mese","aui.price.perMonthLong":"al mese","aui.price.save":"Risparmia {percent}","aui.price.saves":"risparmi {amount}","aui.price.billedMonth":"Fatturazione mensile","aui.price.billedYear":"Fatturazione annuale","aui.price.seats":"Persone","aui.price.seatsCount":{one:"{count} persona",other:"{count} persone"},"aui.price.choose":"Scegli {plan}","aui.price.go":"Vedi il piano {plan}","aui.price.welcome":"Ti diamo il benvenuto nel piano {plan}","aui.price.back":"Vedi i piani","aui.arc.off":"Spento","aui.cal.label":"Calendario","aui.cal.view":"Vedi per","aui.cal.week":"Settimana","aui.cal.month":"Mese","aui.cal.prevWeek":"Settimana precedente","aui.cal.nextWeek":"Settimana successiva","aui.cal.prevMonth":"Mese precedente","aui.cal.nextMonth":"Mese successivo","aui.cal.add":"Aggiungi a questo giorno","aui.cal.empty":"Niente in programma","aui.cal.events":{one:"{count} evento",other:"{count} eventi"},"aui.cal.more":{one:"un altro",other:"altri {count}"},"aui.file.title":"Carica file","aui.file.help":"Trascina o scegli dal dispositivo","aui.file.count":{one:"{count} file \xB7 aggiungine altri quando vuoi",other:"{count} file \xB7 aggiungine altri quando vuoi"},"aui.file.drop":"Rilascia i file qui","aui.file.orPick":"o scegli dal dispositivo","aui.file.pick":"Scegli i file","aui.file.release":"Rilascia per caricare","aui.file.upTo":"fino a {size}","aui.file.images":"immagini","aui.file.videos":"video","aui.file.audio":"audio","aui.file.badType":"{name} non va bene qui. Invia {types}.","aui.file.tooBig":"{name} \xE8 troppo grande. Il limite \xE8 {size}.","aui.file.onlyOne":"Qui ci sta un solo file. Scegline uno alla volta.","aui.file.rejected":{one:"{count} file \xE8 rimasto fuori. Controlla tipo e dimensione.",other:"{count} file sono rimasti fuori. Controlla tipo e dimensione."},"aui.file.waiting":"In coda","aui.file.uploading":"Caricamento","aui.file.sent":"{sent} di {total}","aui.file.left":{one:"manca {time}",other:"mancano {time}"},"aui.file.done":"Caricato","aui.file.failed":"Non caricato","aui.file.open":"Vedi: {name}","aui.file.cancel":"Annulla: {name}","aui.file.remove":"Rimuovi: {name}","aui.file.retry":"Riprova: {name}","aui.file.finish":"Fine","aui.file.allDone":"Tutto caricato","aui.step":"Passaggio {step} di {total}","aui.perm.label":"Autorizzazioni","aui.perm.allowed":"Consentito","aui.perm.notAllowed":"Non consentito","aui.perm.waiting":"In attesa\u2026","aui.perm.skip":"Salta","aui.perm.next":"Continua","aui.perm.finish":"Fine","aui.perm.done":"Completato","aui.perm.allSet":"Tutto pronto","aui.tag.add":"Aggiungi\u2026","aui.tag.addMore":"Aggiungi altri\u2026","aui.tag.upTo":"Al massimo {max} alla volta.","aui.tag.added":"Aggiunto: {tag}","aui.tag.addedMany":"{count} aggiunti","aui.tag.removed":"Rimosso: {tag}","aui.tag.remove":"Rimuovi: {tag}","aui.lessRoom":"Meno spazio","aui.moreRoom":"Pi\xF9 spazio","aui.empty":"Vuoto","aui.avatar.more":"altri {count}","aui.avatar.online":"online","aui.avatar.away":"assente","aui.avatar.busy":"occupato"}},Rn={"pt-BR":{Space:"Espa\xE7o",Command:"Command",Control:"Control",Option:"Option",Return:"Return",Escape:"Escape",Delete:"Delete","Forward delete":"Delete para a frente","Up arrow":"Seta para cima","Down arrow":"Seta para baixo","Left arrow":"Seta para a esquerda","Right arrow":"Seta para a direita","Page up":"Page up","Page down":"Page down"},es:{Shift:"May\xFAs",Enter:"Intro",Space:"Espacio",Backspace:"Retroceso",Del:"Supr",Home:"Inicio",End:"Fin",PgUp:"Re P\xE1g",PgDn:"Av P\xE1g",Command:"Comando",Control:"Control",Option:"Opci\xF3n",Return:"Retorno",Escape:"Escape",Delete:"Suprimir","Forward delete":"Suprimir hacia delante","Up arrow":"Flecha arriba","Down arrow":"Flecha abajo","Left arrow":"Flecha izquierda","Right arrow":"Flecha derecha","Page up":"Retroceder p\xE1gina","Page down":"Avanzar p\xE1gina"},fr:{Shift:"Maj",Enter:"Entr\xE9e",Esc:"\xC9chap",Space:"Espace",Backspace:"Retour arri\xE8re",Del:"Suppr",Home:"D\xE9but",End:"Fin",PgUp:"Pg pr\xE9c",PgDn:"Pg suiv",Command:"Commande",Control:"Contr\xF4le",Option:"Option",Return:"Retour",Escape:"\xC9chappement",Delete:"Supprimer","Forward delete":"Supprimer vers l'avant","Up arrow":"Fl\xE8che vers le haut","Down arrow":"Fl\xE8che vers le bas","Left arrow":"Fl\xE8che vers la gauche","Right arrow":"Fl\xE8che vers la droite","Page up":"Page pr\xE9c\xE9dente","Page down":"Page suivante"},de:{Ctrl:"Strg",Shift:"Umschalt",Space:"Leertaste",Backspace:"R\xFCcktaste",Del:"Entf",Home:"Pos1",End:"Ende",PgUp:"Bild\u2191",PgDn:"Bild\u2193",Command:"Befehl",Control:"Steuerung",Option:"Wahl",Return:"Zeilenschalter",Escape:"Escape",Delete:"L\xF6schen","Forward delete":"Entfernen","Up arrow":"Pfeil nach oben","Down arrow":"Pfeil nach unten","Left arrow":"Pfeil nach links","Right arrow":"Pfeil nach rechts","Page up":"Bild auf","Page down":"Bild ab"},it:{Shift:"Maiusc",Enter:"Invio",Space:"Spazio",Del:"Canc",Home:"Inizio",End:"Fine",PgUp:"Pag\u2191",PgDn:"Pag\u2193",Command:"Comando",Control:"Controllo",Option:"Opzione",Return:"Invio",Escape:"Esc",Delete:"Elimina","Forward delete":"Canc","Up arrow":"Freccia su","Down arrow":"Freccia gi\xF9","Left arrow":"Freccia sinistra","Right arrow":"Freccia destra","Page up":"Pagina su","Page down":"Pagina gi\xF9"}},zd=new Set(["ar","he","fa","ur"]),zn="en",ci=null,Bo=new Set,Pn=typeof document>"u",ns=null,rs=()=>ns??(ns=(0,Oi.createContext)(null));function _i(e){if(!e)return null;let t=String(e).replace("_","-").toLowerCase(),a=Object.keys(Hi);return a.find(i=>i.toLowerCase()===t)??a.find(i=>i.toLowerCase().split("-")[0]===t.split("-")[0])??null}function Ke(){if(Pn){let a=null;try{a=(0,Oi.useContext)(rs())}catch{}return a??ci??zn}if(ci)return ci;let e=document.documentElement.lang,t=typeof navigator<"u"?navigator.language:"";return _i(e)??_i(t)??zn}function Dn(e){let t=_i(e);return!t||t===ci?Ke():(ci=t,Bo.forEach(a=>a()),ci)}function Bn(){return Object.keys(Hi)}function Fn(e,t,a){Hi[e]={...Hi[e]??{},...t},a&&(Rn[e]={...Rn[e]??{},...a}),Bo.forEach(i=>i())}function Ot(e=Ke()){return zd.has(String(e).toLowerCase().split("-")[0])}function _(e,t){let a=Ke(),i=Hi[a]?.[e]??Hi[zn][e];if(i==null)return e;if(typeof i=="object"){let o="other";try{o=new Intl.PluralRules(a).select(Number(t?.count))}catch{}i=i[o]??i.other??""}return t?i.replace(/\{(\w+)\}/g,(o,r)=>{let n=t[r];return n==null?o:r==="count"&&typeof n=="number"?ge(n):String(n)}):i}function Hn(e){return Rn[Ke()]?.[e]??e}function ge(e,t){try{return new Intl.NumberFormat(Ke(),t).format(e)}catch{return String(e)}}var Pd=e=>(Bo.add(e),()=>Bo.delete(e));function ie(){return(0,Oi.useSyncExternalStore)(Pd,Ke,Ke)}function On({locale:e,children:t,...a}){let i=_i(e);!Pn&&i&&i!==ci&&(ci=i);let o=ie(),r=Pn&&i?i:o,n=rs().Provider;return(0,In.jsx)(n,{value:r,children:(0,In.jsx)("div",{lang:r,dir:Ot(r)?"rtl":"ltr",style:{display:"contents"},...a,children:t},r)})}var ei=B(re(),1),st=B(U(),1);function wi({name:e,src:t,size:a=32,shape:i,status:o,kind:r="person",seed:n,color:s,working:c,className:l,style:u,...d}){let[p,m]=(0,ei.useState)(null),[f,g]=(0,ei.useState)(null),h=r==="agent",b=ls.includes(a)?a:32,x=i==="circle"||i==="square"?i:h?"square":"circle",C=(n??e??"").trim(),y=!!t&&p!==t,k=y&&f===t,A=e?.trim(),v=d["aria-label"]??(A?o&&ss[o]?`${A}, ${_("aui.avatar."+o)}`:A:void 0);return(0,st.jsxs)(st.Fragment,{children:[(0,st.jsx)("style",{href:"ui-avatar-clean",precedence:"default",children:ds}),(0,st.jsxs)("span",{className:["ui-avtc",l].filter(Boolean).join(" "),"data-size":b,"data-shape":x,"data-kind":h?"agent":"person","data-hue":h||!C?void 0:Dd(C),"data-ready":k?"":void 0,"data-working":h&&c?"":void 0,role:v?"img":void 0,"aria-label":v,"aria-hidden":v?void 0:!0,style:h&&s?{"--ui-avtc-mark":s,...u}:u,...d,children:[(0,st.jsxs)("span",{className:"ui-avtc__face",children:[h?(0,st.jsx)(Wd,{cells:$d(C||"agent")}):(0,st.jsx)(Od,{name:e??""}),y&&(0,st.jsx)("img",{className:"ui-avtc__img",src:t,alt:"",loading:"lazy",decoding:"async",draggable:!1,onLoad:()=>g(t),onError:()=>m(t),ref:N=>{N?.complete&&N.naturalWidth>0&&g(t)}})]}),o&&ss[o]&&(0,st.jsx)("span",{className:"ui-avtc__status","data-status":o,"aria-hidden":"true"})]})]})}function Id({max:e=4,size:t=32,total:a,className:i,children:o,...r}){let n=ei.Children.toArray(o).filter(ei.isValidElement),s=ls.includes(t)?t:32,c=Math.max(1,Math.floor(Number.isFinite(e)?e:4)),l=Math.max(n.length,Math.floor(Number.isFinite(a)?a:0)),u=n.slice(0,c),d=l-u.length,p=u[u.length-1]?.props.shape??(u[u.length-1]?.props.kind==="agent"?"square":"circle");return(0,st.jsxs)(st.Fragment,{children:[(0,st.jsx)("style",{href:"ui-avatar-clean",precedence:"default",children:ds}),(0,st.jsxs)("div",{role:"group",className:["ui-avtc__group",i].filter(Boolean).join(" "),"data-size":s,...r,children:[u.map(m=>m.type===wi||typeof m.type=="object"?(0,ei.cloneElement)(m,{size:s}):m),d>0&&(0,st.jsx)("span",{className:"ui-avtc__more","data-shape":p,role:"img","aria-label":_("aui.avatar.more",{count:d}),children:d>99?"99+":`+${d}`})]})]})}var ls=[20,24,32,40],ss={online:"online",away:"away",busy:"busy"},Dd=e=>{let t=7;for(let a of e)t=t*31+a.codePointAt(0)>>>0;return String(t%8)},Fo,cs=e=>{if(Fo===void 0){let t=Intl.Segmenter;Fo=t?new t(void 0,{granularity:"grapheme"}):null}return Fo?Array.from(Fo.segment(e),t=>t.segment):Array.from(e)},us=/[\p{L}\p{N}]/u,Bd=/\p{Extended_Pictographic}|\p{Regional_Indicator}/u,Fd=/^(jr|sr|ii|iii|iv|vi|phd|md|esq)\.?$/i;function Hd(e){let t=e.trim().split(/\s+/).filter(Boolean);if(!t.length)return"";let a=cs(t[0])[0];if(a&&Bd.test(a)&&!us.test(a))return a;let i=t.filter((r,n,s)=>!(n>0&&n===s.length-1&&Fd.test(r))).map(r=>cs(r).find(n=>us.test(n))).filter(r=>!!r);return i.length?(i.length>1?i[0]+i[i.length-1]:i[0]).toLocaleUpperCase():a??""}function Od({name:e}){let t=Hd(e);return(0,st.jsx)("span",{className:"ui-avtc__initials",dir:"auto","aria-hidden":"true",children:t||(0,st.jsxs)("svg",{className:"ui-avtc__anon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round",children:[(0,st.jsx)("path",{d:"M20 21C19.713 17.269 16.729 14.315 12.995 14.066L12 14C11.645 14.01 11.313 14.023 11.001 14.038C7.3 14.219 4.284 17.306 4 21"}),(0,st.jsx)("circle",{cx:"12",cy:"7",r:"4"})]})})}var qd=[0,120,240,120,240,360,240,360,480],$d=e=>{let t=0;for(let a of e)t=t*31+a.charCodeAt(0)>>>0;for(let a=0;a<64;a++){let i=t>>a%26&63,o=[0,1,2].flatMap(r=>{let n=i>>r*2&1,s=i>>r*2+1&1;return[n,s,n]});if(o.filter(Boolean).length>=5)return o;t=t*1103515245+12345>>>0}return[1,0,1,0,1,0,1,0,1]};function Wd({cells:e}){return(0,st.jsx)("span",{className:"ui-avtc__mark","aria-hidden":"true",children:e.map((t,a)=>(0,st.jsx)("i",{"data-on":t?"":void 0,style:{animationDelay:`${qd[a]}ms`}},a))})}var ds=`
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
`;var ps=B(re(),1),ta=B(U(),1);function Va({tone:e="neutral",size:t="sm",dot:a,live:i,icon:o,count:r,max:n=99,className:s,children:c,...l}){let u=Vd.includes(e)?e:"neutral",d=t==="md"?"md":"sm",p=typeof r=="number"&&Number.isFinite(r),m=p?null:i||a?"dot":o!=null&&o!==!1?"icon":null;return!p&&!m&&(c==null||c===!1||c==="")?null:(0,ta.jsxs)(ta.Fragment,{children:[(0,ta.jsx)("style",{href:"ui-badge-clean",precedence:"default",children:Yd}),(0,ta.jsxs)("span",{className:["ui-bdgc",s].filter(Boolean).join(" "),"data-tone":u,"data-size":d,"data-count":p?"":void 0,"data-lead":m??void 0,...l,children:[m==="dot"&&(0,ta.jsx)("span",{className:"ui-bdgc__dot","data-live":i?"":void 0,"aria-hidden":"true"}),m==="icon"&&(0,ta.jsx)("span",{className:"ui-bdgc__icon","aria-hidden":"true",children:(0,ta.jsx)(Kd,{icon:o})}),p?jd(r,n):(0,ta.jsx)("span",{className:"ui-bdgc__label",children:c})]})]})}var Vd=["neutral","info","success","warning","danger","purple"],jd=(e,t)=>{let a=Math.max(0,Math.floor(e)),i=Math.max(0,Math.floor(Number.isFinite(t)?t:99)),o=r=>new Intl.NumberFormat().format(r);return a>i?`${o(i)}+`:o(a)},Ud=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function Kd({icon:e}){return Ud(e)?(0,ta.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],o)=>(0,ps.createElement)(t,{...i,key:String(a??o),..."strokeWidth"in i?{strokeWidth:Gd}:null}))}):(0,ta.jsx)(ta.Fragment,{children:e})}var Gd=2,Yd=`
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
`;var Mt=B(re(),1),ye=B(U(),1);function Xd({items:e,separator:t="slash",maxItems:a=4,className:i,"aria-label":o=_("aui.breadcrumb"),ref:r,...n}){let s=(0,Mt.useRef)(null),c=e.length,l=c>Math.max(2,a)?c-Math.max(2,a):0,[u,d]=(0,Mt.useState)(0),[,p]=(0,Mt.useState)(0),m=e.map(y=>y.label).join("\0")+`|${a}`,[f,g]=(0,Mt.useState)(m);f!==m&&(g(m),d(0));let h=Math.min(Math.max(0,c-2),l+u),b=e.slice(1,1+h);if((0,Mt.useLayoutEffect)(()=>{let y=s.current;!y||h>=c-2||Qd(y)>y.clientWidth+1&&d(k=>k+1)}),(0,Mt.useEffect)(()=>{let y=s.current;if(!y||typeof ResizeObserver>"u")return;let k=y.clientWidth,A=new ResizeObserver(()=>{Math.abs(y.clientWidth-k)<1||(k=y.clientWidth,d(0),p(k))});return A.observe(y),()=>A.disconnect()},[c===0]),c===0)return null;let x=y=>(0,ye.jsx)("li",{className:"ui-bcrc__sep",role:"presentation","aria-hidden":"true",children:t==="slash"?"/":t==="chevron"?(0,ye.jsx)(ip,{}):t},y),C=[];return e.forEach((y,k)=>{if(k>0&&k<=h){k===1&&(C.push(x("s-more")),C.push((0,ye.jsx)("li",{className:"ui-bcrc__item",children:(0,ye.jsx)(ep,{items:b})},"more")));return}k>0&&C.push(x(`s-${k}`));let A=k===c-1;C.push((0,ye.jsx)("li",{className:"ui-bcrc__item","data-current":A||void 0,children:(0,ye.jsx)(Zd,{item:y,current:A})},`${k}-${y.label}`))}),(0,ye.jsxs)("nav",{...n,ref:r,"aria-label":o,className:["ui-bcrc",i].filter(Boolean).join(" "),"data-tight":h>=c-2&&c>2?"":void 0,children:[(0,ye.jsx)("style",{href:"ui-breadcrumb-clean",precedence:"default",children:rp}),(0,ye.jsx)("ol",{ref:s,className:"ui-bcrc__list",children:C})]})}function Zd({item:e,current:t}){let a=(0,ye.jsxs)(ye.Fragment,{children:[e.icon!=null&&(0,ye.jsx)("span",{className:"ui-bcrc__icon","aria-hidden":"true",children:(0,ye.jsx)(ms,{icon:e.icon})}),(0,ye.jsx)("span",{className:"ui-bcrc__label","data-label":"",dir:"auto",children:e.label})]});return t?(0,ye.jsx)("span",{className:"ui-bcrc__current","aria-current":"page",onPointerEnter:Ho(e.label),children:a}):e.href?(0,ye.jsx)("a",{className:"ui-bcrc__link",href:e.href,onClick:e.onClick,onPointerEnter:Ho(e.label),children:a}):e.onClick?(0,ye.jsx)("button",{type:"button",className:"ui-bcrc__link",onClick:e.onClick,onPointerEnter:Ho(e.label),children:a}):(0,ye.jsx)("span",{className:"ui-bcrc__link","data-static":"",onPointerEnter:Ho(e.label),children:a})}var Ho=e=>t=>{let a=t.currentTarget.querySelector("[data-label]");a&&(a.scrollWidth>a.clientWidth+1?t.currentTarget.title=e:t.currentTarget.removeAttribute("title"))};function Qd(e){let t=0;for(let a of Array.from(e.children)){let i=a.querySelector("[data-label]"),o=a.getBoundingClientRect().width;t+=i?o-i.getBoundingClientRect().width+Math.min(i.scrollWidth,Jd):o}return t}var Jd=200;function ep({items:e}){let t=(0,Mt.useId)(),[a,i]=(0,Mt.useState)(!1),o=(0,Mt.useRef)(null),r=(0,Mt.useRef)(null),n=()=>Array.from(r.current?.querySelectorAll("[role='menuitem']")??[]),s=u=>{i(!1),u&&o.current?.focus({preventScroll:!0})};(0,Mt.useLayoutEffect)(()=>{let u=r.current,d=o.current;if(!a||!u||!d)return;"showPopover"in u&&!u.matches(":popover-open")&&u.showPopover();let p=()=>tp(u,d.getBoundingClientRect());return p(),n()[0]?.focus({preventScroll:!0}),window.addEventListener("resize",p),window.addEventListener("scroll",p,!0),()=>{window.removeEventListener("resize",p),window.removeEventListener("scroll",p,!0),"hidePopover"in u&&u.isConnected&&u.matches(":popover-open")&&u.hidePopover()}},[a]),(0,Mt.useEffect)(()=>{if(!a)return;let u=d=>{let p=d.target;!r.current?.contains(p)&&!o.current?.contains(p)&&i(!1)};return document.addEventListener("pointerdown",u,!0),()=>document.removeEventListener("pointerdown",u,!0)},[a]);let c=u=>{let d=n(),p=d.indexOf(document.activeElement),m=f=>d[(f+d.length)%d.length]?.focus();if(u.key==="ArrowDown")m(p+1);else if(u.key==="ArrowUp")m(p-1);else if(u.key==="Home")m(0);else if(u.key==="End")m(d.length-1);else if(u.key==="Escape")s(!0);else return u.key==="Tab"?i(!1):void 0;u.preventDefault(),u.stopPropagation()},l=u=>d=>{u.onClick?.(d),s(!u.href)};return(0,ye.jsxs)(ye.Fragment,{children:[(0,ye.jsx)("button",{ref:o,type:"button",className:"ui-bcrc__more","aria-label":_("aui.showMoreCrumbs",{count:e.length}),"aria-haspopup":"menu","aria-expanded":a,"aria-controls":a?`${t}-menu`:void 0,title:e.map(u=>u.label).join(" / "),onClick:()=>i(u=>!u),onKeyDown:u=>{u.key==="ArrowDown"&&!a&&(u.preventDefault(),i(!0))},children:(0,ye.jsx)(op,{})}),a&&(0,ye.jsx)("div",{ref:r,id:`${t}-menu`,className:"ui-bcrc__menu",role:"menu","aria-label":_("aui.moreCrumbs"),popover:"manual",onKeyDown:c,children:e.map((u,d)=>{let p=(0,ye.jsxs)(ye.Fragment,{children:[(0,ye.jsx)("span",{className:"ui-bcrc__menu-icon","aria-hidden":"true",children:u.icon!=null?(0,ye.jsx)(ms,{icon:u.icon}):(0,ye.jsx)(np,{})}),(0,ye.jsx)("span",{className:"ui-bcrc__menu-label",dir:"auto",children:u.label})]}),m={"--depth":Math.min(d,3)};return u.href?(0,ye.jsx)("a",{role:"menuitem",tabIndex:-1,className:"ui-bcrc__menu-item",style:m,href:u.href,title:u.label,onClick:l(u),children:p},d):(0,ye.jsx)("button",{type:"button",role:"menuitem",tabIndex:-1,className:"ui-bcrc__menu-item",style:m,title:u.label,"aria-disabled":u.onClick?void 0:!0,onClick:u.onClick?l(u):void 0,children:p},d)})})]})}function tp(e,t){let o=document.documentElement.clientWidth||window.innerWidth,r=window.innerHeight;e.style.maxHeight="";let n=e.offsetWidth,s=e.offsetHeight,c=r-t.bottom-6-8,l=t.top-6-8,u=c>=s||c>=l,d=Math.max(120,Math.min(s,u?c:l)),m=getComputedStyle(e).direction==="rtl"?t.right-n:t.left-4;m=Math.min(Math.max(8,m),o-8-n),e.style.top=`${Math.round(u?t.bottom+6:t.top-6-d)}px`,e.style.left=`${Math.round(m)}px`,s>d&&(e.style.maxHeight=`${d}px`),e.dataset.side=u?"bottom":"top"}var ap=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function ms({icon:e}){return ap(e)?(0,ye.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],o)=>(0,Mt.createElement)(t,{...i,key:String(a??o)}))}):(0,ye.jsx)(ye.Fragment,{children:e})}function ip(){return(0,ye.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:(0,ye.jsx)("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function op(){return(0,ye.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","aria-hidden":"true",children:(0,ye.jsx)("path",{d:"M6 12.5V12m12 .5V12m-6 .5V12m-5 .5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Zm12 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0Zm-6 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"})})}function np(){return(0,ye.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:[(0,ye.jsx)("path",{d:"M19 15h-7c-3.77 0-5.66 0-6.83-1.17C4 12.66 4 10.77 4 7V4"}),(0,ye.jsx)("path",{d:"M15 20s5-3.68 5-5-5-5-5-5"})]})}var rp=`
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
`;var ba=B(re(),1),aa=B(U(),1);function Pe({variant:e="primary",size:t="md",loading:a=!1,icon:i,iconRight:o,children:r,className:n,disabled:s,onClick:c,onPointerEnter:l,type:u="button",ref:d,...p}){let m=typeof r=="string"?r:void 0,f=r!=null&&r!==!1&&r!=="",g=!f&&!!(i||o),h=sp.includes(e)?e:"primary",b=cp.includes(t)?t:"md",x=(0,ba.useRef)(null),C=(0,ba.useRef)(0),[y,k]=(0,ba.useState)(!1);(0,ba.useEffect)(()=>k(!0),[]);let A=m??"label",v=a&&i?"spinner":hs(i),N=hs(o),M=`${A}|${v}|${N}`,S=(0,ba.useRef)(M);return(0,ba.useLayoutEffect)(()=>{let L=x.current;if(!L)return;let E=L.getBoundingClientRect().width,w=C.current,R=S.current!==M;C.current=E,S.current=M,!(!R||!w||Math.abs(w-E)<.5)&&(window.matchMedia("(prefers-reduced-motion: reduce)").matches||L.animate([{width:`${w}px`,whiteSpace:"nowrap"},{width:`${E}px`,whiteSpace:"nowrap"}],{duration:480,easing:"cubic-bezier(0.25, 1, 0.5, 1)"}))}),(0,aa.jsxs)(aa.Fragment,{children:[(0,aa.jsx)("style",{href:"ui-button-clean",precedence:"default",children:dp}),(0,aa.jsxs)("button",{type:u,className:["ui-buttonc",n].filter(Boolean).join(" "),"data-variant":h,"data-size":b,"data-loading":a||void 0,"data-icon-only":g||void 0,"data-icon-left":!g&&!!i||void 0,"data-icon-right":!g&&!!o||void 0,"data-ready":y||void 0,ref:L=>{x.current=L,typeof d=="function"?d(L):d&&(d.current=L)},disabled:s,"aria-busy":a||void 0,"aria-disabled":a||void 0,onClick:L=>{if(a){L.preventDefault();return}c?.(L)},onPointerEnter:L=>{let E=L.currentTarget.querySelector(".ui-buttonc__label");E&&m&&!p.title&&(E.title=E.scrollWidth>E.clientWidth+1?m:""),l?.(L)},...p,children:[i&&(0,aa.jsx)("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:fs,children:a?(0,aa.jsx)(up,{}):i},`icon-${v}`),f&&(0,aa.jsx)("span",{className:"ui-buttonc__label","data-text":m,dir:"auto",children:r},`label-${A}`),o&&(0,aa.jsx)("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:fs,children:o},`icon-right-${N}`)]})]})}var sp=["primary","secondary","ghost","destructive"],cp=["sm","md","lg"],fs=e=>{e.target instanceof HTMLImageElement&&(e.target.style.visibility="hidden")},up=()=>(0,aa.jsxs)("svg",{className:"ui-buttonc__spinner",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",children:[(0,aa.jsx)("circle",{cx:"12",cy:"12",r:"8.5",opacity:.2}),(0,aa.jsx)("path",{d:"M12 3.5a8.5 8.5 0 0 1 8.5 8.5"})]}),qn=new WeakMap,lp=1;function hs(e){if(!(0,ba.isValidElement)(e)||typeof e.type=="string")return 0;let t=e.type;return qn.has(t)||qn.set(t,lp++),qn.get(t)}var dp=`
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
`;var Vt=B(U(),1);function pp({as:e="div",interactive:t,selected:a,className:i,children:o,...r}){let n=["div","section","article","li"].includes(e)?e:"div";return(0,Vt.jsxs)(Vt.Fragment,{children:[(0,Vt.jsx)("style",{href:"ui-card-clean",precedence:"default",children:gp}),(0,Vt.jsx)(n,{className:["ui-crdc",i].filter(Boolean).join(" "),"data-interactive":t?"":void 0,"data-selected":a?"":void 0,...r,children:o})]})}function mp({title:e,description:t,icon:a,action:i,titleAs:o="h3",className:r,children:n,...s}){let c=["h2","h3","h4","p"].includes(o)?o:"h3",l=u=>u!=null&&u!==!1&&u!=="";return(0,Vt.jsxs)("div",{className:["ui-crdc__head",r].filter(Boolean).join(" "),...s,children:[l(a)&&(0,Vt.jsx)("span",{className:"ui-crdc__icon",children:a}),(0,Vt.jsxs)("div",{className:"ui-crdc__titles",children:[l(e)&&(0,Vt.jsx)(c,{className:"ui-crdc__title",children:e}),l(t)&&(0,Vt.jsx)("p",{className:"ui-crdc__desc",children:t}),n]}),l(i)&&(0,Vt.jsx)("div",{className:"ui-crdc__action",children:i})]})}function fp({className:e,...t}){return(0,Vt.jsx)("div",{className:["ui-crdc__body",e].filter(Boolean).join(" "),...t})}function hp({className:e,...t}){return(0,Vt.jsx)("div",{className:["ui-crdc__foot",e].filter(Boolean).join(" "),...t})}var gp=`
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
`;var qi=B(re(),1),jt=B(U(),1);function gs({label:e,description:t,indeterminate:a=!1,error:i,variant:o="plain",className:r,id:n,disabled:s,ref:c,"aria-describedby":l,...u}){let d=(0,qi.useId)(),p=n??`${d}-input`,m=`${d}-desc`,f=`${d}-error`,g=(0,qi.useRef)(null),h=i!=null&&typeof i!="boolean"&&i!=="";return(0,qi.useEffect)(()=>{g.current&&(g.current.indeterminate=a)},[a]),(0,jt.jsxs)("div",{className:["ui-chkc",r].filter(Boolean).join(" "),"data-variant":o==="card"?"card":"plain","data-invalid":i?!0:void 0,"data-disabled":s||void 0,children:[(0,jt.jsx)("style",{href:"ui-checkbox-clean",precedence:"default",children:bp}),(0,jt.jsxs)("label",{className:"ui-chkc__row",htmlFor:p,children:[(0,jt.jsxs)("span",{className:"ui-chkc__control",children:[(0,jt.jsx)("input",{...u,ref:b=>{g.current=b,b&&(b.indeterminate=a),typeof c=="function"?c(b):c&&(c.current=b)},id:p,type:"checkbox",className:"ui-chkc__input",disabled:s,"aria-invalid":i?!0:void 0,"aria-describedby":[l,t?m:null,h?f:null].filter(Boolean).join(" ")||void 0,"data-indeterminate":a||void 0}),(0,jt.jsx)("span",{className:"ui-chkc__box","aria-hidden":"true",children:(0,jt.jsxs)("svg",{className:"ui-chkc__mark",viewBox:"0 0 16 16",width:"16",height:"16",children:[(0,jt.jsx)("path",{className:"ui-chkc__tick",d:"M4 8.5 6.75 11.25 12 5",pathLength:1}),(0,jt.jsx)("path",{className:"ui-chkc__dash",d:"M4.5 8h7",pathLength:1})]})})]}),(e!=null||t!=null)&&(0,jt.jsxs)("span",{className:"ui-chkc__text",children:[e!=null&&(0,jt.jsx)("span",{className:"ui-chkc__label",children:e}),t!=null&&(0,jt.jsx)("span",{className:"ui-chkc__desc",id:m,children:t})]})]}),h&&(0,jt.jsx)("p",{className:"ui-chkc__error",id:f,"aria-live":"polite",children:i})]})}var bp=`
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
`;var va=B(re(),1),gt=B(U(),1);function vp({code:e,language:t,filename:a,showLineNumbers:i=!1,highlightLines:o,wrap:r=!1,maxHeight:n,copyable:s=!0,onCopy:c,className:l,style:u}){let d=typeof e=="string"?e:e==null?"":String(e),p=d.replace(/\r\n?/g,`
`).replace(/\n$/,""),m=_p(t),f=(0,va.useMemo)(()=>Cp(Mp(p,m)),[p,m]),g=(0,va.useMemo)(()=>new Set(Array.isArray(o)?o:[]),[o]),h=a||wp(t),b=(0,va.useRef)(null),[x,C]=(0,va.useState)(!1),[y,k]=(0,va.useState)(!1);(0,va.useLayoutEffect)(()=>{let M=b.current;if(!M)return;let S=()=>C(M.scrollWidth>M.clientWidth+1||M.scrollHeight>M.clientHeight+1);S();let L=new ResizeObserver(S);return L.observe(M),M.firstElementChild&&L.observe(M.firstElementChild),()=>L.disconnect()},[p,r,n,i]),(0,va.useEffect)(()=>{if(!y)return;let M=window.setTimeout(()=>k(!1),1400);return()=>window.clearTimeout(M)},[y]);let A=()=>Ep(d).then(M=>{M&&(k(!0),c?.(d))}),v=!!h||s,N=String(f.length).length;return(0,gt.jsxs)("figure",{className:["ui-codec",l].filter(Boolean).join(" "),"data-wrap":r||void 0,"data-numbers":i||void 0,style:{...u,"--ui-codec-digits":N},children:[(0,gt.jsx)("style",{href:"ui-code-block-clean",precedence:"default",children:Ap}),v&&(0,gt.jsxs)("figcaption",{className:"ui-codec__head",children:[(0,gt.jsx)("span",{className:"ui-codec__label",dir:"auto",title:h||void 0,children:h}),s&&(0,gt.jsxs)("button",{type:"button",className:"ui-codec__copy","data-copied":y||void 0,"aria-label":y?_("aui.copied"):_("aui.copyCode"),title:y?_("aui.copied"):_("aui.copyCode"),onClick:A,children:[(0,gt.jsxs)("svg",{className:"ui-codec__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[(0,gt.jsx)("rect",{x:"5.5",y:"5.5",width:"8.5",height:"8.5",rx:"2"}),(0,gt.jsx)("path",{d:"M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25"})]}),(0,gt.jsx)("svg",{className:"ui-codec__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:(0,gt.jsx)("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9"})})]})]}),s&&(0,gt.jsx)("span",{className:"ui-codec__sr",role:"status",children:y?_("aui.copied"):""}),(0,gt.jsx)("div",{ref:b,className:"ui-codec__scroll",style:n!=null?{maxHeight:n}:void 0,tabIndex:x?0:void 0,role:x?"region":void 0,"aria-label":x?_("aui.codeRegion",{label:h||_("aui.code")}):void 0,children:(0,gt.jsx)("pre",{className:"ui-codec__pre",dir:"ltr",children:(0,gt.jsx)("code",{className:"ui-codec__code",children:f.map((M,S)=>(0,gt.jsxs)("span",{className:"ui-codec__line","data-marked":g.has(S+1)||void 0,children:[i&&(0,gt.jsx)("span",{className:"ui-codec__ln","aria-hidden":"true",children:S+1}),(0,gt.jsx)("span",{className:"ui-codec__text",children:M.map(([L,E],w)=>L?(0,gt.jsx)("span",{className:`ui-codec__t-${L}`,children:E},w):E)})]},S))})})})]})}var xp={ts:"js",tsx:"js",typescript:"js",js:"js",jsx:"js",javascript:"js",mjs:"js",cjs:"js",json:"json",jsonc:"json",bash:"bash",sh:"bash",shell:"bash",zsh:"bash",console:"bash",python:"python",py:"python"},yp={ts:"TypeScript",typescript:"TypeScript",tsx:"TSX",js:"JavaScript",javascript:"JavaScript",jsx:"JSX",mjs:"JavaScript",cjs:"JavaScript",json:"JSON",jsonc:"JSON",bash:"Bash",sh:"Shell",shell:"Shell",zsh:"Zsh",console:"Terminal",python:"Python",py:"Python"},_p=e=>e?xp[e.toLowerCase()]??null:null,wp=e=>e?yp[e.toLowerCase()]??e:"",$n="(?![\\s\\S])",bs=`\\/\\*[\\s\\S]*?(?:\\*\\/|${$n})`,kp={js:[["com",`\\/\\/[^\\n]*|${bs}`],["str","\"(?:[^\"\\\\\\n]|\\\\.)*\"?|'(?:[^'\\\\\\n]|\\\\.)*'?|`(?:[^`\\\\]|\\\\[\\s\\S])*`?"],["num","\\b0[xXbBoO][\\da-fA-F_]+n?\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?n?\\b"],["lit","\\b(?:true|false|null|undefined|NaN|Infinity)\\b"],["kw","\\b(?:abstract|as|async|await|break|case|catch|class|const|continue|debugger|declare|default|delete|do|else|enum|export|extends|finally|for|from|function|if|implements|import|in|instanceof|interface|keyof|let|new|of|private|protected|public|readonly|return|satisfies|static|super|switch|this|throw|try|type|typeof|var|void|while|with|yield)\\b"],["fn","(?<![\\w$])[A-Za-z_$][\\w$]*(?=\\s*\\()"]],json:[["com",`\\/\\/[^\\n]*|${bs}`],["key",'"(?:[^"\\\\\\n]|\\\\.)*"(?=\\s*:)'],["str",'"(?:[^"\\\\\\n]|\\\\.)*"?'],["num","-?\\b\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b"],["lit","\\b(?:true|false|null)\\b"]],bash:[["com","(?<![^\\s;|&(])#[^\\n]*"],["str",`"(?:[^"\\\\]|\\\\[\\s\\S])*"?|'[^']*'?`],["var","\\$\\{[^}\\n]*\\}?|\\$[A-Za-z_]\\w*|\\$[0-9@#?*$!-]"],["kw","\\b(?:if|then|else|elif|fi|for|in|do|done|while|until|case|esac|function|return|export|local|readonly|unset|exit)\\b"],["fn","(?<=^[ \\t]*|[|;&(][ \\t]*)[A-Za-z_.\\/~][\\w.\\/~+-]*(?![\\w=])"]],python:[["com","#[^\\n]*"],["str",`(?:\\b[rRbBuUfF]{1,2})?(?:"""[\\s\\S]*?(?:"""|${$n})|'''[\\s\\S]*?(?:'''|${$n})|"(?:[^"\\\\\\n]|\\\\.)*"?|'(?:[^'\\\\\\n]|\\\\.)*'?)`],["fn","@[A-Za-z_][\\w.]*"],["num","\\b0[xXoObB][\\da-fA-F_]+\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?j?\\b"],["lit","\\b(?:True|False|None|self|cls)\\b"],["kw","\\b(?:and|as|assert|async|await|break|case|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|match|nonlocal|not|or|pass|raise|return|try|while|with|yield)\\b"],["fn","\\b[A-Za-z_]\\w*(?=\\s*\\()"]]},vs=new Map;function Np(e){let t=vs.get(e);if(!t){let a=kp[e];t={re:new RegExp(a.map(([,i])=>`(${i})`).join("|"),"gm"),kinds:a.map(([i])=>i)},vs.set(e,t)}return t}function Mp(e,t){if(!t||!e)return[[null,e]];let{re:a,kinds:i}=Np(t);a.lastIndex=0;let o=[],r=0,n;for(;n=a.exec(e);){if(!n[0]){a.lastIndex++;continue}n.index>r&&o.push([null,e.slice(r,n.index)]);let s=n.findIndex((c,l)=>l>0&&c!==void 0);o.push([i[s-1]??null,n[0]]),r=n.index+n[0].length}return r<e.length&&o.push([null,e.slice(r)]),o}function Cp(e){let t=[[]];for(let[a,i]of e)i.split(`
`).forEach((o,r)=>{r&&t.push([]),o&&t[t.length-1].push([a,o])});return t}async function Ep(e){try{return await navigator.clipboard.writeText(e),!0}catch{let t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.cssText="position:fixed;opacity:0;pointer-events:none",document.body.appendChild(t),t.select();let a=!1;try{a=document.execCommand("copy")}catch{a=!1}return t.remove(),a}}var Ap=`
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
`;var je=B(re(),1),Ge=B(U(),1);function mo({open:e,defaultOpen:t,onOpenChange:a,trigger:i,title:o,description:r,size:n="md",width:s,initialFocus:c,contained:l,children:u,footer:d,closeOnBackdrop:p=!0,closeButton:m=!0,closeLabel:f=_("aui.close"),...g}){let[h,b,x]=_s(e,t,a);return(0,Ge.jsxs)(Ge.Fragment,{children:[ws(i,h,b,x),(0,Ge.jsx)(ys,{...g,open:h,onDismiss:()=>b(!1),title:o,description:r,size:n,width:s,initialFocus:c,contained:l,closeOnBackdrop:p,opener:x,close:m?{label:f,onClick:()=>b(!1)}:void 0,footer:d,children:u})]})}function Tp({open:e,defaultOpen:t,onOpenChange:a,trigger:i,title:o,description:r,size:n="sm",width:s,initialFocus:c,contained:l,children:u,confirmLabel:d=_("aui.confirm"),cancelLabel:p=_("aui.cancel"),onConfirm:m,onCancel:f,danger:g,...h}){let[b,x,C]=_s(e,t,a),[y,k]=(0,je.useState)(!1),A=(0,je.useRef)(null),v=()=>{y||(f?.(),x(!1))},N=async()=>{if(y)return;let M=m?.();if(!M||typeof M.then!="function")return x(!1);k(!0);try{await M,x(!1)}catch{}finally{k(!1)}};return(0,Ge.jsxs)(Ge.Fragment,{children:[ws(i,b,x,C),(0,Ge.jsx)(ys,{...h,alert:!0,open:b,onDismiss:v,title:o,description:r,size:n,width:s,initialFocus:c??A,contained:l,closeOnBackdrop:!1,busy:y,opener:C,footer:(0,Ge.jsxs)(Ge.Fragment,{children:[(0,Ge.jsx)("button",{ref:A,type:"button",className:"ui-dlgc__btn",disabled:y,onClick:v,children:p}),(0,Ge.jsxs)("button",{type:"button",className:"ui-dlgc__btn","data-tone":g?"danger":"primary","data-busy":y||void 0,"aria-disabled":y||void 0,onClick:N,children:[(0,Ge.jsx)("span",{className:"ui-dlgc__btn-label",children:d}),y&&(0,Ge.jsx)("span",{className:"ui-dlgc__spin","aria-hidden":"true"})]})]}),children:u})]})}var Vn=200;function ys({open:e,onDismiss:t,title:a,description:i,size:o="md",width:r,initialFocus:n,contained:s,closeOnBackdrop:c,opener:l,alert:u,busy:d,close:p,footer:m,children:f,className:g,style:h,...b}){let x=(0,je.useId)(),C=`${x}-title`,y=`${x}-desc`,k=(0,je.useRef)(null),A=(0,je.useRef)(null),v=(0,je.useRef)(t);v.current=t;let N=(0,je.useRef)(d);N.current=d;let M=(0,je.useRef)(e),[S,L]=(0,je.useState)(e),[E,w]=(0,je.useState)(!1),[R,q]=(0,je.useState)(e);e!==R&&(q(e),e?(L(!0),w(!1)):S&&w(!0)),(0,je.useEffect)(()=>{if(!E)return;let F=window.setTimeout(()=>{L(!1),w(!1)},xs()?0:Vn);return()=>window.clearTimeout(F)},[E]),(0,je.useLayoutEffect)(()=>{let F=k.current;if(!S||!F)return;let O=l.current??document.activeElement;l.current=null;let W=!s;F.open||(W?F.showModal():F.show()),W&&Rp(),(W||!M.current)&&(n?.current??F.querySelector("[data-autofocus]")??Wn(F.querySelector(".ui-dlgc__body"))??Wn(F.querySelector(".ui-dlgc__foot"))??Wn(F)??A.current)?.focus({preventScroll:!0}),M.current=!1;let K=j=>{j.preventDefault(),N.current||v.current()},H=()=>{if(!F.open){if(!N.current)return v.current();W?F.showModal():F.show()}},V=j=>{j.key==="Escape"&&(j.stopPropagation(),!W&&!j.defaultPrevented&&K(j)),j.key==="Tab"&&!W&&Lp(j,F)};return F.addEventListener("cancel",K),F.addEventListener("close",H),F.addEventListener("keydown",V),()=>{F.removeEventListener("cancel",K),F.removeEventListener("close",H),F.removeEventListener("keydown",V);let j=F.contains(document.activeElement);F.open&&F.close(),W&&zp();let P=document.activeElement;O?.isConnected&&(j||!P||P===document.body)&&O.focus({preventScroll:!0})}},[S]);let T=(0,je.useRef)(!1),z=F=>{let O=T.current&&F.target===F.currentTarget;if(T.current=!1,!(!O||E)){if(c&&!d)return v.current();xs()||A.current?.animate([{transform:"scale(1)"},{transform:"scale(1.012)"},{transform:"scale(1)"}],{duration:240,easing:"ease-out"})}};if(!S)return null;let I=r!=null?{"--ui-dlgc-w":typeof r=="number"?`${r}px`:r}:void 0;return(0,Ge.jsxs)("dialog",{...b,ref:k,className:["ui-dlgc",g].filter(Boolean).join(" "),style:h,role:u?"alertdialog":b.role,"aria-modal":s?!0:void 0,"aria-labelledby":C,"aria-describedby":Oo(i)?y:b["aria-describedby"],"aria-busy":d||void 0,"data-contained":s||void 0,"data-leaving":E||void 0,onPointerDown:F=>T.current=F.target===F.currentTarget,onClick:z,children:[(0,Ge.jsx)("style",{href:"ui-dialog-clean",precedence:"default",children:Pp}),(0,Ge.jsxs)("div",{ref:A,className:"ui-dlgc__panel","data-size":o,"data-alert":u||void 0,tabIndex:-1,style:I,children:[(0,Ge.jsxs)("div",{className:"ui-dlgc__head",children:[(0,Ge.jsxs)("div",{className:"ui-dlgc__heading",children:[(0,Ge.jsx)("h2",{className:"ui-dlgc__title",id:C,children:a}),Oo(i)&&(0,Ge.jsx)("p",{className:"ui-dlgc__desc",id:y,children:i})]}),p&&(0,Ge.jsx)("button",{type:"button",className:"ui-dlgc__close","aria-label":p.label,title:p.label,onClick:p.onClick,children:(0,Ge.jsx)("svg",{viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",focusable:"false",children:(0,Ge.jsx)("path",{d:"M18 6L6.00081 17.9992M17.9992 18L6 6.00085",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round"})})})]}),Oo(f)&&(0,Ge.jsx)("div",{className:"ui-dlgc__body",children:f}),Oo(m)&&(0,Ge.jsx)("div",{className:"ui-dlgc__foot",children:m})]})]})}function _s(e,t,a){let[i,o]=(0,je.useState)(t??!1),r=(0,je.useRef)(null),n=e!==void 0,s=n?e:i;return[s,l=>{l!==s&&(n||o(l),a?.(l))},r]}function ws(e,t,a,i){return e&&!(0,je.isValidElement)(e)&&(e=je.Children.toArray(e)[0]),(0,je.isValidElement)(e)?(0,je.cloneElement)(e,{"aria-haspopup":"dialog","aria-expanded":t,onClick:o=>{e.props.onClick?.(o),!o.defaultPrevented&&(i.current=o.currentTarget,a(!0))}}):null}var Oo=e=>e!=null&&typeof e!="boolean"&&e!=="",xs=()=>typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,Sp="input, textarea, select, button, [href], [tabindex], [contenteditable='true']",ks=e=>e?[...e.querySelectorAll(Sp)].filter(t=>t.tabIndex>=0&&!t.disabled&&t.getClientRects().length>0):[],Wn=e=>ks(e)[0]??null;function Lp(e,t){let a=ks(t);if(!a.length)return e.preventDefault();let i=a[0],o=a[a.length-1],r=document.activeElement,n=!r||!a.includes(r);e.shiftKey&&(r===i||n)?(e.preventDefault(),o.focus()):!e.shiftKey&&(r===o||n)&&(e.preventDefault(),i.focus())}var jn=0,po=null;function Rp(){if(jn++>0)return;let e=document.documentElement,t=window.innerWidth-e.clientWidth;po={overflow:e.style.overflow,gutter:e.style.scrollbarGutter},e.style.overflow="hidden",t>0&&(e.style.scrollbarGutter="stable")}function zp(){if(--jn>0||!po)return;jn=0;let e=document.documentElement;e.style.overflow=po.overflow,e.style.scrollbarGutter=po.gutter,po=null}var Pp=`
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
.ui-dlgc[data-leaving] { pointer-events: none; animation: ui-dlgc-scrim-out ${Vn}ms ease both; }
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
  .ui-dlgc[data-leaving] .ui-dlgc__panel { animation: ui-dlgc-sheet-out ${Vn}ms cubic-bezier(0.4, 0, 1, 1) both; }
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
`;var Be=B(re(),1),Se=B(U(),1);function Ip({trigger:e,items:t,align:a="start",side:i="bottom",title:o,header:r,open:n,defaultOpen:s=!1,onOpenChange:c,menuClassName:l,width:u,empty:d=_("aui.nothingHere"),className:p,"aria-label":m}){let f=(0,Be.useId)(),g=`${f}-trigger`,h=`${f}-menu`,b=`${f}-title`,[x,C]=(0,Be.useState)(s),y=n??x,k=(0,Be.useRef)(null),A=(0,Be.useRef)(null),v=(0,Be.useRef)("first"),N=(0,Be.useRef)(!y);y||(N.current=!0);let M=(0,Be.useRef)(g),S=Array.isArray(t)?t.filter(Boolean):[],L=I=>{I!==y&&(n===void 0&&C(I),c?.(I))},E=()=>Bp(k.current,A.current),w=I=>{I==="now"&&E()?.focus({preventScroll:!0}),L(!1),I===!0&&Fp(E())},R=I=>{v.current=I?.detail?"menu":"first",L(!y)};(0,Be.useEffect)(()=>{let I=E();I&&(I.id||(I.id=g),I.hasAttribute("aria-haspopup")||I.setAttribute("aria-haspopup","menu"),M.current=I.id)},[]),(0,Be.useLayoutEffect)(()=>{let I=A.current;if(!y||!I)return;Ms(I);let F=()=>k.current&&Es(I,k.current.getBoundingClientRect(),i,a,10);F(),window.addEventListener("resize",F),window.addEventListener("scroll",F,!0);let O=typeof ResizeObserver>"u"?null:new ResizeObserver(F);return O?.observe(I),()=>{window.removeEventListener("resize",F),window.removeEventListener("scroll",F,!0),O?.disconnect(),Cs(I)}},[y,i,a]),(0,Be.useEffect)(()=>{if(!y)return;let I=A.current?.querySelector(":scope > .ui-dmc__list"),F=v.current;if(!I||!N.current)return;if(F==="menu")return I.focus({preventScroll:!0});let O=fo(I),W=O.find(K=>K.getAttribute("aria-checked")==="true");$i((F==="last"?O[O.length-1]:W??O[0])??I)},[y]),(0,Be.useEffect)(()=>{if(!y)return;let I=F=>{k.current?.contains(F.target)||w(!1)};return document.addEventListener("pointerdown",I,!0),()=>document.removeEventListener("pointerdown",I,!0)});let q=I=>{y||I.key!=="ArrowDown"&&I.key!=="ArrowUp"||A.current?.contains(I.target)||(I.preventDefault(),v.current=I.key==="ArrowUp"?"last":"first",L(!0))},T=I=>{let F=I.relatedTarget;y&&F&&!k.current?.contains(F)&&w(!1)},z={id:g,"aria-haspopup":"menu","aria-expanded":y,"aria-controls":y?h:void 0,onClick:R};return(0,Se.jsxs)("span",{ref:k,className:["ui-dmc",p].filter(Boolean).join(" "),onKeyDown:q,onBlur:T,children:[(0,Se.jsx)("style",{href:"ui-dropdown-menu-clean",precedence:"default",children:Wp}),e({open:y,toggle:R,triggerProps:z}),y&&(0,Se.jsxs)("div",{ref:A,className:["ui-dmc__panel",l].filter(Boolean).join(" "),popover:"manual","data-side":i,"data-align":a,style:u!=null?{width:u,maxWidth:"calc(100vw - 16px)"}:void 0,children:[r,o&&(0,Se.jsx)("span",{className:"ui-dmc__title",id:b,children:o}),(0,Se.jsx)(Ns,{id:h,items:S,empty:d,labelledBy:o?b:m?void 0:M.current,label:o?void 0:m,onPick:()=>w(!0),onClose:w})]})]})}function Ns({id:e,items:t,empty:a,labelledBy:i,label:o,onPick:r,onClose:n,onBack:s}){let c=(0,Be.useId)(),l=(0,Be.useRef)(null),[u,d]=(0,Be.useState)(null),[p,m]=(0,Be.useState)(null),f=(0,Be.useRef)(0),g=(0,Be.useRef)(null),h=(0,Be.useRef)({text:"",at:0});(0,Be.useEffect)(()=>()=>window.clearTimeout(f.current),[]);let b=()=>{window.clearTimeout(f.current),g.current=null},x=(E,w,R)=>{window.clearTimeout(f.current),g.current=R,f.current=window.setTimeout(()=>{g.current=null,E()},w)},C=E=>l.current?.querySelector(`:scope > [data-index="${E}"]`)??null,y=(E,w)=>{b(),m(R=>R?.index===E?w?{index:E,focus:w}:R:{index:E,focus:w}),w&&p?.index===E&&$i(fo(document.getElementById(`${c}-sub`)?.querySelector(".ui-dmc__list")??null)[0])},k=()=>{let E=p?.index;m(null),E!=null&&$i(C(E))},A=(E,w)=>{let R=t[E];if(!(!R||R.disabled)){if(R.submenu){!w&&p?.index===E&&!p.focus?m(null):y(E,w);return}R.onSelect?.(),R.keepOpen||r()}},v=E=>{let w=Date.now();h.current.text=w-h.current.at>700?E:h.current.text+E,h.current.at=w;let R=h.current.text.toLowerCase(),q=fo(l.current),T=q.indexOf(document.activeElement),z=R.length===1?T+1:Math.max(T,0);for(let I=0;I<q.length;I++){let F=q[(z+I)%q.length];if((t[Number(F.dataset.index)]?.label??"").toLowerCase().startsWith(R))return $i(F)}},N=E=>{let w=fo(l.current),R=w.indexOf(document.activeElement),q=R>=0?Number(w[R].dataset.index):-1,T=q>=0?t[q]:void 0,z=()=>{E.preventDefault(),E.stopPropagation()},I=F=>{z(),p&&m(null),w.length&&$i(w[(F+w.length)%w.length])};switch(E.key){case"ArrowDown":return I(R+1);case"ArrowUp":return I(R<0?-1:R-1);case"Home":case"PageUp":return I(0);case"End":case"PageDown":return I(-1);case"ArrowRight":T?.submenu&&(z(),y(q,!0));return;case"ArrowLeft":s&&(z(),s());return;case"Escape":return z(),s?s():n("now");case"Enter":case" ":return z(),E.key===" "&&Date.now()-h.current.at<700?v(" "):A(q,!0);case"Tab":return n("now");default:E.key.length===1&&!E.metaKey&&!E.ctrlKey&&!E.altKey&&(z(),v(E.key))}},M=E=>{let w=E.target;if(w===l.current||w.parentElement!==l.current)return d(null);d({top:w.offsetTop,height:w.offsetHeight,danger:w.hasAttribute("data-danger")})},S=E=>{let w=E.relatedTarget;(!w||w.parentElement!==l.current)&&d(null)},L=p?t[p.index]?.submenu:void 0;return(0,Se.jsxs)(Se.Fragment,{children:[(0,Se.jsxs)("div",{ref:l,id:e,className:"ui-dmc__list",role:"menu","aria-orientation":"vertical","aria-labelledby":i,"aria-label":o,tabIndex:-1,onKeyDown:N,onFocus:M,onBlur:S,onPointerLeave:()=>{b(),l.current?.contains(document.activeElement)&&document.activeElement!==l.current&&l.current?.focus({preventScroll:!0})},children:[u&&(0,Se.jsx)("span",{className:"ui-dmc__glow","aria-hidden":"true","data-danger":u.danger||void 0,style:{transform:`translateY(${u.top}px)`,height:u.height}}),t.length===0&&(0,Se.jsx)("span",{className:"ui-dmc__empty",children:a}),t.map((E,w)=>{let R=E.checked!==void 0&&!E.submenu,q=R?E.type==="checkbox"?"menuitemcheckbox":"menuitemradio":"menuitem",T=p?.index===w;return(0,Se.jsxs)(Be.Fragment,{children:[E.divider&&w>0&&(0,Se.jsx)("span",{className:"ui-dmc__sep",role:"separator"}),(0,Se.jsxs)("div",{className:"ui-dmc__item",role:q,tabIndex:-1,"data-index":w,"aria-checked":R?!!E.checked:void 0,"aria-disabled":E.disabled||void 0,"aria-haspopup":E.submenu?"menu":void 0,"aria-expanded":E.submenu?T:void 0,"aria-controls":E.submenu&&T?`${c}-sub-list`:void 0,"data-danger":E.danger||void 0,"data-rich":E.description?"":void 0,"data-open":T||void 0,onPointerDown:z=>z.preventDefault(),onPointerMove:z=>{let I=z.currentTarget;if(E.disabled){document.activeElement!==l.current&&l.current?.focus({preventScroll:!0});return}document.activeElement!==I&&I.focus({preventScroll:!0}),E.submenu?T?b():g.current!==w&&x(()=>y(w,!1),90,w):p?g.current!==-1&&x(()=>m(null),220,-1):b()},onClick:z=>A(w,z.detail===0),children:[(E.logo||E.icon)&&(0,Se.jsx)("span",{className:"ui-dmc__icon","data-logo":E.logo?"":void 0,"aria-hidden":"true",children:E.logo??(0,Se.jsx)(Op,{icon:E.icon})}),(0,Se.jsxs)("span",{className:"ui-dmc__label",children:[(0,Se.jsx)("span",{className:"ui-dmc__text",title:E.label,children:E.label}),E.description&&(0,Se.jsx)("span",{className:"ui-dmc__desc",title:E.description,children:E.description})]}),E.shortcut&&(0,Se.jsx)("kbd",{className:"ui-dmc__kbd",children:E.shortcut}),E.submenu&&(0,Se.jsx)("span",{className:"ui-dmc__more","aria-hidden":"true",children:(0,Se.jsx)(qp,{})}),R&&(0,Se.jsx)("span",{className:"ui-dmc__check","aria-hidden":"true",children:E.checked&&(0,Se.jsx)($p,{})})]})]},`${w}-${E.label}`)})]}),p&&L&&(0,Se.jsx)(Dp,{id:`${c}-sub`,listId:`${c}-sub-list`,row:()=>C(p.index),items:L,focus:p.focus,label:t[p.index]?.label,onEnter:()=>b(),onBack:k,onPick:r,onClose:n})]})}function Dp({id:e,listId:t,row:a,items:i,focus:o,label:r,onEnter:n,onBack:s,onPick:c,onClose:l}){let u=(0,Be.useRef)(null);return(0,Be.useLayoutEffect)(()=>{let d=u.current;if(!d)return;Ms(d);let p=()=>{let m=a()?.getBoundingClientRect();m&&Es(d,new DOMRect(m.left-4,m.top-4,m.width+8,m.height+8),"right","start",4)};return p(),window.addEventListener("resize",p),window.addEventListener("scroll",p,!0),()=>{window.removeEventListener("resize",p),window.removeEventListener("scroll",p,!0),Cs(d)}},[]),(0,Be.useEffect)(()=>{o&&$i(fo(u.current?.querySelector(".ui-dmc__list")??null)[0])},[o]),(0,Se.jsx)("div",{ref:u,id:e,className:"ui-dmc__panel","data-sub":"",popover:"manual",onPointerEnter:n,children:(0,Se.jsx)(Ns,{id:t,items:i,label:r,onPick:c,onClose:l,onBack:s})})}var fo=e=>e?[...e.querySelectorAll(':scope > [role^="menuitem"]:not([aria-disabled="true"])')]:[];function $i(e){e&&(e.focus({preventScroll:!0}),e.scrollIntoView?.({block:"nearest"}))}function Bp(e,t){if(!e)return null;let a=e.querySelectorAll("button, [href], input, [tabindex]");for(let i of a)if(!t?.contains(i))return i;return null}var Fp=e=>window.setTimeout(()=>{let t=document.activeElement;e?.isConnected&&(!t||t===document.body)&&e.focus({preventScroll:!0})});function Ms(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function Cs(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function Es(e,t,a,i,o){e.style.setProperty("--ui-dmc-trigger-w",`${Math.round(t.width)}px`);let n=document.documentElement.clientWidth||window.innerWidth,s=window.innerHeight;e.style.maxHeight="";let c=e.offsetWidth,l=e.offsetHeight,u={bottom:s-t.bottom-o-8,top:t.top-o-8,right:n-t.right-o-8,left:t.left-o-8},d={top:"bottom",bottom:"top",left:"right",right:"left"},p=a,m=i,f,g,h=p==="top"||p==="bottom";if(u[p]<(h?l:c)&&u[d[p]]>u[p]&&(p=d[p]),!h&&u[p]<c)p="bottom",f=t.bottom-2,g=Math.min(Math.max(8,t.left+16),n-8-c),e.style.maxHeight=`${Math.max(120,s-f-8)}px`;else if(p==="top"||p==="bottom"){let b=Math.min(l,Math.max(120,u[p]));f=p==="bottom"?t.bottom+o:t.top-o-b,g=m==="start"?t.left:t.right-c,m==="start"&&g+c>n-8&&t.right-c>=8?(m="end",g=t.right-c):m==="end"&&g<8&&t.left+c<=n-8&&(m="start",g=t.left),g=Math.min(Math.max(8,g),n-8-c),l>b&&(e.style.maxHeight=`${b}px`)}else g=p==="right"?t.right+o:t.left-o-c,f=m==="start"?t.top:t.bottom-l,f+l>s-8&&(f=Math.max(8,s-8-l)),f<8&&(f=8),l>s-16&&(e.style.maxHeight=`${s-16}px`);e.style.top=`${Math.round(f)}px`,e.style.left=`${Math.round(g)}px`,e.dataset.side=p,e.dataset.align=m}var Hp=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function Op({icon:e}){return Hp(e)?(0,Se.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],o)=>(0,Be.createElement)(t,{...i,key:String(a??o)}))}):(0,Se.jsx)(Se.Fragment,{children:e})}function qp(){return(0,Se.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Se.jsx)("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function $p(){return(0,Se.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Se.jsx)("path",{className:"ui-dmc__tick",d:"M5 14 8.5 17.5 19 6.5",pathLength:1})})}var Wp=`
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
`;var As=B(re(),1),Ut=B(U(),1);function Ts({title:e,text:t,action:a,icon:i=Kp,bare:o,tall:r,className:n,...s}){return(0,Ut.jsxs)(Ut.Fragment,{children:[(0,Ut.jsx)("style",{href:"ui-empty-state-clean",precedence:"default",children:Gp}),(0,Ut.jsxs)("div",{className:["ui-estc",n].filter(Boolean).join(" "),"data-bare":o||void 0,"data-tall":r||void 0,...s,children:[i!=null&&i!==!1&&(0,Ut.jsx)("span",{className:"ui-estc__icon","aria-hidden":"true",children:(0,Ut.jsx)(jp,{icon:i})}),(0,Ut.jsx)("p",{className:"ui-estc__title",children:e}),t!=null&&t!==!1&&(0,Ut.jsx)("p",{className:"ui-estc__text",children:t}),a!=null&&a!==!1&&(0,Ut.jsx)("div",{className:"ui-estc__action",children:a})]})]})}var Vp=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function jp({icon:e}){return Vp(e)?(0,Ut.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],o)=>(0,As.createElement)(t,{...i,key:String(a??o),..."strokeWidth"in i?{strokeWidth:Up}:null}))}):(0,Ut.jsx)(Ut.Fragment,{children:e})}var Up=1.9,Un={stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.5"},Kp=[["path",{d:"M8 17H16",...Un}],["path",{d:"M8 13H12",...Un}],["path",{d:"M13 2.5V3C13 5.82843 13 7.24264 13.8787 8.12132C14.7574 9 16.1716 9 19 9H19.5M20 10.6569V14C20 17.7712 20 19.6569 18.8284 20.8284C17.6569 22 15.7712 22 12 22C8.22876 22 6.34315 22 5.17157 20.8284C4 19.6569 4 17.7712 4 14V9.45584C4 6.21082 4 4.58831 4.88607 3.48933C5.06508 3.26731 5.26731 3.06508 5.48933 2.88607C6.58831 2 8.21082 2 11.4558 2C12.1614 2 12.5141 2 12.8372 2.11401C12.9044 2.13772 12.9702 2.165 13.0345 2.19575C13.3436 2.34355 13.593 2.593 14.0919 3.09188L18.8284 7.82843C19.4065 8.40649 19.6955 8.69552 19.8478 9.06306C20 9.4306 20 9.83935 20 10.6569Z",...Un}]],Gp=`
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
`;var ja=B(re(),1),Ia=B(U(),1);function Ss({label:e,hint:t,error:a,required:i=!1,optional:o=!1,counter:r,disabled:n=!1,htmlFor:s,className:c,children:l,...u}){let d=(0,ja.useId)();if(typeof l!="function"&&!(0,ja.isValidElement)(l)){let N=ja.Children.toArray(l);N.length===1&&(0,ja.isValidElement)(N[0])&&(l=N[0])}let p=typeof l=="function"?null:(0,ja.isValidElement)(l)?l:null,m=p?.props??{},f=typeof m.id=="string"&&m.id||s||`${d}-control`,g=`${d}-label`,h=`${d}-message`,b=`${d}-count`,x=!!a,C=ho(a)?a:ho(t)?t:null,y=ho(r),k=[typeof m["aria-describedby"]=="string"?m["aria-describedby"]:null,C?h:null,y?b:null].filter(Boolean).join(" ")||void 0,A={id:f,"aria-describedby":k,"aria-invalid":x||void 0,"aria-required":i||void 0,labelId:g,disabled:n||void 0},v=null;if(typeof l=="function")v=l(A);else if(p){let N=typeof p.type=="string"?p.type:null,M=N!==null&&Yp.includes(N),S=m["aria-label"]!=null||m["aria-labelledby"]!=null;v=(0,ja.cloneElement)(p,{id:f,"aria-describedby":k,"aria-invalid":x||m["aria-invalid"]||void 0,"aria-required":i||m["aria-required"]||void 0,...M&&i?{required:!0}:null,...N!==null&&!M&&!S&&e!=null?{"aria-labelledby":g}:null,...n?{disabled:!0}:null})}return(0,Ia.jsxs)("div",{...u,className:["ui-fldc",c].filter(Boolean).join(" "),"data-invalid":x||void 0,"data-disabled":n||void 0,children:[(0,Ia.jsx)("style",{href:"ui-form-field-clean",precedence:"default",children:Xp}),e!=null&&(0,Ia.jsxs)("div",{className:"ui-fldc__head",children:[(0,Ia.jsxs)("label",{className:"ui-fldc__label",id:g,htmlFor:f,children:[e,i&&(0,Ia.jsx)("span",{className:"ui-fldc__required","aria-hidden":"true",children:"*"})]}),o&&!i&&(0,Ia.jsx)("span",{className:"ui-fldc__optional",children:_("aui.optional")})]}),v,(C||y)&&(0,Ia.jsxs)("div",{className:"ui-fldc__foot",children:[(0,Ia.jsx)("p",{className:"ui-fldc__message",id:h,dir:"auto","aria-live":ho(a)?"polite":void 0,children:C},ho(a)?"error":"hint"),y&&(0,Ia.jsx)("span",{className:"ui-fldc__count",id:b,children:r})]})]})}var Yp=["input","select","textarea"],ho=e=>e!=null&&typeof e!="boolean"&&e!=="",Xp=`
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
`;var Ls=B(re(),1),xa=B(U(),1);function bt({icon:e,label:t,variant:a="ghost",size:i="md",pressed:o,title:r,className:n,type:s="button",...c}){let l=Zp.includes(a)?a:"ghost",u=i==="sm"?"sm":"md";return(0,xa.jsxs)(xa.Fragment,{children:[(0,xa.jsx)("style",{href:"ui-icon-button-clean",precedence:"default",children:tm}),(0,xa.jsx)("button",{type:s,className:["ui-icbc",n].filter(Boolean).join(" "),"data-variant":l,"data-size":u,"aria-label":t,title:r??t,"aria-pressed":o,...c,children:(0,xa.jsx)("span",{className:"ui-icbc__icon","aria-hidden":"true",children:(0,xa.jsx)(Jp,{icon:e})})})]})}var Zp=["ghost","secondary","primary"],Qp=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function Jp({icon:e}){return Qp(e)?(0,xa.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],o)=>(0,Ls.createElement)(t,{...i,key:String(a??o),..."strokeWidth"in i?{strokeWidth:em}:null}))}):(0,xa.jsx)(xa.Fragment,{children:e})}var em=1.9,tm=`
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
`;var Rs=B(re(),1),ya=B(U(),1);function am({keys:e,size:t="sm",platform:a,className:i,children:o,...r}){let n=um(),s=a==="mac"||a==="other"?a:n,l=(e==null?[]:(typeof e=="string"?[e]:[...e]).filter(u=>typeof u=="string"&&u.trim()!=="")).map(u=>rm(u,s));return!l.length&&(o==null||o===!1||o==="")?null:(0,ya.jsxs)(ya.Fragment,{children:[(0,ya.jsx)("style",{href:"ui-kbd-clean",precedence:"default",children:lm}),(0,ya.jsx)("kbd",{className:["ui-kbdc",i].filter(Boolean).join(" "),"data-size":t==="md"?"md":"sm","data-os":s,...r,children:l.length?(0,ya.jsxs)(ya.Fragment,{children:[(0,ya.jsx)("span",{className:"ui-kbdc__keys","aria-hidden":"true",children:l.map((u,d)=>(0,ya.jsx)("span",{className:"ui-kbdc__key","data-glyph":u.glyph?"":void 0,children:u.label},d))}),(0,ya.jsx)("span",{className:"ui-kbdc__sr",children:l.map(u=>u.spoken).join(" ")})]}):o})]})}var im={mod:{mac:"\u2318",other:"Ctrl",spoken:["Command","Control"],glyph:!0},cmd:{mac:"\u2318",other:"\u2318",spoken:["Command","Command"],glyph:!0},ctrl:{mac:"\u2303",other:"Ctrl",spoken:["Control","Control"],glyph:!0},alt:{mac:"\u2325",other:"Alt",spoken:["Option","Alt"],glyph:!0},shift:{mac:"\u21E7",other:"Shift",spoken:["Shift","Shift"],glyph:!0},enter:{mac:"\u21B5",other:"Enter",spoken:["Return","Enter"],glyph:!0},esc:{mac:"Esc",other:"Esc",spoken:["Escape","Escape"]},tab:{mac:"Tab",other:"Tab",spoken:["Tab","Tab"]},space:{mac:"Space",other:"Space",spoken:["Space","Space"]},backspace:{mac:"\u232B",other:"Backspace",spoken:["Delete","Backspace"],glyph:!0},delete:{mac:"\u2326",other:"Del",spoken:["Forward delete","Delete"],glyph:!0},up:{mac:"\u2191",other:"\u2191",spoken:["Up arrow","Up arrow"],glyph:!0},down:{mac:"\u2193",other:"\u2193",spoken:["Down arrow","Down arrow"],glyph:!0},left:{mac:"\u2190",other:"\u2190",spoken:["Left arrow","Left arrow"],glyph:!0},right:{mac:"\u2192",other:"\u2192",spoken:["Right arrow","Right arrow"],glyph:!0},pageup:{mac:"PgUp",other:"PgUp",spoken:["Page up","Page up"]},pagedown:{mac:"PgDn",other:"PgDn",spoken:["Page down","Page down"]},home:{mac:"Home",other:"Home",spoken:["Home","Home"]},end:{mac:"End",other:"End",spoken:["End","End"]}},om={command:"cmd",meta:"cmd","\u2318":"cmd",control:"ctrl",option:"alt",opt:"alt",return:"enter",escape:"esc",del:"delete",arrowup:"up",arrowdown:"down",arrowleft:"left",arrowright:"right",pgup:"pageup",pgdn:"pagedown"},nm={".":"Period",",":"Comma","/":"Slash","\\":"Backslash","?":"Question mark","[":"Left bracket","]":"Right bracket","-":"Minus","+":"Plus","=":"Equals",";":"Semicolon","'":"Quote","`":"Backtick"},rm=(e,t)=>{let a=e.trim(),i=om[a.toLowerCase()]??a.toLowerCase(),o=im[i];if(o){let n=t==="mac",s=Hn(n?o.mac:o.other);return{label:s,spoken:Hn(o.spoken[n?0:1]),glyph:!!o.glyph&&s.length===1}}let r=a.length===1?a.toUpperCase():a;return{label:r,spoken:nm[a]??r,glyph:!1}},sm=()=>()=>{},cm=()=>{if(typeof navigator>"u")return!1;let e=navigator;return/mac|iphone|ipad|ipod/i.test(e.userAgentData?.platform||e.platform||e.userAgent||"")},um=()=>(0,Rs.useSyncExternalStore)(sm,cm,()=>!1)?"mac":"other",lm=`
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
`;var Ua=B(re(),1),_e=B(U(),1),zs=12;function dm({notices:e,onDismiss:t,className:a}){let[i,o]=(0,Ua.useState)(e),[r,n]=(0,Ua.useState)(new Set),s=(0,Ua.useRef)(new Set),[c,l]=(0,Ua.useState)(e);e!==c&&(l(e),o(e.filter(b=>!s.current.has(b.id))));let[u,d]=(0,Ua.useState)({}),p=(0,Ua.useRef)(new Map),m=i.filter(b=>!r.has(b.id)),f=Math.min(m.length-1,2);(0,Ua.useLayoutEffect)(()=>{let b=()=>{let C={};p.current.forEach((y,k)=>C[k]=y.scrollHeight+y.offsetHeight-y.clientHeight),d(C)};b();let x=new ResizeObserver(b);return p.current.forEach(C=>x.observe(C)),()=>x.disconnect()},[i]);let g=b=>{n(x=>new Set(x).add(b.id)),t?.(b),window.setTimeout(()=>{s.current.add(b.id),o(x=>x.filter(C=>C.id!==b.id)),n(x=>{let C=new Set(x);return C.delete(b.id),C})},320)},h=m[0]?u[m[0].id]??0:0;return(0,_e.jsxs)(_e.Fragment,{children:[(0,_e.jsx)("style",{href:"ui-notification-stack-clean",precedence:"default",children:hm}),(0,_e.jsx)("section",{className:["ui-nsc",a].filter(Boolean).join(" "),"aria-label":_("aui.notifications"),style:{height:m.length?h+f*zs:0},children:i.map(b=>{let x=m.findIndex(N=>N.id===b.id),C=x===-1,y=Math.max(0,x);if(!C&&y>3)return null;let k=!C&&y>0,A=C||y===0?0:h-Math.min(u[b.id]??h,h)+Math.min(y,2)*zs,v=C?1:1-Math.min(y,2)*.05;return(0,_e.jsxs)("article",{ref:N=>{N?p.current.set(b.id,N):p.current.delete(b.id)},className:"ui-nsc__card","data-depth":C?void 0:y,"data-leaving":C||void 0,"aria-labelledby":`${b.id}-title`,"aria-hidden":k||void 0,inert:k||C,style:{zIndex:C?10:10-y,transform:C?void 0:`translateY(${A}px) scale(${v})`,opacity:y>2?0:void 0,maxHeight:k&&h?h:void 0},children:[(0,_e.jsx)(pm,{kind:b.pattern??"orbit"}),(0,_e.jsxs)("div",{className:"ui-nsc__body",children:[(0,_e.jsxs)("div",{className:"ui-nsc__top",children:[b.badge?(0,_e.jsx)("span",{className:"ui-nsc__badge",dir:"auto",title:b.badge,children:b.badge}):(0,_e.jsx)("span",{}),(0,_e.jsx)("button",{type:"button",className:"ui-nsc__close","aria-label":_("aui.dismiss",{title:b.title}),onClick:N=>{N.stopPropagation(),g(b)},children:(0,_e.jsx)(mm,{})})]}),(0,_e.jsx)("h3",{id:`${b.id}-title`,className:"ui-nsc__title",dir:"auto",children:b.title}),(0,_e.jsx)("p",{className:"ui-nsc__text",dir:"auto",children:b.text}),b.action&&(b.action.href?(0,_e.jsxs)("a",{className:"ui-nsc__btn",dir:"auto",href:b.action.href,onClick:b.action.onClick,...b.action.external?{target:"_blank",rel:"noreferrer"}:{},children:[b.action.label,b.action.external&&(0,_e.jsx)(fm,{})]}):(0,_e.jsx)("button",{type:"button",className:"ui-nsc__btn",dir:"auto",onClick:b.action.onClick,children:b.action.label}))]})]},b.id)})})]})}function pm({kind:e}){return(0,_e.jsxs)("svg",{className:"ui-nsc__pattern",viewBox:"0 0 220 160",fill:"none","aria-hidden":"true",children:[e==="orbit"&&(0,_e.jsxs)(_e.Fragment,{children:[(0,_e.jsx)("circle",{cx:"190",cy:"10",r:"46"}),(0,_e.jsx)("circle",{cx:"190",cy:"10",r:"86"}),(0,_e.jsx)("circle",{cx:"190",cy:"10",r:"128"}),(0,_e.jsx)("path",{d:"M60 160 220 0M0 58h220M150 0v160"}),(0,_e.jsx)("circle",{cx:"150",cy:"58",r:"3.5",className:"ui-nsc__dot"})]}),e==="grid"&&(0,_e.jsxs)(_e.Fragment,{children:[[30,60,90,120,150,180,210].map(t=>(0,_e.jsx)("path",{d:`M${t} 0v160`},`x${t}`)),[20,50,80,110,140].map(t=>(0,_e.jsx)("path",{d:`M0 ${t}h220`},`y${t}`)),(0,_e.jsx)("rect",{x:"150",y:"50",width:"30",height:"30",className:"ui-nsc__fill"}),(0,_e.jsx)("circle",{cx:"180",cy:"50",r:"3.5",className:"ui-nsc__dot"})]}),e==="rays"&&(0,_e.jsxs)(_e.Fragment,{children:[[0,1,2,3,4,5,6,7].map(t=>(0,_e.jsx)("path",{d:`M210 6 L${210-Math.cos(t*Math.PI/16)*230} ${6+Math.sin(t*Math.PI/16)*230}`},t)),(0,_e.jsx)("path",{d:"M120 6a90 90 0 0 0 90 90"}),(0,_e.jsx)("circle",{cx:"146",cy:"70",r:"3.5",className:"ui-nsc__dot"})]})]})}var mm=()=>(0,_e.jsx)("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round","aria-hidden":"true",children:(0,_e.jsx)("path",{d:"m4 4 8 8M12 4l-8 8"})}),fm=()=>(0,_e.jsx)("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,_e.jsx)("path",{d:"M5 11 11 5M6 5h5v5"})}),hm=`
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
`;var Kt=B(re(),1),dt=B(U(),1);function Ps({value:e,defaultValue:t=null,onValueChange:a,min:i,max:o,step:r=1,largeStep:n,unit:s,prefix:c,locale:l,formatOptions:u,label:d,hint:p,error:m,optional:f=!1,size:g="md",className:h,inputClassName:b,id:x,name:C,form:y,disabled:k,readOnly:A,placeholder:v,onKeyDown:N,onBlur:M,ref:S,"aria-describedby":L,...E}){let w=(0,Kt.useId)(),R=x??`${w}-input`,q=`${w}-message`,T=(0,Kt.useRef)(null),[z,I]=(0,Kt.useState)(t),F=e!==void 0,O=F?e:z,W=O!=null&&Number.isFinite(O)?O:null,[K,H]=(0,Kt.useState)(null),V=r>0&&Number.isFinite(r)?r:1,j=n&&n>0?n:V*10,P=i??-1/0,$=o??1/0,J=(0,Kt.useMemo)(()=>{try{return new Intl.NumberFormat(l,u)}catch{return new Intl.NumberFormat(Ke(),u)}},[l,u]),Z=u?.style==="percent",te=(0,Kt.useMemo)(()=>vm(J),[J]),Y=K??(W===null?"":J.format(W)),he=!!m||E["aria-invalid"]===!0||E["aria-invalid"]==="true",Xe=qo(m)?m:qo(p)?p:null,rt=gm.includes(g)?g:"md",oe=d==null&&!E["aria-label"]&&!E["aria-labelledby"]&&typeof v=="string"?v:void 0,se=G=>Math.min($,Math.max(P,G)),me=G=>{F||I(G),G!==W&&a?.(G)},Ze=G=>{let ae=G.replace(/[\s  ]/g,"");if(ae==="")return null;te.group&&(ae=ae.split(te.group).join("")),te.decimal!=="."&&(ae=ae.split(te.decimal).join("."));let de=/^[-−]|[-−]$|^\(.*\)$/.test(ae);if(ae=ae.replace(/[^\d.]/g,""),ae===""||ae==="."||(ae.match(/\./g)?.length??0)>1)return NaN;let xe=Number(ae)*(de?-1:1);return Z?xe/100:xe},Tt=()=>{if(K===null)return;let G=Ze(K);if(H(null),G===null)return me(null);Number.isFinite(G)&&me(se(Kn(G,V)))},Ie=(G,ae=V)=>{if(k||A)return;let de=K!==null?Ze(K):W,xe=de!==null&&Number.isFinite(de)?de:null,Oe=Number.isFinite(P)?P:0,Nt;if(xe===null)Nt=se(Number.isFinite(P)?P:0);else if(ae!==V)Nt=se(Kn(Oe+Math.round((xe+G*ae-Oe)/V)*V,V));else{let Wa=(xe-Oe)/ae,yi=G>0?Math.floor(Wa+1e-9)+1:Math.ceil(Wa-1e-9)-1;Nt=se(Kn(Oe+yi*ae,ae))}if(H(null),Nt===xe){K!==null&&me(Nt);return}me(Nt),Gn(T.current,G)},Qe=W!==null&&W<=P,Ht=W!==null&&W>=$,Jt=(0,Kt.useRef)(null),ea=()=>{Jt.current&&window.clearTimeout(Jt.current.timer),Jt.current=null},xi=(0,Kt.useRef)(Ie);xi.current=Ie;let $a=G=>{ea(),xi.current(G);let ae=de=>{Jt.current={dir:G,timer:window.setTimeout(()=>{xi.current(G),ae(de>=400?120:Math.max(40,de*.9))},de)}};ae(400)};(0,Kt.useEffect)(()=>ea,[]),(0,Kt.useEffect)(()=>{Jt.current&&(Jt.current.dir>0&&Ht||Jt.current.dir<0&&Qe)&&ea()},[Ht,Qe]);let ce=typeof s=="string"?s:"",ve=W===null?void 0:`${typeof c=="string"?c:""}${J.format(W)}${ce?` ${ce}`:""}`,Ne=G=>{let ae=k||A||(G>0?Ht:Qe);return(0,dt.jsx)("button",{type:"button",className:"ui-nmic__step",tabIndex:-1,"aria-label":G>0?_("aui.increase"):_("aui.decrease"),"aria-controls":R,"aria-disabled":ae||void 0,disabled:k,onPointerDown:de=>{de.button===0&&(de.preventDefault(),ae||$a(G))},onPointerUp:ea,onPointerLeave:ea,onPointerCancel:ea,onContextMenu:de=>de.preventDefault(),onClick:de=>{de.detail===0&&!ae&&Ie(G)},children:G>0?(0,dt.jsx)(ym,{}):(0,dt.jsx)(xm,{})})};return(0,dt.jsxs)("div",{className:["ui-nmic",h].filter(Boolean).join(" "),"data-size":rt,"data-invalid":he||void 0,"data-disabled":k||void 0,"data-readonly":A||void 0,children:[(0,dt.jsx)("style",{href:"ui-number-input-clean",precedence:"default",children:_m}),d!=null&&(0,dt.jsxs)("div",{className:"ui-nmic__head",children:[(0,dt.jsx)("label",{className:"ui-nmic__label",htmlFor:R,children:d}),f&&(0,dt.jsx)("span",{className:"ui-nmic__optional",children:_("aui.optional")})]}),(0,dt.jsxs)("div",{className:"ui-nmic__box",onPointerDown:G=>{G.target===T.current||G.target.closest("button")||(G.preventDefault(),T.current?.focus())},children:[c!=null&&(0,dt.jsx)("span",{className:"ui-nmic__affix","data-side":"start",children:c}),(0,dt.jsx)("input",{...E,ref:G=>{T.current=G,typeof S=="function"?S(G):S&&(S.current=G)},id:R,className:["ui-nmic__input",b].filter(Boolean).join(" "),type:"text",inputMode:P<0?"text":!Number.isInteger(V)||te.decimals||Z?"decimal":"numeric",role:"spinbutton",autoComplete:"off",autoCorrect:"off",spellCheck:!1,value:Y,placeholder:v,disabled:k,readOnly:A,form:y,"aria-label":E["aria-label"]??oe,"aria-valuenow":W??void 0,"aria-valuemin":Number.isFinite(P)?P:void 0,"aria-valuemax":Number.isFinite($)?$:void 0,"aria-valuetext":ve,"aria-invalid":he||void 0,"aria-describedby":[L,Xe?q:null].filter(Boolean).join(" ")||void 0,style:{width:`calc(${Math.max(2,(Y||v||"").length)}ch + 2px)`,...E.style},onChange:G=>H(G.target.value.replace(bm,"")),onBlur:G=>{Tt(),M?.(G)},onKeyDown:G=>{if(N?.(G),G.defaultPrevented||G.nativeEvent.isComposing)return;let ae={ArrowUp:()=>Ie(1),ArrowDown:()=>Ie(-1),PageUp:()=>Ie(1,j),PageDown:()=>Ie(-1,j),Enter:()=>Tt(),Escape:()=>H(null)};Number.isFinite(P)&&(ae.Home=()=>(H(null),me(P),Gn(T.current,-1))),Number.isFinite($)&&(ae.End=()=>(H(null),me($),Gn(T.current,1)));let de=ae[G.key];!de||A||G.key==="Escape"&&K===null||(G.key!=="Enter"&&G.preventDefault(),de())}}),s!=null&&(0,dt.jsx)("span",{className:"ui-nmic__affix","data-side":"end",children:s}),(0,dt.jsxs)("span",{className:"ui-nmic__steps",children:[Ne(-1),Ne(1)]})]}),C&&(0,dt.jsx)("input",{type:"hidden",name:C,form:y,value:W??"",disabled:k}),Xe&&(0,dt.jsx)("p",{className:"ui-nmic__message",id:q,dir:"auto","aria-live":qo(m)?"polite":void 0,children:Xe},qo(m)?"error":"hint")]})}var gm=["sm","md","lg"],bm=/[^\d.,'’\s  \-−%]/g,qo=e=>e!=null&&typeof e!="boolean"&&e!=="";function vm(e){let t=e.formatToParts(-12345.6789);return{group:t.find(a=>a.type==="group")?.value??"",decimal:t.find(a=>a.type==="decimal")?.value??".",decimals:(e.resolvedOptions().minimumFractionDigits??0)>0}}function Kn(e,t){let a=Math.max(10,(String(t).split(".")[1]??"").length);return Number(e.toFixed(Math.min(a,15)))}function Gn(e,t){!e||typeof e.animate!="function"||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||e.animate([{transform:`translateY(${t*5}px)`,opacity:.35,filter:"blur(1.5px)"},{transform:"none",opacity:1,filter:"none"}],{duration:220,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}function xm(){return(0,dt.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:(0,dt.jsx)("path",{d:"M20 12H4"})})}function ym(){return(0,dt.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:(0,dt.jsx)("path",{d:"M12 4v16M20 12H4"})})}var _m=`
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
`;var Re=B(re(),1),qe=B(U(),1),Yn=e=>String(e).padStart(2,"0"),wm=e=>e>=86400?`${Math.floor(e/86400)}d ${Math.floor(e%86400/3600)}h`:e>=3600?`${Math.floor(e/3600)}:${Yn(Math.floor(e%3600/60))}:${Yn(e%60)}`:`${Math.floor(e/60)}:${Yn(e%60)}`,km=24,Nm=e=>e.normalize("NFKC").replace(/[\u0660-\u0669]/g,t=>String(t.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,t=>String(t.charCodeAt(0)-1776)),Mm=()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,Is={check:"M5.5 12.5l4 4L18.5 8",alert:"M12 8v4.5M12 16h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z"};function Cm({length:e=6,separator:t=!1,numeric:a=!0,value:i,defaultValue:o="",onChange:r,onComplete:n,status:s="idle",errorMessage:c=_("aui.otp.error"),clearOnError:l=!0,successLabel:u=_("aui.otp.verified"),onResend:d,resendIn:p=30,align:m="start",disabled:f=!1,autoFocus:g=!1,label:h=_("aui.otp.label"),className:b}){let x=Number.isFinite(e)?Math.min(km,Math.max(1,Math.floor(e))):6,C=Number.isFinite(p)&&p>0?Math.floor(p):0,y=G=>{let ae="";for(let de of Nm(String(G??""))){let xe=a?/[0-9]/.test(de)?de:"":/[a-z0-9]/i.test(de)?de.toUpperCase():"";xe&&ae.length<x&&(ae+=xe)}return ae},[k,A]=(0,Re.useState)(()=>y(o)),v=y(i??k),[N,M]=(0,Re.useState)(Math.min(v.length,x-1)),[S,L]=(0,Re.useState)(!1),[E,w]=(0,Re.useState)(!1),[R,q]=(0,Re.useState)(!1),[T,z]=(0,Re.useState)(!1),[I,F]=(0,Re.useState)(C),[O,W]=(0,Re.useState)(""),K=(0,Re.useRef)(null),H=(0,Re.useRef)(null),V=(0,Re.useRef)(null),j=(0,Re.useRef)(null),P=(0,Re.useRef)(null),$=(0,Re.useRef)([]),J=(0,Re.useRef)([]),Z=(0,Re.useId)(),te=(0,Re.useRef)(v),Y=(0,Re.useRef)([]),he=(0,Re.useRef)([]),Xe=(0,Re.useRef)(0),rt=(0,Re.useRef)(null);if(te.current!==v){let G=te.current,ae=[...v].map((Oe,Nt)=>Oe!==G[Nt]),de=ae.indexOf(!0),xe=ae.filter(Boolean).length>1;ae.forEach((Oe,Nt)=>{Oe&&(Y.current[Nt]=++Xe.current,he.current[Nt]=xe?(Nt-de)*45:0)}),te.current=v,rt.current!==v&&M(Math.min(v.length,x-1)),rt.current=null}let oe=Math.min(N,v.length,x-1),se=t===!0?Math.floor(x/2):typeof t=="number"?t:0,me=s==="verifying"||s==="success",Ze=me||T||f,Tt=s==="error"&&E,Ie=!me&&!f&&(S||v.length>0&&v.length<x),Qe=(G,ae,de=!0)=>{rt.current=G,i===void 0&&A(G),G!==v&&r?.(G),M(Math.max(0,Math.min(ae,G.length,x-1))),de&&(E&&G.length&&w(!1),G.length===x&&G!==v&&n?.(G))},Ht=G=>{if(Ze)return;let ae=G.value,de=G.selectionStart??ae.length,xe=y(ae),Oe=y(ae.slice(0,de)).length;if(xe===v){G.value=v,$a();return}Qe(xe,Oe)},Jt=G=>{if(G.preventDefault(),Ze)return;let ae=y(G.clipboardData.getData("text"));if(!ae)return;if(ae.length>=x)return Qe(ae.slice(0,x),x-1);let de=(v.slice(0,oe)+ae+v.slice(oe+ae.length)).slice(0,x);Qe(de,oe+ae.length)},ea=G=>{let ae=Math.min(v.length,x-1),de={ArrowLeft:oe-1,ArrowRight:oe+1,Home:0,End:ae,ArrowUp:0,ArrowDown:ae};G.key in de&&!G.shiftKey&&!G.metaKey&&(G.preventDefault(),M(Math.max(0,Math.min(de[G.key],ae))))},xi=G=>{let ae=$.current.findIndex(de=>de&&G<de.getBoundingClientRect().right+4);ae<0&&(ae=x-1),M(Math.min(ae,v.length,x-1)),requestAnimationFrame($a)},$a=()=>{let G=K.current;if(!G||document.activeElement!==G)return;let ae=Math.min(N,v.length,x-1);ae<v.length?G.setSelectionRange(ae,ae+1):G.setSelectionRange(ae,ae)};(0,Re.useLayoutEffect)($a),(0,Re.useEffect)(()=>{g&&K.current?.focus({preventScroll:!0})},[g]),(0,Re.useLayoutEffect)(()=>{let G=V.current,ae=$.current[oe];if(G&&ae){let Oe=!G.dataset.ready;Oe&&(G.style.transition="none"),G.style.width=`${ae.offsetWidth}px`,G.style.height=`${ae.offsetHeight}px`,G.style.transform=`translate(${ae.offsetLeft}px, ${ae.offsetTop}px)`,Oe&&(G.dataset.ready="1",G.offsetWidth,G.style.transition="")}let de=j.current,xe=H.current;if(de&&xe&&P.current){let Oe=s==="success"?P.current.offsetWidth:xe.offsetWidth;de.style.width=`${Oe}px`;let Nt=xe.parentElement?.parentElement,Wa=0;if(Nt&&Oe>xe.offsetWidth){let yi=Nt.getBoundingClientRect(),Di=xe.getBoundingClientRect(),Bi=Di.left+Di.width/2-Oe/2;Wa=Math.min(Math.max(Bi,yi.left),yi.right-Oe)-Bi}de.style.marginLeft=Wa?`${Wa}px`:""}}),(0,Re.useEffect)(()=>{let G=H.current;if(!G)return;let ae=new ResizeObserver(()=>{let de=V.current,xe=$.current[oe];de&&xe&&(de.style.width=`${xe.offsetWidth}px`,de.style.height=`${xe.offsetHeight}px`,de.style.transform=`translate(${xe.offsetLeft}px, ${xe.offsetTop}px)`),j.current&&s!=="success"&&(j.current.style.width=`${G.offsetWidth}px`)});return ae.observe(G),()=>ae.disconnect()},[oe,s]);let ce=(0,Re.useRef)(s);(0,Re.useEffect)(()=>{let G=ce.current;if(ce.current=s,s!==G){if(s==="verifying"&&W(_("aui.otp.verifying")),s==="success"&&W(u),s!=="error"){w(!1);return}w(!0),W(typeof c=="string"?c:_("aui.otp.errorShort")),Mm()||H.current?.animate([{transform:"none"},{transform:"translateX(-6px)"},{transform:"translateX(5px)"},{transform:"translateX(-3px)"},{transform:"translateX(2px)"},{transform:"none"}],{duration:420,easing:"ease-out"}),l&&(z(!0),J.current.push(window.setTimeout(()=>q(!0),700),window.setTimeout(()=>{q(!1),z(!1),Qe("",0,!1)},980)))}},[s]),(0,Re.useEffect)(()=>()=>J.current.forEach(clearTimeout),[]),(0,Re.useEffect)(()=>{if(I<=0){d&&C>0&&W(_("aui.otp.canResend"));return}let G=window.setTimeout(()=>F(ae=>ae-1),1e3);return()=>clearTimeout(G)},[I]);let ve=()=>{d?.(),F(C),W(_("aui.otp.newCode"))},Ne=[];for(let G=0;G<x;G++){se>0&&se<x&&G===se&&Ne.push((0,qe.jsx)("span",{className:"ui-otpc__sep"},"sep"));let ae=v[G];Ne.push((0,qe.jsx)("span",{ref:de=>{$.current[G]=de},className:"ui-otpc__box","data-filled":ae?"":void 0,style:{"--i":G},children:ae&&(0,qe.jsx)("span",{className:"ui-otpc__char",style:{animationDelay:`${he.current[G]??0}ms`},children:ae},Y.current[G])},G))}return(0,qe.jsxs)("div",{className:["ui-otpc",b].filter(Boolean).join(" "),"data-status":s,"data-error":Tt||void 0,"data-align":m,"data-disabled":f||void 0,children:[(0,qe.jsx)("style",{href:"ui-otp-input-clean",precedence:"default",children:Em}),(0,qe.jsx)("div",{className:"ui-otpc__field",children:(0,qe.jsxs)("div",{ref:H,className:"ui-otpc__slots",dir:"ltr","data-clearing":R||void 0,style:{"--n":x,"--sep-w":se>0&&se<x?"calc(var(--ui-otpc-gap) + 8px)":"0px"},children:[Ne,(0,qe.jsx)("span",{ref:V,className:"ui-otpc__ring","data-show":Ie||void 0,"aria-hidden":"true",children:(0,qe.jsx)("span",{className:"ui-otpc__caret","data-show":S&&!v[oe]&&!Ze||void 0})}),(0,qe.jsx)("span",{ref:j,className:"ui-otpc__pill","aria-hidden":"true",children:(0,qe.jsxs)("span",{ref:P,className:"ui-otpc__pill-inner",children:[(0,qe.jsx)("svg",{viewBox:"0 0 24 24",className:"ui-otpc__check","aria-hidden":"true",children:(0,qe.jsx)("path",{d:Is.check,pathLength:1})}),(0,qe.jsx)("span",{className:"ui-otpc__pill-text",title:u,children:u})]})}),(0,qe.jsx)("input",{ref:K,className:"ui-otpc__input",type:"text",value:v,inputMode:a?"numeric":"text",pattern:a?"[0-9]*":void 0,autoComplete:"one-time-code",autoCapitalize:a?"off":"characters",autoCorrect:"off",spellCheck:!1,enterKeyHint:"done","aria-label":`${h}, ${_(a?"aui.otp.digits":"aui.otp.characters",{count:x})}`,"aria-invalid":Tt||void 0,"aria-describedby":Tt?`${Z}-msg`:void 0,disabled:f,readOnly:me||T,onChange:G=>Ht(G.currentTarget),onPaste:Jt,onKeyDown:ea,onFocus:()=>{L(!0),requestAnimationFrame($a)},onBlur:()=>L(!1),onPointerUp:G=>xi(G.clientX),onSelect:G=>{let ae=G.currentTarget,de=oe<v.length?[oe,oe+1]:[oe,oe];(ae.selectionStart!==de[0]||ae.selectionEnd!==de[1])&&$a()}})]})}),(0,qe.jsx)("div",{className:"ui-otpc__msg","data-show":Tt||void 0,children:(0,qe.jsx)("div",{className:"ui-otpc__msg-inner",children:(0,qe.jsxs)("p",{id:`${Z}-msg`,className:"ui-otpc__msg-text",children:[(0,qe.jsx)("svg",{viewBox:"0 0 24 24",className:"ui-otpc__alert","aria-hidden":"true",children:(0,qe.jsx)("path",{d:Is.alert})}),(0,qe.jsx)("span",{children:c})]})})}),d&&(0,qe.jsxs)("div",{className:"ui-otpc__resend","data-hidden":s==="success"||void 0,children:[(0,qe.jsx)("span",{className:"ui-otpc__resend-q",children:_("aui.otp.didntGet")})," ",I>0?(0,qe.jsxs)("span",{className:"ui-otpc__swap ui-otpc__wait",children:[_("aui.otp.resendIn"),"\xA0",(0,qe.jsx)("span",{className:"ui-otpc__time",children:wm(I)})]},"wait"):(0,qe.jsx)("button",{type:"button",className:"ui-otpc__swap ui-otpc__resend-btn",onClick:ve,disabled:f||me,children:_("aui.otp.resend")},"go")]}),(0,qe.jsx)("span",{className:"ui-otpc__live","aria-live":"polite",children:O})]})}var Em=`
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
`;var Da=B(re(),1),ki=B(U(),1);function Xn({open:e,onClose:t,children:a,side:i="bottom",align:o="start",offset:r=10,anchor:n,title:s,description:c,width:l,focusOnOpen:u=!0,unstyled:d,className:p,style:m,role:f="dialog",ref:g,...h}){let b=(0,Da.useId)(),x=`${b}-title`,C=`${b}-desc`,y=(0,Da.useRef)(null),k=(0,Da.useRef)(t);k.current=t;let A=(0,Da.useRef)(!e);e||(A.current=!0);let v=()=>n?.current??y.current?.parentElement??null,N=S=>!!S&&(!!y.current?.contains(S)||!!v()?.contains(S));if((0,Da.useLayoutEffect)(()=>{let S=y.current;if(!e||!S)return;Sm(S);let L=()=>{let w=v();w&&Rm(S,w.getBoundingClientRect(),i,o,r)};L(),window.addEventListener("resize",L),window.addEventListener("scroll",L,!0);let E=typeof ResizeObserver>"u"?null:new ResizeObserver(L);return E?.observe(S),()=>{window.removeEventListener("resize",L),window.removeEventListener("scroll",L,!0),E?.disconnect(),Lm(S)}},[e,i,o,r]),(0,Da.useEffect)(()=>{let S=y.current;if(!e||!S)return;u&&A.current&&!S.contains(document.activeElement)&&(Am(S)??S).focus({preventScroll:!0});let L=Ds(v(),S),E=S.contains(document.activeElement),w=()=>E=!0,R=q=>E=!!q.relatedTarget&&S.contains(q.relatedTarget);return S.addEventListener("focusin",w),S.addEventListener("focusout",R),()=>{S.removeEventListener("focusin",w),S.removeEventListener("focusout",R),E&&Tm(L)}},[e]),(0,Da.useEffect)(()=>{if(!e)return;let S=w=>{N(w.target)||k.current()},L=w=>{if(w.key!=="Escape"||w.defaultPrevented)return;let R=w.target?.closest?.("[popover]");if(R&&R!==y.current&&y.current?.contains(R))return;w.preventDefault(),w.stopPropagation();let q=N(document.activeElement),T=Ds(v(),y.current);k.current(),q&&T?.focus({preventScroll:!0})},E=w=>{let R=w.relatedTarget;N(w.target)&&R&&!N(R)&&k.current()};return document.addEventListener("pointerdown",S,!0),window.addEventListener("keydown",L,!0),document.addEventListener("focusout",E),()=>{document.removeEventListener("pointerdown",S,!0),window.removeEventListener("keydown",L,!0),document.removeEventListener("focusout",E)}},[e]),!e)return null;let M=Wi(s)||Wi(c);return(0,ki.jsxs)("div",{...h,ref:S=>{y.current=S,typeof g=="function"?g(S):g&&(g.current=S)},className:["ui-popc",p].filter(Boolean).join(" "),"data-unstyled":d||void 0,role:f,"aria-labelledby":Wi(s)?x:h["aria-labelledby"],"aria-describedby":Wi(c)?C:h["aria-describedby"],tabIndex:-1,popover:"manual","data-side":i,"data-align":o,style:l!=null?{...m,width:l,maxWidth:"calc(100vw - 16px)"}:m,children:[(0,ki.jsx)("style",{href:"ui-popover-clean",precedence:"default",children:zm}),M&&(0,ki.jsxs)("div",{className:"ui-popc__head",children:[Wi(s)&&(0,ki.jsx)("p",{className:"ui-popc__title",id:x,children:s}),Wi(c)&&(0,ki.jsx)("p",{className:"ui-popc__desc",id:C,children:c})]}),a]})}var Wi=e=>e!=null&&typeof e!="boolean"&&e!=="",Am=e=>[...e.querySelectorAll("input, textarea, select, button, [href], [tabindex]")].find(t=>t.tabIndex>=0&&!t.disabled&&t.getClientRects().length>0);function Ds(e,t){if(!e)return null;if(e.matches("button, [href], input, [tabindex]"))return e;for(let a of e.querySelectorAll("button, [href], input, [tabindex]"))if(!t?.contains(a))return a;return null}var Tm=e=>window.setTimeout(()=>{let t=document.activeElement;e?.isConnected&&(!t||t===document.body)&&e.focus({preventScroll:!0})});function Sm(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function Lm(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function Rm(e,t,a,i,o){let n=document.documentElement.clientWidth||window.innerWidth,s=window.innerHeight;e.style.maxHeight="";let c=e.offsetWidth,l=e.offsetHeight,u={bottom:s-t.bottom-o-8,top:t.top-o-8,right:n-t.right-o-8,left:t.left-o-8},d={top:"bottom",bottom:"top",left:"right",right:"left"},p=a,m=i;u[p]<(p==="top"||p==="bottom"?l:c)&&u[d[p]]>u[p]&&(p=d[p]),(p==="left"||p==="right")&&u[p]<c&&(p=u.bottom>=u.top?"bottom":"top");let f,g;if(p==="top"||p==="bottom"){let h=Math.min(l,Math.max(120,u[p]));f=p==="bottom"?t.bottom+o:t.top-o-h,g=m==="start"?t.left:m==="end"?t.right-c:t.left+t.width/2-c/2,m==="start"&&g+c>n-8&&t.right-c>=8?(m="end",g=t.right-c):m==="end"&&g<8&&t.left+c<=n-8&&(m="start",g=t.left),g=Math.min(Math.max(8,g),n-8-c),l>h&&(e.style.maxHeight=`${h}px`)}else g=p==="right"?t.right+o:t.left-o-c,f=m==="start"?t.top:m==="end"?t.bottom-l:t.top+t.height/2-l/2,m==="start"&&f+l>s-8&&t.bottom-l>=8?(m="end",f=t.bottom-l):m==="end"&&f<8&&t.top+l<=s-8&&(m="start",f=t.top),f=Math.min(Math.max(8,f),Math.max(8,s-8-l)),l>s-16&&(e.style.maxHeight=`${s-16}px`);e.style.top=`${Math.round(f)}px`,e.style.left=`${Math.round(g)}px`,e.dataset.side=p,e.dataset.align=m}var zm=`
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
`;var ui=B(re(),1),vt=B(U(),1);function Bs({title:e=_("aui.gettingStarted"),steps:t,autoPlay:a=!1,interval:i=2200,onChange:o,className:r}){let[n,s]=(0,ui.useState)(()=>new Set(t.filter(h=>h.done).map(h=>h.id))),[c,l]=(0,ui.useState)(a),u=(0,ui.useRef)(new Set(t.map(h=>h.id))),d=t.map(h=>h.id).join("|");(0,ui.useEffect)(()=>{let h=t.filter(b=>!u.current.has(b.id));h.forEach(b=>u.current.add(b.id)),h.some(b=>b.done)&&s(b=>new Set([...b,...h.filter(x=>x.done).map(x=>x.id)]))},[d]);let p=t.length,m=t.filter(h=>n.has(h.id)).length,f=p?m/p:0,g=h=>{let b=new Set(n);b.has(h)?b.delete(h):b.add(h),s(b),o?.(t.map(x=>({...x,done:b.has(x.id)})))};return(0,ui.useEffect)(()=>{if(!c)return;let h=t.find(x=>!n.has(x.id)),b=window.setTimeout(()=>{h?g(h.id):s(new Set(t.filter(x=>x.done).map(x=>x.id)))},h?i:i*2);return()=>clearTimeout(b)},[c,n]),(0,vt.jsxs)("div",{className:["ui-progressc",r].filter(Boolean).join(" "),"data-complete":m===p||void 0,onPointerDown:()=>l(!1),onKeyDown:()=>l(!1),children:[(0,vt.jsx)("style",{href:"ui-progress-tracker-clean",precedence:"default",children:Pm}),(0,vt.jsxs)("div",{className:"ui-progressc__head",children:[(0,vt.jsx)("h3",{className:"ui-progressc__title",dir:"auto",title:e,children:e}),(0,vt.jsxs)("span",{className:"ui-progressc__count","aria-hidden":"true",children:[(0,vt.jsx)("span",{className:"ui-progressc__digit",children:$o.format(m)},m),"/",$o.format(p)]})]}),(0,vt.jsx)("div",{className:"ui-progressc__bar",role:"progressbar","aria-label":e,"aria-valuemin":0,"aria-valuemax":p,"aria-valuenow":m,"aria-valuetext":_("aui.progressDone",{count:$o.format(m),total:$o.format(p)}),children:(0,vt.jsx)("span",{className:"ui-progressc__fill",style:{transform:`scaleX(${f})`},children:(0,vt.jsx)("span",{className:"ui-progressc__shine"},m)})}),(0,vt.jsx)("ul",{className:"ui-progressc__list",children:t.map((h,b)=>{let x=n.has(h.id);return(0,vt.jsx)("li",{style:{animationDelay:`${180+Math.min(b,12)*90}ms`},children:(0,vt.jsxs)("button",{type:"button",role:"checkbox","aria-checked":x,className:"ui-progressc__step",onClick:()=>g(h.id),children:[(0,vt.jsx)("span",{className:"ui-progressc__check","aria-hidden":"true",children:(0,vt.jsx)("svg",{viewBox:"0 0 24 24",children:(0,vt.jsx)("path",{d:"M6.5 12.5l3.5 3.5 7.5-8",pathLength:1})})}),(0,vt.jsx)("span",{className:"ui-progressc__label",title:h.label||void 0,children:(0,vt.jsx)("span",{dir:"auto",children:h.label||"\xA0"})}),h.icon&&(0,vt.jsx)("span",{className:"ui-progressc__icon","aria-hidden":"true",children:h.icon})]})},h.id)})})]})}var $o=new Intl.NumberFormat("en"),Pm=`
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
`;var It=B(re(),1),li=B(U(),1);function Im({orientation:e="vertical",type:t="hover",fade:a=!1,maxHeight:i,viewportRef:o,onScroll:r,className:n,style:s,children:c,"aria-label":l,"aria-labelledby":u,ref:d,...p}){let m=(0,It.useRef)(null),f=(0,It.useRef)(null),g=(0,It.useRef)(null),h=(0,It.useRef)({y:null,x:null}),b=(0,It.useRef)(0),x=(0,It.useRef)(null),[C,y]=(0,It.useState)(!1),k=e!=="horizontal",A=e!=="vertical",v=(0,It.useCallback)(()=>{let T=f.current,z=m.current;if(!T||!z)return;let I=getComputedStyle(z),F=I.direction==="rtl",O=parseFloat(I.getPropertyValue("--ui-sac-fade"))||24,W={y:k&&T.scrollHeight-T.clientHeight>1,x:A&&T.scrollWidth-T.clientWidth>1};for(let K of["y","x"]){z.toggleAttribute(`data-scroll-${K}`,W[K]);let H=h.current[K],V=H?.parentElement;if(!W[K]||!H||!V)continue;let j=K==="y"?T.clientHeight:T.clientWidth,P=K==="y"?T.scrollHeight:T.scrollWidth,$=Math.abs(K==="y"?T.scrollTop:T.scrollLeft),J=K==="y"?V.clientHeight:V.clientWidth,Z=Math.max(Math.min(24,J),Math.round(J*j/P)),te=P-j>0?(J-Z)*Math.min($,P-j)/(P-j):0;K==="y"?(H.style.height=`${Z}px`,H.style.transform=`translate3d(0, ${te}px, 0)`):(H.style.width=`${Z}px`,H.style.transform=`translate3d(${F?-te:te}px, 0, 0)`);let Y=P-j-$;z.style.setProperty(`--ui-sac-${K}-start`,`${Math.min($,O)}px`),z.style.setProperty(`--ui-sac-${K}-end`,`${Math.min(Math.max(Y,0),O)}px`)}W.y||(z.style.setProperty("--ui-sac-y-start","0px"),z.style.setProperty("--ui-sac-y-end","0px")),W.x||(z.style.setProperty("--ui-sac-x-start","0px"),z.style.setProperty("--ui-sac-x-end","0px")),y(W.x||W.y)},[A,k]);(0,It.useLayoutEffect)(()=>{if(v(),typeof ResizeObserver>"u")return;let T=new ResizeObserver(()=>v());return f.current&&T.observe(f.current),g.current&&T.observe(g.current),()=>T.disconnect()},[v]),(0,It.useEffect)(()=>()=>window.clearTimeout(b.current),[]);let N=T=>{v();let z=m.current;z&&(z.setAttribute("data-scrolling",""),window.clearTimeout(b.current),b.current=window.setTimeout(()=>z.removeAttribute("data-scrolling"),800)),r?.(T)},M=T=>z=>{let I=f.current,F=h.current[T],O=F?.parentElement;if(z.button!==0||!I||!F||!O)return;z.preventDefault(),z.stopPropagation();let W=O.getBoundingClientRect(),K=T==="y"?W.height/(O.offsetHeight||1):W.width/(O.offsetWidth||1),H=T==="y"?O.clientHeight:O.clientWidth,V=T==="y"?F.offsetHeight:F.offsetWidth,j=T==="y"?I.scrollHeight-I.clientHeight:I.scrollWidth-I.clientWidth;x.current={axis:T,from:T==="y"?z.clientY:z.clientX,start:T==="y"?I.scrollTop:I.scrollLeft,per:j/Math.max(1,H-V)/(K||1)},F.setPointerCapture(z.pointerId),m.current?.setAttribute("data-dragging","")},S=T=>{let z=x.current,I=f.current;if(!z||!I)return;let F=((z.axis==="y"?T.clientY:T.clientX)-z.from)*z.per;z.axis==="y"?I.scrollTop=z.start+F:I.scrollLeft=z.start+F},L=()=>{x.current=null,m.current?.removeAttribute("data-dragging")},E=T=>z=>{let I=f.current,F=h.current[T];if(z.button!==0||!I||!F||z.target===F)return;z.preventDefault();let O=F.getBoundingClientRect(),W=T==="y"?z.clientY<O.top:getComputedStyle(I).direction==="rtl"?z.clientX>O.right:z.clientX<O.left,K=(T==="y"?I.clientHeight:I.clientWidth)*.9*(W?-1:1),H=T==="x"&&getComputedStyle(I).direction==="rtl"?-1:1,V=!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;I.scrollBy({[T==="y"?"top":"left"]:K*H,behavior:V?"smooth":"auto"})},w=(0,It.useCallback)(T=>{f.current=T,Fs(o,T)},[o]),R=(0,It.useCallback)(T=>{m.current=T,Fs(d,T)},[d]),q=T=>(0,li.jsx)("div",{className:"ui-sac__bar","data-axis":T,"aria-hidden":"true",onPointerDown:E(T),children:(0,li.jsx)("div",{className:"ui-sac__thumb",ref:z=>{h.current[T]=z},onPointerDown:M(T),onPointerMove:S,onPointerUp:L,onPointerCancel:L,onLostPointerCapture:L})});return(0,li.jsxs)("div",{ref:R,className:["ui-sac",n].filter(Boolean).join(" "),"data-orientation":e,"data-type":t,"data-fade":a?"":void 0,style:i!=null?{maxHeight:i,...s}:s,...p,children:[(0,li.jsx)("style",{href:"ui-scroll-area-clean",precedence:"default",children:Dm}),(0,li.jsx)("div",{ref:w,className:"ui-sac__viewport",tabIndex:C?0:void 0,role:l||u?"region":void 0,"aria-label":l,"aria-labelledby":u,onScroll:N,children:(0,li.jsx)("div",{ref:g,className:"ui-sac__content",children:c})}),k&&q("y"),A&&q("x")]})}function Fs(e,t){typeof e=="function"?e(t):e&&(e.current=t)}var Dm=`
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
`;var Ct=B(re(),1),sa=B(U(),1);function Zn({options:e,value:t,defaultValue:a,onChange:i,size:o="md",variant:r="buttons",fullWidth:n=!1,kind:s="radio",disabled:c=!1,"aria-label":l,"aria-labelledby":u,className:d}){let p=(0,Ct.useMemo)(()=>{let P=new Set;return(Array.isArray(e)?e:[]).filter($=>!$||$.value==null||P.has(String($.value))?!1:(P.add(String($.value)),!0))},[e]),m=o==="sm"||o==="lg"?o:"md",f=r==="tray"||r==="underline"?r:"buttons",[g,h]=(0,Ct.useState)(()=>a??p.find(P=>!P.disabled)?.value),b=t!==void 0?t:g,x=(0,Ct.useRef)(null),C=(0,Ct.useRef)(null),y=(0,Ct.useRef)(null),k=(0,Ct.useRef)(null),A=(0,Ct.useRef)(b);A.current=b;let v=(0,Ct.useRef)(!1),N=(0,Ct.useRef)(0),M=(0,Ct.useRef)(void 0),S=(0,Ct.useRef)(null),L=()=>Array.from(y.current?.querySelectorAll(":scope > .ui-segc__opt")??[]),E=p.findIndex(P=>P.value===b),w=E>=0?E:p.findIndex(P=>!P.disabled),R=P=>{let $=p.find(J=>J.value===P);!$||$.disabled||c||P===A.current||(A.current=P,t===void 0&&h(P),i?.(P))},q=()=>{let P=L();if(!P.length||!y.current)return;let $=getComputedStyle(P[0]),J=parseFloat($.paddingLeft)+parseFloat($.paddingRight),Z=P.map(te=>te.firstElementChild.offsetWidth+J);n?(y.current.style.setProperty("--ui-segc-min",`${Math.max(...Z)}px`),P.forEach(te=>te.style.width="")):P.forEach((te,Y)=>te.style.width=`${Z[Y]}px`)},T=P=>{let $=y.current,J=k.current;if(!$||!J)return;let Z=$.querySelector(":scope > .ui-segc__opt[data-active]");if(!Z||!Z.offsetWidth){J.style.opacity="0";return}let te=Z.offsetLeft,Y=Z.offsetWidth;if(f==="underline"){let rt=Z.firstElementChild;te+=rt.offsetLeft,Y=rt.offsetWidth}let he=!J.dataset.ready||!P&&!v.current,Xe=parseFloat(J.style.left)||0;!he&&te!==Xe&&(J.dataset.dir=te>Xe?"right":"left"),he&&(J.style.transition="none"),J.style.opacity="1",J.style.left=`${te}px`,J.style.right=`${$.clientWidth-te-Y}px`,he&&(J.dataset.ready="1",J.offsetWidth,J.style.transition="")},z=()=>{let P=C.current;if(!P)return;let $=P.scrollWidth-P.clientWidth;x.current?.toggleAttribute("data-overflow",$>1),P.style.setProperty("--ui-segc-fade-l",P.scrollLeft>1?"24px":"0px"),P.style.setProperty("--ui-segc-fade-r",P.scrollLeft<$-1?"24px":"0px")},I=P=>{let $=C.current,J=y.current,Z=J?.querySelector(":scope > .ui-segc__opt[data-active]");if(!$||!J||!Z||$.scrollWidth<=$.clientWidth+1)return;let te=J.offsetLeft+Z.offsetLeft-($.clientWidth-Z.offsetWidth)/2;$.scrollTo({left:Math.max(0,te),behavior:P?"smooth":"auto"})};(0,Ct.useLayoutEffect)(()=>{let P=y.current,$=C.current;if(!P||!$)return;let J=()=>{q(),T(!1),z()};J();let Z=requestAnimationFrame(()=>x.current?.setAttribute("data-ready","")),te=0,Y=new ResizeObserver(()=>{cancelAnimationFrame(te),te=requestAnimationFrame(J)});return Y.observe($),Y.observe(P),P.querySelectorAll(".ui-segc__opt, .ui-segc__content").forEach(he=>Y.observe(he)),()=>{Y.disconnect(),cancelAnimationFrame(te),cancelAnimationFrame(Z)}},[p.length,n,f,m]),(0,Ct.useLayoutEffect)(()=>{if(M.current===b)return;let P=M.current===void 0;M.current=b,P||(v.current=!0,clearTimeout(N.current),N.current=window.setTimeout(()=>v.current=!1,240)),T(!P),I(!P);let $=y.current;!P&&$&&$.contains(document.activeElement)&&L()[E]?.focus({preventScroll:!0})},[b]),(0,Ct.useEffect)(()=>()=>clearTimeout(N.current),[]);let F=P=>{let $=p.filter(he=>!he.disabled);if(!$.length||c)return;let J=s==="radio"?["ArrowLeft","ArrowUp"]:["ArrowLeft"],Z=s==="radio"?["ArrowRight","ArrowDown"]:["ArrowRight"],te=$.findIndex(he=>he.value===A.current),Y;J.includes(P.key)?Y=$[(te-1+$.length)%$.length]:Z.includes(P.key)?Y=$[(te+1)%$.length]:P.key==="Home"?Y=$[0]:P.key==="End"&&(Y=$[$.length-1]),Y&&(P.preventDefault(),R(Y.value),L()[p.indexOf(Y)]?.focus())},O=P=>{let $=-1,J=1/0;return L().forEach((Z,te)=>{let Y=Z.getBoundingClientRect(),he=P<Y.left?Y.left-P:P>Y.right?P-Y.right:0;he<J&&(J=he,$=te)}),p[$]},W=()=>{S.current=null,x.current?.removeAttribute("data-pressed")},K=P=>{if(c||P.button!==0)return;let $=O(P.clientX);if(!$||$.disabled)return;let J=P.pointerType==="touch",Z=!J||$.value===A.current;if(S.current={id:P.pointerId,touch:J,drag:Z,x:P.clientX,moved:!1},Z&&x.current?.setAttribute("data-pressed",""),!J){R($.value);try{P.currentTarget.setPointerCapture(P.pointerId)}catch{}}},H=P=>{let $=S.current;if(!$||$.id!==P.pointerId||!$.moved&&Math.abs(P.clientX-$.x)<($.touch?8:3)||($.moved=!0,!$.drag))return;let J=O(P.clientX);J&&!J.disabled&&R(J.value)},V=P=>{let $=S.current;if(!(!$||$.id!==P.pointerId)){if($.touch&&!$.moved){let J=O(P.clientX);J&&R(J.value)}W()}},j=s==="tabs";return(0,sa.jsxs)("div",{ref:x,className:["ui-segc",d].filter(Boolean).join(" "),"data-size":m,"data-variant":f,"data-full":n||void 0,"data-disabled":c||void 0,children:[(0,sa.jsx)("style",{href:"ui-segmented-control-clean",precedence:"default",children:Fm}),(0,sa.jsx)("div",{ref:C,className:"ui-segc__scroller",onScroll:z,children:(0,sa.jsxs)("div",{ref:y,className:"ui-segc__track",role:j?"tablist":"radiogroup","aria-label":l,"aria-labelledby":u,"aria-disabled":c||void 0,"aria-orientation":j?"horizontal":void 0,onKeyDown:F,onPointerDown:K,onPointerMove:H,onPointerUp:V,onPointerCancel:W,onLostPointerCapture:W,children:[(0,sa.jsx)("span",{ref:k,className:"ui-segc__pill","aria-hidden":"true"}),p.map((P,$)=>{let J=$===E,Z=P.label??(P.icon?null:String(P.value)),te=Bm(P.count);return(0,sa.jsx)("button",{type:"button",className:"ui-segc__opt",role:j?"tab":"radio","aria-checked":j?void 0:J,"aria-selected":j?J:void 0,"aria-controls":j?P.controls:void 0,"aria-label":P.ariaLabel,"data-active":J||void 0,disabled:P.disabled||c,tabIndex:$===w?0:-1,onClick:()=>R(P.value),children:(0,sa.jsxs)("span",{className:"ui-segc__content",children:[P.icon&&(0,sa.jsx)("span",{className:"ui-segc__icon",onErrorCapture:Y=>Y.target.style.visibility="hidden",children:P.icon}),Z!=null&&(0,sa.jsx)("span",{className:"ui-segc__label",dir:"auto",children:Z}),te!=null&&te!==""&&(0,sa.jsx)("span",{className:"ui-segc__count",children:te},String(te)),P.badge!=null&&(0,sa.jsx)("span",{className:"ui-segc__badge",children:P.badge})]})},String(P.value))})]})})]})}var Bm=e=>typeof e=="number"?Number.isFinite(e)?e.toLocaleString(Ke()):null:e,Fm=`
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
`;var _a=B(U(),1);function Hm({orientation:e="horizontal",decorative:t=!0,label:a,className:i,...o}){let r=e==="vertical",n=!r&&a!=null&&a!==!1&&a!=="",s=n&&(typeof a=="string"||typeof a=="number")?String(a):void 0,c=t?n?{}:{role:"none"}:{role:"separator","aria-orientation":r?"vertical":void 0,"aria-label":s};return(0,_a.jsxs)(_a.Fragment,{children:[(0,_a.jsx)("style",{href:"ui-separator-clean",precedence:"default",children:Om}),(0,_a.jsx)("div",{className:["ui-sepc",i].filter(Boolean).join(" "),"data-orientation":r?"vertical":"horizontal","data-label":n?"":void 0,...c,...o,children:n&&(0,_a.jsxs)(_a.Fragment,{children:[(0,_a.jsx)("span",{className:"ui-sepc__line","aria-hidden":"true"}),(0,_a.jsx)("span",{className:"ui-sepc__label",children:a}),(0,_a.jsx)("span",{className:"ui-sepc__line","aria-hidden":"true"})]})})]})}var Om=`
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
`;var Ka=B(U(),1);function Qn({width:e="100%",height:t=12,radius:a,line:i,className:o,style:r,...n}){let s=(0,Ka.jsx)("span",{...i?{}:n,className:["ui-sklc",i?null:o].filter(Boolean).join(" "),style:{width:e,height:t,borderRadius:a,...i?null:r},"aria-hidden":"true"});return(0,Ka.jsxs)(Ka.Fragment,{children:[(0,Ka.jsx)("style",{href:"ui-skeleton-clean",precedence:"default",children:Hs}),i?(0,Ka.jsx)("span",{...n,className:["ui-sklc__line",o].filter(Boolean).join(" "),style:{height:i===!0?"1lh":i,...r},"aria-hidden":"true",children:s}):s]})}function qm({label:e=_("aui.loading"),className:t,children:a,...i}){return(0,Ka.jsxs)("div",{...i,className:["ui-sklc-loading",t].filter(Boolean).join(" "),role:"status","aria-busy":"true","aria-label":e,children:[(0,Ka.jsx)("style",{href:"ui-skeleton-clean",precedence:"default",children:Hs}),a]})}var Hs=`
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
`;var Os=B(re(),1),wa=B(U(),1);function Jn({label:e,description:t,placement:a="start",size:i="md",className:o,id:r,disabled:n,ref:s,"aria-describedby":c,...l}){let u=(0,Os.useId)(),d=r??`${u}-input`,p=`${u}-desc`;return(0,wa.jsxs)("div",{className:["ui-swc",o].filter(Boolean).join(" "),"data-placement":a==="end"?"end":"start","data-size":i==="sm"?"sm":"md","data-disabled":n||void 0,children:[(0,wa.jsx)("style",{href:"ui-switch-clean",precedence:"default",children:$m}),(0,wa.jsxs)("label",{className:"ui-swc__row",htmlFor:d,children:[(0,wa.jsxs)("span",{className:"ui-swc__control",children:[(0,wa.jsx)("input",{...l,ref:s,id:d,type:"checkbox",role:"switch",className:"ui-swc__input",disabled:n,"aria-describedby":[c,t?p:null].filter(Boolean).join(" ")||void 0}),(0,wa.jsx)("span",{className:"ui-swc__track","aria-hidden":"true",children:(0,wa.jsx)("span",{className:"ui-swc__thumb"})})]}),(e!=null||t!=null)&&(0,wa.jsxs)("span",{className:"ui-swc__text",children:[e!=null&&(0,wa.jsx)("span",{className:"ui-swc__label",children:e}),t!=null&&(0,wa.jsx)("span",{className:"ui-swc__desc",id:p,children:t})]})]})]})}var $m=`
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
`;var ka=B(re(),1),xt=B(U(),1);function qs({value:e,defaultValue:t=[],onChange:a,label:i,hint:o,error:r,optional:n=!1,placeholder:s=_("aui.tag.add"),validate:c,normalize:l=C=>C.trim(),splitOnSpace:u=!1,max:d,avatar:p=!1,disabled:m=!1,name:f,id:g,className:h,"aria-label":b,ref:x}){let C=(0,ka.useId)(),y=g??`${C}-input`,k=`${C}-label`,A=`${C}-message`,v=`${C}-live`,[N,M]=(0,ka.useState)(t),S=e??N,[L,E]=(0,ka.useState)(""),[w,R]=(0,ka.useState)(""),[q,T]=(0,ka.useState)(!1),[z,I]=(0,ka.useState)(null),[F,O]=(0,ka.useState)(""),W=(0,ka.useRef)(null),K=(0,ka.useRef)(null),H=d!=null&&S.length>=d,V=r!=null&&typeof r!="boolean"&&r!==""?r:w||null,j=!!r||!!w,P=V??(o!=null&&typeof o!="boolean"&&o!==""?o:null),$=u?/[\s,;]+/:/[,;\n]+/,J=oe=>{e===void 0&&M(oe),a?.(oe)},Z=(oe,se="")=>{let me=oe.split($).map(l).filter(Boolean);if(!me.length){E(se);return}let Ze=[],Tt=[],Ie="";for(let Qe of me){let Ht=c?c(Qe):!0;Ht!==!0?(Tt.push(Qe),Ie||(Ie=Ht)):S.includes(Qe)||Ze.includes(Qe)?I({tag:Qe,n:Date.now()}):d!=null&&S.length+Ze.length>=d?(Tt.push(Qe),Ie||(Ie=_("aui.tag.upTo",{max:d}))):Ze.push(Qe)}Ze.length&&(J([...S,...Ze]),O(Ze.length===1?_("aui.tag.added",{tag:Ze[0]}):_("aui.tag.addedMany",{count:Ze.length}))),E([Tt.join(u?" ":", "),se].filter(Boolean).join(u?" ":", ")),R(Ie)},te=(oe,se=!0)=>{J(S.filter(me=>me!==oe)),O(_("aui.tag.removed",{tag:oe})),se&&W.current?.focus()},Y=()=>[...K.current?.querySelectorAll(".ui-tagc__chip")??[]],he=oe=>{if(oe.nativeEvent.isComposing)return;let se=oe.key===","||oe.key===";"||u&&oe.key===" ";if((oe.key==="Enter"||oe.key==="Tab"||se)&&L.trim()){oe.preventDefault(),Z(L);return}if(se){oe.preventDefault();return}if(oe.key==="Backspace"&&!L&&S.length){oe.preventDefault(),q?(te(S[S.length-1]),T(!1)):T(!0);return}if(oe.key==="ArrowLeft"&&oe.currentTarget.selectionStart===0&&S.length){oe.preventDefault(),Y().at(-1)?.focus();return}oe.key==="Escape"&&L&&(oe.preventDefault(),E(""),R("")),T(!1)},Xe=(oe,se)=>{let me=Y();if(oe.key==="ArrowLeft")oe.preventDefault(),me[Math.max(0,se-1)]?.focus();else if(oe.key==="ArrowRight")oe.preventDefault(),se+1<me.length?me[se+1].focus():W.current?.focus();else if(oe.key==="Backspace"||oe.key==="Delete"){oe.preventDefault();let Ze=me[se+1]??null;te(S[se],!1),window.setTimeout(()=>Ze&&Ze.isConnected?Ze.focus():W.current?.focus())}},rt=oe=>{let se=oe.clipboardData.getData("text");$.test(se.trim())&&(oe.preventDefault(),Z(L+(L?u?" ":",":"")+se))};return(0,xt.jsxs)("div",{className:["ui-tagc",h].filter(Boolean).join(" "),"data-invalid":j||void 0,"data-disabled":m||void 0,children:[(0,xt.jsx)("style",{href:"ui-tag-input-clean",precedence:"default",children:Wm}),i!=null&&(0,xt.jsxs)("div",{className:"ui-tagc__head",children:[(0,xt.jsx)("label",{className:"ui-tagc__label",id:k,htmlFor:y,children:i}),n&&(0,xt.jsx)("span",{className:"ui-tagc__optional",children:_("aui.optional")})]}),(0,xt.jsxs)("div",{ref:K,className:"ui-tagc__box",onPointerDown:oe=>{oe.target===oe.currentTarget&&(oe.preventDefault(),W.current?.focus())},children:[S.map((oe,se)=>(0,xt.jsxs)("span",{className:"ui-tagc__chip",tabIndex:-1,title:oe,"data-armed":q&&se===S.length-1||void 0,"data-flash":z?.tag===oe?z.n:void 0,onKeyDown:me=>Xe(me,se),onAnimationEnd:me=>me.animationName==="ui-tagc-flash"&&I(null),children:[p&&(0,xt.jsx)("span",{className:"ui-tagc__avatar","aria-hidden":"true",children:(Array.from(oe)[0]??"").toUpperCase()}),(0,xt.jsx)("span",{className:"ui-tagc__text",children:oe}),!m&&(0,xt.jsx)("button",{type:"button",className:"ui-tagc__remove",tabIndex:-1,"aria-label":_("aui.tag.remove",{tag:oe}),onPointerDown:me=>me.preventDefault(),onClick:()=>te(oe),children:(0,xt.jsx)("svg",{viewBox:"0 0 12 12",width:"10",height:"10","aria-hidden":"true",children:(0,xt.jsx)("path",{d:"M3 3l6 6M9 3l-6 6"})})})]},oe)),(0,xt.jsx)("input",{ref:oe=>{W.current=oe,typeof x=="function"?x(oe):x&&(x.current=oe)},id:y,className:"ui-tagc__input",value:L,placeholder:H?"":S.length?_("aui.tag.addMore"):s,disabled:m||H,dir:"auto",autoComplete:"off",spellCheck:!1,"aria-label":b,"aria-invalid":j||void 0,"aria-describedby":[P?A:null,v].filter(Boolean).join(" "),onChange:oe=>{let se=oe.target.value;T(!1),w&&R("");let me=se.split($);me.length>1?Z(me.slice(0,-1).join(","),me[me.length-1]):E(se)},onKeyDown:he,onPaste:rt,onBlur:()=>{T(!1),L.trim()&&Z(L)}})]}),f&&S.map(oe=>(0,xt.jsx)("input",{type:"hidden",name:f,value:oe},oe)),(P||d!=null)&&(0,xt.jsxs)("div",{className:"ui-tagc__foot",children:[P&&(0,xt.jsx)("p",{className:"ui-tagc__message",id:A,"aria-live":V?"polite":void 0,children:P},V?"error":"hint"),d!=null&&(0,xt.jsxs)("span",{className:"ui-tagc__count","data-full":H||void 0,children:[S.length,"/",d]})]}),(0,xt.jsx)("span",{className:"ui-tagc__sr",id:v,role:"status",children:F})]})}var Wm=`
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
`;var Gt=B(re(),1),yt=B(U(),1);function $s({label:e,hint:t,error:a,optional:i=!1,counter:o=!1,minRows:r=3,maxRows:n=10,expandable:s=!1,expandedRows:c=16,expanded:l,onExpandedChange:u,onSubmitShortcut:d,className:p,inputClassName:m,id:f,value:g,defaultValue:h,onChange:b,onKeyDown:x,disabled:C,readOnly:y,maxLength:k,ref:A,"aria-describedby":v,...N}){let M=(0,Gt.useId)(),S=f??`${M}-input`,L=`${M}-message`,E=`${M}-count`,w=(0,Gt.useRef)(null),[R,q]=(0,Gt.useState)(String(h??"")),T=g!=null?String(g):R,[z,I]=(0,Gt.useState)(!1),F=s&&(l??z),[O,W]=(0,Gt.useState)(!1),K=(0,Gt.useRef)(0);(0,Gt.useEffect)(()=>()=>window.clearTimeout(K.current),[]);let H=!!a||N["aria-invalid"]===!0||N["aria-invalid"]==="true",V=Wo(a)?a:Wo(t)?t:null,j=o&&typeof k=="number",P=e==null&&!N["aria-label"]&&!N["aria-labelledby"]&&typeof N.placeholder=="string"?N.placeholder:void 0,$=()=>{let Z=w.current;if(!Z)return;let te=getComputedStyle(Z),Y=parseFloat(te.lineHeight)||20,he=parseFloat(te.paddingTop)+parseFloat(te.paddingBottom),Xe=(F?Math.max(c,r):r)*Y+he,rt=(F?Math.max(c,n):Math.max(n,r))*Y+he,oe=Z.style.height;Z.style.height="auto";let se=Z.scrollHeight,me=Math.min(Math.max(se,Xe),rt);Z.style.height=oe,Z.offsetHeight,Z.style.height=`${me}px`,Z.style.overflowY=se>rt+1?"auto":"hidden"};(0,Gt.useLayoutEffect)($,[T,F,r,n,c]),(0,Gt.useEffect)(()=>{let Z=w.current;if(!Z||typeof ResizeObserver>"u")return;let te=Z.clientWidth,Y=new ResizeObserver(()=>{Z.clientWidth!==te&&(te=Z.clientWidth,$())}),he=window.matchMedia("(pointer: coarse)");return he.addEventListener("change",$),Y.observe(Z),()=>{Y.disconnect(),he.removeEventListener("change",$)}}),(0,Gt.useEffect)(()=>{let Z=w.current?.form;if(!Z||g!==void 0)return;let te=()=>window.setTimeout(()=>q(w.current?.value??""));return Z.addEventListener("reset",te),()=>Z.removeEventListener("reset",te)},[g]);let J=()=>{let Z=!F;W(!0),window.clearTimeout(K.current),K.current=window.setTimeout(()=>W(!1),320),l===void 0&&I(Z),u?.(Z)};return(0,yt.jsxs)("div",{className:["ui-tac",p].filter(Boolean).join(" "),"data-invalid":H||void 0,"data-disabled":C||void 0,"data-readonly":y||void 0,"data-expandable":s||void 0,children:[(0,yt.jsx)("style",{href:"ui-text-area-clean",precedence:"default",children:Um}),e!=null&&(0,yt.jsxs)("div",{className:"ui-tac__head",children:[(0,yt.jsx)("label",{className:"ui-tac__label",htmlFor:S,children:e}),i&&(0,yt.jsx)("span",{className:"ui-tac__optional",children:_("aui.optional")})]}),(0,yt.jsxs)("div",{className:"ui-tac__box",children:[(0,yt.jsx)("textarea",{...N,ref:Z=>{w.current=Z,typeof A=="function"?A(Z):A&&(A.current=Z)},id:S,className:["ui-tac__input",m].filter(Boolean).join(" "),rows:r,value:g,defaultValue:h,disabled:C,readOnly:y,maxLength:k,dir:N.dir??"auto","aria-label":N["aria-label"]??P,"aria-invalid":H||void 0,"aria-describedby":[v,V?L:null,j?E:null].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":d?"Meta+Enter Control+Enter":N["aria-keyshortcuts"],"data-gliding":O||void 0,onChange:Z=>{g===void 0&&q(Z.target.value),b?.(Z)},onKeyDown:Z=>{d&&Z.key==="Enter"&&(Z.metaKey||Z.ctrlKey)&&!Z.nativeEvent.isComposing&&(Z.preventDefault(),d(Z.currentTarget.value)),x?.(Z)}}),s&&!C&&(0,yt.jsx)("button",{type:"button",className:"ui-tac__expand","aria-label":F?_("aui.lessRoom"):_("aui.moreRoom"),"aria-pressed":F,"aria-controls":S,onClick:J,children:(0,yt.jsx)("span",{className:"ui-tac__swap",children:F?(0,yt.jsx)(jm,{}):(0,yt.jsx)(Vm,{})},F?"less":"more")})]}),(V||j)&&(0,yt.jsxs)("div",{className:"ui-tac__foot",children:[(0,yt.jsx)("p",{className:"ui-tac__message",id:L,dir:"auto","aria-live":Wo(a)?"polite":void 0,children:V},Wo(a)?"error":"hint"),j&&(0,yt.jsxs)("span",{className:"ui-tac__count",id:E,"data-full":T.length===k||void 0,"data-over":T.length>k||void 0,children:[T.length.toLocaleString(Ke()),"/",k.toLocaleString(Ke())]})]})]})}var Wo=e=>e!=null&&typeof e!="boolean"&&e!=="";function Vm(){return(0,yt.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,yt.jsx)("path",{d:"M16.5 3h4.5v4.5M21 3l-6 6M7.5 21H3v-4.5M3 21l6-6"})})}function jm(){return(0,yt.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,yt.jsx)("path",{d:"M14.5 5v4.5H19M14.5 9.5 20 4M9.5 19v-4.5H5M9.5 14.5 4 20"})})}var Um=`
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
`;var Na=B(re(),1),Ce=B(U(),1);function Ws({label:e,hint:t,error:a,prefix:i,suffix:o,size:r="md",optional:n=!1,clearable:s=!1,copyable:c=!1,counter:l=!1,onClear:u,onKeyDown:d,className:p,inputClassName:m,id:f,type:g="text",value:h,defaultValue:b,onChange:x,disabled:C,readOnly:y,maxLength:k,ref:A,"aria-describedby":v,...N}){let M=(0,Na.useId)(),S=f??`${M}-input`,L=`${M}-message`,E=`${M}-count`,w=(0,Na.useRef)(null),[R,q]=(0,Na.useState)(String(b??"")),T=h!=null?String(h):R,z=g==="password",[I,F]=(0,Na.useState)(!1),[O,W]=(0,Na.useState)(!1),K=(0,Na.useRef)(0);(0,Na.useEffect)(()=>()=>window.clearTimeout(K.current),[]);let H=!!a||N["aria-invalid"]===!0||N["aria-invalid"]==="true",V=Vo(a)?a:Vo(t)?t:null,j=l&&typeof k=="number",P=e==null&&!N["aria-label"]&&!N["aria-labelledby"]&&typeof N.placeholder=="string"?N.placeholder:void 0;(0,Na.useEffect)(()=>{let Y=w.current?.form;if(!Y||h!==void 0)return;let he=()=>window.setTimeout(()=>q(w.current?.value??""));return Y.addEventListener("reset",he),()=>Y.removeEventListener("reset",he)},[h]);let $=s&&!C&&!y&&T.length>0,J=Km.includes(r)?r:"md",Z=()=>{let Y=w.current;Y&&(Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set?.call(Y,""),Y.dispatchEvent(new Event("input",{bubbles:!0})),Y.focus(),u?.())},te=async()=>{try{await navigator.clipboard.writeText(T)}catch{w.current?.select();return}W(!0),window.clearTimeout(K.current),K.current=window.setTimeout(()=>W(!1),1600)};return(0,Ce.jsxs)("div",{className:["ui-tfc",p].filter(Boolean).join(" "),"data-size":J,"data-invalid":H||void 0,"data-disabled":C||void 0,"data-readonly":y||void 0,children:[(0,Ce.jsx)("style",{href:"ui-text-field-clean",precedence:"default",children:Jm}),e!=null&&(0,Ce.jsxs)("div",{className:"ui-tfc__head",children:[(0,Ce.jsx)("label",{className:"ui-tfc__label",htmlFor:S,children:e}),n&&(0,Ce.jsx)("span",{className:"ui-tfc__optional",children:_("aui.optional")})]}),(0,Ce.jsxs)("div",{className:"ui-tfc__box",onPointerDown:Y=>{Y.target===w.current||Y.target.closest("button")||(Y.preventDefault(),w.current?.focus())},children:[i!=null&&(0,Ce.jsx)("span",{className:"ui-tfc__affix","data-side":"start",children:typeof i=="string"?(0,Ce.jsx)("span",{className:"ui-tfc__affix-text",children:i}):i}),(0,Ce.jsx)("input",{...N,ref:Y=>{w.current=Y,typeof A=="function"?A(Y):A&&(A.current=Y)},id:S,className:["ui-tfc__input",m].filter(Boolean).join(" "),type:z&&I?"text":g,value:h,defaultValue:b,disabled:C,readOnly:y,maxLength:k,"aria-label":N["aria-label"]??P,"aria-invalid":H||void 0,"aria-describedby":[v,V?L:null,j?E:null].filter(Boolean).join(" ")||void 0,dir:N.dir??"auto","data-revealed":z?I?"true":"false":void 0,onKeyDown:Y=>{Y.key==="Escape"&&$&&(Y.preventDefault(),Z()),d?.(Y)},onChange:Y=>{h===void 0&&q(Y.target.value),x?.(Y)}}),o!=null&&(0,Ce.jsx)("span",{className:"ui-tfc__affix","data-side":"end",children:o}),$&&(0,Ce.jsx)("button",{type:"button",className:"ui-tfc__action","aria-label":_("aui.clear"),tabIndex:-1,onClick:Z,children:(0,Ce.jsx)(Gm,{})}),z&&!C&&(0,Ce.jsx)("button",{type:"button",className:"ui-tfc__action","aria-label":I?_("aui.hidePassword"):_("aui.showPassword"),"aria-pressed":I,onClick:()=>F(Y=>!Y),children:(0,Ce.jsx)("span",{className:"ui-tfc__swap",children:I?(0,Ce.jsx)(Xm,{}):(0,Ce.jsx)(Ym,{})},I?"hide":"show")}),c&&(0,Ce.jsx)("button",{type:"button",className:"ui-tfc__action","data-copied":O||void 0,"aria-label":O?_("aui.copied"):_("aui.copy"),onClick:te,disabled:C||!T,children:(0,Ce.jsx)("span",{className:"ui-tfc__swap",children:O?(0,Ce.jsx)(Qm,{}):(0,Ce.jsx)(Zm,{})},O?"done":"copy")}),c&&(0,Ce.jsx)("span",{className:"ui-tfc__sr",role:"status",children:O?_("aui.copied"):""})]}),(V||j)&&(0,Ce.jsxs)("div",{className:"ui-tfc__foot",children:[(0,Ce.jsx)("p",{className:"ui-tfc__message",id:L,dir:"auto","aria-live":Vo(a)?"polite":void 0,children:V},Vo(a)?"error":"hint"),j&&(0,Ce.jsxs)("span",{className:"ui-tfc__count",id:E,"data-full":T.length===k||void 0,"data-over":T.length>k||void 0,children:[T.length,"/",k]})]})]})}var Km=["sm","md","lg"],Vo=e=>e!=null&&typeof e!="boolean"&&e!=="";function Gm(){return(0,Ce.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"currentColor","aria-hidden":"true",children:(0,Ce.jsx)("path",{d:"M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm3.53 12.22a.75.75 0 1 1-1.06 1.06L12 13.06l-2.47 2.47a.75.75 0 0 1-1.06-1.06L10.94 12 8.47 9.53a.75.75 0 0 1 1.06-1.06L12 10.94l2.47-2.47a.75.75 0 1 1 1.06 1.06L13.06 12l2.47 2.47Z"})})}function Ym(){return(0,Ce.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,Ce.jsx)("path",{d:"M21.544 11.045C21.848 11.471 22 11.685 22 12c0 .316-.152.529-.456.955C20.178 14.871 16.689 19 12 19c-4.69 0-8.178-4.13-9.544-6.045C2.152 12.529 2 12.315 2 12c0-.316.152-.529.456-.955C3.822 9.129 7.311 5 12 5c4.69 0 8.178 4.13 9.544 6.045Z"}),(0,Ce.jsx)("path",{d:"M15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z"})]})}function Xm(){return(0,Ce.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,Ce.jsx)("path",{d:"M19.439 15.439c.996-.91 1.719-1.82 2.105-2.36.304-.426.456-.64.456-.955 0-.316-.152-.529-.456-.955C20.178 9.253 16.689 5.124 12 5.124c-.908 0-1.77.155-2.582.418M6.74 6.869c-2.09 1.267-3.6 3.083-4.284 4.04-.304.426-.456.64-.456.955 0 .316.152.529.456.955C3.822 14.735 7.311 18.864 12 18.864c2.008 0 3.786-.757 5.26-1.746"}),(0,Ce.jsx)("path",{d:"M9.858 10a2.98 2.98 0 0 0-.858 2.124 3 3 0 0 0 5.124 2.12M3 3l18 18"})]})}function Zm(){return(0,Ce.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,Ce.jsx)("path",{d:"M9 15c0-2.828 0-4.243.879-5.121C10.757 9 12.172 9 15 9h1c2.828 0 4.243 0 5.121.879C22 10.757 22 12.172 22 15v1c0 2.828 0 4.243-.879 5.121C20.243 22 18.828 22 16 22h-1c-2.828 0-4.243 0-5.121-.879C9 20.243 9 18.828 9 16v-1Z"}),(0,Ce.jsx)("path",{d:"M17 9c-.003-2.957-.047-4.489-.908-5.538a4 4 0 0 0-.554-.554C14.43 2 12.788 2 9.5 2c-3.287 0-4.931 0-6.038.908a4 4 0 0 0-.554.554C2 4.57 2 6.212 2 9.5c0 3.287 0 4.931.908 6.038a4 4 0 0 0 .554.554c1.05.86 2.58.906 5.538.908"})]})}function Qm(){return(0,Ce.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Ce.jsx)("path",{className:"ui-tfc__check",d:"M5 12.5 9.5 17 19 7",pathLength:1})})}var Jm=`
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
`;var ct=B(re(),1),Ba=B(U(),1),ef=300,tf=120,Ga={current:null,warmUntil:0};function Vs({content:e,shortcut:t,children:a,side:i="top",align:o="center",offset:r=10,delay:n=500,disabled:s,open:c,onOpenChange:l,className:u}){let d=(0,ct.useId)(),p=`${d}-tip`,m=`${d}-keys`,f=(0,ct.useRef)(null),g=(0,ct.useRef)(null),h=(0,ct.useRef)(0),b=(0,ct.useRef)(!1),[x,C]=(0,ct.useState)(!1),[y,k]=(0,ct.useState)(!1),[A,v]=(0,ct.useState)(!1),N=e==null||typeof e=="boolean"||e==="",M=!s&&!N&&(c??x),S=(0,ct.useRef)(()=>{});S.current=F=>{window.clearTimeout(h.current),c===void 0&&C(F),F!==M&&l?.(F)};let L=(0,ct.useRef)({close:()=>S.current(!1)}),E=F=>{window.clearTimeout(h.current);let O=f.current;if(s||N||b.current||!O||O.getAttribute("aria-expanded")==="true")return;let W=Ga.current&&Ga.current!==L.current||Date.now()<Ga.warmUntil;F||W?(k(!!W),S.current(!0)):h.current=window.setTimeout(()=>{k(!1),S.current(!0)},Math.max(0,n))},w=(F=!1)=>{window.clearTimeout(h.current),F?h.current=window.setTimeout(()=>S.current(!1),tf):S.current(!1)};if((0,ct.useEffect)(()=>{if(!M)return;let F=L.current;Ga.current&&Ga.current!==F&&Ga.current.close(),Ga.current=F;let O=f.current,W=(O?.getAttribute("aria-label")||O?.textContent||"").trim();return v(typeof e=="string"&&e.trim()===W),()=>{Ga.current===F&&(Ga.current=null,Ga.warmUntil=Date.now()+ef)}},[M]),(0,ct.useEffect)(()=>()=>window.clearTimeout(h.current),[]),(0,ct.useLayoutEffect)(()=>{let F=g.current;if(!M||!F)return;af(F);let O=()=>{let K=f.current;K&&nf(F,K,i,o,r)};O(),window.addEventListener("resize",O),window.addEventListener("scroll",O,!0);let W=typeof ResizeObserver>"u"?null:new ResizeObserver(O);return W?.observe(F),()=>{window.removeEventListener("resize",O),window.removeEventListener("scroll",O,!0),W?.disconnect(),of(F)}},[M,i,o,r]),(0,ct.useEffect)(()=>{if(!M)return;let F=O=>{O.key!=="Escape"||O.defaultPrevented||(O.preventDefault(),O.stopPropagation(),b.current=!0,S.current(!1))};return window.addEventListener("keydown",F,!0),()=>window.removeEventListener("keydown",F,!0)},[M]),!(0,ct.isValidElement)(a))return(0,Ba.jsx)(Ba.Fragment,{children:a});let R=a.props,q=(F,O)=>R[F]?.(O),T=(F,O)=>W=>{q(F,W),W.defaultPrevented||O(W)},z=[R["aria-describedby"],M&&(A?t?m:null:p)].filter(Boolean).join(" ")||void 0,I=(0,ct.cloneElement)(a,{ref:F=>{f.current=F;let O=R.ref;typeof O=="function"?O(F):O&&(O.current=F)},"aria-describedby":z,onPointerEnter:T("onPointerEnter",F=>{F.pointerType!=="touch"&&E(!1)}),onPointerLeave:T("onPointerLeave",F=>{b.current=!1,F.pointerType!=="touch"&&w(!0)}),onPointerDown:T("onPointerDown",()=>{b.current=!0,w()}),onClick:T("onClick",()=>{b.current=!0,w()}),onFocus:T("onFocus",F=>{let O=!0;try{O=F.currentTarget.matches(":focus-visible")}catch{}O&&E(!0)}),onBlur:T("onBlur",()=>{b.current=!1,w()})});return(0,Ba.jsxs)(Ba.Fragment,{children:[I,M&&(0,Ba.jsxs)("span",{ref:g,id:p,role:"tooltip",className:["ui-tipc",u].filter(Boolean).join(" "),popover:"manual","data-side":i,"data-instant":y||void 0,onPointerEnter:()=>window.clearTimeout(h.current),onPointerLeave:()=>w(!0),children:[(0,Ba.jsx)("style",{href:"ui-tooltip-clean",precedence:"default",children:rf}),(0,Ba.jsx)("span",{className:"ui-tipc__text",dir:"auto",children:e}),t&&(0,Ba.jsx)("kbd",{className:"ui-tipc__keys",id:m,children:t})]})]})}function af(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function of(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function nf(e,t,a,i,o){let n=t.getBoundingClientRect(),s=document.documentElement.clientWidth||window.innerWidth,c=window.innerHeight,l=e.offsetWidth,u=e.offsetHeight,d={bottom:c-n.bottom-o-8,top:n.top-o-8,right:s-n.right-o-8,left:n.left-o-8},p={top:"bottom",bottom:"top",left:"right",right:"left"},m=a;d[m]<(m==="top"||m==="bottom"?u:l)&&d[p[m]]>d[m]&&(m=p[m]),(m==="left"||m==="right")&&d[m]<l&&(m=d.top>=u||d.top>=d.bottom?"top":"bottom");let f=getComputedStyle(t).direction==="rtl",g=(m==="top"||m==="bottom")&&f&&i!=="center"?i==="start"?"end":"start":i,h,b;m==="top"||m==="bottom"?(h=m==="bottom"?n.bottom+o:n.top-o-u,b=g==="start"?n.left:g==="end"?n.right-l:n.left+n.width/2-l/2,b=Math.min(Math.max(8,b),s-8-l)):(b=m==="right"?n.right+o:n.left-o-l,h=g==="start"?n.top:g==="end"?n.bottom-u:n.top+n.height/2-u/2,h=Math.min(Math.max(8,h),Math.max(8,c-8-u))),e.style.top=`${Math.round(h)}px`,e.style.left=`${Math.round(b)}px`,e.dataset.side=m}var rf=`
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
`;var Dt=B(re(),1),qt=B(U(),1);function js({items:e,expanded:t,defaultExpanded:a,onExpandedChange:i,selected:o,defaultSelected:r=null,onSelect:n,guides:s=!0,emptyText:c=_("aui.empty"),"aria-label":l,"aria-labelledby":u,className:d}){let p=(0,Dt.useId)(),m=(0,Dt.useRef)(null),f=(0,Dt.useRef)(new Map),{roots:g,byId:h}=(0,Dt.useMemo)(()=>sf(e),[e]),[b,x]=(0,Dt.useState)(()=>Array.isArray(a)?a:[]),C=t!==void 0?Array.isArray(t)?t:[]:b,y=(0,Dt.useMemo)(()=>new Set(C.map(String)),[C]),[k,A]=(0,Dt.useState)(r),v=o!==void 0?o:k,[N,M]=(0,Dt.useState)(null),S=(0,Dt.useRef)(new Set),L=(0,Dt.useMemo)(()=>{let K=[],H=V=>{for(let j of V)K.push(j),j.kids&&y.has(j.id)&&H(j.kids)};return H(g),K},[g,y]),E=L.filter(K=>!K.node.disabled),w=(K,H)=>{if(y.has(K)===H)return;let V=H?[...C,K]:C.filter(j=>String(j)!==K);t===void 0&&x(V),i?.(V)},R=K=>{let H=K.filter(j=>!y.has(j));if(!H.length)return;let V=[...C,...H];t===void 0&&x(V),i?.(V)},q=K=>{K.node.disabled||(o===void 0&&A(K.id),n?.(K.id,K.node))},T=K=>{K&&f.current.get(K)?.focus()},z=(E.find(K=>K.id===N)??E.find(K=>K.id===v)??E[0])?.id;(0,Dt.useEffect)(()=>{let K=document.activeElement;if(!K||!m.current?.contains(K)||K.getAttribute("role")!=="treeitem")return;let H=K.dataset.id,V=new Set(L.map(j=>j.id));if(!(H&&V.has(H))){for(;H&&!V.has(H);)H=h.get(H)?.parent;H&&T(H)}},[L,h]);let I=(0,Dt.useRef)({text:"",at:0}),F=(K,H)=>{let V=Date.now(),j=I.current;j.text=V-j.at>700?K:j.text+K,j.at=V;let P=j.text.toLocaleLowerCase(),$=[...P].every(te=>te===P[0]),J=$?P[0]:P,Z=$?H+1:H;for(let te=0;te<E.length;te++){let Y=E[(Z+te+E.length)%E.length];if(String(Y.node.label??"").trimStart().toLocaleLowerCase().startsWith(J))return T(Y.id)}},O=K=>{let H=K.target;if(H.getAttribute("role")!=="treeitem"||K.ctrlKey||K.metaKey||K.altKey)return;let V=h.get(H.dataset.id??"");if(!V)return;let j=E.indexOf(V),P=m.current?getComputedStyle(m.current).direction==="rtl":!1,$=P?"ArrowLeft":"ArrowRight",J=P?"ArrowRight":"ArrowLeft",Z=V.kids!==null&&y.has(V.id),te=!0;switch(K.key){case"ArrowDown":T(E[j+1]?.id);break;case"ArrowUp":T(j>0?E[j-1].id:void 0);break;case"Home":T(E[0]?.id);break;case"End":T(E[E.length-1]?.id);break;case $:V.kids&&!V.node.disabled&&(Z?T(V.kids.find(Y=>!Y.node.disabled)?.id):w(V.id,!0));break;case J:Z?w(V.id,!1):T(V.parent??void 0);break;case"Enter":q(V),V.kids&&!V.node.disabled&&w(V.id,!Z);break;case" ":q(V);break;case"*":{let Y=V.parent?h.get(V.parent)?.kids??[]:g;R(Y.filter(he=>he.kids&&!he.node.disabled).map(he=>he.id));break}default:K.key.length===1&&/\S/.test(K.key)?F(K.key,j):te=!1}te&&K.preventDefault()},W=K=>K.map(H=>{let V=H.kids!==null,j=V&&y.has(H.id);j&&S.current.add(H.id);let P=!!H.node.disabled,$=`${p}-l${H.n}`,J=`${p}-m${H.n}`,Z=j&&H.node.openIcon!=null?H.node.openIcon:H.node.icon;return(0,qt.jsxs)("li",{ref:te=>{te?f.current.set(H.id,te):f.current.delete(H.id)},role:"treeitem",className:"ui-tvc__item","data-id":H.id,"aria-level":H.depth+1,"aria-posinset":H.pos,"aria-setsize":H.size,"aria-expanded":V?j:void 0,"aria-selected":H.id===v,"aria-disabled":P||void 0,"aria-labelledby":$,"aria-describedby":H.node.meta!=null?J:void 0,tabIndex:H.id===z?0:-1,onFocus:te=>{te.target===te.currentTarget&&M(H.id)},children:[(0,qt.jsxs)("div",{className:"ui-tvc__row",style:{"--ui-tvc-d":H.depth},onMouseDown:P?te=>te.preventDefault():void 0,onClick:()=>{P||(q(H),V&&w(H.id,!j))},children:[(0,qt.jsx)("span",{className:"ui-tvc__chev","aria-hidden":"true",onClick:V?te=>{te.stopPropagation(),P||w(H.id,!j)}:void 0,children:V&&(0,qt.jsx)(cf,{})}),Z!=null&&(0,qt.jsx)("span",{className:"ui-tvc__icon","aria-hidden":"true",children:Z}),(0,qt.jsx)("span",{className:"ui-tvc__label",id:$,dir:"auto",title:H.node.label,children:H.node.label}),H.node.meta!=null&&(0,qt.jsx)("span",{className:"ui-tvc__meta",id:J,dir:"auto",children:H.node.meta})]}),V&&(0,qt.jsx)("div",{className:"ui-tvc__fold","data-open":j||void 0,children:(0,qt.jsx)("ul",{role:"group",className:"ui-tvc__group",style:{"--ui-tvc-d":H.depth+1},children:(j||S.current.has(H.id))&&(H.kids.length?W(H.kids):(0,qt.jsx)("li",{role:"none",className:"ui-tvc__empty",style:{"--ui-tvc-d":H.depth+1},children:c}))})})]},H.id)});return(0,qt.jsxs)("ul",{ref:m,role:"tree","aria-label":l,"aria-labelledby":u,className:["ui-tvc",d].filter(Boolean).join(" "),"data-guides":s||void 0,onKeyDown:O,children:[(0,qt.jsx)("style",{href:"ui-tree-view-clean",precedence:"default",children:uf}),W(g)]})}function sf(e){let t=new Map,a=0,i=(o,r,n)=>{let s=[];for(let c of Array.isArray(o)?o:[]){if(!c||c.id==null)continue;let l=String(c.id);if(t.has(l))continue;let u={node:c,id:l,n:a++,depth:r,parent:n,pos:0,size:0,kids:null};t.set(l,u),s.push(u)}return s.forEach((c,l)=>{c.pos=l+1,c.size=s.length,c.kids=Array.isArray(c.node.children)?i(c.node.children,r+1,c.id):null}),s};return{roots:i(e,0,null),byId:t}}var cf=()=>(0,qt.jsx)("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:(0,qt.jsx)("path",{d:"M9 6c0 0 6 4.42 6 6s-6 6-6 6",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})}),uf=`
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
`;var Ee=B(re(),1);var it=B(re(),1);var bo=B(re(),1);var Uo={duration:340,easing:"cubic-bezier(0.22, 1, 0.36, 1)"},Us=".ob-tabbar",lf=["--safe-top","--safe-bottom","--topo"],go=new WeakMap,Ni=e=>e.nodeType===1&&!e.hasAttribute("data-copia")&&(e.matches(Us)||!!e.querySelector(Us)),Ys=e=>[...e.querySelectorAll(".ob-tab")],Ks=e=>Ys(e).findIndex(t=>t.getAttribute("aria-current")==="page");function Xs(e,t){let a=[...e.children].find(Ni);if(!a)return 0;let i=t.flatMap(s=>s.target===e?[...s.removedNodes]:[]).find(Ni),o=t.find(s=>s.attributeName==="aria-current"&&s.oldValue==="page"&&a.contains(s.target)),r=i?Ks(i):o?Ys(a).indexOf(o.target):-1,n=Ks(a);return r<0||n<0?0:Math.sign(n-r)*(getComputedStyle(e).direction==="rtl"?-1:1)}function Zs(e,t,a,i,o,r=null){let n=e.cloneNode(!1),s=getComputedStyle(e);n.removeAttribute("id"),n.setAttribute("aria-hidden","true"),n.setAttribute("data-copia",""),n.inert=!0;for(let l of t.filter(u=>u.type==="attributes"&&u.target===e).reverse())l.oldValue===null?n.removeAttribute(l.attributeName):n.setAttribute(l.attributeName,l.oldValue);for(let l of lf)s.getPropertyValue(l)&&n.style.setProperty(l,s.getPropertyValue(l));let c=a.map(i);if(n.append(...c),o){let l=i(o);l.style.visibility="hidden",n.append(l)}e.insertBefore(n,r);for(let l of c)l.rolar();return n}var Qs=e=>1-(e.anda.effect.getComputedTiming().progress??1);function Js(e,t,a,i,o){t.anda=a[0],t.fim=()=>{o(),go.get(e)===t&&go.delete(e);for(let r of a)r.finish()},go.set(e,t),a[0].onfinish=t.fim,setTimeout(t.fim,i*3)}function ec(e,t){let a=go.get(e);return a&&!a.fita===t?void a.fim():a}function tc(e,t,a,i,o,r){let n=e.clientWidth,s=ec(e,!0),c=s?s.de*Qs(s):0,l=c+t*n,u=[];for(let{el:f,casa:g}of s?.fita??[])f.isConnected&&g!==t?u.push({el:f,casa:g-t}):f.remove();let d=Zs(e,a,i,r,[...e.children].find(Ni));u.push({el:d,casa:-t});let p=f=>[{translate:l+f*n+"px 0"},{translate:f*n+"px 0"}];for(let f of u){for(let g of f.el.getAnimations())g.cancel();f.el.animate(p(f.casa),{...Uo,fill:"forwards"})}let m={de:l,fita:u};Js(e,m,o.map(f=>f.animate(p(0),Uo)),Uo.duration,()=>{if(go.get(e)===m)for(let f of u)f.el.remove()})}var jo={duration:420,easing:Uo.easing},Gs=.3;function ac(e,t){let a=t.find(i=>i.target===e&&i.attributeName==="data-nivel");return a?Math.sign((Number(e.dataset.nivel)||0)-(Number(a.oldValue)||0)):0}function ic(e,t,a,i,o,r){let n=ec(e,!1),s=n?Qs(n):0,c=n?n.de*s:0,l=n?n.veu*s:0;n?.camada.remove(),!t&&n?.abre&&n.el.remove();let u=[...e.children].find(y=>Ni(y)&&!o.includes(y)),d=Zs(e,a,i,r,u,t?null:e.querySelector(':scope > [data-pilha="cima"]'));d.setAttribute("data-pilha",t?"baixo":"cima");let p=(y,k)=>{let A=document.createElement("div");return A.className="ob-app__"+y,A.setAttribute("aria-hidden","true"),A.setAttribute("data-copia",""),k.append(A),A},m=e.clientWidth*(getComputedStyle(e).direction==="rtl"?-1:1),f={...jo,fill:"forwards"},g=(y,k)=>[{translate:y*m+"px 0"},{translate:k*m+"px 0"}],h=t?0:1-Math.max(0,c),b=t?1:-Gs*h;d.animate(g(c,t?-Gs:1),f),p("escuro",d).animate([{opacity:l},{opacity:+t}],f);let x=p(t?"fundo":"escuro",e);x.animate(t?g(b,0):[{opacity:h},{opacity:0}],f);let C=o.map(y=>y.animate(g(b,0),jo));u&&C.push(u.animate([{zIndex:5},{zIndex:5}],jo)),Js(e,{abre:t,de:b,veu:h,el:d,camada:x},C,jo.duration,()=>{d.remove(),x.remove()})}var pe=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Mi=(e,t,a)=>typeof e?.animate=="function"?e.animate(t,a):null,Ko=".ui-dmc__panel, .ui-popc, .ui-tipc, .ui-bcrc__menu, .ob-menu, .ob-prompt",Go=".ob-sheet, .ob-scrim",Vi=".ob-etapa",tr="cubic-bezier(0.4, 0, 0.7, 0.4)",sc="cubic-bezier(0.22, 1, 0.36, 1)",df=".ob-app, .ob-shell, .ob-shell__detail",pf=Ko+", "+Go+", "+Vi+", .ob-tabbar, .ob-doca, .ob-aba-grande, .ui-dlgc, style, script",oc={top:"0 4px",bottom:"0 -4px",left:"4px 0",right:"-4px 0"},ar=new WeakMap;function ji(e){let t=e.cloneNode(!0),a=[e,...e.querySelectorAll("*")],i=[t,...t.querySelectorAll("*")];a.forEach((o,r)=>{"value"in o&&o.localName!=="button"&&o.localName!=="li"&&(i[r].value=o.value),o.checked&&(i[r].checked=!0)}),t.rolar=()=>a.forEach((o,r)=>{ar.get(o)&&(i[r].scrollTop=ar.get(o))});for(let o of[t,...t.querySelectorAll("[id]")])o.removeAttribute("id");for(let o of t.querySelectorAll(".ob-traco :is(line, circle)"))o.style.stroke="currentColor";return t.setAttribute("aria-hidden","true"),t.setAttribute("data-copia",""),t.inert=!0,t}function Yo(e,t,a,i=tr){let o=Mi(e,t,{duration:a,easing:i,fill:"forwards"}),r=()=>e.remove();if(!o)return r();o.onfinish=r,setTimeout(r,a*3)}function mf(e,t){let a=ji(e);t.appendChild(a),a.hasAttribute("popover")&&"showPopover"in a&&a.showPopover(),a.rolar(),Yo(a,[{opacity:1,translate:"0 0",scale:1},{opacity:0,translate:oc[e.dataset.side]??oc.bottom,scale:.98}],e.matches(".ui-tipc")?110:160)}var Ki=new WeakMap;function ff(e,t){let a=ji(e),i=e.matches(".ob-scrim");t.appendChild(a),a.rolar();let o=Ki.get(e);Yo(a,i?[{opacity:e.style.opacity||1},{opacity:0}]:[{translate:e.style.translate||"0 0"},{translate:"0 105%"}],o?.ms??(i?240:260),o?.curva)}function er(e,t){let a=ji(e),i=a.querySelector(".ob-step"),o=(e.matches(Vi)?e:t).classList.contains("ob-touch");t.appendChild(a),a.rolar(),i&&(i.style.setProperty("animation","none","important"),o?Mi(i,[{translate:"0 0"},{translate:"0 calc(100% + 48px)"}],{duration:260,easing:tr,fill:"forwards"}):Mi(i,[{opacity:1,scale:1},{opacity:0,scale:.98}],{duration:150,easing:"ease-in",fill:"forwards"}));for(let r of a.children)!r.matches(".ob-etapa__rola")&&!a.matches(".ob-etapa__rola")&&(r.style.animation="none",Mi(r,[{opacity:1},{opacity:0}],{duration:o?240:180,easing:tr,fill:"forwards"}));Yo(a,[{visibility:"visible"},{visibility:"visible"}],o?260:180)}function hf(e,t,a){let i=ji(e);t.insertBefore(i,a&&a.parentNode===t?a:null);let o=i.offsetWidth,r=parseFloat(getComputedStyle(t).columnGap)||0;i.style.overflow="hidden",i.style.minWidth="0",Yo(i,[{width:o+"px",opacity:1,scale:1},{opacity:0,offset:.6},{width:"0px",paddingInline:"0px",marginInlineEnd:-r+"px",opacity:0,scale:.9}],220)}var nc=e=>Mi(e,e.matches(".ob-topo, .ob-appbar")?[{opacity:0},{opacity:1}]:[{opacity:0,translate:"0 12px"},{opacity:1,translate:"0 0"}],{duration:320,easing:sc}),rc=e=>e.nodeType===1&&!e.hasAttribute("data-copia")&&!e.matches(pf),cc=-1/0;typeof addEventListener=="function"&&addEventListener("popstate",e=>{cc=e.hasUAVisualTransition?performance.now():-1/0},!0);function gf(e){let t=new Set;for(let a of new Set(e.filter(i=>i.type==="childList"&&i.target.isConnected&&i.target.matches?.(".ob-app:not([data-copia])")).map(i=>i.target))){let i=e.filter(l=>l.target===a),o=new Set(i.flatMap(l=>[...l.addedNodes])),r=i.flatMap(l=>[...l.removedNodes]).filter(l=>rc(l)&&!l.isConnected&&!o.has(l)),n=[...o].filter(l=>rc(l)&&l.parentNode===a);if(!r.length||!n.length||typeof a.animate!="function")continue;let s=Xs(a,e),c=s?0:ac(a,i);if(s)tc(a,s,e,r,n,ji);else if(c&&performance.now()-cc>500){let l=i.flatMap(u=>[...u.removedNodes]).filter(u=>Ni(u)&&!u.isConnected&&!r.includes(u));ic(a,c>0,e,[...r,...l],[...n,...[...o].filter(u=>Ni(u)&&u.parentNode===a&&!n.includes(u))],ji)}(s||c)&&t.add(a)}return t}function bf(e){if(pe())return;let t=gf(e),a=new Set(e.filter(o=>[...o.removedNodes].some(r=>r.nodeType===1&&!r.matches(Ko+", "+Go)&&!r.hasAttribute("data-copia"))).map(o=>o.target)),i=e.some(o=>[...o.addedNodes].some(r=>r.nodeType===1&&r.matches(".ui-tipc[data-instant]")));for(let o of e){let r=o.target;if(r.isConnected){if(o.type==="attributes"){if(o.attributeName==="aria-selected"&&r.getAttribute("aria-selected")==="true"&&o.oldValue!=="true"&&r.matches(".ob-item"))for(let n of r.closest(".ob-shell")?.querySelector(".ob-shell__detail")?.children??[])n.getAnimations?.().length||nc(n);continue}if(a.has(r)&&!t.has(r)&&r.matches?.(df))for(let n of o.addedNodes)n.nodeType===1&&n.isConnected&&!n.hasAttribute("data-copia")&&!n.matches(Ko+", "+Go+", .ob-tabbar, .ui-dlgc, style, script")&&nc(n);for(let n of o.removedNodes)n.nodeType!==1||n.isConnected||n.hasAttribute("data-copia")||(n.matches(Ko)?i&&n.matches(".ui-tipc")||mf(n,r):n.matches(Go)?ff(n,r):n.matches(Vi)?er(n,r):n.querySelector(Vi)?er(n.querySelector(Vi),r):n.matches(".ob-etapa__rola")&&r.matches(Vi)?er(n,r):n.matches(".ui-tagc__chip")&&hf(n,r,o.nextSibling));for(let n of o.addedNodes)n.nodeType!==1||n.localName!=="svg"||!n.isConnected||!r.closest("button")||r.closest(".ob-item, .ob-nav, .ob-conta")||e.some(s=>s.target===r&&[...s.removedNodes].some(c=>c.localName==="svg"))&&Mi(n,[{opacity:0,scale:.5},{opacity:1,scale:1}],{duration:260,easing:sc})}}}typeof MutationObserver=="function"&&typeof document=="object"&&!globalThis.__obMovimento&&(globalThis.__obMovimento=new MutationObserver(bf),globalThis.__obMovimento.observe(document,{childList:!0,subtree:!0,attributes:!0,attributeOldValue:!0,attributeFilter:["aria-selected","aria-current","data-rolou","data-nivel"]}),document.addEventListener("scroll",e=>{e.target!==document&&ar.set(e.target,e.target.scrollTop)},{capture:!0,passive:!0}));function vo(...e){let t=(0,bo.useRef)(null),a=(0,bo.useRef)(!0);return(0,bo.useLayoutEffect)(()=>{if(a.current){a.current=!1;return}pe()||Mi(t.current,[{opacity:0,filter:"blur(5px)"},{opacity:1,filter:"blur(0)"}],{duration:280,easing:"ease-out"})},e),t}function Ui(e,t=document.activeElement){if(typeof document.startViewTransition!="function"||document.visibilityState!=="visible"||pe())return e();let a=!1,i=()=>{a||(a=!0,e())};setTimeout(i,200);let o=document.documentElement,r=t&&t!==document.body&&t!==o?t.getBoundingClientRect():null;if(r?.width){let c=r.left+r.width/2,l=r.top+r.height/2;o.style.setProperty("--theme-x",c+"px"),o.style.setProperty("--theme-y",l+"px"),o.style.setProperty("--theme-r",Math.hypot(Math.max(c,innerWidth-c),Math.max(l,innerHeight-l))+"px"),o.dataset.themeCircling=""}else delete o.dataset.themeCircling;let n=document.startViewTransition(()=>(i(),new Promise(c=>setTimeout(c,30)))),s=Ui.vez=n;n.finished.catch(()=>{}).finally(()=>{Ui.vez===s&&delete o.dataset.themeCircling});for(let c of[n.ready,n.finished,n.updateCallbackDone])c.catch(()=>{})}var He=B(U(),1),vf=["sm","md","lg"],Xo=e=>e!=null&&typeof e!="boolean"&&e!=="",uc=340,lc=240,xf=360,dc="cubic-bezier(0.3, 0.8, 0.3, 1)",pc=24,xo=8,yf=300,_f=()=>(0,He.jsx)("span",{className:"ui-selc__chevron","aria-hidden":"true",children:(0,He.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:(0,He.jsx)("path",{d:"m7 9.500 5 5 5-5"})})});function mc({options:e,value:t,defaultValue:a=null,onChange:i,placeholder:o,label:r,hint:n,error:s,optional:c=!1,size:l="md",disabled:u=!1,name:d,required:p,id:m,className:f,"aria-label":g,ref:h}){ie();let b=Array.isArray(e)?e:[],x=(0,it.useId)(),C=m??x+"-trigger",y=x+"-list",k=x+"-label",A=x+"-message",v=ce=>x+"-option-"+ce,N=o??_("aui.choose"),[M,S]=(0,it.useState)(a),L=t!==void 0?t:M,E=b.findIndex(ce=>ce.value===L),w=b[E]??null,[R,q]=(0,it.useState)(!1),[T,z]=(0,it.useState)(!1),[I,F]=(0,it.useState)(-1),[O,W]=(0,it.useState)(null),[K,H]=(0,it.useState)(null),[V,j]=(0,it.useState)(null),P=(0,it.useRef)(null),$=(0,it.useRef)(null),J=(0,it.useRef)(null),Z=(0,it.useRef)({texto:"",em:0}),te=(0,it.useRef)(0),Y=(0,it.useRef)(null),he=!!s,Xe=Xo(s)?s:Xo(n)?n:null,rt=ce=>ce>=0&&ce<b.length&&!b[ce].disabled,oe=(ce,ve)=>{for(let Ne=ce+ve;Ne>=0&&Ne<b.length;Ne+=ve)if(rt(Ne))return Ne;return ce},se=()=>oe(-1,1),me=()=>{let ce=oe(b.length,-1);return ce===b.length?-1:ce},Ze=()=>{u||!b.length||(clearTimeout(te.current),T&&(Y.current?.cancel(),W(null)),z(!1),F(rt(E)?E:se()),q(!0))},Tt=()=>{Y.current&&(Y.current.onfinish=null),clearTimeout(te.current),q(!1),z(!1),W(null),j(null),H(null)},Ie=(ce=!0)=>{clearTimeout(te.current),ce&&P.current?.focus({preventScroll:!0});let ve=$.current;if(!ve||pe())return Tt();z(!0);let Ne=ve.offsetHeight;Y.current?.cancel(),Y.current=ve.animate([{height:Ne+"px"},{height:P.current.offsetHeight+"px"}],{duration:lc,easing:dc,fill:"forwards"}),Y.current.onfinish=Tt,te.current=setTimeout(Tt,lc*2.5)},Qe=ce=>{if(!rt(ce)||T)return;let ve=b[ce],Ne=ve.value!==L;if(t===void 0&&S(ve.value),Ne&&i?.(ve.value,ve),!!R){if(F(ce),P.current?.focus({preventScroll:!0}),clearTimeout(te.current),!Ne||pe())return Ie();te.current=setTimeout(Ie,xf)}};(0,it.useEffect)(()=>()=>clearTimeout(te.current),[]);let Ht=(ce=!1)=>{let ve=P.current,Ne=$.current;if(!ve||!Ne)return;let G=ve.currentCSSZoom??1,ae=ve.closest("[data-janela]")?.getBoundingClientRect(),de=Fi=>({top:Fi.top/G,bottom:Fi.bottom/G,left:Fi.left/G,right:Fi.right/G}),xe={...de(ve.getBoundingClientRect()),width:ve.offsetWidth,height:ve.offsetHeight},Oe=de({top:Math.max(0,ae?.top??0),bottom:Math.min(window.innerHeight,ae?.bottom??1/0),left:Math.max(0,ae?.left??0),right:Math.min(window.innerWidth,ae?.right??1/0)}),Nt=xe.height+J.current.scrollHeight,Wa=Oe.bottom-xe.top-xo,yi=xe.bottom-Oe.top-xo,Di=Wa<Math.min(Nt,xe.height+160)&&yi>Wa,Bi=Math.max(xe.width,180),es=Math.min(Nt,xe.height+yf,Math.max(xe.height+120,Di?yi:Wa));W(Fi=>({sobe:Di,width:Bi,height:es,rosto:xe.height,rolavel:Nt>es+1&&(ce||pe()||!!Fi?.rolavel),left:Math.max(Oe.left+xo,xe.left+Bi<=Oe.right-xo?xe.left:Math.min(xe.right,Oe.right-xo)-Bi),...Di?{bottom:window.innerHeight/G-xe.bottom}:{top:xe.top}}))};(0,it.useLayoutEffect)(()=>{if(!R||T)return;let ce=$.current;ce&&"showPopover"in ce&&!ce.matches(":popover-open")&&ce.showPopover(),Ht();let ve=Ne=>{Ne?.target instanceof Node&&ce?.contains(Ne.target)||Ht()};return window.addEventListener("resize",ve),window.addEventListener("scroll",ve,!0),()=>{window.removeEventListener("resize",ve),window.removeEventListener("scroll",ve,!0)}},[R,T]);let Jt=!!O;(0,it.useLayoutEffect)(()=>{if(!R||!Jt||pe())return;Y.current=$.current.animate([{height:O.rosto+"px"},{height:O.height+"px"}],{duration:uc,easing:dc});let ce=setTimeout(()=>Ht(!0),uc);return()=>clearTimeout(ce)},[R,Jt]),(0,it.useEffect)(()=>{if(!R)return;let ce=ve=>{!P.current?.contains(ve.target)&&!$.current?.contains(ve.target)&&Ie(!1)};return document.addEventListener("pointerdown",ce,!0),()=>document.removeEventListener("pointerdown",ce,!0)},[R]),(0,it.useLayoutEffect)(()=>{if(!R)return;let ce=de=>J.current?.querySelector(`[data-index="${de}"]`),ve=ce(E),Ne=ce(I);ve&&H(ve.offsetTop+(ve.offsetHeight-pc)/2),j(Ne?{top:Ne.offsetTop,height:Ne.offsetHeight}:null);let G=J.current,ae=O?O.height-O.rosto:0;Ne&&ae&&(Ne.offsetTop<G.scrollTop?G.scrollTop=Ne.offsetTop-2:Ne.offsetTop+Ne.offsetHeight>G.scrollTop+ae&&(G.scrollTop=Ne.offsetTop+Ne.offsetHeight-ae+10))},[R,Jt,I,E]);let ea=ce=>{let ve=Date.now(),Ne=Z.current;Ne.texto=ve-Ne.em>700?ce:Ne.texto+ce,Ne.em=ve;let G=Ne.texto.toLowerCase(),ae=R?I:E,de=b.length;for(let xe=0;xe<de;xe++){let Oe=(xe+ae+(G.length===1?1:0)+de)%de;if(rt(Oe)&&String(b[Oe].label).toLowerCase().startsWith(G))return R?F(Oe):Qe(Oe)}},xi=ce=>{if(u)return;let ve=ce.key.length===1&&!ce.metaKey&&!ce.ctrlKey&&!ce.altKey;if(!R||T){["ArrowDown","ArrowUp","Enter"," "].includes(ce.key)?(ce.preventDefault(),Ze()):ve&&ea(ce.key);return}let Ne={ArrowDown:()=>F(G=>oe(G,1)),ArrowUp:()=>F(G=>oe(G,-1)),Home:()=>F(se()),PageUp:()=>F(se()),End:()=>F(me()),PageDown:()=>F(me()),Enter:()=>Qe(I),Escape:()=>{ce.stopPropagation(),Ie()}}[ce.key];Ne?(ce.preventDefault(),Ne()):ce.key===" "?(ce.preventDefault(),Date.now()-Z.current.em<700?ea(" "):Qe(I)):ce.key==="Tab"?Ie(!1):ve&&ea(ce.key)},$a=(0,He.jsxs)(He.Fragment,{children:[w?.icon&&(0,He.jsx)("span",{className:"ui-selc__icon","aria-hidden":"true",children:w.icon}),(0,He.jsx)("span",{className:"ui-selc__value","data-empty":w?void 0:"",title:typeof w?.label=="string"?w.label:void 0,children:w?w.label:N}),(0,He.jsx)(_f,{})]});return(0,He.jsxs)("div",{className:["ui-selc",f].filter(Boolean).join(" "),"data-size":vf.includes(l)?l:"md","data-open":R&&!T||void 0,"data-invalid":he||void 0,"data-disabled":u||void 0,children:[r!=null&&(0,He.jsxs)("div",{className:"ui-selc__head",children:[(0,He.jsx)("label",{className:"ui-selc__label",id:k,htmlFor:C,children:r}),c&&(0,He.jsx)("span",{className:"ui-selc__optional",children:_("aui.optional")})]}),(0,He.jsx)("button",{ref:ce=>{P.current=ce,typeof h=="function"?h(ce):h&&(h.current=ce)},id:C,type:"button",className:"ui-selc__trigger",role:"combobox","aria-haspopup":"listbox","aria-expanded":R&&!T,"aria-controls":y,"aria-activedescendant":R&&I>=0?v(I):void 0,"aria-label":g,"aria-labelledby":g?void 0:r!=null?k+" "+C:void 0,"aria-describedby":Xe?A:void 0,"aria-invalid":he||void 0,"aria-required":p||void 0,disabled:u,onClick:()=>R&&!T?Ie():Ze(),onKeyDown:xi,children:$a}),d&&(0,He.jsx)("input",{type:"hidden",name:d,value:L??""}),R&&(0,He.jsxs)("div",{ref:$,className:"ui-selc__list",popover:"manual","data-up":O?.sobe||void 0,"data-saindo":T||void 0,"data-rolavel":O?.rolavel&&!T||void 0,style:O?{top:O.top,bottom:O.bottom,left:O.left,width:O.width,height:O.height}:{visibility:"hidden"},onPointerDown:ce=>ce.preventDefault(),children:[(0,He.jsx)("div",{className:"ui-selc__rosto","aria-hidden":"true",style:{height:O?.rosto},onClick:()=>Ie(),children:$a}),(0,He.jsx)("div",{ref:J,className:"ui-selc__rola",id:y,role:"listbox","aria-labelledby":r!=null?k:void 0,"aria-label":r==null?g??N:void 0,children:(0,He.jsxs)("span",{className:"ui-selc__corpo",role:"presentation",children:[(0,He.jsx)("span",{className:"ui-selc__trilho","aria-hidden":"true"}),(0,He.jsx)("span",{className:"ui-selc__marca","aria-hidden":"true","data-fora":K===null||E<0||void 0,style:{height:pc,transform:`translateY(${K??0}px)`}}),V&&(0,He.jsx)("span",{className:"ui-selc__glow","aria-hidden":"true",style:{transform:`translateY(${V.top}px)`,height:V.height}}),b.map((ce,ve)=>(0,He.jsxs)("span",{id:v(ve),className:"ui-selc__option",role:"option","data-index":ve,"aria-selected":ve===E,"aria-disabled":ce.disabled||void 0,onPointerMove:()=>rt(ve)&&!T&&ve!==I&&F(ve),onClick:()=>Qe(ve),children:[ce.icon&&(0,He.jsx)("span",{className:"ui-selc__icon","aria-hidden":"true",children:ce.icon}),(0,He.jsxs)("span",{className:"ui-selc__text",children:[(0,He.jsx)("span",{className:"ui-selc__option-label",children:ce.label}),ce.description&&(0,He.jsx)("span",{className:"ui-selc__option-hint",children:ce.description})]})]},ce.value))]})})]}),Xe&&(0,He.jsx)("p",{className:"ui-selc__message",id:A,"aria-live":Xo(s)?"polite":void 0,children:Xe},Xo(s)?"error":"hint")]})}var Yt=B(re(),1);var ia=B(U(),1),ai=10,ti=12,fc=13,wf=620,Gi=(e,t,a)=>e+(t-e)*a,Fa=(e,t,a)=>Math.min(a,Math.max(t,e)),kf=e=>1-(1-e)**4;function Nf(e,t,a){let i=e.length,o=[];for(let r=0;r<i;r++){let n=r?ti+ai:0,s=0,c=0;for(;r+s<i&&(!s||c+e[r+s]+s*ai<=t-n-(r+s+1<i?ti+ai:0));)c+=e[r+s++];let l=r+s>=i,u=(t-n-(l?0:ti+ai)-c-(s-1)*ai)/s,d=n,p=e.map((m,f)=>{if(f<r)return{x:0,w:ti,h:ti,s:f===r-1?1:0};if(f>=r+s)return{x:t-ti,w:ti,h:ti,s:f===r+s?1:0};let g={x:d,w:m+u,h:a,s:1};return d+=g.w+ai,g});if(o.push(Object.assign(p,{n:s})),l)break}return o}function Mf({options:e,current:t,onPick:a,size:i,kind:o,disabled:r,className:n,aoCaber:s,...c}){let l=(0,Yt.useRef)(null),u=(0,Yt.useRef)(null);u.current??(u.current={p:0,alvo:0,L:[],nat:[],W:0,H:0,anim:0,roda:0,dedo:null,arrastou:!1});let d=e.findIndex(v=>v.value===t),p=(0,Yt.useRef)(null);p.current={options:e,ativo:d,onPick:a,aoCaber:s};let m=()=>[...l.current.querySelectorAll(":scope > .ob-fil__opt")],f=()=>u.current.L.length-1,g=()=>{let{L:v,nat:N,W:M,H:S,p:L}=u.current,E=M-2*(ti+ai);if(!v.length)return;let w=Fa(L,0,f()),R=Math.floor(w),q=Math.min(f(),R+1),T=w-R,z=L<0?-L*26:L>f()?(f()-L)*26:0;m().forEach((I,F)=>{let O=v[R][F],W=v[q][F];if(!O||!W)return;let K=Gi(O.w,W.w,T),H=Gi(O.h,W.h,T),V=Gi(O.s,W.s,T),j=Fa(K/N[F],0,1),P=I.firstElementChild,$=Fa(K/Math.min(N[F],E),0,1);I.style.width=`${K}px`,I.style.height=`${H}px`,I.style.transform=`translate(${Gi(O.x,W.x,T)+z}px, ${(S-H)/2}px) scale(${V})`,I.style.opacity=V<.02?"0":"1",I.style.pointerEvents=V<.5?"none":"",I.toggleAttribute("data-bolinha",$<.5),P.style.transform=`translate(-50%, -50%) scale(${j})`,P.style.opacity=Fa(($-.5)/.4,0,1)})},h=(v,N)=>{let M=u.current,S=M.p,L=performance.now();if(M.alvo=Fa(v,0,f()),cancelAnimationFrame(M.anim),N||pe()||S===M.alvo){M.p=M.alvo,g();return}let E=w=>{let R=Fa((w-L)/wf,0,1);M.p=Gi(S,M.alvo,kf(R)),g(),R<1&&(M.anim=requestAnimationFrame(E))};M.anim=requestAnimationFrame(E)},b=(v,N)=>{let M=u.current,S=Math.round(M.alvo),L=M.L[S]?.n??1;if(v<0)return h(S,N);let E=Fa(v-1,0,f()),w=v<E+(M.L[E]?.n??1);h(v>S&&v<S+L-1?S:w?E:v,N)};(0,Yt.useLayoutEffect)(()=>{let v=l.current,N=u.current,M=()=>{let E=v.clientWidth,w=v.clientHeight,R=m().map(z=>z.firstElementChild.offsetWidth+2*fc);if(!E||!R.length)return;let q=parseFloat(getComputedStyle(v).getPropertyValue("--ob-fil-px"))||14;if(R.reduce((z,I)=>z+I-2*fc+2*q,0)+(R.length-1)*ai<=E)return p.current.aoCaber();if(E===N.W&&w===N.H&&R.join()===N.nat.join())return;let T=!N.L.length;Object.assign(N,{W:E,H:w,nat:R,L:Nf(R,E,w)}),N.alvo=Fa(Math.round(N.alvo),0,f()),T?b(p.current.ativo,!0):h(N.alvo,!0)};M();let S=0,L=new ResizeObserver(()=>{cancelAnimationFrame(S),S=requestAnimationFrame(M)});return L.observe(v),m().forEach(E=>L.observe(E.firstElementChild)),()=>{L.disconnect(),cancelAnimationFrame(S),cancelAnimationFrame(N.anim),clearTimeout(N.roda)}},[e.map(v=>v.value).join(`
`)]);let x=(0,Yt.useRef)(t);(0,Yt.useLayoutEffect)(()=>{x.current!==t&&(x.current=t,b(d),l.current.contains(document.activeElement)&&m()[d]?.focus({preventScroll:!0}))},[t]),(0,Yt.useEffect)(()=>{let v=l.current,N=u.current,M=()=>{let R=Fa(Math.floor(N.p),0,f());return(N.L[R]?.[R]?.w??90)+ai},S=R=>{N.arrastou=!1,!(R.button||r)&&(N.dedo={id:R.pointerId,x:R.clientX,u:R.clientX,t:R.timeStamp,v:0,anda:!1})},L=R=>{let q=N.dedo;if(!q||q.id!==R.pointerId)return;if(!q.anda){if(Math.abs(R.clientX-q.x)<6)return;q.anda=N.arrastou=!0,q.u=R.clientX,cancelAnimationFrame(N.anim);try{v.setPointerCapture(q.id)}catch{}}let T=R.clientX-q.u,z=N.p<0||N.p>f();q.v=Gi(q.v,T/Math.max(1,R.timeStamp-q.t),.5),q.u=R.clientX,q.t=R.timeStamp,N.p=Fa(N.p-T/M()/(z?3:1),-.7,f()+.7),g()},E=R=>{let q=N.dedo;!q||q.id!==R.pointerId||(N.dedo=null,q.anda&&h(Math.round(N.p-(R.timeStamp-q.t>80?0:q.v*2.2))))},w=R=>{let q=Math.abs(R.deltaX)>Math.abs(R.deltaY)?R.deltaX:R.shiftKey?R.deltaY:0;!q||r||(R.preventDefault(),cancelAnimationFrame(N.anim),N.p=Fa(N.p+q/M(),-.3,f()+.3),g(),clearTimeout(N.roda),N.roda=setTimeout(()=>h(Math.round(N.p)),130))};return v.addEventListener("pointerdown",S),v.addEventListener("pointermove",L),v.addEventListener("pointerup",E),v.addEventListener("pointercancel",E),v.addEventListener("wheel",w,{passive:!1}),()=>{v.removeEventListener("pointerdown",S),v.removeEventListener("pointermove",L),v.removeEventListener("pointerup",E),v.removeEventListener("pointercancel",E),v.removeEventListener("wheel",w)}},[r]);let C=(v,N)=>{if(!u.current.arrastou){if(v.detail&&v.currentTarget.hasAttribute("data-bolinha")){let M=Math.round(u.current.alvo),S=u.current.L[M].n;return h(N<M?M-S:M+Math.max(1,S-1))}a(e[N])}},y=v=>{let N=e.filter(w=>!w.disabled),M=N.findIndex(w=>w.value===t),S=N.length;if(!S||r)return;let L={ArrowRight:1,ArrowLeft:-1,...o==="tabs"?{}:{ArrowDown:1,ArrowUp:-1}}[v.key],E=L?N[(M+L+S)%S]:v.key==="Home"?N[0]:v.key==="End"?N[S-1]:null;E&&(v.preventDefault(),E.value===t?b(d):a(E),m()[e.indexOf(E)]?.focus({preventScroll:!0}))},k=o==="tabs",A=d>=0?d:e.findIndex(v=>!v.disabled);return(0,ia.jsx)("div",{ref:l,className:["ob-fil",n].filter(Boolean).join(" "),"data-size":i,"data-disabled":r||void 0,role:k?"tablist":"radiogroup","aria-disabled":r||void 0,onKeyDown:y,...c,children:e.map((v,N)=>(0,ia.jsx)("button",{type:"button",className:"ob-fil__opt",role:k?"tab":"radio","aria-checked":k?void 0:N===d,"aria-selected":k?N===d:void 0,"aria-controls":k?v.controls:void 0,"aria-label":v.ariaLabel,"data-active":N===d||void 0,disabled:v.disabled||r,tabIndex:N===A?0:-1,onClick:M=>C(M,N),onFocus:M=>M.currentTarget.matches(":focus-visible")&&b(N),children:(0,ia.jsxs)("span",{className:"ob-fil__txt",children:[v.icon,(v.label??!v.icon)!==!1&&(0,ia.jsx)("span",{className:"ob-fil__nome",children:v.label??String(v.value)}),v.count!=null&&v.count!==""&&(0,ia.jsx)("small",{children:v.count}),v.badge]})},String(v.value)))})}function Yi(e){let{options:t,value:a,defaultValue:i,onChange:o,variant:r,fullWidth:n,size:s="md",kind:c="radio",disabled:l=!1,className:u}=e,d=!n&&r!=="tray"&&r!=="underline",p=(Array.isArray(t)?t:[]).filter((y,k,A)=>y&&y.value!=null&&A.findIndex(v=>v&&v.value===y.value)===k),[m,f]=(0,Yt.useState)(()=>i??p.find(y=>!y.disabled)?.value),[g,h]=(0,Yt.useState)(!1),b=(0,Yt.useRef)(null),x=a!==void 0?a:m,C=y=>{y!==x&&(a===void 0&&f(y),o?.(y))};return(0,Yt.useLayoutEffect)(()=>{if(!d||g)return;let y=b.current?.previousElementSibling?.querySelector?.(".ui-segc__scroller");if(!y)return;let k=()=>{y.clientWidth&&y.scrollWidth>y.clientWidth+1&&h(!0)};k();let A=new ResizeObserver(k);return A.observe(y),A.observe(y.firstElementChild),()=>A.disconnect()}),d?g?(0,ia.jsx)(Mf,{options:p,current:x,onPick:y=>!y.disabled&&C(y.value),size:s,kind:c,disabled:l,className:u,"aria-label":e["aria-label"],"aria-labelledby":e["aria-labelledby"],aoCaber:()=>h(!1)}):(0,ia.jsxs)(ia.Fragment,{children:[(0,ia.jsx)(Zn,{...e,value:x,onChange:C}),(0,ia.jsx)("i",{ref:b,hidden:!0})]}):(0,ia.jsx)(Zn,{...e})}var Ei=B(re(),1),Ci=B(U(),1);function gc(e){let{items:t,size:a="md",variant:i="buttons",disabled:o=!1,"aria-label":r,"aria-labelledby":n,className:s}=e,c=e.type==="single",l=(0,Ei.useMemo)(()=>{let v=new Set;return(Array.isArray(t)?t:[]).filter(N=>!N||N.value==null||v.has(String(N.value))?!1:(v.add(String(N.value)),!0))},[t]),u=a==="sm"||a==="lg"?a:"md",d=i==="tray"?"tray":"buttons",[p,m]=(0,Ei.useState)(()=>hc(e.defaultValue)),f=e.value!==void 0,g=f?hc(e.value):p,h=(0,Ei.useRef)(null),[b,x]=(0,Ei.useState)(null),C=v=>{let N=l.find(L=>L.value===v);if(!N||N.disabled||o)return;let M=g.includes(v),S=c?M?[]:[v]:l.map(L=>L.value).filter(L=>L===v?!M:g.includes(L));f||m(S),e.type==="single"?e.onChange?.(S[0]??null):e.onChange?.(S)},y=l.filter(v=>!v.disabled&&!o),k=y.find(v=>v.value===b)?.value??y.find(v=>g.includes(v.value))?.value??y[0]?.value,A=v=>{if(!y.length||v.altKey||v.ctrlKey||v.metaKey)return;let N=Array.from(h.current?.querySelectorAll(":scope > .ui-tglc__item:not(:disabled)")??[]),M=N.indexOf(document.activeElement);if(M<0)return;let S=h.current?getComputedStyle(h.current).direction==="rtl":!1,L=S?"ArrowLeft":"ArrowRight",E=S?"ArrowRight":"ArrowLeft",w=-1;v.key===L||v.key==="ArrowDown"?w=(M+1)%N.length:v.key===E||v.key==="ArrowUp"?w=(M-1+N.length)%N.length:v.key==="Home"?w=0:v.key==="End"&&(w=N.length-1),!(w<0)&&(v.preventDefault(),N[w].focus())};return(0,Ci.jsxs)("div",{ref:h,role:"group","aria-label":r,"aria-labelledby":n,"aria-disabled":o||void 0,className:["ui-tglc",s].filter(Boolean).join(" "),"data-size":u,"data-variant":d,"data-disabled":o||void 0,onKeyDown:A,children:[(0,Ci.jsx)("style",{href:"ui-toggle-group-clean",precedence:"default",children:Cf}),l.map(v=>{let N=g.includes(v.value),M=v.label??(v.icon?null:String(v.value)),S=M==null;return(0,Ci.jsxs)("button",{type:"button",className:"ui-tglc__item","aria-pressed":N,"aria-label":v.ariaLabel,title:S?v.ariaLabel:void 0,"data-icon-only":S||void 0,disabled:v.disabled||o,tabIndex:v.value===k?0:-1,onFocus:()=>x(v.value),onClick:()=>C(v.value),children:[v.icon!=null&&(0,Ci.jsx)("span",{className:"ui-tglc__icon","aria-hidden":"true",children:v.icon}),M!=null&&(0,Ci.jsx)("span",{className:"ui-tglc__label",dir:"auto",children:M})]},String(v.value))})]})}function hc(e){return Array.isArray(e)?e.filter(t=>t!=null):e==null?[]:[e]}var Cf=`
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
`;var yo="http://www.w3.org/2000/svg",or=(e,t,a,i)=>o=>{if(o<=0)return 0;if(o>=1)return 1;let r=0,n=1,s=o;for(let c=0;c<22;c++)s=(r+n)/2,3*(1-s)**2*s*e+3*(1-s)*s*s*a+s**3<o?r=s:n=s;return 3*(1-s)**2*s*t+3*(1-s)*s*s*i+s**3},Ef=[or(.4,.1,.2,1),.7],Af=[or(.5,0,.2,1),.7],Tf=[or(.4,0,.5,1),.55],bc=[Ef,Af,Tf],Zo={repouso:{comp:.18,giro:.1},espera:{comp:.27,giro:1/.6}},Sf=.5,ir={menor:90,maior:170,passo:1.1},Lf=.15,Rf=.45,zf=0,vc=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Pf=e=>(1-(1-Math.min(1,e))**3)/3;function Xt(e,t,{direto:a=!1,prende:i=!1,chapado:o=!1,comeco:r=0,ritmo:n=[1,1,1]}={}){let s=[],c=e.map(w=>{let R=document.createElementNS(yo,"svg"),q=document.createElementNS(yo,t().raio?"circle":"line");if(R.setAttribute("class","ob-traco"),R.setAttribute("aria-hidden","true"),R.setAttribute("focusable","false"),!o){let T=document.createElementNS(yo,"linearGradient"),z="ob-luz-"+ ++zf,I=!!t().raio;T.id=z,T.setAttribute("gradientUnits","userSpaceOnUse"),I||T.setAttribute("spreadMethod","repeat");for(let O=0;O<=12;O++){let W=O/12,K=I?(2*W-1)**2:Math.cos(Math.PI*W)**2,H=document.createElementNS(yo,"stop");H.setAttribute("offset",W.toFixed(4)),H.setAttribute("stop-color","currentColor"),H.falta=(1-Sf)*(1-K),T.append(H)}let F=document.createElementNS(yo,"defs");F.append(T),R.append(F),q.style.stroke=`url(#${z})`,s.push(T)}return R.append(q),w.append(R),q}),l=0,u=0,d=0,p=null,m="",f=0,g=0,h=0,b=0,x=0,C=0,y=-1,k=0,A=()=>!o&&(!!Zo[m]&&!vc()||k>0),v=()=>!o&&(k>0||C!==(A()?1:0)),N=()=>{let w=t();C!==y&&(y=C,s.forEach(R=>[...R.children].forEach(q=>q.setAttribute("stop-opacity",(1-C*q.falta).toFixed(3))))),c.forEach((R,q)=>{let T=Math.max(0,Math.min(1,u*c.length-q));if(R.style.visibility=T<.004?"hidden":"visible",R.setAttribute("stroke-width",w.grosso),w.raio){let z=w.centro,I=2*Math.PI*w.raio;if(R.setAttribute("cx",z),R.setAttribute("cy",z),R.setAttribute("r",w.raio),R.setAttribute("transform",`rotate(${(l%1*360-90+r).toFixed(2)} ${z} ${z})`),s[q]){let F=w.raio*Math.SQRT1_2;s[q].setAttribute("x1",z-F),s[q].setAttribute("y1",z+F),s[q].setAttribute("x2",z+F),s[q].setAttribute("y2",z-F),s[q].setAttribute("gradientTransform",`rotate(${(90-l%1*360).toFixed(2)} ${z} ${z})`)}T>.9995?R.removeAttribute("stroke-dasharray"):R.setAttribute("stroke-dasharray",(T*I).toFixed(2)+" "+I.toFixed(2))}else{if(s[q]){let F=w.comprimento+4,O=Math.max(ir.menor,Math.min(ir.maior,F*c.length/2));s[q].setAttribute("x1",0),s[q].setAttribute("x2",O),s[q].setAttribute("y1",0),s[q].setAttribute("y2",0),s[q].setAttribute("gradientTransform",`translate(${(x*O-q*F).toFixed(2)} 0)`)}let z=w.borda,I=w.fim??z;R.setAttribute("y1",w.alto/2),R.setAttribute("y2",w.alto/2),R.setAttribute("x1",z),R.setAttribute("x2",(z+Math.max(.01,(w.comprimento-I-z)*T+(w.fim?(I-z)*(1-T):0))).toFixed(2))}})},M=w=>{let{de:R,para:q,curva:T,dura:z}=p,I=w/z,F=T(I);if(u=R.comp+(q.comp-R.comp)*F,q.giro){let O=R.comp?Math.min(1,w/.3):1;d=R.giro+(q.giro-R.giro)*O}else{let O=R.giro*z;l=R.ini+O*Pf(I)+(q.ini-R.ini-O/3)*F,d=I>=1?0:R.giro*(1-Math.min(1,I))**2}},S=()=>{f||(h=0,f=requestAnimationFrame(E))},L=()=>{if(clearTimeout(g),p){let w=p.para;u=w.comp,l=w.giro?0:w.ini,d=0}l%=1,p=null,N(),v()&&S()},E=w=>{f=0,b++;let R=h?Math.min(.1,(w-h)/1e3):0;if(h=w,p&&(p.s+=R,M(p.s),p.s>=Math.max(p.dura,.3))){let q=p.para;if(!q.giro)return L();p=null,d=q.giro}d&&(!p||p.para.giro)&&(l+=d*R),v()&&(k=Math.max(0,k-R),x=(x+ir.passo*R)%1,C=A()?Math.min(1,C+R/Lf):Math.max(0,C-R/Rf)),N(),(p||d||v())&&(f=requestAnimationFrame(E))};return{desenha:N,vai(w){if(w===m)return;m=w;let R=w==="cheio"?1:w==="nada"?0:Zo[w]?.comp??Math.max(0,Math.min(1,w)),q=R<u?2:Zo[w]?0:1,T=bc[q][0],z=bc[q][1]*n[q],I=l+d*z/3,F={comp:R,giro:Zo[w]?.giro??0,ini:w==="nada"||i?I:Math.ceil(I-1e-6)};if(p={de:{ini:l,comp:u,giro:d},para:F,curva:T,dura:z,s:0},vc()||document.hidden)return k=0,C=A()?1:0,L();if(k=a?.35:z,a)return L();S();let O=b;clearTimeout(g),g=setTimeout(()=>{b===O&&(k=0,C=A()?1:0,L())},600)},fim(){cancelAnimationFrame(f),clearTimeout(g),c.forEach(w=>w.parentNode.remove())}}}var Ma=B(re(),1);var ii=B(re(),1);var nr=700;function Ya(e,t,a,i){let o=(0,ii.useRef)(null);(0,ii.useLayoutEffect)(()=>{let r=e.current,n=o.current=Xt([r],()=>a(r),{prende:!0,...i}),s=new ResizeObserver(()=>n.desenha());return s.observe(r),()=>{s.disconnect(),n.fim(),o.current=null}},[]),(0,ii.useLayoutEffect)(()=>{o.current?.vai(t)},[t])}function Xi(e){let[t,a]=(0,ii.useState)(e),i=(0,ii.useRef)(e);return(0,ii.useLayoutEffect)(()=>{let o=i.current;if(Object.is(o,e))return;let r=()=>{i.current=e,a(e)};if(typeof o!="number"||typeof e!="number"||pe()||document.hidden)return r();let n=Number.isInteger(e)?1:100,s=0,c=0,l=u=>{c||(c=u);let d=Math.min(1,(u-c)/nr);if(d>=1)return r();i.current=Math.round((o+(e-o)*(1-(1-d)**3))*n)/n,a(i.current),s=requestAnimationFrame(l)};return s=requestAnimationFrame(l),()=>cancelAnimationFrame(s)},[e]),t}var D=B(U(),1),ut={search:()=>(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("circle",{cx:"11",cy:"11",r:"6.5"}),(0,D.jsx)("path",{d:"m20 20-4.2-4.2"})]}),key:()=>(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("circle",{cx:"8",cy:"15.5",r:"4"}),(0,D.jsx)("path",{d:"M11 12.5 20 3.5M16 7.5l3 3M13.5 10l2 2"})]}),lock:()=>(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("rect",{x:"5",y:"11",width:"14",height:"10",rx:"2.5"}),(0,D.jsx)("path",{d:"M8 11V8a4 4 0 0 1 8 0v3"})]}),card:()=>(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2.5"}),(0,D.jsx)("path",{d:"M3 10h18M7 15h4"})]}),note:()=>(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("path",{d:"M7 3h8l4 4v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"}),(0,D.jsx)("path",{d:"M9 11h6M9 15h4"})]}),identity:()=>(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2.5"}),(0,D.jsx)("circle",{cx:"9",cy:"11",r:"2"}),(0,D.jsx)("path",{d:"M6 16a3 3 0 0 1 6 0M15 10h3M15 14h3"})]}),person:()=>(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("circle",{cx:"12",cy:"8",r:"3.5"}),(0,D.jsx)("path",{d:"M5 20a7 7 0 0 1 14 0"})]}),passkey:()=>(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("circle",{cx:"9",cy:"8",r:"3.5"}),(0,D.jsx)("path",{d:"M2.5 20a6.5 6.5 0 0 1 10-5.4"}),(0,D.jsx)("circle",{cx:"18",cy:"13",r:"2.5"}),(0,D.jsx)("path",{d:"M18 15.5V21l1.5-1.5"})]}),terminal:()=>(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2.5"}),(0,D.jsx)("path",{d:"m7 10 3 2.5L7 15M12.5 15H17"})]}),copy:()=>(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("rect",{x:"8",y:"8",width:"12",height:"12",rx:"2.5"}),(0,D.jsx)("path",{d:"M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"})]}),eye:()=>(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}),(0,D.jsx)("circle",{cx:"12",cy:"12",r:"3"})]}),"eye-off":()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("path",{d:"M4 4l16 16M10 5.7a9.4 9.4 0 0 1 2-.2c6 0 9.500 6.500 9.500 6.500a15.800 15.800 0 0 1-2.700 3.400M6.400 7.500A15.600 15.600 0 0 0 2.500 12S6 18.500 12 18.500a9.300 9.300 0 0 0 3.600-.700"})}),refresh:()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("path",{d:"M20 11a8 8 0 0 0-14.500-3.500L4 9M4 4v5h5M4 13a8 8 0 0 0 14.500 3.500L20 15M20 20v-5h-5"})}),star:()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("path",{d:"m12 3.500 2.600 5.300 5.900.900-4.300 4.100 1 5.800L12 16.900l-5.200 2.700 1-5.800L3.500 9.700l5.900-.900z"})}),shield:()=>(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("path",{d:"M12 3 5 6v5.500c0 4.300 2.900 7.900 7 9.500 4.100-1.600 7-5.200 7-9.500V6z"}),(0,D.jsx)("path",{d:"m9 12 2.200 2.200L15 10.500"})]}),plus:()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("path",{d:"M12 5v14M5 12h14"})}),"chevron-down":()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("path",{d:"m6 9 6 6 6-6"})}),back:()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("path",{d:"m15 6-6 6 6 6"})}),settings:()=>(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("circle",{cx:"12",cy:"12",r:"3"}),(0,D.jsx)("path",{d:"M12 2.5v3M12 18.5v3M21.5 12h-3M5.5 12h-3M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1M18.7 18.7l-2.1-2.1M7.4 7.4 5.3 5.3"})]}),vault:()=>(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2.5"}),(0,D.jsx)("circle",{cx:"12",cy:"12",r:"3"}),(0,D.jsx)("path",{d:"M12 9V7.500M12 16.500V15"})]}),open:()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("path",{d:"M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"})}),alert:()=>(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("path",{d:"M12 4 2.500 20h19z"}),(0,D.jsx)("path",{d:"M12 10v4.500M12 17.500v.100"})]}),check:()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("path",{d:"m5 12.500 4.500 4.500L19 7.500"})}),backspace:()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("path",{d:"M9 5.500h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9a2 2 0 0 1-1.560-.75L3 12l4.440-5.750A2 2 0 0 1 9 5.500zM11.700 9.700l4.600 4.600M16.300 9.700l-4.600 4.600"})}),x:()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("path",{d:"M6 6l12 12M18 6 6 18"})}),minus:()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("path",{d:"M5 12h14"})}),square:()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("rect",{x:"5",y:"5",width:"14",height:"14",rx:"1.500"})}),fingerprint:()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("path",{d:"M7 4.800A9 9 0 0 1 21 12v2M3.600 9A9 9 0 0 0 3 12v3M8 19a8 8 0 0 1-.500-3v-4a4.500 4.500 0 0 1 9 0v2a12 12 0 0 1-1 5M12 12v3a10 10 0 0 0 .800 4"})}),face:()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("path",{d:"M3.5 8V6.5a3 3 0 0 1 3-3H8M16 3.5h1.5a3 3 0 0 1 3 3V8M20.5 16v1.5a3 3 0 0 1-3 3H16M8 20.5H6.5a3 3 0 0 1-3-3V16M8 8.8v1.5M16 8.8v1.5M12.4 9v3.4a.8.8 0 0 1-.8.8h-.3M8.7 15.8a4.7 4.7 0 0 0 6.6 0"})}),share:()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("path",{d:"M12 15V3.500M8 7l4-3.500L16 7M5 12v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"})}),edit:()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("path",{d:"M4 20h4L19 9l-4-4L4 16zM13.500 6.500l4 4"})}),all:()=>(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("rect",{x:"3",y:"3",width:"7.500",height:"7.500",rx:"2"}),(0,D.jsx)("rect",{x:"13.500",y:"3",width:"7.500",height:"7.500",rx:"2"}),(0,D.jsx)("rect",{x:"3",y:"13.500",width:"7.500",height:"7.500",rx:"2"}),(0,D.jsx)("rect",{x:"13.500",y:"13.500",width:"7.500",height:"7.500",rx:"2"})]}),wand:()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("path",{d:"M4 20 15 9M13 7l4 4M17.500 3v3M16 4.500h3M20 10v2M19 11h2"})}),archive:()=>(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("rect",{x:"3",y:"4",width:"18",height:"5",rx:"1.500"}),(0,D.jsx)("path",{d:"M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4"})]}),trash:()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("path",{d:"M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M10 11v6M14 11v6"})}),tag:()=>(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("path",{d:"M3 12V5a2 2 0 0 1 2-2h7l9 9-9 9z"}),(0,D.jsx)("circle",{cx:"8",cy:"8",r:"1.500"})]}),people:()=>(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("circle",{cx:"9",cy:"8",r:"3.500"}),(0,D.jsx)("path",{d:"M2.500 20a6.500 6.500 0 0 1 13 0M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.500a6.500 6.500 0 0 1 3.500 5.500"})]}),history:()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("path",{d:"M3.500 12a8.500 8.500 0 1 0 2.700-6.200L3.500 8M3.500 3.500V8H8M12 7.500V12l3 2"})}),link:()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("path",{d:"M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"})}),globe:()=>(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("circle",{cx:"12",cy:"12",r:"9"}),(0,D.jsx)("path",{d:"M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"})]}),download:()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("path",{d:"M12 3.500V15M8 11.500l4 3.500 4-3.500M5 20h14"})}),device:()=>(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("rect",{x:"3",y:"4",width:"18",height:"12",rx:"2"}),(0,D.jsx)("path",{d:"M8 20h8M12 16v4"})]}),bolt:()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("path",{d:"M13 3 5 13.500h6L10 21l8-10.500h-6z"})}),ship:()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("path",{d:"M12 3.600 18.600 20 12 16.600 5.400 20z",fill:"currentColor"})}),snake:()=>(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("path",{d:"M4 19.500h11.500a3.750 3.750 0 0 0 0-7.500h-7a3.750 3.750 0 0 1 0-7.500H16"}),(0,D.jsx)("circle",{cx:"19",cy:"4.500",r:"1.800",fill:"currentColor"})]}),mic:()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("path",{d:"M12 3a3 3 0 0 1 3 3v5.500a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"})}),volume:()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("path",{d:"M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9.200a4 4 0 0 1 0 5.600M18 6.700a7.500 7.500 0 0 1 0 10.600"})}),"volume-off":()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("path",{d:"M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"})}),more:()=>(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("circle",{cx:"5",cy:"12",r:"1.200"}),(0,D.jsx)("circle",{cx:"12",cy:"12",r:"1.200"}),(0,D.jsx)("circle",{cx:"19",cy:"12",r:"1.200"})]}),clip:()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("path",{d:"M20 11.500 12.500 19a5 5 0 0 1-7-7L13 4.500a3.500 3.500 0 0 1 5 5L10.500 17a2 2 0 0 1-3-3L14 7.500"})}),fill:()=>(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("rect",{x:"2",y:"5.5",width:"20",height:"13",rx:"4"}),(0,D.jsx)("circle",{cx:"7.500",cy:"12",r:"1.300",fill:"currentColor",stroke:"none"}),(0,D.jsx)("circle",{cx:"11.700",cy:"12",r:"1.300",fill:"currentColor",stroke:"none"}),(0,D.jsx)("path",{d:"M16.500 9.500v5"})]}),scan:()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("path",{d:"M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M4 12h16"})}),send:()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("path",{d:"M20.5 3.5 10.8 13.2M20.5 3.5l-6 17-3.7-7.3-7.3-3.7z"})}),"arrow-right":()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("path",{d:"M5 12h14M13 6l6 6-6 6"})}),bell:()=>(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("path",{d:"M6 15.500V10a6 6 0 0 1 12 0v5.500l1.500 1.500h-15z"}),(0,D.jsx)("path",{d:"M10 20h4"})]}),pin:()=>(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("path",{d:"M12 21c-4-4.400-6.500-7.700-6.500-11.500a6.500 6.500 0 0 1 13 0c0 3.800-2.500 7.100-6.500 11.500z"}),(0,D.jsx)("circle",{cx:"12",cy:"9.5",r:"2.3"})]}),camera:()=>(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("path",{d:"M5.500 7.300h2.200L9.300 5h5.400l1.600 2.300h2.200A2.500 2.500 0 0 1 21 9.800v6.700a2.500 2.500 0 0 1-2.500 2.500h-13A2.500 2.500 0 0 1 3 16.500V9.800a2.500 2.500 0 0 1 2.500-2.500z"}),(0,D.jsx)("circle",{cx:"12",cy:"12.8",r:"3.2"})]}),sun:()=>(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("circle",{cx:"12",cy:"12",r:"4"}),(0,D.jsx)("path",{d:"M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M18.400 5.600 17 7M7 17l-1.400 1.400"})]}),moon:()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("path",{d:"M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z"})}),phone:()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("path",{d:"M6.500 4h3l1.600 4.200-2 1.500a11 11 0 0 0 5.200 5.200l1.500-2L20 14.500v3a2 2 0 0 1-2.200 2A15.500 15.500 0 0 1 4.500 6.200 2 2 0 0 1 6.500 4z"})}),"phone-off":()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("path",{d:"M3.600 14.600c-.500-1.200-.100-2.600 1-3.400a13 13 0 0 1 14.800 0c1.100.800 1.500 2.200 1 3.400l-.400.900c-.200.500-.800.800-1.300.600l-2.900-.900c-.500-.200-.800-.600-.800-1.100v-1.900a10 10 0 0 0-6 0v1.900c0 .500-.300.900-.800 1.100l-2.900.900c-.500.200-1.100-.100-1.300-.600z"})}),heart:()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("path",{d:"M12 20s-7.500-4.500-7.500-10A4.200 4.200 0 0 1 12 7.300 4.200 4.200 0 0 1 19.500 10c0 5.500-7.500 10-7.500 10z"})}),comment:()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("path",{d:"M5 5.500h14A1.500 1.500 0 0 1 20.500 7v8a1.500 1.500 0 0 1-1.500 1.500h-7L7.500 20v-3.500H5A1.500 1.500 0 0 1 3.500 15V7A1.500 1.500 0 0 1 5 5.500z"})}),reply:()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("path",{d:"M9.500 6 4.500 11l5 5M5 11h8.500a6 6 0 0 1 6 6v1.500"})}),grip:()=>(0,D.jsx)(D.Fragment,{children:(0,D.jsx)("path",{d:"M5 9h14M5 15h14"})}),clock:()=>(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("circle",{cx:"12",cy:"12",r:"8"}),(0,D.jsx)("path",{d:"M12 8v4.200l2.800 1.800"})]})},Qo={search:[.25,.25],key:[0,-.5],lock:[0,.5],person:[0,.25],passkey:[-.5,.75],check:[0,.24],fingerprint:[0,-.86],share:[0,-.23],edit:[-.51,.5],wand:[.5,-.49],trash:[-.07,.5],people:[0,.25],download:[.04,-.25],bolt:[-.5,0],clip:[.25,-.27],moon:[-.34,.34]};var Bt=B(U(),1),If=(e,t)=>(0,Ma.isValidElement)(e)&&e.type==="svg"&&e.props.width==null&&e.props.height==null?(0,Ma.cloneElement)(e,{width:t,height:t}):e??null,ue=({nome:e,size:t=18})=>typeof e!="string"?If(e,t):ut[e]?(0,Bt.jsx)("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:ut[e]()}):null;function _o(){let e=(0,Ma.useRef)(null);return Ya(e,"espera",()=>({raio:6.5,grosso:2,centro:9})),(0,Bt.jsx)("span",{className:"ob-giro","aria-hidden":"true",children:(0,Bt.jsx)("span",{ref:e,className:"ob-anel",style:{"--anel":"18px"}})})}var $t=(...e)=>t=>e.forEach(a=>{typeof a=="function"?a(t):a&&(a.current=t)}),Xa=(e,t)=>_(e).split(/\{(\w+)\}/).map((a,i)=>(0,Bt.jsx)(Ma.Fragment,{children:i%2?t[a]:a},i));function Jo({botao:e,rotulo:t,vazio:a,parado:i,espera:o,onDictate:r,dictating:n,disabled:s}){let c=!!r&&!o&&(n||a);return(0,Bt.jsx)("button",{ref:e,type:c?"button":"submit",className:"ob-pede__envia",onClick:c&&!s?r:void 0,"aria-label":c?_(n?"aui.dictate.stop":"aui.dictate"):t,"aria-disabled":(c?s:i)||void 0,children:o?(0,Bt.jsx)(_o,{}):(0,Bt.jsx)(ue,{nome:c?n?"square":"mic":"arrow-right"})})}function Ca({erro:e,children:t}){let[a,i]=(0,Ma.useState)(e);(0,Ma.useEffect)(()=>{e&&i(e)},[e]);let o=e||a;return(0,Bt.jsxs)("div",{className:"ob-falha","data-erro":e?"":void 0,children:[t,(0,Bt.jsx)("div",{className:"ob-falha__gaveta","aria-hidden":e?void 0:!0,children:(0,Bt.jsx)("p",{children:o&&(0,Bt.jsxs)(Bt.Fragment,{children:[(0,Bt.jsx)(ue,{nome:"alert",size:16}),(0,Bt.jsx)("span",{children:o})]})})})]})}var di=null,St=null,yc=0,ur=0,rr=null,sr=e=>(e??"").replace(/\s+/g," ").trim(),Df=e=>[e,...e.querySelectorAll("*")].some(t=>t.scrollWidth>t.clientWidth+1&&t.clientWidth>0&&getComputedStyle(t).overflowX!=="visible"),Bf=(e,t)=>sr(e.textContent).includes(sr(t))&&!Df(e);function xc(e){let t=e.getAttribute("title");e.removeAttribute("title"),e.dataset.dica=t,t&&!e.hasAttribute("aria-label")&&!e.hasAttribute("aria-labelledby")&&!sr(e.textContent)&&e.setAttribute("aria-label",t)}function _c(e){let t=e.getBoundingClientRect(),a=St.offsetWidth,i=St.offsetHeight,o=10,r=8,n=t.top-o-i>=r;St.dataset.side=n?"top":"bottom",St.style.top=Math.round(n?t.top-o-i:t.bottom+o)+"px",St.style.left=Math.round(Math.min(Math.max(r,t.left+t.width/2-a/2),document.documentElement.clientWidth-r-a))+"px"}function Ff(){let e=di,t=e?.dataset.dica;!t||!e.isConnected||Bf(e,t)||e.getAttribute("aria-expanded")==="true"||(St=document.createElement("span"),St.className="ui-tipc ob-nota",St.setAttribute("popover","manual"),St.setAttribute("aria-hidden","true"),Date.now()<ur&&(St.dataset.instant=""),St.textContent=t,(e.closest(".ob")??document.body).appendChild(St),St.showPopover?.(),_c(e))}function en(){clearTimeout(yc),St&&(St.remove(),St=null,ur=Date.now()+300)}function cr(){en(),rr?.disconnect(),di=null}function Hf(e){di&&!(di.isConnected&&di.contains(e.target))&&cr();let t=e.target.closest?.("[title], [data-dica]");if(!(!t||t===di||!t.closest(".ob"))){di&&cr();for(let a=t;a&&a.nodeType===1;a=a.parentElement)a.hasAttribute("title")&&xc(a);e.pointerType==="touch"||t.closest(".ob-dica")||(di=t,rr=new MutationObserver(()=>{t.hasAttribute("title")&&(xc(t),St&&(St.textContent=t.dataset.dica,_c(t)))}),rr.observe(t,{attributes:!0,attributeFilter:["title"]}),yc=setTimeout(Ff,Date.now()<ur?0:500))}}typeof document=="object"&&typeof document.addEventListener=="function"&&typeof MutationObserver=="function"&&!globalThis.__obDica&&(globalThis.__obDica=!0,document.addEventListener("pointerover",Hf,!0),document.documentElement?.addEventListener("pointerleave",cr),document.addEventListener("pointerdown",en,!0),document.addEventListener("scroll",en,!0),document.addEventListener("keydown",en,!0));var lr="data-ponteiro",Of=["Shift","Control","Alt","Meta","CapsLock"];if(typeof document<"u"){let e=document.documentElement;e.setAttribute(lr,""),addEventListener("pointerdown",()=>e.setAttribute(lr,""),!0),addEventListener("keydown",t=>{!Of.includes(t.key)&&!t.metaKey&&!t.ctrlKey&&e.removeAttribute(lr)},!0)}var Nc=B(re(),1),X=B(U(),1);function Lt({name:e,size:t=16,...a}){let i=ut[e];if(!i)return null;let[o,r]=Qo[e]??[0,0];return(0,X.jsx)("svg",{width:t,height:t,viewBox:`${o} ${r} 24 24`,fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",...a,children:i()},e)}var Mc=Object.keys(ut),wo=(e,t)=>e==="blipen"?(0,X.jsx)(pr,{size:t??14}):typeof e=="string"?(0,X.jsx)(Lt,{name:e,size:t}):e,qf=e=>{e.preventDefault(),e.stopPropagation()};function dr({icon:e,iconRight:t,loading:a,onClick:i,...o}){let r=a?{"data-loading":!0,"aria-busy":!0,"aria-disabled":!0}:null;return(0,X.jsx)(Pe,{icon:a&&e?(0,X.jsx)(mr,{size:18}):wo(e),iconRight:wo(t),onClick:a?qf:i,...o,...r})}function Cc({icon:e,...t}){return(0,X.jsx)(bt,{icon:wo(e),...t})}function Ec({children:e,...t}){let a=(0,Ee.isValidElement)(e)?e:Nc.Children.toArray(e)[0]??e,i=(0,Ee.isValidElement)(a)&&typeof a.type!="string";return(0,X.jsx)(Vs,{...t,children:i?(0,X.jsx)("span",{className:"ob-dica",children:a}):a})}function Ac({icon:e,...t}){return(0,X.jsx)(Va,{icon:wo(e,12),...t})}function Tc({icon:e,...t}){return(0,X.jsx)(Ts,{icon:e===void 0?void 0:wo(e,20),...t})}var $f=260,wc=e=>e!=null&&typeof e!="boolean"&&e!=="";function Ai(e){return function(a){let{error:i,hint:o,className:r}=a,n=wc(i),s=(0,Ee.useRef)(null),[c,l]=(0,Ee.useState)(n),[u,d]=(0,Ee.useState)(!1);return n&&(s.current=i),c!==n&&(l(n),d(c&&!n&&!i&&!wc(o))),(0,Ee.useEffect)(()=>{if(!u)return;let p=setTimeout(()=>d(!1),$f);return()=>clearTimeout(p)},[u]),(0,X.jsx)(e,{...a,error:u?s.current:i,className:[r,u&&"ob-fechando"].filter(Boolean).join(" ")||void 0})}}var Wf=Ai(Ws),Sc=Ai($s),Lc=Ai(mc),Rc=Ai(Ps),zc=Ai(qs),Pc=Ai(Ss),Ic=Ai(gs);function Dc({prefixIcon:e,suffixIcon:t,prefix:a,suffix:i,...o}){return(0,X.jsx)(Wf,{prefix:e?(0,X.jsx)(Lt,{name:e}):a,suffix:t?(0,X.jsx)(Lt,{name:t}):i,...o})}function Bc(e){let t=(0,Ee.useRef)(null),a=e.type==="single"&&e.variant==="tray";return(0,Ee.useLayoutEffect)(()=>{let i=t.current?.querySelector(".ui-tglc");if(!a||!i)return;let o=document.createElement("span");o.className="ob-peca",o.setAttribute("aria-hidden","true");let r=null,n=()=>{let l=i.querySelector('.ui-tglc__item[aria-pressed="true"]');if(!l){o.dataset.fora="",r=null;return}let u=l.offsetLeft,d=i.clientWidth-u-l.offsetWidth;o.dataset.lado=r===null?"":u>r?"direita":u<r?"esquerda":o.dataset.lado,o.style.left=u+"px",o.style.right=d+"px",delete o.dataset.fora,r=u};i.dataset.desliza="",i.append(o),n();let s=new MutationObserver(n),c=new ResizeObserver(n);return s.observe(i,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["aria-pressed"]}),c.observe(i),()=>{s.disconnect(),c.disconnect(),o.remove(),delete i.dataset.desliza}},[a]),(0,X.jsx)("span",{ref:t,style:{display:"contents"},children:(0,X.jsx)(gc,{...e})})}function pr({size:e=16,...t}){return(0,X.jsxs)("svg",{viewBox:"8 6 31.5 36",width:e*31.5/36,height:e,fill:"currentColor",role:"img","aria-label":"Blipen",style:{display:"block",flex:"none"},...t,children:[(0,X.jsx)("rect",{x:"8",y:"6",width:"12",height:"36",rx:"3"}),(0,X.jsx)("path",{d:"M25 6h5a8 8 0 0 1 0 16h-5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z",opacity:".42"}),(0,X.jsx)("path",{d:"M25 25h6a8.5 8.5 0 0 1 0 17h-6a2 2 0 0 1-2-2V27a2 2 0 0 1 2-2z"})]})}function Fc({initial:e,icon:t,src:a,srcTone:i,picture:o,size:r="md"}){let n=r==="lg"?30:r==="sm"?18:22,s="ob-tile ob-tile--mark"+(r!=="md"?" ob-tile--"+r:"");return(0,X.jsx)("span",{className:s,"aria-hidden":"true",children:o?(0,X.jsx)("img",{className:"ob-tile__foto",src:o,alt:""}):a?(0,X.jsx)("img",{src:a,alt:"",width:n,height:n,"data-tone":i}):t?(0,X.jsx)(Lt,{name:t,size:n}):e})}function Hc(e,t,a){let i=(0,Ee.useRef)(null);(0,Ee.useLayoutEffect)(()=>{let o=i.current=a(e.current),r=new ResizeObserver(()=>o.desenha());return r.observe(e.current),()=>{r.disconnect(),o.fim(),i.current=null}},[]),(0,Ee.useLayoutEffect)(()=>{i.current?.vai(t)},[t])}function an({destino:e,size:t,raio:a,grosso:i,classe:o="",prende:r,chapado:n,ritmo:s}){let c=(0,Ee.useRef)(null);return Hc(c,e,l=>Xt([l],()=>({raio:a,grosso:i,centro:t/2}),{prende:r,chapado:n,ritmo:s})),(0,X.jsx)("span",{ref:c,className:"ob-anel "+o,"aria-hidden":"true",style:{"--anel":t+"px"}})}function mr({size:e=18,label:t,className:a,...i}){return(0,X.jsx)("span",{...i,className:["ob-giro",a].filter(Boolean).join(" "),...t?{role:"status","aria-label":t}:{"aria-hidden":!0},children:(0,X.jsx)(an,{destino:"espera",size:e,raio:e*.36,grosso:Math.max(2,e*.11)},e)})}var Oc=e=>({comprimento:e.clientWidth,alto:e.clientHeight,grosso:4,borda:e.clientHeight/2});function qc({value:e,max:t=100,label:a,valueText:i,showValue:o=!0,hint:r,className:n,"aria-label":s,...c}){ie();let l=(0,Ee.useRef)(null),u=(0,Ee.useId)(),d=Number(t)>0?Number(t):100,p=e==null||e===""||Number.isNaN(Number(e)),m=p?0:Math.max(0,Math.min(1,Number(e)/d)),f=i??ge(m,{style:"percent",maximumFractionDigits:0});return Hc(l,p?"nada":m,g=>Xt([g],()=>Oc(g))),(0,X.jsxs)("div",{...c,className:["ob-barra",n].filter(Boolean).join(" "),"data-espera":p||void 0,children:[a!=null&&(0,X.jsxs)("div",{className:"ob-barra__topo",children:[(0,X.jsx)("span",{id:u,children:a}),o&&!p&&(0,X.jsx)("span",{className:"ob-barra__valor","aria-hidden":"true",children:f})]}),(0,X.jsx)("div",{ref:l,className:"ob-barra__trilho",role:"progressbar","aria-label":a==null?s:void 0,"aria-labelledby":a!=null?u:void 0,"aria-valuemin":0,"aria-valuemax":d,"aria-valuenow":p?void 0:Math.max(0,Math.min(d,Number(e))),"aria-valuetext":p?void 0:String(f),"aria-describedby":r!=null?u+"-dica":void 0}),r!=null&&(0,X.jsx)("p",{id:u+"-dica",className:"ob-barra__dica",children:r})]})}function $c(e){let t=(0,Ee.useRef)(null);return(0,Ee.useLayoutEffect)(()=>{let a=t.current.querySelector(".ui-progressc__bar"),i=Xt([a],()=>Oc(a)),o=()=>i.vai(Number(a.getAttribute("aria-valuenow"))/(Number(a.getAttribute("aria-valuemax"))||1));o();let r=new MutationObserver(o),n=new ResizeObserver(()=>i.desenha());return r.observe(a,{attributes:!0,attributeFilter:["aria-valuenow","aria-valuemax"]}),n.observe(a),()=>{r.disconnect(),n.disconnect(),i.fim()}},[]),(0,X.jsx)("div",{ref:t,className:"ob-etapas",children:(0,X.jsx)(Bs,{...e})})}function Wc({value:e,max:t=100,caption:a,state:i="idle",icon:o="fingerprint",label:r,onClick:n}){let s=e!=null,c=s?Math.min(1,Math.max(0,Number(e)/Number(t)||0)):i==="done"?"cheio":i==="reading"?"espera":"repouso",l=(0,X.jsx)(an,{destino:c,size:184,raio:80,grosso:4.6,classe:"ob-anel--dial"});return s?(0,X.jsxs)("div",{className:"ob-dial ob-dial--gauge",role:"img","aria-label":r??e+" / "+t,children:[l,(0,X.jsxs)("span",{className:"ob-dial__knob",children:[(0,X.jsx)("strong",{children:e},e),a?(0,X.jsx)("small",{children:a}):null]})]}):(0,X.jsxs)("button",{type:"button",className:"ob-dial","data-state":i,"aria-label":r,"aria-busy":i==="reading"||void 0,onClick:n,children:[l,(0,X.jsxs)("span",{className:"ob-dial__knob",children:[(0,X.jsx)("span",{className:"ob-dial__icone",children:(0,X.jsx)(Lt,{name:o,size:44})}),(0,X.jsx)("span",{className:"ob-dial__certo",children:(0,X.jsx)(Lt,{name:"check",size:44})})]})]})}var Vf=[.36,.72,.78];function fr({state:e="idle",icon:t="arrow-right",label:a,onClick:i}){let[o,r]=(0,Ee.useState)(!0);(0,Ee.useEffect)(()=>{if(e==="idle")return r(!0);if(r(!1),e!=="done")return;let s=setTimeout(()=>r(!0),1010);return()=>clearTimeout(s)},[e]);let n=e==="idle"||e==="done"&&o;return(0,X.jsxs)("button",{type:"button",className:"ob-next","data-ocupado":n?void 0:"","aria-label":a,"aria-busy":e==="reading"||void 0,onClick:i,children:[(0,X.jsx)(an,{chapado:!0,destino:n?"nada":e==="done"?"cheio":"espera",size:84,raio:40,grosso:3.4,classe:"ob-anel--fora",prende:!0,ritmo:Vf}),(0,X.jsx)(Lt,{name:t,size:22,strokeWidth:"2.2"})]})}function Vc({theme:e="light",label:t,onChange:a,egg:i}){let o=!!i||e==="dark";return(0,X.jsx)("button",{type:"button",className:"ob-theme",role:"switch","aria-checked":o,"aria-label":t,onClick:r=>a&&Ui(()=>a(o?"light":"dark"),r.currentTarget),children:(0,X.jsx)("span",{children:i?(0,X.jsx)(Lt,{name:i,size:14,strokeWidth:"2.2"}):(0,X.jsx)(Lt,{name:o?"moon":"sun",size:14,strokeWidth:"2.2"})})})}var jf={duration:340,easing:"cubic-bezier(0.22, 1, 0.36, 1)"},Uf=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,kc=new WeakMap;function jc(e,t,a){(0,Ee.useLayoutEffect)(()=>{let i=e.current,o=i?.closest(a);if(!t||!o)return;let r=kc.get(o);if(kc.set(o,i),!r||r===i||!r.isConnected||Uf()||!i.animate)return;let n=r.getBoundingClientRect();r.getAnimations?.().forEach(d=>d.cancel());let s=i.getBoundingClientRect();if(!n.width||!s.width)return;let c=s.width/i.offsetWidth||1,l=(n.left-s.left)/c,u=(n.top-s.top)/c;i.animate([{transform:`translate(${l}px, ${u}px)`,width:n.width/c+"px"},{transform:"none",width:i.offsetWidth+"px"}],jf)},[t])}function Uc(e){let t=(0,Ee.useRef)(null),a=(0,Ee.useRef)(null);return(0,Ee.useLayoutEffect)(()=>{let i=t.current,o=a.current,r=null,n=null,s=()=>{let u=i.querySelector('[aria-selected="true"] > .ui-tvc__row'),d=u&&u.offsetHeight>0&&!u.closest(".ui-tvc__fold:not([data-open])");if(o.dataset.visivel=d?"sim":"nao",!d){r=null;return}let p=i.getBoundingClientRect().width/i.offsetWidth||1,m=Math.round((u.getBoundingClientRect().top-i.getBoundingClientRect().top)/p);if(u===r&&m===n)return;let f=r&&u!==r;o.style.transitionProperty=f?"":"opacity",o.style.height=u.offsetHeight+"px",o.style.transform=`translateY(${m}px)`,r=u,n=m};s();let c=new MutationObserver(s);c.observe(i,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["aria-selected","data-open"]});let l=new ResizeObserver(s);return l.observe(i),()=>{c.disconnect(),l.disconnect()}},[]),(0,X.jsxs)("div",{ref:t,className:"ob-arvore",children:[(0,X.jsx)("span",{ref:a,className:"ob-arvore__marca","aria-hidden":"true"}),(0,X.jsx)(js,{...e})]})}function on({icon:e,label:t,current:a=!1,badge:i,onClick:o,...r}){let n=(0,Ee.useRef)(null);return jc(n,a,".ob-tabbar, nav"),(0,X.jsxs)("button",{type:"button",className:"ob-tab","aria-current":a?"page":void 0,onClick:o,...r,children:[(0,X.jsx)("span",{ref:n,className:"ob-marca","aria-hidden":"true"}),(0,X.jsxs)("span",{className:"ob-tab__icon",children:[typeof e=="string"?(0,X.jsx)(Lt,{name:e,size:20}):(0,X.jsx)(ue,{nome:e,size:20}),i!=null&&i!==""&&(0,X.jsx)("span",{className:"ob-tab__badge",children:(0,X.jsx)(Va,{tone:"warning",count:Number(i)})})]}),(0,X.jsx)("span",{className:"ob-tab__label",children:t})]})}function Kc({icon:e,label:t,count:a,current:i=!1,href:o="#",children:r,...n}){let s=(0,Ee.useRef)(null);return jc(s,i,"nav, aside, .ob-shell__side, .ob-settings__nav, .ob-card"),(0,X.jsxs)("a",{className:"ob-nav",href:o,"aria-current":i?"page":void 0,...n,children:[(0,X.jsx)("span",{ref:s,className:"ob-marca","aria-hidden":"true"}),e&&(0,X.jsx)(Lt,{name:e}),(0,X.jsx)("span",{className:"ob-nav__label",children:t??r}),a!=null&&(0,X.jsx)("span",{className:"ob-nav__count",children:a})]})}function Gc(e){let[t,a]=(0,Ee.useState)(e),[i,o]=(0,Ee.useState)(0);return t!==e&&(a(e),o(i+1)),i}var hr=e=>Gc(e)>0;function tn({icon:e="bell",on:t=!1,denied:a=!1,count:i,done:o=!1,className:r,...n}){let s=hr(t),c=a&&!t&&!o,l=Gc(c);return(0,X.jsxs)("span",{...n,className:["ob-dial ob-sinal",r].filter(Boolean).join(" "),"data-state":o?"done":"idle","data-icone":e,"data-on":t||void 0,"data-acorda":t&&s||void 0,"data-cala":c&&l>0||void 0,"aria-hidden":"true",children:[(0,X.jsx)(an,{destino:o?"cheio":"nada",size:184,raio:80,grosso:4.6,classe:"ob-anel--dial"}),(0,X.jsxs)("span",{className:"ob-dial__knob",children:[(0,X.jsx)("span",{className:"ob-sinal__luz"}),(0,X.jsxs)("span",{className:"ob-dial__icone",children:[(0,X.jsx)(Lt,{name:e,size:44},l),c&&(0,X.jsxs)("svg",{className:"ob-sinal__risco",viewBox:"0 0 24 24",width:"44",height:"44","aria-hidden":"true",children:[(0,X.jsx)("path",{d:"M4.2 3.2 20.8 19.8",pathLength:"1"}),(0,X.jsx)("path",{d:"M3.5 3.5 20.5 20.5",pathLength:"1"})]},"risco"+l)]}),(0,X.jsx)("span",{className:"ob-dial__certo",children:(0,X.jsx)(Lt,{name:"check",size:44})}),e==="pin"&&(0,X.jsx)("span",{className:"ob-sinal__onda"}),i!=null&&(0,X.jsx)("span",{className:"ob-sinal__conta",children:i})]})]})}function gr({icon:e,label:t,allowed:a=!1,busy:i=!1,disabled:o,allowedText:r,notAllowedText:n,onChange:s,className:c,...l}){ie();let u=i?_("aui.perm.waiting"):a?r??_("aui.perm.allowed"):n??_("aui.perm.notAllowed"),d=hr(u);return(0,X.jsxs)("div",{...l,className:["ob-permissao",c].filter(Boolean).join(" "),"data-allowed":a||void 0,"data-disabled":o||void 0,children:[e&&(0,X.jsx)(Lt,{name:e,size:18}),(0,X.jsx)(Jn,{placement:"end",label:t,description:(0,X.jsx)("span",{className:"ob-permissao__estado","data-entra":d||void 0,children:u},u),checked:a,disabled:o,"aria-busy":i||void 0,onChange:p=>!i&&s?.(p.target.checked)})]})}function br({step:e=1,total:t,className:a,...i}){return ie(),(0,X.jsx)("span",{role:"img","aria-label":_("aui.step",{step:e,total:t}),...i,className:["ob-pontos",a].filter(Boolean).join(" "),children:Array.from({length:t},(o,r)=>(0,X.jsx)("i",{"data-atual":r+1===e||void 0},r))})}function Yc({steps:e,granted:t,defaultGranted:a=[],defaultStep:i=1,onChange:o,onRequest:r,onSkip:n,onDone:s,doneTitle:c,doneText:l,className:u,style:d,"aria-label":p}){ie();let m=e.length,[f,g]=(0,Ee.useState)(a),[h,b]=(0,Ee.useState)(i),[x,C]=(0,Ee.useState)([]),[y,k]=(0,Ee.useState)([]),A=t??f,v=(0,Ee.useRef)(A),N=(0,Ee.useRef)(new Set);(0,Ee.useLayoutEffect)(()=>{v.current=A},[A]);let M=Math.max(1,Math.min(m+1,h)),S=M>m,L=hr(M),E=(T,z)=>{let I=v.current.filter(F=>F!==T).concat(z?T:[]);t===void 0&&(v.current=I,g(I)),o?.(I)},w=async(T,z)=>{if(!z||!r)return E(T,z);if(N.current.has(T))return;N.current.add(T),C([...N.current]),k(F=>F.filter(O=>O!==T));let I=!1;try{I=await r(T)===!0}catch{}N.current.delete(T),C([...N.current]),I?E(T,!0):k(F=>[...F,T])},R=S?c??_("aui.perm.allSet"):e[M-1].title,q=S?_("aui.perm.done"):_("aui.step",{step:M,total:m});return(0,X.jsxs)("section",{className:["ob-fluxo",u].filter(Boolean).join(" "),"aria-label":p??_("aui.perm.label"),style:{...d,"--passo":M-1},children:[(0,X.jsxs)("div",{className:"ob-fluxo__topo",children:[(0,X.jsx)("span",{className:"ob-fluxo__conta","data-entra":L||void 0,"aria-hidden":"true",children:q},q),(0,X.jsxs)("span",{className:"ob-sr",role:"status",children:[q+". ",R]}),n&&!S&&(0,X.jsx)(dr,{variant:"ghost",size:"sm",onClick:()=>n(A),children:_("aui.perm.skip")})]}),(0,X.jsxs)("div",{className:"ob-fluxo__trilho",children:[e.map((T,z)=>(0,X.jsxs)("div",{className:"ob-fluxo__etapa","data-fora":z!==M-1||void 0,children:[(0,X.jsx)(tn,{icon:T.icon,on:A.includes(T.id),denied:y.includes(T.id),count:T.count}),(0,X.jsxs)("div",{className:"ob-fluxo__texto",children:[(0,X.jsx)("h2",{className:"text-heading",children:T.title}),T.text!=null&&(0,X.jsx)("p",{children:T.text})]}),(0,X.jsx)(gr,{icon:T.icon,label:T.label,allowed:A.includes(T.id),busy:x.includes(T.id),onChange:I=>w(T.id,I)})]},T.id)),(0,X.jsxs)("div",{className:"ob-fluxo__etapa","data-fora":!S||void 0,children:[(0,X.jsx)(tn,{done:S}),(0,X.jsxs)("div",{className:"ob-fluxo__texto",children:[(0,X.jsx)("h2",{className:"text-heading",children:c??_("aui.perm.allSet")}),l!=null&&(0,X.jsx)("p",{children:l})]}),(0,X.jsx)("ul",{className:"ob-fluxo__resumo","data-entra":S&&L||void 0,children:e.map((T,z)=>{let I=A.includes(T.id);return(0,X.jsxs)("li",{"data-allowed":I||void 0,style:{"--i":z},children:[(0,X.jsx)(Lt,{name:T.icon,size:20}),(0,X.jsxs)("span",{className:"ob-sr",children:[T.label,": ",_(I?"aui.perm.allowed":"aui.perm.notAllowed")]}),I&&(0,X.jsx)("span",{className:"ob-fluxo__certo",children:(0,X.jsx)(Lt,{name:"check",size:12,strokeWidth:"2.6"})})]},T.id)})})]})]}),(0,X.jsxs)("div",{className:"ob-fluxo__pe",children:[!S&&(0,X.jsx)(br,{step:M,total:m,"aria-hidden":"true"}),(!S||s)&&(0,X.jsx)(fr,{label:_(S?"aui.perm.finish":"aui.perm.next"),onClick:()=>S?s(A):b(M+1)})]})]})}var Le=B(re(),1);var le=B(U(),1),Kf=(...e)=>e.filter(Boolean).join(" "),vr=({nome:e,size:t=20,...a})=>ut[e]?(0,le.jsx)("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",...a,children:ut[e]()}):null,Xc=e=>Math.round(e*100)/100;function Gf(e,t,a=1){let i=typeof e.price=="number"?{month:e.price}:e.price;if(!i)return null;let o=t==="year"&&i.year!=null,r=o?i.year:i.month,n=o&&i.year<i.month;return{total:Xc(r*a),anual:o,desconto:n?1-i.year/i.month:0,economia:n?Xc((i.month-i.year)*12*a):0}}var tu=e=>({style:"currency",currency:e,trailingZeroDisplay:"stripIfInteger"});function Yf(e,t,a){let i=new Intl.NumberFormat(a,tu(t)).formatToParts(e),o=(...n)=>i.filter(s=>n.includes(s.type)).map(s=>s.value).join(""),r=n=>i.findIndex(s=>s.type===n);return{simbolo:o("currency"),antes:r("currency")<r("integer"),inteiro:[...o("integer","group")].reverse(),fracao:[...o("decimal","fraction")]}}function Zc(e){let t=(0,Le.useRef)([]),a=e.map(i=>({c:i})).concat(t.current.slice(e.length).map(({c:i})=>({c:i,fora:!0})));return(0,Le.useLayoutEffect)(()=>{t.current=a}),a}function Qc({c:e,fora:t,ordem:a}){let i=/\d/.test(e);return(0,le.jsx)("span",{className:"ob-preco__casa","data-fora":t||void 0,style:{"--ordem":a},children:i?(0,le.jsx)("span",{className:"ob-preco__fita",style:{"--n":Number(e)},children:"0123456789".split("").map(o=>(0,le.jsx)("i",{children:o},o))}):(0,le.jsx)("span",{className:"ob-preco__fita",children:(0,le.jsx)("i",{children:e})})})}function Xf({valor:e,moeda:t}){let{simbolo:a,antes:i,inteiro:o,fracao:r}=Yf(e,t,ie()),n=Zc(o),s=Zc(r),[c,l]=(0,Le.useState)(!1);(0,Le.useEffect)(()=>l(!0),[]);let u=(0,le.jsx)("span",{className:"ob-preco__simbolo",children:a});return(0,le.jsxs)("span",{className:"ob-preco__valor",dir:"ltr","data-pronto":c||void 0,children:[i&&u,(0,le.jsx)("span",{className:"ob-preco__casas",children:n.map((d,p)=>(0,le.jsx)(Qc,{...d,ordem:n.length-1-p},p)).reverse()}),s.length>0&&(0,le.jsx)("span",{className:"ob-preco__casas ob-preco__casas--fracao",children:s.map((d,p)=>(0,le.jsx)(Qc,{...d,ordem:n.length+p},p))}),!i&&u]})}function Zf({plano:e,valor:t,muda:a,preco:i}){let o=(0,Le.useRef)(null),r=(0,Le.useRef)(null),n=(0,Le.useId)(),{min:s=1,max:c,label:l}=e.seats;(0,Le.useLayoutEffect)(()=>{let d=o.current,p=r.current=Xt([d],()=>({comprimento:d.clientWidth,alto:d.clientHeight,grosso:4,borda:d.clientHeight/2,fim:13}),{direto:!0}),m=new ResizeObserver(()=>p.desenha());return m.observe(d),()=>{m.disconnect(),p.fim()}},[]),(0,Le.useLayoutEffect)(()=>{r.current.vai((t-s)/(c-s||1))},[t,s,c]);let u=_("aui.price.seatsCount",{count:t});return(0,le.jsxs)("div",{className:"ob-preco__pessoas",children:[(0,le.jsxs)("div",{className:"ob-preco__linha",children:[(0,le.jsx)("label",{htmlFor:n,children:l??_("aui.price.seats")}),(0,le.jsx)("span",{"data-mais":t>s||void 0,"aria-hidden":"true",children:u})]}),(0,le.jsxs)("span",{className:"ob-regua",children:[(0,le.jsx)("span",{ref:o,className:"ob-regua__trilho","aria-hidden":"true"}),(0,le.jsx)("input",{id:n,className:"ob-range",type:"range",min:s,max:c,value:t,"aria-valuetext":`${u}, ${i}`,onChange:d=>a(Number(d.target.value))})]})]})}function Qf({aberto:e}){let t=(0,Le.useRef)(null),a=(0,Le.useRef)(null);return(0,Le.useLayoutEffect)(()=>{let i=a.current=Xt([t.current],()=>({raio:59,grosso:4,centro:64}));return i.desenha(),()=>i.fim()},[]),(0,Le.useEffect)(()=>{if(!e)return a.current.vai("nada");let i=setTimeout(()=>a.current?.vai("cheio"),pe()?0:240);return()=>clearTimeout(i)},[e]),(0,le.jsxs)("span",{className:"ob-preco__feito","aria-hidden":"true",children:[(0,le.jsx)("span",{ref:t,className:"ob-anel",style:{"--anel":"128px"}}),(0,le.jsx)("span",{className:"ob-preco__botao",children:(0,le.jsx)(vr,{nome:"check",size:34})})]})}var Jc={duration:230,easing:"cubic-bezier(0.5, 0, 0.9, 0.6)",fill:"forwards"},Jf={duration:460,easing:"cubic-bezier(0.22, 1, 0.36, 1)"},nn=e=>({transform:`perspective(1100px) rotateY(${e}deg)`});function e0({plano:e,moeda:t,periodo:a,pessoas:i,mudaPessoas:o,escolhe:r,ocupado:n,verso:s,confirma:c,fundo:l}){let u=(0,Le.useRef)(null),d=(0,Le.useRef)(null),[p,m]=(0,Le.useState)(s),f=(0,Le.useRef)(!0),g=(0,Le.useRef)(!1),h=Gf(e,a,i),b=_("aui.price.perMonth"),x=A=>ge(A,tu(t)),C=h?`${x(h.total)} ${_("aui.price.perMonthLong")}`:e.priceLabel;(0,Le.useLayoutEffect)(()=>{if(p===s)return;let A=u.current,v=()=>{g.current=A.contains(document.activeElement),m(s)};if(pe()||!A.animate)return v();let N=A.animate([nn(0),nn(90)],Jc),M=setTimeout(v,Jc.duration);return()=>{clearTimeout(M),N.cancel()}},[s,p]),(0,Le.useLayoutEffect)(()=>{if(f.current){f.current=!1;return}g.current&&(p?d.current:u.current.querySelector(".ob-preco__acao button"))?.focus({preventScroll:!0}),pe()||u.current.animate?.([nn(-90),nn(0)],Jf)},[p]),(0,Le.useLayoutEffect)(()=>{u.current.inert=l},[l]);let y=[h&&h.total>0&&_(h.anual?"aui.price.billedYear":"aui.price.billedMonth"),e.seats&&_("aui.price.seatsCount",{count:i}),h?x(h.total)+b:e.priceLabel].filter(Boolean).join(" \xB7 "),k={plan:e.id,period:h?.anual?"year":"month",seats:e.seats?i:void 0,total:h?.total};return(0,le.jsxs)("div",{ref:u,className:"ob-preco","data-verso":p||void 0,"data-destaque":e.featured||void 0,children:[(0,le.jsxs)("div",{className:"ob-preco__face",children:[(0,le.jsxs)("div",{className:"ob-preco__topo",children:[e.icon!=null&&(0,le.jsx)("span",{className:"ob-tile ob-preco__icone","aria-hidden":"true",children:typeof e.icon=="string"?(0,le.jsx)(vr,{nome:e.icon}):e.icon}),(0,le.jsxs)("div",{className:"ob-preco__nome",children:[(0,le.jsxs)("div",{className:"ob-preco__titulo",children:[(0,le.jsx)("h3",{children:e.name}),e.badge!=null&&(0,le.jsx)(Va,{tone:"info",children:e.badge})]}),e.description!=null&&(0,le.jsx)("p",{children:e.description})]})]}),(0,le.jsxs)("div",{className:"ob-preco__quanto",children:[h?(0,le.jsxs)("p",{className:"ob-preco__conta",children:[(0,le.jsx)("span",{className:"ob-oculto",children:C}),(0,le.jsxs)("span",{className:"ob-preco__numero","aria-hidden":"true",children:[(0,le.jsx)(Xf,{valor:h.total,moeda:t}),(0,le.jsx)("span",{className:"ob-preco__por",children:b})]}),h.desconto>0&&(0,le.jsx)(Va,{tone:"info",className:"ob-preco__desconto",children:_("aui.price.save",{percent:ge(h.desconto,{style:"percent",maximumFractionDigits:0})})})]}):(0,le.jsx)("p",{className:"ob-preco__conta",children:(0,le.jsx)("span",{className:"ob-preco__combinar",children:e.priceLabel})}),(0,le.jsx)("p",{className:"ob-preco__nota",children:e.note??(h&&h.total>0?[_(h.anual?"aui.price.billedYear":"aui.price.billedMonth"),h.economia>0&&_("aui.price.saves",{amount:x(h.economia)})].filter(Boolean).join(" \xB7 "):null)})]}),(0,le.jsxs)("div",{className:"ob-preco__meio",children:[e.seats&&(0,le.jsx)(Zf,{plano:e,valor:i,muda:o,preco:C}),e.text!=null&&(0,le.jsx)("p",{children:e.text})]}),(0,le.jsx)("ul",{className:"ob-preco__tem",children:e.features?.map((A,v)=>(0,le.jsxs)("li",{style:{"--i":v},children:[(0,le.jsx)("span",{className:"ob-preco__marca",children:(0,le.jsx)(vr,{nome:"check",size:12,strokeWidth:"3"})}),(0,le.jsx)("span",{children:A})]},v))}),(0,le.jsx)("div",{className:"ob-preco__acao",children:e.action??(0,le.jsx)(Pe,{variant:e.featured?"primary":"secondary",size:"lg",loading:n,onClick:()=>r(k),children:e.chooseLabel??_("aui.price.choose",{plan:e.name})})})]}),(0,le.jsxs)("div",{className:"ob-preco__face ob-preco__face--verso",children:[(0,le.jsxs)("div",{className:"ob-preco__fim",children:[(0,le.jsx)(Qf,{aberto:p}),(0,le.jsx)("h3",{ref:d,tabIndex:-1,children:c?.title??_("aui.price.welcome",{plan:e.name})}),(0,le.jsx)("p",{children:c?.text??y})]}),(0,le.jsx)("div",{className:"ob-preco__acao",children:(0,le.jsx)(Pe,{variant:"secondary",size:"lg",onClick:()=>c.segue(k),children:c?.label??_("aui.price.back")})})]})]})}function eu(e,t,a){let[i,o]=(0,Le.useState)(t),r=e??i;return[r,n=>{n!==r&&(o(n),a?.(n))}]}function au({plans:e,currency:t,period:a,defaultPeriod:i="month",onPeriodChange:o,plan:r,defaultPlan:n,onPlanChange:s,onChoose:c,confirmation:l,layout:u="auto",className:d,style:p,"aria-label":m}){ie();let[f,g]=eu(a,i,o),[h,b]=eu(r,n??(e.find(H=>H.featured)??e[0])?.id,s),[x,C]=(0,Le.useState)({}),[y,k]=(0,Le.useState)(null),[A,v]=(0,Le.useState)(null),[N,M]=(0,Le.useState)(null),S=(0,Le.useRef)(null),L=(0,Le.useRef)(null),E=(0,Le.useRef)(null),w=(0,Le.useRef)(!1),R=Math.max(0,e.findIndex(H=>H.id===h)),q=e.some(H=>H.price?.year!=null),T=H=>{let V=e[Math.max(0,Math.min(e.length-1,H))];V&&(b(V.id),A!==null&&A!==V.id&&v(null))};(0,Le.useLayoutEffect)(()=>{let H=()=>M(getComputedStyle(L.current).getPropertyValue("--fila").trim()==="1"),V=new ResizeObserver(H);return H(),V.observe(S.current),()=>V.disconnect()},[u,e.length]);let z=async H=>{if(y===null){b(H.plan),k(H.plan);try{c&&await c(H)!==!1&&v(H.plan)}finally{k(null)}}},I=H=>{w.current=!1,!(N||!H.isPrimary||H.button!==0||H.target.closest(".ob-regua"))&&(E.current={id:H.pointerId,x:H.clientX,y:H.clientY,passo:L.current.firstElementChild.offsetWidth*.8*(Ot(Ke())?-1:1),anda:!1,quanto:0,v:0,ux:H.clientX,ut:H.timeStamp})},F=H=>{let V=E.current,j=L.current;if(!V||V.id!==H.pointerId)return;let P=H.clientX-V.x;if(!V.anda){if(Math.abs(H.clientY-V.y)>10&&Math.abs(P)<10){E.current=null;return}if(Math.abs(P)<8)return;V.anda=w.current=!0,j.dataset.arrasta="",H.currentTarget.setPointerCapture(H.pointerId)}H.timeStamp>V.ut&&(V.v=(H.clientX-V.ux)/(H.timeStamp-V.ut),V.ux=H.clientX,V.ut=H.timeStamp);let $=P/V.passo,J=$>0?R:e.length-1-R;Math.abs($)>J&&($=Math.sign($)*(J+(Math.abs($)-J)*.22)),V.quanto=$,j.style.setProperty("--arrasto",$.toFixed(4))},O=H=>{let V=E.current,j=L.current;if(!V||V.id!==H.pointerId||(E.current=null,!V.anda))return;delete j.dataset.arrasta,j.style.setProperty("--arrasto","0");let P=H.timeStamp-V.ut<80?V.v*Math.sign(V.passo):0,$=Math.round(V.quanto)||(Math.abs(V.quanto)>.25||Math.abs(P)>.35?Math.sign(V.quanto):0);H.type==="pointerup"&&$&&T(R-$)},W=H=>{let V={ArrowRight:1,ArrowLeft:-1}[H.key]*(Ot(Ke())?-1:1),j=H.key==="Home"?0:H.key==="End"?e.length-1:R+V;Number.isNaN(j)||!e[j]||(H.preventDefault(),T(j),H.currentTarget.children[j].focus())},K=H=>{l?.onContinue?l.onContinue(H):v(null)};return(0,le.jsxs)("section",{ref:S,className:Kf("ob-precos",d),style:p,"data-layout":u,"data-planos":e.length,"aria-label":m??_("aui.price.plans"),children:[q&&(0,le.jsx)("div",{className:"ob-precos__periodo",children:(0,le.jsx)(Yi,{"aria-label":_("aui.price.period"),variant:"tray",size:"md",value:f,onChange:g,options:[{value:"month",label:_("aui.price.month")},{value:"year",label:_("aui.price.year")}]})}),(0,le.jsx)("div",{className:"ob-precos__palco",onPointerDown:I,onPointerMove:F,onPointerUp:O,onPointerCancel:O,onClickCapture:H=>{w.current&&(w.current=!1,H.preventDefault(),H.stopPropagation())},children:(0,le.jsx)("ul",{ref:L,className:"ob-precos__trilho",children:e.map((H,V)=>(0,le.jsx)("li",{className:"ob-precos__item","data-frente":V===R||void 0,style:{"--d":V-R,zIndex:e.length-Math.abs(V-R)},onClick:N===!1&&V!==R?()=>T(V):void 0,children:(0,le.jsx)(e0,{plano:H,moeda:t,periodo:f,pessoas:x[H.id]??H.seats?.defaultValue??H.seats?.min??1,mudaPessoas:j=>C(P=>({...P,[H.id]:j})),escolhe:z,ocupado:y===H.id,verso:A===H.id,confirma:{...l,segue:K},fundo:N===!1&&V!==R})},H.id))})}),e.length>1&&(0,le.jsx)("div",{className:"ob-precos__pontos",role:"group","aria-label":_("aui.price.plans"),onKeyDown:W,children:e.map((H,V)=>(0,le.jsx)("button",{type:"button","aria-label":_("aui.price.go",{plan:H.name}),"aria-current":V===R||void 0,onClick:()=>T(V),children:(0,le.jsx)("i",{})},H.id))})]})}var iu=B(re(),1);var ot=e=>typeof e=="number"&&Number.isFinite(e),ca=e=>ge(e,e!==0&&Math.abs(e)<.01?{maximumSignificantDigits:3}:void 0);function ko(e,t){return t==="%"?ge(e/100,{style:"percent",maximumFractionDigits:2}):ca(e)+(t?" "+t:"")}var Ye=B(U(),1),t0=({rumo:e})=>(0,Ye.jsx)("svg",{className:"ob-indicador__sinal",viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:ut[e==="same"?"minus":"arrow-right"]()}),xr=({espera:e,largura:t,altura:a,children:i,...o})=>(0,Ye.jsxs)("div",{...o,"data-espera":e||void 0,children:[e?(0,Ye.jsx)("div",{className:"ob-indicador__guarda",children:i}):i,e&&(0,Ye.jsx)(Qn,{className:"ob-indicador__esqueleto",width:t,height:a,"aria-hidden":"true"})]});function ou({label:e,value:t,change:a,changeUnit:i,period:o,betterWhen:r="higher",chart:n,footer:s,loading:c=!1,className:l,...u}){ie();let d=(0,iu.useId)(),p=t==null||t===""||Number.isNaN(t),m=p?"\u2013":typeof t=="number"?ca(t):String(t),f=m.length>15?"pequeno":m.length>9?"medio":void 0,g=ot(a),h=!g||a===0?"same":a>0?"up":"down",b=h==="same"?"neutro":h==="up"==(r!=="lower")?"bom":"ruim",x=g||c&&(a!==void 0||o!=null),C=g||c?ko(Math.abs(g?a:10),i):"",y=g&&a===0;return(0,Ye.jsxs)("div",{...u,className:["ob-indicador",l].filter(Boolean).join(" "),role:"group","aria-labelledby":d,children:[(0,Ye.jsx)("p",{id:d,className:"ob-indicador__rotulo",children:e}),c&&(0,Ye.jsx)("span",{className:"ob-sr",role:"status",children:_("aui.loading")}),(0,Ye.jsx)(xr,{espera:c,largura:"min(96px, 60%)",altura:24,className:"ob-indicador__valor","data-tamanho":f,children:p?(0,Ye.jsxs)(Ye.Fragment,{children:[(0,Ye.jsx)("span",{"aria-hidden":"true",children:m}),(0,Ye.jsx)("span",{className:"ob-sr",children:_("aui.noValue")})]}):m}),x&&(0,Ye.jsxs)(xr,{espera:c,largura:"min(150px, 80%)",altura:12,className:"ob-indicador__linha",children:[(0,Ye.jsxs)("span",{className:"ob-indicador__mudanca","data-tom":b,"data-rumo":h,children:[(0,Ye.jsx)(t0,{rumo:h}),y?_("aui.change.same"):(0,Ye.jsxs)(Ye.Fragment,{children:[(0,Ye.jsx)("span",{"aria-hidden":"true",children:C}),(0,Ye.jsx)("span",{className:"ob-sr",children:_("aui.change."+h,{amount:C})})]})]}),o!=null&&(0,Ye.jsxs)(Ye.Fragment,{children:[" ",(0,Ye.jsx)("span",{children:o})]})]}),n!=null&&(0,Ye.jsx)(xr,{espera:c,largura:"100%",altura:10,className:"ob-indicador__grafico",children:n}),s!=null&&(0,Ye.jsx)("div",{className:"ob-indicador__pe",children:s})]})}var ru=B(re(),1);var Te=B(U(),1),a0=200,i0=48,o0=5,n0={p:200,m:380,g:620},r0=7,s0=140,c0=14;function u0(e){let t=Math.min(...e),a=Math.max(...e);if(t===a){let l=Math.abs(t)>=1?Math.max(1,Math.abs(t)*.1):Math.abs(t)||1;t=t>=0?Math.max(0,t-l):t-l,a+=l}let i=l=>Number(l.toPrecision(15)),o=i((a-t)/3),r=10**Math.floor(Math.log10(o)),n=[1,2,5,10].map(l=>i(l*r)).find(l=>l>=o)??10*r;e.every(Number.isInteger)&&(n=Math.max(1,n));let s=Math.floor(i(t/n)),c=Math.ceil(i(a/n));return Array.from({length:c-s+1},(l,u)=>i((s+u)*n))}function l0(e,t){if(t==="%")return e.map(a=>ko(a,"%"));if(Math.max(...e.map(Math.abs))>=1e4){let a=e.map(i=>ge(i,{notation:"compact",maximumFractionDigits:2}));if(new Set(a).size===a.length)return a}return e.map(a=>ge(a,{maximumFractionDigits:20}))}function d0(e){let t=Math.max(...e.map(i=>String(i).length)),a=Math.min(s0,t*r0);return Object.entries(n0).map(([i,o])=>[i,Math.max(1,Math.ceil((a+c0)*(e.length-1)/(o-a)))])}function nu(e){let t=[];return e.forEach((a,i)=>{a!==null&&(i>0&&e[i-1]!==null?t.at(-1).push(i):t.push([i]))}),t}function su({label:e,labels:t,current:a,previous:i,currentLabel:o,previousLabel:r,unit:n,height:s,compact:c=!1,initialPoint:l,className:u,...d}){ie();let[p,m]=(0,ru.useState)(null),f=t.length,g=s??(c?i0:a0),h=P=>t.map(($,J)=>ot(P?.[J])?P[J]:null),b=[{nome:o??_("aui.trend.current"),tipo:"atual",valores:h(a)}];i&&b.push({nome:r??_("aui.trend.previous"),tipo:"anterior",valores:h(i)});let x=b.flatMap(P=>P.valores).filter(P=>P!==null),C=["ob-grafico",c&&"ob-grafico--mini",u].filter(Boolean).join(" ");if(!x.length)return(0,Te.jsx)("div",{...d,className:C,role:"group","aria-label":e,children:(0,Te.jsx)("p",{className:"ob-grafico__vazio",style:{height:g},children:_("aui.trend.empty")})});let y=c?[]:u0(x),k=c?[]:l0(y,n),A=c?Math.min(...x):y[0],v=c?Math.max(...x):y.at(-1),N=c?o0:0,M=P=>f===1?50:Number((P/(f-1)*100).toFixed(3)),S=P=>Number((v===A?g/2:N+(v-P)/(v-A)*(g-N*2)).toFixed(2)),L=Number.isInteger(l)&&l>=0&&l<f?l:null,E=p!==null&&p<f,w=E?p:L,R=L??t.findLastIndex((P,$)=>b.some(J=>J.valores[$]!==null)),q=(P,$)=>P.valores[$]===null?_("aui.noValue"):ko(P.valores[$],n),T=w??R,z=`${t[T]}: `+b.map(P=>(b.length>1?P.nome+" ":"")+q(P,T)).join(", "),I=P=>{let $=P.currentTarget.getBoundingClientRect();$.width&&m(Math.max(0,Math.min(f-1,Math.round((P.clientX-$.left)/$.width*(f-1)))))},F=P=>{if(!(P.altKey||P.ctrlKey||P.metaKey)){if(P.key==="Escape"){if(!E)return;m(null),P.stopPropagation()}else{let $={ArrowRight:T+1,ArrowUp:T+1,ArrowLeft:T-1,ArrowDown:T-1,Home:0,End:f-1}[P.key];if($===void 0)return;m(Math.max(0,Math.min(f-1,$)))}P.preventDefault()}},O=w===null?[]:b.map(P=>P.valores[w]).filter(P=>P!==null).map(S),W=O.length?Math.min(...O):g/2,K=O.length?Math.max(...O):g/2,H=P=>({left:M(P)+"%","--desliza":-M(P)+"%"}),V=W>=g-K?{bottom:g-W+14}:{top:K+14},j=c?[]:d0(t);return(0,Te.jsxs)("div",{...d,className:C,children:[!c&&b.length>1&&(0,Te.jsx)("div",{className:"ob-grafico__legenda","aria-hidden":"true",children:b.map(P=>(0,Te.jsxs)("span",{children:[(0,Te.jsx)("i",{className:"ob-grafico__amostra","data-serie":P.tipo}),P.nome]},P.tipo))}),(0,Te.jsxs)("div",{className:"ob-grafico__corpo",children:[!c&&(0,Te.jsx)("div",{className:"ob-grafico__valores","aria-hidden":"true",style:{height:g},children:y.map((P,$)=>(0,Te.jsx)("span",{style:{top:S(P)},suppressHydrationWarning:!0,children:k[$]},P))}),(0,Te.jsxs)("div",{className:"ob-grafico__area","data-mexendo":E||void 0,style:{height:g},tabIndex:0,role:"slider","aria-label":e,"aria-orientation":"horizontal","aria-valuemin":1,"aria-valuemax":f,"aria-valuenow":T+1,"aria-valuetext":z,onPointerMove:I,onPointerDown:I,onPointerLeave:P=>{P.pointerType!=="touch"&&m(null)},onFocus:()=>m(P=>P??R),onBlur:()=>m(null),onKeyDown:F,children:[y.map(P=>(0,Te.jsx)("span",{className:"ob-grafico__apoio","data-zero":P===0&&A<0||void 0,style:{top:S(P)}},P)),w!==null&&(E||!c)&&(0,Te.jsx)("span",{className:"ob-grafico__guia",style:{left:M(w)+"%"}}),(0,Te.jsx)("svg",{className:"ob-grafico__linhas",viewBox:`0 0 100 ${g}`,preserveAspectRatio:"none","aria-hidden":"true",focusable:"false",children:[...b].reverse().map(P=>(0,Te.jsx)("path",{"data-serie":P.tipo,vectorEffect:"non-scaling-stroke",d:nu(P.valores).filter($=>$.length>1).map($=>"M"+$.map(J=>`${M(J)} ${S(P.valores[J])}`).join("L")).join("")},P.tipo))}),[...b].reverse().flatMap(P=>nu(P.valores).filter($=>$.length===1).map(([$])=>(0,Te.jsx)("span",{className:"ob-grafico__ponto","data-serie":P.tipo,style:{left:M($)+"%",top:S(P.valores[$])}},P.tipo+$))),w!==null&&[...b].reverse().map(P=>P.valores[w]!==null&&(0,Te.jsx)("span",{className:"ob-grafico__ponto","data-marcado":"","data-serie":P.tipo,style:{left:M(w)+"%",top:S(P.valores[w])}},P.tipo)),w!==null&&(E||!c)&&(0,Te.jsxs)("div",{className:"ob-grafico__etiqueta","aria-hidden":"true",style:{...H(w),...V},children:[(0,Te.jsx)("span",{className:"ob-grafico__quando",children:t[w]}),b.map(P=>(0,Te.jsxs)("span",{className:"ob-grafico__par",children:[b.length>1&&(0,Te.jsxs)("span",{className:"ob-grafico__nome",children:[(0,Te.jsx)("i",{className:"ob-grafico__amostra","data-serie":P.tipo}),P.nome]}),(0,Te.jsx)("strong",{children:q(P,w)})]},P.tipo))]})]}),!c&&(0,Te.jsx)("div",{className:"ob-grafico__datas","aria-hidden":"true",children:t.map((P,$)=>{let J=j.filter(([,Z])=>(f-1-$)%Z===0).map(([Z])=>Z).join(" ");return J&&(0,Te.jsx)("span",{"data-cabe":J,style:H($),children:P},$)})})]}),(0,Te.jsx)("div",{className:"ob-sr",children:(0,Te.jsxs)("table",{children:[(0,Te.jsx)("caption",{children:e}),(0,Te.jsx)("thead",{children:(0,Te.jsxs)("tr",{children:[(0,Te.jsx)("td",{}),b.map(P=>(0,Te.jsx)("th",{scope:"col",children:P.nome},P.tipo))]})}),(0,Te.jsx)("tbody",{children:t.map((P,$)=>(0,Te.jsxs)("tr",{children:[(0,Te.jsx)("th",{scope:"row",children:P}),b.map(J=>(0,Te.jsx)("td",{children:q(J,$)},J.tipo))]},$))})]})})]})}var sn=B(re(),1);var et=B(U(),1),Zi=240,rn=96,p0=1.25,No=(e,t)=>{let a=e*Math.PI/180;return[120+t*Math.sin(a),120-t*Math.cos(a)].map(i=>i.toFixed(2))},m0=`M${No(-Zi/2,rn).join(" ")}A${rn} ${rn} 0 1 1 ${No(Zi/2,rn).join(" ")}`,f0=[["s",3,"shade"],["l",-3,"light"]],h0=({id:e})=>(0,et.jsxs)("filter",{id:e,x:"-10%",y:"-10%",width:"120%",height:"120%",colorInterpolationFilters:"sRGB",children:[f0.map(([t,a,i])=>[(0,et.jsx)("feFlood",{style:{floodColor:`var(--color-relief-${i})`},result:t},t),(0,et.jsx)("feComposite",{in:t,in2:"SourceAlpha",operator:"out",result:t+1},t+1),(0,et.jsx)("feGaussianBlur",{in:t+1,stdDeviation:"3",result:t+2},t+2),(0,et.jsx)("feOffset",{in:t+2,dx:a,dy:a,result:t+3},t+3),(0,et.jsx)("feComposite",{in:t+3,in2:"SourceAlpha",operator:"in",result:t+4},t+4)]),(0,et.jsxs)("feMerge",{children:[(0,et.jsx)("feMergeNode",{in:"SourceGraphic"}),(0,et.jsx)("feMergeNode",{in:"s4"}),(0,et.jsx)("feMergeNode",{in:"l4"})]})]}),g0=(e,t)=>{let a=Number((e/t*100).toPrecision(12));return e<t?Math.min(99,Math.round(a)):Math.floor(a)};function cu({value:e,goal:t,max:a,label:i,goalLabel:o,format:r=ca,className:n,...s}){ie();let c=(0,sn.useRef)(null),l="ob-meta"+(0,sn.useId)().replace(/\W/g,""),u=ot(e),d=ot(t)&&t>0?t:null,p=Math.max(d??0,ot(a)?a:(d??(u?Math.abs(e):0))*p0)||1,m=u?Math.max(0,Math.min(1,e/p)):0,f=Xi(u?e:null);Ya(c,m*Zi/360,S=>({raio:S.clientWidth*.4,grosso:S.clientWidth*.021,centro:S.clientWidth/2}),{comeco:-Zi/2});let g=S=>_("aui.goal.of",{percent:ge(g0(S,d)/100,{style:"percent",maximumFractionDigits:0})}),h=!u||!d?null:e===d?_("aui.goal.met"):e<d?_("aui.goal.left",{count:d-e,amount:r(d-e)}):_("aui.goal.over",{amount:r(e-d)}),b=u?String(r(e)):"\u2014",x=-Zi/2+Zi*(d??0)/p,[C,y]=No(x,115),k=Math.sin(x*Math.PI/180),[A,v]=No(x,85),[N,M]=No(x,107);return(0,et.jsxs)("div",{...s,className:["ob-meta",n].filter(Boolean).join(" "),role:"meter","aria-label":i,"aria-valuemin":0,"aria-valuemax":p,"aria-valuenow":u?Math.max(0,Math.min(p,e)):0,"aria-valuetext":u?[b,d&&g(e),h].filter(Boolean).join(", "):_("aui.noValue"),children:[(0,et.jsxs)("div",{className:"ob-meta__arco",style:{"--letras":b.length},children:[(0,et.jsxs)("svg",{viewBox:"0 0 240 196","aria-hidden":"true",focusable:"false",children:[(0,et.jsx)(h0,{id:l}),(0,et.jsx)("path",{d:m0,filter:`url(#${l})`})]}),(0,et.jsx)("span",{ref:c,className:"ob-meta__traco"}),d&&(0,et.jsx)("svg",{viewBox:"0 0 240 196","aria-hidden":"true",focusable:"false",children:(0,et.jsx)("line",{x1:A,y1:v,x2:N,y2:M})}),d&&(0,et.jsx)("small",{className:"ob-meta__nome","data-lado":k>.35?"fim":k<-.35?"comeco":void 0,style:{left:C/240*100+"%",top:y/196*100+"%"},children:o??_("aui.goal.name")}),(0,et.jsxs)("span",{className:"ob-meta__meio",children:[(0,et.jsx)("strong",{children:f===null||!u?b:r(f)}),u&&d&&(0,et.jsx)("span",{children:g(f??e)})]})]}),h&&(0,et.jsx)("p",{className:"ob-meta__falta",children:h})]})}var pi=B(re(),1);var ua=B(U(),1),b0=e=>[...e].sort((t,a)=>(ot(a.value)?a.value:-1/0)-(ot(t.value)?t.value:-1/0)||0);function v0({item:e,topo:t,primeiro:a,format:i}){let o=(0,pi.useRef)(null),r=ot(e.value),n=Xi(r?e.value:null);return Ya(o,r&&t>0?Math.max(0,e.value/t):0,s=>({comprimento:s.clientWidth,alto:s.clientHeight,grosso:4,borda:s.clientHeight/2})),(0,ua.jsxs)("li",{"data-id":e.id,"data-primeiro":a||void 0,children:[(0,ua.jsx)("span",{className:"ob-ranking__nome",children:e.label}),(0,ua.jsx)("span",{ref:o,className:"ob-ranking__sulco","aria-hidden":"true"}),(0,ua.jsx)("b",{className:"ob-ranking__valor",children:r?i(n??e.value):(0,ua.jsxs)(ua.Fragment,{children:[(0,ua.jsx)("span",{"aria-hidden":"true",children:"\u2014"}),(0,ua.jsx)("span",{className:"ob-sr",children:_("aui.noValue")})]})})]})}function uu({items:e,label:t,format:a=ca,className:i,...o}){ie();let r=(0,pi.useRef)(null),n=(0,pi.useRef)(new Map),s=(0,pi.useRef)(new Map),c=b0(e),l=ot(c[0]?.value)?c[0].value:0,u=JSON.stringify(c.map(d=>d.id));return(0,pi.useLayoutEffect)(()=>{let d=n.current,p=new Map;for(let m of r.current.children){let f=m.dataset.id,g=m.offsetTop;if(p.set(f,g),!d.has(f)||pe()||typeof m.animate!="function")continue;let h=parseFloat(getComputedStyle(m).translate.split(" ")[1])||0,b=d.get(f)+h-g;s.current.get(f)?.cancel(),Math.abs(b)>.5&&s.current.set(f,m.animate([{translate:`0 ${b}px`},{translate:"0 0"}],{duration:nr,easing:"cubic-bezier(0.5, 0, 0.2, 1)"}))}n.current=p},[u]),(0,pi.useLayoutEffect)(()=>{let d=new ResizeObserver(()=>{n.current=new Map([...r.current.children].map(p=>[p.dataset.id,p.offsetTop]))});return d.observe(r.current),()=>d.disconnect()},[]),(0,ua.jsx)("ol",{...o,ref:r,role:"list","aria-label":t,className:["ob-ranking",i].filter(Boolean).join(" "),children:c.map((d,p)=>(0,ua.jsx)(v0,{item:d,topo:l,primeiro:p===0&&l>0,format:a},d.id))})}var _t=B(U(),1);function x0(e){let t=e.slice(1).map((i,o)=>ot(i)&&ot(e[o])&&e[o]>0?i/e[o]:null),a=Math.min(...t.filter(i=>i!==null));return{taxas:t,pior:a<1?t.indexOf(a):-1}}function y0({etapa:e,topo:t,taxa:a,pior:i,format:o}){let r=ot(e.value),n=Xi(r?e.value:null),s=a==null?null:ge(a,{style:"percent",maximumFractionDigits:0});return(0,_t.jsxs)("li",{children:[(0,_t.jsx)("strong",{children:r?o(n??e.value):(0,_t.jsxs)(_t.Fragment,{children:[(0,_t.jsx)("span",{"aria-hidden":"true",children:"\u2014"}),(0,_t.jsx)("span",{className:"ob-sr",children:_("aui.noValue")})]})}),(0,_t.jsx)("span",{className:"ob-funil__tubo","data-vazio":!(r&&e.value>0)||void 0,style:{"--parte":r&&t>0?Math.max(0,e.value/t):0},"aria-hidden":"true",children:(0,_t.jsx)("i",{})}),(0,_t.jsx)("span",{className:"ob-funil__nome",children:e.label}),s&&(0,_t.jsxs)("span",{className:"ob-funil__passa","data-pior":i||void 0,children:[(0,_t.jsx)("span",{"aria-hidden":"true",children:s}),(0,_t.jsx)("span",{className:"ob-sr",children:_("aui.funnel.pass",{percent:s})})]})]})}function lu({stages:e,label:t,format:a=ca,unit:i,className:o,...r}){ie();let n=e.map(p=>p.value),{taxas:s,pior:c}=x0(n),l=Math.max(0,...n.filter(ot)),u=c<0?0:n[c]-n[c+1],d=typeof i=="function"?i(u):i;return(0,_t.jsxs)("div",{...r,className:["ob-funil",o].filter(Boolean).join(" "),role:"group","aria-label":t,children:[(0,_t.jsx)("ol",{role:"list",style:{"--etapas":e.length},children:e.map((p,m)=>(0,_t.jsx)(y0,{etapa:p,topo:l,taxa:s[m],pior:m===c,format:a},p.id??m))}),c>=0&&(0,_t.jsxs)("p",{children:[_("aui.funnel.loss")," ",(0,_t.jsx)("b",{children:_("aui.funnel.step",{from:e[c].label,to:e[c+1].label})}),", ",a(u),d?" "+d:""]})]})}var Ft=B(re(),1);var Ue=B(U(),1);function du({onAsk:e,onApply:t,onUndo:a,onDiscard:i,suggestions:o=[],onDictate:r,dictating:n=!1,value:s,defaultValue:c="",onChange:l,label:u,placeholder:d,disabled:p=!1,className:m,style:f,ref:g,...h}){ie();let[b,x]=(0,Ft.useState)(c),C=s??b,[y,k]=(0,Ft.useState)("livre"),[A,v]=(0,Ft.useState)(null),[N,M]=(0,Ft.useState)(!1),[S,L]=(0,Ft.useState)(!1),E=(0,Ft.useRef)(null),w=(0,Ft.useRef)(null),R=(0,Ft.useRef)(null),q=(0,Ft.useRef)(null),T=(0,Ft.useRef)(null),z=(0,Ft.useId)(),I=Y=>{s===void 0&&x(Y),l?.(Y)},F=()=>{q.current?.abort(),q.current=null},O=(Y,he=null)=>{k(Y),v(he),L(!1)};(0,Ft.useEffect)(()=>F,[]),(0,Ft.useEffect)(()=>{T.current?.current?.focus({preventScroll:!0}),T.current=null},[y]);let W=async Y=>{if(!Y.trim()||N)return;F();let he=q.current=new AbortController;O("pensa");try{let Xe=await e(Y.trim(),{signal:he.signal});if(he.signal.aborted)return;typeof Xe=="string"?O("texto",{answer:Xe}):Xe?.changes?.length?O("confere",Xe):O("texto",{answer:Xe?.answer??_("aui.ask.nothing")})}catch{he.signal.aborted||O("texto",{answer:_("aui.ask.failed")})}},K=async(Y,he)=>{if(!N){M(!0),L(!1);try{await Y?.(A),he()}catch{L(!0)}finally{M(!1)}}},H=()=>K(t,()=>{T.current=a?R:E,I(""),O("feito",A)}),V=()=>K(a,()=>{T.current=E,O("livre")}),j=()=>{N||(T.current=E,i?.(A),O("livre"))},P=Y=>{Y.key!=="Escape"||y!=="pensa"&&y!=="confere"||N||(Y.preventDefault(),Y.stopPropagation(),y==="confere"?j():(F(),O("livre")))},$=A?.changes??[],J=A?.done??_("aui.ask.done"),Z=p||!C.trim()||y==="pensa",te=S?_("aui.ask.failed"):y==="pensa"?_("aui.ask.thinking"):y==="texto"?A.answer:y==="feito"?J:y==="confere"?[_("aui.ask.review"),...$.map(Y=>`${Y.label}: ${Y.from!=null?Y.from+" "+_("aui.ask.becomes")+" ":""}${Y.to}`)].join(". "):"";return(0,Ue.jsxs)("div",{className:["ob-pede",m].filter(Boolean).join(" "),style:f,onKeyDown:P,children:[(0,Ue.jsx)("span",{className:"ob-sr",role:"status",children:te}),y==="confere"&&(0,Ue.jsxs)("div",{className:"ob-pede__muda",role:"group","aria-labelledby":z,children:[(0,Ue.jsx)("h3",{id:z,children:_("aui.ask.review")}),(0,Ue.jsx)("dl",{children:$.map((Y,he)=>(0,Ue.jsxs)("div",{children:[(0,Ue.jsx)("dt",{children:Y.label}),(0,Ue.jsxs)("dd",{children:[Y.from!=null&&(0,Ue.jsxs)(Ue.Fragment,{children:[(0,Ue.jsx)("s",{children:Y.from}),(0,Ue.jsxs)("span",{className:"ob-sr",children:[" ",_("aui.ask.becomes")," "]})]}),Y.to]})]},Y.id??he))}),S&&(0,Ue.jsx)("p",{children:_("aui.ask.failed")}),(0,Ue.jsxs)("div",{className:"ob-pede__botoes",children:[(0,Ue.jsx)(Pe,{size:"md",loading:N,onClick:H,children:_("aui.ask.apply")}),(0,Ue.jsx)(Pe,{size:"md",variant:"ghost",onClick:j,children:_("aui.ask.discard")})]})]}),(y==="texto"||y==="feito")&&(0,Ue.jsxs)("div",{className:"ob-pede__resposta",children:[(0,Ue.jsx)("p",{children:S?_("aui.ask.failed"):y==="feito"?J:A.answer}),y==="feito"&&a&&(0,Ue.jsx)(Pe,{ref:R,size:"sm",variant:"secondary",loading:N,onClick:V,children:_("aui.ask.undo")})]}),(0,Ue.jsxs)("form",{className:"ob-pede__campo",onSubmit:Y=>{Y.preventDefault(),Z||W(C)},children:[(0,Ue.jsx)(ue,{nome:"wand"}),(0,Ue.jsx)("input",{...h,disabled:p,ref:$t(E,g),type:"text",autoComplete:"off",enterKeyHint:"send","aria-label":u??_("aui.ask.label"),placeholder:d??_("aui.ask.placeholder"),value:C,onChange:Y=>I(Y.target.value)}),(0,Ue.jsx)(Jo,{botao:w,rotulo:_("aui.ask.send"),vazio:!C.trim(),parado:Z,espera:y==="pensa",onDictate:r,dictating:n,disabled:p})]}),o.length>0&&y!=="confere"&&(0,Ue.jsx)("div",{className:"ob-pede__ideias",children:o.map(Y=>(0,Ue.jsx)(Pe,{size:"sm",variant:"secondary",disabled:p,onClick:()=>{w.current.focus({preventScroll:!0}),I(Y),W(Y)},children:Y},Y))})]})}var la=B(re(),1);var tt=B(U(),1),Mo=64,un=104,_0=82,yr=90,w0=13,k0=60,cn=30,_r=60,N0=1.8,kr={idle:"aui.voice.start",listening:"aui.voice.stop",thinking:"aui.cancel",speaking:"aui.voice.hush"},pu=["listening","thinking","speaking"],fu=e=>[Math.sin(e*2*Math.PI),-Math.cos(e*2*Math.PI)],Qi=e=>e.toFixed(2),wr=(e,t)=>{let[a,i]=fu(e/Mo);return[Qi(un+a*t),Qi(un+i*t)]},mu=(e,t)=>{let[a,i]=wr(e,_0),[o,r]=wr(e,t);return{x1:a,y1:i,x2:o,y2:r}};function hu(e,t,a,i=0){let o=.05+.15*e+.05*a,r=28,n=Array.from({length:r},(c,l)=>{let u=l/r,[d,p]=fu(u),m=(27+5*e)*(1-i)*(1+o*Math.sin(6*Math.PI*u+t*1.7)+o*.8*Math.sin(4*Math.PI*u-t*1.2));return[un+d*m,un+p*m]}),s=(c,l)=>Qi((c[0]+l[0])/2)+" "+Qi((c[1]+l[1])/2);return"M"+s(n[r-1],n[0])+n.map((c,l)=>"Q"+Qi(c[0])+" "+Qi(c[1])+" "+s(c,n[(l+1)%r])).join("")+"Z"}function M0(e,t){let a=typeof e=="function"?e():e;return ot(a)?Math.min(1,Math.max(0,a)):.28+.14*Math.sin(t*2.6)}var C0=e=>e.toque?.34*Math.sin(2*Math.PI*(1-e.toque))*e.toque:0;function E0(e,t){let a=(t.listening+t.speaking)*t.voz,i=e.querySelectorAll(".ob-voz__viva");for(let o=0;o<Mo;o++){let r=.5+.5*Math.sin(o*.9+t.t*7)*Math.sin(o*.37-t.t*4),n=((t.t*.8-o/Mo)%1+1)%1,[s,c]=wr(o,yr+w0*a*r);i[o].setAttribute("x2",s),i[o].setAttribute("y2",c),i[o].style.opacity=Math.min(1,(t.listening+t.speaking)*(.35+.65*r)+t.thinking*Math.max(0,1-n/.32)).toFixed(3)}e.lastElementChild.setAttribute("d",hu(a,t.t,t.thinking,C0(t)))}function A0(e,t){let a=r=>{let n=Math.min(r*_r,t.som.length-1.001),s=Math.floor(n);return t.som[s]+(t.som[s+1]-t.som[s])*(n-s)},i=.5+.5*Math.sin(t.t*2.6),o=e.children;for(let r=0;r<cn;r++){let n=r/(cn-1),s=Math.abs(n-.5),c=t.listening*a((cn-1-r)*.055)+t.speaking*a(s*1.6)*(1-.6*s)+t.thinking*.42*Math.exp(-(((n-i)/.12)**2));o[r].style.transform=`scaleY(${(.1+.9*Math.min(1,c)).toFixed(3)})`}}function gu(e,t,a){let i=(0,la.useRef)(null),o=(0,la.useRef)(t),r=(0,la.useRef)(null);return(0,la.useEffect)(()=>{o.current=t}),(0,la.useEffect)(()=>{let n={t:1.2,voz:0,toque:0,listening:0,thinking:0,speaking:0,state:"idle",som:new Array(Math.ceil(N0*_r)).fill(0)},s=0,c=0,l=0,u=d=>{let p=c?Math.min(.05,(d-c)/1e3):0,m=M0(o.current,n.t);for(c=d,n.t+=p,n.voz+=(m-n.voz)*Math.min(1,p*(m>n.voz?20:9)),l+=p*_r;l>=1;l--)n.som.pop(),n.som.unshift(n.voz);n.toque=Math.max(0,n.toque-p/.5);let f=n.toque>0;for(let g of pu){let h=n.state===g?1:0;n[g]+=(h-n[g])*Math.min(1,p*7),Math.abs(h-n[g])<.004&&(n[g]=h),(h||n[g])&&(f=!0)}a(i.current,n),s=f?requestAnimationFrame(u):0,f||(n.voz=0,n.som.fill(0))};return r.current={vai(d){if(n.state=d,!pe())return this.liga();for(let p of pu)n[p]=d===p?1:0;n.voz=.5,n.som.forEach((p,m)=>{n.som[m]=.25+.35*Math.abs(Math.sin(m*.21))}),a(i.current,n)},toca(){pe()||(n.toque=1,this.liga())},liga(){s||(c=0,s=requestAnimationFrame(u))}},()=>{cancelAnimationFrame(s),r.current=null}},[]),(0,la.useEffect)(()=>{r.current?.vai(e)},[e]),{alvo:i,toca:()=>r.current?.toca()}}function bu(e,t,a){!pe()&&typeof e.animate=="function"&&e.animate([{offset:.3,transform:`scale(${t})`,boxShadow:`var(${a})`}],{duration:420,easing:"cubic-bezier(0.3, 0, 0.3, 1)"})}function T0({espera:e,children:t}){let[a]=(0,la.useState)(e);return(0,tt.jsx)("span",{className:"ob-voz__palavra",style:{animationDelay:a+"ms"},children:t})}function S0({texto:e}){let t=(0,la.useRef)(0),a=e.trim().split(/\s+/);return(0,la.useEffect)(()=>{t.current=a.length}),a.map((i,o)=>(0,tt.jsxs)("span",{children:[o?" ":"",(0,tt.jsx)(T0,{espera:Math.max(0,o-t.current)*k0,children:i})]},o))}function vu(e){let t=kr[e]?e:"idle",[a,i]=(0,la.useState)({agora:t,n:0,mudou:!1});return a.agora!==t&&i({agora:t,n:a.n+(t==="listening"||t==="speaking"?1:0),mudou:!0}),{agora:t,vez:a.n,mudou:a.mudou}}function xu({agora:e,vez:t,text:a,hint:i}){let o=typeof a=="string"?a.trim():"";return(0,tt.jsxs)("div",{className:"ob-voz__fala",children:[(0,tt.jsx)("span",{role:"status",children:(0,tt.jsx)(Va,{tone:e==="idle"?"neutral":"info",dot:!0,children:_("aui.voice."+e)})}),(0,tt.jsx)("p",{"data-quieta":e==="idle"||e==="thinking"||void 0,children:o?(0,tt.jsx)(S0,{texto:o},t):e==="idle"?i??_("aui.voice.hint"):null})]})}var yu=(...e)=>e.filter(Boolean).join(" ");function _u({state:e="idle",level:t,text:a,hint:i,disabled:o=!1,onClick:r,className:n,style:s,...c}){ie();let{agora:l,vez:u}=vu(e),{alvo:d,toca:p}=gu(l,t,E0);return(0,tt.jsxs)("div",{className:yu("ob-voz",n),style:s,children:[(0,tt.jsx)("button",{type:"button","aria-label":_(kr[l]),...c,disabled:o,className:"ob-voz__botao","data-estado":l,onClick:m=>{bu(m.currentTarget,.94,"--shadow-raised-sm"),p(),r?.(m)},children:(0,tt.jsxs)("svg",{ref:d,viewBox:"0 0 208 208","aria-hidden":"true",focusable:"false",children:[Array.from({length:Mo},(m,f)=>(0,tt.jsx)("line",{...mu(f,yr)},f)),Array.from({length:Mo},(m,f)=>(0,tt.jsx)("line",{className:"ob-voz__viva",...mu(f,yr),style:{opacity:0}},"v"+f)),(0,tt.jsx)("path",{d:hu(0,1.2,0)})]})}),(0,tt.jsx)(xu,{agora:l,vez:u,text:a,hint:i})]})}function wu({state:e="idle",level:t,text:a,hint:i,disabled:o=!1,onClick:r,className:n,style:s,...c}){ie();let{agora:l,vez:u,mudou:d}=vu(e),{alvo:p}=gu(l,t,A0),m=l==="idle";return(0,tt.jsxs)("div",{className:yu("ob-voz ob-voz--fita",n),style:s,children:[(0,tt.jsxs)("div",{className:"ob-voz__fita","data-estado":l,"data-parada":o||void 0,children:[(0,tt.jsx)("button",{type:"button","aria-label":_(kr[l]),...c,disabled:o,onClick:f=>{bu(f.currentTarget,.88,"--shadow-inset-sm"),r?.(f)},children:(0,tt.jsx)("span",{"data-entra":d||void 0,children:(0,tt.jsx)(ue,{nome:m?"mic":"square",size:20})},String(m))}),(0,tt.jsx)("div",{ref:p,className:"ob-voz__barras","aria-hidden":"true",children:Array.from({length:cn},(f,g)=>(0,tt.jsx)("i",{},g))})]}),(0,tt.jsx)(xu,{agora:l,vez:u,text:a,hint:i})]})}var kt=B(re(),1);var wt=B(U(),1);function L0({de:e,quem:t,nova:a,children:i}){let[o]=(0,kt.useState)(a);return(0,wt.jsxs)("div",{className:"ob-conversa__balao","data-de":e,"data-entra":o||void 0,children:[(0,wt.jsxs)("span",{className:"ob-sr",children:[t," "]}),i]})}function ku({messages:e,onSend:t,waiting:a=!1,theirName:i,label:o,suggestions:r=[],onDictate:n,dictating:s=!1,value:c,defaultValue:l="",onChange:u,placeholder:d,disabled:p=!1,className:m,style:f,ref:g,...h}){ie();let[b,x]=(0,kt.useState)(l),C=c??b,y=(0,kt.useRef)(C),[k,A]=(0,kt.useState)(!1),[v,N]=(0,kt.useState)(!1),[M,S]=(0,kt.useState)(!1),L=(0,kt.useRef)(null),E=(0,kt.useRef)(null),w=(0,kt.useRef)(null),R=(0,kt.useRef)(!1),q=(0,kt.useRef)(!0),T=(0,kt.useRef)(0),z=(0,kt.useRef)(null);(0,kt.useEffect)(()=>{y.current=C}),(0,kt.useEffect)(()=>S(!0),[]);let I=V=>{y.current=V,c===void 0&&x(V),u?.(V)},F=e.at(-1),O=e.length+"|"+(F?.id??"")+"|"+a;(0,kt.useLayoutEffect)(()=>{let V=L.current,j=z.current!==null&&z.current!==O,P=j&&F?.from==="me"&&z.current.split("|")[1]!==String(F.id);(q.current||P)&&(q.current=!0,V.scrollTo({top:V.scrollHeight,behavior:j&&!pe()?"smooth":"auto"})),z.current=O});let W=V=>{let j=V.currentTarget;j.scrollHeight-j.clientHeight-j.scrollTop<24?q.current=!0:j.scrollTop<T.current&&(q.current=!1),T.current=j.scrollTop},K=async V=>{let j=V.trim();if(!(!j||R.current||p)){R.current=!0,N(!1),I("");try{let P=t(j);typeof P?.then=="function"&&(A(!0),await P)}catch{I([j,y.current].filter(Boolean).join(" ")),N(!0)}finally{R.current=!1,A(!1)}}},H=!C.trim();return(0,wt.jsxs)("div",{className:["ob-conversa",m].filter(Boolean).join(" "),style:f,children:[(0,wt.jsxs)("div",{ref:L,className:"ob-conversa__rola",role:"log","aria-label":o??_("aui.chat.label"),tabIndex:0,onScroll:W,children:[e.map(V=>(0,wt.jsx)(L0,{de:V.from,nova:M,quem:V.from==="me"?_("aui.chat.mine"):i?i+":":_("aui.chat.theirs"),children:V.text},V.id)),a&&(0,wt.jsxs)("div",{className:"ob-conversa__balao","data-de":"them","data-entra":M||void 0,children:[(0,wt.jsx)("span",{className:"ob-sr",children:_("aui.chat.waiting")}),(0,wt.jsxs)("span",{className:"ob-conversa__espera","aria-hidden":"true",children:[(0,wt.jsx)("i",{}),(0,wt.jsx)("i",{}),(0,wt.jsx)("i",{})]})]})]}),(0,wt.jsx)("span",{className:"ob-sr",role:"status",children:v?_("aui.chat.failed"):""}),(0,wt.jsx)(Ca,{erro:v?_("aui.chat.failed"):null,children:(0,wt.jsxs)("form",{className:"ob-pede__campo ob-conversa__campo",onSubmit:V=>{V.preventDefault(),!H&&(K(C),E.current.focus({preventScroll:!0}))},children:[(0,wt.jsx)("input",{...h,disabled:p,ref:$t(E,g),type:"text",autoComplete:"off",enterKeyHint:"send","aria-invalid":v||void 0,"aria-label":_("aui.chat.message"),placeholder:d??_("aui.chat.placeholder"),value:C,onChange:V=>{N(!1),I(V.target.value)}}),(0,wt.jsx)(Jo,{botao:w,rotulo:_("aui.chat.send"),vazio:H,parado:p||H||k,espera:k,onDictate:n,dictating:s,disabled:p})]})}),r.length>0&&(0,wt.jsx)("div",{className:"ob-pede__ideias",children:r.map(V=>(0,wt.jsx)(Pe,{size:"sm",variant:"secondary",disabled:p,onClick:()=>{w.current.focus({preventScroll:!0}),K(V)},children:V},V))})]})}var Co=B(re(),1);var Fe=B(U(),1),Nr=4;function Za(e){if(e instanceof Date)return Number.isNaN(e.getTime())?null:e.getHours()*60+e.getMinutes();let t=/^(\d{1,2}):(\d{2})$/.exec(e??"");return t&&t[1]<24&&t[2]<60?t[1]*60+ +t[2]:null}var Nu=(e,t)=>ge(e,{style:"unit",unit:t,unitDisplay:"short"}),ln=e=>[e>=60&&Nu(Math.floor(e/60),"hour"),(e%60>0||e<60)&&Nu(e%60,"minute")].filter(Boolean).join(" ");function R0(e,t){let a=e.map(n=>({...n,min:Za(n.time)})).sort((n,s)=>(n.min??1/0)-(s.min??1/0)||0),i=n=>t!==null&&n.min!==null&&n.min<=t,o=t===null?-1:a.findIndex(n=>n.min!==null&&n.min>t),r=Math.max(0,Math.min((o<0?t===null?0:a.length:o)-1,a.length-Nr));return a.map((n,s)=>({...n,passou:i(n),proximo:s===o})).slice(r,r+Nr)}var z0=e=>new Intl.DateTimeFormat(Ke(),{hour:"numeric",minute:"2-digit",timeZone:"UTC"}).formatToParts(new Date(Date.UTC(2e3,0,1,0,e)));function oi(e,t,a){let i=Za(e);if(i===null||t)return t&&i!==null?t(e):e;let o=z0(i);if(!a)return o.map(s=>s.value).join("");let r=o.filter(s=>s.type!=="dayPeriod").map(s=>s.value).join("").trim(),n=o.find(s=>s.type==="dayPeriod")?.value;return n?(0,Fe.jsxs)(Fe.Fragment,{children:[(0,Fe.jsx)("span",{children:r})," ",(0,Fe.jsx)("small",{children:n})]}):r}function P0({time:e,format:t}){let[a,i]=(0,Co.useState)({time:e,n:0});a.time!==e&&i({time:e,n:a.n+1});let o=Za(e);return(0,Fe.jsx)("time",{className:"ob-dia__hora","data-muda":a.n>0||void 0,dateTime:o===null?void 0:String(Math.floor(o/60)).padStart(2,"0")+":"+String(o%60).padStart(2,"0"),children:oi(e,t,!0)},a.n)}function Mu({items:e=[],now:t,label:a,doneText:i,loading:o=!1,format:r,className:n,...s}){ie();let[c,l]=(0,Co.useState)(null),u=t!==void 0;(0,Co.useEffect)(()=>{if(u)return;let x=()=>l(Za(new Date)),C=setInterval(x,1e4);return x(),()=>clearInterval(C)},[u]);let d=u?Za(t):c,p=o?[]:R0(e,d),m=p.find(x=>x.was!=null&&!x.passou),f=p.find(x=>x.proximo),g=d!==null&&!f,h=m&&{name:(0,Fe.jsx)("b",{children:m.label}),was:(0,Fe.jsxs)(Fe.Fragment,{children:[(0,Fe.jsx)("s",{children:oi(m.was,r)}),(0,Fe.jsxs)("span",{className:"ob-sr",children:[" ",_("aui.ask.becomes")]})]}),time:(0,Fe.jsx)("b",{children:oi(m.time,r)})},b=Array.from({length:Math.min(Nr,e.length||3)},(x,C)=>C);return(0,Fe.jsxs)("div",{...s,className:["ob-dia",n].filter(Boolean).join(" "),"aria-busy":o||void 0,children:[(0,Fe.jsx)("span",{className:"ob-sr",role:"status",children:o?_("aui.loading"):m?Xa("aui.day.changed",{...h,was:(0,Fe.jsxs)(Fe.Fragment,{children:[oi(m.was,r)," ",_("aui.ask.becomes")]})}):""}),o?(0,Fe.jsx)("div",{className:"ob-dia__colunas","data-vazia":"","aria-hidden":"true",style:{"--colunas":b.length},children:b.map(x=>(0,Fe.jsxs)("div",{children:[(0,Fe.jsx)("i",{}),(0,Fe.jsx)("i",{}),(0,Fe.jsx)("i",{})]},x))}):p.length>0&&(0,Fe.jsx)("ol",{className:"ob-dia__colunas",role:"list","aria-label":a,style:{"--colunas":p.length},children:p.map((x,C)=>(0,Fe.jsxs)("li",{"data-passou":x.passou||void 0,"data-proximo":x.proximo||void 0,children:[(0,Fe.jsx)(ue,{nome:x.icon,size:22}),(0,Fe.jsx)(P0,{time:x.time,format:r}),(0,Fe.jsx)("span",{className:"ob-dia__nome",children:x.label}),x.passou&&(0,Fe.jsx)("span",{className:"ob-sr",children:_("aui.day.past")})]},x.id??C))}),(0,Fe.jsx)("p",{children:o?null:h?Xa("aui.day.changed",h):f?Xa("aui.day.in",{name:(0,Fe.jsx)("b",{children:f.label}),time:ln(f.min-d)}):g||!e.length?i??_("aui.day.done"):null})]})}var da=B(re(),1);var Zt=B(U(),1);function Cu({children:e,icon:t="plus",onAction:a,onUndo:i,busyLabel:o,doneLabel:r,errorText:n,defaultDone:s=!1,disabled:c=!1,className:l,style:u,ref:d,...p}){ie();let[m,f]=(0,da.useState)(s?"feito":"livre"),[g,h]=(0,da.useState)(null),[b,x]=(0,da.useState)(!1),C=(0,da.useRef)(null),y=(0,da.useRef)(null),k=(0,da.useRef)(null),A=(0,da.useRef)(null),v=(0,da.useRef)(!1),N=(0,da.useRef)(!1),M=m==="feito"||m==="desfaz";(0,da.useEffect)(()=>{N.current&&(N.current=!1,(M?A.current??k.current:y.current)?.focus({preventScroll:!0}))},[M]);let S=async(T,z,I)=>{if(!(v.current||c)){v.current=!0,x(!0),h(null),f(z);try{await T?.(),N.current=!!C.current?.contains(document.activeElement),f(I)}catch(F){h((typeof n=="function"?n(F):n)??_("aui.ask.failed")),f(z==="faz"?"livre":"feito")}finally{v.current=!1}}},L=r??_("aui.ask.done"),E=o??e,w=g&&!M,R=M?L:m==="faz"?E:w?_("aui.action.retry"):e,q=(0,Zt.jsxs)("span",{"data-entra":b||void 0,children:[m==="faz"?(0,Zt.jsx)(_o,{}):(0,Zt.jsx)(ue,{nome:M?"check":w?"refresh":t}),(0,Zt.jsx)("span",{children:R})]},M?"feito":m+!!w);return(0,Zt.jsxs)("div",{ref:C,className:["ob-acao",l].filter(Boolean).join(" "),style:u,children:[(0,Zt.jsx)("span",{className:"ob-sr",role:"status",children:g??(b?m==="faz"?E:m==="feito"?L:"":"")}),(0,Zt.jsx)(Ca,{erro:g,children:(0,Zt.jsxs)("div",{className:"ob-acao__linha","data-feito":M||void 0,children:[M?(0,Zt.jsx)("div",{ref:k,className:"ob-acao__peca","data-feito":"",tabIndex:-1,children:q}):(0,Zt.jsx)("button",{...p,ref:$t(y,d),type:"button",className:"ob-acao__peca",disabled:c,"aria-busy":m==="faz"||void 0,"aria-disabled":m==="faz"||void 0,onClick:()=>S(a,"faz","feito"),children:q}),i&&(0,Zt.jsx)("div",{className:"ob-acao__desfaz",children:(0,Zt.jsx)("div",{children:(0,Zt.jsx)(Pe,{ref:A,variant:"secondary",size:"lg",loading:m==="desfaz",disabled:c,onClick:()=>S(i,"desfaz","livre"),children:_("aui.ask.undo")})})})]})})]})}var Ti=B(U(),1);function I0(e,t,a){let i=t%a,o=a===3&&i===1&&t>1?4:i;return e<t-o?6/a:o===1?6:3}function Eu({items:e,label:t,className:a,...i}){let o=e.filter(s=>s.main),r=e.filter(s=>!s.main),n=(s,c,l,u)=>(0,Ti.jsxs)("li",{"data-grande":u||void 0,style:{"--vao":I0(c,l.length,u?3:2)},children:[(0,Ti.jsx)(ue,{nome:s.icon,size:u?24:16}),(0,Ti.jsx)("span",{children:s.label})]},s.id??s.label);return(0,Ti.jsx)("div",{...i,className:["ob-incluido",a].filter(Boolean).join(" "),children:(0,Ti.jsxs)("ul",{role:"list","aria-label":t,children:[o.map((s,c,l)=>n(s,c,l,!0)),r.map((s,c,l)=>n(s,c,l,!1))]})})}var mi=B(U(),1),D0={success:"check",warning:"alert",danger:"alert"},B0={polite:"status",assertive:"alert"};function Au({tone:e="neutral",icon:t=D0[e],action:a,note:i,live:o=e==="danger"?"assertive":e==="success"?"polite":"off",className:r,children:n,...s}){return(0,mi.jsxs)("div",{...s,"data-tone":e,className:["ob-notice",r].filter(Boolean).join(" "),children:[(0,mi.jsx)(ue,{nome:t}),(0,mi.jsxs)("div",{className:"ob-notice__corpo",children:[(0,mi.jsx)("p",{role:B0[o],children:n}),a&&(0,mi.jsx)("div",{className:"ob-notice__acao",children:a}),i&&(0,mi.jsx)("small",{children:i})]})]})}var Ea=B(re(),1);var ni=B(U(),1);function Tu({onMore:e,hasMore:t,count:a,total:i,label:o,retryLabel:r,errorText:n,countText:s,addedText:c,endText:l,className:u,...d}){ie();let[p,m]=(0,Ea.useState)(!1),[f,g]=(0,Ea.useState)(null),[h,b]=(0,Ea.useState)(""),x=(0,Ea.useRef)(!1),C=(0,Ea.useRef)(null),y=(0,Ea.useRef)(!1),k=(0,Ea.useRef)(null),A=async()=>{if(!x.current){x.current=!0,C.current=a,b(""),m(!0);try{await e(),g(null)}catch(M){C.current=null,g(S=>({erro:M,vez:(S?.vez??0)+1}))}finally{x.current=!1,m(!1)}}};(0,Ea.useEffect)(()=>{if(p||C.current===null)return;let M=a-C.current;(M||!t)&&(C.current=null),M>0&&b(c?.(M)??_("aui.more.added",{count:M}))},[p,a,t]),(0,Ea.useEffect)(()=>{t||!y.current||(y.current=!1,k.current?.focus({preventScroll:!0}))},[t]);let v=t?f:null,N=!v&&i!=null&&(t?i>a:i===a);return(0,ni.jsxs)("div",{...d,className:["ob-mais",u].filter(Boolean).join(" "),"data-so":!v&&!N||void 0,children:[(0,ni.jsx)("span",{className:"ob-sr",role:"status",children:h}),v&&(0,ni.jsxs)("p",{role:"alert",className:"ob-mais__falha",children:[(0,ni.jsx)(ue,{nome:"alert",size:16}),(0,ni.jsx)("span",{children:(typeof n=="function"?n(v.erro):n)??_("aui.more.failed")})]},v.vez),(N||!t)&&(0,ni.jsx)("p",{ref:k,tabIndex:t?void 0:-1,className:N?"ob-mais__conta":"ob-sr",children:N?s?.(a,i)??_("aui.more.count",{count:a,total:ge(i)}):l??_("aui.more.end")}),t&&(0,ni.jsx)(Pe,{variant:"secondary",loading:p,onClick:A,onFocus:()=>{y.current=!0},onBlur:()=>{y.current=!1},children:v?r??_("aui.action.retry"):o??_("aui.more.show")})]})}var Rt=B(re(),1);var Qt=B(U(),1),F0=380,H0=8,O0=4,q0=1800,$0=6e3,W0=400,V0=e=>e.width===0&&e.height===0||e.width===1&&e.height===1&&e.pressure===0&&e.detail===0&&e.pointerType==="mouse",j0=e=>e.key===" "||e.key==="Enter";function Su({children:e,icon:t="send",onConfirm:a,busyLabel:i,doneLabel:o,hintLabel:r,againLabel:n,errorText:s,retryLabel:c,disabled:l=!1,className:u,style:d,ref:p,...m}){ie();let[f,g]=(0,Rt.useState)("livre"),[h,b]=(0,Rt.useState)(null),[x,C]=(0,Rt.useState)(!1),[y,k]=(0,Rt.useState)(!1),A=(0,Rt.useRef)(null),v=(0,Rt.useRef)(null),N=(0,Rt.useRef)(null),M=(0,Rt.useRef)(null),S=(0,Rt.useRef)(a),[L]=(0,Rt.useState)(()=>({v:0,quadro:0,preso:!1,ocupado:!1,dedo:null,dica:0,pede:0,pediu:0,virtual:!1,vivo:!0}));(0,Rt.useEffect)(()=>{S.current=a});let E=j=>{L.v=j,A.current?.style.setProperty("--v",j.toFixed(4)),M.current?.vai(j)},w=()=>{cancelAnimationFrame(L.quadro);let j=L.v,P=0,$=J=>{P||(P=J);let Z=Math.min(1,(J-P)/F0);E(j*(1-Z)**3),Z<1&&(L.quadro=requestAnimationFrame($))};L.quadro=requestAnimationFrame($)},R=()=>{clearTimeout(L.pede),k(!1)},q=async()=>{L.preso=!1,L.ocupado=!0,E(1),R(),b(null),C(!1),g("faz");try{await S.current?.(),L.vivo&&g("feito")}catch(j){if(L.ocupado=!1,!L.vivo)return;b((typeof s=="function"?s(j):s)??_("aui.ask.failed")),g("livre"),w()}},T=j=>{if(l||L.ocupado||L.preso)return;let P=A.current.getBoundingClientRect(),$=N.current.getBoundingClientRect(),J=$.top-P.top;if(L.dedo={id:j.pointerId,x:j.clientX,de:L.v,curso:Math.max(1,P.width-$.width-2*J),lado:getComputedStyle(A.current).direction==="rtl"?-1:1,foi:0},!(Math.abs(j.clientX-$.left-$.width/2)>$.width/2+J)){try{j.currentTarget.setPointerCapture(j.pointerId)}catch{}cancelAnimationFrame(L.quadro),L.preso=!0,R(),b(null),C(!1),g("arrasta")}},z=j=>{let P=L.dedo;if(P?.id!==j.pointerId)return;let $=(j.clientX-P.x)*P.lado,J=P.de*P.curso+$;P.foi=Math.max(P.foi,Math.abs($)),L.preso&&(J>=P.curso-O0?q():E(Math.max(0,J/P.curso)))},I=j=>{let P=L.dedo;j?.pointerId!==void 0&&P?.id!==j.pointerId||(L.dedo=null,L.preso&&(L.preso=!1,g("livre"),w()),!(j?.type!=="pointerup"||l||L.ocupado||P.foi>H0)&&(R(),b(null),C(!0),clearTimeout(L.dica),L.dica=setTimeout(()=>C(!1),q0)))},F=j=>{let P=L.virtual||j.detail===0;L.virtual=!1,!(!P||l||L.ocupado||L.preso)&&(y?performance.now()-L.pediu>W0&&q():(L.pediu=performance.now(),b(null),k(!0),clearTimeout(L.pede),L.pede=setTimeout(()=>k(!1),$0)))};(0,Rt.useLayoutEffect)(()=>{let j=v.current,P=M.current=Xt([j],()=>({comprimento:j.clientWidth,alto:j.clientHeight,grosso:4,borda:2}),{direto:!0,prende:!0}),$=new ResizeObserver(()=>P.desenha());return $.observe(j),()=>{$.disconnect(),P.fim(),M.current=null}},[]),(0,Rt.useEffect)(()=>{L.vivo=!0;let j=()=>{document.hidden&&I()};return document.addEventListener("visibilitychange",j),()=>{L.vivo=!1,L.preso=!1,document.removeEventListener("visibilitychange",j),cancelAnimationFrame(L.quadro),clearTimeout(L.dica),clearTimeout(L.pede)}},[]),(0,Rt.useEffect)(()=>{l&&(I(),R())},[l]);let O=o??_("aui.ask.done"),W=i??_("aui.hold.busy"),K=r??_("aui.hold.hint"),H=n??_("aui.hold.again"),V=f==="feito"?O:f==="faz"?W:y?H:x?K:h?c??_("aui.hold.retry"):e;return(0,Qt.jsxs)("div",{className:["ob-prende",u].filter(Boolean).join(" "),style:d,children:[(0,Qt.jsx)("span",{className:"ob-sr",role:"status",children:h??(f==="feito"?O:f==="faz"?W:y?H:x?K:"")}),(0,Qt.jsx)(Ca,{erro:h,children:(0,Qt.jsx)("div",{className:"ob-prende__tampa",children:(0,Qt.jsxs)("button",{...m,ref:$t(A,p),type:"button",className:"ob-prende__botao","data-fase":f,disabled:l,"aria-busy":f==="faz"||void 0,"aria-disabled":f==="faz"||f==="feito"||void 0,onPointerDown:j=>{j.button||(L.virtual=V0(j.nativeEvent),L.virtual||T(j))},onPointerMove:z,onPointerUp:I,onPointerCancel:I,onLostPointerCapture:I,onBlur:()=>{I(),R()},onContextMenu:j=>j.preventDefault(),onKeyDown:j=>{j.repeat&&j0(j)&&j.preventDefault()},onClick:F,children:[(0,Qt.jsx)("span",{className:"ob-prende__texto",children:(0,Qt.jsxs)("span",{children:[f==="feito"&&(0,Qt.jsx)(ue,{nome:"check"}),(0,Qt.jsx)("span",{children:V})]},String(f==="arrasta"?"livre":f)+y+x+!!h)}),(0,Qt.jsx)("span",{ref:v,className:"ob-prende__linha","aria-hidden":"true"}),(0,Qt.jsx)("span",{ref:N,className:"ob-prende__disco","aria-hidden":"true",children:f==="faz"?(0,Qt.jsx)(_o,{}):(0,Qt.jsx)(ue,{nome:t,size:20})})]})})})]})}var Ji=B(re(),1);var $e=B(re(),1);var pa=B(U(),1),at=(e,t,a)=>Math.min(a,Math.max(t,e)),we=(...e)=>e.filter(Boolean).join(" "),Si=(e,t)=>(e%t+t)%t;function Et(e,t,a){let[i,o]=(0,$e.useState)(e??t),r=e!==void 0?e:i;return[r,n=>{e===void 0&&o(n),Object.is(n,r)||a?.(n)}]}function dn({inicio:e,anda:t,fim:a}){let i=(0,$e.useRef)(null),o=r=>{let n=i.current;i.current=null,n&&a?.(n.foi,r)};return{onPointerDown:r=>{r.button||(i.current={x:r.clientX,y:r.clientY,id:r.pointerId,foi:!1},e?.(r))},onPointerMove:r=>{let n=i.current;if(!n||n.id!==r.pointerId)return;let s=r.clientX-n.x,c=r.clientY-n.y;if(!(!n.foi&&Math.hypot(s,c)<5)){if(!n.foi){n.foi=!0;try{r.currentTarget.setPointerCapture(n.id)}catch{}}t?.(s,c,r)}},onPointerUp:o,onPointerCancel:o}}function pn(e,t,a){let i=(0,$e.useRef)(a);(0,$e.useEffect)(()=>{i.current=a}),(0,$e.useEffect)(()=>{if(!e)return;let o=n=>{t.current?.contains(n.target)||i.current(!1)},r=n=>{n.key==="Escape"&&i.current(!0)};return document.addEventListener("pointerdown",o),document.addEventListener("keydown",r),()=>{document.removeEventListener("pointerdown",o),document.removeEventListener("keydown",r)}},[e,t])}function fi({como:e="span",alvo:t="[data-uso]",funda:a=!0}){let i=(0,$e.useRef)(null),o=(0,$e.useRef)(null);return(0,$e.useLayoutEffect)(()=>{let r=i.current,n=r.parentElement;o.current=()=>{let c=n.querySelector(t),l=!r.hasAttribute("data-ve");if(!c)return r.removeAttribute("data-ve");l&&(r.style.transition="none"),Object.assign(r.style,{left:c.offsetLeft+"px",top:c.offsetTop+"px",width:c.offsetWidth+"px",height:c.offsetHeight+"px"}),l&&(r.offsetWidth,r.style.transition=""),r.setAttribute("data-ve","")};let s=new ResizeObserver(()=>o.current());return s.observe(n),()=>s.disconnect()},[t]),(0,$e.useLayoutEffect)(()=>o.current()),(0,pa.jsx)(e,{ref:i,className:"ob-sulco","data-funda":a||void 0,"aria-hidden":"true"})}function ri({v:e,volta:t,chave:a,children:i}){let o=(0,$e.useRef)(null),r=(0,$e.useRef)(null),n=(0,$e.useRef)(-1e9);return(0,$e.useLayoutEffect)(()=>{let s=r.current,c=o.current,l=performance.now();if(r.current={v:e,chave:a,copia:c.cloneNode(!0)},!s||s.chave===a||pe()||typeof c.animate!="function"||l-n.current<90)return;n.current=l;let u=(t?Si(e-s.v,t)<=t/2:e>s.v)?1:-1,d={duration:260,easing:"cubic-bezier(0.22, 1, 0.36, 1)"},p=s.copia;c.parentNode.querySelectorAll(":scope > [data-copia]").forEach(f=>f.remove()),p.setAttribute("data-copia",""),p.setAttribute("aria-hidden","true"),c.parentNode.append(p);let m=p.animate([{opacity:1,translate:"0 0",filter:"blur(0)"},{opacity:0,translate:`0 ${-55*u}%`,filter:"blur(4px)"}],{...d,fill:"forwards"});m.onfinish=m.oncancel=()=>p.remove(),c.animate([{opacity:0,translate:`0 ${55*u}%`,filter:"blur(4px)"},{opacity:1,translate:"0 0",filter:"blur(0)"}],d)},[e,a,t]),(0,pa.jsx)("span",{className:"ob-rola ob-num",children:(0,pa.jsx)("span",{ref:o,children:i??a})})}var Eo=({aberto:e,className:t,children:a,...i})=>(0,pa.jsx)("div",{...i,className:we("ob-abre",t),"data-abre":e||void 0,children:(0,pa.jsx)("div",{children:a})}),mn=({rotulo:e,tom:t,className:a,children:i,...o})=>(0,pa.jsx)("button",{type:"button",...o,className:we("ob-redondo",a),"data-tom":t,"aria-label":e,children:i}),Lu=6e3,U0=280;function K0({como:e,diz:t,vai:a,onDesfaz:i,onVence:o}){let r=(0,$e.useRef)(null),n=(0,$e.useRef)(0),s=(0,$e.useRef)(0),c=(0,$e.useRef)(Lu),l=(0,$e.useRef)(o),[u,d]=(0,$e.useState)(!1);(0,$e.useEffect)(()=>{l.current=o});let p=()=>{clearTimeout(n.current),s.current=Date.now()+c.current,n.current=setTimeout(()=>l.current(),c.current),d(!1)},m=()=>{clearTimeout(n.current),c.current=Math.max(800,s.current-Date.now()),d(!0)};return(0,$e.useEffect)(()=>{p();let f=r.current.querySelector("button");return f.focus({preventScroll:!0}),(!f.matches(":focus-visible")||document.documentElement.hasAttribute("data-ponteiro"))&&f.blur(),()=>clearTimeout(n.current)},[]),(0,$e.useLayoutEffect)(()=>{r.current.inert=!!a,a&&clearTimeout(n.current)},[a]),(0,pa.jsxs)(e,{ref:r,className:"ob-apagado","data-parado":u||void 0,"data-vai":a||void 0,onPointerEnter:m,onPointerLeave:p,onFocus:f=>{f.target.matches(":focus-visible")&&m()},onBlur:()=>{u&&p()},children:[(0,pa.jsx)("span",{role:"status",children:t}),(0,pa.jsx)(Pe,{size:"sm",variant:"secondary",onClick:i,children:_("aui.ask.undo")}),(0,pa.jsx)("i",{"aria-hidden":"true",style:{animationDuration:Lu+"ms"}})]})}function fn({como:e="li",aoVoltar:t}={}){let[a,i]=(0,$e.useState)([]),o=(0,$e.useRef)(new Map),r=s=>i(c=>c.filter(l=>l.id!==s)),n=async s=>{let c=o.current.get(s);o.current.delete(s);try{await c?.()}catch{}};return(0,$e.useEffect)(()=>{let s=o.current,c=()=>{for(let l of[...s.keys()])n(l)};return addEventListener("pagehide",c),()=>{removeEventListener("pagehide",c),c()}},[]),{fora:s=>a.some(c=>c.id===s),apaga(s,c,l){o.current.set(s,l),i(u=>[...u.filter(d=>d.id!==s),{id:s,diz:c}])},linha(s){let c=a.find(l=>l.id===s);return c&&(0,pa.jsx)(K0,{como:e,diz:c.diz,vai:c.vai,onDesfaz:()=>{o.current.delete(s),r(s),t?.(s)},onVence:()=>{i(l=>l.map(u=>u.id===s?{...u,vai:!0}:u)),setTimeout(()=>n(s).then(()=>r(s)),pe()?0:U0)}},"fora"+s)}}}var pt=B(U(),1),zu=9,G0=10**zu-1,Ru=e=>String(e??"").replace(/\D/g,"").replace(/^0+/,"");function Y0(e,t){let a=new Intl.NumberFormat(e,{style:"currency",currency:t}),i=a.resolvedOptions().maximumFractionDigits,o=a.formatToParts(0).map(n=>n.type),r={style:"currency",currency:t,numberingSystem:"latn"};return{casas:i,simbolo:a.formatToParts(0).find(n=>n.type==="currency").value,antes:o.indexOf("currency")<o.indexOf("integer"),numero:n=>ge(n/10**i,{minimumFractionDigits:i,maximumFractionDigits:i,numberingSystem:"latn"}),inteiro:n=>ge(n/10**i,r),curto:n=>ge(n/10**i,{...r,trailingZeroDisplay:"stripIfInteger"})}}function X0({v:e,moeda:t}){let[a,i]=(0,Ji.useState)({v:e,mexeu:!1,desce:!1});a.v!==e&&i({v:e,mexeu:!0,desce:e<a.v});let o=t.numero(e),r=(0,pt.jsx)("small",{children:t.simbolo});return(0,pt.jsxs)("span",{className:"ob-valor__numero","data-flight":"from","data-vazio":!e||void 0,"data-mexeu":a.mexeu||void 0,"data-desce":a.desce||void 0,style:{"--letras":o.length+t.simbolo.length*.6},"aria-hidden":"true",children:[t.antes&&r,(0,pt.jsx)("span",{children:[...o].map((n,s)=>(0,pt.jsx)("i",{children:n},o.length-s+n))}),!t.antes&&r]})}var Z0=e=>{let t=e.target,a=t.value.length;(t.selectionEnd!==a||t.selectionStart!==a&&t.selectionStart!==0)&&t.setSelectionRange(a,a)};function Pu({value:e,defaultValue:t="",onChange:a,currency:i,balance:o,steps:r,label:n,error:s,disabled:c=!1,className:l,style:u,ref:d,...p}){let m=ie(),f=Y0(m,i),g=(0,Ji.useId)(),h=(0,Ji.useRef)(null),[b,x]=Et(e,t,a),C=Number(Ru(b)),y=o-C,k=v=>x(v>0?String(Math.min(G0,v)):"");Ya(h,o>0?Math.min(1,C/o):C?1:0,v=>({comprimento:v.clientWidth,alto:v.clientHeight,grosso:4,borda:v.clientHeight/2}));let A=s||(y<0?_("aui.amount.over",{amount:f.inteiro(o)}):null);return(0,pt.jsxs)("div",{className:we("ob-valor",l),style:u,"data-disabled":c||void 0,children:[(0,pt.jsx)("span",{className:"ob-sr",role:"status",children:A}),(0,pt.jsx)(Ca,{erro:A,children:(0,pt.jsxs)("div",{className:"ob-valor__campo",children:[(0,pt.jsx)(X0,{v:C,moeda:f}),(0,pt.jsx)("input",{...p,ref:d,type:"text",inputMode:"numeric",autoComplete:"off",disabled:c,"aria-label":n??_("aui.amount.label"),"aria-invalid":!!A||void 0,"aria-describedby":g,value:f.numero(C),onChange:v=>{let N=Ru(v.target.value);N.length<=zu&&x(N)},onSelect:Z0})]})}),(0,pt.jsxs)("div",{className:"ob-valor__saldo",children:[(0,pt.jsx)("span",{ref:h,className:"ob-barra__trilho","aria-hidden":"true"}),(0,pt.jsxs)("div",{id:g,children:[(0,pt.jsx)("span",{children:Xa(y<0?"aui.amount.short":"aui.amount.left",{amount:(0,pt.jsx)("b",{children:f.inteiro(Math.abs(y))})})})," ",(0,pt.jsx)("span",{children:_("aui.amount.balance",{amount:f.inteiro(o)})})]})]}),(0,pt.jsxs)("div",{className:"ob-valor__atalhos",children:[r?.map(v=>(0,pt.jsxs)("button",{type:"button",disabled:c,"aria-label":_("aui.amount.add",{amount:f.curto(v)}),onClick:()=>k(C+v),children:["+ ",f.curto(v)]},v)),(0,pt.jsx)("button",{type:"button",disabled:c||o<=0,"aria-label":_("aui.amount.allLabel"),onClick:()=>k(o),children:_("aui.amount.all")})]})]})}var Ao=B(re(),1);var ma=B(U(),1);function Iu({people:e,value:t,defaultValue:a,onChange:i,onOther:o,otherLabel:r,label:n,disabled:s=!1,className:c,...l}){ie();let[u,d]=Et(t,a,i),p=(0,Ao.useRef)(null),m=(0,Ao.useRef)(!1),f=e.some(h=>h.id===u);(0,Ao.useLayoutEffect)(()=>{let h=p.current,b=h.querySelector('[aria-checked="true"]'),x=m.current&&!pe();if(m.current=!0,!b)return;let C=h.getBoundingClientRect(),y=b.getBoundingClientRect(),k=28,A=y.left<C.left+k?y.left-C.left-k:y.right>C.right-k?y.right-C.right+k:0;A&&h.scrollBy({left:A,behavior:x?"smooth":"instant"})},[u,e.length]);let g=h=>{let b=Ot()?-1:1,x={ArrowRight:b,ArrowDown:1,ArrowLeft:-b,ArrowUp:-1}[h.key],C=[...h.currentTarget.children].filter(A=>A.matches("button")),y=C.indexOf(h.target),k=h.key==="Home"?0:h.key==="End"?e.length-1:x?(y+x+e.length)%e.length:-1;y<0||k<0||(h.preventDefault(),d(e[k].id),C[k].focus({preventScroll:!0}))};return(0,ma.jsxs)("div",{...l,ref:p,className:we("ob-rostos",c),children:[(0,ma.jsxs)("div",{className:"ob-rostos__lista",role:"radiogroup","aria-label":n??_("aui.person.label"),"aria-disabled":s||void 0,style:{"--quantas":e.length},onKeyDown:g,children:[(0,ma.jsx)(fi,{}),e.map((h,b)=>{let x=h.id===u;return(0,ma.jsxs)("button",{type:"button",role:"radio","aria-checked":x,"aria-label":h.name,tabIndex:x||!f&&!b?0:-1,disabled:s,onClick:()=>d(h.id),children:[(0,ma.jsx)("span",{className:"ob-rostos__moeda","data-uso":x||void 0,"data-flight":x?"to":void 0,"aria-hidden":"true",children:(0,ma.jsx)(wi,{name:h.name,src:h.src,seed:h.seed,size:40})}),(0,ma.jsx)("span",{className:"ob-rostos__nome",children:h.shortName??h.name.trim().split(/\s+/)[0]})]},h.id)})]}),o&&(0,ma.jsxs)("button",{type:"button",className:"ob-rostos__outra","aria-label":r??_("aui.person.otherLabel"),disabled:s,onClick:o,children:[(0,ma.jsx)("span",{className:"ob-rostos__moeda",children:(0,ma.jsx)(ue,{nome:"plus",size:20})}),(0,ma.jsx)("span",{className:"ob-rostos__nome",children:r??_("aui.person.other")})]})]})}var Ha=B(re(),1);var mt=B(U(),1),Q0=["done","pending","failed"];function Du({status:e="done",statusLabel:t,title:a,detail:i,rows:o=[],copyable:r=!0,onRetry:n,actions:s,className:c,...l}){ie();let u=Q0.includes(e)?e:"done",d=t??_("aui.receipt."+u),[p,m]=(0,Ha.useState)(null),[f,g]=(0,Ha.useState)(!1),[h,b]=(0,Ha.useState)(""),x=(0,Ha.useRef)(0),C=(0,Ha.useRef)(u),y=(0,Ha.useRef)(!0);(0,Ha.useEffect)(()=>(y.current=!0,()=>{y.current=!1,clearTimeout(x.current)}),[]),(0,Ha.useEffect)(()=>{C.current!==u&&(C.current=u,m(null),b([d,a].join(": ")))},[u]);let k=async()=>{let N=!0;try{await navigator.clipboard.writeText([`${d}: ${a}`,i,...o.map(M=>`${M.label}: ${M.value}`)].filter(Boolean).join(`
`))}catch{N=!1}y.current&&(m(N),b(_(N?"aui.copied":"aui.receipt.copyFailed")),clearTimeout(x.current),x.current=setTimeout(()=>{m(null),b("")},1800))},A=async()=>{if(!f){g(!0),b("");try{await n()}catch{y.current&&b([d,a].join(": "))}finally{y.current&&g(!1)}}},v=u==="failed";return(0,mt.jsxs)("section",{"aria-label":_("aui.receipt.label"),...l,className:we("ob-recibo",c),"data-estado":u,children:[(0,mt.jsx)("span",{className:"ob-sr",role:"status",children:h}),(0,mt.jsx)("div",{className:"ob-recibo__fenda",children:(0,mt.jsx)("div",{className:"ob-recibo__sai",children:(0,mt.jsx)("div",{className:"ob-recibo__papel",children:(0,mt.jsxs)("div",{children:[(0,mt.jsxs)("div",{className:"ob-recibo__alto",children:[(0,mt.jsx)("span",{children:d}),(0,mt.jsx)("strong",{children:a}),i&&(0,mt.jsx)("p",{children:i})]}),o.length>0&&(0,mt.jsx)("dl",{children:o.map(N=>(0,mt.jsxs)("div",{children:[(0,mt.jsx)("dt",{children:N.label}),(0,mt.jsx)("dd",{children:N.value})]},N.id??N.label))})]})},u)})}),((v?n:r)||s)&&(0,mt.jsxs)("div",{className:"ob-recibo__pe",children:[v?n&&(0,mt.jsx)(Pe,{size:"sm",variant:"secondary",icon:(0,mt.jsx)(ue,{nome:"refresh",size:14}),loading:f,onClick:A,children:_("aui.action.retry")}):r&&(0,mt.jsx)(Pe,{size:"sm",variant:"secondary",icon:(0,mt.jsx)(ue,{nome:p?"check":"copy",size:14}),onClick:k,children:p===null?_("aui.receipt.copy"):_(p?"aui.copied":"aui.receipt.copyFailed")}),s]})]})}var si=B(re(),1);var $u=B(U(),1),Bu="http://www.w3.org/2000/svg",Fu="cubic-bezier(0.5, 0, 0.2, 1)",hi=6,Mr=420,Hu=340,Ou=(e,t)=>new Promise(a=>{e.onfinish=e.oncancel=a,setTimeout(a,t+250)});function J0(e,t){let a=f=>[f.left+f.width/2,f.top+f.height/2],[i,o]=a(e),[r,n]=a(t),s=f=>+f.toFixed(1),c=t.bottom<=e.top,l=t.top>=e.bottom;if(c||l){let f=c?e.top-hi:e.bottom+hi,g=c?t.bottom+hi:t.top-hi,h=(f+g)/2;return`M${s(i)} ${s(f)}C${s(i)} ${s(h)} ${s(r)} ${s(h)} ${s(r)} ${s(g)}`}let u=r>i,d=u?e.right+hi:e.left-hi,p=u?t.left-hi:t.right+hi,m=(d+p)/2;return`M${s(d)} ${s(o)}C${s(m)} ${s(o)} ${s(m)} ${s(n)} ${s(p)} ${s(n)}`}function qu({active:e=!1,onArrive:t,onEnd:a,className:i,children:o,ref:r,...n}){let s=(0,si.useRef)(null),c=(0,si.useRef)({}),l=(0,si.useRef)(e),[u,d]=(0,si.useState)(e);return(0,si.useEffect)(()=>{c.current={onArrive:t,onEnd:a}}),(0,si.useEffect)(()=>{if(!e){l.current=!1,d(!1);return}if(l.current)return;let p=s.current,m=p.querySelector('[data-flight="from"]'),f=p.querySelector('[data-flight="to"]'),g=!0,h=null,b=null,x=()=>{d(!0),c.current.onArrive?.()},C=()=>{l.current=!0,c.current.onEnd?.()};if(!m||!f||pe()||typeof p.animate!="function"){x(),C();return}return(async()=>{let y=f.closest('[role="radio"]')??f,k=p.getBoundingClientRect(),A=N=>{let M=N.getBoundingClientRect();return{left:M.left-k.left,right:M.right-k.left,top:M.top-k.top,bottom:M.bottom-k.top,width:M.width,height:M.height}},v=document.createElementNS(Bu,"path");h=document.createElementNS(Bu,"svg"),h.setAttribute("class","ob-viagem__fio"),h.setAttribute("aria-hidden","true"),h.setAttribute("focusable","false"),v.setAttribute("d",J0(A(m),A(y))),v.setAttribute("pathLength","1"),h.append(v),p.append(h),b=m.animate([{opacity:1},{opacity:0}],{duration:Mr,easing:"ease-in",fill:"forwards"}),await Ou(v.animate([{strokeDasharray:"0 2"},{strokeDasharray:"1 2"}],{duration:Mr,easing:Fu,fill:"forwards"}),Mr),g&&(x(),f.animate([{scale:1},{scale:1.12,offset:.4},{scale:1}],{duration:420,easing:"ease-out"}),await Ou(v.animate([{strokeDasharray:"1 2",strokeDashoffset:0},{strokeDasharray:"1 2",strokeDashoffset:-1}],{duration:Hu,easing:Fu,fill:"forwards"}),Hu),g&&(h.remove(),b.cancel(),C()))})(),()=>{g=!1,h?.remove(),b?.cancel()}},[e]),(0,$u.jsx)("div",{...n,ref:$t(s,r),className:we("ob-viagem",i),"data-vai":e||void 0,"data-foi":u||void 0,children:o})}var gi=B(re(),1);var gn=B(U(),1),hn=10,Vu=2.05,ju=.16,eh=90,th=.014,ah=.06,Uu=[.5,.5],ih=26e5,oh="attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}",nh=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 tela,centro;uniform float t,unid,calma,ganho,borda;uniform vec4 luz,sombra;uniform vec4 ondas[${hn}];
vec2 plano(vec2 p){vec2 q=(p-centro)/unid;q.y*=${Vu};return q/max(1.+${ju}*q.y,.25);}
float alt(vec2 p){
  vec2 q=plano(p);float r=sqrt(dot(q,q)+.004),h=calma*cos(r*21.-t*1.5)*exp(-r*1.75);
  for(int i=0;i<${hn};i++){vec4 g=ondas[i];if(g.w<=0.)continue;float a=t-g.z;if(a<0.||a>6.)continue;
    float d=sqrt(dot(q-g.xy,q-g.xy)+.002),x=d-a*.62;h+=g.w*cos(x*24.)*exp(-x*x*(x>0.?46.:9.))*exp(-a*.75)*smoothstep(0.,.12,a);}
  return h;}
void main(){
  vec2 p=vec2(gl_FragCoord.x,tela.y-gl_FragCoord.y);float e=1.6;
  vec2 g=vec2(alt(p+vec2(e,0.))-alt(p-vec2(e,0.)),alt(p+vec2(0.,e))-alt(p-vec2(0.,e)))/(2.*e)*unid;
  float s=.6*g.x+.8*g.y;s=s/(1.+abs(s)*.55);
  vec4 c=s>0.?luz:sombra;float k=min(abs(s)*(s>0.?ganho:1.),1.);
  vec2 b=min(p,tela-p)/borda;k*=smoothstep(0.,1.,min(b.x,b.y));
  float o=c.a*k;gl_FragColor=vec4(c.rgb*o,o);}`,Wu=e=>{let t=(e.match(/[\d.]+/g)??[0,0,0,0]).map(Number);return[t[0]/255,t[1]/255,t[2]/255,t[3]??1]};function rh(e,t,a){let i=null,o=null,r=0,n=0,s=1,c=1,l=Uu,u=4,d=0,p=0,m=!0,f=0,g=null,h=1.5,b=0,x=new Float32Array(hn*4),C=matchMedia("(prefers-reduced-motion: reduce)"),y=()=>{if(i=t.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!1}),!i||i.isContextLost()){i=null;return}let z=i.createProgram();for(let[I,F]of[[i.VERTEX_SHADER,oh],[i.FRAGMENT_SHADER,nh]]){let O=i.createShader(I);i.shaderSource(O,F),i.compileShader(O),i.attachShader(z,O)}if(i.bindAttribLocation(z,0,"a"),i.linkProgram(z),!i.getProgramParameter(z,i.LINK_STATUS)){i=null;return}i.useProgram(z),i.bindBuffer(i.ARRAY_BUFFER,i.createBuffer()),i.bufferData(i.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),i.STATIC_DRAW),i.enableVertexAttribArray(0),i.vertexAttribPointer(0,2,i.FLOAT,!1,0,0),o=Object.fromEntries(["tela","centro","t","unid","calma","ganho","borda","luz","sombra","ondas"].map(I=>[I,i.getUniformLocation(z,I)]))},k=()=>{if(!i||!r)return;let z=getComputedStyle(t),I=Wu(z.color),F=a();i.uniform2f(o.tela,r,n),i.uniform2f(o.centro,l[0]*r,l[1]*n),i.uniform1f(o.t,u),i.uniform1f(o.unid,c),i.uniform1f(o.calma,F.strength),i.uniform1f(o.borda,Math.max(1,F.fade*s)),i.uniform1f(o.ganho,I[3]<.5?1.6:1),i.uniform4fv(o.luz,I),i.uniform4fv(o.sombra,Wu(z.borderTopColor)),i.uniform4fv(o.ondas,x),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLES,0,3)},A=z=>{let I=z-d;d=z,u+=Math.min(.1,Math.max(0,I)/1e3),b=I>40?b+1:Math.max(0,b-1),b>12&&h>.5?(h*=.7,b=0,N()):k(),p=requestAnimationFrame(A)},v=()=>{C.matches&&(x.fill(0),u=4),i&&m&&!C.matches&&!a().paused?p||(d=performance.now(),p=requestAnimationFrame(A)):(cancelAnimationFrame(p),p=0,k())},N=()=>{let z=t.clientWidth,I=t.clientHeight,F=a();if(!z||!I){r=0;return}s=Math.min(devicePixelRatio||1,h,Math.sqrt(ih/(z*I)));let O=Math.max(1,Math.round(z*s)),W=Math.max(1,Math.round(I*s));O!==t.width&&(t.width=O),W!==t.height&&(t.height=W),r=O,n=W,l=typeof F.center=="function"?F.center(z,I):F.center,c=Math.max(1,F.size*Math.max(r*.62,n*.9)),i?.viewport(0,0,r,n),k()},M=(z,I)=>{if(!p||!r)return;let F=t.getBoundingClientRect(),O=r/F.width,W=((z.clientX-F.left)*O-l[0]*r)/c,K=((z.clientY-F.top)*O-l[1]*n)/c*Vu,H=1/Math.max(1+ju*K,.25);x.set([W*H,K*H,u,I],f*4),f=(f+1)%hn},S=z=>{!a().interactive||g&&Math.hypot(z.clientX-g[0],z.clientY-g[1])<eh||(g=[z.clientX,z.clientY],M(z,th))},L=z=>{a().interactive&&M(z,ah)},E=z=>{z.preventDefault(),i=null,v()},w=()=>{y(),N(),v()},R=new ResizeObserver(N),q=new IntersectionObserver(z=>{m=z[z.length-1].isIntersecting,v()}),T=new MutationObserver(k);return y(),R.observe(t),q.observe(t),T.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme","class"]}),e.addEventListener("pointermove",S,{passive:!0}),e.addEventListener("pointerdown",L,{passive:!0}),C.addEventListener("change",v),t.addEventListener("webglcontextlost",E),t.addEventListener("webglcontextrestored",w),{muda(){N(),v()},fim(){cancelAnimationFrame(p),p=0,R.disconnect(),q.disconnect(),T.disconnect(),e.removeEventListener("pointermove",S),e.removeEventListener("pointerdown",L),C.removeEventListener("change",v),t.removeEventListener("webglcontextlost",E),t.removeEventListener("webglcontextrestored",w)}}}function Ku({center:e=Uu,size:t=.5,strength:a=.055,fade:i=60,interactive:o=!0,paused:r=!1,className:n,children:s,ref:c,...l}){let u=(0,gi.useRef)(null),d=(0,gi.useRef)(null),p=(0,gi.useRef)(null),m=(0,gi.useRef)(null);return m.current||(m.current={center:e,size:t,strength:a,fade:i,interactive:o,paused:r}),(0,gi.useEffect)(()=>{let f=p.current=rh(u.current,d.current,()=>m.current);return()=>{f.fim(),p.current=null}},[]),(0,gi.useEffect)(()=>{m.current={center:e,size:t,strength:a,fade:i,interactive:o,paused:r},p.current?.muda()}),(0,gn.jsxs)("div",{...l,ref:$t(u,c),className:we("ob-agua",n),children:[(0,gn.jsx)("canvas",{ref:d,className:"ob-agua__tela","aria-hidden":"true"}),s]})}var eo=B(re(),1);var Cr=B(U(),1),sh=.46,Gu=100;function Yu({maxSize:e=292,className:t,style:a,children:i,ref:o,...r}){let n=(0,eo.useRef)(null),s=[i].flat().join(""),[c,l]=(0,eo.useState)(null);return(0,eo.useLayoutEffect)(()=>{let u=!0,d=()=>{let p=n.current;if(!u||!p)return;p.style.fontSize=Gu+"px";let m=Math.ceil(p.offsetWidth/Gu*100)/100;p.style.fontSize="",m>0&&l(m)};return d(),document.fonts?.ready.then(d),()=>{u=!1}},[s]),(0,Cr.jsx)("div",{...r,ref:$t(o),className:we("ob-letras",t),"aria-hidden":"true",style:{...a,"--maior":e+"px","--larga":c??Math.max(1,Math.round(s.length*sh*100)/100)},children:(0,Cr.jsx)("span",{ref:n,children:s})})}var to=B(re(),1);var Er=B(U(),1),ch=.86,uh=.36,lh=e=>{for(let t=e.parentElement;t&&t!==document.body&&t!==document.documentElement;t=t.parentElement)if(/auto|scroll/.test(getComputedStyle(t).overflowY))return t;return null};function dh(e,t,a){let i=t*ch,o=Math.max(t*uh,e-a);return o>=i?1:at((i-e)/(i-o),0,1)}function Xu({as:e="p",progress:t,className:a,children:i,ref:o,...r}){let n=(0,to.useRef)(null),s=[i].flat().join("").split(/\s+/).filter(Boolean),c=s.length,[l,u]=(0,to.useState)(0),d=t===void 0;(0,to.useEffect)(()=>{if(!d)return;let m=n.current,f=lh(m),g=document.scrollingElement,h=()=>{let C=m.getBoundingClientRect(),y=f??g,k=f?f.clientHeight:innerHeight;u(Math.round(dh(C.top-(f?f.getBoundingClientRect().top:0),k,y.scrollHeight-k-y.scrollTop)*c))},b=new ResizeObserver(h),x=f??window;return b.observe(m),f||b.observe(document.body),x.addEventListener("scroll",h,{passive:!0}),addEventListener("resize",h),()=>{b.disconnect(),x.removeEventListener("scroll",h),removeEventListener("resize",h)}},[d,c]);let p=d?l:Math.round(at(t,0,1)*c);return(0,Er.jsx)(e,{...r,ref:$t(n,o),className:we("ob-acende",a),children:s.map((m,f)=>(0,Er.jsx)("span",{"data-on":f<p?"":void 0,children:m+(f<c-1?" ":"")},f))})}var il=B(re(),1);var Ju=[10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,...Array(19).fill(28)],el=[1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],ph=[(e,t)=>(e+t)%2,(e,t)=>t%2,e=>e%3,(e,t)=>(e+t)%3,(e,t)=>(Math.floor(e/3)+Math.floor(t/2))%2,(e,t)=>e*t%2+e*t%3,(e,t)=>(e*t%2+e*t%3)%2,(e,t)=>((e+t)%2+e*t%3)%2];function mh(e){let t=[];for(let a of e){let i=a.codePointAt(0);i>=55296&&i<=57343&&(i=65533),i<128?t.push(i):i<2048?t.push(192|i>>6,128|i&63):i<65536?t.push(224|i>>12,128|i>>6&63,128|i&63):t.push(240|i>>18,128|i>>12&63,128|i>>6&63,128|i&63)}return t}var Tr=[],Ar=[];for(let e=0,t=1;e<255;e++)Tr[e]=t,Ar[t]=e,t=t&128?t<<1^285:t<<1;var Zu=(e,t)=>e&&t?Tr[(Ar[e]+Ar[t])%255]:0;function fh(e,t){let a=[1];for(let o=0;o<t;o++){let r=[...a,0];a.forEach((n,s)=>{r[s+1]^=Zu(n,Tr[o])}),a=r}let i=Array(t).fill(0);for(let o of e){let r=o^i.shift();i.push(0);for(let n=0;n<t;n++)i[n]^=Zu(a[n+1],r)}return i}function tl(e){let t=e>1?Math.floor(e/7)+2:0;return(16*e+128)*e+64-(t?(25*t-10)*t-55:0)-(e>6?36:0)}function hh(e,t){let a=tl(t)>>3,i=Ju[t-1],o=el[t-1],r=a-i*o,n=[],s=(f,g)=>{for(let h=g-1;h>=0;h--)n.push(f>>h&1)};s(4,4),s(e.length,t<10?8:16);for(let f of e)s(f,8);s(0,Math.min(4,r*8-n.length)),s(0,(8-n.length%8)%8);let c=[];for(let f=0;f<n.length;f+=8)c.push(parseInt(n.slice(f,f+8).join(""),2));for(let f=0;c.length<r;f++)c.push(f%2?17:236);let l=Math.floor(r/o),u=o-r%o,d=[];for(let f=0,g=0;f<o;f++){let h=l+(f<u?0:1);d.push(c.slice(g,g+h)),g+=h}let p=d.map(f=>fh(f,i)),m=[];for(let f=0;f<=l;f++)for(let g of d)f<g.length&&m.push(g[f]);for(let f=0;f<i;f++)for(let g of p)m.push(g[f]);return m}function Qu(e,t,a){let i=e<<a;for(let o=31-Math.clz32(t),r=31-Math.clz32(i||1);r>=o;r--)i>>r&1&&(i^=t<<r-o);return e<<a|i}function gh(e){let t=e.length,a=Array.from({length:t},(r,n)=>n),i=0,o=0;for(let r of[...e,...a.map(n=>e.map(s=>s[n]))]){let n=r.map(Number).join("");for(let[s]of n.matchAll(/0{5,}|1{5,}/g))i+=s.length-2;for(let s=0;s+11<=t;s++){let c=n.slice(s,s+11);(c==="10111010000"||c==="00001011101")&&(i+=40)}}for(let r=0;r<t;r++)for(let n=0;n<t;n++)o+=e[r][n]?1:0,n&&r&&e[r][n]===e[r-1][n]&&e[r][n]===e[r][n-1]&&e[r][n]===e[r-1][n-1]&&(i+=3);return i+10*Math.floor(Math.abs(o*100/(t*t)-50)/5)}function bh(e,t){let a=17+4*t,i=Array.from({length:a},()=>Array(a).fill(!1)),o=i.map(d=>[...d]),r=(d,p,m)=>{i[p][d]=!!m,o[p][d]=!0};for(let d=0;d<a;d++)r(6,d,d%2===0),r(d,6,d%2===0);for(let[d,p]of[[3,3],[a-4,3],[3,a-4]])for(let m=-4;m<=4;m++)for(let f=-4;f<=4;f++){let g=d+f,h=p+m,b=Math.max(Math.abs(f),Math.abs(m));g>=0&&h>=0&&g<a&&h<a&&r(g,h,b!==2&&b!==4)}if(t>1){let d=Math.floor(t/7)+2,p=Math.floor((t*8+d*3+5)/(d*4-4))*2,m=[6];for(let f=d-2;f>=0;f--)m.push(a-7-f*p);for(let f of m)for(let g of m)if(!(g===6&&f===6||g===6&&f===a-7||g===a-7&&f===6))for(let h=-2;h<=2;h++)for(let b=-2;b<=2;b++)r(g+b,f+h,Math.max(Math.abs(b),Math.abs(h))!==1)}let n=d=>{let p=Qu(d,1335,10)^21522,m=f=>p>>f&1;for(let f=0;f<15;f++)r(8,f<6?f:f<8?f+1:a-15+f,m(f)),r(f<8?a-1-f:f===8?7:14-f,8,m(f));r(8,a-8,!0)};if(n(0),t>6){let d=Qu(t,7973,12);for(let p=0;p<18;p++){let m=a-11+p%3,f=Math.floor(p/3);r(m,f,d>>p&1),r(f,m,d>>p&1)}}let s=0;for(let d=a-1,p=!0;d>0;d-=2,p=!p){d===6&&(d=5);for(let m=0;m<a;m++)for(let f of[d,d-1]){let g=p?a-1-m:m;o[g][f]||(i[g][f]=s<e.length*8&&(e[s>>3]>>7-(s&7)&1)===1,s++)}}let c=d=>{for(let p=0;p<a;p++)for(let m=0;m<a;m++)!o[p][m]&&ph[d](m,p)===0&&(i[p][m]=!i[p][m])},l=0,u=1/0;for(let d=0;d<8;d++){c(d),n(d);let p=gh(i);p<u&&(u=p,l=d),c(d)}return c(l),n(l),i}function al(e){let t=mh(e),a=1;for(;a<=40&&t.length>(tl(a)>>3)-Ju[a-1]*el[a-1]-(a<10?2:3);)a++;if(a>40)throw new RangeError(`QrCode: o texto tem ${t.length} bytes, e o m\xE1ximo \xE9 2331.`);let i=bh(hh(t,a),a),o="";return i.forEach((r,n)=>{for(let s=0;s<r.length;s++){let c=0;for(;r[s+c];)c++;c&&(o+=`M${s} ${n}h${c}v1h-${c}z`,s+=c)}}),{lado:i.length,d:o}}var bn=B(U(),1),Sr=4;function ol({value:e,label:t,size:a=164,className:i,...o}){let{lado:r,d:n}=(0,il.useMemo)(()=>al(e),[e]),s=r+2*Sr;return(0,bn.jsx)("div",{...o,className:["ob-qr",i].filter(Boolean).join(" "),children:(0,bn.jsx)("svg",{role:"img","aria-label":t,viewBox:`${-Sr} ${-Sr} ${s} ${s}`,width:Math.ceil(a*s/r),shapeRendering:"crispEdges",children:(0,bn.jsx)("path",{d:n})})})}var Aa=B(re(),1);var oa=B(U(),1),nl=({nome:e})=>(0,oa.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:ut[e]()}),vh=()=>()=>{},xh=()=>(0,Aa.useSyncExternalStore)(vh,()=>!1,()=>!0),Lr=e=>{let t=typeof e=="string"&&/^(\d{4})-(0[1-9]|1[0-2])$/.exec(e);return t?t[1]*12+(t[2]-1):null},rl=e=>String(Math.floor(e/12)).padStart(4,"0")+"-"+String(e%12+1).padStart(2,"0"),sl=()=>{let e=new Date;return e.getFullYear()*12+e.getMonth()};function cl({value:e,defaultValue:t,onChange:a,min:i,max:o,label:r,align:n="start",size:s="md",disabled:c,defaultOpen:l=!1,className:u,...d}){let p=ie(),m=xh(),[f,g]=(0,Aa.useState)(t),[h,b]=(0,Aa.useState)(l),x=Lr(e===void 0?f:e),C=Lr(i)??0,y=o===null?1/0:Lr(o)??(m?1/0:sl()),k=W=>Math.max(C,Math.min(y,W)),[A,v]=(0,Aa.useState)(null),N=(0,Aa.useRef)(null),M=(0,Aa.useRef)(null),S=(0,Aa.useRef)(!1),L=A??k(x??(y===1/0?m?24312:sl():y)),E=Math.floor(L/12),w=vo(E),R=W=>{v(null),S.current=W,b(W)},q=W=>{S.current=!0,v(k(W))};(0,Aa.useEffect)(()=>{S.current&&h&&N.current?.querySelector('.ob-periodo__mes[tabindex="0"]')?.focus({preventScroll:!0}),S.current=!1},[h,L]);let T=W=>{W!==x&&(e===void 0&&g(rl(W)),a?.(rl(W))),M.current?.focus({preventScroll:!0}),R(!1)},z=W=>{if(W.altKey||W.ctrlKey||W.metaKey)return;let K=Ot(p)?-1:1,H={ArrowLeft:L-K,ArrowRight:L+K,ArrowUp:L-4,ArrowDown:L+4,Home:E*12,End:E*12+11,PageUp:L-12,PageDown:L+12}[W.key];H!==void 0&&(W.preventDefault(),q(H))},I=(W,K)=>new Intl.DateTimeFormat(p,{timeZone:"UTC",...K}).format(Date.UTC(Math.floor(W/12),W%12,1)),F=W=>{let K=I(W,{month:"long",year:"numeric"});return K.charAt(0).toLocaleUpperCase(p)+K.slice(1)},O=x===null?_("aui.period.choose"):F(x);return(0,oa.jsxs)("div",{...d,className:["ob-periodo",u].filter(Boolean).join(" "),children:[(0,oa.jsx)(Pe,{ref:M,variant:"secondary",size:s,disabled:c,"aria-haspopup":"dialog","aria-expanded":h,"aria-label":r?`${r}: ${O}`:void 0,onClick:()=>R(!h),children:O}),(0,oa.jsxs)(Xn,{ref:N,open:h,onClose:()=>R(!1),align:n,offset:10,width:300,focusOnOpen:!1,"aria-label":r??_("aui.period.choose"),children:[(0,oa.jsxs)("div",{className:"ob-periodo__ano",children:[(0,oa.jsx)(bt,{size:"sm",className:"ob-periodo__volta",icon:(0,oa.jsx)(nl,{nome:"back"}),label:_("aui.period.prevYear"),disabled:E*12<=C,onClick:()=>v(k(L-12))}),(0,oa.jsx)("span",{ref:w,"aria-live":"polite",children:E}),(0,oa.jsx)(bt,{size:"sm",className:"ob-periodo__segue",icon:(0,oa.jsx)(nl,{nome:"back"}),label:_("aui.period.nextYear"),disabled:E*12+12>y,onClick:()=>v(k(L+12))})]}),(0,oa.jsx)("div",{className:"ob-periodo__meses",role:"group","aria-label":_("aui.period.months",{year:E}),onKeyDown:z,children:Array.from({length:12},(W,K)=>{let H=E*12+K;return(0,oa.jsx)("button",{type:"button",className:"ob-periodo__mes",tabIndex:H===L?0:-1,disabled:H<C||H>y,"aria-pressed":H===x,"aria-label":F(H),onClick:()=>T(H),children:I(H,{month:"short"}).replace(/\.$/,"")},K)})})]})]})}var Ta=B(re(),1);var Wt=B(U(),1),ll=B(re(),1),yh=320;function ul({items:e,value:t,defaultValue:a,onChange:i,actions:o=[],label:r,actionsLabel:n,open:s,defaultOpen:c=!1,onOpenChange:l,className:u,...d}){ie();let[p,m]=Et(t,a??e[0]?.id,i),[f,g]=Et(s,c,l),[h,b]=(0,Ta.useState)(null),[x,C]=(0,Ta.useState)(null),y=(0,Ta.useRef)(null),k=(0,Ta.useRef)(null),A=(0,Ta.useRef)(0),v=(0,Ta.useId)(),N=n??_("aui.dock.create");(0,Ta.useEffect)(()=>()=>clearTimeout(A.current),[]),(0,Ta.useEffect)(()=>{f||(b(null),C(null))},[f]);let M=()=>{clearTimeout(A.current),g(!1)};pn(f,y,E=>{M(),E&&k.current?.focus()});let S=E=>{x===null&&(b(E.id),C(E.id),A.current=setTimeout(()=>{g(!1),k.current?.focus({preventScroll:!0}),E.onSelect?.()},pe()?0:yh))},L=E=>{x===null&&b(E.id)};return(0,Wt.jsxs)("div",{...d,ref:y,className:we("ob-doca",u),"data-abre":f||void 0,children:[(0,Wt.jsxs)("div",{className:"ob-doca__barra",children:[o.length>0&&(0,Wt.jsx)(Eo,{aberto:f,id:v,children:(0,Wt.jsxs)("div",{className:"ob-doca__itens",role:"group","aria-label":N,onPointerLeave:()=>{x===null&&b(null)},children:[(0,Wt.jsx)(fi,{funda:x!==null}),o.map((E,w)=>(0,Wt.jsxs)("button",{type:"button","data-uso":h===E.id||void 0,"data-toca":x===E.id||void 0,style:{"--i":w},onPointerEnter:()=>L(E),onPointerDown:()=>L(E),onFocus:R=>{R.currentTarget.matches(":focus-visible")&&L(E)},onClick:()=>S(E),children:[(0,Wt.jsx)("span",{className:"ob-doca__icone",children:(0,Wt.jsx)(ue,{nome:E.icon,size:20})}),(0,Wt.jsxs)("span",{children:[(0,Wt.jsx)("b",{children:E.label}),E.description&&(0,Wt.jsx)("small",{children:E.description})]})]},E.id))]})}),(0,Wt.jsx)("nav",{className:"ob-tabbar","aria-label":r,children:e.map(({id:E,icon:w,label:R,badge:q,...T})=>(0,ll.createElement)(on,{...T,key:E,icon:w,label:R,badge:q,current:E===p,onClick:z=>{T.onClick?.(z),m(E),f&&M()}}))})]}),o.length>0&&(0,Wt.jsx)("button",{ref:k,type:"button",className:"ob-doca__mais","aria-label":f?_("aui.close"):N,"aria-expanded":f,"aria-controls":v,onClick:()=>f?M():g(!0),children:(0,Wt.jsx)(ue,{nome:"plus",size:24})})]})}var ft=B(re(),1);var We=B(U(),1),_h=12,wh=44,kh=450,dl=({item:e})=>(0,We.jsxs)(We.Fragment,{children:[e.icon&&(0,We.jsx)("span",{className:"ob-linhao__marca",children:(0,We.jsx)(ue,{nome:e.icon,size:20})}),(0,We.jsxs)("span",{className:"ob-linhao__texto",children:[(0,We.jsx)("b",{children:e.title}),e.detail&&(0,We.jsx)("small",{children:e.detail})]})]}),pl=({item:e,onClick:t})=>(0,We.jsx)("button",{type:"button",className:"ob-sr",tabIndex:-1,onClick:t,children:_("aui.row.actions",{name:e.title})});function Nh({item:e,actions:t,aberta:a,outra:i,onAbre:o,onFaz:r,onToca:n}){let s=(0,ft.useRef)(null),c=(0,ft.useRef)(null),l=(0,ft.useRef)(!1),u=(0,ft.useRef)(!1),[d,p]=(0,ft.useState)(null),m=t.length*(wh+_h),f=a?-m:0,g=dn({inicio:()=>{l.current=!1},anda:x=>{l.current=!0;let C=f+x;p(C>0?C/5:C<-m?-m+(C+m)/5:C)},fim:x=>{x&&o(d<(a?-m*.7:-m*.35)),p(null)}});(0,ft.useEffect)(()=>{a&&u.current&&s.current.querySelector(".ob-desliza__fundo button")?.focus({preventScroll:!0}),u.current=!1},[a]);let h=()=>{u.current=!0,o(!0)},b=()=>{o(!1),c.current.focus({preventScroll:!0})};return(0,We.jsxs)("li",{ref:s,className:"ob-desliza","data-id":e.id,"data-abre":a||void 0,"data-solta":d===null||void 0,onKeyDown:x=>{x.key==="ArrowLeft"&&!a?h():a&&(x.key==="ArrowRight"||x.key==="Escape")&&b()},children:[(0,We.jsx)("button",{ref:c,type:"button",className:"ob-linhao",style:{transform:`translateX(${d??f}px)`},...g,onClick:()=>{if(l.current)return void(l.current=!1);a||i?o(!1):n?n():o(!0)},children:(0,We.jsx)(dl,{item:e})}),(0,We.jsx)(pl,{item:e,onClick:h}),(0,We.jsx)("div",{className:"ob-desliza__fundo",children:t.map(x=>(0,We.jsx)(mn,{rotulo:`${x.label}: ${e.title}`,title:x.label,tom:x.danger?"ruim":void 0,onClick:()=>{o(!1),r(x)},children:(0,We.jsx)(ue,{nome:x.icon,size:20})},x.id))})]})}function Mh({actions:e,nome:t,onFaz:a,onFecha:i}){let o=(0,ft.useRef)(null);return(0,ft.useLayoutEffect)(()=>{let n=o.current,s=n.parentElement,c=s.getBoundingClientRect(),l=n.offsetHeight+8,u=s.parentElement.getBoundingClientRect().bottom-c.bottom;c.top>l&&(c.bottom+l>innerHeight||u<l&&c.top-s.parentElement.getBoundingClientRect().top>=l)&&(n.dataset.side="top"),n.querySelector("button").focus({preventScroll:!0})},[]),(0,We.jsx)("div",{ref:o,className:"ob-menu ob-segura",role:"menu","aria-label":t,onKeyDown:n=>{let s=[...o.current.querySelectorAll("button")],c=s.indexOf(document.activeElement),l={ArrowDown:c+1,ArrowUp:c-1,Home:0,End:s.length-1}[n.key];l!==void 0?(n.preventDefault(),s[(l+s.length)%s.length].focus()):n.key==="Tab"&&i()},children:e.map(n=>(0,We.jsxs)("button",{type:"button",role:"menuitem",tabIndex:-1,"data-tom":n.danger?"ruim":void 0,onPointerEnter:s=>{s.pointerType==="mouse"&&s.currentTarget.focus({preventScroll:!0})},onClick:()=>a(n),children:[(0,We.jsx)("span",{children:n.label}),(0,We.jsx)(ue,{nome:n.icon,size:18})]},n.id))})}function Ch({item:e,actions:t,aberta:a,outra:i,onAbre:o,onFaz:r,onToca:n}){let s=(0,ft.useRef)(null),c=(0,ft.useRef)(0),l=(0,ft.useRef)(!1),u=(0,ft.useRef)([0,0]),d=()=>clearTimeout(c.current);(0,ft.useEffect)(()=>d,[]);let p=()=>{d(),o(!0)},m=()=>s.current?.focus({preventScroll:!0});return(0,We.jsxs)("li",{"data-id":e.id,"data-eu":a||void 0,onKeyDown:f=>{a&&f.key==="Escape"&&(f.stopPropagation(),o(!1),m())},children:[(0,We.jsx)("button",{ref:s,type:"button",className:"ob-linhao","aria-haspopup":"menu","aria-expanded":a,onPointerDown:f=>{f.button||(l.current=!1,u.current=[f.clientX,f.clientY],c.current=setTimeout(()=>{l.current=!0,p()},kh))},onPointerMove:f=>{Math.hypot(f.clientX-u.current[0],f.clientY-u.current[1])>8&&d()},onPointerUp:d,onPointerLeave:d,onPointerCancel:d,onContextMenu:f=>{f.preventDefault(),l.current=f.pointerType==="touch",p()},onKeyDown:f=>{f.key==="ArrowLeft"&&p()},onClick:()=>{if(l.current)return void(l.current=!1);a||i?o(!1):n?n():p()},children:(0,We.jsx)(dl,{item:e})}),(0,We.jsx)(pl,{item:e,onClick:p}),a&&(0,We.jsx)(Mh,{actions:t,nome:_("aui.row.actions",{name:e.title}),onFecha:()=>o(!1),onFaz:f=>{o(!1),f.doneLabel||m(),r(f)}})]})}function ml({items:e,actions:t,variant:a="swipe",onOpen:i,label:o,className:r,...n}){ie();let[s,c]=(0,ft.useState)(null),l=(0,ft.useRef)(null),u=(0,ft.useRef)(null),d=a==="hold",p=fn({aoVoltar:g=>{u.current=g}});pn(s!==null,l,()=>c(null)),(0,ft.useEffect)(()=>{u.current!==null&&(document.activeElement===document.body&&[...l.current.children].find(g=>g.dataset.id===String(u.current))?.querySelector("button")?.focus({preventScroll:!0}),u.current=null)});let m=g=>h=>{if(!h.doneLabel)return void h.onSelect?.(g);p.apaga(g.id,typeof h.doneLabel=="function"?h.doneLabel(g):h.doneLabel,()=>h.onSelect?.(g))},f=d?Ch:Nh;return(0,We.jsx)("ul",{...n,ref:l,role:"list","aria-label":o,className:we("ob-linhas",r),"data-foco":d&&s!==null||void 0,children:e.map(g=>p.linha(g.id)??(0,We.jsx)(f,{item:g,actions:t,aberta:s===g.id,outra:s!==null&&s!==g.id,onAbre:h=>c(h?g.id:null),onFaz:m(g),onToca:i&&(()=>i(g))},g.id))})}var na=B(U(),1);function fl({days:e,label:t,emptyText:a,format:i,titleAs:o="h3",className:r,...n}){ie();let s=e.every(c=>!c.items.length);return(0,na.jsx)("div",{...n,role:t?"group":void 0,"aria-label":t,className:we("ob-tempo",r),children:s?(0,na.jsx)("p",{children:a??_("aui.nothingHere")}):e.filter(c=>c.items.length).map(c=>(0,na.jsxs)("section",{children:[(0,na.jsx)(o,{children:c.label}),(0,na.jsx)("ul",{role:"list",children:c.items.map((l,u)=>{let d=Za(l.time);return(0,na.jsxs)("li",{"data-tom":l.tone,children:[(0,na.jsx)("time",{className:"ob-num",dateTime:d===null?void 0:l.time.padStart(5,"0"),children:oi(l.time,i,!0)}),(0,na.jsx)("i",{"aria-hidden":"true"}),(0,na.jsxs)("span",{children:[(0,na.jsx)("b",{children:l.title}),l.detail&&(0,na.jsx)("small",{children:l.detail})]}),l.value!=null&&(0,na.jsx)("strong",{className:"ob-num",children:l.value})]},l.id??u)})})]},c.id??c.label))})}var bi=B(re(),1);var De=B(U(),1),Eh=(0,De.jsxs)("span",{className:"ob-chamada__ondas","aria-hidden":"true",children:[(0,De.jsx)("i",{}),(0,De.jsx)("i",{}),(0,De.jsx)("i",{})]}),Ah=e=>[e>=3600&&Math.floor(e/3600),Math.floor(e%3600/60),e%60].filter(t=>t!==!1).map((t,a,i)=>a||i.length===2?String(t).padStart(2,"0"):t).join(":"),Th=e=>e==null?null:Number(e),To=({rotulo:e,nome:t=e,icone:a,grande:i,tom:o,...r})=>(0,De.jsxs)("div",{className:"ob-chamada__acao",children:[(0,De.jsx)(mn,{rotulo:t,tom:o,"data-grande":i||void 0,...r,children:(0,De.jsx)(ue,{nome:a,size:i?28:24})}),(0,De.jsx)("span",{"aria-hidden":"true",children:e})]});function hl({state:e,name:t,detail:a,icon:i="person",picture:o,startedAt:r,onAnswer:n,onDecline:s,onHangUp:c,muted:l=!1,onMutedChange:u,speaker:d=!1,onSpeakerChange:p,footer:m,titleAs:f="h2",className:g,...h}){ie();let[b,x]=(0,bi.useState)(0),[C,y]=(0,bi.useState)(null),k=(0,bi.useRef)(0),A=e==="talking",v=e==="ringing",N=A||v,M=Th(r);(0,bi.useEffect)(()=>{if(v&&x(0),!A)return;let L=M??Date.now(),E=()=>x(Math.max(0,Math.floor((Date.now()-L)/1e3)));E();let w=setInterval(E,500);return()=>clearInterval(w)},[A,v,M]),(0,bi.useEffect)(()=>(y(null),()=>clearTimeout(k.current)),[e]);let S=(L,E)=>({"data-toca":C===L||void 0,onClick:async()=>{if(C!==L){y(L);try{await E?.()}finally{k.current=setTimeout(()=>y(null),600)}}}});return(0,De.jsxs)("section",{...h,"aria-label":h["aria-label"]??t,className:we("ob-chamada",g),"data-fase":e,"data-tocou":C||void 0,children:[(0,De.jsxs)("div",{className:"ob-chamada__quem",children:[a&&(0,De.jsx)("small",{children:a}),(0,De.jsx)(f,{children:t}),(0,De.jsxs)("p",{children:[(0,De.jsx)("span",{role:"status",children:_("aui.call."+e)}),(A||e==="ended"&&b>0)&&(0,De.jsxs)("span",{className:"ob-num",role:"timer",children:[" \xB7 ",Ah(b)]})]})]}),(0,De.jsx)("div",{className:"ob-chamada__meio",children:(0,De.jsxs)("span",{className:"ob-chamada__foto",children:[N&&Eh,N?o??(0,De.jsx)(ue,{nome:i,size:40}):(0,De.jsx)(ue,{nome:"phone-off",size:40})]},N?"viva":"fim")}),(0,De.jsx)("div",{className:"ob-chamada__pe",children:v?(0,De.jsxs)(De.Fragment,{children:[(0,De.jsx)(To,{rotulo:_("aui.call.decline"),icone:"phone-off",grande:!0,tom:"ruim",...S("nao",s)}),(0,De.jsx)(To,{rotulo:_("aui.call.answer"),icone:"phone",grande:!0,tom:"bom",...S("sim",n)})]}):A?(0,De.jsxs)(De.Fragment,{children:[u&&(0,De.jsx)(To,{rotulo:_(l?"aui.call.muted":"aui.call.mic"),nome:_("aui.call.mute"),icone:"mic","aria-pressed":l,"data-riscado":l||void 0,onClick:()=>u(!l)}),(0,De.jsx)(To,{rotulo:_("aui.call.hangUp"),icone:"phone-off",grande:!0,tom:"ruim",...S("fim",c)}),p&&(0,De.jsx)(To,{rotulo:_("aui.call.speaker"),icone:d?"volume":"volume-off","aria-pressed":d,onClick:()=>p(!d)})]}):m},N?e:"fim")]})}var ra=B(re(),1);var zt=B(U(),1),Sh=e=>Math.floor(e/60)+":"+String(e%60).padStart(2,"0");function gl({title:e,text:t,actions:a,seconds:i,left:o=i,urgentAt:r=20,onExpire:n,expiredTitle:s,expiredText:c,errorText:l,titleAs:u="h2",className:d,...p}){ie();let[m,f]=(0,ra.useState)(Math.ceil(o)),[g,h]=(0,ra.useState)(null),[b,x]=(0,ra.useState)(null),[C,y]=(0,ra.useState)(null),k=!g&&!b&&m<=0,A=(0,ra.useRef)(n),v=(0,ra.useRef)(null),N=(0,ra.useRef)(!1);(0,ra.useEffect)(()=>{A.current=n}),(0,ra.useEffect)(()=>{k&&A.current?.()},[k]),(0,ra.useEffect)(()=>{if(f(Math.max(0,Math.ceil(o))),g)return;let w=Date.now()+o*1e3,R=()=>{let T=Math.max(0,Math.ceil((w-Date.now())/1e3));f(T),T||clearInterval(q)},q=setInterval(R,250);return()=>clearInterval(q)},[o,!!g]),(0,ra.useEffect)(()=>{(g||k)&&N.current&&v.current.focus({preventScroll:!0})},[g,k]);let M=async w=>{if(!b){x(w.id),y(null);try{await w.onSelect?.(),N.current=v.current?.contains(document.activeElement),h(w)}catch(R){y((typeof l=="function"?l(R):l)??_("aui.ask.failed"))}finally{x(null)}}},S=g||k,L=!S&&m<=r,E=g?{titulo:g.doneTitle??g.label,texto:g.doneText}:k?{titulo:s??_("aui.timed.expired"),texto:c}:{titulo:e,texto:t};return(0,zt.jsxs)("section",{...p,ref:v,tabIndex:-1,"aria-label":p["aria-label"]??(typeof e=="string"?e:void 0),className:we("ob-prazo",d),"data-pressa":L||void 0,children:[(0,zt.jsxs)("div",{className:"ob-prazo__alto","data-fim":S?"":void 0,children:[S?(0,zt.jsx)("span",{className:"ob-prazo__icone",children:(0,zt.jsx)(ue,{nome:g?"check":"history",size:28})}):(0,zt.jsxs)("span",{className:"ob-prazo__anel",role:"timer","aria-label":_("aui.timed.left",{count:m}),children:[(0,zt.jsxs)("svg",{viewBox:"0 0 100 100","aria-hidden":"true",children:[(0,zt.jsx)("circle",{cx:"50",cy:"50",r:"43"}),(0,zt.jsx)("circle",{cx:"50",cy:"50",r:"43",pathLength:"1",strokeDasharray:`${Math.min(1,m/i).toFixed(4)} 2`})]}),(0,zt.jsx)("b",{className:"ob-num",children:Sh(m)})]}),(0,zt.jsx)(u,{children:E.titulo}),E.texto&&(0,zt.jsx)("p",{children:E.texto})]},S?"fim":"pede"),(0,zt.jsx)("span",{className:"ob-sr",role:"status",children:C??(S?[E.titulo,E.texto].filter(w=>typeof w=="string").join(". "):L?_("aui.timed.left",{count:r}):"")}),!S&&(0,zt.jsx)(Ca,{erro:C,children:(0,zt.jsx)("div",{className:"ob-prazo__acoes",children:a.map(w=>(0,zt.jsx)(Pe,{size:"lg",variant:w.main?"primary":w.danger?"destructive":"secondary",loading:b===w.id,disabled:!!b&&b!==w.id,icon:w.icon&&(0,zt.jsx)(ue,{nome:w.icon}),onClick:()=>M(w),children:w.label},w.id))})})]})}var fa=B(re(),1);var Ae=B(U(),1),nt=1440,Li=30,Lh=180,ha=e=>Si(e,nt),xl=e=>ha(e+nt/2)-nt/2,ao=e=>String(Math.floor(ha(e)/60)).padStart(2,"0")+":"+String(ha(e)%60).padStart(2,"0");function Rh(e){let t=Za(e?.start)??1320,a=Za(e?.end)??420;return{a:t,n:ha(a-t)||nt}}function bl(e,t){for(let a of[0,720,1080,360])if(ha(e-a)+t<=nt)return a;return Math.floor(e/60)*60}function yl(e){let t=new Intl.DateTimeFormat(Ke(),{hour:"numeric",timeZone:"UTC"}).formatToParts(new Date(Date.UTC(2e3,0,1,0,ha(e)))),a=Number(t.find(o=>o.type==="hour")?.value),i=t.find(o=>o.type==="dayPeriod")?.value;return i?a+i[0].toLowerCase():_("aui.range.hour",{hour:a})}var _l=(e,t)=>e<0||e>t?null:.38+.62*Math.max(0,1-Math.min(e,t-e)/Lh);function xn(e,t){let[a,i]=(0,fa.useState)(e),o=(0,fa.useRef)(e);return(0,fa.useEffect)(()=>{let r=t?o.current+xl(e-o.current):e;if(pe()||document.hidden){o.current=r,i(r);return}let n=0,s=0,c=l=>{let u=r-o.current,d=s?Math.min(50,l-s):16;s=l,o.current=Math.abs(u)<.3?r:o.current+u*(1-Math.exp(-d/55)),i(o.current),o.current!==r&&(n=requestAnimationFrame(c))};return o.current!==r&&(n=requestAnimationFrame(c)),()=>cancelAnimationFrame(n)},[e,t]),a}function wl({a:e,n:t,regua:a,step:i,min:o,max:r,muda:n,disabled:s}){let[c,l]=(0,fa.useState)(null),u=(0,fa.useRef)(null),d={a:(0,fa.useRef)(null),b:(0,fa.useRef)(null)},p=(b,x,C)=>{let y=x.a,k=x.n;C=Math.round(C/i)*i,b==="a"?(C=at(C,k-r,k-o),a&&(C=Math.max(C,-y)),y+=C,k-=C):b==="b"?(C=at(C,o-k,r-k),a&&(C=Math.min(C,nt-y-k)),k+=C):(a&&(C=at(C,-y,nt-y-k)),y+=C),n(y,k)},m=b=>x=>{let C={ArrowRight:i,ArrowUp:i,ArrowLeft:-i,ArrowDown:-i,PageUp:Math.max(60,i),PageDown:-Math.max(60,i),Home:a&&-nt,End:a&&nt}[x.key];C&&!s&&(x.preventDefault(),p(b,{a:e,n:t},C))},f=()=>{u.current=null,l(null)};return{pega:c,gesto:(b,x,C,y=()=>!0)=>s?{}:{onPointerDown:k=>{if(k.button||!y(k))return;let A=b(k),v=x(e,A),N=x(e+t,A),M=Math.abs(v)<=Math.abs(N)?"a":"b",S=M==="a"?v:N,L=Math.abs(S)<=C(k),E=a?A>e&&A<e+t:ha(A-e)<t,w=L||!E?M:"ab";k.preventDefault(),k.currentTarget.setPointerCapture(k.pointerId),d[w==="b"?"b":"a"].current.focus({preventScroll:!0}),u.current={q:w,base:{a:e,n:t},x:A,soma:L||w==="ab"?0:S},l(w),u.current.soma&&p(w,u.current.base,u.current.soma)},onPointerMove:k=>{let A=u.current;if(!A||!y(k,!0))return;let v=b(k);A.soma+=x(A.x,v),A.x=v,p(A.q,A.base,A.soma)},onPointerUp:f,onPointerCancel:f,onLostPointerCapture:f},bola:(b,x,C)=>({role:"slider",tabIndex:s?-1:0,ref:d[b],"aria-label":x,"aria-disabled":s||void 0,"aria-valuemin":0,"aria-valuemax":nt-i,"aria-valuenow":ha(C),"data-pega":c===b||c==="ab"||void 0,onKeyDown:m(b)})}}function zh({a:e,n:t,pontas:a,hora:i,texto:o,...r}){let[n,s]=(0,fa.useState)(()=>bl(e,t)),c=ha(e-n)+t<=nt?n:bl(e,t);c!==n&&s(c);let l=ha(e-c),u=(0,fa.useRef)(null),d=wl({...r,a:l,n:t,regua:!0,muda:(x,C)=>r.muda(c+x,C)}),p=xn(l),m=xn(l+t),f=x=>x/nt*100+"%",g={a:e,b:e+t},h=()=>u.current.getBoundingClientRect(),b=d.gesto(x=>(x.clientX-h().left)/h().width*nt,(x,C)=>C-x,()=>22/h().width*nt);return(0,Ae.jsxs)(Ae.Fragment,{children:[(0,Ae.jsxs)("div",{className:"ob-faixa__horas","aria-hidden":"true",children:[a.map(([x,C])=>(0,Ae.jsxs)("span",{"data-pega":d.pega===x||void 0,children:[(0,Ae.jsx)("small",{children:C}),(0,Ae.jsx)(ri,{v:g[x],volta:nt,chave:o(g[x]),children:i(g[x])})]},x)),(0,Ae.jsx)("em",{className:"ob-num",children:ln(t)})]}),(0,Ae.jsxs)("div",{className:"ob-faixa__toque","data-pega":d.pega||void 0,...b,children:[(0,Ae.jsx)("span",{className:"ob-faixa__sulco"}),(0,Ae.jsxs)("div",{className:"ob-faixa__dia",ref:u,children:[(0,Ae.jsx)("i",{className:"ob-faixa__traco",style:{left:f(p),width:f(m-p)}}),a.map(([x,C,y])=>(0,Ae.jsx)("span",{className:"ob-bola",style:{left:f(x==="a"?p:m)},...d.bola(x,C,g[x]),"aria-valuetext":o(g[x]),children:(0,Ae.jsx)("b",{children:(0,Ae.jsx)(ue,{nome:y,size:16})})},x)),(0,Ae.jsx)("span",{className:"ob-faixa__riscos","aria-hidden":"true",children:Array.from({length:nt/Li+1},(x,C)=>{let y=_l(C*Li-l,t);return(0,Ae.jsx)("i",{"data-ponta":C*Li===l||C*Li===l+t||void 0,"data-aceso":y!==null||void 0,style:{left:f(C*Li),opacity:y??void 0}},C)})}),(0,Ae.jsx)("span",{className:"ob-faixa__nomes ob-num","aria-hidden":"true",children:[0,360,720,1080,1440].map(x=>(0,Ae.jsx)("span",{"data-aceso":x>=l&&x<=l+t||void 0,style:{left:f(x)},children:yl(c+x)},x))})]})]})]})}var Rr=93.8,vl=2*Math.PI*Rr,Ri=e=>Math.round(e*100)/100,vn=(e,t)=>{let a=e/nt*2*Math.PI;return[Ri(140+t*Math.sin(a)),Ri(140-t*Math.cos(a))]};function Ph({a:e,n:t,pontas:a,hora:i,texto:o,...r}){let n=(0,fa.useRef)(null),s=wl({...r,a:e,n:t}),c=xn(e,!0),l=xn(t),u={a:e,b:e+t},d=m=>{let f=n.current.getBoundingClientRect(),g=m.clientX-f.left-f.width/2,h=m.clientY-f.top-f.height/2;return[Math.atan2(g,-h)/(2*Math.PI)*nt,Math.hypot(g,h)/(f.width/2)]},p=s.gesto(m=>d(m)[0],(m,f)=>xl(f-m),()=>50,(m,f)=>{let g=d(m)[1];return f?g>.12:g>.55&&g<1.05});return(0,Ae.jsxs)("div",{className:"ob-relogio","data-pega":s.pega||void 0,ref:n,...p,children:[(0,Ae.jsx)("span",{className:"ob-relogio__prato"}),(0,Ae.jsx)("span",{className:"ob-relogio__sulco"}),(0,Ae.jsxs)("svg",{viewBox:"0 0 280 280","aria-hidden":"true",children:[Array.from({length:nt/Li},(m,f)=>{let g=f*Li,h=_l(ha(g-e),t),b=g===ha(e)||g===ha(e+t);if(g%360===0){let[A,v]=vn(g,131);return(0,Ae.jsx)("text",{x:A,y:v+4,"data-aceso":h!==null||void 0,children:yl(g)},f)}let[x,C]=vn(g,b?125:128),[y,k]=vn(g,b?139:136.5);return(0,Ae.jsx)("line",{x1:x,y1:C,x2:y,y2:k,"data-ponta":b||void 0,"data-aceso":h!==null||void 0,style:{opacity:h??void 0}},f)}),(0,Ae.jsx)("circle",{cx:"140",cy:"140",r:Rr,strokeDasharray:`${Ri(vl*l/nt)} ${Ri(vl)}`,transform:`rotate(${Ri(c/nt*360-90)} 140 140)`})]}),(0,Ae.jsxs)("span",{className:"ob-relogio__meio","aria-hidden":"true",children:[a.map(([m,,f])=>(0,Ae.jsxs)("span",{className:"ob-relogio__hora","data-pega":s.pega===m||void 0,children:[(0,Ae.jsx)(ue,{nome:f,size:16}),(0,Ae.jsx)(ri,{v:u[m],volta:nt,chave:o(u[m]),children:i(u[m])})]},m)),(0,Ae.jsx)("small",{className:"ob-num",children:ln(t)})]}),a.map(([m,f,g])=>{let[h,b]=vn(m==="a"?c:c+l,Rr);return(0,Ae.jsx)("span",{className:"ob-bola",style:{left:Ri(h/280*100)+"%",top:Ri(b/280*100)+"%"},...s.bola(m,f,u[m]),"aria-valuetext":o(u[m]),children:(0,Ae.jsx)("b",{children:(0,Ae.jsx)(ue,{nome:g,size:16})})},m)})]})}function kl({value:e,defaultValue:t={start:"22:00",end:"07:00"},onChange:a,variant:i="ruler",label:o,startLabel:r,endLabel:n,startIcon:s="moon",endIcon:c="sun",step:l=30,min:u=60,disabled:d=!1,format:p,className:m,...f}){ie();let[g,h]=Et(e,t,a),{a:b,n:x}=Rh(g),C=i==="clock"?Ph:zh,y=(k,A)=>{let v={start:ao(k),end:ao(k+A)};(v.start!==ao(b)||v.end!==ao(b+x))&&h(v)};return(0,Ae.jsx)("div",{...f,role:"group","aria-label":o,"aria-disabled":d||void 0,className:we("ob-horario",m),children:(0,Ae.jsx)(C,{a:b,n:x,step:l,min:Math.min(nt-l,Math.max(l,u)),max:nt-l,muda:y,disabled:d,texto:k=>oi(ao(k),p),hora:k=>oi(ao(k),p,!0),pontas:[["a",r??_("aui.range.start"),s],["b",n??_("aui.range.end"),c]]})})}var Oa=B(re(),1);var Sa=B(U(),1),Ih=(e,t,a)=>{let i=[...e],[o]=i.splice(t,1);return i.splice(a,0,o),i};function Dh(e,t,a){let i=([r,n])=>r+n/2,o=i(e[t])+a;return e.filter((r,n)=>n!==t&&(n<t?i(r)<=o:i(r)<o)).length}function Nl({items:e,onChange:t,label:a,disabled:i=!1,className:o,...r}){ie();let[n,s]=(0,Oa.useState)(null),[c,l]=(0,Oa.useState)(0),[u,d]=(0,Oa.useState)(""),p=(0,Oa.useRef)(null),m=(0,Oa.useRef)(null),f=(0,Oa.useRef)(null),g=(0,Oa.useRef)(null),h=()=>[...p.current.children],b=n===null?-1:e.findIndex(N=>N.id===n),x=b<0?-1:Dh(m.current.caixas,b,c),C=()=>{let N=p.current.getBoundingClientRect().top;f.current=new Map(h().map(M=>[M.dataset.id,M.getBoundingClientRect().top-N]))};(0,Oa.useLayoutEffect)(()=>{let N=f.current;if(f.current=null,!N)return;let M=p.current.getBoundingClientRect().top;if(g.current!==null&&(h().find(S=>S.dataset.id===g.current)?.querySelector("button").focus({preventScroll:!0}),g.current=null),!pe())for(let S of h()){let L=N.get(S.dataset.id)-(S.getBoundingClientRect().top-M);Math.abs(L)>.5&&S.animate?.([{translate:`0 ${L}px`},{translate:"0 0"}],{duration:320,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}});let y=(N,M)=>{let S=e.findIndex(L=>L.id===N);M<0||M>=e.length||S<0||(C(),g.current=String(N),M!==S&&(t?.(Ih(e,S,M).map(L=>L.id)),d(_("aui.order.at",{name:e[S].label,place:M+1,total:e.length}))))},k=N=>()=>{n!==null&&(N&&b>=0?y(n,x):C(),s(null),l(0))},A=(N,M)=>i?{disabled:!0}:{onPointerDown:S=>{S.button||(S.preventDefault(),S.currentTarget.focus({preventScroll:!0}),S.currentTarget.setPointerCapture(S.pointerId),m.current={y:S.clientY,caixas:h().map(L=>[L.offsetTop,L.offsetHeight])},s(N.id),l(0))},onPointerMove:S=>{if(n===N.id){let L=m.current.caixas,[E,w]=L[b],[R,q]=L[L.length-1];l(at(S.clientY-m.current.y,-E-14,R+q-E-w+14))}},onPointerUp:k(!0),onPointerCancel:k(!1),onKeyDown:S=>{if(S.key==="Escape")return k(!1)();let L={ArrowUp:M-1,ArrowDown:M+1,Home:0,End:e.length-1}[S.key];L!==void 0&&(S.preventDefault(),n===null&&y(N.id,L))}},v=b<0?0:m.current.caixas[b][1]+(m.current.caixas.length>1?m.current.caixas[1][0]-m.current.caixas[0][0]-m.current.caixas[0][1]:0);return(0,Sa.jsxs)("div",{...r,className:we("ob-ordena",o),children:[(0,Sa.jsx)("ol",{ref:p,role:"list","aria-label":a,"data-arrasta":n!==null||void 0,children:e.map((N,M)=>{let S=n===N.id,L=b<0||S?0:M>b&&M<=x?-1:M<b&&M>=x?1:0,E=S?x:M+L;return(0,Sa.jsxs)("li",{"data-id":N.id,"data-pega":S||void 0,style:b<0?void 0:{transform:`translateY(${S?c:L*v}px)`},children:[(0,Sa.jsx)("b",{className:"ob-ordena__lugar ob-num","data-um":E===0||void 0,children:_("aui.order.place",{n:E+1})}),(0,Sa.jsxs)("span",{className:"ob-ordena__texto",children:[(0,Sa.jsx)("b",{children:N.label}),N.detail&&(0,Sa.jsx)("small",{children:N.detail})]}),(0,Sa.jsx)("button",{type:"button",className:"ob-ordena__alca","aria-label":_("aui.order.move",{name:N.label,place:M+1}),...A(N,M),children:(0,Sa.jsx)(ue,{nome:"grip",size:20})})]},N.id)})}),(0,Sa.jsx)("span",{className:"ob-sr",role:"status",children:u})]})}var lt=B(re(),1);var fe=B(re(),1);var Q=B(U(),1),ql=B(re(),1),yn=(...e)=>e.filter(Boolean).join(" "),io=({nome:e,size:t=16,grosso:a=1.9})=>(0,Q.jsx)("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:a,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:ut[e]()}),Bh=["byte","kilobyte","megabyte","gigabyte","terabyte"],zl=e=>Math.min(4,Math.floor(Math.log10(Math.max(1,e))/3+1e-9)),Pl=(e,t)=>t>1&&e/1e3**t<100?1:0,Br=e=>{let t=zl(e);return ge(e/1e3**t,{style:"unit",unit:Bh[t],unitDisplay:t?"short":"long",maximumFractionDigits:Pl(e,t)})},Fh=(e,t)=>{let a=zl(t),i=Pl(t,a);return ge(e/1e3**a,{minimumFractionDigits:i,maximumFractionDigits:i})},Hh=(e,t)=>{try{return new Intl.NumberFormat(Ke(),{style:"unit",unit:t,unitDisplay:"narrow"}).formatToParts(e).filter(a=>a.type!=="literal").map(a=>a.value).join("\xA0")}catch{return`${e}`}},Oh=e=>{let t=e>=60,a=t?Math.round(e/60):e;return _("aui.file.left",{count:a,time:Hh(a,t?"minute":"second")})},qh=e=>{let t=e.lastIndexOf(".");return t>0&&e.length-t<=6?[e.slice(0,t),e.slice(t)]:[e,""]},Il=e=>(e??"").split(",").map(t=>t.trim().toLowerCase()).filter(Boolean);function $h({name:e,type:t=""},a){let i=Il(a),o=e.toLowerCase(),r=t.toLowerCase();return!i.length||i.some(n=>n==="*/*"?!0:n.startsWith(".")?o.endsWith(n):n.endsWith("/*")?r?r.startsWith(n.slice(0,-1)):_n(e)+"/*"===n:r===n)}var Ml={"image/*":"aui.file.images","video/*":"aui.file.videos","audio/*":"aui.file.audio"};function Dl(e){let t=[...new Set(Il(e).filter(a=>a!=="*/*").map(a=>Ml[a]?_(Ml[a]):a.replace(/^\.|^.*\//,"").toUpperCase()))];try{return new Intl.ListFormat(Ke(),{type:"disjunction"}).format(t)}catch{return t.join(", ")}}function Wh(e,t,a){if(e.length>1)return _("aui.file.rejected",{count:e.length});let[{file:i,reason:o}]=e;return o==="type"?_("aui.file.badType",{name:i.name,types:Dl(t)}):o==="size"?_("aui.file.tooBig",{name:i.name,size:Br(a)}):_("aui.file.onlyOne")}var So=(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)("path",{d:"M13.500 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.500z"}),(0,Q.jsx)("path",{d:"M13.500 3v3.500a2 2 0 0 0 2 2H19"})]}),Vh={image:(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)("rect",{x:"3",y:"4.500",width:"18",height:"15",rx:"2.500"}),(0,Q.jsx)("circle",{cx:"8.300",cy:"9.500",r:"1.500"}),(0,Q.jsx)("path",{d:"m3.500 17.500 4.700-4.200 3.200 2.800 4.300-4.600 5 5"})]}),video:(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)("rect",{x:"3",y:"4.500",width:"18",height:"15",rx:"2.500"}),(0,Q.jsx)("path",{d:"M10 9v6l5-3z"})]}),audio:(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)("circle",{cx:"6.500",cy:"17.500",r:"2.500"}),(0,Q.jsx)("circle",{cx:"17",cy:"15.500",r:"2.500"}),(0,Q.jsx)("path",{d:"M9 17.500V6l10.500-2.200v11.700"})]}),pdf:(0,Q.jsxs)(Q.Fragment,{children:[So,(0,Q.jsx)("path",{d:"M8.300 17.800c2.500-1 4-3.900 4-5.800 0-1.300-1.500-1.300-1.500 0 0 2.100 2.200 4.200 4.900 4.200"})]}),text:(0,Q.jsxs)(Q.Fragment,{children:[So,(0,Q.jsx)("path",{d:"M9 12.500h6M9 16.500h4"})]}),sheet:(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2.500"}),(0,Q.jsx)("path",{d:"M3 9.300h18M3 14.700h18M9.500 9.300V20"})]}),slides:(0,Q.jsx)(Q.Fragment,{children:(0,Q.jsx)("path",{d:"M3 4h18M4.500 4v10a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V4M12 16v4.500M8.500 20.500h7M9 12v-1.500M12 12V8M15 12V9.500"})}),zip:(0,Q.jsxs)(Q.Fragment,{children:[So,(0,Q.jsx)("path",{d:"M9.500 5.800v.400M9.500 9.300v.400"}),(0,Q.jsx)("rect",{x:"7.800",y:"12.700",width:"3.400",height:"5",rx:"1.200"})]}),code:(0,Q.jsxs)(Q.Fragment,{children:[So,(0,Q.jsx)("path",{d:"m10 12-2 2.300 2 2.300M14 12l2 2.300-2 2.300"})]}),key:ut.key(),file:So},Cl=Object.fromEntries(Object.entries({image:"png jpg jpeg gif webp avif heic heif svg bmp tif tiff ico psd ai raw dng",video:"mp4 mov m4v avi mkv webm mpg mpeg wmv",audio:"mp3 wav m4a aac ogg oga flac aiff opus wma",pdf:"pdf",text:"txt md rtf doc docx odt pages epub",sheet:"xls xlsx xlsm ods csv tsv numbers",slides:"ppt pptx odp key",zip:"zip rar 7z tar gz tgz bz2 xz",code:"js mjs ts jsx tsx json html htm css xml yml yaml toml sql py go rb php java kt swift c h cpp cs rs sh",key:"pem crt cer der p12 pfx p8 pub ppk"}).flatMap(([e,t])=>t.split(" ").map(a=>[a,e]))),_n=(e,t="")=>{let a=e.slice(e.lastIndexOf(".")+1).toLowerCase(),i=t.split("/")[0];return e.includes(".")&&Object.hasOwn(Cl,a)&&Cl[a]||(["image","video","audio","text"].includes(i)?i:"file")},zr=144,El=new WeakMap,Al=Promise.resolve(),jh=e=>new Promise((t,a)=>{let i=new FileReader;i.onerror=a,i.onload=()=>{let o=new Image;o.onload=()=>t(o),o.onerror=a,o.src=i.result},i.readAsDataURL(e)}),Bl=e=>createImageBitmap(e).catch(()=>jh(e));async function Uh(e,t){let a=await Bl(e),{width:i,height:o}=a,r=zr/Math.min(i,o),n=document.createElement("canvas"),s=n.getContext("2d");return n.width=Math.min(i*r,zr*1.5),n.height=Math.min(o*r,zr*1.5),t.w=i,t.h=o,s.imageSmoothingQuality="high",s.drawImage(a,(n.width-i*r)/2,(n.height-o*r)/2,i*r,o*r),a.close?.(),n}function Fl(e){let t=El.get(e);return t||(El.set(e,t={pronta:null}),t.espera=Al=Al.then(()=>Uh(e,t)).then(a=>{t.pronta=a},()=>{})),t}function wn({nome:e,file:t,src:a,size:i=26,aoVer:o}){let r=_n(e,t?.type),n=!a&&r==="image"&&typeof Blob<"u"&&t instanceof Blob?t:null,s=(0,fe.useRef)(null),c=(0,fe.useRef)(null),[l,u]=(0,fe.useState)(null),[d,p]=(0,fe.useState)(null);return(0,fe.useLayoutEffect)(()=>{if(!n)return;let m=!0,f=Fl(n),g=h=>{let b=s.current;!m||!b||!f.pronta||(b.width=f.pronta.width,b.height=f.pronta.height,b.getContext("2d").drawImage(f.pronta,0,0),u(n),o?.(n),h&&!pe()&&b.animate([{opacity:0},{opacity:1}],{duration:200,easing:"ease"}))};return f.pronta?g(!1):f.espera.then(()=>g(!0)),()=>{m=!1}},[n]),(0,fe.useEffect)(()=>{let m=c.current;m?.complete&&!m.naturalWidth&&m.getAttribute("src")&&m.decode?.().catch(()=>p(a))},[a]),a&&d!==a?(0,Q.jsx)("img",{ref:c,src:a,alt:"",onError:()=>p(a)}):(0,Q.jsxs)(Q.Fragment,{children:[!(n&&l===n)&&(0,Q.jsx)("svg",{width:i,height:i,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.75,strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","data-familia":r,children:Vh[r]}),n&&(0,Q.jsx)("canvas",{ref:s,hidden:l!==n})]})}var Kh=140,Gh=6,Pr=16,Ir=e=>Array.from(e.dataTransfer?.types??[]).includes("Files"),Hl=(e,t,a)=>Math.max(t,Math.min(a,e));function Yh(e,t){let[a,i]=(0,fe.useState)(null),o=(0,fe.useRef)({x:0,vx:0});return(0,fe.useEffect)(()=>{let r,n=()=>{clearTimeout(r),i(null)},s=l=>{if(!Ir(l))return;!l.defaultPrevented&&!l.target.closest?.("input, textarea, [contenteditable]")&&(l.preventDefault(),l.dataTransfer.dropEffect="none");let u=e.current;if(!u||t)return;let d=u.getBoundingClientRect(),{clientX:p,clientY:m}=l,f=o.current;o.current={x:p,vx:f.vx*.7+(p-f.x)*.3};let g=u.contains(l.target),h=Math.hypot(Math.max(d.left-p,0,p-d.right),Math.max(d.top-m,0,m-d.bottom)),b=p-(d.left+d.width/2),x=m-(d.top+d.height/2),C=Math.hypot(b,x)||1,y=Math.min(1,C/60)*Gh;u.style.setProperty("--puxa-x",(b/C*y).toFixed(1)+"px"),u.style.setProperty("--puxa-y",(x/C*y).toFixed(1)+"px"),i(g?"sobre":h<Kh?"perto":null),clearTimeout(r),r=setTimeout(n,700)},c=l=>{l.relatedTarget||n()};return addEventListener("dragover",s),addEventListener("dragleave",c),addEventListener("drop",n),addEventListener("dragend",n),()=>{n(),removeEventListener("dragover",s),removeEventListener("dragleave",c),removeEventListener("drop",n),removeEventListener("dragend",n)}},[t]),[t?null:a,o]}function Xh({file:e,x:t,y:a,giro:i,ordem:o,aoChegar:r}){let n=(0,fe.useRef)(null);return(0,fe.useLayoutEffect)(()=>{let s=n.current,c=s.parentElement.querySelector(".ob-solta__disco"),l=s.parentElement.getBoundingClientRect(),u=c.getBoundingClientRect(),d=(h,b)=>`translate(${h}px, ${b}px)`,p=u.left-l.left+u.width/2,m=u.top-l.top+u.height/2,f=s.animate([{transform:`${d(t,a)} rotate(${i}deg) scale(0.9)`,opacity:0},{transform:`${d(t,a-8)} rotate(${i}deg) scale(1)`,opacity:1,offset:.22,easing:"cubic-bezier(0.5, 0, 0.3, 1)"},{transform:`${d(p,m)} rotate(${-i/3}deg) scale(0.42)`,opacity:1,offset:.86},{transform:`${d(p,m)} rotate(0deg) scale(0.2)`,opacity:0}],{duration:520,delay:o*70,fill:"both"}),g=setTimeout(r,1200);return f.onfinish=r,()=>{clearTimeout(g),f.onfinish=null,f.cancel()}},[]),(0,Q.jsx)("span",{ref:n,className:"ob-solta__voo","aria-hidden":"true",children:(0,Q.jsx)(wn,{nome:e.name,file:e,size:30})})}var Zh=320;function Fr({onFiles:e,onReject:t,accept:a,maxSize:i,multiple:o=!0,disabled:r=!1,label:n,activeLabel:s,hint:c,error:l,name:u,className:d,style:p,"aria-label":m}){ie();let f=(0,fe.useId)(),g=(0,fe.useRef)(null),h=(0,fe.useRef)(null),[b,x]=Yh(g,r),[C,y]=(0,fe.useState)([]),[k,A]=(0,fe.useState)(!1),[v,N]=(0,fe.useState)(null),M=(0,fe.useRef)(0),S=l||v&&Wh(v,a,i)||null,[L,E]=(0,fe.useState)(S);S&&S!==L&&E(S),(0,fe.useEffect)(()=>{if(S||!L)return;let z=setTimeout(()=>E(null),Zh);return()=>clearTimeout(z)},[S,L]),(0,fe.useEffect)(()=>{if(!k)return;let z=setTimeout(()=>A(!1),220);return()=>clearTimeout(z)},[k]);let w=(z,I)=>{if(!z.length||r)return;let F=[],O=[];for(let W of z){let K=$h(W,a)?i!=null&&W.size>i?"size":!o&&F.length?"count":null:"type";K?O.push({file:W,reason:K}):F.push(W)}if(N(O.length?O:null),O.length&&t?.(O),!!F.length){if(I&&!pe()){let W=g.current.getBoundingClientRect(),K=Hl(x.current.vx*1.2,-Pr,Pr)||Pr/2;y(H=>[...H,...F.slice(0,3).map((V,j)=>({key:++M.current,file:V,ordem:j,giro:K+j*9,x:I.x-W.left+j*14,y:I.y-W.top-j*6}))])}else A(!0);e?.(F)}},R=z=>{y(I=>I.filter(F=>F.key!==z)),A(!0)},q=[a&&Dl(a),i!=null&&_("aui.file.upTo",{size:Br(i)})].filter(Boolean).join(" \xB7 "),T=c??q.charAt(0).toUpperCase()+q.slice(1);return(0,Q.jsxs)("div",{ref:g,className:yn("ob-solta",d),style:p,"data-onde":b??void 0,"data-engole":k||void 0,"data-invalid":S?!0:void 0,"data-disabled":r||void 0,onDragOver:z=>{Ir(z)&&(z.preventDefault(),z.dataTransfer.dropEffect=r?"none":"copy")},onDrop:z=>{Ir(z)&&(z.preventDefault(),w([...z.dataTransfer.files],{x:z.clientX,y:z.clientY}))},children:[(0,Q.jsxs)("button",{type:"button",className:"ob-solta__area",disabled:r,"aria-label":m,"aria-describedby":yn(T&&f+"-dica",S&&f+"-aviso")||void 0,onClick:()=>h.current.click(),children:[(0,Q.jsx)("span",{className:"ob-solta__disco",children:(0,Q.jsx)(io,{nome:"share",size:22})}),(0,Q.jsxs)("span",{className:"ob-solta__nome",children:[(0,Q.jsx)("span",{"data-vez":"parado",children:n??(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)("span",{className:"ob-solta__mouse",children:[_("aui.file.drop"),(0,Q.jsxs)("span",{className:"ob-oculto",children:[" ",_("aui.file.orPick")]})]}),(0,Q.jsx)("span",{className:"ob-solta__toque",children:_("aui.file.pick")})]})}),(0,Q.jsx)("span",{"data-vez":"sobre","aria-hidden":"true",children:s??_("aui.file.release")})]}),T&&(0,Q.jsx)("span",{id:f+"-dica",className:"ob-solta__dica",children:T})]}),(0,Q.jsx)("input",{ref:h,type:"file",hidden:!0,tabIndex:-1,"aria-hidden":"true",name:u,accept:a,multiple:o,disabled:r,onChange:z=>{w([...z.target.files]),u||(z.target.value="")}}),(0,Q.jsx)("div",{className:"ob-solta__gaveta",role:"alert",children:(0,Q.jsx)("div",{children:(S??L)&&(0,Q.jsx)("p",{id:f+"-aviso",children:S??L})})}),C.map(z=>(0,ql.createElement)(Xh,{...z,key:z.key,aoChegar:()=>R(z.key)}))]})}var Tl=2e5,Qh=2400,Jh=/\.(txt|md|csv|tsv|log)$/i;function eg(e,t,a){let i=_n(e,t?.type),o=typeof Blob<"u"&&t instanceof Blob;return(a?i==="image"||i==="file"&&!o:i==="image"&&o)?"imagem":!o||i==="key"?null:i==="code"||Jh.test(e)||i==="text"&&t.type==="text/plain"?"texto":["pdf","video","audio"].includes(i)?"aba":null}var Sl={pdf:"application/pdf",mp4:"video/mp4",m4v:"video/mp4",mov:"video/quicktime",webm:"video/webm",mp3:"audio/mpeg",m4a:"audio/mp4",wav:"audio/wav",ogg:"audio/ogg",flac:"audio/flac",aac:"audio/aac"};function tg(e,t){let a=_n(e,t.type),i=/^(video|audio)\/[\w.+-]+$/.test(t.type)?t.type:null,o=URL.createObjectURL(new Blob([t],{type:a==="pdf"?Sl.pdf:Sl[e.split(".").pop().toLowerCase()]??i??"application/octet-stream"}));open(o,"_blank","noopener"),setTimeout(()=>URL.revokeObjectURL(o),6e4)}function ag({file:e,nome:t}){let a=(0,fe.useRef)(null);return(0,fe.useLayoutEffect)(()=>{let i=a.current,o=Fl(e),r=/svg/.test(e.type)||/\.svg$/i.test(t),n=Math.min(r?9:1,(r?1200:Qh)/Math.max(o.w,o.h)),s=!0;return i.width=Math.max(1,o.w*n),i.height=Math.max(1,o.h*n),Bl(e).then(c=>{if(s){let l=i.getContext("2d");l.imageSmoothingQuality="high",l.drawImage(c,0,0,i.width,i.height),pe()||i.animate([{opacity:0},{opacity:1}],{duration:200,easing:"ease"})}c.close?.()},()=>{}),()=>{s=!1}},[e]),(0,Q.jsx)("canvas",{ref:a,role:"img","aria-label":t})}function ig({file:e,nome:t}){let[a,i]=(0,fe.useState)("");return(0,fe.useEffect)(()=>{let o=!0;return e.slice(0,Tl).text().then(r=>{o&&i(e.size>Tl?r+"\u2026":r)},()=>{}),()=>{o=!1}},[e]),(0,Q.jsx)("pre",{tabIndex:0,role:"region","aria-label":t,children:a})}function og(e,t,a){let i=(0,fe.useRef)(null),[o,r]=(0,fe.useState)(null);return(0,fe.useEffect)(()=>{if(!a||!(e>=0)||!t){i.current=null,r(null);return}let n=performance.now(),s=i.current;if(!s||e<s.loaded){i.current={agora:n,loaded:e},r(null);return}let c=(n-s.agora)/1e3,l=e-s.loaded;e>=t?r(null):c>.5&&l>0&&r(Math.ceil((t-e)/(l/c)))},[e,t,a]),o}var ng=110;function rg({parte:e,nome:t}){let a=(0,fe.useRef)(null),i=(0,fe.useRef)(null),o=e==null,r=e??0,[n]=(0,fe.useState)(()=>({pos:r,alvo:r,quadro:0}));(0,fe.useLayoutEffect)(()=>{let c=a.current,l=i.current=Xt([c],()=>({comprimento:c.clientWidth,alto:c.clientHeight,grosso:4,borda:c.clientHeight/2}),{direto:!0}),u=new ResizeObserver(()=>l.desenha());return u.observe(c),()=>{cancelAnimationFrame(n.quadro),n.quadro=0,u.disconnect(),l.fim(),i.current=null}},[n]),(0,fe.useLayoutEffect)(()=>{if(n.alvo=r,(o||pe())&&(n.pos=r),o||n.pos===r){cancelAnimationFrame(n.quadro),n.quadro=0,i.current?.vai(o?"nada":r);return}if(n.quadro)return;let c,l=u=>{let d=c===void 0?16:Math.min(50,u-c),p=n.alvo-n.pos;c=u,n.pos=Math.abs(p)<.002?n.alvo:n.pos+p*(1-Math.exp(-d/ng)),i.current?.vai(n.pos),n.quadro=n.pos===n.alvo?0:requestAnimationFrame(l)};n.quadro=requestAnimationFrame(l)},[r,o,n]);let s=o?void 0:Math.round(e*100);return(0,Q.jsx)("div",{className:"ob-barra","data-espera":o||void 0,children:(0,Q.jsx)("div",{ref:a,className:"ob-barra__trilho",role:"progressbar","aria-label":t,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":s})})}var Dr=({status:e,error:t,loaded:a,size:i})=>e??(t?"error":a==null||i!=null&&a>=i?"done":"uploading");function Hr({name:e,file:t,size:a,loaded:i,status:o,error:r,src:n,secondsLeft:s,onOpen:c,onRemove:l,onRetry:u,className:d,style:p}){ie();let m=Dr({status:o,error:r,loaded:i,size:a}),f=m==="uploading",[g,h]=qh(e),b=og(i,a,f),x=s??b,C=m==="waiting"?0:m==="done"?1:a>0&&i!=null?Hl(i/a,0,1):f?null:0,[y,k]=(0,fe.useState)(null),[A,v]=(0,fe.useState)(null),N=eg(e,t,n),M=c?()=>c():N==="aba"?()=>tg(e,t):N==="texto"||N==="imagem"&&(n||y===t)?()=>v(!0):null,[S,L]=(0,fe.useState)(m),[E,w]=(0,fe.useState)(!1);S!==m&&(L(m),w(!0));let R=a!=null&&Br(a),q={waiting:[R,_("aui.file.waiting")],uploading:[R&&i!=null?_("aui.file.sent",{sent:Fh(Math.min(i,a),a),total:R}):R||_("aui.file.uploading"),x>0&&Oh(x)],done:[R,(0,Q.jsxs)("span",{className:"ob-arquivo__feito",children:[(0,Q.jsx)(io,{nome:"check",size:12,grosso:2.6}),_("aui.file.done")]},"feito")],error:[(0,Q.jsx)("span",{className:"ob-arquivo__erro",children:r||_("aui.file.failed")},"erro")]}[m].filter(Boolean),T=(0,Q.jsxs)("span",{className:"ob-arquivo__troca",children:[(0,Q.jsx)(io,{nome:"x"}),(0,Q.jsx)(io,{nome:"check",grosso:2.4})]});return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)("div",{className:yn("ob-arquivo",d),style:p,role:"group","aria-label":e,"data-estado":m,children:[M&&(0,Q.jsx)("button",{type:"button",className:"ob-arquivo__abre","aria-label":_("aui.file.open",{name:e}),"aria-haspopup":c||N==="aba"?void 0:"dialog",onClick:M}),(0,Q.jsx)("span",{className:"ob-arquivo__marca","aria-hidden":"true",children:(0,Q.jsx)(wn,{nome:e,file:t,src:n,aoVer:k})}),(0,Q.jsxs)("div",{className:"ob-arquivo__texto",children:[(0,Q.jsxs)("p",{className:"ob-arquivo__nome",children:[(0,Q.jsx)("span",{children:g}),(0,Q.jsx)("span",{children:h}),C!=null&&m!=="error"&&(0,Q.jsx)("span",{className:"ob-arquivo__parte","aria-hidden":"true",children:ge(C,{style:"percent",maximumFractionDigits:0})})]}),(0,Q.jsx)("p",{className:"ob-arquivo__meta","data-entra":E||void 0,children:q.flatMap((z,I)=>I?[" \xB7 ",z]:[z])},m),(0,Q.jsx)("div",{className:"ob-arquivo__barra","aria-hidden":f?void 0:!0,children:(0,Q.jsx)(rg,{parte:C,nome:e})})]}),(0,Q.jsxs)("div",{className:"ob-arquivo__acoes",children:[m==="error"&&u&&(0,Q.jsx)(bt,{icon:(0,Q.jsx)(io,{nome:"refresh"}),label:_("aui.file.retry",{name:e}),onClick:()=>u()}),l?(0,Q.jsx)(bt,{className:"ob-arquivo__botao",icon:T,label:_(f||m==="waiting"?"aui.file.cancel":"aui.file.remove",{name:e}),onClick:()=>l()}):(0,Q.jsx)("span",{className:"ob-arquivo__botao ob-arquivo__selo","aria-hidden":"true",children:T})]})]}),A!=null&&(0,Q.jsx)(mo,{className:"ob-visor",size:"lg",open:A,onOpenChange:v,title:e,description:R||void 0,children:N==="texto"?(0,Q.jsx)(ig,{file:t,nome:e}):n?(0,Q.jsx)("img",{src:n,alt:e}):N==="imagem"&&(0,Q.jsx)(ag,{file:t,nome:e})})]})}var Ll="cubic-bezier(0.22, 1, 0.36, 1)",sg=[];function cg({sai:e,pronta:t,aoSair:a,children:i}){let o=(0,fe.useRef)(null),r=(n,s)=>({marginBottom:-(n.offsetHeight+parseFloat(getComputedStyle(n).marginTop))+"px",opacity:0,transform:s});return(0,fe.useLayoutEffect)(()=>{t.current&&!pe()&&o.current.animate([r(o.current,"translateY(-10px) scale(0.97)"),{}],{duration:420,easing:Ll})},[]),(0,fe.useLayoutEffect)(()=>{let n=o.current;if(!e)return;if(n.contains(document.activeElement)){let l=u=>{let d=n[u];for(;d&&d.inert;)d=d[u];return d?.querySelector(".ob-arquivo__acoes button")};(l("nextElementSibling")??l("previousElementSibling")??n.closest(".ob-envio").querySelector(".ob-solta__area"))?.focus({preventScroll:!0})}if(n.inert=!0,pe())return a();let s=n.animate([{},{opacity:0,transform:`translateX(${Ot()?-28:28}px)`,offset:.45},r(n,`translateX(${Ot()?-28:28}px)`)],{duration:380,easing:Ll,fill:"forwards"}),c=setTimeout(a,900);return s.onfinish=a,()=>{clearTimeout(c),s.onfinish=null,s.cancel(),n.inert=!1}},[e]),(0,Q.jsx)("li",{ref:o,children:i})}function Rl(e,t){let a=t.map(o=>({file:o,sai:!1})),i=o=>a.findIndex(r=>r.file.id===o);return e.forEach(({file:o},r)=>{i(o.id)<0&&a.splice(r?i(e[r-1].file.id)+1:0,0,{file:o,sai:!0})}),a}function Ol({files:e=sg,onAdd:t,onReject:a,onOpen:i,onRemove:o,onRetry:r,title:n,description:s,label:c,hint:l,accept:u,maxSize:d,multiple:p=!0,disabled:m,error:f,onDone:g,done:h=!1,doneLabel:b,doneMessage:x,className:C,style:y,"aria-label":k}){ie();let A=(0,fe.useId)(),v=(0,fe.useRef)(!1),N=(0,fe.useRef)(null),[M,S]=(0,fe.useState)(""),[L,E]=(0,fe.useState)(e),[w,R]=(0,fe.useState)(()=>Rl([],e));L!==e&&(E(e),R(Rl(w,e))),(0,fe.useEffect)(()=>{v.current=!0},[]),(0,fe.useEffect)(()=>{let I=new Map(e.map(W=>[W.id,Dr(W)])),F=N.current;if(N.current=I,!F)return;let O=e.filter(W=>F.has(W.id)&&F.get(W.id)!==I.get(W.id)).map(W=>({done:`${_("aui.file.done")}: ${W.name}`,error:`${W.name}: ${W.error||_("aui.file.failed")}`})[I.get(W.id)]).filter(Boolean);O.length&&S(O.join(". "))},[e]);let q=n===void 0?_("aui.file.title"):n,T=e.some(I=>["waiting","uploading"].includes(Dr(I))),z=s===void 0?e.length?_("aui.file.count",{count:e.length}):_("aui.file.help"):s;return(0,Q.jsxs)("section",{className:yn("ob-envio",C),style:y,"aria-labelledby":k||q==null?void 0:A,"aria-label":k,children:[q!=null&&(0,Q.jsx)("h2",{id:A,className:"ob-envio__titulo",children:q}),z!=null&&(0,Q.jsx)("p",{className:"ob-envio__apoio","aria-live":"polite",children:z}),(0,Q.jsx)(Fr,{onFiles:t,onReject:a,accept:u,maxSize:d,multiple:p,disabled:m,label:c,hint:l,error:f}),(0,Q.jsx)("ul",{className:"ob-envio__lista",children:w.map(({file:{id:I,...F},sai:O})=>(0,Q.jsx)(cg,{sai:O,pronta:v,aoSair:()=>R(W=>W.filter(K=>!(K.sai&&K.file.id===I))),children:(0,Q.jsx)(Hr,{...F,onOpen:i&&(()=>i(I)),onRemove:o&&(()=>o(I)),onRetry:r&&(()=>r(I))})},I))}),(0,Q.jsx)("span",{className:"ob-oculto",role:"status",children:M}),g&&(0,Q.jsx)(Pe,{className:"ob-envio__fim",variant:"primary",size:"lg",disabled:T||m,"data-feito":h||void 0,"aria-disabled":h||void 0,icon:h?(0,Q.jsx)(io,{nome:"check",grosso:2.4}):void 0,onClick:()=>{h||g()},children:h?x??_("aui.file.allDone"):b??_("aui.file.finish")})]})}var ee=B(U(),1),ug=({cima:e})=>(0,ee.jsx)("span",{className:"ob-post__seta","data-cima":e||void 0,children:(0,ee.jsx)(ue,{nome:"chevron-down",size:16})});function lg({fotos:e}){let[t,a]=(0,lt.useState)(0),[i,o]=(0,lt.useState)(!1),r=e.length,n=e[Math.min(t,r-1)],s=c=>a(l=>(l+c+r)%r);return(0,ee.jsxs)(ee.Fragment,{children:[(0,ee.jsx)("div",{className:"ob-fotos","data-quantas":Math.min(r,4),role:"group","aria-label":_("aui.post.photos",{count:r}),children:e.slice(0,4).map((c,l)=>(0,ee.jsxs)("button",{type:"button","aria-haspopup":"dialog","aria-label":_("aui.post.photoOpen",{n:l+1,total:r,name:c.alt}),onClick:()=>{a(l),o(!0)},children:[(0,ee.jsx)("img",{src:c.src,alt:"",loading:"lazy",draggable:!1}),l===3&&r>4&&(0,ee.jsxs)("b",{children:["+",ge(r-4)]})]},c.src))}),(0,ee.jsx)(mo,{open:i,onOpenChange:o,size:"lg",title:r>1?_("aui.post.photo",{n:t+1,total:r}):n.alt,description:r>1?n.alt:void 0,children:(0,ee.jsxs)("div",{className:"ob-fotos__visor",onKeyDown:c=>{let l={ArrowLeft:-1,ArrowRight:1}[c.key];l&&r>1&&(c.preventDefault(),s(l))},children:[(0,ee.jsx)("img",{src:n.src,alt:n.alt},n.src),r>1&&(0,ee.jsxs)("div",{className:"ob-fotos__pe",children:[(0,ee.jsx)(bt,{icon:(0,ee.jsx)(ue,{nome:"back"}),label:_("aui.post.photoPrev"),onClick:()=>s(-1)}),(0,ee.jsx)("span",{"aria-hidden":"true",children:e.map((c,l)=>(0,ee.jsx)("i",{"data-uso":l===t||void 0},c.src))}),(0,ee.jsx)(bt,{className:"ob-fotos__adiante",icon:(0,ee.jsx)(ue,{nome:"back"}),label:_("aui.post.photoNext"),onClick:()=>s(1)})]})]})})]})}function dg({arquivos:e,onOpen:t}){return(0,ee.jsx)("ul",{className:"ob-post__arquivos",role:"list",children:e.map(a=>{let i=(0,ee.jsxs)(ee.Fragment,{children:[(0,ee.jsx)("span",{className:"ob-arquivo__marca","aria-hidden":"true",children:(0,ee.jsx)(wn,{nome:a.name})}),(0,ee.jsxs)("span",{className:"ob-linhao__texto",children:[(0,ee.jsx)("b",{children:a.name}),a.detail&&(0,ee.jsx)("small",{children:a.detail})]}),(0,ee.jsx)(ue,{nome:"open"})]}),o=_("aui.file.open",{name:a.name});return(0,ee.jsx)("li",{children:a.href?(0,ee.jsx)("a",{className:"ob-linhao",href:a.href,target:"_blank",rel:"noreferrer","aria-label":o,children:i}):(0,ee.jsx)("button",{type:"button",className:"ob-linhao","aria-label":o,onClick:()=>t?.(a),children:i})},a.id??a.name)})})}function pg({titulo:e,alvo:t,limite:a,onEnvia:i,onCancela:o}){let[r,n]=(0,lt.useState)(""),[s,c]=(0,lt.useState)(!1),[l,u]=(0,lt.useState)(!1),d=(0,lt.useRef)(null),p=r.trim().length>0&&!s,m=a-[...r].length;(0,lt.useEffect)(()=>{t&&d.current.focus()},[t?.id]);let f=()=>{o(),d.current.focus({preventScroll:!0})},g=async()=>{if(p){u(!1),c(!0);try{await i(r.trim()),n("")}catch{u(!0)}finally{c(!1),d.current?.focus({preventScroll:!0})}}};return(0,ee.jsxs)("div",{className:"ob-escreve",children:[t&&(0,ee.jsxs)("div",{className:"ob-escreve__para",children:[(0,ee.jsx)(ue,{nome:"reply"}),(0,ee.jsx)("span",{role:"status",children:Xa("aui.post.replyingTo",{name:(0,ee.jsx)("b",{children:t.author})})}),(0,ee.jsx)(bt,{icon:(0,ee.jsx)(ue,{nome:"x",size:16}),size:"sm",label:_("aui.post.cancelReply"),onClick:f})]},t.id),(0,ee.jsx)("span",{className:"ob-sr",role:"status",children:l?_("aui.post.failed"):""}),(0,ee.jsx)(Ca,{erro:l?_("aui.post.failed"):null,children:(0,ee.jsxs)("form",{className:"ob-escreve__campo",onSubmit:h=>{h.preventDefault(),g()},children:[(0,ee.jsxs)("label",{children:[(0,ee.jsx)("textarea",{ref:d,rows:1,value:r,readOnly:s,placeholder:_(t?"aui.post.writeReply":"aui.post.write"),"aria-label":t?_("aui.post.replyTo",{name:t.author}):_("aui.post.commentOn",{title:e}),enterKeyHint:"send",onChange:h=>{u(!1),n([...h.target.value].slice(0,a).join(""))},onKeyDown:h=>{h.key==="Escape"&&t&&(h.preventDefault(),f()),h.key==="Enter"&&!h.shiftKey&&!h.nativeEvent.isComposing&&(h.preventDefault(),g())}}),m<=40&&(0,ee.jsx)("small",{className:"ob-num",role:"status",children:ge(m)})]}),(0,ee.jsx)("button",{type:"submit",className:"ob-pede__envia","aria-label":_(t?"aui.post.sendReply":"aui.post.send"),"aria-disabled":!p||void 0,children:(0,ee.jsx)(ue,{nome:"arrow-right"})})]})})]})}function mg(e){let t=new Map(e.map(o=>[o.id,o])),a=o=>{let r=new Set;for(;o.replyTo!=null&&t.has(o.replyTo)&&!r.has(o.id);)r.add(o.id),o=t.get(o.replyTo);return o.replyTo!=null&&!t.has(o.replyTo)?o.replyTo:o.id},i=new Map;for(let o of e){let r=a(o);i.has(r)||i.set(r,{id:r,dono:t.get(r),respostas:[]}),r!==o.id&&i.get(r).respostas.push(o)}return[...i.values()].filter(o=>o.respostas.length||o.dono&&!o.dono.deleted)}function fg({titulo:e,comentarios:t,limite:a,onComment:i,onDelete:o,apaga:r}){let[n,s]=(0,lt.useState)(null),[c,l]=(0,lt.useState)([]),u=(0,lt.useId)(),d=new Map(t.map(h=>[h.id,h])),p=d.get(n)&&!d.get(n).deleted&&!r.fora(n)?d.get(n):null,m=mg(t),f=h=>l(b=>b.includes(h)?b.filter(x=>x!==h):[...b,h]),g=(h,b)=>{let x=b?b.respostas.filter(M=>!r.fora(M.id)).length:0,C=b&&c.includes(b.id),y=!h||h.deleted,k=x>0&&(C?_("aui.post.hideReplies",{count:x}):_("aui.post.showReplies",{count:x})),A=x>0&&(0,ee.jsx)(Pe,{size:"sm",variant:"secondary",iconRight:(0,ee.jsx)(ug,{cima:C}),"aria-expanded":C,"aria-controls":u+b.id,"aria-label":y?k:`${k}: ${h.author}`,onClick:()=>f(b.id),children:k});if(y)return(0,ee.jsx)("li",{className:"ob-comenta__um","data-morto":"",children:(0,ee.jsxs)("div",{children:[_("aui.post.deleted"),A&&(0,ee.jsx)("div",{className:"ob-comenta__faz",children:A})]})},b.id);let v=p?.id===h.id,N=h.replyTo!=null&&d.get(h.replyTo);return r.linha(h.id)??(0,ee.jsxs)("li",{className:"ob-comenta__um","data-alvo":v||void 0,children:[(0,ee.jsx)(wi,{name:h.author,src:h.picture,size:32,"aria-hidden":"true"}),(0,ee.jsxs)("div",{children:[(0,ee.jsxs)("p",{children:[(0,ee.jsx)("b",{children:h.author})," ",h.detail&&(0,ee.jsx)("small",{children:h.detail})]}),N&&(0,ee.jsx)("small",{children:_("aui.post.inReplyTo",{name:N.author})}),(0,ee.jsx)("p",{children:h.text}),(i||A)&&(0,ee.jsxs)("div",{className:"ob-comenta__faz",children:[i&&(0,ee.jsx)(Pe,{size:"sm",variant:"secondary","aria-label":_("aui.post.replyTo",{name:h.author}),"aria-pressed":v,onClick:()=>s(v?null:h.id),children:_("aui.post.reply")}),A]})]}),h.mine&&o&&(0,ee.jsx)(bt,{icon:(0,ee.jsx)(ue,{nome:"trash",size:16}),size:"sm",label:_("aui.post.delete"),onClick:()=>r.apaga(h.id,_("aui.post.deleted"),()=>o(h.id))})]},h.id)};return(0,ee.jsxs)("div",{className:"ob-comenta",children:[m.length?(0,ee.jsx)("ul",{role:"list",children:m.map(h=>(0,ee.jsxs)(lt.Fragment,{children:[g(h.dono,h),h.respostas.length>0&&(0,ee.jsx)("li",{className:"ob-comenta__fio","data-abre":c.includes(h.id)||void 0,children:(0,ee.jsx)(Eo,{aberto:c.includes(h.id),id:u+h.id,children:(0,ee.jsx)("ul",{role:"list",children:h.respostas.map(b=>g(b))})})})]},h.id))}):(0,ee.jsx)("p",{className:"ob-comenta__vazio",children:_("aui.post.noComments")}),i&&(0,ee.jsx)(pg,{titulo:e,alvo:p,limite:a,onCancela:()=>s(null),onEnvia:async h=>{if(await i(h,p?.id),p){let b=m.find(x=>x.id===p.id||x.respostas.some(C=>C.id===p.id))?.id;l(x=>b==null||x.includes(b)?x:[...x,b])}s(null)}})]})}function $l({author:e,picture:t,icon:a="people",date:i,pinned:o=!1,title:r,when:n,text:s,photos:c=[],files:l=[],onOpenFile:u,likes:d=0,liked:p,defaultLiked:m=!1,onLike:f,comments:g,onComment:h,onDeleteComment:b,maxLength:x=300,link:C,defaultOpen:y=!1,titleAs:k="h3",className:A,...v}){ie();let[N,M]=Et(p,m,f),[S]=(0,lt.useState)(N),[L,E]=(0,lt.useState)(y),[w,R]=(0,lt.useState)(null),q=(0,lt.useRef)(0),T=(0,lt.useId)(),z=fn();(0,lt.useEffect)(()=>()=>clearTimeout(q.current),[]);let I=d+(p===void 0?Number(N)-Number(S):0),F=(g??[]).filter(K=>!K.deleted&&!z.fora(K.id)).length,O=async()=>{let K=!0;try{await navigator.clipboard.writeText(C)}catch{K=!1}R(K),clearTimeout(q.current),q.current=setTimeout(()=>R(null),2200)},W=w===null?"":_(w?"aui.post.linkCopied":"aui.post.linkFailed");return(0,ee.jsxs)("article",{...v,"aria-labelledby":T+"t",className:we("ob-post",A),children:[(0,ee.jsxs)("div",{className:"ob-post__autor",children:[t?(0,ee.jsx)(wi,{name:e,src:t,size:40,"aria-hidden":"true"}):(0,ee.jsx)("span",{className:"ob-linhao__marca",children:(0,ee.jsx)(ue,{nome:a,size:20})}),(0,ee.jsxs)("span",{className:"ob-linhao__texto",children:[(0,ee.jsx)("b",{children:e}),i&&(0,ee.jsx)("small",{children:i})]}),o&&(0,ee.jsx)(Va,{tone:"info",children:_("aui.post.pinned")})]}),(0,ee.jsx)(k,{id:T+"t",children:r}),n&&(0,ee.jsxs)("p",{className:"ob-post__quando",children:[(0,ee.jsx)(ue,{nome:"clock",size:20}),(0,ee.jsxs)("span",{children:[(0,ee.jsx)("b",{children:n.title}),n.detail&&(0,ee.jsx)("small",{children:n.detail})]})]}),s&&(0,ee.jsx)("div",{className:"ob-post__texto",children:s}),c.length>0&&(0,ee.jsx)(lg,{fotos:c}),l.length>0&&(0,ee.jsx)(dg,{arquivos:l,onOpen:u}),(0,ee.jsxs)("div",{className:"ob-post__reage",children:[(f||p!==void 0)&&(0,ee.jsxs)("button",{type:"button",className:"ob-post__gosta","aria-pressed":N,"aria-label":_("aui.post.like",{count:I}),onClick:()=>M(!N),children:[(0,ee.jsx)(ue,{nome:"heart",size:20}),(0,ee.jsx)(ri,{v:I,chave:ge(I)})]}),g&&(0,ee.jsxs)("button",{type:"button","aria-expanded":L,"aria-controls":T,"aria-label":_("aui.post.comments",{count:F}),onClick:()=>E(!L),children:[(0,ee.jsx)(ue,{nome:"comment",size:20}),(0,ee.jsx)(ri,{v:F,chave:ge(F)})]}),C&&(0,ee.jsxs)("button",{type:"button",className:"ob-post__leva","aria-label":_("aui.post.copyLink"),"data-feito":w||void 0,onClick:O,children:[W&&(0,ee.jsx)("span",{children:W}),(0,ee.jsx)(ue,{nome:w?"check":"share",size:20})]})]}),(0,ee.jsx)("span",{className:"ob-sr",role:"status",children:W}),g&&(0,ee.jsx)(Eo,{aberto:L,id:T,className:"ob-post__conversa",children:(0,ee.jsx)(fg,{titulo:r,comentarios:g,limite:x,onComment:h,onDelete:b,apaga:z})})]})}var kn=B(re(),1);var ht=B(U(),1);function Wl({state:e="scanning",stream:t,children:a,hint:i,foundText:o,onType:r,typeLabel:n,onSettings:s,blockedTitle:c,blockedText:l,className:u,...d}){ie();let p=(0,kn.useRef)(null),m=e==="found";(0,kn.useEffect)(()=>{let g=p.current;if(g)return g.srcObject=t??null,()=>{g.srcObject=null}},[t,e==="blocked"]);let f=r&&(0,ht.jsx)(Pe,{size:e==="blocked"?"md":"sm",variant:"secondary",onClick:r,children:n??_("aui.scan.type")});return e==="blocked"?(0,ht.jsxs)("div",{...d,className:we("ob-leitor",u),"data-estado":e,children:[(0,ht.jsx)("span",{className:"ob-prazo__icone",children:(0,ht.jsx)(ue,{nome:"camera",size:28})}),(0,ht.jsx)("h3",{children:c??_("aui.scan.blocked")}),(0,ht.jsx)("p",{children:l??_(r?"aui.scan.blockedType":"aui.scan.blockedText")}),(s||r)&&(0,ht.jsxs)("div",{className:"ob-leitor__pe",children:[s&&(0,ht.jsx)(Pe,{onClick:s,children:_("aui.scan.settings")}),f]})]}):(0,ht.jsxs)("div",{...d,className:we("ob-leitor",u),"data-estado":e,children:[(0,ht.jsxs)("div",{className:"ob-leitor__janela",children:[(0,ht.jsx)("div",{className:"ob-leitor__camera","aria-hidden":"true",children:a??(0,ht.jsx)("video",{ref:p,autoPlay:!0,muted:!0,playsInline:!0,tabIndex:-1})}),m?(0,ht.jsx)("span",{className:"ob-leitor__ok",children:(0,ht.jsx)(ue,{nome:"check",size:30})}):(0,ht.jsx)("span",{className:"ob-leitor__varre","aria-hidden":"true",children:(0,ht.jsx)("i",{})})]}),(0,ht.jsx)("p",{role:"status",children:m?(0,ht.jsx)("b",{children:o??_("aui.scan.found")}):i??_("aui.scan.hint")}),f&&(0,ht.jsx)("div",{className:"ob-leitor__pe",children:f})]})}var At=B(re(),1);var ne=B(U(),1),Vl={graphite:(0,ne.jsxs)(ne.Fragment,{children:[(0,ne.jsx)("circle",{cx:"60",cy:"220",r:"150"}),(0,ne.jsx)("circle",{cx:"60",cy:"220",r:"96"})]}),copper:(0,ne.jsx)("path",{d:"M150 0H340V214H236L150 107Z"}),blue:(0,ne.jsxs)(ne.Fragment,{children:[(0,ne.jsx)("circle",{cx:"292",cy:"26",r:"132"}),(0,ne.jsx)("circle",{cx:"292",cy:"26",r:"84"})]}),green:(0,ne.jsxs)(ne.Fragment,{children:[(0,ne.jsx)("path",{d:"M0 150C80 96 150 214 234 146S330 96 340 104V214H0Z"}),(0,ne.jsx)("path",{d:"M0 184C90 138 160 236 246 178S330 140 340 146V214H0Z"})]}),purple:(0,ne.jsxs)(ne.Fragment,{children:[(0,ne.jsx)("path",{d:"M196 0H282L160 214H74Z"}),(0,ne.jsx)("path",{d:"M306 0H340V92L270 214H184Z"})]})},hg=()=>(0,ne.jsxs)("svg",{className:"ob-cartao__chip",viewBox:"0 0 40 30","aria-hidden":"true",children:[(0,ne.jsx)("rect",{width:"40",height:"30",rx:"6"}),(0,ne.jsx)("path",{d:"M0 10.500h12.500M0 19.500h12.500M27.500 10.500H40M27.500 19.500H40M20 0v7M20 23v7M12.500 7h15v16h-15Z"})]}),gg=()=>(0,ne.jsx)("svg",{className:"ob-cartao__ondas",viewBox:"0 0 20 24","aria-hidden":"true",children:(0,ne.jsx)("path",{d:"M3 8.500a7 7 0 0 1 0 7M8 5.500a13 13 0 0 1 0 13M13 2.500a19 19 0 0 1 0 19"})}),bg=({c:e})=>(0,ne.jsxs)(ne.Fragment,{children:[(0,ne.jsx)("svg",{className:"ob-cartao__arte",viewBox:"0 0 340 214",preserveAspectRatio:"none","aria-hidden":"true",children:Vl[e.color]??Vl.blue}),(0,ne.jsx)("i",{className:"ob-cartao__brilho","aria-hidden":"true"}),(0,ne.jsxs)("span",{className:"ob-cartao__alto",children:[(0,ne.jsx)("b",{children:e.name}),(0,ne.jsxs)("span",{className:"ob-cartao__lado",children:[e.kind&&(0,ne.jsx)("small",{children:e.kind}),(0,ne.jsxs)("small",{className:"ob-num","aria-hidden":"true",children:["\u2022\u2022\u2022\u2022 ",e.last4]})]})]}),(0,ne.jsx)("span",{className:"ob-cartao__meio",children:e.chip!==!1&&(0,ne.jsxs)(ne.Fragment,{children:[(0,ne.jsx)(hg,{}),(0,ne.jsx)(gg,{})]})}),(0,ne.jsxs)("span",{className:"ob-cartao__pe",children:[(0,ne.jsxs)("span",{children:[(0,ne.jsxs)("span",{className:"ob-cartao__numero ob-num",children:[(0,ne.jsx)("i",{"aria-hidden":"true",children:"\u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 "}),(0,ne.jsxs)("span",{className:"ob-sr",children:[_("aui.wallet.ending")," "]}),e.last4]}),(e.holder||e.expires)&&(0,ne.jsxs)("span",{className:"ob-cartao__dono",children:[e.holder&&(0,ne.jsx)("small",{children:e.holder}),e.expires&&(0,ne.jsxs)("small",{className:"ob-num",children:[(0,ne.jsxs)("span",{className:"ob-sr",children:[_("aui.wallet.expires")," "]}),e.expires]})]})]}),e.brand&&(0,ne.jsx)("span",{className:"ob-cartao__marca",children:e.brand})]})]});function jl({c:e,atual:t,...a}){return(0,ne.jsx)("button",{type:"button",...a,className:"ob-cartao","data-cor":e.color??"blue","aria-pressed":t,children:(0,ne.jsx)(bg,{c:e})})}function vg({c:e,currency:t}){let a=(0,At.useRef)(null),{amount:i,limit:o,note:r,label:n}=e.bill,s=ot(o)&&o>0,c=s?at(i/o,0,1):0,l=(d,p)=>ge(d,{style:"currency",currency:t,minimumFractionDigits:p,maximumFractionDigits:p});Ya(a,c,d=>({comprimento:d.clientWidth,alto:d.clientHeight,grosso:4,borda:d.clientHeight/2}));let u=ge(s?i/o:0,{style:"percent",maximumFractionDigits:0});return(0,ne.jsxs)("div",{className:"ob-fatura",children:[(0,ne.jsxs)("div",{children:[(0,ne.jsx)("small",{children:n??_("aui.wallet.bill")}),(0,ne.jsx)("strong",{className:"ob-num",children:l(i)}),r&&(0,ne.jsx)("small",{children:r})]}),(0,ne.jsx)("span",{ref:a,className:"ob-fatura__sulco","aria-hidden":"true",hidden:!s}),s&&(0,ne.jsxs)("div",{className:"ob-fatura__pe",children:[(0,ne.jsx)("small",{children:_("aui.wallet.used",{percent:u})}),(0,ne.jsx)("small",{className:"ob-num",children:_("aui.wallet.free",{amount:l(Math.max(0,o-i),0)})})]})]})}function xg(e,t){let a=Math.abs(e),i=e<0?-1:1,o=Math.min(a,1);return{zIndex:100-Math.round(a*10),transform:t?`translateX(${e*104}%)`:`perspective(1000px) translateX(${i*(o*62+Math.max(0,a-1)*17)}%) translateY(${o*6}px) rotateY(${-i*o*50}deg) scale(${1-o*.14})`}}var yg=.48;function Ul(e,t,a,i,o,r=1){for(;a>0;a-=.008){let n=Math.min(a,.008);e[1]+=((t-e[0])*i-e[1]*o)/r*n,e[0]+=e[1]*n}}function _g({ativa:e,children:t}){let a=(0,At.useRef)(null),i=(0,At.useRef)(null),o=(0,At.useRef)({quadro:0,v:{x:[0,0],y:[0,0],l:[0,0],gx:[0,0],gy:[0,0]},alvo:{}}),r=s=>{let c=o.current;if(c.alvo=s,c.quadro||!s.l&&!Object.values(c.v).some(([d,p])=>d||p))return;let l=0,u=d=>{let p=Math.min(.05,l?(d-l)/1e3:.016),m=i.current;if(l=d,!m){c.quadro=0;return}let f=!1;for(let y in c.v){let k=c.v[y],A=c.alvo[y]??0;Ul(k,A,p,240,22,.8),Math.abs(k[1])>.004||Math.abs(A-k[0])>.002?f=!0:(k[0]=A,k[1]=0)}let{x:g,y:h,l:b,gx:x,gy:C}=c.v;m.style.transform=`perspective(900px) rotateX(${g[0]}deg) rotateY(${h[0]}deg) scale(${1+b[0]*.02})`,m.style.setProperty("--gx",x[0]+"%"),m.style.setProperty("--gy",C[0]+"%"),m.style.setProperty("--gl",at(b[0],0,1)),c.quadro=f?requestAnimationFrame(u):0};c.quadro=requestAnimationFrame(u)};return(0,At.useEffect)(()=>{e||r({})},[e]),(0,At.useEffect)(()=>{let s=o.current;return()=>{cancelAnimationFrame(s.quadro),s.quadro=0}},[]),(0,ne.jsx)("span",{ref:a,className:"ob-carteira__inclina",onPointerMove:s=>{if(!e||s.pointerType!=="mouse"||s.buttons||pe())return r({});let c=a.current.getBoundingClientRect(),l=at((s.clientX-c.left)/c.width*2-1,-1,1),u=at((s.clientY-c.top)/c.height*2-1,-1,1);r({x:-u*10,y:l*10,l:1,gx:l*35,gy:u*35})},onPointerLeave:()=>r({}),children:(0,ne.jsx)("span",{ref:i,children:t})})}function wg({cards:e,i:t,escolhe:a,label:i,painel:o}){let r=e.length-1,[n,s]=(0,At.useState)(t),[c,l]=(0,At.useState)(!1),u=(0,At.useRef)(null),d=(0,At.useRef)({pos:t,m:[t,0],alvo:t,quadro:0,pega:null}).current;(0,At.useEffect)(()=>l(pe()),[]);let p=k=>{d.m[0]=k,s(k)},m=()=>u.current.querySelector(".ob-carteira__capa").offsetWidth*yg,f=()=>{cancelAnimationFrame(d.quadro),d.quadro=0},g=k=>{if(d.alvo=k,f(),pe()||document.hidden)return d.m[1]=0,p(k);let A=0,v=N=>{Ul(d.m,k,Math.min(.05,A?(N-A)/1e3:.016),180,26),A=N,Math.abs(k-d.m[0])<.001&&Math.abs(d.m[1])<.01?(d.m=[k,0],d.quadro=0):d.quadro=requestAnimationFrame(v),s(d.m[0])};d.quadro=requestAnimationFrame(v)};(0,At.useEffect)(()=>{d.alvo!==t&&g(t)},[t]);let h=k=>{let A=at(k,0,r);g(A),a(A)},b=(0,At.useRef)(h);(0,At.useEffect)(()=>{b.current=h});let x=dn({anda:(k,A,v)=>{let N=d.pega??(d.pega=(f(),{pos:d.m[0],x:v.clientX,t:v.timeStamp,v:0})),M=v.timeStamp-N.t;M>0&&(N.v=.6*((v.clientX-N.x)/M)+.4*N.v,N.x=v.clientX,N.t=v.timeStamp);let S=N.pos-k/m();p(S<0?S/3:S>r?r+(S-r)/3:S)},fim:(k,A)=>{let v=d.pega;if(d.pega=null,!k||!v)return;let N=A.timeStamp-v.t>80?0:v.v;d.m[1]=-N*1e3/m(),h(N<-.3?Math.ceil(d.m[0]):N>.3?Math.floor(d.m[0]):Math.round(d.m[0]))}});(0,At.useEffect)(()=>{let k=u.current,A=0,v=N=>{Math.abs(N.deltaX)<=Math.abs(N.deltaY)||N.ctrlKey||(N.preventDefault(),f(),d.m[1]=0,p(at(d.m[0]+N.deltaX/m(),0,r)),clearTimeout(A),A=setTimeout(()=>b.current(Math.round(d.m[0])),120))};return k.addEventListener("wheel",v,{passive:!1}),()=>{k.removeEventListener("wheel",v),clearTimeout(A),f()}},[r]);let C=k=>{let A={ArrowLeft:t-1,ArrowRight:t+1,Home:0,End:r}[k.key];if(A===void 0)return;k.preventDefault();let v=at(A,0,r);h(v),k.currentTarget.querySelectorAll("button")[v]?.focus({preventScroll:!0})},y=at(n,0,r);return(0,ne.jsxs)(ne.Fragment,{children:[(0,ne.jsx)("div",{className:"ob-carteira__fila",ref:u,role:"group","aria-label":i,...x,onKeyDown:C,children:e.map((k,A)=>(0,ne.jsx)("div",{className:"ob-carteira__capa",style:xg(A-n,c),children:(0,ne.jsx)(_g,{ativa:A===t,children:(0,ne.jsx)(jl,{c:k,atual:A===t,tabIndex:A===t?0:-1,onClick:()=>h(A)})})},k.id))}),r>0&&(0,ne.jsx)("div",{className:"ob-carteira__pontos","aria-hidden":"true",children:e.map((k,A)=>{let v=Math.max(0,1-Math.abs(A-y));return(0,ne.jsx)("button",{type:"button",tabIndex:-1,onClick:()=>h(A),children:(0,ne.jsx)("i",{style:{width:6+12*v,opacity:.35+.65*v}})},k.id)})}),(0,ne.jsx)("div",{className:"ob-carteira__folhas",children:e.map((k,A)=>{let v=Math.abs(A-y)<1;return(0,ne.jsx)("div",{style:c?{visibility:A===t?"visible":"hidden"}:{transform:`translateX(${(A-y)*100}%)`,visibility:v?"visible":"hidden"},children:o(k)},k.id)})})]})}function kg({cards:e,i:t,escolhe:a,label:i,painel:o}){let[r,n]=(0,At.useState)(()=>e.map(u=>u.id)),s=e[t].id,c=e.map(u=>u.id),l=[...r.filter(u=>u!==s&&c.includes(u)),...c.filter(u=>u!==s&&!r.includes(u)),s];return l.join()!==r.join()&&n(l),(0,ne.jsxs)(ne.Fragment,{children:[(0,ne.jsx)("div",{className:"ob-carteira__pilha",role:"group","aria-label":i,style:{"--quantos":e.length-1},children:e.map((u,d)=>{let p=l.indexOf(u.id);return(0,ne.jsx)(jl,{c:u,atual:d===t,style:{"--l":p,zIndex:p},onClick:()=>a(d)},u.id)})}),(0,ne.jsx)("div",{className:"ob-carteira__folha",children:o(e[t])},s)]})}function Kl({cards:e,value:t,defaultValue:a,onChange:i,variant:o="queue",currency:r,label:n,detail:s,className:c,...l}){ie();let[u,d]=Et(t,a??e[0]?.id,i),p=Math.max(0,e.findIndex(g=>g.id===u)),m=o==="stack"?kg:wg;if(!e.length)return null;let f=g=>s?s(g):g.bill&&(0,ne.jsx)(vg,{c:g,currency:r});return(0,ne.jsx)("div",{...l,className:we("ob-carteira",c),children:(0,ne.jsx)(m,{cards:e,i:p,escolhe:g=>d(e[g].id),label:n??_("aui.wallet.cards"),painel:f})})}var Gl=B(re(),1);var ke=B(U(),1),Yl=["purple","amber","teal","red"],Or=Yl.length;function Ng(e,t){let a=e.map(r=>({...r,value:ot(r.value)&&r.value>0?r.value:0})),i=(r,n)=>({...r,cor:`var(--color-${r.color??Yl[n]})`});if(a.length<=Or)return a.map(i);let o=a.slice(Or);return[...a.slice(0,Or).map(i),{id:"outros",label:t,icon:"more",value:o.reduce((r,n)=>r+n.value,0),cor:"var(--color-muted)"}]}function Mg(e){let t=u=>u.reduce((d,p)=>d+p,0),a=t(e),i=[];if(!a)return e.map(()=>[0,0,0,0]);let o=e[0]/a,r=a-e[0],n=r?e[1]/r:0,s=e.slice(2),c=t(s);i.push([0,0,o,1]),e.length>1&&i.push([o,0,1-o,c?n:1]);let l=o;for(let u of s){let d=c?(1-o)*u/c:0;i.push([l,n,d,1-n]),l+=d}return i}function Cg(e){let t=e.reduce((l,u)=>l+u,0)||1,a=e.map((l,u)=>({r:104*Math.sqrt(l/t),x:[112,226,196,84,150][u],y:[112,92,196,212,40][u]}));for(let l=0;l<260;l++){for(let u of a)u.x+=(150-u.x)*.02,u.y+=(128-u.y)*.02;for(let u=0;u<a.length;u++)for(let d=u+1;d<a.length;d++){let p=a[u],m=a[d],f=m.x-p.x,g=m.y-p.y,h=Math.hypot(f,g)||1,b=(p.r+m.r+9-h)/2;b>0&&(p.x-=f/h*b,p.y-=g/h*b,m.x+=f/h*b,m.y+=g/h*b)}}let i=l=>[Math.min(...a.map(u=>u[l]-u.r)),Math.max(...a.map(u=>u[l]+u.r))],[o,r]=i("x"),[n,s]=i("y"),c=Math.min(1,300/(r-o),256/(s-n));return a.map(l=>({r:l.r*c,x:150+(l.x-(o+r)/2)*c,y:128+(l.y-(n+s)/2)*c}))}var Eg=e=>Math.round(e*100)/100,zi=e=>Eg(e*100)+"%";function Ag({l:e,i:t,escolhe:a,parte:i,format:o}){let r=e.filter(c=>c.value>0).length,n=e[t],s=0;return(0,ke.jsxs)(ke.Fragment,{children:[(0,ke.jsxs)("div",{className:"ob-rosca",children:[(0,ke.jsx)("svg",{viewBox:"0 0 200 200","aria-hidden":"true",children:e.map((c,l)=>{let u=i(c),d=s,p=l===t,m=r>1?p?.062:.046:0;return s+=u,u>0&&(0,ke.jsx)("circle",{cx:"100",cy:"100",r:"78",pathLength:"1","data-uso":p||void 0,style:{stroke:c.cor},strokeDasharray:`${Math.max(.004,u-m).toFixed(4)} 2`,strokeDashoffset:(-d-m/2).toFixed(4),onClick:()=>a(l)},c.id)})}),(0,ke.jsxs)("span",{className:"ob-rosca__meio","aria-hidden":"true",style:{"--c":n.cor},children:[(0,ke.jsx)(ue,{nome:n.icon,size:22}),(0,ke.jsx)("b",{children:n.label},n.id),(0,ke.jsx)("strong",{className:"ob-num",children:ge(i(n),{style:"percent",maximumFractionDigits:0})}),(0,ke.jsx)("small",{className:"ob-num",children:o(n.value)})]})]}),(0,ke.jsxs)("ul",{className:"ob-parte__lista",role:"list",children:[(0,ke.jsx)(fi,{como:"li"}),e.map((c,l)=>(0,ke.jsx)("li",{children:(0,ke.jsxs)("button",{type:"button","data-uso":l===t||void 0,"aria-pressed":l===t,onClick:()=>a(l),children:[(0,ke.jsx)("i",{style:{background:c.cor},"aria-hidden":"true"}),(0,ke.jsx)("span",{children:c.label}),(0,ke.jsx)("span",{className:"ob-sr",children:ge(i(c),{style:"percent",maximumFractionDigits:0})}),(0,ke.jsx)("b",{className:"ob-num",children:o(c.value)})]})},c.id))]})]})}function Tg({l:e,i:t,escolhe:a,parte:i,format:o,total:r,tipo:n}){let s=e.map(p=>p.value),c=s.join(),l=(0,Gl.useMemo)(()=>n==="blocks"?Mg(s):Cg(s),[c,n]),u=p=>ge(i(p),{style:"percent",maximumFractionDigits:0}),d=e[t];return(0,ke.jsxs)(ke.Fragment,{children:[(0,ke.jsx)("div",{className:n==="blocks"?"ob-blocos":"ob-bolhas",children:e.map((p,m)=>{if(!p.value)return null;let f=l[m],g=n==="blocks"?{left:zi(f[0]),top:zi(f[1]),width:zi(f[2]),height:zi(f[3])}:{left:zi(f.x/300),top:zi(f.y/256),width:zi(f.r*2/300)};return(0,ke.jsx)("button",{type:"button","aria-pressed":m===t,"aria-label":`${p.label}, ${o(p.value)}, ${u(p)}`,title:p.label,onClick:()=>a(m),style:{...g,"--c":p.cor},"data-miuda":(n==="blocks"?f[2]<.2||f[3]<.3:f.r<34)||void 0,children:n==="blocks"?(0,ke.jsxs)("span",{children:[(0,ke.jsxs)("span",{className:"ob-blocos__alto",children:[(0,ke.jsx)(ue,{nome:p.icon,size:20}),m===t&&(0,ke.jsx)(ue,{nome:"check"})]}),(0,ke.jsxs)("span",{children:[(0,ke.jsx)("b",{className:"ob-num",children:u(p)}),(0,ke.jsx)("small",{children:p.label})]})]}):(0,ke.jsxs)(ke.Fragment,{children:[(0,ke.jsx)(ue,{nome:p.icon,size:f.r>44?22:18}),(0,ke.jsx)("b",{className:"ob-num",children:u(p)})]})},p.id)})}),(0,ke.jsxs)("p",{className:"ob-parte__diz",role:"status",children:[(0,ke.jsx)("i",{style:{background:d.cor},"aria-hidden":"true"}),(0,ke.jsx)("b",{children:d.label}),": ",_("aui.share.of",{amount:o(d.value),total:o(r)})]})]})}function Xl({parts:e,variant:t="ring",value:a,defaultValue:i,onChange:o,label:r,format:n=ca,className:s,...c}){ie();let l=Ng(e,_("aui.share.others")),u=l.reduce((h,b)=>h+b.value,0),[d,p]=Et(a,i,o),m=l.findIndex(h=>h.id===d),f=Math.max(0,m),g={l,i:f,format:n,parte:h=>u?h.value/u:0,escolhe:h=>p(l[h].id)};return(0,ke.jsx)("div",{...c,role:"group","aria-label":r,className:we("ob-parte",s),children:u?t==="ring"?(0,ke.jsx)(Ag,{...g}):(0,ke.jsx)(Tg,{...g,total:u,tipo:t}):(0,ke.jsx)("p",{className:"ob-parte__diz",children:_("aui.trend.empty")})})}var Zl=B(re(),1);var be=B(U(),1),Sg=(e,t)=>{let a=t;return e.map(i=>{let o=i.opening??a;return a=o+i.in-i.out,o})};function Lg({x:e,format:t}){let a=e.in-e.out,i=e.name??e.label,o=e.in>0&&ge(Math.abs(a)/e.in,{style:"percent",maximumFractionDigits:0});return(0,be.jsxs)("div",{className:"ob-saldo",children:[(0,be.jsxs)("div",{className:"ob-saldo__alto","data-falta":a<0||void 0,children:[(0,be.jsx)("small",{children:_(a<0?"aui.flow.short":a>0?"aui.flow.left":"aui.flow.even",{name:i})}),(0,be.jsx)("strong",{children:(0,be.jsx)(ri,{v:a,chave:t(Math.abs(a))})}),(0,be.jsx)("small",{className:"ob-num",children:o&&a!==0?_(a<0?"aui.flow.shortPart":"aui.flow.leftPart",{percent:o}):"\xA0"})]}),(0,be.jsx)("dl",{children:[["in",e.in],["out",e.out]].map(([r,n])=>(0,be.jsxs)("div",{"data-lado":r,children:[(0,be.jsxs)("dt",{children:[(0,be.jsx)("i",{"aria-hidden":"true"}),_("aui.flow."+r)]}),(0,be.jsx)("dd",{children:(0,be.jsx)(ri,{v:n,chave:t(n)})})]},r))})]})}function Rg({periods:e,i:t,escolhe:a,format:i,espelho:o}){let r=(0,Zl.useRef)(null),n=e.length-1,s=Math.max(1e-9,...e.flatMap(u=>[u.in,u.out])),c=u=>{if(!u.buttons)return;let d=r.current.getBoundingClientRect();a(at(Math.floor((u.clientX-d.left)/d.width*e.length),0,n))},l=u=>{let d={ArrowLeft:t-1,ArrowRight:t+1,Home:0,End:n}[u.key];if(d===void 0)return;u.preventDefault();let p=at(d,0,n);a(p),r.current.querySelectorAll("button")[p].focus({preventScroll:!0})};return(0,be.jsxs)(be.Fragment,{children:[(0,be.jsx)(Lg,{x:e[t],format:i}),(0,be.jsxs)("div",{className:"ob-balanco__colunas","data-espelho":o||void 0,ref:r,role:"group","aria-label":_("aui.flow.periods"),style:{"--quantos":e.length},onPointerMove:c,onKeyDown:l,children:[(0,be.jsx)(fi,{}),e.map((u,d)=>{let p=u.in-u.out,m=u.name??u.label;return(0,be.jsxs)("button",{type:"button","data-uso":d===t||void 0,"aria-pressed":d===t,tabIndex:d===t?0:-1,"aria-label":`${m}: ${_("aui.flow.in")} ${i(u.in)}, ${_("aui.flow.out")} ${i(u.out)}. ${_(p<0?"aui.flow.short":p>0?"aui.flow.left":"aui.flow.even",{name:m})}${p?": "+i(Math.abs(p)):""}`,onClick:()=>a(d),children:[(0,be.jsxs)("span",{className:"ob-balanco__par",children:[(0,be.jsx)("i",{"data-lado":"in",style:{"--v":u.in/s}}),(0,be.jsx)("i",{"data-lado":"out",style:{"--v":u.out/s}}),o&&(0,be.jsx)("em",{style:{"--s":p/s}})]}),(0,be.jsx)("small",{children:u.label})]},u.id??u.label)})]}),o&&(0,be.jsxs)("p",{className:"ob-balanco__chave",children:[(0,be.jsx)("em",{"aria-hidden":"true"}),_("aui.flow.balance")]})]})}function zg({periods:e,i:t,escolhe:a,format:i,curto:o,opening:r}){let n=e[t],s=e.length-1,c=Sg(e,r)[t],l=c+n.in,u=l-n.out,d=n.name??n.label,p=Math.min(0,c,u),m=Math.max(l,c,0),f=x=>(x-p)/(m-p||1)*100,g=[["had",0,c,c],["in",c,l,l],["out",l,u,u],["has",0,u,null]],h={had:c,in:n.in,out:n.out,has:u},b={in:"+",out:"\u2212"};return(0,be.jsxs)(be.Fragment,{children:[(0,be.jsxs)("div",{className:"ob-balanco__mes",children:[(0,be.jsx)(bt,{icon:(0,be.jsx)(ue,{nome:"back"}),label:_("aui.flow.prev"),disabled:!t,onClick:()=>a(t-1)}),(0,be.jsx)("b",{"aria-live":"polite",children:d}),(0,be.jsx)(bt,{className:"ob-fotos__adiante",icon:(0,be.jsx)(ue,{nome:"back"}),label:_("aui.flow.next"),disabled:t===s,onClick:()=>a(t+1)})]}),(0,be.jsx)("div",{className:"ob-ponte",role:"img","aria-label":`${d}: ${g.map(([x])=>`${_("aui.flow."+x)} ${i(h[x])}`).join(", ")}`,children:g.map(([x,C,y,k])=>{let A=f(Math.min(C,y)),v=f(Math.max(C,y))-A;return(0,be.jsxs)("div",{"data-lado":x,children:[(0,be.jsxs)("span",{className:"ob-ponte__area",children:[(0,be.jsxs)("b",{className:"ob-num",style:{bottom:`calc(${A+v}% + 7px)`},children:[b[x],o(h[x])]}),(0,be.jsx)("i",{style:{bottom:A+"%",height:v+"%"}}),k!==null&&(0,be.jsx)("u",{style:{bottom:f(k)+"%"}})]}),(0,be.jsx)("small",{children:_("aui.flow."+x)})]},x)})}),(0,be.jsx)("p",{className:"ob-parte__diz",role:"status",children:u===c?_("aui.flow.same"):Xa(u>c?"aui.flow.more":"aui.flow.less",{amount:(0,be.jsx)("b",{children:i(Math.abs(u-c))})})})]})}function Ql({periods:e,variant:t="pairs",value:a,defaultValue:i,onChange:o,opening:r=0,label:n,format:s=ca,formatShort:c,className:l,...u}){ie();let d=b=>b.id??b.label,[p,m]=Et(a,i,o),f=e.findIndex(b=>d(b)===p),g=f<0?e.length-1:f,h={periods:e,i:g,format:s,escolhe:b=>m(d(e[b]))};return(0,be.jsx)("div",{...u,role:"group","aria-label":n,className:we("ob-balanco",l),children:e.length?t==="bridge"?(0,be.jsx)(zg,{...h,curto:c??s,opening:r}):(0,be.jsx)(Rg,{...h,espelho:t==="mirror"}):(0,be.jsx)("p",{className:"ob-parte__diz",children:_("aui.trend.empty")})})}var no=B(re(),1);var La=B(U(),1),td=72,vi=35,oo=80,Lo=(e,t)=>`hsl(${e} ${td}% ${t}%)`;function Nn(e,t){let a=td/100*Math.min(t/100,1-t/100),i=o=>{let r=(o+e/30)%12;return Math.round(255*(t/100-a*Math.max(-1,Math.min(r-3,9-r,1)))).toString(16).padStart(2,"0")};return("#"+i(0)+i(8)+i(4)).toUpperCase()}function Ro(e){let t=/^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(e??"");if(!t)return null;let[a,i,o]=t.slice(1).map(l=>parseInt(l,16)/255),r=Math.max(a,i,o),n=Math.min(a,i,o),s=r-n,c=s?r===a?(i-o)/s%6:r===i?(o-a)/s+2:(a-i)/s+4:0;return{h:Si(Math.round(c*60),360),l:at(Math.round((r+n)/2*100),vi,oo)}}function Pg(e){let t=/^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(e??"");if(!t)return!1;let[a,i,o]=t.slice(1).map(n=>parseInt(n,16)/255).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4),r=.2126*a+.7152*i+.0722*o;return 1.05/(r+.05)>(r+.05)/.0617}var Jl=(e,t)=>({onPointerDown:a=>{a.button||(a.preventDefault(),e.current=!0,a.currentTarget.setPointerCapture(a.pointerId),a.currentTarget.querySelector('[role="slider"]').focus({preventScroll:!0}),t(a))},onPointerMove:a=>{e.current&&t(a)},onPointerUp:()=>{e.current=!1},onPointerCancel:()=>{e.current=!1}}),ed=(e,t)=>{let a={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,PageUp:6,PageDown:-6}[e.key];a&&(e.preventDefault(),t(a))};function ad({value:e,defaultValue:t="#4BC87A",onChange:a,label:i,icon:o,disabled:r=!1,className:n,...s}){ie();let[c,l]=Et(e,t,a),[u,d]=(0,no.useState)(()=>Ro(c)??Ro("#4BC87A")),p=(c??"").toUpperCase(),m=(0,no.useRef)(!1),f=(0,no.useRef)(!1),[g,h]=(0,no.useState)(p);g!==p&&(h(p),Nn(u.h,u.l)!==p&&d(Ro(c)??u));let{h:b,l:x}=u,C=b*Math.PI/180,y=_("aui.color.names").split(",")[Math.round(b/30)%12],k=E=>{let w={...u,...E};w.h===b&&w.l===x||(d(w),l(Nn(w.h,w.l)))},A=E=>{let w=E.currentTarget.getBoundingClientRect();k({h:Si(Math.round(Math.atan2(E.clientX-w.left-w.width/2,-(E.clientY-w.top-w.height/2))*180/Math.PI),360)})},v=E=>{let w=E.currentTarget.getBoundingClientRect();k({l:Math.round(vi+at((E.clientX-w.left-16)/(w.width-32),0,1)*(oo-vi))})},N={role:"slider",tabIndex:r?-1:0,"aria-disabled":r||void 0},M=E=>Math.round(E*100)/100,S=(x-vi)/(oo-vi),L=Nn(b,x)===p||!Ro(c)?Lo(b,x):c;return(0,La.jsxs)("div",{...s,role:"group","aria-label":i??_("aui.color.label"),"aria-disabled":r||void 0,className:we("ob-cor",n),children:[(0,La.jsxs)("div",{className:"ob-cor__roda",...r?{}:Jl(m,A),children:[(0,La.jsx)("span",{className:"ob-cor__anel","aria-hidden":"true"}),(0,La.jsx)("span",{className:"ob-cor__meio","data-branco":Pg(Ro(c)?c:Nn(b,x))||void 0,style:{background:L},children:(0,La.jsx)(ue,{nome:o,size:34})}),(0,La.jsx)("span",{...N,className:"ob-cor__bola","aria-label":_("aui.color.hue"),"aria-valuemin":0,"aria-valuemax":359,"aria-valuenow":b,"aria-valuetext":`${y}, ${p}`,style:{left:M(50+42*Math.sin(C))+"%",top:M(50-42*Math.cos(C))+"%","--c":Lo(b,x)},onKeyDown:E=>{r||ed(E,w=>k({h:Si(b+w*5,360)}))}})]}),(0,La.jsxs)("div",{className:"ob-cor__faixa",...r?{}:Jl(f,v),children:[(0,La.jsx)("i",{style:{background:`linear-gradient(90deg, ${Lo(b,vi)}, ${Lo(b,oo)})`},"aria-hidden":"true"}),(0,La.jsx)("span",{...N,className:"ob-cor__bola","aria-label":_("aui.color.light"),"aria-valuemin":vi,"aria-valuemax":oo,"aria-valuenow":x,"aria-valuetext":ge(x/100,{style:"percent"}),style:{left:`calc(16px + (100% - 32px) * ${M(S)})`,"--c":Lo(b,x)},onKeyDown:E=>{r||ed(E,w=>k({l:at(x+w*2,vi,oo)}))}})]}),(0,La.jsx)("b",{className:"ob-num","aria-hidden":"true",children:p})]})}var En=B(re(),1);var Ra=B(re(),1);var za=270,Qa=-135,qr=45,$r=120,Ig=200,ro=(e,t,a)=>Math.min(a,Math.max(t,e)),Wr=e=>{let[t,a=0]=String(e).split("e");return ro((t.split(".")[1]??"").length-a,0,12)};function Mn({value:e,defaultValue:t,onChange:a,min:i,max:o,step:r,format:n,salta:s,folga:c=0,recolhido:l=!1}){let u=o-i>0?o-i:0,d=r>0?r:1,p=Math.max(Wr(d),Wr(i)),m=Math.floor(u/d+1e-9),f=T=>+(i+ro(Math.round((T-i)/d)||0,0,m)*d).toFixed(p),g=n??(T=>ge(T,{minimumFractionDigits:Wr(d),maximumFractionDigits:p})),h=T=>u?(T-i)/u:0,[b,x]=(0,Ra.useState)(t??i),C=f(e!==void 0?e:b),y=l?0:h(C),k=(0,Ra.useRef)(null),A=(0,Ra.useRef)(null),v=(0,Ra.useRef)(null),N=g(C),[M]=(0,Ra.useState)(()=>({pos:y,alvo:y,quadro:0,ritmo:$r,dito:C,recolhido:l,inicio:{pos:y,texto:N}}));Object.assign(M,{campo:k,disco:A,atual:C,passo:d,escreve:g,passos:m,pontas:[g(i),g(f(o))],textoEm:T=>g(f(i+T*u))});let S=()=>{if(pe())return M.pos=M.alvo,M.desenha(1/0);if(M.quadro)return;let T,z=I=>{let F=T===void 0?16:Math.min(50,I-T),O=M.alvo-M.pos;T=I,M.pos=Math.abs(O)<8e-4?M.alvo:M.pos+O*(1-Math.exp(-F/M.ritmo));let W=M.desenha(F);M.quadro=M.pos===M.alvo&&!W?0:requestAnimationFrame(z)};M.quadro=requestAnimationFrame(z)};(0,Ra.useLayoutEffect)(()=>{(C!==M.dito||l!==M.recolhido)&&(M.ritmo=$r,M.dito=C,M.recolhido=l),M.alvo=y,M.pos!==M.alvo?S():M.quadro||M.desenha(1/0)}),(0,Ra.useEffect)(()=>()=>{cancelAnimationFrame(M.quadro),M.quadro=0},[M]);let L=(T,z)=>{let I=f(T);M.ritmo=z,I!==M.dito&&(M.dito=I,e===void 0&&x(I),a?.(I))};M.gira=(T,z)=>L(i+ro(T,0,1)*u,z);let E=T=>{let z=A.current.getBoundingClientRect(),I=T.clientX-z.left-z.width/2,F=T.clientY-z.top-z.height/2;return{a:Math.atan2(I,-F)*180/Math.PI,d:Math.hypot(I,F)*2/z.width}},w=T=>{if(T.button!==0||v.current||k.current.matches(":disabled"))return;let z=E(T);k.current.focus({preventScroll:!0});try{A.current.setPointerCapture(T.pointerId)}catch{}v.current={id:T.pointerId,a:z.a,bruto:h(C)},A.current.dataset.pega="",z.d>s&&Math.abs(z.a-Qa-h(C)*za)>=c&&M.gira(v.current.bruto=ro((z.a-Qa)/za,0,1),$r)},R=T=>{let z=v.current;if(!z||z.id!==T.pointerId)return;let I=E(T);if(I.d<.12){z.a=null;return}if(z.a!==null){let F=(I.a-z.a+540)%360-180;F&&M.gira(z.bruto=ro(z.bruto+F/za,-1/3,4/3),qr)}z.a=I.a},q=T=>{v.current?.id===T.pointerId&&(v.current=null,delete A.current.dataset.pega)};return(0,Ra.useEffect)(()=>{let T=A.current,z={t:-1/0,meu:!1,bruto:0},I=O=>{O.timeStamp-z.t>Ig&&(z.meu=T.contains(O.target)?null:!1),z.t=O.timeStamp},F=O=>{if(z.meu===!1||O.ctrlKey||k.current.matches(":disabled"))return;let W=O.deltaMode===1?16:O.deltaMode===2?400:1,K=(Math.abs(O.deltaY)>=Math.abs(O.deltaX)?-O.deltaY:O.deltaX)*W;K&&(z.meu===null&&(z.bruto=M.alvo,z.meu=K>0?M.alvo<1:M.alvo>0,!z.meu)||(O.preventDefault(),z.bruto=ro(z.bruto+K/Math.min(2e3,Math.max(1,M.passos)*100),0,1),M.gira(z.bruto,qr)))};return window.addEventListener("wheel",I,{capture:!0,passive:!0}),T.addEventListener("wheel",F,{passive:!1}),()=>{window.removeEventListener("wheel",I,{capture:!0}),T.removeEventListener("wheel",F)}},[M]),M.noCampo={type:"range",dir:"ltr",min:i,max:o,step:d,value:C,onChange:T=>L(T.target.valueAsNumber,qr)},M.noDisco={ref:A,"aria-hidden":"true",onMouseDown:T=>T.preventDefault(),onPointerDown:w,onPointerMove:R,onPointerUp:q,onPointerCancel:q,onLostPointerCapture:q},M}var Cn=(e,t)=>a=>{if(e.current=a,typeof t=="function")return t(a);t&&(t.current=a)};var Pt=B(U(),1),so=51,Dg=75,Bg=Array.from({length:so},(e,t)=>{let a=Qa+t*za/(so-1),i=a*Math.PI/180;return{"--a":+a.toFixed(2)+"deg","--lx":+(Math.cos(i)+Math.sin(i)).toFixed(3),"--ly":+(Math.cos(i)-Math.sin(i)).toFixed(3)}}),Fg=(()=>{let t=(a,i)=>{let o=i*2*Math.PI/48;return(100+a*Math.sin(o)).toFixed(2)+" "+(100-a*Math.cos(o)).toFixed(2)};return"M"+t(91,0)+Array.from({length:48},(a,i)=>"Q"+t(107,i+.5)+" "+t(91,i+1)).join("")+"Z"})();function id({value:e,defaultValue:t,onChange:a,min:i=0,max:o=100,step:r=1,label:n,format:s,size:c="md",disabled:l=!1,name:u,id:d,className:p,style:m,ref:f,...g}){ie();let h=Mn({value:e,defaultValue:t,onChange:a,min:i,max:o,step:r,format:s,salta:.78}),{inicio:b,disco:x,pontas:C,atual:y}=h,k=Math.round(b.pos*(so-1)),A=(0,En.useRef)(null),[v]=(0,En.useState)(()=>({indice:k,calor:Array.from({length:so},(M,S)=>+(S===k))}));h.desenha=M=>{let S=x.current?.querySelectorAll(".ob-roda__risco");if(!S)return!1;let L=v.indice,E=v.indice=Math.round(h.pos*(so-1));for(let R=0;R<so;R++){let q=R>=Math.min(L,E)&&R<=Math.max(L,E)&&L!==E,T=R===E||q&&M!==1/0?1:v.calor[R]*Math.exp(-M/Dg);T<.02&&(T=0),T!==v.calor[R]&&(S[R].lastChild.style.opacity=+(v.calor[R]=T).toFixed(3)),q&&S[R].toggleAttribute("data-cheio",R<E)}x.current.style.setProperty("--giro",(Qa+h.pos*za).toFixed(2)+"deg");let w=h.textoEm(h.pos);return A.current.textContent!==w&&(A.current.textContent=w),v.calor.some((R,q)=>R!==+(q===E))};let N=Math.max(...C.map(M=>M.length));return(0,Pt.jsxs)("div",{className:["ob-roda",p].filter(Boolean).join(" "),"data-size":c,style:m,children:[(0,Pt.jsx)("input",{...g,...h.noCampo,ref:Cn(h.campo,f),className:"ob-roda__campo",id:d,name:u,disabled:l,"aria-label":g["aria-label"]??(g["aria-labelledby"]?void 0:n),"aria-valuetext":h.escreve(y)}),(0,Pt.jsxs)("div",{...h.noDisco,className:"ob-roda__disco",children:[Bg.map((M,S)=>(0,Pt.jsx)("i",{className:"ob-roda__risco",style:M,"data-cheio":S<k?"":void 0,children:(0,Pt.jsx)("b",{style:{opacity:S===k?1:0}})},S)),(0,Pt.jsx)("span",{className:"ob-roda__sulco"}),(0,Pt.jsx)("span",{className:"ob-roda__borda",children:(0,Pt.jsx)("svg",{viewBox:"0 0 200 200",focusable:"false",children:(0,Pt.jsx)("path",{d:Fg})})}),(0,Pt.jsx)("span",{className:"ob-roda__aro"}),(0,Pt.jsx)("i",{className:"ob-roda__marca"}),(0,Pt.jsxs)("span",{className:"ob-roda__poco",children:[(0,Pt.jsx)("strong",{ref:A,"data-letras":N>7?"muitas":N>5?"seis":N>3?"quatro":void 0,children:b.texto}),n!=null&&(0,Pt.jsx)("small",{children:n})]}),(0,Pt.jsx)("span",{className:"ob-roda__ponta",children:C[0]}),(0,Pt.jsx)("span",{className:"ob-roda__ponta",children:C[1]})]})]})}var Pa=B(re(),1),co=B(U(),1),Hg=11,zo=14,Og=2,od=e=>Math.min(1,Math.max(0,e));function nd({target:e,label:t,tip:a,className:i,style:o,ref:r,...n}){let s=(0,Pa.useRef)(null),c=(0,Pa.useRef)(null),l=(0,Pa.useRef)(!1),[u,d]=(0,Pa.useState)(0),p=u>0?Math.floor(u/Hg)+1:0,m=Math.max(1,p-1);(0,Pa.useImperativeHandle)(r,()=>s.current);let f=()=>{let y=e.current,k=s.current;if(!y||!k)return;let A=y.scrollHeight-y.clientHeight,v=A>0?od(y.scrollTop/A):0,N=Math.round(v*m),M=a?.(v)??"";k.toggleAttribute("data-curta",y.scrollHeight<Og*y.clientHeight),k.setAttribute("aria-valuenow",String(Math.round(v*100))),k.setAttribute("aria-valuetext",M||Math.round(v*100)+"%"),k.style.setProperty("--aqui",(zo+N*u/m).toFixed(2)+"px"),c.current&&c.current.textContent!==M&&(c.current.textContent=M),k.querySelectorAll(".ob-rolagem__risco").forEach((S,L)=>{S.toggleAttribute("data-cheio",L<N),S.toggleAttribute("data-aqui",L===N)})},g=(0,Pa.useRef)(f);(0,Pa.useLayoutEffect)(()=>{g.current=f,f()}),(0,Pa.useLayoutEffect)(()=>{let y=e.current,k=s.current;if(!y)return;let A=()=>g.current(),v=new ResizeObserver(()=>{d(Math.max(0,k.clientHeight-2*zo)),A()}),N=()=>{for(let L of y.children)v.observe(L)},M=new MutationObserver(()=>{N(),A()});v.observe(k),v.observe(y),N(),M.observe(y,{childList:!0});let S=L=>{let E=y.scrollTop;y.scrollBy({top:L.deltaY*(L.deltaMode?16:1),behavior:"instant"}),y.scrollTop!==E&&L.preventDefault()};return y.addEventListener("scroll",A,{passive:!0}),k.addEventListener("wheel",S,{passive:!1}),()=>{v.disconnect(),M.disconnect(),y.removeEventListener("scroll",A),k.removeEventListener("wheel",S)}},[e]);let h=y=>{let k=e.current;k&&k.scrollTo({top:od(y)*(k.scrollHeight-k.clientHeight),behavior:"instant"})},b=y=>{let k=s.current.getBoundingClientRect();h(((y.clientY-k.top)/k.height*(u+2*zo)-zo)/u)},x=()=>{l.current=!1,s.current?.removeAttribute("data-pega")},C=y=>{let k=e.current;if(!k||y.altKey||y.ctrlKey||y.metaKey)return;let A=k.scrollHeight-k.clientHeight,v=k.clientHeight,N=k.scrollTop,M={ArrowDown:N+A/m,ArrowRight:N+A/m,ArrowUp:N-A/m,ArrowLeft:N-A/m,PageDown:N+v,PageUp:N-v,Home:0,End:A}[y.key];M===void 0||A<=0||(y.preventDefault(),h(M/A))};return(0,co.jsxs)("div",{...n,ref:s,className:["ob-rolagem",i].filter(Boolean).join(" "),style:o,role:"slider",tabIndex:0,"aria-label":t,"aria-orientation":"vertical","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":0,"data-curta":"",onKeyDown:C,onPointerDown:y=>{y.button||!u||(y.currentTarget.setPointerCapture(y.pointerId),l.current=!0,y.currentTarget.setAttribute("data-pega",""),b(y))},onPointerMove:y=>l.current&&b(y),onPointerUp:x,onPointerCancel:x,onLostPointerCapture:x,children:[Array.from({length:p},(y,k)=>(0,co.jsx)("i",{className:"ob-rolagem__risco",style:{top:zo+k*u/m},children:(0,co.jsx)("b",{})},k)),a&&(0,co.jsx)("span",{ref:c,className:"ob-rolagem__dica","aria-hidden":"true"})]})}var Ja=B(re(),1);var Je=B(U(),1),An=61,Vr=za/(An-1),rd={md:280,sm:208},qg=90,$g=Array.from({length:An},(e,t)=>{let a=(Qa+t*Vr)*Math.PI/180,i=o=>(100+o*Math.sin(a)).toFixed(2)+" "+(100-o*Math.cos(a)).toFixed(2);return"M"+i(92)+"L"+i(98)}).join(""),sd=e=>(0,Je.jsx)("svg",{...e,viewBox:"0 0 200 200",focusable:"false",children:(0,Je.jsx)("path",{d:$g})}),Wg=({nome:e,size:t=14})=>(0,Je.jsx)("svg",{width:t,height:t,viewBox:(Qo[e]??[0,0]).join(" ")+" 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:ut[e]?.()}),cd=e=>e>7?"muitas":e>5?"seis":e>3?"quatro":void 0;function ud({value:e,defaultValue:t,onChange:a,min:i=0,max:o=100,step:r=1,label:n,icon:s,detail:c,unit:l,format:u,off:d=!1,offText:p,size:m="md",disabled:f=!1,id:g,name:h,className:b,style:x,ref:C,...y}){ie();let k=Mn({value:e,defaultValue:t,onChange:a,min:i,max:o,step:r,format:u,salta:.6,folga:8,recolhido:d}),{inicio:A,disco:v,pontas:N,atual:M}=k,S=(0,Ja.useRef)(null),L=(0,Ja.useRef)(null),E=(0,Ja.useRef)(null),w=(0,Ja.useRef)(-1/0),R=(0,Ja.useRef)(A.pos),q=(0,Ja.useId)(),T=vo(n,s),z=vo(c),I=p??_("aui.arc.off"),F=Math.max(...N.map(W=>W.length)),O=(W,K,H)=>{let V=E.current,j=V.textContent,P=performance.now();if(j===W||(V.textContent=W,H===1/0||P-w.current<qg||typeof V.animate!="function"))return;w.current=P;for(let Y of V.parentNode.querySelectorAll("[data-copia]"))Y.remove();let $=V.cloneNode(!1),J=K?1:-1,Z={duration:260,easing:"cubic-bezier(0.22, 1, 0.36, 1)"};$.textContent=j,$.setAttribute("data-copia",""),V.parentNode.append($);let te=$.animate([{opacity:1,translate:"0 0",filter:"blur(0)"},{opacity:0,translate:`0 ${-55*J}%`,filter:"blur(4px)"}],{...Z,fill:"forwards"});te.onfinish=te.oncancel=()=>$.remove(),V.getAnimations().forEach(Y=>Y.cancel()),V.animate([{opacity:0,translate:`0 ${55*J}%`,filter:"blur(4px)"},{opacity:1,translate:"0 0",filter:"blur(0)"}],Z)};return k.desenha=W=>{if(!v.current)return!1;let K=Math.round(k.pos*(An-1)),H=v.current.style;return H.setProperty("--giro",(Qa+k.pos*za).toFixed(2)+"deg"),H.setProperty("--risco",(K*Vr).toFixed(2)+"deg"),L.current?.vai(k.pos*za/360),d||O(k.textoEm(k.pos),k.pos>R.current,W),R.current=k.pos,!1},(0,Ja.useLayoutEffect)(()=>{let W=rd[m]??rd.md,K=Xt([S.current],()=>({raio:W*.335,grosso:W*.025,centro:W/2}),{direto:!0,prende:!0,comeco:Qa});return L.current=K,K.vai(k.pos*za/360),()=>{K.fim(),L.current=null}},[m,k]),(0,Je.jsxs)("div",{className:["ob-arco",b].filter(Boolean).join(" "),"data-size":m,"data-off":d||void 0,style:x,children:[(0,Je.jsx)("input",{...y,...k.noCampo,ref:Cn(k.campo,C),className:"ob-arco__campo",id:g,name:h,disabled:f||d,"aria-label":y["aria-label"]??(y["aria-labelledby"]?void 0:n),"aria-valuetext":d?I:k.escreve(M)+(l??""),"aria-describedby":[y["aria-describedby"],c!=null&&q].filter(Boolean).join(" ")||void 0}),(0,Je.jsxs)("div",{...k.noDisco,className:"ob-arco__disco","data-parado":f&&!d||void 0,style:{"--giro":(Qa+A.pos*za).toFixed(2)+"deg","--risco":(Math.round(A.pos*(An-1))*Vr).toFixed(2)+"deg"},children:[(0,Je.jsx)("span",{className:"ob-arco__prato"}),(0,Je.jsx)(sd,{className:"ob-arco__riscos"}),(0,Je.jsx)(sd,{className:"ob-arco__riscos ob-arco__riscos--cheios"}),(0,Je.jsx)("i",{className:"ob-arco__ponta"}),(0,Je.jsx)("span",{className:"ob-arco__sulco"}),(0,Je.jsx)("span",{ref:S,className:"ob-arco__traco"}),(0,Je.jsxs)("span",{className:"ob-arco__meio",children:[(n!=null||s)&&(0,Je.jsxs)("span",{ref:T,className:"ob-arco__nome",children:[s&&(0,Je.jsx)(Wg,{nome:s}),n]}),(0,Je.jsxs)("span",{className:"ob-arco__valor",children:[(0,Je.jsxs)("span",{className:"ob-arco__ligado","data-letras":cd(F),children:[(0,Je.jsx)("span",{className:"ob-arco__numero",children:(0,Je.jsx)("strong",{ref:E,children:A.texto})}),l&&(0,Je.jsx)("small",{children:l})]}),(0,Je.jsx)("span",{className:"ob-arco__desligado","data-letras":cd(I.length),children:I})]}),c!=null&&(0,Je.jsx)("span",{ref:z,id:q,className:"ob-arco__nota",children:c})]}),(0,Je.jsx)("i",{className:"ob-arco__bola",children:(0,Je.jsx)("b",{})})]})]})}var uo=B(re(),1);var qa=B(U(),1),Vg={2:"ABC",3:"DEF",4:"GHI",5:"JKL",6:"MNO",7:"PQRS",8:"TUV",9:"WXYZ"},jg=140,Ug=450,Kg=80,jr={ArrowLeft:-1,ArrowRight:1,ArrowUp:-3,ArrowDown:3},ld=({nome:e})=>(0,qa.jsx)("svg",{className:"ob-icon",viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false",children:ut[e]()}),Ur=new WeakMap;function dd(e){clearTimeout(Ur.get(e)?.relogio),Ur.set(e,{desde:performance.now()}),e.dataset.funda=""}function pd(e){let t=Ur.get(e);t&&(t.relogio=setTimeout(()=>{delete e.dataset.funda},Math.max(0,jg-(performance.now()-t.desde))))}function md({value:e,defaultValue:t="",onChange:a,length:i,onComplete:o,letters:r=!0,action:n,disabled:s=!1,className:c,...l}){ie();let[u,d]=(0,uo.useState)(t),p=String((e!==void 0?e:u)??""),[m,f]=(0,uo.useState)(!1),[g]=(0,uo.useState)(()=>({dedos:new Map,feitas:new Set,repete:0})),h=i>=1?Math.floor(i):1/0,b=w=>{e===void 0&&d(w),f(!0),a?.(w),w.length===h&&w.length>p.length&&o?.(w)},x=w=>{s||(w==="acao"?n?.onClick?.():w==="apaga"?p&&b(p.slice(0,-1)):p.length<h&&b(p+w))};g.toca=x,(0,uo.useEffect)(()=>()=>clearTimeout(g.repete),[g]);let C=w=>w.target.closest("[data-tecla]"),y=w=>{dd(w),pd(w)},k=w=>{let R=C(w);if(!R||w.button!==0||s)return;g.dedos.set(w.pointerId,R),dd(R);let{tecla:q}=R.dataset;if(q==="acao"||(g.feitas.add(R),x(q),q!=="apaga"))return;let T=()=>{g.toca("apaga"),g.repete=setTimeout(T,Kg)};clearTimeout(g.repete),g.repete=setTimeout(T,Ug)},A=w=>{let R=g.dedos.get(w.pointerId);!R||w.type==="pointerout"&&R.contains(w.relatedTarget)||(g.dedos.delete(w.pointerId),R.dataset.tecla==="apaga"&&clearTimeout(g.repete),pd(R))},v=w=>{let R=C(w);!R||g.feitas.delete(R)&&w.detail>0||s||(w.detail===0&&y(R),x(R.dataset.tecla))},N=w=>{let R=C(w);w.preventDefault(),R&&!document.activeElement?.matches("input, textarea, [contenteditable]")&&R.focus({preventScroll:!0})},M=["1","2","3","4","5","6","7","8","9",n?"acao":null,"0","apaga"],S=w=>{if(w.ctrlKey||w.metaKey||w.altKey)return;let R=T=>w.currentTarget.querySelector(`[data-tecla="${T}"]`);if(jr[w.key]){w.preventDefault();let T=M.indexOf(C(w)?.dataset.tecla),z=T+jr[w.key],I=Math.abs(jr[w.key])===3||Math.floor(z/3)===Math.floor(T/3);T>=0&&I&&M[z]&&R(M[z]).focus();return}let q=/^[0-9]$/.test(w.key)?w.key:w.key==="Backspace"||w.key==="Delete"?"apaga":null;q&&(w.preventDefault(),!(s||w.repeat&&q!=="apaga")&&(y(R(q)),x(q)))},L=m?h===1/0?_("aui.otp.digits",{count:p.length}):_("aui.keypad.typed",{count:p.length,total:h}):"",E={acao:n?.label,apaga:_("aui.keypad.delete")};return(0,qa.jsxs)("div",{...l,role:"group",dir:"ltr","aria-label":l["aria-label"]??(l["aria-labelledby"]?void 0:_("aui.keypad.label")),className:["ob-teclado",c].filter(Boolean).join(" "),"data-disabled":s||void 0,onPointerDown:k,onPointerUp:A,onPointerCancel:A,onPointerOut:A,onMouseDown:N,onClick:v,onKeyDown:S,children:[M.map(w=>w===null?(0,qa.jsx)("span",{},"vaga"):(0,qa.jsxs)("button",{type:"button",className:"ob-teclado__tecla","data-tecla":w,"data-vazio":w==="apaga"&&!p||void 0,"aria-label":E[w],title:E[w],"aria-disabled":s||void 0,children:[w==="apaga"?(0,qa.jsx)(ld,{nome:"backspace"}):w==="acao"?typeof n.icon=="string"?(0,qa.jsx)(ld,{nome:n.icon}):n.icon:(0,qa.jsx)("b",{children:w}),r&&w>"0"&&w<="9"&&(0,qa.jsx)("small",{"aria-hidden":"true",children:Vg[w]??"\xA0"})]},w)),(0,qa.jsx)("span",{className:"ob-sr","aria-live":"polite",children:L})]})}var ga=B(re(),1);var Me=B(U(),1),Gg=()=>()=>{},Yg=()=>(0,ga.useSyncExternalStore)(Gg,()=>!1,()=>!0),Tn=864e5,Kr=3,Ii=e=>new Date(e*Tn),Pi=e=>Ii(e).toISOString().slice(0,10);function Gr(e){if(typeof e!="string"||!/^\d{4}-\d\d-\d\d$/.test(e))return null;let t=Date.parse(e+"T00:00:00Z")/Tn;return Number.isInteger(t)&&Pi(t)===e?t:null}var Xg=()=>{let e=new Date;return Math.round(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())/Tn)},Po=(e,t,a)=>{let i=Ii(e);return Date.UTC(i.getUTCFullYear(),i.getUTCMonth()+t,a)/Tn},Yr=(e,t)=>Math.min(Po(e,t,Ii(e).getUTCDate()),Po(e,t+1,0));function Zg(e,t){let a=Po(e,0,1),i=Po(e,1,0),o=a-(Ii(a).getUTCDay()-t+7)%7;return{primeiro:a,ultimo:i,inicio:o,semanas:Math.floor((i-o)/7)+1,linha:Math.floor((e-o)/7),coluna:(e-o)%7}}var fd=(e,t)=>e.charAt(0).toLocaleUpperCase(t)+e.slice(1),Xr=({nome:e})=>(0,Me.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:ut[e]()});function hd({value:e,defaultValue:t,onChange:a,view:i,defaultView:o="week",onViewChange:r,events:n=[],onAdd:s,addLabel:c,action:l,today:u,weekStart:d,className:p,style:m,"aria-label":f}){let g=ie(),h=Yg(),b=(0,ga.useRef)(null),x=(0,ga.useRef)(!1),[C,y]=(0,ga.useState)(t),[k,A]=(0,ga.useState)(o),v=Gr(u)??(h?null:Xg()),N=Gr(e)??Gr(C)??v,M=N??0,S=(i??k)==="month"?"month":"week",L=S==="month",E=d??(/^(pt|en)\b/.test(g)?0:1),{primeiro:w,ultimo:R,inicio:q,semanas:T,linha:z,coluna:I}=Zg(M,E),[F,O]=(0,ga.useState)(N),[W,K]=(0,ga.useState)(!1),[H,V]=(0,ga.useState)();F!==N&&(O(N),F!==null&&(K(!0),Po(F,0,1)!==w&&V(M>F?"frente":"tras")));let j=se=>{se!==N&&(e===void 0&&y(Pi(se)),a?.(Pi(se)))},P=se=>{x.current=!0,j(se)},$=se=>j(L?Yr(M,se):M+7*se);(0,ga.useLayoutEffect)(()=>{x.current&&b.current.querySelector(".ob-cal__botao[data-escolhido]")?.focus({preventScroll:!0}),x.current=!1},[N]);let J=se=>{if(se.altKey||se.ctrlKey||se.metaKey)return;let me=Ot(g)?-1:1,Ze={ArrowLeft:M-me,ArrowRight:M+me,ArrowUp:M-7,ArrowDown:M+7,Home:M-I,End:M-I+6,PageUp:Yr(M,-1),PageDown:Yr(M,1)}[se.key];Ze!==void 0&&(se.preventDefault(),P(Ze))},Z=(se,me)=>new Intl.DateTimeFormat(g,{timeZone:"UTC",...me}).format(Ii(se)),te=new Map;for(let se of n)te.set(se.date,[...te.get(se.date)??[],se]);let Y=[...te.get(Pi(M))??[]].sort((se,me)=>(se.time??"").localeCompare(me.time??"")),he=Y.length>Kr?Kr-1:Kr,Xe=Y.slice(0,he),rt=Y.length-Xe.length,oe=fd(Z(M,{month:"long",year:"numeric"}),g);return(0,Me.jsxs)("section",{ref:b,className:["ob-cal",p].filter(Boolean).join(" "),"aria-label":f??_("aui.cal.label"),"data-vaga":N===null||void 0,style:{"--semanas":L?T:1,"--linha":z,"--disco":L?z:0,"--coluna":I,"--itens":Math.max(1,Xe.length+(rt?1:0)),...m},children:[(0,Me.jsxs)("div",{className:"ob-cal__topo",children:[(0,Me.jsx)(Yi,{variant:"tray",size:"sm","aria-label":_("aui.cal.view"),value:S,onChange:se=>{i===void 0&&A(se),r?.(se)},options:[{value:"week",label:_("aui.cal.week")},{value:"month",label:_("aui.cal.month")}]}),(0,Me.jsxs)("div",{className:"ob-cal__acoes",children:[(0,Me.jsx)(bt,{variant:"secondary",className:"ob-cal__volta",icon:(0,Me.jsx)(Xr,{nome:"back"}),label:_(L?"aui.cal.prevMonth":"aui.cal.prevWeek"),onClick:()=>$(-1)}),(0,Me.jsx)(bt,{variant:"secondary",className:"ob-cal__segue",icon:(0,Me.jsx)(Xr,{nome:"back"}),label:_(L?"aui.cal.nextMonth":"aui.cal.nextWeek"),onClick:()=>$(1)}),l]})]}),(0,Me.jsxs)("time",{className:"ob-cal__data",dateTime:N===null?void 0:Pi(M),children:[(0,Me.jsx)("span",{className:"ob-cal__numero","data-entra":W||void 0,children:Ii(M).getUTCDate()},"n"+M)," ",(0,Me.jsxs)("span",{className:"ob-cal__nome","data-entra":W||void 0,children:[(0,Me.jsx)("strong",{children:fd(Z(M,{weekday:"long"}),g)})," ",(0,Me.jsx)("small",{children:oe})]},"d"+M)]}),(0,Me.jsxs)("div",{className:"ob-cal__sulco",role:"grid","aria-label":oe,onKeyDown:J,children:[(0,Me.jsx)("div",{className:"ob-cal__semana ob-cal__letras",role:"row",children:Array.from({length:7},(se,me)=>(0,Me.jsx)("span",{role:"columnheader","aria-label":Z(q+me,{weekday:"long"}),children:Z(q+me,{weekday:"narrow"})},me))}),(0,Me.jsxs)("div",{className:"ob-cal__janela",role:"rowgroup",children:[(0,Me.jsx)("span",{className:"ob-cal__disco","aria-hidden":"true"}),(0,Me.jsx)("div",{className:"ob-cal__dias",role:"presentation","data-entra":H,children:Array.from({length:T},(se,me)=>(0,Me.jsx)("div",{className:"ob-cal__semana",role:"row","data-fora":!L&&me!==z||void 0,children:Array.from({length:7},(Ze,Tt)=>{let Ie=q+me*7+Tt,Qe=te.get(Pi(Ie))?.length??0,Ht=Ie===N;return(0,Me.jsx)("div",{role:"gridcell","aria-selected":Ht,children:(0,Me.jsxs)("button",{type:"button",className:"ob-cal__botao",tabIndex:Ht?0:-1,onClick:()=>P(Ie),"data-escolhido":Ht||void 0,"data-outro":Ie<w||Ie>R||void 0,"aria-current":Ie===v?"date":void 0,"aria-label":[Z(Ie,{dateStyle:"full"}),Qe?_("aui.cal.events",{count:Qe}):""].filter(Boolean).join(", "),children:[Ii(Ie).getUTCDate(),Qe>0&&(0,Me.jsx)("span",{className:"ob-cal__pontos","aria-hidden":"true",children:Array.from({length:Math.min(3,Qe)},(Jt,ea)=>(0,Me.jsx)("i",{},ea))})]})},Tt)})},me))},w)]})]}),(0,Me.jsxs)("div",{className:"ob-cal__pe",children:[(0,Me.jsx)("div",{className:"ob-cal__agenda","aria-live":"polite",children:(0,Me.jsxs)("ul",{"data-entra":W||void 0,children:[Xe.map((se,me)=>(0,Me.jsxs)("li",{children:[se.time&&(0,Me.jsx)("time",{children:se.time}),(0,Me.jsx)("b",{children:se.title}),se.place&&(0,Me.jsx)("span",{children:se.place})]},se.id??me)),!Y.length&&(0,Me.jsx)("li",{children:(0,Me.jsx)("span",{children:_("aui.cal.empty")})}),rt>0&&(0,Me.jsx)("li",{children:(0,Me.jsx)("span",{children:_("aui.cal.more",{count:rt})})})]},M)}),s&&(0,Me.jsx)(bt,{variant:"primary",className:"ob-cal__mais",icon:(0,Me.jsx)(Xr,{nome:"plus"}),label:c??_("aui.cal.add"),onClick:()=>s(Pi(M))})]})]})}var Qg=1/3,gd=.5,bd=4,Jg=12,vd=24,eb=6,xd={duration:380,easing:"cubic-bezier(0.22, 1, 0.36, 1)"},tb="button, a, input, select, textarea, label, [role='button'], [contenteditable]",yd=e=>vd*(1-1/(1+e/(vd*2))),ab=e=>parseFloat(getComputedStyle(e).translate.split(" ")[1])||0;function ib(e){let t=e.previousElementSibling;for(;t&&!t.matches(".ob-scrim");)t=t.previousElementSibling;return t}function _d(e){for(let t of e?.getAnimations?.()??[])(t.animationName?/^ob-(folha-sobe|gaveta-cor)$/.test(t.animationName):t.id==="ob-folha")&&t.cancel()}var ze=null;function ob(e){ze.y=e,ze.folha.style.translate=`0 ${e}px`,ze.veu&&(ze.veu.style.opacity=String(1-Math.min(1,Math.max(0,e)/ze.altura)))}function Zr(e,t,a){let i=t?.style.opacity||"1";e.style.translate="",t&&(t.style.opacity="");let o=()=>{ze?.folha!==e&&e.removeAttribute("data-puxa")};if(pe()||!a||typeof e.animate!="function")return o();let r=e.animate([{translate:`0 ${a}px`},{translate:"0 0"}],{...xd,id:"ob-folha"});r.onfinish=o,t?.animate([{opacity:i},{opacity:1}],{...xd,id:"ob-folha"})}function nb({folha:e,veu:t,altura:a,y:i},o){let r=Math.max(1,a-i),n=Math.round(Math.min(260,Math.max(120,o>0?r/o:260))),s={ms:n,curva:`cubic-bezier(0.3, ${(.3*Math.min(2,Math.max(0,o)*n/r)).toFixed(3)}, 0.7, 0.9)`};Ki.set(e,s),Ki.set(t,s),t.click(),setTimeout(()=>{Ki.delete(e),Ki.delete(t),e.isConnected&&ze?.folha!==e&&Zr(e,t,i)},120)}function rb(e){if(ze||!e.isPrimary||e.button!==0)return;let t=e.target.closest?.(".ob-sheet"),a=t?.querySelector(":scope > .ob-sheet__grip");if(!a||t.closest("[data-copia]"))return;let i=e.target===a;if(!i&&(!a.nextElementSibling?.contains(e.target)||e.target.closest(tb)))return;let o=ib(t),r=t.getBoundingClientRect(),n=ab(t),s=o&&getComputedStyle(o).opacity;_d(t),_d(o),ze={id:e.pointerId,folha:t,veu:o,barra:a,naBarra:i,y:n,altura:t.offsetHeight,escala:r.height/t.offsetHeight||1,base:n,inicio:e.clientY,andou:!1,pontos:[[e.timeStamp,e.clientY]],podeFechar:!!o?.matches("button:not(:disabled)")},t.setAttribute("data-puxa",""),i&&a.setAttribute("data-toque",""),n&&(t.style.translate=`0 ${n}px`,o&&(o.style.opacity=s))}function sb(e){if(!ze||e.pointerId!==ze.id)return;let t=(e.clientY-ze.inicio)/ze.escala;if(!ze.andou){if(Math.abs(t)<bd)return;ze.andou=!0,ze.inicio+=Math.sign(t)*bd*ze.escala,ze.barra.setAttribute("data-toque","");try{ze.folha.setPointerCapture(ze.id)}catch{}}for(ze.pontos.push([e.timeStamp,e.clientY]);ze.pontos.length>2&&e.timeStamp-ze.pontos[0][0]>80;)ze.pontos.shift();let a=ze.base+(e.clientY-ze.inicio)/ze.escala;ob(a<0?pe()?0:-yd(-a):ze.podeFechar?a:pe()?0:yd(a))}function wd(e){if(!ze||e.pointerId!==ze.id)return;let t=ze;ze=null;let{folha:a,veu:i,barra:o,y:r}=t;if(setTimeout(()=>{ze?.barra!==o&&o.removeAttribute("data-toque")},t.andou?0:180),!a.isConnected)return;if(!t.andou){if(r||!t.naBarra||e.type!=="pointerup"||pe())return Zr(a,i,r);let d=a.animate([{translate:"0 0"},{translate:`0 ${eb}px`,offset:.35},{translate:"0 0"}],{duration:320,easing:"ease-out",id:"ob-folha"});d.onfinish=()=>{ze?.folha!==a&&a.removeAttribute("data-puxa")};return}let[n,s]=t.pontos[0],l=e.timeStamp-t.pontos.at(-1)[0]>80||e.timeStamp<=n?0:(t.pontos.at(-1)[1]-s)/t.escala/(e.timeStamp-n);e.type==="pointerup"&&t.podeFechar&&r>=Jg&&(l>=gd||r>=t.altura*Qg&&l>-gd)?nb(t,l):Zr(a,i,r)}typeof document=="object"&&!globalThis.__obFolha&&(globalThis.__obFolha=!0,document.addEventListener("pointerdown",rb),document.addEventListener("pointermove",sb,{passive:!0}),document.addEventListener("pointerup",wd),document.addEventListener("pointercancel",wd));var Ve=null,cb=(e,t,a)=>[...e.querySelectorAll(".ob-tab")].find(i=>{let o=i.getBoundingClientRect();return t>=o.left&&t<=o.right&&a>=o.top&&a<=o.bottom});function kd(e){if(Ve.aba===e&&Ve.quadro)return;if(Ve.aba=e,!e){Ve.quadro?.remove(),Ve.quadro=null;return}Ve.quadro||(Ve.quadro=document.createElement("div"),Ve.quadro.className="ob-aba-grande",Ve.quadro.setAttribute("aria-hidden","true"),Ve.barra.closest(".ob-app").append(Ve.quadro));let t=document.createElement("span");t.textContent=e.querySelector(".ob-tab__label")?.textContent??"",Ve.quadro.replaceChildren(e.querySelector(".ob-tab__icon svg").cloneNode(!0),t)}function Sn(){Ve&&(clearTimeout(Ve.espera),Ve.quadro?.remove(),Ve=null)}function ub(e){if(!e.isPrimary||e.button!==0)return;Sn();let t=e.target.closest?.('.ob-app[data-letra="grande"] .ob-tabbar .ob-tab');t&&(Ve={id:e.pointerId,barra:t.closest(".ob-tabbar"),x:e.clientX,y:e.clientY,aba:null,quadro:null,viu:!1},Ve.espera=setTimeout(()=>{Ve.viu=!0,kd(t)},500))}function lb(e){!Ve||e.pointerId!==Ve.id||(Ve.viu?kd(cb(Ve.barra,e.clientX,e.clientY)):Math.hypot(e.clientX-Ve.x,e.clientY-Ve.y)>10&&Sn())}function db(e){if(!Ve||e.pointerId!==Ve.id)return;let{viu:t,aba:a}=Ve;if(Sn(),!t)return;let i=o=>{o.isTrusted&&(o.preventDefault(),o.stopPropagation())};addEventListener("click",i,!0),setTimeout(()=>removeEventListener("click",i,!0),80),a?.click()}typeof document<"u"&&(addEventListener("pointerdown",ub,!0),addEventListener("pointermove",lb,!0),addEventListener("pointerup",db,!0),addEventListener("pointercancel",e=>{Ve?.id===e.pointerId&&Sn()},!0),addEventListener("contextmenu",e=>{e.target.closest?.('.ob-app[data-letra="grande"] .ob-tabbar')&&e.preventDefault()},!0));var pb=".ob-titlebar",mb=":scope > .ob-titlebar, :scope > * > .ob-titlebar",Qr=new Set,Jr=null,Io=null;function fb(){let e=[...document.getElementsByClassName("ob-etapa")].filter(i=>i.querySelector(":scope > .ob-etapa__rola")&&!i.closest("[data-copia]")).pop()??null;if(e===Jr)return;Qr.forEach(i=>{i.inert=!1}),Qr.clear();let t=Jr;if(Jr=e,!e){Io?.isConnected&&Io.focus({preventScroll:!0}),Io=null;return}t||(Io=document.activeElement===document.body?null:document.activeElement);for(let i=e;i.parentElement&&!i.matches(".ob-app")&&i.parentElement.closest(".ob");i=i.parentElement)for(let o of i.parentElement.children)o!==i&&!o.inert&&!o.hasAttribute("data-copia")&&!o.matches("style, script")&&!o.matches(pb)&&!o.querySelector(mb)&&(o.inert=!0,Qr.add(o));let a=e.querySelector(".ob-step");a&&Io&&(a.tabIndex=-1,a.focus({preventScroll:!0}))}typeof MutationObserver=="function"&&typeof document=="object"&&!globalThis.__obEtapa&&(globalThis.__obEtapa=new MutationObserver(fb),globalThis.__obEtapa.observe(document,{childList:!0,subtree:!0}));return Sd(hb);})();

window.BlipenUI = Object.assign({}, __BlipenUI);
