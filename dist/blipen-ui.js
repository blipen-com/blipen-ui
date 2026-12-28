/*!
 * Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE
 * Includes affectUI, Copyright (c) 2026 Florian Höller (adfects), and Hugeicons, Copyright (c) 2025 Hugeicons | MIT License: see THIRD_PARTY_NOTICES.md
 * The Blipen name and symbol are not covered by the license: see TRADEMARKS.md
 */
var __BlipenUI=(()=>{var Ru=Object.create;var bo=Object.defineProperty;var zu=Object.getOwnPropertyDescriptor;var Pu=Object.getOwnPropertyNames;var Iu=Object.getPrototypeOf,Du=Object.prototype.hasOwnProperty;var Rr=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(a){throw t=0,a}},Bu=(e,t)=>{for(var a in t)bo(e,a,{get:t[a],enumerable:!0})},zr=(e,t,a,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of Pu(t))!Du.call(e,o)&&o!==a&&bo(e,o,{get:()=>t[o],enumerable:!(i=zu(t,o))||i.enumerable});return e};var F=(e,t,a)=>(a=e!=null?Ru(Iu(e)):{},zr(t||!e||!e.__esModule?bo(a,"default",{value:e,enumerable:!0}):a,e)),Fu=e=>zr(bo({},"__esModule",{value:!0}),e);var le=Rr(Pr=>{var Hu=["Children","Component","Fragment","PureComponent","StrictMode","Suspense","cloneElement","createContext","createElement","createRef","forwardRef","isValidElement","lazy","memo","startTransition","useCallback","useContext","useDebugValue","useDeferredValue","useEffect","useId","useImperativeHandle","useInsertionEffect","useLayoutEffect","useMemo","useReducer","useRef","useState","useSyncExternalStore","useTransition","version"];Hu.forEach(function(e){Object.defineProperty(Pr,e,{enumerable:!0,get:function(){return window.React[e]}})})});var U=Rr(Ki=>{var Ir=new Set;function Ou(e){var t=e.href;if(typeof document<"u"&&!Ir.has(t)){Ir.add(t);var a=document.createElement("style");a.setAttribute("data-aui",t),a.textContent=Array.isArray(e.children)?e.children.join(""):String(e.children==null?"":e.children),document.head.appendChild(a)}return null}function un(e,t,a,i){var o=window.React;if(e==="style"&&t&&t.precedence&&t.href)return o.createElement(Ou,{href:t.href,children:t.children});var r={},n;for(var s in t)s==="children"?n=t[s]:r[s]=t[s];return a!==void 0&&(r.key=a),n===void 0?o.createElement(e,r):i&&Array.isArray(n)?o.createElement.apply(o,[e,r].concat(n)):o.createElement(e,r,n)}Object.defineProperty(Ki,"Fragment",{enumerable:!0,get:function(){return window.React.Fragment}});Ki.jsx=function(e,t,a){return un(e,t,a,!1)};Ki.jsxs=function(e,t,a){return un(e,t,a,!0)};Ki.jsxDEV=function(e,t,a){return un(e,t,a,Array.isArray(t&&t.children))}});var Yh={};Bu(Yh,{ActionButton:()=>il,AlertDialog:()=>Bd,ArcSlider:()=>bu,AskBar:()=>$c,Avatar:()=>Gi,AvatarGroup:()=>Wu,Badge:()=>nc,BlipenMark:()=>Un,Breadcrumb:()=>od,Button:()=>jn,Calendar:()=>ku,CallPanel:()=>Ml,Card:()=>yd,CardContent:()=>wd,CardFooter:()=>kd,CardHeader:()=>_d,Checkbox:()=>pc,CodeBlock:()=>Cd,CodeScanner:()=>Jl,ColorPicker:()=>pu,Conversation:()=>el,DayList:()=>Nl,DayStrip:()=>al,Dial:()=>yc,Dialog:()=>Xi,DockBar:()=>xl,DropdownMenu:()=>Wd,Dropzone:()=>hr,EmptyState:()=>rc,FeatureGrid:()=>ol,FileItem:()=>gr,FileUpload:()=>Xl,FlowChart:()=>cu,FormField:()=>dc,GoalGauge:()=>Hc,Icon:()=>Tt,IconButton:()=>ic,ItemMark:()=>hc,Kbd:()=>up,Keypad:()=>_u,Loading:()=>Yp,LocaleRoot:()=>xn,NavItem:()=>Nc,NextButton:()=>Gn,Notice:()=>nl,NotificationStack:()=>xp,NumberInput:()=>lc,OtpInput:()=>Pp,PeriodPicker:()=>bl,PermissionDial:()=>Do,PermissionFlow:()=>Cc,PermissionRow:()=>Xn,Popover:()=>An,PostCard:()=>Ql,PricingTable:()=>zc,ProgressBar:()=>vc,ProgressTracker:()=>xc,QrCode:()=>ml,RankBars:()=>Oc,ReorderList:()=>Pl,RowActions:()=>kl,ScrollArea:()=>Wp,ScrollSelect:()=>mu,SegmentedControl:()=>Pi,Select:()=>cc,Separator:()=>Kp,ShareChart:()=>ru,Skeleton:()=>Ln,Spinner:()=>Kn,StageFunnel:()=>qc,StatCard:()=>Ic,StepDots:()=>Zn,Switch:()=>Rn,TabItem:()=>Fo,TagInput:()=>uc,TextArea:()=>sc,TextField:()=>mc,ThemeSwitch:()=>_c,TimeRange:()=>zl,TimedRequest:()=>Cl,ToggleGroup:()=>fc,Tooltip:()=>oc,TreeView:()=>kc,TrendChart:()=>Fc,VoiceBar:()=>Jc,VoiceDial:()=>Qc,WalletCard:()=>iu,addMessages:()=>bn,formatNumber:()=>ye,getLocale:()=>Ke,getLocales:()=>gn,iconNames:()=>ac,isRtl:()=>Gt,matchLocale:()=>si,setLocale:()=>hn,t:()=>y,trocaTema:()=>Li,useLocale:()=>re});var Mi=F(le(),1),fn=F(U(),1),Ni={"pt-BR":{"aui.optional":"Opcional","aui.clear":"Limpar","aui.showPassword":"Mostrar senha","aui.hidePassword":"Ocultar senha","aui.copy":"Copiar","aui.copied":"Copiado","aui.copyCode":"Copiar c\xF3digo","aui.code":"C\xF3digo","aui.codeRegion":"{label}, c\xF3digo","aui.close":"Fechar","aui.confirm":"Confirmar","aui.cancel":"Cancelar","aui.nothingHere":"Nada por aqui ainda","aui.loading":"Carregando","aui.noValue":"sem valor","aui.trend.empty":"Ainda n\xE3o h\xE1 valores","aui.trend.current":"Atual","aui.trend.previous":"Anterior","aui.change.up":"subiu {amount}","aui.change.down":"caiu {amount}","aui.change.same":"sem mudan\xE7a","aui.goal.of":"{percent} da meta","aui.goal.name":"Meta","aui.goal.left":{one:"Falta {amount}",other:"Faltam {amount}"},"aui.goal.met":"Meta batida","aui.goal.over":"{amount} acima da meta","aui.funnel.loss":"Maior perda:","aui.funnel.step":"de {from} para {to}","aui.funnel.pass":"{percent} passam para a pr\xF3xima etapa","aui.ask.label":"Fa\xE7a um pedido","aui.ask.placeholder":"O que voc\xEA quer ver?","aui.ask.send":"Enviar pedido","aui.ask.thinking":"Pensando no pedido","aui.ask.review":"O que vai mudar","aui.ask.becomes":"passa a ser","aui.ask.apply":"Aplicar","aui.ask.discard":"Descartar","aui.ask.undo":"Desfazer","aui.ask.done":"Pronto","aui.ask.nothing":"Nada precisa mudar.","aui.ask.failed":"N\xE3o deu certo agora. Tente de novo.","aui.dictate":"Ditar","aui.dictate.stop":"Parar de ditar","aui.voice.idle":"Pronto","aui.voice.listening":"Ouvindo","aui.voice.thinking":"Pensando","aui.voice.speaking":"Falando","aui.voice.start":"Falar com o assistente","aui.voice.stop":"Parar de ouvir","aui.voice.hush":"Parar a resposta","aui.voice.hint":"Toque e diga o que precisa","aui.chat.label":"Conversa","aui.chat.message":"Mensagem","aui.chat.placeholder":"Escreva uma mensagem","aui.chat.send":"Enviar mensagem","aui.chat.waiting":"Escrevendo","aui.chat.mine":"Voc\xEA:","aui.chat.theirs":"Resposta:","aui.chat.failed":"A mensagem n\xE3o foi enviada. Tente de novo.","aui.day.in":"{name} em {time}","aui.day.changed":"{name} mudou: {was} {time}","aui.day.done":"Nada mais por hoje","aui.day.past":"j\xE1 passou","aui.action.retry":"Tentar de novo","aui.period.choose":"Escolha o m\xEAs","aui.period.prevYear":"Ano anterior","aui.period.nextYear":"Pr\xF3ximo ano","aui.period.months":"Meses de {year}","aui.dock.create":"Criar","aui.row.actions":"A\xE7\xF5es: {name}","aui.call.ringing":"Chamando","aui.call.talking":"Em chamada","aui.call.ended":"Chamada encerrada","aui.call.declined":"Chamada recusada","aui.call.answer":"Atender","aui.call.decline":"Recusar","aui.call.hangUp":"Desligar","aui.call.mic":"Microfone","aui.call.muted":"Sem som","aui.call.mute":"Desligar o microfone","aui.call.speaker":"Alto-falante","aui.timed.left":{one:"Falta {count} segundo",other:"Faltam {count} segundos"},"aui.timed.expired":"O prazo acabou","aui.range.start":"Come\xE7a","aui.range.end":"Termina","aui.range.hour":"{hour}h","aui.order.place":"{n}\xBA","aui.order.at":"{name}: {place}\xBA de {total}","aui.order.move":"Mover {name}, {place}\xBA lugar. Use as setas","aui.scan.hint":"Aponte para o c\xF3digo","aui.scan.found":"C\xF3digo lido","aui.scan.type":"Digitar o c\xF3digo","aui.scan.blocked":"A c\xE2mera est\xE1 desligada para este app","aui.scan.blockedText":"Ligue a c\xE2mera nos ajustes do aparelho.","aui.scan.blockedType":"Ligue a c\xE2mera nos ajustes do aparelho ou digite o c\xF3digo.","aui.scan.settings":"Abrir ajustes","aui.post.pinned":"Fixado","aui.post.like":{one:"Curtir, {count} curtida",other:"Curtir, {count} curtidas"},"aui.post.comments":{one:"{count} coment\xE1rio",other:"{count} coment\xE1rios"},"aui.post.copyLink":"Copiar o link","aui.post.linkCopied":"Link copiado","aui.post.linkFailed":"N\xE3o copiou","aui.post.noComments":"Ningu\xE9m comentou ainda.","aui.post.commentOn":"Comentar em {title}","aui.post.write":"Escreva um coment\xE1rio","aui.post.writeReply":"Escreva sua resposta","aui.post.send":"Enviar coment\xE1rio","aui.post.sendReply":"Enviar resposta","aui.post.failed":"O coment\xE1rio n\xE3o foi enviado. Tente de novo.","aui.post.reply":"Responder","aui.post.replyTo":"Responder a {name}","aui.post.replyingTo":"Respondendo a {name}","aui.post.inReplyTo":"Em resposta a {name}","aui.post.cancelReply":"Cancelar a resposta","aui.post.showReplies":{one:"Ver {count} resposta",other:"Ver {count} respostas"},"aui.post.hideReplies":{one:"Ocultar resposta",other:"Ocultar respostas"},"aui.post.delete":"Apagar seu coment\xE1rio","aui.post.deleted":"Coment\xE1rio apagado","aui.post.photos":{one:"{count} foto",other:"{count} fotos"},"aui.post.photo":"Foto {n} de {total}","aui.post.photoOpen":"Abrir a foto {n} de {total}: {name}","aui.post.photoPrev":"Foto anterior","aui.post.photoNext":"Pr\xF3xima foto","aui.wallet.cards":"Cart\xF5es","aui.wallet.ending":"final","aui.wallet.expires":"validade","aui.wallet.bill":"Fatura atual","aui.wallet.used":"{percent} do limite","aui.wallet.free":"{amount} livres","aui.share.others":"Outros","aui.share.of":"{amount} de {total}","aui.flow.in":"Entrou","aui.flow.out":"Saiu","aui.flow.had":"Tinha","aui.flow.has":"Ficou","aui.flow.left":"Sobrou em {name}","aui.flow.short":"Faltou em {name}","aui.flow.even":"Empatou em {name}","aui.flow.leftPart":"{percent} do que entrou","aui.flow.shortPart":"Saiu {percent} a mais do que entrou","aui.flow.balance":"O que sobrou ou faltou","aui.flow.periods":"Per\xEDodos","aui.flow.prev":"Per\xEDodo anterior","aui.flow.next":"Pr\xF3ximo per\xEDodo","aui.flow.more":"Terminou com {amount} a mais do que tinha.","aui.flow.less":"Terminou com {amount} a menos do que tinha.","aui.flow.same":"Terminou com o mesmo que tinha.","aui.color.label":"Cor","aui.color.hue":"Tom","aui.color.light":"Claridade","aui.color.names":"vermelho,laranja,amarelo,verde-lim\xE3o,verde,verde-\xE1gua,ciano,azul-claro,azul,violeta,magenta,rosa","aui.choose":"Escolha\u2026","aui.breadcrumb":"Caminho","aui.showMoreCrumbs":{one:"Mostrar mais {count} n\xEDvel",other:"Mostrar mais {count} n\xEDveis"},"aui.moreCrumbs":"Mais n\xEDveis","aui.notifications":"Notifica\xE7\xF5es","aui.dismiss":"Dispensar: {title}","aui.increase":"Aumentar","aui.decrease":"Diminuir","aui.otp.error":"Esse c\xF3digo n\xE3o funcionou. Tente de novo.","aui.otp.errorShort":"Esse c\xF3digo n\xE3o funcionou","aui.otp.verified":"Verificado","aui.otp.label":"C\xF3digo de verifica\xE7\xE3o","aui.otp.verifying":"Verificando o c\xF3digo","aui.otp.canResend":"Voc\xEA j\xE1 pode reenviar o c\xF3digo","aui.otp.newCode":"Um novo c\xF3digo est\xE1 a caminho","aui.otp.digits":{one:"{count} d\xEDgito",other:"{count} d\xEDgitos"},"aui.otp.characters":{one:"{count} caractere",other:"{count} caracteres"},"aui.otp.didntGet":"N\xE3o recebeu o c\xF3digo?","aui.otp.resendIn":"Reenviar em","aui.otp.resend":"Reenviar c\xF3digo","aui.keypad.label":"Teclado num\xE9rico","aui.keypad.delete":"Apagar","aui.keypad.typed":"{count} de {total} d\xEDgitos","aui.gettingStarted":"Primeiros passos","aui.progressDone":"{count} de {total} conclu\xEDdos","aui.price.plans":"Planos","aui.price.period":"Cobran\xE7a","aui.price.month":"Mensal","aui.price.year":"Anual","aui.price.perMonth":"/m\xEAs","aui.price.perMonthLong":"por m\xEAs","aui.price.save":"Economize {percent}","aui.price.saves":"economia de {amount}","aui.price.billedMonth":"Cobran\xE7a mensal","aui.price.billedYear":"Cobran\xE7a anual","aui.price.seats":"Pessoas","aui.price.seatsCount":{one:"{count} pessoa",other:"{count} pessoas"},"aui.price.choose":"Escolher {plan}","aui.price.go":"Ver o plano {plan}","aui.price.welcome":"Boas-vindas ao plano {plan}","aui.price.back":"Ver os planos","aui.arc.off":"Desligado","aui.cal.label":"Calend\xE1rio","aui.cal.view":"Ver por","aui.cal.week":"Semana","aui.cal.month":"M\xEAs","aui.cal.prevWeek":"Semana anterior","aui.cal.nextWeek":"Pr\xF3xima semana","aui.cal.prevMonth":"M\xEAs anterior","aui.cal.nextMonth":"Pr\xF3ximo m\xEAs","aui.cal.add":"Adicionar neste dia","aui.cal.empty":"Nada marcado","aui.cal.events":{one:"{count} compromisso",other:"{count} compromissos"},"aui.cal.more":"mais {count}","aui.file.title":"Enviar arquivos","aui.file.help":"Arraste ou escolha no aparelho","aui.file.count":{one:"{count} arquivo \xB7 adicione mais quando quiser",other:"{count} arquivos \xB7 adicione mais quando quiser"},"aui.file.drop":"Solte arquivos aqui","aui.file.orPick":"ou escolha no aparelho","aui.file.pick":"Escolher arquivos","aui.file.release":"Solte para enviar","aui.file.upTo":"at\xE9 {size}","aui.file.images":"imagens","aui.file.videos":"v\xEDdeos","aui.file.audio":"\xE1udio","aui.file.badType":"{name} n\xE3o entra aqui. Envie {types}.","aui.file.tooBig":"{name} \xE9 grande demais. O limite \xE9 {size}.","aui.file.onlyOne":"S\xF3 cabe um arquivo aqui. Escolha um de cada vez.","aui.file.rejected":{one:"{count} arquivo n\xE3o entrou. Confira o tipo e o tamanho.",other:"{count} arquivos n\xE3o entraram. Confira o tipo e o tamanho."},"aui.file.waiting":"Na fila","aui.file.uploading":"Enviando","aui.file.sent":"{sent} de {total}","aui.file.left":{one:"falta {time}",other:"faltam {time}"},"aui.file.done":"Enviado","aui.file.failed":"N\xE3o foi enviado","aui.file.open":"Ver: {name}","aui.file.cancel":"Cancelar: {name}","aui.file.remove":"Remover: {name}","aui.file.retry":"Tentar de novo: {name}","aui.file.finish":"Concluir","aui.file.allDone":"Tudo enviado","aui.step":"Etapa {step} de {total}","aui.perm.label":"Permiss\xF5es","aui.perm.allowed":"Permitido","aui.perm.notAllowed":"N\xE3o permitido","aui.perm.waiting":"Aguardando\u2026","aui.perm.skip":"Pular","aui.perm.next":"Continuar","aui.perm.finish":"Concluir","aui.perm.done":"Conclu\xEDdo","aui.perm.allSet":"Tudo pronto","aui.tag.add":"Adicionar\u2026","aui.tag.addMore":"Adicionar mais\u2026","aui.tag.upTo":"No m\xE1ximo {max} de cada vez.","aui.tag.added":"Adicionado: {tag}","aui.tag.addedMany":"{count} adicionados","aui.tag.removed":"Removido: {tag}","aui.tag.remove":"Remover: {tag}","aui.lessRoom":"Menos espa\xE7o","aui.moreRoom":"Mais espa\xE7o","aui.empty":"Vazio","aui.avatar.more":"mais {count}","aui.avatar.online":"online","aui.avatar.away":"ausente","aui.avatar.busy":"ocupado"},en:{"aui.optional":"Optional","aui.clear":"Clear","aui.showPassword":"Show password","aui.hidePassword":"Hide password","aui.copy":"Copy","aui.copied":"Copied","aui.copyCode":"Copy code","aui.code":"Code","aui.codeRegion":"{label}, code","aui.close":"Close","aui.confirm":"Confirm","aui.cancel":"Cancel","aui.nothingHere":"Nothing here yet","aui.loading":"Loading","aui.noValue":"no value","aui.trend.empty":"No values yet","aui.trend.current":"Current","aui.trend.previous":"Previous","aui.change.up":"up {amount}","aui.change.down":"down {amount}","aui.change.same":"no change","aui.goal.of":"{percent} of goal","aui.goal.name":"Goal","aui.goal.left":"{amount} to go","aui.goal.met":"Goal reached","aui.goal.over":"{amount} over goal","aui.funnel.loss":"Biggest drop:","aui.funnel.step":"from {from} to {to}","aui.funnel.pass":"{percent} move on to the next stage","aui.ask.label":"Ask for something","aui.ask.placeholder":"What do you want to see?","aui.ask.send":"Send request","aui.ask.thinking":"Working on your request","aui.ask.review":"What will change","aui.ask.becomes":"becomes","aui.ask.apply":"Apply","aui.ask.discard":"Discard","aui.ask.undo":"Undo","aui.ask.done":"Done","aui.ask.nothing":"Nothing needs to change.","aui.ask.failed":"That didn't work. Try again.","aui.dictate":"Dictate","aui.dictate.stop":"Stop dictating","aui.voice.idle":"Ready","aui.voice.listening":"Listening","aui.voice.thinking":"Thinking","aui.voice.speaking":"Speaking","aui.voice.start":"Talk to the assistant","aui.voice.stop":"Stop listening","aui.voice.hush":"Stop the answer","aui.voice.hint":"Tap and say what you need","aui.chat.label":"Conversation","aui.chat.message":"Message","aui.chat.placeholder":"Write a message","aui.chat.send":"Send message","aui.chat.waiting":"Typing","aui.chat.mine":"You:","aui.chat.theirs":"Reply:","aui.chat.failed":"The message was not sent. Try again.","aui.day.in":"{name} in {time}","aui.day.changed":"{name} changed: {was} {time}","aui.day.done":"Nothing else today","aui.day.past":"already past","aui.action.retry":"Try again","aui.period.choose":"Choose a month","aui.period.prevYear":"Previous year","aui.period.nextYear":"Next year","aui.period.months":"Months of {year}","aui.dock.create":"Create","aui.row.actions":"Actions: {name}","aui.call.ringing":"Ringing","aui.call.talking":"On a call","aui.call.ended":"Call ended","aui.call.declined":"Call declined","aui.call.answer":"Answer","aui.call.decline":"Decline","aui.call.hangUp":"Hang up","aui.call.mic":"Mic","aui.call.muted":"Muted","aui.call.mute":"Mute the mic","aui.call.speaker":"Speaker","aui.timed.left":{one:"{count} second left",other:"{count} seconds left"},"aui.timed.expired":"Time's up","aui.range.start":"Starts","aui.range.end":"Ends","aui.range.hour":"{hour}","aui.order.place":"{n}","aui.order.at":"{name}: {place} of {total}","aui.order.move":"Move {name}, position {place}. Use the arrow keys","aui.scan.hint":"Point at the code","aui.scan.found":"Code scanned","aui.scan.type":"Type the code","aui.scan.blocked":"The camera is off for this app","aui.scan.blockedText":"Turn the camera on in your device settings.","aui.scan.blockedType":"Turn the camera on in your device settings, or type the code.","aui.scan.settings":"Open settings","aui.post.pinned":"Pinned","aui.post.like":{one:"Like, {count} like",other:"Like, {count} likes"},"aui.post.comments":{one:"{count} comment",other:"{count} comments"},"aui.post.copyLink":"Copy link","aui.post.linkCopied":"Link copied","aui.post.linkFailed":"Couldn't copy","aui.post.noComments":"No comments yet.","aui.post.commentOn":"Comment on {title}","aui.post.write":"Write a comment","aui.post.writeReply":"Write your reply","aui.post.send":"Send comment","aui.post.sendReply":"Send reply","aui.post.failed":"Your comment wasn't sent. Try again.","aui.post.reply":"Reply","aui.post.replyTo":"Reply to {name}","aui.post.replyingTo":"Replying to {name}","aui.post.inReplyTo":"In reply to {name}","aui.post.cancelReply":"Cancel reply","aui.post.showReplies":{one:"Show {count} reply",other:"Show {count} replies"},"aui.post.hideReplies":{one:"Hide reply",other:"Hide replies"},"aui.post.delete":"Delete your comment","aui.post.deleted":"Comment deleted","aui.post.photos":{one:"{count} photo",other:"{count} photos"},"aui.post.photo":"Photo {n} of {total}","aui.post.photoOpen":"Open photo {n} of {total}: {name}","aui.post.photoPrev":"Previous photo","aui.post.photoNext":"Next photo","aui.wallet.cards":"Cards","aui.wallet.ending":"ending in","aui.wallet.expires":"expires","aui.wallet.bill":"Current bill","aui.wallet.used":"{percent} of the limit","aui.wallet.free":"{amount} left","aui.share.others":"Other","aui.share.of":"{amount} of {total}","aui.flow.in":"In","aui.flow.out":"Out","aui.flow.had":"Start","aui.flow.has":"End","aui.flow.left":"Left over in {name}","aui.flow.short":"Short in {name}","aui.flow.even":"Even in {name}","aui.flow.leftPart":"{percent} of what came in","aui.flow.shortPart":"{percent} more went out than came in","aui.flow.balance":"What was left or short","aui.flow.periods":"Periods","aui.flow.prev":"Previous period","aui.flow.next":"Next period","aui.flow.more":"Ended with {amount} more than at the start.","aui.flow.less":"Ended with {amount} less than at the start.","aui.flow.same":"Ended with the same as at the start.","aui.color.label":"Color","aui.color.hue":"Hue","aui.color.light":"Lightness","aui.color.names":"red,orange,yellow,lime,green,mint,cyan,sky blue,blue,violet,magenta,pink","aui.choose":"Choose\u2026","aui.breadcrumb":"Breadcrumb","aui.showMoreCrumbs":{one:"Show {count} more crumb",other:"Show {count} more crumbs"},"aui.moreCrumbs":"More crumbs","aui.notifications":"Notifications","aui.dismiss":"Dismiss: {title}","aui.increase":"Increase","aui.decrease":"Decrease","aui.otp.error":"That code didn't work. Try again.","aui.otp.errorShort":"That code didn't work","aui.otp.verified":"Verified","aui.otp.label":"Verification code","aui.otp.verifying":"Verifying code","aui.otp.canResend":"You can resend the code now","aui.otp.newCode":"A new code is on its way","aui.otp.digits":{one:"{count} digit",other:"{count} digits"},"aui.otp.characters":{one:"{count} character",other:"{count} characters"},"aui.otp.didntGet":"Didn't get a code?","aui.otp.resendIn":"Resend in","aui.otp.resend":"Resend code","aui.keypad.label":"Number pad","aui.keypad.delete":"Delete","aui.keypad.typed":"{count} of {total} digits","aui.gettingStarted":"Getting started","aui.progressDone":"{count} of {total} done","aui.price.plans":"Plans","aui.price.period":"Billing","aui.price.month":"Monthly","aui.price.year":"Yearly","aui.price.perMonth":"/mo","aui.price.perMonthLong":"per month","aui.price.save":"Save {percent}","aui.price.saves":"save {amount}","aui.price.billedMonth":"Billed monthly","aui.price.billedYear":"Billed yearly","aui.price.seats":"Seats","aui.price.seatsCount":{one:"{count} seat",other:"{count} seats"},"aui.price.choose":"Choose {plan}","aui.price.go":"See the {plan} plan","aui.price.welcome":"Welcome to {plan}","aui.price.back":"See the plans","aui.arc.off":"Off","aui.cal.label":"Calendar","aui.cal.view":"View by","aui.cal.week":"Week","aui.cal.month":"Month","aui.cal.prevWeek":"Previous week","aui.cal.nextWeek":"Next week","aui.cal.prevMonth":"Previous month","aui.cal.nextMonth":"Next month","aui.cal.add":"Add to this day","aui.cal.empty":"Nothing planned","aui.cal.events":{one:"{count} event",other:"{count} events"},"aui.cal.more":"{count} more","aui.file.title":"Upload files","aui.file.help":"Drag and drop or browse your device","aui.file.count":{one:"{count} file \xB7 add more anytime",other:"{count} files \xB7 add more anytime"},"aui.file.drop":"Drop files here","aui.file.orPick":"or browse your device","aui.file.pick":"Choose files","aui.file.release":"Release to upload","aui.file.upTo":"up to {size}","aui.file.images":"images","aui.file.videos":"videos","aui.file.audio":"audio","aui.file.badType":"{name} can't go here. Send {types}.","aui.file.tooBig":"{name} is too big. The limit is {size}.","aui.file.onlyOne":"Only one file fits here. Choose one at a time.","aui.file.rejected":{one:"{count} file was left out. Check its type and size.",other:"{count} files were left out. Check their type and size."},"aui.file.waiting":"Waiting","aui.file.uploading":"Uploading","aui.file.sent":"{sent} of {total}","aui.file.left":"{time} left","aui.file.done":"Uploaded","aui.file.failed":"Not uploaded","aui.file.open":"View: {name}","aui.file.cancel":"Cancel: {name}","aui.file.remove":"Remove: {name}","aui.file.retry":"Try again: {name}","aui.file.finish":"Done","aui.file.allDone":"All files uploaded","aui.step":"Step {step} of {total}","aui.perm.label":"Permissions","aui.perm.allowed":"Allowed","aui.perm.notAllowed":"Not allowed","aui.perm.waiting":"Waiting\u2026","aui.perm.skip":"Skip","aui.perm.next":"Continue","aui.perm.finish":"Finish","aui.perm.done":"All done","aui.perm.allSet":"You\u2019re all set","aui.tag.add":"Add\u2026","aui.tag.addMore":"Add more\u2026","aui.tag.upTo":"Up to {max} at a time.","aui.tag.added":"Added: {tag}","aui.tag.addedMany":"{count} added","aui.tag.removed":"Removed: {tag}","aui.tag.remove":"Remove: {tag}","aui.lessRoom":"Less room","aui.moreRoom":"More room","aui.empty":"Empty","aui.avatar.more":"{count} more","aui.avatar.online":"online","aui.avatar.away":"away","aui.avatar.busy":"busy"},es:{"aui.optional":"Opcional","aui.clear":"Borrar","aui.showPassword":"Mostrar contrase\xF1a","aui.hidePassword":"Ocultar contrase\xF1a","aui.copy":"Copiar","aui.copied":"Copiado","aui.copyCode":"Copiar c\xF3digo","aui.code":"C\xF3digo","aui.codeRegion":"{label}, c\xF3digo","aui.close":"Cerrar","aui.confirm":"Confirmar","aui.cancel":"Cancelar","aui.nothingHere":"Todav\xEDa no hay nada aqu\xED","aui.loading":"Cargando","aui.noValue":"sin valor","aui.trend.empty":"Todav\xEDa no hay valores","aui.trend.current":"Actual","aui.trend.previous":"Anterior","aui.change.up":"subi\xF3 {amount}","aui.change.down":"baj\xF3 {amount}","aui.change.same":"sin cambios","aui.goal.of":"{percent} del objetivo","aui.goal.name":"Objetivo","aui.goal.left":{one:"Falta {amount}",other:"Faltan {amount}"},"aui.goal.met":"Objetivo cumplido","aui.goal.over":"{amount} por encima del objetivo","aui.funnel.loss":"Mayor p\xE9rdida:","aui.funnel.step":"de {from} a {to}","aui.funnel.pass":"{percent} pasan a la siguiente etapa","aui.ask.label":"Haz una petici\xF3n","aui.ask.placeholder":"\xBFQu\xE9 quieres ver?","aui.ask.send":"Enviar petici\xF3n","aui.ask.thinking":"Preparando la respuesta","aui.ask.review":"Qu\xE9 va a cambiar","aui.ask.becomes":"pasa a ser","aui.ask.apply":"Aplicar","aui.ask.discard":"Descartar","aui.ask.undo":"Deshacer","aui.ask.done":"Listo","aui.ask.nothing":"No hace falta cambiar nada.","aui.ask.failed":"No ha funcionado. Int\xE9ntalo de nuevo.","aui.dictate":"Dictar","aui.dictate.stop":"Dejar de dictar","aui.voice.idle":"Listo","aui.voice.listening":"Escuchando","aui.voice.thinking":"Pensando","aui.voice.speaking":"Hablando","aui.voice.start":"Hablar con el asistente","aui.voice.stop":"Dejar de escuchar","aui.voice.hush":"Detener la respuesta","aui.voice.hint":"Toca y di qu\xE9 necesitas","aui.chat.label":"Conversaci\xF3n","aui.chat.message":"Mensaje","aui.chat.placeholder":"Escribe un mensaje","aui.chat.send":"Enviar mensaje","aui.chat.waiting":"Escribiendo","aui.chat.mine":"T\xFA:","aui.chat.theirs":"Respuesta:","aui.chat.failed":"El mensaje no se ha enviado. Int\xE9ntalo de nuevo.","aui.day.in":"{name} en {time}","aui.day.changed":"{name} cambi\xF3: {was} {time}","aui.day.done":"Nada m\xE1s por hoy","aui.day.past":"ya pas\xF3","aui.action.retry":"Reintentar","aui.period.choose":"Elige el mes","aui.period.prevYear":"A\xF1o anterior","aui.period.nextYear":"A\xF1o siguiente","aui.period.months":"Meses de {year}","aui.dock.create":"Crear","aui.row.actions":"Acciones: {name}","aui.call.ringing":"Llamando","aui.call.talking":"En llamada","aui.call.ended":"Llamada finalizada","aui.call.declined":"Llamada rechazada","aui.call.answer":"Responder","aui.call.decline":"Rechazar","aui.call.hangUp":"Colgar","aui.call.mic":"Micr\xF3fono","aui.call.muted":"Silenciado","aui.call.mute":"Silenciar el micr\xF3fono","aui.call.speaker":"Altavoz","aui.timed.left":{one:"Queda {count} segundo",other:"Quedan {count} segundos"},"aui.timed.expired":"Se acab\xF3 el tiempo","aui.range.start":"Empieza","aui.range.end":"Termina","aui.range.hour":"{hour} h","aui.order.place":"{n}.\xBA","aui.order.at":"{name}: {place} de {total}","aui.order.move":"Mover {name}, posici\xF3n {place}. Usa las flechas","aui.scan.hint":"Apunta al c\xF3digo","aui.scan.found":"C\xF3digo le\xEDdo","aui.scan.type":"Escribir el c\xF3digo","aui.scan.blocked":"La c\xE1mara est\xE1 desactivada para esta app","aui.scan.blockedText":"Activa la c\xE1mara en los ajustes del dispositivo.","aui.scan.blockedType":"Activa la c\xE1mara en los ajustes del dispositivo o escribe el c\xF3digo.","aui.scan.settings":"Abrir ajustes","aui.post.pinned":"Fijado","aui.post.like":{one:"Me gusta, {count} persona",other:"Me gusta, {count} personas"},"aui.post.comments":{one:"{count} comentario",other:"{count} comentarios"},"aui.post.copyLink":"Copiar enlace","aui.post.linkCopied":"Enlace copiado","aui.post.linkFailed":"No se copi\xF3","aui.post.noComments":"A\xFAn no hay comentarios.","aui.post.commentOn":"Comentar en {title}","aui.post.write":"Escribe un comentario","aui.post.writeReply":"Escribe tu respuesta","aui.post.send":"Enviar comentario","aui.post.sendReply":"Enviar respuesta","aui.post.failed":"No se envi\xF3 el comentario. Int\xE9ntalo de nuevo.","aui.post.reply":"Responder","aui.post.replyTo":"Responder a {name}","aui.post.replyingTo":"Respondiendo a {name}","aui.post.inReplyTo":"En respuesta a {name}","aui.post.cancelReply":"Cancelar la respuesta","aui.post.showReplies":{one:"Ver {count} respuesta",other:"Ver {count} respuestas"},"aui.post.hideReplies":{one:"Ocultar respuesta",other:"Ocultar respuestas"},"aui.post.delete":"Eliminar tu comentario","aui.post.deleted":"Comentario eliminado","aui.post.photos":{one:"{count} foto",other:"{count} fotos"},"aui.post.photo":"Foto {n} de {total}","aui.post.photoOpen":"Abrir la foto {n} de {total}: {name}","aui.post.photoPrev":"Foto anterior","aui.post.photoNext":"Foto siguiente","aui.wallet.cards":"Tarjetas","aui.wallet.ending":"terminada en","aui.wallet.expires":"caduca","aui.wallet.bill":"Factura actual","aui.wallet.used":"{percent} del l\xEDmite","aui.wallet.free":"{amount} disponibles","aui.share.others":"Otros","aui.share.of":"{amount} de {total}","aui.flow.in":"Entr\xF3","aui.flow.out":"Sali\xF3","aui.flow.had":"Hab\xEDa","aui.flow.has":"Qued\xF3","aui.flow.left":"Sobr\xF3 en {name}","aui.flow.short":"Falt\xF3 en {name}","aui.flow.even":"Empate en {name}","aui.flow.leftPart":"{percent} de lo que entr\xF3","aui.flow.shortPart":"Sali\xF3 un {percent} m\xE1s de lo que entr\xF3","aui.flow.balance":"Lo que sobr\xF3 o falt\xF3","aui.flow.periods":"Per\xEDodos","aui.flow.prev":"Per\xEDodo anterior","aui.flow.next":"Per\xEDodo siguiente","aui.flow.more":"Termin\xF3 con {amount} m\xE1s de lo que hab\xEDa.","aui.flow.less":"Termin\xF3 con {amount} menos de lo que hab\xEDa.","aui.flow.same":"Termin\xF3 con lo mismo que hab\xEDa.","aui.color.label":"Color","aui.color.hue":"Tono","aui.color.light":"Claridad","aui.color.names":"rojo,naranja,amarillo,lima,verde,verde agua,cian,celeste,azul,violeta,magenta,rosa","aui.choose":"Elige\u2026","aui.breadcrumb":"Ruta","aui.showMoreCrumbs":{one:"Mostrar {count} nivel m\xE1s",other:"Mostrar {count} niveles m\xE1s"},"aui.moreCrumbs":"M\xE1s niveles","aui.notifications":"Notificaciones","aui.dismiss":"Descartar: {title}","aui.increase":"Aumentar","aui.decrease":"Disminuir","aui.otp.error":"Ese c\xF3digo no funcion\xF3. Int\xE9ntalo de nuevo.","aui.otp.errorShort":"Ese c\xF3digo no funcion\xF3","aui.otp.verified":"Verificado","aui.otp.label":"C\xF3digo de verificaci\xF3n","aui.otp.verifying":"Verificando el c\xF3digo","aui.otp.canResend":"Ya puedes reenviar el c\xF3digo","aui.otp.newCode":"Un c\xF3digo nuevo est\xE1 en camino","aui.otp.digits":{one:"{count} d\xEDgito",other:"{count} d\xEDgitos"},"aui.otp.characters":{one:"{count} car\xE1cter",other:"{count} caracteres"},"aui.otp.didntGet":"\xBFNo recibiste el c\xF3digo?","aui.otp.resendIn":"Reenviar en","aui.otp.resend":"Reenviar c\xF3digo","aui.keypad.label":"Teclado num\xE9rico","aui.keypad.delete":"Borrar","aui.keypad.typed":"{count} de {total} d\xEDgitos","aui.gettingStarted":"Primeros pasos","aui.progressDone":"{count} de {total} completados","aui.price.plans":"Planes","aui.price.period":"Facturaci\xF3n","aui.price.month":"Mensual","aui.price.year":"Anual","aui.price.perMonth":"/mes","aui.price.perMonthLong":"al mes","aui.price.save":"Ahorra {percent}","aui.price.saves":"ahorras {amount}","aui.price.billedMonth":"Facturaci\xF3n mensual","aui.price.billedYear":"Facturaci\xF3n anual","aui.price.seats":"Personas","aui.price.seatsCount":{one:"{count} persona",other:"{count} personas"},"aui.price.choose":"Elegir {plan}","aui.price.go":"Ver el plan {plan}","aui.price.welcome":"Te damos la bienvenida al plan {plan}","aui.price.back":"Ver los planes","aui.arc.off":"Apagado","aui.cal.label":"Calendario","aui.cal.view":"Ver por","aui.cal.week":"Semana","aui.cal.month":"Mes","aui.cal.prevWeek":"Semana anterior","aui.cal.nextWeek":"Semana siguiente","aui.cal.prevMonth":"Mes anterior","aui.cal.nextMonth":"Mes siguiente","aui.cal.add":"A\xF1adir a este d\xEDa","aui.cal.empty":"Nada previsto","aui.cal.events":{one:"{count} evento",other:"{count} eventos"},"aui.cal.more":"{count} m\xE1s","aui.file.title":"Subir archivos","aui.file.help":"Arrastra o elige en tu dispositivo","aui.file.count":{one:"{count} archivo \xB7 a\xF1ade m\xE1s cuando quieras",other:"{count} archivos \xB7 a\xF1ade m\xE1s cuando quieras"},"aui.file.drop":"Suelta archivos aqu\xED","aui.file.orPick":"o elige en tu dispositivo","aui.file.pick":"Elegir archivos","aui.file.release":"Suelta para subir","aui.file.upTo":"hasta {size}","aui.file.images":"im\xE1genes","aui.file.videos":"v\xEDdeos","aui.file.audio":"audio","aui.file.badType":"{name} no se admite aqu\xED. Env\xEDa {types}.","aui.file.tooBig":"{name} es demasiado grande. El l\xEDmite es {size}.","aui.file.onlyOne":"Aqu\xED solo cabe un archivo. Elige uno cada vez.","aui.file.rejected":{one:"{count} archivo qued\xF3 fuera. Revisa el tipo y el tama\xF1o.",other:"{count} archivos quedaron fuera. Revisa el tipo y el tama\xF1o."},"aui.file.waiting":"En cola","aui.file.uploading":"Subiendo","aui.file.sent":"{sent} de {total}","aui.file.left":{one:"falta {time}",other:"faltan {time}"},"aui.file.done":"Subido","aui.file.failed":"No se subi\xF3","aui.file.open":"Ver: {name}","aui.file.cancel":"Cancelar: {name}","aui.file.remove":"Quitar: {name}","aui.file.retry":"Reintentar: {name}","aui.file.finish":"Listo","aui.file.allDone":"Todo subido","aui.step":"Paso {step} de {total}","aui.perm.label":"Permisos","aui.perm.allowed":"Permitido","aui.perm.notAllowed":"No permitido","aui.perm.waiting":"Esperando\u2026","aui.perm.skip":"Omitir","aui.perm.next":"Continuar","aui.perm.finish":"Finalizar","aui.perm.done":"Completado","aui.perm.allSet":"Todo listo","aui.tag.add":"A\xF1adir\u2026","aui.tag.addMore":"A\xF1adir m\xE1s\u2026","aui.tag.upTo":"Hasta {max} a la vez.","aui.tag.added":"A\xF1adido: {tag}","aui.tag.addedMany":"{count} a\xF1adidos","aui.tag.removed":"Quitado: {tag}","aui.tag.remove":"Quitar: {tag}","aui.lessRoom":"Menos espacio","aui.moreRoom":"M\xE1s espacio","aui.empty":"Vac\xEDo","aui.avatar.more":"{count} m\xE1s","aui.avatar.online":"en l\xEDnea","aui.avatar.away":"ausente","aui.avatar.busy":"ocupado"},fr:{"aui.optional":"Facultatif","aui.clear":"Effacer","aui.showPassword":"Afficher le mot de passe","aui.hidePassword":"Masquer le mot de passe","aui.copy":"Copier","aui.copied":"Copi\xE9","aui.copyCode":"Copier le code","aui.code":"Code","aui.codeRegion":"{label}, code","aui.close":"Fermer","aui.confirm":"Confirmer","aui.cancel":"Annuler","aui.nothingHere":"Rien ici pour l'instant","aui.loading":"Chargement","aui.noValue":"aucune valeur","aui.trend.empty":"Aucune valeur pour l'instant","aui.trend.current":"Actuel","aui.trend.previous":"Pr\xE9c\xE9dent","aui.change.up":"en hausse de {amount}","aui.change.down":"en baisse de {amount}","aui.change.same":"aucun changement","aui.goal.of":"{percent} de l'objectif","aui.goal.name":"Objectif","aui.goal.left":"Encore {amount}","aui.goal.met":"Objectif atteint","aui.goal.over":"{amount} au-dessus de l'objectif","aui.funnel.loss":"Plus grosse perte :","aui.funnel.step":"de {from} \xE0 {to}","aui.funnel.pass":"{percent} passent \xE0 l'\xE9tape suivante","aui.ask.label":"Faire une demande","aui.ask.placeholder":"Que voulez-vous voir ?","aui.ask.send":"Envoyer la demande","aui.ask.thinking":"Demande en cours","aui.ask.review":"Ce qui va changer","aui.ask.becomes":"devient","aui.ask.apply":"Appliquer","aui.ask.discard":"Abandonner","aui.ask.undo":"Annuler","aui.ask.done":"Termin\xE9","aui.ask.nothing":"Rien n'a besoin de changer.","aui.ask.failed":"Cela n'a pas fonctionn\xE9. R\xE9essayez.","aui.dictate":"Dicter","aui.dictate.stop":"Arr\xEAter la dict\xE9e","aui.voice.idle":"Pr\xEAt","aui.voice.listening":"\xC0 l'\xE9coute","aui.voice.thinking":"R\xE9flexion","aui.voice.speaking":"R\xE9ponse","aui.voice.start":"Parler \xE0 l'assistant","aui.voice.stop":"Arr\xEAter l'\xE9coute","aui.voice.hush":"Arr\xEAter la r\xE9ponse","aui.voice.hint":"Touchez et dites ce qu'il vous faut","aui.chat.label":"Conversation","aui.chat.message":"Message","aui.chat.placeholder":"\xC9crivez un message","aui.chat.send":"Envoyer le message","aui.chat.waiting":"En train d'\xE9crire","aui.chat.mine":"Vous :","aui.chat.theirs":"R\xE9ponse :","aui.chat.failed":"Le message n'a pas \xE9t\xE9 envoy\xE9. R\xE9essayez.","aui.day.in":"{name} dans {time}","aui.day.changed":"Nouvel horaire pour {name} : {was} {time}","aui.day.done":"Plus rien aujourd'hui","aui.day.past":"d\xE9j\xE0 pass\xE9","aui.action.retry":"R\xE9essayer","aui.period.choose":"Choisissez un mois","aui.period.prevYear":"Ann\xE9e pr\xE9c\xE9dente","aui.period.nextYear":"Ann\xE9e suivante","aui.period.months":"Mois de {year}","aui.dock.create":"Cr\xE9er","aui.row.actions":"Actions : {name}","aui.call.ringing":"Appel entrant","aui.call.talking":"En communication","aui.call.ended":"Appel termin\xE9","aui.call.declined":"Appel refus\xE9","aui.call.answer":"R\xE9pondre","aui.call.decline":"Refuser","aui.call.hangUp":"Raccrocher","aui.call.mic":"Micro","aui.call.muted":"Coup\xE9","aui.call.mute":"Couper le micro","aui.call.speaker":"Haut-parleur","aui.timed.left":{one:"Il reste {count} seconde",other:"Il reste {count} secondes"},"aui.timed.expired":"Le d\xE9lai est \xE9coul\xE9","aui.range.start":"D\xE9but","aui.range.end":"Fin","aui.range.hour":"{hour} h","aui.order.place":"{n}","aui.order.at":"{name} : {place} sur {total}","aui.order.move":"D\xE9placer {name}, position {place}. Utilisez les fl\xE8ches","aui.scan.hint":"Visez le code","aui.scan.found":"Code lu","aui.scan.type":"Saisir le code","aui.scan.blocked":"L\u2019appareil photo est d\xE9sactiv\xE9 pour cette app","aui.scan.blockedText":"Activez l\u2019appareil photo dans les r\xE9glages de l\u2019appareil.","aui.scan.blockedType":"Activez l\u2019appareil photo dans les r\xE9glages de l\u2019appareil ou saisissez le code.","aui.scan.settings":"Ouvrir les r\xE9glages","aui.post.pinned":"\xC9pingl\xE9","aui.post.like":{one:"J\u2019aime, {count} mention",other:"J\u2019aime, {count} mentions"},"aui.post.comments":{one:"{count} commentaire",other:"{count} commentaires"},"aui.post.copyLink":"Copier le lien","aui.post.linkCopied":"Lien copi\xE9","aui.post.linkFailed":"\xC9chec de la copie","aui.post.noComments":"Aucun commentaire pour l\u2019instant.","aui.post.commentOn":"Commenter {title}","aui.post.write":"\xC9crivez un commentaire","aui.post.writeReply":"\xC9crivez votre r\xE9ponse","aui.post.send":"Envoyer le commentaire","aui.post.sendReply":"Envoyer la r\xE9ponse","aui.post.failed":"Le commentaire n\u2019a pas \xE9t\xE9 envoy\xE9. R\xE9essayez.","aui.post.reply":"R\xE9pondre","aui.post.replyTo":"R\xE9pondre \xE0 {name}","aui.post.replyingTo":"R\xE9ponse \xE0 {name}","aui.post.inReplyTo":"En r\xE9ponse \xE0 {name}","aui.post.cancelReply":"Annuler la r\xE9ponse","aui.post.showReplies":{one:"Voir {count} r\xE9ponse",other:"Voir {count} r\xE9ponses"},"aui.post.hideReplies":{one:"Masquer la r\xE9ponse",other:"Masquer les r\xE9ponses"},"aui.post.delete":"Supprimer votre commentaire","aui.post.deleted":"Commentaire supprim\xE9","aui.post.photos":{one:"{count} photo",other:"{count} photos"},"aui.post.photo":"Photo {n} sur {total}","aui.post.photoOpen":"Ouvrir la photo {n} sur {total} : {name}","aui.post.photoPrev":"Photo pr\xE9c\xE9dente","aui.post.photoNext":"Photo suivante","aui.wallet.cards":"Cartes","aui.wallet.ending":"se terminant par","aui.wallet.expires":"expire","aui.wallet.bill":"Facture en cours","aui.wallet.used":"{percent} du plafond","aui.wallet.free":"{amount} disponibles","aui.share.others":"Autres","aui.share.of":"{amount} sur {total}","aui.flow.in":"Entr\xE9es","aui.flow.out":"Sorties","aui.flow.had":"D\xE9but","aui.flow.has":"Fin","aui.flow.left":"Exc\xE9dent : {name}","aui.flow.short":"D\xE9ficit : {name}","aui.flow.even":"\xC0 l\u2019\xE9quilibre : {name}","aui.flow.leftPart":"{percent} des entr\xE9es","aui.flow.shortPart":"{percent} de sorties en plus que d\u2019entr\xE9es","aui.flow.balance":"Exc\xE9dent ou d\xE9ficit","aui.flow.periods":"P\xE9riodes","aui.flow.prev":"P\xE9riode pr\xE9c\xE9dente","aui.flow.next":"P\xE9riode suivante","aui.flow.more":"Termin\xE9 avec {amount} de plus qu\u2019au d\xE9but.","aui.flow.less":"Termin\xE9 avec {amount} de moins qu\u2019au d\xE9but.","aui.flow.same":"Termin\xE9 avec autant qu\u2019au d\xE9but.","aui.color.label":"Couleur","aui.color.hue":"Teinte","aui.color.light":"Clart\xE9","aui.color.names":"rouge,orange,jaune,citron vert,vert,vert d\u2019eau,cyan,bleu ciel,bleu,violet,magenta,rose","aui.choose":"Choisir\u2026","aui.breadcrumb":"Fil d'Ariane","aui.showMoreCrumbs":{one:"Afficher {count} niveau de plus",other:"Afficher {count} niveaux de plus"},"aui.moreCrumbs":"Autres niveaux","aui.notifications":"Notifications","aui.dismiss":"Ignorer\xA0: {title}","aui.increase":"Augmenter","aui.decrease":"Diminuer","aui.otp.error":"Ce code n'a pas fonctionn\xE9. R\xE9essayez.","aui.otp.errorShort":"Ce code n'a pas fonctionn\xE9","aui.otp.verified":"V\xE9rifi\xE9","aui.otp.label":"Code de v\xE9rification","aui.otp.verifying":"V\xE9rification du code","aui.otp.canResend":"Vous pouvez renvoyer le code","aui.otp.newCode":"Un nouveau code est en route","aui.otp.digits":{one:"{count} chiffre",other:"{count} chiffres"},"aui.otp.characters":{one:"{count} caract\xE8re",other:"{count} caract\xE8res"},"aui.otp.didntGet":"Vous n'avez pas re\xE7u le code\xA0?","aui.otp.resendIn":"Renvoyer dans","aui.otp.resend":"Renvoyer le code","aui.keypad.label":"Pav\xE9 num\xE9rique","aui.keypad.delete":"Effacer","aui.keypad.typed":"{count} chiffres sur {total}","aui.gettingStarted":"Premiers pas","aui.progressDone":"{count} sur {total} termin\xE9s","aui.price.plans":"Forfaits","aui.price.period":"Facturation","aui.price.month":"Mensuel","aui.price.year":"Annuel","aui.price.perMonth":"/mois","aui.price.perMonthLong":"par mois","aui.price.save":"\xC9conomisez {percent}","aui.price.saves":"{amount} d'\xE9conomie","aui.price.billedMonth":"Facturation mensuelle","aui.price.billedYear":"Facturation annuelle","aui.price.seats":"Personnes","aui.price.seatsCount":{one:"{count} personne",other:"{count} personnes"},"aui.price.choose":"Choisir {plan}","aui.price.go":"Voir le forfait {plan}","aui.price.welcome":"Bienvenue dans le forfait {plan}","aui.price.back":"Voir les forfaits","aui.arc.off":"\xC9teint","aui.cal.label":"Calendrier","aui.cal.view":"Afficher par","aui.cal.week":"Semaine","aui.cal.month":"Mois","aui.cal.prevWeek":"Semaine pr\xE9c\xE9dente","aui.cal.nextWeek":"Semaine suivante","aui.cal.prevMonth":"Mois pr\xE9c\xE9dent","aui.cal.nextMonth":"Mois suivant","aui.cal.add":"Ajouter \xE0 ce jour","aui.cal.empty":"Rien de pr\xE9vu","aui.cal.events":{one:"{count} \xE9v\xE9nement",other:"{count} \xE9v\xE9nements"},"aui.cal.more":"{count} de plus","aui.file.title":"Envoyer des fichiers","aui.file.help":"Glissez ou choisissez sur votre appareil","aui.file.count":{one:"{count} fichier \xB7 ajoutez-en quand vous voulez",other:"{count} fichiers \xB7 ajoutez-en quand vous voulez"},"aui.file.drop":"D\xE9posez vos fichiers ici","aui.file.orPick":"ou choisissez sur votre appareil","aui.file.pick":"Choisir des fichiers","aui.file.release":"Rel\xE2chez pour envoyer","aui.file.upTo":"jusqu'\xE0 {size}","aui.file.images":"images","aui.file.videos":"vid\xE9os","aui.file.audio":"audio","aui.file.badType":"{name} n'est pas accept\xE9 ici. Envoyez {types}.","aui.file.tooBig":"{name} est trop lourd. La limite est de {size}.","aui.file.onlyOne":"Un seul fichier tient ici. Choisissez-en un \xE0 la fois.","aui.file.rejected":{one:"{count} fichier a \xE9t\xE9 \xE9cart\xE9. V\xE9rifiez son type et sa taille.",other:"{count} fichiers ont \xE9t\xE9 \xE9cart\xE9s. V\xE9rifiez leur type et leur taille."},"aui.file.waiting":"En attente","aui.file.uploading":"Envoi en cours","aui.file.sent":"{sent} sur {total}","aui.file.left":{one:"reste {time}",other:"restent {time}"},"aui.file.done":"Envoy\xE9","aui.file.failed":"Non envoy\xE9","aui.file.open":"Voir : {name}","aui.file.cancel":"Annuler : {name}","aui.file.remove":"Retirer : {name}","aui.file.retry":"R\xE9essayer : {name}","aui.file.finish":"Terminer","aui.file.allDone":"Tout est envoy\xE9","aui.step":"\xC9tape {step} sur {total}","aui.perm.label":"Autorisations","aui.perm.allowed":"Autoris\xE9","aui.perm.notAllowed":"Non autoris\xE9","aui.perm.waiting":"En attente\u2026","aui.perm.skip":"Passer","aui.perm.next":"Continuer","aui.perm.finish":"Terminer","aui.perm.done":"Termin\xE9","aui.perm.allSet":"Tout est pr\xEAt","aui.tag.add":"Ajouter\u2026","aui.tag.addMore":"Ajouter encore\u2026","aui.tag.upTo":"{max} \xE0 la fois au maximum.","aui.tag.added":"Ajout\xE9\xA0: {tag}","aui.tag.addedMany":"{count} ajout\xE9s","aui.tag.removed":"Retir\xE9\xA0: {tag}","aui.tag.remove":"Retirer\xA0: {tag}","aui.lessRoom":"Moins de place","aui.moreRoom":"Plus de place","aui.empty":"Vide","aui.avatar.more":"{count} de plus","aui.avatar.online":"en ligne","aui.avatar.away":"absent","aui.avatar.busy":"occup\xE9"},de:{"aui.optional":"Optional","aui.clear":"L\xF6schen","aui.showPassword":"Passwort anzeigen","aui.hidePassword":"Passwort verbergen","aui.copy":"Kopieren","aui.copied":"Kopiert","aui.copyCode":"Code kopieren","aui.code":"Code","aui.codeRegion":"{label}, Code","aui.close":"Schlie\xDFen","aui.confirm":"Best\xE4tigen","aui.cancel":"Abbrechen","aui.nothingHere":"Hier ist noch nichts","aui.loading":"Wird geladen","aui.noValue":"kein Wert","aui.trend.empty":"Noch keine Werte","aui.trend.current":"Aktuell","aui.trend.previous":"Vorher","aui.change.up":"um {amount} gestiegen","aui.change.down":"um {amount} gesunken","aui.change.same":"unver\xE4ndert","aui.goal.of":"{percent} des Ziels","aui.goal.name":"Ziel","aui.goal.left":"Noch {amount}","aui.goal.met":"Ziel erreicht","aui.goal.over":"{amount} \xFCber dem Ziel","aui.funnel.loss":"Gr\xF6\xDFter Verlust:","aui.funnel.step":"von {from} zu {to}","aui.funnel.pass":"{percent} kommen in die n\xE4chste Phase","aui.ask.label":"Anfrage stellen","aui.ask.placeholder":"Was m\xF6chten Sie sehen?","aui.ask.send":"Anfrage senden","aui.ask.thinking":"Anfrage wird bearbeitet","aui.ask.review":"Das \xE4ndert sich","aui.ask.becomes":"wird zu","aui.ask.apply":"Anwenden","aui.ask.discard":"Verwerfen","aui.ask.undo":"R\xFCckg\xE4ngig","aui.ask.done":"Fertig","aui.ask.nothing":"Es muss nichts ge\xE4ndert werden.","aui.ask.failed":"Das hat nicht geklappt. Versuchen Sie es noch einmal.","aui.dictate":"Diktieren","aui.dictate.stop":"Diktat beenden","aui.voice.idle":"Bereit","aui.voice.listening":"H\xF6rt zu","aui.voice.thinking":"Denkt nach","aui.voice.speaking":"Spricht","aui.voice.start":"Mit dem Assistenten sprechen","aui.voice.stop":"Zuh\xF6ren beenden","aui.voice.hush":"Antwort stoppen","aui.voice.hint":"Tippen und sagen, was Sie brauchen","aui.chat.label":"Unterhaltung","aui.chat.message":"Nachricht","aui.chat.placeholder":"Nachricht schreiben","aui.chat.send":"Nachricht senden","aui.chat.waiting":"Schreibt","aui.chat.mine":"Sie:","aui.chat.theirs":"Antwort:","aui.chat.failed":"Die Nachricht wurde nicht gesendet. Versuchen Sie es noch einmal.","aui.day.in":"{name} in {time}","aui.day.changed":"{name} ge\xE4ndert: {was} {time}","aui.day.done":"Heute nichts mehr","aui.day.past":"schon vorbei","aui.action.retry":"Erneut versuchen","aui.period.choose":"Monat w\xE4hlen","aui.period.prevYear":"Vorheriges Jahr","aui.period.nextYear":"N\xE4chstes Jahr","aui.period.months":"Monate {year}","aui.dock.create":"Erstellen","aui.row.actions":"Aktionen: {name}","aui.call.ringing":"Klingelt","aui.call.talking":"Im Gespr\xE4ch","aui.call.ended":"Anruf beendet","aui.call.declined":"Anruf abgelehnt","aui.call.answer":"Annehmen","aui.call.decline":"Ablehnen","aui.call.hangUp":"Auflegen","aui.call.mic":"Mikrofon","aui.call.muted":"Stumm","aui.call.mute":"Mikrofon stummschalten","aui.call.speaker":"Lautsprecher","aui.timed.left":{one:"Noch {count} Sekunde",other:"Noch {count} Sekunden"},"aui.timed.expired":"Die Zeit ist abgelaufen","aui.range.start":"Beginn","aui.range.end":"Ende","aui.range.hour":"{hour}","aui.order.place":"{n}.","aui.order.at":"{name}: {place} von {total}","aui.order.move":"{name} verschieben, Position {place}. Mit den Pfeiltasten","aui.scan.hint":"Auf den Code richten","aui.scan.found":"Code gelesen","aui.scan.type":"Code eingeben","aui.scan.blocked":"Die Kamera ist f\xFCr diese App ausgeschaltet","aui.scan.blockedText":"Schalte die Kamera in den Ger\xE4teeinstellungen ein.","aui.scan.blockedType":"Schalte die Kamera in den Ger\xE4teeinstellungen ein oder gib den Code ein.","aui.scan.settings":"Einstellungen \xF6ffnen","aui.post.pinned":"Angeheftet","aui.post.like":{one:"Gef\xE4llt mir, {count} Person",other:"Gef\xE4llt mir, {count} Personen"},"aui.post.comments":{one:"{count} Kommentar",other:"{count} Kommentare"},"aui.post.copyLink":"Link kopieren","aui.post.linkCopied":"Link kopiert","aui.post.linkFailed":"Nicht kopiert","aui.post.noComments":"Noch keine Kommentare.","aui.post.commentOn":"{title} kommentieren","aui.post.write":"Kommentar schreiben","aui.post.writeReply":"Antwort schreiben","aui.post.send":"Kommentar senden","aui.post.sendReply":"Antwort senden","aui.post.failed":"Der Kommentar wurde nicht gesendet. Versuche es erneut.","aui.post.reply":"Antworten","aui.post.replyTo":"{name} antworten","aui.post.replyingTo":"Antwort an {name}","aui.post.inReplyTo":"Als Antwort an {name}","aui.post.cancelReply":"Antwort abbrechen","aui.post.showReplies":{one:"{count} Antwort zeigen",other:"{count} Antworten zeigen"},"aui.post.hideReplies":{one:"Antwort ausblenden",other:"Antworten ausblenden"},"aui.post.delete":"Deinen Kommentar l\xF6schen","aui.post.deleted":"Kommentar gel\xF6scht","aui.post.photos":{one:"{count} Foto",other:"{count} Fotos"},"aui.post.photo":"Foto {n} von {total}","aui.post.photoOpen":"Foto {n} von {total} \xF6ffnen: {name}","aui.post.photoPrev":"Vorheriges Foto","aui.post.photoNext":"N\xE4chstes Foto","aui.wallet.cards":"Karten","aui.wallet.ending":"endet auf","aui.wallet.expires":"g\xFCltig bis","aui.wallet.bill":"Aktuelle Abrechnung","aui.wallet.used":"{percent} des Limits","aui.wallet.free":"{amount} verf\xFCgbar","aui.share.others":"Sonstiges","aui.share.of":"{amount} von {total}","aui.flow.in":"Eingang","aui.flow.out":"Ausgang","aui.flow.had":"Anfang","aui.flow.has":"Ende","aui.flow.left":"\xDCberschuss: {name}","aui.flow.short":"Fehlbetrag: {name}","aui.flow.even":"Ausgeglichen: {name}","aui.flow.leftPart":"{percent} der Eing\xE4nge","aui.flow.shortPart":"{percent} mehr Ausg\xE4nge als Eing\xE4nge","aui.flow.balance":"\xDCberschuss oder Fehlbetrag","aui.flow.periods":"Zeitr\xE4ume","aui.flow.prev":"Vorheriger Zeitraum","aui.flow.next":"N\xE4chster Zeitraum","aui.flow.more":"Am Ende {amount} mehr als am Anfang.","aui.flow.less":"Am Ende {amount} weniger als am Anfang.","aui.flow.same":"Am Ende so viel wie am Anfang.","aui.color.label":"Farbe","aui.color.hue":"Farbton","aui.color.light":"Helligkeit","aui.color.names":"Rot,Orange,Gelb,Limette,Gr\xFCn,Mint,Cyan,Himmelblau,Blau,Violett,Magenta,Rosa","aui.choose":"Ausw\xE4hlen\u2026","aui.breadcrumb":"Pfad","aui.showMoreCrumbs":{one:"{count} weitere Ebene anzeigen",other:"{count} weitere Ebenen anzeigen"},"aui.moreCrumbs":"Weitere Ebenen","aui.notifications":"Mitteilungen","aui.dismiss":"Schlie\xDFen: {title}","aui.increase":"Erh\xF6hen","aui.decrease":"Verringern","aui.otp.error":"Dieser Code hat nicht funktioniert. Versuch es noch einmal.","aui.otp.errorShort":"Dieser Code hat nicht funktioniert","aui.otp.verified":"Best\xE4tigt","aui.otp.label":"Best\xE4tigungscode","aui.otp.verifying":"Code wird gepr\xFCft","aui.otp.canResend":"Du kannst den Code jetzt erneut senden","aui.otp.newCode":"Ein neuer Code ist unterwegs","aui.otp.digits":{one:"{count} Ziffer",other:"{count} Ziffern"},"aui.otp.characters":{one:"{count} Zeichen",other:"{count} Zeichen"},"aui.otp.didntGet":"Keinen Code erhalten?","aui.otp.resendIn":"Erneut senden in","aui.otp.resend":"Code erneut senden","aui.keypad.label":"Ziffernblock","aui.keypad.delete":"L\xF6schen","aui.keypad.typed":"{count} von {total} Ziffern","aui.gettingStarted":"Erste Schritte","aui.progressDone":"{count} von {total} erledigt","aui.price.plans":"Tarife","aui.price.period":"Abrechnung","aui.price.month":"Monatlich","aui.price.year":"J\xE4hrlich","aui.price.perMonth":"/Monat","aui.price.perMonthLong":"pro Monat","aui.price.save":"{percent} sparen","aui.price.saves":"{amount} gespart","aui.price.billedMonth":"Monatliche Abrechnung","aui.price.billedYear":"J\xE4hrliche Abrechnung","aui.price.seats":"Personen","aui.price.seatsCount":{one:"{count} Person",other:"{count} Personen"},"aui.price.choose":"{plan} w\xE4hlen","aui.price.go":"Tarif {plan} ansehen","aui.price.welcome":"Willkommen im Tarif {plan}","aui.price.back":"Tarife ansehen","aui.arc.off":"Aus","aui.cal.label":"Kalender","aui.cal.view":"Ansicht","aui.cal.week":"Woche","aui.cal.month":"Monat","aui.cal.prevWeek":"Vorherige Woche","aui.cal.nextWeek":"N\xE4chste Woche","aui.cal.prevMonth":"Vorheriger Monat","aui.cal.nextMonth":"N\xE4chster Monat","aui.cal.add":"An diesem Tag hinzuf\xFCgen","aui.cal.empty":"Nichts geplant","aui.cal.events":{one:"{count} Termin",other:"{count} Termine"},"aui.cal.more":{one:"{count} weiterer",other:"{count} weitere"},"aui.file.title":"Dateien hochladen","aui.file.help":"Hierher ziehen oder auf dem Ger\xE4t ausw\xE4hlen","aui.file.count":{one:"{count} Datei \xB7 jederzeit weitere hinzuf\xFCgen",other:"{count} Dateien \xB7 jederzeit weitere hinzuf\xFCgen"},"aui.file.drop":"Dateien hier ablegen","aui.file.orPick":"oder auf dem Ger\xE4t ausw\xE4hlen","aui.file.pick":"Dateien ausw\xE4hlen","aui.file.release":"Zum Hochladen loslassen","aui.file.upTo":"bis {size}","aui.file.images":"Bilder","aui.file.videos":"Videos","aui.file.audio":"Audio","aui.file.badType":"{name} passt hier nicht. Erlaubt: {types}.","aui.file.tooBig":"{name} ist zu gro\xDF. Die Grenze liegt bei {size}.","aui.file.onlyOne":"Hier passt nur eine Datei. W\xE4hle eine nach der anderen.","aui.file.rejected":{one:"{count} Datei wurde ausgelassen. Pr\xFCfe Typ und Gr\xF6\xDFe.",other:"{count} Dateien wurden ausgelassen. Pr\xFCfe Typ und Gr\xF6\xDFe."},"aui.file.waiting":"Wartet","aui.file.uploading":"Wird hochgeladen","aui.file.sent":"{sent} von {total}","aui.file.left":"noch {time}","aui.file.done":"Hochgeladen","aui.file.failed":"Nicht hochgeladen","aui.file.open":"Ansehen: {name}","aui.file.cancel":"Abbrechen: {name}","aui.file.remove":"Entfernen: {name}","aui.file.retry":"Erneut versuchen: {name}","aui.file.finish":"Fertig","aui.file.allDone":"Alles hochgeladen","aui.step":"Schritt {step} von {total}","aui.perm.label":"Berechtigungen","aui.perm.allowed":"Erlaubt","aui.perm.notAllowed":"Nicht erlaubt","aui.perm.waiting":"Warten\u2026","aui.perm.skip":"\xDCberspringen","aui.perm.next":"Weiter","aui.perm.finish":"Fertigstellen","aui.perm.done":"Abgeschlossen","aui.perm.allSet":"Alles bereit","aui.tag.add":"Hinzuf\xFCgen\u2026","aui.tag.addMore":"Weitere hinzuf\xFCgen\u2026","aui.tag.upTo":"H\xF6chstens {max} auf einmal.","aui.tag.added":"Hinzugef\xFCgt: {tag}","aui.tag.addedMany":"{count} hinzugef\xFCgt","aui.tag.removed":"Entfernt: {tag}","aui.tag.remove":"Entfernen: {tag}","aui.lessRoom":"Weniger Platz","aui.moreRoom":"Mehr Platz","aui.empty":"Leer","aui.avatar.more":"{count} weitere","aui.avatar.online":"online","aui.avatar.away":"abwesend","aui.avatar.busy":"besch\xE4ftigt"},it:{"aui.optional":"Facoltativo","aui.clear":"Cancella","aui.showPassword":"Mostra password","aui.hidePassword":"Nascondi password","aui.copy":"Copia","aui.copied":"Copiato","aui.copyCode":"Copia codice","aui.code":"Codice","aui.codeRegion":"{label}, codice","aui.close":"Chiudi","aui.confirm":"Conferma","aui.cancel":"Annulla","aui.nothingHere":"Qui non c'\xE8 ancora niente","aui.loading":"Caricamento","aui.noValue":"nessun valore","aui.trend.empty":"Non ci sono ancora valori","aui.trend.current":"Attuale","aui.trend.previous":"Precedente","aui.change.up":"in aumento di {amount}","aui.change.down":"in calo di {amount}","aui.change.same":"invariato","aui.goal.of":"{percent} dell'obiettivo","aui.goal.name":"Obiettivo","aui.goal.left":{one:"Manca {amount}",other:"Mancano {amount}"},"aui.goal.met":"Obiettivo raggiunto","aui.goal.over":"{amount} oltre l'obiettivo","aui.funnel.loss":"Perdita maggiore:","aui.funnel.step":"da {from} a {to}","aui.funnel.pass":"Il {percent} passa alla fase successiva","aui.ask.label":"Fai una richiesta","aui.ask.placeholder":"Che cosa vuoi vedere?","aui.ask.send":"Invia richiesta","aui.ask.thinking":"Richiesta in corso","aui.ask.review":"Che cosa cambia","aui.ask.becomes":"diventa","aui.ask.apply":"Applica","aui.ask.discard":"Scarta","aui.ask.undo":"Annulla","aui.ask.done":"Fatto","aui.ask.nothing":"Non serve cambiare niente.","aui.ask.failed":"Non ha funzionato. Riprova.","aui.dictate":"Detta","aui.dictate.stop":"Interrompi la dettatura","aui.voice.idle":"Pronto","aui.voice.listening":"In ascolto","aui.voice.thinking":"In elaborazione","aui.voice.speaking":"Risposta","aui.voice.start":"Parla con l'assistente","aui.voice.stop":"Interrompi l'ascolto","aui.voice.hush":"Interrompi la risposta","aui.voice.hint":"Tocca e di' che cosa ti serve","aui.chat.label":"Conversazione","aui.chat.message":"Messaggio","aui.chat.placeholder":"Scrivi un messaggio","aui.chat.send":"Invia messaggio","aui.chat.waiting":"Sta scrivendo","aui.chat.mine":"Tu:","aui.chat.theirs":"Risposta:","aui.chat.failed":"Il messaggio non \xE8 stato inviato. Riprova.","aui.day.in":"{name} tra {time}","aui.day.changed":"Nuovo orario per {name}: {was} {time}","aui.day.done":"Nient'altro per oggi","aui.day.past":"gi\xE0 passato","aui.action.retry":"Riprova","aui.period.choose":"Scegli il mese","aui.period.prevYear":"Anno precedente","aui.period.nextYear":"Anno successivo","aui.period.months":"Mesi del {year}","aui.dock.create":"Crea","aui.row.actions":"Azioni: {name}","aui.call.ringing":"In arrivo","aui.call.talking":"In chiamata","aui.call.ended":"Chiamata terminata","aui.call.declined":"Chiamata rifiutata","aui.call.answer":"Rispondi","aui.call.decline":"Rifiuta","aui.call.hangUp":"Riaggancia","aui.call.mic":"Microfono","aui.call.muted":"Muto","aui.call.mute":"Disattiva il microfono","aui.call.speaker":"Vivavoce","aui.timed.left":{one:"Manca {count} secondo",other:"Mancano {count} secondi"},"aui.timed.expired":"Il tempo \xE8 scaduto","aui.range.start":"Inizio","aui.range.end":"Fine","aui.range.hour":"{hour}","aui.order.place":"{n}\xBA","aui.order.at":"{name}: {place} di {total}","aui.order.move":"Sposta {name}, posizione {place}. Usa le frecce","aui.scan.hint":"Inquadra il codice","aui.scan.found":"Codice letto","aui.scan.type":"Digita il codice","aui.scan.blocked":"La fotocamera \xE8 disattivata per questa app","aui.scan.blockedText":"Attiva la fotocamera nelle impostazioni del dispositivo.","aui.scan.blockedType":"Attiva la fotocamera nelle impostazioni del dispositivo o digita il codice.","aui.scan.settings":"Apri impostazioni","aui.post.pinned":"Fissato","aui.post.like":{one:"Mi piace, {count} persona",other:"Mi piace, {count} persone"},"aui.post.comments":{one:"{count} commento",other:"{count} commenti"},"aui.post.copyLink":"Copia link","aui.post.linkCopied":"Link copiato","aui.post.linkFailed":"Non copiato","aui.post.noComments":"Ancora nessun commento.","aui.post.commentOn":"Commenta {title}","aui.post.write":"Scrivi un commento","aui.post.writeReply":"Scrivi la risposta","aui.post.send":"Invia commento","aui.post.sendReply":"Invia risposta","aui.post.failed":"Il commento non \xE8 stato inviato. Riprova.","aui.post.reply":"Rispondi","aui.post.replyTo":"Rispondi a {name}","aui.post.replyingTo":"Risposta a {name}","aui.post.inReplyTo":"In risposta a {name}","aui.post.cancelReply":"Annulla la risposta","aui.post.showReplies":{one:"Mostra {count} risposta",other:"Mostra {count} risposte"},"aui.post.hideReplies":{one:"Nascondi risposta",other:"Nascondi risposte"},"aui.post.delete":"Elimina il tuo commento","aui.post.deleted":"Commento eliminato","aui.post.photos":{one:"{count} foto",other:"{count} foto"},"aui.post.photo":"Foto {n} di {total}","aui.post.photoOpen":"Apri la foto {n} di {total}: {name}","aui.post.photoPrev":"Foto precedente","aui.post.photoNext":"Foto successiva","aui.wallet.cards":"Carte","aui.wallet.ending":"che termina con","aui.wallet.expires":"scade","aui.wallet.bill":"Estratto conto attuale","aui.wallet.used":"{percent} del limite","aui.wallet.free":"{amount} disponibili","aui.share.others":"Altro","aui.share.of":"{amount} di {total}","aui.flow.in":"Entrate","aui.flow.out":"Uscite","aui.flow.had":"Inizio","aui.flow.has":"Fine","aui.flow.left":"Avanzo: {name}","aui.flow.short":"Disavanzo: {name}","aui.flow.even":"In pari: {name}","aui.flow.leftPart":"{percent} delle entrate","aui.flow.shortPart":"{percent} di uscite in pi\xF9 delle entrate","aui.flow.balance":"Avanzo o disavanzo","aui.flow.periods":"Periodi","aui.flow.prev":"Periodo precedente","aui.flow.next":"Periodo successivo","aui.flow.more":"Finito con {amount} in pi\xF9 rispetto all\u2019inizio.","aui.flow.less":"Finito con {amount} in meno rispetto all\u2019inizio.","aui.flow.same":"Finito con lo stesso importo dell\u2019inizio.","aui.color.label":"Colore","aui.color.hue":"Tonalit\xE0","aui.color.light":"Luminosit\xE0","aui.color.names":"rosso,arancione,giallo,lime,verde,verde acqua,ciano,celeste,blu,viola,magenta,rosa","aui.choose":"Scegli\u2026","aui.breadcrumb":"Percorso","aui.showMoreCrumbs":{one:"Mostra {count} altro livello",other:"Mostra altri {count} livelli"},"aui.moreCrumbs":"Altri livelli","aui.notifications":"Notifiche","aui.dismiss":"Ignora: {title}","aui.increase":"Aumenta","aui.decrease":"Diminuisci","aui.otp.error":"Il codice non ha funzionato. Riprova.","aui.otp.errorShort":"Il codice non ha funzionato","aui.otp.verified":"Verificato","aui.otp.label":"Codice di verifica","aui.otp.verifying":"Verifica del codice in corso","aui.otp.canResend":"Ora puoi inviare di nuovo il codice","aui.otp.newCode":"Un nuovo codice \xE8 in arrivo","aui.otp.digits":{one:"{count} cifra",other:"{count} cifre"},"aui.otp.characters":{one:"{count} carattere",other:"{count} caratteri"},"aui.otp.didntGet":"Non hai ricevuto il codice?","aui.otp.resendIn":"Invia di nuovo tra","aui.otp.resend":"Invia di nuovo il codice","aui.keypad.label":"Tastierino numerico","aui.keypad.delete":"Cancella","aui.keypad.typed":"{count} cifre su {total}","aui.gettingStarted":"Primi passi","aui.progressDone":"{count} di {total} completati","aui.price.plans":"Piani","aui.price.period":"Fatturazione","aui.price.month":"Mensile","aui.price.year":"Annuale","aui.price.perMonth":"/mese","aui.price.perMonthLong":"al mese","aui.price.save":"Risparmia {percent}","aui.price.saves":"risparmi {amount}","aui.price.billedMonth":"Fatturazione mensile","aui.price.billedYear":"Fatturazione annuale","aui.price.seats":"Persone","aui.price.seatsCount":{one:"{count} persona",other:"{count} persone"},"aui.price.choose":"Scegli {plan}","aui.price.go":"Vedi il piano {plan}","aui.price.welcome":"Ti diamo il benvenuto nel piano {plan}","aui.price.back":"Vedi i piani","aui.arc.off":"Spento","aui.cal.label":"Calendario","aui.cal.view":"Vedi per","aui.cal.week":"Settimana","aui.cal.month":"Mese","aui.cal.prevWeek":"Settimana precedente","aui.cal.nextWeek":"Settimana successiva","aui.cal.prevMonth":"Mese precedente","aui.cal.nextMonth":"Mese successivo","aui.cal.add":"Aggiungi a questo giorno","aui.cal.empty":"Niente in programma","aui.cal.events":{one:"{count} evento",other:"{count} eventi"},"aui.cal.more":{one:"un altro",other:"altri {count}"},"aui.file.title":"Carica file","aui.file.help":"Trascina o scegli dal dispositivo","aui.file.count":{one:"{count} file \xB7 aggiungine altri quando vuoi",other:"{count} file \xB7 aggiungine altri quando vuoi"},"aui.file.drop":"Rilascia i file qui","aui.file.orPick":"o scegli dal dispositivo","aui.file.pick":"Scegli i file","aui.file.release":"Rilascia per caricare","aui.file.upTo":"fino a {size}","aui.file.images":"immagini","aui.file.videos":"video","aui.file.audio":"audio","aui.file.badType":"{name} non va bene qui. Invia {types}.","aui.file.tooBig":"{name} \xE8 troppo grande. Il limite \xE8 {size}.","aui.file.onlyOne":"Qui ci sta un solo file. Scegline uno alla volta.","aui.file.rejected":{one:"{count} file \xE8 rimasto fuori. Controlla tipo e dimensione.",other:"{count} file sono rimasti fuori. Controlla tipo e dimensione."},"aui.file.waiting":"In coda","aui.file.uploading":"Caricamento","aui.file.sent":"{sent} di {total}","aui.file.left":{one:"manca {time}",other:"mancano {time}"},"aui.file.done":"Caricato","aui.file.failed":"Non caricato","aui.file.open":"Vedi: {name}","aui.file.cancel":"Annulla: {name}","aui.file.remove":"Rimuovi: {name}","aui.file.retry":"Riprova: {name}","aui.file.finish":"Fine","aui.file.allDone":"Tutto caricato","aui.step":"Passaggio {step} di {total}","aui.perm.label":"Autorizzazioni","aui.perm.allowed":"Consentito","aui.perm.notAllowed":"Non consentito","aui.perm.waiting":"In attesa\u2026","aui.perm.skip":"Salta","aui.perm.next":"Continua","aui.perm.finish":"Fine","aui.perm.done":"Completato","aui.perm.allSet":"Tutto pronto","aui.tag.add":"Aggiungi\u2026","aui.tag.addMore":"Aggiungi altri\u2026","aui.tag.upTo":"Al massimo {max} alla volta.","aui.tag.added":"Aggiunto: {tag}","aui.tag.addedMany":"{count} aggiunti","aui.tag.removed":"Rimosso: {tag}","aui.tag.remove":"Rimuovi: {tag}","aui.lessRoom":"Meno spazio","aui.moreRoom":"Pi\xF9 spazio","aui.empty":"Vuoto","aui.avatar.more":"altri {count}","aui.avatar.online":"online","aui.avatar.away":"assente","aui.avatar.busy":"occupato"}},dn={"pt-BR":{Space:"Espa\xE7o",Command:"Command",Control:"Control",Option:"Option",Return:"Return",Escape:"Escape",Delete:"Delete","Forward delete":"Delete para a frente","Up arrow":"Seta para cima","Down arrow":"Seta para baixo","Left arrow":"Seta para a esquerda","Right arrow":"Seta para a direita","Page up":"Page up","Page down":"Page down"},es:{Shift:"May\xFAs",Enter:"Intro",Space:"Espacio",Backspace:"Retroceso",Del:"Supr",Home:"Inicio",End:"Fin",PgUp:"Re P\xE1g",PgDn:"Av P\xE1g",Command:"Comando",Control:"Control",Option:"Opci\xF3n",Return:"Retorno",Escape:"Escape",Delete:"Suprimir","Forward delete":"Suprimir hacia delante","Up arrow":"Flecha arriba","Down arrow":"Flecha abajo","Left arrow":"Flecha izquierda","Right arrow":"Flecha derecha","Page up":"Retroceder p\xE1gina","Page down":"Avanzar p\xE1gina"},fr:{Shift:"Maj",Enter:"Entr\xE9e",Esc:"\xC9chap",Space:"Espace",Backspace:"Retour arri\xE8re",Del:"Suppr",Home:"D\xE9but",End:"Fin",PgUp:"Pg pr\xE9c",PgDn:"Pg suiv",Command:"Commande",Control:"Contr\xF4le",Option:"Option",Return:"Retour",Escape:"\xC9chappement",Delete:"Supprimer","Forward delete":"Supprimer vers l'avant","Up arrow":"Fl\xE8che vers le haut","Down arrow":"Fl\xE8che vers le bas","Left arrow":"Fl\xE8che vers la gauche","Right arrow":"Fl\xE8che vers la droite","Page up":"Page pr\xE9c\xE9dente","Page down":"Page suivante"},de:{Ctrl:"Strg",Shift:"Umschalt",Space:"Leertaste",Backspace:"R\xFCcktaste",Del:"Entf",Home:"Pos1",End:"Ende",PgUp:"Bild\u2191",PgDn:"Bild\u2193",Command:"Befehl",Control:"Steuerung",Option:"Wahl",Return:"Zeilenschalter",Escape:"Escape",Delete:"L\xF6schen","Forward delete":"Entfernen","Up arrow":"Pfeil nach oben","Down arrow":"Pfeil nach unten","Left arrow":"Pfeil nach links","Right arrow":"Pfeil nach rechts","Page up":"Bild auf","Page down":"Bild ab"},it:{Shift:"Maiusc",Enter:"Invio",Space:"Spazio",Del:"Canc",Home:"Inizio",End:"Fine",PgUp:"Pag\u2191",PgDn:"Pag\u2193",Command:"Comando",Control:"Controllo",Option:"Opzione",Return:"Invio",Escape:"Esc",Delete:"Elimina","Forward delete":"Canc","Up arrow":"Freccia su","Down arrow":"Freccia gi\xF9","Left arrow":"Freccia sinistra","Right arrow":"Freccia destra","Page up":"Pagina su","Page down":"Pagina gi\xF9"}},qu=new Set(["ar","he","fa","ur"]),pn="en",Ga=null,vo=new Set,mn=typeof document>"u",Dr=null,Br=()=>Dr??(Dr=(0,Mi.createContext)(null));function si(e){if(!e)return null;let t=String(e).replace("_","-").toLowerCase(),a=Object.keys(Ni);return a.find(i=>i.toLowerCase()===t)??a.find(i=>i.toLowerCase().split("-")[0]===t.split("-")[0])??null}function Ke(){if(mn){let a=null;try{a=(0,Mi.useContext)(Br())}catch{}return a??Ga??pn}if(Ga)return Ga;let e=document.documentElement.lang,t=typeof navigator<"u"?navigator.language:"";return si(e)??si(t)??pn}function hn(e){let t=si(e);return!t||t===Ga?Ke():(Ga=t,vo.forEach(a=>a()),Ga)}function gn(){return Object.keys(Ni)}function bn(e,t,a){Ni[e]={...Ni[e]??{},...t},a&&(dn[e]={...dn[e]??{},...a}),vo.forEach(i=>i())}function Gt(e=Ke()){return qu.has(String(e).toLowerCase().split("-")[0])}function y(e,t){let a=Ke(),i=Ni[a]?.[e]??Ni[pn][e];if(i==null)return e;if(typeof i=="object"){let o="other";try{o=new Intl.PluralRules(a).select(Number(t?.count))}catch{}i=i[o]??i.other??""}return t?i.replace(/\{(\w+)\}/g,(o,r)=>{let n=t[r];return n==null?o:r==="count"&&typeof n=="number"?ye(n):String(n)}):i}function vn(e){return dn[Ke()]?.[e]??e}function ye(e,t){try{return new Intl.NumberFormat(Ke(),t).format(e)}catch{return String(e)}}var $u=e=>(vo.add(e),()=>vo.delete(e));function re(){return(0,Mi.useSyncExternalStore)($u,Ke,Ke)}function xn({locale:e,children:t,...a}){let i=si(e);!mn&&i&&i!==Ga&&(Ga=i);let o=re(),r=mn&&i?i:o,n=Br().Provider;return(0,fn.jsx)(n,{value:r,children:(0,fn.jsx)("div",{lang:r,dir:Gt(r)?"rtl":"ltr",style:{display:"contents"},...a,children:t},r)})}var $a=F(le(),1),rt=F(U(),1);function Gi({name:e,src:t,size:a=32,shape:i,status:o,kind:r="person",seed:n,color:s,working:c,className:l,style:u,...d}){let[p,m]=(0,$a.useState)(null),[f,g]=(0,$a.useState)(null),h=r==="agent",b=qr.includes(a)?a:32,x=i==="circle"||i==="square"?i:h?"square":"circle",T=(n??e??"").trim(),M=!!t&&p!==t,E=M&&f===t,L=e?.trim(),_=d["aria-label"]??(L?o&&Fr[o]?`${L}, ${y("aui.avatar."+o)}`:L:void 0);return(0,rt.jsxs)(rt.Fragment,{children:[(0,rt.jsx)("style",{href:"ui-avatar-clean",precedence:"default",children:$r}),(0,rt.jsxs)("span",{className:["ui-avtc",l].filter(Boolean).join(" "),"data-size":b,"data-shape":x,"data-kind":h?"agent":"person","data-hue":h||!T?void 0:Vu(T),"data-ready":E?"":void 0,"data-working":h&&c?"":void 0,role:_?"img":void 0,"aria-label":_,"aria-hidden":_?void 0:!0,style:h&&s?{"--ui-avtc-mark":s,...u}:u,...d,children:[(0,rt.jsxs)("span",{className:"ui-avtc__face",children:[h?(0,rt.jsx)(Zu,{cells:Xu(T||"agent")}):(0,rt.jsx)(Gu,{name:e??""}),M&&(0,rt.jsx)("img",{className:"ui-avtc__img",src:t,alt:"",loading:"lazy",decoding:"async",draggable:!1,onLoad:()=>g(t),onError:()=>m(t),ref:k=>{k?.complete&&k.naturalWidth>0&&g(t)}})]}),o&&Fr[o]&&(0,rt.jsx)("span",{className:"ui-avtc__status","data-status":o,"aria-hidden":"true"})]})]})}function Wu({max:e=4,size:t=32,total:a,className:i,children:o,...r}){let n=$a.Children.toArray(o).filter($a.isValidElement),s=qr.includes(t)?t:32,c=Math.max(1,Math.floor(Number.isFinite(e)?e:4)),l=Math.max(n.length,Math.floor(Number.isFinite(a)?a:0)),u=n.slice(0,c),d=l-u.length,p=u[u.length-1]?.props.shape??(u[u.length-1]?.props.kind==="agent"?"square":"circle");return(0,rt.jsxs)(rt.Fragment,{children:[(0,rt.jsx)("style",{href:"ui-avatar-clean",precedence:"default",children:$r}),(0,rt.jsxs)("div",{role:"group",className:["ui-avtc__group",i].filter(Boolean).join(" "),"data-size":s,...r,children:[u.map(m=>m.type===Gi||typeof m.type=="object"?(0,$a.cloneElement)(m,{size:s}):m),d>0&&(0,rt.jsx)("span",{className:"ui-avtc__more","data-shape":p,role:"img","aria-label":y("aui.avatar.more",{count:d}),children:d>99?"99+":`+${d}`})]})]})}var qr=[20,24,32,40],Fr={online:"online",away:"away",busy:"busy"},Vu=e=>{let t=7;for(let a of e)t=t*31+a.codePointAt(0)>>>0;return String(t%8)},xo,Hr=e=>{if(xo===void 0){let t=Intl.Segmenter;xo=t?new t(void 0,{granularity:"grapheme"}):null}return xo?Array.from(xo.segment(e),t=>t.segment):Array.from(e)},Or=/[\p{L}\p{N}]/u,ju=/\p{Extended_Pictographic}|\p{Regional_Indicator}/u,Uu=/^(jr|sr|ii|iii|iv|vi|phd|md|esq)\.?$/i;function Ku(e){let t=e.trim().split(/\s+/).filter(Boolean);if(!t.length)return"";let a=Hr(t[0])[0];if(a&&ju.test(a)&&!Or.test(a))return a;let i=t.filter((r,n,s)=>!(n>0&&n===s.length-1&&Uu.test(r))).map(r=>Hr(r).find(n=>Or.test(n))).filter(r=>!!r);return i.length?(i.length>1?i[0]+i[i.length-1]:i[0]).toLocaleUpperCase():a??""}function Gu({name:e}){let t=Ku(e);return(0,rt.jsx)("span",{className:"ui-avtc__initials",dir:"auto","aria-hidden":"true",children:t||(0,rt.jsxs)("svg",{className:"ui-avtc__anon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round",children:[(0,rt.jsx)("path",{d:"M20 21C19.713 17.269 16.729 14.315 12.995 14.066L12 14C11.645 14.01 11.313 14.023 11.001 14.038C7.3 14.219 4.284 17.306 4 21"}),(0,rt.jsx)("circle",{cx:"12",cy:"7",r:"4"})]})})}var Yu=[0,120,240,120,240,360,240,360,480],Xu=e=>{let t=0;for(let a of e)t=t*31+a.charCodeAt(0)>>>0;for(let a=0;a<64;a++){let i=t>>a%26&63,o=[0,1,2].flatMap(r=>{let n=i>>r*2&1,s=i>>r*2+1&1;return[n,s,n]});if(o.filter(Boolean).length>=5)return o;t=t*1103515245+12345>>>0}return[1,0,1,0,1,0,1,0,1]};function Zu({cells:e}){return(0,rt.jsx)("span",{className:"ui-avtc__mark","aria-hidden":"true",children:e.map((t,a)=>(0,rt.jsx)("i",{"data-on":t?"":void 0,style:{animationDelay:`${Yu[a]}ms`}},a))})}var $r=`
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
`;var Wr=F(le(),1),Yt=F(U(),1);function Pa({tone:e="neutral",size:t="sm",dot:a,live:i,icon:o,count:r,max:n=99,className:s,children:c,...l}){let u=Qu.includes(e)?e:"neutral",d=t==="md"?"md":"sm",p=typeof r=="number"&&Number.isFinite(r),m=p?null:i||a?"dot":o!=null&&o!==!1?"icon":null;return!p&&!m&&(c==null||c===!1||c==="")?null:(0,Yt.jsxs)(Yt.Fragment,{children:[(0,Yt.jsx)("style",{href:"ui-badge-clean",precedence:"default",children:id}),(0,Yt.jsxs)("span",{className:["ui-bdgc",s].filter(Boolean).join(" "),"data-tone":u,"data-size":d,"data-count":p?"":void 0,"data-lead":m??void 0,...l,children:[m==="dot"&&(0,Yt.jsx)("span",{className:"ui-bdgc__dot","data-live":i?"":void 0,"aria-hidden":"true"}),m==="icon"&&(0,Yt.jsx)("span",{className:"ui-bdgc__icon","aria-hidden":"true",children:(0,Yt.jsx)(td,{icon:o})}),p?Ju(r,n):(0,Yt.jsx)("span",{className:"ui-bdgc__label",children:c})]})]})}var Qu=["neutral","info","success","warning","danger","purple"],Ju=(e,t)=>{let a=Math.max(0,Math.floor(e)),i=Math.max(0,Math.floor(Number.isFinite(t)?t:99)),o=r=>new Intl.NumberFormat().format(r);return a>i?`${o(i)}+`:o(a)},ed=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function td({icon:e}){return ed(e)?(0,Yt.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],o)=>(0,Wr.createElement)(t,{...i,key:String(a??o),..."strokeWidth"in i?{strokeWidth:ad}:null}))}):(0,Yt.jsx)(Yt.Fragment,{children:e})}var ad=2,id=`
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
`;var kt=F(le(),1),xe=F(U(),1);function od({items:e,separator:t="slash",maxItems:a=4,className:i,"aria-label":o=y("aui.breadcrumb"),ref:r,...n}){let s=(0,kt.useRef)(null),c=e.length,l=c>Math.max(2,a)?c-Math.max(2,a):0,[u,d]=(0,kt.useState)(0),[,p]=(0,kt.useState)(0),m=e.map(M=>M.label).join("\0")+`|${a}`,[f,g]=(0,kt.useState)(m);f!==m&&(g(m),d(0));let h=Math.min(Math.max(0,c-2),l+u),b=e.slice(1,1+h);if((0,kt.useLayoutEffect)(()=>{let M=s.current;!M||h>=c-2||rd(M)>M.clientWidth+1&&d(E=>E+1)}),(0,kt.useEffect)(()=>{let M=s.current;if(!M||typeof ResizeObserver>"u")return;let E=M.clientWidth,L=new ResizeObserver(()=>{Math.abs(M.clientWidth-E)<1||(E=M.clientWidth,d(0),p(E))});return L.observe(M),()=>L.disconnect()},[c===0]),c===0)return null;let x=M=>(0,xe.jsx)("li",{className:"ui-bcrc__sep",role:"presentation","aria-hidden":"true",children:t==="slash"?"/":t==="chevron"?(0,xe.jsx)(dd,{}):t},M),T=[];return e.forEach((M,E)=>{if(E>0&&E<=h){E===1&&(T.push(x("s-more")),T.push((0,xe.jsx)("li",{className:"ui-bcrc__item",children:(0,xe.jsx)(cd,{items:b})},"more")));return}E>0&&T.push(x(`s-${E}`));let L=E===c-1;T.push((0,xe.jsx)("li",{className:"ui-bcrc__item","data-current":L||void 0,children:(0,xe.jsx)(nd,{item:M,current:L})},`${E}-${M.label}`))}),(0,xe.jsxs)("nav",{...n,ref:r,"aria-label":o,className:["ui-bcrc",i].filter(Boolean).join(" "),"data-tight":h>=c-2&&c>2?"":void 0,children:[(0,xe.jsx)("style",{href:"ui-breadcrumb-clean",precedence:"default",children:fd}),(0,xe.jsx)("ol",{ref:s,className:"ui-bcrc__list",children:T})]})}function nd({item:e,current:t}){let a=(0,xe.jsxs)(xe.Fragment,{children:[e.icon!=null&&(0,xe.jsx)("span",{className:"ui-bcrc__icon","aria-hidden":"true",children:(0,xe.jsx)(Vr,{icon:e.icon})}),(0,xe.jsx)("span",{className:"ui-bcrc__label","data-label":"",dir:"auto",children:e.label})]});return t?(0,xe.jsx)("span",{className:"ui-bcrc__current","aria-current":"page",onPointerEnter:yo(e.label),children:a}):e.href?(0,xe.jsx)("a",{className:"ui-bcrc__link",href:e.href,onClick:e.onClick,onPointerEnter:yo(e.label),children:a}):e.onClick?(0,xe.jsx)("button",{type:"button",className:"ui-bcrc__link",onClick:e.onClick,onPointerEnter:yo(e.label),children:a}):(0,xe.jsx)("span",{className:"ui-bcrc__link","data-static":"",onPointerEnter:yo(e.label),children:a})}var yo=e=>t=>{let a=t.currentTarget.querySelector("[data-label]");a&&(a.scrollWidth>a.clientWidth+1?t.currentTarget.title=e:t.currentTarget.removeAttribute("title"))};function rd(e){let t=0;for(let a of Array.from(e.children)){let i=a.querySelector("[data-label]"),o=a.getBoundingClientRect().width;t+=i?o-i.getBoundingClientRect().width+Math.min(i.scrollWidth,sd):o}return t}var sd=200;function cd({items:e}){let t=(0,kt.useId)(),[a,i]=(0,kt.useState)(!1),o=(0,kt.useRef)(null),r=(0,kt.useRef)(null),n=()=>Array.from(r.current?.querySelectorAll("[role='menuitem']")??[]),s=u=>{i(!1),u&&o.current?.focus({preventScroll:!0})};(0,kt.useLayoutEffect)(()=>{let u=r.current,d=o.current;if(!a||!u||!d)return;"showPopover"in u&&!u.matches(":popover-open")&&u.showPopover();let p=()=>ld(u,d.getBoundingClientRect());return p(),n()[0]?.focus({preventScroll:!0}),window.addEventListener("resize",p),window.addEventListener("scroll",p,!0),()=>{window.removeEventListener("resize",p),window.removeEventListener("scroll",p,!0),"hidePopover"in u&&u.isConnected&&u.matches(":popover-open")&&u.hidePopover()}},[a]),(0,kt.useEffect)(()=>{if(!a)return;let u=d=>{let p=d.target;!r.current?.contains(p)&&!o.current?.contains(p)&&i(!1)};return document.addEventListener("pointerdown",u,!0),()=>document.removeEventListener("pointerdown",u,!0)},[a]);let c=u=>{let d=n(),p=d.indexOf(document.activeElement),m=f=>d[(f+d.length)%d.length]?.focus();if(u.key==="ArrowDown")m(p+1);else if(u.key==="ArrowUp")m(p-1);else if(u.key==="Home")m(0);else if(u.key==="End")m(d.length-1);else if(u.key==="Escape")s(!0);else return u.key==="Tab"?i(!1):void 0;u.preventDefault(),u.stopPropagation()},l=u=>d=>{u.onClick?.(d),s(!u.href)};return(0,xe.jsxs)(xe.Fragment,{children:[(0,xe.jsx)("button",{ref:o,type:"button",className:"ui-bcrc__more","aria-label":y("aui.showMoreCrumbs",{count:e.length}),"aria-haspopup":"menu","aria-expanded":a,"aria-controls":a?`${t}-menu`:void 0,title:e.map(u=>u.label).join(" / "),onClick:()=>i(u=>!u),onKeyDown:u=>{u.key==="ArrowDown"&&!a&&(u.preventDefault(),i(!0))},children:(0,xe.jsx)(pd,{})}),a&&(0,xe.jsx)("div",{ref:r,id:`${t}-menu`,className:"ui-bcrc__menu",role:"menu","aria-label":y("aui.moreCrumbs"),popover:"manual",onKeyDown:c,children:e.map((u,d)=>{let p=(0,xe.jsxs)(xe.Fragment,{children:[(0,xe.jsx)("span",{className:"ui-bcrc__menu-icon","aria-hidden":"true",children:u.icon!=null?(0,xe.jsx)(Vr,{icon:u.icon}):(0,xe.jsx)(md,{})}),(0,xe.jsx)("span",{className:"ui-bcrc__menu-label",dir:"auto",children:u.label})]}),m={"--depth":Math.min(d,3)};return u.href?(0,xe.jsx)("a",{role:"menuitem",tabIndex:-1,className:"ui-bcrc__menu-item",style:m,href:u.href,title:u.label,onClick:l(u),children:p},d):(0,xe.jsx)("button",{type:"button",role:"menuitem",tabIndex:-1,className:"ui-bcrc__menu-item",style:m,title:u.label,"aria-disabled":u.onClick?void 0:!0,onClick:u.onClick?l(u):void 0,children:p},d)})})]})}function ld(e,t){let o=document.documentElement.clientWidth||window.innerWidth,r=window.innerHeight;e.style.maxHeight="";let n=e.offsetWidth,s=e.offsetHeight,c=r-t.bottom-6-8,l=t.top-6-8,u=c>=s||c>=l,d=Math.max(120,Math.min(s,u?c:l)),m=getComputedStyle(e).direction==="rtl"?t.right-n:t.left-4;m=Math.min(Math.max(8,m),o-8-n),e.style.top=`${Math.round(u?t.bottom+6:t.top-6-d)}px`,e.style.left=`${Math.round(m)}px`,s>d&&(e.style.maxHeight=`${d}px`),e.dataset.side=u?"bottom":"top"}var ud=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function Vr({icon:e}){return ud(e)?(0,xe.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],o)=>(0,kt.createElement)(t,{...i,key:String(a??o)}))}):(0,xe.jsx)(xe.Fragment,{children:e})}function dd(){return(0,xe.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:(0,xe.jsx)("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function pd(){return(0,xe.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","aria-hidden":"true",children:(0,xe.jsx)("path",{d:"M6 12.5V12m12 .5V12m-6 .5V12m-5 .5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Zm12 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0Zm-6 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"})})}function md(){return(0,xe.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:[(0,xe.jsx)("path",{d:"M19 15h-7c-3.77 0-5.66 0-6.83-1.17C4 12.66 4 10.77 4 7V4"}),(0,xe.jsx)("path",{d:"M15 20s5-3.68 5-5-5-5-5-5"})]})}var fd=`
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
`;var da=F(le(),1),Xt=F(U(),1);function Ve({variant:e="primary",size:t="md",loading:a=!1,icon:i,iconRight:o,children:r,className:n,disabled:s,onClick:c,onPointerEnter:l,type:u="button",ref:d,...p}){let m=typeof r=="string"?r:void 0,f=r!=null&&r!==!1&&r!=="",g=!f&&!!(i||o),h=hd.includes(e)?e:"primary",b=gd.includes(t)?t:"md",x=(0,da.useRef)(null),T=(0,da.useRef)(0),[M,E]=(0,da.useState)(!1);(0,da.useEffect)(()=>E(!0),[]);let L=m??"label",_=a&&i?"spinner":Ur(i),k=Ur(o),N=`${L}|${_}|${k}`,A=(0,da.useRef)(N);return(0,da.useLayoutEffect)(()=>{let I=x.current;if(!I)return;let w=I.getBoundingClientRect().width,v=T.current,S=A.current!==N;T.current=w,A.current=N,!(!S||!v||Math.abs(v-w)<.5)&&(window.matchMedia("(prefers-reduced-motion: reduce)").matches||I.animate([{width:`${v}px`,whiteSpace:"nowrap"},{width:`${w}px`,whiteSpace:"nowrap"}],{duration:480,easing:"cubic-bezier(0.25, 1, 0.5, 1)"}))}),(0,Xt.jsxs)(Xt.Fragment,{children:[(0,Xt.jsx)("style",{href:"ui-button-clean",precedence:"default",children:xd}),(0,Xt.jsxs)("button",{type:u,className:["ui-buttonc",n].filter(Boolean).join(" "),"data-variant":h,"data-size":b,"data-loading":a||void 0,"data-icon-only":g||void 0,"data-icon-left":!g&&!!i||void 0,"data-icon-right":!g&&!!o||void 0,"data-ready":M||void 0,ref:I=>{x.current=I,typeof d=="function"?d(I):d&&(d.current=I)},disabled:s,"aria-busy":a||void 0,"aria-disabled":a||void 0,onClick:I=>{if(a){I.preventDefault();return}c?.(I)},onPointerEnter:I=>{let w=I.currentTarget.querySelector(".ui-buttonc__label");w&&m&&!p.title&&(w.title=w.scrollWidth>w.clientWidth+1?m:""),l?.(I)},...p,children:[i&&(0,Xt.jsx)("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:jr,children:a?(0,Xt.jsx)(bd,{}):i},`icon-${_}`),f&&(0,Xt.jsx)("span",{className:"ui-buttonc__label","data-text":m,dir:"auto",children:r},`label-${L}`),o&&(0,Xt.jsx)("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:jr,children:o},`icon-right-${k}`)]})]})}var hd=["primary","secondary","ghost","destructive"],gd=["sm","md","lg"],jr=e=>{e.target instanceof HTMLImageElement&&(e.target.style.visibility="hidden")},bd=()=>(0,Xt.jsxs)("svg",{className:"ui-buttonc__spinner",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",children:[(0,Xt.jsx)("circle",{cx:"12",cy:"12",r:"8.5",opacity:.2}),(0,Xt.jsx)("path",{d:"M12 3.5a8.5 8.5 0 0 1 8.5 8.5"})]}),yn=new WeakMap,vd=1;function Ur(e){if(!(0,da.isValidElement)(e)||typeof e.type=="string")return 0;let t=e.type;return yn.has(t)||yn.set(t,vd++),yn.get(t)}var xd=`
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
`;var Ft=F(U(),1);function yd({as:e="div",interactive:t,selected:a,className:i,children:o,...r}){let n=["div","section","article","li"].includes(e)?e:"div";return(0,Ft.jsxs)(Ft.Fragment,{children:[(0,Ft.jsx)("style",{href:"ui-card-clean",precedence:"default",children:Nd}),(0,Ft.jsx)(n,{className:["ui-crdc",i].filter(Boolean).join(" "),"data-interactive":t?"":void 0,"data-selected":a?"":void 0,...r,children:o})]})}function _d({title:e,description:t,icon:a,action:i,titleAs:o="h3",className:r,children:n,...s}){let c=["h2","h3","h4","p"].includes(o)?o:"h3",l=u=>u!=null&&u!==!1&&u!=="";return(0,Ft.jsxs)("div",{className:["ui-crdc__head",r].filter(Boolean).join(" "),...s,children:[l(a)&&(0,Ft.jsx)("span",{className:"ui-crdc__icon",children:a}),(0,Ft.jsxs)("div",{className:"ui-crdc__titles",children:[l(e)&&(0,Ft.jsx)(c,{className:"ui-crdc__title",children:e}),l(t)&&(0,Ft.jsx)("p",{className:"ui-crdc__desc",children:t}),n]}),l(i)&&(0,Ft.jsx)("div",{className:"ui-crdc__action",children:i})]})}function wd({className:e,...t}){return(0,Ft.jsx)("div",{className:["ui-crdc__body",e].filter(Boolean).join(" "),...t})}function kd({className:e,...t}){return(0,Ft.jsx)("div",{className:["ui-crdc__foot",e].filter(Boolean).join(" "),...t})}var Nd=`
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
`;var Ci=F(le(),1),Ht=F(U(),1);function Kr({label:e,description:t,indeterminate:a=!1,error:i,variant:o="plain",className:r,id:n,disabled:s,ref:c,"aria-describedby":l,...u}){let d=(0,Ci.useId)(),p=n??`${d}-input`,m=`${d}-desc`,f=`${d}-error`,g=(0,Ci.useRef)(null),h=i!=null&&typeof i!="boolean"&&i!=="";return(0,Ci.useEffect)(()=>{g.current&&(g.current.indeterminate=a)},[a]),(0,Ht.jsxs)("div",{className:["ui-chkc",r].filter(Boolean).join(" "),"data-variant":o==="card"?"card":"plain","data-invalid":i?!0:void 0,"data-disabled":s||void 0,children:[(0,Ht.jsx)("style",{href:"ui-checkbox-clean",precedence:"default",children:Md}),(0,Ht.jsxs)("label",{className:"ui-chkc__row",htmlFor:p,children:[(0,Ht.jsxs)("span",{className:"ui-chkc__control",children:[(0,Ht.jsx)("input",{...u,ref:b=>{g.current=b,b&&(b.indeterminate=a),typeof c=="function"?c(b):c&&(c.current=b)},id:p,type:"checkbox",className:"ui-chkc__input",disabled:s,"aria-invalid":i?!0:void 0,"aria-describedby":[l,t?m:null,h?f:null].filter(Boolean).join(" ")||void 0,"data-indeterminate":a||void 0}),(0,Ht.jsx)("span",{className:"ui-chkc__box","aria-hidden":"true",children:(0,Ht.jsxs)("svg",{className:"ui-chkc__mark",viewBox:"0 0 16 16",width:"16",height:"16",children:[(0,Ht.jsx)("path",{className:"ui-chkc__tick",d:"M4 8.5 6.75 11.25 12 5",pathLength:1}),(0,Ht.jsx)("path",{className:"ui-chkc__dash",d:"M4.5 8h7",pathLength:1})]})})]}),(e!=null||t!=null)&&(0,Ht.jsxs)("span",{className:"ui-chkc__text",children:[e!=null&&(0,Ht.jsx)("span",{className:"ui-chkc__label",children:e}),t!=null&&(0,Ht.jsx)("span",{className:"ui-chkc__desc",id:m,children:t})]})]}),h&&(0,Ht.jsx)("p",{className:"ui-chkc__error",id:f,"aria-live":"polite",children:i})]})}var Md=`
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
`;var pa=F(le(),1),ft=F(U(),1);function Cd({code:e,language:t,filename:a,showLineNumbers:i=!1,highlightLines:o,wrap:r=!1,maxHeight:n,copyable:s=!0,onCopy:c,className:l,style:u}){let d=typeof e=="string"?e:e==null?"":String(e),p=d.replace(/\r\n?/g,`
`).replace(/\n$/,""),m=Ad(t),f=(0,pa.useMemo)(()=>Pd(zd(p,m)),[p,m]),g=(0,pa.useMemo)(()=>new Set(Array.isArray(o)?o:[]),[o]),h=a||Sd(t),b=(0,pa.useRef)(null),[x,T]=(0,pa.useState)(!1),[M,E]=(0,pa.useState)(!1);(0,pa.useLayoutEffect)(()=>{let N=b.current;if(!N)return;let A=()=>T(N.scrollWidth>N.clientWidth+1||N.scrollHeight>N.clientHeight+1);A();let I=new ResizeObserver(A);return I.observe(N),N.firstElementChild&&I.observe(N.firstElementChild),()=>I.disconnect()},[p,r,n,i]),(0,pa.useEffect)(()=>{if(!M)return;let N=window.setTimeout(()=>E(!1),1400);return()=>window.clearTimeout(N)},[M]);let L=()=>Id(d).then(N=>{N&&(E(!0),c?.(d))}),_=!!h||s,k=String(f.length).length;return(0,ft.jsxs)("figure",{className:["ui-codec",l].filter(Boolean).join(" "),"data-wrap":r||void 0,"data-numbers":i||void 0,style:{...u,"--ui-codec-digits":k},children:[(0,ft.jsx)("style",{href:"ui-code-block-clean",precedence:"default",children:Dd}),_&&(0,ft.jsxs)("figcaption",{className:"ui-codec__head",children:[(0,ft.jsx)("span",{className:"ui-codec__label",dir:"auto",title:h||void 0,children:h}),s&&(0,ft.jsxs)("button",{type:"button",className:"ui-codec__copy","data-copied":M||void 0,"aria-label":M?y("aui.copied"):y("aui.copyCode"),title:M?y("aui.copied"):y("aui.copyCode"),onClick:L,children:[(0,ft.jsxs)("svg",{className:"ui-codec__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[(0,ft.jsx)("rect",{x:"5.5",y:"5.5",width:"8.5",height:"8.5",rx:"2"}),(0,ft.jsx)("path",{d:"M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25"})]}),(0,ft.jsx)("svg",{className:"ui-codec__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:(0,ft.jsx)("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9"})})]})]}),s&&(0,ft.jsx)("span",{className:"ui-codec__sr",role:"status",children:M?y("aui.copied"):""}),(0,ft.jsx)("div",{ref:b,className:"ui-codec__scroll",style:n!=null?{maxHeight:n}:void 0,tabIndex:x?0:void 0,role:x?"region":void 0,"aria-label":x?y("aui.codeRegion",{label:h||y("aui.code")}):void 0,children:(0,ft.jsx)("pre",{className:"ui-codec__pre",dir:"ltr",children:(0,ft.jsx)("code",{className:"ui-codec__code",children:f.map((N,A)=>(0,ft.jsxs)("span",{className:"ui-codec__line","data-marked":g.has(A+1)||void 0,children:[i&&(0,ft.jsx)("span",{className:"ui-codec__ln","aria-hidden":"true",children:A+1}),(0,ft.jsx)("span",{className:"ui-codec__text",children:N.map(([I,w],v)=>I?(0,ft.jsx)("span",{className:`ui-codec__t-${I}`,children:w},v):w)})]},A))})})})]})}var Ed={ts:"js",tsx:"js",typescript:"js",js:"js",jsx:"js",javascript:"js",mjs:"js",cjs:"js",json:"json",jsonc:"json",bash:"bash",sh:"bash",shell:"bash",zsh:"bash",console:"bash",python:"python",py:"python"},Td={ts:"TypeScript",typescript:"TypeScript",tsx:"TSX",js:"JavaScript",javascript:"JavaScript",jsx:"JSX",mjs:"JavaScript",cjs:"JavaScript",json:"JSON",jsonc:"JSON",bash:"Bash",sh:"Shell",shell:"Shell",zsh:"Zsh",console:"Terminal",python:"Python",py:"Python"},Ad=e=>e?Ed[e.toLowerCase()]??null:null,Sd=e=>e?Td[e.toLowerCase()]??e:"",_n="(?![\\s\\S])",Gr=`\\/\\*[\\s\\S]*?(?:\\*\\/|${_n})`,Ld={js:[["com",`\\/\\/[^\\n]*|${Gr}`],["str","\"(?:[^\"\\\\\\n]|\\\\.)*\"?|'(?:[^'\\\\\\n]|\\\\.)*'?|`(?:[^`\\\\]|\\\\[\\s\\S])*`?"],["num","\\b0[xXbBoO][\\da-fA-F_]+n?\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?n?\\b"],["lit","\\b(?:true|false|null|undefined|NaN|Infinity)\\b"],["kw","\\b(?:abstract|as|async|await|break|case|catch|class|const|continue|debugger|declare|default|delete|do|else|enum|export|extends|finally|for|from|function|if|implements|import|in|instanceof|interface|keyof|let|new|of|private|protected|public|readonly|return|satisfies|static|super|switch|this|throw|try|type|typeof|var|void|while|with|yield)\\b"],["fn","(?<![\\w$])[A-Za-z_$][\\w$]*(?=\\s*\\()"]],json:[["com",`\\/\\/[^\\n]*|${Gr}`],["key",'"(?:[^"\\\\\\n]|\\\\.)*"(?=\\s*:)'],["str",'"(?:[^"\\\\\\n]|\\\\.)*"?'],["num","-?\\b\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b"],["lit","\\b(?:true|false|null)\\b"]],bash:[["com","(?<![^\\s;|&(])#[^\\n]*"],["str",`"(?:[^"\\\\]|\\\\[\\s\\S])*"?|'[^']*'?`],["var","\\$\\{[^}\\n]*\\}?|\\$[A-Za-z_]\\w*|\\$[0-9@#?*$!-]"],["kw","\\b(?:if|then|else|elif|fi|for|in|do|done|while|until|case|esac|function|return|export|local|readonly|unset|exit)\\b"],["fn","(?<=^[ \\t]*|[|;&(][ \\t]*)[A-Za-z_.\\/~][\\w.\\/~+-]*(?![\\w=])"]],python:[["com","#[^\\n]*"],["str",`(?:\\b[rRbBuUfF]{1,2})?(?:"""[\\s\\S]*?(?:"""|${_n})|'''[\\s\\S]*?(?:'''|${_n})|"(?:[^"\\\\\\n]|\\\\.)*"?|'(?:[^'\\\\\\n]|\\\\.)*'?)`],["fn","@[A-Za-z_][\\w.]*"],["num","\\b0[xXoObB][\\da-fA-F_]+\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?j?\\b"],["lit","\\b(?:True|False|None|self|cls)\\b"],["kw","\\b(?:and|as|assert|async|await|break|case|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|match|nonlocal|not|or|pass|raise|return|try|while|with|yield)\\b"],["fn","\\b[A-Za-z_]\\w*(?=\\s*\\()"]]},Yr=new Map;function Rd(e){let t=Yr.get(e);if(!t){let a=Ld[e];t={re:new RegExp(a.map(([,i])=>`(${i})`).join("|"),"gm"),kinds:a.map(([i])=>i)},Yr.set(e,t)}return t}function zd(e,t){if(!t||!e)return[[null,e]];let{re:a,kinds:i}=Rd(t);a.lastIndex=0;let o=[],r=0,n;for(;n=a.exec(e);){if(!n[0]){a.lastIndex++;continue}n.index>r&&o.push([null,e.slice(r,n.index)]);let s=n.findIndex((c,l)=>l>0&&c!==void 0);o.push([i[s-1]??null,n[0]]),r=n.index+n[0].length}return r<e.length&&o.push([null,e.slice(r)]),o}function Pd(e){let t=[[]];for(let[a,i]of e)i.split(`
`).forEach((o,r)=>{r&&t.push([]),o&&t[t.length-1].push([a,o])});return t}async function Id(e){try{return await navigator.clipboard.writeText(e),!0}catch{let t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.cssText="position:fixed;opacity:0;pointer-events:none",document.body.appendChild(t),t.select();let a=!1;try{a=document.execCommand("copy")}catch{a=!1}return t.remove(),a}}var Dd=`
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
`;var je=F(le(),1),Ge=F(U(),1);function Xi({open:e,defaultOpen:t,onOpenChange:a,trigger:i,title:o,description:r,size:n="md",width:s,initialFocus:c,contained:l,children:u,footer:d,closeOnBackdrop:p=!0,closeButton:m=!0,closeLabel:f=y("aui.close"),...g}){let[h,b,x]=Qr(e,t,a);return(0,Ge.jsxs)(Ge.Fragment,{children:[Jr(i,h,b,x),(0,Ge.jsx)(Zr,{...g,open:h,onDismiss:()=>b(!1),title:o,description:r,size:n,width:s,initialFocus:c,contained:l,closeOnBackdrop:p,opener:x,close:m?{label:f,onClick:()=>b(!1)}:void 0,footer:d,children:u})]})}function Bd({open:e,defaultOpen:t,onOpenChange:a,trigger:i,title:o,description:r,size:n="sm",width:s,initialFocus:c,contained:l,children:u,confirmLabel:d=y("aui.confirm"),cancelLabel:p=y("aui.cancel"),onConfirm:m,onCancel:f,danger:g,...h}){let[b,x,T]=Qr(e,t,a),[M,E]=(0,je.useState)(!1),L=(0,je.useRef)(null),_=()=>{M||(f?.(),x(!1))},k=async()=>{if(M)return;let N=m?.();if(!N||typeof N.then!="function")return x(!1);E(!0);try{await N,x(!1)}catch{}finally{E(!1)}};return(0,Ge.jsxs)(Ge.Fragment,{children:[Jr(i,b,x,T),(0,Ge.jsx)(Zr,{...h,alert:!0,open:b,onDismiss:_,title:o,description:r,size:n,width:s,initialFocus:c??L,contained:l,closeOnBackdrop:!1,busy:M,opener:T,footer:(0,Ge.jsxs)(Ge.Fragment,{children:[(0,Ge.jsx)("button",{ref:L,type:"button",className:"ui-dlgc__btn",disabled:M,onClick:_,children:p}),(0,Ge.jsxs)("button",{type:"button",className:"ui-dlgc__btn","data-tone":g?"danger":"primary","data-busy":M||void 0,"aria-disabled":M||void 0,onClick:k,children:[(0,Ge.jsx)("span",{className:"ui-dlgc__btn-label",children:d}),M&&(0,Ge.jsx)("span",{className:"ui-dlgc__spin","aria-hidden":"true"})]})]}),children:u})]})}var kn=200;function Zr({open:e,onDismiss:t,title:a,description:i,size:o="md",width:r,initialFocus:n,contained:s,closeOnBackdrop:c,opener:l,alert:u,busy:d,close:p,footer:m,children:f,className:g,style:h,...b}){let x=(0,je.useId)(),T=`${x}-title`,M=`${x}-desc`,E=(0,je.useRef)(null),L=(0,je.useRef)(null),_=(0,je.useRef)(t);_.current=t;let k=(0,je.useRef)(d);k.current=d;let N=(0,je.useRef)(e),[A,I]=(0,je.useState)(e),[w,v]=(0,je.useState)(!1),[S,O]=(0,je.useState)(e);e!==S&&(O(e),e?(I(!0),v(!1)):A&&v(!0)),(0,je.useEffect)(()=>{if(!w)return;let B=window.setTimeout(()=>{I(!1),v(!1)},Xr()?0:kn);return()=>window.clearTimeout(B)},[w]),(0,je.useLayoutEffect)(()=>{let B=E.current;if(!A||!B)return;let q=l.current??document.activeElement;l.current=null;let V=!s;B.open||(V?B.showModal():B.show()),V&&Od(),(V||!N.current)&&(n?.current??B.querySelector("[data-autofocus]")??wn(B.querySelector(".ui-dlgc__body"))??wn(B.querySelector(".ui-dlgc__foot"))??wn(B)??L.current)?.focus({preventScroll:!0}),N.current=!1;let j=Y=>{Y.preventDefault(),k.current||_.current()},H=()=>{if(!B.open){if(!k.current)return _.current();V?B.showModal():B.show()}},$=Y=>{Y.key==="Escape"&&(Y.stopPropagation(),!V&&!Y.defaultPrevented&&j(Y)),Y.key==="Tab"&&!V&&Hd(Y,B)};return B.addEventListener("cancel",j),B.addEventListener("close",H),B.addEventListener("keydown",$),()=>{B.removeEventListener("cancel",j),B.removeEventListener("close",H),B.removeEventListener("keydown",$);let Y=B.contains(document.activeElement);B.open&&B.close(),V&&qd();let R=document.activeElement;q?.isConnected&&(Y||!R||R===document.body)&&q.focus({preventScroll:!0})}},[A]);let C=(0,je.useRef)(!1),P=B=>{let q=C.current&&B.target===B.currentTarget;if(C.current=!1,!(!q||w)){if(c&&!d)return _.current();Xr()||L.current?.animate([{transform:"scale(1)"},{transform:"scale(1.012)"},{transform:"scale(1)"}],{duration:240,easing:"ease-out"})}};if(!A)return null;let D=r!=null?{"--ui-dlgc-w":typeof r=="number"?`${r}px`:r}:void 0;return(0,Ge.jsxs)("dialog",{...b,ref:E,className:["ui-dlgc",g].filter(Boolean).join(" "),style:h,role:u?"alertdialog":b.role,"aria-modal":s?!0:void 0,"aria-labelledby":T,"aria-describedby":_o(i)?M:b["aria-describedby"],"aria-busy":d||void 0,"data-contained":s||void 0,"data-leaving":w||void 0,onPointerDown:B=>C.current=B.target===B.currentTarget,onClick:P,children:[(0,Ge.jsx)("style",{href:"ui-dialog-clean",precedence:"default",children:$d}),(0,Ge.jsxs)("div",{ref:L,className:"ui-dlgc__panel","data-size":o,"data-alert":u||void 0,tabIndex:-1,style:D,children:[(0,Ge.jsxs)("div",{className:"ui-dlgc__head",children:[(0,Ge.jsxs)("div",{className:"ui-dlgc__heading",children:[(0,Ge.jsx)("h2",{className:"ui-dlgc__title",id:T,children:a}),_o(i)&&(0,Ge.jsx)("p",{className:"ui-dlgc__desc",id:M,children:i})]}),p&&(0,Ge.jsx)("button",{type:"button",className:"ui-dlgc__close","aria-label":p.label,title:p.label,onClick:p.onClick,children:(0,Ge.jsx)("svg",{viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",focusable:"false",children:(0,Ge.jsx)("path",{d:"M18 6L6.00081 17.9992M17.9992 18L6 6.00085",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round"})})})]}),_o(f)&&(0,Ge.jsx)("div",{className:"ui-dlgc__body",children:f}),_o(m)&&(0,Ge.jsx)("div",{className:"ui-dlgc__foot",children:m})]})]})}function Qr(e,t,a){let[i,o]=(0,je.useState)(t??!1),r=(0,je.useRef)(null),n=e!==void 0,s=n?e:i;return[s,l=>{l!==s&&(n||o(l),a?.(l))},r]}function Jr(e,t,a,i){return e&&!(0,je.isValidElement)(e)&&(e=je.Children.toArray(e)[0]),(0,je.isValidElement)(e)?(0,je.cloneElement)(e,{"aria-haspopup":"dialog","aria-expanded":t,onClick:o=>{e.props.onClick?.(o),!o.defaultPrevented&&(i.current=o.currentTarget,a(!0))}}):null}var _o=e=>e!=null&&typeof e!="boolean"&&e!=="",Xr=()=>typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,Fd="input, textarea, select, button, [href], [tabindex], [contenteditable='true']",es=e=>e?[...e.querySelectorAll(Fd)].filter(t=>t.tabIndex>=0&&!t.disabled&&t.getClientRects().length>0):[],wn=e=>es(e)[0]??null;function Hd(e,t){let a=es(t);if(!a.length)return e.preventDefault();let i=a[0],o=a[a.length-1],r=document.activeElement,n=!r||!a.includes(r);e.shiftKey&&(r===i||n)?(e.preventDefault(),o.focus()):!e.shiftKey&&(r===o||n)&&(e.preventDefault(),i.focus())}var Nn=0,Yi=null;function Od(){if(Nn++>0)return;let e=document.documentElement,t=window.innerWidth-e.clientWidth;Yi={overflow:e.style.overflow,gutter:e.style.scrollbarGutter},e.style.overflow="hidden",t>0&&(e.style.scrollbarGutter="stable")}function qd(){if(--Nn>0||!Yi)return;Nn=0;let e=document.documentElement;e.style.overflow=Yi.overflow,e.style.scrollbarGutter=Yi.gutter,Yi=null}var $d=`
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
.ui-dlgc[data-leaving] { pointer-events: none; animation: ui-dlgc-scrim-out ${kn}ms ease both; }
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
  .ui-dlgc[data-leaving] .ui-dlgc__panel { animation: ui-dlgc-sheet-out ${kn}ms cubic-bezier(0.4, 0, 1, 1) both; }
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
`;var Ie=F(le(),1),Ae=F(U(),1);function Wd({trigger:e,items:t,align:a="start",side:i="bottom",title:o,header:r,open:n,defaultOpen:s=!1,onOpenChange:c,menuClassName:l,width:u,empty:d=y("aui.nothingHere"),className:p,"aria-label":m}){let f=(0,Ie.useId)(),g=`${f}-trigger`,h=`${f}-menu`,b=`${f}-title`,[x,T]=(0,Ie.useState)(s),M=n??x,E=(0,Ie.useRef)(null),L=(0,Ie.useRef)(null),_=(0,Ie.useRef)("first"),k=(0,Ie.useRef)(!M);M||(k.current=!0);let N=(0,Ie.useRef)(g),A=Array.isArray(t)?t.filter(Boolean):[],I=D=>{D!==M&&(n===void 0&&T(D),c?.(D))},w=()=>jd(E.current,L.current),v=D=>{D==="now"&&w()?.focus({preventScroll:!0}),I(!1),D===!0&&Ud(w())},S=D=>{_.current=D?.detail?"menu":"first",I(!M)};(0,Ie.useEffect)(()=>{let D=w();D&&(D.id||(D.id=g),D.hasAttribute("aria-haspopup")||D.setAttribute("aria-haspopup","menu"),N.current=D.id)},[]),(0,Ie.useLayoutEffect)(()=>{let D=L.current;if(!M||!D)return;as(D);let B=()=>E.current&&os(D,E.current.getBoundingClientRect(),i,a,10);B(),window.addEventListener("resize",B),window.addEventListener("scroll",B,!0);let q=typeof ResizeObserver>"u"?null:new ResizeObserver(B);return q?.observe(D),()=>{window.removeEventListener("resize",B),window.removeEventListener("scroll",B,!0),q?.disconnect(),is(D)}},[M,i,a]),(0,Ie.useEffect)(()=>{if(!M)return;let D=L.current?.querySelector(":scope > .ui-dmc__list"),B=_.current;if(!D||!k.current)return;if(B==="menu")return D.focus({preventScroll:!0});let q=Zi(D),V=q.find(j=>j.getAttribute("aria-checked")==="true");Ei((B==="last"?q[q.length-1]:V??q[0])??D)},[M]),(0,Ie.useEffect)(()=>{if(!M)return;let D=B=>{E.current?.contains(B.target)||v(!1)};return document.addEventListener("pointerdown",D,!0),()=>document.removeEventListener("pointerdown",D,!0)});let O=D=>{M||D.key!=="ArrowDown"&&D.key!=="ArrowUp"||L.current?.contains(D.target)||(D.preventDefault(),_.current=D.key==="ArrowUp"?"last":"first",I(!0))},C=D=>{let B=D.relatedTarget;M&&B&&!E.current?.contains(B)&&v(!1)},P={id:g,"aria-haspopup":"menu","aria-expanded":M,"aria-controls":M?h:void 0,onClick:S};return(0,Ae.jsxs)("span",{ref:E,className:["ui-dmc",p].filter(Boolean).join(" "),onKeyDown:O,onBlur:C,children:[(0,Ae.jsx)("style",{href:"ui-dropdown-menu-clean",precedence:"default",children:Zd}),e({open:M,toggle:S,triggerProps:P}),M&&(0,Ae.jsxs)("div",{ref:L,className:["ui-dmc__panel",l].filter(Boolean).join(" "),popover:"manual","data-side":i,"data-align":a,style:u!=null?{width:u,maxWidth:"calc(100vw - 16px)"}:void 0,children:[r,o&&(0,Ae.jsx)("span",{className:"ui-dmc__title",id:b,children:o}),(0,Ae.jsx)(ts,{id:h,items:A,empty:d,labelledBy:o?b:m?void 0:N.current,label:o?void 0:m,onPick:()=>v(!0),onClose:v})]})]})}function ts({id:e,items:t,empty:a,labelledBy:i,label:o,onPick:r,onClose:n,onBack:s}){let c=(0,Ie.useId)(),l=(0,Ie.useRef)(null),[u,d]=(0,Ie.useState)(null),[p,m]=(0,Ie.useState)(null),f=(0,Ie.useRef)(0),g=(0,Ie.useRef)(null),h=(0,Ie.useRef)({text:"",at:0});(0,Ie.useEffect)(()=>()=>window.clearTimeout(f.current),[]);let b=()=>{window.clearTimeout(f.current),g.current=null},x=(w,v,S)=>{window.clearTimeout(f.current),g.current=S,f.current=window.setTimeout(()=>{g.current=null,w()},v)},T=w=>l.current?.querySelector(`:scope > [data-index="${w}"]`)??null,M=(w,v)=>{b(),m(S=>S?.index===w?v?{index:w,focus:v}:S:{index:w,focus:v}),v&&p?.index===w&&Ei(Zi(document.getElementById(`${c}-sub`)?.querySelector(".ui-dmc__list")??null)[0])},E=()=>{let w=p?.index;m(null),w!=null&&Ei(T(w))},L=(w,v)=>{let S=t[w];if(!(!S||S.disabled)){if(S.submenu){!v&&p?.index===w&&!p.focus?m(null):M(w,v);return}S.onSelect?.(),S.keepOpen||r()}},_=w=>{let v=Date.now();h.current.text=v-h.current.at>700?w:h.current.text+w,h.current.at=v;let S=h.current.text.toLowerCase(),O=Zi(l.current),C=O.indexOf(document.activeElement),P=S.length===1?C+1:Math.max(C,0);for(let D=0;D<O.length;D++){let B=O[(P+D)%O.length];if((t[Number(B.dataset.index)]?.label??"").toLowerCase().startsWith(S))return Ei(B)}},k=w=>{let v=Zi(l.current),S=v.indexOf(document.activeElement),O=S>=0?Number(v[S].dataset.index):-1,C=O>=0?t[O]:void 0,P=()=>{w.preventDefault(),w.stopPropagation()},D=B=>{P(),p&&m(null),v.length&&Ei(v[(B+v.length)%v.length])};switch(w.key){case"ArrowDown":return D(S+1);case"ArrowUp":return D(S<0?-1:S-1);case"Home":case"PageUp":return D(0);case"End":case"PageDown":return D(-1);case"ArrowRight":C?.submenu&&(P(),M(O,!0));return;case"ArrowLeft":s&&(P(),s());return;case"Escape":return P(),s?s():n("now");case"Enter":case" ":return P(),w.key===" "&&Date.now()-h.current.at<700?_(" "):L(O,!0);case"Tab":return n("now");default:w.key.length===1&&!w.metaKey&&!w.ctrlKey&&!w.altKey&&(P(),_(w.key))}},N=w=>{let v=w.target;if(v===l.current||v.parentElement!==l.current)return d(null);d({top:v.offsetTop,height:v.offsetHeight,danger:v.hasAttribute("data-danger")})},A=w=>{let v=w.relatedTarget;(!v||v.parentElement!==l.current)&&d(null)},I=p?t[p.index]?.submenu:void 0;return(0,Ae.jsxs)(Ae.Fragment,{children:[(0,Ae.jsxs)("div",{ref:l,id:e,className:"ui-dmc__list",role:"menu","aria-orientation":"vertical","aria-labelledby":i,"aria-label":o,tabIndex:-1,onKeyDown:k,onFocus:N,onBlur:A,onPointerLeave:()=>{b(),l.current?.contains(document.activeElement)&&document.activeElement!==l.current&&l.current?.focus({preventScroll:!0})},children:[u&&(0,Ae.jsx)("span",{className:"ui-dmc__glow","aria-hidden":"true","data-danger":u.danger||void 0,style:{transform:`translateY(${u.top}px)`,height:u.height}}),t.length===0&&(0,Ae.jsx)("span",{className:"ui-dmc__empty",children:a}),t.map((w,v)=>{let S=w.checked!==void 0&&!w.submenu,O=S?w.type==="checkbox"?"menuitemcheckbox":"menuitemradio":"menuitem",C=p?.index===v;return(0,Ae.jsxs)(Ie.Fragment,{children:[w.divider&&v>0&&(0,Ae.jsx)("span",{className:"ui-dmc__sep",role:"separator"}),(0,Ae.jsxs)("div",{className:"ui-dmc__item",role:O,tabIndex:-1,"data-index":v,"aria-checked":S?!!w.checked:void 0,"aria-disabled":w.disabled||void 0,"aria-haspopup":w.submenu?"menu":void 0,"aria-expanded":w.submenu?C:void 0,"aria-controls":w.submenu&&C?`${c}-sub-list`:void 0,"data-danger":w.danger||void 0,"data-rich":w.description?"":void 0,"data-open":C||void 0,onPointerDown:P=>P.preventDefault(),onPointerMove:P=>{let D=P.currentTarget;if(w.disabled){document.activeElement!==l.current&&l.current?.focus({preventScroll:!0});return}document.activeElement!==D&&D.focus({preventScroll:!0}),w.submenu?C?b():g.current!==v&&x(()=>M(v,!1),90,v):p?g.current!==-1&&x(()=>m(null),220,-1):b()},onClick:P=>L(v,P.detail===0),children:[(w.logo||w.icon)&&(0,Ae.jsx)("span",{className:"ui-dmc__icon","data-logo":w.logo?"":void 0,"aria-hidden":"true",children:w.logo??(0,Ae.jsx)(Gd,{icon:w.icon})}),(0,Ae.jsxs)("span",{className:"ui-dmc__label",children:[(0,Ae.jsx)("span",{className:"ui-dmc__text",title:w.label,children:w.label}),w.description&&(0,Ae.jsx)("span",{className:"ui-dmc__desc",title:w.description,children:w.description})]}),w.shortcut&&(0,Ae.jsx)("kbd",{className:"ui-dmc__kbd",children:w.shortcut}),w.submenu&&(0,Ae.jsx)("span",{className:"ui-dmc__more","aria-hidden":"true",children:(0,Ae.jsx)(Yd,{})}),S&&(0,Ae.jsx)("span",{className:"ui-dmc__check","aria-hidden":"true",children:w.checked&&(0,Ae.jsx)(Xd,{})})]})]},`${v}-${w.label}`)})]}),p&&I&&(0,Ae.jsx)(Vd,{id:`${c}-sub`,listId:`${c}-sub-list`,row:()=>T(p.index),items:I,focus:p.focus,label:t[p.index]?.label,onEnter:()=>b(),onBack:E,onPick:r,onClose:n})]})}function Vd({id:e,listId:t,row:a,items:i,focus:o,label:r,onEnter:n,onBack:s,onPick:c,onClose:l}){let u=(0,Ie.useRef)(null);return(0,Ie.useLayoutEffect)(()=>{let d=u.current;if(!d)return;as(d);let p=()=>{let m=a()?.getBoundingClientRect();m&&os(d,new DOMRect(m.left-4,m.top-4,m.width+8,m.height+8),"right","start",4)};return p(),window.addEventListener("resize",p),window.addEventListener("scroll",p,!0),()=>{window.removeEventListener("resize",p),window.removeEventListener("scroll",p,!0),is(d)}},[]),(0,Ie.useEffect)(()=>{o&&Ei(Zi(u.current?.querySelector(".ui-dmc__list")??null)[0])},[o]),(0,Ae.jsx)("div",{ref:u,id:e,className:"ui-dmc__panel","data-sub":"",popover:"manual",onPointerEnter:n,children:(0,Ae.jsx)(ts,{id:t,items:i,label:r,onPick:c,onClose:l,onBack:s})})}var Zi=e=>e?[...e.querySelectorAll(':scope > [role^="menuitem"]:not([aria-disabled="true"])')]:[];function Ei(e){e&&(e.focus({preventScroll:!0}),e.scrollIntoView?.({block:"nearest"}))}function jd(e,t){if(!e)return null;let a=e.querySelectorAll("button, [href], input, [tabindex]");for(let i of a)if(!t?.contains(i))return i;return null}var Ud=e=>window.setTimeout(()=>{let t=document.activeElement;e?.isConnected&&(!t||t===document.body)&&e.focus({preventScroll:!0})});function as(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function is(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function os(e,t,a,i,o){e.style.setProperty("--ui-dmc-trigger-w",`${Math.round(t.width)}px`);let n=document.documentElement.clientWidth||window.innerWidth,s=window.innerHeight;e.style.maxHeight="";let c=e.offsetWidth,l=e.offsetHeight,u={bottom:s-t.bottom-o-8,top:t.top-o-8,right:n-t.right-o-8,left:t.left-o-8},d={top:"bottom",bottom:"top",left:"right",right:"left"},p=a,m=i,f,g,h=p==="top"||p==="bottom";if(u[p]<(h?l:c)&&u[d[p]]>u[p]&&(p=d[p]),!h&&u[p]<c)p="bottom",f=t.bottom-2,g=Math.min(Math.max(8,t.left+16),n-8-c),e.style.maxHeight=`${Math.max(120,s-f-8)}px`;else if(p==="top"||p==="bottom"){let b=Math.min(l,Math.max(120,u[p]));f=p==="bottom"?t.bottom+o:t.top-o-b,g=m==="start"?t.left:t.right-c,m==="start"&&g+c>n-8&&t.right-c>=8?(m="end",g=t.right-c):m==="end"&&g<8&&t.left+c<=n-8&&(m="start",g=t.left),g=Math.min(Math.max(8,g),n-8-c),l>b&&(e.style.maxHeight=`${b}px`)}else g=p==="right"?t.right+o:t.left-o-c,f=m==="start"?t.top:t.bottom-l,f+l>s-8&&(f=Math.max(8,s-8-l)),f<8&&(f=8),l>s-16&&(e.style.maxHeight=`${s-16}px`);e.style.top=`${Math.round(f)}px`,e.style.left=`${Math.round(g)}px`,e.dataset.side=p,e.dataset.align=m}var Kd=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function Gd({icon:e}){return Kd(e)?(0,Ae.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],o)=>(0,Ie.createElement)(t,{...i,key:String(a??o)}))}):(0,Ae.jsx)(Ae.Fragment,{children:e})}function Yd(){return(0,Ae.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Ae.jsx)("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function Xd(){return(0,Ae.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Ae.jsx)("path",{className:"ui-dmc__tick",d:"M5 14 8.5 17.5 19 6.5",pathLength:1})})}var Zd=`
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
`;var ns=F(le(),1),Ot=F(U(),1);function rs({title:e,text:t,action:a,icon:i=tp,bare:o,tall:r,className:n,...s}){return(0,Ot.jsxs)(Ot.Fragment,{children:[(0,Ot.jsx)("style",{href:"ui-empty-state-clean",precedence:"default",children:ap}),(0,Ot.jsxs)("div",{className:["ui-estc",n].filter(Boolean).join(" "),"data-bare":o||void 0,"data-tall":r||void 0,...s,children:[i!=null&&i!==!1&&(0,Ot.jsx)("span",{className:"ui-estc__icon","aria-hidden":"true",children:(0,Ot.jsx)(Jd,{icon:i})}),(0,Ot.jsx)("p",{className:"ui-estc__title",children:e}),t!=null&&t!==!1&&(0,Ot.jsx)("p",{className:"ui-estc__text",children:t}),a!=null&&a!==!1&&(0,Ot.jsx)("div",{className:"ui-estc__action",children:a})]})]})}var Qd=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function Jd({icon:e}){return Qd(e)?(0,Ot.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],o)=>(0,ns.createElement)(t,{...i,key:String(a??o),..."strokeWidth"in i?{strokeWidth:ep}:null}))}):(0,Ot.jsx)(Ot.Fragment,{children:e})}var ep=1.9,Mn={stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.5"},tp=[["path",{d:"M8 17H16",...Mn}],["path",{d:"M8 13H12",...Mn}],["path",{d:"M13 2.5V3C13 5.82843 13 7.24264 13.8787 8.12132C14.7574 9 16.1716 9 19 9H19.5M20 10.6569V14C20 17.7712 20 19.6569 18.8284 20.8284C17.6569 22 15.7712 22 12 22C8.22876 22 6.34315 22 5.17157 20.8284C4 19.6569 4 17.7712 4 14V9.45584C4 6.21082 4 4.58831 4.88607 3.48933C5.06508 3.26731 5.26731 3.06508 5.48933 2.88607C6.58831 2 8.21082 2 11.4558 2C12.1614 2 12.5141 2 12.8372 2.11401C12.9044 2.13772 12.9702 2.165 13.0345 2.19575C13.3436 2.34355 13.593 2.593 14.0919 3.09188L18.8284 7.82843C19.4065 8.40649 19.6955 8.69552 19.8478 9.06306C20 9.4306 20 9.83935 20 10.6569Z",...Mn}]],ap=`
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
`;var Ia=F(le(),1),Ca=F(U(),1);function ss({label:e,hint:t,error:a,required:i=!1,optional:o=!1,counter:r,disabled:n=!1,htmlFor:s,className:c,children:l,...u}){let d=(0,Ia.useId)();if(typeof l!="function"&&!(0,Ia.isValidElement)(l)){let k=Ia.Children.toArray(l);k.length===1&&(0,Ia.isValidElement)(k[0])&&(l=k[0])}let p=typeof l=="function"?null:(0,Ia.isValidElement)(l)?l:null,m=p?.props??{},f=typeof m.id=="string"&&m.id||s||`${d}-control`,g=`${d}-label`,h=`${d}-message`,b=`${d}-count`,x=!!a,T=Qi(a)?a:Qi(t)?t:null,M=Qi(r),E=[typeof m["aria-describedby"]=="string"?m["aria-describedby"]:null,T?h:null,M?b:null].filter(Boolean).join(" ")||void 0,L={id:f,"aria-describedby":E,"aria-invalid":x||void 0,"aria-required":i||void 0,labelId:g,disabled:n||void 0},_=null;if(typeof l=="function")_=l(L);else if(p){let k=typeof p.type=="string"?p.type:null,N=k!==null&&ip.includes(k),A=m["aria-label"]!=null||m["aria-labelledby"]!=null;_=(0,Ia.cloneElement)(p,{id:f,"aria-describedby":E,"aria-invalid":x||m["aria-invalid"]||void 0,"aria-required":i||m["aria-required"]||void 0,...N&&i?{required:!0}:null,...k!==null&&!N&&!A&&e!=null?{"aria-labelledby":g}:null,...n?{disabled:!0}:null})}return(0,Ca.jsxs)("div",{...u,className:["ui-fldc",c].filter(Boolean).join(" "),"data-invalid":x||void 0,"data-disabled":n||void 0,children:[(0,Ca.jsx)("style",{href:"ui-form-field-clean",precedence:"default",children:op}),e!=null&&(0,Ca.jsxs)("div",{className:"ui-fldc__head",children:[(0,Ca.jsxs)("label",{className:"ui-fldc__label",id:g,htmlFor:f,children:[e,i&&(0,Ca.jsx)("span",{className:"ui-fldc__required","aria-hidden":"true",children:"*"})]}),o&&!i&&(0,Ca.jsx)("span",{className:"ui-fldc__optional",children:y("aui.optional")})]}),_,(T||M)&&(0,Ca.jsxs)("div",{className:"ui-fldc__foot",children:[(0,Ca.jsx)("p",{className:"ui-fldc__message",id:h,dir:"auto","aria-live":Qi(a)?"polite":void 0,children:T},Qi(a)?"error":"hint"),M&&(0,Ca.jsx)("span",{className:"ui-fldc__count",id:b,children:r})]})]})}var ip=["input","select","textarea"],Qi=e=>e!=null&&typeof e!="boolean"&&e!=="",op=`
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
`;var cs=F(le(),1),ma=F(U(),1);function ht({icon:e,label:t,variant:a="ghost",size:i="md",pressed:o,title:r,className:n,type:s="button",...c}){let l=np.includes(a)?a:"ghost",u=i==="sm"?"sm":"md";return(0,ma.jsxs)(ma.Fragment,{children:[(0,ma.jsx)("style",{href:"ui-icon-button-clean",precedence:"default",children:lp}),(0,ma.jsx)("button",{type:s,className:["ui-icbc",n].filter(Boolean).join(" "),"data-variant":l,"data-size":u,"aria-label":t,title:r??t,"aria-pressed":o,...c,children:(0,ma.jsx)("span",{className:"ui-icbc__icon","aria-hidden":"true",children:(0,ma.jsx)(sp,{icon:e})})})]})}var np=["ghost","secondary","primary"],rp=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function sp({icon:e}){return rp(e)?(0,ma.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],o)=>(0,cs.createElement)(t,{...i,key:String(a??o),..."strokeWidth"in i?{strokeWidth:cp}:null}))}):(0,ma.jsx)(ma.Fragment,{children:e})}var cp=1.9,lp=`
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
`;var ls=F(le(),1),fa=F(U(),1);function up({keys:e,size:t="sm",platform:a,className:i,children:o,...r}){let n=bp(),s=a==="mac"||a==="other"?a:n,l=(e==null?[]:(typeof e=="string"?[e]:[...e]).filter(u=>typeof u=="string"&&u.trim()!=="")).map(u=>fp(u,s));return!l.length&&(o==null||o===!1||o==="")?null:(0,fa.jsxs)(fa.Fragment,{children:[(0,fa.jsx)("style",{href:"ui-kbd-clean",precedence:"default",children:vp}),(0,fa.jsx)("kbd",{className:["ui-kbdc",i].filter(Boolean).join(" "),"data-size":t==="md"?"md":"sm","data-os":s,...r,children:l.length?(0,fa.jsxs)(fa.Fragment,{children:[(0,fa.jsx)("span",{className:"ui-kbdc__keys","aria-hidden":"true",children:l.map((u,d)=>(0,fa.jsx)("span",{className:"ui-kbdc__key","data-glyph":u.glyph?"":void 0,children:u.label},d))}),(0,fa.jsx)("span",{className:"ui-kbdc__sr",children:l.map(u=>u.spoken).join(" ")})]}):o})]})}var dp={mod:{mac:"\u2318",other:"Ctrl",spoken:["Command","Control"],glyph:!0},cmd:{mac:"\u2318",other:"\u2318",spoken:["Command","Command"],glyph:!0},ctrl:{mac:"\u2303",other:"Ctrl",spoken:["Control","Control"],glyph:!0},alt:{mac:"\u2325",other:"Alt",spoken:["Option","Alt"],glyph:!0},shift:{mac:"\u21E7",other:"Shift",spoken:["Shift","Shift"],glyph:!0},enter:{mac:"\u21B5",other:"Enter",spoken:["Return","Enter"],glyph:!0},esc:{mac:"Esc",other:"Esc",spoken:["Escape","Escape"]},tab:{mac:"Tab",other:"Tab",spoken:["Tab","Tab"]},space:{mac:"Space",other:"Space",spoken:["Space","Space"]},backspace:{mac:"\u232B",other:"Backspace",spoken:["Delete","Backspace"],glyph:!0},delete:{mac:"\u2326",other:"Del",spoken:["Forward delete","Delete"],glyph:!0},up:{mac:"\u2191",other:"\u2191",spoken:["Up arrow","Up arrow"],glyph:!0},down:{mac:"\u2193",other:"\u2193",spoken:["Down arrow","Down arrow"],glyph:!0},left:{mac:"\u2190",other:"\u2190",spoken:["Left arrow","Left arrow"],glyph:!0},right:{mac:"\u2192",other:"\u2192",spoken:["Right arrow","Right arrow"],glyph:!0},pageup:{mac:"PgUp",other:"PgUp",spoken:["Page up","Page up"]},pagedown:{mac:"PgDn",other:"PgDn",spoken:["Page down","Page down"]},home:{mac:"Home",other:"Home",spoken:["Home","Home"]},end:{mac:"End",other:"End",spoken:["End","End"]}},pp={command:"cmd",meta:"cmd","\u2318":"cmd",control:"ctrl",option:"alt",opt:"alt",return:"enter",escape:"esc",del:"delete",arrowup:"up",arrowdown:"down",arrowleft:"left",arrowright:"right",pgup:"pageup",pgdn:"pagedown"},mp={".":"Period",",":"Comma","/":"Slash","\\":"Backslash","?":"Question mark","[":"Left bracket","]":"Right bracket","-":"Minus","+":"Plus","=":"Equals",";":"Semicolon","'":"Quote","`":"Backtick"},fp=(e,t)=>{let a=e.trim(),i=pp[a.toLowerCase()]??a.toLowerCase(),o=dp[i];if(o){let n=t==="mac",s=vn(n?o.mac:o.other);return{label:s,spoken:vn(o.spoken[n?0:1]),glyph:!!o.glyph&&s.length===1}}let r=a.length===1?a.toUpperCase():a;return{label:r,spoken:mp[a]??r,glyph:!1}},hp=()=>()=>{},gp=()=>{if(typeof navigator>"u")return!1;let e=navigator;return/mac|iphone|ipad|ipod/i.test(e.userAgentData?.platform||e.platform||e.userAgent||"")},bp=()=>(0,ls.useSyncExternalStore)(hp,gp,()=>!1)?"mac":"other",vp=`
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
`;var Da=F(le(),1),_e=F(U(),1),us=12;function xp({notices:e,onDismiss:t,className:a}){let[i,o]=(0,Da.useState)(e),[r,n]=(0,Da.useState)(new Set),s=(0,Da.useRef)(new Set),[c,l]=(0,Da.useState)(e);e!==c&&(l(e),o(e.filter(b=>!s.current.has(b.id))));let[u,d]=(0,Da.useState)({}),p=(0,Da.useRef)(new Map),m=i.filter(b=>!r.has(b.id)),f=Math.min(m.length-1,2);(0,Da.useLayoutEffect)(()=>{let b=()=>{let T={};p.current.forEach((M,E)=>T[E]=M.scrollHeight+M.offsetHeight-M.clientHeight),d(T)};b();let x=new ResizeObserver(b);return p.current.forEach(T=>x.observe(T)),()=>x.disconnect()},[i]);let g=b=>{n(x=>new Set(x).add(b.id)),t?.(b),window.setTimeout(()=>{s.current.add(b.id),o(x=>x.filter(T=>T.id!==b.id)),n(x=>{let T=new Set(x);return T.delete(b.id),T})},320)},h=m[0]?u[m[0].id]??0:0;return(0,_e.jsxs)(_e.Fragment,{children:[(0,_e.jsx)("style",{href:"ui-notification-stack-clean",precedence:"default",children:kp}),(0,_e.jsx)("section",{className:["ui-nsc",a].filter(Boolean).join(" "),"aria-label":y("aui.notifications"),style:{height:m.length?h+f*us:0},children:i.map(b=>{let x=m.findIndex(k=>k.id===b.id),T=x===-1,M=Math.max(0,x);if(!T&&M>3)return null;let E=!T&&M>0,L=T||M===0?0:h-Math.min(u[b.id]??h,h)+Math.min(M,2)*us,_=T?1:1-Math.min(M,2)*.05;return(0,_e.jsxs)("article",{ref:k=>{k?p.current.set(b.id,k):p.current.delete(b.id)},className:"ui-nsc__card","data-depth":T?void 0:M,"data-leaving":T||void 0,"aria-labelledby":`${b.id}-title`,"aria-hidden":E||void 0,inert:E||T,style:{zIndex:T?10:10-M,transform:T?void 0:`translateY(${L}px) scale(${_})`,opacity:M>2?0:void 0,maxHeight:E&&h?h:void 0},children:[(0,_e.jsx)(yp,{kind:b.pattern??"orbit"}),(0,_e.jsxs)("div",{className:"ui-nsc__body",children:[(0,_e.jsxs)("div",{className:"ui-nsc__top",children:[b.badge?(0,_e.jsx)("span",{className:"ui-nsc__badge",dir:"auto",title:b.badge,children:b.badge}):(0,_e.jsx)("span",{}),(0,_e.jsx)("button",{type:"button",className:"ui-nsc__close","aria-label":y("aui.dismiss",{title:b.title}),onClick:k=>{k.stopPropagation(),g(b)},children:(0,_e.jsx)(_p,{})})]}),(0,_e.jsx)("h3",{id:`${b.id}-title`,className:"ui-nsc__title",dir:"auto",children:b.title}),(0,_e.jsx)("p",{className:"ui-nsc__text",dir:"auto",children:b.text}),b.action&&(b.action.href?(0,_e.jsxs)("a",{className:"ui-nsc__btn",dir:"auto",href:b.action.href,onClick:b.action.onClick,...b.action.external?{target:"_blank",rel:"noreferrer"}:{},children:[b.action.label,b.action.external&&(0,_e.jsx)(wp,{})]}):(0,_e.jsx)("button",{type:"button",className:"ui-nsc__btn",dir:"auto",onClick:b.action.onClick,children:b.action.label}))]})]},b.id)})})]})}function yp({kind:e}){return(0,_e.jsxs)("svg",{className:"ui-nsc__pattern",viewBox:"0 0 220 160",fill:"none","aria-hidden":"true",children:[e==="orbit"&&(0,_e.jsxs)(_e.Fragment,{children:[(0,_e.jsx)("circle",{cx:"190",cy:"10",r:"46"}),(0,_e.jsx)("circle",{cx:"190",cy:"10",r:"86"}),(0,_e.jsx)("circle",{cx:"190",cy:"10",r:"128"}),(0,_e.jsx)("path",{d:"M60 160 220 0M0 58h220M150 0v160"}),(0,_e.jsx)("circle",{cx:"150",cy:"58",r:"3.5",className:"ui-nsc__dot"})]}),e==="grid"&&(0,_e.jsxs)(_e.Fragment,{children:[[30,60,90,120,150,180,210].map(t=>(0,_e.jsx)("path",{d:`M${t} 0v160`},`x${t}`)),[20,50,80,110,140].map(t=>(0,_e.jsx)("path",{d:`M0 ${t}h220`},`y${t}`)),(0,_e.jsx)("rect",{x:"150",y:"50",width:"30",height:"30",className:"ui-nsc__fill"}),(0,_e.jsx)("circle",{cx:"180",cy:"50",r:"3.5",className:"ui-nsc__dot"})]}),e==="rays"&&(0,_e.jsxs)(_e.Fragment,{children:[[0,1,2,3,4,5,6,7].map(t=>(0,_e.jsx)("path",{d:`M210 6 L${210-Math.cos(t*Math.PI/16)*230} ${6+Math.sin(t*Math.PI/16)*230}`},t)),(0,_e.jsx)("path",{d:"M120 6a90 90 0 0 0 90 90"}),(0,_e.jsx)("circle",{cx:"146",cy:"70",r:"3.5",className:"ui-nsc__dot"})]})]})}var _p=()=>(0,_e.jsx)("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round","aria-hidden":"true",children:(0,_e.jsx)("path",{d:"m4 4 8 8M12 4l-8 8"})}),wp=()=>(0,_e.jsx)("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,_e.jsx)("path",{d:"M5 11 11 5M6 5h5v5"})}),kp=`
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
`;var qt=F(le(),1),dt=F(U(),1);function ds({value:e,defaultValue:t=null,onValueChange:a,min:i,max:o,step:r=1,largeStep:n,unit:s,prefix:c,locale:l,formatOptions:u,label:d,hint:p,error:m,optional:f=!1,size:g="md",className:h,inputClassName:b,id:x,name:T,form:M,disabled:E,readOnly:L,placeholder:_,onKeyDown:k,onBlur:N,ref:A,"aria-describedby":I,...w}){let v=(0,qt.useId)(),S=x??`${v}-input`,O=`${v}-message`,C=(0,qt.useRef)(null),[P,D]=(0,qt.useState)(t),B=e!==void 0,q=B?e:P,V=q!=null&&Number.isFinite(q)?q:null,[j,H]=(0,qt.useState)(null),$=r>0&&Number.isFinite(r)?r:1,Y=n&&n>0?n:$*10,R=i??-1/0,W=o??1/0,ee=(0,qt.useMemo)(()=>{try{return new Intl.NumberFormat(l,u)}catch{return new Intl.NumberFormat(Ke(),u)}},[l,u]),Q=u?.style==="percent",te=(0,qt.useMemo)(()=>Cp(ee),[ee]),G=j??(V===null?"":ee.format(V)),he=!!m||w["aria-invalid"]===!0||w["aria-invalid"]==="true",Xe=wo(m)?m:wo(p)?p:null,nt=Np.includes(g)?g:"md",ie=d==null&&!w["aria-label"]&&!w["aria-labelledby"]&&typeof _=="string"?_:void 0,ne=K=>Math.min(W,Math.max(R,K)),pe=K=>{B||D(K),K!==V&&a?.(K)},Ze=K=>{let ae=K.replace(/[\s  ]/g,"");if(ae==="")return null;te.group&&(ae=ae.split(te.group).join("")),te.decimal!=="."&&(ae=ae.split(te.decimal).join("."));let de=/^[-−]|[-−]$|^\(.*\)$/.test(ae);if(ae=ae.replace(/[^\d.]/g,""),ae===""||ae==="."||(ae.match(/\./g)?.length??0)>1)return NaN;let ve=Number(ae)*(de?-1:1);return Q?ve/100:ve},Ct=()=>{if(j===null)return;let K=Ze(j);if(H(null),K===null)return pe(null);Number.isFinite(K)&&pe(ne(Cn(K,$)))},ze=(K,ae=$)=>{if(E||L)return;let de=j!==null?Ze(j):V,ve=de!==null&&Number.isFinite(de)?de:null,Fe=Number.isFinite(R)?R:0,wt;if(ve===null)wt=ne(Number.isFinite(R)?R:0);else if(ae!==$)wt=ne(Cn(Fe+Math.round((ve+K*ae-Fe)/$)*$,$));else{let za=(ve-Fe)/ae,ri=K>0?Math.floor(za+1e-9)+1:Math.ceil(za-1e-9)-1;wt=ne(Cn(Fe+ri*ae,ae))}if(H(null),wt===ve){j!==null&&pe(wt);return}pe(wt),En(C.current,K)},Qe=V!==null&&V<=R,It=V!==null&&V>=W,Ut=(0,qt.useRef)(null),Kt=()=>{Ut.current&&window.clearTimeout(Ut.current.timer),Ut.current=null},ni=(0,qt.useRef)(ze);ni.current=ze;let Ra=K=>{Kt(),ni.current(K);let ae=de=>{Ut.current={dir:K,timer:window.setTimeout(()=>{ni.current(K),ae(de>=400?120:Math.max(40,de*.9))},de)}};ae(400)};(0,qt.useEffect)(()=>Kt,[]),(0,qt.useEffect)(()=>{Ut.current&&(Ut.current.dir>0&&It||Ut.current.dir<0&&Qe)&&Kt()},[It,Qe]);let se=typeof s=="string"?s:"",be=V===null?void 0:`${typeof c=="string"?c:""}${ee.format(V)}${se?` ${se}`:""}`,ke=K=>{let ae=E||L||(K>0?It:Qe);return(0,dt.jsx)("button",{type:"button",className:"ui-nmic__step",tabIndex:-1,"aria-label":K>0?y("aui.increase"):y("aui.decrease"),"aria-controls":S,"aria-disabled":ae||void 0,disabled:E,onPointerDown:de=>{de.button===0&&(de.preventDefault(),ae||Ra(K))},onPointerUp:Kt,onPointerLeave:Kt,onPointerCancel:Kt,onContextMenu:de=>de.preventDefault(),onClick:de=>{de.detail===0&&!ae&&ze(K)},children:K>0?(0,dt.jsx)(Tp,{}):(0,dt.jsx)(Ep,{})})};return(0,dt.jsxs)("div",{className:["ui-nmic",h].filter(Boolean).join(" "),"data-size":nt,"data-invalid":he||void 0,"data-disabled":E||void 0,"data-readonly":L||void 0,children:[(0,dt.jsx)("style",{href:"ui-number-input-clean",precedence:"default",children:Ap}),d!=null&&(0,dt.jsxs)("div",{className:"ui-nmic__head",children:[(0,dt.jsx)("label",{className:"ui-nmic__label",htmlFor:S,children:d}),f&&(0,dt.jsx)("span",{className:"ui-nmic__optional",children:y("aui.optional")})]}),(0,dt.jsxs)("div",{className:"ui-nmic__box",onPointerDown:K=>{K.target===C.current||K.target.closest("button")||(K.preventDefault(),C.current?.focus())},children:[c!=null&&(0,dt.jsx)("span",{className:"ui-nmic__affix","data-side":"start",children:c}),(0,dt.jsx)("input",{...w,ref:K=>{C.current=K,typeof A=="function"?A(K):A&&(A.current=K)},id:S,className:["ui-nmic__input",b].filter(Boolean).join(" "),type:"text",inputMode:R<0?"text":!Number.isInteger($)||te.decimals||Q?"decimal":"numeric",role:"spinbutton",autoComplete:"off",autoCorrect:"off",spellCheck:!1,value:G,placeholder:_,disabled:E,readOnly:L,form:M,"aria-label":w["aria-label"]??ie,"aria-valuenow":V??void 0,"aria-valuemin":Number.isFinite(R)?R:void 0,"aria-valuemax":Number.isFinite(W)?W:void 0,"aria-valuetext":be,"aria-invalid":he||void 0,"aria-describedby":[I,Xe?O:null].filter(Boolean).join(" ")||void 0,style:{width:`calc(${Math.max(2,(G||_||"").length)}ch + 2px)`,...w.style},onChange:K=>H(K.target.value.replace(Mp,"")),onBlur:K=>{Ct(),N?.(K)},onKeyDown:K=>{if(k?.(K),K.defaultPrevented||K.nativeEvent.isComposing)return;let ae={ArrowUp:()=>ze(1),ArrowDown:()=>ze(-1),PageUp:()=>ze(1,Y),PageDown:()=>ze(-1,Y),Enter:()=>Ct(),Escape:()=>H(null)};Number.isFinite(R)&&(ae.Home=()=>(H(null),pe(R),En(C.current,-1))),Number.isFinite(W)&&(ae.End=()=>(H(null),pe(W),En(C.current,1)));let de=ae[K.key];!de||L||K.key==="Escape"&&j===null||(K.key!=="Enter"&&K.preventDefault(),de())}}),s!=null&&(0,dt.jsx)("span",{className:"ui-nmic__affix","data-side":"end",children:s}),(0,dt.jsxs)("span",{className:"ui-nmic__steps",children:[ke(-1),ke(1)]})]}),T&&(0,dt.jsx)("input",{type:"hidden",name:T,form:M,value:V??"",disabled:E}),Xe&&(0,dt.jsx)("p",{className:"ui-nmic__message",id:O,dir:"auto","aria-live":wo(m)?"polite":void 0,children:Xe},wo(m)?"error":"hint")]})}var Np=["sm","md","lg"],Mp=/[^\d.,'’\s  \-−%]/g,wo=e=>e!=null&&typeof e!="boolean"&&e!=="";function Cp(e){let t=e.formatToParts(-12345.6789);return{group:t.find(a=>a.type==="group")?.value??"",decimal:t.find(a=>a.type==="decimal")?.value??".",decimals:(e.resolvedOptions().minimumFractionDigits??0)>0}}function Cn(e,t){let a=Math.max(10,(String(t).split(".")[1]??"").length);return Number(e.toFixed(Math.min(a,15)))}function En(e,t){!e||typeof e.animate!="function"||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||e.animate([{transform:`translateY(${t*5}px)`,opacity:.35,filter:"blur(1.5px)"},{transform:"none",opacity:1,filter:"none"}],{duration:220,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}function Ep(){return(0,dt.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:(0,dt.jsx)("path",{d:"M20 12H4"})})}function Tp(){return(0,dt.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:(0,dt.jsx)("path",{d:"M12 4v16M20 12H4"})})}var Ap=`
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
`;var Le=F(le(),1),He=F(U(),1),Tn=e=>String(e).padStart(2,"0"),Sp=e=>e>=86400?`${Math.floor(e/86400)}d ${Math.floor(e%86400/3600)}h`:e>=3600?`${Math.floor(e/3600)}:${Tn(Math.floor(e%3600/60))}:${Tn(e%60)}`:`${Math.floor(e/60)}:${Tn(e%60)}`,Lp=24,Rp=e=>e.normalize("NFKC").replace(/[\u0660-\u0669]/g,t=>String(t.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,t=>String(t.charCodeAt(0)-1776)),zp=()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,ps={check:"M5.5 12.5l4 4L18.5 8",alert:"M12 8v4.5M12 16h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z"};function Pp({length:e=6,separator:t=!1,numeric:a=!0,value:i,defaultValue:o="",onChange:r,onComplete:n,status:s="idle",errorMessage:c=y("aui.otp.error"),clearOnError:l=!0,successLabel:u=y("aui.otp.verified"),onResend:d,resendIn:p=30,align:m="start",disabled:f=!1,autoFocus:g=!1,label:h=y("aui.otp.label"),className:b}){let x=Number.isFinite(e)?Math.min(Lp,Math.max(1,Math.floor(e))):6,T=Number.isFinite(p)&&p>0?Math.floor(p):0,M=K=>{let ae="";for(let de of Rp(String(K??""))){let ve=a?/[0-9]/.test(de)?de:"":/[a-z0-9]/i.test(de)?de.toUpperCase():"";ve&&ae.length<x&&(ae+=ve)}return ae},[E,L]=(0,Le.useState)(()=>M(o)),_=M(i??E),[k,N]=(0,Le.useState)(Math.min(_.length,x-1)),[A,I]=(0,Le.useState)(!1),[w,v]=(0,Le.useState)(!1),[S,O]=(0,Le.useState)(!1),[C,P]=(0,Le.useState)(!1),[D,B]=(0,Le.useState)(T),[q,V]=(0,Le.useState)(""),j=(0,Le.useRef)(null),H=(0,Le.useRef)(null),$=(0,Le.useRef)(null),Y=(0,Le.useRef)(null),R=(0,Le.useRef)(null),W=(0,Le.useRef)([]),ee=(0,Le.useRef)([]),Q=(0,Le.useId)(),te=(0,Le.useRef)(_),G=(0,Le.useRef)([]),he=(0,Le.useRef)([]),Xe=(0,Le.useRef)(0),nt=(0,Le.useRef)(null);if(te.current!==_){let K=te.current,ae=[..._].map((Fe,wt)=>Fe!==K[wt]),de=ae.indexOf(!0),ve=ae.filter(Boolean).length>1;ae.forEach((Fe,wt)=>{Fe&&(G.current[wt]=++Xe.current,he.current[wt]=ve?(wt-de)*45:0)}),te.current=_,nt.current!==_&&N(Math.min(_.length,x-1)),nt.current=null}let ie=Math.min(k,_.length,x-1),ne=t===!0?Math.floor(x/2):typeof t=="number"?t:0,pe=s==="verifying"||s==="success",Ze=pe||C||f,Ct=s==="error"&&w,ze=!pe&&!f&&(A||_.length>0&&_.length<x),Qe=(K,ae,de=!0)=>{nt.current=K,i===void 0&&L(K),K!==_&&r?.(K),N(Math.max(0,Math.min(ae,K.length,x-1))),de&&(w&&K.length&&v(!1),K.length===x&&K!==_&&n?.(K))},It=K=>{if(Ze)return;let ae=K.value,de=K.selectionStart??ae.length,ve=M(ae),Fe=M(ae.slice(0,de)).length;if(ve===_){K.value=_,Ra();return}Qe(ve,Fe)},Ut=K=>{if(K.preventDefault(),Ze)return;let ae=M(K.clipboardData.getData("text"));if(!ae)return;if(ae.length>=x)return Qe(ae.slice(0,x),x-1);let de=(_.slice(0,ie)+ae+_.slice(ie+ae.length)).slice(0,x);Qe(de,ie+ae.length)},Kt=K=>{let ae=Math.min(_.length,x-1),de={ArrowLeft:ie-1,ArrowRight:ie+1,Home:0,End:ae,ArrowUp:0,ArrowDown:ae};K.key in de&&!K.shiftKey&&!K.metaKey&&(K.preventDefault(),N(Math.max(0,Math.min(de[K.key],ae))))},ni=K=>{let ae=W.current.findIndex(de=>de&&K<de.getBoundingClientRect().right+4);ae<0&&(ae=x-1),N(Math.min(ae,_.length,x-1)),requestAnimationFrame(Ra)},Ra=()=>{let K=j.current;if(!K||document.activeElement!==K)return;let ae=Math.min(k,_.length,x-1);ae<_.length?K.setSelectionRange(ae,ae+1):K.setSelectionRange(ae,ae)};(0,Le.useLayoutEffect)(Ra),(0,Le.useEffect)(()=>{g&&j.current?.focus({preventScroll:!0})},[g]),(0,Le.useLayoutEffect)(()=>{let K=$.current,ae=W.current[ie];if(K&&ae){let Fe=!K.dataset.ready;Fe&&(K.style.transition="none"),K.style.width=`${ae.offsetWidth}px`,K.style.height=`${ae.offsetHeight}px`,K.style.transform=`translate(${ae.offsetLeft}px, ${ae.offsetTop}px)`,Fe&&(K.dataset.ready="1",K.offsetWidth,K.style.transition="")}let de=Y.current,ve=H.current;if(de&&ve&&R.current){let Fe=s==="success"?R.current.offsetWidth:ve.offsetWidth;de.style.width=`${Fe}px`;let wt=ve.parentElement?.parentElement,za=0;if(wt&&Fe>ve.offsetWidth){let ri=wt.getBoundingClientRect(),_i=ve.getBoundingClientRect(),wi=_i.left+_i.width/2-Fe/2;za=Math.min(Math.max(wi,ri.left),ri.right-Fe)-wi}de.style.marginLeft=za?`${za}px`:""}}),(0,Le.useEffect)(()=>{let K=H.current;if(!K)return;let ae=new ResizeObserver(()=>{let de=$.current,ve=W.current[ie];de&&ve&&(de.style.width=`${ve.offsetWidth}px`,de.style.height=`${ve.offsetHeight}px`,de.style.transform=`translate(${ve.offsetLeft}px, ${ve.offsetTop}px)`),Y.current&&s!=="success"&&(Y.current.style.width=`${K.offsetWidth}px`)});return ae.observe(K),()=>ae.disconnect()},[ie,s]);let se=(0,Le.useRef)(s);(0,Le.useEffect)(()=>{let K=se.current;if(se.current=s,s!==K){if(s==="verifying"&&V(y("aui.otp.verifying")),s==="success"&&V(u),s!=="error"){v(!1);return}v(!0),V(typeof c=="string"?c:y("aui.otp.errorShort")),zp()||H.current?.animate([{transform:"none"},{transform:"translateX(-6px)"},{transform:"translateX(5px)"},{transform:"translateX(-3px)"},{transform:"translateX(2px)"},{transform:"none"}],{duration:420,easing:"ease-out"}),l&&(P(!0),ee.current.push(window.setTimeout(()=>O(!0),700),window.setTimeout(()=>{O(!1),P(!1),Qe("",0,!1)},980)))}},[s]),(0,Le.useEffect)(()=>()=>ee.current.forEach(clearTimeout),[]),(0,Le.useEffect)(()=>{if(D<=0){d&&T>0&&V(y("aui.otp.canResend"));return}let K=window.setTimeout(()=>B(ae=>ae-1),1e3);return()=>clearTimeout(K)},[D]);let be=()=>{d?.(),B(T),V(y("aui.otp.newCode"))},ke=[];for(let K=0;K<x;K++){ne>0&&ne<x&&K===ne&&ke.push((0,He.jsx)("span",{className:"ui-otpc__sep"},"sep"));let ae=_[K];ke.push((0,He.jsx)("span",{ref:de=>{W.current[K]=de},className:"ui-otpc__box","data-filled":ae?"":void 0,style:{"--i":K},children:ae&&(0,He.jsx)("span",{className:"ui-otpc__char",style:{animationDelay:`${he.current[K]??0}ms`},children:ae},G.current[K])},K))}return(0,He.jsxs)("div",{className:["ui-otpc",b].filter(Boolean).join(" "),"data-status":s,"data-error":Ct||void 0,"data-align":m,"data-disabled":f||void 0,children:[(0,He.jsx)("style",{href:"ui-otp-input-clean",precedence:"default",children:Ip}),(0,He.jsx)("div",{className:"ui-otpc__field",children:(0,He.jsxs)("div",{ref:H,className:"ui-otpc__slots",dir:"ltr","data-clearing":S||void 0,style:{"--n":x,"--sep-w":ne>0&&ne<x?"calc(var(--ui-otpc-gap) + 8px)":"0px"},children:[ke,(0,He.jsx)("span",{ref:$,className:"ui-otpc__ring","data-show":ze||void 0,"aria-hidden":"true",children:(0,He.jsx)("span",{className:"ui-otpc__caret","data-show":A&&!_[ie]&&!Ze||void 0})}),(0,He.jsx)("span",{ref:Y,className:"ui-otpc__pill","aria-hidden":"true",children:(0,He.jsxs)("span",{ref:R,className:"ui-otpc__pill-inner",children:[(0,He.jsx)("svg",{viewBox:"0 0 24 24",className:"ui-otpc__check","aria-hidden":"true",children:(0,He.jsx)("path",{d:ps.check,pathLength:1})}),(0,He.jsx)("span",{className:"ui-otpc__pill-text",title:u,children:u})]})}),(0,He.jsx)("input",{ref:j,className:"ui-otpc__input",type:"text",value:_,inputMode:a?"numeric":"text",pattern:a?"[0-9]*":void 0,autoComplete:"one-time-code",autoCapitalize:a?"off":"characters",autoCorrect:"off",spellCheck:!1,enterKeyHint:"done","aria-label":`${h}, ${y(a?"aui.otp.digits":"aui.otp.characters",{count:x})}`,"aria-invalid":Ct||void 0,"aria-describedby":Ct?`${Q}-msg`:void 0,disabled:f,readOnly:pe||C,onChange:K=>It(K.currentTarget),onPaste:Ut,onKeyDown:Kt,onFocus:()=>{I(!0),requestAnimationFrame(Ra)},onBlur:()=>I(!1),onPointerUp:K=>ni(K.clientX),onSelect:K=>{let ae=K.currentTarget,de=ie<_.length?[ie,ie+1]:[ie,ie];(ae.selectionStart!==de[0]||ae.selectionEnd!==de[1])&&Ra()}})]})}),(0,He.jsx)("div",{className:"ui-otpc__msg","data-show":Ct||void 0,children:(0,He.jsx)("div",{className:"ui-otpc__msg-inner",children:(0,He.jsxs)("p",{id:`${Q}-msg`,className:"ui-otpc__msg-text",children:[(0,He.jsx)("svg",{viewBox:"0 0 24 24",className:"ui-otpc__alert","aria-hidden":"true",children:(0,He.jsx)("path",{d:ps.alert})}),(0,He.jsx)("span",{children:c})]})})}),d&&(0,He.jsxs)("div",{className:"ui-otpc__resend","data-hidden":s==="success"||void 0,children:[(0,He.jsx)("span",{className:"ui-otpc__resend-q",children:y("aui.otp.didntGet")})," ",D>0?(0,He.jsxs)("span",{className:"ui-otpc__swap ui-otpc__wait",children:[y("aui.otp.resendIn"),"\xA0",(0,He.jsx)("span",{className:"ui-otpc__time",children:Sp(D)})]},"wait"):(0,He.jsx)("button",{type:"button",className:"ui-otpc__swap ui-otpc__resend-btn",onClick:be,disabled:f||pe,children:y("aui.otp.resend")},"go")]}),(0,He.jsx)("span",{className:"ui-otpc__live","aria-live":"polite",children:q})]})}var Ip=`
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
`;var Ea=F(le(),1),ci=F(U(),1);function An({open:e,onClose:t,children:a,side:i="bottom",align:o="start",offset:r=10,anchor:n,title:s,description:c,width:l,focusOnOpen:u=!0,unstyled:d,className:p,style:m,role:f="dialog",ref:g,...h}){let b=(0,Ea.useId)(),x=`${b}-title`,T=`${b}-desc`,M=(0,Ea.useRef)(null),E=(0,Ea.useRef)(t);E.current=t;let L=(0,Ea.useRef)(!e);e||(L.current=!0);let _=()=>n?.current??M.current?.parentElement??null,k=A=>!!A&&(!!M.current?.contains(A)||!!_()?.contains(A));if((0,Ea.useLayoutEffect)(()=>{let A=M.current;if(!e||!A)return;Fp(A);let I=()=>{let v=_();v&&Op(A,v.getBoundingClientRect(),i,o,r)};I(),window.addEventListener("resize",I),window.addEventListener("scroll",I,!0);let w=typeof ResizeObserver>"u"?null:new ResizeObserver(I);return w?.observe(A),()=>{window.removeEventListener("resize",I),window.removeEventListener("scroll",I,!0),w?.disconnect(),Hp(A)}},[e,i,o,r]),(0,Ea.useEffect)(()=>{let A=M.current;if(!e||!A)return;u&&L.current&&!A.contains(document.activeElement)&&(Dp(A)??A).focus({preventScroll:!0});let I=ms(_(),A),w=A.contains(document.activeElement),v=()=>w=!0,S=O=>w=!!O.relatedTarget&&A.contains(O.relatedTarget);return A.addEventListener("focusin",v),A.addEventListener("focusout",S),()=>{A.removeEventListener("focusin",v),A.removeEventListener("focusout",S),w&&Bp(I)}},[e]),(0,Ea.useEffect)(()=>{if(!e)return;let A=v=>{k(v.target)||E.current()},I=v=>{if(v.key!=="Escape"||v.defaultPrevented)return;let S=v.target?.closest?.("[popover]");if(S&&S!==M.current&&M.current?.contains(S))return;v.preventDefault(),v.stopPropagation();let O=k(document.activeElement),C=ms(_(),M.current);E.current(),O&&C?.focus({preventScroll:!0})},w=v=>{let S=v.relatedTarget;k(v.target)&&S&&!k(S)&&E.current()};return document.addEventListener("pointerdown",A,!0),window.addEventListener("keydown",I,!0),document.addEventListener("focusout",w),()=>{document.removeEventListener("pointerdown",A,!0),window.removeEventListener("keydown",I,!0),document.removeEventListener("focusout",w)}},[e]),!e)return null;let N=Ti(s)||Ti(c);return(0,ci.jsxs)("div",{...h,ref:A=>{M.current=A,typeof g=="function"?g(A):g&&(g.current=A)},className:["ui-popc",p].filter(Boolean).join(" "),"data-unstyled":d||void 0,role:f,"aria-labelledby":Ti(s)?x:h["aria-labelledby"],"aria-describedby":Ti(c)?T:h["aria-describedby"],tabIndex:-1,popover:"manual","data-side":i,"data-align":o,style:l!=null?{...m,width:l,maxWidth:"calc(100vw - 16px)"}:m,children:[(0,ci.jsx)("style",{href:"ui-popover-clean",precedence:"default",children:qp}),N&&(0,ci.jsxs)("div",{className:"ui-popc__head",children:[Ti(s)&&(0,ci.jsx)("p",{className:"ui-popc__title",id:x,children:s}),Ti(c)&&(0,ci.jsx)("p",{className:"ui-popc__desc",id:T,children:c})]}),a]})}var Ti=e=>e!=null&&typeof e!="boolean"&&e!=="",Dp=e=>[...e.querySelectorAll("input, textarea, select, button, [href], [tabindex]")].find(t=>t.tabIndex>=0&&!t.disabled&&t.getClientRects().length>0);function ms(e,t){if(!e)return null;if(e.matches("button, [href], input, [tabindex]"))return e;for(let a of e.querySelectorAll("button, [href], input, [tabindex]"))if(!t?.contains(a))return a;return null}var Bp=e=>window.setTimeout(()=>{let t=document.activeElement;e?.isConnected&&(!t||t===document.body)&&e.focus({preventScroll:!0})});function Fp(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function Hp(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function Op(e,t,a,i,o){let n=document.documentElement.clientWidth||window.innerWidth,s=window.innerHeight;e.style.maxHeight="";let c=e.offsetWidth,l=e.offsetHeight,u={bottom:s-t.bottom-o-8,top:t.top-o-8,right:n-t.right-o-8,left:t.left-o-8},d={top:"bottom",bottom:"top",left:"right",right:"left"},p=a,m=i;u[p]<(p==="top"||p==="bottom"?l:c)&&u[d[p]]>u[p]&&(p=d[p]),(p==="left"||p==="right")&&u[p]<c&&(p=u.bottom>=u.top?"bottom":"top");let f,g;if(p==="top"||p==="bottom"){let h=Math.min(l,Math.max(120,u[p]));f=p==="bottom"?t.bottom+o:t.top-o-h,g=m==="start"?t.left:m==="end"?t.right-c:t.left+t.width/2-c/2,m==="start"&&g+c>n-8&&t.right-c>=8?(m="end",g=t.right-c):m==="end"&&g<8&&t.left+c<=n-8&&(m="start",g=t.left),g=Math.min(Math.max(8,g),n-8-c),l>h&&(e.style.maxHeight=`${h}px`)}else g=p==="right"?t.right+o:t.left-o-c,f=m==="start"?t.top:m==="end"?t.bottom-l:t.top+t.height/2-l/2,m==="start"&&f+l>s-8&&t.bottom-l>=8?(m="end",f=t.bottom-l):m==="end"&&f<8&&t.top+l<=s-8&&(m="start",f=t.top),f=Math.min(Math.max(8,f),Math.max(8,s-8-l)),l>s-16&&(e.style.maxHeight=`${s-16}px`);e.style.top=`${Math.round(f)}px`,e.style.left=`${Math.round(g)}px`,e.dataset.side=p,e.dataset.align=m}var qp=`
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
`;var Ya=F(le(),1),gt=F(U(),1);function fs({title:e=y("aui.gettingStarted"),steps:t,autoPlay:a=!1,interval:i=2200,onChange:o,className:r}){let[n,s]=(0,Ya.useState)(()=>new Set(t.filter(h=>h.done).map(h=>h.id))),[c,l]=(0,Ya.useState)(a),u=(0,Ya.useRef)(new Set(t.map(h=>h.id))),d=t.map(h=>h.id).join("|");(0,Ya.useEffect)(()=>{let h=t.filter(b=>!u.current.has(b.id));h.forEach(b=>u.current.add(b.id)),h.some(b=>b.done)&&s(b=>new Set([...b,...h.filter(x=>x.done).map(x=>x.id)]))},[d]);let p=t.length,m=t.filter(h=>n.has(h.id)).length,f=p?m/p:0,g=h=>{let b=new Set(n);b.has(h)?b.delete(h):b.add(h),s(b),o?.(t.map(x=>({...x,done:b.has(x.id)})))};return(0,Ya.useEffect)(()=>{if(!c)return;let h=t.find(x=>!n.has(x.id)),b=window.setTimeout(()=>{h?g(h.id):s(new Set(t.filter(x=>x.done).map(x=>x.id)))},h?i:i*2);return()=>clearTimeout(b)},[c,n]),(0,gt.jsxs)("div",{className:["ui-progressc",r].filter(Boolean).join(" "),"data-complete":m===p||void 0,onPointerDown:()=>l(!1),onKeyDown:()=>l(!1),children:[(0,gt.jsx)("style",{href:"ui-progress-tracker-clean",precedence:"default",children:$p}),(0,gt.jsxs)("div",{className:"ui-progressc__head",children:[(0,gt.jsx)("h3",{className:"ui-progressc__title",dir:"auto",title:e,children:e}),(0,gt.jsxs)("span",{className:"ui-progressc__count","aria-hidden":"true",children:[(0,gt.jsx)("span",{className:"ui-progressc__digit",children:ko.format(m)},m),"/",ko.format(p)]})]}),(0,gt.jsx)("div",{className:"ui-progressc__bar",role:"progressbar","aria-label":e,"aria-valuemin":0,"aria-valuemax":p,"aria-valuenow":m,"aria-valuetext":y("aui.progressDone",{count:ko.format(m),total:ko.format(p)}),children:(0,gt.jsx)("span",{className:"ui-progressc__fill",style:{transform:`scaleX(${f})`},children:(0,gt.jsx)("span",{className:"ui-progressc__shine"},m)})}),(0,gt.jsx)("ul",{className:"ui-progressc__list",children:t.map((h,b)=>{let x=n.has(h.id);return(0,gt.jsx)("li",{style:{animationDelay:`${180+Math.min(b,12)*90}ms`},children:(0,gt.jsxs)("button",{type:"button",role:"checkbox","aria-checked":x,className:"ui-progressc__step",onClick:()=>g(h.id),children:[(0,gt.jsx)("span",{className:"ui-progressc__check","aria-hidden":"true",children:(0,gt.jsx)("svg",{viewBox:"0 0 24 24",children:(0,gt.jsx)("path",{d:"M6.5 12.5l3.5 3.5 7.5-8",pathLength:1})})}),(0,gt.jsx)("span",{className:"ui-progressc__label",title:h.label||void 0,children:(0,gt.jsx)("span",{dir:"auto",children:h.label||"\xA0"})}),h.icon&&(0,gt.jsx)("span",{className:"ui-progressc__icon","aria-hidden":"true",children:h.icon})]})},h.id)})})]})}var ko=new Intl.NumberFormat("en"),$p=`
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
`;var Lt=F(le(),1),Xa=F(U(),1);function Wp({orientation:e="vertical",type:t="hover",fade:a=!1,maxHeight:i,viewportRef:o,onScroll:r,className:n,style:s,children:c,"aria-label":l,"aria-labelledby":u,ref:d,...p}){let m=(0,Lt.useRef)(null),f=(0,Lt.useRef)(null),g=(0,Lt.useRef)(null),h=(0,Lt.useRef)({y:null,x:null}),b=(0,Lt.useRef)(0),x=(0,Lt.useRef)(null),[T,M]=(0,Lt.useState)(!1),E=e!=="horizontal",L=e!=="vertical",_=(0,Lt.useCallback)(()=>{let C=f.current,P=m.current;if(!C||!P)return;let D=getComputedStyle(P),B=D.direction==="rtl",q=parseFloat(D.getPropertyValue("--ui-sac-fade"))||24,V={y:E&&C.scrollHeight-C.clientHeight>1,x:L&&C.scrollWidth-C.clientWidth>1};for(let j of["y","x"]){P.toggleAttribute(`data-scroll-${j}`,V[j]);let H=h.current[j],$=H?.parentElement;if(!V[j]||!H||!$)continue;let Y=j==="y"?C.clientHeight:C.clientWidth,R=j==="y"?C.scrollHeight:C.scrollWidth,W=Math.abs(j==="y"?C.scrollTop:C.scrollLeft),ee=j==="y"?$.clientHeight:$.clientWidth,Q=Math.max(Math.min(24,ee),Math.round(ee*Y/R)),te=R-Y>0?(ee-Q)*Math.min(W,R-Y)/(R-Y):0;j==="y"?(H.style.height=`${Q}px`,H.style.transform=`translate3d(0, ${te}px, 0)`):(H.style.width=`${Q}px`,H.style.transform=`translate3d(${B?-te:te}px, 0, 0)`);let G=R-Y-W;P.style.setProperty(`--ui-sac-${j}-start`,`${Math.min(W,q)}px`),P.style.setProperty(`--ui-sac-${j}-end`,`${Math.min(Math.max(G,0),q)}px`)}V.y||(P.style.setProperty("--ui-sac-y-start","0px"),P.style.setProperty("--ui-sac-y-end","0px")),V.x||(P.style.setProperty("--ui-sac-x-start","0px"),P.style.setProperty("--ui-sac-x-end","0px")),M(V.x||V.y)},[L,E]);(0,Lt.useLayoutEffect)(()=>{if(_(),typeof ResizeObserver>"u")return;let C=new ResizeObserver(()=>_());return f.current&&C.observe(f.current),g.current&&C.observe(g.current),()=>C.disconnect()},[_]),(0,Lt.useEffect)(()=>()=>window.clearTimeout(b.current),[]);let k=C=>{_();let P=m.current;P&&(P.setAttribute("data-scrolling",""),window.clearTimeout(b.current),b.current=window.setTimeout(()=>P.removeAttribute("data-scrolling"),800)),r?.(C)},N=C=>P=>{let D=f.current,B=h.current[C],q=B?.parentElement;if(P.button!==0||!D||!B||!q)return;P.preventDefault(),P.stopPropagation();let V=q.getBoundingClientRect(),j=C==="y"?V.height/(q.offsetHeight||1):V.width/(q.offsetWidth||1),H=C==="y"?q.clientHeight:q.clientWidth,$=C==="y"?B.offsetHeight:B.offsetWidth,Y=C==="y"?D.scrollHeight-D.clientHeight:D.scrollWidth-D.clientWidth;x.current={axis:C,from:C==="y"?P.clientY:P.clientX,start:C==="y"?D.scrollTop:D.scrollLeft,per:Y/Math.max(1,H-$)/(j||1)},B.setPointerCapture(P.pointerId),m.current?.setAttribute("data-dragging","")},A=C=>{let P=x.current,D=f.current;if(!P||!D)return;let B=((P.axis==="y"?C.clientY:C.clientX)-P.from)*P.per;P.axis==="y"?D.scrollTop=P.start+B:D.scrollLeft=P.start+B},I=()=>{x.current=null,m.current?.removeAttribute("data-dragging")},w=C=>P=>{let D=f.current,B=h.current[C];if(P.button!==0||!D||!B||P.target===B)return;P.preventDefault();let q=B.getBoundingClientRect(),V=C==="y"?P.clientY<q.top:getComputedStyle(D).direction==="rtl"?P.clientX>q.right:P.clientX<q.left,j=(C==="y"?D.clientHeight:D.clientWidth)*.9*(V?-1:1),H=C==="x"&&getComputedStyle(D).direction==="rtl"?-1:1,$=!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;D.scrollBy({[C==="y"?"top":"left"]:j*H,behavior:$?"smooth":"auto"})},v=(0,Lt.useCallback)(C=>{f.current=C,hs(o,C)},[o]),S=(0,Lt.useCallback)(C=>{m.current=C,hs(d,C)},[d]),O=C=>(0,Xa.jsx)("div",{className:"ui-sac__bar","data-axis":C,"aria-hidden":"true",onPointerDown:w(C),children:(0,Xa.jsx)("div",{className:"ui-sac__thumb",ref:P=>{h.current[C]=P},onPointerDown:N(C),onPointerMove:A,onPointerUp:I,onPointerCancel:I,onLostPointerCapture:I})});return(0,Xa.jsxs)("div",{ref:S,className:["ui-sac",n].filter(Boolean).join(" "),"data-orientation":e,"data-type":t,"data-fade":a?"":void 0,style:i!=null?{maxHeight:i,...s}:s,...p,children:[(0,Xa.jsx)("style",{href:"ui-scroll-area-clean",precedence:"default",children:Vp}),(0,Xa.jsx)("div",{ref:v,className:"ui-sac__viewport",tabIndex:T?0:void 0,role:l||u?"region":void 0,"aria-label":l,"aria-labelledby":u,onScroll:k,children:(0,Xa.jsx)("div",{ref:g,className:"ui-sac__content",children:c})}),E&&O("y"),L&&O("x")]})}function hs(e,t){typeof e=="function"?e(t):e&&(e.current=t)}var Vp=`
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
`;var Nt=F(le(),1),ta=F(U(),1);function Sn({options:e,value:t,defaultValue:a,onChange:i,size:o="md",variant:r="buttons",fullWidth:n=!1,kind:s="radio",disabled:c=!1,"aria-label":l,"aria-labelledby":u,className:d}){let p=(0,Nt.useMemo)(()=>{let R=new Set;return(Array.isArray(e)?e:[]).filter(W=>!W||W.value==null||R.has(String(W.value))?!1:(R.add(String(W.value)),!0))},[e]),m=o==="sm"||o==="lg"?o:"md",f=r==="tray"||r==="underline"?r:"buttons",[g,h]=(0,Nt.useState)(()=>a??p.find(R=>!R.disabled)?.value),b=t!==void 0?t:g,x=(0,Nt.useRef)(null),T=(0,Nt.useRef)(null),M=(0,Nt.useRef)(null),E=(0,Nt.useRef)(null),L=(0,Nt.useRef)(b);L.current=b;let _=(0,Nt.useRef)(!1),k=(0,Nt.useRef)(0),N=(0,Nt.useRef)(void 0),A=(0,Nt.useRef)(null),I=()=>Array.from(M.current?.querySelectorAll(":scope > .ui-segc__opt")??[]),w=p.findIndex(R=>R.value===b),v=w>=0?w:p.findIndex(R=>!R.disabled),S=R=>{let W=p.find(ee=>ee.value===R);!W||W.disabled||c||R===L.current||(L.current=R,t===void 0&&h(R),i?.(R))},O=()=>{let R=I();if(!R.length||!M.current)return;let W=getComputedStyle(R[0]),ee=parseFloat(W.paddingLeft)+parseFloat(W.paddingRight),Q=R.map(te=>te.firstElementChild.offsetWidth+ee);n?(M.current.style.setProperty("--ui-segc-min",`${Math.max(...Q)}px`),R.forEach(te=>te.style.width="")):R.forEach((te,G)=>te.style.width=`${Q[G]}px`)},C=R=>{let W=M.current,ee=E.current;if(!W||!ee)return;let Q=W.querySelector(":scope > .ui-segc__opt[data-active]");if(!Q||!Q.offsetWidth){ee.style.opacity="0";return}let te=Q.offsetLeft,G=Q.offsetWidth;if(f==="underline"){let nt=Q.firstElementChild;te+=nt.offsetLeft,G=nt.offsetWidth}let he=!ee.dataset.ready||!R&&!_.current,Xe=parseFloat(ee.style.left)||0;!he&&te!==Xe&&(ee.dataset.dir=te>Xe?"right":"left"),he&&(ee.style.transition="none"),ee.style.opacity="1",ee.style.left=`${te}px`,ee.style.right=`${W.clientWidth-te-G}px`,he&&(ee.dataset.ready="1",ee.offsetWidth,ee.style.transition="")},P=()=>{let R=T.current;if(!R)return;let W=R.scrollWidth-R.clientWidth;x.current?.toggleAttribute("data-overflow",W>1),R.style.setProperty("--ui-segc-fade-l",R.scrollLeft>1?"24px":"0px"),R.style.setProperty("--ui-segc-fade-r",R.scrollLeft<W-1?"24px":"0px")},D=R=>{let W=T.current,ee=M.current,Q=ee?.querySelector(":scope > .ui-segc__opt[data-active]");if(!W||!ee||!Q||W.scrollWidth<=W.clientWidth+1)return;let te=ee.offsetLeft+Q.offsetLeft-(W.clientWidth-Q.offsetWidth)/2;W.scrollTo({left:Math.max(0,te),behavior:R?"smooth":"auto"})};(0,Nt.useLayoutEffect)(()=>{let R=M.current,W=T.current;if(!R||!W)return;let ee=()=>{O(),C(!1),P()};ee();let Q=requestAnimationFrame(()=>x.current?.setAttribute("data-ready","")),te=0,G=new ResizeObserver(()=>{cancelAnimationFrame(te),te=requestAnimationFrame(ee)});return G.observe(W),G.observe(R),R.querySelectorAll(".ui-segc__opt, .ui-segc__content").forEach(he=>G.observe(he)),()=>{G.disconnect(),cancelAnimationFrame(te),cancelAnimationFrame(Q)}},[p.length,n,f,m]),(0,Nt.useLayoutEffect)(()=>{if(N.current===b)return;let R=N.current===void 0;N.current=b,R||(_.current=!0,clearTimeout(k.current),k.current=window.setTimeout(()=>_.current=!1,240)),C(!R),D(!R);let W=M.current;!R&&W&&W.contains(document.activeElement)&&I()[w]?.focus({preventScroll:!0})},[b]),(0,Nt.useEffect)(()=>()=>clearTimeout(k.current),[]);let B=R=>{let W=p.filter(he=>!he.disabled);if(!W.length||c)return;let ee=s==="radio"?["ArrowLeft","ArrowUp"]:["ArrowLeft"],Q=s==="radio"?["ArrowRight","ArrowDown"]:["ArrowRight"],te=W.findIndex(he=>he.value===L.current),G;ee.includes(R.key)?G=W[(te-1+W.length)%W.length]:Q.includes(R.key)?G=W[(te+1)%W.length]:R.key==="Home"?G=W[0]:R.key==="End"&&(G=W[W.length-1]),G&&(R.preventDefault(),S(G.value),I()[p.indexOf(G)]?.focus())},q=R=>{let W=-1,ee=1/0;return I().forEach((Q,te)=>{let G=Q.getBoundingClientRect(),he=R<G.left?G.left-R:R>G.right?R-G.right:0;he<ee&&(ee=he,W=te)}),p[W]},V=()=>{A.current=null,x.current?.removeAttribute("data-pressed")},j=R=>{if(c||R.button!==0)return;let W=q(R.clientX);if(!W||W.disabled)return;let ee=R.pointerType==="touch",Q=!ee||W.value===L.current;if(A.current={id:R.pointerId,touch:ee,drag:Q,x:R.clientX,moved:!1},Q&&x.current?.setAttribute("data-pressed",""),!ee){S(W.value);try{R.currentTarget.setPointerCapture(R.pointerId)}catch{}}},H=R=>{let W=A.current;if(!W||W.id!==R.pointerId||!W.moved&&Math.abs(R.clientX-W.x)<(W.touch?8:3)||(W.moved=!0,!W.drag))return;let ee=q(R.clientX);ee&&!ee.disabled&&S(ee.value)},$=R=>{let W=A.current;if(!(!W||W.id!==R.pointerId)){if(W.touch&&!W.moved){let ee=q(R.clientX);ee&&S(ee.value)}V()}},Y=s==="tabs";return(0,ta.jsxs)("div",{ref:x,className:["ui-segc",d].filter(Boolean).join(" "),"data-size":m,"data-variant":f,"data-full":n||void 0,"data-disabled":c||void 0,children:[(0,ta.jsx)("style",{href:"ui-segmented-control-clean",precedence:"default",children:Up}),(0,ta.jsx)("div",{ref:T,className:"ui-segc__scroller",onScroll:P,children:(0,ta.jsxs)("div",{ref:M,className:"ui-segc__track",role:Y?"tablist":"radiogroup","aria-label":l,"aria-labelledby":u,"aria-disabled":c||void 0,"aria-orientation":Y?"horizontal":void 0,onKeyDown:B,onPointerDown:j,onPointerMove:H,onPointerUp:$,onPointerCancel:V,onLostPointerCapture:V,children:[(0,ta.jsx)("span",{ref:E,className:"ui-segc__pill","aria-hidden":"true"}),p.map((R,W)=>{let ee=W===w,Q=R.label??(R.icon?null:String(R.value)),te=jp(R.count);return(0,ta.jsx)("button",{type:"button",className:"ui-segc__opt",role:Y?"tab":"radio","aria-checked":Y?void 0:ee,"aria-selected":Y?ee:void 0,"aria-controls":Y?R.controls:void 0,"aria-label":R.ariaLabel,"data-active":ee||void 0,disabled:R.disabled||c,tabIndex:W===v?0:-1,onClick:()=>S(R.value),children:(0,ta.jsxs)("span",{className:"ui-segc__content",children:[R.icon&&(0,ta.jsx)("span",{className:"ui-segc__icon",onErrorCapture:G=>G.target.style.visibility="hidden",children:R.icon}),Q!=null&&(0,ta.jsx)("span",{className:"ui-segc__label",dir:"auto",children:Q}),te!=null&&te!==""&&(0,ta.jsx)("span",{className:"ui-segc__count",children:te},String(te)),R.badge!=null&&(0,ta.jsx)("span",{className:"ui-segc__badge",children:R.badge})]})},String(R.value))})]})})]})}var jp=e=>typeof e=="number"?Number.isFinite(e)?e.toLocaleString(Ke()):null:e,Up=`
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
`;var ha=F(U(),1);function Kp({orientation:e="horizontal",decorative:t=!0,label:a,className:i,...o}){let r=e==="vertical",n=!r&&a!=null&&a!==!1&&a!=="",s=n&&(typeof a=="string"||typeof a=="number")?String(a):void 0,c=t?n?{}:{role:"none"}:{role:"separator","aria-orientation":r?"vertical":void 0,"aria-label":s};return(0,ha.jsxs)(ha.Fragment,{children:[(0,ha.jsx)("style",{href:"ui-separator-clean",precedence:"default",children:Gp}),(0,ha.jsx)("div",{className:["ui-sepc",i].filter(Boolean).join(" "),"data-orientation":r?"vertical":"horizontal","data-label":n?"":void 0,...c,...o,children:n&&(0,ha.jsxs)(ha.Fragment,{children:[(0,ha.jsx)("span",{className:"ui-sepc__line","aria-hidden":"true"}),(0,ha.jsx)("span",{className:"ui-sepc__label",children:a}),(0,ha.jsx)("span",{className:"ui-sepc__line","aria-hidden":"true"})]})})]})}var Gp=`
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
`;var Ba=F(U(),1);function Ln({width:e="100%",height:t=12,radius:a,line:i,className:o,style:r,...n}){let s=(0,Ba.jsx)("span",{...i?{}:n,className:["ui-sklc",i?null:o].filter(Boolean).join(" "),style:{width:e,height:t,borderRadius:a,...i?null:r},"aria-hidden":"true"});return(0,Ba.jsxs)(Ba.Fragment,{children:[(0,Ba.jsx)("style",{href:"ui-skeleton-clean",precedence:"default",children:gs}),i?(0,Ba.jsx)("span",{...n,className:["ui-sklc__line",o].filter(Boolean).join(" "),style:{height:i===!0?"1lh":i,...r},"aria-hidden":"true",children:s}):s]})}function Yp({label:e=y("aui.loading"),className:t,children:a,...i}){return(0,Ba.jsxs)("div",{...i,className:["ui-sklc-loading",t].filter(Boolean).join(" "),role:"status","aria-busy":"true","aria-label":e,children:[(0,Ba.jsx)("style",{href:"ui-skeleton-clean",precedence:"default",children:gs}),a]})}var gs=`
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
`;var bs=F(le(),1),ga=F(U(),1);function Rn({label:e,description:t,placement:a="start",size:i="md",className:o,id:r,disabled:n,ref:s,"aria-describedby":c,...l}){let u=(0,bs.useId)(),d=r??`${u}-input`,p=`${u}-desc`;return(0,ga.jsxs)("div",{className:["ui-swc",o].filter(Boolean).join(" "),"data-placement":a==="end"?"end":"start","data-size":i==="sm"?"sm":"md","data-disabled":n||void 0,children:[(0,ga.jsx)("style",{href:"ui-switch-clean",precedence:"default",children:Xp}),(0,ga.jsxs)("label",{className:"ui-swc__row",htmlFor:d,children:[(0,ga.jsxs)("span",{className:"ui-swc__control",children:[(0,ga.jsx)("input",{...l,ref:s,id:d,type:"checkbox",role:"switch",className:"ui-swc__input",disabled:n,"aria-describedby":[c,t?p:null].filter(Boolean).join(" ")||void 0}),(0,ga.jsx)("span",{className:"ui-swc__track","aria-hidden":"true",children:(0,ga.jsx)("span",{className:"ui-swc__thumb"})})]}),(e!=null||t!=null)&&(0,ga.jsxs)("span",{className:"ui-swc__text",children:[e!=null&&(0,ga.jsx)("span",{className:"ui-swc__label",children:e}),t!=null&&(0,ga.jsx)("span",{className:"ui-swc__desc",id:p,children:t})]})]})]})}var Xp=`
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
`;var ba=F(le(),1),bt=F(U(),1);function vs({value:e,defaultValue:t=[],onChange:a,label:i,hint:o,error:r,optional:n=!1,placeholder:s=y("aui.tag.add"),validate:c,normalize:l=T=>T.trim(),splitOnSpace:u=!1,max:d,avatar:p=!1,disabled:m=!1,name:f,id:g,className:h,"aria-label":b,ref:x}){let T=(0,ba.useId)(),M=g??`${T}-input`,E=`${T}-label`,L=`${T}-message`,_=`${T}-live`,[k,N]=(0,ba.useState)(t),A=e??k,[I,w]=(0,ba.useState)(""),[v,S]=(0,ba.useState)(""),[O,C]=(0,ba.useState)(!1),[P,D]=(0,ba.useState)(null),[B,q]=(0,ba.useState)(""),V=(0,ba.useRef)(null),j=(0,ba.useRef)(null),H=d!=null&&A.length>=d,$=r!=null&&typeof r!="boolean"&&r!==""?r:v||null,Y=!!r||!!v,R=$??(o!=null&&typeof o!="boolean"&&o!==""?o:null),W=u?/[\s,;]+/:/[,;\n]+/,ee=ie=>{e===void 0&&N(ie),a?.(ie)},Q=(ie,ne="")=>{let pe=ie.split(W).map(l).filter(Boolean);if(!pe.length){w(ne);return}let Ze=[],Ct=[],ze="";for(let Qe of pe){let It=c?c(Qe):!0;It!==!0?(Ct.push(Qe),ze||(ze=It)):A.includes(Qe)||Ze.includes(Qe)?D({tag:Qe,n:Date.now()}):d!=null&&A.length+Ze.length>=d?(Ct.push(Qe),ze||(ze=y("aui.tag.upTo",{max:d}))):Ze.push(Qe)}Ze.length&&(ee([...A,...Ze]),q(Ze.length===1?y("aui.tag.added",{tag:Ze[0]}):y("aui.tag.addedMany",{count:Ze.length}))),w([Ct.join(u?" ":", "),ne].filter(Boolean).join(u?" ":", ")),S(ze)},te=(ie,ne=!0)=>{ee(A.filter(pe=>pe!==ie)),q(y("aui.tag.removed",{tag:ie})),ne&&V.current?.focus()},G=()=>[...j.current?.querySelectorAll(".ui-tagc__chip")??[]],he=ie=>{if(ie.nativeEvent.isComposing)return;let ne=ie.key===","||ie.key===";"||u&&ie.key===" ";if((ie.key==="Enter"||ie.key==="Tab"||ne)&&I.trim()){ie.preventDefault(),Q(I);return}if(ne){ie.preventDefault();return}if(ie.key==="Backspace"&&!I&&A.length){ie.preventDefault(),O?(te(A[A.length-1]),C(!1)):C(!0);return}if(ie.key==="ArrowLeft"&&ie.currentTarget.selectionStart===0&&A.length){ie.preventDefault(),G().at(-1)?.focus();return}ie.key==="Escape"&&I&&(ie.preventDefault(),w(""),S("")),C(!1)},Xe=(ie,ne)=>{let pe=G();if(ie.key==="ArrowLeft")ie.preventDefault(),pe[Math.max(0,ne-1)]?.focus();else if(ie.key==="ArrowRight")ie.preventDefault(),ne+1<pe.length?pe[ne+1].focus():V.current?.focus();else if(ie.key==="Backspace"||ie.key==="Delete"){ie.preventDefault();let Ze=pe[ne+1]??null;te(A[ne],!1),window.setTimeout(()=>Ze&&Ze.isConnected?Ze.focus():V.current?.focus())}},nt=ie=>{let ne=ie.clipboardData.getData("text");W.test(ne.trim())&&(ie.preventDefault(),Q(I+(I?u?" ":",":"")+ne))};return(0,bt.jsxs)("div",{className:["ui-tagc",h].filter(Boolean).join(" "),"data-invalid":Y||void 0,"data-disabled":m||void 0,children:[(0,bt.jsx)("style",{href:"ui-tag-input-clean",precedence:"default",children:Zp}),i!=null&&(0,bt.jsxs)("div",{className:"ui-tagc__head",children:[(0,bt.jsx)("label",{className:"ui-tagc__label",id:E,htmlFor:M,children:i}),n&&(0,bt.jsx)("span",{className:"ui-tagc__optional",children:y("aui.optional")})]}),(0,bt.jsxs)("div",{ref:j,className:"ui-tagc__box",onPointerDown:ie=>{ie.target===ie.currentTarget&&(ie.preventDefault(),V.current?.focus())},children:[A.map((ie,ne)=>(0,bt.jsxs)("span",{className:"ui-tagc__chip",tabIndex:-1,title:ie,"data-armed":O&&ne===A.length-1||void 0,"data-flash":P?.tag===ie?P.n:void 0,onKeyDown:pe=>Xe(pe,ne),onAnimationEnd:pe=>pe.animationName==="ui-tagc-flash"&&D(null),children:[p&&(0,bt.jsx)("span",{className:"ui-tagc__avatar","aria-hidden":"true",children:(Array.from(ie)[0]??"").toUpperCase()}),(0,bt.jsx)("span",{className:"ui-tagc__text",children:ie}),!m&&(0,bt.jsx)("button",{type:"button",className:"ui-tagc__remove",tabIndex:-1,"aria-label":y("aui.tag.remove",{tag:ie}),onPointerDown:pe=>pe.preventDefault(),onClick:()=>te(ie),children:(0,bt.jsx)("svg",{viewBox:"0 0 12 12",width:"10",height:"10","aria-hidden":"true",children:(0,bt.jsx)("path",{d:"M3 3l6 6M9 3l-6 6"})})})]},ie)),(0,bt.jsx)("input",{ref:ie=>{V.current=ie,typeof x=="function"?x(ie):x&&(x.current=ie)},id:M,className:"ui-tagc__input",value:I,placeholder:H?"":A.length?y("aui.tag.addMore"):s,disabled:m||H,dir:"auto",autoComplete:"off",spellCheck:!1,"aria-label":b,"aria-invalid":Y||void 0,"aria-describedby":[R?L:null,_].filter(Boolean).join(" "),onChange:ie=>{let ne=ie.target.value;C(!1),v&&S("");let pe=ne.split(W);pe.length>1?Q(pe.slice(0,-1).join(","),pe[pe.length-1]):w(ne)},onKeyDown:he,onPaste:nt,onBlur:()=>{C(!1),I.trim()&&Q(I)}})]}),f&&A.map(ie=>(0,bt.jsx)("input",{type:"hidden",name:f,value:ie},ie)),(R||d!=null)&&(0,bt.jsxs)("div",{className:"ui-tagc__foot",children:[R&&(0,bt.jsx)("p",{className:"ui-tagc__message",id:L,"aria-live":$?"polite":void 0,children:R},$?"error":"hint"),d!=null&&(0,bt.jsxs)("span",{className:"ui-tagc__count","data-full":H||void 0,children:[A.length,"/",d]})]}),(0,bt.jsx)("span",{className:"ui-tagc__sr",id:_,role:"status",children:B})]})}var Zp=`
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
`;var $t=F(le(),1),vt=F(U(),1);function xs({label:e,hint:t,error:a,optional:i=!1,counter:o=!1,minRows:r=3,maxRows:n=10,expandable:s=!1,expandedRows:c=16,expanded:l,onExpandedChange:u,onSubmitShortcut:d,className:p,inputClassName:m,id:f,value:g,defaultValue:h,onChange:b,onKeyDown:x,disabled:T,readOnly:M,maxLength:E,ref:L,"aria-describedby":_,...k}){let N=(0,$t.useId)(),A=f??`${N}-input`,I=`${N}-message`,w=`${N}-count`,v=(0,$t.useRef)(null),[S,O]=(0,$t.useState)(String(h??"")),C=g!=null?String(g):S,[P,D]=(0,$t.useState)(!1),B=s&&(l??P),[q,V]=(0,$t.useState)(!1),j=(0,$t.useRef)(0);(0,$t.useEffect)(()=>()=>window.clearTimeout(j.current),[]);let H=!!a||k["aria-invalid"]===!0||k["aria-invalid"]==="true",$=No(a)?a:No(t)?t:null,Y=o&&typeof E=="number",R=e==null&&!k["aria-label"]&&!k["aria-labelledby"]&&typeof k.placeholder=="string"?k.placeholder:void 0,W=()=>{let Q=v.current;if(!Q)return;let te=getComputedStyle(Q),G=parseFloat(te.lineHeight)||20,he=parseFloat(te.paddingTop)+parseFloat(te.paddingBottom),Xe=(B?Math.max(c,r):r)*G+he,nt=(B?Math.max(c,n):Math.max(n,r))*G+he,ie=Q.style.height;Q.style.height="auto";let ne=Q.scrollHeight,pe=Math.min(Math.max(ne,Xe),nt);Q.style.height=ie,Q.offsetHeight,Q.style.height=`${pe}px`,Q.style.overflowY=ne>nt+1?"auto":"hidden"};(0,$t.useLayoutEffect)(W,[C,B,r,n,c]),(0,$t.useEffect)(()=>{let Q=v.current;if(!Q||typeof ResizeObserver>"u")return;let te=Q.clientWidth,G=new ResizeObserver(()=>{Q.clientWidth!==te&&(te=Q.clientWidth,W())}),he=window.matchMedia("(pointer: coarse)");return he.addEventListener("change",W),G.observe(Q),()=>{G.disconnect(),he.removeEventListener("change",W)}}),(0,$t.useEffect)(()=>{let Q=v.current?.form;if(!Q||g!==void 0)return;let te=()=>window.setTimeout(()=>O(v.current?.value??""));return Q.addEventListener("reset",te),()=>Q.removeEventListener("reset",te)},[g]);let ee=()=>{let Q=!B;V(!0),window.clearTimeout(j.current),j.current=window.setTimeout(()=>V(!1),320),l===void 0&&D(Q),u?.(Q)};return(0,vt.jsxs)("div",{className:["ui-tac",p].filter(Boolean).join(" "),"data-invalid":H||void 0,"data-disabled":T||void 0,"data-readonly":M||void 0,"data-expandable":s||void 0,children:[(0,vt.jsx)("style",{href:"ui-text-area-clean",precedence:"default",children:em}),e!=null&&(0,vt.jsxs)("div",{className:"ui-tac__head",children:[(0,vt.jsx)("label",{className:"ui-tac__label",htmlFor:A,children:e}),i&&(0,vt.jsx)("span",{className:"ui-tac__optional",children:y("aui.optional")})]}),(0,vt.jsxs)("div",{className:"ui-tac__box",children:[(0,vt.jsx)("textarea",{...k,ref:Q=>{v.current=Q,typeof L=="function"?L(Q):L&&(L.current=Q)},id:A,className:["ui-tac__input",m].filter(Boolean).join(" "),rows:r,value:g,defaultValue:h,disabled:T,readOnly:M,maxLength:E,dir:k.dir??"auto","aria-label":k["aria-label"]??R,"aria-invalid":H||void 0,"aria-describedby":[_,$?I:null,Y?w:null].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":d?"Meta+Enter Control+Enter":k["aria-keyshortcuts"],"data-gliding":q||void 0,onChange:Q=>{g===void 0&&O(Q.target.value),b?.(Q)},onKeyDown:Q=>{d&&Q.key==="Enter"&&(Q.metaKey||Q.ctrlKey)&&!Q.nativeEvent.isComposing&&(Q.preventDefault(),d(Q.currentTarget.value)),x?.(Q)}}),s&&!T&&(0,vt.jsx)("button",{type:"button",className:"ui-tac__expand","aria-label":B?y("aui.lessRoom"):y("aui.moreRoom"),"aria-pressed":B,"aria-controls":A,onClick:ee,children:(0,vt.jsx)("span",{className:"ui-tac__swap",children:B?(0,vt.jsx)(Jp,{}):(0,vt.jsx)(Qp,{})},B?"less":"more")})]}),($||Y)&&(0,vt.jsxs)("div",{className:"ui-tac__foot",children:[(0,vt.jsx)("p",{className:"ui-tac__message",id:I,dir:"auto","aria-live":No(a)?"polite":void 0,children:$},No(a)?"error":"hint"),Y&&(0,vt.jsxs)("span",{className:"ui-tac__count",id:w,"data-full":C.length===E||void 0,"data-over":C.length>E||void 0,children:[C.length.toLocaleString(Ke()),"/",E.toLocaleString(Ke())]})]})]})}var No=e=>e!=null&&typeof e!="boolean"&&e!=="";function Qp(){return(0,vt.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,vt.jsx)("path",{d:"M16.5 3h4.5v4.5M21 3l-6 6M7.5 21H3v-4.5M3 21l6-6"})})}function Jp(){return(0,vt.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,vt.jsx)("path",{d:"M14.5 5v4.5H19M14.5 9.5 20 4M9.5 19v-4.5H5M9.5 14.5 4 20"})})}var em=`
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
`;var va=F(le(),1),Me=F(U(),1);function ys({label:e,hint:t,error:a,prefix:i,suffix:o,size:r="md",optional:n=!1,clearable:s=!1,copyable:c=!1,counter:l=!1,onClear:u,onKeyDown:d,className:p,inputClassName:m,id:f,type:g="text",value:h,defaultValue:b,onChange:x,disabled:T,readOnly:M,maxLength:E,ref:L,"aria-describedby":_,...k}){let N=(0,va.useId)(),A=f??`${N}-input`,I=`${N}-message`,w=`${N}-count`,v=(0,va.useRef)(null),[S,O]=(0,va.useState)(String(b??"")),C=h!=null?String(h):S,P=g==="password",[D,B]=(0,va.useState)(!1),[q,V]=(0,va.useState)(!1),j=(0,va.useRef)(0);(0,va.useEffect)(()=>()=>window.clearTimeout(j.current),[]);let H=!!a||k["aria-invalid"]===!0||k["aria-invalid"]==="true",$=Mo(a)?a:Mo(t)?t:null,Y=l&&typeof E=="number",R=e==null&&!k["aria-label"]&&!k["aria-labelledby"]&&typeof k.placeholder=="string"?k.placeholder:void 0;(0,va.useEffect)(()=>{let G=v.current?.form;if(!G||h!==void 0)return;let he=()=>window.setTimeout(()=>O(v.current?.value??""));return G.addEventListener("reset",he),()=>G.removeEventListener("reset",he)},[h]);let W=s&&!T&&!M&&C.length>0,ee=tm.includes(r)?r:"md",Q=()=>{let G=v.current;G&&(Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set?.call(G,""),G.dispatchEvent(new Event("input",{bubbles:!0})),G.focus(),u?.())},te=async()=>{try{await navigator.clipboard.writeText(C)}catch{v.current?.select();return}V(!0),window.clearTimeout(j.current),j.current=window.setTimeout(()=>V(!1),1600)};return(0,Me.jsxs)("div",{className:["ui-tfc",p].filter(Boolean).join(" "),"data-size":ee,"data-invalid":H||void 0,"data-disabled":T||void 0,"data-readonly":M||void 0,children:[(0,Me.jsx)("style",{href:"ui-text-field-clean",precedence:"default",children:sm}),e!=null&&(0,Me.jsxs)("div",{className:"ui-tfc__head",children:[(0,Me.jsx)("label",{className:"ui-tfc__label",htmlFor:A,children:e}),n&&(0,Me.jsx)("span",{className:"ui-tfc__optional",children:y("aui.optional")})]}),(0,Me.jsxs)("div",{className:"ui-tfc__box",onPointerDown:G=>{G.target===v.current||G.target.closest("button")||(G.preventDefault(),v.current?.focus())},children:[i!=null&&(0,Me.jsx)("span",{className:"ui-tfc__affix","data-side":"start",children:typeof i=="string"?(0,Me.jsx)("span",{className:"ui-tfc__affix-text",children:i}):i}),(0,Me.jsx)("input",{...k,ref:G=>{v.current=G,typeof L=="function"?L(G):L&&(L.current=G)},id:A,className:["ui-tfc__input",m].filter(Boolean).join(" "),type:P&&D?"text":g,value:h,defaultValue:b,disabled:T,readOnly:M,maxLength:E,"aria-label":k["aria-label"]??R,"aria-invalid":H||void 0,"aria-describedby":[_,$?I:null,Y?w:null].filter(Boolean).join(" ")||void 0,dir:k.dir??"auto","data-revealed":P?D?"true":"false":void 0,onKeyDown:G=>{G.key==="Escape"&&W&&(G.preventDefault(),Q()),d?.(G)},onChange:G=>{h===void 0&&O(G.target.value),x?.(G)}}),o!=null&&(0,Me.jsx)("span",{className:"ui-tfc__affix","data-side":"end",children:o}),W&&(0,Me.jsx)("button",{type:"button",className:"ui-tfc__action","aria-label":y("aui.clear"),tabIndex:-1,onClick:Q,children:(0,Me.jsx)(am,{})}),P&&!T&&(0,Me.jsx)("button",{type:"button",className:"ui-tfc__action","aria-label":D?y("aui.hidePassword"):y("aui.showPassword"),"aria-pressed":D,onClick:()=>B(G=>!G),children:(0,Me.jsx)("span",{className:"ui-tfc__swap",children:D?(0,Me.jsx)(om,{}):(0,Me.jsx)(im,{})},D?"hide":"show")}),c&&(0,Me.jsx)("button",{type:"button",className:"ui-tfc__action","data-copied":q||void 0,"aria-label":q?y("aui.copied"):y("aui.copy"),onClick:te,disabled:T||!C,children:(0,Me.jsx)("span",{className:"ui-tfc__swap",children:q?(0,Me.jsx)(rm,{}):(0,Me.jsx)(nm,{})},q?"done":"copy")}),c&&(0,Me.jsx)("span",{className:"ui-tfc__sr",role:"status",children:q?y("aui.copied"):""})]}),($||Y)&&(0,Me.jsxs)("div",{className:"ui-tfc__foot",children:[(0,Me.jsx)("p",{className:"ui-tfc__message",id:I,dir:"auto","aria-live":Mo(a)?"polite":void 0,children:$},Mo(a)?"error":"hint"),Y&&(0,Me.jsxs)("span",{className:"ui-tfc__count",id:w,"data-full":C.length===E||void 0,"data-over":C.length>E||void 0,children:[C.length,"/",E]})]})]})}var tm=["sm","md","lg"],Mo=e=>e!=null&&typeof e!="boolean"&&e!=="";function am(){return(0,Me.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"currentColor","aria-hidden":"true",children:(0,Me.jsx)("path",{d:"M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm3.53 12.22a.75.75 0 1 1-1.06 1.06L12 13.06l-2.47 2.47a.75.75 0 0 1-1.06-1.06L10.94 12 8.47 9.53a.75.75 0 0 1 1.06-1.06L12 10.94l2.47-2.47a.75.75 0 1 1 1.06 1.06L13.06 12l2.47 2.47Z"})})}function im(){return(0,Me.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,Me.jsx)("path",{d:"M21.544 11.045C21.848 11.471 22 11.685 22 12c0 .316-.152.529-.456.955C20.178 14.871 16.689 19 12 19c-4.69 0-8.178-4.13-9.544-6.045C2.152 12.529 2 12.315 2 12c0-.316.152-.529.456-.955C3.822 9.129 7.311 5 12 5c4.69 0 8.178 4.13 9.544 6.045Z"}),(0,Me.jsx)("path",{d:"M15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z"})]})}function om(){return(0,Me.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,Me.jsx)("path",{d:"M19.439 15.439c.996-.91 1.719-1.82 2.105-2.36.304-.426.456-.64.456-.955 0-.316-.152-.529-.456-.955C20.178 9.253 16.689 5.124 12 5.124c-.908 0-1.77.155-2.582.418M6.74 6.869c-2.09 1.267-3.6 3.083-4.284 4.04-.304.426-.456.64-.456.955 0 .316.152.529.456.955C3.822 14.735 7.311 18.864 12 18.864c2.008 0 3.786-.757 5.26-1.746"}),(0,Me.jsx)("path",{d:"M9.858 10a2.98 2.98 0 0 0-.858 2.124 3 3 0 0 0 5.124 2.12M3 3l18 18"})]})}function nm(){return(0,Me.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,Me.jsx)("path",{d:"M9 15c0-2.828 0-4.243.879-5.121C10.757 9 12.172 9 15 9h1c2.828 0 4.243 0 5.121.879C22 10.757 22 12.172 22 15v1c0 2.828 0 4.243-.879 5.121C20.243 22 18.828 22 16 22h-1c-2.828 0-4.243 0-5.121-.879C9 20.243 9 18.828 9 16v-1Z"}),(0,Me.jsx)("path",{d:"M17 9c-.003-2.957-.047-4.489-.908-5.538a4 4 0 0 0-.554-.554C14.43 2 12.788 2 9.5 2c-3.287 0-4.931 0-6.038.908a4 4 0 0 0-.554.554C2 4.57 2 6.212 2 9.5c0 3.287 0 4.931.908 6.038a4 4 0 0 0 .554.554c1.05.86 2.58.906 5.538.908"})]})}function rm(){return(0,Me.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Me.jsx)("path",{className:"ui-tfc__check",d:"M5 12.5 9.5 17 19 7",pathLength:1})})}var sm=`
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
`;var st=F(le(),1),Ta=F(U(),1),cm=300,lm=120,Fa={current:null,warmUntil:0};function _s({content:e,shortcut:t,children:a,side:i="top",align:o="center",offset:r=10,delay:n=500,disabled:s,open:c,onOpenChange:l,className:u}){let d=(0,st.useId)(),p=`${d}-tip`,m=`${d}-keys`,f=(0,st.useRef)(null),g=(0,st.useRef)(null),h=(0,st.useRef)(0),b=(0,st.useRef)(!1),[x,T]=(0,st.useState)(!1),[M,E]=(0,st.useState)(!1),[L,_]=(0,st.useState)(!1),k=e==null||typeof e=="boolean"||e==="",N=!s&&!k&&(c??x),A=(0,st.useRef)(()=>{});A.current=B=>{window.clearTimeout(h.current),c===void 0&&T(B),B!==N&&l?.(B)};let I=(0,st.useRef)({close:()=>A.current(!1)}),w=B=>{window.clearTimeout(h.current);let q=f.current;if(s||k||b.current||!q||q.getAttribute("aria-expanded")==="true")return;let V=Fa.current&&Fa.current!==I.current||Date.now()<Fa.warmUntil;B||V?(E(!!V),A.current(!0)):h.current=window.setTimeout(()=>{E(!1),A.current(!0)},Math.max(0,n))},v=(B=!1)=>{window.clearTimeout(h.current),B?h.current=window.setTimeout(()=>A.current(!1),lm):A.current(!1)};if((0,st.useEffect)(()=>{if(!N)return;let B=I.current;Fa.current&&Fa.current!==B&&Fa.current.close(),Fa.current=B;let q=f.current,V=(q?.getAttribute("aria-label")||q?.textContent||"").trim();return _(typeof e=="string"&&e.trim()===V),()=>{Fa.current===B&&(Fa.current=null,Fa.warmUntil=Date.now()+cm)}},[N]),(0,st.useEffect)(()=>()=>window.clearTimeout(h.current),[]),(0,st.useLayoutEffect)(()=>{let B=g.current;if(!N||!B)return;um(B);let q=()=>{let j=f.current;j&&pm(B,j,i,o,r)};q(),window.addEventListener("resize",q),window.addEventListener("scroll",q,!0);let V=typeof ResizeObserver>"u"?null:new ResizeObserver(q);return V?.observe(B),()=>{window.removeEventListener("resize",q),window.removeEventListener("scroll",q,!0),V?.disconnect(),dm(B)}},[N,i,o,r]),(0,st.useEffect)(()=>{if(!N)return;let B=q=>{q.key!=="Escape"||q.defaultPrevented||(q.preventDefault(),q.stopPropagation(),b.current=!0,A.current(!1))};return window.addEventListener("keydown",B,!0),()=>window.removeEventListener("keydown",B,!0)},[N]),!(0,st.isValidElement)(a))return(0,Ta.jsx)(Ta.Fragment,{children:a});let S=a.props,O=(B,q)=>S[B]?.(q),C=(B,q)=>V=>{O(B,V),V.defaultPrevented||q(V)},P=[S["aria-describedby"],N&&(L?t?m:null:p)].filter(Boolean).join(" ")||void 0,D=(0,st.cloneElement)(a,{ref:B=>{f.current=B;let q=S.ref;typeof q=="function"?q(B):q&&(q.current=B)},"aria-describedby":P,onPointerEnter:C("onPointerEnter",B=>{B.pointerType!=="touch"&&w(!1)}),onPointerLeave:C("onPointerLeave",B=>{b.current=!1,B.pointerType!=="touch"&&v(!0)}),onPointerDown:C("onPointerDown",()=>{b.current=!0,v()}),onClick:C("onClick",()=>{b.current=!0,v()}),onFocus:C("onFocus",B=>{let q=!0;try{q=B.currentTarget.matches(":focus-visible")}catch{}q&&w(!0)}),onBlur:C("onBlur",()=>{b.current=!1,v()})});return(0,Ta.jsxs)(Ta.Fragment,{children:[D,N&&(0,Ta.jsxs)("span",{ref:g,id:p,role:"tooltip",className:["ui-tipc",u].filter(Boolean).join(" "),popover:"manual","data-side":i,"data-instant":M||void 0,onPointerEnter:()=>window.clearTimeout(h.current),onPointerLeave:()=>v(!0),children:[(0,Ta.jsx)("style",{href:"ui-tooltip-clean",precedence:"default",children:mm}),(0,Ta.jsx)("span",{className:"ui-tipc__text",dir:"auto",children:e}),t&&(0,Ta.jsx)("kbd",{className:"ui-tipc__keys",id:m,children:t})]})]})}function um(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function dm(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function pm(e,t,a,i,o){let n=t.getBoundingClientRect(),s=document.documentElement.clientWidth||window.innerWidth,c=window.innerHeight,l=e.offsetWidth,u=e.offsetHeight,d={bottom:c-n.bottom-o-8,top:n.top-o-8,right:s-n.right-o-8,left:n.left-o-8},p={top:"bottom",bottom:"top",left:"right",right:"left"},m=a;d[m]<(m==="top"||m==="bottom"?u:l)&&d[p[m]]>d[m]&&(m=p[m]),(m==="left"||m==="right")&&d[m]<l&&(m=d.top>=u||d.top>=d.bottom?"top":"bottom");let f=getComputedStyle(t).direction==="rtl",g=(m==="top"||m==="bottom")&&f&&i!=="center"?i==="start"?"end":"start":i,h,b;m==="top"||m==="bottom"?(h=m==="bottom"?n.bottom+o:n.top-o-u,b=g==="start"?n.left:g==="end"?n.right-l:n.left+n.width/2-l/2,b=Math.min(Math.max(8,b),s-8-l)):(b=m==="right"?n.right+o:n.left-o-l,h=g==="start"?n.top:g==="end"?n.bottom-u:n.top+n.height/2-u/2,h=Math.min(Math.max(8,h),Math.max(8,c-8-u))),e.style.top=`${Math.round(h)}px`,e.style.left=`${Math.round(b)}px`,e.dataset.side=m}var mm=`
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
`;var Rt=F(le(),1),Dt=F(U(),1);function ws({items:e,expanded:t,defaultExpanded:a,onExpandedChange:i,selected:o,defaultSelected:r=null,onSelect:n,guides:s=!0,emptyText:c=y("aui.empty"),"aria-label":l,"aria-labelledby":u,className:d}){let p=(0,Rt.useId)(),m=(0,Rt.useRef)(null),f=(0,Rt.useRef)(new Map),{roots:g,byId:h}=(0,Rt.useMemo)(()=>fm(e),[e]),[b,x]=(0,Rt.useState)(()=>Array.isArray(a)?a:[]),T=t!==void 0?Array.isArray(t)?t:[]:b,M=(0,Rt.useMemo)(()=>new Set(T.map(String)),[T]),[E,L]=(0,Rt.useState)(r),_=o!==void 0?o:E,[k,N]=(0,Rt.useState)(null),A=(0,Rt.useRef)(new Set),I=(0,Rt.useMemo)(()=>{let j=[],H=$=>{for(let Y of $)j.push(Y),Y.kids&&M.has(Y.id)&&H(Y.kids)};return H(g),j},[g,M]),w=I.filter(j=>!j.node.disabled),v=(j,H)=>{if(M.has(j)===H)return;let $=H?[...T,j]:T.filter(Y=>String(Y)!==j);t===void 0&&x($),i?.($)},S=j=>{let H=j.filter(Y=>!M.has(Y));if(!H.length)return;let $=[...T,...H];t===void 0&&x($),i?.($)},O=j=>{j.node.disabled||(o===void 0&&L(j.id),n?.(j.id,j.node))},C=j=>{j&&f.current.get(j)?.focus()},P=(w.find(j=>j.id===k)??w.find(j=>j.id===_)??w[0])?.id;(0,Rt.useEffect)(()=>{let j=document.activeElement;if(!j||!m.current?.contains(j)||j.getAttribute("role")!=="treeitem")return;let H=j.dataset.id,$=new Set(I.map(Y=>Y.id));if(!(H&&$.has(H))){for(;H&&!$.has(H);)H=h.get(H)?.parent;H&&C(H)}},[I,h]);let D=(0,Rt.useRef)({text:"",at:0}),B=(j,H)=>{let $=Date.now(),Y=D.current;Y.text=$-Y.at>700?j:Y.text+j,Y.at=$;let R=Y.text.toLocaleLowerCase(),W=[...R].every(te=>te===R[0]),ee=W?R[0]:R,Q=W?H+1:H;for(let te=0;te<w.length;te++){let G=w[(Q+te+w.length)%w.length];if(String(G.node.label??"").trimStart().toLocaleLowerCase().startsWith(ee))return C(G.id)}},q=j=>{let H=j.target;if(H.getAttribute("role")!=="treeitem"||j.ctrlKey||j.metaKey||j.altKey)return;let $=h.get(H.dataset.id??"");if(!$)return;let Y=w.indexOf($),R=m.current?getComputedStyle(m.current).direction==="rtl":!1,W=R?"ArrowLeft":"ArrowRight",ee=R?"ArrowRight":"ArrowLeft",Q=$.kids!==null&&M.has($.id),te=!0;switch(j.key){case"ArrowDown":C(w[Y+1]?.id);break;case"ArrowUp":C(Y>0?w[Y-1].id:void 0);break;case"Home":C(w[0]?.id);break;case"End":C(w[w.length-1]?.id);break;case W:$.kids&&!$.node.disabled&&(Q?C($.kids.find(G=>!G.node.disabled)?.id):v($.id,!0));break;case ee:Q?v($.id,!1):C($.parent??void 0);break;case"Enter":O($),$.kids&&!$.node.disabled&&v($.id,!Q);break;case" ":O($);break;case"*":{let G=$.parent?h.get($.parent)?.kids??[]:g;S(G.filter(he=>he.kids&&!he.node.disabled).map(he=>he.id));break}default:j.key.length===1&&/\S/.test(j.key)?B(j.key,Y):te=!1}te&&j.preventDefault()},V=j=>j.map(H=>{let $=H.kids!==null,Y=$&&M.has(H.id);Y&&A.current.add(H.id);let R=!!H.node.disabled,W=`${p}-l${H.n}`,ee=`${p}-m${H.n}`,Q=Y&&H.node.openIcon!=null?H.node.openIcon:H.node.icon;return(0,Dt.jsxs)("li",{ref:te=>{te?f.current.set(H.id,te):f.current.delete(H.id)},role:"treeitem",className:"ui-tvc__item","data-id":H.id,"aria-level":H.depth+1,"aria-posinset":H.pos,"aria-setsize":H.size,"aria-expanded":$?Y:void 0,"aria-selected":H.id===_,"aria-disabled":R||void 0,"aria-labelledby":W,"aria-describedby":H.node.meta!=null?ee:void 0,tabIndex:H.id===P?0:-1,onFocus:te=>{te.target===te.currentTarget&&N(H.id)},children:[(0,Dt.jsxs)("div",{className:"ui-tvc__row",style:{"--ui-tvc-d":H.depth},onMouseDown:R?te=>te.preventDefault():void 0,onClick:()=>{R||(O(H),$&&v(H.id,!Y))},children:[(0,Dt.jsx)("span",{className:"ui-tvc__chev","aria-hidden":"true",onClick:$?te=>{te.stopPropagation(),R||v(H.id,!Y)}:void 0,children:$&&(0,Dt.jsx)(hm,{})}),Q!=null&&(0,Dt.jsx)("span",{className:"ui-tvc__icon","aria-hidden":"true",children:Q}),(0,Dt.jsx)("span",{className:"ui-tvc__label",id:W,dir:"auto",title:H.node.label,children:H.node.label}),H.node.meta!=null&&(0,Dt.jsx)("span",{className:"ui-tvc__meta",id:ee,dir:"auto",children:H.node.meta})]}),$&&(0,Dt.jsx)("div",{className:"ui-tvc__fold","data-open":Y||void 0,children:(0,Dt.jsx)("ul",{role:"group",className:"ui-tvc__group",style:{"--ui-tvc-d":H.depth+1},children:(Y||A.current.has(H.id))&&(H.kids.length?V(H.kids):(0,Dt.jsx)("li",{role:"none",className:"ui-tvc__empty",style:{"--ui-tvc-d":H.depth+1},children:c}))})})]},H.id)});return(0,Dt.jsxs)("ul",{ref:m,role:"tree","aria-label":l,"aria-labelledby":u,className:["ui-tvc",d].filter(Boolean).join(" "),"data-guides":s||void 0,onKeyDown:q,children:[(0,Dt.jsx)("style",{href:"ui-tree-view-clean",precedence:"default",children:gm}),V(g)]})}function fm(e){let t=new Map,a=0,i=(o,r,n)=>{let s=[];for(let c of Array.isArray(o)?o:[]){if(!c||c.id==null)continue;let l=String(c.id);if(t.has(l))continue;let u={node:c,id:l,n:a++,depth:r,parent:n,pos:0,size:0,kids:null};t.set(l,u),s.push(u)}return s.forEach((c,l)=>{c.pos=l+1,c.size=s.length,c.kids=Array.isArray(c.node.children)?i(c.node.children,r+1,c.id):null}),s};return{roots:i(e,0,null),byId:t}}var hm=()=>(0,Dt.jsx)("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:(0,Dt.jsx)("path",{d:"M9 6c0 0 6 4.42 6 6s-6 6-6 6",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})}),gm=`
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
`;var Ce=F(le(),1);var at=F(le(),1);var eo=F(le(),1);var Eo={duration:340,easing:"cubic-bezier(0.22, 1, 0.36, 1)"},ks=".ob-tabbar",bm=["--safe-top","--safe-bottom","--topo"],Ji=new WeakMap,li=e=>e.nodeType===1&&!e.hasAttribute("data-copia")&&(e.matches(ks)||!!e.querySelector(ks)),Cs=e=>[...e.querySelectorAll(".ob-tab")],Ns=e=>Cs(e).findIndex(t=>t.getAttribute("aria-current")==="page");function Es(e,t){let a=[...e.children].find(li);if(!a)return 0;let i=t.flatMap(s=>s.target===e?[...s.removedNodes]:[]).find(li),o=t.find(s=>s.attributeName==="aria-current"&&s.oldValue==="page"&&a.contains(s.target)),r=i?Ns(i):o?Cs(a).indexOf(o.target):-1,n=Ns(a);return r<0||n<0?0:Math.sign(n-r)*(getComputedStyle(e).direction==="rtl"?-1:1)}function Ts(e,t,a,i,o,r=null){let n=e.cloneNode(!1),s=getComputedStyle(e);n.removeAttribute("id"),n.setAttribute("aria-hidden","true"),n.setAttribute("data-copia",""),n.inert=!0;for(let l of t.filter(u=>u.type==="attributes"&&u.target===e).reverse())l.oldValue===null?n.removeAttribute(l.attributeName):n.setAttribute(l.attributeName,l.oldValue);for(let l of bm)s.getPropertyValue(l)&&n.style.setProperty(l,s.getPropertyValue(l));let c=a.map(i);if(n.append(...c),o){let l=i(o);l.style.visibility="hidden",n.append(l)}e.insertBefore(n,r);for(let l of c)l.rolar();return n}var As=e=>1-(e.anda.effect.getComputedTiming().progress??1);function Ss(e,t,a,i,o){t.anda=a[0],t.fim=()=>{o(),Ji.get(e)===t&&Ji.delete(e);for(let r of a)r.finish()},Ji.set(e,t),a[0].onfinish=t.fim,setTimeout(t.fim,i*3)}function Ls(e,t){let a=Ji.get(e);return a&&!a.fita===t?void a.fim():a}function Rs(e,t,a,i,o,r){let n=e.clientWidth,s=Ls(e,!0),c=s?s.de*As(s):0,l=c+t*n,u=[];for(let{el:f,casa:g}of s?.fita??[])f.isConnected&&g!==t?u.push({el:f,casa:g-t}):f.remove();let d=Ts(e,a,i,r,[...e.children].find(li));u.push({el:d,casa:-t});let p=f=>[{translate:l+f*n+"px 0"},{translate:f*n+"px 0"}];for(let f of u){for(let g of f.el.getAnimations())g.cancel();f.el.animate(p(f.casa),{...Eo,fill:"forwards"})}let m={de:l,fita:u};Ss(e,m,o.map(f=>f.animate(p(0),Eo)),Eo.duration,()=>{if(Ji.get(e)===m)for(let f of u)f.el.remove()})}var Co={duration:420,easing:Eo.easing},Ms=.3;function zs(e,t){let a=t.find(i=>i.target===e&&i.attributeName==="data-nivel");return a?Math.sign((Number(e.dataset.nivel)||0)-(Number(a.oldValue)||0)):0}function Ps(e,t,a,i,o,r){let n=Ls(e,!1),s=n?As(n):0,c=n?n.de*s:0,l=n?n.veu*s:0;n?.camada.remove(),!t&&n?.abre&&n.el.remove();let u=[...e.children].find(M=>li(M)&&!o.includes(M)),d=Ts(e,a,i,r,u,t?null:e.querySelector(':scope > [data-pilha="cima"]'));d.setAttribute("data-pilha",t?"baixo":"cima");let p=(M,E)=>{let L=document.createElement("div");return L.className="ob-app__"+M,L.setAttribute("aria-hidden","true"),L.setAttribute("data-copia",""),E.append(L),L},m=e.clientWidth*(getComputedStyle(e).direction==="rtl"?-1:1),f={...Co,fill:"forwards"},g=(M,E)=>[{translate:M*m+"px 0"},{translate:E*m+"px 0"}],h=t?0:1-Math.max(0,c),b=t?1:-Ms*h;d.animate(g(c,t?-Ms:1),f),p("escuro",d).animate([{opacity:l},{opacity:+t}],f);let x=p(t?"fundo":"escuro",e);x.animate(t?g(b,0):[{opacity:h},{opacity:0}],f);let T=o.map(M=>M.animate(g(b,0),Co));u&&T.push(u.animate([{zIndex:5},{zIndex:5}],Co)),Ss(e,{abre:t,de:b,veu:h,el:d,camada:x},T,Co.duration,()=>{d.remove(),x.remove()})}var fe=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,ui=(e,t,a)=>typeof e?.animate=="function"?e.animate(t,a):null,To=".ui-dmc__panel, .ui-popc, .ui-tipc, .ui-bcrc__menu, .ob-menu, .ob-prompt",Ao=".ob-sheet, .ob-scrim",Ai=".ob-etapa",Pn="cubic-bezier(0.4, 0, 0.7, 0.4)",Fs="cubic-bezier(0.22, 1, 0.36, 1)",vm=".ob-app, .ob-shell, .ob-shell__detail",xm=To+", "+Ao+", "+Ai+", .ob-tabbar, .ob-doca, .ob-aba-grande, .ui-dlgc, style, script",Is={top:"0 4px",bottom:"0 -4px",left:"4px 0",right:"-4px 0"},In=new WeakMap;function Si(e){let t=e.cloneNode(!0),a=[e,...e.querySelectorAll("*")],i=[t,...t.querySelectorAll("*")];a.forEach((o,r)=>{"value"in o&&o.localName!=="button"&&o.localName!=="li"&&(i[r].value=o.value),o.checked&&(i[r].checked=!0)}),t.rolar=()=>a.forEach((o,r)=>{In.get(o)&&(i[r].scrollTop=In.get(o))});for(let o of[t,...t.querySelectorAll("[id]")])o.removeAttribute("id");for(let o of t.querySelectorAll(".ob-traco :is(line, circle)"))o.style.stroke="currentColor";return t.setAttribute("aria-hidden","true"),t.setAttribute("data-copia",""),t.inert=!0,t}function So(e,t,a,i=Pn){let o=ui(e,t,{duration:a,easing:i,fill:"forwards"}),r=()=>e.remove();if(!o)return r();o.onfinish=r,setTimeout(r,a*3)}function ym(e,t){let a=Si(e);t.appendChild(a),a.hasAttribute("popover")&&"showPopover"in a&&a.showPopover(),a.rolar(),So(a,[{opacity:1,translate:"0 0",scale:1},{opacity:0,translate:Is[e.dataset.side]??Is.bottom,scale:.98}],e.matches(".ui-tipc")?110:160)}var Ri=new WeakMap;function _m(e,t){let a=Si(e),i=e.matches(".ob-scrim");t.appendChild(a),a.rolar();let o=Ri.get(e);So(a,i?[{opacity:e.style.opacity||1},{opacity:0}]:[{translate:e.style.translate||"0 0"},{translate:"0 105%"}],o?.ms??(i?240:260),o?.curva)}function zn(e,t){let a=Si(e),i=a.querySelector(".ob-step"),o=(e.matches(Ai)?e:t).classList.contains("ob-touch");t.appendChild(a),a.rolar(),i&&(i.style.setProperty("animation","none","important"),o?ui(i,[{translate:"0 0"},{translate:"0 calc(100% + 48px)"}],{duration:260,easing:Pn,fill:"forwards"}):ui(i,[{opacity:1,scale:1},{opacity:0,scale:.98}],{duration:150,easing:"ease-in",fill:"forwards"}));for(let r of a.children)!r.matches(".ob-etapa__rola")&&!a.matches(".ob-etapa__rola")&&(r.style.animation="none",ui(r,[{opacity:1},{opacity:0}],{duration:o?240:180,easing:Pn,fill:"forwards"}));So(a,[{visibility:"visible"},{visibility:"visible"}],o?260:180)}function wm(e,t,a){let i=Si(e);t.insertBefore(i,a&&a.parentNode===t?a:null);let o=i.offsetWidth,r=parseFloat(getComputedStyle(t).columnGap)||0;i.style.overflow="hidden",i.style.minWidth="0",So(i,[{width:o+"px",opacity:1,scale:1},{opacity:0,offset:.6},{width:"0px",paddingInline:"0px",marginInlineEnd:-r+"px",opacity:0,scale:.9}],220)}var Ds=e=>ui(e,e.matches(".ob-topo, .ob-appbar")?[{opacity:0},{opacity:1}]:[{opacity:0,translate:"0 12px"},{opacity:1,translate:"0 0"}],{duration:320,easing:Fs}),Bs=e=>e.nodeType===1&&!e.hasAttribute("data-copia")&&!e.matches(xm),Hs=-1/0;typeof addEventListener=="function"&&addEventListener("popstate",e=>{Hs=e.hasUAVisualTransition?performance.now():-1/0},!0);function km(e){let t=new Set;for(let a of new Set(e.filter(i=>i.type==="childList"&&i.target.isConnected&&i.target.matches?.(".ob-app:not([data-copia])")).map(i=>i.target))){let i=e.filter(l=>l.target===a),o=new Set(i.flatMap(l=>[...l.addedNodes])),r=i.flatMap(l=>[...l.removedNodes]).filter(l=>Bs(l)&&!l.isConnected&&!o.has(l)),n=[...o].filter(l=>Bs(l)&&l.parentNode===a);if(!r.length||!n.length||typeof a.animate!="function")continue;let s=Es(a,e),c=s?0:zs(a,i);if(s)Rs(a,s,e,r,n,Si);else if(c&&performance.now()-Hs>500){let l=i.flatMap(u=>[...u.removedNodes]).filter(u=>li(u)&&!u.isConnected&&!r.includes(u));Ps(a,c>0,e,[...r,...l],[...n,...[...o].filter(u=>li(u)&&u.parentNode===a&&!n.includes(u))],Si)}(s||c)&&t.add(a)}return t}function Nm(e){if(fe())return;let t=km(e),a=new Set(e.filter(o=>[...o.removedNodes].some(r=>r.nodeType===1&&!r.matches(To+", "+Ao)&&!r.hasAttribute("data-copia"))).map(o=>o.target)),i=e.some(o=>[...o.addedNodes].some(r=>r.nodeType===1&&r.matches(".ui-tipc[data-instant]")));for(let o of e){let r=o.target;if(r.isConnected){if(o.type==="attributes"){if(o.attributeName==="aria-selected"&&r.getAttribute("aria-selected")==="true"&&o.oldValue!=="true"&&r.matches(".ob-item"))for(let n of r.closest(".ob-shell")?.querySelector(".ob-shell__detail")?.children??[])n.getAnimations?.().length||Ds(n);continue}if(a.has(r)&&!t.has(r)&&r.matches?.(vm))for(let n of o.addedNodes)n.nodeType===1&&n.isConnected&&!n.hasAttribute("data-copia")&&!n.matches(To+", "+Ao+", .ob-tabbar, .ui-dlgc, style, script")&&Ds(n);for(let n of o.removedNodes)n.nodeType!==1||n.isConnected||n.hasAttribute("data-copia")||(n.matches(To)?i&&n.matches(".ui-tipc")||ym(n,r):n.matches(Ao)?_m(n,r):n.matches(Ai)?zn(n,r):n.querySelector(Ai)?zn(n.querySelector(Ai),r):n.matches(".ob-etapa__rola")&&r.matches(Ai)?zn(n,r):n.matches(".ui-tagc__chip")&&wm(n,r,o.nextSibling));for(let n of o.addedNodes)n.nodeType!==1||n.localName!=="svg"||!n.isConnected||!r.closest("button")||r.closest(".ob-item, .ob-nav, .ob-conta")||e.some(s=>s.target===r&&[...s.removedNodes].some(c=>c.localName==="svg"))&&ui(n,[{opacity:0,scale:.5},{opacity:1,scale:1}],{duration:260,easing:Fs})}}}typeof MutationObserver=="function"&&typeof document=="object"&&!globalThis.__obMovimento&&(globalThis.__obMovimento=new MutationObserver(Nm),globalThis.__obMovimento.observe(document,{childList:!0,subtree:!0,attributes:!0,attributeOldValue:!0,attributeFilter:["aria-selected","aria-current","data-rolou","data-nivel"]}),document.addEventListener("scroll",e=>{e.target!==document&&In.set(e.target,e.target.scrollTop)},{capture:!0,passive:!0}));function to(...e){let t=(0,eo.useRef)(null),a=(0,eo.useRef)(!0);return(0,eo.useLayoutEffect)(()=>{if(a.current){a.current=!1;return}fe()||ui(t.current,[{opacity:0,filter:"blur(5px)"},{opacity:1,filter:"blur(0)"}],{duration:280,easing:"ease-out"})},e),t}function Li(e,t=document.activeElement){if(typeof document.startViewTransition!="function"||document.visibilityState!=="visible"||fe())return e();let a=!1,i=()=>{a||(a=!0,e())};setTimeout(i,200);let o=document.documentElement,r=t&&t!==document.body&&t!==o?t.getBoundingClientRect():null;if(r?.width){let c=r.left+r.width/2,l=r.top+r.height/2;o.style.setProperty("--theme-x",c+"px"),o.style.setProperty("--theme-y",l+"px"),o.style.setProperty("--theme-r",Math.hypot(Math.max(c,innerWidth-c),Math.max(l,innerHeight-l))+"px"),o.dataset.themeCircling=""}else delete o.dataset.themeCircling;let n=document.startViewTransition(()=>(i(),new Promise(c=>setTimeout(c,30)))),s=Li.vez=n;n.finished.catch(()=>{}).finally(()=>{Li.vez===s&&delete o.dataset.themeCircling});for(let c of[n.ready,n.finished,n.updateCallbackDone])c.catch(()=>{})}var Be=F(U(),1),Mm=["sm","md","lg"],Lo=e=>e!=null&&typeof e!="boolean"&&e!=="",Os=340,qs=240,Cm=360,$s="cubic-bezier(0.3, 0.8, 0.3, 1)",Ws=24,ao=8,Em=300,Tm=()=>(0,Be.jsx)("span",{className:"ui-selc__chevron","aria-hidden":"true",children:(0,Be.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:(0,Be.jsx)("path",{d:"m7 9.500 5 5 5-5"})})});function Vs({options:e,value:t,defaultValue:a=null,onChange:i,placeholder:o,label:r,hint:n,error:s,optional:c=!1,size:l="md",disabled:u=!1,name:d,required:p,id:m,className:f,"aria-label":g,ref:h}){re();let b=Array.isArray(e)?e:[],x=(0,at.useId)(),T=m??x+"-trigger",M=x+"-list",E=x+"-label",L=x+"-message",_=se=>x+"-option-"+se,k=o??y("aui.choose"),[N,A]=(0,at.useState)(a),I=t!==void 0?t:N,w=b.findIndex(se=>se.value===I),v=b[w]??null,[S,O]=(0,at.useState)(!1),[C,P]=(0,at.useState)(!1),[D,B]=(0,at.useState)(-1),[q,V]=(0,at.useState)(null),[j,H]=(0,at.useState)(null),[$,Y]=(0,at.useState)(null),R=(0,at.useRef)(null),W=(0,at.useRef)(null),ee=(0,at.useRef)(null),Q=(0,at.useRef)({texto:"",em:0}),te=(0,at.useRef)(0),G=(0,at.useRef)(null),he=!!s,Xe=Lo(s)?s:Lo(n)?n:null,nt=se=>se>=0&&se<b.length&&!b[se].disabled,ie=(se,be)=>{for(let ke=se+be;ke>=0&&ke<b.length;ke+=be)if(nt(ke))return ke;return se},ne=()=>ie(-1,1),pe=()=>{let se=ie(b.length,-1);return se===b.length?-1:se},Ze=()=>{u||!b.length||(clearTimeout(te.current),C&&(G.current?.cancel(),V(null)),P(!1),B(nt(w)?w:ne()),O(!0))},Ct=()=>{G.current&&(G.current.onfinish=null),clearTimeout(te.current),O(!1),P(!1),V(null),Y(null),H(null)},ze=(se=!0)=>{clearTimeout(te.current),se&&R.current?.focus({preventScroll:!0});let be=W.current;if(!be||fe())return Ct();P(!0);let ke=be.offsetHeight;G.current?.cancel(),G.current=be.animate([{height:ke+"px"},{height:R.current.offsetHeight+"px"}],{duration:qs,easing:$s,fill:"forwards"}),G.current.onfinish=Ct,te.current=setTimeout(Ct,qs*2.5)},Qe=se=>{if(!nt(se)||C)return;let be=b[se],ke=be.value!==I;if(t===void 0&&A(be.value),ke&&i?.(be.value,be),!!S){if(B(se),R.current?.focus({preventScroll:!0}),clearTimeout(te.current),!ke||fe())return ze();te.current=setTimeout(ze,Cm)}};(0,at.useEffect)(()=>()=>clearTimeout(te.current),[]);let It=(se=!1)=>{let be=R.current,ke=W.current;if(!be||!ke)return;let K=be.currentCSSZoom??1,ae=be.closest("[data-janela]")?.getBoundingClientRect(),de=ki=>({top:ki.top/K,bottom:ki.bottom/K,left:ki.left/K,right:ki.right/K}),ve={...de(be.getBoundingClientRect()),width:be.offsetWidth,height:be.offsetHeight},Fe=de({top:Math.max(0,ae?.top??0),bottom:Math.min(window.innerHeight,ae?.bottom??1/0),left:Math.max(0,ae?.left??0),right:Math.min(window.innerWidth,ae?.right??1/0)}),wt=ve.height+ee.current.scrollHeight,za=Fe.bottom-ve.top-ao,ri=ve.bottom-Fe.top-ao,_i=za<Math.min(wt,ve.height+160)&&ri>za,wi=Math.max(ve.width,180),Lr=Math.min(wt,ve.height+Em,Math.max(ve.height+120,_i?ri:za));V(ki=>({sobe:_i,width:wi,height:Lr,rosto:ve.height,rolavel:wt>Lr+1&&(se||fe()||!!ki?.rolavel),left:Math.max(Fe.left+ao,ve.left+wi<=Fe.right-ao?ve.left:Math.min(ve.right,Fe.right-ao)-wi),..._i?{bottom:window.innerHeight/K-ve.bottom}:{top:ve.top}}))};(0,at.useLayoutEffect)(()=>{if(!S||C)return;let se=W.current;se&&"showPopover"in se&&!se.matches(":popover-open")&&se.showPopover(),It();let be=ke=>{ke?.target instanceof Node&&se?.contains(ke.target)||It()};return window.addEventListener("resize",be),window.addEventListener("scroll",be,!0),()=>{window.removeEventListener("resize",be),window.removeEventListener("scroll",be,!0)}},[S,C]);let Ut=!!q;(0,at.useLayoutEffect)(()=>{if(!S||!Ut||fe())return;G.current=W.current.animate([{height:q.rosto+"px"},{height:q.height+"px"}],{duration:Os,easing:$s});let se=setTimeout(()=>It(!0),Os);return()=>clearTimeout(se)},[S,Ut]),(0,at.useEffect)(()=>{if(!S)return;let se=be=>{!R.current?.contains(be.target)&&!W.current?.contains(be.target)&&ze(!1)};return document.addEventListener("pointerdown",se,!0),()=>document.removeEventListener("pointerdown",se,!0)},[S]),(0,at.useLayoutEffect)(()=>{if(!S)return;let se=de=>ee.current?.querySelector(`[data-index="${de}"]`),be=se(w),ke=se(D);be&&H(be.offsetTop+(be.offsetHeight-Ws)/2),Y(ke?{top:ke.offsetTop,height:ke.offsetHeight}:null);let K=ee.current,ae=q?q.height-q.rosto:0;ke&&ae&&(ke.offsetTop<K.scrollTop?K.scrollTop=ke.offsetTop-2:ke.offsetTop+ke.offsetHeight>K.scrollTop+ae&&(K.scrollTop=ke.offsetTop+ke.offsetHeight-ae+10))},[S,Ut,D,w]);let Kt=se=>{let be=Date.now(),ke=Q.current;ke.texto=be-ke.em>700?se:ke.texto+se,ke.em=be;let K=ke.texto.toLowerCase(),ae=S?D:w,de=b.length;for(let ve=0;ve<de;ve++){let Fe=(ve+ae+(K.length===1?1:0)+de)%de;if(nt(Fe)&&String(b[Fe].label).toLowerCase().startsWith(K))return S?B(Fe):Qe(Fe)}},ni=se=>{if(u)return;let be=se.key.length===1&&!se.metaKey&&!se.ctrlKey&&!se.altKey;if(!S||C){["ArrowDown","ArrowUp","Enter"," "].includes(se.key)?(se.preventDefault(),Ze()):be&&Kt(se.key);return}let ke={ArrowDown:()=>B(K=>ie(K,1)),ArrowUp:()=>B(K=>ie(K,-1)),Home:()=>B(ne()),PageUp:()=>B(ne()),End:()=>B(pe()),PageDown:()=>B(pe()),Enter:()=>Qe(D),Escape:()=>{se.stopPropagation(),ze()}}[se.key];ke?(se.preventDefault(),ke()):se.key===" "?(se.preventDefault(),Date.now()-Q.current.em<700?Kt(" "):Qe(D)):se.key==="Tab"?ze(!1):be&&Kt(se.key)},Ra=(0,Be.jsxs)(Be.Fragment,{children:[v?.icon&&(0,Be.jsx)("span",{className:"ui-selc__icon","aria-hidden":"true",children:v.icon}),(0,Be.jsx)("span",{className:"ui-selc__value","data-empty":v?void 0:"",title:typeof v?.label=="string"?v.label:void 0,children:v?v.label:k}),(0,Be.jsx)(Tm,{})]});return(0,Be.jsxs)("div",{className:["ui-selc",f].filter(Boolean).join(" "),"data-size":Mm.includes(l)?l:"md","data-open":S&&!C||void 0,"data-invalid":he||void 0,"data-disabled":u||void 0,children:[r!=null&&(0,Be.jsxs)("div",{className:"ui-selc__head",children:[(0,Be.jsx)("label",{className:"ui-selc__label",id:E,htmlFor:T,children:r}),c&&(0,Be.jsx)("span",{className:"ui-selc__optional",children:y("aui.optional")})]}),(0,Be.jsx)("button",{ref:se=>{R.current=se,typeof h=="function"?h(se):h&&(h.current=se)},id:T,type:"button",className:"ui-selc__trigger",role:"combobox","aria-haspopup":"listbox","aria-expanded":S&&!C,"aria-controls":M,"aria-activedescendant":S&&D>=0?_(D):void 0,"aria-label":g,"aria-labelledby":g?void 0:r!=null?E+" "+T:void 0,"aria-describedby":Xe?L:void 0,"aria-invalid":he||void 0,"aria-required":p||void 0,disabled:u,onClick:()=>S&&!C?ze():Ze(),onKeyDown:ni,children:Ra}),d&&(0,Be.jsx)("input",{type:"hidden",name:d,value:I??""}),S&&(0,Be.jsxs)("div",{ref:W,className:"ui-selc__list",popover:"manual","data-up":q?.sobe||void 0,"data-saindo":C||void 0,"data-rolavel":q?.rolavel&&!C||void 0,style:q?{top:q.top,bottom:q.bottom,left:q.left,width:q.width,height:q.height}:{visibility:"hidden"},onPointerDown:se=>se.preventDefault(),children:[(0,Be.jsx)("div",{className:"ui-selc__rosto","aria-hidden":"true",style:{height:q?.rosto},onClick:()=>ze(),children:Ra}),(0,Be.jsx)("div",{ref:ee,className:"ui-selc__rola",id:M,role:"listbox","aria-labelledby":r!=null?E:void 0,"aria-label":r==null?g??k:void 0,children:(0,Be.jsxs)("span",{className:"ui-selc__corpo",role:"presentation",children:[(0,Be.jsx)("span",{className:"ui-selc__trilho","aria-hidden":"true"}),(0,Be.jsx)("span",{className:"ui-selc__marca","aria-hidden":"true","data-fora":j===null||w<0||void 0,style:{height:Ws,transform:`translateY(${j??0}px)`}}),$&&(0,Be.jsx)("span",{className:"ui-selc__glow","aria-hidden":"true",style:{transform:`translateY(${$.top}px)`,height:$.height}}),b.map((se,be)=>(0,Be.jsxs)("span",{id:_(be),className:"ui-selc__option",role:"option","data-index":be,"aria-selected":be===w,"aria-disabled":se.disabled||void 0,onPointerMove:()=>nt(be)&&!C&&be!==D&&B(be),onClick:()=>Qe(be),children:[se.icon&&(0,Be.jsx)("span",{className:"ui-selc__icon","aria-hidden":"true",children:se.icon}),(0,Be.jsxs)("span",{className:"ui-selc__text",children:[(0,Be.jsx)("span",{className:"ui-selc__option-label",children:se.label}),se.description&&(0,Be.jsx)("span",{className:"ui-selc__option-hint",children:se.description})]})]},se.value))]})})]}),Xe&&(0,Be.jsx)("p",{className:"ui-selc__message",id:L,"aria-live":Lo(s)?"polite":void 0,children:Xe},Lo(s)?"error":"hint")]})}var Wt=F(le(),1);var Zt=F(U(),1),Va=10,Wa=12,js=13,Am=620,zi=(e,t,a)=>e+(t-e)*a,Aa=(e,t,a)=>Math.min(a,Math.max(t,e)),Sm=e=>1-(1-e)**4;function Lm(e,t,a){let i=e.length,o=[];for(let r=0;r<i;r++){let n=r?Wa+Va:0,s=0,c=0;for(;r+s<i&&(!s||c+e[r+s]+s*Va<=t-n-(r+s+1<i?Wa+Va:0));)c+=e[r+s++];let l=r+s>=i,u=(t-n-(l?0:Wa+Va)-c-(s-1)*Va)/s,d=n,p=e.map((m,f)=>{if(f<r)return{x:0,w:Wa,h:Wa,s:f===r-1?1:0};if(f>=r+s)return{x:t-Wa,w:Wa,h:Wa,s:f===r+s?1:0};let g={x:d,w:m+u,h:a,s:1};return d+=g.w+Va,g});if(o.push(Object.assign(p,{n:s})),l)break}return o}function Rm({options:e,current:t,onPick:a,size:i,kind:o,disabled:r,className:n,aoCaber:s,...c}){let l=(0,Wt.useRef)(null),u=(0,Wt.useRef)(null);u.current??(u.current={p:0,alvo:0,L:[],nat:[],W:0,H:0,anim:0,roda:0,dedo:null,arrastou:!1});let d=e.findIndex(_=>_.value===t),p=(0,Wt.useRef)(null);p.current={options:e,ativo:d,onPick:a,aoCaber:s};let m=()=>[...l.current.querySelectorAll(":scope > .ob-fil__opt")],f=()=>u.current.L.length-1,g=()=>{let{L:_,nat:k,W:N,H:A,p:I}=u.current,w=N-2*(Wa+Va);if(!_.length)return;let v=Aa(I,0,f()),S=Math.floor(v),O=Math.min(f(),S+1),C=v-S,P=I<0?-I*26:I>f()?(f()-I)*26:0;m().forEach((D,B)=>{let q=_[S][B],V=_[O][B];if(!q||!V)return;let j=zi(q.w,V.w,C),H=zi(q.h,V.h,C),$=zi(q.s,V.s,C),Y=Aa(j/k[B],0,1),R=D.firstElementChild,W=Aa(j/Math.min(k[B],w),0,1);D.style.width=`${j}px`,D.style.height=`${H}px`,D.style.transform=`translate(${zi(q.x,V.x,C)+P}px, ${(A-H)/2}px) scale(${$})`,D.style.opacity=$<.02?"0":"1",D.style.pointerEvents=$<.5?"none":"",D.toggleAttribute("data-bolinha",W<.5),R.style.transform=`translate(-50%, -50%) scale(${Y})`,R.style.opacity=Aa((W-.5)/.4,0,1)})},h=(_,k)=>{let N=u.current,A=N.p,I=performance.now();if(N.alvo=Aa(_,0,f()),cancelAnimationFrame(N.anim),k||fe()||A===N.alvo){N.p=N.alvo,g();return}let w=v=>{let S=Aa((v-I)/Am,0,1);N.p=zi(A,N.alvo,Sm(S)),g(),S<1&&(N.anim=requestAnimationFrame(w))};N.anim=requestAnimationFrame(w)},b=(_,k)=>{let N=u.current,A=Math.round(N.alvo),I=N.L[A]?.n??1;if(_<0)return h(A,k);let w=Aa(_-1,0,f()),v=_<w+(N.L[w]?.n??1);h(_>A&&_<A+I-1?A:v?w:_,k)};(0,Wt.useLayoutEffect)(()=>{let _=l.current,k=u.current,N=()=>{let w=_.clientWidth,v=_.clientHeight,S=m().map(P=>P.firstElementChild.offsetWidth+2*js);if(!w||!S.length)return;let O=parseFloat(getComputedStyle(_).getPropertyValue("--ob-fil-px"))||14;if(S.reduce((P,D)=>P+D-2*js+2*O,0)+(S.length-1)*Va<=w)return p.current.aoCaber();if(w===k.W&&v===k.H&&S.join()===k.nat.join())return;let C=!k.L.length;Object.assign(k,{W:w,H:v,nat:S,L:Lm(S,w,v)}),k.alvo=Aa(Math.round(k.alvo),0,f()),C?b(p.current.ativo,!0):h(k.alvo,!0)};N();let A=0,I=new ResizeObserver(()=>{cancelAnimationFrame(A),A=requestAnimationFrame(N)});return I.observe(_),m().forEach(w=>I.observe(w.firstElementChild)),()=>{I.disconnect(),cancelAnimationFrame(A),cancelAnimationFrame(k.anim),clearTimeout(k.roda)}},[e.map(_=>_.value).join(`
`)]);let x=(0,Wt.useRef)(t);(0,Wt.useLayoutEffect)(()=>{x.current!==t&&(x.current=t,b(d),l.current.contains(document.activeElement)&&m()[d]?.focus({preventScroll:!0}))},[t]),(0,Wt.useEffect)(()=>{let _=l.current,k=u.current,N=()=>{let S=Aa(Math.floor(k.p),0,f());return(k.L[S]?.[S]?.w??90)+Va},A=S=>{k.arrastou=!1,!(S.button||r)&&(k.dedo={id:S.pointerId,x:S.clientX,u:S.clientX,t:S.timeStamp,v:0,anda:!1})},I=S=>{let O=k.dedo;if(!O||O.id!==S.pointerId)return;if(!O.anda){if(Math.abs(S.clientX-O.x)<6)return;O.anda=k.arrastou=!0,O.u=S.clientX,cancelAnimationFrame(k.anim);try{_.setPointerCapture(O.id)}catch{}}let C=S.clientX-O.u,P=k.p<0||k.p>f();O.v=zi(O.v,C/Math.max(1,S.timeStamp-O.t),.5),O.u=S.clientX,O.t=S.timeStamp,k.p=Aa(k.p-C/N()/(P?3:1),-.7,f()+.7),g()},w=S=>{let O=k.dedo;!O||O.id!==S.pointerId||(k.dedo=null,O.anda&&h(Math.round(k.p-(S.timeStamp-O.t>80?0:O.v*2.2))))},v=S=>{let O=Math.abs(S.deltaX)>Math.abs(S.deltaY)?S.deltaX:S.shiftKey?S.deltaY:0;!O||r||(S.preventDefault(),cancelAnimationFrame(k.anim),k.p=Aa(k.p+O/N(),-.3,f()+.3),g(),clearTimeout(k.roda),k.roda=setTimeout(()=>h(Math.round(k.p)),130))};return _.addEventListener("pointerdown",A),_.addEventListener("pointermove",I),_.addEventListener("pointerup",w),_.addEventListener("pointercancel",w),_.addEventListener("wheel",v,{passive:!1}),()=>{_.removeEventListener("pointerdown",A),_.removeEventListener("pointermove",I),_.removeEventListener("pointerup",w),_.removeEventListener("pointercancel",w),_.removeEventListener("wheel",v)}},[r]);let T=(_,k)=>{if(!u.current.arrastou){if(_.detail&&_.currentTarget.hasAttribute("data-bolinha")){let N=Math.round(u.current.alvo),A=u.current.L[N].n;return h(k<N?N-A:N+Math.max(1,A-1))}a(e[k])}},M=_=>{let k=e.filter(v=>!v.disabled),N=k.findIndex(v=>v.value===t),A=k.length;if(!A||r)return;let I={ArrowRight:1,ArrowLeft:-1,...o==="tabs"?{}:{ArrowDown:1,ArrowUp:-1}}[_.key],w=I?k[(N+I+A)%A]:_.key==="Home"?k[0]:_.key==="End"?k[A-1]:null;w&&(_.preventDefault(),w.value===t?b(d):a(w),m()[e.indexOf(w)]?.focus({preventScroll:!0}))},E=o==="tabs",L=d>=0?d:e.findIndex(_=>!_.disabled);return(0,Zt.jsx)("div",{ref:l,className:["ob-fil",n].filter(Boolean).join(" "),"data-size":i,"data-disabled":r||void 0,role:E?"tablist":"radiogroup","aria-disabled":r||void 0,onKeyDown:M,...c,children:e.map((_,k)=>(0,Zt.jsx)("button",{type:"button",className:"ob-fil__opt",role:E?"tab":"radio","aria-checked":E?void 0:k===d,"aria-selected":E?k===d:void 0,"aria-controls":E?_.controls:void 0,"aria-label":_.ariaLabel,"data-active":k===d||void 0,disabled:_.disabled||r,tabIndex:k===L?0:-1,onClick:N=>T(N,k),onFocus:N=>N.currentTarget.matches(":focus-visible")&&b(k),children:(0,Zt.jsxs)("span",{className:"ob-fil__txt",children:[_.icon,(_.label??!_.icon)!==!1&&(0,Zt.jsx)("span",{className:"ob-fil__nome",children:_.label??String(_.value)}),_.count!=null&&_.count!==""&&(0,Zt.jsx)("small",{children:_.count}),_.badge]})},String(_.value)))})}function Pi(e){let{options:t,value:a,defaultValue:i,onChange:o,variant:r,fullWidth:n,size:s="md",kind:c="radio",disabled:l=!1,className:u}=e,d=!n&&r!=="tray"&&r!=="underline",p=(Array.isArray(t)?t:[]).filter((M,E,L)=>M&&M.value!=null&&L.findIndex(_=>_&&_.value===M.value)===E),[m,f]=(0,Wt.useState)(()=>i??p.find(M=>!M.disabled)?.value),[g,h]=(0,Wt.useState)(!1),b=(0,Wt.useRef)(null),x=a!==void 0?a:m,T=M=>{M!==x&&(a===void 0&&f(M),o?.(M))};return(0,Wt.useLayoutEffect)(()=>{if(!d||g)return;let M=b.current?.previousElementSibling?.querySelector?.(".ui-segc__scroller");if(!M)return;let E=()=>{M.clientWidth&&M.scrollWidth>M.clientWidth+1&&h(!0)};E();let L=new ResizeObserver(E);return L.observe(M),L.observe(M.firstElementChild),()=>L.disconnect()}),d?g?(0,Zt.jsx)(Rm,{options:p,current:x,onPick:M=>!M.disabled&&T(M.value),size:s,kind:c,disabled:l,className:u,"aria-label":e["aria-label"],"aria-labelledby":e["aria-labelledby"],aoCaber:()=>h(!1)}):(0,Zt.jsxs)(Zt.Fragment,{children:[(0,Zt.jsx)(Sn,{...e,value:x,onChange:T}),(0,Zt.jsx)("i",{ref:b,hidden:!0})]}):(0,Zt.jsx)(Sn,{...e})}var pi=F(le(),1),di=F(U(),1);function Ks(e){let{items:t,size:a="md",variant:i="buttons",disabled:o=!1,"aria-label":r,"aria-labelledby":n,className:s}=e,c=e.type==="single",l=(0,pi.useMemo)(()=>{let _=new Set;return(Array.isArray(t)?t:[]).filter(k=>!k||k.value==null||_.has(String(k.value))?!1:(_.add(String(k.value)),!0))},[t]),u=a==="sm"||a==="lg"?a:"md",d=i==="tray"?"tray":"buttons",[p,m]=(0,pi.useState)(()=>Us(e.defaultValue)),f=e.value!==void 0,g=f?Us(e.value):p,h=(0,pi.useRef)(null),[b,x]=(0,pi.useState)(null),T=_=>{let k=l.find(I=>I.value===_);if(!k||k.disabled||o)return;let N=g.includes(_),A=c?N?[]:[_]:l.map(I=>I.value).filter(I=>I===_?!N:g.includes(I));f||m(A),e.type==="single"?e.onChange?.(A[0]??null):e.onChange?.(A)},M=l.filter(_=>!_.disabled&&!o),E=M.find(_=>_.value===b)?.value??M.find(_=>g.includes(_.value))?.value??M[0]?.value,L=_=>{if(!M.length||_.altKey||_.ctrlKey||_.metaKey)return;let k=Array.from(h.current?.querySelectorAll(":scope > .ui-tglc__item:not(:disabled)")??[]),N=k.indexOf(document.activeElement);if(N<0)return;let A=h.current?getComputedStyle(h.current).direction==="rtl":!1,I=A?"ArrowLeft":"ArrowRight",w=A?"ArrowRight":"ArrowLeft",v=-1;_.key===I||_.key==="ArrowDown"?v=(N+1)%k.length:_.key===w||_.key==="ArrowUp"?v=(N-1+k.length)%k.length:_.key==="Home"?v=0:_.key==="End"&&(v=k.length-1),!(v<0)&&(_.preventDefault(),k[v].focus())};return(0,di.jsxs)("div",{ref:h,role:"group","aria-label":r,"aria-labelledby":n,"aria-disabled":o||void 0,className:["ui-tglc",s].filter(Boolean).join(" "),"data-size":u,"data-variant":d,"data-disabled":o||void 0,onKeyDown:L,children:[(0,di.jsx)("style",{href:"ui-toggle-group-clean",precedence:"default",children:zm}),l.map(_=>{let k=g.includes(_.value),N=_.label??(_.icon?null:String(_.value)),A=N==null;return(0,di.jsxs)("button",{type:"button",className:"ui-tglc__item","aria-pressed":k,"aria-label":_.ariaLabel,title:A?_.ariaLabel:void 0,"data-icon-only":A||void 0,disabled:_.disabled||o,tabIndex:_.value===E?0:-1,onFocus:()=>x(_.value),onClick:()=>T(_.value),children:[_.icon!=null&&(0,di.jsx)("span",{className:"ui-tglc__icon","aria-hidden":"true",children:_.icon}),N!=null&&(0,di.jsx)("span",{className:"ui-tglc__label",dir:"auto",children:N})]},String(_.value))})]})}function Us(e){return Array.isArray(e)?e.filter(t=>t!=null):e==null?[]:[e]}var zm=`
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
`;var io="http://www.w3.org/2000/svg",Bn=(e,t,a,i)=>o=>{if(o<=0)return 0;if(o>=1)return 1;let r=0,n=1,s=o;for(let c=0;c<22;c++)s=(r+n)/2,3*(1-s)**2*s*e+3*(1-s)*s*s*a+s**3<o?r=s:n=s;return 3*(1-s)**2*s*t+3*(1-s)*s*s*i+s**3},Pm=[Bn(.4,.1,.2,1),.7],Im=[Bn(.5,0,.2,1),.7],Dm=[Bn(.4,0,.5,1),.55],Gs=[Pm,Im,Dm],Ro={repouso:{comp:.18,giro:.1},espera:{comp:.27,giro:1/.6}},Bm=.5,Dn={menor:90,maior:170,passo:1.1},Fm=.15,Hm=.45,Om=0,Ys=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,qm=e=>(1-(1-Math.min(1,e))**3)/3;function aa(e,t,{direto:a=!1,prende:i=!1,chapado:o=!1,comeco:r=0,ritmo:n=[1,1,1]}={}){let s=[],c=e.map(v=>{let S=document.createElementNS(io,"svg"),O=document.createElementNS(io,t().raio?"circle":"line");if(S.setAttribute("class","ob-traco"),S.setAttribute("aria-hidden","true"),S.setAttribute("focusable","false"),!o){let C=document.createElementNS(io,"linearGradient"),P="ob-luz-"+ ++Om,D=!!t().raio;C.id=P,C.setAttribute("gradientUnits","userSpaceOnUse"),D||C.setAttribute("spreadMethod","repeat");for(let q=0;q<=12;q++){let V=q/12,j=D?(2*V-1)**2:Math.cos(Math.PI*V)**2,H=document.createElementNS(io,"stop");H.setAttribute("offset",V.toFixed(4)),H.setAttribute("stop-color","currentColor"),H.falta=(1-Bm)*(1-j),C.append(H)}let B=document.createElementNS(io,"defs");B.append(C),S.append(B),O.style.stroke=`url(#${P})`,s.push(C)}return S.append(O),v.append(S),O}),l=0,u=0,d=0,p=null,m="",f=0,g=0,h=0,b=0,x=0,T=0,M=-1,E=0,L=()=>!o&&(!!Ro[m]&&!Ys()||E>0),_=()=>!o&&(E>0||T!==(L()?1:0)),k=()=>{let v=t();T!==M&&(M=T,s.forEach(S=>[...S.children].forEach(O=>O.setAttribute("stop-opacity",(1-T*O.falta).toFixed(3))))),c.forEach((S,O)=>{let C=Math.max(0,Math.min(1,u*c.length-O));if(S.style.visibility=C<.004?"hidden":"visible",S.setAttribute("stroke-width",v.grosso),v.raio){let P=v.centro,D=2*Math.PI*v.raio;if(S.setAttribute("cx",P),S.setAttribute("cy",P),S.setAttribute("r",v.raio),S.setAttribute("transform",`rotate(${(l%1*360-90+r).toFixed(2)} ${P} ${P})`),s[O]){let B=v.raio*Math.SQRT1_2;s[O].setAttribute("x1",P-B),s[O].setAttribute("y1",P+B),s[O].setAttribute("x2",P+B),s[O].setAttribute("y2",P-B),s[O].setAttribute("gradientTransform",`rotate(${(90-l%1*360).toFixed(2)} ${P} ${P})`)}C>.9995?S.removeAttribute("stroke-dasharray"):S.setAttribute("stroke-dasharray",(C*D).toFixed(2)+" "+D.toFixed(2))}else{if(s[O]){let B=v.comprimento+4,q=Math.max(Dn.menor,Math.min(Dn.maior,B*c.length/2));s[O].setAttribute("x1",0),s[O].setAttribute("x2",q),s[O].setAttribute("y1",0),s[O].setAttribute("y2",0),s[O].setAttribute("gradientTransform",`translate(${(x*q-O*B).toFixed(2)} 0)`)}let P=v.borda,D=v.fim??P;S.setAttribute("y1",v.alto/2),S.setAttribute("y2",v.alto/2),S.setAttribute("x1",P),S.setAttribute("x2",(P+Math.max(.01,(v.comprimento-D-P)*C+(v.fim?(D-P)*(1-C):0))).toFixed(2))}})},N=v=>{let{de:S,para:O,curva:C,dura:P}=p,D=v/P,B=C(D);if(u=S.comp+(O.comp-S.comp)*B,O.giro){let q=S.comp?Math.min(1,v/.3):1;d=S.giro+(O.giro-S.giro)*q}else{let q=S.giro*P;l=S.ini+q*qm(D)+(O.ini-S.ini-q/3)*B,d=D>=1?0:S.giro*(1-Math.min(1,D))**2}},A=()=>{f||(h=0,f=requestAnimationFrame(w))},I=()=>{if(clearTimeout(g),p){let v=p.para;u=v.comp,l=v.giro?0:v.ini,d=0}l%=1,p=null,k(),_()&&A()},w=v=>{f=0,b++;let S=h?Math.min(.1,(v-h)/1e3):0;if(h=v,p&&(p.s+=S,N(p.s),p.s>=Math.max(p.dura,.3))){let O=p.para;if(!O.giro)return I();p=null,d=O.giro}d&&(!p||p.para.giro)&&(l+=d*S),_()&&(E=Math.max(0,E-S),x=(x+Dn.passo*S)%1,T=L()?Math.min(1,T+S/Fm):Math.max(0,T-S/Hm)),k(),(p||d||_())&&(f=requestAnimationFrame(w))};return{desenha:k,vai(v){if(v===m)return;m=v;let S=v==="cheio"?1:v==="nada"?0:Ro[v]?.comp??Math.max(0,Math.min(1,v)),O=S<u?2:Ro[v]?0:1,C=Gs[O][0],P=Gs[O][1]*n[O],D=l+d*P/3,B={comp:S,giro:Ro[v]?.giro??0,ini:v==="nada"||i?D:Math.ceil(D-1e-6)};if(p={de:{ini:l,comp:u,giro:d},para:B,curva:C,dura:P,s:0},Ys()||document.hidden)return E=0,T=L()?1:0,I();if(E=a?.35:P,a)return I();A();let q=b;clearTimeout(g),g=setTimeout(()=>{b===q&&(E=0,T=L()?1:0,I())},600)},fim(){cancelAnimationFrame(f),clearTimeout(g),c.forEach(v=>v.parentNode.remove())}}}var xa=F(le(),1);var ja=F(le(),1);var Fn=700;function Za(e,t,a,i){let o=(0,ja.useRef)(null);(0,ja.useLayoutEffect)(()=>{let r=e.current,n=o.current=aa([r],()=>a(r),{prende:!0,...i}),s=new ResizeObserver(()=>n.desenha());return s.observe(r),()=>{s.disconnect(),n.fim(),o.current=null}},[]),(0,ja.useLayoutEffect)(()=>{o.current?.vai(t)},[t])}function Ii(e){let[t,a]=(0,ja.useState)(e),i=(0,ja.useRef)(e);return(0,ja.useLayoutEffect)(()=>{let o=i.current;if(Object.is(o,e))return;let r=()=>{i.current=e,a(e)};if(typeof o!="number"||typeof e!="number"||fe()||document.hidden)return r();let n=Number.isInteger(e)?1:100,s=0,c=0,l=u=>{c||(c=u);let d=Math.min(1,(u-c)/Fn);if(d>=1)return r();i.current=Math.round((o+(e-o)*(1-(1-d)**3))*n)/n,a(i.current),s=requestAnimationFrame(l)};return s=requestAnimationFrame(l),()=>cancelAnimationFrame(s)},[e]),t}var z=F(U(),1),ct={search:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("circle",{cx:"11",cy:"11",r:"6.5"}),(0,z.jsx)("path",{d:"m20 20-4.2-4.2"})]}),key:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("circle",{cx:"8",cy:"15.5",r:"4"}),(0,z.jsx)("path",{d:"M11 12.5 20 3.5M16 7.5l3 3M13.5 10l2 2"})]}),lock:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("rect",{x:"5",y:"11",width:"14",height:"10",rx:"2.5"}),(0,z.jsx)("path",{d:"M8 11V8a4 4 0 0 1 8 0v3"})]}),card:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2.5"}),(0,z.jsx)("path",{d:"M3 10h18M7 15h4"})]}),note:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("path",{d:"M7 3h8l4 4v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"}),(0,z.jsx)("path",{d:"M9 11h6M9 15h4"})]}),identity:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2.5"}),(0,z.jsx)("circle",{cx:"9",cy:"11",r:"2"}),(0,z.jsx)("path",{d:"M6 16a3 3 0 0 1 6 0M15 10h3M15 14h3"})]}),person:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("circle",{cx:"12",cy:"8",r:"3.5"}),(0,z.jsx)("path",{d:"M5 20a7 7 0 0 1 14 0"})]}),passkey:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("circle",{cx:"9",cy:"8",r:"3.5"}),(0,z.jsx)("path",{d:"M2.5 20a6.5 6.5 0 0 1 10-5.4"}),(0,z.jsx)("circle",{cx:"18",cy:"13",r:"2.5"}),(0,z.jsx)("path",{d:"M18 15.5V21l1.5-1.5"})]}),terminal:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2.5"}),(0,z.jsx)("path",{d:"m7 10 3 2.5L7 15M12.5 15H17"})]}),copy:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("rect",{x:"8",y:"8",width:"12",height:"12",rx:"2.5"}),(0,z.jsx)("path",{d:"M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"})]}),eye:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}),(0,z.jsx)("circle",{cx:"12",cy:"12",r:"3"})]}),"eye-off":()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M4 4l16 16M10 5.7a9.4 9.4 0 0 1 2-.2c6 0 9.500 6.500 9.500 6.500a15.800 15.800 0 0 1-2.700 3.400M6.400 7.500A15.600 15.600 0 0 0 2.500 12S6 18.500 12 18.500a9.300 9.300 0 0 0 3.600-.700"})}),refresh:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M20 11a8 8 0 0 0-14.500-3.500L4 9M4 4v5h5M4 13a8 8 0 0 0 14.500 3.500L20 15M20 20v-5h-5"})}),star:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"m12 3.500 2.600 5.300 5.900.900-4.300 4.100 1 5.800L12 16.900l-5.200 2.700 1-5.800L3.500 9.700l5.900-.900z"})}),shield:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("path",{d:"M12 3 5 6v5.500c0 4.300 2.900 7.900 7 9.500 4.100-1.600 7-5.200 7-9.500V6z"}),(0,z.jsx)("path",{d:"m9 12 2.200 2.200L15 10.500"})]}),plus:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M12 5v14M5 12h14"})}),"chevron-down":()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"m6 9 6 6 6-6"})}),back:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"m15 6-6 6 6 6"})}),settings:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("circle",{cx:"12",cy:"12",r:"3"}),(0,z.jsx)("path",{d:"M12 2.5v3M12 18.5v3M21.5 12h-3M5.5 12h-3M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1M18.7 18.7l-2.1-2.1M7.4 7.4 5.3 5.3"})]}),vault:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2.5"}),(0,z.jsx)("circle",{cx:"12",cy:"12",r:"3"}),(0,z.jsx)("path",{d:"M12 9V7.500M12 16.500V15"})]}),open:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"})}),alert:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("path",{d:"M12 4 2.500 20h19z"}),(0,z.jsx)("path",{d:"M12 10v4.500M12 17.500v.100"})]}),check:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"m5 12.500 4.500 4.500L19 7.500"})}),backspace:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M9 5.500h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9a2 2 0 0 1-1.560-.75L3 12l4.440-5.750A2 2 0 0 1 9 5.500zM11.700 9.700l4.600 4.600M16.300 9.700l-4.600 4.600"})}),x:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M6 6l12 12M18 6 6 18"})}),minus:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M5 12h14"})}),square:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("rect",{x:"5",y:"5",width:"14",height:"14",rx:"1.500"})}),fingerprint:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M7 4.800A9 9 0 0 1 21 12v2M3.600 9A9 9 0 0 0 3 12v3M8 19a8 8 0 0 1-.500-3v-4a4.500 4.500 0 0 1 9 0v2a12 12 0 0 1-1 5M12 12v3a10 10 0 0 0 .800 4"})}),face:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M3.5 8V6.5a3 3 0 0 1 3-3H8M16 3.5h1.5a3 3 0 0 1 3 3V8M20.5 16v1.5a3 3 0 0 1-3 3H16M8 20.5H6.5a3 3 0 0 1-3-3V16M8 8.8v1.5M16 8.8v1.5M12.4 9v3.4a.8.8 0 0 1-.8.8h-.3M8.7 15.8a4.7 4.7 0 0 0 6.6 0"})}),share:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M12 15V3.500M8 7l4-3.500L16 7M5 12v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"})}),edit:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M4 20h4L19 9l-4-4L4 16zM13.500 6.500l4 4"})}),all:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("rect",{x:"3",y:"3",width:"7.500",height:"7.500",rx:"2"}),(0,z.jsx)("rect",{x:"13.500",y:"3",width:"7.500",height:"7.500",rx:"2"}),(0,z.jsx)("rect",{x:"3",y:"13.500",width:"7.500",height:"7.500",rx:"2"}),(0,z.jsx)("rect",{x:"13.500",y:"13.500",width:"7.500",height:"7.500",rx:"2"})]}),wand:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M4 20 15 9M13 7l4 4M17.500 3v3M16 4.500h3M20 10v2M19 11h2"})}),archive:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("rect",{x:"3",y:"4",width:"18",height:"5",rx:"1.500"}),(0,z.jsx)("path",{d:"M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4"})]}),trash:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M10 11v6M14 11v6"})}),tag:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("path",{d:"M3 12V5a2 2 0 0 1 2-2h7l9 9-9 9z"}),(0,z.jsx)("circle",{cx:"8",cy:"8",r:"1.500"})]}),people:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("circle",{cx:"9",cy:"8",r:"3.500"}),(0,z.jsx)("path",{d:"M2.500 20a6.500 6.500 0 0 1 13 0M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.500a6.500 6.500 0 0 1 3.500 5.500"})]}),history:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M3.500 12a8.500 8.500 0 1 0 2.700-6.200L3.500 8M3.500 3.500V8H8M12 7.500V12l3 2"})}),link:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"})}),globe:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("circle",{cx:"12",cy:"12",r:"9"}),(0,z.jsx)("path",{d:"M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"})]}),download:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M12 3.500V15M8 11.500l4 3.500 4-3.500M5 20h14"})}),device:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("rect",{x:"3",y:"4",width:"18",height:"12",rx:"2"}),(0,z.jsx)("path",{d:"M8 20h8M12 16v4"})]}),bolt:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M13 3 5 13.500h6L10 21l8-10.500h-6z"})}),ship:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M12 3.600 18.600 20 12 16.600 5.400 20z",fill:"currentColor"})}),snake:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("path",{d:"M4 19.500h11.500a3.750 3.750 0 0 0 0-7.500h-7a3.750 3.750 0 0 1 0-7.500H16"}),(0,z.jsx)("circle",{cx:"19",cy:"4.500",r:"1.800",fill:"currentColor"})]}),mic:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M12 3a3 3 0 0 1 3 3v5.500a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"})}),volume:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9.200a4 4 0 0 1 0 5.600M18 6.700a7.500 7.500 0 0 1 0 10.600"})}),"volume-off":()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"})}),more:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("circle",{cx:"5",cy:"12",r:"1.200"}),(0,z.jsx)("circle",{cx:"12",cy:"12",r:"1.200"}),(0,z.jsx)("circle",{cx:"19",cy:"12",r:"1.200"})]}),clip:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M20 11.500 12.500 19a5 5 0 0 1-7-7L13 4.500a3.500 3.500 0 0 1 5 5L10.500 17a2 2 0 0 1-3-3L14 7.500"})}),fill:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("rect",{x:"2",y:"5.5",width:"20",height:"13",rx:"4"}),(0,z.jsx)("circle",{cx:"7.500",cy:"12",r:"1.300",fill:"currentColor",stroke:"none"}),(0,z.jsx)("circle",{cx:"11.700",cy:"12",r:"1.300",fill:"currentColor",stroke:"none"}),(0,z.jsx)("path",{d:"M16.500 9.500v5"})]}),scan:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M4 12h16"})}),"arrow-right":()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M5 12h14M13 6l6 6-6 6"})}),bell:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("path",{d:"M6 15.500V10a6 6 0 0 1 12 0v5.500l1.500 1.500h-15z"}),(0,z.jsx)("path",{d:"M10 20h4"})]}),pin:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("path",{d:"M12 21c-4-4.400-6.500-7.700-6.500-11.500a6.500 6.500 0 0 1 13 0c0 3.800-2.500 7.100-6.500 11.500z"}),(0,z.jsx)("circle",{cx:"12",cy:"9.5",r:"2.3"})]}),camera:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("path",{d:"M5.500 7.300h2.200L9.300 5h5.400l1.600 2.300h2.200A2.500 2.500 0 0 1 21 9.800v6.700a2.500 2.500 0 0 1-2.500 2.500h-13A2.500 2.500 0 0 1 3 16.500V9.800a2.500 2.500 0 0 1 2.500-2.500z"}),(0,z.jsx)("circle",{cx:"12",cy:"12.8",r:"3.2"})]}),sun:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("circle",{cx:"12",cy:"12",r:"4"}),(0,z.jsx)("path",{d:"M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M18.400 5.600 17 7M7 17l-1.400 1.400"})]}),moon:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z"})}),phone:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M6.500 4h3l1.600 4.200-2 1.500a11 11 0 0 0 5.200 5.200l1.500-2L20 14.500v3a2 2 0 0 1-2.200 2A15.500 15.500 0 0 1 4.500 6.200 2 2 0 0 1 6.500 4z"})}),"phone-off":()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M3.600 14.600c-.500-1.200-.100-2.600 1-3.400a13 13 0 0 1 14.800 0c1.100.800 1.500 2.200 1 3.400l-.400.900c-.200.500-.800.800-1.300.600l-2.900-.900c-.500-.200-.800-.600-.800-1.100v-1.900a10 10 0 0 0-6 0v1.900c0 .500-.300.900-.800 1.100l-2.900.900c-.500.200-1.100-.100-1.300-.600z"})}),heart:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M12 20s-7.500-4.500-7.500-10A4.200 4.200 0 0 1 12 7.300 4.200 4.200 0 0 1 19.500 10c0 5.500-7.500 10-7.500 10z"})}),comment:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M5 5.500h14A1.500 1.500 0 0 1 20.500 7v8a1.500 1.500 0 0 1-1.500 1.500h-7L7.500 20v-3.500H5A1.500 1.500 0 0 1 3.500 15V7A1.500 1.500 0 0 1 5 5.500z"})}),reply:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M9.500 6 4.500 11l5 5M5 11h8.500a6 6 0 0 1 6 6v1.500"})}),grip:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M5 9h14M5 15h14"})}),clock:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("circle",{cx:"12",cy:"12",r:"8"}),(0,z.jsx)("path",{d:"M12 8v4.200l2.800 1.800"})]})},zo={search:[.25,.25],key:[0,-.5],lock:[0,.5],person:[0,.25],passkey:[-.5,.75],check:[0,.24],fingerprint:[0,-.86],share:[0,-.23],edit:[-.51,.5],wand:[.5,-.49],trash:[-.07,.5],people:[0,.25],download:[.04,-.25],bolt:[-.5,0],clip:[.25,-.27],moon:[-.34,.34]};var zt=F(U(),1),$m=(e,t)=>(0,xa.isValidElement)(e)&&e.type==="svg"&&e.props.width==null&&e.props.height==null?(0,xa.cloneElement)(e,{width:t,height:t}):e??null,ue=({nome:e,size:t=18})=>typeof e!="string"?$m(e,t):ct[e]?(0,zt.jsx)("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:ct[e]()}):null;function Hn(){let e=(0,xa.useRef)(null);return Za(e,"espera",()=>({raio:6.5,grosso:2,centro:9})),(0,zt.jsx)("span",{className:"ob-giro","aria-hidden":"true",children:(0,zt.jsx)("span",{ref:e,className:"ob-anel",style:{"--anel":"18px"}})})}var Di=(...e)=>t=>e.forEach(a=>{typeof a=="function"?a(t):a&&(a.current=t)}),Qa=(e,t)=>y(e).split(/\{(\w+)\}/).map((a,i)=>(0,zt.jsx)(xa.Fragment,{children:i%2?t[a]:a},i));function Po({botao:e,rotulo:t,vazio:a,parado:i,espera:o,onDictate:r,dictating:n,disabled:s}){let c=!!r&&!o&&(n||a);return(0,zt.jsx)("button",{ref:e,type:c?"button":"submit",className:"ob-pede__envia",onClick:c&&!s?r:void 0,"aria-label":c?y(n?"aui.dictate.stop":"aui.dictate"):t,"aria-disabled":(c?s:i)||void 0,children:o?(0,zt.jsx)(Hn,{}):(0,zt.jsx)(ue,{nome:c?n?"square":"mic":"arrow-right"})})}function Ja({erro:e,children:t}){let[a,i]=(0,xa.useState)(e);(0,xa.useEffect)(()=>{e&&i(e)},[e]);let o=e||a;return(0,zt.jsxs)("div",{className:"ob-falha","data-erro":e?"":void 0,children:[t,(0,zt.jsx)("div",{className:"ob-falha__gaveta","aria-hidden":e?void 0:!0,children:(0,zt.jsx)("p",{children:o&&(0,zt.jsxs)(zt.Fragment,{children:[(0,zt.jsx)(ue,{nome:"alert",size:16}),(0,zt.jsx)("span",{children:o})]})})})]})}var ei=null,Et=null,Zs=0,Wn=0,On=null,qn=e=>(e??"").replace(/\s+/g," ").trim(),Wm=e=>[e,...e.querySelectorAll("*")].some(t=>t.scrollWidth>t.clientWidth+1&&t.clientWidth>0&&getComputedStyle(t).overflowX!=="visible"),Vm=(e,t)=>qn(e.textContent).includes(qn(t))&&!Wm(e);function Xs(e){let t=e.getAttribute("title");e.removeAttribute("title"),e.dataset.dica=t,t&&!e.hasAttribute("aria-label")&&!e.hasAttribute("aria-labelledby")&&!qn(e.textContent)&&e.setAttribute("aria-label",t)}function Qs(e){let t=e.getBoundingClientRect(),a=Et.offsetWidth,i=Et.offsetHeight,o=10,r=8,n=t.top-o-i>=r;Et.dataset.side=n?"top":"bottom",Et.style.top=Math.round(n?t.top-o-i:t.bottom+o)+"px",Et.style.left=Math.round(Math.min(Math.max(r,t.left+t.width/2-a/2),document.documentElement.clientWidth-r-a))+"px"}function jm(){let e=ei,t=e?.dataset.dica;!t||!e.isConnected||Vm(e,t)||e.getAttribute("aria-expanded")==="true"||(Et=document.createElement("span"),Et.className="ui-tipc ob-nota",Et.setAttribute("popover","manual"),Et.setAttribute("aria-hidden","true"),Date.now()<Wn&&(Et.dataset.instant=""),Et.textContent=t,(e.closest(".ob")??document.body).appendChild(Et),Et.showPopover?.(),Qs(e))}function Io(){clearTimeout(Zs),Et&&(Et.remove(),Et=null,Wn=Date.now()+300)}function $n(){Io(),On?.disconnect(),ei=null}function Um(e){ei&&!(ei.isConnected&&ei.contains(e.target))&&$n();let t=e.target.closest?.("[title], [data-dica]");if(!(!t||t===ei||!t.closest(".ob"))){ei&&$n();for(let a=t;a&&a.nodeType===1;a=a.parentElement)a.hasAttribute("title")&&Xs(a);e.pointerType==="touch"||t.closest(".ob-dica")||(ei=t,On=new MutationObserver(()=>{t.hasAttribute("title")&&(Xs(t),Et&&(Et.textContent=t.dataset.dica,Qs(t)))}),On.observe(t,{attributes:!0,attributeFilter:["title"]}),Zs=setTimeout(jm,Date.now()<Wn?0:500))}}typeof document=="object"&&typeof document.addEventListener=="function"&&typeof MutationObserver=="function"&&!globalThis.__obDica&&(globalThis.__obDica=!0,document.addEventListener("pointerover",Um,!0),document.documentElement?.addEventListener("pointerleave",$n),document.addEventListener("pointerdown",Io,!0),document.addEventListener("scroll",Io,!0),document.addEventListener("keydown",Io,!0));var Vn="data-ponteiro",Km=["Shift","Control","Alt","Meta","CapsLock"];if(typeof document<"u"){let e=document.documentElement;e.setAttribute(Vn,""),addEventListener("pointerdown",()=>e.setAttribute(Vn,""),!0),addEventListener("keydown",t=>{!Km.includes(t.key)&&!t.metaKey&&!t.ctrlKey&&e.removeAttribute(Vn)},!0)}var tc=F(le(),1),X=F(U(),1);function Tt({name:e,size:t=16,...a}){let i=ct[e];if(!i)return null;let[o,r]=zo[e]??[0,0];return(0,X.jsx)("svg",{width:t,height:t,viewBox:`${o} ${r} 24 24`,fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",...a,children:i()},e)}var ac=Object.keys(ct),oo=(e,t)=>e==="blipen"?(0,X.jsx)(Un,{size:t??14}):typeof e=="string"?(0,X.jsx)(Tt,{name:e,size:t}):e,Gm=e=>{e.preventDefault(),e.stopPropagation()};function jn({icon:e,iconRight:t,loading:a,onClick:i,...o}){let r=a?{"data-loading":!0,"aria-busy":!0,"aria-disabled":!0}:null;return(0,X.jsx)(Ve,{icon:a&&e?(0,X.jsx)(Kn,{size:18}):oo(e),iconRight:oo(t),onClick:a?Gm:i,...o,...r})}function ic({icon:e,...t}){return(0,X.jsx)(ht,{icon:oo(e),...t})}function oc({children:e,...t}){let a=(0,Ce.isValidElement)(e)?e:tc.Children.toArray(e)[0]??e,i=(0,Ce.isValidElement)(a)&&typeof a.type!="string";return(0,X.jsx)(_s,{...t,children:i?(0,X.jsx)("span",{className:"ob-dica",children:a}):a})}function nc({icon:e,...t}){return(0,X.jsx)(Pa,{icon:oo(e,12),...t})}function rc({icon:e,...t}){return(0,X.jsx)(rs,{icon:e===void 0?void 0:oo(e,20),...t})}var Ym=260,Js=e=>e!=null&&typeof e!="boolean"&&e!=="";function mi(e){return function(a){let{error:i,hint:o,className:r}=a,n=Js(i),s=(0,Ce.useRef)(null),[c,l]=(0,Ce.useState)(n),[u,d]=(0,Ce.useState)(!1);return n&&(s.current=i),c!==n&&(l(n),d(c&&!n&&!i&&!Js(o))),(0,Ce.useEffect)(()=>{if(!u)return;let p=setTimeout(()=>d(!1),Ym);return()=>clearTimeout(p)},[u]),(0,X.jsx)(e,{...a,error:u?s.current:i,className:[r,u&&"ob-fechando"].filter(Boolean).join(" ")||void 0})}}var Xm=mi(ys),sc=mi(xs),cc=mi(Vs),lc=mi(ds),uc=mi(vs),dc=mi(ss),pc=mi(Kr);function mc({prefixIcon:e,suffixIcon:t,prefix:a,suffix:i,...o}){return(0,X.jsx)(Xm,{prefix:e?(0,X.jsx)(Tt,{name:e}):a,suffix:t?(0,X.jsx)(Tt,{name:t}):i,...o})}function fc(e){let t=(0,Ce.useRef)(null),a=e.type==="single"&&e.variant==="tray";return(0,Ce.useLayoutEffect)(()=>{let i=t.current?.querySelector(".ui-tglc");if(!a||!i)return;let o=document.createElement("span");o.className="ob-peca",o.setAttribute("aria-hidden","true");let r=null,n=()=>{let l=i.querySelector('.ui-tglc__item[aria-pressed="true"]');if(!l){o.dataset.fora="",r=null;return}let u=l.offsetLeft,d=i.clientWidth-u-l.offsetWidth;o.dataset.lado=r===null?"":u>r?"direita":u<r?"esquerda":o.dataset.lado,o.style.left=u+"px",o.style.right=d+"px",delete o.dataset.fora,r=u};i.dataset.desliza="",i.append(o),n();let s=new MutationObserver(n),c=new ResizeObserver(n);return s.observe(i,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["aria-pressed"]}),c.observe(i),()=>{s.disconnect(),c.disconnect(),o.remove(),delete i.dataset.desliza}},[a]),(0,X.jsx)("span",{ref:t,style:{display:"contents"},children:(0,X.jsx)(Ks,{...e})})}function Un({size:e=16,...t}){return(0,X.jsxs)("svg",{viewBox:"8 6 31.5 36",width:e*31.5/36,height:e,fill:"currentColor",role:"img","aria-label":"Blipen",style:{display:"block",flex:"none"},...t,children:[(0,X.jsx)("rect",{x:"8",y:"6",width:"12",height:"36",rx:"3"}),(0,X.jsx)("path",{d:"M25 6h5a8 8 0 0 1 0 16h-5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z",opacity:".42"}),(0,X.jsx)("path",{d:"M25 25h6a8.5 8.5 0 0 1 0 17h-6a2 2 0 0 1-2-2V27a2 2 0 0 1 2-2z"})]})}function hc({initial:e,icon:t,src:a,size:i="md"}){let o=i==="lg"?30:i==="sm"?18:22,r="ob-tile ob-tile--mark"+(i!=="md"?" ob-tile--"+i:"");return(0,X.jsx)("span",{className:r,"aria-hidden":"true",children:a?(0,X.jsx)("img",{src:a,alt:"",width:o,height:o}):t?(0,X.jsx)(Tt,{name:t,size:o}):e})}function gc(e,t,a){let i=(0,Ce.useRef)(null);(0,Ce.useLayoutEffect)(()=>{let o=i.current=a(e.current),r=new ResizeObserver(()=>o.desenha());return r.observe(e.current),()=>{r.disconnect(),o.fim(),i.current=null}},[]),(0,Ce.useLayoutEffect)(()=>{i.current?.vai(t)},[t])}function Bo({destino:e,size:t,raio:a,grosso:i,classe:o="",prende:r,chapado:n,ritmo:s}){let c=(0,Ce.useRef)(null);return gc(c,e,l=>aa([l],()=>({raio:a,grosso:i,centro:t/2}),{prende:r,chapado:n,ritmo:s})),(0,X.jsx)("span",{ref:c,className:"ob-anel "+o,"aria-hidden":"true",style:{"--anel":t+"px"}})}function Kn({size:e=18,label:t,className:a,...i}){return(0,X.jsx)("span",{...i,className:["ob-giro",a].filter(Boolean).join(" "),...t?{role:"status","aria-label":t}:{"aria-hidden":!0},children:(0,X.jsx)(Bo,{destino:"espera",size:e,raio:e*.36,grosso:Math.max(2,e*.11)},e)})}var bc=e=>({comprimento:e.clientWidth,alto:e.clientHeight,grosso:4,borda:e.clientHeight/2});function vc({value:e,max:t=100,label:a,valueText:i,showValue:o=!0,hint:r,className:n,"aria-label":s,...c}){re();let l=(0,Ce.useRef)(null),u=(0,Ce.useId)(),d=Number(t)>0?Number(t):100,p=e==null||e===""||Number.isNaN(Number(e)),m=p?0:Math.max(0,Math.min(1,Number(e)/d)),f=i??ye(m,{style:"percent",maximumFractionDigits:0});return gc(l,p?"nada":m,g=>aa([g],()=>bc(g))),(0,X.jsxs)("div",{...c,className:["ob-barra",n].filter(Boolean).join(" "),"data-espera":p||void 0,children:[a!=null&&(0,X.jsxs)("div",{className:"ob-barra__topo",children:[(0,X.jsx)("span",{id:u,children:a}),o&&!p&&(0,X.jsx)("span",{className:"ob-barra__valor","aria-hidden":"true",children:f})]}),(0,X.jsx)("div",{ref:l,className:"ob-barra__trilho",role:"progressbar","aria-label":a==null?s:void 0,"aria-labelledby":a!=null?u:void 0,"aria-valuemin":0,"aria-valuemax":d,"aria-valuenow":p?void 0:Math.max(0,Math.min(d,Number(e))),"aria-valuetext":p?void 0:String(f),"aria-describedby":r!=null?u+"-dica":void 0}),r!=null&&(0,X.jsx)("p",{id:u+"-dica",className:"ob-barra__dica",children:r})]})}function xc(e){let t=(0,Ce.useRef)(null);return(0,Ce.useLayoutEffect)(()=>{let a=t.current.querySelector(".ui-progressc__bar"),i=aa([a],()=>bc(a)),o=()=>i.vai(Number(a.getAttribute("aria-valuenow"))/(Number(a.getAttribute("aria-valuemax"))||1));o();let r=new MutationObserver(o),n=new ResizeObserver(()=>i.desenha());return r.observe(a,{attributes:!0,attributeFilter:["aria-valuenow","aria-valuemax"]}),n.observe(a),()=>{r.disconnect(),n.disconnect(),i.fim()}},[]),(0,X.jsx)("div",{ref:t,className:"ob-etapas",children:(0,X.jsx)(fs,{...e})})}function yc({value:e,max:t=100,caption:a,state:i="idle",icon:o="fingerprint",label:r,onClick:n}){let s=e!=null,c=s?Math.min(1,Math.max(0,Number(e)/Number(t)||0)):i==="done"?"cheio":i==="reading"?"espera":"repouso",l=(0,X.jsx)(Bo,{destino:c,size:184,raio:80,grosso:4.6,classe:"ob-anel--dial"});return s?(0,X.jsxs)("div",{className:"ob-dial ob-dial--gauge",role:"img","aria-label":r??e+" / "+t,children:[l,(0,X.jsxs)("span",{className:"ob-dial__knob",children:[(0,X.jsx)("strong",{children:e},e),a?(0,X.jsx)("small",{children:a}):null]})]}):(0,X.jsxs)("button",{type:"button",className:"ob-dial","data-state":i,"aria-label":r,"aria-busy":i==="reading"||void 0,onClick:n,children:[l,(0,X.jsxs)("span",{className:"ob-dial__knob",children:[(0,X.jsx)("span",{className:"ob-dial__icone",children:(0,X.jsx)(Tt,{name:o,size:44})}),(0,X.jsx)("span",{className:"ob-dial__certo",children:(0,X.jsx)(Tt,{name:"check",size:44})})]})]})}var Zm=[.36,.72,.78];function Gn({state:e="idle",icon:t="arrow-right",label:a,onClick:i}){let[o,r]=(0,Ce.useState)(!0);(0,Ce.useEffect)(()=>{if(e==="idle")return r(!0);if(r(!1),e!=="done")return;let s=setTimeout(()=>r(!0),1010);return()=>clearTimeout(s)},[e]);let n=e==="idle"||e==="done"&&o;return(0,X.jsxs)("button",{type:"button",className:"ob-next","data-ocupado":n?void 0:"","aria-label":a,"aria-busy":e==="reading"||void 0,onClick:i,children:[(0,X.jsx)(Bo,{chapado:!0,destino:n?"nada":e==="done"?"cheio":"espera",size:84,raio:40,grosso:3.4,classe:"ob-anel--fora",prende:!0,ritmo:Zm}),(0,X.jsx)(Tt,{name:t,size:22,strokeWidth:"2.2"})]})}function _c({theme:e="light",label:t,onChange:a,egg:i}){let o=!!i||e==="dark";return(0,X.jsx)("button",{type:"button",className:"ob-theme",role:"switch","aria-checked":o,"aria-label":t,onClick:r=>a&&Li(()=>a(o?"light":"dark"),r.currentTarget),children:(0,X.jsx)("span",{children:i?(0,X.jsx)(Tt,{name:i,size:14,strokeWidth:"2.2"}):(0,X.jsx)(Tt,{name:o?"moon":"sun",size:14,strokeWidth:"2.2"})})})}var Qm={duration:340,easing:"cubic-bezier(0.22, 1, 0.36, 1)"},Jm=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,ec=new WeakMap;function wc(e,t,a){(0,Ce.useLayoutEffect)(()=>{let i=e.current,o=i?.closest(a);if(!t||!o)return;let r=ec.get(o);if(ec.set(o,i),!r||r===i||!r.isConnected||Jm()||!i.animate)return;let n=r.getBoundingClientRect();r.getAnimations?.().forEach(d=>d.cancel());let s=i.getBoundingClientRect();if(!n.width||!s.width)return;let c=s.width/i.offsetWidth||1,l=(n.left-s.left)/c,u=(n.top-s.top)/c;i.animate([{transform:`translate(${l}px, ${u}px)`,width:n.width/c+"px"},{transform:"none",width:i.offsetWidth+"px"}],Qm)},[t])}function kc(e){let t=(0,Ce.useRef)(null),a=(0,Ce.useRef)(null);return(0,Ce.useLayoutEffect)(()=>{let i=t.current,o=a.current,r=null,n=null,s=()=>{let u=i.querySelector('[aria-selected="true"] > .ui-tvc__row'),d=u&&u.offsetHeight>0&&!u.closest(".ui-tvc__fold:not([data-open])");if(o.dataset.visivel=d?"sim":"nao",!d){r=null;return}let p=i.getBoundingClientRect().width/i.offsetWidth||1,m=Math.round((u.getBoundingClientRect().top-i.getBoundingClientRect().top)/p);if(u===r&&m===n)return;let f=r&&u!==r;o.style.transitionProperty=f?"":"opacity",o.style.height=u.offsetHeight+"px",o.style.transform=`translateY(${m}px)`,r=u,n=m};s();let c=new MutationObserver(s);c.observe(i,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["aria-selected","data-open"]});let l=new ResizeObserver(s);return l.observe(i),()=>{c.disconnect(),l.disconnect()}},[]),(0,X.jsxs)("div",{ref:t,className:"ob-arvore",children:[(0,X.jsx)("span",{ref:a,className:"ob-arvore__marca","aria-hidden":"true"}),(0,X.jsx)(ws,{...e})]})}function Fo({icon:e,label:t,current:a=!1,badge:i,onClick:o,...r}){let n=(0,Ce.useRef)(null);return wc(n,a,".ob-tabbar, nav"),(0,X.jsxs)("button",{type:"button",className:"ob-tab","aria-current":a?"page":void 0,onClick:o,...r,children:[(0,X.jsx)("span",{ref:n,className:"ob-marca","aria-hidden":"true"}),(0,X.jsxs)("span",{className:"ob-tab__icon",children:[typeof e=="string"?(0,X.jsx)(Tt,{name:e,size:20}):(0,X.jsx)(ue,{nome:e,size:20}),i!=null&&i!==""&&(0,X.jsx)("span",{className:"ob-tab__badge",children:(0,X.jsx)(Pa,{tone:"warning",count:Number(i)})})]}),(0,X.jsx)("span",{className:"ob-tab__label",children:t})]})}function Nc({icon:e,label:t,count:a,current:i=!1,href:o="#",children:r,...n}){let s=(0,Ce.useRef)(null);return wc(s,i,"nav, aside, .ob-shell__side, .ob-settings__nav, .ob-card"),(0,X.jsxs)("a",{className:"ob-nav",href:o,"aria-current":i?"page":void 0,...n,children:[(0,X.jsx)("span",{ref:s,className:"ob-marca","aria-hidden":"true"}),e&&(0,X.jsx)(Tt,{name:e}),(0,X.jsx)("span",{className:"ob-nav__label",children:t??r}),a!=null&&(0,X.jsx)("span",{className:"ob-nav__count",children:a})]})}function Mc(e){let[t,a]=(0,Ce.useState)(e),[i,o]=(0,Ce.useState)(0);return t!==e&&(a(e),o(i+1)),i}var Yn=e=>Mc(e)>0;function Do({icon:e="bell",on:t=!1,denied:a=!1,count:i,done:o=!1,className:r,...n}){let s=Yn(t),c=a&&!t&&!o,l=Mc(c);return(0,X.jsxs)("span",{...n,className:["ob-dial ob-sinal",r].filter(Boolean).join(" "),"data-state":o?"done":"idle","data-icone":e,"data-on":t||void 0,"data-acorda":t&&s||void 0,"data-cala":c&&l>0||void 0,"aria-hidden":"true",children:[(0,X.jsx)(Bo,{destino:o?"cheio":"nada",size:184,raio:80,grosso:4.6,classe:"ob-anel--dial"}),(0,X.jsxs)("span",{className:"ob-dial__knob",children:[(0,X.jsx)("span",{className:"ob-sinal__luz"}),(0,X.jsxs)("span",{className:"ob-dial__icone",children:[(0,X.jsx)(Tt,{name:e,size:44},l),c&&(0,X.jsxs)("svg",{className:"ob-sinal__risco",viewBox:"0 0 24 24",width:"44",height:"44","aria-hidden":"true",children:[(0,X.jsx)("path",{d:"M4.2 3.2 20.8 19.8",pathLength:"1"}),(0,X.jsx)("path",{d:"M3.5 3.5 20.5 20.5",pathLength:"1"})]},"risco"+l)]}),(0,X.jsx)("span",{className:"ob-dial__certo",children:(0,X.jsx)(Tt,{name:"check",size:44})}),e==="pin"&&(0,X.jsx)("span",{className:"ob-sinal__onda"}),i!=null&&(0,X.jsx)("span",{className:"ob-sinal__conta",children:i})]})]})}function Xn({icon:e,label:t,allowed:a=!1,busy:i=!1,disabled:o,allowedText:r,notAllowedText:n,onChange:s,className:c,...l}){re();let u=i?y("aui.perm.waiting"):a?r??y("aui.perm.allowed"):n??y("aui.perm.notAllowed"),d=Yn(u);return(0,X.jsxs)("div",{...l,className:["ob-permissao",c].filter(Boolean).join(" "),"data-allowed":a||void 0,"data-disabled":o||void 0,children:[e&&(0,X.jsx)(Tt,{name:e,size:18}),(0,X.jsx)(Rn,{placement:"end",label:t,description:(0,X.jsx)("span",{className:"ob-permissao__estado","data-entra":d||void 0,children:u},u),checked:a,disabled:o,"aria-busy":i||void 0,onChange:p=>!i&&s?.(p.target.checked)})]})}function Zn({step:e=1,total:t,className:a,...i}){return re(),(0,X.jsx)("span",{role:"img","aria-label":y("aui.step",{step:e,total:t}),...i,className:["ob-pontos",a].filter(Boolean).join(" "),children:Array.from({length:t},(o,r)=>(0,X.jsx)("i",{"data-atual":r+1===e||void 0},r))})}function Cc({steps:e,granted:t,defaultGranted:a=[],defaultStep:i=1,onChange:o,onRequest:r,onSkip:n,onDone:s,doneTitle:c,doneText:l,className:u,style:d,"aria-label":p}){re();let m=e.length,[f,g]=(0,Ce.useState)(a),[h,b]=(0,Ce.useState)(i),[x,T]=(0,Ce.useState)([]),[M,E]=(0,Ce.useState)([]),L=t??f,_=(0,Ce.useRef)(L),k=(0,Ce.useRef)(new Set);(0,Ce.useLayoutEffect)(()=>{_.current=L},[L]);let N=Math.max(1,Math.min(m+1,h)),A=N>m,I=Yn(N),w=(C,P)=>{let D=_.current.filter(B=>B!==C).concat(P?C:[]);t===void 0&&(_.current=D,g(D)),o?.(D)},v=async(C,P)=>{if(!P||!r)return w(C,P);if(k.current.has(C))return;k.current.add(C),T([...k.current]),E(B=>B.filter(q=>q!==C));let D=!1;try{D=await r(C)===!0}catch{}k.current.delete(C),T([...k.current]),D?w(C,!0):E(B=>[...B,C])},S=A?c??y("aui.perm.allSet"):e[N-1].title,O=A?y("aui.perm.done"):y("aui.step",{step:N,total:m});return(0,X.jsxs)("section",{className:["ob-fluxo",u].filter(Boolean).join(" "),"aria-label":p??y("aui.perm.label"),style:{...d,"--passo":N-1},children:[(0,X.jsxs)("div",{className:"ob-fluxo__topo",children:[(0,X.jsx)("span",{className:"ob-fluxo__conta","data-entra":I||void 0,"aria-hidden":"true",children:O},O),(0,X.jsxs)("span",{className:"ob-sr",role:"status",children:[O+". ",S]}),n&&!A&&(0,X.jsx)(jn,{variant:"ghost",size:"sm",onClick:()=>n(L),children:y("aui.perm.skip")})]}),(0,X.jsxs)("div",{className:"ob-fluxo__trilho",children:[e.map((C,P)=>(0,X.jsxs)("div",{className:"ob-fluxo__etapa","data-fora":P!==N-1||void 0,children:[(0,X.jsx)(Do,{icon:C.icon,on:L.includes(C.id),denied:M.includes(C.id),count:C.count}),(0,X.jsxs)("div",{className:"ob-fluxo__texto",children:[(0,X.jsx)("h2",{className:"text-heading",children:C.title}),C.text!=null&&(0,X.jsx)("p",{children:C.text})]}),(0,X.jsx)(Xn,{icon:C.icon,label:C.label,allowed:L.includes(C.id),busy:x.includes(C.id),onChange:D=>v(C.id,D)})]},C.id)),(0,X.jsxs)("div",{className:"ob-fluxo__etapa","data-fora":!A||void 0,children:[(0,X.jsx)(Do,{done:A}),(0,X.jsxs)("div",{className:"ob-fluxo__texto",children:[(0,X.jsx)("h2",{className:"text-heading",children:c??y("aui.perm.allSet")}),l!=null&&(0,X.jsx)("p",{children:l})]}),(0,X.jsx)("ul",{className:"ob-fluxo__resumo","data-entra":A&&I||void 0,children:e.map((C,P)=>{let D=L.includes(C.id);return(0,X.jsxs)("li",{"data-allowed":D||void 0,style:{"--i":P},children:[(0,X.jsx)(Tt,{name:C.icon,size:20}),(0,X.jsxs)("span",{className:"ob-sr",children:[C.label,": ",y(D?"aui.perm.allowed":"aui.perm.notAllowed")]}),D&&(0,X.jsx)("span",{className:"ob-fluxo__certo",children:(0,X.jsx)(Tt,{name:"check",size:12,strokeWidth:"2.6"})})]},C.id)})})]})]}),(0,X.jsxs)("div",{className:"ob-fluxo__pe",children:[!A&&(0,X.jsx)(Zn,{step:N,total:m,"aria-hidden":"true"}),(!A||s)&&(0,X.jsx)(Gn,{label:y(A?"aui.perm.finish":"aui.perm.next"),onClick:()=>A?s(L):b(N+1)})]})]})}var Se=F(le(),1);var ce=F(U(),1),ef=(...e)=>e.filter(Boolean).join(" "),Qn=({nome:e,size:t=20,...a})=>ct[e]?(0,ce.jsx)("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",...a,children:ct[e]()}):null,Ec=e=>Math.round(e*100)/100;function tf(e,t,a=1){let i=typeof e.price=="number"?{month:e.price}:e.price;if(!i)return null;let o=t==="year"&&i.year!=null,r=o?i.year:i.month,n=o&&i.year<i.month;return{total:Ec(r*a),anual:o,desconto:n?1-i.year/i.month:0,economia:n?Ec((i.month-i.year)*12*a):0}}var Rc=e=>({style:"currency",currency:e,trailingZeroDisplay:"stripIfInteger"});function af(e,t,a){let i=new Intl.NumberFormat(a,Rc(t)).formatToParts(e),o=(...n)=>i.filter(s=>n.includes(s.type)).map(s=>s.value).join(""),r=n=>i.findIndex(s=>s.type===n);return{simbolo:o("currency"),antes:r("currency")<r("integer"),inteiro:[...o("integer","group")].reverse(),fracao:[...o("decimal","fraction")]}}function Tc(e){let t=(0,Se.useRef)([]),a=e.map(i=>({c:i})).concat(t.current.slice(e.length).map(({c:i})=>({c:i,fora:!0})));return(0,Se.useLayoutEffect)(()=>{t.current=a}),a}function Ac({c:e,fora:t,ordem:a}){let i=/\d/.test(e);return(0,ce.jsx)("span",{className:"ob-preco__casa","data-fora":t||void 0,style:{"--ordem":a},children:i?(0,ce.jsx)("span",{className:"ob-preco__fita",style:{"--n":Number(e)},children:"0123456789".split("").map(o=>(0,ce.jsx)("i",{children:o},o))}):(0,ce.jsx)("span",{className:"ob-preco__fita",children:(0,ce.jsx)("i",{children:e})})})}function of({valor:e,moeda:t}){let{simbolo:a,antes:i,inteiro:o,fracao:r}=af(e,t,re()),n=Tc(o),s=Tc(r),[c,l]=(0,Se.useState)(!1);(0,Se.useEffect)(()=>l(!0),[]);let u=(0,ce.jsx)("span",{className:"ob-preco__simbolo",children:a});return(0,ce.jsxs)("span",{className:"ob-preco__valor",dir:"ltr","data-pronto":c||void 0,children:[i&&u,(0,ce.jsx)("span",{className:"ob-preco__casas",children:n.map((d,p)=>(0,ce.jsx)(Ac,{...d,ordem:n.length-1-p},p)).reverse()}),s.length>0&&(0,ce.jsx)("span",{className:"ob-preco__casas ob-preco__casas--fracao",children:s.map((d,p)=>(0,ce.jsx)(Ac,{...d,ordem:n.length+p},p))}),!i&&u]})}function nf({plano:e,valor:t,muda:a,preco:i}){let o=(0,Se.useRef)(null),r=(0,Se.useRef)(null),n=(0,Se.useId)(),{min:s=1,max:c,label:l}=e.seats;(0,Se.useLayoutEffect)(()=>{let d=o.current,p=r.current=aa([d],()=>({comprimento:d.clientWidth,alto:d.clientHeight,grosso:4,borda:d.clientHeight/2,fim:13}),{direto:!0}),m=new ResizeObserver(()=>p.desenha());return m.observe(d),()=>{m.disconnect(),p.fim()}},[]),(0,Se.useLayoutEffect)(()=>{r.current.vai((t-s)/(c-s||1))},[t,s,c]);let u=y("aui.price.seatsCount",{count:t});return(0,ce.jsxs)("div",{className:"ob-preco__pessoas",children:[(0,ce.jsxs)("div",{className:"ob-preco__linha",children:[(0,ce.jsx)("label",{htmlFor:n,children:l??y("aui.price.seats")}),(0,ce.jsx)("span",{"data-mais":t>s||void 0,"aria-hidden":"true",children:u})]}),(0,ce.jsxs)("span",{className:"ob-regua",children:[(0,ce.jsx)("span",{ref:o,className:"ob-regua__trilho","aria-hidden":"true"}),(0,ce.jsx)("input",{id:n,className:"ob-range",type:"range",min:s,max:c,value:t,"aria-valuetext":`${u}, ${i}`,onChange:d=>a(Number(d.target.value))})]})]})}function rf({aberto:e}){let t=(0,Se.useRef)(null),a=(0,Se.useRef)(null);return(0,Se.useLayoutEffect)(()=>{let i=a.current=aa([t.current],()=>({raio:59,grosso:4,centro:64}));return i.desenha(),()=>i.fim()},[]),(0,Se.useEffect)(()=>{if(!e)return a.current.vai("nada");let i=setTimeout(()=>a.current?.vai("cheio"),fe()?0:240);return()=>clearTimeout(i)},[e]),(0,ce.jsxs)("span",{className:"ob-preco__feito","aria-hidden":"true",children:[(0,ce.jsx)("span",{ref:t,className:"ob-anel",style:{"--anel":"128px"}}),(0,ce.jsx)("span",{className:"ob-preco__botao",children:(0,ce.jsx)(Qn,{nome:"check",size:34})})]})}var Sc={duration:230,easing:"cubic-bezier(0.5, 0, 0.9, 0.6)",fill:"forwards"},sf={duration:460,easing:"cubic-bezier(0.22, 1, 0.36, 1)"},Ho=e=>({transform:`perspective(1100px) rotateY(${e}deg)`});function cf({plano:e,moeda:t,periodo:a,pessoas:i,mudaPessoas:o,escolhe:r,ocupado:n,verso:s,confirma:c,fundo:l}){let u=(0,Se.useRef)(null),d=(0,Se.useRef)(null),[p,m]=(0,Se.useState)(s),f=(0,Se.useRef)(!0),g=(0,Se.useRef)(!1),h=tf(e,a,i),b=y("aui.price.perMonth"),x=L=>ye(L,Rc(t)),T=h?`${x(h.total)} ${y("aui.price.perMonthLong")}`:e.priceLabel;(0,Se.useLayoutEffect)(()=>{if(p===s)return;let L=u.current,_=()=>{g.current=L.contains(document.activeElement),m(s)};if(fe()||!L.animate)return _();let k=L.animate([Ho(0),Ho(90)],Sc),N=setTimeout(_,Sc.duration);return()=>{clearTimeout(N),k.cancel()}},[s,p]),(0,Se.useLayoutEffect)(()=>{if(f.current){f.current=!1;return}g.current&&(p?d.current:u.current.querySelector(".ob-preco__acao button"))?.focus({preventScroll:!0}),fe()||u.current.animate?.([Ho(-90),Ho(0)],sf)},[p]),(0,Se.useLayoutEffect)(()=>{u.current.inert=l},[l]);let M=[h&&h.total>0&&y(h.anual?"aui.price.billedYear":"aui.price.billedMonth"),e.seats&&y("aui.price.seatsCount",{count:i}),h?x(h.total)+b:e.priceLabel].filter(Boolean).join(" \xB7 "),E={plan:e.id,period:h?.anual?"year":"month",seats:e.seats?i:void 0,total:h?.total};return(0,ce.jsxs)("div",{ref:u,className:"ob-preco","data-verso":p||void 0,"data-destaque":e.featured||void 0,children:[(0,ce.jsxs)("div",{className:"ob-preco__face",children:[(0,ce.jsxs)("div",{className:"ob-preco__topo",children:[e.icon!=null&&(0,ce.jsx)("span",{className:"ob-tile ob-preco__icone","aria-hidden":"true",children:typeof e.icon=="string"?(0,ce.jsx)(Qn,{nome:e.icon}):e.icon}),(0,ce.jsxs)("div",{className:"ob-preco__nome",children:[(0,ce.jsxs)("div",{className:"ob-preco__titulo",children:[(0,ce.jsx)("h3",{children:e.name}),e.badge!=null&&(0,ce.jsx)(Pa,{tone:"info",children:e.badge})]}),e.description!=null&&(0,ce.jsx)("p",{children:e.description})]})]}),(0,ce.jsxs)("div",{className:"ob-preco__quanto",children:[h?(0,ce.jsxs)("p",{className:"ob-preco__conta",children:[(0,ce.jsx)("span",{className:"ob-oculto",children:T}),(0,ce.jsxs)("span",{className:"ob-preco__numero","aria-hidden":"true",children:[(0,ce.jsx)(of,{valor:h.total,moeda:t}),(0,ce.jsx)("span",{className:"ob-preco__por",children:b})]}),h.desconto>0&&(0,ce.jsx)(Pa,{tone:"info",className:"ob-preco__desconto",children:y("aui.price.save",{percent:ye(h.desconto,{style:"percent",maximumFractionDigits:0})})})]}):(0,ce.jsx)("p",{className:"ob-preco__conta",children:(0,ce.jsx)("span",{className:"ob-preco__combinar",children:e.priceLabel})}),(0,ce.jsx)("p",{className:"ob-preco__nota",children:e.note??(h&&h.total>0?[y(h.anual?"aui.price.billedYear":"aui.price.billedMonth"),h.economia>0&&y("aui.price.saves",{amount:x(h.economia)})].filter(Boolean).join(" \xB7 "):null)})]}),(0,ce.jsxs)("div",{className:"ob-preco__meio",children:[e.seats&&(0,ce.jsx)(nf,{plano:e,valor:i,muda:o,preco:T}),e.text!=null&&(0,ce.jsx)("p",{children:e.text})]}),(0,ce.jsx)("ul",{className:"ob-preco__tem",children:e.features?.map((L,_)=>(0,ce.jsxs)("li",{style:{"--i":_},children:[(0,ce.jsx)("span",{className:"ob-preco__marca",children:(0,ce.jsx)(Qn,{nome:"check",size:12,strokeWidth:"3"})}),(0,ce.jsx)("span",{children:L})]},_))}),(0,ce.jsx)("div",{className:"ob-preco__acao",children:e.action??(0,ce.jsx)(Ve,{variant:e.featured?"primary":"secondary",size:"lg",loading:n,onClick:()=>r(E),children:e.chooseLabel??y("aui.price.choose",{plan:e.name})})})]}),(0,ce.jsxs)("div",{className:"ob-preco__face ob-preco__face--verso",children:[(0,ce.jsxs)("div",{className:"ob-preco__fim",children:[(0,ce.jsx)(rf,{aberto:p}),(0,ce.jsx)("h3",{ref:d,tabIndex:-1,children:c?.title??y("aui.price.welcome",{plan:e.name})}),(0,ce.jsx)("p",{children:c?.text??M})]}),(0,ce.jsx)("div",{className:"ob-preco__acao",children:(0,ce.jsx)(Ve,{variant:"secondary",size:"lg",onClick:()=>c.segue(E),children:c?.label??y("aui.price.back")})})]})]})}function Lc(e,t,a){let[i,o]=(0,Se.useState)(t),r=e??i;return[r,n=>{n!==r&&(o(n),a?.(n))}]}function zc({plans:e,currency:t,period:a,defaultPeriod:i="month",onPeriodChange:o,plan:r,defaultPlan:n,onPlanChange:s,onChoose:c,confirmation:l,layout:u="auto",className:d,style:p,"aria-label":m}){re();let[f,g]=Lc(a,i,o),[h,b]=Lc(r,n??(e.find(H=>H.featured)??e[0])?.id,s),[x,T]=(0,Se.useState)({}),[M,E]=(0,Se.useState)(null),[L,_]=(0,Se.useState)(null),[k,N]=(0,Se.useState)(null),A=(0,Se.useRef)(null),I=(0,Se.useRef)(null),w=(0,Se.useRef)(null),v=(0,Se.useRef)(!1),S=Math.max(0,e.findIndex(H=>H.id===h)),O=e.some(H=>H.price?.year!=null),C=H=>{let $=e[Math.max(0,Math.min(e.length-1,H))];$&&(b($.id),L!==null&&L!==$.id&&_(null))};(0,Se.useLayoutEffect)(()=>{let H=()=>N(getComputedStyle(I.current).getPropertyValue("--fila").trim()==="1"),$=new ResizeObserver(H);return H(),$.observe(A.current),()=>$.disconnect()},[u,e.length]);let P=async H=>{if(M===null){b(H.plan),E(H.plan);try{c&&await c(H)!==!1&&_(H.plan)}finally{E(null)}}},D=H=>{v.current=!1,!(k||!H.isPrimary||H.button!==0||H.target.closest(".ob-regua"))&&(w.current={id:H.pointerId,x:H.clientX,y:H.clientY,passo:I.current.firstElementChild.offsetWidth*.8*(Gt(Ke())?-1:1),anda:!1,quanto:0,v:0,ux:H.clientX,ut:H.timeStamp})},B=H=>{let $=w.current,Y=I.current;if(!$||$.id!==H.pointerId)return;let R=H.clientX-$.x;if(!$.anda){if(Math.abs(H.clientY-$.y)>10&&Math.abs(R)<10){w.current=null;return}if(Math.abs(R)<8)return;$.anda=v.current=!0,Y.dataset.arrasta="",H.currentTarget.setPointerCapture(H.pointerId)}H.timeStamp>$.ut&&($.v=(H.clientX-$.ux)/(H.timeStamp-$.ut),$.ux=H.clientX,$.ut=H.timeStamp);let W=R/$.passo,ee=W>0?S:e.length-1-S;Math.abs(W)>ee&&(W=Math.sign(W)*(ee+(Math.abs(W)-ee)*.22)),$.quanto=W,Y.style.setProperty("--arrasto",W.toFixed(4))},q=H=>{let $=w.current,Y=I.current;if(!$||$.id!==H.pointerId||(w.current=null,!$.anda))return;delete Y.dataset.arrasta,Y.style.setProperty("--arrasto","0");let R=H.timeStamp-$.ut<80?$.v*Math.sign($.passo):0,W=Math.round($.quanto)||(Math.abs($.quanto)>.25||Math.abs(R)>.35?Math.sign($.quanto):0);H.type==="pointerup"&&W&&C(S-W)},V=H=>{let $={ArrowRight:1,ArrowLeft:-1}[H.key]*(Gt(Ke())?-1:1),Y=H.key==="Home"?0:H.key==="End"?e.length-1:S+$;Number.isNaN(Y)||!e[Y]||(H.preventDefault(),C(Y),H.currentTarget.children[Y].focus())},j=H=>{l?.onContinue?l.onContinue(H):_(null)};return(0,ce.jsxs)("section",{ref:A,className:ef("ob-precos",d),style:p,"data-layout":u,"data-planos":e.length,"aria-label":m??y("aui.price.plans"),children:[O&&(0,ce.jsx)("div",{className:"ob-precos__periodo",children:(0,ce.jsx)(Pi,{"aria-label":y("aui.price.period"),variant:"tray",size:"md",value:f,onChange:g,options:[{value:"month",label:y("aui.price.month")},{value:"year",label:y("aui.price.year")}]})}),(0,ce.jsx)("div",{className:"ob-precos__palco",onPointerDown:D,onPointerMove:B,onPointerUp:q,onPointerCancel:q,onClickCapture:H=>{v.current&&(v.current=!1,H.preventDefault(),H.stopPropagation())},children:(0,ce.jsx)("ul",{ref:I,className:"ob-precos__trilho",children:e.map((H,$)=>(0,ce.jsx)("li",{className:"ob-precos__item","data-frente":$===S||void 0,style:{"--d":$-S,zIndex:e.length-Math.abs($-S)},onClick:k===!1&&$!==S?()=>C($):void 0,children:(0,ce.jsx)(cf,{plano:H,moeda:t,periodo:f,pessoas:x[H.id]??H.seats?.defaultValue??H.seats?.min??1,mudaPessoas:Y=>T(R=>({...R,[H.id]:Y})),escolhe:P,ocupado:M===H.id,verso:L===H.id,confirma:{...l,segue:j},fundo:k===!1&&$!==S})},H.id))})}),e.length>1&&(0,ce.jsx)("div",{className:"ob-precos__pontos",role:"group","aria-label":y("aui.price.plans"),onKeyDown:V,children:e.map((H,$)=>(0,ce.jsx)("button",{type:"button","aria-label":y("aui.price.go",{plan:H.name}),"aria-current":$===S||void 0,onClick:()=>C($),children:(0,ce.jsx)("i",{})},H.id))})]})}var Pc=F(le(),1);var it=e=>typeof e=="number"&&Number.isFinite(e),ia=e=>ye(e,e!==0&&Math.abs(e)<.01?{maximumSignificantDigits:3}:void 0);function no(e,t){return t==="%"?ye(e/100,{style:"percent",maximumFractionDigits:2}):ia(e)+(t?" "+t:"")}var Ye=F(U(),1),lf=({rumo:e})=>(0,Ye.jsx)("svg",{className:"ob-indicador__sinal",viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:ct[e==="same"?"minus":"arrow-right"]()}),Jn=({espera:e,largura:t,altura:a,children:i,...o})=>(0,Ye.jsxs)("div",{...o,"data-espera":e||void 0,children:[e?(0,Ye.jsx)("div",{className:"ob-indicador__guarda",children:i}):i,e&&(0,Ye.jsx)(Ln,{className:"ob-indicador__esqueleto",width:t,height:a,"aria-hidden":"true"})]});function Ic({label:e,value:t,change:a,changeUnit:i,period:o,betterWhen:r="higher",chart:n,footer:s,loading:c=!1,className:l,...u}){re();let d=(0,Pc.useId)(),p=t==null||t===""||Number.isNaN(t),m=p?"\u2013":typeof t=="number"?ia(t):String(t),f=m.length>15?"pequeno":m.length>9?"medio":void 0,g=it(a),h=!g||a===0?"same":a>0?"up":"down",b=h==="same"?"neutro":h==="up"==(r!=="lower")?"bom":"ruim",x=g||c&&(a!==void 0||o!=null),T=g||c?no(Math.abs(g?a:10),i):"",M=g&&a===0;return(0,Ye.jsxs)("div",{...u,className:["ob-indicador",l].filter(Boolean).join(" "),role:"group","aria-labelledby":d,children:[(0,Ye.jsx)("p",{id:d,className:"ob-indicador__rotulo",children:e}),c&&(0,Ye.jsx)("span",{className:"ob-sr",role:"status",children:y("aui.loading")}),(0,Ye.jsx)(Jn,{espera:c,largura:"min(96px, 60%)",altura:24,className:"ob-indicador__valor","data-tamanho":f,children:p?(0,Ye.jsxs)(Ye.Fragment,{children:[(0,Ye.jsx)("span",{"aria-hidden":"true",children:m}),(0,Ye.jsx)("span",{className:"ob-sr",children:y("aui.noValue")})]}):m}),x&&(0,Ye.jsxs)(Jn,{espera:c,largura:"min(150px, 80%)",altura:12,className:"ob-indicador__linha",children:[(0,Ye.jsxs)("span",{className:"ob-indicador__mudanca","data-tom":b,"data-rumo":h,children:[(0,Ye.jsx)(lf,{rumo:h}),M?y("aui.change.same"):(0,Ye.jsxs)(Ye.Fragment,{children:[(0,Ye.jsx)("span",{"aria-hidden":"true",children:T}),(0,Ye.jsx)("span",{className:"ob-sr",children:y("aui.change."+h,{amount:T})})]})]}),o!=null&&(0,Ye.jsxs)(Ye.Fragment,{children:[" ",(0,Ye.jsx)("span",{children:o})]})]}),n!=null&&(0,Ye.jsx)(Jn,{espera:c,largura:"100%",altura:10,className:"ob-indicador__grafico",children:n}),s!=null&&(0,Ye.jsx)("div",{className:"ob-indicador__pe",children:s})]})}var Bc=F(le(),1);var Te=F(U(),1),uf=200,df=48,pf=5,mf={p:200,m:380,g:620},ff=7,hf=140,gf=14;function bf(e){let t=Math.min(...e),a=Math.max(...e);if(t===a){let l=Math.abs(t)>=1?Math.max(1,Math.abs(t)*.1):Math.abs(t)||1;t=t>=0?Math.max(0,t-l):t-l,a+=l}let i=l=>Number(l.toPrecision(15)),o=i((a-t)/3),r=10**Math.floor(Math.log10(o)),n=[1,2,5,10].map(l=>i(l*r)).find(l=>l>=o)??10*r;e.every(Number.isInteger)&&(n=Math.max(1,n));let s=Math.floor(i(t/n)),c=Math.ceil(i(a/n));return Array.from({length:c-s+1},(l,u)=>i((s+u)*n))}function vf(e,t){if(t==="%")return e.map(a=>no(a,"%"));if(Math.max(...e.map(Math.abs))>=1e4){let a=e.map(i=>ye(i,{notation:"compact",maximumFractionDigits:2}));if(new Set(a).size===a.length)return a}return e.map(a=>ye(a,{maximumFractionDigits:20}))}function xf(e){let t=Math.max(...e.map(i=>String(i).length)),a=Math.min(hf,t*ff);return Object.entries(mf).map(([i,o])=>[i,Math.max(1,Math.ceil((a+gf)*(e.length-1)/(o-a)))])}function Dc(e){let t=[];return e.forEach((a,i)=>{a!==null&&(i>0&&e[i-1]!==null?t.at(-1).push(i):t.push([i]))}),t}function Fc({label:e,labels:t,current:a,previous:i,currentLabel:o,previousLabel:r,unit:n,height:s,compact:c=!1,initialPoint:l,className:u,...d}){re();let[p,m]=(0,Bc.useState)(null),f=t.length,g=s??(c?df:uf),h=R=>t.map((W,ee)=>it(R?.[ee])?R[ee]:null),b=[{nome:o??y("aui.trend.current"),tipo:"atual",valores:h(a)}];i&&b.push({nome:r??y("aui.trend.previous"),tipo:"anterior",valores:h(i)});let x=b.flatMap(R=>R.valores).filter(R=>R!==null),T=["ob-grafico",c&&"ob-grafico--mini",u].filter(Boolean).join(" ");if(!x.length)return(0,Te.jsx)("div",{...d,className:T,role:"group","aria-label":e,children:(0,Te.jsx)("p",{className:"ob-grafico__vazio",style:{height:g},children:y("aui.trend.empty")})});let M=c?[]:bf(x),E=c?[]:vf(M,n),L=c?Math.min(...x):M[0],_=c?Math.max(...x):M.at(-1),k=c?pf:0,N=R=>f===1?50:Number((R/(f-1)*100).toFixed(3)),A=R=>Number((_===L?g/2:k+(_-R)/(_-L)*(g-k*2)).toFixed(2)),I=Number.isInteger(l)&&l>=0&&l<f?l:null,w=p!==null&&p<f,v=w?p:I,S=I??t.findLastIndex((R,W)=>b.some(ee=>ee.valores[W]!==null)),O=(R,W)=>R.valores[W]===null?y("aui.noValue"):no(R.valores[W],n),C=v??S,P=`${t[C]}: `+b.map(R=>(b.length>1?R.nome+" ":"")+O(R,C)).join(", "),D=R=>{let W=R.currentTarget.getBoundingClientRect();W.width&&m(Math.max(0,Math.min(f-1,Math.round((R.clientX-W.left)/W.width*(f-1)))))},B=R=>{if(!(R.altKey||R.ctrlKey||R.metaKey)){if(R.key==="Escape"){if(!w)return;m(null),R.stopPropagation()}else{let W={ArrowRight:C+1,ArrowUp:C+1,ArrowLeft:C-1,ArrowDown:C-1,Home:0,End:f-1}[R.key];if(W===void 0)return;m(Math.max(0,Math.min(f-1,W)))}R.preventDefault()}},q=v===null?[]:b.map(R=>R.valores[v]).filter(R=>R!==null).map(A),V=q.length?Math.min(...q):g/2,j=q.length?Math.max(...q):g/2,H=R=>({left:N(R)+"%","--desliza":-N(R)+"%"}),$=V>=g-j?{bottom:g-V+14}:{top:j+14},Y=c?[]:xf(t);return(0,Te.jsxs)("div",{...d,className:T,children:[!c&&b.length>1&&(0,Te.jsx)("div",{className:"ob-grafico__legenda","aria-hidden":"true",children:b.map(R=>(0,Te.jsxs)("span",{children:[(0,Te.jsx)("i",{className:"ob-grafico__amostra","data-serie":R.tipo}),R.nome]},R.tipo))}),(0,Te.jsxs)("div",{className:"ob-grafico__corpo",children:[!c&&(0,Te.jsx)("div",{className:"ob-grafico__valores","aria-hidden":"true",style:{height:g},children:M.map((R,W)=>(0,Te.jsx)("span",{style:{top:A(R)},suppressHydrationWarning:!0,children:E[W]},R))}),(0,Te.jsxs)("div",{className:"ob-grafico__area","data-mexendo":w||void 0,style:{height:g},tabIndex:0,role:"slider","aria-label":e,"aria-orientation":"horizontal","aria-valuemin":1,"aria-valuemax":f,"aria-valuenow":C+1,"aria-valuetext":P,onPointerMove:D,onPointerDown:D,onPointerLeave:R=>{R.pointerType!=="touch"&&m(null)},onFocus:()=>m(R=>R??S),onBlur:()=>m(null),onKeyDown:B,children:[M.map(R=>(0,Te.jsx)("span",{className:"ob-grafico__apoio","data-zero":R===0&&L<0||void 0,style:{top:A(R)}},R)),v!==null&&(w||!c)&&(0,Te.jsx)("span",{className:"ob-grafico__guia",style:{left:N(v)+"%"}}),(0,Te.jsx)("svg",{className:"ob-grafico__linhas",viewBox:`0 0 100 ${g}`,preserveAspectRatio:"none","aria-hidden":"true",focusable:"false",children:[...b].reverse().map(R=>(0,Te.jsx)("path",{"data-serie":R.tipo,vectorEffect:"non-scaling-stroke",d:Dc(R.valores).filter(W=>W.length>1).map(W=>"M"+W.map(ee=>`${N(ee)} ${A(R.valores[ee])}`).join("L")).join("")},R.tipo))}),[...b].reverse().flatMap(R=>Dc(R.valores).filter(W=>W.length===1).map(([W])=>(0,Te.jsx)("span",{className:"ob-grafico__ponto","data-serie":R.tipo,style:{left:N(W)+"%",top:A(R.valores[W])}},R.tipo+W))),v!==null&&[...b].reverse().map(R=>R.valores[v]!==null&&(0,Te.jsx)("span",{className:"ob-grafico__ponto","data-marcado":"","data-serie":R.tipo,style:{left:N(v)+"%",top:A(R.valores[v])}},R.tipo)),v!==null&&(w||!c)&&(0,Te.jsxs)("div",{className:"ob-grafico__etiqueta","aria-hidden":"true",style:{...H(v),...$},children:[(0,Te.jsx)("span",{className:"ob-grafico__quando",children:t[v]}),b.map(R=>(0,Te.jsxs)("span",{className:"ob-grafico__par",children:[b.length>1&&(0,Te.jsxs)("span",{className:"ob-grafico__nome",children:[(0,Te.jsx)("i",{className:"ob-grafico__amostra","data-serie":R.tipo}),R.nome]}),(0,Te.jsx)("strong",{children:O(R,v)})]},R.tipo))]})]}),!c&&(0,Te.jsx)("div",{className:"ob-grafico__datas","aria-hidden":"true",children:t.map((R,W)=>{let ee=Y.filter(([,Q])=>(f-1-W)%Q===0).map(([Q])=>Q).join(" ");return ee&&(0,Te.jsx)("span",{"data-cabe":ee,style:H(W),children:R},W)})})]}),(0,Te.jsx)("div",{className:"ob-sr",children:(0,Te.jsxs)("table",{children:[(0,Te.jsx)("caption",{children:e}),(0,Te.jsx)("thead",{children:(0,Te.jsxs)("tr",{children:[(0,Te.jsx)("td",{}),b.map(R=>(0,Te.jsx)("th",{scope:"col",children:R.nome},R.tipo))]})}),(0,Te.jsx)("tbody",{children:t.map((R,W)=>(0,Te.jsxs)("tr",{children:[(0,Te.jsx)("th",{scope:"row",children:R}),b.map(ee=>(0,Te.jsx)("td",{children:O(ee,W)},ee.tipo))]},W))})]})})]})}var qo=F(le(),1);var et=F(U(),1),Bi=240,Oo=96,yf=1.25,ro=(e,t)=>{let a=e*Math.PI/180;return[120+t*Math.sin(a),120-t*Math.cos(a)].map(i=>i.toFixed(2))},_f=`M${ro(-Bi/2,Oo).join(" ")}A${Oo} ${Oo} 0 1 1 ${ro(Bi/2,Oo).join(" ")}`,wf=[["s",3,"shade"],["l",-3,"light"]],kf=({id:e})=>(0,et.jsxs)("filter",{id:e,x:"-10%",y:"-10%",width:"120%",height:"120%",colorInterpolationFilters:"sRGB",children:[wf.map(([t,a,i])=>[(0,et.jsx)("feFlood",{style:{floodColor:`var(--color-relief-${i})`},result:t},t),(0,et.jsx)("feComposite",{in:t,in2:"SourceAlpha",operator:"out",result:t+1},t+1),(0,et.jsx)("feGaussianBlur",{in:t+1,stdDeviation:"3",result:t+2},t+2),(0,et.jsx)("feOffset",{in:t+2,dx:a,dy:a,result:t+3},t+3),(0,et.jsx)("feComposite",{in:t+3,in2:"SourceAlpha",operator:"in",result:t+4},t+4)]),(0,et.jsxs)("feMerge",{children:[(0,et.jsx)("feMergeNode",{in:"SourceGraphic"}),(0,et.jsx)("feMergeNode",{in:"s4"}),(0,et.jsx)("feMergeNode",{in:"l4"})]})]}),Nf=(e,t)=>{let a=Number((e/t*100).toPrecision(12));return e<t?Math.min(99,Math.round(a)):Math.floor(a)};function Hc({value:e,goal:t,max:a,label:i,goalLabel:o,format:r=ia,className:n,...s}){re();let c=(0,qo.useRef)(null),l="ob-meta"+(0,qo.useId)().replace(/\W/g,""),u=it(e),d=it(t)&&t>0?t:null,p=Math.max(d??0,it(a)?a:(d??(u?Math.abs(e):0))*yf)||1,m=u?Math.max(0,Math.min(1,e/p)):0,f=Ii(u?e:null);Za(c,m*Bi/360,A=>({raio:A.clientWidth*.4,grosso:A.clientWidth*.021,centro:A.clientWidth/2}),{comeco:-Bi/2});let g=A=>y("aui.goal.of",{percent:ye(Nf(A,d)/100,{style:"percent",maximumFractionDigits:0})}),h=!u||!d?null:e===d?y("aui.goal.met"):e<d?y("aui.goal.left",{count:d-e,amount:r(d-e)}):y("aui.goal.over",{amount:r(e-d)}),b=u?String(r(e)):"\u2014",x=-Bi/2+Bi*(d??0)/p,[T,M]=ro(x,115),E=Math.sin(x*Math.PI/180),[L,_]=ro(x,85),[k,N]=ro(x,107);return(0,et.jsxs)("div",{...s,className:["ob-meta",n].filter(Boolean).join(" "),role:"meter","aria-label":i,"aria-valuemin":0,"aria-valuemax":p,"aria-valuenow":u?Math.max(0,Math.min(p,e)):0,"aria-valuetext":u?[b,d&&g(e),h].filter(Boolean).join(", "):y("aui.noValue"),children:[(0,et.jsxs)("div",{className:"ob-meta__arco",style:{"--letras":b.length},children:[(0,et.jsxs)("svg",{viewBox:"0 0 240 196","aria-hidden":"true",focusable:"false",children:[(0,et.jsx)(kf,{id:l}),(0,et.jsx)("path",{d:_f,filter:`url(#${l})`})]}),(0,et.jsx)("span",{ref:c,className:"ob-meta__traco"}),d&&(0,et.jsx)("svg",{viewBox:"0 0 240 196","aria-hidden":"true",focusable:"false",children:(0,et.jsx)("line",{x1:L,y1:_,x2:k,y2:N})}),d&&(0,et.jsx)("small",{className:"ob-meta__nome","data-lado":E>.35?"fim":E<-.35?"comeco":void 0,style:{left:T/240*100+"%",top:M/196*100+"%"},children:o??y("aui.goal.name")}),(0,et.jsxs)("span",{className:"ob-meta__meio",children:[(0,et.jsx)("strong",{children:f===null||!u?b:r(f)}),u&&d&&(0,et.jsx)("span",{children:g(f??e)})]})]}),h&&(0,et.jsx)("p",{className:"ob-meta__falta",children:h})]})}var ti=F(le(),1);var oa=F(U(),1),Mf=e=>[...e].sort((t,a)=>(it(a.value)?a.value:-1/0)-(it(t.value)?t.value:-1/0)||0);function Cf({item:e,topo:t,primeiro:a,format:i}){let o=(0,ti.useRef)(null),r=it(e.value),n=Ii(r?e.value:null);return Za(o,r&&t>0?Math.max(0,e.value/t):0,s=>({comprimento:s.clientWidth,alto:s.clientHeight,grosso:4,borda:s.clientHeight/2})),(0,oa.jsxs)("li",{"data-id":e.id,"data-primeiro":a||void 0,children:[(0,oa.jsx)("span",{className:"ob-ranking__nome",children:e.label}),(0,oa.jsx)("span",{ref:o,className:"ob-ranking__sulco","aria-hidden":"true"}),(0,oa.jsx)("b",{className:"ob-ranking__valor",children:r?i(n??e.value):(0,oa.jsxs)(oa.Fragment,{children:[(0,oa.jsx)("span",{"aria-hidden":"true",children:"\u2014"}),(0,oa.jsx)("span",{className:"ob-sr",children:y("aui.noValue")})]})})]})}function Oc({items:e,label:t,format:a=ia,className:i,...o}){re();let r=(0,ti.useRef)(null),n=(0,ti.useRef)(new Map),s=(0,ti.useRef)(new Map),c=Mf(e),l=it(c[0]?.value)?c[0].value:0,u=JSON.stringify(c.map(d=>d.id));return(0,ti.useLayoutEffect)(()=>{let d=n.current,p=new Map;for(let m of r.current.children){let f=m.dataset.id,g=m.offsetTop;if(p.set(f,g),!d.has(f)||fe()||typeof m.animate!="function")continue;let h=parseFloat(getComputedStyle(m).translate.split(" ")[1])||0,b=d.get(f)+h-g;s.current.get(f)?.cancel(),Math.abs(b)>.5&&s.current.set(f,m.animate([{translate:`0 ${b}px`},{translate:"0 0"}],{duration:Fn,easing:"cubic-bezier(0.5, 0, 0.2, 1)"}))}n.current=p},[u]),(0,ti.useLayoutEffect)(()=>{let d=new ResizeObserver(()=>{n.current=new Map([...r.current.children].map(p=>[p.dataset.id,p.offsetTop]))});return d.observe(r.current),()=>d.disconnect()},[]),(0,oa.jsx)("ol",{...o,ref:r,role:"list","aria-label":t,className:["ob-ranking",i].filter(Boolean).join(" "),children:c.map((d,p)=>(0,oa.jsx)(Cf,{item:d,topo:l,primeiro:p===0&&l>0,format:a},d.id))})}var xt=F(U(),1);function Ef(e){let t=e.slice(1).map((i,o)=>it(i)&&it(e[o])&&e[o]>0?i/e[o]:null),a=Math.min(...t.filter(i=>i!==null));return{taxas:t,pior:a<1?t.indexOf(a):-1}}function Tf({etapa:e,topo:t,taxa:a,pior:i,format:o}){let r=it(e.value),n=Ii(r?e.value:null),s=a==null?null:ye(a,{style:"percent",maximumFractionDigits:0});return(0,xt.jsxs)("li",{children:[(0,xt.jsx)("strong",{children:r?o(n??e.value):(0,xt.jsxs)(xt.Fragment,{children:[(0,xt.jsx)("span",{"aria-hidden":"true",children:"\u2014"}),(0,xt.jsx)("span",{className:"ob-sr",children:y("aui.noValue")})]})}),(0,xt.jsx)("span",{className:"ob-funil__tubo","data-vazio":!(r&&e.value>0)||void 0,style:{"--parte":r&&t>0?Math.max(0,e.value/t):0},"aria-hidden":"true",children:(0,xt.jsx)("i",{})}),(0,xt.jsx)("span",{className:"ob-funil__nome",children:e.label}),s&&(0,xt.jsxs)("span",{className:"ob-funil__passa","data-pior":i||void 0,children:[(0,xt.jsx)("span",{"aria-hidden":"true",children:s}),(0,xt.jsx)("span",{className:"ob-sr",children:y("aui.funnel.pass",{percent:s})})]})]})}function qc({stages:e,label:t,format:a=ia,unit:i,className:o,...r}){re();let n=e.map(p=>p.value),{taxas:s,pior:c}=Ef(n),l=Math.max(0,...n.filter(it)),u=c<0?0:n[c]-n[c+1],d=typeof i=="function"?i(u):i;return(0,xt.jsxs)("div",{...r,className:["ob-funil",o].filter(Boolean).join(" "),role:"group","aria-label":t,children:[(0,xt.jsx)("ol",{role:"list",style:{"--etapas":e.length},children:e.map((p,m)=>(0,xt.jsx)(Tf,{etapa:p,topo:l,taxa:s[m],pior:m===c,format:a},p.id??m))}),c>=0&&(0,xt.jsxs)("p",{children:[y("aui.funnel.loss")," ",(0,xt.jsx)("b",{children:y("aui.funnel.step",{from:e[c].label,to:e[c+1].label})}),", ",a(u),d?" "+d:""]})]})}var Pt=F(le(),1);var Ue=F(U(),1);function $c({onAsk:e,onApply:t,onUndo:a,onDiscard:i,suggestions:o=[],onDictate:r,dictating:n=!1,value:s,defaultValue:c="",onChange:l,label:u,placeholder:d,disabled:p=!1,className:m,style:f,ref:g,...h}){re();let[b,x]=(0,Pt.useState)(c),T=s??b,[M,E]=(0,Pt.useState)("livre"),[L,_]=(0,Pt.useState)(null),[k,N]=(0,Pt.useState)(!1),[A,I]=(0,Pt.useState)(!1),w=(0,Pt.useRef)(null),v=(0,Pt.useRef)(null),S=(0,Pt.useRef)(null),O=(0,Pt.useRef)(null),C=(0,Pt.useRef)(null),P=(0,Pt.useId)(),D=G=>{s===void 0&&x(G),l?.(G)},B=()=>{O.current?.abort(),O.current=null},q=(G,he=null)=>{E(G),_(he),I(!1)};(0,Pt.useEffect)(()=>B,[]),(0,Pt.useEffect)(()=>{C.current?.current?.focus({preventScroll:!0}),C.current=null},[M]);let V=async G=>{if(!G.trim()||k)return;B();let he=O.current=new AbortController;q("pensa");try{let Xe=await e(G.trim(),{signal:he.signal});if(he.signal.aborted)return;typeof Xe=="string"?q("texto",{answer:Xe}):Xe?.changes?.length?q("confere",Xe):q("texto",{answer:Xe?.answer??y("aui.ask.nothing")})}catch{he.signal.aborted||q("texto",{answer:y("aui.ask.failed")})}},j=async(G,he)=>{if(!k){N(!0),I(!1);try{await G?.(L),he()}catch{I(!0)}finally{N(!1)}}},H=()=>j(t,()=>{C.current=a?S:w,D(""),q("feito",L)}),$=()=>j(a,()=>{C.current=w,q("livre")}),Y=()=>{k||(C.current=w,i?.(L),q("livre"))},R=G=>{G.key!=="Escape"||M!=="pensa"&&M!=="confere"||k||(G.preventDefault(),G.stopPropagation(),M==="confere"?Y():(B(),q("livre")))},W=L?.changes??[],ee=L?.done??y("aui.ask.done"),Q=p||!T.trim()||M==="pensa",te=A?y("aui.ask.failed"):M==="pensa"?y("aui.ask.thinking"):M==="texto"?L.answer:M==="feito"?ee:M==="confere"?[y("aui.ask.review"),...W.map(G=>`${G.label}: ${G.from!=null?G.from+" "+y("aui.ask.becomes")+" ":""}${G.to}`)].join(". "):"";return(0,Ue.jsxs)("div",{className:["ob-pede",m].filter(Boolean).join(" "),style:f,onKeyDown:R,children:[(0,Ue.jsx)("span",{className:"ob-sr",role:"status",children:te}),M==="confere"&&(0,Ue.jsxs)("div",{className:"ob-pede__muda",role:"group","aria-labelledby":P,children:[(0,Ue.jsx)("h3",{id:P,children:y("aui.ask.review")}),(0,Ue.jsx)("dl",{children:W.map((G,he)=>(0,Ue.jsxs)("div",{children:[(0,Ue.jsx)("dt",{children:G.label}),(0,Ue.jsxs)("dd",{children:[G.from!=null&&(0,Ue.jsxs)(Ue.Fragment,{children:[(0,Ue.jsx)("s",{children:G.from}),(0,Ue.jsxs)("span",{className:"ob-sr",children:[" ",y("aui.ask.becomes")," "]})]}),G.to]})]},G.id??he))}),A&&(0,Ue.jsx)("p",{children:y("aui.ask.failed")}),(0,Ue.jsxs)("div",{className:"ob-pede__botoes",children:[(0,Ue.jsx)(Ve,{size:"md",loading:k,onClick:H,children:y("aui.ask.apply")}),(0,Ue.jsx)(Ve,{size:"md",variant:"ghost",onClick:Y,children:y("aui.ask.discard")})]})]}),(M==="texto"||M==="feito")&&(0,Ue.jsxs)("div",{className:"ob-pede__resposta",children:[(0,Ue.jsx)("p",{children:A?y("aui.ask.failed"):M==="feito"?ee:L.answer}),M==="feito"&&a&&(0,Ue.jsx)(Ve,{ref:S,size:"sm",variant:"secondary",loading:k,onClick:$,children:y("aui.ask.undo")})]}),(0,Ue.jsxs)("form",{className:"ob-pede__campo",onSubmit:G=>{G.preventDefault(),Q||V(T)},children:[(0,Ue.jsx)(ue,{nome:"wand"}),(0,Ue.jsx)("input",{...h,disabled:p,ref:Di(w,g),type:"text",autoComplete:"off",enterKeyHint:"send","aria-label":u??y("aui.ask.label"),placeholder:d??y("aui.ask.placeholder"),value:T,onChange:G=>D(G.target.value)}),(0,Ue.jsx)(Po,{botao:v,rotulo:y("aui.ask.send"),vazio:!T.trim(),parado:Q,espera:M==="pensa",onDictate:r,dictating:n,disabled:p})]}),o.length>0&&M!=="confere"&&(0,Ue.jsx)("div",{className:"ob-pede__ideias",children:o.map(G=>(0,Ue.jsx)(Ve,{size:"sm",variant:"secondary",disabled:p,onClick:()=>{v.current.focus({preventScroll:!0}),D(G),V(G)},children:G},G))})]})}var na=F(le(),1);var tt=F(U(),1),so=64,Wo=104,Af=82,er=90,Sf=13,Lf=60,$o=30,tr=60,Rf=1.8,ir={idle:"aui.voice.start",listening:"aui.voice.stop",thinking:"aui.cancel",speaking:"aui.voice.hush"},Wc=["listening","thinking","speaking"],jc=e=>[Math.sin(e*2*Math.PI),-Math.cos(e*2*Math.PI)],Fi=e=>e.toFixed(2),ar=(e,t)=>{let[a,i]=jc(e/so);return[Fi(Wo+a*t),Fi(Wo+i*t)]},Vc=(e,t)=>{let[a,i]=ar(e,Af),[o,r]=ar(e,t);return{x1:a,y1:i,x2:o,y2:r}};function Uc(e,t,a,i=0){let o=.05+.15*e+.05*a,r=28,n=Array.from({length:r},(c,l)=>{let u=l/r,[d,p]=jc(u),m=(27+5*e)*(1-i)*(1+o*Math.sin(6*Math.PI*u+t*1.7)+o*.8*Math.sin(4*Math.PI*u-t*1.2));return[Wo+d*m,Wo+p*m]}),s=(c,l)=>Fi((c[0]+l[0])/2)+" "+Fi((c[1]+l[1])/2);return"M"+s(n[r-1],n[0])+n.map((c,l)=>"Q"+Fi(c[0])+" "+Fi(c[1])+" "+s(c,n[(l+1)%r])).join("")+"Z"}function zf(e,t){let a=typeof e=="function"?e():e;return it(a)?Math.min(1,Math.max(0,a)):.28+.14*Math.sin(t*2.6)}var Pf=e=>e.toque?.34*Math.sin(2*Math.PI*(1-e.toque))*e.toque:0;function If(e,t){let a=(t.listening+t.speaking)*t.voz,i=e.querySelectorAll(".ob-voz__viva");for(let o=0;o<so;o++){let r=.5+.5*Math.sin(o*.9+t.t*7)*Math.sin(o*.37-t.t*4),n=((t.t*.8-o/so)%1+1)%1,[s,c]=ar(o,er+Sf*a*r);i[o].setAttribute("x2",s),i[o].setAttribute("y2",c),i[o].style.opacity=Math.min(1,(t.listening+t.speaking)*(.35+.65*r)+t.thinking*Math.max(0,1-n/.32)).toFixed(3)}e.lastElementChild.setAttribute("d",Uc(a,t.t,t.thinking,Pf(t)))}function Df(e,t){let a=r=>{let n=Math.min(r*tr,t.som.length-1.001),s=Math.floor(n);return t.som[s]+(t.som[s+1]-t.som[s])*(n-s)},i=.5+.5*Math.sin(t.t*2.6),o=e.children;for(let r=0;r<$o;r++){let n=r/($o-1),s=Math.abs(n-.5),c=t.listening*a(($o-1-r)*.055)+t.speaking*a(s*1.6)*(1-.6*s)+t.thinking*.42*Math.exp(-(((n-i)/.12)**2));o[r].style.transform=`scaleY(${(.1+.9*Math.min(1,c)).toFixed(3)})`}}function Kc(e,t,a){let i=(0,na.useRef)(null),o=(0,na.useRef)(t),r=(0,na.useRef)(null);return(0,na.useEffect)(()=>{o.current=t}),(0,na.useEffect)(()=>{let n={t:1.2,voz:0,toque:0,listening:0,thinking:0,speaking:0,state:"idle",som:new Array(Math.ceil(Rf*tr)).fill(0)},s=0,c=0,l=0,u=d=>{let p=c?Math.min(.05,(d-c)/1e3):0,m=zf(o.current,n.t);for(c=d,n.t+=p,n.voz+=(m-n.voz)*Math.min(1,p*(m>n.voz?20:9)),l+=p*tr;l>=1;l--)n.som.pop(),n.som.unshift(n.voz);n.toque=Math.max(0,n.toque-p/.5);let f=n.toque>0;for(let g of Wc){let h=n.state===g?1:0;n[g]+=(h-n[g])*Math.min(1,p*7),Math.abs(h-n[g])<.004&&(n[g]=h),(h||n[g])&&(f=!0)}a(i.current,n),s=f?requestAnimationFrame(u):0,f||(n.voz=0,n.som.fill(0))};return r.current={vai(d){if(n.state=d,!fe())return this.liga();for(let p of Wc)n[p]=d===p?1:0;n.voz=.5,n.som.forEach((p,m)=>{n.som[m]=.25+.35*Math.abs(Math.sin(m*.21))}),a(i.current,n)},toca(){fe()||(n.toque=1,this.liga())},liga(){s||(c=0,s=requestAnimationFrame(u))}},()=>{cancelAnimationFrame(s),r.current=null}},[]),(0,na.useEffect)(()=>{r.current?.vai(e)},[e]),{alvo:i,toca:()=>r.current?.toca()}}function Gc(e,t,a){!fe()&&typeof e.animate=="function"&&e.animate([{offset:.3,transform:`scale(${t})`,boxShadow:`var(${a})`}],{duration:420,easing:"cubic-bezier(0.3, 0, 0.3, 1)"})}function Bf({espera:e,children:t}){let[a]=(0,na.useState)(e);return(0,tt.jsx)("span",{className:"ob-voz__palavra",style:{animationDelay:a+"ms"},children:t})}function Ff({texto:e}){let t=(0,na.useRef)(0),a=e.trim().split(/\s+/);return(0,na.useEffect)(()=>{t.current=a.length}),a.map((i,o)=>(0,tt.jsxs)("span",{children:[o?" ":"",(0,tt.jsx)(Bf,{espera:Math.max(0,o-t.current)*Lf,children:i})]},o))}function Yc(e){let t=ir[e]?e:"idle",[a,i]=(0,na.useState)({agora:t,n:0,mudou:!1});return a.agora!==t&&i({agora:t,n:a.n+(t==="listening"||t==="speaking"?1:0),mudou:!0}),{agora:t,vez:a.n,mudou:a.mudou}}function Xc({agora:e,vez:t,text:a,hint:i}){let o=typeof a=="string"?a.trim():"";return(0,tt.jsxs)("div",{className:"ob-voz__fala",children:[(0,tt.jsx)("span",{role:"status",children:(0,tt.jsx)(Pa,{tone:e==="idle"?"neutral":"info",dot:!0,children:y("aui.voice."+e)})}),(0,tt.jsx)("p",{"data-quieta":e==="idle"||e==="thinking"||void 0,children:o?(0,tt.jsx)(Ff,{texto:o},t):e==="idle"?i??y("aui.voice.hint"):null})]})}var Zc=(...e)=>e.filter(Boolean).join(" ");function Qc({state:e="idle",level:t,text:a,hint:i,disabled:o=!1,onClick:r,className:n,style:s,...c}){re();let{agora:l,vez:u}=Yc(e),{alvo:d,toca:p}=Kc(l,t,If);return(0,tt.jsxs)("div",{className:Zc("ob-voz",n),style:s,children:[(0,tt.jsx)("button",{type:"button","aria-label":y(ir[l]),...c,disabled:o,className:"ob-voz__botao","data-estado":l,onClick:m=>{Gc(m.currentTarget,.94,"--shadow-raised-sm"),p(),r?.(m)},children:(0,tt.jsxs)("svg",{ref:d,viewBox:"0 0 208 208","aria-hidden":"true",focusable:"false",children:[Array.from({length:so},(m,f)=>(0,tt.jsx)("line",{...Vc(f,er)},f)),Array.from({length:so},(m,f)=>(0,tt.jsx)("line",{className:"ob-voz__viva",...Vc(f,er),style:{opacity:0}},"v"+f)),(0,tt.jsx)("path",{d:Uc(0,1.2,0)})]})}),(0,tt.jsx)(Xc,{agora:l,vez:u,text:a,hint:i})]})}function Jc({state:e="idle",level:t,text:a,hint:i,disabled:o=!1,onClick:r,className:n,style:s,...c}){re();let{agora:l,vez:u,mudou:d}=Yc(e),{alvo:p}=Kc(l,t,Df),m=l==="idle";return(0,tt.jsxs)("div",{className:Zc("ob-voz ob-voz--fita",n),style:s,children:[(0,tt.jsxs)("div",{className:"ob-voz__fita","data-estado":l,"data-parada":o||void 0,children:[(0,tt.jsx)("button",{type:"button","aria-label":y(ir[l]),...c,disabled:o,onClick:f=>{Gc(f.currentTarget,.88,"--shadow-inset-sm"),r?.(f)},children:(0,tt.jsx)("span",{"data-entra":d||void 0,children:(0,tt.jsx)(ue,{nome:m?"mic":"square",size:20})},String(m))}),(0,tt.jsx)("div",{ref:p,className:"ob-voz__barras","aria-hidden":"true",children:Array.from({length:$o},(f,g)=>(0,tt.jsx)("i",{},g))})]}),(0,tt.jsx)(Xc,{agora:l,vez:u,text:a,hint:i})]})}var _t=F(le(),1);var yt=F(U(),1);function Hf({de:e,quem:t,nova:a,children:i}){let[o]=(0,_t.useState)(a);return(0,yt.jsxs)("div",{className:"ob-conversa__balao","data-de":e,"data-entra":o||void 0,children:[(0,yt.jsxs)("span",{className:"ob-sr",children:[t," "]}),i]})}function el({messages:e,onSend:t,waiting:a=!1,theirName:i,label:o,suggestions:r=[],onDictate:n,dictating:s=!1,value:c,defaultValue:l="",onChange:u,placeholder:d,disabled:p=!1,className:m,style:f,ref:g,...h}){re();let[b,x]=(0,_t.useState)(l),T=c??b,M=(0,_t.useRef)(T),[E,L]=(0,_t.useState)(!1),[_,k]=(0,_t.useState)(!1),[N,A]=(0,_t.useState)(!1),I=(0,_t.useRef)(null),w=(0,_t.useRef)(null),v=(0,_t.useRef)(null),S=(0,_t.useRef)(!1),O=(0,_t.useRef)(!0),C=(0,_t.useRef)(0),P=(0,_t.useRef)(null);(0,_t.useEffect)(()=>{M.current=T}),(0,_t.useEffect)(()=>A(!0),[]);let D=$=>{M.current=$,c===void 0&&x($),u?.($)},B=e.at(-1),q=e.length+"|"+(B?.id??"")+"|"+a;(0,_t.useLayoutEffect)(()=>{let $=I.current,Y=P.current!==null&&P.current!==q,R=Y&&B?.from==="me"&&P.current.split("|")[1]!==String(B.id);(O.current||R)&&(O.current=!0,$.scrollTo({top:$.scrollHeight,behavior:Y&&!fe()?"smooth":"auto"})),P.current=q});let V=$=>{let Y=$.currentTarget;Y.scrollHeight-Y.clientHeight-Y.scrollTop<24?O.current=!0:Y.scrollTop<C.current&&(O.current=!1),C.current=Y.scrollTop},j=async $=>{let Y=$.trim();if(!(!Y||S.current||p)){S.current=!0,k(!1),D("");try{let R=t(Y);typeof R?.then=="function"&&(L(!0),await R)}catch{D([Y,M.current].filter(Boolean).join(" ")),k(!0)}finally{S.current=!1,L(!1)}}},H=!T.trim();return(0,yt.jsxs)("div",{className:["ob-conversa",m].filter(Boolean).join(" "),style:f,children:[(0,yt.jsxs)("div",{ref:I,className:"ob-conversa__rola",role:"log","aria-label":o??y("aui.chat.label"),tabIndex:0,onScroll:V,children:[e.map($=>(0,yt.jsx)(Hf,{de:$.from,nova:N,quem:$.from==="me"?y("aui.chat.mine"):i?i+":":y("aui.chat.theirs"),children:$.text},$.id)),a&&(0,yt.jsxs)("div",{className:"ob-conversa__balao","data-de":"them","data-entra":N||void 0,children:[(0,yt.jsx)("span",{className:"ob-sr",children:y("aui.chat.waiting")}),(0,yt.jsxs)("span",{className:"ob-conversa__espera","aria-hidden":"true",children:[(0,yt.jsx)("i",{}),(0,yt.jsx)("i",{}),(0,yt.jsx)("i",{})]})]})]}),(0,yt.jsx)("span",{className:"ob-sr",role:"status",children:_?y("aui.chat.failed"):""}),(0,yt.jsx)(Ja,{erro:_?y("aui.chat.failed"):null,children:(0,yt.jsxs)("form",{className:"ob-pede__campo ob-conversa__campo",onSubmit:$=>{$.preventDefault(),!H&&(j(T),w.current.focus({preventScroll:!0}))},children:[(0,yt.jsx)("input",{...h,disabled:p,ref:Di(w,g),type:"text",autoComplete:"off",enterKeyHint:"send","aria-invalid":_||void 0,"aria-label":y("aui.chat.message"),placeholder:d??y("aui.chat.placeholder"),value:T,onChange:$=>{k(!1),D($.target.value)}}),(0,yt.jsx)(Po,{botao:v,rotulo:y("aui.chat.send"),vazio:H,parado:p||H||E,espera:E,onDictate:n,dictating:s,disabled:p})]})}),r.length>0&&(0,yt.jsx)("div",{className:"ob-pede__ideias",children:r.map($=>(0,yt.jsx)(Ve,{size:"sm",variant:"secondary",disabled:p,onClick:()=>{v.current.focus({preventScroll:!0}),j($)},children:$},$))})]})}var co=F(le(),1);var De=F(U(),1),or=4;function Ha(e){if(e instanceof Date)return Number.isNaN(e.getTime())?null:e.getHours()*60+e.getMinutes();let t=/^(\d{1,2}):(\d{2})$/.exec(e??"");return t&&t[1]<24&&t[2]<60?t[1]*60+ +t[2]:null}var tl=(e,t)=>ye(e,{style:"unit",unit:t,unitDisplay:"short"}),Vo=e=>[e>=60&&tl(Math.floor(e/60),"hour"),(e%60>0||e<60)&&tl(e%60,"minute")].filter(Boolean).join(" ");function Of(e,t){let a=e.map(n=>({...n,min:Ha(n.time)})).sort((n,s)=>(n.min??1/0)-(s.min??1/0)||0),i=n=>t!==null&&n.min!==null&&n.min<=t,o=t===null?-1:a.findIndex(n=>n.min!==null&&n.min>t),r=Math.max(0,Math.min((o<0?t===null?0:a.length:o)-1,a.length-or));return a.map((n,s)=>({...n,passou:i(n),proximo:s===o})).slice(r,r+or)}var qf=e=>new Intl.DateTimeFormat(Ke(),{hour:"numeric",minute:"2-digit",timeZone:"UTC"}).formatToParts(new Date(Date.UTC(2e3,0,1,0,e)));function Ua(e,t,a){let i=Ha(e);if(i===null||t)return t&&i!==null?t(e):e;let o=qf(i);if(!a)return o.map(s=>s.value).join("");let r=o.filter(s=>s.type!=="dayPeriod").map(s=>s.value).join("").trim(),n=o.find(s=>s.type==="dayPeriod")?.value;return n?(0,De.jsxs)(De.Fragment,{children:[(0,De.jsx)("span",{children:r})," ",(0,De.jsx)("small",{children:n})]}):r}function $f({time:e,format:t}){let[a,i]=(0,co.useState)({time:e,n:0});a.time!==e&&i({time:e,n:a.n+1});let o=Ha(e);return(0,De.jsx)("time",{className:"ob-dia__hora","data-muda":a.n>0||void 0,dateTime:o===null?void 0:String(Math.floor(o/60)).padStart(2,"0")+":"+String(o%60).padStart(2,"0"),children:Ua(e,t,!0)},a.n)}function al({items:e=[],now:t,label:a,doneText:i,loading:o=!1,format:r,className:n,...s}){re();let[c,l]=(0,co.useState)(null),u=t!==void 0;(0,co.useEffect)(()=>{if(u)return;let x=()=>l(Ha(new Date)),T=setInterval(x,1e4);return x(),()=>clearInterval(T)},[u]);let d=u?Ha(t):c,p=o?[]:Of(e,d),m=p.find(x=>x.was!=null&&!x.passou),f=p.find(x=>x.proximo),g=d!==null&&!f,h=m&&{name:(0,De.jsx)("b",{children:m.label}),was:(0,De.jsxs)(De.Fragment,{children:[(0,De.jsx)("s",{children:Ua(m.was,r)}),(0,De.jsxs)("span",{className:"ob-sr",children:[" ",y("aui.ask.becomes")]})]}),time:(0,De.jsx)("b",{children:Ua(m.time,r)})},b=Array.from({length:Math.min(or,e.length||3)},(x,T)=>T);return(0,De.jsxs)("div",{...s,className:["ob-dia",n].filter(Boolean).join(" "),"aria-busy":o||void 0,children:[(0,De.jsx)("span",{className:"ob-sr",role:"status",children:o?y("aui.loading"):m?Qa("aui.day.changed",{...h,was:(0,De.jsxs)(De.Fragment,{children:[Ua(m.was,r)," ",y("aui.ask.becomes")]})}):""}),o?(0,De.jsx)("div",{className:"ob-dia__colunas","data-vazia":"","aria-hidden":"true",style:{"--colunas":b.length},children:b.map(x=>(0,De.jsxs)("div",{children:[(0,De.jsx)("i",{}),(0,De.jsx)("i",{}),(0,De.jsx)("i",{})]},x))}):p.length>0&&(0,De.jsx)("ol",{className:"ob-dia__colunas",role:"list","aria-label":a,style:{"--colunas":p.length},children:p.map((x,T)=>(0,De.jsxs)("li",{"data-passou":x.passou||void 0,"data-proximo":x.proximo||void 0,children:[(0,De.jsx)(ue,{nome:x.icon,size:22}),(0,De.jsx)($f,{time:x.time,format:r}),(0,De.jsx)("span",{className:"ob-dia__nome",children:x.label}),x.passou&&(0,De.jsx)("span",{className:"ob-sr",children:y("aui.day.past")})]},x.id??T))}),(0,De.jsx)("p",{children:o?null:h?Qa("aui.day.changed",h):f?Qa("aui.day.in",{name:(0,De.jsx)("b",{children:f.label}),time:Vo(f.min-d)}):g||!e.length?i??y("aui.day.done"):null})]})}var ra=F(le(),1);var Vt=F(U(),1);function il({children:e,icon:t="plus",onAction:a,onUndo:i,busyLabel:o,doneLabel:r,errorText:n,defaultDone:s=!1,disabled:c=!1,className:l,style:u,ref:d,...p}){re();let[m,f]=(0,ra.useState)(s?"feito":"livre"),[g,h]=(0,ra.useState)(null),[b,x]=(0,ra.useState)(!1),T=(0,ra.useRef)(null),M=(0,ra.useRef)(null),E=(0,ra.useRef)(null),L=(0,ra.useRef)(null),_=(0,ra.useRef)(!1),k=(0,ra.useRef)(!1),N=m==="feito"||m==="desfaz";(0,ra.useEffect)(()=>{k.current&&(k.current=!1,(N?L.current??E.current:M.current)?.focus({preventScroll:!0}))},[N]);let A=async(C,P,D)=>{if(!(_.current||c)){_.current=!0,x(!0),h(null),f(P);try{await C?.(),k.current=!!T.current?.contains(document.activeElement),f(D)}catch(B){h((typeof n=="function"?n(B):n)??y("aui.ask.failed")),f(P==="faz"?"livre":"feito")}finally{_.current=!1}}},I=r??y("aui.ask.done"),w=o??e,v=g&&!N,S=N?I:m==="faz"?w:v?y("aui.action.retry"):e,O=(0,Vt.jsxs)("span",{"data-entra":b||void 0,children:[m==="faz"?(0,Vt.jsx)(Hn,{}):(0,Vt.jsx)(ue,{nome:N?"check":v?"refresh":t}),(0,Vt.jsx)("span",{children:S})]},N?"feito":m+!!v);return(0,Vt.jsxs)("div",{ref:T,className:["ob-acao",l].filter(Boolean).join(" "),style:u,children:[(0,Vt.jsx)("span",{className:"ob-sr",role:"status",children:g??(b?m==="faz"?w:m==="feito"?I:"":"")}),(0,Vt.jsx)(Ja,{erro:g,children:(0,Vt.jsxs)("div",{className:"ob-acao__linha","data-feito":N||void 0,children:[N?(0,Vt.jsx)("div",{ref:E,className:"ob-acao__peca","data-feito":"",tabIndex:-1,children:O}):(0,Vt.jsx)("button",{...p,ref:Di(M,d),type:"button",className:"ob-acao__peca",disabled:c,"aria-busy":m==="faz"||void 0,"aria-disabled":m==="faz"||void 0,onClick:()=>A(a,"faz","feito"),children:O}),i&&(0,Vt.jsx)("div",{className:"ob-acao__desfaz",children:(0,Vt.jsx)("div",{children:(0,Vt.jsx)(Ve,{ref:L,variant:"secondary",size:"lg",loading:m==="desfaz",disabled:c,onClick:()=>A(i,"desfaz","livre"),children:y("aui.ask.undo")})})})]})})]})}var fi=F(U(),1);function Wf(e,t,a){let i=t%a,o=a===3&&i===1&&t>1?4:i;return e<t-o?6/a:o===1?6:3}function ol({items:e,label:t,className:a,...i}){let o=e.filter(s=>s.main),r=e.filter(s=>!s.main),n=(s,c,l,u)=>(0,fi.jsxs)("li",{"data-grande":u||void 0,style:{"--vao":Wf(c,l.length,u?3:2)},children:[(0,fi.jsx)(ue,{nome:s.icon,size:u?24:16}),(0,fi.jsx)("span",{children:s.label})]},s.id??s.label);return(0,fi.jsx)("div",{...i,className:["ob-incluido",a].filter(Boolean).join(" "),children:(0,fi.jsxs)("ul",{role:"list","aria-label":t,children:[o.map((s,c,l)=>n(s,c,l,!0)),r.map((s,c,l)=>n(s,c,l,!1))]})})}var ai=F(U(),1),Vf={success:"check",warning:"alert",danger:"alert"},jf={polite:"status",assertive:"alert"};function nl({tone:e="neutral",icon:t=Vf[e],action:a,note:i,live:o=e==="danger"?"assertive":e==="success"?"polite":"off",className:r,children:n,...s}){return(0,ai.jsxs)("div",{...s,"data-tone":e,className:["ob-notice",r].filter(Boolean).join(" "),children:[(0,ai.jsx)(ue,{nome:t}),(0,ai.jsxs)("div",{className:"ob-notice__corpo",children:[(0,ai.jsx)("p",{role:jf[o],children:n}),a&&(0,ai.jsx)("div",{className:"ob-notice__acao",children:a}),i&&(0,ai.jsx)("small",{children:i})]})]})}var pl=F(le(),1);var cl=[10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,...Array(19).fill(28)],ll=[1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],Uf=[(e,t)=>(e+t)%2,(e,t)=>t%2,e=>e%3,(e,t)=>(e+t)%3,(e,t)=>(Math.floor(e/3)+Math.floor(t/2))%2,(e,t)=>e*t%2+e*t%3,(e,t)=>(e*t%2+e*t%3)%2,(e,t)=>((e+t)%2+e*t%3)%2];function Kf(e){let t=[];for(let a of e){let i=a.codePointAt(0);i>=55296&&i<=57343&&(i=65533),i<128?t.push(i):i<2048?t.push(192|i>>6,128|i&63):i<65536?t.push(224|i>>12,128|i>>6&63,128|i&63):t.push(240|i>>18,128|i>>12&63,128|i>>6&63,128|i&63)}return t}var rr=[],nr=[];for(let e=0,t=1;e<255;e++)rr[e]=t,nr[t]=e,t=t&128?t<<1^285:t<<1;var rl=(e,t)=>e&&t?rr[(nr[e]+nr[t])%255]:0;function Gf(e,t){let a=[1];for(let o=0;o<t;o++){let r=[...a,0];a.forEach((n,s)=>{r[s+1]^=rl(n,rr[o])}),a=r}let i=Array(t).fill(0);for(let o of e){let r=o^i.shift();i.push(0);for(let n=0;n<t;n++)i[n]^=rl(a[n+1],r)}return i}function ul(e){let t=e>1?Math.floor(e/7)+2:0;return(16*e+128)*e+64-(t?(25*t-10)*t-55:0)-(e>6?36:0)}function Yf(e,t){let a=ul(t)>>3,i=cl[t-1],o=ll[t-1],r=a-i*o,n=[],s=(f,g)=>{for(let h=g-1;h>=0;h--)n.push(f>>h&1)};s(4,4),s(e.length,t<10?8:16);for(let f of e)s(f,8);s(0,Math.min(4,r*8-n.length)),s(0,(8-n.length%8)%8);let c=[];for(let f=0;f<n.length;f+=8)c.push(parseInt(n.slice(f,f+8).join(""),2));for(let f=0;c.length<r;f++)c.push(f%2?17:236);let l=Math.floor(r/o),u=o-r%o,d=[];for(let f=0,g=0;f<o;f++){let h=l+(f<u?0:1);d.push(c.slice(g,g+h)),g+=h}let p=d.map(f=>Gf(f,i)),m=[];for(let f=0;f<=l;f++)for(let g of d)f<g.length&&m.push(g[f]);for(let f=0;f<i;f++)for(let g of p)m.push(g[f]);return m}function sl(e,t,a){let i=e<<a;for(let o=31-Math.clz32(t),r=31-Math.clz32(i||1);r>=o;r--)i>>r&1&&(i^=t<<r-o);return e<<a|i}function Xf(e){let t=e.length,a=Array.from({length:t},(r,n)=>n),i=0,o=0;for(let r of[...e,...a.map(n=>e.map(s=>s[n]))]){let n=r.map(Number).join("");for(let[s]of n.matchAll(/0{5,}|1{5,}/g))i+=s.length-2;for(let s=0;s+11<=t;s++){let c=n.slice(s,s+11);(c==="10111010000"||c==="00001011101")&&(i+=40)}}for(let r=0;r<t;r++)for(let n=0;n<t;n++)o+=e[r][n]?1:0,n&&r&&e[r][n]===e[r-1][n]&&e[r][n]===e[r][n-1]&&e[r][n]===e[r-1][n-1]&&(i+=3);return i+10*Math.floor(Math.abs(o*100/(t*t)-50)/5)}function Zf(e,t){let a=17+4*t,i=Array.from({length:a},()=>Array(a).fill(!1)),o=i.map(d=>[...d]),r=(d,p,m)=>{i[p][d]=!!m,o[p][d]=!0};for(let d=0;d<a;d++)r(6,d,d%2===0),r(d,6,d%2===0);for(let[d,p]of[[3,3],[a-4,3],[3,a-4]])for(let m=-4;m<=4;m++)for(let f=-4;f<=4;f++){let g=d+f,h=p+m,b=Math.max(Math.abs(f),Math.abs(m));g>=0&&h>=0&&g<a&&h<a&&r(g,h,b!==2&&b!==4)}if(t>1){let d=Math.floor(t/7)+2,p=Math.floor((t*8+d*3+5)/(d*4-4))*2,m=[6];for(let f=d-2;f>=0;f--)m.push(a-7-f*p);for(let f of m)for(let g of m)if(!(g===6&&f===6||g===6&&f===a-7||g===a-7&&f===6))for(let h=-2;h<=2;h++)for(let b=-2;b<=2;b++)r(g+b,f+h,Math.max(Math.abs(b),Math.abs(h))!==1)}let n=d=>{let p=sl(d,1335,10)^21522,m=f=>p>>f&1;for(let f=0;f<15;f++)r(8,f<6?f:f<8?f+1:a-15+f,m(f)),r(f<8?a-1-f:f===8?7:14-f,8,m(f));r(8,a-8,!0)};if(n(0),t>6){let d=sl(t,7973,12);for(let p=0;p<18;p++){let m=a-11+p%3,f=Math.floor(p/3);r(m,f,d>>p&1),r(f,m,d>>p&1)}}let s=0;for(let d=a-1,p=!0;d>0;d-=2,p=!p){d===6&&(d=5);for(let m=0;m<a;m++)for(let f of[d,d-1]){let g=p?a-1-m:m;o[g][f]||(i[g][f]=s<e.length*8&&(e[s>>3]>>7-(s&7)&1)===1,s++)}}let c=d=>{for(let p=0;p<a;p++)for(let m=0;m<a;m++)!o[p][m]&&Uf[d](m,p)===0&&(i[p][m]=!i[p][m])},l=0,u=1/0;for(let d=0;d<8;d++){c(d),n(d);let p=Xf(i);p<u&&(u=p,l=d),c(d)}return c(l),n(l),i}function dl(e){let t=Kf(e),a=1;for(;a<=40&&t.length>(ul(a)>>3)-cl[a-1]*ll[a-1]-(a<10?2:3);)a++;if(a>40)throw new RangeError(`QrCode: o texto tem ${t.length} bytes, e o m\xE1ximo \xE9 2331.`);let i=Zf(Yf(t,a),a),o="";return i.forEach((r,n)=>{for(let s=0;s<r.length;s++){let c=0;for(;r[s+c];)c++;c&&(o+=`M${s} ${n}h${c}v1h-${c}z`,s+=c)}}),{lado:i.length,d:o}}var jo=F(U(),1),sr=4;function ml({value:e,label:t,size:a=164,className:i,...o}){let{lado:r,d:n}=(0,pl.useMemo)(()=>dl(e),[e]),s=r+2*sr;return(0,jo.jsx)("div",{...o,className:["ob-qr",i].filter(Boolean).join(" "),children:(0,jo.jsx)("svg",{role:"img","aria-label":t,viewBox:`${-sr} ${-sr} ${s} ${s}`,width:Math.ceil(a*s/r),shapeRendering:"crispEdges",children:(0,jo.jsx)("path",{d:n})})})}var ya=F(le(),1);var Qt=F(U(),1),fl=({nome:e})=>(0,Qt.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:ct[e]()}),Qf=()=>()=>{},Jf=()=>(0,ya.useSyncExternalStore)(Qf,()=>!1,()=>!0),cr=e=>{let t=typeof e=="string"&&/^(\d{4})-(0[1-9]|1[0-2])$/.exec(e);return t?t[1]*12+(t[2]-1):null},hl=e=>String(Math.floor(e/12)).padStart(4,"0")+"-"+String(e%12+1).padStart(2,"0"),gl=()=>{let e=new Date;return e.getFullYear()*12+e.getMonth()};function bl({value:e,defaultValue:t,onChange:a,min:i,max:o,label:r,align:n="start",size:s="md",disabled:c,defaultOpen:l=!1,className:u,...d}){let p=re(),m=Jf(),[f,g]=(0,ya.useState)(t),[h,b]=(0,ya.useState)(l),x=cr(e===void 0?f:e),T=cr(i)??0,M=o===null?1/0:cr(o)??(m?1/0:gl()),E=V=>Math.max(T,Math.min(M,V)),[L,_]=(0,ya.useState)(null),k=(0,ya.useRef)(null),N=(0,ya.useRef)(null),A=(0,ya.useRef)(!1),I=L??E(x??(M===1/0?m?24312:gl():M)),w=Math.floor(I/12),v=to(w),S=V=>{_(null),A.current=V,b(V)},O=V=>{A.current=!0,_(E(V))};(0,ya.useEffect)(()=>{A.current&&h&&k.current?.querySelector('.ob-periodo__mes[tabindex="0"]')?.focus({preventScroll:!0}),A.current=!1},[h,I]);let C=V=>{V!==x&&(e===void 0&&g(hl(V)),a?.(hl(V))),N.current?.focus({preventScroll:!0}),S(!1)},P=V=>{if(V.altKey||V.ctrlKey||V.metaKey)return;let j=Gt(p)?-1:1,H={ArrowLeft:I-j,ArrowRight:I+j,ArrowUp:I-4,ArrowDown:I+4,Home:w*12,End:w*12+11,PageUp:I-12,PageDown:I+12}[V.key];H!==void 0&&(V.preventDefault(),O(H))},D=(V,j)=>new Intl.DateTimeFormat(p,{timeZone:"UTC",...j}).format(Date.UTC(Math.floor(V/12),V%12,1)),B=V=>{let j=D(V,{month:"long",year:"numeric"});return j.charAt(0).toLocaleUpperCase(p)+j.slice(1)},q=x===null?y("aui.period.choose"):B(x);return(0,Qt.jsxs)("div",{...d,className:["ob-periodo",u].filter(Boolean).join(" "),children:[(0,Qt.jsx)(Ve,{ref:N,variant:"secondary",size:s,disabled:c,"aria-haspopup":"dialog","aria-expanded":h,"aria-label":r?`${r}: ${q}`:void 0,onClick:()=>S(!h),children:q}),(0,Qt.jsxs)(An,{ref:k,open:h,onClose:()=>S(!1),align:n,offset:10,width:300,focusOnOpen:!1,"aria-label":r??y("aui.period.choose"),children:[(0,Qt.jsxs)("div",{className:"ob-periodo__ano",children:[(0,Qt.jsx)(ht,{size:"sm",className:"ob-periodo__volta",icon:(0,Qt.jsx)(fl,{nome:"back"}),label:y("aui.period.prevYear"),disabled:w*12<=T,onClick:()=>_(E(I-12))}),(0,Qt.jsx)("span",{ref:v,"aria-live":"polite",children:w}),(0,Qt.jsx)(ht,{size:"sm",className:"ob-periodo__segue",icon:(0,Qt.jsx)(fl,{nome:"back"}),label:y("aui.period.nextYear"),disabled:w*12+12>M,onClick:()=>_(E(I+12))})]}),(0,Qt.jsx)("div",{className:"ob-periodo__meses",role:"group","aria-label":y("aui.period.months",{year:w}),onKeyDown:P,children:Array.from({length:12},(V,j)=>{let H=w*12+j;return(0,Qt.jsx)("button",{type:"button",className:"ob-periodo__mes",tabIndex:H===I?0:-1,disabled:H<T||H>M,"aria-pressed":H===x,"aria-label":B(H),onClick:()=>C(H),children:D(H,{month:"short"}).replace(/\.$/,"")},j)})})]})]})}var _a=F(le(),1);var Oe=F(le(),1);var sa=F(U(),1),lt=(e,t,a)=>Math.min(a,Math.max(t,e)),qe=(...e)=>e.filter(Boolean).join(" "),hi=(e,t)=>(e%t+t)%t;function jt(e,t,a){let[i,o]=(0,Oe.useState)(e??t),r=e!==void 0?e:i;return[r,n=>{e===void 0&&o(n),Object.is(n,r)||a?.(n)}]}function Uo({inicio:e,anda:t,fim:a}){let i=(0,Oe.useRef)(null),o=r=>{let n=i.current;i.current=null,n&&a?.(n.foi,r)};return{onPointerDown:r=>{r.button||(i.current={x:r.clientX,y:r.clientY,id:r.pointerId,foi:!1},e?.(r))},onPointerMove:r=>{let n=i.current;if(!n||n.id!==r.pointerId)return;let s=r.clientX-n.x,c=r.clientY-n.y;if(!(!n.foi&&Math.hypot(s,c)<5)){if(!n.foi){n.foi=!0;try{r.currentTarget.setPointerCapture(n.id)}catch{}}t?.(s,c,r)}},onPointerUp:o,onPointerCancel:o}}function Ko(e,t,a){let i=(0,Oe.useRef)(a);(0,Oe.useEffect)(()=>{i.current=a}),(0,Oe.useEffect)(()=>{if(!e)return;let o=n=>{t.current?.contains(n.target)||i.current(!1)},r=n=>{n.key==="Escape"&&i.current(!0)};return document.addEventListener("pointerdown",o),document.addEventListener("keydown",r),()=>{document.removeEventListener("pointerdown",o),document.removeEventListener("keydown",r)}},[e,t])}function Hi({como:e="span",alvo:t="[data-uso]",funda:a=!0}){let i=(0,Oe.useRef)(null),o=(0,Oe.useRef)(null);return(0,Oe.useLayoutEffect)(()=>{let r=i.current,n=r.parentElement;o.current=()=>{let c=n.querySelector(t),l=!r.hasAttribute("data-ve");if(!c)return r.removeAttribute("data-ve");l&&(r.style.transition="none"),Object.assign(r.style,{left:c.offsetLeft+"px",top:c.offsetTop+"px",width:c.offsetWidth+"px",height:c.offsetHeight+"px"}),l&&(r.offsetWidth,r.style.transition=""),r.setAttribute("data-ve","")};let s=new ResizeObserver(()=>o.current());return s.observe(n),()=>s.disconnect()},[t]),(0,Oe.useLayoutEffect)(()=>o.current()),(0,sa.jsx)(e,{ref:i,className:"ob-sulco","data-funda":a||void 0,"aria-hidden":"true"})}function Ka({v:e,volta:t,chave:a,children:i}){let o=(0,Oe.useRef)(null),r=(0,Oe.useRef)(null),n=(0,Oe.useRef)(-1e9);return(0,Oe.useLayoutEffect)(()=>{let s=r.current,c=o.current,l=performance.now();if(r.current={v:e,chave:a,copia:c.cloneNode(!0)},!s||s.chave===a||fe()||typeof c.animate!="function"||l-n.current<90)return;n.current=l;let u=(t?hi(e-s.v,t)<=t/2:e>s.v)?1:-1,d={duration:260,easing:"cubic-bezier(0.22, 1, 0.36, 1)"},p=s.copia;c.parentNode.querySelectorAll(":scope > [data-copia]").forEach(f=>f.remove()),p.setAttribute("data-copia",""),p.setAttribute("aria-hidden","true"),c.parentNode.append(p);let m=p.animate([{opacity:1,translate:"0 0",filter:"blur(0)"},{opacity:0,translate:`0 ${-55*u}%`,filter:"blur(4px)"}],{...d,fill:"forwards"});m.onfinish=m.oncancel=()=>p.remove(),c.animate([{opacity:0,translate:`0 ${55*u}%`,filter:"blur(4px)"},{opacity:1,translate:"0 0",filter:"blur(0)"}],d)},[e,a,t]),(0,sa.jsx)("span",{className:"ob-rola ob-num",children:(0,sa.jsx)("span",{ref:o,children:i??a})})}var lo=({aberto:e,className:t,children:a,...i})=>(0,sa.jsx)("div",{...i,className:qe("ob-abre",t),"data-abre":e||void 0,children:(0,sa.jsx)("div",{children:a})}),Go=({rotulo:e,tom:t,className:a,children:i,...o})=>(0,sa.jsx)("button",{type:"button",...o,className:qe("ob-redondo",a),"data-tom":t,"aria-label":e,children:i}),vl=6e3,e0=280;function t0({como:e,diz:t,vai:a,onDesfaz:i,onVence:o}){let r=(0,Oe.useRef)(null),n=(0,Oe.useRef)(0),s=(0,Oe.useRef)(0),c=(0,Oe.useRef)(vl),l=(0,Oe.useRef)(o),[u,d]=(0,Oe.useState)(!1);(0,Oe.useEffect)(()=>{l.current=o});let p=()=>{clearTimeout(n.current),s.current=Date.now()+c.current,n.current=setTimeout(()=>l.current(),c.current),d(!1)},m=()=>{clearTimeout(n.current),c.current=Math.max(800,s.current-Date.now()),d(!0)};return(0,Oe.useEffect)(()=>{p();let f=r.current.querySelector("button");return f.focus({preventScroll:!0}),(!f.matches(":focus-visible")||document.documentElement.hasAttribute("data-ponteiro"))&&f.blur(),()=>clearTimeout(n.current)},[]),(0,Oe.useLayoutEffect)(()=>{r.current.inert=!!a,a&&clearTimeout(n.current)},[a]),(0,sa.jsxs)(e,{ref:r,className:"ob-apagado","data-parado":u||void 0,"data-vai":a||void 0,onPointerEnter:m,onPointerLeave:p,onFocus:f=>{f.target.matches(":focus-visible")&&m()},onBlur:()=>{u&&p()},children:[(0,sa.jsx)("span",{role:"status",children:t}),(0,sa.jsx)(Ve,{size:"sm",variant:"secondary",onClick:i,children:y("aui.ask.undo")}),(0,sa.jsx)("i",{"aria-hidden":"true",style:{animationDuration:vl+"ms"}})]})}function Yo({como:e="li",aoVoltar:t}={}){let[a,i]=(0,Oe.useState)([]),o=(0,Oe.useRef)(new Map),r=s=>i(c=>c.filter(l=>l.id!==s)),n=async s=>{let c=o.current.get(s);o.current.delete(s);try{await c?.()}catch{}};return(0,Oe.useEffect)(()=>{let s=o.current,c=()=>{for(let l of[...s.keys()])n(l)};return addEventListener("pagehide",c),()=>{removeEventListener("pagehide",c),c()}},[]),{fora:s=>a.some(c=>c.id===s),apaga(s,c,l){o.current.set(s,l),i(u=>[...u.filter(d=>d.id!==s),{id:s,diz:c}])},linha(s){let c=a.find(l=>l.id===s);return c&&(0,sa.jsx)(t0,{como:e,diz:c.diz,vai:c.vai,onDesfaz:()=>{o.current.delete(s),r(s),t?.(s)},onVence:()=>{i(l=>l.map(u=>u.id===s?{...u,vai:!0}:u)),setTimeout(()=>n(s).then(()=>r(s)),fe()?0:e0)}},"fora"+s)}}}var Bt=F(U(),1),yl=F(le(),1),a0=320;function xl({items:e,value:t,defaultValue:a,onChange:i,actions:o=[],label:r,actionsLabel:n,open:s,defaultOpen:c=!1,onOpenChange:l,className:u,...d}){re();let[p,m]=jt(t,a??e[0]?.id,i),[f,g]=jt(s,c,l),[h,b]=(0,_a.useState)(null),[x,T]=(0,_a.useState)(null),M=(0,_a.useRef)(null),E=(0,_a.useRef)(null),L=(0,_a.useRef)(0),_=(0,_a.useId)(),k=n??y("aui.dock.create");(0,_a.useEffect)(()=>()=>clearTimeout(L.current),[]),(0,_a.useEffect)(()=>{f||(b(null),T(null))},[f]);let N=()=>{clearTimeout(L.current),g(!1)};Ko(f,M,w=>{N(),w&&E.current?.focus()});let A=w=>{x===null&&(b(w.id),T(w.id),L.current=setTimeout(()=>{g(!1),E.current?.focus({preventScroll:!0}),w.onSelect?.()},fe()?0:a0))},I=w=>{x===null&&b(w.id)};return(0,Bt.jsxs)("div",{...d,ref:M,className:qe("ob-doca",u),"data-abre":f||void 0,children:[(0,Bt.jsxs)("div",{className:"ob-doca__barra",children:[o.length>0&&(0,Bt.jsx)(lo,{aberto:f,id:_,children:(0,Bt.jsxs)("div",{className:"ob-doca__itens",role:"group","aria-label":k,onPointerLeave:()=>{x===null&&b(null)},children:[(0,Bt.jsx)(Hi,{funda:x!==null}),o.map((w,v)=>(0,Bt.jsxs)("button",{type:"button","data-uso":h===w.id||void 0,"data-toca":x===w.id||void 0,style:{"--i":v},onPointerEnter:()=>I(w),onPointerDown:()=>I(w),onFocus:S=>{S.currentTarget.matches(":focus-visible")&&I(w)},onClick:()=>A(w),children:[(0,Bt.jsx)("span",{className:"ob-doca__icone",children:(0,Bt.jsx)(ue,{nome:w.icon,size:20})}),(0,Bt.jsxs)("span",{children:[(0,Bt.jsx)("b",{children:w.label}),w.description&&(0,Bt.jsx)("small",{children:w.description})]})]},w.id))]})}),(0,Bt.jsx)("nav",{className:"ob-tabbar","aria-label":r,children:e.map(({id:w,icon:v,label:S,badge:O,...C})=>(0,yl.createElement)(Fo,{...C,key:w,icon:v,label:S,badge:O,current:w===p,onClick:P=>{C.onClick?.(P),m(w),f&&N()}}))})]}),o.length>0&&(0,Bt.jsx)("button",{ref:E,type:"button",className:"ob-doca__mais","aria-label":f?y("aui.close"):k,"aria-expanded":f,"aria-controls":_,onClick:()=>f?N():g(!0),children:(0,Bt.jsx)(ue,{nome:"plus",size:24})})]})}var pt=F(le(),1);var $e=F(U(),1),i0=12,o0=44,n0=450,_l=({item:e})=>(0,$e.jsxs)($e.Fragment,{children:[e.icon&&(0,$e.jsx)("span",{className:"ob-linhao__marca",children:(0,$e.jsx)(ue,{nome:e.icon,size:20})}),(0,$e.jsxs)("span",{className:"ob-linhao__texto",children:[(0,$e.jsx)("b",{children:e.title}),e.detail&&(0,$e.jsx)("small",{children:e.detail})]})]}),wl=({item:e,onClick:t})=>(0,$e.jsx)("button",{type:"button",className:"ob-sr",tabIndex:-1,onClick:t,children:y("aui.row.actions",{name:e.title})});function r0({item:e,actions:t,aberta:a,outra:i,onAbre:o,onFaz:r,onToca:n}){let s=(0,pt.useRef)(null),c=(0,pt.useRef)(null),l=(0,pt.useRef)(!1),u=(0,pt.useRef)(!1),[d,p]=(0,pt.useState)(null),m=t.length*(o0+i0),f=a?-m:0,g=Uo({inicio:()=>{l.current=!1},anda:x=>{l.current=!0;let T=f+x;p(T>0?T/5:T<-m?-m+(T+m)/5:T)},fim:x=>{x&&o(d<(a?-m*.7:-m*.35)),p(null)}});(0,pt.useEffect)(()=>{a&&u.current&&s.current.querySelector(".ob-desliza__fundo button")?.focus({preventScroll:!0}),u.current=!1},[a]);let h=()=>{u.current=!0,o(!0)},b=()=>{o(!1),c.current.focus({preventScroll:!0})};return(0,$e.jsxs)("li",{ref:s,className:"ob-desliza","data-id":e.id,"data-abre":a||void 0,"data-solta":d===null||void 0,onKeyDown:x=>{x.key==="ArrowLeft"&&!a?h():a&&(x.key==="ArrowRight"||x.key==="Escape")&&b()},children:[(0,$e.jsx)("button",{ref:c,type:"button",className:"ob-linhao",style:{transform:`translateX(${d??f}px)`},...g,onClick:()=>{if(l.current)return void(l.current=!1);a||i?o(!1):n?n():o(!0)},children:(0,$e.jsx)(_l,{item:e})}),(0,$e.jsx)(wl,{item:e,onClick:h}),(0,$e.jsx)("div",{className:"ob-desliza__fundo",children:t.map(x=>(0,$e.jsx)(Go,{rotulo:`${x.label}: ${e.title}`,title:x.label,tom:x.danger?"ruim":void 0,onClick:()=>{o(!1),r(x)},children:(0,$e.jsx)(ue,{nome:x.icon,size:20})},x.id))})]})}function s0({actions:e,nome:t,onFaz:a,onFecha:i}){let o=(0,pt.useRef)(null);return(0,pt.useLayoutEffect)(()=>{let n=o.current,s=n.parentElement,c=s.getBoundingClientRect(),l=n.offsetHeight+8,u=s.parentElement.getBoundingClientRect().bottom-c.bottom;c.top>l&&(c.bottom+l>innerHeight||u<l&&c.top-s.parentElement.getBoundingClientRect().top>=l)&&(n.dataset.side="top"),n.querySelector("button").focus({preventScroll:!0})},[]),(0,$e.jsx)("div",{ref:o,className:"ob-menu ob-segura",role:"menu","aria-label":t,onKeyDown:n=>{let s=[...o.current.querySelectorAll("button")],c=s.indexOf(document.activeElement),l={ArrowDown:c+1,ArrowUp:c-1,Home:0,End:s.length-1}[n.key];l!==void 0?(n.preventDefault(),s[(l+s.length)%s.length].focus()):n.key==="Tab"&&i()},children:e.map(n=>(0,$e.jsxs)("button",{type:"button",role:"menuitem",tabIndex:-1,"data-tom":n.danger?"ruim":void 0,onPointerEnter:s=>{s.pointerType==="mouse"&&s.currentTarget.focus({preventScroll:!0})},onClick:()=>a(n),children:[(0,$e.jsx)("span",{children:n.label}),(0,$e.jsx)(ue,{nome:n.icon,size:18})]},n.id))})}function c0({item:e,actions:t,aberta:a,outra:i,onAbre:o,onFaz:r,onToca:n}){let s=(0,pt.useRef)(null),c=(0,pt.useRef)(0),l=(0,pt.useRef)(!1),u=(0,pt.useRef)([0,0]),d=()=>clearTimeout(c.current);(0,pt.useEffect)(()=>d,[]);let p=()=>{d(),o(!0)},m=()=>s.current?.focus({preventScroll:!0});return(0,$e.jsxs)("li",{"data-id":e.id,"data-eu":a||void 0,onKeyDown:f=>{a&&f.key==="Escape"&&(f.stopPropagation(),o(!1),m())},children:[(0,$e.jsx)("button",{ref:s,type:"button",className:"ob-linhao","aria-haspopup":"menu","aria-expanded":a,onPointerDown:f=>{f.button||(l.current=!1,u.current=[f.clientX,f.clientY],c.current=setTimeout(()=>{l.current=!0,p()},n0))},onPointerMove:f=>{Math.hypot(f.clientX-u.current[0],f.clientY-u.current[1])>8&&d()},onPointerUp:d,onPointerLeave:d,onPointerCancel:d,onContextMenu:f=>{f.preventDefault(),l.current=f.pointerType==="touch",p()},onKeyDown:f=>{f.key==="ArrowLeft"&&p()},onClick:()=>{if(l.current)return void(l.current=!1);a||i?o(!1):n?n():p()},children:(0,$e.jsx)(_l,{item:e})}),(0,$e.jsx)(wl,{item:e,onClick:p}),a&&(0,$e.jsx)(s0,{actions:t,nome:y("aui.row.actions",{name:e.title}),onFecha:()=>o(!1),onFaz:f=>{o(!1),f.doneLabel||m(),r(f)}})]})}function kl({items:e,actions:t,variant:a="swipe",onOpen:i,label:o,className:r,...n}){re();let[s,c]=(0,pt.useState)(null),l=(0,pt.useRef)(null),u=(0,pt.useRef)(null),d=a==="hold",p=Yo({aoVoltar:g=>{u.current=g}});Ko(s!==null,l,()=>c(null)),(0,pt.useEffect)(()=>{u.current!==null&&(document.activeElement===document.body&&[...l.current.children].find(g=>g.dataset.id===String(u.current))?.querySelector("button")?.focus({preventScroll:!0}),u.current=null)});let m=g=>h=>{if(!h.doneLabel)return void h.onSelect?.(g);p.apaga(g.id,typeof h.doneLabel=="function"?h.doneLabel(g):h.doneLabel,()=>h.onSelect?.(g))},f=d?c0:r0;return(0,$e.jsx)("ul",{...n,ref:l,role:"list","aria-label":o,className:qe("ob-linhas",r),"data-foco":d&&s!==null||void 0,children:e.map(g=>p.linha(g.id)??(0,$e.jsx)(f,{item:g,actions:t,aberta:s===g.id,outra:s!==null&&s!==g.id,onAbre:h=>c(h?g.id:null),onFaz:m(g),onToca:i&&(()=>i(g))},g.id))})}var Jt=F(U(),1);function Nl({days:e,label:t,emptyText:a,format:i,titleAs:o="h3",className:r,...n}){re();let s=e.every(c=>!c.items.length);return(0,Jt.jsx)("div",{...n,role:t?"group":void 0,"aria-label":t,className:qe("ob-tempo",r),children:s?(0,Jt.jsx)("p",{children:a??y("aui.nothingHere")}):e.filter(c=>c.items.length).map(c=>(0,Jt.jsxs)("section",{children:[(0,Jt.jsx)(o,{children:c.label}),(0,Jt.jsx)("ul",{role:"list",children:c.items.map((l,u)=>{let d=Ha(l.time);return(0,Jt.jsxs)("li",{"data-tom":l.tone,children:[(0,Jt.jsx)("time",{className:"ob-num",dateTime:d===null?void 0:l.time.padStart(5,"0"),children:Ua(l.time,i,!0)}),(0,Jt.jsx)("i",{"aria-hidden":"true"}),(0,Jt.jsxs)("span",{children:[(0,Jt.jsx)("b",{children:l.title}),l.detail&&(0,Jt.jsx)("small",{children:l.detail})]}),l.value!=null&&(0,Jt.jsx)("strong",{className:"ob-num",children:l.value})]},l.id??u)})})]},c.id??c.label))})}var ii=F(le(),1);var Pe=F(U(),1),l0=(0,Pe.jsxs)("span",{className:"ob-chamada__ondas","aria-hidden":"true",children:[(0,Pe.jsx)("i",{}),(0,Pe.jsx)("i",{}),(0,Pe.jsx)("i",{})]}),u0=e=>[e>=3600&&Math.floor(e/3600),Math.floor(e%3600/60),e%60].filter(t=>t!==!1).map((t,a,i)=>a||i.length===2?String(t).padStart(2,"0"):t).join(":"),d0=e=>e==null?null:Number(e),uo=({rotulo:e,nome:t=e,icone:a,grande:i,tom:o,...r})=>(0,Pe.jsxs)("div",{className:"ob-chamada__acao",children:[(0,Pe.jsx)(Go,{rotulo:t,tom:o,"data-grande":i||void 0,...r,children:(0,Pe.jsx)(ue,{nome:a,size:i?28:24})}),(0,Pe.jsx)("span",{"aria-hidden":"true",children:e})]});function Ml({state:e,name:t,detail:a,icon:i="person",picture:o,startedAt:r,onAnswer:n,onDecline:s,onHangUp:c,muted:l=!1,onMutedChange:u,speaker:d=!1,onSpeakerChange:p,footer:m,titleAs:f="h2",className:g,...h}){re();let[b,x]=(0,ii.useState)(0),[T,M]=(0,ii.useState)(null),E=(0,ii.useRef)(0),L=e==="talking",_=e==="ringing",k=L||_,N=d0(r);(0,ii.useEffect)(()=>{if(_&&x(0),!L)return;let I=N??Date.now(),w=()=>x(Math.max(0,Math.floor((Date.now()-I)/1e3)));w();let v=setInterval(w,500);return()=>clearInterval(v)},[L,_,N]),(0,ii.useEffect)(()=>(M(null),()=>clearTimeout(E.current)),[e]);let A=(I,w)=>({"data-toca":T===I||void 0,onClick:async()=>{if(T!==I){M(I);try{await w?.()}finally{E.current=setTimeout(()=>M(null),600)}}}});return(0,Pe.jsxs)("section",{...h,"aria-label":h["aria-label"]??t,className:qe("ob-chamada",g),"data-fase":e,"data-tocou":T||void 0,children:[(0,Pe.jsxs)("div",{className:"ob-chamada__quem",children:[a&&(0,Pe.jsx)("small",{children:a}),(0,Pe.jsx)(f,{children:t}),(0,Pe.jsxs)("p",{children:[(0,Pe.jsx)("span",{role:"status",children:y("aui.call."+e)}),(L||e==="ended"&&b>0)&&(0,Pe.jsxs)("span",{className:"ob-num",role:"timer",children:[" \xB7 ",u0(b)]})]})]}),(0,Pe.jsx)("div",{className:"ob-chamada__meio",children:(0,Pe.jsxs)("span",{className:"ob-chamada__foto",children:[k&&l0,k?o??(0,Pe.jsx)(ue,{nome:i,size:40}):(0,Pe.jsx)(ue,{nome:"phone-off",size:40})]},k?"viva":"fim")}),(0,Pe.jsx)("div",{className:"ob-chamada__pe",children:_?(0,Pe.jsxs)(Pe.Fragment,{children:[(0,Pe.jsx)(uo,{rotulo:y("aui.call.decline"),icone:"phone-off",grande:!0,tom:"ruim",...A("nao",s)}),(0,Pe.jsx)(uo,{rotulo:y("aui.call.answer"),icone:"phone",grande:!0,tom:"bom",...A("sim",n)})]}):L?(0,Pe.jsxs)(Pe.Fragment,{children:[u&&(0,Pe.jsx)(uo,{rotulo:y(l?"aui.call.muted":"aui.call.mic"),nome:y("aui.call.mute"),icone:"mic","aria-pressed":l,"data-riscado":l||void 0,onClick:()=>u(!l)}),(0,Pe.jsx)(uo,{rotulo:y("aui.call.hangUp"),icone:"phone-off",grande:!0,tom:"ruim",...A("fim",c)}),p&&(0,Pe.jsx)(uo,{rotulo:y("aui.call.speaker"),icone:d?"volume":"volume-off","aria-pressed":d,onClick:()=>p(!d)})]}):m},k?e:"fim")]})}var ea=F(le(),1);var At=F(U(),1),p0=e=>Math.floor(e/60)+":"+String(e%60).padStart(2,"0");function Cl({title:e,text:t,actions:a,seconds:i,left:o=i,urgentAt:r=20,onExpire:n,expiredTitle:s,expiredText:c,errorText:l,titleAs:u="h2",className:d,...p}){re();let[m,f]=(0,ea.useState)(Math.ceil(o)),[g,h]=(0,ea.useState)(null),[b,x]=(0,ea.useState)(null),[T,M]=(0,ea.useState)(null),E=!g&&!b&&m<=0,L=(0,ea.useRef)(n),_=(0,ea.useRef)(null),k=(0,ea.useRef)(!1);(0,ea.useEffect)(()=>{L.current=n}),(0,ea.useEffect)(()=>{E&&L.current?.()},[E]),(0,ea.useEffect)(()=>{if(f(Math.max(0,Math.ceil(o))),g)return;let v=Date.now()+o*1e3,S=()=>{let C=Math.max(0,Math.ceil((v-Date.now())/1e3));f(C),C||clearInterval(O)},O=setInterval(S,250);return()=>clearInterval(O)},[o,!!g]),(0,ea.useEffect)(()=>{(g||E)&&k.current&&_.current.focus({preventScroll:!0})},[g,E]);let N=async v=>{if(!b){x(v.id),M(null);try{await v.onSelect?.(),k.current=_.current?.contains(document.activeElement),h(v)}catch(S){M((typeof l=="function"?l(S):l)??y("aui.ask.failed"))}finally{x(null)}}},A=g||E,I=!A&&m<=r,w=g?{titulo:g.doneTitle??g.label,texto:g.doneText}:E?{titulo:s??y("aui.timed.expired"),texto:c}:{titulo:e,texto:t};return(0,At.jsxs)("section",{...p,ref:_,tabIndex:-1,"aria-label":p["aria-label"]??(typeof e=="string"?e:void 0),className:qe("ob-prazo",d),"data-pressa":I||void 0,children:[(0,At.jsxs)("div",{className:"ob-prazo__alto","data-fim":A?"":void 0,children:[A?(0,At.jsx)("span",{className:"ob-prazo__icone",children:(0,At.jsx)(ue,{nome:g?"check":"history",size:28})}):(0,At.jsxs)("span",{className:"ob-prazo__anel",role:"timer","aria-label":y("aui.timed.left",{count:m}),children:[(0,At.jsxs)("svg",{viewBox:"0 0 100 100","aria-hidden":"true",children:[(0,At.jsx)("circle",{cx:"50",cy:"50",r:"43"}),(0,At.jsx)("circle",{cx:"50",cy:"50",r:"43",pathLength:"1",strokeDasharray:`${Math.min(1,m/i).toFixed(4)} 2`})]}),(0,At.jsx)("b",{className:"ob-num",children:p0(m)})]}),(0,At.jsx)(u,{children:w.titulo}),w.texto&&(0,At.jsx)("p",{children:w.texto})]},A?"fim":"pede"),(0,At.jsx)("span",{className:"ob-sr",role:"status",children:T??(A?[w.titulo,w.texto].filter(v=>typeof v=="string").join(". "):I?y("aui.timed.left",{count:r}):"")}),!A&&(0,At.jsx)(Ja,{erro:T,children:(0,At.jsx)("div",{className:"ob-prazo__acoes",children:a.map(v=>(0,At.jsx)(Ve,{size:"lg",variant:v.main?"primary":v.danger?"destructive":"secondary",loading:b===v.id,disabled:!!b&&b!==v.id,icon:v.icon&&(0,At.jsx)(ue,{nome:v.icon}),onClick:()=>N(v),children:v.label},v.id))})})]})}var ca=F(le(),1);var Ee=F(U(),1),ot=1440,gi=30,m0=180,la=e=>hi(e,ot),Al=e=>la(e+ot/2)-ot/2,Oi=e=>String(Math.floor(la(e)/60)).padStart(2,"0")+":"+String(la(e)%60).padStart(2,"0");function f0(e){let t=Ha(e?.start)??1320,a=Ha(e?.end)??420;return{a:t,n:la(a-t)||ot}}function El(e,t){for(let a of[0,720,1080,360])if(la(e-a)+t<=ot)return a;return Math.floor(e/60)*60}function Sl(e){let t=new Intl.DateTimeFormat(Ke(),{hour:"numeric",timeZone:"UTC"}).formatToParts(new Date(Date.UTC(2e3,0,1,0,la(e)))),a=Number(t.find(o=>o.type==="hour")?.value),i=t.find(o=>o.type==="dayPeriod")?.value;return i?a+i[0].toLowerCase():y("aui.range.hour",{hour:a})}var Ll=(e,t)=>e<0||e>t?null:.38+.62*Math.max(0,1-Math.min(e,t-e)/m0);function Zo(e,t){let[a,i]=(0,ca.useState)(e),o=(0,ca.useRef)(e);return(0,ca.useEffect)(()=>{let r=t?o.current+Al(e-o.current):e;if(fe()||document.hidden){o.current=r,i(r);return}let n=0,s=0,c=l=>{let u=r-o.current,d=s?Math.min(50,l-s):16;s=l,o.current=Math.abs(u)<.3?r:o.current+u*(1-Math.exp(-d/55)),i(o.current),o.current!==r&&(n=requestAnimationFrame(c))};return o.current!==r&&(n=requestAnimationFrame(c)),()=>cancelAnimationFrame(n)},[e,t]),a}function Rl({a:e,n:t,regua:a,step:i,min:o,max:r,muda:n,disabled:s}){let[c,l]=(0,ca.useState)(null),u=(0,ca.useRef)(null),d={a:(0,ca.useRef)(null),b:(0,ca.useRef)(null)},p=(b,x,T)=>{let M=x.a,E=x.n;T=Math.round(T/i)*i,b==="a"?(T=lt(T,E-r,E-o),a&&(T=Math.max(T,-M)),M+=T,E-=T):b==="b"?(T=lt(T,o-E,r-E),a&&(T=Math.min(T,ot-M-E)),E+=T):(a&&(T=lt(T,-M,ot-M-E)),M+=T),n(M,E)},m=b=>x=>{let T={ArrowRight:i,ArrowUp:i,ArrowLeft:-i,ArrowDown:-i,PageUp:Math.max(60,i),PageDown:-Math.max(60,i),Home:a&&-ot,End:a&&ot}[x.key];T&&!s&&(x.preventDefault(),p(b,{a:e,n:t},T))},f=()=>{u.current=null,l(null)};return{pega:c,gesto:(b,x,T,M=()=>!0)=>s?{}:{onPointerDown:E=>{if(E.button||!M(E))return;let L=b(E),_=x(e,L),k=x(e+t,L),N=Math.abs(_)<=Math.abs(k)?"a":"b",A=N==="a"?_:k,I=Math.abs(A)<=T(E),w=a?L>e&&L<e+t:la(L-e)<t,v=I||!w?N:"ab";E.preventDefault(),E.currentTarget.setPointerCapture(E.pointerId),d[v==="b"?"b":"a"].current.focus({preventScroll:!0}),u.current={q:v,base:{a:e,n:t},x:L,soma:I||v==="ab"?0:A},l(v),u.current.soma&&p(v,u.current.base,u.current.soma)},onPointerMove:E=>{let L=u.current;if(!L||!M(E,!0))return;let _=b(E);L.soma+=x(L.x,_),L.x=_,p(L.q,L.base,L.soma)},onPointerUp:f,onPointerCancel:f,onLostPointerCapture:f},bola:(b,x,T)=>({role:"slider",tabIndex:s?-1:0,ref:d[b],"aria-label":x,"aria-disabled":s||void 0,"aria-valuemin":0,"aria-valuemax":ot-i,"aria-valuenow":la(T),"data-pega":c===b||c==="ab"||void 0,onKeyDown:m(b)})}}function h0({a:e,n:t,pontas:a,hora:i,texto:o,...r}){let[n,s]=(0,ca.useState)(()=>El(e,t)),c=la(e-n)+t<=ot?n:El(e,t);c!==n&&s(c);let l=la(e-c),u=(0,ca.useRef)(null),d=Rl({...r,a:l,n:t,regua:!0,muda:(x,T)=>r.muda(c+x,T)}),p=Zo(l),m=Zo(l+t),f=x=>x/ot*100+"%",g={a:e,b:e+t},h=()=>u.current.getBoundingClientRect(),b=d.gesto(x=>(x.clientX-h().left)/h().width*ot,(x,T)=>T-x,()=>22/h().width*ot);return(0,Ee.jsxs)(Ee.Fragment,{children:[(0,Ee.jsxs)("div",{className:"ob-faixa__horas","aria-hidden":"true",children:[a.map(([x,T])=>(0,Ee.jsxs)("span",{"data-pega":d.pega===x||void 0,children:[(0,Ee.jsx)("small",{children:T}),(0,Ee.jsx)(Ka,{v:g[x],volta:ot,chave:o(g[x]),children:i(g[x])})]},x)),(0,Ee.jsx)("em",{className:"ob-num",children:Vo(t)})]}),(0,Ee.jsxs)("div",{className:"ob-faixa__toque","data-pega":d.pega||void 0,...b,children:[(0,Ee.jsx)("span",{className:"ob-faixa__sulco"}),(0,Ee.jsxs)("div",{className:"ob-faixa__dia",ref:u,children:[(0,Ee.jsx)("i",{className:"ob-faixa__traco",style:{left:f(p),width:f(m-p)}}),a.map(([x,T,M])=>(0,Ee.jsx)("span",{className:"ob-bola",style:{left:f(x==="a"?p:m)},...d.bola(x,T,g[x]),"aria-valuetext":o(g[x]),children:(0,Ee.jsx)("b",{children:(0,Ee.jsx)(ue,{nome:M,size:16})})},x)),(0,Ee.jsx)("span",{className:"ob-faixa__riscos","aria-hidden":"true",children:Array.from({length:ot/gi+1},(x,T)=>{let M=Ll(T*gi-l,t);return(0,Ee.jsx)("i",{"data-ponta":T*gi===l||T*gi===l+t||void 0,"data-aceso":M!==null||void 0,style:{left:f(T*gi),opacity:M??void 0}},T)})}),(0,Ee.jsx)("span",{className:"ob-faixa__nomes ob-num","aria-hidden":"true",children:[0,360,720,1080,1440].map(x=>(0,Ee.jsx)("span",{"data-aceso":x>=l&&x<=l+t||void 0,style:{left:f(x)},children:Sl(c+x)},x))})]})]})]})}var lr=93.8,Tl=2*Math.PI*lr,bi=e=>Math.round(e*100)/100,Xo=(e,t)=>{let a=e/ot*2*Math.PI;return[bi(140+t*Math.sin(a)),bi(140-t*Math.cos(a))]};function g0({a:e,n:t,pontas:a,hora:i,texto:o,...r}){let n=(0,ca.useRef)(null),s=Rl({...r,a:e,n:t}),c=Zo(e,!0),l=Zo(t),u={a:e,b:e+t},d=m=>{let f=n.current.getBoundingClientRect(),g=m.clientX-f.left-f.width/2,h=m.clientY-f.top-f.height/2;return[Math.atan2(g,-h)/(2*Math.PI)*ot,Math.hypot(g,h)/(f.width/2)]},p=s.gesto(m=>d(m)[0],(m,f)=>Al(f-m),()=>50,(m,f)=>{let g=d(m)[1];return f?g>.12:g>.55&&g<1.05});return(0,Ee.jsxs)("div",{className:"ob-relogio","data-pega":s.pega||void 0,ref:n,...p,children:[(0,Ee.jsx)("span",{className:"ob-relogio__prato"}),(0,Ee.jsx)("span",{className:"ob-relogio__sulco"}),(0,Ee.jsxs)("svg",{viewBox:"0 0 280 280","aria-hidden":"true",children:[Array.from({length:ot/gi},(m,f)=>{let g=f*gi,h=Ll(la(g-e),t),b=g===la(e)||g===la(e+t);if(g%360===0){let[L,_]=Xo(g,131);return(0,Ee.jsx)("text",{x:L,y:_+4,"data-aceso":h!==null||void 0,children:Sl(g)},f)}let[x,T]=Xo(g,b?125:128),[M,E]=Xo(g,b?139:136.5);return(0,Ee.jsx)("line",{x1:x,y1:T,x2:M,y2:E,"data-ponta":b||void 0,"data-aceso":h!==null||void 0,style:{opacity:h??void 0}},f)}),(0,Ee.jsx)("circle",{cx:"140",cy:"140",r:lr,strokeDasharray:`${bi(Tl*l/ot)} ${bi(Tl)}`,transform:`rotate(${bi(c/ot*360-90)} 140 140)`})]}),(0,Ee.jsxs)("span",{className:"ob-relogio__meio","aria-hidden":"true",children:[a.map(([m,,f])=>(0,Ee.jsxs)("span",{className:"ob-relogio__hora","data-pega":s.pega===m||void 0,children:[(0,Ee.jsx)(ue,{nome:f,size:16}),(0,Ee.jsx)(Ka,{v:u[m],volta:ot,chave:o(u[m]),children:i(u[m])})]},m)),(0,Ee.jsx)("small",{className:"ob-num",children:Vo(t)})]}),a.map(([m,f,g])=>{let[h,b]=Xo(m==="a"?c:c+l,lr);return(0,Ee.jsx)("span",{className:"ob-bola",style:{left:bi(h/280*100)+"%",top:bi(b/280*100)+"%"},...s.bola(m,f,u[m]),"aria-valuetext":o(u[m]),children:(0,Ee.jsx)("b",{children:(0,Ee.jsx)(ue,{nome:g,size:16})})},m)})]})}function zl({value:e,defaultValue:t={start:"22:00",end:"07:00"},onChange:a,variant:i="ruler",label:o,startLabel:r,endLabel:n,startIcon:s="moon",endIcon:c="sun",step:l=30,min:u=60,disabled:d=!1,format:p,className:m,...f}){re();let[g,h]=jt(e,t,a),{a:b,n:x}=f0(g),T=i==="clock"?g0:h0,M=(E,L)=>{let _={start:Oi(E),end:Oi(E+L)};(_.start!==Oi(b)||_.end!==Oi(b+x))&&h(_)};return(0,Ee.jsx)("div",{...f,role:"group","aria-label":o,"aria-disabled":d||void 0,className:qe("ob-horario",m),children:(0,Ee.jsx)(T,{a:b,n:x,step:l,min:Math.min(ot-l,Math.max(l,u)),max:ot-l,muda:M,disabled:d,texto:E=>Ua(Oi(E),p),hora:E=>Ua(Oi(E),p,!0),pontas:[["a",r??y("aui.range.start"),s],["b",n??y("aui.range.end"),c]]})})}var Sa=F(le(),1);var wa=F(U(),1),b0=(e,t,a)=>{let i=[...e],[o]=i.splice(t,1);return i.splice(a,0,o),i};function v0(e,t,a){let i=([r,n])=>r+n/2,o=i(e[t])+a;return e.filter((r,n)=>n!==t&&(n<t?i(r)<=o:i(r)<o)).length}function Pl({items:e,onChange:t,label:a,disabled:i=!1,className:o,...r}){re();let[n,s]=(0,Sa.useState)(null),[c,l]=(0,Sa.useState)(0),[u,d]=(0,Sa.useState)(""),p=(0,Sa.useRef)(null),m=(0,Sa.useRef)(null),f=(0,Sa.useRef)(null),g=(0,Sa.useRef)(null),h=()=>[...p.current.children],b=n===null?-1:e.findIndex(k=>k.id===n),x=b<0?-1:v0(m.current.caixas,b,c),T=()=>{let k=p.current.getBoundingClientRect().top;f.current=new Map(h().map(N=>[N.dataset.id,N.getBoundingClientRect().top-k]))};(0,Sa.useLayoutEffect)(()=>{let k=f.current;if(f.current=null,!k)return;let N=p.current.getBoundingClientRect().top;if(g.current!==null&&(h().find(A=>A.dataset.id===g.current)?.querySelector("button").focus({preventScroll:!0}),g.current=null),!fe())for(let A of h()){let I=k.get(A.dataset.id)-(A.getBoundingClientRect().top-N);Math.abs(I)>.5&&A.animate?.([{translate:`0 ${I}px`},{translate:"0 0"}],{duration:320,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}});let M=(k,N)=>{let A=e.findIndex(I=>I.id===k);N<0||N>=e.length||A<0||(T(),g.current=String(k),N!==A&&(t?.(b0(e,A,N).map(I=>I.id)),d(y("aui.order.at",{name:e[A].label,place:N+1,total:e.length}))))},E=k=>()=>{n!==null&&(k&&b>=0?M(n,x):T(),s(null),l(0))},L=(k,N)=>i?{disabled:!0}:{onPointerDown:A=>{A.button||(A.preventDefault(),A.currentTarget.focus({preventScroll:!0}),A.currentTarget.setPointerCapture(A.pointerId),m.current={y:A.clientY,caixas:h().map(I=>[I.offsetTop,I.offsetHeight])},s(k.id),l(0))},onPointerMove:A=>{if(n===k.id){let I=m.current.caixas,[w,v]=I[b],[S,O]=I[I.length-1];l(lt(A.clientY-m.current.y,-w-14,S+O-w-v+14))}},onPointerUp:E(!0),onPointerCancel:E(!1),onKeyDown:A=>{if(A.key==="Escape")return E(!1)();let I={ArrowUp:N-1,ArrowDown:N+1,Home:0,End:e.length-1}[A.key];I!==void 0&&(A.preventDefault(),n===null&&M(k.id,I))}},_=b<0?0:m.current.caixas[b][1]+(m.current.caixas.length>1?m.current.caixas[1][0]-m.current.caixas[0][0]-m.current.caixas[0][1]:0);return(0,wa.jsxs)("div",{...r,className:qe("ob-ordena",o),children:[(0,wa.jsx)("ol",{ref:p,role:"list","aria-label":a,"data-arrasta":n!==null||void 0,children:e.map((k,N)=>{let A=n===k.id,I=b<0||A?0:N>b&&N<=x?-1:N<b&&N>=x?1:0,w=A?x:N+I;return(0,wa.jsxs)("li",{"data-id":k.id,"data-pega":A||void 0,style:b<0?void 0:{transform:`translateY(${A?c:I*_}px)`},children:[(0,wa.jsx)("b",{className:"ob-ordena__lugar ob-num","data-um":w===0||void 0,children:y("aui.order.place",{n:w+1})}),(0,wa.jsxs)("span",{className:"ob-ordena__texto",children:[(0,wa.jsx)("b",{children:k.label}),k.detail&&(0,wa.jsx)("small",{children:k.detail})]}),(0,wa.jsx)("button",{type:"button",className:"ob-ordena__alca","aria-label":y("aui.order.move",{name:k.label,place:N+1}),...L(k,N),children:(0,wa.jsx)(ue,{nome:"grip",size:20})})]},k.id)})}),(0,wa.jsx)("span",{className:"ob-sr",role:"status",children:u})]})}var ut=F(le(),1);var me=F(le(),1);var Z=F(U(),1),Zl=F(le(),1),Qo=(...e)=>e.filter(Boolean).join(" "),qi=({nome:e,size:t=16,grosso:a=1.9})=>(0,Z.jsx)("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:a,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:ct[e]()}),x0=["byte","kilobyte","megabyte","gigabyte","terabyte"],Wl=e=>Math.min(4,Math.floor(Math.log10(Math.max(1,e))/3+1e-9)),Vl=(e,t)=>t>1&&e/1e3**t<100?1:0,fr=e=>{let t=Wl(e);return ye(e/1e3**t,{style:"unit",unit:x0[t],unitDisplay:t?"short":"long",maximumFractionDigits:Vl(e,t)})},y0=(e,t)=>{let a=Wl(t),i=Vl(t,a);return ye(e/1e3**a,{minimumFractionDigits:i,maximumFractionDigits:i})},_0=(e,t)=>{try{return new Intl.NumberFormat(Ke(),{style:"unit",unit:t,unitDisplay:"narrow"}).formatToParts(e).filter(a=>a.type!=="literal").map(a=>a.value).join("\xA0")}catch{return`${e}`}},w0=e=>{let t=e>=60,a=t?Math.round(e/60):e;return y("aui.file.left",{count:a,time:_0(a,t?"minute":"second")})},k0=e=>{let t=e.lastIndexOf(".");return t>0&&e.length-t<=6?[e.slice(0,t),e.slice(t)]:[e,""]},jl=e=>(e??"").split(",").map(t=>t.trim().toLowerCase()).filter(Boolean);function N0({name:e,type:t=""},a){let i=jl(a),o=e.toLowerCase(),r=t.toLowerCase();return!i.length||i.some(n=>n==="*/*"?!0:n.startsWith(".")?o.endsWith(n):n.endsWith("/*")?r?r.startsWith(n.slice(0,-1)):Jo(e)+"/*"===n:r===n)}var Il={"image/*":"aui.file.images","video/*":"aui.file.videos","audio/*":"aui.file.audio"};function Ul(e){let t=[...new Set(jl(e).filter(a=>a!=="*/*").map(a=>Il[a]?y(Il[a]):a.replace(/^\.|^.*\//,"").toUpperCase()))];try{return new Intl.ListFormat(Ke(),{type:"disjunction"}).format(t)}catch{return t.join(", ")}}function M0(e,t,a){if(e.length>1)return y("aui.file.rejected",{count:e.length});let[{file:i,reason:o}]=e;return o==="type"?y("aui.file.badType",{name:i.name,types:Ul(t)}):o==="size"?y("aui.file.tooBig",{name:i.name,size:fr(a)}):y("aui.file.onlyOne")}var po=(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)("path",{d:"M13.500 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.500z"}),(0,Z.jsx)("path",{d:"M13.500 3v3.500a2 2 0 0 0 2 2H19"})]}),C0={image:(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)("rect",{x:"3",y:"4.500",width:"18",height:"15",rx:"2.500"}),(0,Z.jsx)("circle",{cx:"8.300",cy:"9.500",r:"1.500"}),(0,Z.jsx)("path",{d:"m3.500 17.500 4.700-4.200 3.200 2.800 4.300-4.600 5 5"})]}),video:(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)("rect",{x:"3",y:"4.500",width:"18",height:"15",rx:"2.500"}),(0,Z.jsx)("path",{d:"M10 9v6l5-3z"})]}),audio:(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)("circle",{cx:"6.500",cy:"17.500",r:"2.500"}),(0,Z.jsx)("circle",{cx:"17",cy:"15.500",r:"2.500"}),(0,Z.jsx)("path",{d:"M9 17.500V6l10.500-2.200v11.700"})]}),pdf:(0,Z.jsxs)(Z.Fragment,{children:[po,(0,Z.jsx)("path",{d:"M8.300 17.800c2.500-1 4-3.900 4-5.800 0-1.300-1.500-1.300-1.500 0 0 2.100 2.200 4.200 4.900 4.200"})]}),text:(0,Z.jsxs)(Z.Fragment,{children:[po,(0,Z.jsx)("path",{d:"M9 12.500h6M9 16.500h4"})]}),sheet:(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2.500"}),(0,Z.jsx)("path",{d:"M3 9.300h18M3 14.700h18M9.500 9.300V20"})]}),slides:(0,Z.jsx)(Z.Fragment,{children:(0,Z.jsx)("path",{d:"M3 4h18M4.500 4v10a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V4M12 16v4.500M8.500 20.500h7M9 12v-1.500M12 12V8M15 12V9.500"})}),zip:(0,Z.jsxs)(Z.Fragment,{children:[po,(0,Z.jsx)("path",{d:"M9.500 5.800v.400M9.500 9.300v.400"}),(0,Z.jsx)("rect",{x:"7.800",y:"12.700",width:"3.400",height:"5",rx:"1.200"})]}),code:(0,Z.jsxs)(Z.Fragment,{children:[po,(0,Z.jsx)("path",{d:"m10 12-2 2.300 2 2.300M14 12l2 2.300-2 2.300"})]}),key:ct.key(),file:po},Dl=Object.fromEntries(Object.entries({image:"png jpg jpeg gif webp avif heic heif svg bmp tif tiff ico psd ai raw dng",video:"mp4 mov m4v avi mkv webm mpg mpeg wmv",audio:"mp3 wav m4a aac ogg oga flac aiff opus wma",pdf:"pdf",text:"txt md rtf doc docx odt pages epub",sheet:"xls xlsx xlsm ods csv tsv numbers",slides:"ppt pptx odp key",zip:"zip rar 7z tar gz tgz bz2 xz",code:"js mjs ts jsx tsx json html htm css xml yml yaml toml sql py go rb php java kt swift c h cpp cs rs sh",key:"pem crt cer der p12 pfx p8 pub ppk"}).flatMap(([e,t])=>t.split(" ").map(a=>[a,e]))),Jo=(e,t="")=>{let a=e.slice(e.lastIndexOf(".")+1).toLowerCase(),i=t.split("/")[0];return e.includes(".")&&Object.hasOwn(Dl,a)&&Dl[a]||(["image","video","audio","text"].includes(i)?i:"file")},ur=144,Bl=new WeakMap,Fl=Promise.resolve(),E0=e=>new Promise((t,a)=>{let i=new FileReader;i.onerror=a,i.onload=()=>{let o=new Image;o.onload=()=>t(o),o.onerror=a,o.src=i.result},i.readAsDataURL(e)}),Kl=e=>createImageBitmap(e).catch(()=>E0(e));async function T0(e,t){let a=await Kl(e),{width:i,height:o}=a,r=ur/Math.min(i,o),n=document.createElement("canvas"),s=n.getContext("2d");return n.width=Math.min(i*r,ur*1.5),n.height=Math.min(o*r,ur*1.5),t.w=i,t.h=o,s.imageSmoothingQuality="high",s.drawImage(a,(n.width-i*r)/2,(n.height-o*r)/2,i*r,o*r),a.close?.(),n}function Gl(e){let t=Bl.get(e);return t||(Bl.set(e,t={pronta:null}),t.espera=Fl=Fl.then(()=>T0(e,t)).then(a=>{t.pronta=a},()=>{})),t}function en({nome:e,file:t,src:a,size:i=26,aoVer:o}){let r=Jo(e,t?.type),n=!a&&r==="image"&&typeof Blob<"u"&&t instanceof Blob?t:null,s=(0,me.useRef)(null),c=(0,me.useRef)(null),[l,u]=(0,me.useState)(null),[d,p]=(0,me.useState)(null);return(0,me.useLayoutEffect)(()=>{if(!n)return;let m=!0,f=Gl(n),g=h=>{let b=s.current;!m||!b||!f.pronta||(b.width=f.pronta.width,b.height=f.pronta.height,b.getContext("2d").drawImage(f.pronta,0,0),u(n),o?.(n),h&&!fe()&&b.animate([{opacity:0},{opacity:1}],{duration:200,easing:"ease"}))};return f.pronta?g(!1):f.espera.then(()=>g(!0)),()=>{m=!1}},[n]),(0,me.useEffect)(()=>{let m=c.current;m?.complete&&!m.naturalWidth&&m.getAttribute("src")&&m.decode?.().catch(()=>p(a))},[a]),a&&d!==a?(0,Z.jsx)("img",{ref:c,src:a,alt:"",onError:()=>p(a)}):(0,Z.jsxs)(Z.Fragment,{children:[!(n&&l===n)&&(0,Z.jsx)("svg",{width:i,height:i,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.75,strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","data-familia":r,children:C0[r]}),n&&(0,Z.jsx)("canvas",{ref:s,hidden:l!==n})]})}var A0=140,S0=6,dr=16,pr=e=>Array.from(e.dataTransfer?.types??[]).includes("Files"),Yl=(e,t,a)=>Math.max(t,Math.min(a,e));function L0(e,t){let[a,i]=(0,me.useState)(null),o=(0,me.useRef)({x:0,vx:0});return(0,me.useEffect)(()=>{let r,n=()=>{clearTimeout(r),i(null)},s=l=>{if(!pr(l))return;!l.defaultPrevented&&!l.target.closest?.("input, textarea, [contenteditable]")&&(l.preventDefault(),l.dataTransfer.dropEffect="none");let u=e.current;if(!u||t)return;let d=u.getBoundingClientRect(),{clientX:p,clientY:m}=l,f=o.current;o.current={x:p,vx:f.vx*.7+(p-f.x)*.3};let g=u.contains(l.target),h=Math.hypot(Math.max(d.left-p,0,p-d.right),Math.max(d.top-m,0,m-d.bottom)),b=p-(d.left+d.width/2),x=m-(d.top+d.height/2),T=Math.hypot(b,x)||1,M=Math.min(1,T/60)*S0;u.style.setProperty("--puxa-x",(b/T*M).toFixed(1)+"px"),u.style.setProperty("--puxa-y",(x/T*M).toFixed(1)+"px"),i(g?"sobre":h<A0?"perto":null),clearTimeout(r),r=setTimeout(n,700)},c=l=>{l.relatedTarget||n()};return addEventListener("dragover",s),addEventListener("dragleave",c),addEventListener("drop",n),addEventListener("dragend",n),()=>{n(),removeEventListener("dragover",s),removeEventListener("dragleave",c),removeEventListener("drop",n),removeEventListener("dragend",n)}},[t]),[t?null:a,o]}function R0({file:e,x:t,y:a,giro:i,ordem:o,aoChegar:r}){let n=(0,me.useRef)(null);return(0,me.useLayoutEffect)(()=>{let s=n.current,c=s.parentElement.querySelector(".ob-solta__disco"),l=s.parentElement.getBoundingClientRect(),u=c.getBoundingClientRect(),d=(h,b)=>`translate(${h}px, ${b}px)`,p=u.left-l.left+u.width/2,m=u.top-l.top+u.height/2,f=s.animate([{transform:`${d(t,a)} rotate(${i}deg) scale(0.9)`,opacity:0},{transform:`${d(t,a-8)} rotate(${i}deg) scale(1)`,opacity:1,offset:.22,easing:"cubic-bezier(0.5, 0, 0.3, 1)"},{transform:`${d(p,m)} rotate(${-i/3}deg) scale(0.42)`,opacity:1,offset:.86},{transform:`${d(p,m)} rotate(0deg) scale(0.2)`,opacity:0}],{duration:520,delay:o*70,fill:"both"}),g=setTimeout(r,1200);return f.onfinish=r,()=>{clearTimeout(g),f.onfinish=null,f.cancel()}},[]),(0,Z.jsx)("span",{ref:n,className:"ob-solta__voo","aria-hidden":"true",children:(0,Z.jsx)(en,{nome:e.name,file:e,size:30})})}var z0=320;function hr({onFiles:e,onReject:t,accept:a,maxSize:i,multiple:o=!0,disabled:r=!1,label:n,activeLabel:s,hint:c,error:l,name:u,className:d,style:p,"aria-label":m}){re();let f=(0,me.useId)(),g=(0,me.useRef)(null),h=(0,me.useRef)(null),[b,x]=L0(g,r),[T,M]=(0,me.useState)([]),[E,L]=(0,me.useState)(!1),[_,k]=(0,me.useState)(null),N=(0,me.useRef)(0),A=l||_&&M0(_,a,i)||null,[I,w]=(0,me.useState)(A);A&&A!==I&&w(A),(0,me.useEffect)(()=>{if(A||!I)return;let P=setTimeout(()=>w(null),z0);return()=>clearTimeout(P)},[A,I]),(0,me.useEffect)(()=>{if(!E)return;let P=setTimeout(()=>L(!1),220);return()=>clearTimeout(P)},[E]);let v=(P,D)=>{if(!P.length||r)return;let B=[],q=[];for(let V of P){let j=N0(V,a)?i!=null&&V.size>i?"size":!o&&B.length?"count":null:"type";j?q.push({file:V,reason:j}):B.push(V)}if(k(q.length?q:null),q.length&&t?.(q),!!B.length){if(D&&!fe()){let V=g.current.getBoundingClientRect(),j=Yl(x.current.vx*1.2,-dr,dr)||dr/2;M(H=>[...H,...B.slice(0,3).map(($,Y)=>({key:++N.current,file:$,ordem:Y,giro:j+Y*9,x:D.x-V.left+Y*14,y:D.y-V.top-Y*6}))])}else L(!0);e?.(B)}},S=P=>{M(D=>D.filter(B=>B.key!==P)),L(!0)},O=[a&&Ul(a),i!=null&&y("aui.file.upTo",{size:fr(i)})].filter(Boolean).join(" \xB7 "),C=c??O.charAt(0).toUpperCase()+O.slice(1);return(0,Z.jsxs)("div",{ref:g,className:Qo("ob-solta",d),style:p,"data-onde":b??void 0,"data-engole":E||void 0,"data-invalid":A?!0:void 0,"data-disabled":r||void 0,onDragOver:P=>{pr(P)&&(P.preventDefault(),P.dataTransfer.dropEffect=r?"none":"copy")},onDrop:P=>{pr(P)&&(P.preventDefault(),v([...P.dataTransfer.files],{x:P.clientX,y:P.clientY}))},children:[(0,Z.jsxs)("button",{type:"button",className:"ob-solta__area",disabled:r,"aria-label":m,"aria-describedby":Qo(C&&f+"-dica",A&&f+"-aviso")||void 0,onClick:()=>h.current.click(),children:[(0,Z.jsx)("span",{className:"ob-solta__disco",children:(0,Z.jsx)(qi,{nome:"share",size:22})}),(0,Z.jsxs)("span",{className:"ob-solta__nome",children:[(0,Z.jsx)("span",{"data-vez":"parado",children:n??(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)("span",{className:"ob-solta__mouse",children:[y("aui.file.drop"),(0,Z.jsxs)("span",{className:"ob-oculto",children:[" ",y("aui.file.orPick")]})]}),(0,Z.jsx)("span",{className:"ob-solta__toque",children:y("aui.file.pick")})]})}),(0,Z.jsx)("span",{"data-vez":"sobre","aria-hidden":"true",children:s??y("aui.file.release")})]}),C&&(0,Z.jsx)("span",{id:f+"-dica",className:"ob-solta__dica",children:C})]}),(0,Z.jsx)("input",{ref:h,type:"file",hidden:!0,tabIndex:-1,"aria-hidden":"true",name:u,accept:a,multiple:o,disabled:r,onChange:P=>{v([...P.target.files]),u||(P.target.value="")}}),(0,Z.jsx)("div",{className:"ob-solta__gaveta",role:"alert",children:(0,Z.jsx)("div",{children:(A??I)&&(0,Z.jsx)("p",{id:f+"-aviso",children:A??I})})}),T.map(P=>(0,Zl.createElement)(R0,{...P,key:P.key,aoChegar:()=>S(P.key)}))]})}var Hl=2e5,P0=2400,I0=/\.(txt|md|csv|tsv|log)$/i;function D0(e,t,a){let i=Jo(e,t?.type),o=typeof Blob<"u"&&t instanceof Blob;return(a?i==="image"||i==="file"&&!o:i==="image"&&o)?"imagem":!o||i==="key"?null:i==="code"||I0.test(e)||i==="text"&&t.type==="text/plain"?"texto":["pdf","video","audio"].includes(i)?"aba":null}var Ol={pdf:"application/pdf",mp4:"video/mp4",m4v:"video/mp4",mov:"video/quicktime",webm:"video/webm",mp3:"audio/mpeg",m4a:"audio/mp4",wav:"audio/wav",ogg:"audio/ogg",flac:"audio/flac",aac:"audio/aac"};function B0(e,t){let a=Jo(e,t.type),i=/^(video|audio)\/[\w.+-]+$/.test(t.type)?t.type:null,o=URL.createObjectURL(new Blob([t],{type:a==="pdf"?Ol.pdf:Ol[e.split(".").pop().toLowerCase()]??i??"application/octet-stream"}));open(o,"_blank","noopener"),setTimeout(()=>URL.revokeObjectURL(o),6e4)}function F0({file:e,nome:t}){let a=(0,me.useRef)(null);return(0,me.useLayoutEffect)(()=>{let i=a.current,o=Gl(e),r=/svg/.test(e.type)||/\.svg$/i.test(t),n=Math.min(r?9:1,(r?1200:P0)/Math.max(o.w,o.h)),s=!0;return i.width=Math.max(1,o.w*n),i.height=Math.max(1,o.h*n),Kl(e).then(c=>{if(s){let l=i.getContext("2d");l.imageSmoothingQuality="high",l.drawImage(c,0,0,i.width,i.height),fe()||i.animate([{opacity:0},{opacity:1}],{duration:200,easing:"ease"})}c.close?.()},()=>{}),()=>{s=!1}},[e]),(0,Z.jsx)("canvas",{ref:a,role:"img","aria-label":t})}function H0({file:e,nome:t}){let[a,i]=(0,me.useState)("");return(0,me.useEffect)(()=>{let o=!0;return e.slice(0,Hl).text().then(r=>{o&&i(e.size>Hl?r+"\u2026":r)},()=>{}),()=>{o=!1}},[e]),(0,Z.jsx)("pre",{tabIndex:0,role:"region","aria-label":t,children:a})}function O0(e,t,a){let i=(0,me.useRef)(null),[o,r]=(0,me.useState)(null);return(0,me.useEffect)(()=>{if(!a||!(e>=0)||!t){i.current=null,r(null);return}let n=performance.now(),s=i.current;if(!s||e<s.loaded){i.current={agora:n,loaded:e},r(null);return}let c=(n-s.agora)/1e3,l=e-s.loaded;e>=t?r(null):c>.5&&l>0&&r(Math.ceil((t-e)/(l/c)))},[e,t,a]),o}var q0=110;function $0({parte:e,nome:t}){let a=(0,me.useRef)(null),i=(0,me.useRef)(null),o=e==null,r=e??0,[n]=(0,me.useState)(()=>({pos:r,alvo:r,quadro:0}));(0,me.useLayoutEffect)(()=>{let c=a.current,l=i.current=aa([c],()=>({comprimento:c.clientWidth,alto:c.clientHeight,grosso:4,borda:c.clientHeight/2}),{direto:!0}),u=new ResizeObserver(()=>l.desenha());return u.observe(c),()=>{cancelAnimationFrame(n.quadro),n.quadro=0,u.disconnect(),l.fim(),i.current=null}},[n]),(0,me.useLayoutEffect)(()=>{if(n.alvo=r,(o||fe())&&(n.pos=r),o||n.pos===r){cancelAnimationFrame(n.quadro),n.quadro=0,i.current?.vai(o?"nada":r);return}if(n.quadro)return;let c,l=u=>{let d=c===void 0?16:Math.min(50,u-c),p=n.alvo-n.pos;c=u,n.pos=Math.abs(p)<.002?n.alvo:n.pos+p*(1-Math.exp(-d/q0)),i.current?.vai(n.pos),n.quadro=n.pos===n.alvo?0:requestAnimationFrame(l)};n.quadro=requestAnimationFrame(l)},[r,o,n]);let s=o?void 0:Math.round(e*100);return(0,Z.jsx)("div",{className:"ob-barra","data-espera":o||void 0,children:(0,Z.jsx)("div",{ref:a,className:"ob-barra__trilho",role:"progressbar","aria-label":t,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":s})})}var mr=({status:e,error:t,loaded:a,size:i})=>e??(t?"error":a==null||i!=null&&a>=i?"done":"uploading");function gr({name:e,file:t,size:a,loaded:i,status:o,error:r,src:n,secondsLeft:s,onOpen:c,onRemove:l,onRetry:u,className:d,style:p}){re();let m=mr({status:o,error:r,loaded:i,size:a}),f=m==="uploading",[g,h]=k0(e),b=O0(i,a,f),x=s??b,T=m==="waiting"?0:m==="done"?1:a>0&&i!=null?Yl(i/a,0,1):f?null:0,[M,E]=(0,me.useState)(null),[L,_]=(0,me.useState)(null),k=D0(e,t,n),N=c?()=>c():k==="aba"?()=>B0(e,t):k==="texto"||k==="imagem"&&(n||M===t)?()=>_(!0):null,[A,I]=(0,me.useState)(m),[w,v]=(0,me.useState)(!1);A!==m&&(I(m),v(!0));let S=a!=null&&fr(a),O={waiting:[S,y("aui.file.waiting")],uploading:[S&&i!=null?y("aui.file.sent",{sent:y0(Math.min(i,a),a),total:S}):S||y("aui.file.uploading"),x>0&&w0(x)],done:[S,(0,Z.jsxs)("span",{className:"ob-arquivo__feito",children:[(0,Z.jsx)(qi,{nome:"check",size:12,grosso:2.6}),y("aui.file.done")]},"feito")],error:[(0,Z.jsx)("span",{className:"ob-arquivo__erro",children:r||y("aui.file.failed")},"erro")]}[m].filter(Boolean),C=(0,Z.jsxs)("span",{className:"ob-arquivo__troca",children:[(0,Z.jsx)(qi,{nome:"x"}),(0,Z.jsx)(qi,{nome:"check",grosso:2.4})]});return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)("div",{className:Qo("ob-arquivo",d),style:p,role:"group","aria-label":e,"data-estado":m,children:[N&&(0,Z.jsx)("button",{type:"button",className:"ob-arquivo__abre","aria-label":y("aui.file.open",{name:e}),"aria-haspopup":c||k==="aba"?void 0:"dialog",onClick:N}),(0,Z.jsx)("span",{className:"ob-arquivo__marca","aria-hidden":"true",children:(0,Z.jsx)(en,{nome:e,file:t,src:n,aoVer:E})}),(0,Z.jsxs)("div",{className:"ob-arquivo__texto",children:[(0,Z.jsxs)("p",{className:"ob-arquivo__nome",children:[(0,Z.jsx)("span",{children:g}),(0,Z.jsx)("span",{children:h}),T!=null&&m!=="error"&&(0,Z.jsx)("span",{className:"ob-arquivo__parte","aria-hidden":"true",children:ye(T,{style:"percent",maximumFractionDigits:0})})]}),(0,Z.jsx)("p",{className:"ob-arquivo__meta","data-entra":w||void 0,children:O.flatMap((P,D)=>D?[" \xB7 ",P]:[P])},m),(0,Z.jsx)("div",{className:"ob-arquivo__barra","aria-hidden":f?void 0:!0,children:(0,Z.jsx)($0,{parte:T,nome:e})})]}),(0,Z.jsxs)("div",{className:"ob-arquivo__acoes",children:[m==="error"&&u&&(0,Z.jsx)(ht,{icon:(0,Z.jsx)(qi,{nome:"refresh"}),label:y("aui.file.retry",{name:e}),onClick:()=>u()}),l?(0,Z.jsx)(ht,{className:"ob-arquivo__botao",icon:C,label:y(f||m==="waiting"?"aui.file.cancel":"aui.file.remove",{name:e}),onClick:()=>l()}):(0,Z.jsx)("span",{className:"ob-arquivo__botao ob-arquivo__selo","aria-hidden":"true",children:C})]})]}),L!=null&&(0,Z.jsx)(Xi,{className:"ob-visor",size:"lg",open:L,onOpenChange:_,title:e,description:S||void 0,children:k==="texto"?(0,Z.jsx)(H0,{file:t,nome:e}):n?(0,Z.jsx)("img",{src:n,alt:e}):k==="imagem"&&(0,Z.jsx)(F0,{file:t,nome:e})})]})}var ql="cubic-bezier(0.22, 1, 0.36, 1)",W0=[];function V0({sai:e,pronta:t,aoSair:a,children:i}){let o=(0,me.useRef)(null),r=(n,s)=>({marginBottom:-(n.offsetHeight+parseFloat(getComputedStyle(n).marginTop))+"px",opacity:0,transform:s});return(0,me.useLayoutEffect)(()=>{t.current&&!fe()&&o.current.animate([r(o.current,"translateY(-10px) scale(0.97)"),{}],{duration:420,easing:ql})},[]),(0,me.useLayoutEffect)(()=>{let n=o.current;if(!e)return;if(n.contains(document.activeElement)){let l=u=>{let d=n[u];for(;d&&d.inert;)d=d[u];return d?.querySelector(".ob-arquivo__acoes button")};(l("nextElementSibling")??l("previousElementSibling")??n.closest(".ob-envio").querySelector(".ob-solta__area"))?.focus({preventScroll:!0})}if(n.inert=!0,fe())return a();let s=n.animate([{},{opacity:0,transform:`translateX(${Gt()?-28:28}px)`,offset:.45},r(n,`translateX(${Gt()?-28:28}px)`)],{duration:380,easing:ql,fill:"forwards"}),c=setTimeout(a,900);return s.onfinish=a,()=>{clearTimeout(c),s.onfinish=null,s.cancel(),n.inert=!1}},[e]),(0,Z.jsx)("li",{ref:o,children:i})}function $l(e,t){let a=t.map(o=>({file:o,sai:!1})),i=o=>a.findIndex(r=>r.file.id===o);return e.forEach(({file:o},r)=>{i(o.id)<0&&a.splice(r?i(e[r-1].file.id)+1:0,0,{file:o,sai:!0})}),a}function Xl({files:e=W0,onAdd:t,onReject:a,onOpen:i,onRemove:o,onRetry:r,title:n,description:s,label:c,hint:l,accept:u,maxSize:d,multiple:p=!0,disabled:m,error:f,onDone:g,done:h=!1,doneLabel:b,doneMessage:x,className:T,style:M,"aria-label":E}){re();let L=(0,me.useId)(),_=(0,me.useRef)(!1),k=(0,me.useRef)(null),[N,A]=(0,me.useState)(""),[I,w]=(0,me.useState)(e),[v,S]=(0,me.useState)(()=>$l([],e));I!==e&&(w(e),S($l(v,e))),(0,me.useEffect)(()=>{_.current=!0},[]),(0,me.useEffect)(()=>{let D=new Map(e.map(V=>[V.id,mr(V)])),B=k.current;if(k.current=D,!B)return;let q=e.filter(V=>B.has(V.id)&&B.get(V.id)!==D.get(V.id)).map(V=>({done:`${y("aui.file.done")}: ${V.name}`,error:`${V.name}: ${V.error||y("aui.file.failed")}`})[D.get(V.id)]).filter(Boolean);q.length&&A(q.join(". "))},[e]);let O=n===void 0?y("aui.file.title"):n,C=e.some(D=>["waiting","uploading"].includes(mr(D))),P=s===void 0?e.length?y("aui.file.count",{count:e.length}):y("aui.file.help"):s;return(0,Z.jsxs)("section",{className:Qo("ob-envio",T),style:M,"aria-labelledby":E||O==null?void 0:L,"aria-label":E,children:[O!=null&&(0,Z.jsx)("h2",{id:L,className:"ob-envio__titulo",children:O}),P!=null&&(0,Z.jsx)("p",{className:"ob-envio__apoio","aria-live":"polite",children:P}),(0,Z.jsx)(hr,{onFiles:t,onReject:a,accept:u,maxSize:d,multiple:p,disabled:m,label:c,hint:l,error:f}),(0,Z.jsx)("ul",{className:"ob-envio__lista",children:v.map(({file:{id:D,...B},sai:q})=>(0,Z.jsx)(V0,{sai:q,pronta:_,aoSair:()=>S(V=>V.filter(j=>!(j.sai&&j.file.id===D))),children:(0,Z.jsx)(gr,{...B,onOpen:i&&(()=>i(D)),onRemove:o&&(()=>o(D)),onRetry:r&&(()=>r(D))})},D))}),(0,Z.jsx)("span",{className:"ob-oculto",role:"status",children:N}),g&&(0,Z.jsx)(Ve,{className:"ob-envio__fim",variant:"primary",size:"lg",disabled:C||m,"data-feito":h||void 0,"aria-disabled":h||void 0,icon:h?(0,Z.jsx)(qi,{nome:"check",grosso:2.4}):void 0,onClick:()=>{h||g()},children:h?x??y("aui.file.allDone"):b??y("aui.file.finish")})]})}var J=F(U(),1),j0=({cima:e})=>(0,J.jsx)("span",{className:"ob-post__seta","data-cima":e||void 0,children:(0,J.jsx)(ue,{nome:"chevron-down",size:16})});function U0({fotos:e}){let[t,a]=(0,ut.useState)(0),[i,o]=(0,ut.useState)(!1),r=e.length,n=e[Math.min(t,r-1)],s=c=>a(l=>(l+c+r)%r);return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)("div",{className:"ob-fotos","data-quantas":Math.min(r,4),role:"group","aria-label":y("aui.post.photos",{count:r}),children:e.slice(0,4).map((c,l)=>(0,J.jsxs)("button",{type:"button","aria-haspopup":"dialog","aria-label":y("aui.post.photoOpen",{n:l+1,total:r,name:c.alt}),onClick:()=>{a(l),o(!0)},children:[(0,J.jsx)("img",{src:c.src,alt:"",loading:"lazy",draggable:!1}),l===3&&r>4&&(0,J.jsxs)("b",{children:["+",ye(r-4)]})]},c.src))}),(0,J.jsx)(Xi,{open:i,onOpenChange:o,size:"lg",title:r>1?y("aui.post.photo",{n:t+1,total:r}):n.alt,description:r>1?n.alt:void 0,children:(0,J.jsxs)("div",{className:"ob-fotos__visor",onKeyDown:c=>{let l={ArrowLeft:-1,ArrowRight:1}[c.key];l&&r>1&&(c.preventDefault(),s(l))},children:[(0,J.jsx)("img",{src:n.src,alt:n.alt},n.src),r>1&&(0,J.jsxs)("div",{className:"ob-fotos__pe",children:[(0,J.jsx)(ht,{icon:(0,J.jsx)(ue,{nome:"back"}),label:y("aui.post.photoPrev"),onClick:()=>s(-1)}),(0,J.jsx)("span",{"aria-hidden":"true",children:e.map((c,l)=>(0,J.jsx)("i",{"data-uso":l===t||void 0},c.src))}),(0,J.jsx)(ht,{className:"ob-fotos__adiante",icon:(0,J.jsx)(ue,{nome:"back"}),label:y("aui.post.photoNext"),onClick:()=>s(1)})]})]})})]})}function K0({arquivos:e,onOpen:t}){return(0,J.jsx)("ul",{className:"ob-post__arquivos",role:"list",children:e.map(a=>{let i=(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)("span",{className:"ob-arquivo__marca","aria-hidden":"true",children:(0,J.jsx)(en,{nome:a.name})}),(0,J.jsxs)("span",{className:"ob-linhao__texto",children:[(0,J.jsx)("b",{children:a.name}),a.detail&&(0,J.jsx)("small",{children:a.detail})]}),(0,J.jsx)(ue,{nome:"open"})]}),o=y("aui.file.open",{name:a.name});return(0,J.jsx)("li",{children:a.href?(0,J.jsx)("a",{className:"ob-linhao",href:a.href,target:"_blank",rel:"noreferrer","aria-label":o,children:i}):(0,J.jsx)("button",{type:"button",className:"ob-linhao","aria-label":o,onClick:()=>t?.(a),children:i})},a.id??a.name)})})}function G0({titulo:e,alvo:t,limite:a,onEnvia:i,onCancela:o}){let[r,n]=(0,ut.useState)(""),[s,c]=(0,ut.useState)(!1),[l,u]=(0,ut.useState)(!1),d=(0,ut.useRef)(null),p=r.trim().length>0&&!s,m=a-[...r].length;(0,ut.useEffect)(()=>{t&&d.current.focus()},[t?.id]);let f=()=>{o(),d.current.focus({preventScroll:!0})},g=async()=>{if(p){u(!1),c(!0);try{await i(r.trim()),n("")}catch{u(!0)}finally{c(!1),d.current?.focus({preventScroll:!0})}}};return(0,J.jsxs)("div",{className:"ob-escreve",children:[t&&(0,J.jsxs)("div",{className:"ob-escreve__para",children:[(0,J.jsx)(ue,{nome:"reply"}),(0,J.jsx)("span",{role:"status",children:Qa("aui.post.replyingTo",{name:(0,J.jsx)("b",{children:t.author})})}),(0,J.jsx)(ht,{icon:(0,J.jsx)(ue,{nome:"x",size:16}),size:"sm",label:y("aui.post.cancelReply"),onClick:f})]},t.id),(0,J.jsx)("span",{className:"ob-sr",role:"status",children:l?y("aui.post.failed"):""}),(0,J.jsx)(Ja,{erro:l?y("aui.post.failed"):null,children:(0,J.jsxs)("form",{className:"ob-escreve__campo",onSubmit:h=>{h.preventDefault(),g()},children:[(0,J.jsxs)("label",{children:[(0,J.jsx)("textarea",{ref:d,rows:1,value:r,readOnly:s,placeholder:y(t?"aui.post.writeReply":"aui.post.write"),"aria-label":t?y("aui.post.replyTo",{name:t.author}):y("aui.post.commentOn",{title:e}),enterKeyHint:"send",onChange:h=>{u(!1),n([...h.target.value].slice(0,a).join(""))},onKeyDown:h=>{h.key==="Escape"&&t&&(h.preventDefault(),f()),h.key==="Enter"&&!h.shiftKey&&!h.nativeEvent.isComposing&&(h.preventDefault(),g())}}),m<=40&&(0,J.jsx)("small",{className:"ob-num",role:"status",children:ye(m)})]}),(0,J.jsx)("button",{type:"submit",className:"ob-pede__envia","aria-label":y(t?"aui.post.sendReply":"aui.post.send"),"aria-disabled":!p||void 0,children:(0,J.jsx)(ue,{nome:"arrow-right"})})]})})]})}function Y0(e){let t=new Map(e.map(o=>[o.id,o])),a=o=>{let r=new Set;for(;o.replyTo!=null&&t.has(o.replyTo)&&!r.has(o.id);)r.add(o.id),o=t.get(o.replyTo);return o.replyTo!=null&&!t.has(o.replyTo)?o.replyTo:o.id},i=new Map;for(let o of e){let r=a(o);i.has(r)||i.set(r,{id:r,dono:t.get(r),respostas:[]}),r!==o.id&&i.get(r).respostas.push(o)}return[...i.values()].filter(o=>o.respostas.length||o.dono&&!o.dono.deleted)}function X0({titulo:e,comentarios:t,limite:a,onComment:i,onDelete:o,apaga:r}){let[n,s]=(0,ut.useState)(null),[c,l]=(0,ut.useState)([]),u=(0,ut.useId)(),d=new Map(t.map(h=>[h.id,h])),p=d.get(n)&&!d.get(n).deleted&&!r.fora(n)?d.get(n):null,m=Y0(t),f=h=>l(b=>b.includes(h)?b.filter(x=>x!==h):[...b,h]),g=(h,b)=>{let x=b?b.respostas.filter(N=>!r.fora(N.id)).length:0,T=b&&c.includes(b.id),M=!h||h.deleted,E=x>0&&(T?y("aui.post.hideReplies",{count:x}):y("aui.post.showReplies",{count:x})),L=x>0&&(0,J.jsx)(Ve,{size:"sm",variant:"secondary",iconRight:(0,J.jsx)(j0,{cima:T}),"aria-expanded":T,"aria-controls":u+b.id,"aria-label":M?E:`${E}: ${h.author}`,onClick:()=>f(b.id),children:E});if(M)return(0,J.jsx)("li",{className:"ob-comenta__um","data-morto":"",children:(0,J.jsxs)("div",{children:[y("aui.post.deleted"),L&&(0,J.jsx)("div",{className:"ob-comenta__faz",children:L})]})},b.id);let _=p?.id===h.id,k=h.replyTo!=null&&d.get(h.replyTo);return r.linha(h.id)??(0,J.jsxs)("li",{className:"ob-comenta__um","data-alvo":_||void 0,children:[(0,J.jsx)(Gi,{name:h.author,src:h.picture,size:32,"aria-hidden":"true"}),(0,J.jsxs)("div",{children:[(0,J.jsxs)("p",{children:[(0,J.jsx)("b",{children:h.author})," ",h.detail&&(0,J.jsx)("small",{children:h.detail})]}),k&&(0,J.jsx)("small",{children:y("aui.post.inReplyTo",{name:k.author})}),(0,J.jsx)("p",{children:h.text}),(i||L)&&(0,J.jsxs)("div",{className:"ob-comenta__faz",children:[i&&(0,J.jsx)(Ve,{size:"sm",variant:"secondary","aria-label":y("aui.post.replyTo",{name:h.author}),"aria-pressed":_,onClick:()=>s(_?null:h.id),children:y("aui.post.reply")}),L]})]}),h.mine&&o&&(0,J.jsx)(ht,{icon:(0,J.jsx)(ue,{nome:"trash",size:16}),size:"sm",label:y("aui.post.delete"),onClick:()=>r.apaga(h.id,y("aui.post.deleted"),()=>o(h.id))})]},h.id)};return(0,J.jsxs)("div",{className:"ob-comenta",children:[m.length?(0,J.jsx)("ul",{role:"list",children:m.map(h=>(0,J.jsxs)(ut.Fragment,{children:[g(h.dono,h),h.respostas.length>0&&(0,J.jsx)("li",{className:"ob-comenta__fio","data-abre":c.includes(h.id)||void 0,children:(0,J.jsx)(lo,{aberto:c.includes(h.id),id:u+h.id,children:(0,J.jsx)("ul",{role:"list",children:h.respostas.map(b=>g(b))})})})]},h.id))}):(0,J.jsx)("p",{className:"ob-comenta__vazio",children:y("aui.post.noComments")}),i&&(0,J.jsx)(G0,{titulo:e,alvo:p,limite:a,onCancela:()=>s(null),onEnvia:async h=>{if(await i(h,p?.id),p){let b=m.find(x=>x.id===p.id||x.respostas.some(T=>T.id===p.id))?.id;l(x=>b==null||x.includes(b)?x:[...x,b])}s(null)}})]})}function Ql({author:e,picture:t,icon:a="people",date:i,pinned:o=!1,title:r,when:n,text:s,photos:c=[],files:l=[],onOpenFile:u,likes:d=0,liked:p,defaultLiked:m=!1,onLike:f,comments:g,onComment:h,onDeleteComment:b,maxLength:x=300,link:T,defaultOpen:M=!1,titleAs:E="h3",className:L,..._}){re();let[k,N]=jt(p,m,f),[A]=(0,ut.useState)(k),[I,w]=(0,ut.useState)(M),[v,S]=(0,ut.useState)(null),O=(0,ut.useRef)(0),C=(0,ut.useId)(),P=Yo();(0,ut.useEffect)(()=>()=>clearTimeout(O.current),[]);let D=d+(p===void 0?Number(k)-Number(A):0),B=(g??[]).filter(j=>!j.deleted&&!P.fora(j.id)).length,q=async()=>{let j=!0;try{await navigator.clipboard.writeText(T)}catch{j=!1}S(j),clearTimeout(O.current),O.current=setTimeout(()=>S(null),2200)},V=v===null?"":y(v?"aui.post.linkCopied":"aui.post.linkFailed");return(0,J.jsxs)("article",{..._,"aria-labelledby":C+"t",className:qe("ob-post",L),children:[(0,J.jsxs)("div",{className:"ob-post__autor",children:[t?(0,J.jsx)(Gi,{name:e,src:t,size:40,"aria-hidden":"true"}):(0,J.jsx)("span",{className:"ob-linhao__marca",children:(0,J.jsx)(ue,{nome:a,size:20})}),(0,J.jsxs)("span",{className:"ob-linhao__texto",children:[(0,J.jsx)("b",{children:e}),i&&(0,J.jsx)("small",{children:i})]}),o&&(0,J.jsx)(Pa,{tone:"info",children:y("aui.post.pinned")})]}),(0,J.jsx)(E,{id:C+"t",children:r}),n&&(0,J.jsxs)("p",{className:"ob-post__quando",children:[(0,J.jsx)(ue,{nome:"clock",size:20}),(0,J.jsxs)("span",{children:[(0,J.jsx)("b",{children:n.title}),n.detail&&(0,J.jsx)("small",{children:n.detail})]})]}),s&&(0,J.jsx)("div",{className:"ob-post__texto",children:s}),c.length>0&&(0,J.jsx)(U0,{fotos:c}),l.length>0&&(0,J.jsx)(K0,{arquivos:l,onOpen:u}),(0,J.jsxs)("div",{className:"ob-post__reage",children:[(f||p!==void 0)&&(0,J.jsxs)("button",{type:"button",className:"ob-post__gosta","aria-pressed":k,"aria-label":y("aui.post.like",{count:D}),onClick:()=>N(!k),children:[(0,J.jsx)(ue,{nome:"heart",size:20}),(0,J.jsx)(Ka,{v:D,chave:ye(D)})]}),g&&(0,J.jsxs)("button",{type:"button","aria-expanded":I,"aria-controls":C,"aria-label":y("aui.post.comments",{count:B}),onClick:()=>w(!I),children:[(0,J.jsx)(ue,{nome:"comment",size:20}),(0,J.jsx)(Ka,{v:B,chave:ye(B)})]}),T&&(0,J.jsxs)("button",{type:"button",className:"ob-post__leva","aria-label":y("aui.post.copyLink"),"data-feito":v||void 0,onClick:q,children:[V&&(0,J.jsx)("span",{children:V}),(0,J.jsx)(ue,{nome:v?"check":"share",size:20})]})]}),(0,J.jsx)("span",{className:"ob-sr",role:"status",children:V}),g&&(0,J.jsx)(lo,{aberto:I,id:C,className:"ob-post__conversa",children:(0,J.jsx)(X0,{titulo:r,comentarios:g,limite:x,onComment:h,onDelete:b,apaga:P})})]})}var tn=F(le(),1);var mt=F(U(),1);function Jl({state:e="scanning",stream:t,children:a,hint:i,foundText:o,onType:r,typeLabel:n,onSettings:s,blockedTitle:c,blockedText:l,className:u,...d}){re();let p=(0,tn.useRef)(null),m=e==="found";(0,tn.useEffect)(()=>{let g=p.current;if(g)return g.srcObject=t??null,()=>{g.srcObject=null}},[t,e==="blocked"]);let f=r&&(0,mt.jsx)(Ve,{size:e==="blocked"?"md":"sm",variant:"secondary",onClick:r,children:n??y("aui.scan.type")});return e==="blocked"?(0,mt.jsxs)("div",{...d,className:qe("ob-leitor",u),"data-estado":e,children:[(0,mt.jsx)("span",{className:"ob-prazo__icone",children:(0,mt.jsx)(ue,{nome:"camera",size:28})}),(0,mt.jsx)("h3",{children:c??y("aui.scan.blocked")}),(0,mt.jsx)("p",{children:l??y(r?"aui.scan.blockedType":"aui.scan.blockedText")}),(s||r)&&(0,mt.jsxs)("div",{className:"ob-leitor__pe",children:[s&&(0,mt.jsx)(Ve,{onClick:s,children:y("aui.scan.settings")}),f]})]}):(0,mt.jsxs)("div",{...d,className:qe("ob-leitor",u),"data-estado":e,children:[(0,mt.jsxs)("div",{className:"ob-leitor__janela",children:[(0,mt.jsx)("div",{className:"ob-leitor__camera","aria-hidden":"true",children:a??(0,mt.jsx)("video",{ref:p,autoPlay:!0,muted:!0,playsInline:!0,tabIndex:-1})}),m?(0,mt.jsx)("span",{className:"ob-leitor__ok",children:(0,mt.jsx)(ue,{nome:"check",size:30})}):(0,mt.jsx)("span",{className:"ob-leitor__varre","aria-hidden":"true",children:(0,mt.jsx)("i",{})})]}),(0,mt.jsx)("p",{role:"status",children:m?(0,mt.jsx)("b",{children:o??y("aui.scan.found")}):i??y("aui.scan.hint")}),f&&(0,mt.jsx)("div",{className:"ob-leitor__pe",children:f})]})}var Mt=F(le(),1);var oe=F(U(),1),eu={graphite:(0,oe.jsxs)(oe.Fragment,{children:[(0,oe.jsx)("circle",{cx:"60",cy:"220",r:"150"}),(0,oe.jsx)("circle",{cx:"60",cy:"220",r:"96"})]}),copper:(0,oe.jsx)("path",{d:"M150 0H340V214H236L150 107Z"}),blue:(0,oe.jsxs)(oe.Fragment,{children:[(0,oe.jsx)("circle",{cx:"292",cy:"26",r:"132"}),(0,oe.jsx)("circle",{cx:"292",cy:"26",r:"84"})]}),green:(0,oe.jsxs)(oe.Fragment,{children:[(0,oe.jsx)("path",{d:"M0 150C80 96 150 214 234 146S330 96 340 104V214H0Z"}),(0,oe.jsx)("path",{d:"M0 184C90 138 160 236 246 178S330 140 340 146V214H0Z"})]}),purple:(0,oe.jsxs)(oe.Fragment,{children:[(0,oe.jsx)("path",{d:"M196 0H282L160 214H74Z"}),(0,oe.jsx)("path",{d:"M306 0H340V92L270 214H184Z"})]})},Z0=()=>(0,oe.jsxs)("svg",{className:"ob-cartao__chip",viewBox:"0 0 40 30","aria-hidden":"true",children:[(0,oe.jsx)("rect",{width:"40",height:"30",rx:"6"}),(0,oe.jsx)("path",{d:"M0 10.500h12.500M0 19.500h12.500M27.500 10.500H40M27.500 19.500H40M20 0v7M20 23v7M12.500 7h15v16h-15Z"})]}),Q0=()=>(0,oe.jsx)("svg",{className:"ob-cartao__ondas",viewBox:"0 0 20 24","aria-hidden":"true",children:(0,oe.jsx)("path",{d:"M3 8.500a7 7 0 0 1 0 7M8 5.500a13 13 0 0 1 0 13M13 2.500a19 19 0 0 1 0 19"})}),J0=({c:e})=>(0,oe.jsxs)(oe.Fragment,{children:[(0,oe.jsx)("svg",{className:"ob-cartao__arte",viewBox:"0 0 340 214",preserveAspectRatio:"none","aria-hidden":"true",children:eu[e.color]??eu.blue}),(0,oe.jsx)("i",{className:"ob-cartao__brilho","aria-hidden":"true"}),(0,oe.jsxs)("span",{className:"ob-cartao__alto",children:[(0,oe.jsx)("b",{children:e.name}),(0,oe.jsxs)("span",{className:"ob-cartao__lado",children:[e.kind&&(0,oe.jsx)("small",{children:e.kind}),(0,oe.jsxs)("small",{className:"ob-num","aria-hidden":"true",children:["\u2022\u2022\u2022\u2022 ",e.last4]})]})]}),(0,oe.jsx)("span",{className:"ob-cartao__meio",children:e.chip!==!1&&(0,oe.jsxs)(oe.Fragment,{children:[(0,oe.jsx)(Z0,{}),(0,oe.jsx)(Q0,{})]})}),(0,oe.jsxs)("span",{className:"ob-cartao__pe",children:[(0,oe.jsxs)("span",{children:[(0,oe.jsxs)("span",{className:"ob-cartao__numero ob-num",children:[(0,oe.jsx)("i",{"aria-hidden":"true",children:"\u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 "}),(0,oe.jsxs)("span",{className:"ob-sr",children:[y("aui.wallet.ending")," "]}),e.last4]}),(e.holder||e.expires)&&(0,oe.jsxs)("span",{className:"ob-cartao__dono",children:[e.holder&&(0,oe.jsx)("small",{children:e.holder}),e.expires&&(0,oe.jsxs)("small",{className:"ob-num",children:[(0,oe.jsxs)("span",{className:"ob-sr",children:[y("aui.wallet.expires")," "]}),e.expires]})]})]}),e.brand&&(0,oe.jsx)("span",{className:"ob-cartao__marca",children:e.brand})]})]});function tu({c:e,atual:t,...a}){return(0,oe.jsx)("button",{type:"button",...a,className:"ob-cartao","data-cor":e.color??"blue","aria-pressed":t,children:(0,oe.jsx)(J0,{c:e})})}function eh({c:e,currency:t}){let a=(0,Mt.useRef)(null),{amount:i,limit:o,note:r,label:n}=e.bill,s=it(o)&&o>0,c=s?lt(i/o,0,1):0,l=(d,p)=>ye(d,{style:"currency",currency:t,minimumFractionDigits:p,maximumFractionDigits:p});Za(a,c,d=>({comprimento:d.clientWidth,alto:d.clientHeight,grosso:4,borda:d.clientHeight/2}));let u=ye(s?i/o:0,{style:"percent",maximumFractionDigits:0});return(0,oe.jsxs)("div",{className:"ob-fatura",children:[(0,oe.jsxs)("div",{children:[(0,oe.jsx)("small",{children:n??y("aui.wallet.bill")}),(0,oe.jsx)("strong",{className:"ob-num",children:l(i)}),r&&(0,oe.jsx)("small",{children:r})]}),(0,oe.jsx)("span",{ref:a,className:"ob-fatura__sulco","aria-hidden":"true",hidden:!s}),s&&(0,oe.jsxs)("div",{className:"ob-fatura__pe",children:[(0,oe.jsx)("small",{children:y("aui.wallet.used",{percent:u})}),(0,oe.jsx)("small",{className:"ob-num",children:y("aui.wallet.free",{amount:l(Math.max(0,o-i),0)})})]})]})}function th(e,t){let a=Math.abs(e),i=e<0?-1:1,o=Math.min(a,1);return{zIndex:100-Math.round(a*10),transform:t?`translateX(${e*104}%)`:`perspective(1000px) translateX(${i*(o*62+Math.max(0,a-1)*17)}%) translateY(${o*6}px) rotateY(${-i*o*50}deg) scale(${1-o*.14})`}}var ah=.48;function au(e,t,a,i,o,r=1){for(;a>0;a-=.008){let n=Math.min(a,.008);e[1]+=((t-e[0])*i-e[1]*o)/r*n,e[0]+=e[1]*n}}function ih({ativa:e,children:t}){let a=(0,Mt.useRef)(null),i=(0,Mt.useRef)(null),o=(0,Mt.useRef)({quadro:0,v:{x:[0,0],y:[0,0],l:[0,0],gx:[0,0],gy:[0,0]},alvo:{}}),r=s=>{let c=o.current;if(c.alvo=s,c.quadro||!s.l&&!Object.values(c.v).some(([d,p])=>d||p))return;let l=0,u=d=>{let p=Math.min(.05,l?(d-l)/1e3:.016),m=i.current;if(l=d,!m){c.quadro=0;return}let f=!1;for(let M in c.v){let E=c.v[M],L=c.alvo[M]??0;au(E,L,p,240,22,.8),Math.abs(E[1])>.004||Math.abs(L-E[0])>.002?f=!0:(E[0]=L,E[1]=0)}let{x:g,y:h,l:b,gx:x,gy:T}=c.v;m.style.transform=`perspective(900px) rotateX(${g[0]}deg) rotateY(${h[0]}deg) scale(${1+b[0]*.02})`,m.style.setProperty("--gx",x[0]+"%"),m.style.setProperty("--gy",T[0]+"%"),m.style.setProperty("--gl",lt(b[0],0,1)),c.quadro=f?requestAnimationFrame(u):0};c.quadro=requestAnimationFrame(u)};return(0,Mt.useEffect)(()=>{e||r({})},[e]),(0,Mt.useEffect)(()=>{let s=o.current;return()=>{cancelAnimationFrame(s.quadro),s.quadro=0}},[]),(0,oe.jsx)("span",{ref:a,className:"ob-carteira__inclina",onPointerMove:s=>{if(!e||s.pointerType!=="mouse"||s.buttons||fe())return r({});let c=a.current.getBoundingClientRect(),l=lt((s.clientX-c.left)/c.width*2-1,-1,1),u=lt((s.clientY-c.top)/c.height*2-1,-1,1);r({x:-u*10,y:l*10,l:1,gx:l*35,gy:u*35})},onPointerLeave:()=>r({}),children:(0,oe.jsx)("span",{ref:i,children:t})})}function oh({cards:e,i:t,escolhe:a,label:i,painel:o}){let r=e.length-1,[n,s]=(0,Mt.useState)(t),[c,l]=(0,Mt.useState)(!1),u=(0,Mt.useRef)(null),d=(0,Mt.useRef)({pos:t,m:[t,0],alvo:t,quadro:0,pega:null}).current;(0,Mt.useEffect)(()=>l(fe()),[]);let p=E=>{d.m[0]=E,s(E)},m=()=>u.current.querySelector(".ob-carteira__capa").offsetWidth*ah,f=()=>{cancelAnimationFrame(d.quadro),d.quadro=0},g=E=>{if(d.alvo=E,f(),fe()||document.hidden)return d.m[1]=0,p(E);let L=0,_=k=>{au(d.m,E,Math.min(.05,L?(k-L)/1e3:.016),180,26),L=k,Math.abs(E-d.m[0])<.001&&Math.abs(d.m[1])<.01?(d.m=[E,0],d.quadro=0):d.quadro=requestAnimationFrame(_),s(d.m[0])};d.quadro=requestAnimationFrame(_)};(0,Mt.useEffect)(()=>{d.alvo!==t&&g(t)},[t]);let h=E=>{let L=lt(E,0,r);g(L),a(L)},b=(0,Mt.useRef)(h);(0,Mt.useEffect)(()=>{b.current=h});let x=Uo({anda:(E,L,_)=>{let k=d.pega??(d.pega=(f(),{pos:d.m[0],x:_.clientX,t:_.timeStamp,v:0})),N=_.timeStamp-k.t;N>0&&(k.v=.6*((_.clientX-k.x)/N)+.4*k.v,k.x=_.clientX,k.t=_.timeStamp);let A=k.pos-E/m();p(A<0?A/3:A>r?r+(A-r)/3:A)},fim:(E,L)=>{let _=d.pega;if(d.pega=null,!E||!_)return;let k=L.timeStamp-_.t>80?0:_.v;d.m[1]=-k*1e3/m(),h(k<-.3?Math.ceil(d.m[0]):k>.3?Math.floor(d.m[0]):Math.round(d.m[0]))}});(0,Mt.useEffect)(()=>{let E=u.current,L=0,_=k=>{Math.abs(k.deltaX)<=Math.abs(k.deltaY)||k.ctrlKey||(k.preventDefault(),f(),d.m[1]=0,p(lt(d.m[0]+k.deltaX/m(),0,r)),clearTimeout(L),L=setTimeout(()=>b.current(Math.round(d.m[0])),120))};return E.addEventListener("wheel",_,{passive:!1}),()=>{E.removeEventListener("wheel",_),clearTimeout(L),f()}},[r]);let T=E=>{let L={ArrowLeft:t-1,ArrowRight:t+1,Home:0,End:r}[E.key];if(L===void 0)return;E.preventDefault();let _=lt(L,0,r);h(_),E.currentTarget.querySelectorAll("button")[_]?.focus({preventScroll:!0})},M=lt(n,0,r);return(0,oe.jsxs)(oe.Fragment,{children:[(0,oe.jsx)("div",{className:"ob-carteira__fila",ref:u,role:"group","aria-label":i,...x,onKeyDown:T,children:e.map((E,L)=>(0,oe.jsx)("div",{className:"ob-carteira__capa",style:th(L-n,c),children:(0,oe.jsx)(ih,{ativa:L===t,children:(0,oe.jsx)(tu,{c:E,atual:L===t,tabIndex:L===t?0:-1,onClick:()=>h(L)})})},E.id))}),r>0&&(0,oe.jsx)("div",{className:"ob-carteira__pontos","aria-hidden":"true",children:e.map((E,L)=>{let _=Math.max(0,1-Math.abs(L-M));return(0,oe.jsx)("button",{type:"button",tabIndex:-1,onClick:()=>h(L),children:(0,oe.jsx)("i",{style:{width:6+12*_,opacity:.35+.65*_}})},E.id)})}),(0,oe.jsx)("div",{className:"ob-carteira__folhas",children:e.map((E,L)=>{let _=Math.abs(L-M)<1;return(0,oe.jsx)("div",{style:c?{visibility:L===t?"visible":"hidden"}:{transform:`translateX(${(L-M)*100}%)`,visibility:_?"visible":"hidden"},children:o(E)},E.id)})})]})}function nh({cards:e,i:t,escolhe:a,label:i,painel:o}){let[r,n]=(0,Mt.useState)(()=>e.map(u=>u.id)),s=e[t].id,c=e.map(u=>u.id),l=[...r.filter(u=>u!==s&&c.includes(u)),...c.filter(u=>u!==s&&!r.includes(u)),s];return l.join()!==r.join()&&n(l),(0,oe.jsxs)(oe.Fragment,{children:[(0,oe.jsx)("div",{className:"ob-carteira__pilha",role:"group","aria-label":i,style:{"--quantos":e.length-1},children:e.map((u,d)=>{let p=l.indexOf(u.id);return(0,oe.jsx)(tu,{c:u,atual:d===t,style:{"--l":p,zIndex:p},onClick:()=>a(d)},u.id)})}),(0,oe.jsx)("div",{className:"ob-carteira__folha",children:o(e[t])},s)]})}function iu({cards:e,value:t,defaultValue:a,onChange:i,variant:o="queue",currency:r,label:n,detail:s,className:c,...l}){re();let[u,d]=jt(t,a??e[0]?.id,i),p=Math.max(0,e.findIndex(g=>g.id===u)),m=o==="stack"?nh:oh;if(!e.length)return null;let f=g=>s?s(g):g.bill&&(0,oe.jsx)(eh,{c:g,currency:r});return(0,oe.jsx)("div",{...l,className:qe("ob-carteira",c),children:(0,oe.jsx)(m,{cards:e,i:p,escolhe:g=>d(e[g].id),label:n??y("aui.wallet.cards"),painel:f})})}var ou=F(le(),1);var we=F(U(),1),nu=["purple","amber","teal","red"],br=nu.length;function rh(e,t){let a=e.map(r=>({...r,value:it(r.value)&&r.value>0?r.value:0})),i=(r,n)=>({...r,cor:`var(--color-${r.color??nu[n]})`});if(a.length<=br)return a.map(i);let o=a.slice(br);return[...a.slice(0,br).map(i),{id:"outros",label:t,icon:"more",value:o.reduce((r,n)=>r+n.value,0),cor:"var(--color-muted)"}]}function sh(e){let t=u=>u.reduce((d,p)=>d+p,0),a=t(e),i=[];if(!a)return e.map(()=>[0,0,0,0]);let o=e[0]/a,r=a-e[0],n=r?e[1]/r:0,s=e.slice(2),c=t(s);i.push([0,0,o,1]),e.length>1&&i.push([o,0,1-o,c?n:1]);let l=o;for(let u of s){let d=c?(1-o)*u/c:0;i.push([l,n,d,1-n]),l+=d}return i}function ch(e){let t=e.reduce((l,u)=>l+u,0)||1,a=e.map((l,u)=>({r:104*Math.sqrt(l/t),x:[112,226,196,84,150][u],y:[112,92,196,212,40][u]}));for(let l=0;l<260;l++){for(let u of a)u.x+=(150-u.x)*.02,u.y+=(128-u.y)*.02;for(let u=0;u<a.length;u++)for(let d=u+1;d<a.length;d++){let p=a[u],m=a[d],f=m.x-p.x,g=m.y-p.y,h=Math.hypot(f,g)||1,b=(p.r+m.r+9-h)/2;b>0&&(p.x-=f/h*b,p.y-=g/h*b,m.x+=f/h*b,m.y+=g/h*b)}}let i=l=>[Math.min(...a.map(u=>u[l]-u.r)),Math.max(...a.map(u=>u[l]+u.r))],[o,r]=i("x"),[n,s]=i("y"),c=Math.min(1,300/(r-o),256/(s-n));return a.map(l=>({r:l.r*c,x:150+(l.x-(o+r)/2)*c,y:128+(l.y-(n+s)/2)*c}))}var lh=e=>Math.round(e*100)/100,vi=e=>lh(e*100)+"%";function uh({l:e,i:t,escolhe:a,parte:i,format:o}){let r=e.filter(c=>c.value>0).length,n=e[t],s=0;return(0,we.jsxs)(we.Fragment,{children:[(0,we.jsxs)("div",{className:"ob-rosca",children:[(0,we.jsx)("svg",{viewBox:"0 0 200 200","aria-hidden":"true",children:e.map((c,l)=>{let u=i(c),d=s,p=l===t,m=r>1?p?.062:.046:0;return s+=u,u>0&&(0,we.jsx)("circle",{cx:"100",cy:"100",r:"78",pathLength:"1","data-uso":p||void 0,style:{stroke:c.cor},strokeDasharray:`${Math.max(.004,u-m).toFixed(4)} 2`,strokeDashoffset:(-d-m/2).toFixed(4),onClick:()=>a(l)},c.id)})}),(0,we.jsxs)("span",{className:"ob-rosca__meio","aria-hidden":"true",style:{"--c":n.cor},children:[(0,we.jsx)(ue,{nome:n.icon,size:22}),(0,we.jsx)("b",{children:n.label},n.id),(0,we.jsx)("strong",{className:"ob-num",children:ye(i(n),{style:"percent",maximumFractionDigits:0})}),(0,we.jsx)("small",{className:"ob-num",children:o(n.value)})]})]}),(0,we.jsxs)("ul",{className:"ob-parte__lista",role:"list",children:[(0,we.jsx)(Hi,{como:"li"}),e.map((c,l)=>(0,we.jsx)("li",{children:(0,we.jsxs)("button",{type:"button","data-uso":l===t||void 0,"aria-pressed":l===t,onClick:()=>a(l),children:[(0,we.jsx)("i",{style:{background:c.cor},"aria-hidden":"true"}),(0,we.jsx)("span",{children:c.label}),(0,we.jsx)("span",{className:"ob-sr",children:ye(i(c),{style:"percent",maximumFractionDigits:0})}),(0,we.jsx)("b",{className:"ob-num",children:o(c.value)})]})},c.id))]})]})}function dh({l:e,i:t,escolhe:a,parte:i,format:o,total:r,tipo:n}){let s=e.map(p=>p.value),c=s.join(),l=(0,ou.useMemo)(()=>n==="blocks"?sh(s):ch(s),[c,n]),u=p=>ye(i(p),{style:"percent",maximumFractionDigits:0}),d=e[t];return(0,we.jsxs)(we.Fragment,{children:[(0,we.jsx)("div",{className:n==="blocks"?"ob-blocos":"ob-bolhas",children:e.map((p,m)=>{if(!p.value)return null;let f=l[m],g=n==="blocks"?{left:vi(f[0]),top:vi(f[1]),width:vi(f[2]),height:vi(f[3])}:{left:vi(f.x/300),top:vi(f.y/256),width:vi(f.r*2/300)};return(0,we.jsx)("button",{type:"button","aria-pressed":m===t,"aria-label":`${p.label}, ${o(p.value)}, ${u(p)}`,title:p.label,onClick:()=>a(m),style:{...g,"--c":p.cor},"data-miuda":(n==="blocks"?f[2]<.2||f[3]<.3:f.r<34)||void 0,children:n==="blocks"?(0,we.jsxs)("span",{children:[(0,we.jsxs)("span",{className:"ob-blocos__alto",children:[(0,we.jsx)(ue,{nome:p.icon,size:20}),m===t&&(0,we.jsx)(ue,{nome:"check"})]}),(0,we.jsxs)("span",{children:[(0,we.jsx)("b",{className:"ob-num",children:u(p)}),(0,we.jsx)("small",{children:p.label})]})]}):(0,we.jsxs)(we.Fragment,{children:[(0,we.jsx)(ue,{nome:p.icon,size:f.r>44?22:18}),(0,we.jsx)("b",{className:"ob-num",children:u(p)})]})},p.id)})}),(0,we.jsxs)("p",{className:"ob-parte__diz",role:"status",children:[(0,we.jsx)("i",{style:{background:d.cor},"aria-hidden":"true"}),(0,we.jsx)("b",{children:d.label}),": ",y("aui.share.of",{amount:o(d.value),total:o(r)})]})]})}function ru({parts:e,variant:t="ring",value:a,defaultValue:i,onChange:o,label:r,format:n=ia,className:s,...c}){re();let l=rh(e,y("aui.share.others")),u=l.reduce((h,b)=>h+b.value,0),[d,p]=jt(a,i,o),m=l.findIndex(h=>h.id===d),f=Math.max(0,m),g={l,i:f,format:n,parte:h=>u?h.value/u:0,escolhe:h=>p(l[h].id)};return(0,we.jsx)("div",{...c,role:"group","aria-label":r,className:qe("ob-parte",s),children:u?t==="ring"?(0,we.jsx)(uh,{...g}):(0,we.jsx)(dh,{...g,total:u,tipo:t}):(0,we.jsx)("p",{className:"ob-parte__diz",children:y("aui.trend.empty")})})}var su=F(le(),1);var ge=F(U(),1),ph=(e,t)=>{let a=t;return e.map(i=>{let o=i.opening??a;return a=o+i.in-i.out,o})};function mh({x:e,format:t}){let a=e.in-e.out,i=e.name??e.label,o=e.in>0&&ye(Math.abs(a)/e.in,{style:"percent",maximumFractionDigits:0});return(0,ge.jsxs)("div",{className:"ob-saldo",children:[(0,ge.jsxs)("div",{className:"ob-saldo__alto","data-falta":a<0||void 0,children:[(0,ge.jsx)("small",{children:y(a<0?"aui.flow.short":a>0?"aui.flow.left":"aui.flow.even",{name:i})}),(0,ge.jsx)("strong",{children:(0,ge.jsx)(Ka,{v:a,chave:t(Math.abs(a))})}),(0,ge.jsx)("small",{className:"ob-num",children:o&&a!==0?y(a<0?"aui.flow.shortPart":"aui.flow.leftPart",{percent:o}):"\xA0"})]}),(0,ge.jsx)("dl",{children:[["in",e.in],["out",e.out]].map(([r,n])=>(0,ge.jsxs)("div",{"data-lado":r,children:[(0,ge.jsxs)("dt",{children:[(0,ge.jsx)("i",{"aria-hidden":"true"}),y("aui.flow."+r)]}),(0,ge.jsx)("dd",{children:(0,ge.jsx)(Ka,{v:n,chave:t(n)})})]},r))})]})}function fh({periods:e,i:t,escolhe:a,format:i,espelho:o}){let r=(0,su.useRef)(null),n=e.length-1,s=Math.max(1e-9,...e.flatMap(u=>[u.in,u.out])),c=u=>{if(!u.buttons)return;let d=r.current.getBoundingClientRect();a(lt(Math.floor((u.clientX-d.left)/d.width*e.length),0,n))},l=u=>{let d={ArrowLeft:t-1,ArrowRight:t+1,Home:0,End:n}[u.key];if(d===void 0)return;u.preventDefault();let p=lt(d,0,n);a(p),r.current.querySelectorAll("button")[p].focus({preventScroll:!0})};return(0,ge.jsxs)(ge.Fragment,{children:[(0,ge.jsx)(mh,{x:e[t],format:i}),(0,ge.jsxs)("div",{className:"ob-balanco__colunas","data-espelho":o||void 0,ref:r,role:"group","aria-label":y("aui.flow.periods"),style:{"--quantos":e.length},onPointerMove:c,onKeyDown:l,children:[(0,ge.jsx)(Hi,{}),e.map((u,d)=>{let p=u.in-u.out,m=u.name??u.label;return(0,ge.jsxs)("button",{type:"button","data-uso":d===t||void 0,"aria-pressed":d===t,tabIndex:d===t?0:-1,"aria-label":`${m}: ${y("aui.flow.in")} ${i(u.in)}, ${y("aui.flow.out")} ${i(u.out)}. ${y(p<0?"aui.flow.short":p>0?"aui.flow.left":"aui.flow.even",{name:m})}${p?": "+i(Math.abs(p)):""}`,onClick:()=>a(d),children:[(0,ge.jsxs)("span",{className:"ob-balanco__par",children:[(0,ge.jsx)("i",{"data-lado":"in",style:{"--v":u.in/s}}),(0,ge.jsx)("i",{"data-lado":"out",style:{"--v":u.out/s}}),o&&(0,ge.jsx)("em",{style:{"--s":p/s}})]}),(0,ge.jsx)("small",{children:u.label})]},u.id??u.label)})]}),o&&(0,ge.jsxs)("p",{className:"ob-balanco__chave",children:[(0,ge.jsx)("em",{"aria-hidden":"true"}),y("aui.flow.balance")]})]})}function hh({periods:e,i:t,escolhe:a,format:i,curto:o,opening:r}){let n=e[t],s=e.length-1,c=ph(e,r)[t],l=c+n.in,u=l-n.out,d=n.name??n.label,p=Math.min(0,c,u),m=Math.max(l,c,0),f=x=>(x-p)/(m-p||1)*100,g=[["had",0,c,c],["in",c,l,l],["out",l,u,u],["has",0,u,null]],h={had:c,in:n.in,out:n.out,has:u},b={in:"+",out:"\u2212"};return(0,ge.jsxs)(ge.Fragment,{children:[(0,ge.jsxs)("div",{className:"ob-balanco__mes",children:[(0,ge.jsx)(ht,{icon:(0,ge.jsx)(ue,{nome:"back"}),label:y("aui.flow.prev"),disabled:!t,onClick:()=>a(t-1)}),(0,ge.jsx)("b",{"aria-live":"polite",children:d}),(0,ge.jsx)(ht,{className:"ob-fotos__adiante",icon:(0,ge.jsx)(ue,{nome:"back"}),label:y("aui.flow.next"),disabled:t===s,onClick:()=>a(t+1)})]}),(0,ge.jsx)("div",{className:"ob-ponte",role:"img","aria-label":`${d}: ${g.map(([x])=>`${y("aui.flow."+x)} ${i(h[x])}`).join(", ")}`,children:g.map(([x,T,M,E])=>{let L=f(Math.min(T,M)),_=f(Math.max(T,M))-L;return(0,ge.jsxs)("div",{"data-lado":x,children:[(0,ge.jsxs)("span",{className:"ob-ponte__area",children:[(0,ge.jsxs)("b",{className:"ob-num",style:{bottom:`calc(${L+_}% + 7px)`},children:[b[x],o(h[x])]}),(0,ge.jsx)("i",{style:{bottom:L+"%",height:_+"%"}}),E!==null&&(0,ge.jsx)("u",{style:{bottom:f(E)+"%"}})]}),(0,ge.jsx)("small",{children:y("aui.flow."+x)})]},x)})}),(0,ge.jsx)("p",{className:"ob-parte__diz",role:"status",children:u===c?y("aui.flow.same"):Qa(u>c?"aui.flow.more":"aui.flow.less",{amount:(0,ge.jsx)("b",{children:i(Math.abs(u-c))})})})]})}function cu({periods:e,variant:t="pairs",value:a,defaultValue:i,onChange:o,opening:r=0,label:n,format:s=ia,formatShort:c,className:l,...u}){re();let d=b=>b.id??b.label,[p,m]=jt(a,i,o),f=e.findIndex(b=>d(b)===p),g=f<0?e.length-1:f,h={periods:e,i:g,format:s,escolhe:b=>m(d(e[b]))};return(0,ge.jsx)("div",{...u,role:"group","aria-label":n,className:qe("ob-balanco",l),children:e.length?t==="bridge"?(0,ge.jsx)(hh,{...h,curto:c??s,opening:r}):(0,ge.jsx)(fh,{...h,espelho:t==="mirror"}):(0,ge.jsx)("p",{className:"ob-parte__diz",children:y("aui.trend.empty")})})}var Wi=F(le(),1);var ka=F(U(),1),du=72,oi=35,$i=80,mo=(e,t)=>`hsl(${e} ${du}% ${t}%)`;function an(e,t){let a=du/100*Math.min(t/100,1-t/100),i=o=>{let r=(o+e/30)%12;return Math.round(255*(t/100-a*Math.max(-1,Math.min(r-3,9-r,1)))).toString(16).padStart(2,"0")};return("#"+i(0)+i(8)+i(4)).toUpperCase()}function fo(e){let t=/^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(e??"");if(!t)return null;let[a,i,o]=t.slice(1).map(l=>parseInt(l,16)/255),r=Math.max(a,i,o),n=Math.min(a,i,o),s=r-n,c=s?r===a?(i-o)/s%6:r===i?(o-a)/s+2:(a-i)/s+4:0;return{h:hi(Math.round(c*60),360),l:lt(Math.round((r+n)/2*100),oi,$i)}}function gh(e){let t=/^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(e??"");if(!t)return!1;let[a,i,o]=t.slice(1).map(n=>parseInt(n,16)/255).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4),r=.2126*a+.7152*i+.0722*o;return 1.05/(r+.05)>(r+.05)/.0617}var lu=(e,t)=>({onPointerDown:a=>{a.button||(a.preventDefault(),e.current=!0,a.currentTarget.setPointerCapture(a.pointerId),a.currentTarget.querySelector('[role="slider"]').focus({preventScroll:!0}),t(a))},onPointerMove:a=>{e.current&&t(a)},onPointerUp:()=>{e.current=!1},onPointerCancel:()=>{e.current=!1}}),uu=(e,t)=>{let a={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,PageUp:6,PageDown:-6}[e.key];a&&(e.preventDefault(),t(a))};function pu({value:e,defaultValue:t="#4BC87A",onChange:a,label:i,icon:o,disabled:r=!1,className:n,...s}){re();let[c,l]=jt(e,t,a),[u,d]=(0,Wi.useState)(()=>fo(c)??fo("#4BC87A")),p=(c??"").toUpperCase(),m=(0,Wi.useRef)(!1),f=(0,Wi.useRef)(!1),[g,h]=(0,Wi.useState)(p);g!==p&&(h(p),an(u.h,u.l)!==p&&d(fo(c)??u));let{h:b,l:x}=u,T=b*Math.PI/180,M=y("aui.color.names").split(",")[Math.round(b/30)%12],E=w=>{let v={...u,...w};v.h===b&&v.l===x||(d(v),l(an(v.h,v.l)))},L=w=>{let v=w.currentTarget.getBoundingClientRect();E({h:hi(Math.round(Math.atan2(w.clientX-v.left-v.width/2,-(w.clientY-v.top-v.height/2))*180/Math.PI),360)})},_=w=>{let v=w.currentTarget.getBoundingClientRect();E({l:Math.round(oi+lt((w.clientX-v.left-16)/(v.width-32),0,1)*($i-oi))})},k={role:"slider",tabIndex:r?-1:0,"aria-disabled":r||void 0},N=w=>Math.round(w*100)/100,A=(x-oi)/($i-oi),I=an(b,x)===p||!fo(c)?mo(b,x):c;return(0,ka.jsxs)("div",{...s,role:"group","aria-label":i??y("aui.color.label"),"aria-disabled":r||void 0,className:qe("ob-cor",n),children:[(0,ka.jsxs)("div",{className:"ob-cor__roda",...r?{}:lu(m,L),children:[(0,ka.jsx)("span",{className:"ob-cor__anel","aria-hidden":"true"}),(0,ka.jsx)("span",{className:"ob-cor__meio","data-branco":gh(fo(c)?c:an(b,x))||void 0,style:{background:I},children:(0,ka.jsx)(ue,{nome:o,size:34})}),(0,ka.jsx)("span",{...k,className:"ob-cor__bola","aria-label":y("aui.color.hue"),"aria-valuemin":0,"aria-valuemax":359,"aria-valuenow":b,"aria-valuetext":`${M}, ${p}`,style:{left:N(50+42*Math.sin(T))+"%",top:N(50-42*Math.cos(T))+"%","--c":mo(b,x)},onKeyDown:w=>{r||uu(w,v=>E({h:hi(b+v*5,360)}))}})]}),(0,ka.jsxs)("div",{className:"ob-cor__faixa",...r?{}:lu(f,_),children:[(0,ka.jsx)("i",{style:{background:`linear-gradient(90deg, ${mo(b,oi)}, ${mo(b,$i)})`},"aria-hidden":"true"}),(0,ka.jsx)("span",{...k,className:"ob-cor__bola","aria-label":y("aui.color.light"),"aria-valuemin":oi,"aria-valuemax":$i,"aria-valuenow":x,"aria-valuetext":ye(x/100,{style:"percent"}),style:{left:`calc(16px + (100% - 32px) * ${N(A)})`,"--c":mo(b,x)},onKeyDown:w=>{r||uu(w,v=>E({l:lt(x+v*2,oi,$i)}))}})]}),(0,ka.jsx)("b",{className:"ob-num","aria-hidden":"true",children:p})]})}var rn=F(le(),1);var Na=F(le(),1);var Ma=270,Oa=-135,vr=45,xr=120,bh=200,Vi=(e,t,a)=>Math.min(a,Math.max(t,e)),yr=e=>{let[t,a=0]=String(e).split("e");return Vi((t.split(".")[1]??"").length-a,0,12)};function on({value:e,defaultValue:t,onChange:a,min:i,max:o,step:r,format:n,salta:s,folga:c=0,recolhido:l=!1}){let u=o-i>0?o-i:0,d=r>0?r:1,p=Math.max(yr(d),yr(i)),m=Math.floor(u/d+1e-9),f=C=>+(i+Vi(Math.round((C-i)/d)||0,0,m)*d).toFixed(p),g=n??(C=>ye(C,{minimumFractionDigits:yr(d),maximumFractionDigits:p})),h=C=>u?(C-i)/u:0,[b,x]=(0,Na.useState)(t??i),T=f(e!==void 0?e:b),M=l?0:h(T),E=(0,Na.useRef)(null),L=(0,Na.useRef)(null),_=(0,Na.useRef)(null),k=g(T),[N]=(0,Na.useState)(()=>({pos:M,alvo:M,quadro:0,ritmo:xr,dito:T,recolhido:l,inicio:{pos:M,texto:k}}));Object.assign(N,{campo:E,disco:L,atual:T,passo:d,escreve:g,passos:m,pontas:[g(i),g(f(o))],textoEm:C=>g(f(i+C*u))});let A=()=>{if(fe())return N.pos=N.alvo,N.desenha(1/0);if(N.quadro)return;let C,P=D=>{let B=C===void 0?16:Math.min(50,D-C),q=N.alvo-N.pos;C=D,N.pos=Math.abs(q)<8e-4?N.alvo:N.pos+q*(1-Math.exp(-B/N.ritmo));let V=N.desenha(B);N.quadro=N.pos===N.alvo&&!V?0:requestAnimationFrame(P)};N.quadro=requestAnimationFrame(P)};(0,Na.useLayoutEffect)(()=>{(T!==N.dito||l!==N.recolhido)&&(N.ritmo=xr,N.dito=T,N.recolhido=l),N.alvo=M,N.pos!==N.alvo?A():N.quadro||N.desenha(1/0)}),(0,Na.useEffect)(()=>()=>{cancelAnimationFrame(N.quadro),N.quadro=0},[N]);let I=(C,P)=>{let D=f(C);N.ritmo=P,D!==N.dito&&(N.dito=D,e===void 0&&x(D),a?.(D))};N.gira=(C,P)=>I(i+Vi(C,0,1)*u,P);let w=C=>{let P=L.current.getBoundingClientRect(),D=C.clientX-P.left-P.width/2,B=C.clientY-P.top-P.height/2;return{a:Math.atan2(D,-B)*180/Math.PI,d:Math.hypot(D,B)*2/P.width}},v=C=>{if(C.button!==0||_.current||E.current.matches(":disabled"))return;let P=w(C);E.current.focus({preventScroll:!0});try{L.current.setPointerCapture(C.pointerId)}catch{}_.current={id:C.pointerId,a:P.a,bruto:h(T)},L.current.dataset.pega="",P.d>s&&Math.abs(P.a-Oa-h(T)*Ma)>=c&&N.gira(_.current.bruto=Vi((P.a-Oa)/Ma,0,1),xr)},S=C=>{let P=_.current;if(!P||P.id!==C.pointerId)return;let D=w(C);if(D.d<.12){P.a=null;return}if(P.a!==null){let B=(D.a-P.a+540)%360-180;B&&N.gira(P.bruto=Vi(P.bruto+B/Ma,-1/3,4/3),vr)}P.a=D.a},O=C=>{_.current?.id===C.pointerId&&(_.current=null,delete L.current.dataset.pega)};return(0,Na.useEffect)(()=>{let C=L.current,P={t:-1/0,meu:!1,bruto:0},D=q=>{q.timeStamp-P.t>bh&&(P.meu=C.contains(q.target)?null:!1),P.t=q.timeStamp},B=q=>{if(P.meu===!1||q.ctrlKey||E.current.matches(":disabled"))return;let V=q.deltaMode===1?16:q.deltaMode===2?400:1,j=(Math.abs(q.deltaY)>=Math.abs(q.deltaX)?-q.deltaY:q.deltaX)*V;j&&(P.meu===null&&(P.bruto=N.alvo,P.meu=j>0?N.alvo<1:N.alvo>0,!P.meu)||(q.preventDefault(),P.bruto=Vi(P.bruto+j/Math.min(2e3,Math.max(1,N.passos)*100),0,1),N.gira(P.bruto,vr)))};return window.addEventListener("wheel",D,{capture:!0,passive:!0}),C.addEventListener("wheel",B,{passive:!1}),()=>{window.removeEventListener("wheel",D,{capture:!0}),C.removeEventListener("wheel",B)}},[N]),N.noCampo={type:"range",dir:"ltr",min:i,max:o,step:d,value:T,onChange:C=>I(C.target.valueAsNumber,vr)},N.noDisco={ref:L,"aria-hidden":"true",onMouseDown:C=>C.preventDefault(),onPointerDown:v,onPointerMove:S,onPointerUp:O,onPointerCancel:O,onLostPointerCapture:O},N}var nn=(e,t)=>a=>{if(e.current=a,typeof t=="function")return t(a);t&&(t.current=a)};var St=F(U(),1),ji=51,vh=75,xh=Array.from({length:ji},(e,t)=>{let a=Oa+t*Ma/(ji-1),i=a*Math.PI/180;return{"--a":+a.toFixed(2)+"deg","--lx":+(Math.cos(i)+Math.sin(i)).toFixed(3),"--ly":+(Math.cos(i)-Math.sin(i)).toFixed(3)}}),yh=(()=>{let t=(a,i)=>{let o=i*2*Math.PI/48;return(100+a*Math.sin(o)).toFixed(2)+" "+(100-a*Math.cos(o)).toFixed(2)};return"M"+t(91,0)+Array.from({length:48},(a,i)=>"Q"+t(107,i+.5)+" "+t(91,i+1)).join("")+"Z"})();function mu({value:e,defaultValue:t,onChange:a,min:i=0,max:o=100,step:r=1,label:n,format:s,size:c="md",disabled:l=!1,name:u,id:d,className:p,style:m,ref:f,...g}){re();let h=on({value:e,defaultValue:t,onChange:a,min:i,max:o,step:r,format:s,salta:.78}),{inicio:b,disco:x,pontas:T,atual:M}=h,E=Math.round(b.pos*(ji-1)),L=(0,rn.useRef)(null),[_]=(0,rn.useState)(()=>({indice:E,calor:Array.from({length:ji},(N,A)=>+(A===E))}));h.desenha=N=>{let A=x.current?.querySelectorAll(".ob-roda__risco");if(!A)return!1;let I=_.indice,w=_.indice=Math.round(h.pos*(ji-1));for(let S=0;S<ji;S++){let O=S>=Math.min(I,w)&&S<=Math.max(I,w)&&I!==w,C=S===w||O&&N!==1/0?1:_.calor[S]*Math.exp(-N/vh);C<.02&&(C=0),C!==_.calor[S]&&(A[S].lastChild.style.opacity=+(_.calor[S]=C).toFixed(3)),O&&A[S].toggleAttribute("data-cheio",S<w)}x.current.style.setProperty("--giro",(Oa+h.pos*Ma).toFixed(2)+"deg");let v=h.textoEm(h.pos);return L.current.textContent!==v&&(L.current.textContent=v),_.calor.some((S,O)=>S!==+(O===w))};let k=Math.max(...T.map(N=>N.length));return(0,St.jsxs)("div",{className:["ob-roda",p].filter(Boolean).join(" "),"data-size":c,style:m,children:[(0,St.jsx)("input",{...g,...h.noCampo,ref:nn(h.campo,f),className:"ob-roda__campo",id:d,name:u,disabled:l,"aria-label":g["aria-label"]??(g["aria-labelledby"]?void 0:n),"aria-valuetext":h.escreve(M)}),(0,St.jsxs)("div",{...h.noDisco,className:"ob-roda__disco",children:[xh.map((N,A)=>(0,St.jsx)("i",{className:"ob-roda__risco",style:N,"data-cheio":A<E?"":void 0,children:(0,St.jsx)("b",{style:{opacity:A===E?1:0}})},A)),(0,St.jsx)("span",{className:"ob-roda__sulco"}),(0,St.jsx)("span",{className:"ob-roda__borda",children:(0,St.jsx)("svg",{viewBox:"0 0 200 200",focusable:"false",children:(0,St.jsx)("path",{d:yh})})}),(0,St.jsx)("span",{className:"ob-roda__aro"}),(0,St.jsx)("i",{className:"ob-roda__marca"}),(0,St.jsxs)("span",{className:"ob-roda__poco",children:[(0,St.jsx)("strong",{ref:L,"data-letras":k>7?"muitas":k>5?"seis":k>3?"quatro":void 0,children:b.texto}),n!=null&&(0,St.jsx)("small",{children:n})]}),(0,St.jsx)("span",{className:"ob-roda__ponta",children:T[0]}),(0,St.jsx)("span",{className:"ob-roda__ponta",children:T[1]})]})]})}var qa=F(le(),1);var Je=F(U(),1),sn=61,_r=Ma/(sn-1),fu={md:280,sm:208},_h=90,wh=Array.from({length:sn},(e,t)=>{let a=(Oa+t*_r)*Math.PI/180,i=o=>(100+o*Math.sin(a)).toFixed(2)+" "+(100-o*Math.cos(a)).toFixed(2);return"M"+i(92)+"L"+i(98)}).join(""),hu=e=>(0,Je.jsx)("svg",{...e,viewBox:"0 0 200 200",focusable:"false",children:(0,Je.jsx)("path",{d:wh})}),kh=({nome:e,size:t=14})=>(0,Je.jsx)("svg",{width:t,height:t,viewBox:(zo[e]??[0,0]).join(" ")+" 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:ct[e]?.()}),gu=e=>e>7?"muitas":e>5?"seis":e>3?"quatro":void 0;function bu({value:e,defaultValue:t,onChange:a,min:i=0,max:o=100,step:r=1,label:n,icon:s,detail:c,unit:l,format:u,off:d=!1,offText:p,size:m="md",disabled:f=!1,id:g,name:h,className:b,style:x,ref:T,...M}){re();let E=on({value:e,defaultValue:t,onChange:a,min:i,max:o,step:r,format:u,salta:.6,folga:8,recolhido:d}),{inicio:L,disco:_,pontas:k,atual:N}=E,A=(0,qa.useRef)(null),I=(0,qa.useRef)(null),w=(0,qa.useRef)(null),v=(0,qa.useRef)(-1/0),S=(0,qa.useRef)(L.pos),O=(0,qa.useId)(),C=to(n,s),P=to(c),D=p??y("aui.arc.off"),B=Math.max(...k.map(V=>V.length)),q=(V,j,H)=>{let $=w.current,Y=$.textContent,R=performance.now();if(Y===V||($.textContent=V,H===1/0||R-v.current<_h||typeof $.animate!="function"))return;v.current=R;for(let G of $.parentNode.querySelectorAll("[data-copia]"))G.remove();let W=$.cloneNode(!1),ee=j?1:-1,Q={duration:260,easing:"cubic-bezier(0.22, 1, 0.36, 1)"};W.textContent=Y,W.setAttribute("data-copia",""),$.parentNode.append(W);let te=W.animate([{opacity:1,translate:"0 0",filter:"blur(0)"},{opacity:0,translate:`0 ${-55*ee}%`,filter:"blur(4px)"}],{...Q,fill:"forwards"});te.onfinish=te.oncancel=()=>W.remove(),$.getAnimations().forEach(G=>G.cancel()),$.animate([{opacity:0,translate:`0 ${55*ee}%`,filter:"blur(4px)"},{opacity:1,translate:"0 0",filter:"blur(0)"}],Q)};return E.desenha=V=>{if(!_.current)return!1;let j=Math.round(E.pos*(sn-1)),H=_.current.style;return H.setProperty("--giro",(Oa+E.pos*Ma).toFixed(2)+"deg"),H.setProperty("--risco",(j*_r).toFixed(2)+"deg"),I.current?.vai(E.pos*Ma/360),d||q(E.textoEm(E.pos),E.pos>S.current,V),S.current=E.pos,!1},(0,qa.useLayoutEffect)(()=>{let V=fu[m]??fu.md,j=aa([A.current],()=>({raio:V*.335,grosso:V*.025,centro:V/2}),{direto:!0,prende:!0,comeco:Oa});return I.current=j,j.vai(E.pos*Ma/360),()=>{j.fim(),I.current=null}},[m,E]),(0,Je.jsxs)("div",{className:["ob-arco",b].filter(Boolean).join(" "),"data-size":m,"data-off":d||void 0,style:x,children:[(0,Je.jsx)("input",{...M,...E.noCampo,ref:nn(E.campo,T),className:"ob-arco__campo",id:g,name:h,disabled:f||d,"aria-label":M["aria-label"]??(M["aria-labelledby"]?void 0:n),"aria-valuetext":d?D:E.escreve(N)+(l??""),"aria-describedby":[M["aria-describedby"],c!=null&&O].filter(Boolean).join(" ")||void 0}),(0,Je.jsxs)("div",{...E.noDisco,className:"ob-arco__disco","data-parado":f&&!d||void 0,style:{"--giro":(Oa+L.pos*Ma).toFixed(2)+"deg","--risco":(Math.round(L.pos*(sn-1))*_r).toFixed(2)+"deg"},children:[(0,Je.jsx)("span",{className:"ob-arco__prato"}),(0,Je.jsx)(hu,{className:"ob-arco__riscos"}),(0,Je.jsx)(hu,{className:"ob-arco__riscos ob-arco__riscos--cheios"}),(0,Je.jsx)("i",{className:"ob-arco__ponta"}),(0,Je.jsx)("span",{className:"ob-arco__sulco"}),(0,Je.jsx)("span",{ref:A,className:"ob-arco__traco"}),(0,Je.jsxs)("span",{className:"ob-arco__meio",children:[(n!=null||s)&&(0,Je.jsxs)("span",{ref:C,className:"ob-arco__nome",children:[s&&(0,Je.jsx)(kh,{nome:s}),n]}),(0,Je.jsxs)("span",{className:"ob-arco__valor",children:[(0,Je.jsxs)("span",{className:"ob-arco__ligado","data-letras":gu(B),children:[(0,Je.jsx)("span",{className:"ob-arco__numero",children:(0,Je.jsx)("strong",{ref:w,children:L.texto})}),l&&(0,Je.jsx)("small",{children:l})]}),(0,Je.jsx)("span",{className:"ob-arco__desligado","data-letras":gu(D.length),children:D})]}),c!=null&&(0,Je.jsx)("span",{ref:P,id:O,className:"ob-arco__nota",children:c})]}),(0,Je.jsx)("i",{className:"ob-arco__bola",children:(0,Je.jsx)("b",{})})]})]})}var Ui=F(le(),1);var La=F(U(),1),Nh={2:"ABC",3:"DEF",4:"GHI",5:"JKL",6:"MNO",7:"PQRS",8:"TUV",9:"WXYZ"},Mh=140,Ch=450,Eh=80,wr={ArrowLeft:-1,ArrowRight:1,ArrowUp:-3,ArrowDown:3},vu=({nome:e})=>(0,La.jsx)("svg",{className:"ob-icon",viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false",children:ct[e]()}),kr=new WeakMap;function xu(e){clearTimeout(kr.get(e)?.relogio),kr.set(e,{desde:performance.now()}),e.dataset.funda=""}function yu(e){let t=kr.get(e);t&&(t.relogio=setTimeout(()=>{delete e.dataset.funda},Math.max(0,Mh-(performance.now()-t.desde))))}function _u({value:e,defaultValue:t="",onChange:a,length:i,onComplete:o,letters:r=!0,action:n,disabled:s=!1,className:c,...l}){re();let[u,d]=(0,Ui.useState)(t),p=String((e!==void 0?e:u)??""),[m,f]=(0,Ui.useState)(!1),[g]=(0,Ui.useState)(()=>({dedos:new Map,feitas:new Set,repete:0})),h=i>=1?Math.floor(i):1/0,b=v=>{e===void 0&&d(v),f(!0),a?.(v),v.length===h&&v.length>p.length&&o?.(v)},x=v=>{s||(v==="acao"?n?.onClick?.():v==="apaga"?p&&b(p.slice(0,-1)):p.length<h&&b(p+v))};g.toca=x,(0,Ui.useEffect)(()=>()=>clearTimeout(g.repete),[g]);let T=v=>v.target.closest("[data-tecla]"),M=v=>{xu(v),yu(v)},E=v=>{let S=T(v);if(!S||v.button!==0||s)return;g.dedos.set(v.pointerId,S),xu(S);let{tecla:O}=S.dataset;if(O==="acao"||(g.feitas.add(S),x(O),O!=="apaga"))return;let C=()=>{g.toca("apaga"),g.repete=setTimeout(C,Eh)};clearTimeout(g.repete),g.repete=setTimeout(C,Ch)},L=v=>{let S=g.dedos.get(v.pointerId);!S||v.type==="pointerout"&&S.contains(v.relatedTarget)||(g.dedos.delete(v.pointerId),S.dataset.tecla==="apaga"&&clearTimeout(g.repete),yu(S))},_=v=>{let S=T(v);!S||g.feitas.delete(S)&&v.detail>0||s||(v.detail===0&&M(S),x(S.dataset.tecla))},k=v=>{let S=T(v);v.preventDefault(),S&&!document.activeElement?.matches("input, textarea, [contenteditable]")&&S.focus({preventScroll:!0})},N=["1","2","3","4","5","6","7","8","9",n?"acao":null,"0","apaga"],A=v=>{if(v.ctrlKey||v.metaKey||v.altKey)return;let S=C=>v.currentTarget.querySelector(`[data-tecla="${C}"]`);if(wr[v.key]){v.preventDefault();let C=N.indexOf(T(v)?.dataset.tecla),P=C+wr[v.key],D=Math.abs(wr[v.key])===3||Math.floor(P/3)===Math.floor(C/3);C>=0&&D&&N[P]&&S(N[P]).focus();return}let O=/^[0-9]$/.test(v.key)?v.key:v.key==="Backspace"||v.key==="Delete"?"apaga":null;O&&(v.preventDefault(),!(s||v.repeat&&O!=="apaga")&&(M(S(O)),x(O)))},I=m?h===1/0?y("aui.otp.digits",{count:p.length}):y("aui.keypad.typed",{count:p.length,total:h}):"",w={acao:n?.label,apaga:y("aui.keypad.delete")};return(0,La.jsxs)("div",{...l,role:"group",dir:"ltr","aria-label":l["aria-label"]??(l["aria-labelledby"]?void 0:y("aui.keypad.label")),className:["ob-teclado",c].filter(Boolean).join(" "),"data-disabled":s||void 0,onPointerDown:E,onPointerUp:L,onPointerCancel:L,onPointerOut:L,onMouseDown:k,onClick:_,onKeyDown:A,children:[N.map(v=>v===null?(0,La.jsx)("span",{},"vaga"):(0,La.jsxs)("button",{type:"button",className:"ob-teclado__tecla","data-tecla":v,"data-vazio":v==="apaga"&&!p||void 0,"aria-label":w[v],title:w[v],"aria-disabled":s||void 0,children:[v==="apaga"?(0,La.jsx)(vu,{nome:"backspace"}):v==="acao"?typeof n.icon=="string"?(0,La.jsx)(vu,{nome:n.icon}):n.icon:(0,La.jsx)("b",{children:v}),r&&v>"0"&&v<="9"&&(0,La.jsx)("small",{"aria-hidden":"true",children:Nh[v]??"\xA0"})]},v)),(0,La.jsx)("span",{className:"ob-sr","aria-live":"polite",children:I})]})}var ua=F(le(),1);var Ne=F(U(),1),Th=()=>()=>{},Ah=()=>(0,ua.useSyncExternalStore)(Th,()=>!1,()=>!0),cn=864e5,Nr=3,yi=e=>new Date(e*cn),xi=e=>yi(e).toISOString().slice(0,10);function Mr(e){if(typeof e!="string"||!/^\d{4}-\d\d-\d\d$/.test(e))return null;let t=Date.parse(e+"T00:00:00Z")/cn;return Number.isInteger(t)&&xi(t)===e?t:null}var Sh=()=>{let e=new Date;return Math.round(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())/cn)},ho=(e,t,a)=>{let i=yi(e);return Date.UTC(i.getUTCFullYear(),i.getUTCMonth()+t,a)/cn},Cr=(e,t)=>Math.min(ho(e,t,yi(e).getUTCDate()),ho(e,t+1,0));function Lh(e,t){let a=ho(e,0,1),i=ho(e,1,0),o=a-(yi(a).getUTCDay()-t+7)%7;return{primeiro:a,ultimo:i,inicio:o,semanas:Math.floor((i-o)/7)+1,linha:Math.floor((e-o)/7),coluna:(e-o)%7}}var wu=(e,t)=>e.charAt(0).toLocaleUpperCase(t)+e.slice(1),Er=({nome:e})=>(0,Ne.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:ct[e]()});function ku({value:e,defaultValue:t,onChange:a,view:i,defaultView:o="week",onViewChange:r,events:n=[],onAdd:s,addLabel:c,action:l,today:u,weekStart:d,className:p,style:m,"aria-label":f}){let g=re(),h=Ah(),b=(0,ua.useRef)(null),x=(0,ua.useRef)(!1),[T,M]=(0,ua.useState)(t),[E,L]=(0,ua.useState)(o),_=Mr(u)??(h?null:Sh()),k=Mr(e)??Mr(T)??_,N=k??0,A=(i??E)==="month"?"month":"week",I=A==="month",w=d??(/^(pt|en)\b/.test(g)?0:1),{primeiro:v,ultimo:S,inicio:O,semanas:C,linha:P,coluna:D}=Lh(N,w),[B,q]=(0,ua.useState)(k),[V,j]=(0,ua.useState)(!1),[H,$]=(0,ua.useState)();B!==k&&(q(k),B!==null&&(j(!0),ho(B,0,1)!==v&&$(N>B?"frente":"tras")));let Y=ne=>{ne!==k&&(e===void 0&&M(xi(ne)),a?.(xi(ne)))},R=ne=>{x.current=!0,Y(ne)},W=ne=>Y(I?Cr(N,ne):N+7*ne);(0,ua.useLayoutEffect)(()=>{x.current&&b.current.querySelector(".ob-cal__botao[data-escolhido]")?.focus({preventScroll:!0}),x.current=!1},[k]);let ee=ne=>{if(ne.altKey||ne.ctrlKey||ne.metaKey)return;let pe=Gt(g)?-1:1,Ze={ArrowLeft:N-pe,ArrowRight:N+pe,ArrowUp:N-7,ArrowDown:N+7,Home:N-D,End:N-D+6,PageUp:Cr(N,-1),PageDown:Cr(N,1)}[ne.key];Ze!==void 0&&(ne.preventDefault(),R(Ze))},Q=(ne,pe)=>new Intl.DateTimeFormat(g,{timeZone:"UTC",...pe}).format(yi(ne)),te=new Map;for(let ne of n)te.set(ne.date,[...te.get(ne.date)??[],ne]);let G=[...te.get(xi(N))??[]].sort((ne,pe)=>(ne.time??"").localeCompare(pe.time??"")),he=G.length>Nr?Nr-1:Nr,Xe=G.slice(0,he),nt=G.length-Xe.length,ie=wu(Q(N,{month:"long",year:"numeric"}),g);return(0,Ne.jsxs)("section",{ref:b,className:["ob-cal",p].filter(Boolean).join(" "),"aria-label":f??y("aui.cal.label"),"data-vaga":k===null||void 0,style:{"--semanas":I?C:1,"--linha":P,"--disco":I?P:0,"--coluna":D,"--itens":Math.max(1,Xe.length+(nt?1:0)),...m},children:[(0,Ne.jsxs)("div",{className:"ob-cal__topo",children:[(0,Ne.jsx)(Pi,{variant:"tray",size:"sm","aria-label":y("aui.cal.view"),value:A,onChange:ne=>{i===void 0&&L(ne),r?.(ne)},options:[{value:"week",label:y("aui.cal.week")},{value:"month",label:y("aui.cal.month")}]}),(0,Ne.jsxs)("div",{className:"ob-cal__acoes",children:[(0,Ne.jsx)(ht,{variant:"secondary",className:"ob-cal__volta",icon:(0,Ne.jsx)(Er,{nome:"back"}),label:y(I?"aui.cal.prevMonth":"aui.cal.prevWeek"),onClick:()=>W(-1)}),(0,Ne.jsx)(ht,{variant:"secondary",className:"ob-cal__segue",icon:(0,Ne.jsx)(Er,{nome:"back"}),label:y(I?"aui.cal.nextMonth":"aui.cal.nextWeek"),onClick:()=>W(1)}),l]})]}),(0,Ne.jsxs)("time",{className:"ob-cal__data",dateTime:k===null?void 0:xi(N),children:[(0,Ne.jsx)("span",{className:"ob-cal__numero","data-entra":V||void 0,children:yi(N).getUTCDate()},"n"+N)," ",(0,Ne.jsxs)("span",{className:"ob-cal__nome","data-entra":V||void 0,children:[(0,Ne.jsx)("strong",{children:wu(Q(N,{weekday:"long"}),g)})," ",(0,Ne.jsx)("small",{children:ie})]},"d"+N)]}),(0,Ne.jsxs)("div",{className:"ob-cal__sulco",role:"grid","aria-label":ie,onKeyDown:ee,children:[(0,Ne.jsx)("div",{className:"ob-cal__semana ob-cal__letras",role:"row",children:Array.from({length:7},(ne,pe)=>(0,Ne.jsx)("span",{role:"columnheader","aria-label":Q(O+pe,{weekday:"long"}),children:Q(O+pe,{weekday:"narrow"})},pe))}),(0,Ne.jsxs)("div",{className:"ob-cal__janela",role:"rowgroup",children:[(0,Ne.jsx)("span",{className:"ob-cal__disco","aria-hidden":"true"}),(0,Ne.jsx)("div",{className:"ob-cal__dias",role:"presentation","data-entra":H,children:Array.from({length:C},(ne,pe)=>(0,Ne.jsx)("div",{className:"ob-cal__semana",role:"row","data-fora":!I&&pe!==P||void 0,children:Array.from({length:7},(Ze,Ct)=>{let ze=O+pe*7+Ct,Qe=te.get(xi(ze))?.length??0,It=ze===k;return(0,Ne.jsx)("div",{role:"gridcell","aria-selected":It,children:(0,Ne.jsxs)("button",{type:"button",className:"ob-cal__botao",tabIndex:It?0:-1,onClick:()=>R(ze),"data-escolhido":It||void 0,"data-outro":ze<v||ze>S||void 0,"aria-current":ze===_?"date":void 0,"aria-label":[Q(ze,{dateStyle:"full"}),Qe?y("aui.cal.events",{count:Qe}):""].filter(Boolean).join(", "),children:[yi(ze).getUTCDate(),Qe>0&&(0,Ne.jsx)("span",{className:"ob-cal__pontos","aria-hidden":"true",children:Array.from({length:Math.min(3,Qe)},(Ut,Kt)=>(0,Ne.jsx)("i",{},Kt))})]})},Ct)})},pe))},v)]})]}),(0,Ne.jsxs)("div",{className:"ob-cal__pe",children:[(0,Ne.jsx)("div",{className:"ob-cal__agenda","aria-live":"polite",children:(0,Ne.jsxs)("ul",{"data-entra":V||void 0,children:[Xe.map((ne,pe)=>(0,Ne.jsxs)("li",{children:[ne.time&&(0,Ne.jsx)("time",{children:ne.time}),(0,Ne.jsx)("b",{children:ne.title}),ne.place&&(0,Ne.jsx)("span",{children:ne.place})]},ne.id??pe)),!G.length&&(0,Ne.jsx)("li",{children:(0,Ne.jsx)("span",{children:y("aui.cal.empty")})}),nt>0&&(0,Ne.jsx)("li",{children:(0,Ne.jsx)("span",{children:y("aui.cal.more",{count:nt})})})]},N)}),s&&(0,Ne.jsx)(ht,{variant:"primary",className:"ob-cal__mais",icon:(0,Ne.jsx)(Er,{nome:"plus"}),label:c??y("aui.cal.add"),onClick:()=>s(xi(N))})]})]})}var Rh=1/3,Nu=.5,Mu=4,zh=12,Cu=24,Ph=6,Eu={duration:380,easing:"cubic-bezier(0.22, 1, 0.36, 1)"},Ih="button, a, input, select, textarea, label, [role='button'], [contenteditable]",Tu=e=>Cu*(1-1/(1+e/(Cu*2))),Dh=e=>parseFloat(getComputedStyle(e).translate.split(" ")[1])||0;function Bh(e){let t=e.previousElementSibling;for(;t&&!t.matches(".ob-scrim");)t=t.previousElementSibling;return t}function Au(e){for(let t of e?.getAnimations?.()??[])(t.animationName?/^ob-(folha-sobe|gaveta-cor)$/.test(t.animationName):t.id==="ob-folha")&&t.cancel()}var Re=null;function Fh(e){Re.y=e,Re.folha.style.translate=`0 ${e}px`,Re.veu&&(Re.veu.style.opacity=String(1-Math.min(1,Math.max(0,e)/Re.altura)))}function Tr(e,t,a){let i=t?.style.opacity||"1";e.style.translate="",t&&(t.style.opacity="");let o=()=>{Re?.folha!==e&&e.removeAttribute("data-puxa")};if(fe()||!a||typeof e.animate!="function")return o();let r=e.animate([{translate:`0 ${a}px`},{translate:"0 0"}],{...Eu,id:"ob-folha"});r.onfinish=o,t?.animate([{opacity:i},{opacity:1}],{...Eu,id:"ob-folha"})}function Hh({folha:e,veu:t,altura:a,y:i},o){let r=Math.max(1,a-i),n=Math.round(Math.min(260,Math.max(120,o>0?r/o:260))),s={ms:n,curva:`cubic-bezier(0.3, ${(.3*Math.min(2,Math.max(0,o)*n/r)).toFixed(3)}, 0.7, 0.9)`};Ri.set(e,s),Ri.set(t,s),t.click(),setTimeout(()=>{Ri.delete(e),Ri.delete(t),e.isConnected&&Re?.folha!==e&&Tr(e,t,i)},120)}function Oh(e){if(Re||!e.isPrimary||e.button!==0)return;let t=e.target.closest?.(".ob-sheet"),a=t?.querySelector(":scope > .ob-sheet__grip");if(!a||t.closest("[data-copia]"))return;let i=e.target===a;if(!i&&(!a.nextElementSibling?.contains(e.target)||e.target.closest(Ih)))return;let o=Bh(t),r=t.getBoundingClientRect(),n=Dh(t),s=o&&getComputedStyle(o).opacity;Au(t),Au(o),Re={id:e.pointerId,folha:t,veu:o,barra:a,naBarra:i,y:n,altura:t.offsetHeight,escala:r.height/t.offsetHeight||1,base:n,inicio:e.clientY,andou:!1,pontos:[[e.timeStamp,e.clientY]],podeFechar:!!o?.matches("button:not(:disabled)")},t.setAttribute("data-puxa",""),i&&a.setAttribute("data-toque",""),n&&(t.style.translate=`0 ${n}px`,o&&(o.style.opacity=s))}function qh(e){if(!Re||e.pointerId!==Re.id)return;let t=(e.clientY-Re.inicio)/Re.escala;if(!Re.andou){if(Math.abs(t)<Mu)return;Re.andou=!0,Re.inicio+=Math.sign(t)*Mu*Re.escala,Re.barra.setAttribute("data-toque","");try{Re.folha.setPointerCapture(Re.id)}catch{}}for(Re.pontos.push([e.timeStamp,e.clientY]);Re.pontos.length>2&&e.timeStamp-Re.pontos[0][0]>80;)Re.pontos.shift();let a=Re.base+(e.clientY-Re.inicio)/Re.escala;Fh(a<0?fe()?0:-Tu(-a):Re.podeFechar?a:fe()?0:Tu(a))}function Su(e){if(!Re||e.pointerId!==Re.id)return;let t=Re;Re=null;let{folha:a,veu:i,barra:o,y:r}=t;if(setTimeout(()=>{Re?.barra!==o&&o.removeAttribute("data-toque")},t.andou?0:180),!a.isConnected)return;if(!t.andou){if(r||!t.naBarra||e.type!=="pointerup"||fe())return Tr(a,i,r);let d=a.animate([{translate:"0 0"},{translate:`0 ${Ph}px`,offset:.35},{translate:"0 0"}],{duration:320,easing:"ease-out",id:"ob-folha"});d.onfinish=()=>{Re?.folha!==a&&a.removeAttribute("data-puxa")};return}let[n,s]=t.pontos[0],l=e.timeStamp-t.pontos.at(-1)[0]>80||e.timeStamp<=n?0:(t.pontos.at(-1)[1]-s)/t.escala/(e.timeStamp-n);e.type==="pointerup"&&t.podeFechar&&r>=zh&&(l>=Nu||r>=t.altura*Rh&&l>-Nu)?Hh(t,l):Tr(a,i,r)}typeof document=="object"&&!globalThis.__obFolha&&(globalThis.__obFolha=!0,document.addEventListener("pointerdown",Oh),document.addEventListener("pointermove",qh,{passive:!0}),document.addEventListener("pointerup",Su),document.addEventListener("pointercancel",Su));var We=null,$h=(e,t,a)=>[...e.querySelectorAll(".ob-tab")].find(i=>{let o=i.getBoundingClientRect();return t>=o.left&&t<=o.right&&a>=o.top&&a<=o.bottom});function Lu(e){if(We.aba===e&&We.quadro)return;if(We.aba=e,!e){We.quadro?.remove(),We.quadro=null;return}We.quadro||(We.quadro=document.createElement("div"),We.quadro.className="ob-aba-grande",We.quadro.setAttribute("aria-hidden","true"),We.barra.closest(".ob-app").append(We.quadro));let t=document.createElement("span");t.textContent=e.querySelector(".ob-tab__label")?.textContent??"",We.quadro.replaceChildren(e.querySelector(".ob-tab__icon svg").cloneNode(!0),t)}function ln(){We&&(clearTimeout(We.espera),We.quadro?.remove(),We=null)}function Wh(e){if(!e.isPrimary||e.button!==0)return;ln();let t=e.target.closest?.('.ob-app[data-letra="grande"] .ob-tabbar .ob-tab');t&&(We={id:e.pointerId,barra:t.closest(".ob-tabbar"),x:e.clientX,y:e.clientY,aba:null,quadro:null,viu:!1},We.espera=setTimeout(()=>{We.viu=!0,Lu(t)},500))}function Vh(e){!We||e.pointerId!==We.id||(We.viu?Lu($h(We.barra,e.clientX,e.clientY)):Math.hypot(e.clientX-We.x,e.clientY-We.y)>10&&ln())}function jh(e){if(!We||e.pointerId!==We.id)return;let{viu:t,aba:a}=We;if(ln(),!t)return;let i=o=>{o.isTrusted&&(o.preventDefault(),o.stopPropagation())};addEventListener("click",i,!0),setTimeout(()=>removeEventListener("click",i,!0),80),a?.click()}typeof document<"u"&&(addEventListener("pointerdown",Wh,!0),addEventListener("pointermove",Vh,!0),addEventListener("pointerup",jh,!0),addEventListener("pointercancel",e=>{We?.id===e.pointerId&&ln()},!0),addEventListener("contextmenu",e=>{e.target.closest?.('.ob-app[data-letra="grande"] .ob-tabbar')&&e.preventDefault()},!0));var Uh=".ob-titlebar",Kh=":scope > .ob-titlebar, :scope > * > .ob-titlebar",Ar=new Set,Sr=null,go=null;function Gh(){let e=[...document.getElementsByClassName("ob-etapa")].filter(i=>i.querySelector(":scope > .ob-etapa__rola")&&!i.closest("[data-copia]")).pop()??null;if(e===Sr)return;Ar.forEach(i=>{i.inert=!1}),Ar.clear();let t=Sr;if(Sr=e,!e){go?.isConnected&&go.focus({preventScroll:!0}),go=null;return}t||(go=document.activeElement===document.body?null:document.activeElement);for(let i=e;i.parentElement&&!i.matches(".ob-app")&&i.parentElement.closest(".ob");i=i.parentElement)for(let o of i.parentElement.children)o!==i&&!o.inert&&!o.hasAttribute("data-copia")&&!o.matches("style, script")&&!o.matches(Uh)&&!o.querySelector(Kh)&&(o.inert=!0,Ar.add(o));let a=e.querySelector(".ob-step");a&&go&&(a.tabIndex=-1,a.focus({preventScroll:!0}))}typeof MutationObserver=="function"&&typeof document=="object"&&!globalThis.__obEtapa&&(globalThis.__obEtapa=new MutationObserver(Gh),globalThis.__obEtapa.observe(document,{childList:!0,subtree:!0}));return Fu(Yh);})();

window.BlipenUI = Object.assign({}, __BlipenUI);
