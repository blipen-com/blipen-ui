/*!
 * Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE
 * Includes affectUI, Copyright (c) 2026 Florian Höller (adfects), and Hugeicons, Copyright (c) 2025 Hugeicons | MIT License: see THIRD_PARTY_NOTICES.md
 * The Blipen name and symbol are not covered by the license: see TRADEMARKS.md
 */
var __BlipenUI=(()=>{var ul=Object.create;var fo=Object.defineProperty;var ll=Object.getOwnPropertyDescriptor;var dl=Object.getOwnPropertyNames;var pl=Object.getPrototypeOf,ml=Object.prototype.hasOwnProperty;var Cr=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(a){throw t=0,a}},fl=(e,t)=>{for(var a in t)fo(e,a,{get:t[a],enumerable:!0})},Er=(e,t,a,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of dl(t))!ml.call(e,o)&&o!==a&&fo(e,o,{get:()=>t[o],enumerable:!(i=ll(t,o))||i.enumerable});return e};var F=(e,t,a)=>(a=e!=null?ul(pl(e)):{},Er(t||!e||!e.__esModule?fo(a,"default",{value:e,enumerable:!0}):a,e)),hl=e=>Er(fo({},"__esModule",{value:!0}),e);var ue=Cr(Tr=>{var gl=["Children","Component","Fragment","PureComponent","StrictMode","Suspense","cloneElement","createContext","createElement","createRef","forwardRef","isValidElement","lazy","memo","startTransition","useCallback","useContext","useDebugValue","useDeferredValue","useEffect","useId","useImperativeHandle","useInsertionEffect","useLayoutEffect","useMemo","useReducer","useRef","useState","useSyncExternalStore","useTransition","version"];gl.forEach(function(e){Object.defineProperty(Tr,e,{enumerable:!0,get:function(){return window.React[e]}})})});var U=Cr(Vi=>{var Sr=new Set;function bl(e){var t=e.href;if(typeof document<"u"&&!Sr.has(t)){Sr.add(t);var a=document.createElement("style");a.setAttribute("data-aui",t),a.textContent=Array.isArray(e.children)?e.children.join(""):String(e.children==null?"":e.children),document.head.appendChild(a)}return null}function nn(e,t,a,i){var o=window.React;if(e==="style"&&t&&t.precedence&&t.href)return o.createElement(bl,{href:t.href,children:t.children});var r={},n;for(var s in t)s==="children"?n=t[s]:r[s]=t[s];return a!==void 0&&(r.key=a),n===void 0?o.createElement(e,r):i&&Array.isArray(n)?o.createElement.apply(o,[e,r].concat(n)):o.createElement(e,r,n)}Object.defineProperty(Vi,"Fragment",{enumerable:!0,get:function(){return window.React.Fragment}});Vi.jsx=function(e,t,a){return nn(e,t,a,!1)};Vi.jsxs=function(e,t,a){return nn(e,t,a,!0)};Vi.jsxDEV=function(e,t,a){return nn(e,t,a,Array.isArray(t&&t.children))}});var vh={};fl(vh,{ActionButton:()=>Wc,AlertDialog:()=>fd,ArcSlider:()=>Yu,AskBar:()=>Tc,Avatar:()=>ji,AvatarGroup:()=>yl,Badge:()=>js,BlipenMark:()=>Wn,Breadcrumb:()=>Il,Button:()=>$n,Calendar:()=>el,CallPanel:()=>au,Card:()=>Zl,CardContent:()=>Jl,CardFooter:()=>ed,CardHeader:()=>Ql,Checkbox:()=>Qs,CodeBlock:()=>id,CodeScanner:()=>Au,ColorPicker:()=>Wu,Conversation:()=>Oc,DayList:()=>tu,DayStrip:()=>$c,Dial:()=>rc,Dialog:()=>Ki,DockBar:()=>Xc,DropdownMenu:()=>yd,Dropzone:()=>ur,EmptyState:()=>Us,FeatureGrid:()=>Vc,FileItem:()=>lr,FileUpload:()=>Eu,FlowChart:()=>Hu,FormField:()=>Zs,GoalGauge:()=>Mc,Icon:()=>Tt,IconButton:()=>Ws,ItemMark:()=>tc,Kbd:()=>qd,Keypad:()=>Qu,Loading:()=>Cp,LocaleRoot:()=>fn,NavItem:()=>lc,NextButton:()=>jn,NotificationStack:()=>Xd,NumberInput:()=>Gs,OtpInput:()=>dp,PeriodPicker:()=>Yc,PermissionDial:()=>Ro,PermissionFlow:()=>pc,PermissionRow:()=>Kn,Popover:()=>Nn,PostCard:()=>Su,PricingTable:()=>xc,ProgressBar:()=>oc,ProgressTracker:()=>nc,RankBars:()=>Cc,ReorderList:()=>du,RowActions:()=>eu,ScrollArea:()=>yp,ScrollSelect:()=>Vu,SegmentedControl:()=>Li,Select:()=>Ys,Separator:()=>Np,ShareChart:()=>Bu,Skeleton:()=>Cn,Spinner:()=>Vn,StageFunnel:()=>Ec,StatCard:()=>_c,StepDots:()=>Yn,Switch:()=>En,TabItem:()=>Po,TagInput:()=>Xs,TextArea:()=>Ks,TextField:()=>Js,ThemeSwitch:()=>sc,TimeRange:()=>lu,TimedRequest:()=>iu,ToggleGroup:()=>ec,Tooltip:()=>Vs,TreeView:()=>uc,TrendChart:()=>Nc,VoiceBar:()=>Hc,VoiceDial:()=>Fc,WalletCard:()=>Pu,addMessages:()=>pn,formatNumber:()=>ye,getLocale:()=>Ke,getLocales:()=>dn,iconNames:()=>$s,isRtl:()=>Yt,matchLocale:()=>ri,setLocale:()=>ln,t:()=>x,trocaTema:()=>Ti,useLocale:()=>re});var ki=F(ue(),1),un=F(U(),1),wi={"pt-BR":{"aui.optional":"Opcional","aui.clear":"Limpar","aui.showPassword":"Mostrar senha","aui.hidePassword":"Ocultar senha","aui.copy":"Copiar","aui.copied":"Copiado","aui.copyCode":"Copiar c\xF3digo","aui.code":"C\xF3digo","aui.codeRegion":"{label}, c\xF3digo","aui.close":"Fechar","aui.confirm":"Confirmar","aui.cancel":"Cancelar","aui.nothingHere":"Nada por aqui ainda","aui.loading":"Carregando","aui.noValue":"sem valor","aui.trend.empty":"Ainda n\xE3o h\xE1 valores","aui.trend.current":"Atual","aui.trend.previous":"Anterior","aui.change.up":"subiu {amount}","aui.change.down":"caiu {amount}","aui.change.same":"sem mudan\xE7a","aui.goal.of":"{percent} da meta","aui.goal.name":"Meta","aui.goal.left":{one:"Falta {amount}",other:"Faltam {amount}"},"aui.goal.met":"Meta batida","aui.goal.over":"{amount} acima da meta","aui.funnel.loss":"Maior perda:","aui.funnel.step":"de {from} para {to}","aui.funnel.pass":"{percent} passam para a pr\xF3xima etapa","aui.ask.label":"Fa\xE7a um pedido","aui.ask.placeholder":"O que voc\xEA quer ver?","aui.ask.send":"Enviar pedido","aui.ask.thinking":"Pensando no pedido","aui.ask.review":"O que vai mudar","aui.ask.becomes":"passa a ser","aui.ask.apply":"Aplicar","aui.ask.discard":"Descartar","aui.ask.undo":"Desfazer","aui.ask.done":"Pronto","aui.ask.nothing":"Nada precisa mudar.","aui.ask.failed":"N\xE3o deu certo agora. Tente de novo.","aui.dictate":"Ditar","aui.dictate.stop":"Parar de ditar","aui.voice.idle":"Pronto","aui.voice.listening":"Ouvindo","aui.voice.thinking":"Pensando","aui.voice.speaking":"Falando","aui.voice.start":"Falar com o assistente","aui.voice.stop":"Parar de ouvir","aui.voice.hush":"Parar a resposta","aui.voice.hint":"Toque e diga o que precisa","aui.chat.label":"Conversa","aui.chat.message":"Mensagem","aui.chat.placeholder":"Escreva uma mensagem","aui.chat.send":"Enviar mensagem","aui.chat.waiting":"Escrevendo","aui.chat.mine":"Voc\xEA:","aui.chat.theirs":"Resposta:","aui.chat.failed":"A mensagem n\xE3o foi enviada. Tente de novo.","aui.day.in":"{name} em {time}","aui.day.changed":"{name} mudou: {was} {time}","aui.day.done":"Nada mais por hoje","aui.day.past":"j\xE1 passou","aui.action.retry":"Tentar de novo","aui.period.choose":"Escolha o m\xEAs","aui.period.prevYear":"Ano anterior","aui.period.nextYear":"Pr\xF3ximo ano","aui.period.months":"Meses de {year}","aui.dock.create":"Criar","aui.row.actions":"A\xE7\xF5es: {name}","aui.call.ringing":"Chamando","aui.call.talking":"Em chamada","aui.call.ended":"Chamada encerrada","aui.call.declined":"Chamada recusada","aui.call.answer":"Atender","aui.call.decline":"Recusar","aui.call.hangUp":"Desligar","aui.call.mic":"Microfone","aui.call.muted":"Sem som","aui.call.mute":"Desligar o microfone","aui.call.speaker":"Alto-falante","aui.timed.left":{one:"Falta {count} segundo",other:"Faltam {count} segundos"},"aui.timed.expired":"O prazo acabou","aui.range.start":"Come\xE7a","aui.range.end":"Termina","aui.range.hour":"{hour}h","aui.order.place":"{n}\xBA","aui.order.at":"{name}: {place}\xBA de {total}","aui.order.move":"Mover {name}, {place}\xBA lugar. Use as setas","aui.scan.hint":"Aponte para o c\xF3digo","aui.scan.found":"C\xF3digo lido","aui.scan.type":"Digitar o c\xF3digo","aui.scan.blocked":"A c\xE2mera est\xE1 desligada para este app","aui.scan.blockedText":"Ligue a c\xE2mera nos ajustes do aparelho.","aui.scan.blockedType":"Ligue a c\xE2mera nos ajustes do aparelho ou digite o c\xF3digo.","aui.scan.settings":"Abrir ajustes","aui.post.pinned":"Fixado","aui.post.like":{one:"Curtir, {count} curtida",other:"Curtir, {count} curtidas"},"aui.post.comments":{one:"{count} coment\xE1rio",other:"{count} coment\xE1rios"},"aui.post.copyLink":"Copiar o link","aui.post.linkCopied":"Link copiado","aui.post.linkFailed":"N\xE3o copiou","aui.post.noComments":"Ningu\xE9m comentou ainda.","aui.post.commentOn":"Comentar em {title}","aui.post.write":"Escreva um coment\xE1rio","aui.post.writeReply":"Escreva sua resposta","aui.post.send":"Enviar coment\xE1rio","aui.post.sendReply":"Enviar resposta","aui.post.failed":"O coment\xE1rio n\xE3o foi enviado. Tente de novo.","aui.post.reply":"Responder","aui.post.replyTo":"Responder a {name}","aui.post.replyingTo":"Respondendo a {name}","aui.post.inReplyTo":"Em resposta a {name}","aui.post.cancelReply":"Cancelar a resposta","aui.post.showReplies":{one:"Ver {count} resposta",other:"Ver {count} respostas"},"aui.post.hideReplies":{one:"Ocultar resposta",other:"Ocultar respostas"},"aui.post.delete":"Apagar seu coment\xE1rio","aui.post.deleted":"Coment\xE1rio apagado","aui.post.photos":{one:"{count} foto",other:"{count} fotos"},"aui.post.photo":"Foto {n} de {total}","aui.post.photoOpen":"Abrir a foto {n} de {total}: {name}","aui.post.photoPrev":"Foto anterior","aui.post.photoNext":"Pr\xF3xima foto","aui.wallet.cards":"Cart\xF5es","aui.wallet.ending":"final","aui.wallet.expires":"validade","aui.wallet.bill":"Fatura atual","aui.wallet.used":"{percent} do limite","aui.wallet.free":"{amount} livres","aui.share.others":"Outros","aui.share.of":"{amount} de {total}","aui.flow.in":"Entrou","aui.flow.out":"Saiu","aui.flow.had":"Tinha","aui.flow.has":"Ficou","aui.flow.left":"Sobrou em {name}","aui.flow.short":"Faltou em {name}","aui.flow.even":"Empatou em {name}","aui.flow.leftPart":"{percent} do que entrou","aui.flow.shortPart":"Saiu {percent} a mais do que entrou","aui.flow.balance":"O que sobrou ou faltou","aui.flow.periods":"Per\xEDodos","aui.flow.prev":"Per\xEDodo anterior","aui.flow.next":"Pr\xF3ximo per\xEDodo","aui.flow.more":"Terminou com {amount} a mais do que tinha.","aui.flow.less":"Terminou com {amount} a menos do que tinha.","aui.flow.same":"Terminou com o mesmo que tinha.","aui.color.label":"Cor","aui.color.hue":"Tom","aui.color.light":"Claridade","aui.color.names":"vermelho,laranja,amarelo,verde-lim\xE3o,verde,verde-\xE1gua,ciano,azul-claro,azul,violeta,magenta,rosa","aui.choose":"Escolha\u2026","aui.breadcrumb":"Caminho","aui.showMoreCrumbs":{one:"Mostrar mais {count} n\xEDvel",other:"Mostrar mais {count} n\xEDveis"},"aui.moreCrumbs":"Mais n\xEDveis","aui.notifications":"Notifica\xE7\xF5es","aui.dismiss":"Dispensar: {title}","aui.increase":"Aumentar","aui.decrease":"Diminuir","aui.otp.error":"Esse c\xF3digo n\xE3o funcionou. Tente de novo.","aui.otp.errorShort":"Esse c\xF3digo n\xE3o funcionou","aui.otp.verified":"Verificado","aui.otp.label":"C\xF3digo de verifica\xE7\xE3o","aui.otp.verifying":"Verificando o c\xF3digo","aui.otp.canResend":"Voc\xEA j\xE1 pode reenviar o c\xF3digo","aui.otp.newCode":"Um novo c\xF3digo est\xE1 a caminho","aui.otp.digits":{one:"{count} d\xEDgito",other:"{count} d\xEDgitos"},"aui.otp.characters":{one:"{count} caractere",other:"{count} caracteres"},"aui.otp.didntGet":"N\xE3o recebeu o c\xF3digo?","aui.otp.resendIn":"Reenviar em","aui.otp.resend":"Reenviar c\xF3digo","aui.keypad.label":"Teclado num\xE9rico","aui.keypad.delete":"Apagar","aui.keypad.typed":"{count} de {total} d\xEDgitos","aui.gettingStarted":"Primeiros passos","aui.progressDone":"{count} de {total} conclu\xEDdos","aui.price.plans":"Planos","aui.price.period":"Cobran\xE7a","aui.price.month":"Mensal","aui.price.year":"Anual","aui.price.perMonth":"/m\xEAs","aui.price.perMonthLong":"por m\xEAs","aui.price.save":"Economize {percent}","aui.price.saves":"economia de {amount}","aui.price.billedMonth":"Cobran\xE7a mensal","aui.price.billedYear":"Cobran\xE7a anual","aui.price.seats":"Pessoas","aui.price.seatsCount":{one:"{count} pessoa",other:"{count} pessoas"},"aui.price.choose":"Escolher {plan}","aui.price.go":"Ver o plano {plan}","aui.price.welcome":"Boas-vindas ao plano {plan}","aui.price.back":"Ver os planos","aui.arc.off":"Desligado","aui.cal.label":"Calend\xE1rio","aui.cal.view":"Ver por","aui.cal.week":"Semana","aui.cal.month":"M\xEAs","aui.cal.prevWeek":"Semana anterior","aui.cal.nextWeek":"Pr\xF3xima semana","aui.cal.prevMonth":"M\xEAs anterior","aui.cal.nextMonth":"Pr\xF3ximo m\xEAs","aui.cal.add":"Adicionar neste dia","aui.cal.empty":"Nada marcado","aui.cal.events":{one:"{count} compromisso",other:"{count} compromissos"},"aui.cal.more":"mais {count}","aui.file.title":"Enviar arquivos","aui.file.help":"Arraste ou escolha no aparelho","aui.file.count":{one:"{count} arquivo \xB7 adicione mais quando quiser",other:"{count} arquivos \xB7 adicione mais quando quiser"},"aui.file.drop":"Solte arquivos aqui","aui.file.orPick":"ou escolha no aparelho","aui.file.pick":"Escolher arquivos","aui.file.release":"Solte para enviar","aui.file.upTo":"at\xE9 {size}","aui.file.images":"imagens","aui.file.videos":"v\xEDdeos","aui.file.audio":"\xE1udio","aui.file.badType":"{name} n\xE3o entra aqui. Envie {types}.","aui.file.tooBig":"{name} \xE9 grande demais. O limite \xE9 {size}.","aui.file.onlyOne":"S\xF3 cabe um arquivo aqui. Escolha um de cada vez.","aui.file.rejected":{one:"{count} arquivo n\xE3o entrou. Confira o tipo e o tamanho.",other:"{count} arquivos n\xE3o entraram. Confira o tipo e o tamanho."},"aui.file.waiting":"Na fila","aui.file.uploading":"Enviando","aui.file.sent":"{sent} de {total}","aui.file.left":{one:"falta {time}",other:"faltam {time}"},"aui.file.done":"Enviado","aui.file.failed":"N\xE3o foi enviado","aui.file.open":"Ver: {name}","aui.file.cancel":"Cancelar: {name}","aui.file.remove":"Remover: {name}","aui.file.retry":"Tentar de novo: {name}","aui.file.finish":"Concluir","aui.file.allDone":"Tudo enviado","aui.step":"Etapa {step} de {total}","aui.perm.label":"Permiss\xF5es","aui.perm.allowed":"Permitido","aui.perm.notAllowed":"N\xE3o permitido","aui.perm.waiting":"Aguardando\u2026","aui.perm.skip":"Pular","aui.perm.next":"Continuar","aui.perm.finish":"Concluir","aui.perm.done":"Conclu\xEDdo","aui.perm.allSet":"Tudo pronto","aui.tag.add":"Adicionar\u2026","aui.tag.addMore":"Adicionar mais\u2026","aui.tag.upTo":"No m\xE1ximo {max} de cada vez.","aui.tag.added":"Adicionado: {tag}","aui.tag.addedMany":"{count} adicionados","aui.tag.removed":"Removido: {tag}","aui.tag.remove":"Remover: {tag}","aui.lessRoom":"Menos espa\xE7o","aui.moreRoom":"Mais espa\xE7o","aui.empty":"Vazio","aui.avatar.more":"mais {count}","aui.avatar.online":"online","aui.avatar.away":"ausente","aui.avatar.busy":"ocupado"},en:{"aui.optional":"Optional","aui.clear":"Clear","aui.showPassword":"Show password","aui.hidePassword":"Hide password","aui.copy":"Copy","aui.copied":"Copied","aui.copyCode":"Copy code","aui.code":"Code","aui.codeRegion":"{label}, code","aui.close":"Close","aui.confirm":"Confirm","aui.cancel":"Cancel","aui.nothingHere":"Nothing here yet","aui.loading":"Loading","aui.noValue":"no value","aui.trend.empty":"No values yet","aui.trend.current":"Current","aui.trend.previous":"Previous","aui.change.up":"up {amount}","aui.change.down":"down {amount}","aui.change.same":"no change","aui.goal.of":"{percent} of goal","aui.goal.name":"Goal","aui.goal.left":"{amount} to go","aui.goal.met":"Goal reached","aui.goal.over":"{amount} over goal","aui.funnel.loss":"Biggest drop:","aui.funnel.step":"from {from} to {to}","aui.funnel.pass":"{percent} move on to the next stage","aui.ask.label":"Ask for something","aui.ask.placeholder":"What do you want to see?","aui.ask.send":"Send request","aui.ask.thinking":"Working on your request","aui.ask.review":"What will change","aui.ask.becomes":"becomes","aui.ask.apply":"Apply","aui.ask.discard":"Discard","aui.ask.undo":"Undo","aui.ask.done":"Done","aui.ask.nothing":"Nothing needs to change.","aui.ask.failed":"That didn't work. Try again.","aui.dictate":"Dictate","aui.dictate.stop":"Stop dictating","aui.voice.idle":"Ready","aui.voice.listening":"Listening","aui.voice.thinking":"Thinking","aui.voice.speaking":"Speaking","aui.voice.start":"Talk to the assistant","aui.voice.stop":"Stop listening","aui.voice.hush":"Stop the answer","aui.voice.hint":"Tap and say what you need","aui.chat.label":"Conversation","aui.chat.message":"Message","aui.chat.placeholder":"Write a message","aui.chat.send":"Send message","aui.chat.waiting":"Typing","aui.chat.mine":"You:","aui.chat.theirs":"Reply:","aui.chat.failed":"The message was not sent. Try again.","aui.day.in":"{name} in {time}","aui.day.changed":"{name} changed: {was} {time}","aui.day.done":"Nothing else today","aui.day.past":"already past","aui.action.retry":"Try again","aui.period.choose":"Choose a month","aui.period.prevYear":"Previous year","aui.period.nextYear":"Next year","aui.period.months":"Months of {year}","aui.dock.create":"Create","aui.row.actions":"Actions: {name}","aui.call.ringing":"Ringing","aui.call.talking":"On a call","aui.call.ended":"Call ended","aui.call.declined":"Call declined","aui.call.answer":"Answer","aui.call.decline":"Decline","aui.call.hangUp":"Hang up","aui.call.mic":"Mic","aui.call.muted":"Muted","aui.call.mute":"Mute the mic","aui.call.speaker":"Speaker","aui.timed.left":{one:"{count} second left",other:"{count} seconds left"},"aui.timed.expired":"Time's up","aui.range.start":"Starts","aui.range.end":"Ends","aui.range.hour":"{hour}","aui.order.place":"{n}","aui.order.at":"{name}: {place} of {total}","aui.order.move":"Move {name}, position {place}. Use the arrow keys","aui.scan.hint":"Point at the code","aui.scan.found":"Code scanned","aui.scan.type":"Type the code","aui.scan.blocked":"The camera is off for this app","aui.scan.blockedText":"Turn the camera on in your device settings.","aui.scan.blockedType":"Turn the camera on in your device settings, or type the code.","aui.scan.settings":"Open settings","aui.post.pinned":"Pinned","aui.post.like":{one:"Like, {count} like",other:"Like, {count} likes"},"aui.post.comments":{one:"{count} comment",other:"{count} comments"},"aui.post.copyLink":"Copy link","aui.post.linkCopied":"Link copied","aui.post.linkFailed":"Couldn't copy","aui.post.noComments":"No comments yet.","aui.post.commentOn":"Comment on {title}","aui.post.write":"Write a comment","aui.post.writeReply":"Write your reply","aui.post.send":"Send comment","aui.post.sendReply":"Send reply","aui.post.failed":"Your comment wasn't sent. Try again.","aui.post.reply":"Reply","aui.post.replyTo":"Reply to {name}","aui.post.replyingTo":"Replying to {name}","aui.post.inReplyTo":"In reply to {name}","aui.post.cancelReply":"Cancel reply","aui.post.showReplies":{one:"Show {count} reply",other:"Show {count} replies"},"aui.post.hideReplies":{one:"Hide reply",other:"Hide replies"},"aui.post.delete":"Delete your comment","aui.post.deleted":"Comment deleted","aui.post.photos":{one:"{count} photo",other:"{count} photos"},"aui.post.photo":"Photo {n} of {total}","aui.post.photoOpen":"Open photo {n} of {total}: {name}","aui.post.photoPrev":"Previous photo","aui.post.photoNext":"Next photo","aui.wallet.cards":"Cards","aui.wallet.ending":"ending in","aui.wallet.expires":"expires","aui.wallet.bill":"Current bill","aui.wallet.used":"{percent} of the limit","aui.wallet.free":"{amount} left","aui.share.others":"Other","aui.share.of":"{amount} of {total}","aui.flow.in":"In","aui.flow.out":"Out","aui.flow.had":"Start","aui.flow.has":"End","aui.flow.left":"Left over in {name}","aui.flow.short":"Short in {name}","aui.flow.even":"Even in {name}","aui.flow.leftPart":"{percent} of what came in","aui.flow.shortPart":"{percent} more went out than came in","aui.flow.balance":"What was left or short","aui.flow.periods":"Periods","aui.flow.prev":"Previous period","aui.flow.next":"Next period","aui.flow.more":"Ended with {amount} more than at the start.","aui.flow.less":"Ended with {amount} less than at the start.","aui.flow.same":"Ended with the same as at the start.","aui.color.label":"Color","aui.color.hue":"Hue","aui.color.light":"Lightness","aui.color.names":"red,orange,yellow,lime,green,mint,cyan,sky blue,blue,violet,magenta,pink","aui.choose":"Choose\u2026","aui.breadcrumb":"Breadcrumb","aui.showMoreCrumbs":{one:"Show {count} more crumb",other:"Show {count} more crumbs"},"aui.moreCrumbs":"More crumbs","aui.notifications":"Notifications","aui.dismiss":"Dismiss: {title}","aui.increase":"Increase","aui.decrease":"Decrease","aui.otp.error":"That code didn't work. Try again.","aui.otp.errorShort":"That code didn't work","aui.otp.verified":"Verified","aui.otp.label":"Verification code","aui.otp.verifying":"Verifying code","aui.otp.canResend":"You can resend the code now","aui.otp.newCode":"A new code is on its way","aui.otp.digits":{one:"{count} digit",other:"{count} digits"},"aui.otp.characters":{one:"{count} character",other:"{count} characters"},"aui.otp.didntGet":"Didn't get a code?","aui.otp.resendIn":"Resend in","aui.otp.resend":"Resend code","aui.keypad.label":"Number pad","aui.keypad.delete":"Delete","aui.keypad.typed":"{count} of {total} digits","aui.gettingStarted":"Getting started","aui.progressDone":"{count} of {total} done","aui.price.plans":"Plans","aui.price.period":"Billing","aui.price.month":"Monthly","aui.price.year":"Yearly","aui.price.perMonth":"/mo","aui.price.perMonthLong":"per month","aui.price.save":"Save {percent}","aui.price.saves":"save {amount}","aui.price.billedMonth":"Billed monthly","aui.price.billedYear":"Billed yearly","aui.price.seats":"Seats","aui.price.seatsCount":{one:"{count} seat",other:"{count} seats"},"aui.price.choose":"Choose {plan}","aui.price.go":"See the {plan} plan","aui.price.welcome":"Welcome to {plan}","aui.price.back":"See the plans","aui.arc.off":"Off","aui.cal.label":"Calendar","aui.cal.view":"View by","aui.cal.week":"Week","aui.cal.month":"Month","aui.cal.prevWeek":"Previous week","aui.cal.nextWeek":"Next week","aui.cal.prevMonth":"Previous month","aui.cal.nextMonth":"Next month","aui.cal.add":"Add to this day","aui.cal.empty":"Nothing planned","aui.cal.events":{one:"{count} event",other:"{count} events"},"aui.cal.more":"{count} more","aui.file.title":"Upload files","aui.file.help":"Drag and drop or browse your device","aui.file.count":{one:"{count} file \xB7 add more anytime",other:"{count} files \xB7 add more anytime"},"aui.file.drop":"Drop files here","aui.file.orPick":"or browse your device","aui.file.pick":"Choose files","aui.file.release":"Release to upload","aui.file.upTo":"up to {size}","aui.file.images":"images","aui.file.videos":"videos","aui.file.audio":"audio","aui.file.badType":"{name} can't go here. Send {types}.","aui.file.tooBig":"{name} is too big. The limit is {size}.","aui.file.onlyOne":"Only one file fits here. Choose one at a time.","aui.file.rejected":{one:"{count} file was left out. Check its type and size.",other:"{count} files were left out. Check their type and size."},"aui.file.waiting":"Waiting","aui.file.uploading":"Uploading","aui.file.sent":"{sent} of {total}","aui.file.left":"{time} left","aui.file.done":"Uploaded","aui.file.failed":"Not uploaded","aui.file.open":"View: {name}","aui.file.cancel":"Cancel: {name}","aui.file.remove":"Remove: {name}","aui.file.retry":"Try again: {name}","aui.file.finish":"Done","aui.file.allDone":"All files uploaded","aui.step":"Step {step} of {total}","aui.perm.label":"Permissions","aui.perm.allowed":"Allowed","aui.perm.notAllowed":"Not allowed","aui.perm.waiting":"Waiting\u2026","aui.perm.skip":"Skip","aui.perm.next":"Continue","aui.perm.finish":"Finish","aui.perm.done":"All done","aui.perm.allSet":"You\u2019re all set","aui.tag.add":"Add\u2026","aui.tag.addMore":"Add more\u2026","aui.tag.upTo":"Up to {max} at a time.","aui.tag.added":"Added: {tag}","aui.tag.addedMany":"{count} added","aui.tag.removed":"Removed: {tag}","aui.tag.remove":"Remove: {tag}","aui.lessRoom":"Less room","aui.moreRoom":"More room","aui.empty":"Empty","aui.avatar.more":"{count} more","aui.avatar.online":"online","aui.avatar.away":"away","aui.avatar.busy":"busy"},es:{"aui.optional":"Opcional","aui.clear":"Borrar","aui.showPassword":"Mostrar contrase\xF1a","aui.hidePassword":"Ocultar contrase\xF1a","aui.copy":"Copiar","aui.copied":"Copiado","aui.copyCode":"Copiar c\xF3digo","aui.code":"C\xF3digo","aui.codeRegion":"{label}, c\xF3digo","aui.close":"Cerrar","aui.confirm":"Confirmar","aui.cancel":"Cancelar","aui.nothingHere":"Todav\xEDa no hay nada aqu\xED","aui.loading":"Cargando","aui.noValue":"sin valor","aui.trend.empty":"Todav\xEDa no hay valores","aui.trend.current":"Actual","aui.trend.previous":"Anterior","aui.change.up":"subi\xF3 {amount}","aui.change.down":"baj\xF3 {amount}","aui.change.same":"sin cambios","aui.goal.of":"{percent} del objetivo","aui.goal.name":"Objetivo","aui.goal.left":{one:"Falta {amount}",other:"Faltan {amount}"},"aui.goal.met":"Objetivo cumplido","aui.goal.over":"{amount} por encima del objetivo","aui.funnel.loss":"Mayor p\xE9rdida:","aui.funnel.step":"de {from} a {to}","aui.funnel.pass":"{percent} pasan a la siguiente etapa","aui.ask.label":"Haz una petici\xF3n","aui.ask.placeholder":"\xBFQu\xE9 quieres ver?","aui.ask.send":"Enviar petici\xF3n","aui.ask.thinking":"Preparando la respuesta","aui.ask.review":"Qu\xE9 va a cambiar","aui.ask.becomes":"pasa a ser","aui.ask.apply":"Aplicar","aui.ask.discard":"Descartar","aui.ask.undo":"Deshacer","aui.ask.done":"Listo","aui.ask.nothing":"No hace falta cambiar nada.","aui.ask.failed":"No ha funcionado. Int\xE9ntalo de nuevo.","aui.dictate":"Dictar","aui.dictate.stop":"Dejar de dictar","aui.voice.idle":"Listo","aui.voice.listening":"Escuchando","aui.voice.thinking":"Pensando","aui.voice.speaking":"Hablando","aui.voice.start":"Hablar con el asistente","aui.voice.stop":"Dejar de escuchar","aui.voice.hush":"Detener la respuesta","aui.voice.hint":"Toca y di qu\xE9 necesitas","aui.chat.label":"Conversaci\xF3n","aui.chat.message":"Mensaje","aui.chat.placeholder":"Escribe un mensaje","aui.chat.send":"Enviar mensaje","aui.chat.waiting":"Escribiendo","aui.chat.mine":"T\xFA:","aui.chat.theirs":"Respuesta:","aui.chat.failed":"El mensaje no se ha enviado. Int\xE9ntalo de nuevo.","aui.day.in":"{name} en {time}","aui.day.changed":"{name} cambi\xF3: {was} {time}","aui.day.done":"Nada m\xE1s por hoy","aui.day.past":"ya pas\xF3","aui.action.retry":"Reintentar","aui.period.choose":"Elige el mes","aui.period.prevYear":"A\xF1o anterior","aui.period.nextYear":"A\xF1o siguiente","aui.period.months":"Meses de {year}","aui.dock.create":"Crear","aui.row.actions":"Acciones: {name}","aui.call.ringing":"Llamando","aui.call.talking":"En llamada","aui.call.ended":"Llamada finalizada","aui.call.declined":"Llamada rechazada","aui.call.answer":"Responder","aui.call.decline":"Rechazar","aui.call.hangUp":"Colgar","aui.call.mic":"Micr\xF3fono","aui.call.muted":"Silenciado","aui.call.mute":"Silenciar el micr\xF3fono","aui.call.speaker":"Altavoz","aui.timed.left":{one:"Queda {count} segundo",other:"Quedan {count} segundos"},"aui.timed.expired":"Se acab\xF3 el tiempo","aui.range.start":"Empieza","aui.range.end":"Termina","aui.range.hour":"{hour} h","aui.order.place":"{n}.\xBA","aui.order.at":"{name}: {place} de {total}","aui.order.move":"Mover {name}, posici\xF3n {place}. Usa las flechas","aui.scan.hint":"Apunta al c\xF3digo","aui.scan.found":"C\xF3digo le\xEDdo","aui.scan.type":"Escribir el c\xF3digo","aui.scan.blocked":"La c\xE1mara est\xE1 desactivada para esta app","aui.scan.blockedText":"Activa la c\xE1mara en los ajustes del dispositivo.","aui.scan.blockedType":"Activa la c\xE1mara en los ajustes del dispositivo o escribe el c\xF3digo.","aui.scan.settings":"Abrir ajustes","aui.post.pinned":"Fijado","aui.post.like":{one:"Me gusta, {count} persona",other:"Me gusta, {count} personas"},"aui.post.comments":{one:"{count} comentario",other:"{count} comentarios"},"aui.post.copyLink":"Copiar enlace","aui.post.linkCopied":"Enlace copiado","aui.post.linkFailed":"No se copi\xF3","aui.post.noComments":"A\xFAn no hay comentarios.","aui.post.commentOn":"Comentar en {title}","aui.post.write":"Escribe un comentario","aui.post.writeReply":"Escribe tu respuesta","aui.post.send":"Enviar comentario","aui.post.sendReply":"Enviar respuesta","aui.post.failed":"No se envi\xF3 el comentario. Int\xE9ntalo de nuevo.","aui.post.reply":"Responder","aui.post.replyTo":"Responder a {name}","aui.post.replyingTo":"Respondiendo a {name}","aui.post.inReplyTo":"En respuesta a {name}","aui.post.cancelReply":"Cancelar la respuesta","aui.post.showReplies":{one:"Ver {count} respuesta",other:"Ver {count} respuestas"},"aui.post.hideReplies":{one:"Ocultar respuesta",other:"Ocultar respuestas"},"aui.post.delete":"Eliminar tu comentario","aui.post.deleted":"Comentario eliminado","aui.post.photos":{one:"{count} foto",other:"{count} fotos"},"aui.post.photo":"Foto {n} de {total}","aui.post.photoOpen":"Abrir la foto {n} de {total}: {name}","aui.post.photoPrev":"Foto anterior","aui.post.photoNext":"Foto siguiente","aui.wallet.cards":"Tarjetas","aui.wallet.ending":"terminada en","aui.wallet.expires":"caduca","aui.wallet.bill":"Factura actual","aui.wallet.used":"{percent} del l\xEDmite","aui.wallet.free":"{amount} disponibles","aui.share.others":"Otros","aui.share.of":"{amount} de {total}","aui.flow.in":"Entr\xF3","aui.flow.out":"Sali\xF3","aui.flow.had":"Hab\xEDa","aui.flow.has":"Qued\xF3","aui.flow.left":"Sobr\xF3 en {name}","aui.flow.short":"Falt\xF3 en {name}","aui.flow.even":"Empate en {name}","aui.flow.leftPart":"{percent} de lo que entr\xF3","aui.flow.shortPart":"Sali\xF3 un {percent} m\xE1s de lo que entr\xF3","aui.flow.balance":"Lo que sobr\xF3 o falt\xF3","aui.flow.periods":"Per\xEDodos","aui.flow.prev":"Per\xEDodo anterior","aui.flow.next":"Per\xEDodo siguiente","aui.flow.more":"Termin\xF3 con {amount} m\xE1s de lo que hab\xEDa.","aui.flow.less":"Termin\xF3 con {amount} menos de lo que hab\xEDa.","aui.flow.same":"Termin\xF3 con lo mismo que hab\xEDa.","aui.color.label":"Color","aui.color.hue":"Tono","aui.color.light":"Claridad","aui.color.names":"rojo,naranja,amarillo,lima,verde,verde agua,cian,celeste,azul,violeta,magenta,rosa","aui.choose":"Elige\u2026","aui.breadcrumb":"Ruta","aui.showMoreCrumbs":{one:"Mostrar {count} nivel m\xE1s",other:"Mostrar {count} niveles m\xE1s"},"aui.moreCrumbs":"M\xE1s niveles","aui.notifications":"Notificaciones","aui.dismiss":"Descartar: {title}","aui.increase":"Aumentar","aui.decrease":"Disminuir","aui.otp.error":"Ese c\xF3digo no funcion\xF3. Int\xE9ntalo de nuevo.","aui.otp.errorShort":"Ese c\xF3digo no funcion\xF3","aui.otp.verified":"Verificado","aui.otp.label":"C\xF3digo de verificaci\xF3n","aui.otp.verifying":"Verificando el c\xF3digo","aui.otp.canResend":"Ya puedes reenviar el c\xF3digo","aui.otp.newCode":"Un c\xF3digo nuevo est\xE1 en camino","aui.otp.digits":{one:"{count} d\xEDgito",other:"{count} d\xEDgitos"},"aui.otp.characters":{one:"{count} car\xE1cter",other:"{count} caracteres"},"aui.otp.didntGet":"\xBFNo recibiste el c\xF3digo?","aui.otp.resendIn":"Reenviar en","aui.otp.resend":"Reenviar c\xF3digo","aui.keypad.label":"Teclado num\xE9rico","aui.keypad.delete":"Borrar","aui.keypad.typed":"{count} de {total} d\xEDgitos","aui.gettingStarted":"Primeros pasos","aui.progressDone":"{count} de {total} completados","aui.price.plans":"Planes","aui.price.period":"Facturaci\xF3n","aui.price.month":"Mensual","aui.price.year":"Anual","aui.price.perMonth":"/mes","aui.price.perMonthLong":"al mes","aui.price.save":"Ahorra {percent}","aui.price.saves":"ahorras {amount}","aui.price.billedMonth":"Facturaci\xF3n mensual","aui.price.billedYear":"Facturaci\xF3n anual","aui.price.seats":"Personas","aui.price.seatsCount":{one:"{count} persona",other:"{count} personas"},"aui.price.choose":"Elegir {plan}","aui.price.go":"Ver el plan {plan}","aui.price.welcome":"Te damos la bienvenida al plan {plan}","aui.price.back":"Ver los planes","aui.arc.off":"Apagado","aui.cal.label":"Calendario","aui.cal.view":"Ver por","aui.cal.week":"Semana","aui.cal.month":"Mes","aui.cal.prevWeek":"Semana anterior","aui.cal.nextWeek":"Semana siguiente","aui.cal.prevMonth":"Mes anterior","aui.cal.nextMonth":"Mes siguiente","aui.cal.add":"A\xF1adir a este d\xEDa","aui.cal.empty":"Nada previsto","aui.cal.events":{one:"{count} evento",other:"{count} eventos"},"aui.cal.more":"{count} m\xE1s","aui.file.title":"Subir archivos","aui.file.help":"Arrastra o elige en tu dispositivo","aui.file.count":{one:"{count} archivo \xB7 a\xF1ade m\xE1s cuando quieras",other:"{count} archivos \xB7 a\xF1ade m\xE1s cuando quieras"},"aui.file.drop":"Suelta archivos aqu\xED","aui.file.orPick":"o elige en tu dispositivo","aui.file.pick":"Elegir archivos","aui.file.release":"Suelta para subir","aui.file.upTo":"hasta {size}","aui.file.images":"im\xE1genes","aui.file.videos":"v\xEDdeos","aui.file.audio":"audio","aui.file.badType":"{name} no se admite aqu\xED. Env\xEDa {types}.","aui.file.tooBig":"{name} es demasiado grande. El l\xEDmite es {size}.","aui.file.onlyOne":"Aqu\xED solo cabe un archivo. Elige uno cada vez.","aui.file.rejected":{one:"{count} archivo qued\xF3 fuera. Revisa el tipo y el tama\xF1o.",other:"{count} archivos quedaron fuera. Revisa el tipo y el tama\xF1o."},"aui.file.waiting":"En cola","aui.file.uploading":"Subiendo","aui.file.sent":"{sent} de {total}","aui.file.left":{one:"falta {time}",other:"faltan {time}"},"aui.file.done":"Subido","aui.file.failed":"No se subi\xF3","aui.file.open":"Ver: {name}","aui.file.cancel":"Cancelar: {name}","aui.file.remove":"Quitar: {name}","aui.file.retry":"Reintentar: {name}","aui.file.finish":"Listo","aui.file.allDone":"Todo subido","aui.step":"Paso {step} de {total}","aui.perm.label":"Permisos","aui.perm.allowed":"Permitido","aui.perm.notAllowed":"No permitido","aui.perm.waiting":"Esperando\u2026","aui.perm.skip":"Omitir","aui.perm.next":"Continuar","aui.perm.finish":"Finalizar","aui.perm.done":"Completado","aui.perm.allSet":"Todo listo","aui.tag.add":"A\xF1adir\u2026","aui.tag.addMore":"A\xF1adir m\xE1s\u2026","aui.tag.upTo":"Hasta {max} a la vez.","aui.tag.added":"A\xF1adido: {tag}","aui.tag.addedMany":"{count} a\xF1adidos","aui.tag.removed":"Quitado: {tag}","aui.tag.remove":"Quitar: {tag}","aui.lessRoom":"Menos espacio","aui.moreRoom":"M\xE1s espacio","aui.empty":"Vac\xEDo","aui.avatar.more":"{count} m\xE1s","aui.avatar.online":"en l\xEDnea","aui.avatar.away":"ausente","aui.avatar.busy":"ocupado"},fr:{"aui.optional":"Facultatif","aui.clear":"Effacer","aui.showPassword":"Afficher le mot de passe","aui.hidePassword":"Masquer le mot de passe","aui.copy":"Copier","aui.copied":"Copi\xE9","aui.copyCode":"Copier le code","aui.code":"Code","aui.codeRegion":"{label}, code","aui.close":"Fermer","aui.confirm":"Confirmer","aui.cancel":"Annuler","aui.nothingHere":"Rien ici pour l'instant","aui.loading":"Chargement","aui.noValue":"aucune valeur","aui.trend.empty":"Aucune valeur pour l'instant","aui.trend.current":"Actuel","aui.trend.previous":"Pr\xE9c\xE9dent","aui.change.up":"en hausse de {amount}","aui.change.down":"en baisse de {amount}","aui.change.same":"aucun changement","aui.goal.of":"{percent} de l'objectif","aui.goal.name":"Objectif","aui.goal.left":"Encore {amount}","aui.goal.met":"Objectif atteint","aui.goal.over":"{amount} au-dessus de l'objectif","aui.funnel.loss":"Plus grosse perte :","aui.funnel.step":"de {from} \xE0 {to}","aui.funnel.pass":"{percent} passent \xE0 l'\xE9tape suivante","aui.ask.label":"Faire une demande","aui.ask.placeholder":"Que voulez-vous voir ?","aui.ask.send":"Envoyer la demande","aui.ask.thinking":"Demande en cours","aui.ask.review":"Ce qui va changer","aui.ask.becomes":"devient","aui.ask.apply":"Appliquer","aui.ask.discard":"Abandonner","aui.ask.undo":"Annuler","aui.ask.done":"Termin\xE9","aui.ask.nothing":"Rien n'a besoin de changer.","aui.ask.failed":"Cela n'a pas fonctionn\xE9. R\xE9essayez.","aui.dictate":"Dicter","aui.dictate.stop":"Arr\xEAter la dict\xE9e","aui.voice.idle":"Pr\xEAt","aui.voice.listening":"\xC0 l'\xE9coute","aui.voice.thinking":"R\xE9flexion","aui.voice.speaking":"R\xE9ponse","aui.voice.start":"Parler \xE0 l'assistant","aui.voice.stop":"Arr\xEAter l'\xE9coute","aui.voice.hush":"Arr\xEAter la r\xE9ponse","aui.voice.hint":"Touchez et dites ce qu'il vous faut","aui.chat.label":"Conversation","aui.chat.message":"Message","aui.chat.placeholder":"\xC9crivez un message","aui.chat.send":"Envoyer le message","aui.chat.waiting":"En train d'\xE9crire","aui.chat.mine":"Vous :","aui.chat.theirs":"R\xE9ponse :","aui.chat.failed":"Le message n'a pas \xE9t\xE9 envoy\xE9. R\xE9essayez.","aui.day.in":"{name} dans {time}","aui.day.changed":"Nouvel horaire pour {name} : {was} {time}","aui.day.done":"Plus rien aujourd'hui","aui.day.past":"d\xE9j\xE0 pass\xE9","aui.action.retry":"R\xE9essayer","aui.period.choose":"Choisissez un mois","aui.period.prevYear":"Ann\xE9e pr\xE9c\xE9dente","aui.period.nextYear":"Ann\xE9e suivante","aui.period.months":"Mois de {year}","aui.dock.create":"Cr\xE9er","aui.row.actions":"Actions : {name}","aui.call.ringing":"Appel entrant","aui.call.talking":"En communication","aui.call.ended":"Appel termin\xE9","aui.call.declined":"Appel refus\xE9","aui.call.answer":"R\xE9pondre","aui.call.decline":"Refuser","aui.call.hangUp":"Raccrocher","aui.call.mic":"Micro","aui.call.muted":"Coup\xE9","aui.call.mute":"Couper le micro","aui.call.speaker":"Haut-parleur","aui.timed.left":{one:"Il reste {count} seconde",other:"Il reste {count} secondes"},"aui.timed.expired":"Le d\xE9lai est \xE9coul\xE9","aui.range.start":"D\xE9but","aui.range.end":"Fin","aui.range.hour":"{hour} h","aui.order.place":"{n}","aui.order.at":"{name} : {place} sur {total}","aui.order.move":"D\xE9placer {name}, position {place}. Utilisez les fl\xE8ches","aui.scan.hint":"Visez le code","aui.scan.found":"Code lu","aui.scan.type":"Saisir le code","aui.scan.blocked":"L\u2019appareil photo est d\xE9sactiv\xE9 pour cette app","aui.scan.blockedText":"Activez l\u2019appareil photo dans les r\xE9glages de l\u2019appareil.","aui.scan.blockedType":"Activez l\u2019appareil photo dans les r\xE9glages de l\u2019appareil ou saisissez le code.","aui.scan.settings":"Ouvrir les r\xE9glages","aui.post.pinned":"\xC9pingl\xE9","aui.post.like":{one:"J\u2019aime, {count} mention",other:"J\u2019aime, {count} mentions"},"aui.post.comments":{one:"{count} commentaire",other:"{count} commentaires"},"aui.post.copyLink":"Copier le lien","aui.post.linkCopied":"Lien copi\xE9","aui.post.linkFailed":"\xC9chec de la copie","aui.post.noComments":"Aucun commentaire pour l\u2019instant.","aui.post.commentOn":"Commenter {title}","aui.post.write":"\xC9crivez un commentaire","aui.post.writeReply":"\xC9crivez votre r\xE9ponse","aui.post.send":"Envoyer le commentaire","aui.post.sendReply":"Envoyer la r\xE9ponse","aui.post.failed":"Le commentaire n\u2019a pas \xE9t\xE9 envoy\xE9. R\xE9essayez.","aui.post.reply":"R\xE9pondre","aui.post.replyTo":"R\xE9pondre \xE0 {name}","aui.post.replyingTo":"R\xE9ponse \xE0 {name}","aui.post.inReplyTo":"En r\xE9ponse \xE0 {name}","aui.post.cancelReply":"Annuler la r\xE9ponse","aui.post.showReplies":{one:"Voir {count} r\xE9ponse",other:"Voir {count} r\xE9ponses"},"aui.post.hideReplies":{one:"Masquer la r\xE9ponse",other:"Masquer les r\xE9ponses"},"aui.post.delete":"Supprimer votre commentaire","aui.post.deleted":"Commentaire supprim\xE9","aui.post.photos":{one:"{count} photo",other:"{count} photos"},"aui.post.photo":"Photo {n} sur {total}","aui.post.photoOpen":"Ouvrir la photo {n} sur {total} : {name}","aui.post.photoPrev":"Photo pr\xE9c\xE9dente","aui.post.photoNext":"Photo suivante","aui.wallet.cards":"Cartes","aui.wallet.ending":"se terminant par","aui.wallet.expires":"expire","aui.wallet.bill":"Facture en cours","aui.wallet.used":"{percent} du plafond","aui.wallet.free":"{amount} disponibles","aui.share.others":"Autres","aui.share.of":"{amount} sur {total}","aui.flow.in":"Entr\xE9es","aui.flow.out":"Sorties","aui.flow.had":"D\xE9but","aui.flow.has":"Fin","aui.flow.left":"Exc\xE9dent : {name}","aui.flow.short":"D\xE9ficit : {name}","aui.flow.even":"\xC0 l\u2019\xE9quilibre : {name}","aui.flow.leftPart":"{percent} des entr\xE9es","aui.flow.shortPart":"{percent} de sorties en plus que d\u2019entr\xE9es","aui.flow.balance":"Exc\xE9dent ou d\xE9ficit","aui.flow.periods":"P\xE9riodes","aui.flow.prev":"P\xE9riode pr\xE9c\xE9dente","aui.flow.next":"P\xE9riode suivante","aui.flow.more":"Termin\xE9 avec {amount} de plus qu\u2019au d\xE9but.","aui.flow.less":"Termin\xE9 avec {amount} de moins qu\u2019au d\xE9but.","aui.flow.same":"Termin\xE9 avec autant qu\u2019au d\xE9but.","aui.color.label":"Couleur","aui.color.hue":"Teinte","aui.color.light":"Clart\xE9","aui.color.names":"rouge,orange,jaune,citron vert,vert,vert d\u2019eau,cyan,bleu ciel,bleu,violet,magenta,rose","aui.choose":"Choisir\u2026","aui.breadcrumb":"Fil d'Ariane","aui.showMoreCrumbs":{one:"Afficher {count} niveau de plus",other:"Afficher {count} niveaux de plus"},"aui.moreCrumbs":"Autres niveaux","aui.notifications":"Notifications","aui.dismiss":"Ignorer\xA0: {title}","aui.increase":"Augmenter","aui.decrease":"Diminuer","aui.otp.error":"Ce code n'a pas fonctionn\xE9. R\xE9essayez.","aui.otp.errorShort":"Ce code n'a pas fonctionn\xE9","aui.otp.verified":"V\xE9rifi\xE9","aui.otp.label":"Code de v\xE9rification","aui.otp.verifying":"V\xE9rification du code","aui.otp.canResend":"Vous pouvez renvoyer le code","aui.otp.newCode":"Un nouveau code est en route","aui.otp.digits":{one:"{count} chiffre",other:"{count} chiffres"},"aui.otp.characters":{one:"{count} caract\xE8re",other:"{count} caract\xE8res"},"aui.otp.didntGet":"Vous n'avez pas re\xE7u le code\xA0?","aui.otp.resendIn":"Renvoyer dans","aui.otp.resend":"Renvoyer le code","aui.keypad.label":"Pav\xE9 num\xE9rique","aui.keypad.delete":"Effacer","aui.keypad.typed":"{count} chiffres sur {total}","aui.gettingStarted":"Premiers pas","aui.progressDone":"{count} sur {total} termin\xE9s","aui.price.plans":"Forfaits","aui.price.period":"Facturation","aui.price.month":"Mensuel","aui.price.year":"Annuel","aui.price.perMonth":"/mois","aui.price.perMonthLong":"par mois","aui.price.save":"\xC9conomisez {percent}","aui.price.saves":"{amount} d'\xE9conomie","aui.price.billedMonth":"Facturation mensuelle","aui.price.billedYear":"Facturation annuelle","aui.price.seats":"Personnes","aui.price.seatsCount":{one:"{count} personne",other:"{count} personnes"},"aui.price.choose":"Choisir {plan}","aui.price.go":"Voir le forfait {plan}","aui.price.welcome":"Bienvenue dans le forfait {plan}","aui.price.back":"Voir les forfaits","aui.arc.off":"\xC9teint","aui.cal.label":"Calendrier","aui.cal.view":"Afficher par","aui.cal.week":"Semaine","aui.cal.month":"Mois","aui.cal.prevWeek":"Semaine pr\xE9c\xE9dente","aui.cal.nextWeek":"Semaine suivante","aui.cal.prevMonth":"Mois pr\xE9c\xE9dent","aui.cal.nextMonth":"Mois suivant","aui.cal.add":"Ajouter \xE0 ce jour","aui.cal.empty":"Rien de pr\xE9vu","aui.cal.events":{one:"{count} \xE9v\xE9nement",other:"{count} \xE9v\xE9nements"},"aui.cal.more":"{count} de plus","aui.file.title":"Envoyer des fichiers","aui.file.help":"Glissez ou choisissez sur votre appareil","aui.file.count":{one:"{count} fichier \xB7 ajoutez-en quand vous voulez",other:"{count} fichiers \xB7 ajoutez-en quand vous voulez"},"aui.file.drop":"D\xE9posez vos fichiers ici","aui.file.orPick":"ou choisissez sur votre appareil","aui.file.pick":"Choisir des fichiers","aui.file.release":"Rel\xE2chez pour envoyer","aui.file.upTo":"jusqu'\xE0 {size}","aui.file.images":"images","aui.file.videos":"vid\xE9os","aui.file.audio":"audio","aui.file.badType":"{name} n'est pas accept\xE9 ici. Envoyez {types}.","aui.file.tooBig":"{name} est trop lourd. La limite est de {size}.","aui.file.onlyOne":"Un seul fichier tient ici. Choisissez-en un \xE0 la fois.","aui.file.rejected":{one:"{count} fichier a \xE9t\xE9 \xE9cart\xE9. V\xE9rifiez son type et sa taille.",other:"{count} fichiers ont \xE9t\xE9 \xE9cart\xE9s. V\xE9rifiez leur type et leur taille."},"aui.file.waiting":"En attente","aui.file.uploading":"Envoi en cours","aui.file.sent":"{sent} sur {total}","aui.file.left":{one:"reste {time}",other:"restent {time}"},"aui.file.done":"Envoy\xE9","aui.file.failed":"Non envoy\xE9","aui.file.open":"Voir : {name}","aui.file.cancel":"Annuler : {name}","aui.file.remove":"Retirer : {name}","aui.file.retry":"R\xE9essayer : {name}","aui.file.finish":"Terminer","aui.file.allDone":"Tout est envoy\xE9","aui.step":"\xC9tape {step} sur {total}","aui.perm.label":"Autorisations","aui.perm.allowed":"Autoris\xE9","aui.perm.notAllowed":"Non autoris\xE9","aui.perm.waiting":"En attente\u2026","aui.perm.skip":"Passer","aui.perm.next":"Continuer","aui.perm.finish":"Terminer","aui.perm.done":"Termin\xE9","aui.perm.allSet":"Tout est pr\xEAt","aui.tag.add":"Ajouter\u2026","aui.tag.addMore":"Ajouter encore\u2026","aui.tag.upTo":"{max} \xE0 la fois au maximum.","aui.tag.added":"Ajout\xE9\xA0: {tag}","aui.tag.addedMany":"{count} ajout\xE9s","aui.tag.removed":"Retir\xE9\xA0: {tag}","aui.tag.remove":"Retirer\xA0: {tag}","aui.lessRoom":"Moins de place","aui.moreRoom":"Plus de place","aui.empty":"Vide","aui.avatar.more":"{count} de plus","aui.avatar.online":"en ligne","aui.avatar.away":"absent","aui.avatar.busy":"occup\xE9"},de:{"aui.optional":"Optional","aui.clear":"L\xF6schen","aui.showPassword":"Passwort anzeigen","aui.hidePassword":"Passwort verbergen","aui.copy":"Kopieren","aui.copied":"Kopiert","aui.copyCode":"Code kopieren","aui.code":"Code","aui.codeRegion":"{label}, Code","aui.close":"Schlie\xDFen","aui.confirm":"Best\xE4tigen","aui.cancel":"Abbrechen","aui.nothingHere":"Hier ist noch nichts","aui.loading":"Wird geladen","aui.noValue":"kein Wert","aui.trend.empty":"Noch keine Werte","aui.trend.current":"Aktuell","aui.trend.previous":"Vorher","aui.change.up":"um {amount} gestiegen","aui.change.down":"um {amount} gesunken","aui.change.same":"unver\xE4ndert","aui.goal.of":"{percent} des Ziels","aui.goal.name":"Ziel","aui.goal.left":"Noch {amount}","aui.goal.met":"Ziel erreicht","aui.goal.over":"{amount} \xFCber dem Ziel","aui.funnel.loss":"Gr\xF6\xDFter Verlust:","aui.funnel.step":"von {from} zu {to}","aui.funnel.pass":"{percent} kommen in die n\xE4chste Phase","aui.ask.label":"Anfrage stellen","aui.ask.placeholder":"Was m\xF6chten Sie sehen?","aui.ask.send":"Anfrage senden","aui.ask.thinking":"Anfrage wird bearbeitet","aui.ask.review":"Das \xE4ndert sich","aui.ask.becomes":"wird zu","aui.ask.apply":"Anwenden","aui.ask.discard":"Verwerfen","aui.ask.undo":"R\xFCckg\xE4ngig","aui.ask.done":"Fertig","aui.ask.nothing":"Es muss nichts ge\xE4ndert werden.","aui.ask.failed":"Das hat nicht geklappt. Versuchen Sie es noch einmal.","aui.dictate":"Diktieren","aui.dictate.stop":"Diktat beenden","aui.voice.idle":"Bereit","aui.voice.listening":"H\xF6rt zu","aui.voice.thinking":"Denkt nach","aui.voice.speaking":"Spricht","aui.voice.start":"Mit dem Assistenten sprechen","aui.voice.stop":"Zuh\xF6ren beenden","aui.voice.hush":"Antwort stoppen","aui.voice.hint":"Tippen und sagen, was Sie brauchen","aui.chat.label":"Unterhaltung","aui.chat.message":"Nachricht","aui.chat.placeholder":"Nachricht schreiben","aui.chat.send":"Nachricht senden","aui.chat.waiting":"Schreibt","aui.chat.mine":"Sie:","aui.chat.theirs":"Antwort:","aui.chat.failed":"Die Nachricht wurde nicht gesendet. Versuchen Sie es noch einmal.","aui.day.in":"{name} in {time}","aui.day.changed":"{name} ge\xE4ndert: {was} {time}","aui.day.done":"Heute nichts mehr","aui.day.past":"schon vorbei","aui.action.retry":"Erneut versuchen","aui.period.choose":"Monat w\xE4hlen","aui.period.prevYear":"Vorheriges Jahr","aui.period.nextYear":"N\xE4chstes Jahr","aui.period.months":"Monate {year}","aui.dock.create":"Erstellen","aui.row.actions":"Aktionen: {name}","aui.call.ringing":"Klingelt","aui.call.talking":"Im Gespr\xE4ch","aui.call.ended":"Anruf beendet","aui.call.declined":"Anruf abgelehnt","aui.call.answer":"Annehmen","aui.call.decline":"Ablehnen","aui.call.hangUp":"Auflegen","aui.call.mic":"Mikrofon","aui.call.muted":"Stumm","aui.call.mute":"Mikrofon stummschalten","aui.call.speaker":"Lautsprecher","aui.timed.left":{one:"Noch {count} Sekunde",other:"Noch {count} Sekunden"},"aui.timed.expired":"Die Zeit ist abgelaufen","aui.range.start":"Beginn","aui.range.end":"Ende","aui.range.hour":"{hour}","aui.order.place":"{n}.","aui.order.at":"{name}: {place} von {total}","aui.order.move":"{name} verschieben, Position {place}. Mit den Pfeiltasten","aui.scan.hint":"Auf den Code richten","aui.scan.found":"Code gelesen","aui.scan.type":"Code eingeben","aui.scan.blocked":"Die Kamera ist f\xFCr diese App ausgeschaltet","aui.scan.blockedText":"Schalte die Kamera in den Ger\xE4teeinstellungen ein.","aui.scan.blockedType":"Schalte die Kamera in den Ger\xE4teeinstellungen ein oder gib den Code ein.","aui.scan.settings":"Einstellungen \xF6ffnen","aui.post.pinned":"Angeheftet","aui.post.like":{one:"Gef\xE4llt mir, {count} Person",other:"Gef\xE4llt mir, {count} Personen"},"aui.post.comments":{one:"{count} Kommentar",other:"{count} Kommentare"},"aui.post.copyLink":"Link kopieren","aui.post.linkCopied":"Link kopiert","aui.post.linkFailed":"Nicht kopiert","aui.post.noComments":"Noch keine Kommentare.","aui.post.commentOn":"{title} kommentieren","aui.post.write":"Kommentar schreiben","aui.post.writeReply":"Antwort schreiben","aui.post.send":"Kommentar senden","aui.post.sendReply":"Antwort senden","aui.post.failed":"Der Kommentar wurde nicht gesendet. Versuche es erneut.","aui.post.reply":"Antworten","aui.post.replyTo":"{name} antworten","aui.post.replyingTo":"Antwort an {name}","aui.post.inReplyTo":"Als Antwort an {name}","aui.post.cancelReply":"Antwort abbrechen","aui.post.showReplies":{one:"{count} Antwort zeigen",other:"{count} Antworten zeigen"},"aui.post.hideReplies":{one:"Antwort ausblenden",other:"Antworten ausblenden"},"aui.post.delete":"Deinen Kommentar l\xF6schen","aui.post.deleted":"Kommentar gel\xF6scht","aui.post.photos":{one:"{count} Foto",other:"{count} Fotos"},"aui.post.photo":"Foto {n} von {total}","aui.post.photoOpen":"Foto {n} von {total} \xF6ffnen: {name}","aui.post.photoPrev":"Vorheriges Foto","aui.post.photoNext":"N\xE4chstes Foto","aui.wallet.cards":"Karten","aui.wallet.ending":"endet auf","aui.wallet.expires":"g\xFCltig bis","aui.wallet.bill":"Aktuelle Abrechnung","aui.wallet.used":"{percent} des Limits","aui.wallet.free":"{amount} verf\xFCgbar","aui.share.others":"Sonstiges","aui.share.of":"{amount} von {total}","aui.flow.in":"Eingang","aui.flow.out":"Ausgang","aui.flow.had":"Anfang","aui.flow.has":"Ende","aui.flow.left":"\xDCberschuss: {name}","aui.flow.short":"Fehlbetrag: {name}","aui.flow.even":"Ausgeglichen: {name}","aui.flow.leftPart":"{percent} der Eing\xE4nge","aui.flow.shortPart":"{percent} mehr Ausg\xE4nge als Eing\xE4nge","aui.flow.balance":"\xDCberschuss oder Fehlbetrag","aui.flow.periods":"Zeitr\xE4ume","aui.flow.prev":"Vorheriger Zeitraum","aui.flow.next":"N\xE4chster Zeitraum","aui.flow.more":"Am Ende {amount} mehr als am Anfang.","aui.flow.less":"Am Ende {amount} weniger als am Anfang.","aui.flow.same":"Am Ende so viel wie am Anfang.","aui.color.label":"Farbe","aui.color.hue":"Farbton","aui.color.light":"Helligkeit","aui.color.names":"Rot,Orange,Gelb,Limette,Gr\xFCn,Mint,Cyan,Himmelblau,Blau,Violett,Magenta,Rosa","aui.choose":"Ausw\xE4hlen\u2026","aui.breadcrumb":"Pfad","aui.showMoreCrumbs":{one:"{count} weitere Ebene anzeigen",other:"{count} weitere Ebenen anzeigen"},"aui.moreCrumbs":"Weitere Ebenen","aui.notifications":"Mitteilungen","aui.dismiss":"Schlie\xDFen: {title}","aui.increase":"Erh\xF6hen","aui.decrease":"Verringern","aui.otp.error":"Dieser Code hat nicht funktioniert. Versuch es noch einmal.","aui.otp.errorShort":"Dieser Code hat nicht funktioniert","aui.otp.verified":"Best\xE4tigt","aui.otp.label":"Best\xE4tigungscode","aui.otp.verifying":"Code wird gepr\xFCft","aui.otp.canResend":"Du kannst den Code jetzt erneut senden","aui.otp.newCode":"Ein neuer Code ist unterwegs","aui.otp.digits":{one:"{count} Ziffer",other:"{count} Ziffern"},"aui.otp.characters":{one:"{count} Zeichen",other:"{count} Zeichen"},"aui.otp.didntGet":"Keinen Code erhalten?","aui.otp.resendIn":"Erneut senden in","aui.otp.resend":"Code erneut senden","aui.keypad.label":"Ziffernblock","aui.keypad.delete":"L\xF6schen","aui.keypad.typed":"{count} von {total} Ziffern","aui.gettingStarted":"Erste Schritte","aui.progressDone":"{count} von {total} erledigt","aui.price.plans":"Tarife","aui.price.period":"Abrechnung","aui.price.month":"Monatlich","aui.price.year":"J\xE4hrlich","aui.price.perMonth":"/Monat","aui.price.perMonthLong":"pro Monat","aui.price.save":"{percent} sparen","aui.price.saves":"{amount} gespart","aui.price.billedMonth":"Monatliche Abrechnung","aui.price.billedYear":"J\xE4hrliche Abrechnung","aui.price.seats":"Personen","aui.price.seatsCount":{one:"{count} Person",other:"{count} Personen"},"aui.price.choose":"{plan} w\xE4hlen","aui.price.go":"Tarif {plan} ansehen","aui.price.welcome":"Willkommen im Tarif {plan}","aui.price.back":"Tarife ansehen","aui.arc.off":"Aus","aui.cal.label":"Kalender","aui.cal.view":"Ansicht","aui.cal.week":"Woche","aui.cal.month":"Monat","aui.cal.prevWeek":"Vorherige Woche","aui.cal.nextWeek":"N\xE4chste Woche","aui.cal.prevMonth":"Vorheriger Monat","aui.cal.nextMonth":"N\xE4chster Monat","aui.cal.add":"An diesem Tag hinzuf\xFCgen","aui.cal.empty":"Nichts geplant","aui.cal.events":{one:"{count} Termin",other:"{count} Termine"},"aui.cal.more":{one:"{count} weiterer",other:"{count} weitere"},"aui.file.title":"Dateien hochladen","aui.file.help":"Hierher ziehen oder auf dem Ger\xE4t ausw\xE4hlen","aui.file.count":{one:"{count} Datei \xB7 jederzeit weitere hinzuf\xFCgen",other:"{count} Dateien \xB7 jederzeit weitere hinzuf\xFCgen"},"aui.file.drop":"Dateien hier ablegen","aui.file.orPick":"oder auf dem Ger\xE4t ausw\xE4hlen","aui.file.pick":"Dateien ausw\xE4hlen","aui.file.release":"Zum Hochladen loslassen","aui.file.upTo":"bis {size}","aui.file.images":"Bilder","aui.file.videos":"Videos","aui.file.audio":"Audio","aui.file.badType":"{name} passt hier nicht. Erlaubt: {types}.","aui.file.tooBig":"{name} ist zu gro\xDF. Die Grenze liegt bei {size}.","aui.file.onlyOne":"Hier passt nur eine Datei. W\xE4hle eine nach der anderen.","aui.file.rejected":{one:"{count} Datei wurde ausgelassen. Pr\xFCfe Typ und Gr\xF6\xDFe.",other:"{count} Dateien wurden ausgelassen. Pr\xFCfe Typ und Gr\xF6\xDFe."},"aui.file.waiting":"Wartet","aui.file.uploading":"Wird hochgeladen","aui.file.sent":"{sent} von {total}","aui.file.left":"noch {time}","aui.file.done":"Hochgeladen","aui.file.failed":"Nicht hochgeladen","aui.file.open":"Ansehen: {name}","aui.file.cancel":"Abbrechen: {name}","aui.file.remove":"Entfernen: {name}","aui.file.retry":"Erneut versuchen: {name}","aui.file.finish":"Fertig","aui.file.allDone":"Alles hochgeladen","aui.step":"Schritt {step} von {total}","aui.perm.label":"Berechtigungen","aui.perm.allowed":"Erlaubt","aui.perm.notAllowed":"Nicht erlaubt","aui.perm.waiting":"Warten\u2026","aui.perm.skip":"\xDCberspringen","aui.perm.next":"Weiter","aui.perm.finish":"Fertigstellen","aui.perm.done":"Abgeschlossen","aui.perm.allSet":"Alles bereit","aui.tag.add":"Hinzuf\xFCgen\u2026","aui.tag.addMore":"Weitere hinzuf\xFCgen\u2026","aui.tag.upTo":"H\xF6chstens {max} auf einmal.","aui.tag.added":"Hinzugef\xFCgt: {tag}","aui.tag.addedMany":"{count} hinzugef\xFCgt","aui.tag.removed":"Entfernt: {tag}","aui.tag.remove":"Entfernen: {tag}","aui.lessRoom":"Weniger Platz","aui.moreRoom":"Mehr Platz","aui.empty":"Leer","aui.avatar.more":"{count} weitere","aui.avatar.online":"online","aui.avatar.away":"abwesend","aui.avatar.busy":"besch\xE4ftigt"},it:{"aui.optional":"Facoltativo","aui.clear":"Cancella","aui.showPassword":"Mostra password","aui.hidePassword":"Nascondi password","aui.copy":"Copia","aui.copied":"Copiato","aui.copyCode":"Copia codice","aui.code":"Codice","aui.codeRegion":"{label}, codice","aui.close":"Chiudi","aui.confirm":"Conferma","aui.cancel":"Annulla","aui.nothingHere":"Qui non c'\xE8 ancora niente","aui.loading":"Caricamento","aui.noValue":"nessun valore","aui.trend.empty":"Non ci sono ancora valori","aui.trend.current":"Attuale","aui.trend.previous":"Precedente","aui.change.up":"in aumento di {amount}","aui.change.down":"in calo di {amount}","aui.change.same":"invariato","aui.goal.of":"{percent} dell'obiettivo","aui.goal.name":"Obiettivo","aui.goal.left":{one:"Manca {amount}",other:"Mancano {amount}"},"aui.goal.met":"Obiettivo raggiunto","aui.goal.over":"{amount} oltre l'obiettivo","aui.funnel.loss":"Perdita maggiore:","aui.funnel.step":"da {from} a {to}","aui.funnel.pass":"Il {percent} passa alla fase successiva","aui.ask.label":"Fai una richiesta","aui.ask.placeholder":"Che cosa vuoi vedere?","aui.ask.send":"Invia richiesta","aui.ask.thinking":"Richiesta in corso","aui.ask.review":"Che cosa cambia","aui.ask.becomes":"diventa","aui.ask.apply":"Applica","aui.ask.discard":"Scarta","aui.ask.undo":"Annulla","aui.ask.done":"Fatto","aui.ask.nothing":"Non serve cambiare niente.","aui.ask.failed":"Non ha funzionato. Riprova.","aui.dictate":"Detta","aui.dictate.stop":"Interrompi la dettatura","aui.voice.idle":"Pronto","aui.voice.listening":"In ascolto","aui.voice.thinking":"In elaborazione","aui.voice.speaking":"Risposta","aui.voice.start":"Parla con l'assistente","aui.voice.stop":"Interrompi l'ascolto","aui.voice.hush":"Interrompi la risposta","aui.voice.hint":"Tocca e di' che cosa ti serve","aui.chat.label":"Conversazione","aui.chat.message":"Messaggio","aui.chat.placeholder":"Scrivi un messaggio","aui.chat.send":"Invia messaggio","aui.chat.waiting":"Sta scrivendo","aui.chat.mine":"Tu:","aui.chat.theirs":"Risposta:","aui.chat.failed":"Il messaggio non \xE8 stato inviato. Riprova.","aui.day.in":"{name} tra {time}","aui.day.changed":"Nuovo orario per {name}: {was} {time}","aui.day.done":"Nient'altro per oggi","aui.day.past":"gi\xE0 passato","aui.action.retry":"Riprova","aui.period.choose":"Scegli il mese","aui.period.prevYear":"Anno precedente","aui.period.nextYear":"Anno successivo","aui.period.months":"Mesi del {year}","aui.dock.create":"Crea","aui.row.actions":"Azioni: {name}","aui.call.ringing":"In arrivo","aui.call.talking":"In chiamata","aui.call.ended":"Chiamata terminata","aui.call.declined":"Chiamata rifiutata","aui.call.answer":"Rispondi","aui.call.decline":"Rifiuta","aui.call.hangUp":"Riaggancia","aui.call.mic":"Microfono","aui.call.muted":"Muto","aui.call.mute":"Disattiva il microfono","aui.call.speaker":"Vivavoce","aui.timed.left":{one:"Manca {count} secondo",other:"Mancano {count} secondi"},"aui.timed.expired":"Il tempo \xE8 scaduto","aui.range.start":"Inizio","aui.range.end":"Fine","aui.range.hour":"{hour}","aui.order.place":"{n}\xBA","aui.order.at":"{name}: {place} di {total}","aui.order.move":"Sposta {name}, posizione {place}. Usa le frecce","aui.scan.hint":"Inquadra il codice","aui.scan.found":"Codice letto","aui.scan.type":"Digita il codice","aui.scan.blocked":"La fotocamera \xE8 disattivata per questa app","aui.scan.blockedText":"Attiva la fotocamera nelle impostazioni del dispositivo.","aui.scan.blockedType":"Attiva la fotocamera nelle impostazioni del dispositivo o digita il codice.","aui.scan.settings":"Apri impostazioni","aui.post.pinned":"Fissato","aui.post.like":{one:"Mi piace, {count} persona",other:"Mi piace, {count} persone"},"aui.post.comments":{one:"{count} commento",other:"{count} commenti"},"aui.post.copyLink":"Copia link","aui.post.linkCopied":"Link copiato","aui.post.linkFailed":"Non copiato","aui.post.noComments":"Ancora nessun commento.","aui.post.commentOn":"Commenta {title}","aui.post.write":"Scrivi un commento","aui.post.writeReply":"Scrivi la risposta","aui.post.send":"Invia commento","aui.post.sendReply":"Invia risposta","aui.post.failed":"Il commento non \xE8 stato inviato. Riprova.","aui.post.reply":"Rispondi","aui.post.replyTo":"Rispondi a {name}","aui.post.replyingTo":"Risposta a {name}","aui.post.inReplyTo":"In risposta a {name}","aui.post.cancelReply":"Annulla la risposta","aui.post.showReplies":{one:"Mostra {count} risposta",other:"Mostra {count} risposte"},"aui.post.hideReplies":{one:"Nascondi risposta",other:"Nascondi risposte"},"aui.post.delete":"Elimina il tuo commento","aui.post.deleted":"Commento eliminato","aui.post.photos":{one:"{count} foto",other:"{count} foto"},"aui.post.photo":"Foto {n} di {total}","aui.post.photoOpen":"Apri la foto {n} di {total}: {name}","aui.post.photoPrev":"Foto precedente","aui.post.photoNext":"Foto successiva","aui.wallet.cards":"Carte","aui.wallet.ending":"che termina con","aui.wallet.expires":"scade","aui.wallet.bill":"Estratto conto attuale","aui.wallet.used":"{percent} del limite","aui.wallet.free":"{amount} disponibili","aui.share.others":"Altro","aui.share.of":"{amount} di {total}","aui.flow.in":"Entrate","aui.flow.out":"Uscite","aui.flow.had":"Inizio","aui.flow.has":"Fine","aui.flow.left":"Avanzo: {name}","aui.flow.short":"Disavanzo: {name}","aui.flow.even":"In pari: {name}","aui.flow.leftPart":"{percent} delle entrate","aui.flow.shortPart":"{percent} di uscite in pi\xF9 delle entrate","aui.flow.balance":"Avanzo o disavanzo","aui.flow.periods":"Periodi","aui.flow.prev":"Periodo precedente","aui.flow.next":"Periodo successivo","aui.flow.more":"Finito con {amount} in pi\xF9 rispetto all\u2019inizio.","aui.flow.less":"Finito con {amount} in meno rispetto all\u2019inizio.","aui.flow.same":"Finito con lo stesso importo dell\u2019inizio.","aui.color.label":"Colore","aui.color.hue":"Tonalit\xE0","aui.color.light":"Luminosit\xE0","aui.color.names":"rosso,arancione,giallo,lime,verde,verde acqua,ciano,celeste,blu,viola,magenta,rosa","aui.choose":"Scegli\u2026","aui.breadcrumb":"Percorso","aui.showMoreCrumbs":{one:"Mostra {count} altro livello",other:"Mostra altri {count} livelli"},"aui.moreCrumbs":"Altri livelli","aui.notifications":"Notifiche","aui.dismiss":"Ignora: {title}","aui.increase":"Aumenta","aui.decrease":"Diminuisci","aui.otp.error":"Il codice non ha funzionato. Riprova.","aui.otp.errorShort":"Il codice non ha funzionato","aui.otp.verified":"Verificato","aui.otp.label":"Codice di verifica","aui.otp.verifying":"Verifica del codice in corso","aui.otp.canResend":"Ora puoi inviare di nuovo il codice","aui.otp.newCode":"Un nuovo codice \xE8 in arrivo","aui.otp.digits":{one:"{count} cifra",other:"{count} cifre"},"aui.otp.characters":{one:"{count} carattere",other:"{count} caratteri"},"aui.otp.didntGet":"Non hai ricevuto il codice?","aui.otp.resendIn":"Invia di nuovo tra","aui.otp.resend":"Invia di nuovo il codice","aui.keypad.label":"Tastierino numerico","aui.keypad.delete":"Cancella","aui.keypad.typed":"{count} cifre su {total}","aui.gettingStarted":"Primi passi","aui.progressDone":"{count} di {total} completati","aui.price.plans":"Piani","aui.price.period":"Fatturazione","aui.price.month":"Mensile","aui.price.year":"Annuale","aui.price.perMonth":"/mese","aui.price.perMonthLong":"al mese","aui.price.save":"Risparmia {percent}","aui.price.saves":"risparmi {amount}","aui.price.billedMonth":"Fatturazione mensile","aui.price.billedYear":"Fatturazione annuale","aui.price.seats":"Persone","aui.price.seatsCount":{one:"{count} persona",other:"{count} persone"},"aui.price.choose":"Scegli {plan}","aui.price.go":"Vedi il piano {plan}","aui.price.welcome":"Ti diamo il benvenuto nel piano {plan}","aui.price.back":"Vedi i piani","aui.arc.off":"Spento","aui.cal.label":"Calendario","aui.cal.view":"Vedi per","aui.cal.week":"Settimana","aui.cal.month":"Mese","aui.cal.prevWeek":"Settimana precedente","aui.cal.nextWeek":"Settimana successiva","aui.cal.prevMonth":"Mese precedente","aui.cal.nextMonth":"Mese successivo","aui.cal.add":"Aggiungi a questo giorno","aui.cal.empty":"Niente in programma","aui.cal.events":{one:"{count} evento",other:"{count} eventi"},"aui.cal.more":{one:"un altro",other:"altri {count}"},"aui.file.title":"Carica file","aui.file.help":"Trascina o scegli dal dispositivo","aui.file.count":{one:"{count} file \xB7 aggiungine altri quando vuoi",other:"{count} file \xB7 aggiungine altri quando vuoi"},"aui.file.drop":"Rilascia i file qui","aui.file.orPick":"o scegli dal dispositivo","aui.file.pick":"Scegli i file","aui.file.release":"Rilascia per caricare","aui.file.upTo":"fino a {size}","aui.file.images":"immagini","aui.file.videos":"video","aui.file.audio":"audio","aui.file.badType":"{name} non va bene qui. Invia {types}.","aui.file.tooBig":"{name} \xE8 troppo grande. Il limite \xE8 {size}.","aui.file.onlyOne":"Qui ci sta un solo file. Scegline uno alla volta.","aui.file.rejected":{one:"{count} file \xE8 rimasto fuori. Controlla tipo e dimensione.",other:"{count} file sono rimasti fuori. Controlla tipo e dimensione."},"aui.file.waiting":"In coda","aui.file.uploading":"Caricamento","aui.file.sent":"{sent} di {total}","aui.file.left":{one:"manca {time}",other:"mancano {time}"},"aui.file.done":"Caricato","aui.file.failed":"Non caricato","aui.file.open":"Vedi: {name}","aui.file.cancel":"Annulla: {name}","aui.file.remove":"Rimuovi: {name}","aui.file.retry":"Riprova: {name}","aui.file.finish":"Fine","aui.file.allDone":"Tutto caricato","aui.step":"Passaggio {step} di {total}","aui.perm.label":"Autorizzazioni","aui.perm.allowed":"Consentito","aui.perm.notAllowed":"Non consentito","aui.perm.waiting":"In attesa\u2026","aui.perm.skip":"Salta","aui.perm.next":"Continua","aui.perm.finish":"Fine","aui.perm.done":"Completato","aui.perm.allSet":"Tutto pronto","aui.tag.add":"Aggiungi\u2026","aui.tag.addMore":"Aggiungi altri\u2026","aui.tag.upTo":"Al massimo {max} alla volta.","aui.tag.added":"Aggiunto: {tag}","aui.tag.addedMany":"{count} aggiunti","aui.tag.removed":"Rimosso: {tag}","aui.tag.remove":"Rimuovi: {tag}","aui.lessRoom":"Meno spazio","aui.moreRoom":"Pi\xF9 spazio","aui.empty":"Vuoto","aui.avatar.more":"altri {count}","aui.avatar.online":"online","aui.avatar.away":"assente","aui.avatar.busy":"occupato"}},rn={"pt-BR":{Space:"Espa\xE7o",Command:"Command",Control:"Control",Option:"Option",Return:"Return",Escape:"Escape",Delete:"Delete","Forward delete":"Delete para a frente","Up arrow":"Seta para cima","Down arrow":"Seta para baixo","Left arrow":"Seta para a esquerda","Right arrow":"Seta para a direita","Page up":"Page up","Page down":"Page down"},es:{Shift:"May\xFAs",Enter:"Intro",Space:"Espacio",Backspace:"Retroceso",Del:"Supr",Home:"Inicio",End:"Fin",PgUp:"Re P\xE1g",PgDn:"Av P\xE1g",Command:"Comando",Control:"Control",Option:"Opci\xF3n",Return:"Retorno",Escape:"Escape",Delete:"Suprimir","Forward delete":"Suprimir hacia delante","Up arrow":"Flecha arriba","Down arrow":"Flecha abajo","Left arrow":"Flecha izquierda","Right arrow":"Flecha derecha","Page up":"Retroceder p\xE1gina","Page down":"Avanzar p\xE1gina"},fr:{Shift:"Maj",Enter:"Entr\xE9e",Esc:"\xC9chap",Space:"Espace",Backspace:"Retour arri\xE8re",Del:"Suppr",Home:"D\xE9but",End:"Fin",PgUp:"Pg pr\xE9c",PgDn:"Pg suiv",Command:"Commande",Control:"Contr\xF4le",Option:"Option",Return:"Retour",Escape:"\xC9chappement",Delete:"Supprimer","Forward delete":"Supprimer vers l'avant","Up arrow":"Fl\xE8che vers le haut","Down arrow":"Fl\xE8che vers le bas","Left arrow":"Fl\xE8che vers la gauche","Right arrow":"Fl\xE8che vers la droite","Page up":"Page pr\xE9c\xE9dente","Page down":"Page suivante"},de:{Ctrl:"Strg",Shift:"Umschalt",Space:"Leertaste",Backspace:"R\xFCcktaste",Del:"Entf",Home:"Pos1",End:"Ende",PgUp:"Bild\u2191",PgDn:"Bild\u2193",Command:"Befehl",Control:"Steuerung",Option:"Wahl",Return:"Zeilenschalter",Escape:"Escape",Delete:"L\xF6schen","Forward delete":"Entfernen","Up arrow":"Pfeil nach oben","Down arrow":"Pfeil nach unten","Left arrow":"Pfeil nach links","Right arrow":"Pfeil nach rechts","Page up":"Bild auf","Page down":"Bild ab"},it:{Shift:"Maiusc",Enter:"Invio",Space:"Spazio",Del:"Canc",Home:"Inizio",End:"Fine",PgUp:"Pag\u2191",PgDn:"Pag\u2193",Command:"Comando",Control:"Controllo",Option:"Opzione",Return:"Invio",Escape:"Esc",Delete:"Elimina","Forward delete":"Canc","Up arrow":"Freccia su","Down arrow":"Freccia gi\xF9","Left arrow":"Freccia sinistra","Right arrow":"Freccia destra","Page up":"Pagina su","Page down":"Pagina gi\xF9"}},vl=new Set(["ar","he","fa","ur"]),sn="en",Ya=null,ho=new Set,cn=typeof document>"u",Ar=null,Lr=()=>Ar??(Ar=(0,ki.createContext)(null));function ri(e){if(!e)return null;let t=String(e).replace("_","-").toLowerCase(),a=Object.keys(wi);return a.find(i=>i.toLowerCase()===t)??a.find(i=>i.toLowerCase().split("-")[0]===t.split("-")[0])??null}function Ke(){if(cn){let a=null;try{a=(0,ki.useContext)(Lr())}catch{}return a??Ya??sn}if(Ya)return Ya;let e=document.documentElement.lang,t=typeof navigator<"u"?navigator.language:"";return ri(e)??ri(t)??sn}function ln(e){let t=ri(e);return!t||t===Ya?Ke():(Ya=t,ho.forEach(a=>a()),Ya)}function dn(){return Object.keys(wi)}function pn(e,t,a){wi[e]={...wi[e]??{},...t},a&&(rn[e]={...rn[e]??{},...a}),ho.forEach(i=>i())}function Yt(e=Ke()){return vl.has(String(e).toLowerCase().split("-")[0])}function x(e,t){let a=Ke(),i=wi[a]?.[e]??wi[sn][e];if(i==null)return e;if(typeof i=="object"){let o="other";try{o=new Intl.PluralRules(a).select(Number(t?.count))}catch{}i=i[o]??i.other??""}return t?i.replace(/\{(\w+)\}/g,(o,r)=>{let n=t[r];return n==null?o:r==="count"&&typeof n=="number"?ye(n):String(n)}):i}function mn(e){return rn[Ke()]?.[e]??e}function ye(e,t){try{return new Intl.NumberFormat(Ke(),t).format(e)}catch{return String(e)}}var xl=e=>(ho.add(e),()=>ho.delete(e));function re(){return(0,ki.useSyncExternalStore)(xl,Ke,Ke)}function fn({locale:e,children:t,...a}){let i=ri(e);!cn&&i&&i!==Ya&&(Ya=i);let o=re(),r=cn&&i?i:o,n=Lr().Provider;return(0,un.jsx)(n,{value:r,children:(0,un.jsx)("div",{lang:r,dir:Yt(r)?"rtl":"ltr",style:{display:"contents"},...a,children:t},r)})}var $a=F(ue(),1),rt=F(U(),1);function ji({name:e,src:t,size:a=32,shape:i,status:o,kind:r="person",seed:n,color:s,working:c,className:l,style:u,...d}){let[p,m]=(0,$a.useState)(null),[h,v]=(0,$a.useState)(null),f=r==="agent",g=Ir.includes(a)?a:32,y=i==="circle"||i==="square"?i:f?"square":"circle",T=(n??e??"").trim(),w=!!t&&p!==t,E=w&&h===t,L=e?.trim(),_=d["aria-label"]??(L?o&&Rr[o]?`${L}, ${x("aui.avatar."+o)}`:L:void 0);return(0,rt.jsxs)(rt.Fragment,{children:[(0,rt.jsx)("style",{href:"ui-avatar-clean",precedence:"default",children:Dr}),(0,rt.jsxs)("span",{className:["ui-avtc",l].filter(Boolean).join(" "),"data-size":g,"data-shape":y,"data-kind":f?"agent":"person","data-hue":f||!T?void 0:_l(T),"data-ready":E?"":void 0,"data-working":f&&c?"":void 0,role:_?"img":void 0,"aria-label":_,"aria-hidden":_?void 0:!0,style:f&&s?{"--ui-avtc-mark":s,...u}:u,...d,children:[(0,rt.jsxs)("span",{className:"ui-avtc__face",children:[f?(0,rt.jsx)(Tl,{cells:El(T||"agent")}):(0,rt.jsx)(Ml,{name:e??""}),w&&(0,rt.jsx)("img",{className:"ui-avtc__img",src:t,alt:"",loading:"lazy",decoding:"async",draggable:!1,onLoad:()=>v(t),onError:()=>m(t),ref:N=>{N?.complete&&N.naturalWidth>0&&v(t)}})]}),o&&Rr[o]&&(0,rt.jsx)("span",{className:"ui-avtc__status","data-status":o,"aria-hidden":"true"})]})]})}function yl({max:e=4,size:t=32,total:a,className:i,children:o,...r}){let n=$a.Children.toArray(o).filter($a.isValidElement),s=Ir.includes(t)?t:32,c=Math.max(1,Math.floor(Number.isFinite(e)?e:4)),l=Math.max(n.length,Math.floor(Number.isFinite(a)?a:0)),u=n.slice(0,c),d=l-u.length,p=u[u.length-1]?.props.shape??(u[u.length-1]?.props.kind==="agent"?"square":"circle");return(0,rt.jsxs)(rt.Fragment,{children:[(0,rt.jsx)("style",{href:"ui-avatar-clean",precedence:"default",children:Dr}),(0,rt.jsxs)("div",{role:"group",className:["ui-avtc__group",i].filter(Boolean).join(" "),"data-size":s,...r,children:[u.map(m=>m.type===ji||typeof m.type=="object"?(0,$a.cloneElement)(m,{size:s}):m),d>0&&(0,rt.jsx)("span",{className:"ui-avtc__more","data-shape":p,role:"img","aria-label":x("aui.avatar.more",{count:d}),children:d>99?"99+":`+${d}`})]})]})}var Ir=[20,24,32,40],Rr={online:"online",away:"away",busy:"busy"},_l=e=>{let t=7;for(let a of e)t=t*31+a.codePointAt(0)>>>0;return String(t%8)},go,zr=e=>{if(go===void 0){let t=Intl.Segmenter;go=t?new t(void 0,{granularity:"grapheme"}):null}return go?Array.from(go.segment(e),t=>t.segment):Array.from(e)},Pr=/[\p{L}\p{N}]/u,wl=/\p{Extended_Pictographic}|\p{Regional_Indicator}/u,kl=/^(jr|sr|ii|iii|iv|vi|phd|md|esq)\.?$/i;function Nl(e){let t=e.trim().split(/\s+/).filter(Boolean);if(!t.length)return"";let a=zr(t[0])[0];if(a&&wl.test(a)&&!Pr.test(a))return a;let i=t.filter((r,n,s)=>!(n>0&&n===s.length-1&&kl.test(r))).map(r=>zr(r).find(n=>Pr.test(n))).filter(r=>!!r);return i.length?(i.length>1?i[0]+i[i.length-1]:i[0]).toLocaleUpperCase():a??""}function Ml({name:e}){let t=Nl(e);return(0,rt.jsx)("span",{className:"ui-avtc__initials",dir:"auto","aria-hidden":"true",children:t||(0,rt.jsxs)("svg",{className:"ui-avtc__anon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round",children:[(0,rt.jsx)("path",{d:"M20 21C19.713 17.269 16.729 14.315 12.995 14.066L12 14C11.645 14.01 11.313 14.023 11.001 14.038C7.3 14.219 4.284 17.306 4 21"}),(0,rt.jsx)("circle",{cx:"12",cy:"7",r:"4"})]})})}var Cl=[0,120,240,120,240,360,240,360,480],El=e=>{let t=0;for(let a of e)t=t*31+a.charCodeAt(0)>>>0;for(let a=0;a<64;a++){let i=t>>a%26&63,o=[0,1,2].flatMap(r=>{let n=i>>r*2&1,s=i>>r*2+1&1;return[n,s,n]});if(o.filter(Boolean).length>=5)return o;t=t*1103515245+12345>>>0}return[1,0,1,0,1,0,1,0,1]};function Tl({cells:e}){return(0,rt.jsx)("span",{className:"ui-avtc__mark","aria-hidden":"true",children:e.map((t,a)=>(0,rt.jsx)("i",{"data-on":t?"":void 0,style:{animationDelay:`${Cl[a]}ms`}},a))})}var Dr=`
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
`;var Br=F(ue(),1),Gt=F(U(),1);function Pa({tone:e="neutral",size:t="sm",dot:a,live:i,icon:o,count:r,max:n=99,className:s,children:c,...l}){let u=Sl.includes(e)?e:"neutral",d=t==="md"?"md":"sm",p=typeof r=="number"&&Number.isFinite(r),m=p?null:i||a?"dot":o!=null&&o!==!1?"icon":null;return!p&&!m&&(c==null||c===!1||c==="")?null:(0,Gt.jsxs)(Gt.Fragment,{children:[(0,Gt.jsx)("style",{href:"ui-badge-clean",precedence:"default",children:Pl}),(0,Gt.jsxs)("span",{className:["ui-bdgc",s].filter(Boolean).join(" "),"data-tone":u,"data-size":d,"data-count":p?"":void 0,"data-lead":m??void 0,...l,children:[m==="dot"&&(0,Gt.jsx)("span",{className:"ui-bdgc__dot","data-live":i?"":void 0,"aria-hidden":"true"}),m==="icon"&&(0,Gt.jsx)("span",{className:"ui-bdgc__icon","aria-hidden":"true",children:(0,Gt.jsx)(Rl,{icon:o})}),p?Al(r,n):(0,Gt.jsx)("span",{className:"ui-bdgc__label",children:c})]})]})}var Sl=["neutral","info","success","warning","danger","purple"],Al=(e,t)=>{let a=Math.max(0,Math.floor(e)),i=Math.max(0,Math.floor(Number.isFinite(t)?t:99)),o=r=>new Intl.NumberFormat().format(r);return a>i?`${o(i)}+`:o(a)},Ll=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function Rl({icon:e}){return Ll(e)?(0,Gt.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],o)=>(0,Br.createElement)(t,{...i,key:String(a??o),..."strokeWidth"in i?{strokeWidth:zl}:null}))}):(0,Gt.jsx)(Gt.Fragment,{children:e})}var zl=2,Pl=`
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
`;var kt=F(ue(),1),xe=F(U(),1);function Il({items:e,separator:t="slash",maxItems:a=4,className:i,"aria-label":o=x("aui.breadcrumb"),ref:r,...n}){let s=(0,kt.useRef)(null),c=e.length,l=c>Math.max(2,a)?c-Math.max(2,a):0,[u,d]=(0,kt.useState)(0),[,p]=(0,kt.useState)(0),m=e.map(w=>w.label).join("\0")+`|${a}`,[h,v]=(0,kt.useState)(m);h!==m&&(v(m),d(0));let f=Math.min(Math.max(0,c-2),l+u),g=e.slice(1,1+f);if((0,kt.useLayoutEffect)(()=>{let w=s.current;!w||f>=c-2||Bl(w)>w.clientWidth+1&&d(E=>E+1)}),(0,kt.useEffect)(()=>{let w=s.current;if(!w||typeof ResizeObserver>"u")return;let E=w.clientWidth,L=new ResizeObserver(()=>{Math.abs(w.clientWidth-E)<1||(E=w.clientWidth,d(0),p(E))});return L.observe(w),()=>L.disconnect()},[c===0]),c===0)return null;let y=w=>(0,xe.jsx)("li",{className:"ui-bcrc__sep",role:"presentation","aria-hidden":"true",children:t==="slash"?"/":t==="chevron"?(0,xe.jsx)($l,{}):t},w),T=[];return e.forEach((w,E)=>{if(E>0&&E<=f){E===1&&(T.push(y("s-more")),T.push((0,xe.jsx)("li",{className:"ui-bcrc__item",children:(0,xe.jsx)(Hl,{items:g})},"more")));return}E>0&&T.push(y(`s-${E}`));let L=E===c-1;T.push((0,xe.jsx)("li",{className:"ui-bcrc__item","data-current":L||void 0,children:(0,xe.jsx)(Dl,{item:w,current:L})},`${E}-${w.label}`))}),(0,xe.jsxs)("nav",{...n,ref:r,"aria-label":o,className:["ui-bcrc",i].filter(Boolean).join(" "),"data-tight":f>=c-2&&c>2?"":void 0,children:[(0,xe.jsx)("style",{href:"ui-breadcrumb-clean",precedence:"default",children:jl}),(0,xe.jsx)("ol",{ref:s,className:"ui-bcrc__list",children:T})]})}function Dl({item:e,current:t}){let a=(0,xe.jsxs)(xe.Fragment,{children:[e.icon!=null&&(0,xe.jsx)("span",{className:"ui-bcrc__icon","aria-hidden":"true",children:(0,xe.jsx)(Fr,{icon:e.icon})}),(0,xe.jsx)("span",{className:"ui-bcrc__label","data-label":"",dir:"auto",children:e.label})]});return t?(0,xe.jsx)("span",{className:"ui-bcrc__current","aria-current":"page",onPointerEnter:bo(e.label),children:a}):e.href?(0,xe.jsx)("a",{className:"ui-bcrc__link",href:e.href,onClick:e.onClick,onPointerEnter:bo(e.label),children:a}):e.onClick?(0,xe.jsx)("button",{type:"button",className:"ui-bcrc__link",onClick:e.onClick,onPointerEnter:bo(e.label),children:a}):(0,xe.jsx)("span",{className:"ui-bcrc__link","data-static":"",onPointerEnter:bo(e.label),children:a})}var bo=e=>t=>{let a=t.currentTarget.querySelector("[data-label]");a&&(a.scrollWidth>a.clientWidth+1?t.currentTarget.title=e:t.currentTarget.removeAttribute("title"))};function Bl(e){let t=0;for(let a of Array.from(e.children)){let i=a.querySelector("[data-label]"),o=a.getBoundingClientRect().width;t+=i?o-i.getBoundingClientRect().width+Math.min(i.scrollWidth,Fl):o}return t}var Fl=200;function Hl({items:e}){let t=(0,kt.useId)(),[a,i]=(0,kt.useState)(!1),o=(0,kt.useRef)(null),r=(0,kt.useRef)(null),n=()=>Array.from(r.current?.querySelectorAll("[role='menuitem']")??[]),s=u=>{i(!1),u&&o.current?.focus({preventScroll:!0})};(0,kt.useLayoutEffect)(()=>{let u=r.current,d=o.current;if(!a||!u||!d)return;"showPopover"in u&&!u.matches(":popover-open")&&u.showPopover();let p=()=>Ol(u,d.getBoundingClientRect());return p(),n()[0]?.focus({preventScroll:!0}),window.addEventListener("resize",p),window.addEventListener("scroll",p,!0),()=>{window.removeEventListener("resize",p),window.removeEventListener("scroll",p,!0),"hidePopover"in u&&u.isConnected&&u.matches(":popover-open")&&u.hidePopover()}},[a]),(0,kt.useEffect)(()=>{if(!a)return;let u=d=>{let p=d.target;!r.current?.contains(p)&&!o.current?.contains(p)&&i(!1)};return document.addEventListener("pointerdown",u,!0),()=>document.removeEventListener("pointerdown",u,!0)},[a]);let c=u=>{let d=n(),p=d.indexOf(document.activeElement),m=h=>d[(h+d.length)%d.length]?.focus();if(u.key==="ArrowDown")m(p+1);else if(u.key==="ArrowUp")m(p-1);else if(u.key==="Home")m(0);else if(u.key==="End")m(d.length-1);else if(u.key==="Escape")s(!0);else return u.key==="Tab"?i(!1):void 0;u.preventDefault(),u.stopPropagation()},l=u=>d=>{u.onClick?.(d),s(!u.href)};return(0,xe.jsxs)(xe.Fragment,{children:[(0,xe.jsx)("button",{ref:o,type:"button",className:"ui-bcrc__more","aria-label":x("aui.showMoreCrumbs",{count:e.length}),"aria-haspopup":"menu","aria-expanded":a,"aria-controls":a?`${t}-menu`:void 0,title:e.map(u=>u.label).join(" / "),onClick:()=>i(u=>!u),onKeyDown:u=>{u.key==="ArrowDown"&&!a&&(u.preventDefault(),i(!0))},children:(0,xe.jsx)(Wl,{})}),a&&(0,xe.jsx)("div",{ref:r,id:`${t}-menu`,className:"ui-bcrc__menu",role:"menu","aria-label":x("aui.moreCrumbs"),popover:"manual",onKeyDown:c,children:e.map((u,d)=>{let p=(0,xe.jsxs)(xe.Fragment,{children:[(0,xe.jsx)("span",{className:"ui-bcrc__menu-icon","aria-hidden":"true",children:u.icon!=null?(0,xe.jsx)(Fr,{icon:u.icon}):(0,xe.jsx)(Vl,{})}),(0,xe.jsx)("span",{className:"ui-bcrc__menu-label",dir:"auto",children:u.label})]}),m={"--depth":Math.min(d,3)};return u.href?(0,xe.jsx)("a",{role:"menuitem",tabIndex:-1,className:"ui-bcrc__menu-item",style:m,href:u.href,title:u.label,onClick:l(u),children:p},d):(0,xe.jsx)("button",{type:"button",role:"menuitem",tabIndex:-1,className:"ui-bcrc__menu-item",style:m,title:u.label,"aria-disabled":u.onClick?void 0:!0,onClick:u.onClick?l(u):void 0,children:p},d)})})]})}function Ol(e,t){let o=document.documentElement.clientWidth||window.innerWidth,r=window.innerHeight;e.style.maxHeight="";let n=e.offsetWidth,s=e.offsetHeight,c=r-t.bottom-6-8,l=t.top-6-8,u=c>=s||c>=l,d=Math.max(120,Math.min(s,u?c:l)),m=getComputedStyle(e).direction==="rtl"?t.right-n:t.left-4;m=Math.min(Math.max(8,m),o-8-n),e.style.top=`${Math.round(u?t.bottom+6:t.top-6-d)}px`,e.style.left=`${Math.round(m)}px`,s>d&&(e.style.maxHeight=`${d}px`),e.dataset.side=u?"bottom":"top"}var ql=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function Fr({icon:e}){return ql(e)?(0,xe.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],o)=>(0,kt.createElement)(t,{...i,key:String(a??o)}))}):(0,xe.jsx)(xe.Fragment,{children:e})}function $l(){return(0,xe.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:(0,xe.jsx)("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function Wl(){return(0,xe.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","aria-hidden":"true",children:(0,xe.jsx)("path",{d:"M6 12.5V12m12 .5V12m-6 .5V12m-5 .5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Zm12 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0Zm-6 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"})})}function Vl(){return(0,xe.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:[(0,xe.jsx)("path",{d:"M19 15h-7c-3.77 0-5.66 0-6.83-1.17C4 12.66 4 10.77 4 7V4"}),(0,xe.jsx)("path",{d:"M15 20s5-3.68 5-5-5-5-5-5"})]})}var jl=`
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
`;var da=F(ue(),1),Xt=F(U(),1);function Ve({variant:e="primary",size:t="md",loading:a=!1,icon:i,iconRight:o,children:r,className:n,disabled:s,onClick:c,onPointerEnter:l,type:u="button",ref:d,...p}){let m=typeof r=="string"?r:void 0,h=r!=null&&r!==!1&&r!=="",v=!h&&!!(i||o),f=Ul.includes(e)?e:"primary",g=Kl.includes(t)?t:"md",y=(0,da.useRef)(null),T=(0,da.useRef)(0),[w,E]=(0,da.useState)(!1);(0,da.useEffect)(()=>E(!0),[]);let L=m??"label",_=a&&i?"spinner":Or(i),N=Or(o),M=`${L}|${_}|${N}`,S=(0,da.useRef)(M);return(0,da.useLayoutEffect)(()=>{let I=y.current;if(!I)return;let k=I.getBoundingClientRect().width,b=T.current,A=S.current!==M;T.current=k,S.current=M,!(!A||!b||Math.abs(b-k)<.5)&&(window.matchMedia("(prefers-reduced-motion: reduce)").matches||I.animate([{width:`${b}px`,whiteSpace:"nowrap"},{width:`${k}px`,whiteSpace:"nowrap"}],{duration:480,easing:"cubic-bezier(0.25, 1, 0.5, 1)"}))}),(0,Xt.jsxs)(Xt.Fragment,{children:[(0,Xt.jsx)("style",{href:"ui-button-clean",precedence:"default",children:Xl}),(0,Xt.jsxs)("button",{type:u,className:["ui-buttonc",n].filter(Boolean).join(" "),"data-variant":f,"data-size":g,"data-loading":a||void 0,"data-icon-only":v||void 0,"data-icon-left":!v&&!!i||void 0,"data-icon-right":!v&&!!o||void 0,"data-ready":w||void 0,ref:I=>{y.current=I,typeof d=="function"?d(I):d&&(d.current=I)},disabled:s,"aria-busy":a||void 0,"aria-disabled":a||void 0,onClick:I=>{if(a){I.preventDefault();return}c?.(I)},onPointerEnter:I=>{let k=I.currentTarget.querySelector(".ui-buttonc__label");k&&m&&!p.title&&(k.title=k.scrollWidth>k.clientWidth+1?m:""),l?.(I)},...p,children:[i&&(0,Xt.jsx)("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:Hr,children:a?(0,Xt.jsx)(Yl,{}):i},`icon-${_}`),h&&(0,Xt.jsx)("span",{className:"ui-buttonc__label","data-text":m,dir:"auto",children:r},`label-${L}`),o&&(0,Xt.jsx)("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:Hr,children:o},`icon-right-${N}`)]})]})}var Ul=["primary","secondary","ghost","destructive"],Kl=["sm","md","lg"],Hr=e=>{e.target instanceof HTMLImageElement&&(e.target.style.visibility="hidden")},Yl=()=>(0,Xt.jsxs)("svg",{className:"ui-buttonc__spinner",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",children:[(0,Xt.jsx)("circle",{cx:"12",cy:"12",r:"8.5",opacity:.2}),(0,Xt.jsx)("path",{d:"M12 3.5a8.5 8.5 0 0 1 8.5 8.5"})]}),hn=new WeakMap,Gl=1;function Or(e){if(!(0,da.isValidElement)(e)||typeof e.type=="string")return 0;let t=e.type;return hn.has(t)||hn.set(t,Gl++),hn.get(t)}var Xl=`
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
`;var Ft=F(U(),1);function Zl({as:e="div",interactive:t,selected:a,className:i,children:o,...r}){let n=["div","section","article","li"].includes(e)?e:"div";return(0,Ft.jsxs)(Ft.Fragment,{children:[(0,Ft.jsx)("style",{href:"ui-card-clean",precedence:"default",children:td}),(0,Ft.jsx)(n,{className:["ui-crdc",i].filter(Boolean).join(" "),"data-interactive":t?"":void 0,"data-selected":a?"":void 0,...r,children:o})]})}function Ql({title:e,description:t,icon:a,action:i,titleAs:o="h3",className:r,children:n,...s}){let c=["h2","h3","h4","p"].includes(o)?o:"h3",l=u=>u!=null&&u!==!1&&u!=="";return(0,Ft.jsxs)("div",{className:["ui-crdc__head",r].filter(Boolean).join(" "),...s,children:[l(a)&&(0,Ft.jsx)("span",{className:"ui-crdc__icon",children:a}),(0,Ft.jsxs)("div",{className:"ui-crdc__titles",children:[l(e)&&(0,Ft.jsx)(c,{className:"ui-crdc__title",children:e}),l(t)&&(0,Ft.jsx)("p",{className:"ui-crdc__desc",children:t}),n]}),l(i)&&(0,Ft.jsx)("div",{className:"ui-crdc__action",children:i})]})}function Jl({className:e,...t}){return(0,Ft.jsx)("div",{className:["ui-crdc__body",e].filter(Boolean).join(" "),...t})}function ed({className:e,...t}){return(0,Ft.jsx)("div",{className:["ui-crdc__foot",e].filter(Boolean).join(" "),...t})}var td=`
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
`;var Ni=F(ue(),1),Ht=F(U(),1);function qr({label:e,description:t,indeterminate:a=!1,error:i,variant:o="plain",className:r,id:n,disabled:s,ref:c,"aria-describedby":l,...u}){let d=(0,Ni.useId)(),p=n??`${d}-input`,m=`${d}-desc`,h=`${d}-error`,v=(0,Ni.useRef)(null),f=i!=null&&typeof i!="boolean"&&i!=="";return(0,Ni.useEffect)(()=>{v.current&&(v.current.indeterminate=a)},[a]),(0,Ht.jsxs)("div",{className:["ui-chkc",r].filter(Boolean).join(" "),"data-variant":o==="card"?"card":"plain","data-invalid":i?!0:void 0,"data-disabled":s||void 0,children:[(0,Ht.jsx)("style",{href:"ui-checkbox-clean",precedence:"default",children:ad}),(0,Ht.jsxs)("label",{className:"ui-chkc__row",htmlFor:p,children:[(0,Ht.jsxs)("span",{className:"ui-chkc__control",children:[(0,Ht.jsx)("input",{...u,ref:g=>{v.current=g,g&&(g.indeterminate=a),typeof c=="function"?c(g):c&&(c.current=g)},id:p,type:"checkbox",className:"ui-chkc__input",disabled:s,"aria-invalid":i?!0:void 0,"aria-describedby":[l,t?m:null,f?h:null].filter(Boolean).join(" ")||void 0,"data-indeterminate":a||void 0}),(0,Ht.jsx)("span",{className:"ui-chkc__box","aria-hidden":"true",children:(0,Ht.jsxs)("svg",{className:"ui-chkc__mark",viewBox:"0 0 16 16",width:"16",height:"16",children:[(0,Ht.jsx)("path",{className:"ui-chkc__tick",d:"M4 8.5 6.75 11.25 12 5",pathLength:1}),(0,Ht.jsx)("path",{className:"ui-chkc__dash",d:"M4.5 8h7",pathLength:1})]})})]}),(e!=null||t!=null)&&(0,Ht.jsxs)("span",{className:"ui-chkc__text",children:[e!=null&&(0,Ht.jsx)("span",{className:"ui-chkc__label",children:e}),t!=null&&(0,Ht.jsx)("span",{className:"ui-chkc__desc",id:m,children:t})]})]}),f&&(0,Ht.jsx)("p",{className:"ui-chkc__error",id:h,"aria-live":"polite",children:i})]})}var ad=`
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
`;var pa=F(ue(),1),ft=F(U(),1);function id({code:e,language:t,filename:a,showLineNumbers:i=!1,highlightLines:o,wrap:r=!1,maxHeight:n,copyable:s=!0,onCopy:c,className:l,style:u}){let d=typeof e=="string"?e:e==null?"":String(e),p=d.replace(/\r\n?/g,`
`).replace(/\n$/,""),m=rd(t),h=(0,pa.useMemo)(()=>dd(ld(p,m)),[p,m]),v=(0,pa.useMemo)(()=>new Set(Array.isArray(o)?o:[]),[o]),f=a||sd(t),g=(0,pa.useRef)(null),[y,T]=(0,pa.useState)(!1),[w,E]=(0,pa.useState)(!1);(0,pa.useLayoutEffect)(()=>{let M=g.current;if(!M)return;let S=()=>T(M.scrollWidth>M.clientWidth+1||M.scrollHeight>M.clientHeight+1);S();let I=new ResizeObserver(S);return I.observe(M),M.firstElementChild&&I.observe(M.firstElementChild),()=>I.disconnect()},[p,r,n,i]),(0,pa.useEffect)(()=>{if(!w)return;let M=window.setTimeout(()=>E(!1),1400);return()=>window.clearTimeout(M)},[w]);let L=()=>pd(d).then(M=>{M&&(E(!0),c?.(d))}),_=!!f||s,N=String(h.length).length;return(0,ft.jsxs)("figure",{className:["ui-codec",l].filter(Boolean).join(" "),"data-wrap":r||void 0,"data-numbers":i||void 0,style:{...u,"--ui-codec-digits":N},children:[(0,ft.jsx)("style",{href:"ui-code-block-clean",precedence:"default",children:md}),_&&(0,ft.jsxs)("figcaption",{className:"ui-codec__head",children:[(0,ft.jsx)("span",{className:"ui-codec__label",dir:"auto",title:f||void 0,children:f}),s&&(0,ft.jsxs)("button",{type:"button",className:"ui-codec__copy","data-copied":w||void 0,"aria-label":w?x("aui.copied"):x("aui.copyCode"),title:w?x("aui.copied"):x("aui.copyCode"),onClick:L,children:[(0,ft.jsxs)("svg",{className:"ui-codec__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[(0,ft.jsx)("rect",{x:"5.5",y:"5.5",width:"8.5",height:"8.5",rx:"2"}),(0,ft.jsx)("path",{d:"M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25"})]}),(0,ft.jsx)("svg",{className:"ui-codec__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:(0,ft.jsx)("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9"})})]})]}),s&&(0,ft.jsx)("span",{className:"ui-codec__sr",role:"status",children:w?x("aui.copied"):""}),(0,ft.jsx)("div",{ref:g,className:"ui-codec__scroll",style:n!=null?{maxHeight:n}:void 0,tabIndex:y?0:void 0,role:y?"region":void 0,"aria-label":y?x("aui.codeRegion",{label:f||x("aui.code")}):void 0,children:(0,ft.jsx)("pre",{className:"ui-codec__pre",dir:"ltr",children:(0,ft.jsx)("code",{className:"ui-codec__code",children:h.map((M,S)=>(0,ft.jsxs)("span",{className:"ui-codec__line","data-marked":v.has(S+1)||void 0,children:[i&&(0,ft.jsx)("span",{className:"ui-codec__ln","aria-hidden":"true",children:S+1}),(0,ft.jsx)("span",{className:"ui-codec__text",children:M.map(([I,k],b)=>I?(0,ft.jsx)("span",{className:`ui-codec__t-${I}`,children:k},b):k)})]},S))})})})]})}var od={ts:"js",tsx:"js",typescript:"js",js:"js",jsx:"js",javascript:"js",mjs:"js",cjs:"js",json:"json",jsonc:"json",bash:"bash",sh:"bash",shell:"bash",zsh:"bash",console:"bash",python:"python",py:"python"},nd={ts:"TypeScript",typescript:"TypeScript",tsx:"TSX",js:"JavaScript",javascript:"JavaScript",jsx:"JSX",mjs:"JavaScript",cjs:"JavaScript",json:"JSON",jsonc:"JSON",bash:"Bash",sh:"Shell",shell:"Shell",zsh:"Zsh",console:"Terminal",python:"Python",py:"Python"},rd=e=>e?od[e.toLowerCase()]??null:null,sd=e=>e?nd[e.toLowerCase()]??e:"",gn="(?![\\s\\S])",$r=`\\/\\*[\\s\\S]*?(?:\\*\\/|${gn})`,cd={js:[["com",`\\/\\/[^\\n]*|${$r}`],["str","\"(?:[^\"\\\\\\n]|\\\\.)*\"?|'(?:[^'\\\\\\n]|\\\\.)*'?|`(?:[^`\\\\]|\\\\[\\s\\S])*`?"],["num","\\b0[xXbBoO][\\da-fA-F_]+n?\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?n?\\b"],["lit","\\b(?:true|false|null|undefined|NaN|Infinity)\\b"],["kw","\\b(?:abstract|as|async|await|break|case|catch|class|const|continue|debugger|declare|default|delete|do|else|enum|export|extends|finally|for|from|function|if|implements|import|in|instanceof|interface|keyof|let|new|of|private|protected|public|readonly|return|satisfies|static|super|switch|this|throw|try|type|typeof|var|void|while|with|yield)\\b"],["fn","(?<![\\w$])[A-Za-z_$][\\w$]*(?=\\s*\\()"]],json:[["com",`\\/\\/[^\\n]*|${$r}`],["key",'"(?:[^"\\\\\\n]|\\\\.)*"(?=\\s*:)'],["str",'"(?:[^"\\\\\\n]|\\\\.)*"?'],["num","-?\\b\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b"],["lit","\\b(?:true|false|null)\\b"]],bash:[["com","(?<![^\\s;|&(])#[^\\n]*"],["str",`"(?:[^"\\\\]|\\\\[\\s\\S])*"?|'[^']*'?`],["var","\\$\\{[^}\\n]*\\}?|\\$[A-Za-z_]\\w*|\\$[0-9@#?*$!-]"],["kw","\\b(?:if|then|else|elif|fi|for|in|do|done|while|until|case|esac|function|return|export|local|readonly|unset|exit)\\b"],["fn","(?<=^[ \\t]*|[|;&(][ \\t]*)[A-Za-z_.\\/~][\\w.\\/~+-]*(?![\\w=])"]],python:[["com","#[^\\n]*"],["str",`(?:\\b[rRbBuUfF]{1,2})?(?:"""[\\s\\S]*?(?:"""|${gn})|'''[\\s\\S]*?(?:'''|${gn})|"(?:[^"\\\\\\n]|\\\\.)*"?|'(?:[^'\\\\\\n]|\\\\.)*'?)`],["fn","@[A-Za-z_][\\w.]*"],["num","\\b0[xXoObB][\\da-fA-F_]+\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?j?\\b"],["lit","\\b(?:True|False|None|self|cls)\\b"],["kw","\\b(?:and|as|assert|async|await|break|case|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|match|nonlocal|not|or|pass|raise|return|try|while|with|yield)\\b"],["fn","\\b[A-Za-z_]\\w*(?=\\s*\\()"]]},Wr=new Map;function ud(e){let t=Wr.get(e);if(!t){let a=cd[e];t={re:new RegExp(a.map(([,i])=>`(${i})`).join("|"),"gm"),kinds:a.map(([i])=>i)},Wr.set(e,t)}return t}function ld(e,t){if(!t||!e)return[[null,e]];let{re:a,kinds:i}=ud(t);a.lastIndex=0;let o=[],r=0,n;for(;n=a.exec(e);){if(!n[0]){a.lastIndex++;continue}n.index>r&&o.push([null,e.slice(r,n.index)]);let s=n.findIndex((c,l)=>l>0&&c!==void 0);o.push([i[s-1]??null,n[0]]),r=n.index+n[0].length}return r<e.length&&o.push([null,e.slice(r)]),o}function dd(e){let t=[[]];for(let[a,i]of e)i.split(`
`).forEach((o,r)=>{r&&t.push([]),o&&t[t.length-1].push([a,o])});return t}async function pd(e){try{return await navigator.clipboard.writeText(e),!0}catch{let t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.cssText="position:fixed;opacity:0;pointer-events:none",document.body.appendChild(t),t.select();let a=!1;try{a=document.execCommand("copy")}catch{a=!1}return t.remove(),a}}var md=`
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
`;var je=F(ue(),1),Ye=F(U(),1);function Ki({open:e,defaultOpen:t,onOpenChange:a,trigger:i,title:o,description:r,size:n="md",width:s,initialFocus:c,contained:l,children:u,footer:d,closeOnBackdrop:p=!0,closeButton:m=!0,closeLabel:h=x("aui.close"),...v}){let[f,g,y]=Ur(e,t,a);return(0,Ye.jsxs)(Ye.Fragment,{children:[Kr(i,f,g,y),(0,Ye.jsx)(jr,{...v,open:f,onDismiss:()=>g(!1),title:o,description:r,size:n,width:s,initialFocus:c,contained:l,closeOnBackdrop:p,opener:y,close:m?{label:h,onClick:()=>g(!1)}:void 0,footer:d,children:u})]})}function fd({open:e,defaultOpen:t,onOpenChange:a,trigger:i,title:o,description:r,size:n="sm",width:s,initialFocus:c,contained:l,children:u,confirmLabel:d=x("aui.confirm"),cancelLabel:p=x("aui.cancel"),onConfirm:m,onCancel:h,danger:v,...f}){let[g,y,T]=Ur(e,t,a),[w,E]=(0,je.useState)(!1),L=(0,je.useRef)(null),_=()=>{w||(h?.(),y(!1))},N=async()=>{if(w)return;let M=m?.();if(!M||typeof M.then!="function")return y(!1);E(!0);try{await M,y(!1)}catch{}finally{E(!1)}};return(0,Ye.jsxs)(Ye.Fragment,{children:[Kr(i,g,y,T),(0,Ye.jsx)(jr,{...f,alert:!0,open:g,onDismiss:_,title:o,description:r,size:n,width:s,initialFocus:c??L,contained:l,closeOnBackdrop:!1,busy:w,opener:T,footer:(0,Ye.jsxs)(Ye.Fragment,{children:[(0,Ye.jsx)("button",{ref:L,type:"button",className:"ui-dlgc__btn",disabled:w,onClick:_,children:p}),(0,Ye.jsxs)("button",{type:"button",className:"ui-dlgc__btn","data-tone":v?"danger":"primary","data-busy":w||void 0,"aria-disabled":w||void 0,onClick:N,children:[(0,Ye.jsx)("span",{className:"ui-dlgc__btn-label",children:d}),w&&(0,Ye.jsx)("span",{className:"ui-dlgc__spin","aria-hidden":"true"})]})]}),children:u})]})}var vn=200;function jr({open:e,onDismiss:t,title:a,description:i,size:o="md",width:r,initialFocus:n,contained:s,closeOnBackdrop:c,opener:l,alert:u,busy:d,close:p,footer:m,children:h,className:v,style:f,...g}){let y=(0,je.useId)(),T=`${y}-title`,w=`${y}-desc`,E=(0,je.useRef)(null),L=(0,je.useRef)(null),_=(0,je.useRef)(t);_.current=t;let N=(0,je.useRef)(d);N.current=d;let M=(0,je.useRef)(e),[S,I]=(0,je.useState)(e),[k,b]=(0,je.useState)(!1),[A,O]=(0,je.useState)(e);e!==A&&(O(e),e?(I(!0),b(!1)):S&&b(!0)),(0,je.useEffect)(()=>{if(!k)return;let B=window.setTimeout(()=>{I(!1),b(!1)},Vr()?0:vn);return()=>window.clearTimeout(B)},[k]),(0,je.useLayoutEffect)(()=>{let B=E.current;if(!S||!B)return;let q=l.current??document.activeElement;l.current=null;let V=!s;B.open||(V?B.showModal():B.show()),V&&bd(),(V||!M.current)&&(n?.current??B.querySelector("[data-autofocus]")??bn(B.querySelector(".ui-dlgc__body"))??bn(B.querySelector(".ui-dlgc__foot"))??bn(B)??L.current)?.focus({preventScroll:!0}),M.current=!1;let j=G=>{G.preventDefault(),N.current||_.current()},H=()=>{if(!B.open){if(!N.current)return _.current();V?B.showModal():B.show()}},$=G=>{G.key==="Escape"&&(G.stopPropagation(),!V&&!G.defaultPrevented&&j(G)),G.key==="Tab"&&!V&&gd(G,B)};return B.addEventListener("cancel",j),B.addEventListener("close",H),B.addEventListener("keydown",$),()=>{B.removeEventListener("cancel",j),B.removeEventListener("close",H),B.removeEventListener("keydown",$);let G=B.contains(document.activeElement);B.open&&B.close(),V&&vd();let R=document.activeElement;q?.isConnected&&(G||!R||R===document.body)&&q.focus({preventScroll:!0})}},[S]);let C=(0,je.useRef)(!1),P=B=>{let q=C.current&&B.target===B.currentTarget;if(C.current=!1,!(!q||k)){if(c&&!d)return _.current();Vr()||L.current?.animate([{transform:"scale(1)"},{transform:"scale(1.012)"},{transform:"scale(1)"}],{duration:240,easing:"ease-out"})}};if(!S)return null;let D=r!=null?{"--ui-dlgc-w":typeof r=="number"?`${r}px`:r}:void 0;return(0,Ye.jsxs)("dialog",{...g,ref:E,className:["ui-dlgc",v].filter(Boolean).join(" "),style:f,role:u?"alertdialog":g.role,"aria-modal":s?!0:void 0,"aria-labelledby":T,"aria-describedby":vo(i)?w:g["aria-describedby"],"aria-busy":d||void 0,"data-contained":s||void 0,"data-leaving":k||void 0,onPointerDown:B=>C.current=B.target===B.currentTarget,onClick:P,children:[(0,Ye.jsx)("style",{href:"ui-dialog-clean",precedence:"default",children:xd}),(0,Ye.jsxs)("div",{ref:L,className:"ui-dlgc__panel","data-size":o,"data-alert":u||void 0,tabIndex:-1,style:D,children:[(0,Ye.jsxs)("div",{className:"ui-dlgc__head",children:[(0,Ye.jsxs)("div",{className:"ui-dlgc__heading",children:[(0,Ye.jsx)("h2",{className:"ui-dlgc__title",id:T,children:a}),vo(i)&&(0,Ye.jsx)("p",{className:"ui-dlgc__desc",id:w,children:i})]}),p&&(0,Ye.jsx)("button",{type:"button",className:"ui-dlgc__close","aria-label":p.label,title:p.label,onClick:p.onClick,children:(0,Ye.jsx)("svg",{viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",focusable:"false",children:(0,Ye.jsx)("path",{d:"M18 6L6.00081 17.9992M17.9992 18L6 6.00085",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round"})})})]}),vo(h)&&(0,Ye.jsx)("div",{className:"ui-dlgc__body",children:h}),vo(m)&&(0,Ye.jsx)("div",{className:"ui-dlgc__foot",children:m})]})]})}function Ur(e,t,a){let[i,o]=(0,je.useState)(t??!1),r=(0,je.useRef)(null),n=e!==void 0,s=n?e:i;return[s,l=>{l!==s&&(n||o(l),a?.(l))},r]}function Kr(e,t,a,i){return e&&!(0,je.isValidElement)(e)&&(e=je.Children.toArray(e)[0]),(0,je.isValidElement)(e)?(0,je.cloneElement)(e,{"aria-haspopup":"dialog","aria-expanded":t,onClick:o=>{e.props.onClick?.(o),!o.defaultPrevented&&(i.current=o.currentTarget,a(!0))}}):null}var vo=e=>e!=null&&typeof e!="boolean"&&e!=="",Vr=()=>typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,hd="input, textarea, select, button, [href], [tabindex], [contenteditable='true']",Yr=e=>e?[...e.querySelectorAll(hd)].filter(t=>t.tabIndex>=0&&!t.disabled&&t.getClientRects().length>0):[],bn=e=>Yr(e)[0]??null;function gd(e,t){let a=Yr(t);if(!a.length)return e.preventDefault();let i=a[0],o=a[a.length-1],r=document.activeElement,n=!r||!a.includes(r);e.shiftKey&&(r===i||n)?(e.preventDefault(),o.focus()):!e.shiftKey&&(r===o||n)&&(e.preventDefault(),i.focus())}var xn=0,Ui=null;function bd(){if(xn++>0)return;let e=document.documentElement,t=window.innerWidth-e.clientWidth;Ui={overflow:e.style.overflow,gutter:e.style.scrollbarGutter},e.style.overflow="hidden",t>0&&(e.style.scrollbarGutter="stable")}function vd(){if(--xn>0||!Ui)return;xn=0;let e=document.documentElement;e.style.overflow=Ui.overflow,e.style.scrollbarGutter=Ui.gutter,Ui=null}var xd=`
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
.ui-dlgc[data-leaving] { pointer-events: none; animation: ui-dlgc-scrim-out ${vn}ms ease both; }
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
  .ui-dlgc[data-leaving] .ui-dlgc__panel { animation: ui-dlgc-sheet-out ${vn}ms cubic-bezier(0.4, 0, 1, 1) both; }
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
`;var Ie=F(ue(),1),Se=F(U(),1);function yd({trigger:e,items:t,align:a="start",side:i="bottom",title:o,header:r,open:n,defaultOpen:s=!1,onOpenChange:c,menuClassName:l,width:u,empty:d=x("aui.nothingHere"),className:p,"aria-label":m}){let h=(0,Ie.useId)(),v=`${h}-trigger`,f=`${h}-menu`,g=`${h}-title`,[y,T]=(0,Ie.useState)(s),w=n??y,E=(0,Ie.useRef)(null),L=(0,Ie.useRef)(null),_=(0,Ie.useRef)("first"),N=(0,Ie.useRef)(!w);w||(N.current=!0);let M=(0,Ie.useRef)(v),S=Array.isArray(t)?t.filter(Boolean):[],I=D=>{D!==w&&(n===void 0&&T(D),c?.(D))},k=()=>wd(E.current,L.current),b=D=>{D==="now"&&k()?.focus({preventScroll:!0}),I(!1),D===!0&&kd(k())},A=D=>{_.current=D?.detail?"menu":"first",I(!w)};(0,Ie.useEffect)(()=>{let D=k();D&&(D.id||(D.id=v),D.hasAttribute("aria-haspopup")||D.setAttribute("aria-haspopup","menu"),M.current=D.id)},[]),(0,Ie.useLayoutEffect)(()=>{let D=L.current;if(!w||!D)return;Xr(D);let B=()=>E.current&&Qr(D,E.current.getBoundingClientRect(),i,a,10);B(),window.addEventListener("resize",B),window.addEventListener("scroll",B,!0);let q=typeof ResizeObserver>"u"?null:new ResizeObserver(B);return q?.observe(D),()=>{window.removeEventListener("resize",B),window.removeEventListener("scroll",B,!0),q?.disconnect(),Zr(D)}},[w,i,a]),(0,Ie.useEffect)(()=>{if(!w)return;let D=L.current?.querySelector(":scope > .ui-dmc__list"),B=_.current;if(!D||!N.current)return;if(B==="menu")return D.focus({preventScroll:!0});let q=Yi(D),V=q.find(j=>j.getAttribute("aria-checked")==="true");Mi((B==="last"?q[q.length-1]:V??q[0])??D)},[w]),(0,Ie.useEffect)(()=>{if(!w)return;let D=B=>{E.current?.contains(B.target)||b(!1)};return document.addEventListener("pointerdown",D,!0),()=>document.removeEventListener("pointerdown",D,!0)});let O=D=>{w||D.key!=="ArrowDown"&&D.key!=="ArrowUp"||L.current?.contains(D.target)||(D.preventDefault(),_.current=D.key==="ArrowUp"?"last":"first",I(!0))},C=D=>{let B=D.relatedTarget;w&&B&&!E.current?.contains(B)&&b(!1)},P={id:v,"aria-haspopup":"menu","aria-expanded":w,"aria-controls":w?f:void 0,onClick:A};return(0,Se.jsxs)("span",{ref:E,className:["ui-dmc",p].filter(Boolean).join(" "),onKeyDown:O,onBlur:C,children:[(0,Se.jsx)("style",{href:"ui-dropdown-menu-clean",precedence:"default",children:Td}),e({open:w,toggle:A,triggerProps:P}),w&&(0,Se.jsxs)("div",{ref:L,className:["ui-dmc__panel",l].filter(Boolean).join(" "),popover:"manual","data-side":i,"data-align":a,style:u!=null?{width:u,maxWidth:"calc(100vw - 16px)"}:void 0,children:[r,o&&(0,Se.jsx)("span",{className:"ui-dmc__title",id:g,children:o}),(0,Se.jsx)(Gr,{id:f,items:S,empty:d,labelledBy:o?g:m?void 0:M.current,label:o?void 0:m,onPick:()=>b(!0),onClose:b})]})]})}function Gr({id:e,items:t,empty:a,labelledBy:i,label:o,onPick:r,onClose:n,onBack:s}){let c=(0,Ie.useId)(),l=(0,Ie.useRef)(null),[u,d]=(0,Ie.useState)(null),[p,m]=(0,Ie.useState)(null),h=(0,Ie.useRef)(0),v=(0,Ie.useRef)(null),f=(0,Ie.useRef)({text:"",at:0});(0,Ie.useEffect)(()=>()=>window.clearTimeout(h.current),[]);let g=()=>{window.clearTimeout(h.current),v.current=null},y=(k,b,A)=>{window.clearTimeout(h.current),v.current=A,h.current=window.setTimeout(()=>{v.current=null,k()},b)},T=k=>l.current?.querySelector(`:scope > [data-index="${k}"]`)??null,w=(k,b)=>{g(),m(A=>A?.index===k?b?{index:k,focus:b}:A:{index:k,focus:b}),b&&p?.index===k&&Mi(Yi(document.getElementById(`${c}-sub`)?.querySelector(".ui-dmc__list")??null)[0])},E=()=>{let k=p?.index;m(null),k!=null&&Mi(T(k))},L=(k,b)=>{let A=t[k];if(!(!A||A.disabled)){if(A.submenu){!b&&p?.index===k&&!p.focus?m(null):w(k,b);return}A.onSelect?.(),A.keepOpen||r()}},_=k=>{let b=Date.now();f.current.text=b-f.current.at>700?k:f.current.text+k,f.current.at=b;let A=f.current.text.toLowerCase(),O=Yi(l.current),C=O.indexOf(document.activeElement),P=A.length===1?C+1:Math.max(C,0);for(let D=0;D<O.length;D++){let B=O[(P+D)%O.length];if((t[Number(B.dataset.index)]?.label??"").toLowerCase().startsWith(A))return Mi(B)}},N=k=>{let b=Yi(l.current),A=b.indexOf(document.activeElement),O=A>=0?Number(b[A].dataset.index):-1,C=O>=0?t[O]:void 0,P=()=>{k.preventDefault(),k.stopPropagation()},D=B=>{P(),p&&m(null),b.length&&Mi(b[(B+b.length)%b.length])};switch(k.key){case"ArrowDown":return D(A+1);case"ArrowUp":return D(A<0?-1:A-1);case"Home":case"PageUp":return D(0);case"End":case"PageDown":return D(-1);case"ArrowRight":C?.submenu&&(P(),w(O,!0));return;case"ArrowLeft":s&&(P(),s());return;case"Escape":return P(),s?s():n("now");case"Enter":case" ":return P(),k.key===" "&&Date.now()-f.current.at<700?_(" "):L(O,!0);case"Tab":return n("now");default:k.key.length===1&&!k.metaKey&&!k.ctrlKey&&!k.altKey&&(P(),_(k.key))}},M=k=>{let b=k.target;if(b===l.current||b.parentElement!==l.current)return d(null);d({top:b.offsetTop,height:b.offsetHeight,danger:b.hasAttribute("data-danger")})},S=k=>{let b=k.relatedTarget;(!b||b.parentElement!==l.current)&&d(null)},I=p?t[p.index]?.submenu:void 0;return(0,Se.jsxs)(Se.Fragment,{children:[(0,Se.jsxs)("div",{ref:l,id:e,className:"ui-dmc__list",role:"menu","aria-orientation":"vertical","aria-labelledby":i,"aria-label":o,tabIndex:-1,onKeyDown:N,onFocus:M,onBlur:S,onPointerLeave:()=>{g(),l.current?.contains(document.activeElement)&&document.activeElement!==l.current&&l.current?.focus({preventScroll:!0})},children:[u&&(0,Se.jsx)("span",{className:"ui-dmc__glow","aria-hidden":"true","data-danger":u.danger||void 0,style:{transform:`translateY(${u.top}px)`,height:u.height}}),t.length===0&&(0,Se.jsx)("span",{className:"ui-dmc__empty",children:a}),t.map((k,b)=>{let A=k.checked!==void 0&&!k.submenu,O=A?k.type==="checkbox"?"menuitemcheckbox":"menuitemradio":"menuitem",C=p?.index===b;return(0,Se.jsxs)(Ie.Fragment,{children:[k.divider&&b>0&&(0,Se.jsx)("span",{className:"ui-dmc__sep",role:"separator"}),(0,Se.jsxs)("div",{className:"ui-dmc__item",role:O,tabIndex:-1,"data-index":b,"aria-checked":A?!!k.checked:void 0,"aria-disabled":k.disabled||void 0,"aria-haspopup":k.submenu?"menu":void 0,"aria-expanded":k.submenu?C:void 0,"aria-controls":k.submenu&&C?`${c}-sub-list`:void 0,"data-danger":k.danger||void 0,"data-rich":k.description?"":void 0,"data-open":C||void 0,onPointerDown:P=>P.preventDefault(),onPointerMove:P=>{let D=P.currentTarget;if(k.disabled){document.activeElement!==l.current&&l.current?.focus({preventScroll:!0});return}document.activeElement!==D&&D.focus({preventScroll:!0}),k.submenu?C?g():v.current!==b&&y(()=>w(b,!1),90,b):p?v.current!==-1&&y(()=>m(null),220,-1):g()},onClick:P=>L(b,P.detail===0),children:[(k.logo||k.icon)&&(0,Se.jsx)("span",{className:"ui-dmc__icon","data-logo":k.logo?"":void 0,"aria-hidden":"true",children:k.logo??(0,Se.jsx)(Md,{icon:k.icon})}),(0,Se.jsxs)("span",{className:"ui-dmc__label",children:[(0,Se.jsx)("span",{className:"ui-dmc__text",title:k.label,children:k.label}),k.description&&(0,Se.jsx)("span",{className:"ui-dmc__desc",title:k.description,children:k.description})]}),k.shortcut&&(0,Se.jsx)("kbd",{className:"ui-dmc__kbd",children:k.shortcut}),k.submenu&&(0,Se.jsx)("span",{className:"ui-dmc__more","aria-hidden":"true",children:(0,Se.jsx)(Cd,{})}),A&&(0,Se.jsx)("span",{className:"ui-dmc__check","aria-hidden":"true",children:k.checked&&(0,Se.jsx)(Ed,{})})]})]},`${b}-${k.label}`)})]}),p&&I&&(0,Se.jsx)(_d,{id:`${c}-sub`,listId:`${c}-sub-list`,row:()=>T(p.index),items:I,focus:p.focus,label:t[p.index]?.label,onEnter:()=>g(),onBack:E,onPick:r,onClose:n})]})}function _d({id:e,listId:t,row:a,items:i,focus:o,label:r,onEnter:n,onBack:s,onPick:c,onClose:l}){let u=(0,Ie.useRef)(null);return(0,Ie.useLayoutEffect)(()=>{let d=u.current;if(!d)return;Xr(d);let p=()=>{let m=a()?.getBoundingClientRect();m&&Qr(d,new DOMRect(m.left-4,m.top-4,m.width+8,m.height+8),"right","start",4)};return p(),window.addEventListener("resize",p),window.addEventListener("scroll",p,!0),()=>{window.removeEventListener("resize",p),window.removeEventListener("scroll",p,!0),Zr(d)}},[]),(0,Ie.useEffect)(()=>{o&&Mi(Yi(u.current?.querySelector(".ui-dmc__list")??null)[0])},[o]),(0,Se.jsx)("div",{ref:u,id:e,className:"ui-dmc__panel","data-sub":"",popover:"manual",onPointerEnter:n,children:(0,Se.jsx)(Gr,{id:t,items:i,label:r,onPick:c,onClose:l,onBack:s})})}var Yi=e=>e?[...e.querySelectorAll(':scope > [role^="menuitem"]:not([aria-disabled="true"])')]:[];function Mi(e){e&&(e.focus({preventScroll:!0}),e.scrollIntoView?.({block:"nearest"}))}function wd(e,t){if(!e)return null;let a=e.querySelectorAll("button, [href], input, [tabindex]");for(let i of a)if(!t?.contains(i))return i;return null}var kd=e=>window.setTimeout(()=>{let t=document.activeElement;e?.isConnected&&(!t||t===document.body)&&e.focus({preventScroll:!0})});function Xr(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function Zr(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function Qr(e,t,a,i,o){e.style.setProperty("--ui-dmc-trigger-w",`${Math.round(t.width)}px`);let n=document.documentElement.clientWidth||window.innerWidth,s=window.innerHeight;e.style.maxHeight="";let c=e.offsetWidth,l=e.offsetHeight,u={bottom:s-t.bottom-o-8,top:t.top-o-8,right:n-t.right-o-8,left:t.left-o-8},d={top:"bottom",bottom:"top",left:"right",right:"left"},p=a,m=i,h,v,f=p==="top"||p==="bottom";if(u[p]<(f?l:c)&&u[d[p]]>u[p]&&(p=d[p]),!f&&u[p]<c)p="bottom",h=t.bottom-2,v=Math.min(Math.max(8,t.left+16),n-8-c),e.style.maxHeight=`${Math.max(120,s-h-8)}px`;else if(p==="top"||p==="bottom"){let g=Math.min(l,Math.max(120,u[p]));h=p==="bottom"?t.bottom+o:t.top-o-g,v=m==="start"?t.left:t.right-c,m==="start"&&v+c>n-8&&t.right-c>=8?(m="end",v=t.right-c):m==="end"&&v<8&&t.left+c<=n-8&&(m="start",v=t.left),v=Math.min(Math.max(8,v),n-8-c),l>g&&(e.style.maxHeight=`${g}px`)}else v=p==="right"?t.right+o:t.left-o-c,h=m==="start"?t.top:t.bottom-l,h+l>s-8&&(h=Math.max(8,s-8-l)),h<8&&(h=8),l>s-16&&(e.style.maxHeight=`${s-16}px`);e.style.top=`${Math.round(h)}px`,e.style.left=`${Math.round(v)}px`,e.dataset.side=p,e.dataset.align=m}var Nd=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function Md({icon:e}){return Nd(e)?(0,Se.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],o)=>(0,Ie.createElement)(t,{...i,key:String(a??o)}))}):(0,Se.jsx)(Se.Fragment,{children:e})}function Cd(){return(0,Se.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Se.jsx)("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function Ed(){return(0,Se.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Se.jsx)("path",{className:"ui-dmc__tick",d:"M5 14 8.5 17.5 19 6.5",pathLength:1})})}var Td=`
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
`;var Jr=F(ue(),1),Ot=F(U(),1);function es({title:e,text:t,action:a,icon:i=Rd,bare:o,tall:r,className:n,...s}){return(0,Ot.jsxs)(Ot.Fragment,{children:[(0,Ot.jsx)("style",{href:"ui-empty-state-clean",precedence:"default",children:zd}),(0,Ot.jsxs)("div",{className:["ui-estc",n].filter(Boolean).join(" "),"data-bare":o||void 0,"data-tall":r||void 0,...s,children:[i!=null&&i!==!1&&(0,Ot.jsx)("span",{className:"ui-estc__icon","aria-hidden":"true",children:(0,Ot.jsx)(Ad,{icon:i})}),(0,Ot.jsx)("p",{className:"ui-estc__title",children:e}),t!=null&&t!==!1&&(0,Ot.jsx)("p",{className:"ui-estc__text",children:t}),a!=null&&a!==!1&&(0,Ot.jsx)("div",{className:"ui-estc__action",children:a})]})]})}var Sd=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function Ad({icon:e}){return Sd(e)?(0,Ot.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],o)=>(0,Jr.createElement)(t,{...i,key:String(a??o),..."strokeWidth"in i?{strokeWidth:Ld}:null}))}):(0,Ot.jsx)(Ot.Fragment,{children:e})}var Ld=1.9,yn={stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.5"},Rd=[["path",{d:"M8 17H16",...yn}],["path",{d:"M8 13H12",...yn}],["path",{d:"M13 2.5V3C13 5.82843 13 7.24264 13.8787 8.12132C14.7574 9 16.1716 9 19 9H19.5M20 10.6569V14C20 17.7712 20 19.6569 18.8284 20.8284C17.6569 22 15.7712 22 12 22C8.22876 22 6.34315 22 5.17157 20.8284C4 19.6569 4 17.7712 4 14V9.45584C4 6.21082 4 4.58831 4.88607 3.48933C5.06508 3.26731 5.26731 3.06508 5.48933 2.88607C6.58831 2 8.21082 2 11.4558 2C12.1614 2 12.5141 2 12.8372 2.11401C12.9044 2.13772 12.9702 2.165 13.0345 2.19575C13.3436 2.34355 13.593 2.593 14.0919 3.09188L18.8284 7.82843C19.4065 8.40649 19.6955 8.69552 19.8478 9.06306C20 9.4306 20 9.83935 20 10.6569Z",...yn}]],zd=`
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
`;var Ia=F(ue(),1),Ca=F(U(),1);function ts({label:e,hint:t,error:a,required:i=!1,optional:o=!1,counter:r,disabled:n=!1,htmlFor:s,className:c,children:l,...u}){let d=(0,Ia.useId)();if(typeof l!="function"&&!(0,Ia.isValidElement)(l)){let N=Ia.Children.toArray(l);N.length===1&&(0,Ia.isValidElement)(N[0])&&(l=N[0])}let p=typeof l=="function"?null:(0,Ia.isValidElement)(l)?l:null,m=p?.props??{},h=typeof m.id=="string"&&m.id||s||`${d}-control`,v=`${d}-label`,f=`${d}-message`,g=`${d}-count`,y=!!a,T=Gi(a)?a:Gi(t)?t:null,w=Gi(r),E=[typeof m["aria-describedby"]=="string"?m["aria-describedby"]:null,T?f:null,w?g:null].filter(Boolean).join(" ")||void 0,L={id:h,"aria-describedby":E,"aria-invalid":y||void 0,"aria-required":i||void 0,labelId:v,disabled:n||void 0},_=null;if(typeof l=="function")_=l(L);else if(p){let N=typeof p.type=="string"?p.type:null,M=N!==null&&Pd.includes(N),S=m["aria-label"]!=null||m["aria-labelledby"]!=null;_=(0,Ia.cloneElement)(p,{id:h,"aria-describedby":E,"aria-invalid":y||m["aria-invalid"]||void 0,"aria-required":i||m["aria-required"]||void 0,...M&&i?{required:!0}:null,...N!==null&&!M&&!S&&e!=null?{"aria-labelledby":v}:null,...n?{disabled:!0}:null})}return(0,Ca.jsxs)("div",{...u,className:["ui-fldc",c].filter(Boolean).join(" "),"data-invalid":y||void 0,"data-disabled":n||void 0,children:[(0,Ca.jsx)("style",{href:"ui-form-field-clean",precedence:"default",children:Id}),e!=null&&(0,Ca.jsxs)("div",{className:"ui-fldc__head",children:[(0,Ca.jsxs)("label",{className:"ui-fldc__label",id:v,htmlFor:h,children:[e,i&&(0,Ca.jsx)("span",{className:"ui-fldc__required","aria-hidden":"true",children:"*"})]}),o&&!i&&(0,Ca.jsx)("span",{className:"ui-fldc__optional",children:x("aui.optional")})]}),_,(T||w)&&(0,Ca.jsxs)("div",{className:"ui-fldc__foot",children:[(0,Ca.jsx)("p",{className:"ui-fldc__message",id:f,dir:"auto","aria-live":Gi(a)?"polite":void 0,children:T},Gi(a)?"error":"hint"),w&&(0,Ca.jsx)("span",{className:"ui-fldc__count",id:g,children:r})]})]})}var Pd=["input","select","textarea"],Gi=e=>e!=null&&typeof e!="boolean"&&e!=="",Id=`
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
`;var as=F(ue(),1),ma=F(U(),1);function ht({icon:e,label:t,variant:a="ghost",size:i="md",pressed:o,title:r,className:n,type:s="button",...c}){let l=Dd.includes(a)?a:"ghost",u=i==="sm"?"sm":"md";return(0,ma.jsxs)(ma.Fragment,{children:[(0,ma.jsx)("style",{href:"ui-icon-button-clean",precedence:"default",children:Od}),(0,ma.jsx)("button",{type:s,className:["ui-icbc",n].filter(Boolean).join(" "),"data-variant":l,"data-size":u,"aria-label":t,title:r??t,"aria-pressed":o,...c,children:(0,ma.jsx)("span",{className:"ui-icbc__icon","aria-hidden":"true",children:(0,ma.jsx)(Fd,{icon:e})})})]})}var Dd=["ghost","secondary","primary"],Bd=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function Fd({icon:e}){return Bd(e)?(0,ma.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],o)=>(0,as.createElement)(t,{...i,key:String(a??o),..."strokeWidth"in i?{strokeWidth:Hd}:null}))}):(0,ma.jsx)(ma.Fragment,{children:e})}var Hd=1.9,Od=`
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
`;var is=F(ue(),1),fa=F(U(),1);function qd({keys:e,size:t="sm",platform:a,className:i,children:o,...r}){let n=Yd(),s=a==="mac"||a==="other"?a:n,l=(e==null?[]:(typeof e=="string"?[e]:[...e]).filter(u=>typeof u=="string"&&u.trim()!=="")).map(u=>jd(u,s));return!l.length&&(o==null||o===!1||o==="")?null:(0,fa.jsxs)(fa.Fragment,{children:[(0,fa.jsx)("style",{href:"ui-kbd-clean",precedence:"default",children:Gd}),(0,fa.jsx)("kbd",{className:["ui-kbdc",i].filter(Boolean).join(" "),"data-size":t==="md"?"md":"sm","data-os":s,...r,children:l.length?(0,fa.jsxs)(fa.Fragment,{children:[(0,fa.jsx)("span",{className:"ui-kbdc__keys","aria-hidden":"true",children:l.map((u,d)=>(0,fa.jsx)("span",{className:"ui-kbdc__key","data-glyph":u.glyph?"":void 0,children:u.label},d))}),(0,fa.jsx)("span",{className:"ui-kbdc__sr",children:l.map(u=>u.spoken).join(" ")})]}):o})]})}var $d={mod:{mac:"\u2318",other:"Ctrl",spoken:["Command","Control"],glyph:!0},cmd:{mac:"\u2318",other:"\u2318",spoken:["Command","Command"],glyph:!0},ctrl:{mac:"\u2303",other:"Ctrl",spoken:["Control","Control"],glyph:!0},alt:{mac:"\u2325",other:"Alt",spoken:["Option","Alt"],glyph:!0},shift:{mac:"\u21E7",other:"Shift",spoken:["Shift","Shift"],glyph:!0},enter:{mac:"\u21B5",other:"Enter",spoken:["Return","Enter"],glyph:!0},esc:{mac:"Esc",other:"Esc",spoken:["Escape","Escape"]},tab:{mac:"Tab",other:"Tab",spoken:["Tab","Tab"]},space:{mac:"Space",other:"Space",spoken:["Space","Space"]},backspace:{mac:"\u232B",other:"Backspace",spoken:["Delete","Backspace"],glyph:!0},delete:{mac:"\u2326",other:"Del",spoken:["Forward delete","Delete"],glyph:!0},up:{mac:"\u2191",other:"\u2191",spoken:["Up arrow","Up arrow"],glyph:!0},down:{mac:"\u2193",other:"\u2193",spoken:["Down arrow","Down arrow"],glyph:!0},left:{mac:"\u2190",other:"\u2190",spoken:["Left arrow","Left arrow"],glyph:!0},right:{mac:"\u2192",other:"\u2192",spoken:["Right arrow","Right arrow"],glyph:!0},pageup:{mac:"PgUp",other:"PgUp",spoken:["Page up","Page up"]},pagedown:{mac:"PgDn",other:"PgDn",spoken:["Page down","Page down"]},home:{mac:"Home",other:"Home",spoken:["Home","Home"]},end:{mac:"End",other:"End",spoken:["End","End"]}},Wd={command:"cmd",meta:"cmd","\u2318":"cmd",control:"ctrl",option:"alt",opt:"alt",return:"enter",escape:"esc",del:"delete",arrowup:"up",arrowdown:"down",arrowleft:"left",arrowright:"right",pgup:"pageup",pgdn:"pagedown"},Vd={".":"Period",",":"Comma","/":"Slash","\\":"Backslash","?":"Question mark","[":"Left bracket","]":"Right bracket","-":"Minus","+":"Plus","=":"Equals",";":"Semicolon","'":"Quote","`":"Backtick"},jd=(e,t)=>{let a=e.trim(),i=Wd[a.toLowerCase()]??a.toLowerCase(),o=$d[i];if(o){let n=t==="mac",s=mn(n?o.mac:o.other);return{label:s,spoken:mn(o.spoken[n?0:1]),glyph:!!o.glyph&&s.length===1}}let r=a.length===1?a.toUpperCase():a;return{label:r,spoken:Vd[a]??r,glyph:!1}},Ud=()=>()=>{},Kd=()=>{if(typeof navigator>"u")return!1;let e=navigator;return/mac|iphone|ipad|ipod/i.test(e.userAgentData?.platform||e.platform||e.userAgent||"")},Yd=()=>(0,is.useSyncExternalStore)(Ud,Kd,()=>!1)?"mac":"other",Gd=`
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
`;var Da=F(ue(),1),_e=F(U(),1),os=12;function Xd({notices:e,onDismiss:t,className:a}){let[i,o]=(0,Da.useState)(e),[r,n]=(0,Da.useState)(new Set),s=(0,Da.useRef)(new Set),[c,l]=(0,Da.useState)(e);e!==c&&(l(e),o(e.filter(g=>!s.current.has(g.id))));let[u,d]=(0,Da.useState)({}),p=(0,Da.useRef)(new Map),m=i.filter(g=>!r.has(g.id)),h=Math.min(m.length-1,2);(0,Da.useLayoutEffect)(()=>{let g=()=>{let T={};p.current.forEach((w,E)=>T[E]=w.scrollHeight+w.offsetHeight-w.clientHeight),d(T)};g();let y=new ResizeObserver(g);return p.current.forEach(T=>y.observe(T)),()=>y.disconnect()},[i]);let v=g=>{n(y=>new Set(y).add(g.id)),t?.(g),window.setTimeout(()=>{s.current.add(g.id),o(y=>y.filter(T=>T.id!==g.id)),n(y=>{let T=new Set(y);return T.delete(g.id),T})},320)},f=m[0]?u[m[0].id]??0:0;return(0,_e.jsxs)(_e.Fragment,{children:[(0,_e.jsx)("style",{href:"ui-notification-stack-clean",precedence:"default",children:ep}),(0,_e.jsx)("section",{className:["ui-nsc",a].filter(Boolean).join(" "),"aria-label":x("aui.notifications"),style:{height:m.length?f+h*os:0},children:i.map(g=>{let y=m.findIndex(N=>N.id===g.id),T=y===-1,w=Math.max(0,y);if(!T&&w>3)return null;let E=!T&&w>0,L=T||w===0?0:f-Math.min(u[g.id]??f,f)+Math.min(w,2)*os,_=T?1:1-Math.min(w,2)*.05;return(0,_e.jsxs)("article",{ref:N=>{N?p.current.set(g.id,N):p.current.delete(g.id)},className:"ui-nsc__card","data-depth":T?void 0:w,"data-leaving":T||void 0,"aria-labelledby":`${g.id}-title`,"aria-hidden":E||void 0,inert:E||T,style:{zIndex:T?10:10-w,transform:T?void 0:`translateY(${L}px) scale(${_})`,opacity:w>2?0:void 0,maxHeight:E&&f?f:void 0},children:[(0,_e.jsx)(Zd,{kind:g.pattern??"orbit"}),(0,_e.jsxs)("div",{className:"ui-nsc__body",children:[(0,_e.jsxs)("div",{className:"ui-nsc__top",children:[g.badge?(0,_e.jsx)("span",{className:"ui-nsc__badge",dir:"auto",title:g.badge,children:g.badge}):(0,_e.jsx)("span",{}),(0,_e.jsx)("button",{type:"button",className:"ui-nsc__close","aria-label":x("aui.dismiss",{title:g.title}),onClick:N=>{N.stopPropagation(),v(g)},children:(0,_e.jsx)(Qd,{})})]}),(0,_e.jsx)("h3",{id:`${g.id}-title`,className:"ui-nsc__title",dir:"auto",children:g.title}),(0,_e.jsx)("p",{className:"ui-nsc__text",dir:"auto",children:g.text}),g.action&&(g.action.href?(0,_e.jsxs)("a",{className:"ui-nsc__btn",dir:"auto",href:g.action.href,onClick:g.action.onClick,...g.action.external?{target:"_blank",rel:"noreferrer"}:{},children:[g.action.label,g.action.external&&(0,_e.jsx)(Jd,{})]}):(0,_e.jsx)("button",{type:"button",className:"ui-nsc__btn",dir:"auto",onClick:g.action.onClick,children:g.action.label}))]})]},g.id)})})]})}function Zd({kind:e}){return(0,_e.jsxs)("svg",{className:"ui-nsc__pattern",viewBox:"0 0 220 160",fill:"none","aria-hidden":"true",children:[e==="orbit"&&(0,_e.jsxs)(_e.Fragment,{children:[(0,_e.jsx)("circle",{cx:"190",cy:"10",r:"46"}),(0,_e.jsx)("circle",{cx:"190",cy:"10",r:"86"}),(0,_e.jsx)("circle",{cx:"190",cy:"10",r:"128"}),(0,_e.jsx)("path",{d:"M60 160 220 0M0 58h220M150 0v160"}),(0,_e.jsx)("circle",{cx:"150",cy:"58",r:"3.5",className:"ui-nsc__dot"})]}),e==="grid"&&(0,_e.jsxs)(_e.Fragment,{children:[[30,60,90,120,150,180,210].map(t=>(0,_e.jsx)("path",{d:`M${t} 0v160`},`x${t}`)),[20,50,80,110,140].map(t=>(0,_e.jsx)("path",{d:`M0 ${t}h220`},`y${t}`)),(0,_e.jsx)("rect",{x:"150",y:"50",width:"30",height:"30",className:"ui-nsc__fill"}),(0,_e.jsx)("circle",{cx:"180",cy:"50",r:"3.5",className:"ui-nsc__dot"})]}),e==="rays"&&(0,_e.jsxs)(_e.Fragment,{children:[[0,1,2,3,4,5,6,7].map(t=>(0,_e.jsx)("path",{d:`M210 6 L${210-Math.cos(t*Math.PI/16)*230} ${6+Math.sin(t*Math.PI/16)*230}`},t)),(0,_e.jsx)("path",{d:"M120 6a90 90 0 0 0 90 90"}),(0,_e.jsx)("circle",{cx:"146",cy:"70",r:"3.5",className:"ui-nsc__dot"})]})]})}var Qd=()=>(0,_e.jsx)("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round","aria-hidden":"true",children:(0,_e.jsx)("path",{d:"m4 4 8 8M12 4l-8 8"})}),Jd=()=>(0,_e.jsx)("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,_e.jsx)("path",{d:"M5 11 11 5M6 5h5v5"})}),ep=`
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
`;var qt=F(ue(),1),dt=F(U(),1);function ns({value:e,defaultValue:t=null,onValueChange:a,min:i,max:o,step:r=1,largeStep:n,unit:s,prefix:c,locale:l,formatOptions:u,label:d,hint:p,error:m,optional:h=!1,size:v="md",className:f,inputClassName:g,id:y,name:T,form:w,disabled:E,readOnly:L,placeholder:_,onKeyDown:N,onBlur:M,ref:S,"aria-describedby":I,...k}){let b=(0,qt.useId)(),A=y??`${b}-input`,O=`${b}-message`,C=(0,qt.useRef)(null),[P,D]=(0,qt.useState)(t),B=e!==void 0,q=B?e:P,V=q!=null&&Number.isFinite(q)?q:null,[j,H]=(0,qt.useState)(null),$=r>0&&Number.isFinite(r)?r:1,G=n&&n>0?n:$*10,R=i??-1/0,W=o??1/0,ee=(0,qt.useMemo)(()=>{try{return new Intl.NumberFormat(l,u)}catch{return new Intl.NumberFormat(Ke(),u)}},[l,u]),Q=u?.style==="percent",te=(0,qt.useMemo)(()=>ip(ee),[ee]),Y=j??(V===null?"":ee.format(V)),he=!!m||k["aria-invalid"]===!0||k["aria-invalid"]==="true",Xe=xo(m)?m:xo(p)?p:null,nt=tp.includes(v)?v:"md",ie=d==null&&!k["aria-label"]&&!k["aria-labelledby"]&&typeof _=="string"?_:void 0,ne=K=>Math.min(W,Math.max(R,K)),pe=K=>{B||D(K),K!==V&&a?.(K)},Ze=K=>{let ae=K.replace(/[\s  ]/g,"");if(ae==="")return null;te.group&&(ae=ae.split(te.group).join("")),te.decimal!=="."&&(ae=ae.split(te.decimal).join("."));let le=/^[-−]|[-−]$|^\(.*\)$/.test(ae);if(ae=ae.replace(/[^\d.]/g,""),ae===""||ae==="."||(ae.match(/\./g)?.length??0)>1)return NaN;let ve=Number(ae)*(le?-1:1);return Q?ve/100:ve},Ct=()=>{if(j===null)return;let K=Ze(j);if(H(null),K===null)return pe(null);Number.isFinite(K)&&pe(ne(_n(K,$)))},ze=(K,ae=$)=>{if(E||L)return;let le=j!==null?Ze(j):V,ve=le!==null&&Number.isFinite(le)?le:null,Fe=Number.isFinite(R)?R:0,wt;if(ve===null)wt=ne(Number.isFinite(R)?R:0);else if(ae!==$)wt=ne(_n(Fe+Math.round((ve+K*ae-Fe)/$)*$,$));else{let za=(ve-Fe)/ae,ni=K>0?Math.floor(za+1e-9)+1:Math.ceil(za-1e-9)-1;wt=ne(_n(Fe+ni*ae,ae))}if(H(null),wt===ve){j!==null&&pe(wt);return}pe(wt),wn(C.current,K)},Qe=V!==null&&V<=R,It=V!==null&&V>=W,Ut=(0,qt.useRef)(null),Kt=()=>{Ut.current&&window.clearTimeout(Ut.current.timer),Ut.current=null},oi=(0,qt.useRef)(ze);oi.current=ze;let Ra=K=>{Kt(),oi.current(K);let ae=le=>{Ut.current={dir:K,timer:window.setTimeout(()=>{oi.current(K),ae(le>=400?120:Math.max(40,le*.9))},le)}};ae(400)};(0,qt.useEffect)(()=>Kt,[]),(0,qt.useEffect)(()=>{Ut.current&&(Ut.current.dir>0&&It||Ut.current.dir<0&&Qe)&&Kt()},[It,Qe]);let se=typeof s=="string"?s:"",be=V===null?void 0:`${typeof c=="string"?c:""}${ee.format(V)}${se?` ${se}`:""}`,ke=K=>{let ae=E||L||(K>0?It:Qe);return(0,dt.jsx)("button",{type:"button",className:"ui-nmic__step",tabIndex:-1,"aria-label":K>0?x("aui.increase"):x("aui.decrease"),"aria-controls":A,"aria-disabled":ae||void 0,disabled:E,onPointerDown:le=>{le.button===0&&(le.preventDefault(),ae||Ra(K))},onPointerUp:Kt,onPointerLeave:Kt,onPointerCancel:Kt,onContextMenu:le=>le.preventDefault(),onClick:le=>{le.detail===0&&!ae&&ze(K)},children:K>0?(0,dt.jsx)(np,{}):(0,dt.jsx)(op,{})})};return(0,dt.jsxs)("div",{className:["ui-nmic",f].filter(Boolean).join(" "),"data-size":nt,"data-invalid":he||void 0,"data-disabled":E||void 0,"data-readonly":L||void 0,children:[(0,dt.jsx)("style",{href:"ui-number-input-clean",precedence:"default",children:rp}),d!=null&&(0,dt.jsxs)("div",{className:"ui-nmic__head",children:[(0,dt.jsx)("label",{className:"ui-nmic__label",htmlFor:A,children:d}),h&&(0,dt.jsx)("span",{className:"ui-nmic__optional",children:x("aui.optional")})]}),(0,dt.jsxs)("div",{className:"ui-nmic__box",onPointerDown:K=>{K.target===C.current||K.target.closest("button")||(K.preventDefault(),C.current?.focus())},children:[c!=null&&(0,dt.jsx)("span",{className:"ui-nmic__affix","data-side":"start",children:c}),(0,dt.jsx)("input",{...k,ref:K=>{C.current=K,typeof S=="function"?S(K):S&&(S.current=K)},id:A,className:["ui-nmic__input",g].filter(Boolean).join(" "),type:"text",inputMode:R<0?"text":!Number.isInteger($)||te.decimals||Q?"decimal":"numeric",role:"spinbutton",autoComplete:"off",autoCorrect:"off",spellCheck:!1,value:Y,placeholder:_,disabled:E,readOnly:L,form:w,"aria-label":k["aria-label"]??ie,"aria-valuenow":V??void 0,"aria-valuemin":Number.isFinite(R)?R:void 0,"aria-valuemax":Number.isFinite(W)?W:void 0,"aria-valuetext":be,"aria-invalid":he||void 0,"aria-describedby":[I,Xe?O:null].filter(Boolean).join(" ")||void 0,style:{width:`calc(${Math.max(2,(Y||_||"").length)}ch + 2px)`,...k.style},onChange:K=>H(K.target.value.replace(ap,"")),onBlur:K=>{Ct(),M?.(K)},onKeyDown:K=>{if(N?.(K),K.defaultPrevented||K.nativeEvent.isComposing)return;let ae={ArrowUp:()=>ze(1),ArrowDown:()=>ze(-1),PageUp:()=>ze(1,G),PageDown:()=>ze(-1,G),Enter:()=>Ct(),Escape:()=>H(null)};Number.isFinite(R)&&(ae.Home=()=>(H(null),pe(R),wn(C.current,-1))),Number.isFinite(W)&&(ae.End=()=>(H(null),pe(W),wn(C.current,1)));let le=ae[K.key];!le||L||K.key==="Escape"&&j===null||(K.key!=="Enter"&&K.preventDefault(),le())}}),s!=null&&(0,dt.jsx)("span",{className:"ui-nmic__affix","data-side":"end",children:s}),(0,dt.jsxs)("span",{className:"ui-nmic__steps",children:[ke(-1),ke(1)]})]}),T&&(0,dt.jsx)("input",{type:"hidden",name:T,form:w,value:V??"",disabled:E}),Xe&&(0,dt.jsx)("p",{className:"ui-nmic__message",id:O,dir:"auto","aria-live":xo(m)?"polite":void 0,children:Xe},xo(m)?"error":"hint")]})}var tp=["sm","md","lg"],ap=/[^\d.,'’\s  \-−%]/g,xo=e=>e!=null&&typeof e!="boolean"&&e!=="";function ip(e){let t=e.formatToParts(-12345.6789);return{group:t.find(a=>a.type==="group")?.value??"",decimal:t.find(a=>a.type==="decimal")?.value??".",decimals:(e.resolvedOptions().minimumFractionDigits??0)>0}}function _n(e,t){let a=Math.max(10,(String(t).split(".")[1]??"").length);return Number(e.toFixed(Math.min(a,15)))}function wn(e,t){!e||typeof e.animate!="function"||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||e.animate([{transform:`translateY(${t*5}px)`,opacity:.35,filter:"blur(1.5px)"},{transform:"none",opacity:1,filter:"none"}],{duration:220,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}function op(){return(0,dt.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:(0,dt.jsx)("path",{d:"M20 12H4"})})}function np(){return(0,dt.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:(0,dt.jsx)("path",{d:"M12 4v16M20 12H4"})})}var rp=`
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
`;var Le=F(ue(),1),He=F(U(),1),kn=e=>String(e).padStart(2,"0"),sp=e=>e>=86400?`${Math.floor(e/86400)}d ${Math.floor(e%86400/3600)}h`:e>=3600?`${Math.floor(e/3600)}:${kn(Math.floor(e%3600/60))}:${kn(e%60)}`:`${Math.floor(e/60)}:${kn(e%60)}`,cp=24,up=e=>e.normalize("NFKC").replace(/[\u0660-\u0669]/g,t=>String(t.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,t=>String(t.charCodeAt(0)-1776)),lp=()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,rs={check:"M5.5 12.5l4 4L18.5 8",alert:"M12 8v4.5M12 16h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z"};function dp({length:e=6,separator:t=!1,numeric:a=!0,value:i,defaultValue:o="",onChange:r,onComplete:n,status:s="idle",errorMessage:c=x("aui.otp.error"),clearOnError:l=!0,successLabel:u=x("aui.otp.verified"),onResend:d,resendIn:p=30,align:m="start",disabled:h=!1,autoFocus:v=!1,label:f=x("aui.otp.label"),className:g}){let y=Number.isFinite(e)?Math.min(cp,Math.max(1,Math.floor(e))):6,T=Number.isFinite(p)&&p>0?Math.floor(p):0,w=K=>{let ae="";for(let le of up(String(K??""))){let ve=a?/[0-9]/.test(le)?le:"":/[a-z0-9]/i.test(le)?le.toUpperCase():"";ve&&ae.length<y&&(ae+=ve)}return ae},[E,L]=(0,Le.useState)(()=>w(o)),_=w(i??E),[N,M]=(0,Le.useState)(Math.min(_.length,y-1)),[S,I]=(0,Le.useState)(!1),[k,b]=(0,Le.useState)(!1),[A,O]=(0,Le.useState)(!1),[C,P]=(0,Le.useState)(!1),[D,B]=(0,Le.useState)(T),[q,V]=(0,Le.useState)(""),j=(0,Le.useRef)(null),H=(0,Le.useRef)(null),$=(0,Le.useRef)(null),G=(0,Le.useRef)(null),R=(0,Le.useRef)(null),W=(0,Le.useRef)([]),ee=(0,Le.useRef)([]),Q=(0,Le.useId)(),te=(0,Le.useRef)(_),Y=(0,Le.useRef)([]),he=(0,Le.useRef)([]),Xe=(0,Le.useRef)(0),nt=(0,Le.useRef)(null);if(te.current!==_){let K=te.current,ae=[..._].map((Fe,wt)=>Fe!==K[wt]),le=ae.indexOf(!0),ve=ae.filter(Boolean).length>1;ae.forEach((Fe,wt)=>{Fe&&(Y.current[wt]=++Xe.current,he.current[wt]=ve?(wt-le)*45:0)}),te.current=_,nt.current!==_&&M(Math.min(_.length,y-1)),nt.current=null}let ie=Math.min(N,_.length,y-1),ne=t===!0?Math.floor(y/2):typeof t=="number"?t:0,pe=s==="verifying"||s==="success",Ze=pe||C||h,Ct=s==="error"&&k,ze=!pe&&!h&&(S||_.length>0&&_.length<y),Qe=(K,ae,le=!0)=>{nt.current=K,i===void 0&&L(K),K!==_&&r?.(K),M(Math.max(0,Math.min(ae,K.length,y-1))),le&&(k&&K.length&&b(!1),K.length===y&&K!==_&&n?.(K))},It=K=>{if(Ze)return;let ae=K.value,le=K.selectionStart??ae.length,ve=w(ae),Fe=w(ae.slice(0,le)).length;if(ve===_){K.value=_,Ra();return}Qe(ve,Fe)},Ut=K=>{if(K.preventDefault(),Ze)return;let ae=w(K.clipboardData.getData("text"));if(!ae)return;if(ae.length>=y)return Qe(ae.slice(0,y),y-1);let le=(_.slice(0,ie)+ae+_.slice(ie+ae.length)).slice(0,y);Qe(le,ie+ae.length)},Kt=K=>{let ae=Math.min(_.length,y-1),le={ArrowLeft:ie-1,ArrowRight:ie+1,Home:0,End:ae,ArrowUp:0,ArrowDown:ae};K.key in le&&!K.shiftKey&&!K.metaKey&&(K.preventDefault(),M(Math.max(0,Math.min(le[K.key],ae))))},oi=K=>{let ae=W.current.findIndex(le=>le&&K<le.getBoundingClientRect().right+4);ae<0&&(ae=y-1),M(Math.min(ae,_.length,y-1)),requestAnimationFrame(Ra)},Ra=()=>{let K=j.current;if(!K||document.activeElement!==K)return;let ae=Math.min(N,_.length,y-1);ae<_.length?K.setSelectionRange(ae,ae+1):K.setSelectionRange(ae,ae)};(0,Le.useLayoutEffect)(Ra),(0,Le.useEffect)(()=>{v&&j.current?.focus({preventScroll:!0})},[v]),(0,Le.useLayoutEffect)(()=>{let K=$.current,ae=W.current[ie];if(K&&ae){let Fe=!K.dataset.ready;Fe&&(K.style.transition="none"),K.style.width=`${ae.offsetWidth}px`,K.style.height=`${ae.offsetHeight}px`,K.style.transform=`translate(${ae.offsetLeft}px, ${ae.offsetTop}px)`,Fe&&(K.dataset.ready="1",K.offsetWidth,K.style.transition="")}let le=G.current,ve=H.current;if(le&&ve&&R.current){let Fe=s==="success"?R.current.offsetWidth:ve.offsetWidth;le.style.width=`${Fe}px`;let wt=ve.parentElement?.parentElement,za=0;if(wt&&Fe>ve.offsetWidth){let ni=wt.getBoundingClientRect(),xi=ve.getBoundingClientRect(),yi=xi.left+xi.width/2-Fe/2;za=Math.min(Math.max(yi,ni.left),ni.right-Fe)-yi}le.style.marginLeft=za?`${za}px`:""}}),(0,Le.useEffect)(()=>{let K=H.current;if(!K)return;let ae=new ResizeObserver(()=>{let le=$.current,ve=W.current[ie];le&&ve&&(le.style.width=`${ve.offsetWidth}px`,le.style.height=`${ve.offsetHeight}px`,le.style.transform=`translate(${ve.offsetLeft}px, ${ve.offsetTop}px)`),G.current&&s!=="success"&&(G.current.style.width=`${K.offsetWidth}px`)});return ae.observe(K),()=>ae.disconnect()},[ie,s]);let se=(0,Le.useRef)(s);(0,Le.useEffect)(()=>{let K=se.current;if(se.current=s,s!==K){if(s==="verifying"&&V(x("aui.otp.verifying")),s==="success"&&V(u),s!=="error"){b(!1);return}b(!0),V(typeof c=="string"?c:x("aui.otp.errorShort")),lp()||H.current?.animate([{transform:"none"},{transform:"translateX(-6px)"},{transform:"translateX(5px)"},{transform:"translateX(-3px)"},{transform:"translateX(2px)"},{transform:"none"}],{duration:420,easing:"ease-out"}),l&&(P(!0),ee.current.push(window.setTimeout(()=>O(!0),700),window.setTimeout(()=>{O(!1),P(!1),Qe("",0,!1)},980)))}},[s]),(0,Le.useEffect)(()=>()=>ee.current.forEach(clearTimeout),[]),(0,Le.useEffect)(()=>{if(D<=0){d&&T>0&&V(x("aui.otp.canResend"));return}let K=window.setTimeout(()=>B(ae=>ae-1),1e3);return()=>clearTimeout(K)},[D]);let be=()=>{d?.(),B(T),V(x("aui.otp.newCode"))},ke=[];for(let K=0;K<y;K++){ne>0&&ne<y&&K===ne&&ke.push((0,He.jsx)("span",{className:"ui-otpc__sep"},"sep"));let ae=_[K];ke.push((0,He.jsx)("span",{ref:le=>{W.current[K]=le},className:"ui-otpc__box","data-filled":ae?"":void 0,style:{"--i":K},children:ae&&(0,He.jsx)("span",{className:"ui-otpc__char",style:{animationDelay:`${he.current[K]??0}ms`},children:ae},Y.current[K])},K))}return(0,He.jsxs)("div",{className:["ui-otpc",g].filter(Boolean).join(" "),"data-status":s,"data-error":Ct||void 0,"data-align":m,"data-disabled":h||void 0,children:[(0,He.jsx)("style",{href:"ui-otp-input-clean",precedence:"default",children:pp}),(0,He.jsx)("div",{className:"ui-otpc__field",children:(0,He.jsxs)("div",{ref:H,className:"ui-otpc__slots",dir:"ltr","data-clearing":A||void 0,style:{"--n":y,"--sep-w":ne>0&&ne<y?"calc(var(--ui-otpc-gap) + 8px)":"0px"},children:[ke,(0,He.jsx)("span",{ref:$,className:"ui-otpc__ring","data-show":ze||void 0,"aria-hidden":"true",children:(0,He.jsx)("span",{className:"ui-otpc__caret","data-show":S&&!_[ie]&&!Ze||void 0})}),(0,He.jsx)("span",{ref:G,className:"ui-otpc__pill","aria-hidden":"true",children:(0,He.jsxs)("span",{ref:R,className:"ui-otpc__pill-inner",children:[(0,He.jsx)("svg",{viewBox:"0 0 24 24",className:"ui-otpc__check","aria-hidden":"true",children:(0,He.jsx)("path",{d:rs.check,pathLength:1})}),(0,He.jsx)("span",{className:"ui-otpc__pill-text",title:u,children:u})]})}),(0,He.jsx)("input",{ref:j,className:"ui-otpc__input",type:"text",value:_,inputMode:a?"numeric":"text",pattern:a?"[0-9]*":void 0,autoComplete:"one-time-code",autoCapitalize:a?"off":"characters",autoCorrect:"off",spellCheck:!1,enterKeyHint:"done","aria-label":`${f}, ${x(a?"aui.otp.digits":"aui.otp.characters",{count:y})}`,"aria-invalid":Ct||void 0,"aria-describedby":Ct?`${Q}-msg`:void 0,disabled:h,readOnly:pe||C,onChange:K=>It(K.currentTarget),onPaste:Ut,onKeyDown:Kt,onFocus:()=>{I(!0),requestAnimationFrame(Ra)},onBlur:()=>I(!1),onPointerUp:K=>oi(K.clientX),onSelect:K=>{let ae=K.currentTarget,le=ie<_.length?[ie,ie+1]:[ie,ie];(ae.selectionStart!==le[0]||ae.selectionEnd!==le[1])&&Ra()}})]})}),(0,He.jsx)("div",{className:"ui-otpc__msg","data-show":Ct||void 0,children:(0,He.jsx)("div",{className:"ui-otpc__msg-inner",children:(0,He.jsxs)("p",{id:`${Q}-msg`,className:"ui-otpc__msg-text",children:[(0,He.jsx)("svg",{viewBox:"0 0 24 24",className:"ui-otpc__alert","aria-hidden":"true",children:(0,He.jsx)("path",{d:rs.alert})}),(0,He.jsx)("span",{children:c})]})})}),d&&(0,He.jsxs)("div",{className:"ui-otpc__resend","data-hidden":s==="success"||void 0,children:[(0,He.jsx)("span",{className:"ui-otpc__resend-q",children:x("aui.otp.didntGet")})," ",D>0?(0,He.jsxs)("span",{className:"ui-otpc__swap ui-otpc__wait",children:[x("aui.otp.resendIn"),"\xA0",(0,He.jsx)("span",{className:"ui-otpc__time",children:sp(D)})]},"wait"):(0,He.jsx)("button",{type:"button",className:"ui-otpc__swap ui-otpc__resend-btn",onClick:be,disabled:h||pe,children:x("aui.otp.resend")},"go")]}),(0,He.jsx)("span",{className:"ui-otpc__live","aria-live":"polite",children:q})]})}var pp=`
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
`;var Ea=F(ue(),1),si=F(U(),1);function Nn({open:e,onClose:t,children:a,side:i="bottom",align:o="start",offset:r=10,anchor:n,title:s,description:c,width:l,focusOnOpen:u=!0,unstyled:d,className:p,style:m,role:h="dialog",ref:v,...f}){let g=(0,Ea.useId)(),y=`${g}-title`,T=`${g}-desc`,w=(0,Ea.useRef)(null),E=(0,Ea.useRef)(t);E.current=t;let L=(0,Ea.useRef)(!e);e||(L.current=!0);let _=()=>n?.current??w.current?.parentElement??null,N=S=>!!S&&(!!w.current?.contains(S)||!!_()?.contains(S));if((0,Ea.useLayoutEffect)(()=>{let S=w.current;if(!e||!S)return;hp(S);let I=()=>{let b=_();b&&bp(S,b.getBoundingClientRect(),i,o,r)};I(),window.addEventListener("resize",I),window.addEventListener("scroll",I,!0);let k=typeof ResizeObserver>"u"?null:new ResizeObserver(I);return k?.observe(S),()=>{window.removeEventListener("resize",I),window.removeEventListener("scroll",I,!0),k?.disconnect(),gp(S)}},[e,i,o,r]),(0,Ea.useEffect)(()=>{let S=w.current;if(!e||!S)return;u&&L.current&&!S.contains(document.activeElement)&&(mp(S)??S).focus({preventScroll:!0});let I=ss(_(),S),k=S.contains(document.activeElement),b=()=>k=!0,A=O=>k=!!O.relatedTarget&&S.contains(O.relatedTarget);return S.addEventListener("focusin",b),S.addEventListener("focusout",A),()=>{S.removeEventListener("focusin",b),S.removeEventListener("focusout",A),k&&fp(I)}},[e]),(0,Ea.useEffect)(()=>{if(!e)return;let S=b=>{N(b.target)||E.current()},I=b=>{if(b.key!=="Escape"||b.defaultPrevented)return;let A=b.target?.closest?.("[popover]");if(A&&A!==w.current&&w.current?.contains(A))return;b.preventDefault(),b.stopPropagation();let O=N(document.activeElement),C=ss(_(),w.current);E.current(),O&&C?.focus({preventScroll:!0})},k=b=>{let A=b.relatedTarget;N(b.target)&&A&&!N(A)&&E.current()};return document.addEventListener("pointerdown",S,!0),window.addEventListener("keydown",I,!0),document.addEventListener("focusout",k),()=>{document.removeEventListener("pointerdown",S,!0),window.removeEventListener("keydown",I,!0),document.removeEventListener("focusout",k)}},[e]),!e)return null;let M=Ci(s)||Ci(c);return(0,si.jsxs)("div",{...f,ref:S=>{w.current=S,typeof v=="function"?v(S):v&&(v.current=S)},className:["ui-popc",p].filter(Boolean).join(" "),"data-unstyled":d||void 0,role:h,"aria-labelledby":Ci(s)?y:f["aria-labelledby"],"aria-describedby":Ci(c)?T:f["aria-describedby"],tabIndex:-1,popover:"manual","data-side":i,"data-align":o,style:l!=null?{...m,width:l,maxWidth:"calc(100vw - 16px)"}:m,children:[(0,si.jsx)("style",{href:"ui-popover-clean",precedence:"default",children:vp}),M&&(0,si.jsxs)("div",{className:"ui-popc__head",children:[Ci(s)&&(0,si.jsx)("p",{className:"ui-popc__title",id:y,children:s}),Ci(c)&&(0,si.jsx)("p",{className:"ui-popc__desc",id:T,children:c})]}),a]})}var Ci=e=>e!=null&&typeof e!="boolean"&&e!=="",mp=e=>[...e.querySelectorAll("input, textarea, select, button, [href], [tabindex]")].find(t=>t.tabIndex>=0&&!t.disabled&&t.getClientRects().length>0);function ss(e,t){if(!e)return null;if(e.matches("button, [href], input, [tabindex]"))return e;for(let a of e.querySelectorAll("button, [href], input, [tabindex]"))if(!t?.contains(a))return a;return null}var fp=e=>window.setTimeout(()=>{let t=document.activeElement;e?.isConnected&&(!t||t===document.body)&&e.focus({preventScroll:!0})});function hp(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function gp(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function bp(e,t,a,i,o){let n=document.documentElement.clientWidth||window.innerWidth,s=window.innerHeight;e.style.maxHeight="";let c=e.offsetWidth,l=e.offsetHeight,u={bottom:s-t.bottom-o-8,top:t.top-o-8,right:n-t.right-o-8,left:t.left-o-8},d={top:"bottom",bottom:"top",left:"right",right:"left"},p=a,m=i;u[p]<(p==="top"||p==="bottom"?l:c)&&u[d[p]]>u[p]&&(p=d[p]),(p==="left"||p==="right")&&u[p]<c&&(p=u.bottom>=u.top?"bottom":"top");let h,v;if(p==="top"||p==="bottom"){let f=Math.min(l,Math.max(120,u[p]));h=p==="bottom"?t.bottom+o:t.top-o-f,v=m==="start"?t.left:m==="end"?t.right-c:t.left+t.width/2-c/2,m==="start"&&v+c>n-8&&t.right-c>=8?(m="end",v=t.right-c):m==="end"&&v<8&&t.left+c<=n-8&&(m="start",v=t.left),v=Math.min(Math.max(8,v),n-8-c),l>f&&(e.style.maxHeight=`${f}px`)}else v=p==="right"?t.right+o:t.left-o-c,h=m==="start"?t.top:m==="end"?t.bottom-l:t.top+t.height/2-l/2,m==="start"&&h+l>s-8&&t.bottom-l>=8?(m="end",h=t.bottom-l):m==="end"&&h<8&&t.top+l<=s-8&&(m="start",h=t.top),h=Math.min(Math.max(8,h),Math.max(8,s-8-l)),l>s-16&&(e.style.maxHeight=`${s-16}px`);e.style.top=`${Math.round(h)}px`,e.style.left=`${Math.round(v)}px`,e.dataset.side=p,e.dataset.align=m}var vp=`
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
`;var Ga=F(ue(),1),gt=F(U(),1);function cs({title:e=x("aui.gettingStarted"),steps:t,autoPlay:a=!1,interval:i=2200,onChange:o,className:r}){let[n,s]=(0,Ga.useState)(()=>new Set(t.filter(f=>f.done).map(f=>f.id))),[c,l]=(0,Ga.useState)(a),u=(0,Ga.useRef)(new Set(t.map(f=>f.id))),d=t.map(f=>f.id).join("|");(0,Ga.useEffect)(()=>{let f=t.filter(g=>!u.current.has(g.id));f.forEach(g=>u.current.add(g.id)),f.some(g=>g.done)&&s(g=>new Set([...g,...f.filter(y=>y.done).map(y=>y.id)]))},[d]);let p=t.length,m=t.filter(f=>n.has(f.id)).length,h=p?m/p:0,v=f=>{let g=new Set(n);g.has(f)?g.delete(f):g.add(f),s(g),o?.(t.map(y=>({...y,done:g.has(y.id)})))};return(0,Ga.useEffect)(()=>{if(!c)return;let f=t.find(y=>!n.has(y.id)),g=window.setTimeout(()=>{f?v(f.id):s(new Set(t.filter(y=>y.done).map(y=>y.id)))},f?i:i*2);return()=>clearTimeout(g)},[c,n]),(0,gt.jsxs)("div",{className:["ui-progressc",r].filter(Boolean).join(" "),"data-complete":m===p||void 0,onPointerDown:()=>l(!1),onKeyDown:()=>l(!1),children:[(0,gt.jsx)("style",{href:"ui-progress-tracker-clean",precedence:"default",children:xp}),(0,gt.jsxs)("div",{className:"ui-progressc__head",children:[(0,gt.jsx)("h3",{className:"ui-progressc__title",dir:"auto",title:e,children:e}),(0,gt.jsxs)("span",{className:"ui-progressc__count","aria-hidden":"true",children:[(0,gt.jsx)("span",{className:"ui-progressc__digit",children:yo.format(m)},m),"/",yo.format(p)]})]}),(0,gt.jsx)("div",{className:"ui-progressc__bar",role:"progressbar","aria-label":e,"aria-valuemin":0,"aria-valuemax":p,"aria-valuenow":m,"aria-valuetext":x("aui.progressDone",{count:yo.format(m),total:yo.format(p)}),children:(0,gt.jsx)("span",{className:"ui-progressc__fill",style:{transform:`scaleX(${h})`},children:(0,gt.jsx)("span",{className:"ui-progressc__shine"},m)})}),(0,gt.jsx)("ul",{className:"ui-progressc__list",children:t.map((f,g)=>{let y=n.has(f.id);return(0,gt.jsx)("li",{style:{animationDelay:`${180+Math.min(g,12)*90}ms`},children:(0,gt.jsxs)("button",{type:"button",role:"checkbox","aria-checked":y,className:"ui-progressc__step",onClick:()=>v(f.id),children:[(0,gt.jsx)("span",{className:"ui-progressc__check","aria-hidden":"true",children:(0,gt.jsx)("svg",{viewBox:"0 0 24 24",children:(0,gt.jsx)("path",{d:"M6.5 12.5l3.5 3.5 7.5-8",pathLength:1})})}),(0,gt.jsx)("span",{className:"ui-progressc__label",title:f.label||void 0,children:(0,gt.jsx)("span",{dir:"auto",children:f.label||"\xA0"})}),f.icon&&(0,gt.jsx)("span",{className:"ui-progressc__icon","aria-hidden":"true",children:f.icon})]})},f.id)})})]})}var yo=new Intl.NumberFormat("en"),xp=`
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
`;var Lt=F(ue(),1),Xa=F(U(),1);function yp({orientation:e="vertical",type:t="hover",fade:a=!1,maxHeight:i,viewportRef:o,onScroll:r,className:n,style:s,children:c,"aria-label":l,"aria-labelledby":u,ref:d,...p}){let m=(0,Lt.useRef)(null),h=(0,Lt.useRef)(null),v=(0,Lt.useRef)(null),f=(0,Lt.useRef)({y:null,x:null}),g=(0,Lt.useRef)(0),y=(0,Lt.useRef)(null),[T,w]=(0,Lt.useState)(!1),E=e!=="horizontal",L=e!=="vertical",_=(0,Lt.useCallback)(()=>{let C=h.current,P=m.current;if(!C||!P)return;let D=getComputedStyle(P),B=D.direction==="rtl",q=parseFloat(D.getPropertyValue("--ui-sac-fade"))||24,V={y:E&&C.scrollHeight-C.clientHeight>1,x:L&&C.scrollWidth-C.clientWidth>1};for(let j of["y","x"]){P.toggleAttribute(`data-scroll-${j}`,V[j]);let H=f.current[j],$=H?.parentElement;if(!V[j]||!H||!$)continue;let G=j==="y"?C.clientHeight:C.clientWidth,R=j==="y"?C.scrollHeight:C.scrollWidth,W=Math.abs(j==="y"?C.scrollTop:C.scrollLeft),ee=j==="y"?$.clientHeight:$.clientWidth,Q=Math.max(Math.min(24,ee),Math.round(ee*G/R)),te=R-G>0?(ee-Q)*Math.min(W,R-G)/(R-G):0;j==="y"?(H.style.height=`${Q}px`,H.style.transform=`translate3d(0, ${te}px, 0)`):(H.style.width=`${Q}px`,H.style.transform=`translate3d(${B?-te:te}px, 0, 0)`);let Y=R-G-W;P.style.setProperty(`--ui-sac-${j}-start`,`${Math.min(W,q)}px`),P.style.setProperty(`--ui-sac-${j}-end`,`${Math.min(Math.max(Y,0),q)}px`)}V.y||(P.style.setProperty("--ui-sac-y-start","0px"),P.style.setProperty("--ui-sac-y-end","0px")),V.x||(P.style.setProperty("--ui-sac-x-start","0px"),P.style.setProperty("--ui-sac-x-end","0px")),w(V.x||V.y)},[L,E]);(0,Lt.useLayoutEffect)(()=>{if(_(),typeof ResizeObserver>"u")return;let C=new ResizeObserver(()=>_());return h.current&&C.observe(h.current),v.current&&C.observe(v.current),()=>C.disconnect()},[_]),(0,Lt.useEffect)(()=>()=>window.clearTimeout(g.current),[]);let N=C=>{_();let P=m.current;P&&(P.setAttribute("data-scrolling",""),window.clearTimeout(g.current),g.current=window.setTimeout(()=>P.removeAttribute("data-scrolling"),800)),r?.(C)},M=C=>P=>{let D=h.current,B=f.current[C],q=B?.parentElement;if(P.button!==0||!D||!B||!q)return;P.preventDefault(),P.stopPropagation();let V=q.getBoundingClientRect(),j=C==="y"?V.height/(q.offsetHeight||1):V.width/(q.offsetWidth||1),H=C==="y"?q.clientHeight:q.clientWidth,$=C==="y"?B.offsetHeight:B.offsetWidth,G=C==="y"?D.scrollHeight-D.clientHeight:D.scrollWidth-D.clientWidth;y.current={axis:C,from:C==="y"?P.clientY:P.clientX,start:C==="y"?D.scrollTop:D.scrollLeft,per:G/Math.max(1,H-$)/(j||1)},B.setPointerCapture(P.pointerId),m.current?.setAttribute("data-dragging","")},S=C=>{let P=y.current,D=h.current;if(!P||!D)return;let B=((P.axis==="y"?C.clientY:C.clientX)-P.from)*P.per;P.axis==="y"?D.scrollTop=P.start+B:D.scrollLeft=P.start+B},I=()=>{y.current=null,m.current?.removeAttribute("data-dragging")},k=C=>P=>{let D=h.current,B=f.current[C];if(P.button!==0||!D||!B||P.target===B)return;P.preventDefault();let q=B.getBoundingClientRect(),V=C==="y"?P.clientY<q.top:getComputedStyle(D).direction==="rtl"?P.clientX>q.right:P.clientX<q.left,j=(C==="y"?D.clientHeight:D.clientWidth)*.9*(V?-1:1),H=C==="x"&&getComputedStyle(D).direction==="rtl"?-1:1,$=!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;D.scrollBy({[C==="y"?"top":"left"]:j*H,behavior:$?"smooth":"auto"})},b=(0,Lt.useCallback)(C=>{h.current=C,us(o,C)},[o]),A=(0,Lt.useCallback)(C=>{m.current=C,us(d,C)},[d]),O=C=>(0,Xa.jsx)("div",{className:"ui-sac__bar","data-axis":C,"aria-hidden":"true",onPointerDown:k(C),children:(0,Xa.jsx)("div",{className:"ui-sac__thumb",ref:P=>{f.current[C]=P},onPointerDown:M(C),onPointerMove:S,onPointerUp:I,onPointerCancel:I,onLostPointerCapture:I})});return(0,Xa.jsxs)("div",{ref:A,className:["ui-sac",n].filter(Boolean).join(" "),"data-orientation":e,"data-type":t,"data-fade":a?"":void 0,style:i!=null?{maxHeight:i,...s}:s,...p,children:[(0,Xa.jsx)("style",{href:"ui-scroll-area-clean",precedence:"default",children:_p}),(0,Xa.jsx)("div",{ref:b,className:"ui-sac__viewport",tabIndex:T?0:void 0,role:l||u?"region":void 0,"aria-label":l,"aria-labelledby":u,onScroll:N,children:(0,Xa.jsx)("div",{ref:v,className:"ui-sac__content",children:c})}),E&&O("y"),L&&O("x")]})}function us(e,t){typeof e=="function"?e(t):e&&(e.current=t)}var _p=`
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
`;var Nt=F(ue(),1),ta=F(U(),1);function Mn({options:e,value:t,defaultValue:a,onChange:i,size:o="md",variant:r="buttons",fullWidth:n=!1,kind:s="radio",disabled:c=!1,"aria-label":l,"aria-labelledby":u,className:d}){let p=(0,Nt.useMemo)(()=>{let R=new Set;return(Array.isArray(e)?e:[]).filter(W=>!W||W.value==null||R.has(String(W.value))?!1:(R.add(String(W.value)),!0))},[e]),m=o==="sm"||o==="lg"?o:"md",h=r==="tray"||r==="underline"?r:"buttons",[v,f]=(0,Nt.useState)(()=>a??p.find(R=>!R.disabled)?.value),g=t!==void 0?t:v,y=(0,Nt.useRef)(null),T=(0,Nt.useRef)(null),w=(0,Nt.useRef)(null),E=(0,Nt.useRef)(null),L=(0,Nt.useRef)(g);L.current=g;let _=(0,Nt.useRef)(!1),N=(0,Nt.useRef)(0),M=(0,Nt.useRef)(void 0),S=(0,Nt.useRef)(null),I=()=>Array.from(w.current?.querySelectorAll(":scope > .ui-segc__opt")??[]),k=p.findIndex(R=>R.value===g),b=k>=0?k:p.findIndex(R=>!R.disabled),A=R=>{let W=p.find(ee=>ee.value===R);!W||W.disabled||c||R===L.current||(L.current=R,t===void 0&&f(R),i?.(R))},O=()=>{let R=I();if(!R.length||!w.current)return;let W=getComputedStyle(R[0]),ee=parseFloat(W.paddingLeft)+parseFloat(W.paddingRight),Q=R.map(te=>te.firstElementChild.offsetWidth+ee);n?(w.current.style.setProperty("--ui-segc-min",`${Math.max(...Q)}px`),R.forEach(te=>te.style.width="")):R.forEach((te,Y)=>te.style.width=`${Q[Y]}px`)},C=R=>{let W=w.current,ee=E.current;if(!W||!ee)return;let Q=W.querySelector(":scope > .ui-segc__opt[data-active]");if(!Q||!Q.offsetWidth){ee.style.opacity="0";return}let te=Q.offsetLeft,Y=Q.offsetWidth;if(h==="underline"){let nt=Q.firstElementChild;te+=nt.offsetLeft,Y=nt.offsetWidth}let he=!ee.dataset.ready||!R&&!_.current,Xe=parseFloat(ee.style.left)||0;!he&&te!==Xe&&(ee.dataset.dir=te>Xe?"right":"left"),he&&(ee.style.transition="none"),ee.style.opacity="1",ee.style.left=`${te}px`,ee.style.right=`${W.clientWidth-te-Y}px`,he&&(ee.dataset.ready="1",ee.offsetWidth,ee.style.transition="")},P=()=>{let R=T.current;if(!R)return;let W=R.scrollWidth-R.clientWidth;y.current?.toggleAttribute("data-overflow",W>1),R.style.setProperty("--ui-segc-fade-l",R.scrollLeft>1?"24px":"0px"),R.style.setProperty("--ui-segc-fade-r",R.scrollLeft<W-1?"24px":"0px")},D=R=>{let W=T.current,ee=w.current,Q=ee?.querySelector(":scope > .ui-segc__opt[data-active]");if(!W||!ee||!Q||W.scrollWidth<=W.clientWidth+1)return;let te=ee.offsetLeft+Q.offsetLeft-(W.clientWidth-Q.offsetWidth)/2;W.scrollTo({left:Math.max(0,te),behavior:R?"smooth":"auto"})};(0,Nt.useLayoutEffect)(()=>{let R=w.current,W=T.current;if(!R||!W)return;let ee=()=>{O(),C(!1),P()};ee();let Q=requestAnimationFrame(()=>y.current?.setAttribute("data-ready","")),te=0,Y=new ResizeObserver(()=>{cancelAnimationFrame(te),te=requestAnimationFrame(ee)});return Y.observe(W),Y.observe(R),R.querySelectorAll(".ui-segc__opt, .ui-segc__content").forEach(he=>Y.observe(he)),()=>{Y.disconnect(),cancelAnimationFrame(te),cancelAnimationFrame(Q)}},[p.length,n,h,m]),(0,Nt.useLayoutEffect)(()=>{if(M.current===g)return;let R=M.current===void 0;M.current=g,R||(_.current=!0,clearTimeout(N.current),N.current=window.setTimeout(()=>_.current=!1,240)),C(!R),D(!R);let W=w.current;!R&&W&&W.contains(document.activeElement)&&I()[k]?.focus({preventScroll:!0})},[g]),(0,Nt.useEffect)(()=>()=>clearTimeout(N.current),[]);let B=R=>{let W=p.filter(he=>!he.disabled);if(!W.length||c)return;let ee=s==="radio"?["ArrowLeft","ArrowUp"]:["ArrowLeft"],Q=s==="radio"?["ArrowRight","ArrowDown"]:["ArrowRight"],te=W.findIndex(he=>he.value===L.current),Y;ee.includes(R.key)?Y=W[(te-1+W.length)%W.length]:Q.includes(R.key)?Y=W[(te+1)%W.length]:R.key==="Home"?Y=W[0]:R.key==="End"&&(Y=W[W.length-1]),Y&&(R.preventDefault(),A(Y.value),I()[p.indexOf(Y)]?.focus())},q=R=>{let W=-1,ee=1/0;return I().forEach((Q,te)=>{let Y=Q.getBoundingClientRect(),he=R<Y.left?Y.left-R:R>Y.right?R-Y.right:0;he<ee&&(ee=he,W=te)}),p[W]},V=()=>{S.current=null,y.current?.removeAttribute("data-pressed")},j=R=>{if(c||R.button!==0)return;let W=q(R.clientX);if(!W||W.disabled)return;let ee=R.pointerType==="touch",Q=!ee||W.value===L.current;if(S.current={id:R.pointerId,touch:ee,drag:Q,x:R.clientX,moved:!1},Q&&y.current?.setAttribute("data-pressed",""),!ee){A(W.value);try{R.currentTarget.setPointerCapture(R.pointerId)}catch{}}},H=R=>{let W=S.current;if(!W||W.id!==R.pointerId||!W.moved&&Math.abs(R.clientX-W.x)<(W.touch?8:3)||(W.moved=!0,!W.drag))return;let ee=q(R.clientX);ee&&!ee.disabled&&A(ee.value)},$=R=>{let W=S.current;if(!(!W||W.id!==R.pointerId)){if(W.touch&&!W.moved){let ee=q(R.clientX);ee&&A(ee.value)}V()}},G=s==="tabs";return(0,ta.jsxs)("div",{ref:y,className:["ui-segc",d].filter(Boolean).join(" "),"data-size":m,"data-variant":h,"data-full":n||void 0,"data-disabled":c||void 0,children:[(0,ta.jsx)("style",{href:"ui-segmented-control-clean",precedence:"default",children:kp}),(0,ta.jsx)("div",{ref:T,className:"ui-segc__scroller",onScroll:P,children:(0,ta.jsxs)("div",{ref:w,className:"ui-segc__track",role:G?"tablist":"radiogroup","aria-label":l,"aria-labelledby":u,"aria-disabled":c||void 0,"aria-orientation":G?"horizontal":void 0,onKeyDown:B,onPointerDown:j,onPointerMove:H,onPointerUp:$,onPointerCancel:V,onLostPointerCapture:V,children:[(0,ta.jsx)("span",{ref:E,className:"ui-segc__pill","aria-hidden":"true"}),p.map((R,W)=>{let ee=W===k,Q=R.label??(R.icon?null:String(R.value)),te=wp(R.count);return(0,ta.jsx)("button",{type:"button",className:"ui-segc__opt",role:G?"tab":"radio","aria-checked":G?void 0:ee,"aria-selected":G?ee:void 0,"aria-controls":G?R.controls:void 0,"aria-label":R.ariaLabel,"data-active":ee||void 0,disabled:R.disabled||c,tabIndex:W===b?0:-1,onClick:()=>A(R.value),children:(0,ta.jsxs)("span",{className:"ui-segc__content",children:[R.icon&&(0,ta.jsx)("span",{className:"ui-segc__icon",onErrorCapture:Y=>Y.target.style.visibility="hidden",children:R.icon}),Q!=null&&(0,ta.jsx)("span",{className:"ui-segc__label",dir:"auto",children:Q}),te!=null&&te!==""&&(0,ta.jsx)("span",{className:"ui-segc__count",children:te},String(te)),R.badge!=null&&(0,ta.jsx)("span",{className:"ui-segc__badge",children:R.badge})]})},String(R.value))})]})})]})}var wp=e=>typeof e=="number"?Number.isFinite(e)?e.toLocaleString(Ke()):null:e,kp=`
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
`;var ha=F(U(),1);function Np({orientation:e="horizontal",decorative:t=!0,label:a,className:i,...o}){let r=e==="vertical",n=!r&&a!=null&&a!==!1&&a!=="",s=n&&(typeof a=="string"||typeof a=="number")?String(a):void 0,c=t?n?{}:{role:"none"}:{role:"separator","aria-orientation":r?"vertical":void 0,"aria-label":s};return(0,ha.jsxs)(ha.Fragment,{children:[(0,ha.jsx)("style",{href:"ui-separator-clean",precedence:"default",children:Mp}),(0,ha.jsx)("div",{className:["ui-sepc",i].filter(Boolean).join(" "),"data-orientation":r?"vertical":"horizontal","data-label":n?"":void 0,...c,...o,children:n&&(0,ha.jsxs)(ha.Fragment,{children:[(0,ha.jsx)("span",{className:"ui-sepc__line","aria-hidden":"true"}),(0,ha.jsx)("span",{className:"ui-sepc__label",children:a}),(0,ha.jsx)("span",{className:"ui-sepc__line","aria-hidden":"true"})]})})]})}var Mp=`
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
`;var Ba=F(U(),1);function Cn({width:e="100%",height:t=12,radius:a,line:i,className:o,style:r,...n}){let s=(0,Ba.jsx)("span",{...i?{}:n,className:["ui-sklc",i?null:o].filter(Boolean).join(" "),style:{width:e,height:t,borderRadius:a,...i?null:r},"aria-hidden":"true"});return(0,Ba.jsxs)(Ba.Fragment,{children:[(0,Ba.jsx)("style",{href:"ui-skeleton-clean",precedence:"default",children:ls}),i?(0,Ba.jsx)("span",{...n,className:["ui-sklc__line",o].filter(Boolean).join(" "),style:{height:i===!0?"1lh":i,...r},"aria-hidden":"true",children:s}):s]})}function Cp({label:e=x("aui.loading"),className:t,children:a,...i}){return(0,Ba.jsxs)("div",{...i,className:["ui-sklc-loading",t].filter(Boolean).join(" "),role:"status","aria-busy":"true","aria-label":e,children:[(0,Ba.jsx)("style",{href:"ui-skeleton-clean",precedence:"default",children:ls}),a]})}var ls=`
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
`;var ds=F(ue(),1),ga=F(U(),1);function En({label:e,description:t,placement:a="start",size:i="md",className:o,id:r,disabled:n,ref:s,"aria-describedby":c,...l}){let u=(0,ds.useId)(),d=r??`${u}-input`,p=`${u}-desc`;return(0,ga.jsxs)("div",{className:["ui-swc",o].filter(Boolean).join(" "),"data-placement":a==="end"?"end":"start","data-size":i==="sm"?"sm":"md","data-disabled":n||void 0,children:[(0,ga.jsx)("style",{href:"ui-switch-clean",precedence:"default",children:Ep}),(0,ga.jsxs)("label",{className:"ui-swc__row",htmlFor:d,children:[(0,ga.jsxs)("span",{className:"ui-swc__control",children:[(0,ga.jsx)("input",{...l,ref:s,id:d,type:"checkbox",role:"switch",className:"ui-swc__input",disabled:n,"aria-describedby":[c,t?p:null].filter(Boolean).join(" ")||void 0}),(0,ga.jsx)("span",{className:"ui-swc__track","aria-hidden":"true",children:(0,ga.jsx)("span",{className:"ui-swc__thumb"})})]}),(e!=null||t!=null)&&(0,ga.jsxs)("span",{className:"ui-swc__text",children:[e!=null&&(0,ga.jsx)("span",{className:"ui-swc__label",children:e}),t!=null&&(0,ga.jsx)("span",{className:"ui-swc__desc",id:p,children:t})]})]})]})}var Ep=`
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
`;var ba=F(ue(),1),bt=F(U(),1);function ps({value:e,defaultValue:t=[],onChange:a,label:i,hint:o,error:r,optional:n=!1,placeholder:s=x("aui.tag.add"),validate:c,normalize:l=T=>T.trim(),splitOnSpace:u=!1,max:d,avatar:p=!1,disabled:m=!1,name:h,id:v,className:f,"aria-label":g,ref:y}){let T=(0,ba.useId)(),w=v??`${T}-input`,E=`${T}-label`,L=`${T}-message`,_=`${T}-live`,[N,M]=(0,ba.useState)(t),S=e??N,[I,k]=(0,ba.useState)(""),[b,A]=(0,ba.useState)(""),[O,C]=(0,ba.useState)(!1),[P,D]=(0,ba.useState)(null),[B,q]=(0,ba.useState)(""),V=(0,ba.useRef)(null),j=(0,ba.useRef)(null),H=d!=null&&S.length>=d,$=r!=null&&typeof r!="boolean"&&r!==""?r:b||null,G=!!r||!!b,R=$??(o!=null&&typeof o!="boolean"&&o!==""?o:null),W=u?/[\s,;]+/:/[,;\n]+/,ee=ie=>{e===void 0&&M(ie),a?.(ie)},Q=(ie,ne="")=>{let pe=ie.split(W).map(l).filter(Boolean);if(!pe.length){k(ne);return}let Ze=[],Ct=[],ze="";for(let Qe of pe){let It=c?c(Qe):!0;It!==!0?(Ct.push(Qe),ze||(ze=It)):S.includes(Qe)||Ze.includes(Qe)?D({tag:Qe,n:Date.now()}):d!=null&&S.length+Ze.length>=d?(Ct.push(Qe),ze||(ze=x("aui.tag.upTo",{max:d}))):Ze.push(Qe)}Ze.length&&(ee([...S,...Ze]),q(Ze.length===1?x("aui.tag.added",{tag:Ze[0]}):x("aui.tag.addedMany",{count:Ze.length}))),k([Ct.join(u?" ":", "),ne].filter(Boolean).join(u?" ":", ")),A(ze)},te=(ie,ne=!0)=>{ee(S.filter(pe=>pe!==ie)),q(x("aui.tag.removed",{tag:ie})),ne&&V.current?.focus()},Y=()=>[...j.current?.querySelectorAll(".ui-tagc__chip")??[]],he=ie=>{if(ie.nativeEvent.isComposing)return;let ne=ie.key===","||ie.key===";"||u&&ie.key===" ";if((ie.key==="Enter"||ie.key==="Tab"||ne)&&I.trim()){ie.preventDefault(),Q(I);return}if(ne){ie.preventDefault();return}if(ie.key==="Backspace"&&!I&&S.length){ie.preventDefault(),O?(te(S[S.length-1]),C(!1)):C(!0);return}if(ie.key==="ArrowLeft"&&ie.currentTarget.selectionStart===0&&S.length){ie.preventDefault(),Y().at(-1)?.focus();return}ie.key==="Escape"&&I&&(ie.preventDefault(),k(""),A("")),C(!1)},Xe=(ie,ne)=>{let pe=Y();if(ie.key==="ArrowLeft")ie.preventDefault(),pe[Math.max(0,ne-1)]?.focus();else if(ie.key==="ArrowRight")ie.preventDefault(),ne+1<pe.length?pe[ne+1].focus():V.current?.focus();else if(ie.key==="Backspace"||ie.key==="Delete"){ie.preventDefault();let Ze=pe[ne+1]??null;te(S[ne],!1),window.setTimeout(()=>Ze&&Ze.isConnected?Ze.focus():V.current?.focus())}},nt=ie=>{let ne=ie.clipboardData.getData("text");W.test(ne.trim())&&(ie.preventDefault(),Q(I+(I?u?" ":",":"")+ne))};return(0,bt.jsxs)("div",{className:["ui-tagc",f].filter(Boolean).join(" "),"data-invalid":G||void 0,"data-disabled":m||void 0,children:[(0,bt.jsx)("style",{href:"ui-tag-input-clean",precedence:"default",children:Tp}),i!=null&&(0,bt.jsxs)("div",{className:"ui-tagc__head",children:[(0,bt.jsx)("label",{className:"ui-tagc__label",id:E,htmlFor:w,children:i}),n&&(0,bt.jsx)("span",{className:"ui-tagc__optional",children:x("aui.optional")})]}),(0,bt.jsxs)("div",{ref:j,className:"ui-tagc__box",onPointerDown:ie=>{ie.target===ie.currentTarget&&(ie.preventDefault(),V.current?.focus())},children:[S.map((ie,ne)=>(0,bt.jsxs)("span",{className:"ui-tagc__chip",tabIndex:-1,title:ie,"data-armed":O&&ne===S.length-1||void 0,"data-flash":P?.tag===ie?P.n:void 0,onKeyDown:pe=>Xe(pe,ne),onAnimationEnd:pe=>pe.animationName==="ui-tagc-flash"&&D(null),children:[p&&(0,bt.jsx)("span",{className:"ui-tagc__avatar","aria-hidden":"true",children:(Array.from(ie)[0]??"").toUpperCase()}),(0,bt.jsx)("span",{className:"ui-tagc__text",children:ie}),!m&&(0,bt.jsx)("button",{type:"button",className:"ui-tagc__remove",tabIndex:-1,"aria-label":x("aui.tag.remove",{tag:ie}),onPointerDown:pe=>pe.preventDefault(),onClick:()=>te(ie),children:(0,bt.jsx)("svg",{viewBox:"0 0 12 12",width:"10",height:"10","aria-hidden":"true",children:(0,bt.jsx)("path",{d:"M3 3l6 6M9 3l-6 6"})})})]},ie)),(0,bt.jsx)("input",{ref:ie=>{V.current=ie,typeof y=="function"?y(ie):y&&(y.current=ie)},id:w,className:"ui-tagc__input",value:I,placeholder:H?"":S.length?x("aui.tag.addMore"):s,disabled:m||H,dir:"auto",autoComplete:"off",spellCheck:!1,"aria-label":g,"aria-invalid":G||void 0,"aria-describedby":[R?L:null,_].filter(Boolean).join(" "),onChange:ie=>{let ne=ie.target.value;C(!1),b&&A("");let pe=ne.split(W);pe.length>1?Q(pe.slice(0,-1).join(","),pe[pe.length-1]):k(ne)},onKeyDown:he,onPaste:nt,onBlur:()=>{C(!1),I.trim()&&Q(I)}})]}),h&&S.map(ie=>(0,bt.jsx)("input",{type:"hidden",name:h,value:ie},ie)),(R||d!=null)&&(0,bt.jsxs)("div",{className:"ui-tagc__foot",children:[R&&(0,bt.jsx)("p",{className:"ui-tagc__message",id:L,"aria-live":$?"polite":void 0,children:R},$?"error":"hint"),d!=null&&(0,bt.jsxs)("span",{className:"ui-tagc__count","data-full":H||void 0,children:[S.length,"/",d]})]}),(0,bt.jsx)("span",{className:"ui-tagc__sr",id:_,role:"status",children:B})]})}var Tp=`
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
`;var $t=F(ue(),1),vt=F(U(),1);function ms({label:e,hint:t,error:a,optional:i=!1,counter:o=!1,minRows:r=3,maxRows:n=10,expandable:s=!1,expandedRows:c=16,expanded:l,onExpandedChange:u,onSubmitShortcut:d,className:p,inputClassName:m,id:h,value:v,defaultValue:f,onChange:g,onKeyDown:y,disabled:T,readOnly:w,maxLength:E,ref:L,"aria-describedby":_,...N}){let M=(0,$t.useId)(),S=h??`${M}-input`,I=`${M}-message`,k=`${M}-count`,b=(0,$t.useRef)(null),[A,O]=(0,$t.useState)(String(f??"")),C=v!=null?String(v):A,[P,D]=(0,$t.useState)(!1),B=s&&(l??P),[q,V]=(0,$t.useState)(!1),j=(0,$t.useRef)(0);(0,$t.useEffect)(()=>()=>window.clearTimeout(j.current),[]);let H=!!a||N["aria-invalid"]===!0||N["aria-invalid"]==="true",$=_o(a)?a:_o(t)?t:null,G=o&&typeof E=="number",R=e==null&&!N["aria-label"]&&!N["aria-labelledby"]&&typeof N.placeholder=="string"?N.placeholder:void 0,W=()=>{let Q=b.current;if(!Q)return;let te=getComputedStyle(Q),Y=parseFloat(te.lineHeight)||20,he=parseFloat(te.paddingTop)+parseFloat(te.paddingBottom),Xe=(B?Math.max(c,r):r)*Y+he,nt=(B?Math.max(c,n):Math.max(n,r))*Y+he,ie=Q.style.height;Q.style.height="auto";let ne=Q.scrollHeight,pe=Math.min(Math.max(ne,Xe),nt);Q.style.height=ie,Q.offsetHeight,Q.style.height=`${pe}px`,Q.style.overflowY=ne>nt+1?"auto":"hidden"};(0,$t.useLayoutEffect)(W,[C,B,r,n,c]),(0,$t.useEffect)(()=>{let Q=b.current;if(!Q||typeof ResizeObserver>"u")return;let te=Q.clientWidth,Y=new ResizeObserver(()=>{Q.clientWidth!==te&&(te=Q.clientWidth,W())}),he=window.matchMedia("(pointer: coarse)");return he.addEventListener("change",W),Y.observe(Q),()=>{Y.disconnect(),he.removeEventListener("change",W)}}),(0,$t.useEffect)(()=>{let Q=b.current?.form;if(!Q||v!==void 0)return;let te=()=>window.setTimeout(()=>O(b.current?.value??""));return Q.addEventListener("reset",te),()=>Q.removeEventListener("reset",te)},[v]);let ee=()=>{let Q=!B;V(!0),window.clearTimeout(j.current),j.current=window.setTimeout(()=>V(!1),320),l===void 0&&D(Q),u?.(Q)};return(0,vt.jsxs)("div",{className:["ui-tac",p].filter(Boolean).join(" "),"data-invalid":H||void 0,"data-disabled":T||void 0,"data-readonly":w||void 0,"data-expandable":s||void 0,children:[(0,vt.jsx)("style",{href:"ui-text-area-clean",precedence:"default",children:Lp}),e!=null&&(0,vt.jsxs)("div",{className:"ui-tac__head",children:[(0,vt.jsx)("label",{className:"ui-tac__label",htmlFor:S,children:e}),i&&(0,vt.jsx)("span",{className:"ui-tac__optional",children:x("aui.optional")})]}),(0,vt.jsxs)("div",{className:"ui-tac__box",children:[(0,vt.jsx)("textarea",{...N,ref:Q=>{b.current=Q,typeof L=="function"?L(Q):L&&(L.current=Q)},id:S,className:["ui-tac__input",m].filter(Boolean).join(" "),rows:r,value:v,defaultValue:f,disabled:T,readOnly:w,maxLength:E,dir:N.dir??"auto","aria-label":N["aria-label"]??R,"aria-invalid":H||void 0,"aria-describedby":[_,$?I:null,G?k:null].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":d?"Meta+Enter Control+Enter":N["aria-keyshortcuts"],"data-gliding":q||void 0,onChange:Q=>{v===void 0&&O(Q.target.value),g?.(Q)},onKeyDown:Q=>{d&&Q.key==="Enter"&&(Q.metaKey||Q.ctrlKey)&&!Q.nativeEvent.isComposing&&(Q.preventDefault(),d(Q.currentTarget.value)),y?.(Q)}}),s&&!T&&(0,vt.jsx)("button",{type:"button",className:"ui-tac__expand","aria-label":B?x("aui.lessRoom"):x("aui.moreRoom"),"aria-pressed":B,"aria-controls":S,onClick:ee,children:(0,vt.jsx)("span",{className:"ui-tac__swap",children:B?(0,vt.jsx)(Ap,{}):(0,vt.jsx)(Sp,{})},B?"less":"more")})]}),($||G)&&(0,vt.jsxs)("div",{className:"ui-tac__foot",children:[(0,vt.jsx)("p",{className:"ui-tac__message",id:I,dir:"auto","aria-live":_o(a)?"polite":void 0,children:$},_o(a)?"error":"hint"),G&&(0,vt.jsxs)("span",{className:"ui-tac__count",id:k,"data-full":C.length===E||void 0,"data-over":C.length>E||void 0,children:[C.length.toLocaleString(Ke()),"/",E.toLocaleString(Ke())]})]})]})}var _o=e=>e!=null&&typeof e!="boolean"&&e!=="";function Sp(){return(0,vt.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,vt.jsx)("path",{d:"M16.5 3h4.5v4.5M21 3l-6 6M7.5 21H3v-4.5M3 21l6-6"})})}function Ap(){return(0,vt.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,vt.jsx)("path",{d:"M14.5 5v4.5H19M14.5 9.5 20 4M9.5 19v-4.5H5M9.5 14.5 4 20"})})}var Lp=`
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
`;var va=F(ue(),1),Me=F(U(),1);function fs({label:e,hint:t,error:a,prefix:i,suffix:o,size:r="md",optional:n=!1,clearable:s=!1,copyable:c=!1,counter:l=!1,onClear:u,onKeyDown:d,className:p,inputClassName:m,id:h,type:v="text",value:f,defaultValue:g,onChange:y,disabled:T,readOnly:w,maxLength:E,ref:L,"aria-describedby":_,...N}){let M=(0,va.useId)(),S=h??`${M}-input`,I=`${M}-message`,k=`${M}-count`,b=(0,va.useRef)(null),[A,O]=(0,va.useState)(String(g??"")),C=f!=null?String(f):A,P=v==="password",[D,B]=(0,va.useState)(!1),[q,V]=(0,va.useState)(!1),j=(0,va.useRef)(0);(0,va.useEffect)(()=>()=>window.clearTimeout(j.current),[]);let H=!!a||N["aria-invalid"]===!0||N["aria-invalid"]==="true",$=wo(a)?a:wo(t)?t:null,G=l&&typeof E=="number",R=e==null&&!N["aria-label"]&&!N["aria-labelledby"]&&typeof N.placeholder=="string"?N.placeholder:void 0;(0,va.useEffect)(()=>{let Y=b.current?.form;if(!Y||f!==void 0)return;let he=()=>window.setTimeout(()=>O(b.current?.value??""));return Y.addEventListener("reset",he),()=>Y.removeEventListener("reset",he)},[f]);let W=s&&!T&&!w&&C.length>0,ee=Rp.includes(r)?r:"md",Q=()=>{let Y=b.current;Y&&(Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set?.call(Y,""),Y.dispatchEvent(new Event("input",{bubbles:!0})),Y.focus(),u?.())},te=async()=>{try{await navigator.clipboard.writeText(C)}catch{b.current?.select();return}V(!0),window.clearTimeout(j.current),j.current=window.setTimeout(()=>V(!1),1600)};return(0,Me.jsxs)("div",{className:["ui-tfc",p].filter(Boolean).join(" "),"data-size":ee,"data-invalid":H||void 0,"data-disabled":T||void 0,"data-readonly":w||void 0,children:[(0,Me.jsx)("style",{href:"ui-text-field-clean",precedence:"default",children:Fp}),e!=null&&(0,Me.jsxs)("div",{className:"ui-tfc__head",children:[(0,Me.jsx)("label",{className:"ui-tfc__label",htmlFor:S,children:e}),n&&(0,Me.jsx)("span",{className:"ui-tfc__optional",children:x("aui.optional")})]}),(0,Me.jsxs)("div",{className:"ui-tfc__box",onPointerDown:Y=>{Y.target===b.current||Y.target.closest("button")||(Y.preventDefault(),b.current?.focus())},children:[i!=null&&(0,Me.jsx)("span",{className:"ui-tfc__affix","data-side":"start",children:typeof i=="string"?(0,Me.jsx)("span",{className:"ui-tfc__affix-text",children:i}):i}),(0,Me.jsx)("input",{...N,ref:Y=>{b.current=Y,typeof L=="function"?L(Y):L&&(L.current=Y)},id:S,className:["ui-tfc__input",m].filter(Boolean).join(" "),type:P&&D?"text":v,value:f,defaultValue:g,disabled:T,readOnly:w,maxLength:E,"aria-label":N["aria-label"]??R,"aria-invalid":H||void 0,"aria-describedby":[_,$?I:null,G?k:null].filter(Boolean).join(" ")||void 0,dir:N.dir??"auto","data-revealed":P?D?"true":"false":void 0,onKeyDown:Y=>{Y.key==="Escape"&&W&&(Y.preventDefault(),Q()),d?.(Y)},onChange:Y=>{f===void 0&&O(Y.target.value),y?.(Y)}}),o!=null&&(0,Me.jsx)("span",{className:"ui-tfc__affix","data-side":"end",children:o}),W&&(0,Me.jsx)("button",{type:"button",className:"ui-tfc__action","aria-label":x("aui.clear"),tabIndex:-1,onClick:Q,children:(0,Me.jsx)(zp,{})}),P&&!T&&(0,Me.jsx)("button",{type:"button",className:"ui-tfc__action","aria-label":D?x("aui.hidePassword"):x("aui.showPassword"),"aria-pressed":D,onClick:()=>B(Y=>!Y),children:(0,Me.jsx)("span",{className:"ui-tfc__swap",children:D?(0,Me.jsx)(Ip,{}):(0,Me.jsx)(Pp,{})},D?"hide":"show")}),c&&(0,Me.jsx)("button",{type:"button",className:"ui-tfc__action","data-copied":q||void 0,"aria-label":q?x("aui.copied"):x("aui.copy"),onClick:te,disabled:T||!C,children:(0,Me.jsx)("span",{className:"ui-tfc__swap",children:q?(0,Me.jsx)(Bp,{}):(0,Me.jsx)(Dp,{})},q?"done":"copy")}),c&&(0,Me.jsx)("span",{className:"ui-tfc__sr",role:"status",children:q?x("aui.copied"):""})]}),($||G)&&(0,Me.jsxs)("div",{className:"ui-tfc__foot",children:[(0,Me.jsx)("p",{className:"ui-tfc__message",id:I,dir:"auto","aria-live":wo(a)?"polite":void 0,children:$},wo(a)?"error":"hint"),G&&(0,Me.jsxs)("span",{className:"ui-tfc__count",id:k,"data-full":C.length===E||void 0,"data-over":C.length>E||void 0,children:[C.length,"/",E]})]})]})}var Rp=["sm","md","lg"],wo=e=>e!=null&&typeof e!="boolean"&&e!=="";function zp(){return(0,Me.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"currentColor","aria-hidden":"true",children:(0,Me.jsx)("path",{d:"M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm3.53 12.22a.75.75 0 1 1-1.06 1.06L12 13.06l-2.47 2.47a.75.75 0 0 1-1.06-1.06L10.94 12 8.47 9.53a.75.75 0 0 1 1.06-1.06L12 10.94l2.47-2.47a.75.75 0 1 1 1.06 1.06L13.06 12l2.47 2.47Z"})})}function Pp(){return(0,Me.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,Me.jsx)("path",{d:"M21.544 11.045C21.848 11.471 22 11.685 22 12c0 .316-.152.529-.456.955C20.178 14.871 16.689 19 12 19c-4.69 0-8.178-4.13-9.544-6.045C2.152 12.529 2 12.315 2 12c0-.316.152-.529.456-.955C3.822 9.129 7.311 5 12 5c4.69 0 8.178 4.13 9.544 6.045Z"}),(0,Me.jsx)("path",{d:"M15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z"})]})}function Ip(){return(0,Me.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,Me.jsx)("path",{d:"M19.439 15.439c.996-.91 1.719-1.82 2.105-2.36.304-.426.456-.64.456-.955 0-.316-.152-.529-.456-.955C20.178 9.253 16.689 5.124 12 5.124c-.908 0-1.77.155-2.582.418M6.74 6.869c-2.09 1.267-3.6 3.083-4.284 4.04-.304.426-.456.64-.456.955 0 .316.152.529.456.955C3.822 14.735 7.311 18.864 12 18.864c2.008 0 3.786-.757 5.26-1.746"}),(0,Me.jsx)("path",{d:"M9.858 10a2.98 2.98 0 0 0-.858 2.124 3 3 0 0 0 5.124 2.12M3 3l18 18"})]})}function Dp(){return(0,Me.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,Me.jsx)("path",{d:"M9 15c0-2.828 0-4.243.879-5.121C10.757 9 12.172 9 15 9h1c2.828 0 4.243 0 5.121.879C22 10.757 22 12.172 22 15v1c0 2.828 0 4.243-.879 5.121C20.243 22 18.828 22 16 22h-1c-2.828 0-4.243 0-5.121-.879C9 20.243 9 18.828 9 16v-1Z"}),(0,Me.jsx)("path",{d:"M17 9c-.003-2.957-.047-4.489-.908-5.538a4 4 0 0 0-.554-.554C14.43 2 12.788 2 9.5 2c-3.287 0-4.931 0-6.038.908a4 4 0 0 0-.554.554C2 4.57 2 6.212 2 9.5c0 3.287 0 4.931.908 6.038a4 4 0 0 0 .554.554c1.05.86 2.58.906 5.538.908"})]})}function Bp(){return(0,Me.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Me.jsx)("path",{className:"ui-tfc__check",d:"M5 12.5 9.5 17 19 7",pathLength:1})})}var Fp=`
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
`;var st=F(ue(),1),Ta=F(U(),1),Hp=300,Op=120,Fa={current:null,warmUntil:0};function hs({content:e,shortcut:t,children:a,side:i="top",align:o="center",offset:r=10,delay:n=500,disabled:s,open:c,onOpenChange:l,className:u}){let d=(0,st.useId)(),p=`${d}-tip`,m=`${d}-keys`,h=(0,st.useRef)(null),v=(0,st.useRef)(null),f=(0,st.useRef)(0),g=(0,st.useRef)(!1),[y,T]=(0,st.useState)(!1),[w,E]=(0,st.useState)(!1),[L,_]=(0,st.useState)(!1),N=e==null||typeof e=="boolean"||e==="",M=!s&&!N&&(c??y),S=(0,st.useRef)(()=>{});S.current=B=>{window.clearTimeout(f.current),c===void 0&&T(B),B!==M&&l?.(B)};let I=(0,st.useRef)({close:()=>S.current(!1)}),k=B=>{window.clearTimeout(f.current);let q=h.current;if(s||N||g.current||!q||q.getAttribute("aria-expanded")==="true")return;let V=Fa.current&&Fa.current!==I.current||Date.now()<Fa.warmUntil;B||V?(E(!!V),S.current(!0)):f.current=window.setTimeout(()=>{E(!1),S.current(!0)},Math.max(0,n))},b=(B=!1)=>{window.clearTimeout(f.current),B?f.current=window.setTimeout(()=>S.current(!1),Op):S.current(!1)};if((0,st.useEffect)(()=>{if(!M)return;let B=I.current;Fa.current&&Fa.current!==B&&Fa.current.close(),Fa.current=B;let q=h.current,V=(q?.getAttribute("aria-label")||q?.textContent||"").trim();return _(typeof e=="string"&&e.trim()===V),()=>{Fa.current===B&&(Fa.current=null,Fa.warmUntil=Date.now()+Hp)}},[M]),(0,st.useEffect)(()=>()=>window.clearTimeout(f.current),[]),(0,st.useLayoutEffect)(()=>{let B=v.current;if(!M||!B)return;qp(B);let q=()=>{let j=h.current;j&&Wp(B,j,i,o,r)};q(),window.addEventListener("resize",q),window.addEventListener("scroll",q,!0);let V=typeof ResizeObserver>"u"?null:new ResizeObserver(q);return V?.observe(B),()=>{window.removeEventListener("resize",q),window.removeEventListener("scroll",q,!0),V?.disconnect(),$p(B)}},[M,i,o,r]),(0,st.useEffect)(()=>{if(!M)return;let B=q=>{q.key!=="Escape"||q.defaultPrevented||(q.preventDefault(),q.stopPropagation(),g.current=!0,S.current(!1))};return window.addEventListener("keydown",B,!0),()=>window.removeEventListener("keydown",B,!0)},[M]),!(0,st.isValidElement)(a))return(0,Ta.jsx)(Ta.Fragment,{children:a});let A=a.props,O=(B,q)=>A[B]?.(q),C=(B,q)=>V=>{O(B,V),V.defaultPrevented||q(V)},P=[A["aria-describedby"],M&&(L?t?m:null:p)].filter(Boolean).join(" ")||void 0,D=(0,st.cloneElement)(a,{ref:B=>{h.current=B;let q=A.ref;typeof q=="function"?q(B):q&&(q.current=B)},"aria-describedby":P,onPointerEnter:C("onPointerEnter",B=>{B.pointerType!=="touch"&&k(!1)}),onPointerLeave:C("onPointerLeave",B=>{g.current=!1,B.pointerType!=="touch"&&b(!0)}),onPointerDown:C("onPointerDown",()=>{g.current=!0,b()}),onClick:C("onClick",()=>{g.current=!0,b()}),onFocus:C("onFocus",B=>{let q=!0;try{q=B.currentTarget.matches(":focus-visible")}catch{}q&&k(!0)}),onBlur:C("onBlur",()=>{g.current=!1,b()})});return(0,Ta.jsxs)(Ta.Fragment,{children:[D,M&&(0,Ta.jsxs)("span",{ref:v,id:p,role:"tooltip",className:["ui-tipc",u].filter(Boolean).join(" "),popover:"manual","data-side":i,"data-instant":w||void 0,onPointerEnter:()=>window.clearTimeout(f.current),onPointerLeave:()=>b(!0),children:[(0,Ta.jsx)("style",{href:"ui-tooltip-clean",precedence:"default",children:Vp}),(0,Ta.jsx)("span",{className:"ui-tipc__text",dir:"auto",children:e}),t&&(0,Ta.jsx)("kbd",{className:"ui-tipc__keys",id:m,children:t})]})]})}function qp(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function $p(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function Wp(e,t,a,i,o){let n=t.getBoundingClientRect(),s=document.documentElement.clientWidth||window.innerWidth,c=window.innerHeight,l=e.offsetWidth,u=e.offsetHeight,d={bottom:c-n.bottom-o-8,top:n.top-o-8,right:s-n.right-o-8,left:n.left-o-8},p={top:"bottom",bottom:"top",left:"right",right:"left"},m=a;d[m]<(m==="top"||m==="bottom"?u:l)&&d[p[m]]>d[m]&&(m=p[m]),(m==="left"||m==="right")&&d[m]<l&&(m=d.top>=u||d.top>=d.bottom?"top":"bottom");let h=getComputedStyle(t).direction==="rtl",v=(m==="top"||m==="bottom")&&h&&i!=="center"?i==="start"?"end":"start":i,f,g;m==="top"||m==="bottom"?(f=m==="bottom"?n.bottom+o:n.top-o-u,g=v==="start"?n.left:v==="end"?n.right-l:n.left+n.width/2-l/2,g=Math.min(Math.max(8,g),s-8-l)):(g=m==="right"?n.right+o:n.left-o-l,f=v==="start"?n.top:v==="end"?n.bottom-u:n.top+n.height/2-u/2,f=Math.min(Math.max(8,f),Math.max(8,c-8-u))),e.style.top=`${Math.round(f)}px`,e.style.left=`${Math.round(g)}px`,e.dataset.side=m}var Vp=`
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
`;var Rt=F(ue(),1),Dt=F(U(),1);function gs({items:e,expanded:t,defaultExpanded:a,onExpandedChange:i,selected:o,defaultSelected:r=null,onSelect:n,guides:s=!0,emptyText:c=x("aui.empty"),"aria-label":l,"aria-labelledby":u,className:d}){let p=(0,Rt.useId)(),m=(0,Rt.useRef)(null),h=(0,Rt.useRef)(new Map),{roots:v,byId:f}=(0,Rt.useMemo)(()=>jp(e),[e]),[g,y]=(0,Rt.useState)(()=>Array.isArray(a)?a:[]),T=t!==void 0?Array.isArray(t)?t:[]:g,w=(0,Rt.useMemo)(()=>new Set(T.map(String)),[T]),[E,L]=(0,Rt.useState)(r),_=o!==void 0?o:E,[N,M]=(0,Rt.useState)(null),S=(0,Rt.useRef)(new Set),I=(0,Rt.useMemo)(()=>{let j=[],H=$=>{for(let G of $)j.push(G),G.kids&&w.has(G.id)&&H(G.kids)};return H(v),j},[v,w]),k=I.filter(j=>!j.node.disabled),b=(j,H)=>{if(w.has(j)===H)return;let $=H?[...T,j]:T.filter(G=>String(G)!==j);t===void 0&&y($),i?.($)},A=j=>{let H=j.filter(G=>!w.has(G));if(!H.length)return;let $=[...T,...H];t===void 0&&y($),i?.($)},O=j=>{j.node.disabled||(o===void 0&&L(j.id),n?.(j.id,j.node))},C=j=>{j&&h.current.get(j)?.focus()},P=(k.find(j=>j.id===N)??k.find(j=>j.id===_)??k[0])?.id;(0,Rt.useEffect)(()=>{let j=document.activeElement;if(!j||!m.current?.contains(j)||j.getAttribute("role")!=="treeitem")return;let H=j.dataset.id,$=new Set(I.map(G=>G.id));if(!(H&&$.has(H))){for(;H&&!$.has(H);)H=f.get(H)?.parent;H&&C(H)}},[I,f]);let D=(0,Rt.useRef)({text:"",at:0}),B=(j,H)=>{let $=Date.now(),G=D.current;G.text=$-G.at>700?j:G.text+j,G.at=$;let R=G.text.toLocaleLowerCase(),W=[...R].every(te=>te===R[0]),ee=W?R[0]:R,Q=W?H+1:H;for(let te=0;te<k.length;te++){let Y=k[(Q+te+k.length)%k.length];if(String(Y.node.label??"").trimStart().toLocaleLowerCase().startsWith(ee))return C(Y.id)}},q=j=>{let H=j.target;if(H.getAttribute("role")!=="treeitem"||j.ctrlKey||j.metaKey||j.altKey)return;let $=f.get(H.dataset.id??"");if(!$)return;let G=k.indexOf($),R=m.current?getComputedStyle(m.current).direction==="rtl":!1,W=R?"ArrowLeft":"ArrowRight",ee=R?"ArrowRight":"ArrowLeft",Q=$.kids!==null&&w.has($.id),te=!0;switch(j.key){case"ArrowDown":C(k[G+1]?.id);break;case"ArrowUp":C(G>0?k[G-1].id:void 0);break;case"Home":C(k[0]?.id);break;case"End":C(k[k.length-1]?.id);break;case W:$.kids&&!$.node.disabled&&(Q?C($.kids.find(Y=>!Y.node.disabled)?.id):b($.id,!0));break;case ee:Q?b($.id,!1):C($.parent??void 0);break;case"Enter":O($),$.kids&&!$.node.disabled&&b($.id,!Q);break;case" ":O($);break;case"*":{let Y=$.parent?f.get($.parent)?.kids??[]:v;A(Y.filter(he=>he.kids&&!he.node.disabled).map(he=>he.id));break}default:j.key.length===1&&/\S/.test(j.key)?B(j.key,G):te=!1}te&&j.preventDefault()},V=j=>j.map(H=>{let $=H.kids!==null,G=$&&w.has(H.id);G&&S.current.add(H.id);let R=!!H.node.disabled,W=`${p}-l${H.n}`,ee=`${p}-m${H.n}`,Q=G&&H.node.openIcon!=null?H.node.openIcon:H.node.icon;return(0,Dt.jsxs)("li",{ref:te=>{te?h.current.set(H.id,te):h.current.delete(H.id)},role:"treeitem",className:"ui-tvc__item","data-id":H.id,"aria-level":H.depth+1,"aria-posinset":H.pos,"aria-setsize":H.size,"aria-expanded":$?G:void 0,"aria-selected":H.id===_,"aria-disabled":R||void 0,"aria-labelledby":W,"aria-describedby":H.node.meta!=null?ee:void 0,tabIndex:H.id===P?0:-1,onFocus:te=>{te.target===te.currentTarget&&M(H.id)},children:[(0,Dt.jsxs)("div",{className:"ui-tvc__row",style:{"--ui-tvc-d":H.depth},onMouseDown:R?te=>te.preventDefault():void 0,onClick:()=>{R||(O(H),$&&b(H.id,!G))},children:[(0,Dt.jsx)("span",{className:"ui-tvc__chev","aria-hidden":"true",onClick:$?te=>{te.stopPropagation(),R||b(H.id,!G)}:void 0,children:$&&(0,Dt.jsx)(Up,{})}),Q!=null&&(0,Dt.jsx)("span",{className:"ui-tvc__icon","aria-hidden":"true",children:Q}),(0,Dt.jsx)("span",{className:"ui-tvc__label",id:W,dir:"auto",title:H.node.label,children:H.node.label}),H.node.meta!=null&&(0,Dt.jsx)("span",{className:"ui-tvc__meta",id:ee,dir:"auto",children:H.node.meta})]}),$&&(0,Dt.jsx)("div",{className:"ui-tvc__fold","data-open":G||void 0,children:(0,Dt.jsx)("ul",{role:"group",className:"ui-tvc__group",style:{"--ui-tvc-d":H.depth+1},children:(G||S.current.has(H.id))&&(H.kids.length?V(H.kids):(0,Dt.jsx)("li",{role:"none",className:"ui-tvc__empty",style:{"--ui-tvc-d":H.depth+1},children:c}))})})]},H.id)});return(0,Dt.jsxs)("ul",{ref:m,role:"tree","aria-label":l,"aria-labelledby":u,className:["ui-tvc",d].filter(Boolean).join(" "),"data-guides":s||void 0,onKeyDown:q,children:[(0,Dt.jsx)("style",{href:"ui-tree-view-clean",precedence:"default",children:Kp}),V(v)]})}function jp(e){let t=new Map,a=0,i=(o,r,n)=>{let s=[];for(let c of Array.isArray(o)?o:[]){if(!c||c.id==null)continue;let l=String(c.id);if(t.has(l))continue;let u={node:c,id:l,n:a++,depth:r,parent:n,pos:0,size:0,kids:null};t.set(l,u),s.push(u)}return s.forEach((c,l)=>{c.pos=l+1,c.size=s.length,c.kids=Array.isArray(c.node.children)?i(c.node.children,r+1,c.id):null}),s};return{roots:i(e,0,null),byId:t}}var Up=()=>(0,Dt.jsx)("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:(0,Dt.jsx)("path",{d:"M9 6c0 0 6 4.42 6 6s-6 6-6 6",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})}),Kp=`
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
`;var Ce=F(ue(),1);var at=F(ue(),1);var Xi=F(ue(),1);var Tn={duration:340,easing:"cubic-bezier(0.22, 1, 0.36, 1)"},bs=".ob-tabbar",Yp=["--safe-top","--safe-bottom","--topo"],ko=new WeakMap,Sn=e=>e.nodeType===1&&!e.hasAttribute("data-copia")&&(e.matches(bs)||!!e.querySelector(bs)),xs=e=>[...e.querySelectorAll(".ob-tab")],vs=e=>xs(e).findIndex(t=>t.getAttribute("aria-current")==="page");function ys(e,t){let a=[...e.children].find(Sn);if(!a)return 0;let i=t.flatMap(s=>s.target===e?[...s.removedNodes]:[]).find(Sn),o=t.find(s=>s.attributeName==="aria-current"&&s.oldValue==="page"&&a.contains(s.target)),r=i?vs(i):o?xs(a).indexOf(o.target):-1,n=vs(a);return r<0||n<0?0:Math.sign(n-r)*(getComputedStyle(e).direction==="rtl"?-1:1)}function _s(e,t,a,i,o,r){let n=e.clientWidth,s=ko.get(e),c=s?s.de*(1-(s.anda.effect.getComputedTiming().progress??1)):0,l=c+t*n,u=[];for(let{el:w,casa:E}of s?.fita??[])w.isConnected&&E!==t?u.push({el:w,casa:E-t}):w.remove();let d=e.cloneNode(!1),p=getComputedStyle(e);d.removeAttribute("id"),d.setAttribute("aria-hidden","true"),d.setAttribute("data-copia",""),d.inert=!0;for(let w of a.filter(E=>E.type==="attributes"&&E.target===e).reverse())w.oldValue===null?d.removeAttribute(w.attributeName):d.setAttribute(w.attributeName,w.oldValue);for(let w of Yp)p.getPropertyValue(w)&&d.style.setProperty(w,p.getPropertyValue(w));let m=i.map(r),h=r([...e.children].find(Sn));h.style.visibility="hidden",d.append(...m,h),e.append(d);for(let w of m)w.rolar();u.push({el:d,casa:-t});let v=w=>[{translate:l+w*n+"px 0"},{translate:w*n+"px 0"}];for(let w of u){for(let E of w.el.getAnimations())E.cancel();w.el.animate(v(w.casa),{...Tn,fill:"forwards"})}let f=o.map(w=>w.animate(v(0),Tn)),[g]=f,y={de:l,anda:g,fita:u};ko.set(e,y);let T=()=>{if(ko.get(e)===y){ko.delete(e);for(let w of u)w.el.remove();for(let w of f)w.finish()}};g.onfinish=T,setTimeout(T,Tn.duration*3)}var fe=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,ci=(e,t,a)=>typeof e?.animate=="function"?e.animate(t,a):null,No=".ui-dmc__panel, .ui-popc, .ui-tipc, .ui-bcrc__menu, .ob-menu, .ob-prompt",Mo=".ob-sheet, .ob-scrim",Ei=".ob-etapa",Ln="cubic-bezier(0.4, 0, 0.7, 0.4)",Ms="cubic-bezier(0.22, 1, 0.36, 1)",Gp=".ob-app, .ob-shell, .ob-shell__detail",Xp=No+", "+Mo+", "+Ei+", .ob-tabbar, .ob-doca, .ob-aba-grande, .ui-dlgc, style, script",ws={top:"0 4px",bottom:"0 -4px",left:"4px 0",right:"-4px 0"},Rn=new WeakMap;function Zi(e){let t=e.cloneNode(!0),a=[e,...e.querySelectorAll("*")],i=[t,...t.querySelectorAll("*")];a.forEach((o,r)=>{"value"in o&&o.localName!=="button"&&o.localName!=="li"&&(i[r].value=o.value),o.checked&&(i[r].checked=!0)}),t.rolar=()=>a.forEach((o,r)=>{Rn.get(o)&&(i[r].scrollTop=Rn.get(o))});for(let o of[t,...t.querySelectorAll("[id]")])o.removeAttribute("id");for(let o of t.querySelectorAll(".ob-traco :is(line, circle)"))o.style.stroke="currentColor";return t.setAttribute("aria-hidden","true"),t.setAttribute("data-copia",""),t.inert=!0,t}function Co(e,t,a,i=Ln){let o=ci(e,t,{duration:a,easing:i,fill:"forwards"}),r=()=>e.remove();if(!o)return r();o.onfinish=r,setTimeout(r,a*3)}function Zp(e,t){let a=Zi(e);t.appendChild(a),a.hasAttribute("popover")&&"showPopover"in a&&a.showPopover(),a.rolar(),Co(a,[{opacity:1,translate:"0 0",scale:1},{opacity:0,translate:ws[e.dataset.side]??ws.bottom,scale:.98}],e.matches(".ui-tipc")?110:160)}var Si=new WeakMap;function Qp(e,t){let a=Zi(e),i=e.matches(".ob-scrim");t.appendChild(a),a.rolar();let o=Si.get(e);Co(a,i?[{opacity:e.style.opacity||1},{opacity:0}]:[{translate:e.style.translate||"0 0"},{translate:"0 105%"}],o?.ms??(i?240:260),o?.curva)}function An(e,t){let a=Zi(e),i=a.querySelector(".ob-step"),o=(e.matches(Ei)?e:t).classList.contains("ob-touch");t.appendChild(a),a.rolar(),i&&(i.style.setProperty("animation","none","important"),o?ci(i,[{translate:"0 0"},{translate:"0 calc(100% + 48px)"}],{duration:260,easing:Ln,fill:"forwards"}):ci(i,[{opacity:1,scale:1},{opacity:0,scale:.98}],{duration:150,easing:"ease-in",fill:"forwards"}));for(let r of a.children)!r.matches(".ob-etapa__rola")&&!a.matches(".ob-etapa__rola")&&(r.style.animation="none",ci(r,[{opacity:1},{opacity:0}],{duration:o?240:180,easing:Ln,fill:"forwards"}));Co(a,[{visibility:"visible"},{visibility:"visible"}],o?260:180)}function Jp(e,t,a){let i=Zi(e);t.insertBefore(i,a&&a.parentNode===t?a:null);let o=i.offsetWidth,r=parseFloat(getComputedStyle(t).columnGap)||0;i.style.overflow="hidden",i.style.minWidth="0",Co(i,[{width:o+"px",opacity:1,scale:1},{opacity:0,offset:.6},{width:"0px",paddingInline:"0px",marginInlineEnd:-r+"px",opacity:0,scale:.9}],220)}var ks=e=>ci(e,e.matches(".ob-topo, .ob-appbar")?[{opacity:0},{opacity:1}]:[{opacity:0,translate:"0 12px"},{opacity:1,translate:"0 0"}],{duration:320,easing:Ms}),Ns=e=>e.nodeType===1&&!e.hasAttribute("data-copia")&&!e.matches(Xp);function em(e){let t=new Set;for(let a of new Set(e.filter(i=>i.type==="childList"&&i.target.isConnected&&i.target.matches?.(".ob-app:not([data-copia])")).map(i=>i.target))){let i=e.filter(c=>c.target===a),o=new Set(i.flatMap(c=>[...c.addedNodes])),r=i.flatMap(c=>[...c.removedNodes]).filter(c=>Ns(c)&&!c.isConnected&&!o.has(c)),n=[...o].filter(c=>Ns(c)&&c.parentNode===a),s=r.length&&n.length&&typeof a.animate=="function"?ys(a,e):0;s&&(_s(a,s,e,r,n,Zi),t.add(a))}return t}function tm(e){if(fe())return;let t=em(e),a=new Set(e.filter(o=>[...o.removedNodes].some(r=>r.nodeType===1&&!r.matches(No+", "+Mo)&&!r.hasAttribute("data-copia"))).map(o=>o.target)),i=e.some(o=>[...o.addedNodes].some(r=>r.nodeType===1&&r.matches(".ui-tipc[data-instant]")));for(let o of e){let r=o.target;if(r.isConnected){if(o.type==="attributes"){if(o.attributeName==="aria-selected"&&r.getAttribute("aria-selected")==="true"&&o.oldValue!=="true"&&r.matches(".ob-item"))for(let n of r.closest(".ob-shell")?.querySelector(".ob-shell__detail")?.children??[])n.getAnimations?.().length||ks(n);continue}if(a.has(r)&&!t.has(r)&&r.matches?.(Gp))for(let n of o.addedNodes)n.nodeType===1&&n.isConnected&&!n.hasAttribute("data-copia")&&!n.matches(No+", "+Mo+", .ob-tabbar, .ui-dlgc, style, script")&&ks(n);for(let n of o.removedNodes)n.nodeType!==1||n.isConnected||n.hasAttribute("data-copia")||(n.matches(No)?i&&n.matches(".ui-tipc")||Zp(n,r):n.matches(Mo)?Qp(n,r):n.matches(Ei)?An(n,r):n.querySelector(Ei)?An(n.querySelector(Ei),r):n.matches(".ob-etapa__rola")&&r.matches(Ei)?An(n,r):n.matches(".ui-tagc__chip")&&Jp(n,r,o.nextSibling));for(let n of o.addedNodes)n.nodeType!==1||n.localName!=="svg"||!n.isConnected||!r.closest("button")||r.closest(".ob-item, .ob-nav, .ob-conta")||e.some(s=>s.target===r&&[...s.removedNodes].some(c=>c.localName==="svg"))&&ci(n,[{opacity:0,scale:.5},{opacity:1,scale:1}],{duration:260,easing:Ms})}}}typeof MutationObserver=="function"&&typeof document=="object"&&!globalThis.__obMovimento&&(globalThis.__obMovimento=new MutationObserver(tm),globalThis.__obMovimento.observe(document,{childList:!0,subtree:!0,attributes:!0,attributeOldValue:!0,attributeFilter:["aria-selected","aria-current","data-rolou"]}),document.addEventListener("scroll",e=>{e.target!==document&&Rn.set(e.target,e.target.scrollTop)},{capture:!0,passive:!0}));function Qi(...e){let t=(0,Xi.useRef)(null),a=(0,Xi.useRef)(!0);return(0,Xi.useLayoutEffect)(()=>{if(a.current){a.current=!1;return}fe()||ci(t.current,[{opacity:0,filter:"blur(5px)"},{opacity:1,filter:"blur(0)"}],{duration:280,easing:"ease-out"})},e),t}function Ti(e,t=document.activeElement){if(typeof document.startViewTransition!="function"||document.visibilityState!=="visible"||fe())return e();let a=!1,i=()=>{a||(a=!0,e())};setTimeout(i,200);let o=document.documentElement,r=t&&t!==document.body&&t!==o?t.getBoundingClientRect():null;if(r?.width){let c=r.left+r.width/2,l=r.top+r.height/2;o.style.setProperty("--theme-x",c+"px"),o.style.setProperty("--theme-y",l+"px"),o.style.setProperty("--theme-r",Math.hypot(Math.max(c,innerWidth-c),Math.max(l,innerHeight-l))+"px"),o.dataset.themeCircling=""}else delete o.dataset.themeCircling;let n=document.startViewTransition(()=>(i(),new Promise(c=>setTimeout(c,30)))),s=Ti.vez=n;n.finished.catch(()=>{}).finally(()=>{Ti.vez===s&&delete o.dataset.themeCircling});for(let c of[n.ready,n.finished,n.updateCallbackDone])c.catch(()=>{})}var Be=F(U(),1),am=["sm","md","lg"],Eo=e=>e!=null&&typeof e!="boolean"&&e!=="",Cs=340,Es=240,im=360,Ts="cubic-bezier(0.3, 0.8, 0.3, 1)",Ss=24,Ji=8,om=300,nm=()=>(0,Be.jsx)("span",{className:"ui-selc__chevron","aria-hidden":"true",children:(0,Be.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:(0,Be.jsx)("path",{d:"m7 9.500 5 5 5-5"})})});function As({options:e,value:t,defaultValue:a=null,onChange:i,placeholder:o,label:r,hint:n,error:s,optional:c=!1,size:l="md",disabled:u=!1,name:d,required:p,id:m,className:h,"aria-label":v,ref:f}){re();let g=Array.isArray(e)?e:[],y=(0,at.useId)(),T=m??y+"-trigger",w=y+"-list",E=y+"-label",L=y+"-message",_=se=>y+"-option-"+se,N=o??x("aui.choose"),[M,S]=(0,at.useState)(a),I=t!==void 0?t:M,k=g.findIndex(se=>se.value===I),b=g[k]??null,[A,O]=(0,at.useState)(!1),[C,P]=(0,at.useState)(!1),[D,B]=(0,at.useState)(-1),[q,V]=(0,at.useState)(null),[j,H]=(0,at.useState)(null),[$,G]=(0,at.useState)(null),R=(0,at.useRef)(null),W=(0,at.useRef)(null),ee=(0,at.useRef)(null),Q=(0,at.useRef)({texto:"",em:0}),te=(0,at.useRef)(0),Y=(0,at.useRef)(null),he=!!s,Xe=Eo(s)?s:Eo(n)?n:null,nt=se=>se>=0&&se<g.length&&!g[se].disabled,ie=(se,be)=>{for(let ke=se+be;ke>=0&&ke<g.length;ke+=be)if(nt(ke))return ke;return se},ne=()=>ie(-1,1),pe=()=>{let se=ie(g.length,-1);return se===g.length?-1:se},Ze=()=>{u||!g.length||(clearTimeout(te.current),C&&(Y.current?.cancel(),V(null)),P(!1),B(nt(k)?k:ne()),O(!0))},Ct=()=>{Y.current&&(Y.current.onfinish=null),clearTimeout(te.current),O(!1),P(!1),V(null),G(null),H(null)},ze=(se=!0)=>{clearTimeout(te.current),se&&R.current?.focus({preventScroll:!0});let be=W.current;if(!be||fe())return Ct();P(!0);let ke=be.offsetHeight;Y.current?.cancel(),Y.current=be.animate([{height:ke+"px"},{height:R.current.offsetHeight+"px"}],{duration:Es,easing:Ts,fill:"forwards"}),Y.current.onfinish=Ct,te.current=setTimeout(Ct,Es*2.5)},Qe=se=>{if(!nt(se)||C)return;let be=g[se],ke=be.value!==I;if(t===void 0&&S(be.value),ke&&i?.(be.value,be),!!A){if(B(se),R.current?.focus({preventScroll:!0}),clearTimeout(te.current),!ke||fe())return ze();te.current=setTimeout(ze,im)}};(0,at.useEffect)(()=>()=>clearTimeout(te.current),[]);let It=(se=!1)=>{let be=R.current,ke=W.current;if(!be||!ke)return;let K=be.currentCSSZoom??1,ae=be.closest("[data-janela]")?.getBoundingClientRect(),le=_i=>({top:_i.top/K,bottom:_i.bottom/K,left:_i.left/K,right:_i.right/K}),ve={...le(be.getBoundingClientRect()),width:be.offsetWidth,height:be.offsetHeight},Fe=le({top:Math.max(0,ae?.top??0),bottom:Math.min(window.innerHeight,ae?.bottom??1/0),left:Math.max(0,ae?.left??0),right:Math.min(window.innerWidth,ae?.right??1/0)}),wt=ve.height+ee.current.scrollHeight,za=Fe.bottom-ve.top-Ji,ni=ve.bottom-Fe.top-Ji,xi=za<Math.min(wt,ve.height+160)&&ni>za,yi=Math.max(ve.width,180),Mr=Math.min(wt,ve.height+om,Math.max(ve.height+120,xi?ni:za));V(_i=>({sobe:xi,width:yi,height:Mr,rosto:ve.height,rolavel:wt>Mr+1&&(se||fe()||!!_i?.rolavel),left:Math.max(Fe.left+Ji,ve.left+yi<=Fe.right-Ji?ve.left:Math.min(ve.right,Fe.right-Ji)-yi),...xi?{bottom:window.innerHeight/K-ve.bottom}:{top:ve.top}}))};(0,at.useLayoutEffect)(()=>{if(!A||C)return;let se=W.current;se&&"showPopover"in se&&!se.matches(":popover-open")&&se.showPopover(),It();let be=ke=>{ke?.target instanceof Node&&se?.contains(ke.target)||It()};return window.addEventListener("resize",be),window.addEventListener("scroll",be,!0),()=>{window.removeEventListener("resize",be),window.removeEventListener("scroll",be,!0)}},[A,C]);let Ut=!!q;(0,at.useLayoutEffect)(()=>{if(!A||!Ut||fe())return;Y.current=W.current.animate([{height:q.rosto+"px"},{height:q.height+"px"}],{duration:Cs,easing:Ts});let se=setTimeout(()=>It(!0),Cs);return()=>clearTimeout(se)},[A,Ut]),(0,at.useEffect)(()=>{if(!A)return;let se=be=>{!R.current?.contains(be.target)&&!W.current?.contains(be.target)&&ze(!1)};return document.addEventListener("pointerdown",se,!0),()=>document.removeEventListener("pointerdown",se,!0)},[A]),(0,at.useLayoutEffect)(()=>{if(!A)return;let se=le=>ee.current?.querySelector(`[data-index="${le}"]`),be=se(k),ke=se(D);be&&H(be.offsetTop+(be.offsetHeight-Ss)/2),G(ke?{top:ke.offsetTop,height:ke.offsetHeight}:null);let K=ee.current,ae=q?q.height-q.rosto:0;ke&&ae&&(ke.offsetTop<K.scrollTop?K.scrollTop=ke.offsetTop-2:ke.offsetTop+ke.offsetHeight>K.scrollTop+ae&&(K.scrollTop=ke.offsetTop+ke.offsetHeight-ae+10))},[A,Ut,D,k]);let Kt=se=>{let be=Date.now(),ke=Q.current;ke.texto=be-ke.em>700?se:ke.texto+se,ke.em=be;let K=ke.texto.toLowerCase(),ae=A?D:k,le=g.length;for(let ve=0;ve<le;ve++){let Fe=(ve+ae+(K.length===1?1:0)+le)%le;if(nt(Fe)&&String(g[Fe].label).toLowerCase().startsWith(K))return A?B(Fe):Qe(Fe)}},oi=se=>{if(u)return;let be=se.key.length===1&&!se.metaKey&&!se.ctrlKey&&!se.altKey;if(!A||C){["ArrowDown","ArrowUp","Enter"," "].includes(se.key)?(se.preventDefault(),Ze()):be&&Kt(se.key);return}let ke={ArrowDown:()=>B(K=>ie(K,1)),ArrowUp:()=>B(K=>ie(K,-1)),Home:()=>B(ne()),PageUp:()=>B(ne()),End:()=>B(pe()),PageDown:()=>B(pe()),Enter:()=>Qe(D),Escape:()=>{se.stopPropagation(),ze()}}[se.key];ke?(se.preventDefault(),ke()):se.key===" "?(se.preventDefault(),Date.now()-Q.current.em<700?Kt(" "):Qe(D)):se.key==="Tab"?ze(!1):be&&Kt(se.key)},Ra=(0,Be.jsxs)(Be.Fragment,{children:[b?.icon&&(0,Be.jsx)("span",{className:"ui-selc__icon","aria-hidden":"true",children:b.icon}),(0,Be.jsx)("span",{className:"ui-selc__value","data-empty":b?void 0:"",title:typeof b?.label=="string"?b.label:void 0,children:b?b.label:N}),(0,Be.jsx)(nm,{})]});return(0,Be.jsxs)("div",{className:["ui-selc",h].filter(Boolean).join(" "),"data-size":am.includes(l)?l:"md","data-open":A&&!C||void 0,"data-invalid":he||void 0,"data-disabled":u||void 0,children:[r!=null&&(0,Be.jsxs)("div",{className:"ui-selc__head",children:[(0,Be.jsx)("label",{className:"ui-selc__label",id:E,htmlFor:T,children:r}),c&&(0,Be.jsx)("span",{className:"ui-selc__optional",children:x("aui.optional")})]}),(0,Be.jsx)("button",{ref:se=>{R.current=se,typeof f=="function"?f(se):f&&(f.current=se)},id:T,type:"button",className:"ui-selc__trigger",role:"combobox","aria-haspopup":"listbox","aria-expanded":A&&!C,"aria-controls":w,"aria-activedescendant":A&&D>=0?_(D):void 0,"aria-label":v,"aria-labelledby":v?void 0:r!=null?E+" "+T:void 0,"aria-describedby":Xe?L:void 0,"aria-invalid":he||void 0,"aria-required":p||void 0,disabled:u,onClick:()=>A&&!C?ze():Ze(),onKeyDown:oi,children:Ra}),d&&(0,Be.jsx)("input",{type:"hidden",name:d,value:I??""}),A&&(0,Be.jsxs)("div",{ref:W,className:"ui-selc__list",popover:"manual","data-up":q?.sobe||void 0,"data-saindo":C||void 0,"data-rolavel":q?.rolavel&&!C||void 0,style:q?{top:q.top,bottom:q.bottom,left:q.left,width:q.width,height:q.height}:{visibility:"hidden"},onPointerDown:se=>se.preventDefault(),children:[(0,Be.jsx)("div",{className:"ui-selc__rosto","aria-hidden":"true",style:{height:q?.rosto},onClick:()=>ze(),children:Ra}),(0,Be.jsx)("div",{ref:ee,className:"ui-selc__rola",id:w,role:"listbox","aria-labelledby":r!=null?E:void 0,"aria-label":r==null?v??N:void 0,children:(0,Be.jsxs)("span",{className:"ui-selc__corpo",role:"presentation",children:[(0,Be.jsx)("span",{className:"ui-selc__trilho","aria-hidden":"true"}),(0,Be.jsx)("span",{className:"ui-selc__marca","aria-hidden":"true","data-fora":j===null||k<0||void 0,style:{height:Ss,transform:`translateY(${j??0}px)`}}),$&&(0,Be.jsx)("span",{className:"ui-selc__glow","aria-hidden":"true",style:{transform:`translateY(${$.top}px)`,height:$.height}}),g.map((se,be)=>(0,Be.jsxs)("span",{id:_(be),className:"ui-selc__option",role:"option","data-index":be,"aria-selected":be===k,"aria-disabled":se.disabled||void 0,onPointerMove:()=>nt(be)&&!C&&be!==D&&B(be),onClick:()=>Qe(be),children:[se.icon&&(0,Be.jsx)("span",{className:"ui-selc__icon","aria-hidden":"true",children:se.icon}),(0,Be.jsxs)("span",{className:"ui-selc__text",children:[(0,Be.jsx)("span",{className:"ui-selc__option-label",children:se.label}),se.description&&(0,Be.jsx)("span",{className:"ui-selc__option-hint",children:se.description})]})]},se.value))]})})]}),Xe&&(0,Be.jsx)("p",{className:"ui-selc__message",id:L,"aria-live":Eo(s)?"polite":void 0,children:Xe},Eo(s)?"error":"hint")]})}var Wt=F(ue(),1);var Zt=F(U(),1),Va=10,Wa=12,Ls=13,rm=620,Ai=(e,t,a)=>e+(t-e)*a,Sa=(e,t,a)=>Math.min(a,Math.max(t,e)),sm=e=>1-(1-e)**4;function cm(e,t,a){let i=e.length,o=[];for(let r=0;r<i;r++){let n=r?Wa+Va:0,s=0,c=0;for(;r+s<i&&(!s||c+e[r+s]+s*Va<=t-n-(r+s+1<i?Wa+Va:0));)c+=e[r+s++];let l=r+s>=i,u=(t-n-(l?0:Wa+Va)-c-(s-1)*Va)/s,d=n,p=e.map((m,h)=>{if(h<r)return{x:0,w:Wa,h:Wa,s:h===r-1?1:0};if(h>=r+s)return{x:t-Wa,w:Wa,h:Wa,s:h===r+s?1:0};let v={x:d,w:m+u,h:a,s:1};return d+=v.w+Va,v});if(o.push(Object.assign(p,{n:s})),l)break}return o}function um({options:e,current:t,onPick:a,size:i,kind:o,disabled:r,className:n,aoCaber:s,...c}){let l=(0,Wt.useRef)(null),u=(0,Wt.useRef)(null);u.current??(u.current={p:0,alvo:0,L:[],nat:[],W:0,H:0,anim:0,roda:0,dedo:null,arrastou:!1});let d=e.findIndex(_=>_.value===t),p=(0,Wt.useRef)(null);p.current={options:e,ativo:d,onPick:a,aoCaber:s};let m=()=>[...l.current.querySelectorAll(":scope > .ob-fil__opt")],h=()=>u.current.L.length-1,v=()=>{let{L:_,nat:N,W:M,H:S,p:I}=u.current,k=M-2*(Wa+Va);if(!_.length)return;let b=Sa(I,0,h()),A=Math.floor(b),O=Math.min(h(),A+1),C=b-A,P=I<0?-I*26:I>h()?(h()-I)*26:0;m().forEach((D,B)=>{let q=_[A][B],V=_[O][B];if(!q||!V)return;let j=Ai(q.w,V.w,C),H=Ai(q.h,V.h,C),$=Ai(q.s,V.s,C),G=Sa(j/N[B],0,1),R=D.firstElementChild,W=Sa(j/Math.min(N[B],k),0,1);D.style.width=`${j}px`,D.style.height=`${H}px`,D.style.transform=`translate(${Ai(q.x,V.x,C)+P}px, ${(S-H)/2}px) scale(${$})`,D.style.opacity=$<.02?"0":"1",D.style.pointerEvents=$<.5?"none":"",D.toggleAttribute("data-bolinha",W<.5),R.style.transform=`translate(-50%, -50%) scale(${G})`,R.style.opacity=Sa((W-.5)/.4,0,1)})},f=(_,N)=>{let M=u.current,S=M.p,I=performance.now();if(M.alvo=Sa(_,0,h()),cancelAnimationFrame(M.anim),N||fe()||S===M.alvo){M.p=M.alvo,v();return}let k=b=>{let A=Sa((b-I)/rm,0,1);M.p=Ai(S,M.alvo,sm(A)),v(),A<1&&(M.anim=requestAnimationFrame(k))};M.anim=requestAnimationFrame(k)},g=(_,N)=>{let M=u.current,S=Math.round(M.alvo),I=M.L[S]?.n??1;if(_<0)return f(S,N);let k=Sa(_-1,0,h()),b=_<k+(M.L[k]?.n??1);f(_>S&&_<S+I-1?S:b?k:_,N)};(0,Wt.useLayoutEffect)(()=>{let _=l.current,N=u.current,M=()=>{let k=_.clientWidth,b=_.clientHeight,A=m().map(P=>P.firstElementChild.offsetWidth+2*Ls);if(!k||!A.length)return;let O=parseFloat(getComputedStyle(_).getPropertyValue("--ob-fil-px"))||14;if(A.reduce((P,D)=>P+D-2*Ls+2*O,0)+(A.length-1)*Va<=k)return p.current.aoCaber();if(k===N.W&&b===N.H&&A.join()===N.nat.join())return;let C=!N.L.length;Object.assign(N,{W:k,H:b,nat:A,L:cm(A,k,b)}),N.alvo=Sa(Math.round(N.alvo),0,h()),C?g(p.current.ativo,!0):f(N.alvo,!0)};M();let S=0,I=new ResizeObserver(()=>{cancelAnimationFrame(S),S=requestAnimationFrame(M)});return I.observe(_),m().forEach(k=>I.observe(k.firstElementChild)),()=>{I.disconnect(),cancelAnimationFrame(S),cancelAnimationFrame(N.anim),clearTimeout(N.roda)}},[e.map(_=>_.value).join(`
`)]);let y=(0,Wt.useRef)(t);(0,Wt.useLayoutEffect)(()=>{y.current!==t&&(y.current=t,g(d),l.current.contains(document.activeElement)&&m()[d]?.focus({preventScroll:!0}))},[t]),(0,Wt.useEffect)(()=>{let _=l.current,N=u.current,M=()=>{let A=Sa(Math.floor(N.p),0,h());return(N.L[A]?.[A]?.w??90)+Va},S=A=>{N.arrastou=!1,!(A.button||r)&&(N.dedo={id:A.pointerId,x:A.clientX,u:A.clientX,t:A.timeStamp,v:0,anda:!1})},I=A=>{let O=N.dedo;if(!O||O.id!==A.pointerId)return;if(!O.anda){if(Math.abs(A.clientX-O.x)<6)return;O.anda=N.arrastou=!0,O.u=A.clientX,cancelAnimationFrame(N.anim);try{_.setPointerCapture(O.id)}catch{}}let C=A.clientX-O.u,P=N.p<0||N.p>h();O.v=Ai(O.v,C/Math.max(1,A.timeStamp-O.t),.5),O.u=A.clientX,O.t=A.timeStamp,N.p=Sa(N.p-C/M()/(P?3:1),-.7,h()+.7),v()},k=A=>{let O=N.dedo;!O||O.id!==A.pointerId||(N.dedo=null,O.anda&&f(Math.round(N.p-(A.timeStamp-O.t>80?0:O.v*2.2))))},b=A=>{let O=Math.abs(A.deltaX)>Math.abs(A.deltaY)?A.deltaX:A.shiftKey?A.deltaY:0;!O||r||(A.preventDefault(),cancelAnimationFrame(N.anim),N.p=Sa(N.p+O/M(),-.3,h()+.3),v(),clearTimeout(N.roda),N.roda=setTimeout(()=>f(Math.round(N.p)),130))};return _.addEventListener("pointerdown",S),_.addEventListener("pointermove",I),_.addEventListener("pointerup",k),_.addEventListener("pointercancel",k),_.addEventListener("wheel",b,{passive:!1}),()=>{_.removeEventListener("pointerdown",S),_.removeEventListener("pointermove",I),_.removeEventListener("pointerup",k),_.removeEventListener("pointercancel",k),_.removeEventListener("wheel",b)}},[r]);let T=(_,N)=>{if(!u.current.arrastou){if(_.detail&&_.currentTarget.hasAttribute("data-bolinha")){let M=Math.round(u.current.alvo),S=u.current.L[M].n;return f(N<M?M-S:M+Math.max(1,S-1))}a(e[N])}},w=_=>{let N=e.filter(b=>!b.disabled),M=N.findIndex(b=>b.value===t),S=N.length;if(!S||r)return;let I={ArrowRight:1,ArrowLeft:-1,...o==="tabs"?{}:{ArrowDown:1,ArrowUp:-1}}[_.key],k=I?N[(M+I+S)%S]:_.key==="Home"?N[0]:_.key==="End"?N[S-1]:null;k&&(_.preventDefault(),k.value===t?g(d):a(k),m()[e.indexOf(k)]?.focus({preventScroll:!0}))},E=o==="tabs",L=d>=0?d:e.findIndex(_=>!_.disabled);return(0,Zt.jsx)("div",{ref:l,className:["ob-fil",n].filter(Boolean).join(" "),"data-size":i,"data-disabled":r||void 0,role:E?"tablist":"radiogroup","aria-disabled":r||void 0,onKeyDown:w,...c,children:e.map((_,N)=>(0,Zt.jsx)("button",{type:"button",className:"ob-fil__opt",role:E?"tab":"radio","aria-checked":E?void 0:N===d,"aria-selected":E?N===d:void 0,"aria-controls":E?_.controls:void 0,"aria-label":_.ariaLabel,"data-active":N===d||void 0,disabled:_.disabled||r,tabIndex:N===L?0:-1,onClick:M=>T(M,N),onFocus:M=>M.currentTarget.matches(":focus-visible")&&g(N),children:(0,Zt.jsxs)("span",{className:"ob-fil__txt",children:[_.icon,(_.label??!_.icon)!==!1&&(0,Zt.jsx)("span",{className:"ob-fil__nome",children:_.label??String(_.value)}),_.count!=null&&_.count!==""&&(0,Zt.jsx)("small",{children:_.count}),_.badge]})},String(_.value)))})}function Li(e){let{options:t,value:a,defaultValue:i,onChange:o,variant:r,fullWidth:n,size:s="md",kind:c="radio",disabled:l=!1,className:u}=e,d=!n&&r!=="tray"&&r!=="underline",p=(Array.isArray(t)?t:[]).filter((w,E,L)=>w&&w.value!=null&&L.findIndex(_=>_&&_.value===w.value)===E),[m,h]=(0,Wt.useState)(()=>i??p.find(w=>!w.disabled)?.value),[v,f]=(0,Wt.useState)(!1),g=(0,Wt.useRef)(null),y=a!==void 0?a:m,T=w=>{w!==y&&(a===void 0&&h(w),o?.(w))};return(0,Wt.useLayoutEffect)(()=>{if(!d||v)return;let w=g.current?.previousElementSibling?.querySelector?.(".ui-segc__scroller");if(!w)return;let E=()=>{w.clientWidth&&w.scrollWidth>w.clientWidth+1&&f(!0)};E();let L=new ResizeObserver(E);return L.observe(w),L.observe(w.firstElementChild),()=>L.disconnect()}),d?v?(0,Zt.jsx)(um,{options:p,current:y,onPick:w=>!w.disabled&&T(w.value),size:s,kind:c,disabled:l,className:u,"aria-label":e["aria-label"],"aria-labelledby":e["aria-labelledby"],aoCaber:()=>f(!1)}):(0,Zt.jsxs)(Zt.Fragment,{children:[(0,Zt.jsx)(Mn,{...e,value:y,onChange:T}),(0,Zt.jsx)("i",{ref:g,hidden:!0})]}):(0,Zt.jsx)(Mn,{...e})}var li=F(ue(),1),ui=F(U(),1);function zs(e){let{items:t,size:a="md",variant:i="buttons",disabled:o=!1,"aria-label":r,"aria-labelledby":n,className:s}=e,c=e.type==="single",l=(0,li.useMemo)(()=>{let _=new Set;return(Array.isArray(t)?t:[]).filter(N=>!N||N.value==null||_.has(String(N.value))?!1:(_.add(String(N.value)),!0))},[t]),u=a==="sm"||a==="lg"?a:"md",d=i==="tray"?"tray":"buttons",[p,m]=(0,li.useState)(()=>Rs(e.defaultValue)),h=e.value!==void 0,v=h?Rs(e.value):p,f=(0,li.useRef)(null),[g,y]=(0,li.useState)(null),T=_=>{let N=l.find(I=>I.value===_);if(!N||N.disabled||o)return;let M=v.includes(_),S=c?M?[]:[_]:l.map(I=>I.value).filter(I=>I===_?!M:v.includes(I));h||m(S),e.type==="single"?e.onChange?.(S[0]??null):e.onChange?.(S)},w=l.filter(_=>!_.disabled&&!o),E=w.find(_=>_.value===g)?.value??w.find(_=>v.includes(_.value))?.value??w[0]?.value,L=_=>{if(!w.length||_.altKey||_.ctrlKey||_.metaKey)return;let N=Array.from(f.current?.querySelectorAll(":scope > .ui-tglc__item:not(:disabled)")??[]),M=N.indexOf(document.activeElement);if(M<0)return;let S=f.current?getComputedStyle(f.current).direction==="rtl":!1,I=S?"ArrowLeft":"ArrowRight",k=S?"ArrowRight":"ArrowLeft",b=-1;_.key===I||_.key==="ArrowDown"?b=(M+1)%N.length:_.key===k||_.key==="ArrowUp"?b=(M-1+N.length)%N.length:_.key==="Home"?b=0:_.key==="End"&&(b=N.length-1),!(b<0)&&(_.preventDefault(),N[b].focus())};return(0,ui.jsxs)("div",{ref:f,role:"group","aria-label":r,"aria-labelledby":n,"aria-disabled":o||void 0,className:["ui-tglc",s].filter(Boolean).join(" "),"data-size":u,"data-variant":d,"data-disabled":o||void 0,onKeyDown:L,children:[(0,ui.jsx)("style",{href:"ui-toggle-group-clean",precedence:"default",children:lm}),l.map(_=>{let N=v.includes(_.value),M=_.label??(_.icon?null:String(_.value)),S=M==null;return(0,ui.jsxs)("button",{type:"button",className:"ui-tglc__item","aria-pressed":N,"aria-label":_.ariaLabel,title:S?_.ariaLabel:void 0,"data-icon-only":S||void 0,disabled:_.disabled||o,tabIndex:_.value===E?0:-1,onFocus:()=>y(_.value),onClick:()=>T(_.value),children:[_.icon!=null&&(0,ui.jsx)("span",{className:"ui-tglc__icon","aria-hidden":"true",children:_.icon}),M!=null&&(0,ui.jsx)("span",{className:"ui-tglc__label",dir:"auto",children:M})]},String(_.value))})]})}function Rs(e){return Array.isArray(e)?e.filter(t=>t!=null):e==null?[]:[e]}var lm=`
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
`;var eo="http://www.w3.org/2000/svg",Pn=(e,t,a,i)=>o=>{if(o<=0)return 0;if(o>=1)return 1;let r=0,n=1,s=o;for(let c=0;c<22;c++)s=(r+n)/2,3*(1-s)**2*s*e+3*(1-s)*s*s*a+s**3<o?r=s:n=s;return 3*(1-s)**2*s*t+3*(1-s)*s*s*i+s**3},dm=[Pn(.4,.1,.2,1),.7],pm=[Pn(.5,0,.2,1),.7],mm=[Pn(.4,0,.5,1),.55],Ps=[dm,pm,mm],To={repouso:{comp:.18,giro:.1},espera:{comp:.27,giro:1/.6}},fm=.5,zn={menor:90,maior:170,passo:1.1},hm=.15,gm=.45,bm=0,Is=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,vm=e=>(1-(1-Math.min(1,e))**3)/3;function aa(e,t,{direto:a=!1,prende:i=!1,chapado:o=!1,comeco:r=0,ritmo:n=[1,1,1]}={}){let s=[],c=e.map(b=>{let A=document.createElementNS(eo,"svg"),O=document.createElementNS(eo,t().raio?"circle":"line");if(A.setAttribute("class","ob-traco"),A.setAttribute("aria-hidden","true"),A.setAttribute("focusable","false"),!o){let C=document.createElementNS(eo,"linearGradient"),P="ob-luz-"+ ++bm,D=!!t().raio;C.id=P,C.setAttribute("gradientUnits","userSpaceOnUse"),D||C.setAttribute("spreadMethod","repeat");for(let q=0;q<=12;q++){let V=q/12,j=D?(2*V-1)**2:Math.cos(Math.PI*V)**2,H=document.createElementNS(eo,"stop");H.setAttribute("offset",V.toFixed(4)),H.setAttribute("stop-color","currentColor"),H.falta=(1-fm)*(1-j),C.append(H)}let B=document.createElementNS(eo,"defs");B.append(C),A.append(B),O.style.stroke=`url(#${P})`,s.push(C)}return A.append(O),b.append(A),O}),l=0,u=0,d=0,p=null,m="",h=0,v=0,f=0,g=0,y=0,T=0,w=-1,E=0,L=()=>!o&&(!!To[m]&&!Is()||E>0),_=()=>!o&&(E>0||T!==(L()?1:0)),N=()=>{let b=t();T!==w&&(w=T,s.forEach(A=>[...A.children].forEach(O=>O.setAttribute("stop-opacity",(1-T*O.falta).toFixed(3))))),c.forEach((A,O)=>{let C=Math.max(0,Math.min(1,u*c.length-O));if(A.style.visibility=C<.004?"hidden":"visible",A.setAttribute("stroke-width",b.grosso),b.raio){let P=b.centro,D=2*Math.PI*b.raio;if(A.setAttribute("cx",P),A.setAttribute("cy",P),A.setAttribute("r",b.raio),A.setAttribute("transform",`rotate(${(l%1*360-90+r).toFixed(2)} ${P} ${P})`),s[O]){let B=b.raio*Math.SQRT1_2;s[O].setAttribute("x1",P-B),s[O].setAttribute("y1",P+B),s[O].setAttribute("x2",P+B),s[O].setAttribute("y2",P-B),s[O].setAttribute("gradientTransform",`rotate(${(90-l%1*360).toFixed(2)} ${P} ${P})`)}C>.9995?A.removeAttribute("stroke-dasharray"):A.setAttribute("stroke-dasharray",(C*D).toFixed(2)+" "+D.toFixed(2))}else{if(s[O]){let B=b.comprimento+4,q=Math.max(zn.menor,Math.min(zn.maior,B*c.length/2));s[O].setAttribute("x1",0),s[O].setAttribute("x2",q),s[O].setAttribute("y1",0),s[O].setAttribute("y2",0),s[O].setAttribute("gradientTransform",`translate(${(y*q-O*B).toFixed(2)} 0)`)}let P=b.borda,D=b.fim??P;A.setAttribute("y1",b.alto/2),A.setAttribute("y2",b.alto/2),A.setAttribute("x1",P),A.setAttribute("x2",(P+Math.max(.01,(b.comprimento-D-P)*C+(b.fim?(D-P)*(1-C):0))).toFixed(2))}})},M=b=>{let{de:A,para:O,curva:C,dura:P}=p,D=b/P,B=C(D);if(u=A.comp+(O.comp-A.comp)*B,O.giro){let q=A.comp?Math.min(1,b/.3):1;d=A.giro+(O.giro-A.giro)*q}else{let q=A.giro*P;l=A.ini+q*vm(D)+(O.ini-A.ini-q/3)*B,d=D>=1?0:A.giro*(1-Math.min(1,D))**2}},S=()=>{h||(f=0,h=requestAnimationFrame(k))},I=()=>{if(clearTimeout(v),p){let b=p.para;u=b.comp,l=b.giro?0:b.ini,d=0}l%=1,p=null,N(),_()&&S()},k=b=>{h=0,g++;let A=f?Math.min(.1,(b-f)/1e3):0;if(f=b,p&&(p.s+=A,M(p.s),p.s>=Math.max(p.dura,.3))){let O=p.para;if(!O.giro)return I();p=null,d=O.giro}d&&(!p||p.para.giro)&&(l+=d*A),_()&&(E=Math.max(0,E-A),y=(y+zn.passo*A)%1,T=L()?Math.min(1,T+A/hm):Math.max(0,T-A/gm)),N(),(p||d||_())&&(h=requestAnimationFrame(k))};return{desenha:N,vai(b){if(b===m)return;m=b;let A=b==="cheio"?1:b==="nada"?0:To[b]?.comp??Math.max(0,Math.min(1,b)),O=A<u?2:To[b]?0:1,C=Ps[O][0],P=Ps[O][1]*n[O],D=l+d*P/3,B={comp:A,giro:To[b]?.giro??0,ini:b==="nada"||i?D:Math.ceil(D-1e-6)};if(p={de:{ini:l,comp:u,giro:d},para:B,curva:C,dura:P,s:0},Is()||document.hidden)return E=0,T=L()?1:0,I();if(E=a?.35:P,a)return I();S();let q=g;clearTimeout(v),v=setTimeout(()=>{g===q&&(E=0,T=L()?1:0,I())},600)},fim(){cancelAnimationFrame(h),clearTimeout(v),c.forEach(b=>b.parentNode.remove())}}}var xa=F(ue(),1);var ja=F(ue(),1);var In=700;function Za(e,t,a,i){let o=(0,ja.useRef)(null);(0,ja.useLayoutEffect)(()=>{let r=e.current,n=o.current=aa([r],()=>a(r),{prende:!0,...i}),s=new ResizeObserver(()=>n.desenha());return s.observe(r),()=>{s.disconnect(),n.fim(),o.current=null}},[]),(0,ja.useLayoutEffect)(()=>{o.current?.vai(t)},[t])}function Ri(e){let[t,a]=(0,ja.useState)(e),i=(0,ja.useRef)(e);return(0,ja.useLayoutEffect)(()=>{let o=i.current;if(Object.is(o,e))return;let r=()=>{i.current=e,a(e)};if(typeof o!="number"||typeof e!="number"||fe()||document.hidden)return r();let n=Number.isInteger(e)?1:100,s=0,c=0,l=u=>{c||(c=u);let d=Math.min(1,(u-c)/In);if(d>=1)return r();i.current=Math.round((o+(e-o)*(1-(1-d)**3))*n)/n,a(i.current),s=requestAnimationFrame(l)};return s=requestAnimationFrame(l),()=>cancelAnimationFrame(s)},[e]),t}var z=F(U(),1),ct={search:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("circle",{cx:"11",cy:"11",r:"6.5"}),(0,z.jsx)("path",{d:"m20 20-4.2-4.2"})]}),key:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("circle",{cx:"8",cy:"15.5",r:"4"}),(0,z.jsx)("path",{d:"M11 12.5 20 3.5M16 7.5l3 3M13.5 10l2 2"})]}),lock:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("rect",{x:"5",y:"11",width:"14",height:"10",rx:"2.5"}),(0,z.jsx)("path",{d:"M8 11V8a4 4 0 0 1 8 0v3"})]}),card:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2.5"}),(0,z.jsx)("path",{d:"M3 10h18M7 15h4"})]}),note:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("path",{d:"M7 3h8l4 4v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"}),(0,z.jsx)("path",{d:"M9 11h6M9 15h4"})]}),identity:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2.5"}),(0,z.jsx)("circle",{cx:"9",cy:"11",r:"2"}),(0,z.jsx)("path",{d:"M6 16a3 3 0 0 1 6 0M15 10h3M15 14h3"})]}),person:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("circle",{cx:"12",cy:"8",r:"3.5"}),(0,z.jsx)("path",{d:"M5 20a7 7 0 0 1 14 0"})]}),passkey:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("circle",{cx:"9",cy:"8",r:"3.5"}),(0,z.jsx)("path",{d:"M2.5 20a6.5 6.5 0 0 1 10-5.4"}),(0,z.jsx)("circle",{cx:"18",cy:"13",r:"2.5"}),(0,z.jsx)("path",{d:"M18 15.5V21l1.5-1.5"})]}),terminal:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2.5"}),(0,z.jsx)("path",{d:"m7 10 3 2.5L7 15M12.5 15H17"})]}),copy:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("rect",{x:"8",y:"8",width:"12",height:"12",rx:"2.5"}),(0,z.jsx)("path",{d:"M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"})]}),eye:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}),(0,z.jsx)("circle",{cx:"12",cy:"12",r:"3"})]}),"eye-off":()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M4 4l16 16M10 5.7a9.4 9.4 0 0 1 2-.2c6 0 9.500 6.500 9.500 6.500a15.800 15.800 0 0 1-2.700 3.400M6.400 7.500A15.600 15.600 0 0 0 2.500 12S6 18.500 12 18.500a9.300 9.300 0 0 0 3.600-.700"})}),refresh:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M20 11a8 8 0 0 0-14.500-3.500L4 9M4 4v5h5M4 13a8 8 0 0 0 14.500 3.500L20 15M20 20v-5h-5"})}),star:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"m12 3.500 2.600 5.300 5.900.900-4.300 4.100 1 5.800L12 16.900l-5.200 2.700 1-5.800L3.500 9.700l5.900-.900z"})}),shield:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("path",{d:"M12 3 5 6v5.500c0 4.300 2.900 7.900 7 9.500 4.100-1.600 7-5.200 7-9.500V6z"}),(0,z.jsx)("path",{d:"m9 12 2.200 2.200L15 10.500"})]}),plus:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M12 5v14M5 12h14"})}),"chevron-down":()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"m6 9 6 6 6-6"})}),back:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"m15 6-6 6 6 6"})}),settings:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("circle",{cx:"12",cy:"12",r:"3"}),(0,z.jsx)("path",{d:"M12 2.5v3M12 18.5v3M21.5 12h-3M5.5 12h-3M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1M18.7 18.7l-2.1-2.1M7.4 7.4 5.3 5.3"})]}),vault:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2.5"}),(0,z.jsx)("circle",{cx:"12",cy:"12",r:"3"}),(0,z.jsx)("path",{d:"M12 9V7.500M12 16.500V15"})]}),open:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"})}),alert:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("path",{d:"M12 4 2.500 20h19z"}),(0,z.jsx)("path",{d:"M12 10v4.500M12 17.500v.100"})]}),check:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"m5 12.500 4.500 4.500L19 7.500"})}),backspace:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M9 5.500h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9a2 2 0 0 1-1.560-.75L3 12l4.440-5.750A2 2 0 0 1 9 5.500zM11.700 9.700l4.600 4.600M16.300 9.700l-4.600 4.600"})}),x:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M6 6l12 12M18 6 6 18"})}),minus:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M5 12h14"})}),square:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("rect",{x:"5",y:"5",width:"14",height:"14",rx:"1.500"})}),fingerprint:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M7 4.800A9 9 0 0 1 21 12v2M3.600 9A9 9 0 0 0 3 12v3M8 19a8 8 0 0 1-.500-3v-4a4.500 4.500 0 0 1 9 0v2a12 12 0 0 1-1 5M12 12v3a10 10 0 0 0 .800 4"})}),face:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M3.5 8V6.5a3 3 0 0 1 3-3H8M16 3.5h1.5a3 3 0 0 1 3 3V8M20.5 16v1.5a3 3 0 0 1-3 3H16M8 20.5H6.5a3 3 0 0 1-3-3V16M8 8.8v1.5M16 8.8v1.5M12.4 9v3.4a.8.8 0 0 1-.8.8h-.3M8.7 15.8a4.7 4.7 0 0 0 6.6 0"})}),share:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M12 15V3.500M8 7l4-3.500L16 7M5 12v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"})}),edit:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M4 20h4L19 9l-4-4L4 16zM13.500 6.500l4 4"})}),all:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("rect",{x:"3",y:"3",width:"7.500",height:"7.500",rx:"2"}),(0,z.jsx)("rect",{x:"13.500",y:"3",width:"7.500",height:"7.500",rx:"2"}),(0,z.jsx)("rect",{x:"3",y:"13.500",width:"7.500",height:"7.500",rx:"2"}),(0,z.jsx)("rect",{x:"13.500",y:"13.500",width:"7.500",height:"7.500",rx:"2"})]}),wand:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M4 20 15 9M13 7l4 4M17.500 3v3M16 4.500h3M20 10v2M19 11h2"})}),archive:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("rect",{x:"3",y:"4",width:"18",height:"5",rx:"1.500"}),(0,z.jsx)("path",{d:"M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4"})]}),trash:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M10 11v6M14 11v6"})}),tag:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("path",{d:"M3 12V5a2 2 0 0 1 2-2h7l9 9-9 9z"}),(0,z.jsx)("circle",{cx:"8",cy:"8",r:"1.500"})]}),people:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("circle",{cx:"9",cy:"8",r:"3.500"}),(0,z.jsx)("path",{d:"M2.500 20a6.500 6.500 0 0 1 13 0M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.500a6.500 6.500 0 0 1 3.500 5.500"})]}),history:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M3.500 12a8.500 8.500 0 1 0 2.700-6.200L3.500 8M3.500 3.500V8H8M12 7.500V12l3 2"})}),link:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"})}),globe:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("circle",{cx:"12",cy:"12",r:"9"}),(0,z.jsx)("path",{d:"M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"})]}),download:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M12 3.500V15M8 11.500l4 3.500 4-3.500M5 20h14"})}),device:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("rect",{x:"3",y:"4",width:"18",height:"12",rx:"2"}),(0,z.jsx)("path",{d:"M8 20h8M12 16v4"})]}),bolt:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M13 3 5 13.500h6L10 21l8-10.500h-6z"})}),ship:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M12 3.600 18.600 20 12 16.600 5.400 20z",fill:"currentColor"})}),snake:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("path",{d:"M4 19.500h11.500a3.750 3.750 0 0 0 0-7.500h-7a3.750 3.750 0 0 1 0-7.500H16"}),(0,z.jsx)("circle",{cx:"19",cy:"4.500",r:"1.800",fill:"currentColor"})]}),mic:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M12 3a3 3 0 0 1 3 3v5.500a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"})}),volume:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9.200a4 4 0 0 1 0 5.600M18 6.700a7.500 7.500 0 0 1 0 10.600"})}),"volume-off":()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"})}),more:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("circle",{cx:"5",cy:"12",r:"1.200"}),(0,z.jsx)("circle",{cx:"12",cy:"12",r:"1.200"}),(0,z.jsx)("circle",{cx:"19",cy:"12",r:"1.200"})]}),clip:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M20 11.500 12.500 19a5 5 0 0 1-7-7L13 4.500a3.500 3.500 0 0 1 5 5L10.500 17a2 2 0 0 1-3-3L14 7.500"})}),fill:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("rect",{x:"2",y:"5.5",width:"20",height:"13",rx:"4"}),(0,z.jsx)("circle",{cx:"7.500",cy:"12",r:"1.300",fill:"currentColor",stroke:"none"}),(0,z.jsx)("circle",{cx:"11.700",cy:"12",r:"1.300",fill:"currentColor",stroke:"none"}),(0,z.jsx)("path",{d:"M16.500 9.500v5"})]}),scan:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M4 12h16"})}),"arrow-right":()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M5 12h14M13 6l6 6-6 6"})}),bell:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("path",{d:"M6 15.500V10a6 6 0 0 1 12 0v5.500l1.500 1.500h-15z"}),(0,z.jsx)("path",{d:"M10 20h4"})]}),pin:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("path",{d:"M12 21c-4-4.400-6.500-7.700-6.500-11.500a6.500 6.500 0 0 1 13 0c0 3.800-2.500 7.100-6.500 11.500z"}),(0,z.jsx)("circle",{cx:"12",cy:"9.5",r:"2.3"})]}),camera:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("path",{d:"M5.500 7.300h2.200L9.300 5h5.400l1.600 2.300h2.200A2.500 2.500 0 0 1 21 9.800v6.700a2.500 2.500 0 0 1-2.500 2.500h-13A2.500 2.500 0 0 1 3 16.500V9.800a2.500 2.500 0 0 1 2.500-2.500z"}),(0,z.jsx)("circle",{cx:"12",cy:"12.8",r:"3.2"})]}),sun:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("circle",{cx:"12",cy:"12",r:"4"}),(0,z.jsx)("path",{d:"M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M18.400 5.600 17 7M7 17l-1.400 1.400"})]}),moon:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z"})}),phone:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M6.500 4h3l1.600 4.200-2 1.500a11 11 0 0 0 5.200 5.200l1.500-2L20 14.500v3a2 2 0 0 1-2.200 2A15.500 15.500 0 0 1 4.500 6.200 2 2 0 0 1 6.500 4z"})}),"phone-off":()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M3.600 14.600c-.500-1.200-.100-2.600 1-3.400a13 13 0 0 1 14.800 0c1.100.800 1.500 2.200 1 3.400l-.400.900c-.200.500-.800.800-1.300.600l-2.900-.900c-.500-.200-.800-.600-.800-1.100v-1.900a10 10 0 0 0-6 0v1.900c0 .500-.300.900-.800 1.100l-2.900.900c-.500.200-1.100-.100-1.300-.600z"})}),heart:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M12 20s-7.500-4.500-7.500-10A4.200 4.200 0 0 1 12 7.300 4.200 4.200 0 0 1 19.500 10c0 5.500-7.500 10-7.500 10z"})}),comment:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M5 5.500h14A1.500 1.500 0 0 1 20.500 7v8a1.500 1.500 0 0 1-1.500 1.500h-7L7.500 20v-3.500H5A1.500 1.500 0 0 1 3.500 15V7A1.500 1.500 0 0 1 5 5.500z"})}),reply:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M9.500 6 4.500 11l5 5M5 11h8.500a6 6 0 0 1 6 6v1.500"})}),grip:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M5 9h14M5 15h14"})}),clock:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("circle",{cx:"12",cy:"12",r:"8"}),(0,z.jsx)("path",{d:"M12 8v4.200l2.800 1.800"})]})},So={search:[.25,.25],key:[0,-.5],lock:[0,.5],person:[0,.25],passkey:[-.5,.75],check:[0,.24],fingerprint:[0,-.86],share:[0,-.23],edit:[-.51,.5],wand:[.5,-.49],trash:[-.07,.5],people:[0,.25],download:[.04,-.25],bolt:[-.5,0],clip:[.25,-.27],moon:[-.34,.34]};var zt=F(U(),1),xm=(e,t)=>(0,xa.isValidElement)(e)&&e.type==="svg"&&e.props.width==null&&e.props.height==null?(0,xa.cloneElement)(e,{width:t,height:t}):e??null,de=({nome:e,size:t=18})=>typeof e!="string"?xm(e,t):ct[e]?(0,zt.jsx)("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:ct[e]()}):null;function Dn(){let e=(0,xa.useRef)(null);return Za(e,"espera",()=>({raio:6.5,grosso:2,centro:9})),(0,zt.jsx)("span",{className:"ob-giro","aria-hidden":"true",children:(0,zt.jsx)("span",{ref:e,className:"ob-anel",style:{"--anel":"18px"}})})}var zi=(...e)=>t=>e.forEach(a=>{typeof a=="function"?a(t):a&&(a.current=t)}),Qa=(e,t)=>x(e).split(/\{(\w+)\}/).map((a,i)=>(0,zt.jsx)(xa.Fragment,{children:i%2?t[a]:a},i));function Ao({botao:e,rotulo:t,vazio:a,parado:i,espera:o,onDictate:r,dictating:n,disabled:s}){let c=!!r&&!o&&(n||a);return(0,zt.jsx)("button",{ref:e,type:c?"button":"submit",className:"ob-pede__envia",onClick:c&&!s?r:void 0,"aria-label":c?x(n?"aui.dictate.stop":"aui.dictate"):t,"aria-disabled":(c?s:i)||void 0,children:o?(0,zt.jsx)(Dn,{}):(0,zt.jsx)(de,{nome:c?n?"square":"mic":"arrow-right"})})}function Ja({erro:e,children:t}){let[a,i]=(0,xa.useState)(e);(0,xa.useEffect)(()=>{e&&i(e)},[e]);let o=e||a;return(0,zt.jsxs)("div",{className:"ob-falha","data-erro":e?"":void 0,children:[t,(0,zt.jsx)("div",{className:"ob-falha__gaveta","aria-hidden":e?void 0:!0,children:(0,zt.jsx)("p",{children:o&&(0,zt.jsxs)(zt.Fragment,{children:[(0,zt.jsx)(de,{nome:"alert",size:16}),(0,zt.jsx)("span",{children:o})]})})})]})}var ei=null,Et=null,Bs=0,On=0,Bn=null,Fn=e=>(e??"").replace(/\s+/g," ").trim(),ym=e=>[e,...e.querySelectorAll("*")].some(t=>t.scrollWidth>t.clientWidth+1&&t.clientWidth>0&&getComputedStyle(t).overflowX!=="visible"),_m=(e,t)=>Fn(e.textContent).includes(Fn(t))&&!ym(e);function Ds(e){let t=e.getAttribute("title");e.removeAttribute("title"),e.dataset.dica=t,t&&!e.hasAttribute("aria-label")&&!e.hasAttribute("aria-labelledby")&&!Fn(e.textContent)&&e.setAttribute("aria-label",t)}function Fs(e){let t=e.getBoundingClientRect(),a=Et.offsetWidth,i=Et.offsetHeight,o=10,r=8,n=t.top-o-i>=r;Et.dataset.side=n?"top":"bottom",Et.style.top=Math.round(n?t.top-o-i:t.bottom+o)+"px",Et.style.left=Math.round(Math.min(Math.max(r,t.left+t.width/2-a/2),document.documentElement.clientWidth-r-a))+"px"}function wm(){let e=ei,t=e?.dataset.dica;!t||!e.isConnected||_m(e,t)||e.getAttribute("aria-expanded")==="true"||(Et=document.createElement("span"),Et.className="ui-tipc ob-nota",Et.setAttribute("popover","manual"),Et.setAttribute("aria-hidden","true"),Date.now()<On&&(Et.dataset.instant=""),Et.textContent=t,(e.closest(".ob")??document.body).appendChild(Et),Et.showPopover?.(),Fs(e))}function Lo(){clearTimeout(Bs),Et&&(Et.remove(),Et=null,On=Date.now()+300)}function Hn(){Lo(),Bn?.disconnect(),ei=null}function km(e){ei&&!(ei.isConnected&&ei.contains(e.target))&&Hn();let t=e.target.closest?.("[title], [data-dica]");if(!(!t||t===ei||!t.closest(".ob"))){ei&&Hn();for(let a=t;a&&a.nodeType===1;a=a.parentElement)a.hasAttribute("title")&&Ds(a);e.pointerType==="touch"||t.closest(".ob-dica")||(ei=t,Bn=new MutationObserver(()=>{t.hasAttribute("title")&&(Ds(t),Et&&(Et.textContent=t.dataset.dica,Fs(t)))}),Bn.observe(t,{attributes:!0,attributeFilter:["title"]}),Bs=setTimeout(wm,Date.now()<On?0:500))}}typeof document=="object"&&typeof document.addEventListener=="function"&&typeof MutationObserver=="function"&&!globalThis.__obDica&&(globalThis.__obDica=!0,document.addEventListener("pointerover",km,!0),document.documentElement?.addEventListener("pointerleave",Hn),document.addEventListener("pointerdown",Lo,!0),document.addEventListener("scroll",Lo,!0),document.addEventListener("keydown",Lo,!0));var qn="data-ponteiro",Nm=["Shift","Control","Alt","Meta","CapsLock"];if(typeof document<"u"){let e=document.documentElement;e.setAttribute(qn,""),addEventListener("pointerdown",()=>e.setAttribute(qn,""),!0),addEventListener("keydown",t=>{!Nm.includes(t.key)&&!t.metaKey&&!t.ctrlKey&&e.removeAttribute(qn)},!0)}var qs=F(ue(),1),X=F(U(),1);function Tt({name:e,size:t=16,...a}){let i=ct[e];if(!i)return null;let[o,r]=So[e]??[0,0];return(0,X.jsx)("svg",{width:t,height:t,viewBox:`${o} ${r} 24 24`,fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",...a,children:i()},e)}var $s=Object.keys(ct),to=(e,t)=>e==="blipen"?(0,X.jsx)(Wn,{size:t??14}):typeof e=="string"?(0,X.jsx)(Tt,{name:e,size:t}):e,Mm=e=>{e.preventDefault(),e.stopPropagation()};function $n({icon:e,iconRight:t,loading:a,onClick:i,...o}){let r=a?{"data-loading":!0,"aria-busy":!0,"aria-disabled":!0}:null;return(0,X.jsx)(Ve,{icon:a&&e?(0,X.jsx)(Vn,{size:18}):to(e),iconRight:to(t),onClick:a?Mm:i,...o,...r})}function Ws({icon:e,...t}){return(0,X.jsx)(ht,{icon:to(e),...t})}function Vs({children:e,...t}){let a=(0,Ce.isValidElement)(e)?e:qs.Children.toArray(e)[0]??e,i=(0,Ce.isValidElement)(a)&&typeof a.type!="string";return(0,X.jsx)(hs,{...t,children:i?(0,X.jsx)("span",{className:"ob-dica",children:a}):a})}function js({icon:e,...t}){return(0,X.jsx)(Pa,{icon:to(e,12),...t})}function Us({icon:e,...t}){return(0,X.jsx)(es,{icon:e===void 0?void 0:to(e,20),...t})}var Cm=260,Hs=e=>e!=null&&typeof e!="boolean"&&e!=="";function di(e){return function(a){let{error:i,hint:o,className:r}=a,n=Hs(i),s=(0,Ce.useRef)(null),[c,l]=(0,Ce.useState)(n),[u,d]=(0,Ce.useState)(!1);return n&&(s.current=i),c!==n&&(l(n),d(c&&!n&&!i&&!Hs(o))),(0,Ce.useEffect)(()=>{if(!u)return;let p=setTimeout(()=>d(!1),Cm);return()=>clearTimeout(p)},[u]),(0,X.jsx)(e,{...a,error:u?s.current:i,className:[r,u&&"ob-fechando"].filter(Boolean).join(" ")||void 0})}}var Em=di(fs),Ks=di(ms),Ys=di(As),Gs=di(ns),Xs=di(ps),Zs=di(ts),Qs=di(qr);function Js({prefixIcon:e,suffixIcon:t,prefix:a,suffix:i,...o}){return(0,X.jsx)(Em,{prefix:e?(0,X.jsx)(Tt,{name:e}):a,suffix:t?(0,X.jsx)(Tt,{name:t}):i,...o})}function ec(e){let t=(0,Ce.useRef)(null),a=e.type==="single"&&e.variant==="tray";return(0,Ce.useLayoutEffect)(()=>{let i=t.current?.querySelector(".ui-tglc");if(!a||!i)return;let o=document.createElement("span");o.className="ob-peca",o.setAttribute("aria-hidden","true");let r=null,n=()=>{let l=i.querySelector('.ui-tglc__item[aria-pressed="true"]');if(!l){o.dataset.fora="",r=null;return}let u=l.offsetLeft,d=i.clientWidth-u-l.offsetWidth;o.dataset.lado=r===null?"":u>r?"direita":u<r?"esquerda":o.dataset.lado,o.style.left=u+"px",o.style.right=d+"px",delete o.dataset.fora,r=u};i.dataset.desliza="",i.append(o),n();let s=new MutationObserver(n),c=new ResizeObserver(n);return s.observe(i,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["aria-pressed"]}),c.observe(i),()=>{s.disconnect(),c.disconnect(),o.remove(),delete i.dataset.desliza}},[a]),(0,X.jsx)("span",{ref:t,style:{display:"contents"},children:(0,X.jsx)(zs,{...e})})}function Wn({size:e=16,...t}){return(0,X.jsxs)("svg",{viewBox:"8 6 31.5 36",width:e*31.5/36,height:e,fill:"currentColor",role:"img","aria-label":"Blipen",style:{display:"block",flex:"none"},...t,children:[(0,X.jsx)("rect",{x:"8",y:"6",width:"12",height:"36",rx:"3"}),(0,X.jsx)("path",{d:"M25 6h5a8 8 0 0 1 0 16h-5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z",opacity:".42"}),(0,X.jsx)("path",{d:"M25 25h6a8.5 8.5 0 0 1 0 17h-6a2 2 0 0 1-2-2V27a2 2 0 0 1 2-2z"})]})}function tc({initial:e,icon:t,src:a,size:i="md"}){let o=i==="lg"?30:i==="sm"?18:22,r="ob-tile ob-tile--mark"+(i!=="md"?" ob-tile--"+i:"");return(0,X.jsx)("span",{className:r,"aria-hidden":"true",children:a?(0,X.jsx)("img",{src:a,alt:"",width:o,height:o}):t?(0,X.jsx)(Tt,{name:t,size:o}):e})}function ac(e,t,a){let i=(0,Ce.useRef)(null);(0,Ce.useLayoutEffect)(()=>{let o=i.current=a(e.current),r=new ResizeObserver(()=>o.desenha());return r.observe(e.current),()=>{r.disconnect(),o.fim(),i.current=null}},[]),(0,Ce.useLayoutEffect)(()=>{i.current?.vai(t)},[t])}function zo({destino:e,size:t,raio:a,grosso:i,classe:o="",prende:r,chapado:n,ritmo:s}){let c=(0,Ce.useRef)(null);return ac(c,e,l=>aa([l],()=>({raio:a,grosso:i,centro:t/2}),{prende:r,chapado:n,ritmo:s})),(0,X.jsx)("span",{ref:c,className:"ob-anel "+o,"aria-hidden":"true",style:{"--anel":t+"px"}})}function Vn({size:e=18,label:t,className:a,...i}){return(0,X.jsx)("span",{...i,className:["ob-giro",a].filter(Boolean).join(" "),...t?{role:"status","aria-label":t}:{"aria-hidden":!0},children:(0,X.jsx)(zo,{destino:"espera",size:e,raio:e*.36,grosso:Math.max(2,e*.11)},e)})}var ic=e=>({comprimento:e.clientWidth,alto:e.clientHeight,grosso:4,borda:e.clientHeight/2});function oc({value:e,max:t=100,label:a,valueText:i,showValue:o=!0,hint:r,className:n,"aria-label":s,...c}){re();let l=(0,Ce.useRef)(null),u=(0,Ce.useId)(),d=Number(t)>0?Number(t):100,p=e==null||e===""||Number.isNaN(Number(e)),m=p?0:Math.max(0,Math.min(1,Number(e)/d)),h=i??ye(m,{style:"percent",maximumFractionDigits:0});return ac(l,p?"nada":m,v=>aa([v],()=>ic(v))),(0,X.jsxs)("div",{...c,className:["ob-barra",n].filter(Boolean).join(" "),"data-espera":p||void 0,children:[a!=null&&(0,X.jsxs)("div",{className:"ob-barra__topo",children:[(0,X.jsx)("span",{id:u,children:a}),o&&!p&&(0,X.jsx)("span",{className:"ob-barra__valor","aria-hidden":"true",children:h})]}),(0,X.jsx)("div",{ref:l,className:"ob-barra__trilho",role:"progressbar","aria-label":a==null?s:void 0,"aria-labelledby":a!=null?u:void 0,"aria-valuemin":0,"aria-valuemax":d,"aria-valuenow":p?void 0:Math.max(0,Math.min(d,Number(e))),"aria-valuetext":p?void 0:String(h),"aria-describedby":r!=null?u+"-dica":void 0}),r!=null&&(0,X.jsx)("p",{id:u+"-dica",className:"ob-barra__dica",children:r})]})}function nc(e){let t=(0,Ce.useRef)(null);return(0,Ce.useLayoutEffect)(()=>{let a=t.current.querySelector(".ui-progressc__bar"),i=aa([a],()=>ic(a)),o=()=>i.vai(Number(a.getAttribute("aria-valuenow"))/(Number(a.getAttribute("aria-valuemax"))||1));o();let r=new MutationObserver(o),n=new ResizeObserver(()=>i.desenha());return r.observe(a,{attributes:!0,attributeFilter:["aria-valuenow","aria-valuemax"]}),n.observe(a),()=>{r.disconnect(),n.disconnect(),i.fim()}},[]),(0,X.jsx)("div",{ref:t,className:"ob-etapas",children:(0,X.jsx)(cs,{...e})})}function rc({value:e,max:t=100,caption:a,state:i="idle",icon:o="fingerprint",label:r,onClick:n}){let s=e!=null,c=s?Math.min(1,Math.max(0,Number(e)/Number(t)||0)):i==="done"?"cheio":i==="reading"?"espera":"repouso",l=(0,X.jsx)(zo,{destino:c,size:184,raio:80,grosso:4.6,classe:"ob-anel--dial"});return s?(0,X.jsxs)("div",{className:"ob-dial ob-dial--gauge",role:"img","aria-label":r??e+" / "+t,children:[l,(0,X.jsxs)("span",{className:"ob-dial__knob",children:[(0,X.jsx)("strong",{children:e},e),a?(0,X.jsx)("small",{children:a}):null]})]}):(0,X.jsxs)("button",{type:"button",className:"ob-dial","data-state":i,"aria-label":r,"aria-busy":i==="reading"||void 0,onClick:n,children:[l,(0,X.jsxs)("span",{className:"ob-dial__knob",children:[(0,X.jsx)("span",{className:"ob-dial__icone",children:(0,X.jsx)(Tt,{name:o,size:44})}),(0,X.jsx)("span",{className:"ob-dial__certo",children:(0,X.jsx)(Tt,{name:"check",size:44})})]})]})}var Tm=[.36,.72,.78];function jn({state:e="idle",icon:t="arrow-right",label:a,onClick:i}){let[o,r]=(0,Ce.useState)(!0);(0,Ce.useEffect)(()=>{if(e==="idle")return r(!0);if(r(!1),e!=="done")return;let s=setTimeout(()=>r(!0),1010);return()=>clearTimeout(s)},[e]);let n=e==="idle"||e==="done"&&o;return(0,X.jsxs)("button",{type:"button",className:"ob-next","data-ocupado":n?void 0:"","aria-label":a,"aria-busy":e==="reading"||void 0,onClick:i,children:[(0,X.jsx)(zo,{chapado:!0,destino:n?"nada":e==="done"?"cheio":"espera",size:84,raio:40,grosso:3.4,classe:"ob-anel--fora",prende:!0,ritmo:Tm}),(0,X.jsx)(Tt,{name:t,size:22,strokeWidth:"2.2"})]})}function sc({theme:e="light",label:t,onChange:a,egg:i}){let o=!!i||e==="dark";return(0,X.jsx)("button",{type:"button",className:"ob-theme",role:"switch","aria-checked":o,"aria-label":t,onClick:r=>a&&Ti(()=>a(o?"light":"dark"),r.currentTarget),children:(0,X.jsx)("span",{children:i?(0,X.jsx)(Tt,{name:i,size:14,strokeWidth:"2.2"}):(0,X.jsx)(Tt,{name:o?"moon":"sun",size:14,strokeWidth:"2.2"})})})}var Sm={duration:340,easing:"cubic-bezier(0.22, 1, 0.36, 1)"},Am=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Os=new WeakMap;function cc(e,t,a){(0,Ce.useLayoutEffect)(()=>{let i=e.current,o=i?.closest(a);if(!t||!o)return;let r=Os.get(o);if(Os.set(o,i),!r||r===i||!r.isConnected||Am()||!i.animate)return;let n=r.getBoundingClientRect();r.getAnimations?.().forEach(d=>d.cancel());let s=i.getBoundingClientRect();if(!n.width||!s.width)return;let c=s.width/i.offsetWidth||1,l=(n.left-s.left)/c,u=(n.top-s.top)/c;i.animate([{transform:`translate(${l}px, ${u}px)`,width:n.width/c+"px"},{transform:"none",width:i.offsetWidth+"px"}],Sm)},[t])}function uc(e){let t=(0,Ce.useRef)(null),a=(0,Ce.useRef)(null);return(0,Ce.useLayoutEffect)(()=>{let i=t.current,o=a.current,r=null,n=null,s=()=>{let u=i.querySelector('[aria-selected="true"] > .ui-tvc__row'),d=u&&u.offsetHeight>0&&!u.closest(".ui-tvc__fold:not([data-open])");if(o.dataset.visivel=d?"sim":"nao",!d){r=null;return}let p=i.getBoundingClientRect().width/i.offsetWidth||1,m=Math.round((u.getBoundingClientRect().top-i.getBoundingClientRect().top)/p);if(u===r&&m===n)return;let h=r&&u!==r;o.style.transitionProperty=h?"":"opacity",o.style.height=u.offsetHeight+"px",o.style.transform=`translateY(${m}px)`,r=u,n=m};s();let c=new MutationObserver(s);c.observe(i,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["aria-selected","data-open"]});let l=new ResizeObserver(s);return l.observe(i),()=>{c.disconnect(),l.disconnect()}},[]),(0,X.jsxs)("div",{ref:t,className:"ob-arvore",children:[(0,X.jsx)("span",{ref:a,className:"ob-arvore__marca","aria-hidden":"true"}),(0,X.jsx)(gs,{...e})]})}function Po({icon:e,label:t,current:a=!1,badge:i,onClick:o,...r}){let n=(0,Ce.useRef)(null);return cc(n,a,".ob-tabbar, nav"),(0,X.jsxs)("button",{type:"button",className:"ob-tab","aria-current":a?"page":void 0,onClick:o,...r,children:[(0,X.jsx)("span",{ref:n,className:"ob-marca","aria-hidden":"true"}),(0,X.jsxs)("span",{className:"ob-tab__icon",children:[typeof e=="string"?(0,X.jsx)(Tt,{name:e,size:20}):(0,X.jsx)(de,{nome:e,size:20}),i!=null&&i!==""&&(0,X.jsx)("span",{className:"ob-tab__badge",children:(0,X.jsx)(Pa,{tone:"warning",count:Number(i)})})]}),(0,X.jsx)("span",{className:"ob-tab__label",children:t})]})}function lc({icon:e,label:t,count:a,current:i=!1,href:o="#",children:r,...n}){let s=(0,Ce.useRef)(null);return cc(s,i,"nav, aside, .ob-shell__side, .ob-settings__nav, .ob-card"),(0,X.jsxs)("a",{className:"ob-nav",href:o,"aria-current":i?"page":void 0,...n,children:[(0,X.jsx)("span",{ref:s,className:"ob-marca","aria-hidden":"true"}),e&&(0,X.jsx)(Tt,{name:e}),(0,X.jsx)("span",{className:"ob-nav__label",children:t??r}),a!=null&&(0,X.jsx)("span",{className:"ob-nav__count",children:a})]})}function dc(e){let[t,a]=(0,Ce.useState)(e),[i,o]=(0,Ce.useState)(0);return t!==e&&(a(e),o(i+1)),i}var Un=e=>dc(e)>0;function Ro({icon:e="bell",on:t=!1,denied:a=!1,count:i,done:o=!1,className:r,...n}){let s=Un(t),c=a&&!t&&!o,l=dc(c);return(0,X.jsxs)("span",{...n,className:["ob-dial ob-sinal",r].filter(Boolean).join(" "),"data-state":o?"done":"idle","data-icone":e,"data-on":t||void 0,"data-acorda":t&&s||void 0,"data-cala":c&&l>0||void 0,"aria-hidden":"true",children:[(0,X.jsx)(zo,{destino:o?"cheio":"nada",size:184,raio:80,grosso:4.6,classe:"ob-anel--dial"}),(0,X.jsxs)("span",{className:"ob-dial__knob",children:[(0,X.jsx)("span",{className:"ob-sinal__luz"}),(0,X.jsxs)("span",{className:"ob-dial__icone",children:[(0,X.jsx)(Tt,{name:e,size:44},l),c&&(0,X.jsxs)("svg",{className:"ob-sinal__risco",viewBox:"0 0 24 24",width:"44",height:"44","aria-hidden":"true",children:[(0,X.jsx)("path",{d:"M4.2 3.2 20.8 19.8",pathLength:"1"}),(0,X.jsx)("path",{d:"M3.5 3.5 20.5 20.5",pathLength:"1"})]},"risco"+l)]}),(0,X.jsx)("span",{className:"ob-dial__certo",children:(0,X.jsx)(Tt,{name:"check",size:44})}),e==="pin"&&(0,X.jsx)("span",{className:"ob-sinal__onda"}),i!=null&&(0,X.jsx)("span",{className:"ob-sinal__conta",children:i})]})]})}function Kn({icon:e,label:t,allowed:a=!1,busy:i=!1,disabled:o,allowedText:r,notAllowedText:n,onChange:s,className:c,...l}){re();let u=i?x("aui.perm.waiting"):a?r??x("aui.perm.allowed"):n??x("aui.perm.notAllowed"),d=Un(u);return(0,X.jsxs)("div",{...l,className:["ob-permissao",c].filter(Boolean).join(" "),"data-allowed":a||void 0,"data-disabled":o||void 0,children:[e&&(0,X.jsx)(Tt,{name:e,size:18}),(0,X.jsx)(En,{placement:"end",label:t,description:(0,X.jsx)("span",{className:"ob-permissao__estado","data-entra":d||void 0,children:u},u),checked:a,disabled:o,"aria-busy":i||void 0,onChange:p=>!i&&s?.(p.target.checked)})]})}function Yn({step:e=1,total:t,className:a,...i}){return re(),(0,X.jsx)("span",{role:"img","aria-label":x("aui.step",{step:e,total:t}),...i,className:["ob-pontos",a].filter(Boolean).join(" "),children:Array.from({length:t},(o,r)=>(0,X.jsx)("i",{"data-atual":r+1===e||void 0},r))})}function pc({steps:e,granted:t,defaultGranted:a=[],defaultStep:i=1,onChange:o,onRequest:r,onSkip:n,onDone:s,doneTitle:c,doneText:l,className:u,style:d,"aria-label":p}){re();let m=e.length,[h,v]=(0,Ce.useState)(a),[f,g]=(0,Ce.useState)(i),[y,T]=(0,Ce.useState)([]),[w,E]=(0,Ce.useState)([]),L=t??h,_=(0,Ce.useRef)(L),N=(0,Ce.useRef)(new Set);(0,Ce.useLayoutEffect)(()=>{_.current=L},[L]);let M=Math.max(1,Math.min(m+1,f)),S=M>m,I=Un(M),k=(C,P)=>{let D=_.current.filter(B=>B!==C).concat(P?C:[]);t===void 0&&(_.current=D,v(D)),o?.(D)},b=async(C,P)=>{if(!P||!r)return k(C,P);if(N.current.has(C))return;N.current.add(C),T([...N.current]),E(B=>B.filter(q=>q!==C));let D=!1;try{D=await r(C)===!0}catch{}N.current.delete(C),T([...N.current]),D?k(C,!0):E(B=>[...B,C])},A=S?c??x("aui.perm.allSet"):e[M-1].title,O=S?x("aui.perm.done"):x("aui.step",{step:M,total:m});return(0,X.jsxs)("section",{className:["ob-fluxo",u].filter(Boolean).join(" "),"aria-label":p??x("aui.perm.label"),style:{...d,"--passo":M-1},children:[(0,X.jsxs)("div",{className:"ob-fluxo__topo",children:[(0,X.jsx)("span",{className:"ob-fluxo__conta","data-entra":I||void 0,"aria-hidden":"true",children:O},O),(0,X.jsxs)("span",{className:"ob-sr",role:"status",children:[O+". ",A]}),n&&!S&&(0,X.jsx)($n,{variant:"ghost",size:"sm",onClick:()=>n(L),children:x("aui.perm.skip")})]}),(0,X.jsxs)("div",{className:"ob-fluxo__trilho",children:[e.map((C,P)=>(0,X.jsxs)("div",{className:"ob-fluxo__etapa","data-fora":P!==M-1||void 0,children:[(0,X.jsx)(Ro,{icon:C.icon,on:L.includes(C.id),denied:w.includes(C.id),count:C.count}),(0,X.jsxs)("div",{className:"ob-fluxo__texto",children:[(0,X.jsx)("h2",{className:"text-heading",children:C.title}),C.text!=null&&(0,X.jsx)("p",{children:C.text})]}),(0,X.jsx)(Kn,{icon:C.icon,label:C.label,allowed:L.includes(C.id),busy:y.includes(C.id),onChange:D=>b(C.id,D)})]},C.id)),(0,X.jsxs)("div",{className:"ob-fluxo__etapa","data-fora":!S||void 0,children:[(0,X.jsx)(Ro,{done:S}),(0,X.jsxs)("div",{className:"ob-fluxo__texto",children:[(0,X.jsx)("h2",{className:"text-heading",children:c??x("aui.perm.allSet")}),l!=null&&(0,X.jsx)("p",{children:l})]}),(0,X.jsx)("ul",{className:"ob-fluxo__resumo","data-entra":S&&I||void 0,children:e.map((C,P)=>{let D=L.includes(C.id);return(0,X.jsxs)("li",{"data-allowed":D||void 0,style:{"--i":P},children:[(0,X.jsx)(Tt,{name:C.icon,size:20}),(0,X.jsxs)("span",{className:"ob-sr",children:[C.label,": ",x(D?"aui.perm.allowed":"aui.perm.notAllowed")]}),D&&(0,X.jsx)("span",{className:"ob-fluxo__certo",children:(0,X.jsx)(Tt,{name:"check",size:12,strokeWidth:"2.6"})})]},C.id)})})]})]}),(0,X.jsxs)("div",{className:"ob-fluxo__pe",children:[!S&&(0,X.jsx)(Yn,{step:M,total:m,"aria-hidden":"true"}),(!S||s)&&(0,X.jsx)(jn,{label:x(S?"aui.perm.finish":"aui.perm.next"),onClick:()=>S?s(L):g(M+1)})]})]})}var Ae=F(ue(),1);var ce=F(U(),1),Lm=(...e)=>e.filter(Boolean).join(" "),Gn=({nome:e,size:t=20,...a})=>ct[e]?(0,ce.jsx)("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",...a,children:ct[e]()}):null,mc=e=>Math.round(e*100)/100;function Rm(e,t,a=1){let i=typeof e.price=="number"?{month:e.price}:e.price;if(!i)return null;let o=t==="year"&&i.year!=null,r=o?i.year:i.month,n=o&&i.year<i.month;return{total:mc(r*a),anual:o,desconto:n?1-i.year/i.month:0,economia:n?mc((i.month-i.year)*12*a):0}}var vc=e=>({style:"currency",currency:e,trailingZeroDisplay:"stripIfInteger"});function zm(e,t,a){let i=new Intl.NumberFormat(a,vc(t)).formatToParts(e),o=(...n)=>i.filter(s=>n.includes(s.type)).map(s=>s.value).join(""),r=n=>i.findIndex(s=>s.type===n);return{simbolo:o("currency"),antes:r("currency")<r("integer"),inteiro:[...o("integer","group")].reverse(),fracao:[...o("decimal","fraction")]}}function fc(e){let t=(0,Ae.useRef)([]),a=e.map(i=>({c:i})).concat(t.current.slice(e.length).map(({c:i})=>({c:i,fora:!0})));return(0,Ae.useLayoutEffect)(()=>{t.current=a}),a}function hc({c:e,fora:t,ordem:a}){let i=/\d/.test(e);return(0,ce.jsx)("span",{className:"ob-preco__casa","data-fora":t||void 0,style:{"--ordem":a},children:i?(0,ce.jsx)("span",{className:"ob-preco__fita",style:{"--n":Number(e)},children:"0123456789".split("").map(o=>(0,ce.jsx)("i",{children:o},o))}):(0,ce.jsx)("span",{className:"ob-preco__fita",children:(0,ce.jsx)("i",{children:e})})})}function Pm({valor:e,moeda:t}){let{simbolo:a,antes:i,inteiro:o,fracao:r}=zm(e,t,re()),n=fc(o),s=fc(r),[c,l]=(0,Ae.useState)(!1);(0,Ae.useEffect)(()=>l(!0),[]);let u=(0,ce.jsx)("span",{className:"ob-preco__simbolo",children:a});return(0,ce.jsxs)("span",{className:"ob-preco__valor",dir:"ltr","data-pronto":c||void 0,children:[i&&u,(0,ce.jsx)("span",{className:"ob-preco__casas",children:n.map((d,p)=>(0,ce.jsx)(hc,{...d,ordem:n.length-1-p},p)).reverse()}),s.length>0&&(0,ce.jsx)("span",{className:"ob-preco__casas ob-preco__casas--fracao",children:s.map((d,p)=>(0,ce.jsx)(hc,{...d,ordem:n.length+p},p))}),!i&&u]})}function Im({plano:e,valor:t,muda:a,preco:i}){let o=(0,Ae.useRef)(null),r=(0,Ae.useRef)(null),n=(0,Ae.useId)(),{min:s=1,max:c,label:l}=e.seats;(0,Ae.useLayoutEffect)(()=>{let d=o.current,p=r.current=aa([d],()=>({comprimento:d.clientWidth,alto:d.clientHeight,grosso:4,borda:d.clientHeight/2,fim:13}),{direto:!0}),m=new ResizeObserver(()=>p.desenha());return m.observe(d),()=>{m.disconnect(),p.fim()}},[]),(0,Ae.useLayoutEffect)(()=>{r.current.vai((t-s)/(c-s||1))},[t,s,c]);let u=x("aui.price.seatsCount",{count:t});return(0,ce.jsxs)("div",{className:"ob-preco__pessoas",children:[(0,ce.jsxs)("div",{className:"ob-preco__linha",children:[(0,ce.jsx)("label",{htmlFor:n,children:l??x("aui.price.seats")}),(0,ce.jsx)("span",{"data-mais":t>s||void 0,"aria-hidden":"true",children:u})]}),(0,ce.jsxs)("span",{className:"ob-regua",children:[(0,ce.jsx)("span",{ref:o,className:"ob-regua__trilho","aria-hidden":"true"}),(0,ce.jsx)("input",{id:n,className:"ob-range",type:"range",min:s,max:c,value:t,"aria-valuetext":`${u}, ${i}`,onChange:d=>a(Number(d.target.value))})]})]})}function Dm({aberto:e}){let t=(0,Ae.useRef)(null),a=(0,Ae.useRef)(null);return(0,Ae.useLayoutEffect)(()=>{let i=a.current=aa([t.current],()=>({raio:59,grosso:4,centro:64}));return i.desenha(),()=>i.fim()},[]),(0,Ae.useEffect)(()=>{if(!e)return a.current.vai("nada");let i=setTimeout(()=>a.current?.vai("cheio"),fe()?0:240);return()=>clearTimeout(i)},[e]),(0,ce.jsxs)("span",{className:"ob-preco__feito","aria-hidden":"true",children:[(0,ce.jsx)("span",{ref:t,className:"ob-anel",style:{"--anel":"128px"}}),(0,ce.jsx)("span",{className:"ob-preco__botao",children:(0,ce.jsx)(Gn,{nome:"check",size:34})})]})}var gc={duration:230,easing:"cubic-bezier(0.5, 0, 0.9, 0.6)",fill:"forwards"},Bm={duration:460,easing:"cubic-bezier(0.22, 1, 0.36, 1)"},Io=e=>({transform:`perspective(1100px) rotateY(${e}deg)`});function Fm({plano:e,moeda:t,periodo:a,pessoas:i,mudaPessoas:o,escolhe:r,ocupado:n,verso:s,confirma:c,fundo:l}){let u=(0,Ae.useRef)(null),d=(0,Ae.useRef)(null),[p,m]=(0,Ae.useState)(s),h=(0,Ae.useRef)(!0),v=(0,Ae.useRef)(!1),f=Rm(e,a,i),g=x("aui.price.perMonth"),y=L=>ye(L,vc(t)),T=f?`${y(f.total)} ${x("aui.price.perMonthLong")}`:e.priceLabel;(0,Ae.useLayoutEffect)(()=>{if(p===s)return;let L=u.current,_=()=>{v.current=L.contains(document.activeElement),m(s)};if(fe()||!L.animate)return _();let N=L.animate([Io(0),Io(90)],gc),M=setTimeout(_,gc.duration);return()=>{clearTimeout(M),N.cancel()}},[s,p]),(0,Ae.useLayoutEffect)(()=>{if(h.current){h.current=!1;return}v.current&&(p?d.current:u.current.querySelector(".ob-preco__acao button"))?.focus({preventScroll:!0}),fe()||u.current.animate?.([Io(-90),Io(0)],Bm)},[p]),(0,Ae.useLayoutEffect)(()=>{u.current.inert=l},[l]);let w=[f&&f.total>0&&x(f.anual?"aui.price.billedYear":"aui.price.billedMonth"),e.seats&&x("aui.price.seatsCount",{count:i}),f?y(f.total)+g:e.priceLabel].filter(Boolean).join(" \xB7 "),E={plan:e.id,period:f?.anual?"year":"month",seats:e.seats?i:void 0,total:f?.total};return(0,ce.jsxs)("div",{ref:u,className:"ob-preco","data-verso":p||void 0,"data-destaque":e.featured||void 0,children:[(0,ce.jsxs)("div",{className:"ob-preco__face",children:[(0,ce.jsxs)("div",{className:"ob-preco__topo",children:[e.icon!=null&&(0,ce.jsx)("span",{className:"ob-tile ob-preco__icone","aria-hidden":"true",children:typeof e.icon=="string"?(0,ce.jsx)(Gn,{nome:e.icon}):e.icon}),(0,ce.jsxs)("div",{className:"ob-preco__nome",children:[(0,ce.jsxs)("div",{className:"ob-preco__titulo",children:[(0,ce.jsx)("h3",{children:e.name}),e.badge!=null&&(0,ce.jsx)(Pa,{tone:"info",children:e.badge})]}),e.description!=null&&(0,ce.jsx)("p",{children:e.description})]})]}),(0,ce.jsxs)("div",{className:"ob-preco__quanto",children:[f?(0,ce.jsxs)("p",{className:"ob-preco__conta",children:[(0,ce.jsx)("span",{className:"ob-oculto",children:T}),(0,ce.jsxs)("span",{className:"ob-preco__numero","aria-hidden":"true",children:[(0,ce.jsx)(Pm,{valor:f.total,moeda:t}),(0,ce.jsx)("span",{className:"ob-preco__por",children:g})]}),f.desconto>0&&(0,ce.jsx)(Pa,{tone:"info",className:"ob-preco__desconto",children:x("aui.price.save",{percent:ye(f.desconto,{style:"percent",maximumFractionDigits:0})})})]}):(0,ce.jsx)("p",{className:"ob-preco__conta",children:(0,ce.jsx)("span",{className:"ob-preco__combinar",children:e.priceLabel})}),(0,ce.jsx)("p",{className:"ob-preco__nota",children:e.note??(f&&f.total>0?[x(f.anual?"aui.price.billedYear":"aui.price.billedMonth"),f.economia>0&&x("aui.price.saves",{amount:y(f.economia)})].filter(Boolean).join(" \xB7 "):null)})]}),(0,ce.jsxs)("div",{className:"ob-preco__meio",children:[e.seats&&(0,ce.jsx)(Im,{plano:e,valor:i,muda:o,preco:T}),e.text!=null&&(0,ce.jsx)("p",{children:e.text})]}),(0,ce.jsx)("ul",{className:"ob-preco__tem",children:e.features?.map((L,_)=>(0,ce.jsxs)("li",{style:{"--i":_},children:[(0,ce.jsx)("span",{className:"ob-preco__marca",children:(0,ce.jsx)(Gn,{nome:"check",size:12,strokeWidth:"3"})}),(0,ce.jsx)("span",{children:L})]},_))}),(0,ce.jsx)("div",{className:"ob-preco__acao",children:e.action??(0,ce.jsx)(Ve,{variant:e.featured?"primary":"secondary",size:"lg",loading:n,onClick:()=>r(E),children:e.chooseLabel??x("aui.price.choose",{plan:e.name})})})]}),(0,ce.jsxs)("div",{className:"ob-preco__face ob-preco__face--verso",children:[(0,ce.jsxs)("div",{className:"ob-preco__fim",children:[(0,ce.jsx)(Dm,{aberto:p}),(0,ce.jsx)("h3",{ref:d,tabIndex:-1,children:c?.title??x("aui.price.welcome",{plan:e.name})}),(0,ce.jsx)("p",{children:c?.text??w})]}),(0,ce.jsx)("div",{className:"ob-preco__acao",children:(0,ce.jsx)(Ve,{variant:"secondary",size:"lg",onClick:()=>c.segue(E),children:c?.label??x("aui.price.back")})})]})]})}function bc(e,t,a){let[i,o]=(0,Ae.useState)(t),r=e??i;return[r,n=>{n!==r&&(o(n),a?.(n))}]}function xc({plans:e,currency:t,period:a,defaultPeriod:i="month",onPeriodChange:o,plan:r,defaultPlan:n,onPlanChange:s,onChoose:c,confirmation:l,layout:u="auto",className:d,style:p,"aria-label":m}){re();let[h,v]=bc(a,i,o),[f,g]=bc(r,n??(e.find(H=>H.featured)??e[0])?.id,s),[y,T]=(0,Ae.useState)({}),[w,E]=(0,Ae.useState)(null),[L,_]=(0,Ae.useState)(null),[N,M]=(0,Ae.useState)(null),S=(0,Ae.useRef)(null),I=(0,Ae.useRef)(null),k=(0,Ae.useRef)(null),b=(0,Ae.useRef)(!1),A=Math.max(0,e.findIndex(H=>H.id===f)),O=e.some(H=>H.price?.year!=null),C=H=>{let $=e[Math.max(0,Math.min(e.length-1,H))];$&&(g($.id),L!==null&&L!==$.id&&_(null))};(0,Ae.useLayoutEffect)(()=>{let H=()=>M(getComputedStyle(I.current).getPropertyValue("--fila").trim()==="1"),$=new ResizeObserver(H);return H(),$.observe(S.current),()=>$.disconnect()},[u,e.length]);let P=async H=>{if(w===null){g(H.plan),E(H.plan);try{c&&await c(H)!==!1&&_(H.plan)}finally{E(null)}}},D=H=>{b.current=!1,!(N||!H.isPrimary||H.button!==0||H.target.closest(".ob-regua"))&&(k.current={id:H.pointerId,x:H.clientX,y:H.clientY,passo:I.current.firstElementChild.offsetWidth*.8*(Yt(Ke())?-1:1),anda:!1,quanto:0,v:0,ux:H.clientX,ut:H.timeStamp})},B=H=>{let $=k.current,G=I.current;if(!$||$.id!==H.pointerId)return;let R=H.clientX-$.x;if(!$.anda){if(Math.abs(H.clientY-$.y)>10&&Math.abs(R)<10){k.current=null;return}if(Math.abs(R)<8)return;$.anda=b.current=!0,G.dataset.arrasta="",H.currentTarget.setPointerCapture(H.pointerId)}H.timeStamp>$.ut&&($.v=(H.clientX-$.ux)/(H.timeStamp-$.ut),$.ux=H.clientX,$.ut=H.timeStamp);let W=R/$.passo,ee=W>0?A:e.length-1-A;Math.abs(W)>ee&&(W=Math.sign(W)*(ee+(Math.abs(W)-ee)*.22)),$.quanto=W,G.style.setProperty("--arrasto",W.toFixed(4))},q=H=>{let $=k.current,G=I.current;if(!$||$.id!==H.pointerId||(k.current=null,!$.anda))return;delete G.dataset.arrasta,G.style.setProperty("--arrasto","0");let R=H.timeStamp-$.ut<80?$.v*Math.sign($.passo):0,W=Math.round($.quanto)||(Math.abs($.quanto)>.25||Math.abs(R)>.35?Math.sign($.quanto):0);H.type==="pointerup"&&W&&C(A-W)},V=H=>{let $={ArrowRight:1,ArrowLeft:-1}[H.key]*(Yt(Ke())?-1:1),G=H.key==="Home"?0:H.key==="End"?e.length-1:A+$;Number.isNaN(G)||!e[G]||(H.preventDefault(),C(G),H.currentTarget.children[G].focus())},j=H=>{l?.onContinue?l.onContinue(H):_(null)};return(0,ce.jsxs)("section",{ref:S,className:Lm("ob-precos",d),style:p,"data-layout":u,"data-planos":e.length,"aria-label":m??x("aui.price.plans"),children:[O&&(0,ce.jsx)("div",{className:"ob-precos__periodo",children:(0,ce.jsx)(Li,{"aria-label":x("aui.price.period"),variant:"tray",size:"md",value:h,onChange:v,options:[{value:"month",label:x("aui.price.month")},{value:"year",label:x("aui.price.year")}]})}),(0,ce.jsx)("div",{className:"ob-precos__palco",onPointerDown:D,onPointerMove:B,onPointerUp:q,onPointerCancel:q,onClickCapture:H=>{b.current&&(b.current=!1,H.preventDefault(),H.stopPropagation())},children:(0,ce.jsx)("ul",{ref:I,className:"ob-precos__trilho",children:e.map((H,$)=>(0,ce.jsx)("li",{className:"ob-precos__item","data-frente":$===A||void 0,style:{"--d":$-A,zIndex:e.length-Math.abs($-A)},onClick:N===!1&&$!==A?()=>C($):void 0,children:(0,ce.jsx)(Fm,{plano:H,moeda:t,periodo:h,pessoas:y[H.id]??H.seats?.defaultValue??H.seats?.min??1,mudaPessoas:G=>T(R=>({...R,[H.id]:G})),escolhe:P,ocupado:w===H.id,verso:L===H.id,confirma:{...l,segue:j},fundo:N===!1&&$!==A})},H.id))})}),e.length>1&&(0,ce.jsx)("div",{className:"ob-precos__pontos",role:"group","aria-label":x("aui.price.plans"),onKeyDown:V,children:e.map((H,$)=>(0,ce.jsx)("button",{type:"button","aria-label":x("aui.price.go",{plan:H.name}),"aria-current":$===A||void 0,onClick:()=>C($),children:(0,ce.jsx)("i",{})},H.id))})]})}var yc=F(ue(),1);var it=e=>typeof e=="number"&&Number.isFinite(e),ia=e=>ye(e,e!==0&&Math.abs(e)<.01?{maximumSignificantDigits:3}:void 0);function ao(e,t){return t==="%"?ye(e/100,{style:"percent",maximumFractionDigits:2}):ia(e)+(t?" "+t:"")}var Ge=F(U(),1),Hm=({rumo:e})=>(0,Ge.jsx)("svg",{className:"ob-indicador__sinal",viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:ct[e==="same"?"minus":"arrow-right"]()}),Xn=({espera:e,largura:t,altura:a,children:i,...o})=>(0,Ge.jsxs)("div",{...o,"data-espera":e||void 0,children:[e?(0,Ge.jsx)("div",{className:"ob-indicador__guarda",children:i}):i,e&&(0,Ge.jsx)(Cn,{className:"ob-indicador__esqueleto",width:t,height:a,"aria-hidden":"true"})]});function _c({label:e,value:t,change:a,changeUnit:i,period:o,betterWhen:r="higher",chart:n,footer:s,loading:c=!1,className:l,...u}){re();let d=(0,yc.useId)(),p=t==null||t===""||Number.isNaN(t),m=p?"\u2013":typeof t=="number"?ia(t):String(t),h=m.length>15?"pequeno":m.length>9?"medio":void 0,v=it(a),f=!v||a===0?"same":a>0?"up":"down",g=f==="same"?"neutro":f==="up"==(r!=="lower")?"bom":"ruim",y=v||c&&(a!==void 0||o!=null),T=v||c?ao(Math.abs(v?a:10),i):"",w=v&&a===0;return(0,Ge.jsxs)("div",{...u,className:["ob-indicador",l].filter(Boolean).join(" "),role:"group","aria-labelledby":d,children:[(0,Ge.jsx)("p",{id:d,className:"ob-indicador__rotulo",children:e}),c&&(0,Ge.jsx)("span",{className:"ob-sr",role:"status",children:x("aui.loading")}),(0,Ge.jsx)(Xn,{espera:c,largura:"min(96px, 60%)",altura:24,className:"ob-indicador__valor","data-tamanho":h,children:p?(0,Ge.jsxs)(Ge.Fragment,{children:[(0,Ge.jsx)("span",{"aria-hidden":"true",children:m}),(0,Ge.jsx)("span",{className:"ob-sr",children:x("aui.noValue")})]}):m}),y&&(0,Ge.jsxs)(Xn,{espera:c,largura:"min(150px, 80%)",altura:12,className:"ob-indicador__linha",children:[(0,Ge.jsxs)("span",{className:"ob-indicador__mudanca","data-tom":g,"data-rumo":f,children:[(0,Ge.jsx)(Hm,{rumo:f}),w?x("aui.change.same"):(0,Ge.jsxs)(Ge.Fragment,{children:[(0,Ge.jsx)("span",{"aria-hidden":"true",children:T}),(0,Ge.jsx)("span",{className:"ob-sr",children:x("aui.change."+f,{amount:T})})]})]}),o!=null&&(0,Ge.jsxs)(Ge.Fragment,{children:[" ",(0,Ge.jsx)("span",{children:o})]})]}),n!=null&&(0,Ge.jsx)(Xn,{espera:c,largura:"100%",altura:10,className:"ob-indicador__grafico",children:n}),s!=null&&(0,Ge.jsx)("div",{className:"ob-indicador__pe",children:s})]})}var kc=F(ue(),1);var Te=F(U(),1),Om=200,qm=48,$m=5,Wm={p:200,m:380,g:620},Vm=7,jm=140,Um=14;function Km(e){let t=Math.min(...e),a=Math.max(...e);if(t===a){let l=Math.abs(t)>=1?Math.max(1,Math.abs(t)*.1):Math.abs(t)||1;t=t>=0?Math.max(0,t-l):t-l,a+=l}let i=l=>Number(l.toPrecision(15)),o=i((a-t)/3),r=10**Math.floor(Math.log10(o)),n=[1,2,5,10].map(l=>i(l*r)).find(l=>l>=o)??10*r;e.every(Number.isInteger)&&(n=Math.max(1,n));let s=Math.floor(i(t/n)),c=Math.ceil(i(a/n));return Array.from({length:c-s+1},(l,u)=>i((s+u)*n))}function Ym(e,t){if(t==="%")return e.map(a=>ao(a,"%"));if(Math.max(...e.map(Math.abs))>=1e4){let a=e.map(i=>ye(i,{notation:"compact",maximumFractionDigits:2}));if(new Set(a).size===a.length)return a}return e.map(a=>ye(a,{maximumFractionDigits:20}))}function Gm(e){let t=Math.max(...e.map(i=>String(i).length)),a=Math.min(jm,t*Vm);return Object.entries(Wm).map(([i,o])=>[i,Math.max(1,Math.ceil((a+Um)*(e.length-1)/(o-a)))])}function wc(e){let t=[];return e.forEach((a,i)=>{a!==null&&(i>0&&e[i-1]!==null?t.at(-1).push(i):t.push([i]))}),t}function Nc({label:e,labels:t,current:a,previous:i,currentLabel:o,previousLabel:r,unit:n,height:s,compact:c=!1,initialPoint:l,className:u,...d}){re();let[p,m]=(0,kc.useState)(null),h=t.length,v=s??(c?qm:Om),f=R=>t.map((W,ee)=>it(R?.[ee])?R[ee]:null),g=[{nome:o??x("aui.trend.current"),tipo:"atual",valores:f(a)}];i&&g.push({nome:r??x("aui.trend.previous"),tipo:"anterior",valores:f(i)});let y=g.flatMap(R=>R.valores).filter(R=>R!==null),T=["ob-grafico",c&&"ob-grafico--mini",u].filter(Boolean).join(" ");if(!y.length)return(0,Te.jsx)("div",{...d,className:T,role:"group","aria-label":e,children:(0,Te.jsx)("p",{className:"ob-grafico__vazio",style:{height:v},children:x("aui.trend.empty")})});let w=c?[]:Km(y),E=c?[]:Ym(w,n),L=c?Math.min(...y):w[0],_=c?Math.max(...y):w.at(-1),N=c?$m:0,M=R=>h===1?50:Number((R/(h-1)*100).toFixed(3)),S=R=>Number((_===L?v/2:N+(_-R)/(_-L)*(v-N*2)).toFixed(2)),I=Number.isInteger(l)&&l>=0&&l<h?l:null,k=p!==null&&p<h,b=k?p:I,A=I??t.findLastIndex((R,W)=>g.some(ee=>ee.valores[W]!==null)),O=(R,W)=>R.valores[W]===null?x("aui.noValue"):ao(R.valores[W],n),C=b??A,P=`${t[C]}: `+g.map(R=>(g.length>1?R.nome+" ":"")+O(R,C)).join(", "),D=R=>{let W=R.currentTarget.getBoundingClientRect();W.width&&m(Math.max(0,Math.min(h-1,Math.round((R.clientX-W.left)/W.width*(h-1)))))},B=R=>{if(!(R.altKey||R.ctrlKey||R.metaKey)){if(R.key==="Escape"){if(!k)return;m(null),R.stopPropagation()}else{let W={ArrowRight:C+1,ArrowUp:C+1,ArrowLeft:C-1,ArrowDown:C-1,Home:0,End:h-1}[R.key];if(W===void 0)return;m(Math.max(0,Math.min(h-1,W)))}R.preventDefault()}},q=b===null?[]:g.map(R=>R.valores[b]).filter(R=>R!==null).map(S),V=q.length?Math.min(...q):v/2,j=q.length?Math.max(...q):v/2,H=R=>({left:M(R)+"%","--desliza":-M(R)+"%"}),$=V>=v-j?{bottom:v-V+14}:{top:j+14},G=c?[]:Gm(t);return(0,Te.jsxs)("div",{...d,className:T,children:[!c&&g.length>1&&(0,Te.jsx)("div",{className:"ob-grafico__legenda","aria-hidden":"true",children:g.map(R=>(0,Te.jsxs)("span",{children:[(0,Te.jsx)("i",{className:"ob-grafico__amostra","data-serie":R.tipo}),R.nome]},R.tipo))}),(0,Te.jsxs)("div",{className:"ob-grafico__corpo",children:[!c&&(0,Te.jsx)("div",{className:"ob-grafico__valores","aria-hidden":"true",style:{height:v},children:w.map((R,W)=>(0,Te.jsx)("span",{style:{top:S(R)},suppressHydrationWarning:!0,children:E[W]},R))}),(0,Te.jsxs)("div",{className:"ob-grafico__area","data-mexendo":k||void 0,style:{height:v},tabIndex:0,role:"slider","aria-label":e,"aria-orientation":"horizontal","aria-valuemin":1,"aria-valuemax":h,"aria-valuenow":C+1,"aria-valuetext":P,onPointerMove:D,onPointerDown:D,onPointerLeave:R=>{R.pointerType!=="touch"&&m(null)},onFocus:()=>m(R=>R??A),onBlur:()=>m(null),onKeyDown:B,children:[w.map(R=>(0,Te.jsx)("span",{className:"ob-grafico__apoio","data-zero":R===0&&L<0||void 0,style:{top:S(R)}},R)),b!==null&&(k||!c)&&(0,Te.jsx)("span",{className:"ob-grafico__guia",style:{left:M(b)+"%"}}),(0,Te.jsx)("svg",{className:"ob-grafico__linhas",viewBox:`0 0 100 ${v}`,preserveAspectRatio:"none","aria-hidden":"true",focusable:"false",children:[...g].reverse().map(R=>(0,Te.jsx)("path",{"data-serie":R.tipo,vectorEffect:"non-scaling-stroke",d:wc(R.valores).filter(W=>W.length>1).map(W=>"M"+W.map(ee=>`${M(ee)} ${S(R.valores[ee])}`).join("L")).join("")},R.tipo))}),[...g].reverse().flatMap(R=>wc(R.valores).filter(W=>W.length===1).map(([W])=>(0,Te.jsx)("span",{className:"ob-grafico__ponto","data-serie":R.tipo,style:{left:M(W)+"%",top:S(R.valores[W])}},R.tipo+W))),b!==null&&[...g].reverse().map(R=>R.valores[b]!==null&&(0,Te.jsx)("span",{className:"ob-grafico__ponto","data-marcado":"","data-serie":R.tipo,style:{left:M(b)+"%",top:S(R.valores[b])}},R.tipo)),b!==null&&(k||!c)&&(0,Te.jsxs)("div",{className:"ob-grafico__etiqueta","aria-hidden":"true",style:{...H(b),...$},children:[(0,Te.jsx)("span",{className:"ob-grafico__quando",children:t[b]}),g.map(R=>(0,Te.jsxs)("span",{className:"ob-grafico__par",children:[g.length>1&&(0,Te.jsxs)("span",{className:"ob-grafico__nome",children:[(0,Te.jsx)("i",{className:"ob-grafico__amostra","data-serie":R.tipo}),R.nome]}),(0,Te.jsx)("strong",{children:O(R,b)})]},R.tipo))]})]}),!c&&(0,Te.jsx)("div",{className:"ob-grafico__datas","aria-hidden":"true",children:t.map((R,W)=>{let ee=G.filter(([,Q])=>(h-1-W)%Q===0).map(([Q])=>Q).join(" ");return ee&&(0,Te.jsx)("span",{"data-cabe":ee,style:H(W),children:R},W)})})]}),(0,Te.jsx)("div",{className:"ob-sr",children:(0,Te.jsxs)("table",{children:[(0,Te.jsx)("caption",{children:e}),(0,Te.jsx)("thead",{children:(0,Te.jsxs)("tr",{children:[(0,Te.jsx)("td",{}),g.map(R=>(0,Te.jsx)("th",{scope:"col",children:R.nome},R.tipo))]})}),(0,Te.jsx)("tbody",{children:t.map((R,W)=>(0,Te.jsxs)("tr",{children:[(0,Te.jsx)("th",{scope:"row",children:R}),g.map(ee=>(0,Te.jsx)("td",{children:O(ee,W)},ee.tipo))]},W))})]})})]})}var Bo=F(ue(),1);var et=F(U(),1),Pi=240,Do=96,Xm=1.25,io=(e,t)=>{let a=e*Math.PI/180;return[120+t*Math.sin(a),120-t*Math.cos(a)].map(i=>i.toFixed(2))},Zm=`M${io(-Pi/2,Do).join(" ")}A${Do} ${Do} 0 1 1 ${io(Pi/2,Do).join(" ")}`,Qm=[["s",3,"shade"],["l",-3,"light"]],Jm=({id:e})=>(0,et.jsxs)("filter",{id:e,x:"-10%",y:"-10%",width:"120%",height:"120%",colorInterpolationFilters:"sRGB",children:[Qm.map(([t,a,i])=>[(0,et.jsx)("feFlood",{style:{floodColor:`var(--color-relief-${i})`},result:t},t),(0,et.jsx)("feComposite",{in:t,in2:"SourceAlpha",operator:"out",result:t+1},t+1),(0,et.jsx)("feGaussianBlur",{in:t+1,stdDeviation:"3",result:t+2},t+2),(0,et.jsx)("feOffset",{in:t+2,dx:a,dy:a,result:t+3},t+3),(0,et.jsx)("feComposite",{in:t+3,in2:"SourceAlpha",operator:"in",result:t+4},t+4)]),(0,et.jsxs)("feMerge",{children:[(0,et.jsx)("feMergeNode",{in:"SourceGraphic"}),(0,et.jsx)("feMergeNode",{in:"s4"}),(0,et.jsx)("feMergeNode",{in:"l4"})]})]}),ef=(e,t)=>{let a=Number((e/t*100).toPrecision(12));return e<t?Math.min(99,Math.round(a)):Math.floor(a)};function Mc({value:e,goal:t,max:a,label:i,goalLabel:o,format:r=ia,className:n,...s}){re();let c=(0,Bo.useRef)(null),l="ob-meta"+(0,Bo.useId)().replace(/\W/g,""),u=it(e),d=it(t)&&t>0?t:null,p=Math.max(d??0,it(a)?a:(d??(u?Math.abs(e):0))*Xm)||1,m=u?Math.max(0,Math.min(1,e/p)):0,h=Ri(u?e:null);Za(c,m*Pi/360,S=>({raio:S.clientWidth*.4,grosso:S.clientWidth*.021,centro:S.clientWidth/2}),{comeco:-Pi/2});let v=S=>x("aui.goal.of",{percent:ye(ef(S,d)/100,{style:"percent",maximumFractionDigits:0})}),f=!u||!d?null:e===d?x("aui.goal.met"):e<d?x("aui.goal.left",{count:d-e,amount:r(d-e)}):x("aui.goal.over",{amount:r(e-d)}),g=u?String(r(e)):"\u2014",y=-Pi/2+Pi*(d??0)/p,[T,w]=io(y,115),E=Math.sin(y*Math.PI/180),[L,_]=io(y,85),[N,M]=io(y,107);return(0,et.jsxs)("div",{...s,className:["ob-meta",n].filter(Boolean).join(" "),role:"meter","aria-label":i,"aria-valuemin":0,"aria-valuemax":p,"aria-valuenow":u?Math.max(0,Math.min(p,e)):0,"aria-valuetext":u?[g,d&&v(e),f].filter(Boolean).join(", "):x("aui.noValue"),children:[(0,et.jsxs)("div",{className:"ob-meta__arco",style:{"--letras":g.length},children:[(0,et.jsxs)("svg",{viewBox:"0 0 240 196","aria-hidden":"true",focusable:"false",children:[(0,et.jsx)(Jm,{id:l}),(0,et.jsx)("path",{d:Zm,filter:`url(#${l})`})]}),(0,et.jsx)("span",{ref:c,className:"ob-meta__traco"}),d&&(0,et.jsx)("svg",{viewBox:"0 0 240 196","aria-hidden":"true",focusable:"false",children:(0,et.jsx)("line",{x1:L,y1:_,x2:N,y2:M})}),d&&(0,et.jsx)("small",{className:"ob-meta__nome","data-lado":E>.35?"fim":E<-.35?"comeco":void 0,style:{left:T/240*100+"%",top:w/196*100+"%"},children:o??x("aui.goal.name")}),(0,et.jsxs)("span",{className:"ob-meta__meio",children:[(0,et.jsx)("strong",{children:h===null||!u?g:r(h)}),u&&d&&(0,et.jsx)("span",{children:v(h??e)})]})]}),f&&(0,et.jsx)("p",{className:"ob-meta__falta",children:f})]})}var ti=F(ue(),1);var oa=F(U(),1),tf=e=>[...e].sort((t,a)=>(it(a.value)?a.value:-1/0)-(it(t.value)?t.value:-1/0)||0);function af({item:e,topo:t,primeiro:a,format:i}){let o=(0,ti.useRef)(null),r=it(e.value),n=Ri(r?e.value:null);return Za(o,r&&t>0?Math.max(0,e.value/t):0,s=>({comprimento:s.clientWidth,alto:s.clientHeight,grosso:4,borda:s.clientHeight/2})),(0,oa.jsxs)("li",{"data-id":e.id,"data-primeiro":a||void 0,children:[(0,oa.jsx)("span",{className:"ob-ranking__nome",children:e.label}),(0,oa.jsx)("span",{ref:o,className:"ob-ranking__sulco","aria-hidden":"true"}),(0,oa.jsx)("b",{className:"ob-ranking__valor",children:r?i(n??e.value):(0,oa.jsxs)(oa.Fragment,{children:[(0,oa.jsx)("span",{"aria-hidden":"true",children:"\u2014"}),(0,oa.jsx)("span",{className:"ob-sr",children:x("aui.noValue")})]})})]})}function Cc({items:e,label:t,format:a=ia,className:i,...o}){re();let r=(0,ti.useRef)(null),n=(0,ti.useRef)(new Map),s=(0,ti.useRef)(new Map),c=tf(e),l=it(c[0]?.value)?c[0].value:0,u=JSON.stringify(c.map(d=>d.id));return(0,ti.useLayoutEffect)(()=>{let d=n.current,p=new Map;for(let m of r.current.children){let h=m.dataset.id,v=m.offsetTop;if(p.set(h,v),!d.has(h)||fe()||typeof m.animate!="function")continue;let f=parseFloat(getComputedStyle(m).translate.split(" ")[1])||0,g=d.get(h)+f-v;s.current.get(h)?.cancel(),Math.abs(g)>.5&&s.current.set(h,m.animate([{translate:`0 ${g}px`},{translate:"0 0"}],{duration:In,easing:"cubic-bezier(0.5, 0, 0.2, 1)"}))}n.current=p},[u]),(0,ti.useLayoutEffect)(()=>{let d=new ResizeObserver(()=>{n.current=new Map([...r.current.children].map(p=>[p.dataset.id,p.offsetTop]))});return d.observe(r.current),()=>d.disconnect()},[]),(0,oa.jsx)("ol",{...o,ref:r,role:"list","aria-label":t,className:["ob-ranking",i].filter(Boolean).join(" "),children:c.map((d,p)=>(0,oa.jsx)(af,{item:d,topo:l,primeiro:p===0&&l>0,format:a},d.id))})}var xt=F(U(),1);function of(e){let t=e.slice(1).map((i,o)=>it(i)&&it(e[o])&&e[o]>0?i/e[o]:null),a=Math.min(...t.filter(i=>i!==null));return{taxas:t,pior:a<1?t.indexOf(a):-1}}function nf({etapa:e,topo:t,taxa:a,pior:i,format:o}){let r=it(e.value),n=Ri(r?e.value:null),s=a==null?null:ye(a,{style:"percent",maximumFractionDigits:0});return(0,xt.jsxs)("li",{children:[(0,xt.jsx)("strong",{children:r?o(n??e.value):(0,xt.jsxs)(xt.Fragment,{children:[(0,xt.jsx)("span",{"aria-hidden":"true",children:"\u2014"}),(0,xt.jsx)("span",{className:"ob-sr",children:x("aui.noValue")})]})}),(0,xt.jsx)("span",{className:"ob-funil__tubo","data-vazio":!(r&&e.value>0)||void 0,style:{"--parte":r&&t>0?Math.max(0,e.value/t):0},"aria-hidden":"true",children:(0,xt.jsx)("i",{})}),(0,xt.jsx)("span",{className:"ob-funil__nome",children:e.label}),s&&(0,xt.jsxs)("span",{className:"ob-funil__passa","data-pior":i||void 0,children:[(0,xt.jsx)("span",{"aria-hidden":"true",children:s}),(0,xt.jsx)("span",{className:"ob-sr",children:x("aui.funnel.pass",{percent:s})})]})]})}function Ec({stages:e,label:t,format:a=ia,unit:i,className:o,...r}){re();let n=e.map(p=>p.value),{taxas:s,pior:c}=of(n),l=Math.max(0,...n.filter(it)),u=c<0?0:n[c]-n[c+1],d=typeof i=="function"?i(u):i;return(0,xt.jsxs)("div",{...r,className:["ob-funil",o].filter(Boolean).join(" "),role:"group","aria-label":t,children:[(0,xt.jsx)("ol",{role:"list",style:{"--etapas":e.length},children:e.map((p,m)=>(0,xt.jsx)(nf,{etapa:p,topo:l,taxa:s[m],pior:m===c,format:a},p.id??m))}),c>=0&&(0,xt.jsxs)("p",{children:[x("aui.funnel.loss")," ",(0,xt.jsx)("b",{children:x("aui.funnel.step",{from:e[c].label,to:e[c+1].label})}),", ",a(u),d?" "+d:""]})]})}var Pt=F(ue(),1);var Ue=F(U(),1);function Tc({onAsk:e,onApply:t,onUndo:a,onDiscard:i,suggestions:o=[],onDictate:r,dictating:n=!1,value:s,defaultValue:c="",onChange:l,label:u,placeholder:d,disabled:p=!1,className:m,style:h,ref:v,...f}){re();let[g,y]=(0,Pt.useState)(c),T=s??g,[w,E]=(0,Pt.useState)("livre"),[L,_]=(0,Pt.useState)(null),[N,M]=(0,Pt.useState)(!1),[S,I]=(0,Pt.useState)(!1),k=(0,Pt.useRef)(null),b=(0,Pt.useRef)(null),A=(0,Pt.useRef)(null),O=(0,Pt.useRef)(null),C=(0,Pt.useRef)(null),P=(0,Pt.useId)(),D=Y=>{s===void 0&&y(Y),l?.(Y)},B=()=>{O.current?.abort(),O.current=null},q=(Y,he=null)=>{E(Y),_(he),I(!1)};(0,Pt.useEffect)(()=>B,[]),(0,Pt.useEffect)(()=>{C.current?.current?.focus({preventScroll:!0}),C.current=null},[w]);let V=async Y=>{if(!Y.trim()||N)return;B();let he=O.current=new AbortController;q("pensa");try{let Xe=await e(Y.trim(),{signal:he.signal});if(he.signal.aborted)return;typeof Xe=="string"?q("texto",{answer:Xe}):Xe?.changes?.length?q("confere",Xe):q("texto",{answer:Xe?.answer??x("aui.ask.nothing")})}catch{he.signal.aborted||q("texto",{answer:x("aui.ask.failed")})}},j=async(Y,he)=>{if(!N){M(!0),I(!1);try{await Y?.(L),he()}catch{I(!0)}finally{M(!1)}}},H=()=>j(t,()=>{C.current=a?A:k,D(""),q("feito",L)}),$=()=>j(a,()=>{C.current=k,q("livre")}),G=()=>{N||(C.current=k,i?.(L),q("livre"))},R=Y=>{Y.key!=="Escape"||w!=="pensa"&&w!=="confere"||N||(Y.preventDefault(),Y.stopPropagation(),w==="confere"?G():(B(),q("livre")))},W=L?.changes??[],ee=L?.done??x("aui.ask.done"),Q=p||!T.trim()||w==="pensa",te=S?x("aui.ask.failed"):w==="pensa"?x("aui.ask.thinking"):w==="texto"?L.answer:w==="feito"?ee:w==="confere"?[x("aui.ask.review"),...W.map(Y=>`${Y.label}: ${Y.from!=null?Y.from+" "+x("aui.ask.becomes")+" ":""}${Y.to}`)].join(". "):"";return(0,Ue.jsxs)("div",{className:["ob-pede",m].filter(Boolean).join(" "),style:h,onKeyDown:R,children:[(0,Ue.jsx)("span",{className:"ob-sr",role:"status",children:te}),w==="confere"&&(0,Ue.jsxs)("div",{className:"ob-pede__muda",role:"group","aria-labelledby":P,children:[(0,Ue.jsx)("h3",{id:P,children:x("aui.ask.review")}),(0,Ue.jsx)("dl",{children:W.map((Y,he)=>(0,Ue.jsxs)("div",{children:[(0,Ue.jsx)("dt",{children:Y.label}),(0,Ue.jsxs)("dd",{children:[Y.from!=null&&(0,Ue.jsxs)(Ue.Fragment,{children:[(0,Ue.jsx)("s",{children:Y.from}),(0,Ue.jsxs)("span",{className:"ob-sr",children:[" ",x("aui.ask.becomes")," "]})]}),Y.to]})]},Y.id??he))}),S&&(0,Ue.jsx)("p",{children:x("aui.ask.failed")}),(0,Ue.jsxs)("div",{className:"ob-pede__botoes",children:[(0,Ue.jsx)(Ve,{size:"md",loading:N,onClick:H,children:x("aui.ask.apply")}),(0,Ue.jsx)(Ve,{size:"md",variant:"ghost",onClick:G,children:x("aui.ask.discard")})]})]}),(w==="texto"||w==="feito")&&(0,Ue.jsxs)("div",{className:"ob-pede__resposta",children:[(0,Ue.jsx)("p",{children:S?x("aui.ask.failed"):w==="feito"?ee:L.answer}),w==="feito"&&a&&(0,Ue.jsx)(Ve,{ref:A,size:"sm",variant:"secondary",loading:N,onClick:$,children:x("aui.ask.undo")})]}),(0,Ue.jsxs)("form",{className:"ob-pede__campo",onSubmit:Y=>{Y.preventDefault(),Q||V(T)},children:[(0,Ue.jsx)(de,{nome:"wand"}),(0,Ue.jsx)("input",{...f,disabled:p,ref:zi(k,v),type:"text",autoComplete:"off",enterKeyHint:"send","aria-label":u??x("aui.ask.label"),placeholder:d??x("aui.ask.placeholder"),value:T,onChange:Y=>D(Y.target.value)}),(0,Ue.jsx)(Ao,{botao:b,rotulo:x("aui.ask.send"),vazio:!T.trim(),parado:Q,espera:w==="pensa",onDictate:r,dictating:n,disabled:p})]}),o.length>0&&w!=="confere"&&(0,Ue.jsx)("div",{className:"ob-pede__ideias",children:o.map(Y=>(0,Ue.jsx)(Ve,{size:"sm",variant:"secondary",disabled:p,onClick:()=>{b.current.focus({preventScroll:!0}),D(Y),V(Y)},children:Y},Y))})]})}var na=F(ue(),1);var tt=F(U(),1),oo=64,Ho=104,rf=82,Zn=90,sf=13,cf=60,Fo=30,Qn=60,uf=1.8,er={idle:"aui.voice.start",listening:"aui.voice.stop",thinking:"aui.cancel",speaking:"aui.voice.hush"},Sc=["listening","thinking","speaking"],Lc=e=>[Math.sin(e*2*Math.PI),-Math.cos(e*2*Math.PI)],Ii=e=>e.toFixed(2),Jn=(e,t)=>{let[a,i]=Lc(e/oo);return[Ii(Ho+a*t),Ii(Ho+i*t)]},Ac=(e,t)=>{let[a,i]=Jn(e,rf),[o,r]=Jn(e,t);return{x1:a,y1:i,x2:o,y2:r}};function Rc(e,t,a,i=0){let o=.05+.15*e+.05*a,r=28,n=Array.from({length:r},(c,l)=>{let u=l/r,[d,p]=Lc(u),m=(27+5*e)*(1-i)*(1+o*Math.sin(6*Math.PI*u+t*1.7)+o*.8*Math.sin(4*Math.PI*u-t*1.2));return[Ho+d*m,Ho+p*m]}),s=(c,l)=>Ii((c[0]+l[0])/2)+" "+Ii((c[1]+l[1])/2);return"M"+s(n[r-1],n[0])+n.map((c,l)=>"Q"+Ii(c[0])+" "+Ii(c[1])+" "+s(c,n[(l+1)%r])).join("")+"Z"}function lf(e,t){let a=typeof e=="function"?e():e;return it(a)?Math.min(1,Math.max(0,a)):.28+.14*Math.sin(t*2.6)}var df=e=>e.toque?.34*Math.sin(2*Math.PI*(1-e.toque))*e.toque:0;function pf(e,t){let a=(t.listening+t.speaking)*t.voz,i=e.querySelectorAll(".ob-voz__viva");for(let o=0;o<oo;o++){let r=.5+.5*Math.sin(o*.9+t.t*7)*Math.sin(o*.37-t.t*4),n=((t.t*.8-o/oo)%1+1)%1,[s,c]=Jn(o,Zn+sf*a*r);i[o].setAttribute("x2",s),i[o].setAttribute("y2",c),i[o].style.opacity=Math.min(1,(t.listening+t.speaking)*(.35+.65*r)+t.thinking*Math.max(0,1-n/.32)).toFixed(3)}e.lastElementChild.setAttribute("d",Rc(a,t.t,t.thinking,df(t)))}function mf(e,t){let a=r=>{let n=Math.min(r*Qn,t.som.length-1.001),s=Math.floor(n);return t.som[s]+(t.som[s+1]-t.som[s])*(n-s)},i=.5+.5*Math.sin(t.t*2.6),o=e.children;for(let r=0;r<Fo;r++){let n=r/(Fo-1),s=Math.abs(n-.5),c=t.listening*a((Fo-1-r)*.055)+t.speaking*a(s*1.6)*(1-.6*s)+t.thinking*.42*Math.exp(-(((n-i)/.12)**2));o[r].style.transform=`scaleY(${(.1+.9*Math.min(1,c)).toFixed(3)})`}}function zc(e,t,a){let i=(0,na.useRef)(null),o=(0,na.useRef)(t),r=(0,na.useRef)(null);return(0,na.useEffect)(()=>{o.current=t}),(0,na.useEffect)(()=>{let n={t:1.2,voz:0,toque:0,listening:0,thinking:0,speaking:0,state:"idle",som:new Array(Math.ceil(uf*Qn)).fill(0)},s=0,c=0,l=0,u=d=>{let p=c?Math.min(.05,(d-c)/1e3):0,m=lf(o.current,n.t);for(c=d,n.t+=p,n.voz+=(m-n.voz)*Math.min(1,p*(m>n.voz?20:9)),l+=p*Qn;l>=1;l--)n.som.pop(),n.som.unshift(n.voz);n.toque=Math.max(0,n.toque-p/.5);let h=n.toque>0;for(let v of Sc){let f=n.state===v?1:0;n[v]+=(f-n[v])*Math.min(1,p*7),Math.abs(f-n[v])<.004&&(n[v]=f),(f||n[v])&&(h=!0)}a(i.current,n),s=h?requestAnimationFrame(u):0,h||(n.voz=0,n.som.fill(0))};return r.current={vai(d){if(n.state=d,!fe())return this.liga();for(let p of Sc)n[p]=d===p?1:0;n.voz=.5,n.som.forEach((p,m)=>{n.som[m]=.25+.35*Math.abs(Math.sin(m*.21))}),a(i.current,n)},toca(){fe()||(n.toque=1,this.liga())},liga(){s||(c=0,s=requestAnimationFrame(u))}},()=>{cancelAnimationFrame(s),r.current=null}},[]),(0,na.useEffect)(()=>{r.current?.vai(e)},[e]),{alvo:i,toca:()=>r.current?.toca()}}function Pc(e,t,a){!fe()&&typeof e.animate=="function"&&e.animate([{offset:.3,transform:`scale(${t})`,boxShadow:`var(${a})`}],{duration:420,easing:"cubic-bezier(0.3, 0, 0.3, 1)"})}function ff({espera:e,children:t}){let[a]=(0,na.useState)(e);return(0,tt.jsx)("span",{className:"ob-voz__palavra",style:{animationDelay:a+"ms"},children:t})}function hf({texto:e}){let t=(0,na.useRef)(0),a=e.trim().split(/\s+/);return(0,na.useEffect)(()=>{t.current=a.length}),a.map((i,o)=>(0,tt.jsxs)("span",{children:[o?" ":"",(0,tt.jsx)(ff,{espera:Math.max(0,o-t.current)*cf,children:i})]},o))}function Ic(e){let t=er[e]?e:"idle",[a,i]=(0,na.useState)({agora:t,n:0,mudou:!1});return a.agora!==t&&i({agora:t,n:a.n+(t==="listening"||t==="speaking"?1:0),mudou:!0}),{agora:t,vez:a.n,mudou:a.mudou}}function Dc({agora:e,vez:t,text:a,hint:i}){let o=typeof a=="string"?a.trim():"";return(0,tt.jsxs)("div",{className:"ob-voz__fala",children:[(0,tt.jsx)("span",{role:"status",children:(0,tt.jsx)(Pa,{tone:e==="idle"?"neutral":"info",dot:!0,children:x("aui.voice."+e)})}),(0,tt.jsx)("p",{"data-quieta":e==="idle"||e==="thinking"||void 0,children:o?(0,tt.jsx)(hf,{texto:o},t):e==="idle"?i??x("aui.voice.hint"):null})]})}var Bc=(...e)=>e.filter(Boolean).join(" ");function Fc({state:e="idle",level:t,text:a,hint:i,disabled:o=!1,onClick:r,className:n,style:s,...c}){re();let{agora:l,vez:u}=Ic(e),{alvo:d,toca:p}=zc(l,t,pf);return(0,tt.jsxs)("div",{className:Bc("ob-voz",n),style:s,children:[(0,tt.jsx)("button",{type:"button","aria-label":x(er[l]),...c,disabled:o,className:"ob-voz__botao","data-estado":l,onClick:m=>{Pc(m.currentTarget,.94,"--shadow-raised-sm"),p(),r?.(m)},children:(0,tt.jsxs)("svg",{ref:d,viewBox:"0 0 208 208","aria-hidden":"true",focusable:"false",children:[Array.from({length:oo},(m,h)=>(0,tt.jsx)("line",{...Ac(h,Zn)},h)),Array.from({length:oo},(m,h)=>(0,tt.jsx)("line",{className:"ob-voz__viva",...Ac(h,Zn),style:{opacity:0}},"v"+h)),(0,tt.jsx)("path",{d:Rc(0,1.2,0)})]})}),(0,tt.jsx)(Dc,{agora:l,vez:u,text:a,hint:i})]})}function Hc({state:e="idle",level:t,text:a,hint:i,disabled:o=!1,onClick:r,className:n,style:s,...c}){re();let{agora:l,vez:u,mudou:d}=Ic(e),{alvo:p}=zc(l,t,mf),m=l==="idle";return(0,tt.jsxs)("div",{className:Bc("ob-voz ob-voz--fita",n),style:s,children:[(0,tt.jsxs)("div",{className:"ob-voz__fita","data-estado":l,"data-parada":o||void 0,children:[(0,tt.jsx)("button",{type:"button","aria-label":x(er[l]),...c,disabled:o,onClick:h=>{Pc(h.currentTarget,.88,"--shadow-inset-sm"),r?.(h)},children:(0,tt.jsx)("span",{"data-entra":d||void 0,children:(0,tt.jsx)(de,{nome:m?"mic":"square",size:20})},String(m))}),(0,tt.jsx)("div",{ref:p,className:"ob-voz__barras","aria-hidden":"true",children:Array.from({length:Fo},(h,v)=>(0,tt.jsx)("i",{},v))})]}),(0,tt.jsx)(Dc,{agora:l,vez:u,text:a,hint:i})]})}var _t=F(ue(),1);var yt=F(U(),1);function gf({de:e,quem:t,nova:a,children:i}){let[o]=(0,_t.useState)(a);return(0,yt.jsxs)("div",{className:"ob-conversa__balao","data-de":e,"data-entra":o||void 0,children:[(0,yt.jsxs)("span",{className:"ob-sr",children:[t," "]}),i]})}function Oc({messages:e,onSend:t,waiting:a=!1,theirName:i,label:o,suggestions:r=[],onDictate:n,dictating:s=!1,value:c,defaultValue:l="",onChange:u,placeholder:d,disabled:p=!1,className:m,style:h,ref:v,...f}){re();let[g,y]=(0,_t.useState)(l),T=c??g,w=(0,_t.useRef)(T),[E,L]=(0,_t.useState)(!1),[_,N]=(0,_t.useState)(!1),[M,S]=(0,_t.useState)(!1),I=(0,_t.useRef)(null),k=(0,_t.useRef)(null),b=(0,_t.useRef)(null),A=(0,_t.useRef)(!1),O=(0,_t.useRef)(!0),C=(0,_t.useRef)(0),P=(0,_t.useRef)(null);(0,_t.useEffect)(()=>{w.current=T}),(0,_t.useEffect)(()=>S(!0),[]);let D=$=>{w.current=$,c===void 0&&y($),u?.($)},B=e.at(-1),q=e.length+"|"+(B?.id??"")+"|"+a;(0,_t.useLayoutEffect)(()=>{let $=I.current,G=P.current!==null&&P.current!==q,R=G&&B?.from==="me"&&P.current.split("|")[1]!==String(B.id);(O.current||R)&&(O.current=!0,$.scrollTo({top:$.scrollHeight,behavior:G&&!fe()?"smooth":"auto"})),P.current=q});let V=$=>{let G=$.currentTarget;G.scrollHeight-G.clientHeight-G.scrollTop<24?O.current=!0:G.scrollTop<C.current&&(O.current=!1),C.current=G.scrollTop},j=async $=>{let G=$.trim();if(!(!G||A.current||p)){A.current=!0,N(!1),D("");try{let R=t(G);typeof R?.then=="function"&&(L(!0),await R)}catch{D([G,w.current].filter(Boolean).join(" ")),N(!0)}finally{A.current=!1,L(!1)}}},H=!T.trim();return(0,yt.jsxs)("div",{className:["ob-conversa",m].filter(Boolean).join(" "),style:h,children:[(0,yt.jsxs)("div",{ref:I,className:"ob-conversa__rola",role:"log","aria-label":o??x("aui.chat.label"),tabIndex:0,onScroll:V,children:[e.map($=>(0,yt.jsx)(gf,{de:$.from,nova:M,quem:$.from==="me"?x("aui.chat.mine"):i?i+":":x("aui.chat.theirs"),children:$.text},$.id)),a&&(0,yt.jsxs)("div",{className:"ob-conversa__balao","data-de":"them","data-entra":M||void 0,children:[(0,yt.jsx)("span",{className:"ob-sr",children:x("aui.chat.waiting")}),(0,yt.jsxs)("span",{className:"ob-conversa__espera","aria-hidden":"true",children:[(0,yt.jsx)("i",{}),(0,yt.jsx)("i",{}),(0,yt.jsx)("i",{})]})]})]}),(0,yt.jsx)("span",{className:"ob-sr",role:"status",children:_?x("aui.chat.failed"):""}),(0,yt.jsx)(Ja,{erro:_?x("aui.chat.failed"):null,children:(0,yt.jsxs)("form",{className:"ob-pede__campo ob-conversa__campo",onSubmit:$=>{$.preventDefault(),!H&&(j(T),k.current.focus({preventScroll:!0}))},children:[(0,yt.jsx)("input",{...f,disabled:p,ref:zi(k,v),type:"text",autoComplete:"off",enterKeyHint:"send","aria-invalid":_||void 0,"aria-label":x("aui.chat.message"),placeholder:d??x("aui.chat.placeholder"),value:T,onChange:$=>{N(!1),D($.target.value)}}),(0,yt.jsx)(Ao,{botao:b,rotulo:x("aui.chat.send"),vazio:H,parado:p||H||E,espera:E,onDictate:n,dictating:s,disabled:p})]})}),r.length>0&&(0,yt.jsx)("div",{className:"ob-pede__ideias",children:r.map($=>(0,yt.jsx)(Ve,{size:"sm",variant:"secondary",disabled:p,onClick:()=>{b.current.focus({preventScroll:!0}),j($)},children:$},$))})]})}var no=F(ue(),1);var De=F(U(),1),tr=4;function Ha(e){if(e instanceof Date)return Number.isNaN(e.getTime())?null:e.getHours()*60+e.getMinutes();let t=/^(\d{1,2}):(\d{2})$/.exec(e??"");return t&&t[1]<24&&t[2]<60?t[1]*60+ +t[2]:null}var qc=(e,t)=>ye(e,{style:"unit",unit:t,unitDisplay:"short"}),Oo=e=>[e>=60&&qc(Math.floor(e/60),"hour"),(e%60>0||e<60)&&qc(e%60,"minute")].filter(Boolean).join(" ");function bf(e,t){let a=e.map(n=>({...n,min:Ha(n.time)})).sort((n,s)=>(n.min??1/0)-(s.min??1/0)||0),i=n=>t!==null&&n.min!==null&&n.min<=t,o=t===null?-1:a.findIndex(n=>n.min!==null&&n.min>t),r=Math.max(0,Math.min((o<0?t===null?0:a.length:o)-1,a.length-tr));return a.map((n,s)=>({...n,passou:i(n),proximo:s===o})).slice(r,r+tr)}var vf=e=>new Intl.DateTimeFormat(Ke(),{hour:"numeric",minute:"2-digit",timeZone:"UTC"}).formatToParts(new Date(Date.UTC(2e3,0,1,0,e)));function Ua(e,t,a){let i=Ha(e);if(i===null||t)return t&&i!==null?t(e):e;let o=vf(i);if(!a)return o.map(s=>s.value).join("");let r=o.filter(s=>s.type!=="dayPeriod").map(s=>s.value).join("").trim(),n=o.find(s=>s.type==="dayPeriod")?.value;return n?(0,De.jsxs)(De.Fragment,{children:[(0,De.jsx)("span",{children:r})," ",(0,De.jsx)("small",{children:n})]}):r}function xf({time:e,format:t}){let[a,i]=(0,no.useState)({time:e,n:0});a.time!==e&&i({time:e,n:a.n+1});let o=Ha(e);return(0,De.jsx)("time",{className:"ob-dia__hora","data-muda":a.n>0||void 0,dateTime:o===null?void 0:String(Math.floor(o/60)).padStart(2,"0")+":"+String(o%60).padStart(2,"0"),children:Ua(e,t,!0)},a.n)}function $c({items:e=[],now:t,label:a,doneText:i,loading:o=!1,format:r,className:n,...s}){re();let[c,l]=(0,no.useState)(null),u=t!==void 0;(0,no.useEffect)(()=>{if(u)return;let y=()=>l(Ha(new Date)),T=setInterval(y,1e4);return y(),()=>clearInterval(T)},[u]);let d=u?Ha(t):c,p=o?[]:bf(e,d),m=p.find(y=>y.was!=null&&!y.passou),h=p.find(y=>y.proximo),v=d!==null&&!h,f=m&&{name:(0,De.jsx)("b",{children:m.label}),was:(0,De.jsxs)(De.Fragment,{children:[(0,De.jsx)("s",{children:Ua(m.was,r)}),(0,De.jsxs)("span",{className:"ob-sr",children:[" ",x("aui.ask.becomes")]})]}),time:(0,De.jsx)("b",{children:Ua(m.time,r)})},g=Array.from({length:Math.min(tr,e.length||3)},(y,T)=>T);return(0,De.jsxs)("div",{...s,className:["ob-dia",n].filter(Boolean).join(" "),"aria-busy":o||void 0,children:[(0,De.jsx)("span",{className:"ob-sr",role:"status",children:o?x("aui.loading"):m?Qa("aui.day.changed",{...f,was:(0,De.jsxs)(De.Fragment,{children:[Ua(m.was,r)," ",x("aui.ask.becomes")]})}):""}),o?(0,De.jsx)("div",{className:"ob-dia__colunas","data-vazia":"","aria-hidden":"true",style:{"--colunas":g.length},children:g.map(y=>(0,De.jsxs)("div",{children:[(0,De.jsx)("i",{}),(0,De.jsx)("i",{}),(0,De.jsx)("i",{})]},y))}):p.length>0&&(0,De.jsx)("ol",{className:"ob-dia__colunas",role:"list","aria-label":a,style:{"--colunas":p.length},children:p.map((y,T)=>(0,De.jsxs)("li",{"data-passou":y.passou||void 0,"data-proximo":y.proximo||void 0,children:[(0,De.jsx)(de,{nome:y.icon,size:22}),(0,De.jsx)(xf,{time:y.time,format:r}),(0,De.jsx)("span",{className:"ob-dia__nome",children:y.label}),y.passou&&(0,De.jsx)("span",{className:"ob-sr",children:x("aui.day.past")})]},y.id??T))}),(0,De.jsx)("p",{children:o?null:f?Qa("aui.day.changed",f):h?Qa("aui.day.in",{name:(0,De.jsx)("b",{children:h.label}),time:Oo(h.min-d)}):v||!e.length?i??x("aui.day.done"):null})]})}var ra=F(ue(),1);var Vt=F(U(),1);function Wc({children:e,icon:t="plus",onAction:a,onUndo:i,busyLabel:o,doneLabel:r,errorText:n,defaultDone:s=!1,disabled:c=!1,className:l,style:u,ref:d,...p}){re();let[m,h]=(0,ra.useState)(s?"feito":"livre"),[v,f]=(0,ra.useState)(null),[g,y]=(0,ra.useState)(!1),T=(0,ra.useRef)(null),w=(0,ra.useRef)(null),E=(0,ra.useRef)(null),L=(0,ra.useRef)(null),_=(0,ra.useRef)(!1),N=(0,ra.useRef)(!1),M=m==="feito"||m==="desfaz";(0,ra.useEffect)(()=>{N.current&&(N.current=!1,(M?L.current??E.current:w.current)?.focus({preventScroll:!0}))},[M]);let S=async(C,P,D)=>{if(!(_.current||c)){_.current=!0,y(!0),f(null),h(P);try{await C?.(),N.current=!!T.current?.contains(document.activeElement),h(D)}catch(B){f((typeof n=="function"?n(B):n)??x("aui.ask.failed")),h(P==="faz"?"livre":"feito")}finally{_.current=!1}}},I=r??x("aui.ask.done"),k=o??e,b=v&&!M,A=M?I:m==="faz"?k:b?x("aui.action.retry"):e,O=(0,Vt.jsxs)("span",{"data-entra":g||void 0,children:[m==="faz"?(0,Vt.jsx)(Dn,{}):(0,Vt.jsx)(de,{nome:M?"check":b?"refresh":t}),(0,Vt.jsx)("span",{children:A})]},M?"feito":m+!!b);return(0,Vt.jsxs)("div",{ref:T,className:["ob-acao",l].filter(Boolean).join(" "),style:u,children:[(0,Vt.jsx)("span",{className:"ob-sr",role:"status",children:v??(g?m==="faz"?k:m==="feito"?I:"":"")}),(0,Vt.jsx)(Ja,{erro:v,children:(0,Vt.jsxs)("div",{className:"ob-acao__linha","data-feito":M||void 0,children:[M?(0,Vt.jsx)("div",{ref:E,className:"ob-acao__peca","data-feito":"",tabIndex:-1,children:O}):(0,Vt.jsx)("button",{...p,ref:zi(w,d),type:"button",className:"ob-acao__peca",disabled:c,"aria-busy":m==="faz"||void 0,"aria-disabled":m==="faz"||void 0,onClick:()=>S(a,"faz","feito"),children:O}),i&&(0,Vt.jsx)("div",{className:"ob-acao__desfaz",children:(0,Vt.jsx)("div",{children:(0,Vt.jsx)(Ve,{ref:L,variant:"secondary",size:"lg",loading:m==="desfaz",disabled:c,onClick:()=>S(i,"desfaz","livre"),children:x("aui.ask.undo")})})})]})})]})}var pi=F(U(),1);function yf(e,t,a){let i=t%a,o=a===3&&i===1&&t>1?4:i;return e<t-o?6/a:o===1?6:3}function Vc({items:e,label:t,className:a,...i}){let o=e.filter(s=>s.main),r=e.filter(s=>!s.main),n=(s,c,l,u)=>(0,pi.jsxs)("li",{"data-grande":u||void 0,style:{"--vao":yf(c,l.length,u?3:2)},children:[(0,pi.jsx)(de,{nome:s.icon,size:u?24:16}),(0,pi.jsx)("span",{children:s.label})]},s.id??s.label);return(0,pi.jsx)("div",{...i,className:["ob-incluido",a].filter(Boolean).join(" "),children:(0,pi.jsxs)("ul",{role:"list","aria-label":t,children:[o.map((s,c,l)=>n(s,c,l,!0)),r.map((s,c,l)=>n(s,c,l,!1))]})})}var ya=F(ue(),1);var Qt=F(U(),1),jc=({nome:e})=>(0,Qt.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:ct[e]()}),_f=()=>()=>{},wf=()=>(0,ya.useSyncExternalStore)(_f,()=>!1,()=>!0),ar=e=>{let t=typeof e=="string"&&/^(\d{4})-(0[1-9]|1[0-2])$/.exec(e);return t?t[1]*12+(t[2]-1):null},Uc=e=>String(Math.floor(e/12)).padStart(4,"0")+"-"+String(e%12+1).padStart(2,"0"),Kc=()=>{let e=new Date;return e.getFullYear()*12+e.getMonth()};function Yc({value:e,defaultValue:t,onChange:a,min:i,max:o,label:r,align:n="start",size:s="md",disabled:c,defaultOpen:l=!1,className:u,...d}){let p=re(),m=wf(),[h,v]=(0,ya.useState)(t),[f,g]=(0,ya.useState)(l),y=ar(e===void 0?h:e),T=ar(i)??0,w=o===null?1/0:ar(o)??(m?1/0:Kc()),E=V=>Math.max(T,Math.min(w,V)),[L,_]=(0,ya.useState)(null),N=(0,ya.useRef)(null),M=(0,ya.useRef)(null),S=(0,ya.useRef)(!1),I=L??E(y??(w===1/0?m?24312:Kc():w)),k=Math.floor(I/12),b=Qi(k),A=V=>{_(null),S.current=V,g(V)},O=V=>{S.current=!0,_(E(V))};(0,ya.useEffect)(()=>{S.current&&f&&N.current?.querySelector('.ob-periodo__mes[tabindex="0"]')?.focus({preventScroll:!0}),S.current=!1},[f,I]);let C=V=>{V!==y&&(e===void 0&&v(Uc(V)),a?.(Uc(V))),M.current?.focus({preventScroll:!0}),A(!1)},P=V=>{if(V.altKey||V.ctrlKey||V.metaKey)return;let j=Yt(p)?-1:1,H={ArrowLeft:I-j,ArrowRight:I+j,ArrowUp:I-4,ArrowDown:I+4,Home:k*12,End:k*12+11,PageUp:I-12,PageDown:I+12}[V.key];H!==void 0&&(V.preventDefault(),O(H))},D=(V,j)=>new Intl.DateTimeFormat(p,{timeZone:"UTC",...j}).format(Date.UTC(Math.floor(V/12),V%12,1)),B=V=>{let j=D(V,{month:"long",year:"numeric"});return j.charAt(0).toLocaleUpperCase(p)+j.slice(1)},q=y===null?x("aui.period.choose"):B(y);return(0,Qt.jsxs)("div",{...d,className:["ob-periodo",u].filter(Boolean).join(" "),children:[(0,Qt.jsx)(Ve,{ref:M,variant:"secondary",size:s,disabled:c,"aria-haspopup":"dialog","aria-expanded":f,"aria-label":r?`${r}: ${q}`:void 0,onClick:()=>A(!f),children:q}),(0,Qt.jsxs)(Nn,{ref:N,open:f,onClose:()=>A(!1),align:n,offset:10,width:300,focusOnOpen:!1,"aria-label":r??x("aui.period.choose"),children:[(0,Qt.jsxs)("div",{className:"ob-periodo__ano",children:[(0,Qt.jsx)(ht,{size:"sm",className:"ob-periodo__volta",icon:(0,Qt.jsx)(jc,{nome:"back"}),label:x("aui.period.prevYear"),disabled:k*12<=T,onClick:()=>_(E(I-12))}),(0,Qt.jsx)("span",{ref:b,"aria-live":"polite",children:k}),(0,Qt.jsx)(ht,{size:"sm",className:"ob-periodo__segue",icon:(0,Qt.jsx)(jc,{nome:"back"}),label:x("aui.period.nextYear"),disabled:k*12+12>w,onClick:()=>_(E(I+12))})]}),(0,Qt.jsx)("div",{className:"ob-periodo__meses",role:"group","aria-label":x("aui.period.months",{year:k}),onKeyDown:P,children:Array.from({length:12},(V,j)=>{let H=k*12+j;return(0,Qt.jsx)("button",{type:"button",className:"ob-periodo__mes",tabIndex:H===I?0:-1,disabled:H<T||H>w,"aria-pressed":H===y,"aria-label":B(H),onClick:()=>C(H),children:D(H,{month:"short"}).replace(/\.$/,"")},j)})})]})]})}var _a=F(ue(),1);var Oe=F(ue(),1);var sa=F(U(),1),ut=(e,t,a)=>Math.min(a,Math.max(t,e)),qe=(...e)=>e.filter(Boolean).join(" "),mi=(e,t)=>(e%t+t)%t;function jt(e,t,a){let[i,o]=(0,Oe.useState)(e??t),r=e!==void 0?e:i;return[r,n=>{e===void 0&&o(n),Object.is(n,r)||a?.(n)}]}function qo({inicio:e,anda:t,fim:a}){let i=(0,Oe.useRef)(null),o=r=>{let n=i.current;i.current=null,n&&a?.(n.foi,r)};return{onPointerDown:r=>{r.button||(i.current={x:r.clientX,y:r.clientY,id:r.pointerId,foi:!1},e?.(r))},onPointerMove:r=>{let n=i.current;if(!n||n.id!==r.pointerId)return;let s=r.clientX-n.x,c=r.clientY-n.y;if(!(!n.foi&&Math.hypot(s,c)<5)){if(!n.foi){n.foi=!0;try{r.currentTarget.setPointerCapture(n.id)}catch{}}t?.(s,c,r)}},onPointerUp:o,onPointerCancel:o}}function $o(e,t,a){let i=(0,Oe.useRef)(a);(0,Oe.useEffect)(()=>{i.current=a}),(0,Oe.useEffect)(()=>{if(!e)return;let o=n=>{t.current?.contains(n.target)||i.current(!1)},r=n=>{n.key==="Escape"&&i.current(!0)};return document.addEventListener("pointerdown",o),document.addEventListener("keydown",r),()=>{document.removeEventListener("pointerdown",o),document.removeEventListener("keydown",r)}},[e,t])}function Di({como:e="span",alvo:t="[data-uso]",funda:a=!0}){let i=(0,Oe.useRef)(null),o=(0,Oe.useRef)(null);return(0,Oe.useLayoutEffect)(()=>{let r=i.current,n=r.parentElement;o.current=()=>{let c=n.querySelector(t),l=!r.hasAttribute("data-ve");if(!c)return r.removeAttribute("data-ve");l&&(r.style.transition="none"),Object.assign(r.style,{left:c.offsetLeft+"px",top:c.offsetTop+"px",width:c.offsetWidth+"px",height:c.offsetHeight+"px"}),l&&(r.offsetWidth,r.style.transition=""),r.setAttribute("data-ve","")};let s=new ResizeObserver(()=>o.current());return s.observe(n),()=>s.disconnect()},[t]),(0,Oe.useLayoutEffect)(()=>o.current()),(0,sa.jsx)(e,{ref:i,className:"ob-sulco","data-funda":a||void 0,"aria-hidden":"true"})}function Ka({v:e,volta:t,chave:a,children:i}){let o=(0,Oe.useRef)(null),r=(0,Oe.useRef)(null),n=(0,Oe.useRef)(-1e9);return(0,Oe.useLayoutEffect)(()=>{let s=r.current,c=o.current,l=performance.now();if(r.current={v:e,chave:a,copia:c.cloneNode(!0)},!s||s.chave===a||fe()||typeof c.animate!="function"||l-n.current<90)return;n.current=l;let u=(t?mi(e-s.v,t)<=t/2:e>s.v)?1:-1,d={duration:260,easing:"cubic-bezier(0.22, 1, 0.36, 1)"},p=s.copia;c.parentNode.querySelectorAll(":scope > [data-copia]").forEach(h=>h.remove()),p.setAttribute("data-copia",""),p.setAttribute("aria-hidden","true"),c.parentNode.append(p);let m=p.animate([{opacity:1,translate:"0 0",filter:"blur(0)"},{opacity:0,translate:`0 ${-55*u}%`,filter:"blur(4px)"}],{...d,fill:"forwards"});m.onfinish=m.oncancel=()=>p.remove(),c.animate([{opacity:0,translate:`0 ${55*u}%`,filter:"blur(4px)"},{opacity:1,translate:"0 0",filter:"blur(0)"}],d)},[e,a,t]),(0,sa.jsx)("span",{className:"ob-rola ob-num",children:(0,sa.jsx)("span",{ref:o,children:i??a})})}var ro=({aberto:e,className:t,children:a,...i})=>(0,sa.jsx)("div",{...i,className:qe("ob-abre",t),"data-abre":e||void 0,children:(0,sa.jsx)("div",{children:a})}),Wo=({rotulo:e,tom:t,className:a,children:i,...o})=>(0,sa.jsx)("button",{type:"button",...o,className:qe("ob-redondo",a),"data-tom":t,"aria-label":e,children:i}),Gc=6e3,kf=280;function Nf({como:e,diz:t,vai:a,onDesfaz:i,onVence:o}){let r=(0,Oe.useRef)(null),n=(0,Oe.useRef)(0),s=(0,Oe.useRef)(0),c=(0,Oe.useRef)(Gc),l=(0,Oe.useRef)(o),[u,d]=(0,Oe.useState)(!1);(0,Oe.useEffect)(()=>{l.current=o});let p=()=>{clearTimeout(n.current),s.current=Date.now()+c.current,n.current=setTimeout(()=>l.current(),c.current),d(!1)},m=()=>{clearTimeout(n.current),c.current=Math.max(800,s.current-Date.now()),d(!0)};return(0,Oe.useEffect)(()=>{p();let h=r.current.querySelector("button");return h.focus({preventScroll:!0}),(!h.matches(":focus-visible")||document.documentElement.hasAttribute("data-ponteiro"))&&h.blur(),()=>clearTimeout(n.current)},[]),(0,Oe.useLayoutEffect)(()=>{r.current.inert=!!a,a&&clearTimeout(n.current)},[a]),(0,sa.jsxs)(e,{ref:r,className:"ob-apagado","data-parado":u||void 0,"data-vai":a||void 0,onPointerEnter:m,onPointerLeave:p,onFocus:h=>{h.target.matches(":focus-visible")&&m()},onBlur:()=>{u&&p()},children:[(0,sa.jsx)("span",{role:"status",children:t}),(0,sa.jsx)(Ve,{size:"sm",variant:"secondary",onClick:i,children:x("aui.ask.undo")}),(0,sa.jsx)("i",{"aria-hidden":"true",style:{animationDuration:Gc+"ms"}})]})}function Vo({como:e="li",aoVoltar:t}={}){let[a,i]=(0,Oe.useState)([]),o=(0,Oe.useRef)(new Map),r=s=>i(c=>c.filter(l=>l.id!==s)),n=async s=>{let c=o.current.get(s);o.current.delete(s);try{await c?.()}catch{}};return(0,Oe.useEffect)(()=>{let s=o.current,c=()=>{for(let l of[...s.keys()])n(l)};return addEventListener("pagehide",c),()=>{removeEventListener("pagehide",c),c()}},[]),{fora:s=>a.some(c=>c.id===s),apaga(s,c,l){o.current.set(s,l),i(u=>[...u.filter(d=>d.id!==s),{id:s,diz:c}])},linha(s){let c=a.find(l=>l.id===s);return c&&(0,sa.jsx)(Nf,{como:e,diz:c.diz,vai:c.vai,onDesfaz:()=>{o.current.delete(s),r(s),t?.(s)},onVence:()=>{i(l=>l.map(u=>u.id===s?{...u,vai:!0}:u)),setTimeout(()=>n(s).then(()=>r(s)),fe()?0:kf)}},"fora"+s)}}}var Bt=F(U(),1),Zc=F(ue(),1),Mf=320;function Xc({items:e,value:t,defaultValue:a,onChange:i,actions:o=[],label:r,actionsLabel:n,open:s,defaultOpen:c=!1,onOpenChange:l,className:u,...d}){re();let[p,m]=jt(t,a??e[0]?.id,i),[h,v]=jt(s,c,l),[f,g]=(0,_a.useState)(null),[y,T]=(0,_a.useState)(null),w=(0,_a.useRef)(null),E=(0,_a.useRef)(null),L=(0,_a.useRef)(0),_=(0,_a.useId)(),N=n??x("aui.dock.create");(0,_a.useEffect)(()=>()=>clearTimeout(L.current),[]),(0,_a.useEffect)(()=>{h||(g(null),T(null))},[h]);let M=()=>{clearTimeout(L.current),v(!1)};$o(h,w,k=>{M(),k&&E.current?.focus()});let S=k=>{y===null&&(g(k.id),T(k.id),L.current=setTimeout(()=>{v(!1),E.current?.focus({preventScroll:!0}),k.onSelect?.()},fe()?0:Mf))},I=k=>{y===null&&g(k.id)};return(0,Bt.jsxs)("div",{...d,ref:w,className:qe("ob-doca",u),"data-abre":h||void 0,children:[(0,Bt.jsxs)("div",{className:"ob-doca__barra",children:[o.length>0&&(0,Bt.jsx)(ro,{aberto:h,id:_,children:(0,Bt.jsxs)("div",{className:"ob-doca__itens",role:"group","aria-label":N,onPointerLeave:()=>{y===null&&g(null)},children:[(0,Bt.jsx)(Di,{funda:y!==null}),o.map((k,b)=>(0,Bt.jsxs)("button",{type:"button","data-uso":f===k.id||void 0,"data-toca":y===k.id||void 0,style:{"--i":b},onPointerEnter:()=>I(k),onPointerDown:()=>I(k),onFocus:A=>{A.currentTarget.matches(":focus-visible")&&I(k)},onClick:()=>S(k),children:[(0,Bt.jsx)("span",{className:"ob-doca__icone",children:(0,Bt.jsx)(de,{nome:k.icon,size:20})}),(0,Bt.jsxs)("span",{children:[(0,Bt.jsx)("b",{children:k.label}),k.description&&(0,Bt.jsx)("small",{children:k.description})]})]},k.id))]})}),(0,Bt.jsx)("nav",{className:"ob-tabbar","aria-label":r,children:e.map(({id:k,icon:b,label:A,badge:O,...C})=>(0,Zc.createElement)(Po,{...C,key:k,icon:b,label:A,badge:O,current:k===p,onClick:P=>{C.onClick?.(P),m(k),h&&M()}}))})]}),o.length>0&&(0,Bt.jsx)("button",{ref:E,type:"button",className:"ob-doca__mais","aria-label":h?x("aui.close"):N,"aria-expanded":h,"aria-controls":_,onClick:()=>h?M():v(!0),children:(0,Bt.jsx)(de,{nome:"plus",size:24})})]})}var pt=F(ue(),1);var $e=F(U(),1),Cf=12,Ef=44,Tf=450,Qc=({item:e})=>(0,$e.jsxs)($e.Fragment,{children:[e.icon&&(0,$e.jsx)("span",{className:"ob-linhao__marca",children:(0,$e.jsx)(de,{nome:e.icon,size:20})}),(0,$e.jsxs)("span",{className:"ob-linhao__texto",children:[(0,$e.jsx)("b",{children:e.title}),e.detail&&(0,$e.jsx)("small",{children:e.detail})]})]}),Jc=({item:e,onClick:t})=>(0,$e.jsx)("button",{type:"button",className:"ob-sr",tabIndex:-1,onClick:t,children:x("aui.row.actions",{name:e.title})});function Sf({item:e,actions:t,aberta:a,outra:i,onAbre:o,onFaz:r,onToca:n}){let s=(0,pt.useRef)(null),c=(0,pt.useRef)(null),l=(0,pt.useRef)(!1),u=(0,pt.useRef)(!1),[d,p]=(0,pt.useState)(null),m=t.length*(Ef+Cf),h=a?-m:0,v=qo({inicio:()=>{l.current=!1},anda:y=>{l.current=!0;let T=h+y;p(T>0?T/5:T<-m?-m+(T+m)/5:T)},fim:y=>{y&&o(d<(a?-m*.7:-m*.35)),p(null)}});(0,pt.useEffect)(()=>{a&&u.current&&s.current.querySelector(".ob-desliza__fundo button")?.focus({preventScroll:!0}),u.current=!1},[a]);let f=()=>{u.current=!0,o(!0)},g=()=>{o(!1),c.current.focus({preventScroll:!0})};return(0,$e.jsxs)("li",{ref:s,className:"ob-desliza","data-id":e.id,"data-abre":a||void 0,"data-solta":d===null||void 0,onKeyDown:y=>{y.key==="ArrowLeft"&&!a?f():a&&(y.key==="ArrowRight"||y.key==="Escape")&&g()},children:[(0,$e.jsx)("button",{ref:c,type:"button",className:"ob-linhao",style:{transform:`translateX(${d??h}px)`},...v,onClick:()=>{if(l.current)return void(l.current=!1);a||i?o(!1):n?n():o(!0)},children:(0,$e.jsx)(Qc,{item:e})}),(0,$e.jsx)(Jc,{item:e,onClick:f}),(0,$e.jsx)("div",{className:"ob-desliza__fundo",children:t.map(y=>(0,$e.jsx)(Wo,{rotulo:`${y.label}: ${e.title}`,title:y.label,tom:y.danger?"ruim":void 0,onClick:()=>{o(!1),r(y)},children:(0,$e.jsx)(de,{nome:y.icon,size:20})},y.id))})]})}function Af({actions:e,nome:t,onFaz:a,onFecha:i}){let o=(0,pt.useRef)(null);return(0,pt.useLayoutEffect)(()=>{let n=o.current,s=n.parentElement,c=s.getBoundingClientRect(),l=n.offsetHeight+8,u=s.parentElement.getBoundingClientRect().bottom-c.bottom;c.top>l&&(c.bottom+l>innerHeight||u<l&&c.top-s.parentElement.getBoundingClientRect().top>=l)&&(n.dataset.side="top"),n.querySelector("button").focus({preventScroll:!0})},[]),(0,$e.jsx)("div",{ref:o,className:"ob-menu ob-segura",role:"menu","aria-label":t,onKeyDown:n=>{let s=[...o.current.querySelectorAll("button")],c=s.indexOf(document.activeElement),l={ArrowDown:c+1,ArrowUp:c-1,Home:0,End:s.length-1}[n.key];l!==void 0?(n.preventDefault(),s[(l+s.length)%s.length].focus()):n.key==="Tab"&&i()},children:e.map(n=>(0,$e.jsxs)("button",{type:"button",role:"menuitem",tabIndex:-1,"data-tom":n.danger?"ruim":void 0,onPointerEnter:s=>{s.pointerType==="mouse"&&s.currentTarget.focus({preventScroll:!0})},onClick:()=>a(n),children:[(0,$e.jsx)("span",{children:n.label}),(0,$e.jsx)(de,{nome:n.icon,size:18})]},n.id))})}function Lf({item:e,actions:t,aberta:a,outra:i,onAbre:o,onFaz:r,onToca:n}){let s=(0,pt.useRef)(null),c=(0,pt.useRef)(0),l=(0,pt.useRef)(!1),u=(0,pt.useRef)([0,0]),d=()=>clearTimeout(c.current);(0,pt.useEffect)(()=>d,[]);let p=()=>{d(),o(!0)},m=()=>s.current?.focus({preventScroll:!0});return(0,$e.jsxs)("li",{"data-id":e.id,"data-eu":a||void 0,onKeyDown:h=>{a&&h.key==="Escape"&&(h.stopPropagation(),o(!1),m())},children:[(0,$e.jsx)("button",{ref:s,type:"button",className:"ob-linhao","aria-haspopup":"menu","aria-expanded":a,onPointerDown:h=>{h.button||(l.current=!1,u.current=[h.clientX,h.clientY],c.current=setTimeout(()=>{l.current=!0,p()},Tf))},onPointerMove:h=>{Math.hypot(h.clientX-u.current[0],h.clientY-u.current[1])>8&&d()},onPointerUp:d,onPointerLeave:d,onPointerCancel:d,onContextMenu:h=>{h.preventDefault(),l.current=h.pointerType==="touch",p()},onKeyDown:h=>{h.key==="ArrowLeft"&&p()},onClick:()=>{if(l.current)return void(l.current=!1);a||i?o(!1):n?n():p()},children:(0,$e.jsx)(Qc,{item:e})}),(0,$e.jsx)(Jc,{item:e,onClick:p}),a&&(0,$e.jsx)(Af,{actions:t,nome:x("aui.row.actions",{name:e.title}),onFecha:()=>o(!1),onFaz:h=>{o(!1),h.doneLabel||m(),r(h)}})]})}function eu({items:e,actions:t,variant:a="swipe",onOpen:i,label:o,className:r,...n}){re();let[s,c]=(0,pt.useState)(null),l=(0,pt.useRef)(null),u=(0,pt.useRef)(null),d=a==="hold",p=Vo({aoVoltar:v=>{u.current=v}});$o(s!==null,l,()=>c(null)),(0,pt.useEffect)(()=>{u.current!==null&&(document.activeElement===document.body&&[...l.current.children].find(v=>v.dataset.id===String(u.current))?.querySelector("button")?.focus({preventScroll:!0}),u.current=null)});let m=v=>f=>{if(!f.doneLabel)return void f.onSelect?.(v);p.apaga(v.id,typeof f.doneLabel=="function"?f.doneLabel(v):f.doneLabel,()=>f.onSelect?.(v))},h=d?Lf:Sf;return(0,$e.jsx)("ul",{...n,ref:l,role:"list","aria-label":o,className:qe("ob-linhas",r),"data-foco":d&&s!==null||void 0,children:e.map(v=>p.linha(v.id)??(0,$e.jsx)(h,{item:v,actions:t,aberta:s===v.id,outra:s!==null&&s!==v.id,onAbre:f=>c(f?v.id:null),onFaz:m(v),onToca:i&&(()=>i(v))},v.id))})}var Jt=F(U(),1);function tu({days:e,label:t,emptyText:a,format:i,titleAs:o="h3",className:r,...n}){re();let s=e.every(c=>!c.items.length);return(0,Jt.jsx)("div",{...n,role:t?"group":void 0,"aria-label":t,className:qe("ob-tempo",r),children:s?(0,Jt.jsx)("p",{children:a??x("aui.nothingHere")}):e.filter(c=>c.items.length).map(c=>(0,Jt.jsxs)("section",{children:[(0,Jt.jsx)(o,{children:c.label}),(0,Jt.jsx)("ul",{role:"list",children:c.items.map((l,u)=>{let d=Ha(l.time);return(0,Jt.jsxs)("li",{"data-tom":l.tone,children:[(0,Jt.jsx)("time",{className:"ob-num",dateTime:d===null?void 0:l.time.padStart(5,"0"),children:Ua(l.time,i,!0)}),(0,Jt.jsx)("i",{"aria-hidden":"true"}),(0,Jt.jsxs)("span",{children:[(0,Jt.jsx)("b",{children:l.title}),l.detail&&(0,Jt.jsx)("small",{children:l.detail})]}),l.value!=null&&(0,Jt.jsx)("strong",{className:"ob-num",children:l.value})]},l.id??u)})})]},c.id??c.label))})}var ai=F(ue(),1);var Pe=F(U(),1),Rf=(0,Pe.jsxs)("span",{className:"ob-chamada__ondas","aria-hidden":"true",children:[(0,Pe.jsx)("i",{}),(0,Pe.jsx)("i",{}),(0,Pe.jsx)("i",{})]}),zf=e=>[e>=3600&&Math.floor(e/3600),Math.floor(e%3600/60),e%60].filter(t=>t!==!1).map((t,a,i)=>a||i.length===2?String(t).padStart(2,"0"):t).join(":"),Pf=e=>e==null?null:Number(e),so=({rotulo:e,nome:t=e,icone:a,grande:i,tom:o,...r})=>(0,Pe.jsxs)("div",{className:"ob-chamada__acao",children:[(0,Pe.jsx)(Wo,{rotulo:t,tom:o,"data-grande":i||void 0,...r,children:(0,Pe.jsx)(de,{nome:a,size:i?28:24})}),(0,Pe.jsx)("span",{"aria-hidden":"true",children:e})]});function au({state:e,name:t,detail:a,icon:i="person",picture:o,startedAt:r,onAnswer:n,onDecline:s,onHangUp:c,muted:l=!1,onMutedChange:u,speaker:d=!1,onSpeakerChange:p,footer:m,titleAs:h="h2",className:v,...f}){re();let[g,y]=(0,ai.useState)(0),[T,w]=(0,ai.useState)(null),E=(0,ai.useRef)(0),L=e==="talking",_=e==="ringing",N=L||_,M=Pf(r);(0,ai.useEffect)(()=>{if(_&&y(0),!L)return;let I=M??Date.now(),k=()=>y(Math.max(0,Math.floor((Date.now()-I)/1e3)));k();let b=setInterval(k,500);return()=>clearInterval(b)},[L,_,M]),(0,ai.useEffect)(()=>(w(null),()=>clearTimeout(E.current)),[e]);let S=(I,k)=>({"data-toca":T===I||void 0,onClick:async()=>{if(T!==I){w(I);try{await k?.()}finally{E.current=setTimeout(()=>w(null),600)}}}});return(0,Pe.jsxs)("section",{...f,"aria-label":f["aria-label"]??t,className:qe("ob-chamada",v),"data-fase":e,"data-tocou":T||void 0,children:[(0,Pe.jsxs)("div",{className:"ob-chamada__quem",children:[a&&(0,Pe.jsx)("small",{children:a}),(0,Pe.jsx)(h,{children:t}),(0,Pe.jsxs)("p",{children:[(0,Pe.jsx)("span",{role:"status",children:x("aui.call."+e)}),(L||e==="ended"&&g>0)&&(0,Pe.jsxs)("span",{className:"ob-num",role:"timer",children:[" \xB7 ",zf(g)]})]})]}),(0,Pe.jsx)("div",{className:"ob-chamada__meio",children:(0,Pe.jsxs)("span",{className:"ob-chamada__foto",children:[N&&Rf,N?o??(0,Pe.jsx)(de,{nome:i,size:40}):(0,Pe.jsx)(de,{nome:"phone-off",size:40})]},N?"viva":"fim")}),(0,Pe.jsx)("div",{className:"ob-chamada__pe",children:_?(0,Pe.jsxs)(Pe.Fragment,{children:[(0,Pe.jsx)(so,{rotulo:x("aui.call.decline"),icone:"phone-off",grande:!0,tom:"ruim",...S("nao",s)}),(0,Pe.jsx)(so,{rotulo:x("aui.call.answer"),icone:"phone",grande:!0,tom:"bom",...S("sim",n)})]}):L?(0,Pe.jsxs)(Pe.Fragment,{children:[u&&(0,Pe.jsx)(so,{rotulo:x(l?"aui.call.muted":"aui.call.mic"),nome:x("aui.call.mute"),icone:"mic","aria-pressed":l,"data-riscado":l||void 0,onClick:()=>u(!l)}),(0,Pe.jsx)(so,{rotulo:x("aui.call.hangUp"),icone:"phone-off",grande:!0,tom:"ruim",...S("fim",c)}),p&&(0,Pe.jsx)(so,{rotulo:x("aui.call.speaker"),icone:d?"volume":"volume-off","aria-pressed":d,onClick:()=>p(!d)})]}):m},N?e:"fim")]})}var ea=F(ue(),1);var St=F(U(),1),If=e=>Math.floor(e/60)+":"+String(e%60).padStart(2,"0");function iu({title:e,text:t,actions:a,seconds:i,left:o=i,urgentAt:r=20,onExpire:n,expiredTitle:s,expiredText:c,errorText:l,titleAs:u="h2",className:d,...p}){re();let[m,h]=(0,ea.useState)(Math.ceil(o)),[v,f]=(0,ea.useState)(null),[g,y]=(0,ea.useState)(null),[T,w]=(0,ea.useState)(null),E=!v&&!g&&m<=0,L=(0,ea.useRef)(n),_=(0,ea.useRef)(null),N=(0,ea.useRef)(!1);(0,ea.useEffect)(()=>{L.current=n}),(0,ea.useEffect)(()=>{E&&L.current?.()},[E]),(0,ea.useEffect)(()=>{if(h(Math.max(0,Math.ceil(o))),v)return;let b=Date.now()+o*1e3,A=()=>{let C=Math.max(0,Math.ceil((b-Date.now())/1e3));h(C),C||clearInterval(O)},O=setInterval(A,250);return()=>clearInterval(O)},[o,!!v]),(0,ea.useEffect)(()=>{(v||E)&&N.current&&_.current.focus({preventScroll:!0})},[v,E]);let M=async b=>{if(!g){y(b.id),w(null);try{await b.onSelect?.(),N.current=_.current?.contains(document.activeElement),f(b)}catch(A){w((typeof l=="function"?l(A):l)??x("aui.ask.failed"))}finally{y(null)}}},S=v||E,I=!S&&m<=r,k=v?{titulo:v.doneTitle??v.label,texto:v.doneText}:E?{titulo:s??x("aui.timed.expired"),texto:c}:{titulo:e,texto:t};return(0,St.jsxs)("section",{...p,ref:_,tabIndex:-1,"aria-label":p["aria-label"]??(typeof e=="string"?e:void 0),className:qe("ob-prazo",d),"data-pressa":I||void 0,children:[(0,St.jsxs)("div",{className:"ob-prazo__alto","data-fim":S?"":void 0,children:[S?(0,St.jsx)("span",{className:"ob-prazo__icone",children:(0,St.jsx)(de,{nome:v?"check":"history",size:28})}):(0,St.jsxs)("span",{className:"ob-prazo__anel",role:"timer","aria-label":x("aui.timed.left",{count:m}),children:[(0,St.jsxs)("svg",{viewBox:"0 0 100 100","aria-hidden":"true",children:[(0,St.jsx)("circle",{cx:"50",cy:"50",r:"43"}),(0,St.jsx)("circle",{cx:"50",cy:"50",r:"43",pathLength:"1",strokeDasharray:`${Math.min(1,m/i).toFixed(4)} 2`})]}),(0,St.jsx)("b",{className:"ob-num",children:If(m)})]}),(0,St.jsx)(u,{children:k.titulo}),k.texto&&(0,St.jsx)("p",{children:k.texto})]},S?"fim":"pede"),(0,St.jsx)("span",{className:"ob-sr",role:"status",children:T??(S?[k.titulo,k.texto].filter(b=>typeof b=="string").join(". "):I?x("aui.timed.left",{count:r}):"")}),!S&&(0,St.jsx)(Ja,{erro:T,children:(0,St.jsx)("div",{className:"ob-prazo__acoes",children:a.map(b=>(0,St.jsx)(Ve,{size:"lg",variant:b.main?"primary":b.danger?"destructive":"secondary",loading:g===b.id,disabled:!!g&&g!==b.id,icon:b.icon&&(0,St.jsx)(de,{nome:b.icon}),onClick:()=>M(b),children:b.label},b.id))})})]})}var ca=F(ue(),1);var Ee=F(U(),1),ot=1440,fi=30,Df=180,ua=e=>mi(e,ot),ru=e=>ua(e+ot/2)-ot/2,Bi=e=>String(Math.floor(ua(e)/60)).padStart(2,"0")+":"+String(ua(e)%60).padStart(2,"0");function Bf(e){let t=Ha(e?.start)??1320,a=Ha(e?.end)??420;return{a:t,n:ua(a-t)||ot}}function ou(e,t){for(let a of[0,720,1080,360])if(ua(e-a)+t<=ot)return a;return Math.floor(e/60)*60}function su(e){let t=new Intl.DateTimeFormat(Ke(),{hour:"numeric",timeZone:"UTC"}).formatToParts(new Date(Date.UTC(2e3,0,1,0,ua(e)))),a=Number(t.find(o=>o.type==="hour")?.value),i=t.find(o=>o.type==="dayPeriod")?.value;return i?a+i[0].toLowerCase():x("aui.range.hour",{hour:a})}var cu=(e,t)=>e<0||e>t?null:.38+.62*Math.max(0,1-Math.min(e,t-e)/Df);function Uo(e,t){let[a,i]=(0,ca.useState)(e),o=(0,ca.useRef)(e);return(0,ca.useEffect)(()=>{let r=t?o.current+ru(e-o.current):e;if(fe()||document.hidden){o.current=r,i(r);return}let n=0,s=0,c=l=>{let u=r-o.current,d=s?Math.min(50,l-s):16;s=l,o.current=Math.abs(u)<.3?r:o.current+u*(1-Math.exp(-d/55)),i(o.current),o.current!==r&&(n=requestAnimationFrame(c))};return o.current!==r&&(n=requestAnimationFrame(c)),()=>cancelAnimationFrame(n)},[e,t]),a}function uu({a:e,n:t,regua:a,step:i,min:o,max:r,muda:n,disabled:s}){let[c,l]=(0,ca.useState)(null),u=(0,ca.useRef)(null),d={a:(0,ca.useRef)(null),b:(0,ca.useRef)(null)},p=(g,y,T)=>{let w=y.a,E=y.n;T=Math.round(T/i)*i,g==="a"?(T=ut(T,E-r,E-o),a&&(T=Math.max(T,-w)),w+=T,E-=T):g==="b"?(T=ut(T,o-E,r-E),a&&(T=Math.min(T,ot-w-E)),E+=T):(a&&(T=ut(T,-w,ot-w-E)),w+=T),n(w,E)},m=g=>y=>{let T={ArrowRight:i,ArrowUp:i,ArrowLeft:-i,ArrowDown:-i,PageUp:Math.max(60,i),PageDown:-Math.max(60,i),Home:a&&-ot,End:a&&ot}[y.key];T&&!s&&(y.preventDefault(),p(g,{a:e,n:t},T))},h=()=>{u.current=null,l(null)};return{pega:c,gesto:(g,y,T,w=()=>!0)=>s?{}:{onPointerDown:E=>{if(E.button||!w(E))return;let L=g(E),_=y(e,L),N=y(e+t,L),M=Math.abs(_)<=Math.abs(N)?"a":"b",S=M==="a"?_:N,I=Math.abs(S)<=T(E),k=a?L>e&&L<e+t:ua(L-e)<t,b=I||!k?M:"ab";E.preventDefault(),E.currentTarget.setPointerCapture(E.pointerId),d[b==="b"?"b":"a"].current.focus({preventScroll:!0}),u.current={q:b,base:{a:e,n:t},x:L,soma:I||b==="ab"?0:S},l(b),u.current.soma&&p(b,u.current.base,u.current.soma)},onPointerMove:E=>{let L=u.current;if(!L||!w(E,!0))return;let _=g(E);L.soma+=y(L.x,_),L.x=_,p(L.q,L.base,L.soma)},onPointerUp:h,onPointerCancel:h,onLostPointerCapture:h},bola:(g,y,T)=>({role:"slider",tabIndex:s?-1:0,ref:d[g],"aria-label":y,"aria-disabled":s||void 0,"aria-valuemin":0,"aria-valuemax":ot-i,"aria-valuenow":ua(T),"data-pega":c===g||c==="ab"||void 0,onKeyDown:m(g)})}}function Ff({a:e,n:t,pontas:a,hora:i,texto:o,...r}){let[n,s]=(0,ca.useState)(()=>ou(e,t)),c=ua(e-n)+t<=ot?n:ou(e,t);c!==n&&s(c);let l=ua(e-c),u=(0,ca.useRef)(null),d=uu({...r,a:l,n:t,regua:!0,muda:(y,T)=>r.muda(c+y,T)}),p=Uo(l),m=Uo(l+t),h=y=>y/ot*100+"%",v={a:e,b:e+t},f=()=>u.current.getBoundingClientRect(),g=d.gesto(y=>(y.clientX-f().left)/f().width*ot,(y,T)=>T-y,()=>22/f().width*ot);return(0,Ee.jsxs)(Ee.Fragment,{children:[(0,Ee.jsxs)("div",{className:"ob-faixa__horas","aria-hidden":"true",children:[a.map(([y,T])=>(0,Ee.jsxs)("span",{"data-pega":d.pega===y||void 0,children:[(0,Ee.jsx)("small",{children:T}),(0,Ee.jsx)(Ka,{v:v[y],volta:ot,chave:o(v[y]),children:i(v[y])})]},y)),(0,Ee.jsx)("em",{className:"ob-num",children:Oo(t)})]}),(0,Ee.jsxs)("div",{className:"ob-faixa__toque","data-pega":d.pega||void 0,...g,children:[(0,Ee.jsx)("span",{className:"ob-faixa__sulco"}),(0,Ee.jsxs)("div",{className:"ob-faixa__dia",ref:u,children:[(0,Ee.jsx)("i",{className:"ob-faixa__traco",style:{left:h(p),width:h(m-p)}}),a.map(([y,T,w])=>(0,Ee.jsx)("span",{className:"ob-bola",style:{left:h(y==="a"?p:m)},...d.bola(y,T,v[y]),"aria-valuetext":o(v[y]),children:(0,Ee.jsx)("b",{children:(0,Ee.jsx)(de,{nome:w,size:16})})},y)),(0,Ee.jsx)("span",{className:"ob-faixa__riscos","aria-hidden":"true",children:Array.from({length:ot/fi+1},(y,T)=>{let w=cu(T*fi-l,t);return(0,Ee.jsx)("i",{"data-ponta":T*fi===l||T*fi===l+t||void 0,"data-aceso":w!==null||void 0,style:{left:h(T*fi),opacity:w??void 0}},T)})}),(0,Ee.jsx)("span",{className:"ob-faixa__nomes ob-num","aria-hidden":"true",children:[0,360,720,1080,1440].map(y=>(0,Ee.jsx)("span",{"data-aceso":y>=l&&y<=l+t||void 0,style:{left:h(y)},children:su(c+y)},y))})]})]})]})}var ir=93.8,nu=2*Math.PI*ir,hi=e=>Math.round(e*100)/100,jo=(e,t)=>{let a=e/ot*2*Math.PI;return[hi(140+t*Math.sin(a)),hi(140-t*Math.cos(a))]};function Hf({a:e,n:t,pontas:a,hora:i,texto:o,...r}){let n=(0,ca.useRef)(null),s=uu({...r,a:e,n:t}),c=Uo(e,!0),l=Uo(t),u={a:e,b:e+t},d=m=>{let h=n.current.getBoundingClientRect(),v=m.clientX-h.left-h.width/2,f=m.clientY-h.top-h.height/2;return[Math.atan2(v,-f)/(2*Math.PI)*ot,Math.hypot(v,f)/(h.width/2)]},p=s.gesto(m=>d(m)[0],(m,h)=>ru(h-m),()=>50,(m,h)=>{let v=d(m)[1];return h?v>.12:v>.55&&v<1.05});return(0,Ee.jsxs)("div",{className:"ob-relogio","data-pega":s.pega||void 0,ref:n,...p,children:[(0,Ee.jsx)("span",{className:"ob-relogio__prato"}),(0,Ee.jsx)("span",{className:"ob-relogio__sulco"}),(0,Ee.jsxs)("svg",{viewBox:"0 0 280 280","aria-hidden":"true",children:[Array.from({length:ot/fi},(m,h)=>{let v=h*fi,f=cu(ua(v-e),t),g=v===ua(e)||v===ua(e+t);if(v%360===0){let[L,_]=jo(v,131);return(0,Ee.jsx)("text",{x:L,y:_+4,"data-aceso":f!==null||void 0,children:su(v)},h)}let[y,T]=jo(v,g?125:128),[w,E]=jo(v,g?139:136.5);return(0,Ee.jsx)("line",{x1:y,y1:T,x2:w,y2:E,"data-ponta":g||void 0,"data-aceso":f!==null||void 0,style:{opacity:f??void 0}},h)}),(0,Ee.jsx)("circle",{cx:"140",cy:"140",r:ir,strokeDasharray:`${hi(nu*l/ot)} ${hi(nu)}`,transform:`rotate(${hi(c/ot*360-90)} 140 140)`})]}),(0,Ee.jsxs)("span",{className:"ob-relogio__meio","aria-hidden":"true",children:[a.map(([m,,h])=>(0,Ee.jsxs)("span",{className:"ob-relogio__hora","data-pega":s.pega===m||void 0,children:[(0,Ee.jsx)(de,{nome:h,size:16}),(0,Ee.jsx)(Ka,{v:u[m],volta:ot,chave:o(u[m]),children:i(u[m])})]},m)),(0,Ee.jsx)("small",{className:"ob-num",children:Oo(t)})]}),a.map(([m,h,v])=>{let[f,g]=jo(m==="a"?c:c+l,ir);return(0,Ee.jsx)("span",{className:"ob-bola",style:{left:hi(f/280*100)+"%",top:hi(g/280*100)+"%"},...s.bola(m,h,u[m]),"aria-valuetext":o(u[m]),children:(0,Ee.jsx)("b",{children:(0,Ee.jsx)(de,{nome:v,size:16})})},m)})]})}function lu({value:e,defaultValue:t={start:"22:00",end:"07:00"},onChange:a,variant:i="ruler",label:o,startLabel:r,endLabel:n,startIcon:s="moon",endIcon:c="sun",step:l=30,min:u=60,disabled:d=!1,format:p,className:m,...h}){re();let[v,f]=jt(e,t,a),{a:g,n:y}=Bf(v),T=i==="clock"?Hf:Ff,w=(E,L)=>{let _={start:Bi(E),end:Bi(E+L)};(_.start!==Bi(g)||_.end!==Bi(g+y))&&f(_)};return(0,Ee.jsx)("div",{...h,role:"group","aria-label":o,"aria-disabled":d||void 0,className:qe("ob-horario",m),children:(0,Ee.jsx)(T,{a:g,n:y,step:l,min:Math.min(ot-l,Math.max(l,u)),max:ot-l,muda:w,disabled:d,texto:E=>Ua(Bi(E),p),hora:E=>Ua(Bi(E),p,!0),pontas:[["a",r??x("aui.range.start"),s],["b",n??x("aui.range.end"),c]]})})}var Aa=F(ue(),1);var wa=F(U(),1),Of=(e,t,a)=>{let i=[...e],[o]=i.splice(t,1);return i.splice(a,0,o),i};function qf(e,t,a){let i=([r,n])=>r+n/2,o=i(e[t])+a;return e.filter((r,n)=>n!==t&&(n<t?i(r)<=o:i(r)<o)).length}function du({items:e,onChange:t,label:a,disabled:i=!1,className:o,...r}){re();let[n,s]=(0,Aa.useState)(null),[c,l]=(0,Aa.useState)(0),[u,d]=(0,Aa.useState)(""),p=(0,Aa.useRef)(null),m=(0,Aa.useRef)(null),h=(0,Aa.useRef)(null),v=(0,Aa.useRef)(null),f=()=>[...p.current.children],g=n===null?-1:e.findIndex(N=>N.id===n),y=g<0?-1:qf(m.current.caixas,g,c),T=()=>{let N=p.current.getBoundingClientRect().top;h.current=new Map(f().map(M=>[M.dataset.id,M.getBoundingClientRect().top-N]))};(0,Aa.useLayoutEffect)(()=>{let N=h.current;if(h.current=null,!N)return;let M=p.current.getBoundingClientRect().top;if(v.current!==null&&(f().find(S=>S.dataset.id===v.current)?.querySelector("button").focus({preventScroll:!0}),v.current=null),!fe())for(let S of f()){let I=N.get(S.dataset.id)-(S.getBoundingClientRect().top-M);Math.abs(I)>.5&&S.animate?.([{translate:`0 ${I}px`},{translate:"0 0"}],{duration:320,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}});let w=(N,M)=>{let S=e.findIndex(I=>I.id===N);M<0||M>=e.length||S<0||(T(),v.current=String(N),M!==S&&(t?.(Of(e,S,M).map(I=>I.id)),d(x("aui.order.at",{name:e[S].label,place:M+1,total:e.length}))))},E=N=>()=>{n!==null&&(N&&g>=0?w(n,y):T(),s(null),l(0))},L=(N,M)=>i?{disabled:!0}:{onPointerDown:S=>{S.button||(S.preventDefault(),S.currentTarget.focus({preventScroll:!0}),S.currentTarget.setPointerCapture(S.pointerId),m.current={y:S.clientY,caixas:f().map(I=>[I.offsetTop,I.offsetHeight])},s(N.id),l(0))},onPointerMove:S=>{if(n===N.id){let I=m.current.caixas,[k,b]=I[g],[A,O]=I[I.length-1];l(ut(S.clientY-m.current.y,-k-14,A+O-k-b+14))}},onPointerUp:E(!0),onPointerCancel:E(!1),onKeyDown:S=>{if(S.key==="Escape")return E(!1)();let I={ArrowUp:M-1,ArrowDown:M+1,Home:0,End:e.length-1}[S.key];I!==void 0&&(S.preventDefault(),n===null&&w(N.id,I))}},_=g<0?0:m.current.caixas[g][1]+(m.current.caixas.length>1?m.current.caixas[1][0]-m.current.caixas[0][0]-m.current.caixas[0][1]:0);return(0,wa.jsxs)("div",{...r,className:qe("ob-ordena",o),children:[(0,wa.jsx)("ol",{ref:p,role:"list","aria-label":a,"data-arrasta":n!==null||void 0,children:e.map((N,M)=>{let S=n===N.id,I=g<0||S?0:M>g&&M<=y?-1:M<g&&M>=y?1:0,k=S?y:M+I;return(0,wa.jsxs)("li",{"data-id":N.id,"data-pega":S||void 0,style:g<0?void 0:{transform:`translateY(${S?c:I*_}px)`},children:[(0,wa.jsx)("b",{className:"ob-ordena__lugar ob-num","data-um":k===0||void 0,children:x("aui.order.place",{n:k+1})}),(0,wa.jsxs)("span",{className:"ob-ordena__texto",children:[(0,wa.jsx)("b",{children:N.label}),N.detail&&(0,wa.jsx)("small",{children:N.detail})]}),(0,wa.jsx)("button",{type:"button",className:"ob-ordena__alca","aria-label":x("aui.order.move",{name:N.label,place:M+1}),...L(N,M),children:(0,wa.jsx)(de,{nome:"grip",size:20})})]},N.id)})}),(0,wa.jsx)("span",{className:"ob-sr",role:"status",children:u})]})}var lt=F(ue(),1);var me=F(ue(),1);var Z=F(U(),1),Tu=F(ue(),1),Ko=(...e)=>e.filter(Boolean).join(" "),Fi=({nome:e,size:t=16,grosso:a=1.9})=>(0,Z.jsx)("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:a,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:ct[e]()}),$f=["byte","kilobyte","megabyte","gigabyte","terabyte"],yu=e=>Math.min(4,Math.floor(Math.log10(Math.max(1,e))/3+1e-9)),_u=(e,t)=>t>1&&e/1e3**t<100?1:0,cr=e=>{let t=yu(e);return ye(e/1e3**t,{style:"unit",unit:$f[t],unitDisplay:t?"short":"long",maximumFractionDigits:_u(e,t)})},Wf=(e,t)=>{let a=yu(t),i=_u(t,a);return ye(e/1e3**a,{minimumFractionDigits:i,maximumFractionDigits:i})},Vf=(e,t)=>{try{return new Intl.NumberFormat(Ke(),{style:"unit",unit:t,unitDisplay:"narrow"}).formatToParts(e).filter(a=>a.type!=="literal").map(a=>a.value).join("\xA0")}catch{return`${e}`}},jf=e=>{let t=e>=60,a=t?Math.round(e/60):e;return x("aui.file.left",{count:a,time:Vf(a,t?"minute":"second")})},Uf=e=>{let t=e.lastIndexOf(".");return t>0&&e.length-t<=6?[e.slice(0,t),e.slice(t)]:[e,""]},wu=e=>(e??"").split(",").map(t=>t.trim().toLowerCase()).filter(Boolean);function Kf({name:e,type:t=""},a){let i=wu(a),o=e.toLowerCase(),r=t.toLowerCase();return!i.length||i.some(n=>n==="*/*"?!0:n.startsWith(".")?o.endsWith(n):n.endsWith("/*")?r?r.startsWith(n.slice(0,-1)):Yo(e)+"/*"===n:r===n)}var pu={"image/*":"aui.file.images","video/*":"aui.file.videos","audio/*":"aui.file.audio"};function ku(e){let t=[...new Set(wu(e).filter(a=>a!=="*/*").map(a=>pu[a]?x(pu[a]):a.replace(/^\.|^.*\//,"").toUpperCase()))];try{return new Intl.ListFormat(Ke(),{type:"disjunction"}).format(t)}catch{return t.join(", ")}}function Yf(e,t,a){if(e.length>1)return x("aui.file.rejected",{count:e.length});let[{file:i,reason:o}]=e;return o==="type"?x("aui.file.badType",{name:i.name,types:ku(t)}):o==="size"?x("aui.file.tooBig",{name:i.name,size:cr(a)}):x("aui.file.onlyOne")}var co=(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)("path",{d:"M13.500 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.500z"}),(0,Z.jsx)("path",{d:"M13.500 3v3.500a2 2 0 0 0 2 2H19"})]}),Gf={image:(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)("rect",{x:"3",y:"4.500",width:"18",height:"15",rx:"2.500"}),(0,Z.jsx)("circle",{cx:"8.300",cy:"9.500",r:"1.500"}),(0,Z.jsx)("path",{d:"m3.500 17.500 4.700-4.200 3.200 2.800 4.300-4.600 5 5"})]}),video:(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)("rect",{x:"3",y:"4.500",width:"18",height:"15",rx:"2.500"}),(0,Z.jsx)("path",{d:"M10 9v6l5-3z"})]}),audio:(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)("circle",{cx:"6.500",cy:"17.500",r:"2.500"}),(0,Z.jsx)("circle",{cx:"17",cy:"15.500",r:"2.500"}),(0,Z.jsx)("path",{d:"M9 17.500V6l10.500-2.200v11.700"})]}),pdf:(0,Z.jsxs)(Z.Fragment,{children:[co,(0,Z.jsx)("path",{d:"M8.300 17.800c2.500-1 4-3.900 4-5.800 0-1.300-1.500-1.300-1.500 0 0 2.100 2.200 4.200 4.900 4.200"})]}),text:(0,Z.jsxs)(Z.Fragment,{children:[co,(0,Z.jsx)("path",{d:"M9 12.500h6M9 16.500h4"})]}),sheet:(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2.500"}),(0,Z.jsx)("path",{d:"M3 9.300h18M3 14.700h18M9.500 9.300V20"})]}),slides:(0,Z.jsx)(Z.Fragment,{children:(0,Z.jsx)("path",{d:"M3 4h18M4.500 4v10a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V4M12 16v4.500M8.500 20.500h7M9 12v-1.500M12 12V8M15 12V9.500"})}),zip:(0,Z.jsxs)(Z.Fragment,{children:[co,(0,Z.jsx)("path",{d:"M9.500 5.800v.400M9.500 9.300v.400"}),(0,Z.jsx)("rect",{x:"7.800",y:"12.700",width:"3.400",height:"5",rx:"1.200"})]}),code:(0,Z.jsxs)(Z.Fragment,{children:[co,(0,Z.jsx)("path",{d:"m10 12-2 2.300 2 2.300M14 12l2 2.300-2 2.300"})]}),key:ct.key(),file:co},mu=Object.fromEntries(Object.entries({image:"png jpg jpeg gif webp avif heic heif svg bmp tif tiff ico psd ai raw dng",video:"mp4 mov m4v avi mkv webm mpg mpeg wmv",audio:"mp3 wav m4a aac ogg oga flac aiff opus wma",pdf:"pdf",text:"txt md rtf doc docx odt pages epub",sheet:"xls xlsx xlsm ods csv tsv numbers",slides:"ppt pptx odp key",zip:"zip rar 7z tar gz tgz bz2 xz",code:"js mjs ts jsx tsx json html htm css xml yml yaml toml sql py go rb php java kt swift c h cpp cs rs sh",key:"pem crt cer der p12 pfx p8 pub ppk"}).flatMap(([e,t])=>t.split(" ").map(a=>[a,e]))),Yo=(e,t="")=>{let a=e.slice(e.lastIndexOf(".")+1).toLowerCase(),i=t.split("/")[0];return e.includes(".")&&Object.hasOwn(mu,a)&&mu[a]||(["image","video","audio","text"].includes(i)?i:"file")},or=144,fu=new WeakMap,hu=Promise.resolve(),Xf=e=>new Promise((t,a)=>{let i=new FileReader;i.onerror=a,i.onload=()=>{let o=new Image;o.onload=()=>t(o),o.onerror=a,o.src=i.result},i.readAsDataURL(e)}),Nu=e=>createImageBitmap(e).catch(()=>Xf(e));async function Zf(e,t){let a=await Nu(e),{width:i,height:o}=a,r=or/Math.min(i,o),n=document.createElement("canvas"),s=n.getContext("2d");return n.width=Math.min(i*r,or*1.5),n.height=Math.min(o*r,or*1.5),t.w=i,t.h=o,s.imageSmoothingQuality="high",s.drawImage(a,(n.width-i*r)/2,(n.height-o*r)/2,i*r,o*r),a.close?.(),n}function Mu(e){let t=fu.get(e);return t||(fu.set(e,t={pronta:null}),t.espera=hu=hu.then(()=>Zf(e,t)).then(a=>{t.pronta=a},()=>{})),t}function Go({nome:e,file:t,src:a,size:i=26,aoVer:o}){let r=Yo(e,t?.type),n=!a&&r==="image"&&typeof Blob<"u"&&t instanceof Blob?t:null,s=(0,me.useRef)(null),c=(0,me.useRef)(null),[l,u]=(0,me.useState)(null),[d,p]=(0,me.useState)(null);return(0,me.useLayoutEffect)(()=>{if(!n)return;let m=!0,h=Mu(n),v=f=>{let g=s.current;!m||!g||!h.pronta||(g.width=h.pronta.width,g.height=h.pronta.height,g.getContext("2d").drawImage(h.pronta,0,0),u(n),o?.(n),f&&!fe()&&g.animate([{opacity:0},{opacity:1}],{duration:200,easing:"ease"}))};return h.pronta?v(!1):h.espera.then(()=>v(!0)),()=>{m=!1}},[n]),(0,me.useEffect)(()=>{let m=c.current;m?.complete&&!m.naturalWidth&&m.getAttribute("src")&&m.decode?.().catch(()=>p(a))},[a]),a&&d!==a?(0,Z.jsx)("img",{ref:c,src:a,alt:"",onError:()=>p(a)}):(0,Z.jsxs)(Z.Fragment,{children:[!(n&&l===n)&&(0,Z.jsx)("svg",{width:i,height:i,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.75,strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","data-familia":r,children:Gf[r]}),n&&(0,Z.jsx)("canvas",{ref:s,hidden:l!==n})]})}var Qf=140,Jf=6,nr=16,rr=e=>Array.from(e.dataTransfer?.types??[]).includes("Files"),Cu=(e,t,a)=>Math.max(t,Math.min(a,e));function e0(e,t){let[a,i]=(0,me.useState)(null),o=(0,me.useRef)({x:0,vx:0});return(0,me.useEffect)(()=>{let r,n=()=>{clearTimeout(r),i(null)},s=l=>{if(!rr(l))return;!l.defaultPrevented&&!l.target.closest?.("input, textarea, [contenteditable]")&&(l.preventDefault(),l.dataTransfer.dropEffect="none");let u=e.current;if(!u||t)return;let d=u.getBoundingClientRect(),{clientX:p,clientY:m}=l,h=o.current;o.current={x:p,vx:h.vx*.7+(p-h.x)*.3};let v=u.contains(l.target),f=Math.hypot(Math.max(d.left-p,0,p-d.right),Math.max(d.top-m,0,m-d.bottom)),g=p-(d.left+d.width/2),y=m-(d.top+d.height/2),T=Math.hypot(g,y)||1,w=Math.min(1,T/60)*Jf;u.style.setProperty("--puxa-x",(g/T*w).toFixed(1)+"px"),u.style.setProperty("--puxa-y",(y/T*w).toFixed(1)+"px"),i(v?"sobre":f<Qf?"perto":null),clearTimeout(r),r=setTimeout(n,700)},c=l=>{l.relatedTarget||n()};return addEventListener("dragover",s),addEventListener("dragleave",c),addEventListener("drop",n),addEventListener("dragend",n),()=>{n(),removeEventListener("dragover",s),removeEventListener("dragleave",c),removeEventListener("drop",n),removeEventListener("dragend",n)}},[t]),[t?null:a,o]}function t0({file:e,x:t,y:a,giro:i,ordem:o,aoChegar:r}){let n=(0,me.useRef)(null);return(0,me.useLayoutEffect)(()=>{let s=n.current,c=s.parentElement.querySelector(".ob-solta__disco"),l=s.parentElement.getBoundingClientRect(),u=c.getBoundingClientRect(),d=(f,g)=>`translate(${f}px, ${g}px)`,p=u.left-l.left+u.width/2,m=u.top-l.top+u.height/2,h=s.animate([{transform:`${d(t,a)} rotate(${i}deg) scale(0.9)`,opacity:0},{transform:`${d(t,a-8)} rotate(${i}deg) scale(1)`,opacity:1,offset:.22,easing:"cubic-bezier(0.5, 0, 0.3, 1)"},{transform:`${d(p,m)} rotate(${-i/3}deg) scale(0.42)`,opacity:1,offset:.86},{transform:`${d(p,m)} rotate(0deg) scale(0.2)`,opacity:0}],{duration:520,delay:o*70,fill:"both"}),v=setTimeout(r,1200);return h.onfinish=r,()=>{clearTimeout(v),h.onfinish=null,h.cancel()}},[]),(0,Z.jsx)("span",{ref:n,className:"ob-solta__voo","aria-hidden":"true",children:(0,Z.jsx)(Go,{nome:e.name,file:e,size:30})})}var a0=320;function ur({onFiles:e,onReject:t,accept:a,maxSize:i,multiple:o=!0,disabled:r=!1,label:n,activeLabel:s,hint:c,error:l,name:u,className:d,style:p,"aria-label":m}){re();let h=(0,me.useId)(),v=(0,me.useRef)(null),f=(0,me.useRef)(null),[g,y]=e0(v,r),[T,w]=(0,me.useState)([]),[E,L]=(0,me.useState)(!1),[_,N]=(0,me.useState)(null),M=(0,me.useRef)(0),S=l||_&&Yf(_,a,i)||null,[I,k]=(0,me.useState)(S);S&&S!==I&&k(S),(0,me.useEffect)(()=>{if(S||!I)return;let P=setTimeout(()=>k(null),a0);return()=>clearTimeout(P)},[S,I]),(0,me.useEffect)(()=>{if(!E)return;let P=setTimeout(()=>L(!1),220);return()=>clearTimeout(P)},[E]);let b=(P,D)=>{if(!P.length||r)return;let B=[],q=[];for(let V of P){let j=Kf(V,a)?i!=null&&V.size>i?"size":!o&&B.length?"count":null:"type";j?q.push({file:V,reason:j}):B.push(V)}if(N(q.length?q:null),q.length&&t?.(q),!!B.length){if(D&&!fe()){let V=v.current.getBoundingClientRect(),j=Cu(y.current.vx*1.2,-nr,nr)||nr/2;w(H=>[...H,...B.slice(0,3).map(($,G)=>({key:++M.current,file:$,ordem:G,giro:j+G*9,x:D.x-V.left+G*14,y:D.y-V.top-G*6}))])}else L(!0);e?.(B)}},A=P=>{w(D=>D.filter(B=>B.key!==P)),L(!0)},O=[a&&ku(a),i!=null&&x("aui.file.upTo",{size:cr(i)})].filter(Boolean).join(" \xB7 "),C=c??O.charAt(0).toUpperCase()+O.slice(1);return(0,Z.jsxs)("div",{ref:v,className:Ko("ob-solta",d),style:p,"data-onde":g??void 0,"data-engole":E||void 0,"data-invalid":S?!0:void 0,"data-disabled":r||void 0,onDragOver:P=>{rr(P)&&(P.preventDefault(),P.dataTransfer.dropEffect=r?"none":"copy")},onDrop:P=>{rr(P)&&(P.preventDefault(),b([...P.dataTransfer.files],{x:P.clientX,y:P.clientY}))},children:[(0,Z.jsxs)("button",{type:"button",className:"ob-solta__area",disabled:r,"aria-label":m,"aria-describedby":Ko(C&&h+"-dica",S&&h+"-aviso")||void 0,onClick:()=>f.current.click(),children:[(0,Z.jsx)("span",{className:"ob-solta__disco",children:(0,Z.jsx)(Fi,{nome:"share",size:22})}),(0,Z.jsxs)("span",{className:"ob-solta__nome",children:[(0,Z.jsx)("span",{"data-vez":"parado",children:n??(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)("span",{className:"ob-solta__mouse",children:[x("aui.file.drop"),(0,Z.jsxs)("span",{className:"ob-oculto",children:[" ",x("aui.file.orPick")]})]}),(0,Z.jsx)("span",{className:"ob-solta__toque",children:x("aui.file.pick")})]})}),(0,Z.jsx)("span",{"data-vez":"sobre","aria-hidden":"true",children:s??x("aui.file.release")})]}),C&&(0,Z.jsx)("span",{id:h+"-dica",className:"ob-solta__dica",children:C})]}),(0,Z.jsx)("input",{ref:f,type:"file",hidden:!0,tabIndex:-1,"aria-hidden":"true",name:u,accept:a,multiple:o,disabled:r,onChange:P=>{b([...P.target.files]),u||(P.target.value="")}}),(0,Z.jsx)("div",{className:"ob-solta__gaveta",role:"alert",children:(0,Z.jsx)("div",{children:(S??I)&&(0,Z.jsx)("p",{id:h+"-aviso",children:S??I})})}),T.map(P=>(0,Tu.createElement)(t0,{...P,key:P.key,aoChegar:()=>A(P.key)}))]})}var gu=2e5,i0=2400,o0=/\.(txt|md|csv|tsv|log)$/i;function n0(e,t,a){let i=Yo(e,t?.type),o=typeof Blob<"u"&&t instanceof Blob;return(a?i==="image"||i==="file"&&!o:i==="image"&&o)?"imagem":!o||i==="key"?null:i==="code"||o0.test(e)||i==="text"&&t.type==="text/plain"?"texto":["pdf","video","audio"].includes(i)?"aba":null}var bu={pdf:"application/pdf",mp4:"video/mp4",m4v:"video/mp4",mov:"video/quicktime",webm:"video/webm",mp3:"audio/mpeg",m4a:"audio/mp4",wav:"audio/wav",ogg:"audio/ogg",flac:"audio/flac",aac:"audio/aac"};function r0(e,t){let a=Yo(e,t.type),i=/^(video|audio)\/[\w.+-]+$/.test(t.type)?t.type:null,o=URL.createObjectURL(new Blob([t],{type:a==="pdf"?bu.pdf:bu[e.split(".").pop().toLowerCase()]??i??"application/octet-stream"}));open(o,"_blank","noopener"),setTimeout(()=>URL.revokeObjectURL(o),6e4)}function s0({file:e,nome:t}){let a=(0,me.useRef)(null);return(0,me.useLayoutEffect)(()=>{let i=a.current,o=Mu(e),r=/svg/.test(e.type)||/\.svg$/i.test(t),n=Math.min(r?9:1,(r?1200:i0)/Math.max(o.w,o.h)),s=!0;return i.width=Math.max(1,o.w*n),i.height=Math.max(1,o.h*n),Nu(e).then(c=>{if(s){let l=i.getContext("2d");l.imageSmoothingQuality="high",l.drawImage(c,0,0,i.width,i.height),fe()||i.animate([{opacity:0},{opacity:1}],{duration:200,easing:"ease"})}c.close?.()},()=>{}),()=>{s=!1}},[e]),(0,Z.jsx)("canvas",{ref:a,role:"img","aria-label":t})}function c0({file:e,nome:t}){let[a,i]=(0,me.useState)("");return(0,me.useEffect)(()=>{let o=!0;return e.slice(0,gu).text().then(r=>{o&&i(e.size>gu?r+"\u2026":r)},()=>{}),()=>{o=!1}},[e]),(0,Z.jsx)("pre",{tabIndex:0,role:"region","aria-label":t,children:a})}function u0(e,t,a){let i=(0,me.useRef)(null),[o,r]=(0,me.useState)(null);return(0,me.useEffect)(()=>{if(!a||!(e>=0)||!t){i.current=null,r(null);return}let n=performance.now(),s=i.current;if(!s||e<s.loaded){i.current={agora:n,loaded:e},r(null);return}let c=(n-s.agora)/1e3,l=e-s.loaded;e>=t?r(null):c>.5&&l>0&&r(Math.ceil((t-e)/(l/c)))},[e,t,a]),o}var l0=110;function d0({parte:e,nome:t}){let a=(0,me.useRef)(null),i=(0,me.useRef)(null),o=e==null,r=e??0,[n]=(0,me.useState)(()=>({pos:r,alvo:r,quadro:0}));(0,me.useLayoutEffect)(()=>{let c=a.current,l=i.current=aa([c],()=>({comprimento:c.clientWidth,alto:c.clientHeight,grosso:4,borda:c.clientHeight/2}),{direto:!0}),u=new ResizeObserver(()=>l.desenha());return u.observe(c),()=>{cancelAnimationFrame(n.quadro),n.quadro=0,u.disconnect(),l.fim(),i.current=null}},[n]),(0,me.useLayoutEffect)(()=>{if(n.alvo=r,(o||fe())&&(n.pos=r),o||n.pos===r){cancelAnimationFrame(n.quadro),n.quadro=0,i.current?.vai(o?"nada":r);return}if(n.quadro)return;let c,l=u=>{let d=c===void 0?16:Math.min(50,u-c),p=n.alvo-n.pos;c=u,n.pos=Math.abs(p)<.002?n.alvo:n.pos+p*(1-Math.exp(-d/l0)),i.current?.vai(n.pos),n.quadro=n.pos===n.alvo?0:requestAnimationFrame(l)};n.quadro=requestAnimationFrame(l)},[r,o,n]);let s=o?void 0:Math.round(e*100);return(0,Z.jsx)("div",{className:"ob-barra","data-espera":o||void 0,children:(0,Z.jsx)("div",{ref:a,className:"ob-barra__trilho",role:"progressbar","aria-label":t,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":s})})}var sr=({status:e,error:t,loaded:a,size:i})=>e??(t?"error":a==null||i!=null&&a>=i?"done":"uploading");function lr({name:e,file:t,size:a,loaded:i,status:o,error:r,src:n,secondsLeft:s,onOpen:c,onRemove:l,onRetry:u,className:d,style:p}){re();let m=sr({status:o,error:r,loaded:i,size:a}),h=m==="uploading",[v,f]=Uf(e),g=u0(i,a,h),y=s??g,T=m==="waiting"?0:m==="done"?1:a>0&&i!=null?Cu(i/a,0,1):h?null:0,[w,E]=(0,me.useState)(null),[L,_]=(0,me.useState)(null),N=n0(e,t,n),M=c?()=>c():N==="aba"?()=>r0(e,t):N==="texto"||N==="imagem"&&(n||w===t)?()=>_(!0):null,[S,I]=(0,me.useState)(m),[k,b]=(0,me.useState)(!1);S!==m&&(I(m),b(!0));let A=a!=null&&cr(a),O={waiting:[A,x("aui.file.waiting")],uploading:[A&&i!=null?x("aui.file.sent",{sent:Wf(Math.min(i,a),a),total:A}):A||x("aui.file.uploading"),y>0&&jf(y)],done:[A,(0,Z.jsxs)("span",{className:"ob-arquivo__feito",children:[(0,Z.jsx)(Fi,{nome:"check",size:12,grosso:2.6}),x("aui.file.done")]},"feito")],error:[(0,Z.jsx)("span",{className:"ob-arquivo__erro",children:r||x("aui.file.failed")},"erro")]}[m].filter(Boolean),C=(0,Z.jsxs)("span",{className:"ob-arquivo__troca",children:[(0,Z.jsx)(Fi,{nome:"x"}),(0,Z.jsx)(Fi,{nome:"check",grosso:2.4})]});return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)("div",{className:Ko("ob-arquivo",d),style:p,role:"group","aria-label":e,"data-estado":m,children:[M&&(0,Z.jsx)("button",{type:"button",className:"ob-arquivo__abre","aria-label":x("aui.file.open",{name:e}),"aria-haspopup":c||N==="aba"?void 0:"dialog",onClick:M}),(0,Z.jsx)("span",{className:"ob-arquivo__marca","aria-hidden":"true",children:(0,Z.jsx)(Go,{nome:e,file:t,src:n,aoVer:E})}),(0,Z.jsxs)("div",{className:"ob-arquivo__texto",children:[(0,Z.jsxs)("p",{className:"ob-arquivo__nome",children:[(0,Z.jsx)("span",{children:v}),(0,Z.jsx)("span",{children:f}),T!=null&&m!=="error"&&(0,Z.jsx)("span",{className:"ob-arquivo__parte","aria-hidden":"true",children:ye(T,{style:"percent",maximumFractionDigits:0})})]}),(0,Z.jsx)("p",{className:"ob-arquivo__meta","data-entra":k||void 0,children:O.flatMap((P,D)=>D?[" \xB7 ",P]:[P])},m),(0,Z.jsx)("div",{className:"ob-arquivo__barra","aria-hidden":h?void 0:!0,children:(0,Z.jsx)(d0,{parte:T,nome:e})})]}),(0,Z.jsxs)("div",{className:"ob-arquivo__acoes",children:[m==="error"&&u&&(0,Z.jsx)(ht,{icon:(0,Z.jsx)(Fi,{nome:"refresh"}),label:x("aui.file.retry",{name:e}),onClick:()=>u()}),l?(0,Z.jsx)(ht,{className:"ob-arquivo__botao",icon:C,label:x(h||m==="waiting"?"aui.file.cancel":"aui.file.remove",{name:e}),onClick:()=>l()}):(0,Z.jsx)("span",{className:"ob-arquivo__botao ob-arquivo__selo","aria-hidden":"true",children:C})]})]}),L!=null&&(0,Z.jsx)(Ki,{className:"ob-visor",size:"lg",open:L,onOpenChange:_,title:e,description:A||void 0,children:N==="texto"?(0,Z.jsx)(c0,{file:t,nome:e}):n?(0,Z.jsx)("img",{src:n,alt:e}):N==="imagem"&&(0,Z.jsx)(s0,{file:t,nome:e})})]})}var vu="cubic-bezier(0.22, 1, 0.36, 1)",p0=[];function m0({sai:e,pronta:t,aoSair:a,children:i}){let o=(0,me.useRef)(null),r=(n,s)=>({marginBottom:-(n.offsetHeight+parseFloat(getComputedStyle(n).marginTop))+"px",opacity:0,transform:s});return(0,me.useLayoutEffect)(()=>{t.current&&!fe()&&o.current.animate([r(o.current,"translateY(-10px) scale(0.97)"),{}],{duration:420,easing:vu})},[]),(0,me.useLayoutEffect)(()=>{let n=o.current;if(!e)return;if(n.contains(document.activeElement)){let l=u=>{let d=n[u];for(;d&&d.inert;)d=d[u];return d?.querySelector(".ob-arquivo__acoes button")};(l("nextElementSibling")??l("previousElementSibling")??n.closest(".ob-envio").querySelector(".ob-solta__area"))?.focus({preventScroll:!0})}if(n.inert=!0,fe())return a();let s=n.animate([{},{opacity:0,transform:`translateX(${Yt()?-28:28}px)`,offset:.45},r(n,`translateX(${Yt()?-28:28}px)`)],{duration:380,easing:vu,fill:"forwards"}),c=setTimeout(a,900);return s.onfinish=a,()=>{clearTimeout(c),s.onfinish=null,s.cancel(),n.inert=!1}},[e]),(0,Z.jsx)("li",{ref:o,children:i})}function xu(e,t){let a=t.map(o=>({file:o,sai:!1})),i=o=>a.findIndex(r=>r.file.id===o);return e.forEach(({file:o},r)=>{i(o.id)<0&&a.splice(r?i(e[r-1].file.id)+1:0,0,{file:o,sai:!0})}),a}function Eu({files:e=p0,onAdd:t,onReject:a,onOpen:i,onRemove:o,onRetry:r,title:n,description:s,label:c,hint:l,accept:u,maxSize:d,multiple:p=!0,disabled:m,error:h,onDone:v,done:f=!1,doneLabel:g,doneMessage:y,className:T,style:w,"aria-label":E}){re();let L=(0,me.useId)(),_=(0,me.useRef)(!1),N=(0,me.useRef)(null),[M,S]=(0,me.useState)(""),[I,k]=(0,me.useState)(e),[b,A]=(0,me.useState)(()=>xu([],e));I!==e&&(k(e),A(xu(b,e))),(0,me.useEffect)(()=>{_.current=!0},[]),(0,me.useEffect)(()=>{let D=new Map(e.map(V=>[V.id,sr(V)])),B=N.current;if(N.current=D,!B)return;let q=e.filter(V=>B.has(V.id)&&B.get(V.id)!==D.get(V.id)).map(V=>({done:`${x("aui.file.done")}: ${V.name}`,error:`${V.name}: ${V.error||x("aui.file.failed")}`})[D.get(V.id)]).filter(Boolean);q.length&&S(q.join(". "))},[e]);let O=n===void 0?x("aui.file.title"):n,C=e.some(D=>["waiting","uploading"].includes(sr(D))),P=s===void 0?e.length?x("aui.file.count",{count:e.length}):x("aui.file.help"):s;return(0,Z.jsxs)("section",{className:Ko("ob-envio",T),style:w,"aria-labelledby":E||O==null?void 0:L,"aria-label":E,children:[O!=null&&(0,Z.jsx)("h2",{id:L,className:"ob-envio__titulo",children:O}),P!=null&&(0,Z.jsx)("p",{className:"ob-envio__apoio","aria-live":"polite",children:P}),(0,Z.jsx)(ur,{onFiles:t,onReject:a,accept:u,maxSize:d,multiple:p,disabled:m,label:c,hint:l,error:h}),(0,Z.jsx)("ul",{className:"ob-envio__lista",children:b.map(({file:{id:D,...B},sai:q})=>(0,Z.jsx)(m0,{sai:q,pronta:_,aoSair:()=>A(V=>V.filter(j=>!(j.sai&&j.file.id===D))),children:(0,Z.jsx)(lr,{...B,onOpen:i&&(()=>i(D)),onRemove:o&&(()=>o(D)),onRetry:r&&(()=>r(D))})},D))}),(0,Z.jsx)("span",{className:"ob-oculto",role:"status",children:M}),v&&(0,Z.jsx)(Ve,{className:"ob-envio__fim",variant:"primary",size:"lg",disabled:C||m,"data-feito":f||void 0,"aria-disabled":f||void 0,icon:f?(0,Z.jsx)(Fi,{nome:"check",grosso:2.4}):void 0,onClick:()=>{f||v()},children:f?y??x("aui.file.allDone"):g??x("aui.file.finish")})]})}var J=F(U(),1),f0=({cima:e})=>(0,J.jsx)("span",{className:"ob-post__seta","data-cima":e||void 0,children:(0,J.jsx)(de,{nome:"chevron-down",size:16})});function h0({fotos:e}){let[t,a]=(0,lt.useState)(0),[i,o]=(0,lt.useState)(!1),r=e.length,n=e[Math.min(t,r-1)],s=c=>a(l=>(l+c+r)%r);return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)("div",{className:"ob-fotos","data-quantas":Math.min(r,4),role:"group","aria-label":x("aui.post.photos",{count:r}),children:e.slice(0,4).map((c,l)=>(0,J.jsxs)("button",{type:"button","aria-haspopup":"dialog","aria-label":x("aui.post.photoOpen",{n:l+1,total:r,name:c.alt}),onClick:()=>{a(l),o(!0)},children:[(0,J.jsx)("img",{src:c.src,alt:"",loading:"lazy",draggable:!1}),l===3&&r>4&&(0,J.jsxs)("b",{children:["+",ye(r-4)]})]},c.src))}),(0,J.jsx)(Ki,{open:i,onOpenChange:o,size:"lg",title:r>1?x("aui.post.photo",{n:t+1,total:r}):n.alt,description:r>1?n.alt:void 0,children:(0,J.jsxs)("div",{className:"ob-fotos__visor",onKeyDown:c=>{let l={ArrowLeft:-1,ArrowRight:1}[c.key];l&&r>1&&(c.preventDefault(),s(l))},children:[(0,J.jsx)("img",{src:n.src,alt:n.alt},n.src),r>1&&(0,J.jsxs)("div",{className:"ob-fotos__pe",children:[(0,J.jsx)(ht,{icon:(0,J.jsx)(de,{nome:"back"}),label:x("aui.post.photoPrev"),onClick:()=>s(-1)}),(0,J.jsx)("span",{"aria-hidden":"true",children:e.map((c,l)=>(0,J.jsx)("i",{"data-uso":l===t||void 0},c.src))}),(0,J.jsx)(ht,{className:"ob-fotos__adiante",icon:(0,J.jsx)(de,{nome:"back"}),label:x("aui.post.photoNext"),onClick:()=>s(1)})]})]})})]})}function g0({arquivos:e,onOpen:t}){return(0,J.jsx)("ul",{className:"ob-post__arquivos",role:"list",children:e.map(a=>{let i=(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)("span",{className:"ob-arquivo__marca","aria-hidden":"true",children:(0,J.jsx)(Go,{nome:a.name})}),(0,J.jsxs)("span",{className:"ob-linhao__texto",children:[(0,J.jsx)("b",{children:a.name}),a.detail&&(0,J.jsx)("small",{children:a.detail})]}),(0,J.jsx)(de,{nome:"open"})]}),o=x("aui.file.open",{name:a.name});return(0,J.jsx)("li",{children:a.href?(0,J.jsx)("a",{className:"ob-linhao",href:a.href,target:"_blank",rel:"noreferrer","aria-label":o,children:i}):(0,J.jsx)("button",{type:"button",className:"ob-linhao","aria-label":o,onClick:()=>t?.(a),children:i})},a.id??a.name)})})}function b0({titulo:e,alvo:t,limite:a,onEnvia:i,onCancela:o}){let[r,n]=(0,lt.useState)(""),[s,c]=(0,lt.useState)(!1),[l,u]=(0,lt.useState)(!1),d=(0,lt.useRef)(null),p=r.trim().length>0&&!s,m=a-[...r].length;(0,lt.useEffect)(()=>{t&&d.current.focus()},[t?.id]);let h=()=>{o(),d.current.focus({preventScroll:!0})},v=async()=>{if(p){u(!1),c(!0);try{await i(r.trim()),n("")}catch{u(!0)}finally{c(!1),d.current?.focus({preventScroll:!0})}}};return(0,J.jsxs)("div",{className:"ob-escreve",children:[t&&(0,J.jsxs)("div",{className:"ob-escreve__para",children:[(0,J.jsx)(de,{nome:"reply"}),(0,J.jsx)("span",{role:"status",children:Qa("aui.post.replyingTo",{name:(0,J.jsx)("b",{children:t.author})})}),(0,J.jsx)(ht,{icon:(0,J.jsx)(de,{nome:"x",size:16}),size:"sm",label:x("aui.post.cancelReply"),onClick:h})]},t.id),(0,J.jsx)("span",{className:"ob-sr",role:"status",children:l?x("aui.post.failed"):""}),(0,J.jsx)(Ja,{erro:l?x("aui.post.failed"):null,children:(0,J.jsxs)("form",{className:"ob-escreve__campo",onSubmit:f=>{f.preventDefault(),v()},children:[(0,J.jsxs)("label",{children:[(0,J.jsx)("textarea",{ref:d,rows:1,value:r,readOnly:s,placeholder:x(t?"aui.post.writeReply":"aui.post.write"),"aria-label":t?x("aui.post.replyTo",{name:t.author}):x("aui.post.commentOn",{title:e}),enterKeyHint:"send",onChange:f=>{u(!1),n([...f.target.value].slice(0,a).join(""))},onKeyDown:f=>{f.key==="Escape"&&t&&(f.preventDefault(),h()),f.key==="Enter"&&!f.shiftKey&&!f.nativeEvent.isComposing&&(f.preventDefault(),v())}}),m<=40&&(0,J.jsx)("small",{className:"ob-num",role:"status",children:ye(m)})]}),(0,J.jsx)("button",{type:"submit",className:"ob-pede__envia","aria-label":x(t?"aui.post.sendReply":"aui.post.send"),"aria-disabled":!p||void 0,children:(0,J.jsx)(de,{nome:"arrow-right"})})]})})]})}function v0(e){let t=new Map(e.map(o=>[o.id,o])),a=o=>{let r=new Set;for(;o.replyTo!=null&&t.has(o.replyTo)&&!r.has(o.id);)r.add(o.id),o=t.get(o.replyTo);return o.replyTo!=null&&!t.has(o.replyTo)?o.replyTo:o.id},i=new Map;for(let o of e){let r=a(o);i.has(r)||i.set(r,{id:r,dono:t.get(r),respostas:[]}),r!==o.id&&i.get(r).respostas.push(o)}return[...i.values()].filter(o=>o.respostas.length||o.dono&&!o.dono.deleted)}function x0({titulo:e,comentarios:t,limite:a,onComment:i,onDelete:o,apaga:r}){let[n,s]=(0,lt.useState)(null),[c,l]=(0,lt.useState)([]),u=(0,lt.useId)(),d=new Map(t.map(f=>[f.id,f])),p=d.get(n)&&!d.get(n).deleted&&!r.fora(n)?d.get(n):null,m=v0(t),h=f=>l(g=>g.includes(f)?g.filter(y=>y!==f):[...g,f]),v=(f,g)=>{let y=g?g.respostas.filter(M=>!r.fora(M.id)).length:0,T=g&&c.includes(g.id),w=!f||f.deleted,E=y>0&&(T?x("aui.post.hideReplies",{count:y}):x("aui.post.showReplies",{count:y})),L=y>0&&(0,J.jsx)(Ve,{size:"sm",variant:"secondary",iconRight:(0,J.jsx)(f0,{cima:T}),"aria-expanded":T,"aria-controls":u+g.id,"aria-label":w?E:`${E}: ${f.author}`,onClick:()=>h(g.id),children:E});if(w)return(0,J.jsx)("li",{className:"ob-comenta__um","data-morto":"",children:(0,J.jsxs)("div",{children:[x("aui.post.deleted"),L&&(0,J.jsx)("div",{className:"ob-comenta__faz",children:L})]})},g.id);let _=p?.id===f.id,N=f.replyTo!=null&&d.get(f.replyTo);return r.linha(f.id)??(0,J.jsxs)("li",{className:"ob-comenta__um","data-alvo":_||void 0,children:[(0,J.jsx)(ji,{name:f.author,src:f.picture,size:32,"aria-hidden":"true"}),(0,J.jsxs)("div",{children:[(0,J.jsxs)("p",{children:[(0,J.jsx)("b",{children:f.author})," ",f.detail&&(0,J.jsx)("small",{children:f.detail})]}),N&&(0,J.jsx)("small",{children:x("aui.post.inReplyTo",{name:N.author})}),(0,J.jsx)("p",{children:f.text}),(i||L)&&(0,J.jsxs)("div",{className:"ob-comenta__faz",children:[i&&(0,J.jsx)(Ve,{size:"sm",variant:"secondary","aria-label":x("aui.post.replyTo",{name:f.author}),"aria-pressed":_,onClick:()=>s(_?null:f.id),children:x("aui.post.reply")}),L]})]}),f.mine&&o&&(0,J.jsx)(ht,{icon:(0,J.jsx)(de,{nome:"trash",size:16}),size:"sm",label:x("aui.post.delete"),onClick:()=>r.apaga(f.id,x("aui.post.deleted"),()=>o(f.id))})]},f.id)};return(0,J.jsxs)("div",{className:"ob-comenta",children:[m.length?(0,J.jsx)("ul",{role:"list",children:m.map(f=>(0,J.jsxs)(lt.Fragment,{children:[v(f.dono,f),f.respostas.length>0&&(0,J.jsx)("li",{className:"ob-comenta__fio","data-abre":c.includes(f.id)||void 0,children:(0,J.jsx)(ro,{aberto:c.includes(f.id),id:u+f.id,children:(0,J.jsx)("ul",{role:"list",children:f.respostas.map(g=>v(g))})})})]},f.id))}):(0,J.jsx)("p",{className:"ob-comenta__vazio",children:x("aui.post.noComments")}),i&&(0,J.jsx)(b0,{titulo:e,alvo:p,limite:a,onCancela:()=>s(null),onEnvia:async f=>{if(await i(f,p?.id),p){let g=m.find(y=>y.id===p.id||y.respostas.some(T=>T.id===p.id))?.id;l(y=>g==null||y.includes(g)?y:[...y,g])}s(null)}})]})}function Su({author:e,picture:t,icon:a="people",date:i,pinned:o=!1,title:r,when:n,text:s,photos:c=[],files:l=[],onOpenFile:u,likes:d=0,liked:p,defaultLiked:m=!1,onLike:h,comments:v,onComment:f,onDeleteComment:g,maxLength:y=300,link:T,defaultOpen:w=!1,titleAs:E="h3",className:L,..._}){re();let[N,M]=jt(p,m,h),[S]=(0,lt.useState)(N),[I,k]=(0,lt.useState)(w),[b,A]=(0,lt.useState)(null),O=(0,lt.useRef)(0),C=(0,lt.useId)(),P=Vo();(0,lt.useEffect)(()=>()=>clearTimeout(O.current),[]);let D=d+(p===void 0?Number(N)-Number(S):0),B=(v??[]).filter(j=>!j.deleted&&!P.fora(j.id)).length,q=async()=>{let j=!0;try{await navigator.clipboard.writeText(T)}catch{j=!1}A(j),clearTimeout(O.current),O.current=setTimeout(()=>A(null),2200)},V=b===null?"":x(b?"aui.post.linkCopied":"aui.post.linkFailed");return(0,J.jsxs)("article",{..._,"aria-labelledby":C+"t",className:qe("ob-post",L),children:[(0,J.jsxs)("div",{className:"ob-post__autor",children:[t?(0,J.jsx)(ji,{name:e,src:t,size:40,"aria-hidden":"true"}):(0,J.jsx)("span",{className:"ob-linhao__marca",children:(0,J.jsx)(de,{nome:a,size:20})}),(0,J.jsxs)("span",{className:"ob-linhao__texto",children:[(0,J.jsx)("b",{children:e}),i&&(0,J.jsx)("small",{children:i})]}),o&&(0,J.jsx)(Pa,{tone:"info",children:x("aui.post.pinned")})]}),(0,J.jsx)(E,{id:C+"t",children:r}),n&&(0,J.jsxs)("p",{className:"ob-post__quando",children:[(0,J.jsx)(de,{nome:"clock",size:20}),(0,J.jsxs)("span",{children:[(0,J.jsx)("b",{children:n.title}),n.detail&&(0,J.jsx)("small",{children:n.detail})]})]}),s&&(0,J.jsx)("div",{className:"ob-post__texto",children:s}),c.length>0&&(0,J.jsx)(h0,{fotos:c}),l.length>0&&(0,J.jsx)(g0,{arquivos:l,onOpen:u}),(0,J.jsxs)("div",{className:"ob-post__reage",children:[(h||p!==void 0)&&(0,J.jsxs)("button",{type:"button",className:"ob-post__gosta","aria-pressed":N,"aria-label":x("aui.post.like",{count:D}),onClick:()=>M(!N),children:[(0,J.jsx)(de,{nome:"heart",size:20}),(0,J.jsx)(Ka,{v:D,chave:ye(D)})]}),v&&(0,J.jsxs)("button",{type:"button","aria-expanded":I,"aria-controls":C,"aria-label":x("aui.post.comments",{count:B}),onClick:()=>k(!I),children:[(0,J.jsx)(de,{nome:"comment",size:20}),(0,J.jsx)(Ka,{v:B,chave:ye(B)})]}),T&&(0,J.jsxs)("button",{type:"button",className:"ob-post__leva","aria-label":x("aui.post.copyLink"),"data-feito":b||void 0,onClick:q,children:[V&&(0,J.jsx)("span",{children:V}),(0,J.jsx)(de,{nome:b?"check":"share",size:20})]})]}),(0,J.jsx)("span",{className:"ob-sr",role:"status",children:V}),v&&(0,J.jsx)(ro,{aberto:I,id:C,className:"ob-post__conversa",children:(0,J.jsx)(x0,{titulo:r,comentarios:v,limite:y,onComment:f,onDelete:g,apaga:P})})]})}var Xo=F(ue(),1);var mt=F(U(),1);function Au({state:e="scanning",stream:t,children:a,hint:i,foundText:o,onType:r,typeLabel:n,onSettings:s,blockedTitle:c,blockedText:l,className:u,...d}){re();let p=(0,Xo.useRef)(null),m=e==="found";(0,Xo.useEffect)(()=>{let v=p.current;if(v)return v.srcObject=t??null,()=>{v.srcObject=null}},[t,e==="blocked"]);let h=r&&(0,mt.jsx)(Ve,{size:e==="blocked"?"md":"sm",variant:"secondary",onClick:r,children:n??x("aui.scan.type")});return e==="blocked"?(0,mt.jsxs)("div",{...d,className:qe("ob-leitor",u),"data-estado":e,children:[(0,mt.jsx)("span",{className:"ob-prazo__icone",children:(0,mt.jsx)(de,{nome:"camera",size:28})}),(0,mt.jsx)("h3",{children:c??x("aui.scan.blocked")}),(0,mt.jsx)("p",{children:l??x(r?"aui.scan.blockedType":"aui.scan.blockedText")}),(s||r)&&(0,mt.jsxs)("div",{className:"ob-leitor__pe",children:[s&&(0,mt.jsx)(Ve,{onClick:s,children:x("aui.scan.settings")}),h]})]}):(0,mt.jsxs)("div",{...d,className:qe("ob-leitor",u),"data-estado":e,children:[(0,mt.jsxs)("div",{className:"ob-leitor__janela",children:[(0,mt.jsx)("div",{className:"ob-leitor__camera","aria-hidden":"true",children:a??(0,mt.jsx)("video",{ref:p,autoPlay:!0,muted:!0,playsInline:!0,tabIndex:-1})}),m?(0,mt.jsx)("span",{className:"ob-leitor__ok",children:(0,mt.jsx)(de,{nome:"check",size:30})}):(0,mt.jsx)("span",{className:"ob-leitor__varre","aria-hidden":"true",children:(0,mt.jsx)("i",{})})]}),(0,mt.jsx)("p",{role:"status",children:m?(0,mt.jsx)("b",{children:o??x("aui.scan.found")}):i??x("aui.scan.hint")}),h&&(0,mt.jsx)("div",{className:"ob-leitor__pe",children:h})]})}var Mt=F(ue(),1);var oe=F(U(),1),Lu={graphite:(0,oe.jsxs)(oe.Fragment,{children:[(0,oe.jsx)("circle",{cx:"60",cy:"220",r:"150"}),(0,oe.jsx)("circle",{cx:"60",cy:"220",r:"96"})]}),copper:(0,oe.jsx)("path",{d:"M150 0H340V214H236L150 107Z"}),blue:(0,oe.jsxs)(oe.Fragment,{children:[(0,oe.jsx)("circle",{cx:"292",cy:"26",r:"132"}),(0,oe.jsx)("circle",{cx:"292",cy:"26",r:"84"})]}),green:(0,oe.jsxs)(oe.Fragment,{children:[(0,oe.jsx)("path",{d:"M0 150C80 96 150 214 234 146S330 96 340 104V214H0Z"}),(0,oe.jsx)("path",{d:"M0 184C90 138 160 236 246 178S330 140 340 146V214H0Z"})]}),purple:(0,oe.jsxs)(oe.Fragment,{children:[(0,oe.jsx)("path",{d:"M196 0H282L160 214H74Z"}),(0,oe.jsx)("path",{d:"M306 0H340V92L270 214H184Z"})]})},y0=()=>(0,oe.jsxs)("svg",{className:"ob-cartao__chip",viewBox:"0 0 40 30","aria-hidden":"true",children:[(0,oe.jsx)("rect",{width:"40",height:"30",rx:"6"}),(0,oe.jsx)("path",{d:"M0 10.500h12.500M0 19.500h12.500M27.500 10.500H40M27.500 19.500H40M20 0v7M20 23v7M12.500 7h15v16h-15Z"})]}),_0=()=>(0,oe.jsx)("svg",{className:"ob-cartao__ondas",viewBox:"0 0 20 24","aria-hidden":"true",children:(0,oe.jsx)("path",{d:"M3 8.500a7 7 0 0 1 0 7M8 5.500a13 13 0 0 1 0 13M13 2.500a19 19 0 0 1 0 19"})}),w0=({c:e})=>(0,oe.jsxs)(oe.Fragment,{children:[(0,oe.jsx)("svg",{className:"ob-cartao__arte",viewBox:"0 0 340 214",preserveAspectRatio:"none","aria-hidden":"true",children:Lu[e.color]??Lu.blue}),(0,oe.jsx)("i",{className:"ob-cartao__brilho","aria-hidden":"true"}),(0,oe.jsxs)("span",{className:"ob-cartao__alto",children:[(0,oe.jsx)("b",{children:e.name}),(0,oe.jsxs)("span",{className:"ob-cartao__lado",children:[e.kind&&(0,oe.jsx)("small",{children:e.kind}),(0,oe.jsxs)("small",{className:"ob-num","aria-hidden":"true",children:["\u2022\u2022\u2022\u2022 ",e.last4]})]})]}),(0,oe.jsx)("span",{className:"ob-cartao__meio",children:e.chip!==!1&&(0,oe.jsxs)(oe.Fragment,{children:[(0,oe.jsx)(y0,{}),(0,oe.jsx)(_0,{})]})}),(0,oe.jsxs)("span",{className:"ob-cartao__pe",children:[(0,oe.jsxs)("span",{children:[(0,oe.jsxs)("span",{className:"ob-cartao__numero ob-num",children:[(0,oe.jsx)("i",{"aria-hidden":"true",children:"\u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 "}),(0,oe.jsxs)("span",{className:"ob-sr",children:[x("aui.wallet.ending")," "]}),e.last4]}),(e.holder||e.expires)&&(0,oe.jsxs)("span",{className:"ob-cartao__dono",children:[e.holder&&(0,oe.jsx)("small",{children:e.holder}),e.expires&&(0,oe.jsxs)("small",{className:"ob-num",children:[(0,oe.jsxs)("span",{className:"ob-sr",children:[x("aui.wallet.expires")," "]}),e.expires]})]})]}),e.brand&&(0,oe.jsx)("span",{className:"ob-cartao__marca",children:e.brand})]})]});function Ru({c:e,atual:t,...a}){return(0,oe.jsx)("button",{type:"button",...a,className:"ob-cartao","data-cor":e.color??"blue","aria-pressed":t,children:(0,oe.jsx)(w0,{c:e})})}function k0({c:e,currency:t}){let a=(0,Mt.useRef)(null),{amount:i,limit:o,note:r,label:n}=e.bill,s=it(o)&&o>0,c=s?ut(i/o,0,1):0,l=(d,p)=>ye(d,{style:"currency",currency:t,minimumFractionDigits:p,maximumFractionDigits:p});Za(a,c,d=>({comprimento:d.clientWidth,alto:d.clientHeight,grosso:4,borda:d.clientHeight/2}));let u=ye(s?i/o:0,{style:"percent",maximumFractionDigits:0});return(0,oe.jsxs)("div",{className:"ob-fatura",children:[(0,oe.jsxs)("div",{children:[(0,oe.jsx)("small",{children:n??x("aui.wallet.bill")}),(0,oe.jsx)("strong",{className:"ob-num",children:l(i)}),r&&(0,oe.jsx)("small",{children:r})]}),(0,oe.jsx)("span",{ref:a,className:"ob-fatura__sulco","aria-hidden":"true",hidden:!s}),s&&(0,oe.jsxs)("div",{className:"ob-fatura__pe",children:[(0,oe.jsx)("small",{children:x("aui.wallet.used",{percent:u})}),(0,oe.jsx)("small",{className:"ob-num",children:x("aui.wallet.free",{amount:l(Math.max(0,o-i),0)})})]})]})}function N0(e,t){let a=Math.abs(e),i=e<0?-1:1,o=Math.min(a,1);return{zIndex:100-Math.round(a*10),transform:t?`translateX(${e*104}%)`:`perspective(1000px) translateX(${i*(o*62+Math.max(0,a-1)*17)}%) translateY(${o*6}px) rotateY(${-i*o*50}deg) scale(${1-o*.14})`}}var M0=.48;function zu(e,t,a,i,o,r=1){for(;a>0;a-=.008){let n=Math.min(a,.008);e[1]+=((t-e[0])*i-e[1]*o)/r*n,e[0]+=e[1]*n}}function C0({ativa:e,children:t}){let a=(0,Mt.useRef)(null),i=(0,Mt.useRef)(null),o=(0,Mt.useRef)({quadro:0,v:{x:[0,0],y:[0,0],l:[0,0],gx:[0,0],gy:[0,0]},alvo:{}}),r=s=>{let c=o.current;if(c.alvo=s,c.quadro||!s.l&&!Object.values(c.v).some(([d,p])=>d||p))return;let l=0,u=d=>{let p=Math.min(.05,l?(d-l)/1e3:.016),m=i.current;if(l=d,!m){c.quadro=0;return}let h=!1;for(let w in c.v){let E=c.v[w],L=c.alvo[w]??0;zu(E,L,p,240,22,.8),Math.abs(E[1])>.004||Math.abs(L-E[0])>.002?h=!0:(E[0]=L,E[1]=0)}let{x:v,y:f,l:g,gx:y,gy:T}=c.v;m.style.transform=`perspective(900px) rotateX(${v[0]}deg) rotateY(${f[0]}deg) scale(${1+g[0]*.02})`,m.style.setProperty("--gx",y[0]+"%"),m.style.setProperty("--gy",T[0]+"%"),m.style.setProperty("--gl",ut(g[0],0,1)),c.quadro=h?requestAnimationFrame(u):0};c.quadro=requestAnimationFrame(u)};return(0,Mt.useEffect)(()=>{e||r({})},[e]),(0,Mt.useEffect)(()=>{let s=o.current;return()=>{cancelAnimationFrame(s.quadro),s.quadro=0}},[]),(0,oe.jsx)("span",{ref:a,className:"ob-carteira__inclina",onPointerMove:s=>{if(!e||s.pointerType!=="mouse"||s.buttons||fe())return r({});let c=a.current.getBoundingClientRect(),l=ut((s.clientX-c.left)/c.width*2-1,-1,1),u=ut((s.clientY-c.top)/c.height*2-1,-1,1);r({x:-u*10,y:l*10,l:1,gx:l*35,gy:u*35})},onPointerLeave:()=>r({}),children:(0,oe.jsx)("span",{ref:i,children:t})})}function E0({cards:e,i:t,escolhe:a,label:i,painel:o}){let r=e.length-1,[n,s]=(0,Mt.useState)(t),[c,l]=(0,Mt.useState)(!1),u=(0,Mt.useRef)(null),d=(0,Mt.useRef)({pos:t,m:[t,0],alvo:t,quadro:0,pega:null}).current;(0,Mt.useEffect)(()=>l(fe()),[]);let p=E=>{d.m[0]=E,s(E)},m=()=>u.current.querySelector(".ob-carteira__capa").offsetWidth*M0,h=()=>{cancelAnimationFrame(d.quadro),d.quadro=0},v=E=>{if(d.alvo=E,h(),fe()||document.hidden)return d.m[1]=0,p(E);let L=0,_=N=>{zu(d.m,E,Math.min(.05,L?(N-L)/1e3:.016),180,26),L=N,Math.abs(E-d.m[0])<.001&&Math.abs(d.m[1])<.01?(d.m=[E,0],d.quadro=0):d.quadro=requestAnimationFrame(_),s(d.m[0])};d.quadro=requestAnimationFrame(_)};(0,Mt.useEffect)(()=>{d.alvo!==t&&v(t)},[t]);let f=E=>{let L=ut(E,0,r);v(L),a(L)},g=(0,Mt.useRef)(f);(0,Mt.useEffect)(()=>{g.current=f});let y=qo({anda:(E,L,_)=>{let N=d.pega??(d.pega=(h(),{pos:d.m[0],x:_.clientX,t:_.timeStamp,v:0})),M=_.timeStamp-N.t;M>0&&(N.v=.6*((_.clientX-N.x)/M)+.4*N.v,N.x=_.clientX,N.t=_.timeStamp);let S=N.pos-E/m();p(S<0?S/3:S>r?r+(S-r)/3:S)},fim:(E,L)=>{let _=d.pega;if(d.pega=null,!E||!_)return;let N=L.timeStamp-_.t>80?0:_.v;d.m[1]=-N*1e3/m(),f(N<-.3?Math.ceil(d.m[0]):N>.3?Math.floor(d.m[0]):Math.round(d.m[0]))}});(0,Mt.useEffect)(()=>{let E=u.current,L=0,_=N=>{Math.abs(N.deltaX)<=Math.abs(N.deltaY)||N.ctrlKey||(N.preventDefault(),h(),d.m[1]=0,p(ut(d.m[0]+N.deltaX/m(),0,r)),clearTimeout(L),L=setTimeout(()=>g.current(Math.round(d.m[0])),120))};return E.addEventListener("wheel",_,{passive:!1}),()=>{E.removeEventListener("wheel",_),clearTimeout(L),h()}},[r]);let T=E=>{let L={ArrowLeft:t-1,ArrowRight:t+1,Home:0,End:r}[E.key];if(L===void 0)return;E.preventDefault();let _=ut(L,0,r);f(_),E.currentTarget.querySelectorAll("button")[_]?.focus({preventScroll:!0})},w=ut(n,0,r);return(0,oe.jsxs)(oe.Fragment,{children:[(0,oe.jsx)("div",{className:"ob-carteira__fila",ref:u,role:"group","aria-label":i,...y,onKeyDown:T,children:e.map((E,L)=>(0,oe.jsx)("div",{className:"ob-carteira__capa",style:N0(L-n,c),children:(0,oe.jsx)(C0,{ativa:L===t,children:(0,oe.jsx)(Ru,{c:E,atual:L===t,tabIndex:L===t?0:-1,onClick:()=>f(L)})})},E.id))}),r>0&&(0,oe.jsx)("div",{className:"ob-carteira__pontos","aria-hidden":"true",children:e.map((E,L)=>{let _=Math.max(0,1-Math.abs(L-w));return(0,oe.jsx)("button",{type:"button",tabIndex:-1,onClick:()=>f(L),children:(0,oe.jsx)("i",{style:{width:6+12*_,opacity:.35+.65*_}})},E.id)})}),(0,oe.jsx)("div",{className:"ob-carteira__folhas",children:e.map((E,L)=>{let _=Math.abs(L-w)<1;return(0,oe.jsx)("div",{style:c?{visibility:L===t?"visible":"hidden"}:{transform:`translateX(${(L-w)*100}%)`,visibility:_?"visible":"hidden"},children:o(E)},E.id)})})]})}function T0({cards:e,i:t,escolhe:a,label:i,painel:o}){let[r,n]=(0,Mt.useState)(()=>e.map(u=>u.id)),s=e[t].id,c=e.map(u=>u.id),l=[...r.filter(u=>u!==s&&c.includes(u)),...c.filter(u=>u!==s&&!r.includes(u)),s];return l.join()!==r.join()&&n(l),(0,oe.jsxs)(oe.Fragment,{children:[(0,oe.jsx)("div",{className:"ob-carteira__pilha",role:"group","aria-label":i,style:{"--quantos":e.length-1},children:e.map((u,d)=>{let p=l.indexOf(u.id);return(0,oe.jsx)(Ru,{c:u,atual:d===t,style:{"--l":p,zIndex:p},onClick:()=>a(d)},u.id)})}),(0,oe.jsx)("div",{className:"ob-carteira__folha",children:o(e[t])},s)]})}function Pu({cards:e,value:t,defaultValue:a,onChange:i,variant:o="queue",currency:r,label:n,detail:s,className:c,...l}){re();let[u,d]=jt(t,a??e[0]?.id,i),p=Math.max(0,e.findIndex(v=>v.id===u)),m=o==="stack"?T0:E0;if(!e.length)return null;let h=v=>s?s(v):v.bill&&(0,oe.jsx)(k0,{c:v,currency:r});return(0,oe.jsx)("div",{...l,className:qe("ob-carteira",c),children:(0,oe.jsx)(m,{cards:e,i:p,escolhe:v=>d(e[v].id),label:n??x("aui.wallet.cards"),painel:h})})}var Iu=F(ue(),1);var we=F(U(),1),Du=["purple","amber","teal","red"],dr=Du.length;function S0(e,t){let a=e.map(r=>({...r,value:it(r.value)&&r.value>0?r.value:0})),i=(r,n)=>({...r,cor:`var(--color-${r.color??Du[n]})`});if(a.length<=dr)return a.map(i);let o=a.slice(dr);return[...a.slice(0,dr).map(i),{id:"outros",label:t,icon:"more",value:o.reduce((r,n)=>r+n.value,0),cor:"var(--color-muted)"}]}function A0(e){let t=u=>u.reduce((d,p)=>d+p,0),a=t(e),i=[];if(!a)return e.map(()=>[0,0,0,0]);let o=e[0]/a,r=a-e[0],n=r?e[1]/r:0,s=e.slice(2),c=t(s);i.push([0,0,o,1]),e.length>1&&i.push([o,0,1-o,c?n:1]);let l=o;for(let u of s){let d=c?(1-o)*u/c:0;i.push([l,n,d,1-n]),l+=d}return i}function L0(e){let t=e.reduce((l,u)=>l+u,0)||1,a=e.map((l,u)=>({r:104*Math.sqrt(l/t),x:[112,226,196,84,150][u],y:[112,92,196,212,40][u]}));for(let l=0;l<260;l++){for(let u of a)u.x+=(150-u.x)*.02,u.y+=(128-u.y)*.02;for(let u=0;u<a.length;u++)for(let d=u+1;d<a.length;d++){let p=a[u],m=a[d],h=m.x-p.x,v=m.y-p.y,f=Math.hypot(h,v)||1,g=(p.r+m.r+9-f)/2;g>0&&(p.x-=h/f*g,p.y-=v/f*g,m.x+=h/f*g,m.y+=v/f*g)}}let i=l=>[Math.min(...a.map(u=>u[l]-u.r)),Math.max(...a.map(u=>u[l]+u.r))],[o,r]=i("x"),[n,s]=i("y"),c=Math.min(1,300/(r-o),256/(s-n));return a.map(l=>({r:l.r*c,x:150+(l.x-(o+r)/2)*c,y:128+(l.y-(n+s)/2)*c}))}var R0=e=>Math.round(e*100)/100,gi=e=>R0(e*100)+"%";function z0({l:e,i:t,escolhe:a,parte:i,format:o}){let r=e.filter(c=>c.value>0).length,n=e[t],s=0;return(0,we.jsxs)(we.Fragment,{children:[(0,we.jsxs)("div",{className:"ob-rosca",children:[(0,we.jsx)("svg",{viewBox:"0 0 200 200","aria-hidden":"true",children:e.map((c,l)=>{let u=i(c),d=s,p=l===t,m=r>1?p?.062:.046:0;return s+=u,u>0&&(0,we.jsx)("circle",{cx:"100",cy:"100",r:"78",pathLength:"1","data-uso":p||void 0,style:{stroke:c.cor},strokeDasharray:`${Math.max(.004,u-m).toFixed(4)} 2`,strokeDashoffset:(-d-m/2).toFixed(4),onClick:()=>a(l)},c.id)})}),(0,we.jsxs)("span",{className:"ob-rosca__meio","aria-hidden":"true",style:{"--c":n.cor},children:[(0,we.jsx)(de,{nome:n.icon,size:22}),(0,we.jsx)("b",{children:n.label},n.id),(0,we.jsx)("strong",{className:"ob-num",children:ye(i(n),{style:"percent",maximumFractionDigits:0})}),(0,we.jsx)("small",{className:"ob-num",children:o(n.value)})]})]}),(0,we.jsxs)("ul",{className:"ob-parte__lista",role:"list",children:[(0,we.jsx)(Di,{como:"li"}),e.map((c,l)=>(0,we.jsx)("li",{children:(0,we.jsxs)("button",{type:"button","data-uso":l===t||void 0,"aria-pressed":l===t,onClick:()=>a(l),children:[(0,we.jsx)("i",{style:{background:c.cor},"aria-hidden":"true"}),(0,we.jsx)("span",{children:c.label}),(0,we.jsx)("span",{className:"ob-sr",children:ye(i(c),{style:"percent",maximumFractionDigits:0})}),(0,we.jsx)("b",{className:"ob-num",children:o(c.value)})]})},c.id))]})]})}function P0({l:e,i:t,escolhe:a,parte:i,format:o,total:r,tipo:n}){let s=e.map(p=>p.value),c=s.join(),l=(0,Iu.useMemo)(()=>n==="blocks"?A0(s):L0(s),[c,n]),u=p=>ye(i(p),{style:"percent",maximumFractionDigits:0}),d=e[t];return(0,we.jsxs)(we.Fragment,{children:[(0,we.jsx)("div",{className:n==="blocks"?"ob-blocos":"ob-bolhas",children:e.map((p,m)=>{if(!p.value)return null;let h=l[m],v=n==="blocks"?{left:gi(h[0]),top:gi(h[1]),width:gi(h[2]),height:gi(h[3])}:{left:gi(h.x/300),top:gi(h.y/256),width:gi(h.r*2/300)};return(0,we.jsx)("button",{type:"button","aria-pressed":m===t,"aria-label":`${p.label}, ${o(p.value)}, ${u(p)}`,title:p.label,onClick:()=>a(m),style:{...v,"--c":p.cor},"data-miuda":(n==="blocks"?h[2]<.2||h[3]<.3:h.r<34)||void 0,children:n==="blocks"?(0,we.jsxs)("span",{children:[(0,we.jsxs)("span",{className:"ob-blocos__alto",children:[(0,we.jsx)(de,{nome:p.icon,size:20}),m===t&&(0,we.jsx)(de,{nome:"check"})]}),(0,we.jsxs)("span",{children:[(0,we.jsx)("b",{className:"ob-num",children:u(p)}),(0,we.jsx)("small",{children:p.label})]})]}):(0,we.jsxs)(we.Fragment,{children:[(0,we.jsx)(de,{nome:p.icon,size:h.r>44?22:18}),(0,we.jsx)("b",{className:"ob-num",children:u(p)})]})},p.id)})}),(0,we.jsxs)("p",{className:"ob-parte__diz",role:"status",children:[(0,we.jsx)("i",{style:{background:d.cor},"aria-hidden":"true"}),(0,we.jsx)("b",{children:d.label}),": ",x("aui.share.of",{amount:o(d.value),total:o(r)})]})]})}function Bu({parts:e,variant:t="ring",value:a,defaultValue:i,onChange:o,label:r,format:n=ia,className:s,...c}){re();let l=S0(e,x("aui.share.others")),u=l.reduce((f,g)=>f+g.value,0),[d,p]=jt(a,i,o),m=l.findIndex(f=>f.id===d),h=Math.max(0,m),v={l,i:h,format:n,parte:f=>u?f.value/u:0,escolhe:f=>p(l[f].id)};return(0,we.jsx)("div",{...c,role:"group","aria-label":r,className:qe("ob-parte",s),children:u?t==="ring"?(0,we.jsx)(z0,{...v}):(0,we.jsx)(P0,{...v,total:u,tipo:t}):(0,we.jsx)("p",{className:"ob-parte__diz",children:x("aui.trend.empty")})})}var Fu=F(ue(),1);var ge=F(U(),1),I0=(e,t)=>{let a=t;return e.map(i=>{let o=i.opening??a;return a=o+i.in-i.out,o})};function D0({x:e,format:t}){let a=e.in-e.out,i=e.name??e.label,o=e.in>0&&ye(Math.abs(a)/e.in,{style:"percent",maximumFractionDigits:0});return(0,ge.jsxs)("div",{className:"ob-saldo",children:[(0,ge.jsxs)("div",{className:"ob-saldo__alto","data-falta":a<0||void 0,children:[(0,ge.jsx)("small",{children:x(a<0?"aui.flow.short":a>0?"aui.flow.left":"aui.flow.even",{name:i})}),(0,ge.jsx)("strong",{children:(0,ge.jsx)(Ka,{v:a,chave:t(Math.abs(a))})}),(0,ge.jsx)("small",{className:"ob-num",children:o&&a!==0?x(a<0?"aui.flow.shortPart":"aui.flow.leftPart",{percent:o}):"\xA0"})]}),(0,ge.jsx)("dl",{children:[["in",e.in],["out",e.out]].map(([r,n])=>(0,ge.jsxs)("div",{"data-lado":r,children:[(0,ge.jsxs)("dt",{children:[(0,ge.jsx)("i",{"aria-hidden":"true"}),x("aui.flow."+r)]}),(0,ge.jsx)("dd",{children:(0,ge.jsx)(Ka,{v:n,chave:t(n)})})]},r))})]})}function B0({periods:e,i:t,escolhe:a,format:i,espelho:o}){let r=(0,Fu.useRef)(null),n=e.length-1,s=Math.max(1e-9,...e.flatMap(u=>[u.in,u.out])),c=u=>{if(!u.buttons)return;let d=r.current.getBoundingClientRect();a(ut(Math.floor((u.clientX-d.left)/d.width*e.length),0,n))},l=u=>{let d={ArrowLeft:t-1,ArrowRight:t+1,Home:0,End:n}[u.key];if(d===void 0)return;u.preventDefault();let p=ut(d,0,n);a(p),r.current.querySelectorAll("button")[p].focus({preventScroll:!0})};return(0,ge.jsxs)(ge.Fragment,{children:[(0,ge.jsx)(D0,{x:e[t],format:i}),(0,ge.jsxs)("div",{className:"ob-balanco__colunas","data-espelho":o||void 0,ref:r,role:"group","aria-label":x("aui.flow.periods"),style:{"--quantos":e.length},onPointerMove:c,onKeyDown:l,children:[(0,ge.jsx)(Di,{}),e.map((u,d)=>{let p=u.in-u.out,m=u.name??u.label;return(0,ge.jsxs)("button",{type:"button","data-uso":d===t||void 0,"aria-pressed":d===t,tabIndex:d===t?0:-1,"aria-label":`${m}: ${x("aui.flow.in")} ${i(u.in)}, ${x("aui.flow.out")} ${i(u.out)}. ${x(p<0?"aui.flow.short":p>0?"aui.flow.left":"aui.flow.even",{name:m})}${p?": "+i(Math.abs(p)):""}`,onClick:()=>a(d),children:[(0,ge.jsxs)("span",{className:"ob-balanco__par",children:[(0,ge.jsx)("i",{"data-lado":"in",style:{"--v":u.in/s}}),(0,ge.jsx)("i",{"data-lado":"out",style:{"--v":u.out/s}}),o&&(0,ge.jsx)("em",{style:{"--s":p/s}})]}),(0,ge.jsx)("small",{children:u.label})]},u.id??u.label)})]}),o&&(0,ge.jsxs)("p",{className:"ob-balanco__chave",children:[(0,ge.jsx)("em",{"aria-hidden":"true"}),x("aui.flow.balance")]})]})}function F0({periods:e,i:t,escolhe:a,format:i,curto:o,opening:r}){let n=e[t],s=e.length-1,c=I0(e,r)[t],l=c+n.in,u=l-n.out,d=n.name??n.label,p=Math.min(0,c,u),m=Math.max(l,c,0),h=y=>(y-p)/(m-p||1)*100,v=[["had",0,c,c],["in",c,l,l],["out",l,u,u],["has",0,u,null]],f={had:c,in:n.in,out:n.out,has:u},g={in:"+",out:"\u2212"};return(0,ge.jsxs)(ge.Fragment,{children:[(0,ge.jsxs)("div",{className:"ob-balanco__mes",children:[(0,ge.jsx)(ht,{icon:(0,ge.jsx)(de,{nome:"back"}),label:x("aui.flow.prev"),disabled:!t,onClick:()=>a(t-1)}),(0,ge.jsx)("b",{"aria-live":"polite",children:d}),(0,ge.jsx)(ht,{className:"ob-fotos__adiante",icon:(0,ge.jsx)(de,{nome:"back"}),label:x("aui.flow.next"),disabled:t===s,onClick:()=>a(t+1)})]}),(0,ge.jsx)("div",{className:"ob-ponte",role:"img","aria-label":`${d}: ${v.map(([y])=>`${x("aui.flow."+y)} ${i(f[y])}`).join(", ")}`,children:v.map(([y,T,w,E])=>{let L=h(Math.min(T,w)),_=h(Math.max(T,w))-L;return(0,ge.jsxs)("div",{"data-lado":y,children:[(0,ge.jsxs)("span",{className:"ob-ponte__area",children:[(0,ge.jsxs)("b",{className:"ob-num",style:{bottom:`calc(${L+_}% + 7px)`},children:[g[y],o(f[y])]}),(0,ge.jsx)("i",{style:{bottom:L+"%",height:_+"%"}}),E!==null&&(0,ge.jsx)("u",{style:{bottom:h(E)+"%"}})]}),(0,ge.jsx)("small",{children:x("aui.flow."+y)})]},y)})}),(0,ge.jsx)("p",{className:"ob-parte__diz",role:"status",children:u===c?x("aui.flow.same"):Qa(u>c?"aui.flow.more":"aui.flow.less",{amount:(0,ge.jsx)("b",{children:i(Math.abs(u-c))})})})]})}function Hu({periods:e,variant:t="pairs",value:a,defaultValue:i,onChange:o,opening:r=0,label:n,format:s=ia,formatShort:c,className:l,...u}){re();let d=g=>g.id??g.label,[p,m]=jt(a,i,o),h=e.findIndex(g=>d(g)===p),v=h<0?e.length-1:h,f={periods:e,i:v,format:s,escolhe:g=>m(d(e[g]))};return(0,ge.jsx)("div",{...u,role:"group","aria-label":n,className:qe("ob-balanco",l),children:e.length?t==="bridge"?(0,ge.jsx)(F0,{...f,curto:c??s,opening:r}):(0,ge.jsx)(B0,{...f,espelho:t==="mirror"}):(0,ge.jsx)("p",{className:"ob-parte__diz",children:x("aui.trend.empty")})})}var Oi=F(ue(),1);var ka=F(U(),1),$u=72,ii=35,Hi=80,uo=(e,t)=>`hsl(${e} ${$u}% ${t}%)`;function Zo(e,t){let a=$u/100*Math.min(t/100,1-t/100),i=o=>{let r=(o+e/30)%12;return Math.round(255*(t/100-a*Math.max(-1,Math.min(r-3,9-r,1)))).toString(16).padStart(2,"0")};return("#"+i(0)+i(8)+i(4)).toUpperCase()}function lo(e){let t=/^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(e??"");if(!t)return null;let[a,i,o]=t.slice(1).map(l=>parseInt(l,16)/255),r=Math.max(a,i,o),n=Math.min(a,i,o),s=r-n,c=s?r===a?(i-o)/s%6:r===i?(o-a)/s+2:(a-i)/s+4:0;return{h:mi(Math.round(c*60),360),l:ut(Math.round((r+n)/2*100),ii,Hi)}}function H0(e){let t=/^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(e??"");if(!t)return!1;let[a,i,o]=t.slice(1).map(n=>parseInt(n,16)/255).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4),r=.2126*a+.7152*i+.0722*o;return 1.05/(r+.05)>(r+.05)/.0617}var Ou=(e,t)=>({onPointerDown:a=>{a.button||(a.preventDefault(),e.current=!0,a.currentTarget.setPointerCapture(a.pointerId),a.currentTarget.querySelector('[role="slider"]').focus({preventScroll:!0}),t(a))},onPointerMove:a=>{e.current&&t(a)},onPointerUp:()=>{e.current=!1},onPointerCancel:()=>{e.current=!1}}),qu=(e,t)=>{let a={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,PageUp:6,PageDown:-6}[e.key];a&&(e.preventDefault(),t(a))};function Wu({value:e,defaultValue:t="#4BC87A",onChange:a,label:i,icon:o,disabled:r=!1,className:n,...s}){re();let[c,l]=jt(e,t,a),[u,d]=(0,Oi.useState)(()=>lo(c)??lo("#4BC87A")),p=(c??"").toUpperCase(),m=(0,Oi.useRef)(!1),h=(0,Oi.useRef)(!1),[v,f]=(0,Oi.useState)(p);v!==p&&(f(p),Zo(u.h,u.l)!==p&&d(lo(c)??u));let{h:g,l:y}=u,T=g*Math.PI/180,w=x("aui.color.names").split(",")[Math.round(g/30)%12],E=k=>{let b={...u,...k};b.h===g&&b.l===y||(d(b),l(Zo(b.h,b.l)))},L=k=>{let b=k.currentTarget.getBoundingClientRect();E({h:mi(Math.round(Math.atan2(k.clientX-b.left-b.width/2,-(k.clientY-b.top-b.height/2))*180/Math.PI),360)})},_=k=>{let b=k.currentTarget.getBoundingClientRect();E({l:Math.round(ii+ut((k.clientX-b.left-16)/(b.width-32),0,1)*(Hi-ii))})},N={role:"slider",tabIndex:r?-1:0,"aria-disabled":r||void 0},M=k=>Math.round(k*100)/100,S=(y-ii)/(Hi-ii),I=Zo(g,y)===p||!lo(c)?uo(g,y):c;return(0,ka.jsxs)("div",{...s,role:"group","aria-label":i??x("aui.color.label"),"aria-disabled":r||void 0,className:qe("ob-cor",n),children:[(0,ka.jsxs)("div",{className:"ob-cor__roda",...r?{}:Ou(m,L),children:[(0,ka.jsx)("span",{className:"ob-cor__anel","aria-hidden":"true"}),(0,ka.jsx)("span",{className:"ob-cor__meio","data-branco":H0(lo(c)?c:Zo(g,y))||void 0,style:{background:I},children:(0,ka.jsx)(de,{nome:o,size:34})}),(0,ka.jsx)("span",{...N,className:"ob-cor__bola","aria-label":x("aui.color.hue"),"aria-valuemin":0,"aria-valuemax":359,"aria-valuenow":g,"aria-valuetext":`${w}, ${p}`,style:{left:M(50+42*Math.sin(T))+"%",top:M(50-42*Math.cos(T))+"%","--c":uo(g,y)},onKeyDown:k=>{r||qu(k,b=>E({h:mi(g+b*5,360)}))}})]}),(0,ka.jsxs)("div",{className:"ob-cor__faixa",...r?{}:Ou(h,_),children:[(0,ka.jsx)("i",{style:{background:`linear-gradient(90deg, ${uo(g,ii)}, ${uo(g,Hi)})`},"aria-hidden":"true"}),(0,ka.jsx)("span",{...N,className:"ob-cor__bola","aria-label":x("aui.color.light"),"aria-valuemin":ii,"aria-valuemax":Hi,"aria-valuenow":y,"aria-valuetext":ye(y/100,{style:"percent"}),style:{left:`calc(16px + (100% - 32px) * ${M(S)})`,"--c":uo(g,y)},onKeyDown:k=>{r||qu(k,b=>E({l:ut(y+b*2,ii,Hi)}))}})]}),(0,ka.jsx)("b",{className:"ob-num","aria-hidden":"true",children:p})]})}var en=F(ue(),1);var Na=F(ue(),1);var Ma=270,Oa=-135,pr=45,mr=120,O0=200,qi=(e,t,a)=>Math.min(a,Math.max(t,e)),fr=e=>{let[t,a=0]=String(e).split("e");return qi((t.split(".")[1]??"").length-a,0,12)};function Qo({value:e,defaultValue:t,onChange:a,min:i,max:o,step:r,format:n,salta:s,folga:c=0,recolhido:l=!1}){let u=o-i>0?o-i:0,d=r>0?r:1,p=Math.max(fr(d),fr(i)),m=Math.floor(u/d+1e-9),h=C=>+(i+qi(Math.round((C-i)/d)||0,0,m)*d).toFixed(p),v=n??(C=>ye(C,{minimumFractionDigits:fr(d),maximumFractionDigits:p})),f=C=>u?(C-i)/u:0,[g,y]=(0,Na.useState)(t??i),T=h(e!==void 0?e:g),w=l?0:f(T),E=(0,Na.useRef)(null),L=(0,Na.useRef)(null),_=(0,Na.useRef)(null),N=v(T),[M]=(0,Na.useState)(()=>({pos:w,alvo:w,quadro:0,ritmo:mr,dito:T,recolhido:l,inicio:{pos:w,texto:N}}));Object.assign(M,{campo:E,disco:L,atual:T,passo:d,escreve:v,passos:m,pontas:[v(i),v(h(o))],textoEm:C=>v(h(i+C*u))});let S=()=>{if(fe())return M.pos=M.alvo,M.desenha(1/0);if(M.quadro)return;let C,P=D=>{let B=C===void 0?16:Math.min(50,D-C),q=M.alvo-M.pos;C=D,M.pos=Math.abs(q)<8e-4?M.alvo:M.pos+q*(1-Math.exp(-B/M.ritmo));let V=M.desenha(B);M.quadro=M.pos===M.alvo&&!V?0:requestAnimationFrame(P)};M.quadro=requestAnimationFrame(P)};(0,Na.useLayoutEffect)(()=>{(T!==M.dito||l!==M.recolhido)&&(M.ritmo=mr,M.dito=T,M.recolhido=l),M.alvo=w,M.pos!==M.alvo?S():M.quadro||M.desenha(1/0)}),(0,Na.useEffect)(()=>()=>{cancelAnimationFrame(M.quadro),M.quadro=0},[M]);let I=(C,P)=>{let D=h(C);M.ritmo=P,D!==M.dito&&(M.dito=D,e===void 0&&y(D),a?.(D))};M.gira=(C,P)=>I(i+qi(C,0,1)*u,P);let k=C=>{let P=L.current.getBoundingClientRect(),D=C.clientX-P.left-P.width/2,B=C.clientY-P.top-P.height/2;return{a:Math.atan2(D,-B)*180/Math.PI,d:Math.hypot(D,B)*2/P.width}},b=C=>{if(C.button!==0||_.current||E.current.matches(":disabled"))return;let P=k(C);E.current.focus({preventScroll:!0});try{L.current.setPointerCapture(C.pointerId)}catch{}_.current={id:C.pointerId,a:P.a,bruto:f(T)},L.current.dataset.pega="",P.d>s&&Math.abs(P.a-Oa-f(T)*Ma)>=c&&M.gira(_.current.bruto=qi((P.a-Oa)/Ma,0,1),mr)},A=C=>{let P=_.current;if(!P||P.id!==C.pointerId)return;let D=k(C);if(D.d<.12){P.a=null;return}if(P.a!==null){let B=(D.a-P.a+540)%360-180;B&&M.gira(P.bruto=qi(P.bruto+B/Ma,-1/3,4/3),pr)}P.a=D.a},O=C=>{_.current?.id===C.pointerId&&(_.current=null,delete L.current.dataset.pega)};return(0,Na.useEffect)(()=>{let C=L.current,P={t:-1/0,meu:!1,bruto:0},D=q=>{q.timeStamp-P.t>O0&&(P.meu=C.contains(q.target)?null:!1),P.t=q.timeStamp},B=q=>{if(P.meu===!1||q.ctrlKey||E.current.matches(":disabled"))return;let V=q.deltaMode===1?16:q.deltaMode===2?400:1,j=(Math.abs(q.deltaY)>=Math.abs(q.deltaX)?-q.deltaY:q.deltaX)*V;j&&(P.meu===null&&(P.bruto=M.alvo,P.meu=j>0?M.alvo<1:M.alvo>0,!P.meu)||(q.preventDefault(),P.bruto=qi(P.bruto+j/Math.min(2e3,Math.max(1,M.passos)*100),0,1),M.gira(P.bruto,pr)))};return window.addEventListener("wheel",D,{capture:!0,passive:!0}),C.addEventListener("wheel",B,{passive:!1}),()=>{window.removeEventListener("wheel",D,{capture:!0}),C.removeEventListener("wheel",B)}},[M]),M.noCampo={type:"range",dir:"ltr",min:i,max:o,step:d,value:T,onChange:C=>I(C.target.valueAsNumber,pr)},M.noDisco={ref:L,"aria-hidden":"true",onMouseDown:C=>C.preventDefault(),onPointerDown:b,onPointerMove:A,onPointerUp:O,onPointerCancel:O,onLostPointerCapture:O},M}var Jo=(e,t)=>a=>{if(e.current=a,typeof t=="function")return t(a);t&&(t.current=a)};var At=F(U(),1),$i=51,q0=75,$0=Array.from({length:$i},(e,t)=>{let a=Oa+t*Ma/($i-1),i=a*Math.PI/180;return{"--a":+a.toFixed(2)+"deg","--lx":+(Math.cos(i)+Math.sin(i)).toFixed(3),"--ly":+(Math.cos(i)-Math.sin(i)).toFixed(3)}}),W0=(()=>{let t=(a,i)=>{let o=i*2*Math.PI/48;return(100+a*Math.sin(o)).toFixed(2)+" "+(100-a*Math.cos(o)).toFixed(2)};return"M"+t(91,0)+Array.from({length:48},(a,i)=>"Q"+t(107,i+.5)+" "+t(91,i+1)).join("")+"Z"})();function Vu({value:e,defaultValue:t,onChange:a,min:i=0,max:o=100,step:r=1,label:n,format:s,size:c="md",disabled:l=!1,name:u,id:d,className:p,style:m,ref:h,...v}){re();let f=Qo({value:e,defaultValue:t,onChange:a,min:i,max:o,step:r,format:s,salta:.78}),{inicio:g,disco:y,pontas:T,atual:w}=f,E=Math.round(g.pos*($i-1)),L=(0,en.useRef)(null),[_]=(0,en.useState)(()=>({indice:E,calor:Array.from({length:$i},(M,S)=>+(S===E))}));f.desenha=M=>{let S=y.current?.querySelectorAll(".ob-roda__risco");if(!S)return!1;let I=_.indice,k=_.indice=Math.round(f.pos*($i-1));for(let A=0;A<$i;A++){let O=A>=Math.min(I,k)&&A<=Math.max(I,k)&&I!==k,C=A===k||O&&M!==1/0?1:_.calor[A]*Math.exp(-M/q0);C<.02&&(C=0),C!==_.calor[A]&&(S[A].lastChild.style.opacity=+(_.calor[A]=C).toFixed(3)),O&&S[A].toggleAttribute("data-cheio",A<k)}y.current.style.setProperty("--giro",(Oa+f.pos*Ma).toFixed(2)+"deg");let b=f.textoEm(f.pos);return L.current.textContent!==b&&(L.current.textContent=b),_.calor.some((A,O)=>A!==+(O===k))};let N=Math.max(...T.map(M=>M.length));return(0,At.jsxs)("div",{className:["ob-roda",p].filter(Boolean).join(" "),"data-size":c,style:m,children:[(0,At.jsx)("input",{...v,...f.noCampo,ref:Jo(f.campo,h),className:"ob-roda__campo",id:d,name:u,disabled:l,"aria-label":v["aria-label"]??(v["aria-labelledby"]?void 0:n),"aria-valuetext":f.escreve(w)}),(0,At.jsxs)("div",{...f.noDisco,className:"ob-roda__disco",children:[$0.map((M,S)=>(0,At.jsx)("i",{className:"ob-roda__risco",style:M,"data-cheio":S<E?"":void 0,children:(0,At.jsx)("b",{style:{opacity:S===E?1:0}})},S)),(0,At.jsx)("span",{className:"ob-roda__sulco"}),(0,At.jsx)("span",{className:"ob-roda__borda",children:(0,At.jsx)("svg",{viewBox:"0 0 200 200",focusable:"false",children:(0,At.jsx)("path",{d:W0})})}),(0,At.jsx)("span",{className:"ob-roda__aro"}),(0,At.jsx)("i",{className:"ob-roda__marca"}),(0,At.jsxs)("span",{className:"ob-roda__poco",children:[(0,At.jsx)("strong",{ref:L,"data-letras":N>7?"muitas":N>5?"seis":N>3?"quatro":void 0,children:g.texto}),n!=null&&(0,At.jsx)("small",{children:n})]}),(0,At.jsx)("span",{className:"ob-roda__ponta",children:T[0]}),(0,At.jsx)("span",{className:"ob-roda__ponta",children:T[1]})]})]})}var qa=F(ue(),1);var Je=F(U(),1),tn=61,hr=Ma/(tn-1),ju={md:280,sm:208},V0=90,j0=Array.from({length:tn},(e,t)=>{let a=(Oa+t*hr)*Math.PI/180,i=o=>(100+o*Math.sin(a)).toFixed(2)+" "+(100-o*Math.cos(a)).toFixed(2);return"M"+i(92)+"L"+i(98)}).join(""),Uu=e=>(0,Je.jsx)("svg",{...e,viewBox:"0 0 200 200",focusable:"false",children:(0,Je.jsx)("path",{d:j0})}),U0=({nome:e,size:t=14})=>(0,Je.jsx)("svg",{width:t,height:t,viewBox:(So[e]??[0,0]).join(" ")+" 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:ct[e]?.()}),Ku=e=>e>7?"muitas":e>5?"seis":e>3?"quatro":void 0;function Yu({value:e,defaultValue:t,onChange:a,min:i=0,max:o=100,step:r=1,label:n,icon:s,detail:c,unit:l,format:u,off:d=!1,offText:p,size:m="md",disabled:h=!1,id:v,name:f,className:g,style:y,ref:T,...w}){re();let E=Qo({value:e,defaultValue:t,onChange:a,min:i,max:o,step:r,format:u,salta:.6,folga:8,recolhido:d}),{inicio:L,disco:_,pontas:N,atual:M}=E,S=(0,qa.useRef)(null),I=(0,qa.useRef)(null),k=(0,qa.useRef)(null),b=(0,qa.useRef)(-1/0),A=(0,qa.useRef)(L.pos),O=(0,qa.useId)(),C=Qi(n,s),P=Qi(c),D=p??x("aui.arc.off"),B=Math.max(...N.map(V=>V.length)),q=(V,j,H)=>{let $=k.current,G=$.textContent,R=performance.now();if(G===V||($.textContent=V,H===1/0||R-b.current<V0||typeof $.animate!="function"))return;b.current=R;for(let Y of $.parentNode.querySelectorAll("[data-copia]"))Y.remove();let W=$.cloneNode(!1),ee=j?1:-1,Q={duration:260,easing:"cubic-bezier(0.22, 1, 0.36, 1)"};W.textContent=G,W.setAttribute("data-copia",""),$.parentNode.append(W);let te=W.animate([{opacity:1,translate:"0 0",filter:"blur(0)"},{opacity:0,translate:`0 ${-55*ee}%`,filter:"blur(4px)"}],{...Q,fill:"forwards"});te.onfinish=te.oncancel=()=>W.remove(),$.getAnimations().forEach(Y=>Y.cancel()),$.animate([{opacity:0,translate:`0 ${55*ee}%`,filter:"blur(4px)"},{opacity:1,translate:"0 0",filter:"blur(0)"}],Q)};return E.desenha=V=>{if(!_.current)return!1;let j=Math.round(E.pos*(tn-1)),H=_.current.style;return H.setProperty("--giro",(Oa+E.pos*Ma).toFixed(2)+"deg"),H.setProperty("--risco",(j*hr).toFixed(2)+"deg"),I.current?.vai(E.pos*Ma/360),d||q(E.textoEm(E.pos),E.pos>A.current,V),A.current=E.pos,!1},(0,qa.useLayoutEffect)(()=>{let V=ju[m]??ju.md,j=aa([S.current],()=>({raio:V*.335,grosso:V*.025,centro:V/2}),{direto:!0,prende:!0,comeco:Oa});return I.current=j,j.vai(E.pos*Ma/360),()=>{j.fim(),I.current=null}},[m,E]),(0,Je.jsxs)("div",{className:["ob-arco",g].filter(Boolean).join(" "),"data-size":m,"data-off":d||void 0,style:y,children:[(0,Je.jsx)("input",{...w,...E.noCampo,ref:Jo(E.campo,T),className:"ob-arco__campo",id:v,name:f,disabled:h||d,"aria-label":w["aria-label"]??(w["aria-labelledby"]?void 0:n),"aria-valuetext":d?D:E.escreve(M)+(l??""),"aria-describedby":[w["aria-describedby"],c!=null&&O].filter(Boolean).join(" ")||void 0}),(0,Je.jsxs)("div",{...E.noDisco,className:"ob-arco__disco","data-parado":h&&!d||void 0,style:{"--giro":(Oa+L.pos*Ma).toFixed(2)+"deg","--risco":(Math.round(L.pos*(tn-1))*hr).toFixed(2)+"deg"},children:[(0,Je.jsx)("span",{className:"ob-arco__prato"}),(0,Je.jsx)(Uu,{className:"ob-arco__riscos"}),(0,Je.jsx)(Uu,{className:"ob-arco__riscos ob-arco__riscos--cheios"}),(0,Je.jsx)("i",{className:"ob-arco__ponta"}),(0,Je.jsx)("span",{className:"ob-arco__sulco"}),(0,Je.jsx)("span",{ref:S,className:"ob-arco__traco"}),(0,Je.jsxs)("span",{className:"ob-arco__meio",children:[(n!=null||s)&&(0,Je.jsxs)("span",{ref:C,className:"ob-arco__nome",children:[s&&(0,Je.jsx)(U0,{nome:s}),n]}),(0,Je.jsxs)("span",{className:"ob-arco__valor",children:[(0,Je.jsxs)("span",{className:"ob-arco__ligado","data-letras":Ku(B),children:[(0,Je.jsx)("span",{className:"ob-arco__numero",children:(0,Je.jsx)("strong",{ref:k,children:L.texto})}),l&&(0,Je.jsx)("small",{children:l})]}),(0,Je.jsx)("span",{className:"ob-arco__desligado","data-letras":Ku(D.length),children:D})]}),c!=null&&(0,Je.jsx)("span",{ref:P,id:O,className:"ob-arco__nota",children:c})]}),(0,Je.jsx)("i",{className:"ob-arco__bola",children:(0,Je.jsx)("b",{})})]})]})}var Wi=F(ue(),1);var La=F(U(),1),K0={2:"ABC",3:"DEF",4:"GHI",5:"JKL",6:"MNO",7:"PQRS",8:"TUV",9:"WXYZ"},Y0=140,G0=450,X0=80,gr={ArrowLeft:-1,ArrowRight:1,ArrowUp:-3,ArrowDown:3},Gu=({nome:e})=>(0,La.jsx)("svg",{className:"ob-icon",viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false",children:ct[e]()}),br=new WeakMap;function Xu(e){clearTimeout(br.get(e)?.relogio),br.set(e,{desde:performance.now()}),e.dataset.funda=""}function Zu(e){let t=br.get(e);t&&(t.relogio=setTimeout(()=>{delete e.dataset.funda},Math.max(0,Y0-(performance.now()-t.desde))))}function Qu({value:e,defaultValue:t="",onChange:a,length:i,onComplete:o,letters:r=!0,action:n,disabled:s=!1,className:c,...l}){re();let[u,d]=(0,Wi.useState)(t),p=String((e!==void 0?e:u)??""),[m,h]=(0,Wi.useState)(!1),[v]=(0,Wi.useState)(()=>({dedos:new Map,feitas:new Set,repete:0})),f=i>=1?Math.floor(i):1/0,g=b=>{e===void 0&&d(b),h(!0),a?.(b),b.length===f&&b.length>p.length&&o?.(b)},y=b=>{s||(b==="acao"?n?.onClick?.():b==="apaga"?p&&g(p.slice(0,-1)):p.length<f&&g(p+b))};v.toca=y,(0,Wi.useEffect)(()=>()=>clearTimeout(v.repete),[v]);let T=b=>b.target.closest("[data-tecla]"),w=b=>{Xu(b),Zu(b)},E=b=>{let A=T(b);if(!A||b.button!==0||s)return;v.dedos.set(b.pointerId,A),Xu(A);let{tecla:O}=A.dataset;if(O==="acao"||(v.feitas.add(A),y(O),O!=="apaga"))return;let C=()=>{v.toca("apaga"),v.repete=setTimeout(C,X0)};clearTimeout(v.repete),v.repete=setTimeout(C,G0)},L=b=>{let A=v.dedos.get(b.pointerId);!A||b.type==="pointerout"&&A.contains(b.relatedTarget)||(v.dedos.delete(b.pointerId),A.dataset.tecla==="apaga"&&clearTimeout(v.repete),Zu(A))},_=b=>{let A=T(b);!A||v.feitas.delete(A)&&b.detail>0||s||(b.detail===0&&w(A),y(A.dataset.tecla))},N=b=>{let A=T(b);b.preventDefault(),A&&!document.activeElement?.matches("input, textarea, [contenteditable]")&&A.focus({preventScroll:!0})},M=["1","2","3","4","5","6","7","8","9",n?"acao":null,"0","apaga"],S=b=>{if(b.ctrlKey||b.metaKey||b.altKey)return;let A=C=>b.currentTarget.querySelector(`[data-tecla="${C}"]`);if(gr[b.key]){b.preventDefault();let C=M.indexOf(T(b)?.dataset.tecla),P=C+gr[b.key],D=Math.abs(gr[b.key])===3||Math.floor(P/3)===Math.floor(C/3);C>=0&&D&&M[P]&&A(M[P]).focus();return}let O=/^[0-9]$/.test(b.key)?b.key:b.key==="Backspace"||b.key==="Delete"?"apaga":null;O&&(b.preventDefault(),!(s||b.repeat&&O!=="apaga")&&(w(A(O)),y(O)))},I=m?f===1/0?x("aui.otp.digits",{count:p.length}):x("aui.keypad.typed",{count:p.length,total:f}):"",k={acao:n?.label,apaga:x("aui.keypad.delete")};return(0,La.jsxs)("div",{...l,role:"group",dir:"ltr","aria-label":l["aria-label"]??(l["aria-labelledby"]?void 0:x("aui.keypad.label")),className:["ob-teclado",c].filter(Boolean).join(" "),"data-disabled":s||void 0,onPointerDown:E,onPointerUp:L,onPointerCancel:L,onPointerOut:L,onMouseDown:N,onClick:_,onKeyDown:S,children:[M.map(b=>b===null?(0,La.jsx)("span",{},"vaga"):(0,La.jsxs)("button",{type:"button",className:"ob-teclado__tecla","data-tecla":b,"data-vazio":b==="apaga"&&!p||void 0,"aria-label":k[b],title:k[b],"aria-disabled":s||void 0,children:[b==="apaga"?(0,La.jsx)(Gu,{nome:"backspace"}):b==="acao"?typeof n.icon=="string"?(0,La.jsx)(Gu,{nome:n.icon}):n.icon:(0,La.jsx)("b",{children:b}),r&&b>"0"&&b<="9"&&(0,La.jsx)("small",{"aria-hidden":"true",children:K0[b]??"\xA0"})]},b)),(0,La.jsx)("span",{className:"ob-sr","aria-live":"polite",children:I})]})}var la=F(ue(),1);var Ne=F(U(),1),Z0=()=>()=>{},Q0=()=>(0,la.useSyncExternalStore)(Z0,()=>!1,()=>!0),an=864e5,vr=3,vi=e=>new Date(e*an),bi=e=>vi(e).toISOString().slice(0,10);function xr(e){if(typeof e!="string"||!/^\d{4}-\d\d-\d\d$/.test(e))return null;let t=Date.parse(e+"T00:00:00Z")/an;return Number.isInteger(t)&&bi(t)===e?t:null}var J0=()=>{let e=new Date;return Math.round(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())/an)},po=(e,t,a)=>{let i=vi(e);return Date.UTC(i.getUTCFullYear(),i.getUTCMonth()+t,a)/an},yr=(e,t)=>Math.min(po(e,t,vi(e).getUTCDate()),po(e,t+1,0));function eh(e,t){let a=po(e,0,1),i=po(e,1,0),o=a-(vi(a).getUTCDay()-t+7)%7;return{primeiro:a,ultimo:i,inicio:o,semanas:Math.floor((i-o)/7)+1,linha:Math.floor((e-o)/7),coluna:(e-o)%7}}var Ju=(e,t)=>e.charAt(0).toLocaleUpperCase(t)+e.slice(1),_r=({nome:e})=>(0,Ne.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:ct[e]()});function el({value:e,defaultValue:t,onChange:a,view:i,defaultView:o="week",onViewChange:r,events:n=[],onAdd:s,addLabel:c,action:l,today:u,weekStart:d,className:p,style:m,"aria-label":h}){let v=re(),f=Q0(),g=(0,la.useRef)(null),y=(0,la.useRef)(!1),[T,w]=(0,la.useState)(t),[E,L]=(0,la.useState)(o),_=xr(u)??(f?null:J0()),N=xr(e)??xr(T)??_,M=N??0,S=(i??E)==="month"?"month":"week",I=S==="month",k=d??(/^(pt|en)\b/.test(v)?0:1),{primeiro:b,ultimo:A,inicio:O,semanas:C,linha:P,coluna:D}=eh(M,k),[B,q]=(0,la.useState)(N),[V,j]=(0,la.useState)(!1),[H,$]=(0,la.useState)();B!==N&&(q(N),B!==null&&(j(!0),po(B,0,1)!==b&&$(M>B?"frente":"tras")));let G=ne=>{ne!==N&&(e===void 0&&w(bi(ne)),a?.(bi(ne)))},R=ne=>{y.current=!0,G(ne)},W=ne=>G(I?yr(M,ne):M+7*ne);(0,la.useLayoutEffect)(()=>{y.current&&g.current.querySelector(".ob-cal__botao[data-escolhido]")?.focus({preventScroll:!0}),y.current=!1},[N]);let ee=ne=>{if(ne.altKey||ne.ctrlKey||ne.metaKey)return;let pe=Yt(v)?-1:1,Ze={ArrowLeft:M-pe,ArrowRight:M+pe,ArrowUp:M-7,ArrowDown:M+7,Home:M-D,End:M-D+6,PageUp:yr(M,-1),PageDown:yr(M,1)}[ne.key];Ze!==void 0&&(ne.preventDefault(),R(Ze))},Q=(ne,pe)=>new Intl.DateTimeFormat(v,{timeZone:"UTC",...pe}).format(vi(ne)),te=new Map;for(let ne of n)te.set(ne.date,[...te.get(ne.date)??[],ne]);let Y=[...te.get(bi(M))??[]].sort((ne,pe)=>(ne.time??"").localeCompare(pe.time??"")),he=Y.length>vr?vr-1:vr,Xe=Y.slice(0,he),nt=Y.length-Xe.length,ie=Ju(Q(M,{month:"long",year:"numeric"}),v);return(0,Ne.jsxs)("section",{ref:g,className:["ob-cal",p].filter(Boolean).join(" "),"aria-label":h??x("aui.cal.label"),"data-vaga":N===null||void 0,style:{"--semanas":I?C:1,"--linha":P,"--disco":I?P:0,"--coluna":D,"--itens":Math.max(1,Xe.length+(nt?1:0)),...m},children:[(0,Ne.jsxs)("div",{className:"ob-cal__topo",children:[(0,Ne.jsx)(Li,{variant:"tray",size:"sm","aria-label":x("aui.cal.view"),value:S,onChange:ne=>{i===void 0&&L(ne),r?.(ne)},options:[{value:"week",label:x("aui.cal.week")},{value:"month",label:x("aui.cal.month")}]}),(0,Ne.jsxs)("div",{className:"ob-cal__acoes",children:[(0,Ne.jsx)(ht,{variant:"secondary",className:"ob-cal__volta",icon:(0,Ne.jsx)(_r,{nome:"back"}),label:x(I?"aui.cal.prevMonth":"aui.cal.prevWeek"),onClick:()=>W(-1)}),(0,Ne.jsx)(ht,{variant:"secondary",className:"ob-cal__segue",icon:(0,Ne.jsx)(_r,{nome:"back"}),label:x(I?"aui.cal.nextMonth":"aui.cal.nextWeek"),onClick:()=>W(1)}),l]})]}),(0,Ne.jsxs)("time",{className:"ob-cal__data",dateTime:N===null?void 0:bi(M),children:[(0,Ne.jsx)("span",{className:"ob-cal__numero","data-entra":V||void 0,children:vi(M).getUTCDate()},"n"+M)," ",(0,Ne.jsxs)("span",{className:"ob-cal__nome","data-entra":V||void 0,children:[(0,Ne.jsx)("strong",{children:Ju(Q(M,{weekday:"long"}),v)})," ",(0,Ne.jsx)("small",{children:ie})]},"d"+M)]}),(0,Ne.jsxs)("div",{className:"ob-cal__sulco",role:"grid","aria-label":ie,onKeyDown:ee,children:[(0,Ne.jsx)("div",{className:"ob-cal__semana ob-cal__letras",role:"row",children:Array.from({length:7},(ne,pe)=>(0,Ne.jsx)("span",{role:"columnheader","aria-label":Q(O+pe,{weekday:"long"}),children:Q(O+pe,{weekday:"narrow"})},pe))}),(0,Ne.jsxs)("div",{className:"ob-cal__janela",role:"rowgroup",children:[(0,Ne.jsx)("span",{className:"ob-cal__disco","aria-hidden":"true"}),(0,Ne.jsx)("div",{className:"ob-cal__dias",role:"presentation","data-entra":H,children:Array.from({length:C},(ne,pe)=>(0,Ne.jsx)("div",{className:"ob-cal__semana",role:"row","data-fora":!I&&pe!==P||void 0,children:Array.from({length:7},(Ze,Ct)=>{let ze=O+pe*7+Ct,Qe=te.get(bi(ze))?.length??0,It=ze===N;return(0,Ne.jsx)("div",{role:"gridcell","aria-selected":It,children:(0,Ne.jsxs)("button",{type:"button",className:"ob-cal__botao",tabIndex:It?0:-1,onClick:()=>R(ze),"data-escolhido":It||void 0,"data-outro":ze<b||ze>A||void 0,"aria-current":ze===_?"date":void 0,"aria-label":[Q(ze,{dateStyle:"full"}),Qe?x("aui.cal.events",{count:Qe}):""].filter(Boolean).join(", "),children:[vi(ze).getUTCDate(),Qe>0&&(0,Ne.jsx)("span",{className:"ob-cal__pontos","aria-hidden":"true",children:Array.from({length:Math.min(3,Qe)},(Ut,Kt)=>(0,Ne.jsx)("i",{},Kt))})]})},Ct)})},pe))},b)]})]}),(0,Ne.jsxs)("div",{className:"ob-cal__pe",children:[(0,Ne.jsx)("div",{className:"ob-cal__agenda","aria-live":"polite",children:(0,Ne.jsxs)("ul",{"data-entra":V||void 0,children:[Xe.map((ne,pe)=>(0,Ne.jsxs)("li",{children:[ne.time&&(0,Ne.jsx)("time",{children:ne.time}),(0,Ne.jsx)("b",{children:ne.title}),ne.place&&(0,Ne.jsx)("span",{children:ne.place})]},ne.id??pe)),!Y.length&&(0,Ne.jsx)("li",{children:(0,Ne.jsx)("span",{children:x("aui.cal.empty")})}),nt>0&&(0,Ne.jsx)("li",{children:(0,Ne.jsx)("span",{children:x("aui.cal.more",{count:nt})})})]},M)}),s&&(0,Ne.jsx)(ht,{variant:"primary",className:"ob-cal__mais",icon:(0,Ne.jsx)(_r,{nome:"plus"}),label:c??x("aui.cal.add"),onClick:()=>s(bi(M))})]})]})}var th=1/3,tl=.5,al=4,ah=12,il=24,ih=6,ol={duration:380,easing:"cubic-bezier(0.22, 1, 0.36, 1)"},oh="button, a, input, select, textarea, label, [role='button'], [contenteditable]",nl=e=>il*(1-1/(1+e/(il*2))),nh=e=>parseFloat(getComputedStyle(e).translate.split(" ")[1])||0;function rh(e){let t=e.previousElementSibling;for(;t&&!t.matches(".ob-scrim");)t=t.previousElementSibling;return t}function rl(e){for(let t of e?.getAnimations?.()??[])(t.animationName?/^ob-(folha-sobe|gaveta-cor)$/.test(t.animationName):t.id==="ob-folha")&&t.cancel()}var Re=null;function sh(e){Re.y=e,Re.folha.style.translate=`0 ${e}px`,Re.veu&&(Re.veu.style.opacity=String(1-Math.min(1,Math.max(0,e)/Re.altura)))}function wr(e,t,a){let i=t?.style.opacity||"1";e.style.translate="",t&&(t.style.opacity="");let o=()=>{Re?.folha!==e&&e.removeAttribute("data-puxa")};if(fe()||!a||typeof e.animate!="function")return o();let r=e.animate([{translate:`0 ${a}px`},{translate:"0 0"}],{...ol,id:"ob-folha"});r.onfinish=o,t?.animate([{opacity:i},{opacity:1}],{...ol,id:"ob-folha"})}function ch({folha:e,veu:t,altura:a,y:i},o){let r=Math.max(1,a-i),n=Math.round(Math.min(260,Math.max(120,o>0?r/o:260))),s={ms:n,curva:`cubic-bezier(0.3, ${(.3*Math.min(2,Math.max(0,o)*n/r)).toFixed(3)}, 0.7, 0.9)`};Si.set(e,s),Si.set(t,s),t.click(),setTimeout(()=>{Si.delete(e),Si.delete(t),e.isConnected&&Re?.folha!==e&&wr(e,t,i)},120)}function uh(e){if(Re||!e.isPrimary||e.button!==0)return;let t=e.target.closest?.(".ob-sheet"),a=t?.querySelector(":scope > .ob-sheet__grip");if(!a||t.closest("[data-copia]"))return;let i=e.target===a;if(!i&&(!a.nextElementSibling?.contains(e.target)||e.target.closest(oh)))return;let o=rh(t),r=t.getBoundingClientRect(),n=nh(t),s=o&&getComputedStyle(o).opacity;rl(t),rl(o),Re={id:e.pointerId,folha:t,veu:o,barra:a,naBarra:i,y:n,altura:t.offsetHeight,escala:r.height/t.offsetHeight||1,base:n,inicio:e.clientY,andou:!1,pontos:[[e.timeStamp,e.clientY]],podeFechar:!!o?.matches("button:not(:disabled)")},t.setAttribute("data-puxa",""),i&&a.setAttribute("data-toque",""),n&&(t.style.translate=`0 ${n}px`,o&&(o.style.opacity=s))}function lh(e){if(!Re||e.pointerId!==Re.id)return;let t=(e.clientY-Re.inicio)/Re.escala;if(!Re.andou){if(Math.abs(t)<al)return;Re.andou=!0,Re.inicio+=Math.sign(t)*al*Re.escala,Re.barra.setAttribute("data-toque","");try{Re.folha.setPointerCapture(Re.id)}catch{}}for(Re.pontos.push([e.timeStamp,e.clientY]);Re.pontos.length>2&&e.timeStamp-Re.pontos[0][0]>80;)Re.pontos.shift();let a=Re.base+(e.clientY-Re.inicio)/Re.escala;sh(a<0?fe()?0:-nl(-a):Re.podeFechar?a:fe()?0:nl(a))}function sl(e){if(!Re||e.pointerId!==Re.id)return;let t=Re;Re=null;let{folha:a,veu:i,barra:o,y:r}=t;if(setTimeout(()=>{Re?.barra!==o&&o.removeAttribute("data-toque")},t.andou?0:180),!a.isConnected)return;if(!t.andou){if(r||!t.naBarra||e.type!=="pointerup"||fe())return wr(a,i,r);let d=a.animate([{translate:"0 0"},{translate:`0 ${ih}px`,offset:.35},{translate:"0 0"}],{duration:320,easing:"ease-out",id:"ob-folha"});d.onfinish=()=>{Re?.folha!==a&&a.removeAttribute("data-puxa")};return}let[n,s]=t.pontos[0],l=e.timeStamp-t.pontos.at(-1)[0]>80||e.timeStamp<=n?0:(t.pontos.at(-1)[1]-s)/t.escala/(e.timeStamp-n);e.type==="pointerup"&&t.podeFechar&&r>=ah&&(l>=tl||r>=t.altura*th&&l>-tl)?ch(t,l):wr(a,i,r)}typeof document=="object"&&!globalThis.__obFolha&&(globalThis.__obFolha=!0,document.addEventListener("pointerdown",uh),document.addEventListener("pointermove",lh,{passive:!0}),document.addEventListener("pointerup",sl),document.addEventListener("pointercancel",sl));var We=null,dh=(e,t,a)=>[...e.querySelectorAll(".ob-tab")].find(i=>{let o=i.getBoundingClientRect();return t>=o.left&&t<=o.right&&a>=o.top&&a<=o.bottom});function cl(e){if(We.aba===e&&We.quadro)return;if(We.aba=e,!e){We.quadro?.remove(),We.quadro=null;return}We.quadro||(We.quadro=document.createElement("div"),We.quadro.className="ob-aba-grande",We.quadro.setAttribute("aria-hidden","true"),We.barra.closest(".ob-app").append(We.quadro));let t=document.createElement("span");t.textContent=e.querySelector(".ob-tab__label")?.textContent??"",We.quadro.replaceChildren(e.querySelector(".ob-tab__icon svg").cloneNode(!0),t)}function on(){We&&(clearTimeout(We.espera),We.quadro?.remove(),We=null)}function ph(e){if(!e.isPrimary||e.button!==0)return;on();let t=e.target.closest?.('.ob-app[data-letra="grande"] .ob-tabbar .ob-tab');t&&(We={id:e.pointerId,barra:t.closest(".ob-tabbar"),x:e.clientX,y:e.clientY,aba:null,quadro:null,viu:!1},We.espera=setTimeout(()=>{We.viu=!0,cl(t)},500))}function mh(e){!We||e.pointerId!==We.id||(We.viu?cl(dh(We.barra,e.clientX,e.clientY)):Math.hypot(e.clientX-We.x,e.clientY-We.y)>10&&on())}function fh(e){if(!We||e.pointerId!==We.id)return;let{viu:t,aba:a}=We;if(on(),!t)return;let i=o=>{o.isTrusted&&(o.preventDefault(),o.stopPropagation())};addEventListener("click",i,!0),setTimeout(()=>removeEventListener("click",i,!0),80),a?.click()}typeof document<"u"&&(addEventListener("pointerdown",ph,!0),addEventListener("pointermove",mh,!0),addEventListener("pointerup",fh,!0),addEventListener("pointercancel",e=>{We?.id===e.pointerId&&on()},!0),addEventListener("contextmenu",e=>{e.target.closest?.('.ob-app[data-letra="grande"] .ob-tabbar')&&e.preventDefault()},!0));var hh=".ob-titlebar",gh=":scope > .ob-titlebar, :scope > * > .ob-titlebar",kr=new Set,Nr=null,mo=null;function bh(){let e=[...document.getElementsByClassName("ob-etapa")].filter(i=>i.querySelector(":scope > .ob-etapa__rola")&&!i.closest("[data-copia]")).pop()??null;if(e===Nr)return;kr.forEach(i=>{i.inert=!1}),kr.clear();let t=Nr;if(Nr=e,!e){mo?.isConnected&&mo.focus({preventScroll:!0}),mo=null;return}t||(mo=document.activeElement===document.body?null:document.activeElement);for(let i=e;i.parentElement&&!i.matches(".ob-app")&&i.parentElement.closest(".ob");i=i.parentElement)for(let o of i.parentElement.children)o!==i&&!o.inert&&!o.hasAttribute("data-copia")&&!o.matches("style, script")&&!o.matches(hh)&&!o.querySelector(gh)&&(o.inert=!0,kr.add(o));let a=e.querySelector(".ob-step");a&&mo&&(a.tabIndex=-1,a.focus({preventScroll:!0}))}typeof MutationObserver=="function"&&typeof document=="object"&&!globalThis.__obEtapa&&(globalThis.__obEtapa=new MutationObserver(bh),globalThis.__obEtapa.observe(document,{childList:!0,subtree:!0}));return hl(vh);})();

window.BlipenUI = Object.assign({}, __BlipenUI);
