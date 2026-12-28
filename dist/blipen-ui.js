/*!
 * Blipen UI | Copyright (c) 2026 Blipen | MIT License with Commons Clause: see LICENSE
 * Includes affectUI, Copyright (c) 2026 Florian Höller (adfects), and Hugeicons, Copyright (c) 2025 Hugeicons | MIT License: see THIRD_PARTY_NOTICES.md
 * The Blipen name and symbol are not covered by the license: see TRADEMARKS.md
 */
var __BlipenUI=(()=>{var ku=Object.create;var ho=Object.defineProperty;var Nu=Object.getOwnPropertyDescriptor;var Mu=Object.getOwnPropertyNames;var Cu=Object.getPrototypeOf,Eu=Object.prototype.hasOwnProperty;var Lr=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(a){throw t=0,a}},Tu=(e,t)=>{for(var a in t)ho(e,a,{get:t[a],enumerable:!0})},Rr=(e,t,a,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of Mu(t))!Eu.call(e,o)&&o!==a&&ho(e,o,{get:()=>t[o],enumerable:!(i=Nu(t,o))||i.enumerable});return e};var F=(e,t,a)=>(a=e!=null?ku(Cu(e)):{},Rr(t||!e||!e.__esModule?ho(a,"default",{value:e,enumerable:!0}):a,e)),Au=e=>Rr(ho({},"__esModule",{value:!0}),e);var le=Lr(zr=>{var Su=["Children","Component","Fragment","PureComponent","StrictMode","Suspense","cloneElement","createContext","createElement","createRef","forwardRef","isValidElement","lazy","memo","startTransition","useCallback","useContext","useDebugValue","useDeferredValue","useEffect","useId","useImperativeHandle","useInsertionEffect","useLayoutEffect","useMemo","useReducer","useRef","useState","useSyncExternalStore","useTransition","version"];Su.forEach(function(e){Object.defineProperty(zr,e,{enumerable:!0,get:function(){return window.React[e]}})})});var U=Lr(ji=>{var Pr=new Set;function Lu(e){var t=e.href;if(typeof document<"u"&&!Pr.has(t)){Pr.add(t);var a=document.createElement("style");a.setAttribute("data-aui",t),a.textContent=Array.isArray(e.children)?e.children.join(""):String(e.children==null?"":e.children),document.head.appendChild(a)}return null}function sn(e,t,a,i){var o=window.React;if(e==="style"&&t&&t.precedence&&t.href)return o.createElement(Lu,{href:t.href,children:t.children});var n={},r;for(var s in t)s==="children"?r=t[s]:n[s]=t[s];return a!==void 0&&(n.key=a),r===void 0?o.createElement(e,n):i&&Array.isArray(r)?o.createElement.apply(o,[e,n].concat(r)):o.createElement(e,n,r)}Object.defineProperty(ji,"Fragment",{enumerable:!0,get:function(){return window.React.Fragment}});ji.jsx=function(e,t,a){return sn(e,t,a,!1)};ji.jsxs=function(e,t,a){return sn(e,t,a,!0)};ji.jsxDEV=function(e,t,a){return sn(e,t,a,Array.isArray(t&&t.children))}});var Oh={};Tu(Oh,{ActionButton:()=>Gc,AlertDialog:()=>Td,ArcSlider:()=>cu,AskBar:()=>zc,Avatar:()=>Ui,AvatarGroup:()=>Pu,Badge:()=>Xs,BlipenMark:()=>jn,Breadcrumb:()=>Yu,Button:()=>Vn,Calendar:()=>fu,CallPanel:()=>gl,Card:()=>dd,CardContent:()=>md,CardFooter:()=>fd,CardHeader:()=>pd,Checkbox:()=>ic,CodeBlock:()=>bd,CodeScanner:()=>Vl,ColorPicker:()=>iu,Conversation:()=>jc,DayList:()=>hl,DayStrip:()=>Kc,Dial:()=>dc,Dialog:()=>Gi,DockBar:()=>ul,DropdownMenu:()=>Pd,Dropzone:()=>fr,EmptyState:()=>Zs,FeatureGrid:()=>Yc,FileItem:()=>hr,FileUpload:()=>ql,FlowChart:()=>Jl,FormField:()=>ac,GoalGauge:()=>Sc,Icon:()=>Tt,IconButton:()=>Gs,ItemMark:()=>rc,Kbd:()=>tp,Keypad:()=>pu,Loading:()=>Op,LocaleRoot:()=>gn,NavItem:()=>hc,NextButton:()=>Kn,Notice:()=>Xc,NotificationStack:()=>up,NumberInput:()=>ec,OtpInput:()=>Mp,PeriodPicker:()=>cl,PermissionDial:()=>zo,PermissionFlow:()=>bc,PermissionRow:()=>Yn,Popover:()=>Cn,PostCard:()=>Wl,PricingTable:()=>Nc,ProgressBar:()=>lc,ProgressTracker:()=>uc,QrCode:()=>ol,RankBars:()=>Lc,ReorderList:()=>Ml,RowActions:()=>fl,ScrollArea:()=>Pp,ScrollSelect:()=>ou,SegmentedControl:()=>Ri,Select:()=>Js,Separator:()=>Fp,ShareChart:()=>Zl,Skeleton:()=>Tn,Spinner:()=>Un,StageFunnel:()=>Rc,StatCard:()=>Cc,StepDots:()=>Xn,Switch:()=>An,TabItem:()=>Io,TagInput:()=>tc,TextArea:()=>Qs,TextField:()=>oc,ThemeSwitch:()=>pc,TimeRange:()=>Nl,TimedRequest:()=>bl,ToggleGroup:()=>nc,Tooltip:()=>Ys,TreeView:()=>fc,TrendChart:()=>Ac,VoiceBar:()=>Vc,VoiceDial:()=>Wc,WalletCard:()=>Gl,addMessages:()=>fn,formatNumber:()=>ye,getLocale:()=>Ke,getLocales:()=>mn,iconNames:()=>Ks,isRtl:()=>Gt,matchLocale:()=>si,setLocale:()=>pn,t:()=>x,trocaTema:()=>Ai,useLocale:()=>re});var Ni=F(le(),1),dn=F(U(),1),ki={"pt-BR":{"aui.optional":"Opcional","aui.clear":"Limpar","aui.showPassword":"Mostrar senha","aui.hidePassword":"Ocultar senha","aui.copy":"Copiar","aui.copied":"Copiado","aui.copyCode":"Copiar c\xF3digo","aui.code":"C\xF3digo","aui.codeRegion":"{label}, c\xF3digo","aui.close":"Fechar","aui.confirm":"Confirmar","aui.cancel":"Cancelar","aui.nothingHere":"Nada por aqui ainda","aui.loading":"Carregando","aui.noValue":"sem valor","aui.trend.empty":"Ainda n\xE3o h\xE1 valores","aui.trend.current":"Atual","aui.trend.previous":"Anterior","aui.change.up":"subiu {amount}","aui.change.down":"caiu {amount}","aui.change.same":"sem mudan\xE7a","aui.goal.of":"{percent} da meta","aui.goal.name":"Meta","aui.goal.left":{one:"Falta {amount}",other:"Faltam {amount}"},"aui.goal.met":"Meta batida","aui.goal.over":"{amount} acima da meta","aui.funnel.loss":"Maior perda:","aui.funnel.step":"de {from} para {to}","aui.funnel.pass":"{percent} passam para a pr\xF3xima etapa","aui.ask.label":"Fa\xE7a um pedido","aui.ask.placeholder":"O que voc\xEA quer ver?","aui.ask.send":"Enviar pedido","aui.ask.thinking":"Pensando no pedido","aui.ask.review":"O que vai mudar","aui.ask.becomes":"passa a ser","aui.ask.apply":"Aplicar","aui.ask.discard":"Descartar","aui.ask.undo":"Desfazer","aui.ask.done":"Pronto","aui.ask.nothing":"Nada precisa mudar.","aui.ask.failed":"N\xE3o deu certo agora. Tente de novo.","aui.dictate":"Ditar","aui.dictate.stop":"Parar de ditar","aui.voice.idle":"Pronto","aui.voice.listening":"Ouvindo","aui.voice.thinking":"Pensando","aui.voice.speaking":"Falando","aui.voice.start":"Falar com o assistente","aui.voice.stop":"Parar de ouvir","aui.voice.hush":"Parar a resposta","aui.voice.hint":"Toque e diga o que precisa","aui.chat.label":"Conversa","aui.chat.message":"Mensagem","aui.chat.placeholder":"Escreva uma mensagem","aui.chat.send":"Enviar mensagem","aui.chat.waiting":"Escrevendo","aui.chat.mine":"Voc\xEA:","aui.chat.theirs":"Resposta:","aui.chat.failed":"A mensagem n\xE3o foi enviada. Tente de novo.","aui.day.in":"{name} em {time}","aui.day.changed":"{name} mudou: {was} {time}","aui.day.done":"Nada mais por hoje","aui.day.past":"j\xE1 passou","aui.action.retry":"Tentar de novo","aui.period.choose":"Escolha o m\xEAs","aui.period.prevYear":"Ano anterior","aui.period.nextYear":"Pr\xF3ximo ano","aui.period.months":"Meses de {year}","aui.dock.create":"Criar","aui.row.actions":"A\xE7\xF5es: {name}","aui.call.ringing":"Chamando","aui.call.talking":"Em chamada","aui.call.ended":"Chamada encerrada","aui.call.declined":"Chamada recusada","aui.call.answer":"Atender","aui.call.decline":"Recusar","aui.call.hangUp":"Desligar","aui.call.mic":"Microfone","aui.call.muted":"Sem som","aui.call.mute":"Desligar o microfone","aui.call.speaker":"Alto-falante","aui.timed.left":{one:"Falta {count} segundo",other:"Faltam {count} segundos"},"aui.timed.expired":"O prazo acabou","aui.range.start":"Come\xE7a","aui.range.end":"Termina","aui.range.hour":"{hour}h","aui.order.place":"{n}\xBA","aui.order.at":"{name}: {place}\xBA de {total}","aui.order.move":"Mover {name}, {place}\xBA lugar. Use as setas","aui.scan.hint":"Aponte para o c\xF3digo","aui.scan.found":"C\xF3digo lido","aui.scan.type":"Digitar o c\xF3digo","aui.scan.blocked":"A c\xE2mera est\xE1 desligada para este app","aui.scan.blockedText":"Ligue a c\xE2mera nos ajustes do aparelho.","aui.scan.blockedType":"Ligue a c\xE2mera nos ajustes do aparelho ou digite o c\xF3digo.","aui.scan.settings":"Abrir ajustes","aui.post.pinned":"Fixado","aui.post.like":{one:"Curtir, {count} curtida",other:"Curtir, {count} curtidas"},"aui.post.comments":{one:"{count} coment\xE1rio",other:"{count} coment\xE1rios"},"aui.post.copyLink":"Copiar o link","aui.post.linkCopied":"Link copiado","aui.post.linkFailed":"N\xE3o copiou","aui.post.noComments":"Ningu\xE9m comentou ainda.","aui.post.commentOn":"Comentar em {title}","aui.post.write":"Escreva um coment\xE1rio","aui.post.writeReply":"Escreva sua resposta","aui.post.send":"Enviar coment\xE1rio","aui.post.sendReply":"Enviar resposta","aui.post.failed":"O coment\xE1rio n\xE3o foi enviado. Tente de novo.","aui.post.reply":"Responder","aui.post.replyTo":"Responder a {name}","aui.post.replyingTo":"Respondendo a {name}","aui.post.inReplyTo":"Em resposta a {name}","aui.post.cancelReply":"Cancelar a resposta","aui.post.showReplies":{one:"Ver {count} resposta",other:"Ver {count} respostas"},"aui.post.hideReplies":{one:"Ocultar resposta",other:"Ocultar respostas"},"aui.post.delete":"Apagar seu coment\xE1rio","aui.post.deleted":"Coment\xE1rio apagado","aui.post.photos":{one:"{count} foto",other:"{count} fotos"},"aui.post.photo":"Foto {n} de {total}","aui.post.photoOpen":"Abrir a foto {n} de {total}: {name}","aui.post.photoPrev":"Foto anterior","aui.post.photoNext":"Pr\xF3xima foto","aui.wallet.cards":"Cart\xF5es","aui.wallet.ending":"final","aui.wallet.expires":"validade","aui.wallet.bill":"Fatura atual","aui.wallet.used":"{percent} do limite","aui.wallet.free":"{amount} livres","aui.share.others":"Outros","aui.share.of":"{amount} de {total}","aui.flow.in":"Entrou","aui.flow.out":"Saiu","aui.flow.had":"Tinha","aui.flow.has":"Ficou","aui.flow.left":"Sobrou em {name}","aui.flow.short":"Faltou em {name}","aui.flow.even":"Empatou em {name}","aui.flow.leftPart":"{percent} do que entrou","aui.flow.shortPart":"Saiu {percent} a mais do que entrou","aui.flow.balance":"O que sobrou ou faltou","aui.flow.periods":"Per\xEDodos","aui.flow.prev":"Per\xEDodo anterior","aui.flow.next":"Pr\xF3ximo per\xEDodo","aui.flow.more":"Terminou com {amount} a mais do que tinha.","aui.flow.less":"Terminou com {amount} a menos do que tinha.","aui.flow.same":"Terminou com o mesmo que tinha.","aui.color.label":"Cor","aui.color.hue":"Tom","aui.color.light":"Claridade","aui.color.names":"vermelho,laranja,amarelo,verde-lim\xE3o,verde,verde-\xE1gua,ciano,azul-claro,azul,violeta,magenta,rosa","aui.choose":"Escolha\u2026","aui.breadcrumb":"Caminho","aui.showMoreCrumbs":{one:"Mostrar mais {count} n\xEDvel",other:"Mostrar mais {count} n\xEDveis"},"aui.moreCrumbs":"Mais n\xEDveis","aui.notifications":"Notifica\xE7\xF5es","aui.dismiss":"Dispensar: {title}","aui.increase":"Aumentar","aui.decrease":"Diminuir","aui.otp.error":"Esse c\xF3digo n\xE3o funcionou. Tente de novo.","aui.otp.errorShort":"Esse c\xF3digo n\xE3o funcionou","aui.otp.verified":"Verificado","aui.otp.label":"C\xF3digo de verifica\xE7\xE3o","aui.otp.verifying":"Verificando o c\xF3digo","aui.otp.canResend":"Voc\xEA j\xE1 pode reenviar o c\xF3digo","aui.otp.newCode":"Um novo c\xF3digo est\xE1 a caminho","aui.otp.digits":{one:"{count} d\xEDgito",other:"{count} d\xEDgitos"},"aui.otp.characters":{one:"{count} caractere",other:"{count} caracteres"},"aui.otp.didntGet":"N\xE3o recebeu o c\xF3digo?","aui.otp.resendIn":"Reenviar em","aui.otp.resend":"Reenviar c\xF3digo","aui.keypad.label":"Teclado num\xE9rico","aui.keypad.delete":"Apagar","aui.keypad.typed":"{count} de {total} d\xEDgitos","aui.gettingStarted":"Primeiros passos","aui.progressDone":"{count} de {total} conclu\xEDdos","aui.price.plans":"Planos","aui.price.period":"Cobran\xE7a","aui.price.month":"Mensal","aui.price.year":"Anual","aui.price.perMonth":"/m\xEAs","aui.price.perMonthLong":"por m\xEAs","aui.price.save":"Economize {percent}","aui.price.saves":"economia de {amount}","aui.price.billedMonth":"Cobran\xE7a mensal","aui.price.billedYear":"Cobran\xE7a anual","aui.price.seats":"Pessoas","aui.price.seatsCount":{one:"{count} pessoa",other:"{count} pessoas"},"aui.price.choose":"Escolher {plan}","aui.price.go":"Ver o plano {plan}","aui.price.welcome":"Boas-vindas ao plano {plan}","aui.price.back":"Ver os planos","aui.arc.off":"Desligado","aui.cal.label":"Calend\xE1rio","aui.cal.view":"Ver por","aui.cal.week":"Semana","aui.cal.month":"M\xEAs","aui.cal.prevWeek":"Semana anterior","aui.cal.nextWeek":"Pr\xF3xima semana","aui.cal.prevMonth":"M\xEAs anterior","aui.cal.nextMonth":"Pr\xF3ximo m\xEAs","aui.cal.add":"Adicionar neste dia","aui.cal.empty":"Nada marcado","aui.cal.events":{one:"{count} compromisso",other:"{count} compromissos"},"aui.cal.more":"mais {count}","aui.file.title":"Enviar arquivos","aui.file.help":"Arraste ou escolha no aparelho","aui.file.count":{one:"{count} arquivo \xB7 adicione mais quando quiser",other:"{count} arquivos \xB7 adicione mais quando quiser"},"aui.file.drop":"Solte arquivos aqui","aui.file.orPick":"ou escolha no aparelho","aui.file.pick":"Escolher arquivos","aui.file.release":"Solte para enviar","aui.file.upTo":"at\xE9 {size}","aui.file.images":"imagens","aui.file.videos":"v\xEDdeos","aui.file.audio":"\xE1udio","aui.file.badType":"{name} n\xE3o entra aqui. Envie {types}.","aui.file.tooBig":"{name} \xE9 grande demais. O limite \xE9 {size}.","aui.file.onlyOne":"S\xF3 cabe um arquivo aqui. Escolha um de cada vez.","aui.file.rejected":{one:"{count} arquivo n\xE3o entrou. Confira o tipo e o tamanho.",other:"{count} arquivos n\xE3o entraram. Confira o tipo e o tamanho."},"aui.file.waiting":"Na fila","aui.file.uploading":"Enviando","aui.file.sent":"{sent} de {total}","aui.file.left":{one:"falta {time}",other:"faltam {time}"},"aui.file.done":"Enviado","aui.file.failed":"N\xE3o foi enviado","aui.file.open":"Ver: {name}","aui.file.cancel":"Cancelar: {name}","aui.file.remove":"Remover: {name}","aui.file.retry":"Tentar de novo: {name}","aui.file.finish":"Concluir","aui.file.allDone":"Tudo enviado","aui.step":"Etapa {step} de {total}","aui.perm.label":"Permiss\xF5es","aui.perm.allowed":"Permitido","aui.perm.notAllowed":"N\xE3o permitido","aui.perm.waiting":"Aguardando\u2026","aui.perm.skip":"Pular","aui.perm.next":"Continuar","aui.perm.finish":"Concluir","aui.perm.done":"Conclu\xEDdo","aui.perm.allSet":"Tudo pronto","aui.tag.add":"Adicionar\u2026","aui.tag.addMore":"Adicionar mais\u2026","aui.tag.upTo":"No m\xE1ximo {max} de cada vez.","aui.tag.added":"Adicionado: {tag}","aui.tag.addedMany":"{count} adicionados","aui.tag.removed":"Removido: {tag}","aui.tag.remove":"Remover: {tag}","aui.lessRoom":"Menos espa\xE7o","aui.moreRoom":"Mais espa\xE7o","aui.empty":"Vazio","aui.avatar.more":"mais {count}","aui.avatar.online":"online","aui.avatar.away":"ausente","aui.avatar.busy":"ocupado"},en:{"aui.optional":"Optional","aui.clear":"Clear","aui.showPassword":"Show password","aui.hidePassword":"Hide password","aui.copy":"Copy","aui.copied":"Copied","aui.copyCode":"Copy code","aui.code":"Code","aui.codeRegion":"{label}, code","aui.close":"Close","aui.confirm":"Confirm","aui.cancel":"Cancel","aui.nothingHere":"Nothing here yet","aui.loading":"Loading","aui.noValue":"no value","aui.trend.empty":"No values yet","aui.trend.current":"Current","aui.trend.previous":"Previous","aui.change.up":"up {amount}","aui.change.down":"down {amount}","aui.change.same":"no change","aui.goal.of":"{percent} of goal","aui.goal.name":"Goal","aui.goal.left":"{amount} to go","aui.goal.met":"Goal reached","aui.goal.over":"{amount} over goal","aui.funnel.loss":"Biggest drop:","aui.funnel.step":"from {from} to {to}","aui.funnel.pass":"{percent} move on to the next stage","aui.ask.label":"Ask for something","aui.ask.placeholder":"What do you want to see?","aui.ask.send":"Send request","aui.ask.thinking":"Working on your request","aui.ask.review":"What will change","aui.ask.becomes":"becomes","aui.ask.apply":"Apply","aui.ask.discard":"Discard","aui.ask.undo":"Undo","aui.ask.done":"Done","aui.ask.nothing":"Nothing needs to change.","aui.ask.failed":"That didn't work. Try again.","aui.dictate":"Dictate","aui.dictate.stop":"Stop dictating","aui.voice.idle":"Ready","aui.voice.listening":"Listening","aui.voice.thinking":"Thinking","aui.voice.speaking":"Speaking","aui.voice.start":"Talk to the assistant","aui.voice.stop":"Stop listening","aui.voice.hush":"Stop the answer","aui.voice.hint":"Tap and say what you need","aui.chat.label":"Conversation","aui.chat.message":"Message","aui.chat.placeholder":"Write a message","aui.chat.send":"Send message","aui.chat.waiting":"Typing","aui.chat.mine":"You:","aui.chat.theirs":"Reply:","aui.chat.failed":"The message was not sent. Try again.","aui.day.in":"{name} in {time}","aui.day.changed":"{name} changed: {was} {time}","aui.day.done":"Nothing else today","aui.day.past":"already past","aui.action.retry":"Try again","aui.period.choose":"Choose a month","aui.period.prevYear":"Previous year","aui.period.nextYear":"Next year","aui.period.months":"Months of {year}","aui.dock.create":"Create","aui.row.actions":"Actions: {name}","aui.call.ringing":"Ringing","aui.call.talking":"On a call","aui.call.ended":"Call ended","aui.call.declined":"Call declined","aui.call.answer":"Answer","aui.call.decline":"Decline","aui.call.hangUp":"Hang up","aui.call.mic":"Mic","aui.call.muted":"Muted","aui.call.mute":"Mute the mic","aui.call.speaker":"Speaker","aui.timed.left":{one:"{count} second left",other:"{count} seconds left"},"aui.timed.expired":"Time's up","aui.range.start":"Starts","aui.range.end":"Ends","aui.range.hour":"{hour}","aui.order.place":"{n}","aui.order.at":"{name}: {place} of {total}","aui.order.move":"Move {name}, position {place}. Use the arrow keys","aui.scan.hint":"Point at the code","aui.scan.found":"Code scanned","aui.scan.type":"Type the code","aui.scan.blocked":"The camera is off for this app","aui.scan.blockedText":"Turn the camera on in your device settings.","aui.scan.blockedType":"Turn the camera on in your device settings, or type the code.","aui.scan.settings":"Open settings","aui.post.pinned":"Pinned","aui.post.like":{one:"Like, {count} like",other:"Like, {count} likes"},"aui.post.comments":{one:"{count} comment",other:"{count} comments"},"aui.post.copyLink":"Copy link","aui.post.linkCopied":"Link copied","aui.post.linkFailed":"Couldn't copy","aui.post.noComments":"No comments yet.","aui.post.commentOn":"Comment on {title}","aui.post.write":"Write a comment","aui.post.writeReply":"Write your reply","aui.post.send":"Send comment","aui.post.sendReply":"Send reply","aui.post.failed":"Your comment wasn't sent. Try again.","aui.post.reply":"Reply","aui.post.replyTo":"Reply to {name}","aui.post.replyingTo":"Replying to {name}","aui.post.inReplyTo":"In reply to {name}","aui.post.cancelReply":"Cancel reply","aui.post.showReplies":{one:"Show {count} reply",other:"Show {count} replies"},"aui.post.hideReplies":{one:"Hide reply",other:"Hide replies"},"aui.post.delete":"Delete your comment","aui.post.deleted":"Comment deleted","aui.post.photos":{one:"{count} photo",other:"{count} photos"},"aui.post.photo":"Photo {n} of {total}","aui.post.photoOpen":"Open photo {n} of {total}: {name}","aui.post.photoPrev":"Previous photo","aui.post.photoNext":"Next photo","aui.wallet.cards":"Cards","aui.wallet.ending":"ending in","aui.wallet.expires":"expires","aui.wallet.bill":"Current bill","aui.wallet.used":"{percent} of the limit","aui.wallet.free":"{amount} left","aui.share.others":"Other","aui.share.of":"{amount} of {total}","aui.flow.in":"In","aui.flow.out":"Out","aui.flow.had":"Start","aui.flow.has":"End","aui.flow.left":"Left over in {name}","aui.flow.short":"Short in {name}","aui.flow.even":"Even in {name}","aui.flow.leftPart":"{percent} of what came in","aui.flow.shortPart":"{percent} more went out than came in","aui.flow.balance":"What was left or short","aui.flow.periods":"Periods","aui.flow.prev":"Previous period","aui.flow.next":"Next period","aui.flow.more":"Ended with {amount} more than at the start.","aui.flow.less":"Ended with {amount} less than at the start.","aui.flow.same":"Ended with the same as at the start.","aui.color.label":"Color","aui.color.hue":"Hue","aui.color.light":"Lightness","aui.color.names":"red,orange,yellow,lime,green,mint,cyan,sky blue,blue,violet,magenta,pink","aui.choose":"Choose\u2026","aui.breadcrumb":"Breadcrumb","aui.showMoreCrumbs":{one:"Show {count} more crumb",other:"Show {count} more crumbs"},"aui.moreCrumbs":"More crumbs","aui.notifications":"Notifications","aui.dismiss":"Dismiss: {title}","aui.increase":"Increase","aui.decrease":"Decrease","aui.otp.error":"That code didn't work. Try again.","aui.otp.errorShort":"That code didn't work","aui.otp.verified":"Verified","aui.otp.label":"Verification code","aui.otp.verifying":"Verifying code","aui.otp.canResend":"You can resend the code now","aui.otp.newCode":"A new code is on its way","aui.otp.digits":{one:"{count} digit",other:"{count} digits"},"aui.otp.characters":{one:"{count} character",other:"{count} characters"},"aui.otp.didntGet":"Didn't get a code?","aui.otp.resendIn":"Resend in","aui.otp.resend":"Resend code","aui.keypad.label":"Number pad","aui.keypad.delete":"Delete","aui.keypad.typed":"{count} of {total} digits","aui.gettingStarted":"Getting started","aui.progressDone":"{count} of {total} done","aui.price.plans":"Plans","aui.price.period":"Billing","aui.price.month":"Monthly","aui.price.year":"Yearly","aui.price.perMonth":"/mo","aui.price.perMonthLong":"per month","aui.price.save":"Save {percent}","aui.price.saves":"save {amount}","aui.price.billedMonth":"Billed monthly","aui.price.billedYear":"Billed yearly","aui.price.seats":"Seats","aui.price.seatsCount":{one:"{count} seat",other:"{count} seats"},"aui.price.choose":"Choose {plan}","aui.price.go":"See the {plan} plan","aui.price.welcome":"Welcome to {plan}","aui.price.back":"See the plans","aui.arc.off":"Off","aui.cal.label":"Calendar","aui.cal.view":"View by","aui.cal.week":"Week","aui.cal.month":"Month","aui.cal.prevWeek":"Previous week","aui.cal.nextWeek":"Next week","aui.cal.prevMonth":"Previous month","aui.cal.nextMonth":"Next month","aui.cal.add":"Add to this day","aui.cal.empty":"Nothing planned","aui.cal.events":{one:"{count} event",other:"{count} events"},"aui.cal.more":"{count} more","aui.file.title":"Upload files","aui.file.help":"Drag and drop or browse your device","aui.file.count":{one:"{count} file \xB7 add more anytime",other:"{count} files \xB7 add more anytime"},"aui.file.drop":"Drop files here","aui.file.orPick":"or browse your device","aui.file.pick":"Choose files","aui.file.release":"Release to upload","aui.file.upTo":"up to {size}","aui.file.images":"images","aui.file.videos":"videos","aui.file.audio":"audio","aui.file.badType":"{name} can't go here. Send {types}.","aui.file.tooBig":"{name} is too big. The limit is {size}.","aui.file.onlyOne":"Only one file fits here. Choose one at a time.","aui.file.rejected":{one:"{count} file was left out. Check its type and size.",other:"{count} files were left out. Check their type and size."},"aui.file.waiting":"Waiting","aui.file.uploading":"Uploading","aui.file.sent":"{sent} of {total}","aui.file.left":"{time} left","aui.file.done":"Uploaded","aui.file.failed":"Not uploaded","aui.file.open":"View: {name}","aui.file.cancel":"Cancel: {name}","aui.file.remove":"Remove: {name}","aui.file.retry":"Try again: {name}","aui.file.finish":"Done","aui.file.allDone":"All files uploaded","aui.step":"Step {step} of {total}","aui.perm.label":"Permissions","aui.perm.allowed":"Allowed","aui.perm.notAllowed":"Not allowed","aui.perm.waiting":"Waiting\u2026","aui.perm.skip":"Skip","aui.perm.next":"Continue","aui.perm.finish":"Finish","aui.perm.done":"All done","aui.perm.allSet":"You\u2019re all set","aui.tag.add":"Add\u2026","aui.tag.addMore":"Add more\u2026","aui.tag.upTo":"Up to {max} at a time.","aui.tag.added":"Added: {tag}","aui.tag.addedMany":"{count} added","aui.tag.removed":"Removed: {tag}","aui.tag.remove":"Remove: {tag}","aui.lessRoom":"Less room","aui.moreRoom":"More room","aui.empty":"Empty","aui.avatar.more":"{count} more","aui.avatar.online":"online","aui.avatar.away":"away","aui.avatar.busy":"busy"},es:{"aui.optional":"Opcional","aui.clear":"Borrar","aui.showPassword":"Mostrar contrase\xF1a","aui.hidePassword":"Ocultar contrase\xF1a","aui.copy":"Copiar","aui.copied":"Copiado","aui.copyCode":"Copiar c\xF3digo","aui.code":"C\xF3digo","aui.codeRegion":"{label}, c\xF3digo","aui.close":"Cerrar","aui.confirm":"Confirmar","aui.cancel":"Cancelar","aui.nothingHere":"Todav\xEDa no hay nada aqu\xED","aui.loading":"Cargando","aui.noValue":"sin valor","aui.trend.empty":"Todav\xEDa no hay valores","aui.trend.current":"Actual","aui.trend.previous":"Anterior","aui.change.up":"subi\xF3 {amount}","aui.change.down":"baj\xF3 {amount}","aui.change.same":"sin cambios","aui.goal.of":"{percent} del objetivo","aui.goal.name":"Objetivo","aui.goal.left":{one:"Falta {amount}",other:"Faltan {amount}"},"aui.goal.met":"Objetivo cumplido","aui.goal.over":"{amount} por encima del objetivo","aui.funnel.loss":"Mayor p\xE9rdida:","aui.funnel.step":"de {from} a {to}","aui.funnel.pass":"{percent} pasan a la siguiente etapa","aui.ask.label":"Haz una petici\xF3n","aui.ask.placeholder":"\xBFQu\xE9 quieres ver?","aui.ask.send":"Enviar petici\xF3n","aui.ask.thinking":"Preparando la respuesta","aui.ask.review":"Qu\xE9 va a cambiar","aui.ask.becomes":"pasa a ser","aui.ask.apply":"Aplicar","aui.ask.discard":"Descartar","aui.ask.undo":"Deshacer","aui.ask.done":"Listo","aui.ask.nothing":"No hace falta cambiar nada.","aui.ask.failed":"No ha funcionado. Int\xE9ntalo de nuevo.","aui.dictate":"Dictar","aui.dictate.stop":"Dejar de dictar","aui.voice.idle":"Listo","aui.voice.listening":"Escuchando","aui.voice.thinking":"Pensando","aui.voice.speaking":"Hablando","aui.voice.start":"Hablar con el asistente","aui.voice.stop":"Dejar de escuchar","aui.voice.hush":"Detener la respuesta","aui.voice.hint":"Toca y di qu\xE9 necesitas","aui.chat.label":"Conversaci\xF3n","aui.chat.message":"Mensaje","aui.chat.placeholder":"Escribe un mensaje","aui.chat.send":"Enviar mensaje","aui.chat.waiting":"Escribiendo","aui.chat.mine":"T\xFA:","aui.chat.theirs":"Respuesta:","aui.chat.failed":"El mensaje no se ha enviado. Int\xE9ntalo de nuevo.","aui.day.in":"{name} en {time}","aui.day.changed":"{name} cambi\xF3: {was} {time}","aui.day.done":"Nada m\xE1s por hoy","aui.day.past":"ya pas\xF3","aui.action.retry":"Reintentar","aui.period.choose":"Elige el mes","aui.period.prevYear":"A\xF1o anterior","aui.period.nextYear":"A\xF1o siguiente","aui.period.months":"Meses de {year}","aui.dock.create":"Crear","aui.row.actions":"Acciones: {name}","aui.call.ringing":"Llamando","aui.call.talking":"En llamada","aui.call.ended":"Llamada finalizada","aui.call.declined":"Llamada rechazada","aui.call.answer":"Responder","aui.call.decline":"Rechazar","aui.call.hangUp":"Colgar","aui.call.mic":"Micr\xF3fono","aui.call.muted":"Silenciado","aui.call.mute":"Silenciar el micr\xF3fono","aui.call.speaker":"Altavoz","aui.timed.left":{one:"Queda {count} segundo",other:"Quedan {count} segundos"},"aui.timed.expired":"Se acab\xF3 el tiempo","aui.range.start":"Empieza","aui.range.end":"Termina","aui.range.hour":"{hour} h","aui.order.place":"{n}.\xBA","aui.order.at":"{name}: {place} de {total}","aui.order.move":"Mover {name}, posici\xF3n {place}. Usa las flechas","aui.scan.hint":"Apunta al c\xF3digo","aui.scan.found":"C\xF3digo le\xEDdo","aui.scan.type":"Escribir el c\xF3digo","aui.scan.blocked":"La c\xE1mara est\xE1 desactivada para esta app","aui.scan.blockedText":"Activa la c\xE1mara en los ajustes del dispositivo.","aui.scan.blockedType":"Activa la c\xE1mara en los ajustes del dispositivo o escribe el c\xF3digo.","aui.scan.settings":"Abrir ajustes","aui.post.pinned":"Fijado","aui.post.like":{one:"Me gusta, {count} persona",other:"Me gusta, {count} personas"},"aui.post.comments":{one:"{count} comentario",other:"{count} comentarios"},"aui.post.copyLink":"Copiar enlace","aui.post.linkCopied":"Enlace copiado","aui.post.linkFailed":"No se copi\xF3","aui.post.noComments":"A\xFAn no hay comentarios.","aui.post.commentOn":"Comentar en {title}","aui.post.write":"Escribe un comentario","aui.post.writeReply":"Escribe tu respuesta","aui.post.send":"Enviar comentario","aui.post.sendReply":"Enviar respuesta","aui.post.failed":"No se envi\xF3 el comentario. Int\xE9ntalo de nuevo.","aui.post.reply":"Responder","aui.post.replyTo":"Responder a {name}","aui.post.replyingTo":"Respondiendo a {name}","aui.post.inReplyTo":"En respuesta a {name}","aui.post.cancelReply":"Cancelar la respuesta","aui.post.showReplies":{one:"Ver {count} respuesta",other:"Ver {count} respuestas"},"aui.post.hideReplies":{one:"Ocultar respuesta",other:"Ocultar respuestas"},"aui.post.delete":"Eliminar tu comentario","aui.post.deleted":"Comentario eliminado","aui.post.photos":{one:"{count} foto",other:"{count} fotos"},"aui.post.photo":"Foto {n} de {total}","aui.post.photoOpen":"Abrir la foto {n} de {total}: {name}","aui.post.photoPrev":"Foto anterior","aui.post.photoNext":"Foto siguiente","aui.wallet.cards":"Tarjetas","aui.wallet.ending":"terminada en","aui.wallet.expires":"caduca","aui.wallet.bill":"Factura actual","aui.wallet.used":"{percent} del l\xEDmite","aui.wallet.free":"{amount} disponibles","aui.share.others":"Otros","aui.share.of":"{amount} de {total}","aui.flow.in":"Entr\xF3","aui.flow.out":"Sali\xF3","aui.flow.had":"Hab\xEDa","aui.flow.has":"Qued\xF3","aui.flow.left":"Sobr\xF3 en {name}","aui.flow.short":"Falt\xF3 en {name}","aui.flow.even":"Empate en {name}","aui.flow.leftPart":"{percent} de lo que entr\xF3","aui.flow.shortPart":"Sali\xF3 un {percent} m\xE1s de lo que entr\xF3","aui.flow.balance":"Lo que sobr\xF3 o falt\xF3","aui.flow.periods":"Per\xEDodos","aui.flow.prev":"Per\xEDodo anterior","aui.flow.next":"Per\xEDodo siguiente","aui.flow.more":"Termin\xF3 con {amount} m\xE1s de lo que hab\xEDa.","aui.flow.less":"Termin\xF3 con {amount} menos de lo que hab\xEDa.","aui.flow.same":"Termin\xF3 con lo mismo que hab\xEDa.","aui.color.label":"Color","aui.color.hue":"Tono","aui.color.light":"Claridad","aui.color.names":"rojo,naranja,amarillo,lima,verde,verde agua,cian,celeste,azul,violeta,magenta,rosa","aui.choose":"Elige\u2026","aui.breadcrumb":"Ruta","aui.showMoreCrumbs":{one:"Mostrar {count} nivel m\xE1s",other:"Mostrar {count} niveles m\xE1s"},"aui.moreCrumbs":"M\xE1s niveles","aui.notifications":"Notificaciones","aui.dismiss":"Descartar: {title}","aui.increase":"Aumentar","aui.decrease":"Disminuir","aui.otp.error":"Ese c\xF3digo no funcion\xF3. Int\xE9ntalo de nuevo.","aui.otp.errorShort":"Ese c\xF3digo no funcion\xF3","aui.otp.verified":"Verificado","aui.otp.label":"C\xF3digo de verificaci\xF3n","aui.otp.verifying":"Verificando el c\xF3digo","aui.otp.canResend":"Ya puedes reenviar el c\xF3digo","aui.otp.newCode":"Un c\xF3digo nuevo est\xE1 en camino","aui.otp.digits":{one:"{count} d\xEDgito",other:"{count} d\xEDgitos"},"aui.otp.characters":{one:"{count} car\xE1cter",other:"{count} caracteres"},"aui.otp.didntGet":"\xBFNo recibiste el c\xF3digo?","aui.otp.resendIn":"Reenviar en","aui.otp.resend":"Reenviar c\xF3digo","aui.keypad.label":"Teclado num\xE9rico","aui.keypad.delete":"Borrar","aui.keypad.typed":"{count} de {total} d\xEDgitos","aui.gettingStarted":"Primeros pasos","aui.progressDone":"{count} de {total} completados","aui.price.plans":"Planes","aui.price.period":"Facturaci\xF3n","aui.price.month":"Mensual","aui.price.year":"Anual","aui.price.perMonth":"/mes","aui.price.perMonthLong":"al mes","aui.price.save":"Ahorra {percent}","aui.price.saves":"ahorras {amount}","aui.price.billedMonth":"Facturaci\xF3n mensual","aui.price.billedYear":"Facturaci\xF3n anual","aui.price.seats":"Personas","aui.price.seatsCount":{one:"{count} persona",other:"{count} personas"},"aui.price.choose":"Elegir {plan}","aui.price.go":"Ver el plan {plan}","aui.price.welcome":"Te damos la bienvenida al plan {plan}","aui.price.back":"Ver los planes","aui.arc.off":"Apagado","aui.cal.label":"Calendario","aui.cal.view":"Ver por","aui.cal.week":"Semana","aui.cal.month":"Mes","aui.cal.prevWeek":"Semana anterior","aui.cal.nextWeek":"Semana siguiente","aui.cal.prevMonth":"Mes anterior","aui.cal.nextMonth":"Mes siguiente","aui.cal.add":"A\xF1adir a este d\xEDa","aui.cal.empty":"Nada previsto","aui.cal.events":{one:"{count} evento",other:"{count} eventos"},"aui.cal.more":"{count} m\xE1s","aui.file.title":"Subir archivos","aui.file.help":"Arrastra o elige en tu dispositivo","aui.file.count":{one:"{count} archivo \xB7 a\xF1ade m\xE1s cuando quieras",other:"{count} archivos \xB7 a\xF1ade m\xE1s cuando quieras"},"aui.file.drop":"Suelta archivos aqu\xED","aui.file.orPick":"o elige en tu dispositivo","aui.file.pick":"Elegir archivos","aui.file.release":"Suelta para subir","aui.file.upTo":"hasta {size}","aui.file.images":"im\xE1genes","aui.file.videos":"v\xEDdeos","aui.file.audio":"audio","aui.file.badType":"{name} no se admite aqu\xED. Env\xEDa {types}.","aui.file.tooBig":"{name} es demasiado grande. El l\xEDmite es {size}.","aui.file.onlyOne":"Aqu\xED solo cabe un archivo. Elige uno cada vez.","aui.file.rejected":{one:"{count} archivo qued\xF3 fuera. Revisa el tipo y el tama\xF1o.",other:"{count} archivos quedaron fuera. Revisa el tipo y el tama\xF1o."},"aui.file.waiting":"En cola","aui.file.uploading":"Subiendo","aui.file.sent":"{sent} de {total}","aui.file.left":{one:"falta {time}",other:"faltan {time}"},"aui.file.done":"Subido","aui.file.failed":"No se subi\xF3","aui.file.open":"Ver: {name}","aui.file.cancel":"Cancelar: {name}","aui.file.remove":"Quitar: {name}","aui.file.retry":"Reintentar: {name}","aui.file.finish":"Listo","aui.file.allDone":"Todo subido","aui.step":"Paso {step} de {total}","aui.perm.label":"Permisos","aui.perm.allowed":"Permitido","aui.perm.notAllowed":"No permitido","aui.perm.waiting":"Esperando\u2026","aui.perm.skip":"Omitir","aui.perm.next":"Continuar","aui.perm.finish":"Finalizar","aui.perm.done":"Completado","aui.perm.allSet":"Todo listo","aui.tag.add":"A\xF1adir\u2026","aui.tag.addMore":"A\xF1adir m\xE1s\u2026","aui.tag.upTo":"Hasta {max} a la vez.","aui.tag.added":"A\xF1adido: {tag}","aui.tag.addedMany":"{count} a\xF1adidos","aui.tag.removed":"Quitado: {tag}","aui.tag.remove":"Quitar: {tag}","aui.lessRoom":"Menos espacio","aui.moreRoom":"M\xE1s espacio","aui.empty":"Vac\xEDo","aui.avatar.more":"{count} m\xE1s","aui.avatar.online":"en l\xEDnea","aui.avatar.away":"ausente","aui.avatar.busy":"ocupado"},fr:{"aui.optional":"Facultatif","aui.clear":"Effacer","aui.showPassword":"Afficher le mot de passe","aui.hidePassword":"Masquer le mot de passe","aui.copy":"Copier","aui.copied":"Copi\xE9","aui.copyCode":"Copier le code","aui.code":"Code","aui.codeRegion":"{label}, code","aui.close":"Fermer","aui.confirm":"Confirmer","aui.cancel":"Annuler","aui.nothingHere":"Rien ici pour l'instant","aui.loading":"Chargement","aui.noValue":"aucune valeur","aui.trend.empty":"Aucune valeur pour l'instant","aui.trend.current":"Actuel","aui.trend.previous":"Pr\xE9c\xE9dent","aui.change.up":"en hausse de {amount}","aui.change.down":"en baisse de {amount}","aui.change.same":"aucun changement","aui.goal.of":"{percent} de l'objectif","aui.goal.name":"Objectif","aui.goal.left":"Encore {amount}","aui.goal.met":"Objectif atteint","aui.goal.over":"{amount} au-dessus de l'objectif","aui.funnel.loss":"Plus grosse perte :","aui.funnel.step":"de {from} \xE0 {to}","aui.funnel.pass":"{percent} passent \xE0 l'\xE9tape suivante","aui.ask.label":"Faire une demande","aui.ask.placeholder":"Que voulez-vous voir ?","aui.ask.send":"Envoyer la demande","aui.ask.thinking":"Demande en cours","aui.ask.review":"Ce qui va changer","aui.ask.becomes":"devient","aui.ask.apply":"Appliquer","aui.ask.discard":"Abandonner","aui.ask.undo":"Annuler","aui.ask.done":"Termin\xE9","aui.ask.nothing":"Rien n'a besoin de changer.","aui.ask.failed":"Cela n'a pas fonctionn\xE9. R\xE9essayez.","aui.dictate":"Dicter","aui.dictate.stop":"Arr\xEAter la dict\xE9e","aui.voice.idle":"Pr\xEAt","aui.voice.listening":"\xC0 l'\xE9coute","aui.voice.thinking":"R\xE9flexion","aui.voice.speaking":"R\xE9ponse","aui.voice.start":"Parler \xE0 l'assistant","aui.voice.stop":"Arr\xEAter l'\xE9coute","aui.voice.hush":"Arr\xEAter la r\xE9ponse","aui.voice.hint":"Touchez et dites ce qu'il vous faut","aui.chat.label":"Conversation","aui.chat.message":"Message","aui.chat.placeholder":"\xC9crivez un message","aui.chat.send":"Envoyer le message","aui.chat.waiting":"En train d'\xE9crire","aui.chat.mine":"Vous :","aui.chat.theirs":"R\xE9ponse :","aui.chat.failed":"Le message n'a pas \xE9t\xE9 envoy\xE9. R\xE9essayez.","aui.day.in":"{name} dans {time}","aui.day.changed":"Nouvel horaire pour {name} : {was} {time}","aui.day.done":"Plus rien aujourd'hui","aui.day.past":"d\xE9j\xE0 pass\xE9","aui.action.retry":"R\xE9essayer","aui.period.choose":"Choisissez un mois","aui.period.prevYear":"Ann\xE9e pr\xE9c\xE9dente","aui.period.nextYear":"Ann\xE9e suivante","aui.period.months":"Mois de {year}","aui.dock.create":"Cr\xE9er","aui.row.actions":"Actions : {name}","aui.call.ringing":"Appel entrant","aui.call.talking":"En communication","aui.call.ended":"Appel termin\xE9","aui.call.declined":"Appel refus\xE9","aui.call.answer":"R\xE9pondre","aui.call.decline":"Refuser","aui.call.hangUp":"Raccrocher","aui.call.mic":"Micro","aui.call.muted":"Coup\xE9","aui.call.mute":"Couper le micro","aui.call.speaker":"Haut-parleur","aui.timed.left":{one:"Il reste {count} seconde",other:"Il reste {count} secondes"},"aui.timed.expired":"Le d\xE9lai est \xE9coul\xE9","aui.range.start":"D\xE9but","aui.range.end":"Fin","aui.range.hour":"{hour} h","aui.order.place":"{n}","aui.order.at":"{name} : {place} sur {total}","aui.order.move":"D\xE9placer {name}, position {place}. Utilisez les fl\xE8ches","aui.scan.hint":"Visez le code","aui.scan.found":"Code lu","aui.scan.type":"Saisir le code","aui.scan.blocked":"L\u2019appareil photo est d\xE9sactiv\xE9 pour cette app","aui.scan.blockedText":"Activez l\u2019appareil photo dans les r\xE9glages de l\u2019appareil.","aui.scan.blockedType":"Activez l\u2019appareil photo dans les r\xE9glages de l\u2019appareil ou saisissez le code.","aui.scan.settings":"Ouvrir les r\xE9glages","aui.post.pinned":"\xC9pingl\xE9","aui.post.like":{one:"J\u2019aime, {count} mention",other:"J\u2019aime, {count} mentions"},"aui.post.comments":{one:"{count} commentaire",other:"{count} commentaires"},"aui.post.copyLink":"Copier le lien","aui.post.linkCopied":"Lien copi\xE9","aui.post.linkFailed":"\xC9chec de la copie","aui.post.noComments":"Aucun commentaire pour l\u2019instant.","aui.post.commentOn":"Commenter {title}","aui.post.write":"\xC9crivez un commentaire","aui.post.writeReply":"\xC9crivez votre r\xE9ponse","aui.post.send":"Envoyer le commentaire","aui.post.sendReply":"Envoyer la r\xE9ponse","aui.post.failed":"Le commentaire n\u2019a pas \xE9t\xE9 envoy\xE9. R\xE9essayez.","aui.post.reply":"R\xE9pondre","aui.post.replyTo":"R\xE9pondre \xE0 {name}","aui.post.replyingTo":"R\xE9ponse \xE0 {name}","aui.post.inReplyTo":"En r\xE9ponse \xE0 {name}","aui.post.cancelReply":"Annuler la r\xE9ponse","aui.post.showReplies":{one:"Voir {count} r\xE9ponse",other:"Voir {count} r\xE9ponses"},"aui.post.hideReplies":{one:"Masquer la r\xE9ponse",other:"Masquer les r\xE9ponses"},"aui.post.delete":"Supprimer votre commentaire","aui.post.deleted":"Commentaire supprim\xE9","aui.post.photos":{one:"{count} photo",other:"{count} photos"},"aui.post.photo":"Photo {n} sur {total}","aui.post.photoOpen":"Ouvrir la photo {n} sur {total} : {name}","aui.post.photoPrev":"Photo pr\xE9c\xE9dente","aui.post.photoNext":"Photo suivante","aui.wallet.cards":"Cartes","aui.wallet.ending":"se terminant par","aui.wallet.expires":"expire","aui.wallet.bill":"Facture en cours","aui.wallet.used":"{percent} du plafond","aui.wallet.free":"{amount} disponibles","aui.share.others":"Autres","aui.share.of":"{amount} sur {total}","aui.flow.in":"Entr\xE9es","aui.flow.out":"Sorties","aui.flow.had":"D\xE9but","aui.flow.has":"Fin","aui.flow.left":"Exc\xE9dent : {name}","aui.flow.short":"D\xE9ficit : {name}","aui.flow.even":"\xC0 l\u2019\xE9quilibre : {name}","aui.flow.leftPart":"{percent} des entr\xE9es","aui.flow.shortPart":"{percent} de sorties en plus que d\u2019entr\xE9es","aui.flow.balance":"Exc\xE9dent ou d\xE9ficit","aui.flow.periods":"P\xE9riodes","aui.flow.prev":"P\xE9riode pr\xE9c\xE9dente","aui.flow.next":"P\xE9riode suivante","aui.flow.more":"Termin\xE9 avec {amount} de plus qu\u2019au d\xE9but.","aui.flow.less":"Termin\xE9 avec {amount} de moins qu\u2019au d\xE9but.","aui.flow.same":"Termin\xE9 avec autant qu\u2019au d\xE9but.","aui.color.label":"Couleur","aui.color.hue":"Teinte","aui.color.light":"Clart\xE9","aui.color.names":"rouge,orange,jaune,citron vert,vert,vert d\u2019eau,cyan,bleu ciel,bleu,violet,magenta,rose","aui.choose":"Choisir\u2026","aui.breadcrumb":"Fil d'Ariane","aui.showMoreCrumbs":{one:"Afficher {count} niveau de plus",other:"Afficher {count} niveaux de plus"},"aui.moreCrumbs":"Autres niveaux","aui.notifications":"Notifications","aui.dismiss":"Ignorer\xA0: {title}","aui.increase":"Augmenter","aui.decrease":"Diminuer","aui.otp.error":"Ce code n'a pas fonctionn\xE9. R\xE9essayez.","aui.otp.errorShort":"Ce code n'a pas fonctionn\xE9","aui.otp.verified":"V\xE9rifi\xE9","aui.otp.label":"Code de v\xE9rification","aui.otp.verifying":"V\xE9rification du code","aui.otp.canResend":"Vous pouvez renvoyer le code","aui.otp.newCode":"Un nouveau code est en route","aui.otp.digits":{one:"{count} chiffre",other:"{count} chiffres"},"aui.otp.characters":{one:"{count} caract\xE8re",other:"{count} caract\xE8res"},"aui.otp.didntGet":"Vous n'avez pas re\xE7u le code\xA0?","aui.otp.resendIn":"Renvoyer dans","aui.otp.resend":"Renvoyer le code","aui.keypad.label":"Pav\xE9 num\xE9rique","aui.keypad.delete":"Effacer","aui.keypad.typed":"{count} chiffres sur {total}","aui.gettingStarted":"Premiers pas","aui.progressDone":"{count} sur {total} termin\xE9s","aui.price.plans":"Forfaits","aui.price.period":"Facturation","aui.price.month":"Mensuel","aui.price.year":"Annuel","aui.price.perMonth":"/mois","aui.price.perMonthLong":"par mois","aui.price.save":"\xC9conomisez {percent}","aui.price.saves":"{amount} d'\xE9conomie","aui.price.billedMonth":"Facturation mensuelle","aui.price.billedYear":"Facturation annuelle","aui.price.seats":"Personnes","aui.price.seatsCount":{one:"{count} personne",other:"{count} personnes"},"aui.price.choose":"Choisir {plan}","aui.price.go":"Voir le forfait {plan}","aui.price.welcome":"Bienvenue dans le forfait {plan}","aui.price.back":"Voir les forfaits","aui.arc.off":"\xC9teint","aui.cal.label":"Calendrier","aui.cal.view":"Afficher par","aui.cal.week":"Semaine","aui.cal.month":"Mois","aui.cal.prevWeek":"Semaine pr\xE9c\xE9dente","aui.cal.nextWeek":"Semaine suivante","aui.cal.prevMonth":"Mois pr\xE9c\xE9dent","aui.cal.nextMonth":"Mois suivant","aui.cal.add":"Ajouter \xE0 ce jour","aui.cal.empty":"Rien de pr\xE9vu","aui.cal.events":{one:"{count} \xE9v\xE9nement",other:"{count} \xE9v\xE9nements"},"aui.cal.more":"{count} de plus","aui.file.title":"Envoyer des fichiers","aui.file.help":"Glissez ou choisissez sur votre appareil","aui.file.count":{one:"{count} fichier \xB7 ajoutez-en quand vous voulez",other:"{count} fichiers \xB7 ajoutez-en quand vous voulez"},"aui.file.drop":"D\xE9posez vos fichiers ici","aui.file.orPick":"ou choisissez sur votre appareil","aui.file.pick":"Choisir des fichiers","aui.file.release":"Rel\xE2chez pour envoyer","aui.file.upTo":"jusqu'\xE0 {size}","aui.file.images":"images","aui.file.videos":"vid\xE9os","aui.file.audio":"audio","aui.file.badType":"{name} n'est pas accept\xE9 ici. Envoyez {types}.","aui.file.tooBig":"{name} est trop lourd. La limite est de {size}.","aui.file.onlyOne":"Un seul fichier tient ici. Choisissez-en un \xE0 la fois.","aui.file.rejected":{one:"{count} fichier a \xE9t\xE9 \xE9cart\xE9. V\xE9rifiez son type et sa taille.",other:"{count} fichiers ont \xE9t\xE9 \xE9cart\xE9s. V\xE9rifiez leur type et leur taille."},"aui.file.waiting":"En attente","aui.file.uploading":"Envoi en cours","aui.file.sent":"{sent} sur {total}","aui.file.left":{one:"reste {time}",other:"restent {time}"},"aui.file.done":"Envoy\xE9","aui.file.failed":"Non envoy\xE9","aui.file.open":"Voir : {name}","aui.file.cancel":"Annuler : {name}","aui.file.remove":"Retirer : {name}","aui.file.retry":"R\xE9essayer : {name}","aui.file.finish":"Terminer","aui.file.allDone":"Tout est envoy\xE9","aui.step":"\xC9tape {step} sur {total}","aui.perm.label":"Autorisations","aui.perm.allowed":"Autoris\xE9","aui.perm.notAllowed":"Non autoris\xE9","aui.perm.waiting":"En attente\u2026","aui.perm.skip":"Passer","aui.perm.next":"Continuer","aui.perm.finish":"Terminer","aui.perm.done":"Termin\xE9","aui.perm.allSet":"Tout est pr\xEAt","aui.tag.add":"Ajouter\u2026","aui.tag.addMore":"Ajouter encore\u2026","aui.tag.upTo":"{max} \xE0 la fois au maximum.","aui.tag.added":"Ajout\xE9\xA0: {tag}","aui.tag.addedMany":"{count} ajout\xE9s","aui.tag.removed":"Retir\xE9\xA0: {tag}","aui.tag.remove":"Retirer\xA0: {tag}","aui.lessRoom":"Moins de place","aui.moreRoom":"Plus de place","aui.empty":"Vide","aui.avatar.more":"{count} de plus","aui.avatar.online":"en ligne","aui.avatar.away":"absent","aui.avatar.busy":"occup\xE9"},de:{"aui.optional":"Optional","aui.clear":"L\xF6schen","aui.showPassword":"Passwort anzeigen","aui.hidePassword":"Passwort verbergen","aui.copy":"Kopieren","aui.copied":"Kopiert","aui.copyCode":"Code kopieren","aui.code":"Code","aui.codeRegion":"{label}, Code","aui.close":"Schlie\xDFen","aui.confirm":"Best\xE4tigen","aui.cancel":"Abbrechen","aui.nothingHere":"Hier ist noch nichts","aui.loading":"Wird geladen","aui.noValue":"kein Wert","aui.trend.empty":"Noch keine Werte","aui.trend.current":"Aktuell","aui.trend.previous":"Vorher","aui.change.up":"um {amount} gestiegen","aui.change.down":"um {amount} gesunken","aui.change.same":"unver\xE4ndert","aui.goal.of":"{percent} des Ziels","aui.goal.name":"Ziel","aui.goal.left":"Noch {amount}","aui.goal.met":"Ziel erreicht","aui.goal.over":"{amount} \xFCber dem Ziel","aui.funnel.loss":"Gr\xF6\xDFter Verlust:","aui.funnel.step":"von {from} zu {to}","aui.funnel.pass":"{percent} kommen in die n\xE4chste Phase","aui.ask.label":"Anfrage stellen","aui.ask.placeholder":"Was m\xF6chten Sie sehen?","aui.ask.send":"Anfrage senden","aui.ask.thinking":"Anfrage wird bearbeitet","aui.ask.review":"Das \xE4ndert sich","aui.ask.becomes":"wird zu","aui.ask.apply":"Anwenden","aui.ask.discard":"Verwerfen","aui.ask.undo":"R\xFCckg\xE4ngig","aui.ask.done":"Fertig","aui.ask.nothing":"Es muss nichts ge\xE4ndert werden.","aui.ask.failed":"Das hat nicht geklappt. Versuchen Sie es noch einmal.","aui.dictate":"Diktieren","aui.dictate.stop":"Diktat beenden","aui.voice.idle":"Bereit","aui.voice.listening":"H\xF6rt zu","aui.voice.thinking":"Denkt nach","aui.voice.speaking":"Spricht","aui.voice.start":"Mit dem Assistenten sprechen","aui.voice.stop":"Zuh\xF6ren beenden","aui.voice.hush":"Antwort stoppen","aui.voice.hint":"Tippen und sagen, was Sie brauchen","aui.chat.label":"Unterhaltung","aui.chat.message":"Nachricht","aui.chat.placeholder":"Nachricht schreiben","aui.chat.send":"Nachricht senden","aui.chat.waiting":"Schreibt","aui.chat.mine":"Sie:","aui.chat.theirs":"Antwort:","aui.chat.failed":"Die Nachricht wurde nicht gesendet. Versuchen Sie es noch einmal.","aui.day.in":"{name} in {time}","aui.day.changed":"{name} ge\xE4ndert: {was} {time}","aui.day.done":"Heute nichts mehr","aui.day.past":"schon vorbei","aui.action.retry":"Erneut versuchen","aui.period.choose":"Monat w\xE4hlen","aui.period.prevYear":"Vorheriges Jahr","aui.period.nextYear":"N\xE4chstes Jahr","aui.period.months":"Monate {year}","aui.dock.create":"Erstellen","aui.row.actions":"Aktionen: {name}","aui.call.ringing":"Klingelt","aui.call.talking":"Im Gespr\xE4ch","aui.call.ended":"Anruf beendet","aui.call.declined":"Anruf abgelehnt","aui.call.answer":"Annehmen","aui.call.decline":"Ablehnen","aui.call.hangUp":"Auflegen","aui.call.mic":"Mikrofon","aui.call.muted":"Stumm","aui.call.mute":"Mikrofon stummschalten","aui.call.speaker":"Lautsprecher","aui.timed.left":{one:"Noch {count} Sekunde",other:"Noch {count} Sekunden"},"aui.timed.expired":"Die Zeit ist abgelaufen","aui.range.start":"Beginn","aui.range.end":"Ende","aui.range.hour":"{hour}","aui.order.place":"{n}.","aui.order.at":"{name}: {place} von {total}","aui.order.move":"{name} verschieben, Position {place}. Mit den Pfeiltasten","aui.scan.hint":"Auf den Code richten","aui.scan.found":"Code gelesen","aui.scan.type":"Code eingeben","aui.scan.blocked":"Die Kamera ist f\xFCr diese App ausgeschaltet","aui.scan.blockedText":"Schalte die Kamera in den Ger\xE4teeinstellungen ein.","aui.scan.blockedType":"Schalte die Kamera in den Ger\xE4teeinstellungen ein oder gib den Code ein.","aui.scan.settings":"Einstellungen \xF6ffnen","aui.post.pinned":"Angeheftet","aui.post.like":{one:"Gef\xE4llt mir, {count} Person",other:"Gef\xE4llt mir, {count} Personen"},"aui.post.comments":{one:"{count} Kommentar",other:"{count} Kommentare"},"aui.post.copyLink":"Link kopieren","aui.post.linkCopied":"Link kopiert","aui.post.linkFailed":"Nicht kopiert","aui.post.noComments":"Noch keine Kommentare.","aui.post.commentOn":"{title} kommentieren","aui.post.write":"Kommentar schreiben","aui.post.writeReply":"Antwort schreiben","aui.post.send":"Kommentar senden","aui.post.sendReply":"Antwort senden","aui.post.failed":"Der Kommentar wurde nicht gesendet. Versuche es erneut.","aui.post.reply":"Antworten","aui.post.replyTo":"{name} antworten","aui.post.replyingTo":"Antwort an {name}","aui.post.inReplyTo":"Als Antwort an {name}","aui.post.cancelReply":"Antwort abbrechen","aui.post.showReplies":{one:"{count} Antwort zeigen",other:"{count} Antworten zeigen"},"aui.post.hideReplies":{one:"Antwort ausblenden",other:"Antworten ausblenden"},"aui.post.delete":"Deinen Kommentar l\xF6schen","aui.post.deleted":"Kommentar gel\xF6scht","aui.post.photos":{one:"{count} Foto",other:"{count} Fotos"},"aui.post.photo":"Foto {n} von {total}","aui.post.photoOpen":"Foto {n} von {total} \xF6ffnen: {name}","aui.post.photoPrev":"Vorheriges Foto","aui.post.photoNext":"N\xE4chstes Foto","aui.wallet.cards":"Karten","aui.wallet.ending":"endet auf","aui.wallet.expires":"g\xFCltig bis","aui.wallet.bill":"Aktuelle Abrechnung","aui.wallet.used":"{percent} des Limits","aui.wallet.free":"{amount} verf\xFCgbar","aui.share.others":"Sonstiges","aui.share.of":"{amount} von {total}","aui.flow.in":"Eingang","aui.flow.out":"Ausgang","aui.flow.had":"Anfang","aui.flow.has":"Ende","aui.flow.left":"\xDCberschuss: {name}","aui.flow.short":"Fehlbetrag: {name}","aui.flow.even":"Ausgeglichen: {name}","aui.flow.leftPart":"{percent} der Eing\xE4nge","aui.flow.shortPart":"{percent} mehr Ausg\xE4nge als Eing\xE4nge","aui.flow.balance":"\xDCberschuss oder Fehlbetrag","aui.flow.periods":"Zeitr\xE4ume","aui.flow.prev":"Vorheriger Zeitraum","aui.flow.next":"N\xE4chster Zeitraum","aui.flow.more":"Am Ende {amount} mehr als am Anfang.","aui.flow.less":"Am Ende {amount} weniger als am Anfang.","aui.flow.same":"Am Ende so viel wie am Anfang.","aui.color.label":"Farbe","aui.color.hue":"Farbton","aui.color.light":"Helligkeit","aui.color.names":"Rot,Orange,Gelb,Limette,Gr\xFCn,Mint,Cyan,Himmelblau,Blau,Violett,Magenta,Rosa","aui.choose":"Ausw\xE4hlen\u2026","aui.breadcrumb":"Pfad","aui.showMoreCrumbs":{one:"{count} weitere Ebene anzeigen",other:"{count} weitere Ebenen anzeigen"},"aui.moreCrumbs":"Weitere Ebenen","aui.notifications":"Mitteilungen","aui.dismiss":"Schlie\xDFen: {title}","aui.increase":"Erh\xF6hen","aui.decrease":"Verringern","aui.otp.error":"Dieser Code hat nicht funktioniert. Versuch es noch einmal.","aui.otp.errorShort":"Dieser Code hat nicht funktioniert","aui.otp.verified":"Best\xE4tigt","aui.otp.label":"Best\xE4tigungscode","aui.otp.verifying":"Code wird gepr\xFCft","aui.otp.canResend":"Du kannst den Code jetzt erneut senden","aui.otp.newCode":"Ein neuer Code ist unterwegs","aui.otp.digits":{one:"{count} Ziffer",other:"{count} Ziffern"},"aui.otp.characters":{one:"{count} Zeichen",other:"{count} Zeichen"},"aui.otp.didntGet":"Keinen Code erhalten?","aui.otp.resendIn":"Erneut senden in","aui.otp.resend":"Code erneut senden","aui.keypad.label":"Ziffernblock","aui.keypad.delete":"L\xF6schen","aui.keypad.typed":"{count} von {total} Ziffern","aui.gettingStarted":"Erste Schritte","aui.progressDone":"{count} von {total} erledigt","aui.price.plans":"Tarife","aui.price.period":"Abrechnung","aui.price.month":"Monatlich","aui.price.year":"J\xE4hrlich","aui.price.perMonth":"/Monat","aui.price.perMonthLong":"pro Monat","aui.price.save":"{percent} sparen","aui.price.saves":"{amount} gespart","aui.price.billedMonth":"Monatliche Abrechnung","aui.price.billedYear":"J\xE4hrliche Abrechnung","aui.price.seats":"Personen","aui.price.seatsCount":{one:"{count} Person",other:"{count} Personen"},"aui.price.choose":"{plan} w\xE4hlen","aui.price.go":"Tarif {plan} ansehen","aui.price.welcome":"Willkommen im Tarif {plan}","aui.price.back":"Tarife ansehen","aui.arc.off":"Aus","aui.cal.label":"Kalender","aui.cal.view":"Ansicht","aui.cal.week":"Woche","aui.cal.month":"Monat","aui.cal.prevWeek":"Vorherige Woche","aui.cal.nextWeek":"N\xE4chste Woche","aui.cal.prevMonth":"Vorheriger Monat","aui.cal.nextMonth":"N\xE4chster Monat","aui.cal.add":"An diesem Tag hinzuf\xFCgen","aui.cal.empty":"Nichts geplant","aui.cal.events":{one:"{count} Termin",other:"{count} Termine"},"aui.cal.more":{one:"{count} weiterer",other:"{count} weitere"},"aui.file.title":"Dateien hochladen","aui.file.help":"Hierher ziehen oder auf dem Ger\xE4t ausw\xE4hlen","aui.file.count":{one:"{count} Datei \xB7 jederzeit weitere hinzuf\xFCgen",other:"{count} Dateien \xB7 jederzeit weitere hinzuf\xFCgen"},"aui.file.drop":"Dateien hier ablegen","aui.file.orPick":"oder auf dem Ger\xE4t ausw\xE4hlen","aui.file.pick":"Dateien ausw\xE4hlen","aui.file.release":"Zum Hochladen loslassen","aui.file.upTo":"bis {size}","aui.file.images":"Bilder","aui.file.videos":"Videos","aui.file.audio":"Audio","aui.file.badType":"{name} passt hier nicht. Erlaubt: {types}.","aui.file.tooBig":"{name} ist zu gro\xDF. Die Grenze liegt bei {size}.","aui.file.onlyOne":"Hier passt nur eine Datei. W\xE4hle eine nach der anderen.","aui.file.rejected":{one:"{count} Datei wurde ausgelassen. Pr\xFCfe Typ und Gr\xF6\xDFe.",other:"{count} Dateien wurden ausgelassen. Pr\xFCfe Typ und Gr\xF6\xDFe."},"aui.file.waiting":"Wartet","aui.file.uploading":"Wird hochgeladen","aui.file.sent":"{sent} von {total}","aui.file.left":"noch {time}","aui.file.done":"Hochgeladen","aui.file.failed":"Nicht hochgeladen","aui.file.open":"Ansehen: {name}","aui.file.cancel":"Abbrechen: {name}","aui.file.remove":"Entfernen: {name}","aui.file.retry":"Erneut versuchen: {name}","aui.file.finish":"Fertig","aui.file.allDone":"Alles hochgeladen","aui.step":"Schritt {step} von {total}","aui.perm.label":"Berechtigungen","aui.perm.allowed":"Erlaubt","aui.perm.notAllowed":"Nicht erlaubt","aui.perm.waiting":"Warten\u2026","aui.perm.skip":"\xDCberspringen","aui.perm.next":"Weiter","aui.perm.finish":"Fertigstellen","aui.perm.done":"Abgeschlossen","aui.perm.allSet":"Alles bereit","aui.tag.add":"Hinzuf\xFCgen\u2026","aui.tag.addMore":"Weitere hinzuf\xFCgen\u2026","aui.tag.upTo":"H\xF6chstens {max} auf einmal.","aui.tag.added":"Hinzugef\xFCgt: {tag}","aui.tag.addedMany":"{count} hinzugef\xFCgt","aui.tag.removed":"Entfernt: {tag}","aui.tag.remove":"Entfernen: {tag}","aui.lessRoom":"Weniger Platz","aui.moreRoom":"Mehr Platz","aui.empty":"Leer","aui.avatar.more":"{count} weitere","aui.avatar.online":"online","aui.avatar.away":"abwesend","aui.avatar.busy":"besch\xE4ftigt"},it:{"aui.optional":"Facoltativo","aui.clear":"Cancella","aui.showPassword":"Mostra password","aui.hidePassword":"Nascondi password","aui.copy":"Copia","aui.copied":"Copiato","aui.copyCode":"Copia codice","aui.code":"Codice","aui.codeRegion":"{label}, codice","aui.close":"Chiudi","aui.confirm":"Conferma","aui.cancel":"Annulla","aui.nothingHere":"Qui non c'\xE8 ancora niente","aui.loading":"Caricamento","aui.noValue":"nessun valore","aui.trend.empty":"Non ci sono ancora valori","aui.trend.current":"Attuale","aui.trend.previous":"Precedente","aui.change.up":"in aumento di {amount}","aui.change.down":"in calo di {amount}","aui.change.same":"invariato","aui.goal.of":"{percent} dell'obiettivo","aui.goal.name":"Obiettivo","aui.goal.left":{one:"Manca {amount}",other:"Mancano {amount}"},"aui.goal.met":"Obiettivo raggiunto","aui.goal.over":"{amount} oltre l'obiettivo","aui.funnel.loss":"Perdita maggiore:","aui.funnel.step":"da {from} a {to}","aui.funnel.pass":"Il {percent} passa alla fase successiva","aui.ask.label":"Fai una richiesta","aui.ask.placeholder":"Che cosa vuoi vedere?","aui.ask.send":"Invia richiesta","aui.ask.thinking":"Richiesta in corso","aui.ask.review":"Che cosa cambia","aui.ask.becomes":"diventa","aui.ask.apply":"Applica","aui.ask.discard":"Scarta","aui.ask.undo":"Annulla","aui.ask.done":"Fatto","aui.ask.nothing":"Non serve cambiare niente.","aui.ask.failed":"Non ha funzionato. Riprova.","aui.dictate":"Detta","aui.dictate.stop":"Interrompi la dettatura","aui.voice.idle":"Pronto","aui.voice.listening":"In ascolto","aui.voice.thinking":"In elaborazione","aui.voice.speaking":"Risposta","aui.voice.start":"Parla con l'assistente","aui.voice.stop":"Interrompi l'ascolto","aui.voice.hush":"Interrompi la risposta","aui.voice.hint":"Tocca e di' che cosa ti serve","aui.chat.label":"Conversazione","aui.chat.message":"Messaggio","aui.chat.placeholder":"Scrivi un messaggio","aui.chat.send":"Invia messaggio","aui.chat.waiting":"Sta scrivendo","aui.chat.mine":"Tu:","aui.chat.theirs":"Risposta:","aui.chat.failed":"Il messaggio non \xE8 stato inviato. Riprova.","aui.day.in":"{name} tra {time}","aui.day.changed":"Nuovo orario per {name}: {was} {time}","aui.day.done":"Nient'altro per oggi","aui.day.past":"gi\xE0 passato","aui.action.retry":"Riprova","aui.period.choose":"Scegli il mese","aui.period.prevYear":"Anno precedente","aui.period.nextYear":"Anno successivo","aui.period.months":"Mesi del {year}","aui.dock.create":"Crea","aui.row.actions":"Azioni: {name}","aui.call.ringing":"In arrivo","aui.call.talking":"In chiamata","aui.call.ended":"Chiamata terminata","aui.call.declined":"Chiamata rifiutata","aui.call.answer":"Rispondi","aui.call.decline":"Rifiuta","aui.call.hangUp":"Riaggancia","aui.call.mic":"Microfono","aui.call.muted":"Muto","aui.call.mute":"Disattiva il microfono","aui.call.speaker":"Vivavoce","aui.timed.left":{one:"Manca {count} secondo",other:"Mancano {count} secondi"},"aui.timed.expired":"Il tempo \xE8 scaduto","aui.range.start":"Inizio","aui.range.end":"Fine","aui.range.hour":"{hour}","aui.order.place":"{n}\xBA","aui.order.at":"{name}: {place} di {total}","aui.order.move":"Sposta {name}, posizione {place}. Usa le frecce","aui.scan.hint":"Inquadra il codice","aui.scan.found":"Codice letto","aui.scan.type":"Digita il codice","aui.scan.blocked":"La fotocamera \xE8 disattivata per questa app","aui.scan.blockedText":"Attiva la fotocamera nelle impostazioni del dispositivo.","aui.scan.blockedType":"Attiva la fotocamera nelle impostazioni del dispositivo o digita il codice.","aui.scan.settings":"Apri impostazioni","aui.post.pinned":"Fissato","aui.post.like":{one:"Mi piace, {count} persona",other:"Mi piace, {count} persone"},"aui.post.comments":{one:"{count} commento",other:"{count} commenti"},"aui.post.copyLink":"Copia link","aui.post.linkCopied":"Link copiato","aui.post.linkFailed":"Non copiato","aui.post.noComments":"Ancora nessun commento.","aui.post.commentOn":"Commenta {title}","aui.post.write":"Scrivi un commento","aui.post.writeReply":"Scrivi la risposta","aui.post.send":"Invia commento","aui.post.sendReply":"Invia risposta","aui.post.failed":"Il commento non \xE8 stato inviato. Riprova.","aui.post.reply":"Rispondi","aui.post.replyTo":"Rispondi a {name}","aui.post.replyingTo":"Risposta a {name}","aui.post.inReplyTo":"In risposta a {name}","aui.post.cancelReply":"Annulla la risposta","aui.post.showReplies":{one:"Mostra {count} risposta",other:"Mostra {count} risposte"},"aui.post.hideReplies":{one:"Nascondi risposta",other:"Nascondi risposte"},"aui.post.delete":"Elimina il tuo commento","aui.post.deleted":"Commento eliminato","aui.post.photos":{one:"{count} foto",other:"{count} foto"},"aui.post.photo":"Foto {n} di {total}","aui.post.photoOpen":"Apri la foto {n} di {total}: {name}","aui.post.photoPrev":"Foto precedente","aui.post.photoNext":"Foto successiva","aui.wallet.cards":"Carte","aui.wallet.ending":"che termina con","aui.wallet.expires":"scade","aui.wallet.bill":"Estratto conto attuale","aui.wallet.used":"{percent} del limite","aui.wallet.free":"{amount} disponibili","aui.share.others":"Altro","aui.share.of":"{amount} di {total}","aui.flow.in":"Entrate","aui.flow.out":"Uscite","aui.flow.had":"Inizio","aui.flow.has":"Fine","aui.flow.left":"Avanzo: {name}","aui.flow.short":"Disavanzo: {name}","aui.flow.even":"In pari: {name}","aui.flow.leftPart":"{percent} delle entrate","aui.flow.shortPart":"{percent} di uscite in pi\xF9 delle entrate","aui.flow.balance":"Avanzo o disavanzo","aui.flow.periods":"Periodi","aui.flow.prev":"Periodo precedente","aui.flow.next":"Periodo successivo","aui.flow.more":"Finito con {amount} in pi\xF9 rispetto all\u2019inizio.","aui.flow.less":"Finito con {amount} in meno rispetto all\u2019inizio.","aui.flow.same":"Finito con lo stesso importo dell\u2019inizio.","aui.color.label":"Colore","aui.color.hue":"Tonalit\xE0","aui.color.light":"Luminosit\xE0","aui.color.names":"rosso,arancione,giallo,lime,verde,verde acqua,ciano,celeste,blu,viola,magenta,rosa","aui.choose":"Scegli\u2026","aui.breadcrumb":"Percorso","aui.showMoreCrumbs":{one:"Mostra {count} altro livello",other:"Mostra altri {count} livelli"},"aui.moreCrumbs":"Altri livelli","aui.notifications":"Notifiche","aui.dismiss":"Ignora: {title}","aui.increase":"Aumenta","aui.decrease":"Diminuisci","aui.otp.error":"Il codice non ha funzionato. Riprova.","aui.otp.errorShort":"Il codice non ha funzionato","aui.otp.verified":"Verificato","aui.otp.label":"Codice di verifica","aui.otp.verifying":"Verifica del codice in corso","aui.otp.canResend":"Ora puoi inviare di nuovo il codice","aui.otp.newCode":"Un nuovo codice \xE8 in arrivo","aui.otp.digits":{one:"{count} cifra",other:"{count} cifre"},"aui.otp.characters":{one:"{count} carattere",other:"{count} caratteri"},"aui.otp.didntGet":"Non hai ricevuto il codice?","aui.otp.resendIn":"Invia di nuovo tra","aui.otp.resend":"Invia di nuovo il codice","aui.keypad.label":"Tastierino numerico","aui.keypad.delete":"Cancella","aui.keypad.typed":"{count} cifre su {total}","aui.gettingStarted":"Primi passi","aui.progressDone":"{count} di {total} completati","aui.price.plans":"Piani","aui.price.period":"Fatturazione","aui.price.month":"Mensile","aui.price.year":"Annuale","aui.price.perMonth":"/mese","aui.price.perMonthLong":"al mese","aui.price.save":"Risparmia {percent}","aui.price.saves":"risparmi {amount}","aui.price.billedMonth":"Fatturazione mensile","aui.price.billedYear":"Fatturazione annuale","aui.price.seats":"Persone","aui.price.seatsCount":{one:"{count} persona",other:"{count} persone"},"aui.price.choose":"Scegli {plan}","aui.price.go":"Vedi il piano {plan}","aui.price.welcome":"Ti diamo il benvenuto nel piano {plan}","aui.price.back":"Vedi i piani","aui.arc.off":"Spento","aui.cal.label":"Calendario","aui.cal.view":"Vedi per","aui.cal.week":"Settimana","aui.cal.month":"Mese","aui.cal.prevWeek":"Settimana precedente","aui.cal.nextWeek":"Settimana successiva","aui.cal.prevMonth":"Mese precedente","aui.cal.nextMonth":"Mese successivo","aui.cal.add":"Aggiungi a questo giorno","aui.cal.empty":"Niente in programma","aui.cal.events":{one:"{count} evento",other:"{count} eventi"},"aui.cal.more":{one:"un altro",other:"altri {count}"},"aui.file.title":"Carica file","aui.file.help":"Trascina o scegli dal dispositivo","aui.file.count":{one:"{count} file \xB7 aggiungine altri quando vuoi",other:"{count} file \xB7 aggiungine altri quando vuoi"},"aui.file.drop":"Rilascia i file qui","aui.file.orPick":"o scegli dal dispositivo","aui.file.pick":"Scegli i file","aui.file.release":"Rilascia per caricare","aui.file.upTo":"fino a {size}","aui.file.images":"immagini","aui.file.videos":"video","aui.file.audio":"audio","aui.file.badType":"{name} non va bene qui. Invia {types}.","aui.file.tooBig":"{name} \xE8 troppo grande. Il limite \xE8 {size}.","aui.file.onlyOne":"Qui ci sta un solo file. Scegline uno alla volta.","aui.file.rejected":{one:"{count} file \xE8 rimasto fuori. Controlla tipo e dimensione.",other:"{count} file sono rimasti fuori. Controlla tipo e dimensione."},"aui.file.waiting":"In coda","aui.file.uploading":"Caricamento","aui.file.sent":"{sent} di {total}","aui.file.left":{one:"manca {time}",other:"mancano {time}"},"aui.file.done":"Caricato","aui.file.failed":"Non caricato","aui.file.open":"Vedi: {name}","aui.file.cancel":"Annulla: {name}","aui.file.remove":"Rimuovi: {name}","aui.file.retry":"Riprova: {name}","aui.file.finish":"Fine","aui.file.allDone":"Tutto caricato","aui.step":"Passaggio {step} di {total}","aui.perm.label":"Autorizzazioni","aui.perm.allowed":"Consentito","aui.perm.notAllowed":"Non consentito","aui.perm.waiting":"In attesa\u2026","aui.perm.skip":"Salta","aui.perm.next":"Continua","aui.perm.finish":"Fine","aui.perm.done":"Completato","aui.perm.allSet":"Tutto pronto","aui.tag.add":"Aggiungi\u2026","aui.tag.addMore":"Aggiungi altri\u2026","aui.tag.upTo":"Al massimo {max} alla volta.","aui.tag.added":"Aggiunto: {tag}","aui.tag.addedMany":"{count} aggiunti","aui.tag.removed":"Rimosso: {tag}","aui.tag.remove":"Rimuovi: {tag}","aui.lessRoom":"Meno spazio","aui.moreRoom":"Pi\xF9 spazio","aui.empty":"Vuoto","aui.avatar.more":"altri {count}","aui.avatar.online":"online","aui.avatar.away":"assente","aui.avatar.busy":"occupato"}},cn={"pt-BR":{Space:"Espa\xE7o",Command:"Command",Control:"Control",Option:"Option",Return:"Return",Escape:"Escape",Delete:"Delete","Forward delete":"Delete para a frente","Up arrow":"Seta para cima","Down arrow":"Seta para baixo","Left arrow":"Seta para a esquerda","Right arrow":"Seta para a direita","Page up":"Page up","Page down":"Page down"},es:{Shift:"May\xFAs",Enter:"Intro",Space:"Espacio",Backspace:"Retroceso",Del:"Supr",Home:"Inicio",End:"Fin",PgUp:"Re P\xE1g",PgDn:"Av P\xE1g",Command:"Comando",Control:"Control",Option:"Opci\xF3n",Return:"Retorno",Escape:"Escape",Delete:"Suprimir","Forward delete":"Suprimir hacia delante","Up arrow":"Flecha arriba","Down arrow":"Flecha abajo","Left arrow":"Flecha izquierda","Right arrow":"Flecha derecha","Page up":"Retroceder p\xE1gina","Page down":"Avanzar p\xE1gina"},fr:{Shift:"Maj",Enter:"Entr\xE9e",Esc:"\xC9chap",Space:"Espace",Backspace:"Retour arri\xE8re",Del:"Suppr",Home:"D\xE9but",End:"Fin",PgUp:"Pg pr\xE9c",PgDn:"Pg suiv",Command:"Commande",Control:"Contr\xF4le",Option:"Option",Return:"Retour",Escape:"\xC9chappement",Delete:"Supprimer","Forward delete":"Supprimer vers l'avant","Up arrow":"Fl\xE8che vers le haut","Down arrow":"Fl\xE8che vers le bas","Left arrow":"Fl\xE8che vers la gauche","Right arrow":"Fl\xE8che vers la droite","Page up":"Page pr\xE9c\xE9dente","Page down":"Page suivante"},de:{Ctrl:"Strg",Shift:"Umschalt",Space:"Leertaste",Backspace:"R\xFCcktaste",Del:"Entf",Home:"Pos1",End:"Ende",PgUp:"Bild\u2191",PgDn:"Bild\u2193",Command:"Befehl",Control:"Steuerung",Option:"Wahl",Return:"Zeilenschalter",Escape:"Escape",Delete:"L\xF6schen","Forward delete":"Entfernen","Up arrow":"Pfeil nach oben","Down arrow":"Pfeil nach unten","Left arrow":"Pfeil nach links","Right arrow":"Pfeil nach rechts","Page up":"Bild auf","Page down":"Bild ab"},it:{Shift:"Maiusc",Enter:"Invio",Space:"Spazio",Del:"Canc",Home:"Inizio",End:"Fine",PgUp:"Pag\u2191",PgDn:"Pag\u2193",Command:"Comando",Control:"Controllo",Option:"Opzione",Return:"Invio",Escape:"Esc",Delete:"Elimina","Forward delete":"Canc","Up arrow":"Freccia su","Down arrow":"Freccia gi\xF9","Left arrow":"Freccia sinistra","Right arrow":"Freccia destra","Page up":"Pagina su","Page down":"Pagina gi\xF9"}},Ru=new Set(["ar","he","fa","ur"]),ln="en",Ga=null,go=new Set,un=typeof document>"u",Ir=null,Dr=()=>Ir??(Ir=(0,Ni.createContext)(null));function si(e){if(!e)return null;let t=String(e).replace("_","-").toLowerCase(),a=Object.keys(ki);return a.find(i=>i.toLowerCase()===t)??a.find(i=>i.toLowerCase().split("-")[0]===t.split("-")[0])??null}function Ke(){if(un){let a=null;try{a=(0,Ni.useContext)(Dr())}catch{}return a??Ga??ln}if(Ga)return Ga;let e=document.documentElement.lang,t=typeof navigator<"u"?navigator.language:"";return si(e)??si(t)??ln}function pn(e){let t=si(e);return!t||t===Ga?Ke():(Ga=t,go.forEach(a=>a()),Ga)}function mn(){return Object.keys(ki)}function fn(e,t,a){ki[e]={...ki[e]??{},...t},a&&(cn[e]={...cn[e]??{},...a}),go.forEach(i=>i())}function Gt(e=Ke()){return Ru.has(String(e).toLowerCase().split("-")[0])}function x(e,t){let a=Ke(),i=ki[a]?.[e]??ki[ln][e];if(i==null)return e;if(typeof i=="object"){let o="other";try{o=new Intl.PluralRules(a).select(Number(t?.count))}catch{}i=i[o]??i.other??""}return t?i.replace(/\{(\w+)\}/g,(o,n)=>{let r=t[n];return r==null?o:n==="count"&&typeof r=="number"?ye(r):String(r)}):i}function hn(e){return cn[Ke()]?.[e]??e}function ye(e,t){try{return new Intl.NumberFormat(Ke(),t).format(e)}catch{return String(e)}}var zu=e=>(go.add(e),()=>go.delete(e));function re(){return(0,Ni.useSyncExternalStore)(zu,Ke,Ke)}function gn({locale:e,children:t,...a}){let i=si(e);!un&&i&&i!==Ga&&(Ga=i);let o=re(),n=un&&i?i:o,r=Dr().Provider;return(0,dn.jsx)(r,{value:n,children:(0,dn.jsx)("div",{lang:n,dir:Gt(n)?"rtl":"ltr",style:{display:"contents"},...a,children:t},n)})}var $a=F(le(),1),rt=F(U(),1);function Ui({name:e,src:t,size:a=32,shape:i,status:o,kind:n="person",seed:r,color:s,working:c,className:u,style:l,...d}){let[p,m]=(0,$a.useState)(null),[f,g]=(0,$a.useState)(null),h=n==="agent",b=Or.includes(a)?a:32,y=i==="circle"||i==="square"?i:h?"square":"circle",T=(r??e??"").trim(),w=!!t&&p!==t,E=w&&f===t,L=e?.trim(),_=d["aria-label"]??(L?o&&Br[o]?`${L}, ${x("aui.avatar."+o)}`:L:void 0);return(0,rt.jsxs)(rt.Fragment,{children:[(0,rt.jsx)("style",{href:"ui-avatar-clean",precedence:"default",children:qr}),(0,rt.jsxs)("span",{className:["ui-avtc",u].filter(Boolean).join(" "),"data-size":b,"data-shape":y,"data-kind":h?"agent":"person","data-hue":h||!T?void 0:Iu(T),"data-ready":E?"":void 0,"data-working":h&&c?"":void 0,role:_?"img":void 0,"aria-label":_,"aria-hidden":_?void 0:!0,style:h&&s?{"--ui-avtc-mark":s,...l}:l,...d,children:[(0,rt.jsxs)("span",{className:"ui-avtc__face",children:[h?(0,rt.jsx)($u,{cells:qu(T||"agent")}):(0,rt.jsx)(Hu,{name:e??""}),w&&(0,rt.jsx)("img",{className:"ui-avtc__img",src:t,alt:"",loading:"lazy",decoding:"async",draggable:!1,onLoad:()=>g(t),onError:()=>m(t),ref:N=>{N?.complete&&N.naturalWidth>0&&g(t)}})]}),o&&Br[o]&&(0,rt.jsx)("span",{className:"ui-avtc__status","data-status":o,"aria-hidden":"true"})]})]})}function Pu({max:e=4,size:t=32,total:a,className:i,children:o,...n}){let r=$a.Children.toArray(o).filter($a.isValidElement),s=Or.includes(t)?t:32,c=Math.max(1,Math.floor(Number.isFinite(e)?e:4)),u=Math.max(r.length,Math.floor(Number.isFinite(a)?a:0)),l=r.slice(0,c),d=u-l.length,p=l[l.length-1]?.props.shape??(l[l.length-1]?.props.kind==="agent"?"square":"circle");return(0,rt.jsxs)(rt.Fragment,{children:[(0,rt.jsx)("style",{href:"ui-avatar-clean",precedence:"default",children:qr}),(0,rt.jsxs)("div",{role:"group",className:["ui-avtc__group",i].filter(Boolean).join(" "),"data-size":s,...n,children:[l.map(m=>m.type===Ui||typeof m.type=="object"?(0,$a.cloneElement)(m,{size:s}):m),d>0&&(0,rt.jsx)("span",{className:"ui-avtc__more","data-shape":p,role:"img","aria-label":x("aui.avatar.more",{count:d}),children:d>99?"99+":`+${d}`})]})]})}var Or=[20,24,32,40],Br={online:"online",away:"away",busy:"busy"},Iu=e=>{let t=7;for(let a of e)t=t*31+a.codePointAt(0)>>>0;return String(t%8)},bo,Fr=e=>{if(bo===void 0){let t=Intl.Segmenter;bo=t?new t(void 0,{granularity:"grapheme"}):null}return bo?Array.from(bo.segment(e),t=>t.segment):Array.from(e)},Hr=/[\p{L}\p{N}]/u,Du=/\p{Extended_Pictographic}|\p{Regional_Indicator}/u,Bu=/^(jr|sr|ii|iii|iv|vi|phd|md|esq)\.?$/i;function Fu(e){let t=e.trim().split(/\s+/).filter(Boolean);if(!t.length)return"";let a=Fr(t[0])[0];if(a&&Du.test(a)&&!Hr.test(a))return a;let i=t.filter((n,r,s)=>!(r>0&&r===s.length-1&&Bu.test(n))).map(n=>Fr(n).find(r=>Hr.test(r))).filter(n=>!!n);return i.length?(i.length>1?i[0]+i[i.length-1]:i[0]).toLocaleUpperCase():a??""}function Hu({name:e}){let t=Fu(e);return(0,rt.jsx)("span",{className:"ui-avtc__initials",dir:"auto","aria-hidden":"true",children:t||(0,rt.jsxs)("svg",{className:"ui-avtc__anon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round",children:[(0,rt.jsx)("path",{d:"M20 21C19.713 17.269 16.729 14.315 12.995 14.066L12 14C11.645 14.01 11.313 14.023 11.001 14.038C7.3 14.219 4.284 17.306 4 21"}),(0,rt.jsx)("circle",{cx:"12",cy:"7",r:"4"})]})})}var Ou=[0,120,240,120,240,360,240,360,480],qu=e=>{let t=0;for(let a of e)t=t*31+a.charCodeAt(0)>>>0;for(let a=0;a<64;a++){let i=t>>a%26&63,o=[0,1,2].flatMap(n=>{let r=i>>n*2&1,s=i>>n*2+1&1;return[r,s,r]});if(o.filter(Boolean).length>=5)return o;t=t*1103515245+12345>>>0}return[1,0,1,0,1,0,1,0,1]};function $u({cells:e}){return(0,rt.jsx)("span",{className:"ui-avtc__mark","aria-hidden":"true",children:e.map((t,a)=>(0,rt.jsx)("i",{"data-on":t?"":void 0,style:{animationDelay:`${Ou[a]}ms`}},a))})}var qr=`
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
`;var $r=F(le(),1),Yt=F(U(),1);function Pa({tone:e="neutral",size:t="sm",dot:a,live:i,icon:o,count:n,max:r=99,className:s,children:c,...u}){let l=Wu.includes(e)?e:"neutral",d=t==="md"?"md":"sm",p=typeof n=="number"&&Number.isFinite(n),m=p?null:i||a?"dot":o!=null&&o!==!1?"icon":null;return!p&&!m&&(c==null||c===!1||c==="")?null:(0,Yt.jsxs)(Yt.Fragment,{children:[(0,Yt.jsx)("style",{href:"ui-badge-clean",precedence:"default",children:Gu}),(0,Yt.jsxs)("span",{className:["ui-bdgc",s].filter(Boolean).join(" "),"data-tone":l,"data-size":d,"data-count":p?"":void 0,"data-lead":m??void 0,...u,children:[m==="dot"&&(0,Yt.jsx)("span",{className:"ui-bdgc__dot","data-live":i?"":void 0,"aria-hidden":"true"}),m==="icon"&&(0,Yt.jsx)("span",{className:"ui-bdgc__icon","aria-hidden":"true",children:(0,Yt.jsx)(Uu,{icon:o})}),p?Vu(n,r):(0,Yt.jsx)("span",{className:"ui-bdgc__label",children:c})]})]})}var Wu=["neutral","info","success","warning","danger","purple"],Vu=(e,t)=>{let a=Math.max(0,Math.floor(e)),i=Math.max(0,Math.floor(Number.isFinite(t)?t:99)),o=n=>new Intl.NumberFormat().format(n);return a>i?`${o(i)}+`:o(a)},ju=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function Uu({icon:e}){return ju(e)?(0,Yt.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],o)=>(0,$r.createElement)(t,{...i,key:String(a??o),..."strokeWidth"in i?{strokeWidth:Ku}:null}))}):(0,Yt.jsx)(Yt.Fragment,{children:e})}var Ku=2,Gu=`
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
`;var kt=F(le(),1),xe=F(U(),1);function Yu({items:e,separator:t="slash",maxItems:a=4,className:i,"aria-label":o=x("aui.breadcrumb"),ref:n,...r}){let s=(0,kt.useRef)(null),c=e.length,u=c>Math.max(2,a)?c-Math.max(2,a):0,[l,d]=(0,kt.useState)(0),[,p]=(0,kt.useState)(0),m=e.map(w=>w.label).join("\0")+`|${a}`,[f,g]=(0,kt.useState)(m);f!==m&&(g(m),d(0));let h=Math.min(Math.max(0,c-2),u+l),b=e.slice(1,1+h);if((0,kt.useLayoutEffect)(()=>{let w=s.current;!w||h>=c-2||Zu(w)>w.clientWidth+1&&d(E=>E+1)}),(0,kt.useEffect)(()=>{let w=s.current;if(!w||typeof ResizeObserver>"u")return;let E=w.clientWidth,L=new ResizeObserver(()=>{Math.abs(w.clientWidth-E)<1||(E=w.clientWidth,d(0),p(E))});return L.observe(w),()=>L.disconnect()},[c===0]),c===0)return null;let y=w=>(0,xe.jsx)("li",{className:"ui-bcrc__sep",role:"presentation","aria-hidden":"true",children:t==="slash"?"/":t==="chevron"?(0,xe.jsx)(ad,{}):t},w),T=[];return e.forEach((w,E)=>{if(E>0&&E<=h){E===1&&(T.push(y("s-more")),T.push((0,xe.jsx)("li",{className:"ui-bcrc__item",children:(0,xe.jsx)(Ju,{items:b})},"more")));return}E>0&&T.push(y(`s-${E}`));let L=E===c-1;T.push((0,xe.jsx)("li",{className:"ui-bcrc__item","data-current":L||void 0,children:(0,xe.jsx)(Xu,{item:w,current:L})},`${E}-${w.label}`))}),(0,xe.jsxs)("nav",{...r,ref:n,"aria-label":o,className:["ui-bcrc",i].filter(Boolean).join(" "),"data-tight":h>=c-2&&c>2?"":void 0,children:[(0,xe.jsx)("style",{href:"ui-breadcrumb-clean",precedence:"default",children:nd}),(0,xe.jsx)("ol",{ref:s,className:"ui-bcrc__list",children:T})]})}function Xu({item:e,current:t}){let a=(0,xe.jsxs)(xe.Fragment,{children:[e.icon!=null&&(0,xe.jsx)("span",{className:"ui-bcrc__icon","aria-hidden":"true",children:(0,xe.jsx)(Wr,{icon:e.icon})}),(0,xe.jsx)("span",{className:"ui-bcrc__label","data-label":"",dir:"auto",children:e.label})]});return t?(0,xe.jsx)("span",{className:"ui-bcrc__current","aria-current":"page",onPointerEnter:vo(e.label),children:a}):e.href?(0,xe.jsx)("a",{className:"ui-bcrc__link",href:e.href,onClick:e.onClick,onPointerEnter:vo(e.label),children:a}):e.onClick?(0,xe.jsx)("button",{type:"button",className:"ui-bcrc__link",onClick:e.onClick,onPointerEnter:vo(e.label),children:a}):(0,xe.jsx)("span",{className:"ui-bcrc__link","data-static":"",onPointerEnter:vo(e.label),children:a})}var vo=e=>t=>{let a=t.currentTarget.querySelector("[data-label]");a&&(a.scrollWidth>a.clientWidth+1?t.currentTarget.title=e:t.currentTarget.removeAttribute("title"))};function Zu(e){let t=0;for(let a of Array.from(e.children)){let i=a.querySelector("[data-label]"),o=a.getBoundingClientRect().width;t+=i?o-i.getBoundingClientRect().width+Math.min(i.scrollWidth,Qu):o}return t}var Qu=200;function Ju({items:e}){let t=(0,kt.useId)(),[a,i]=(0,kt.useState)(!1),o=(0,kt.useRef)(null),n=(0,kt.useRef)(null),r=()=>Array.from(n.current?.querySelectorAll("[role='menuitem']")??[]),s=l=>{i(!1),l&&o.current?.focus({preventScroll:!0})};(0,kt.useLayoutEffect)(()=>{let l=n.current,d=o.current;if(!a||!l||!d)return;"showPopover"in l&&!l.matches(":popover-open")&&l.showPopover();let p=()=>ed(l,d.getBoundingClientRect());return p(),r()[0]?.focus({preventScroll:!0}),window.addEventListener("resize",p),window.addEventListener("scroll",p,!0),()=>{window.removeEventListener("resize",p),window.removeEventListener("scroll",p,!0),"hidePopover"in l&&l.isConnected&&l.matches(":popover-open")&&l.hidePopover()}},[a]),(0,kt.useEffect)(()=>{if(!a)return;let l=d=>{let p=d.target;!n.current?.contains(p)&&!o.current?.contains(p)&&i(!1)};return document.addEventListener("pointerdown",l,!0),()=>document.removeEventListener("pointerdown",l,!0)},[a]);let c=l=>{let d=r(),p=d.indexOf(document.activeElement),m=f=>d[(f+d.length)%d.length]?.focus();if(l.key==="ArrowDown")m(p+1);else if(l.key==="ArrowUp")m(p-1);else if(l.key==="Home")m(0);else if(l.key==="End")m(d.length-1);else if(l.key==="Escape")s(!0);else return l.key==="Tab"?i(!1):void 0;l.preventDefault(),l.stopPropagation()},u=l=>d=>{l.onClick?.(d),s(!l.href)};return(0,xe.jsxs)(xe.Fragment,{children:[(0,xe.jsx)("button",{ref:o,type:"button",className:"ui-bcrc__more","aria-label":x("aui.showMoreCrumbs",{count:e.length}),"aria-haspopup":"menu","aria-expanded":a,"aria-controls":a?`${t}-menu`:void 0,title:e.map(l=>l.label).join(" / "),onClick:()=>i(l=>!l),onKeyDown:l=>{l.key==="ArrowDown"&&!a&&(l.preventDefault(),i(!0))},children:(0,xe.jsx)(id,{})}),a&&(0,xe.jsx)("div",{ref:n,id:`${t}-menu`,className:"ui-bcrc__menu",role:"menu","aria-label":x("aui.moreCrumbs"),popover:"manual",onKeyDown:c,children:e.map((l,d)=>{let p=(0,xe.jsxs)(xe.Fragment,{children:[(0,xe.jsx)("span",{className:"ui-bcrc__menu-icon","aria-hidden":"true",children:l.icon!=null?(0,xe.jsx)(Wr,{icon:l.icon}):(0,xe.jsx)(od,{})}),(0,xe.jsx)("span",{className:"ui-bcrc__menu-label",dir:"auto",children:l.label})]}),m={"--depth":Math.min(d,3)};return l.href?(0,xe.jsx)("a",{role:"menuitem",tabIndex:-1,className:"ui-bcrc__menu-item",style:m,href:l.href,title:l.label,onClick:u(l),children:p},d):(0,xe.jsx)("button",{type:"button",role:"menuitem",tabIndex:-1,className:"ui-bcrc__menu-item",style:m,title:l.label,"aria-disabled":l.onClick?void 0:!0,onClick:l.onClick?u(l):void 0,children:p},d)})})]})}function ed(e,t){let o=document.documentElement.clientWidth||window.innerWidth,n=window.innerHeight;e.style.maxHeight="";let r=e.offsetWidth,s=e.offsetHeight,c=n-t.bottom-6-8,u=t.top-6-8,l=c>=s||c>=u,d=Math.max(120,Math.min(s,l?c:u)),m=getComputedStyle(e).direction==="rtl"?t.right-r:t.left-4;m=Math.min(Math.max(8,m),o-8-r),e.style.top=`${Math.round(l?t.bottom+6:t.top-6-d)}px`,e.style.left=`${Math.round(m)}px`,s>d&&(e.style.maxHeight=`${d}px`),e.dataset.side=l?"bottom":"top"}var td=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function Wr({icon:e}){return td(e)?(0,xe.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],o)=>(0,kt.createElement)(t,{...i,key:String(a??o)}))}):(0,xe.jsx)(xe.Fragment,{children:e})}function ad(){return(0,xe.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:(0,xe.jsx)("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function id(){return(0,xe.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","aria-hidden":"true",children:(0,xe.jsx)("path",{d:"M6 12.5V12m12 .5V12m-6 .5V12m-5 .5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Zm12 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0Zm-6 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"})})}function od(){return(0,xe.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:[(0,xe.jsx)("path",{d:"M19 15h-7c-3.77 0-5.66 0-6.83-1.17C4 12.66 4 10.77 4 7V4"}),(0,xe.jsx)("path",{d:"M15 20s5-3.68 5-5-5-5-5-5"})]})}var nd=`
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
`;var da=F(le(),1),Xt=F(U(),1);function Ve({variant:e="primary",size:t="md",loading:a=!1,icon:i,iconRight:o,children:n,className:r,disabled:s,onClick:c,onPointerEnter:u,type:l="button",ref:d,...p}){let m=typeof n=="string"?n:void 0,f=n!=null&&n!==!1&&n!=="",g=!f&&!!(i||o),h=rd.includes(e)?e:"primary",b=sd.includes(t)?t:"md",y=(0,da.useRef)(null),T=(0,da.useRef)(0),[w,E]=(0,da.useState)(!1);(0,da.useEffect)(()=>E(!0),[]);let L=m??"label",_=a&&i?"spinner":jr(i),N=jr(o),M=`${L}|${_}|${N}`,A=(0,da.useRef)(M);return(0,da.useLayoutEffect)(()=>{let I=y.current;if(!I)return;let k=I.getBoundingClientRect().width,v=T.current,S=A.current!==M;T.current=k,A.current=M,!(!S||!v||Math.abs(v-k)<.5)&&(window.matchMedia("(prefers-reduced-motion: reduce)").matches||I.animate([{width:`${v}px`,whiteSpace:"nowrap"},{width:`${k}px`,whiteSpace:"nowrap"}],{duration:480,easing:"cubic-bezier(0.25, 1, 0.5, 1)"}))}),(0,Xt.jsxs)(Xt.Fragment,{children:[(0,Xt.jsx)("style",{href:"ui-button-clean",precedence:"default",children:ud}),(0,Xt.jsxs)("button",{type:l,className:["ui-buttonc",r].filter(Boolean).join(" "),"data-variant":h,"data-size":b,"data-loading":a||void 0,"data-icon-only":g||void 0,"data-icon-left":!g&&!!i||void 0,"data-icon-right":!g&&!!o||void 0,"data-ready":w||void 0,ref:I=>{y.current=I,typeof d=="function"?d(I):d&&(d.current=I)},disabled:s,"aria-busy":a||void 0,"aria-disabled":a||void 0,onClick:I=>{if(a){I.preventDefault();return}c?.(I)},onPointerEnter:I=>{let k=I.currentTarget.querySelector(".ui-buttonc__label");k&&m&&!p.title&&(k.title=k.scrollWidth>k.clientWidth+1?m:""),u?.(I)},...p,children:[i&&(0,Xt.jsx)("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:Vr,children:a?(0,Xt.jsx)(cd,{}):i},`icon-${_}`),f&&(0,Xt.jsx)("span",{className:"ui-buttonc__label","data-text":m,dir:"auto",children:n},`label-${L}`),o&&(0,Xt.jsx)("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:Vr,children:o},`icon-right-${N}`)]})]})}var rd=["primary","secondary","ghost","destructive"],sd=["sm","md","lg"],Vr=e=>{e.target instanceof HTMLImageElement&&(e.target.style.visibility="hidden")},cd=()=>(0,Xt.jsxs)("svg",{className:"ui-buttonc__spinner",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",children:[(0,Xt.jsx)("circle",{cx:"12",cy:"12",r:"8.5",opacity:.2}),(0,Xt.jsx)("path",{d:"M12 3.5a8.5 8.5 0 0 1 8.5 8.5"})]}),bn=new WeakMap,ld=1;function jr(e){if(!(0,da.isValidElement)(e)||typeof e.type=="string")return 0;let t=e.type;return bn.has(t)||bn.set(t,ld++),bn.get(t)}var ud=`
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
`;var Ft=F(U(),1);function dd({as:e="div",interactive:t,selected:a,className:i,children:o,...n}){let r=["div","section","article","li"].includes(e)?e:"div";return(0,Ft.jsxs)(Ft.Fragment,{children:[(0,Ft.jsx)("style",{href:"ui-card-clean",precedence:"default",children:hd}),(0,Ft.jsx)(r,{className:["ui-crdc",i].filter(Boolean).join(" "),"data-interactive":t?"":void 0,"data-selected":a?"":void 0,...n,children:o})]})}function pd({title:e,description:t,icon:a,action:i,titleAs:o="h3",className:n,children:r,...s}){let c=["h2","h3","h4","p"].includes(o)?o:"h3",u=l=>l!=null&&l!==!1&&l!=="";return(0,Ft.jsxs)("div",{className:["ui-crdc__head",n].filter(Boolean).join(" "),...s,children:[u(a)&&(0,Ft.jsx)("span",{className:"ui-crdc__icon",children:a}),(0,Ft.jsxs)("div",{className:"ui-crdc__titles",children:[u(e)&&(0,Ft.jsx)(c,{className:"ui-crdc__title",children:e}),u(t)&&(0,Ft.jsx)("p",{className:"ui-crdc__desc",children:t}),r]}),u(i)&&(0,Ft.jsx)("div",{className:"ui-crdc__action",children:i})]})}function md({className:e,...t}){return(0,Ft.jsx)("div",{className:["ui-crdc__body",e].filter(Boolean).join(" "),...t})}function fd({className:e,...t}){return(0,Ft.jsx)("div",{className:["ui-crdc__foot",e].filter(Boolean).join(" "),...t})}var hd=`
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
`;var Mi=F(le(),1),Ht=F(U(),1);function Ur({label:e,description:t,indeterminate:a=!1,error:i,variant:o="plain",className:n,id:r,disabled:s,ref:c,"aria-describedby":u,...l}){let d=(0,Mi.useId)(),p=r??`${d}-input`,m=`${d}-desc`,f=`${d}-error`,g=(0,Mi.useRef)(null),h=i!=null&&typeof i!="boolean"&&i!=="";return(0,Mi.useEffect)(()=>{g.current&&(g.current.indeterminate=a)},[a]),(0,Ht.jsxs)("div",{className:["ui-chkc",n].filter(Boolean).join(" "),"data-variant":o==="card"?"card":"plain","data-invalid":i?!0:void 0,"data-disabled":s||void 0,children:[(0,Ht.jsx)("style",{href:"ui-checkbox-clean",precedence:"default",children:gd}),(0,Ht.jsxs)("label",{className:"ui-chkc__row",htmlFor:p,children:[(0,Ht.jsxs)("span",{className:"ui-chkc__control",children:[(0,Ht.jsx)("input",{...l,ref:b=>{g.current=b,b&&(b.indeterminate=a),typeof c=="function"?c(b):c&&(c.current=b)},id:p,type:"checkbox",className:"ui-chkc__input",disabled:s,"aria-invalid":i?!0:void 0,"aria-describedby":[u,t?m:null,h?f:null].filter(Boolean).join(" ")||void 0,"data-indeterminate":a||void 0}),(0,Ht.jsx)("span",{className:"ui-chkc__box","aria-hidden":"true",children:(0,Ht.jsxs)("svg",{className:"ui-chkc__mark",viewBox:"0 0 16 16",width:"16",height:"16",children:[(0,Ht.jsx)("path",{className:"ui-chkc__tick",d:"M4 8.5 6.75 11.25 12 5",pathLength:1}),(0,Ht.jsx)("path",{className:"ui-chkc__dash",d:"M4.5 8h7",pathLength:1})]})})]}),(e!=null||t!=null)&&(0,Ht.jsxs)("span",{className:"ui-chkc__text",children:[e!=null&&(0,Ht.jsx)("span",{className:"ui-chkc__label",children:e}),t!=null&&(0,Ht.jsx)("span",{className:"ui-chkc__desc",id:m,children:t})]})]}),h&&(0,Ht.jsx)("p",{className:"ui-chkc__error",id:f,"aria-live":"polite",children:i})]})}var gd=`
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
`;var pa=F(le(),1),ft=F(U(),1);function bd({code:e,language:t,filename:a,showLineNumbers:i=!1,highlightLines:o,wrap:n=!1,maxHeight:r,copyable:s=!0,onCopy:c,className:u,style:l}){let d=typeof e=="string"?e:e==null?"":String(e),p=d.replace(/\r\n?/g,`
`).replace(/\n$/,""),m=yd(t),f=(0,pa.useMemo)(()=>Md(Nd(p,m)),[p,m]),g=(0,pa.useMemo)(()=>new Set(Array.isArray(o)?o:[]),[o]),h=a||_d(t),b=(0,pa.useRef)(null),[y,T]=(0,pa.useState)(!1),[w,E]=(0,pa.useState)(!1);(0,pa.useLayoutEffect)(()=>{let M=b.current;if(!M)return;let A=()=>T(M.scrollWidth>M.clientWidth+1||M.scrollHeight>M.clientHeight+1);A();let I=new ResizeObserver(A);return I.observe(M),M.firstElementChild&&I.observe(M.firstElementChild),()=>I.disconnect()},[p,n,r,i]),(0,pa.useEffect)(()=>{if(!w)return;let M=window.setTimeout(()=>E(!1),1400);return()=>window.clearTimeout(M)},[w]);let L=()=>Cd(d).then(M=>{M&&(E(!0),c?.(d))}),_=!!h||s,N=String(f.length).length;return(0,ft.jsxs)("figure",{className:["ui-codec",u].filter(Boolean).join(" "),"data-wrap":n||void 0,"data-numbers":i||void 0,style:{...l,"--ui-codec-digits":N},children:[(0,ft.jsx)("style",{href:"ui-code-block-clean",precedence:"default",children:Ed}),_&&(0,ft.jsxs)("figcaption",{className:"ui-codec__head",children:[(0,ft.jsx)("span",{className:"ui-codec__label",dir:"auto",title:h||void 0,children:h}),s&&(0,ft.jsxs)("button",{type:"button",className:"ui-codec__copy","data-copied":w||void 0,"aria-label":w?x("aui.copied"):x("aui.copyCode"),title:w?x("aui.copied"):x("aui.copyCode"),onClick:L,children:[(0,ft.jsxs)("svg",{className:"ui-codec__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[(0,ft.jsx)("rect",{x:"5.5",y:"5.5",width:"8.5",height:"8.5",rx:"2"}),(0,ft.jsx)("path",{d:"M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25"})]}),(0,ft.jsx)("svg",{className:"ui-codec__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:(0,ft.jsx)("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9"})})]})]}),s&&(0,ft.jsx)("span",{className:"ui-codec__sr",role:"status",children:w?x("aui.copied"):""}),(0,ft.jsx)("div",{ref:b,className:"ui-codec__scroll",style:r!=null?{maxHeight:r}:void 0,tabIndex:y?0:void 0,role:y?"region":void 0,"aria-label":y?x("aui.codeRegion",{label:h||x("aui.code")}):void 0,children:(0,ft.jsx)("pre",{className:"ui-codec__pre",dir:"ltr",children:(0,ft.jsx)("code",{className:"ui-codec__code",children:f.map((M,A)=>(0,ft.jsxs)("span",{className:"ui-codec__line","data-marked":g.has(A+1)||void 0,children:[i&&(0,ft.jsx)("span",{className:"ui-codec__ln","aria-hidden":"true",children:A+1}),(0,ft.jsx)("span",{className:"ui-codec__text",children:M.map(([I,k],v)=>I?(0,ft.jsx)("span",{className:`ui-codec__t-${I}`,children:k},v):k)})]},A))})})})]})}var vd={ts:"js",tsx:"js",typescript:"js",js:"js",jsx:"js",javascript:"js",mjs:"js",cjs:"js",json:"json",jsonc:"json",bash:"bash",sh:"bash",shell:"bash",zsh:"bash",console:"bash",python:"python",py:"python"},xd={ts:"TypeScript",typescript:"TypeScript",tsx:"TSX",js:"JavaScript",javascript:"JavaScript",jsx:"JSX",mjs:"JavaScript",cjs:"JavaScript",json:"JSON",jsonc:"JSON",bash:"Bash",sh:"Shell",shell:"Shell",zsh:"Zsh",console:"Terminal",python:"Python",py:"Python"},yd=e=>e?vd[e.toLowerCase()]??null:null,_d=e=>e?xd[e.toLowerCase()]??e:"",vn="(?![\\s\\S])",Kr=`\\/\\*[\\s\\S]*?(?:\\*\\/|${vn})`,wd={js:[["com",`\\/\\/[^\\n]*|${Kr}`],["str","\"(?:[^\"\\\\\\n]|\\\\.)*\"?|'(?:[^'\\\\\\n]|\\\\.)*'?|`(?:[^`\\\\]|\\\\[\\s\\S])*`?"],["num","\\b0[xXbBoO][\\da-fA-F_]+n?\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?n?\\b"],["lit","\\b(?:true|false|null|undefined|NaN|Infinity)\\b"],["kw","\\b(?:abstract|as|async|await|break|case|catch|class|const|continue|debugger|declare|default|delete|do|else|enum|export|extends|finally|for|from|function|if|implements|import|in|instanceof|interface|keyof|let|new|of|private|protected|public|readonly|return|satisfies|static|super|switch|this|throw|try|type|typeof|var|void|while|with|yield)\\b"],["fn","(?<![\\w$])[A-Za-z_$][\\w$]*(?=\\s*\\()"]],json:[["com",`\\/\\/[^\\n]*|${Kr}`],["key",'"(?:[^"\\\\\\n]|\\\\.)*"(?=\\s*:)'],["str",'"(?:[^"\\\\\\n]|\\\\.)*"?'],["num","-?\\b\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b"],["lit","\\b(?:true|false|null)\\b"]],bash:[["com","(?<![^\\s;|&(])#[^\\n]*"],["str",`"(?:[^"\\\\]|\\\\[\\s\\S])*"?|'[^']*'?`],["var","\\$\\{[^}\\n]*\\}?|\\$[A-Za-z_]\\w*|\\$[0-9@#?*$!-]"],["kw","\\b(?:if|then|else|elif|fi|for|in|do|done|while|until|case|esac|function|return|export|local|readonly|unset|exit)\\b"],["fn","(?<=^[ \\t]*|[|;&(][ \\t]*)[A-Za-z_.\\/~][\\w.\\/~+-]*(?![\\w=])"]],python:[["com","#[^\\n]*"],["str",`(?:\\b[rRbBuUfF]{1,2})?(?:"""[\\s\\S]*?(?:"""|${vn})|'''[\\s\\S]*?(?:'''|${vn})|"(?:[^"\\\\\\n]|\\\\.)*"?|'(?:[^'\\\\\\n]|\\\\.)*'?)`],["fn","@[A-Za-z_][\\w.]*"],["num","\\b0[xXoObB][\\da-fA-F_]+\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?j?\\b"],["lit","\\b(?:True|False|None|self|cls)\\b"],["kw","\\b(?:and|as|assert|async|await|break|case|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|match|nonlocal|not|or|pass|raise|return|try|while|with|yield)\\b"],["fn","\\b[A-Za-z_]\\w*(?=\\s*\\()"]]},Gr=new Map;function kd(e){let t=Gr.get(e);if(!t){let a=wd[e];t={re:new RegExp(a.map(([,i])=>`(${i})`).join("|"),"gm"),kinds:a.map(([i])=>i)},Gr.set(e,t)}return t}function Nd(e,t){if(!t||!e)return[[null,e]];let{re:a,kinds:i}=kd(t);a.lastIndex=0;let o=[],n=0,r;for(;r=a.exec(e);){if(!r[0]){a.lastIndex++;continue}r.index>n&&o.push([null,e.slice(n,r.index)]);let s=r.findIndex((c,u)=>u>0&&c!==void 0);o.push([i[s-1]??null,r[0]]),n=r.index+r[0].length}return n<e.length&&o.push([null,e.slice(n)]),o}function Md(e){let t=[[]];for(let[a,i]of e)i.split(`
`).forEach((o,n)=>{n&&t.push([]),o&&t[t.length-1].push([a,o])});return t}async function Cd(e){try{return await navigator.clipboard.writeText(e),!0}catch{let t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.cssText="position:fixed;opacity:0;pointer-events:none",document.body.appendChild(t),t.select();let a=!1;try{a=document.execCommand("copy")}catch{a=!1}return t.remove(),a}}var Ed=`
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
`;var je=F(le(),1),Ge=F(U(),1);function Gi({open:e,defaultOpen:t,onOpenChange:a,trigger:i,title:o,description:n,size:r="md",width:s,initialFocus:c,contained:u,children:l,footer:d,closeOnBackdrop:p=!0,closeButton:m=!0,closeLabel:f=x("aui.close"),...g}){let[h,b,y]=Zr(e,t,a);return(0,Ge.jsxs)(Ge.Fragment,{children:[Qr(i,h,b,y),(0,Ge.jsx)(Xr,{...g,open:h,onDismiss:()=>b(!1),title:o,description:n,size:r,width:s,initialFocus:c,contained:u,closeOnBackdrop:p,opener:y,close:m?{label:f,onClick:()=>b(!1)}:void 0,footer:d,children:l})]})}function Td({open:e,defaultOpen:t,onOpenChange:a,trigger:i,title:o,description:n,size:r="sm",width:s,initialFocus:c,contained:u,children:l,confirmLabel:d=x("aui.confirm"),cancelLabel:p=x("aui.cancel"),onConfirm:m,onCancel:f,danger:g,...h}){let[b,y,T]=Zr(e,t,a),[w,E]=(0,je.useState)(!1),L=(0,je.useRef)(null),_=()=>{w||(f?.(),y(!1))},N=async()=>{if(w)return;let M=m?.();if(!M||typeof M.then!="function")return y(!1);E(!0);try{await M,y(!1)}catch{}finally{E(!1)}};return(0,Ge.jsxs)(Ge.Fragment,{children:[Qr(i,b,y,T),(0,Ge.jsx)(Xr,{...h,alert:!0,open:b,onDismiss:_,title:o,description:n,size:r,width:s,initialFocus:c??L,contained:u,closeOnBackdrop:!1,busy:w,opener:T,footer:(0,Ge.jsxs)(Ge.Fragment,{children:[(0,Ge.jsx)("button",{ref:L,type:"button",className:"ui-dlgc__btn",disabled:w,onClick:_,children:p}),(0,Ge.jsxs)("button",{type:"button",className:"ui-dlgc__btn","data-tone":g?"danger":"primary","data-busy":w||void 0,"aria-disabled":w||void 0,onClick:N,children:[(0,Ge.jsx)("span",{className:"ui-dlgc__btn-label",children:d}),w&&(0,Ge.jsx)("span",{className:"ui-dlgc__spin","aria-hidden":"true"})]})]}),children:l})]})}var yn=200;function Xr({open:e,onDismiss:t,title:a,description:i,size:o="md",width:n,initialFocus:r,contained:s,closeOnBackdrop:c,opener:u,alert:l,busy:d,close:p,footer:m,children:f,className:g,style:h,...b}){let y=(0,je.useId)(),T=`${y}-title`,w=`${y}-desc`,E=(0,je.useRef)(null),L=(0,je.useRef)(null),_=(0,je.useRef)(t);_.current=t;let N=(0,je.useRef)(d);N.current=d;let M=(0,je.useRef)(e),[A,I]=(0,je.useState)(e),[k,v]=(0,je.useState)(!1),[S,O]=(0,je.useState)(e);e!==S&&(O(e),e?(I(!0),v(!1)):A&&v(!0)),(0,je.useEffect)(()=>{if(!k)return;let B=window.setTimeout(()=>{I(!1),v(!1)},Yr()?0:yn);return()=>window.clearTimeout(B)},[k]),(0,je.useLayoutEffect)(()=>{let B=E.current;if(!A||!B)return;let q=u.current??document.activeElement;u.current=null;let V=!s;B.open||(V?B.showModal():B.show()),V&&Ld(),(V||!M.current)&&(r?.current??B.querySelector("[data-autofocus]")??xn(B.querySelector(".ui-dlgc__body"))??xn(B.querySelector(".ui-dlgc__foot"))??xn(B)??L.current)?.focus({preventScroll:!0}),M.current=!1;let j=Y=>{Y.preventDefault(),N.current||_.current()},H=()=>{if(!B.open){if(!N.current)return _.current();V?B.showModal():B.show()}},$=Y=>{Y.key==="Escape"&&(Y.stopPropagation(),!V&&!Y.defaultPrevented&&j(Y)),Y.key==="Tab"&&!V&&Sd(Y,B)};return B.addEventListener("cancel",j),B.addEventListener("close",H),B.addEventListener("keydown",$),()=>{B.removeEventListener("cancel",j),B.removeEventListener("close",H),B.removeEventListener("keydown",$);let Y=B.contains(document.activeElement);B.open&&B.close(),V&&Rd();let R=document.activeElement;q?.isConnected&&(Y||!R||R===document.body)&&q.focus({preventScroll:!0})}},[A]);let C=(0,je.useRef)(!1),P=B=>{let q=C.current&&B.target===B.currentTarget;if(C.current=!1,!(!q||k)){if(c&&!d)return _.current();Yr()||L.current?.animate([{transform:"scale(1)"},{transform:"scale(1.012)"},{transform:"scale(1)"}],{duration:240,easing:"ease-out"})}};if(!A)return null;let D=n!=null?{"--ui-dlgc-w":typeof n=="number"?`${n}px`:n}:void 0;return(0,Ge.jsxs)("dialog",{...b,ref:E,className:["ui-dlgc",g].filter(Boolean).join(" "),style:h,role:l?"alertdialog":b.role,"aria-modal":s?!0:void 0,"aria-labelledby":T,"aria-describedby":xo(i)?w:b["aria-describedby"],"aria-busy":d||void 0,"data-contained":s||void 0,"data-leaving":k||void 0,onPointerDown:B=>C.current=B.target===B.currentTarget,onClick:P,children:[(0,Ge.jsx)("style",{href:"ui-dialog-clean",precedence:"default",children:zd}),(0,Ge.jsxs)("div",{ref:L,className:"ui-dlgc__panel","data-size":o,"data-alert":l||void 0,tabIndex:-1,style:D,children:[(0,Ge.jsxs)("div",{className:"ui-dlgc__head",children:[(0,Ge.jsxs)("div",{className:"ui-dlgc__heading",children:[(0,Ge.jsx)("h2",{className:"ui-dlgc__title",id:T,children:a}),xo(i)&&(0,Ge.jsx)("p",{className:"ui-dlgc__desc",id:w,children:i})]}),p&&(0,Ge.jsx)("button",{type:"button",className:"ui-dlgc__close","aria-label":p.label,title:p.label,onClick:p.onClick,children:(0,Ge.jsx)("svg",{viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",focusable:"false",children:(0,Ge.jsx)("path",{d:"M18 6L6.00081 17.9992M17.9992 18L6 6.00085",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round"})})})]}),xo(f)&&(0,Ge.jsx)("div",{className:"ui-dlgc__body",children:f}),xo(m)&&(0,Ge.jsx)("div",{className:"ui-dlgc__foot",children:m})]})]})}function Zr(e,t,a){let[i,o]=(0,je.useState)(t??!1),n=(0,je.useRef)(null),r=e!==void 0,s=r?e:i;return[s,u=>{u!==s&&(r||o(u),a?.(u))},n]}function Qr(e,t,a,i){return e&&!(0,je.isValidElement)(e)&&(e=je.Children.toArray(e)[0]),(0,je.isValidElement)(e)?(0,je.cloneElement)(e,{"aria-haspopup":"dialog","aria-expanded":t,onClick:o=>{e.props.onClick?.(o),!o.defaultPrevented&&(i.current=o.currentTarget,a(!0))}}):null}var xo=e=>e!=null&&typeof e!="boolean"&&e!=="",Yr=()=>typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,Ad="input, textarea, select, button, [href], [tabindex], [contenteditable='true']",Jr=e=>e?[...e.querySelectorAll(Ad)].filter(t=>t.tabIndex>=0&&!t.disabled&&t.getClientRects().length>0):[],xn=e=>Jr(e)[0]??null;function Sd(e,t){let a=Jr(t);if(!a.length)return e.preventDefault();let i=a[0],o=a[a.length-1],n=document.activeElement,r=!n||!a.includes(n);e.shiftKey&&(n===i||r)?(e.preventDefault(),o.focus()):!e.shiftKey&&(n===o||r)&&(e.preventDefault(),i.focus())}var _n=0,Ki=null;function Ld(){if(_n++>0)return;let e=document.documentElement,t=window.innerWidth-e.clientWidth;Ki={overflow:e.style.overflow,gutter:e.style.scrollbarGutter},e.style.overflow="hidden",t>0&&(e.style.scrollbarGutter="stable")}function Rd(){if(--_n>0||!Ki)return;_n=0;let e=document.documentElement;e.style.overflow=Ki.overflow,e.style.scrollbarGutter=Ki.gutter,Ki=null}var zd=`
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
.ui-dlgc[data-leaving] { pointer-events: none; animation: ui-dlgc-scrim-out ${yn}ms ease both; }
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
  .ui-dlgc[data-leaving] .ui-dlgc__panel { animation: ui-dlgc-sheet-out ${yn}ms cubic-bezier(0.4, 0, 1, 1) both; }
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
`;var Ie=F(le(),1),Ae=F(U(),1);function Pd({trigger:e,items:t,align:a="start",side:i="bottom",title:o,header:n,open:r,defaultOpen:s=!1,onOpenChange:c,menuClassName:u,width:l,empty:d=x("aui.nothingHere"),className:p,"aria-label":m}){let f=(0,Ie.useId)(),g=`${f}-trigger`,h=`${f}-menu`,b=`${f}-title`,[y,T]=(0,Ie.useState)(s),w=r??y,E=(0,Ie.useRef)(null),L=(0,Ie.useRef)(null),_=(0,Ie.useRef)("first"),N=(0,Ie.useRef)(!w);w||(N.current=!0);let M=(0,Ie.useRef)(g),A=Array.isArray(t)?t.filter(Boolean):[],I=D=>{D!==w&&(r===void 0&&T(D),c?.(D))},k=()=>Dd(E.current,L.current),v=D=>{D==="now"&&k()?.focus({preventScroll:!0}),I(!1),D===!0&&Bd(k())},S=D=>{_.current=D?.detail?"menu":"first",I(!w)};(0,Ie.useEffect)(()=>{let D=k();D&&(D.id||(D.id=g),D.hasAttribute("aria-haspopup")||D.setAttribute("aria-haspopup","menu"),M.current=D.id)},[]),(0,Ie.useLayoutEffect)(()=>{let D=L.current;if(!w||!D)return;ts(D);let B=()=>E.current&&is(D,E.current.getBoundingClientRect(),i,a,10);B(),window.addEventListener("resize",B),window.addEventListener("scroll",B,!0);let q=typeof ResizeObserver>"u"?null:new ResizeObserver(B);return q?.observe(D),()=>{window.removeEventListener("resize",B),window.removeEventListener("scroll",B,!0),q?.disconnect(),as(D)}},[w,i,a]),(0,Ie.useEffect)(()=>{if(!w)return;let D=L.current?.querySelector(":scope > .ui-dmc__list"),B=_.current;if(!D||!N.current)return;if(B==="menu")return D.focus({preventScroll:!0});let q=Yi(D),V=q.find(j=>j.getAttribute("aria-checked")==="true");Ci((B==="last"?q[q.length-1]:V??q[0])??D)},[w]),(0,Ie.useEffect)(()=>{if(!w)return;let D=B=>{E.current?.contains(B.target)||v(!1)};return document.addEventListener("pointerdown",D,!0),()=>document.removeEventListener("pointerdown",D,!0)});let O=D=>{w||D.key!=="ArrowDown"&&D.key!=="ArrowUp"||L.current?.contains(D.target)||(D.preventDefault(),_.current=D.key==="ArrowUp"?"last":"first",I(!0))},C=D=>{let B=D.relatedTarget;w&&B&&!E.current?.contains(B)&&v(!1)},P={id:g,"aria-haspopup":"menu","aria-expanded":w,"aria-controls":w?h:void 0,onClick:S};return(0,Ae.jsxs)("span",{ref:E,className:["ui-dmc",p].filter(Boolean).join(" "),onKeyDown:O,onBlur:C,children:[(0,Ae.jsx)("style",{href:"ui-dropdown-menu-clean",precedence:"default",children:$d}),e({open:w,toggle:S,triggerProps:P}),w&&(0,Ae.jsxs)("div",{ref:L,className:["ui-dmc__panel",u].filter(Boolean).join(" "),popover:"manual","data-side":i,"data-align":a,style:l!=null?{width:l,maxWidth:"calc(100vw - 16px)"}:void 0,children:[n,o&&(0,Ae.jsx)("span",{className:"ui-dmc__title",id:b,children:o}),(0,Ae.jsx)(es,{id:h,items:A,empty:d,labelledBy:o?b:m?void 0:M.current,label:o?void 0:m,onPick:()=>v(!0),onClose:v})]})]})}function es({id:e,items:t,empty:a,labelledBy:i,label:o,onPick:n,onClose:r,onBack:s}){let c=(0,Ie.useId)(),u=(0,Ie.useRef)(null),[l,d]=(0,Ie.useState)(null),[p,m]=(0,Ie.useState)(null),f=(0,Ie.useRef)(0),g=(0,Ie.useRef)(null),h=(0,Ie.useRef)({text:"",at:0});(0,Ie.useEffect)(()=>()=>window.clearTimeout(f.current),[]);let b=()=>{window.clearTimeout(f.current),g.current=null},y=(k,v,S)=>{window.clearTimeout(f.current),g.current=S,f.current=window.setTimeout(()=>{g.current=null,k()},v)},T=k=>u.current?.querySelector(`:scope > [data-index="${k}"]`)??null,w=(k,v)=>{b(),m(S=>S?.index===k?v?{index:k,focus:v}:S:{index:k,focus:v}),v&&p?.index===k&&Ci(Yi(document.getElementById(`${c}-sub`)?.querySelector(".ui-dmc__list")??null)[0])},E=()=>{let k=p?.index;m(null),k!=null&&Ci(T(k))},L=(k,v)=>{let S=t[k];if(!(!S||S.disabled)){if(S.submenu){!v&&p?.index===k&&!p.focus?m(null):w(k,v);return}S.onSelect?.(),S.keepOpen||n()}},_=k=>{let v=Date.now();h.current.text=v-h.current.at>700?k:h.current.text+k,h.current.at=v;let S=h.current.text.toLowerCase(),O=Yi(u.current),C=O.indexOf(document.activeElement),P=S.length===1?C+1:Math.max(C,0);for(let D=0;D<O.length;D++){let B=O[(P+D)%O.length];if((t[Number(B.dataset.index)]?.label??"").toLowerCase().startsWith(S))return Ci(B)}},N=k=>{let v=Yi(u.current),S=v.indexOf(document.activeElement),O=S>=0?Number(v[S].dataset.index):-1,C=O>=0?t[O]:void 0,P=()=>{k.preventDefault(),k.stopPropagation()},D=B=>{P(),p&&m(null),v.length&&Ci(v[(B+v.length)%v.length])};switch(k.key){case"ArrowDown":return D(S+1);case"ArrowUp":return D(S<0?-1:S-1);case"Home":case"PageUp":return D(0);case"End":case"PageDown":return D(-1);case"ArrowRight":C?.submenu&&(P(),w(O,!0));return;case"ArrowLeft":s&&(P(),s());return;case"Escape":return P(),s?s():r("now");case"Enter":case" ":return P(),k.key===" "&&Date.now()-h.current.at<700?_(" "):L(O,!0);case"Tab":return r("now");default:k.key.length===1&&!k.metaKey&&!k.ctrlKey&&!k.altKey&&(P(),_(k.key))}},M=k=>{let v=k.target;if(v===u.current||v.parentElement!==u.current)return d(null);d({top:v.offsetTop,height:v.offsetHeight,danger:v.hasAttribute("data-danger")})},A=k=>{let v=k.relatedTarget;(!v||v.parentElement!==u.current)&&d(null)},I=p?t[p.index]?.submenu:void 0;return(0,Ae.jsxs)(Ae.Fragment,{children:[(0,Ae.jsxs)("div",{ref:u,id:e,className:"ui-dmc__list",role:"menu","aria-orientation":"vertical","aria-labelledby":i,"aria-label":o,tabIndex:-1,onKeyDown:N,onFocus:M,onBlur:A,onPointerLeave:()=>{b(),u.current?.contains(document.activeElement)&&document.activeElement!==u.current&&u.current?.focus({preventScroll:!0})},children:[l&&(0,Ae.jsx)("span",{className:"ui-dmc__glow","aria-hidden":"true","data-danger":l.danger||void 0,style:{transform:`translateY(${l.top}px)`,height:l.height}}),t.length===0&&(0,Ae.jsx)("span",{className:"ui-dmc__empty",children:a}),t.map((k,v)=>{let S=k.checked!==void 0&&!k.submenu,O=S?k.type==="checkbox"?"menuitemcheckbox":"menuitemradio":"menuitem",C=p?.index===v;return(0,Ae.jsxs)(Ie.Fragment,{children:[k.divider&&v>0&&(0,Ae.jsx)("span",{className:"ui-dmc__sep",role:"separator"}),(0,Ae.jsxs)("div",{className:"ui-dmc__item",role:O,tabIndex:-1,"data-index":v,"aria-checked":S?!!k.checked:void 0,"aria-disabled":k.disabled||void 0,"aria-haspopup":k.submenu?"menu":void 0,"aria-expanded":k.submenu?C:void 0,"aria-controls":k.submenu&&C?`${c}-sub-list`:void 0,"data-danger":k.danger||void 0,"data-rich":k.description?"":void 0,"data-open":C||void 0,onPointerDown:P=>P.preventDefault(),onPointerMove:P=>{let D=P.currentTarget;if(k.disabled){document.activeElement!==u.current&&u.current?.focus({preventScroll:!0});return}document.activeElement!==D&&D.focus({preventScroll:!0}),k.submenu?C?b():g.current!==v&&y(()=>w(v,!1),90,v):p?g.current!==-1&&y(()=>m(null),220,-1):b()},onClick:P=>L(v,P.detail===0),children:[(k.logo||k.icon)&&(0,Ae.jsx)("span",{className:"ui-dmc__icon","data-logo":k.logo?"":void 0,"aria-hidden":"true",children:k.logo??(0,Ae.jsx)(Hd,{icon:k.icon})}),(0,Ae.jsxs)("span",{className:"ui-dmc__label",children:[(0,Ae.jsx)("span",{className:"ui-dmc__text",title:k.label,children:k.label}),k.description&&(0,Ae.jsx)("span",{className:"ui-dmc__desc",title:k.description,children:k.description})]}),k.shortcut&&(0,Ae.jsx)("kbd",{className:"ui-dmc__kbd",children:k.shortcut}),k.submenu&&(0,Ae.jsx)("span",{className:"ui-dmc__more","aria-hidden":"true",children:(0,Ae.jsx)(Od,{})}),S&&(0,Ae.jsx)("span",{className:"ui-dmc__check","aria-hidden":"true",children:k.checked&&(0,Ae.jsx)(qd,{})})]})]},`${v}-${k.label}`)})]}),p&&I&&(0,Ae.jsx)(Id,{id:`${c}-sub`,listId:`${c}-sub-list`,row:()=>T(p.index),items:I,focus:p.focus,label:t[p.index]?.label,onEnter:()=>b(),onBack:E,onPick:n,onClose:r})]})}function Id({id:e,listId:t,row:a,items:i,focus:o,label:n,onEnter:r,onBack:s,onPick:c,onClose:u}){let l=(0,Ie.useRef)(null);return(0,Ie.useLayoutEffect)(()=>{let d=l.current;if(!d)return;ts(d);let p=()=>{let m=a()?.getBoundingClientRect();m&&is(d,new DOMRect(m.left-4,m.top-4,m.width+8,m.height+8),"right","start",4)};return p(),window.addEventListener("resize",p),window.addEventListener("scroll",p,!0),()=>{window.removeEventListener("resize",p),window.removeEventListener("scroll",p,!0),as(d)}},[]),(0,Ie.useEffect)(()=>{o&&Ci(Yi(l.current?.querySelector(".ui-dmc__list")??null)[0])},[o]),(0,Ae.jsx)("div",{ref:l,id:e,className:"ui-dmc__panel","data-sub":"",popover:"manual",onPointerEnter:r,children:(0,Ae.jsx)(es,{id:t,items:i,label:n,onPick:c,onClose:u,onBack:s})})}var Yi=e=>e?[...e.querySelectorAll(':scope > [role^="menuitem"]:not([aria-disabled="true"])')]:[];function Ci(e){e&&(e.focus({preventScroll:!0}),e.scrollIntoView?.({block:"nearest"}))}function Dd(e,t){if(!e)return null;let a=e.querySelectorAll("button, [href], input, [tabindex]");for(let i of a)if(!t?.contains(i))return i;return null}var Bd=e=>window.setTimeout(()=>{let t=document.activeElement;e?.isConnected&&(!t||t===document.body)&&e.focus({preventScroll:!0})});function ts(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function as(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function is(e,t,a,i,o){e.style.setProperty("--ui-dmc-trigger-w",`${Math.round(t.width)}px`);let r=document.documentElement.clientWidth||window.innerWidth,s=window.innerHeight;e.style.maxHeight="";let c=e.offsetWidth,u=e.offsetHeight,l={bottom:s-t.bottom-o-8,top:t.top-o-8,right:r-t.right-o-8,left:t.left-o-8},d={top:"bottom",bottom:"top",left:"right",right:"left"},p=a,m=i,f,g,h=p==="top"||p==="bottom";if(l[p]<(h?u:c)&&l[d[p]]>l[p]&&(p=d[p]),!h&&l[p]<c)p="bottom",f=t.bottom-2,g=Math.min(Math.max(8,t.left+16),r-8-c),e.style.maxHeight=`${Math.max(120,s-f-8)}px`;else if(p==="top"||p==="bottom"){let b=Math.min(u,Math.max(120,l[p]));f=p==="bottom"?t.bottom+o:t.top-o-b,g=m==="start"?t.left:t.right-c,m==="start"&&g+c>r-8&&t.right-c>=8?(m="end",g=t.right-c):m==="end"&&g<8&&t.left+c<=r-8&&(m="start",g=t.left),g=Math.min(Math.max(8,g),r-8-c),u>b&&(e.style.maxHeight=`${b}px`)}else g=p==="right"?t.right+o:t.left-o-c,f=m==="start"?t.top:t.bottom-u,f+u>s-8&&(f=Math.max(8,s-8-u)),f<8&&(f=8),u>s-16&&(e.style.maxHeight=`${s-16}px`);e.style.top=`${Math.round(f)}px`,e.style.left=`${Math.round(g)}px`,e.dataset.side=p,e.dataset.align=m}var Fd=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function Hd({icon:e}){return Fd(e)?(0,Ae.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],o)=>(0,Ie.createElement)(t,{...i,key:String(a??o)}))}):(0,Ae.jsx)(Ae.Fragment,{children:e})}function Od(){return(0,Ae.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Ae.jsx)("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function qd(){return(0,Ae.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Ae.jsx)("path",{className:"ui-dmc__tick",d:"M5 14 8.5 17.5 19 6.5",pathLength:1})})}var $d=`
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
`;var os=F(le(),1),Ot=F(U(),1);function ns({title:e,text:t,action:a,icon:i=Ud,bare:o,tall:n,className:r,...s}){return(0,Ot.jsxs)(Ot.Fragment,{children:[(0,Ot.jsx)("style",{href:"ui-empty-state-clean",precedence:"default",children:Kd}),(0,Ot.jsxs)("div",{className:["ui-estc",r].filter(Boolean).join(" "),"data-bare":o||void 0,"data-tall":n||void 0,...s,children:[i!=null&&i!==!1&&(0,Ot.jsx)("span",{className:"ui-estc__icon","aria-hidden":"true",children:(0,Ot.jsx)(Vd,{icon:i})}),(0,Ot.jsx)("p",{className:"ui-estc__title",children:e}),t!=null&&t!==!1&&(0,Ot.jsx)("p",{className:"ui-estc__text",children:t}),a!=null&&a!==!1&&(0,Ot.jsx)("div",{className:"ui-estc__action",children:a})]})]})}var Wd=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function Vd({icon:e}){return Wd(e)?(0,Ot.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],o)=>(0,os.createElement)(t,{...i,key:String(a??o),..."strokeWidth"in i?{strokeWidth:jd}:null}))}):(0,Ot.jsx)(Ot.Fragment,{children:e})}var jd=1.9,wn={stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.5"},Ud=[["path",{d:"M8 17H16",...wn}],["path",{d:"M8 13H12",...wn}],["path",{d:"M13 2.5V3C13 5.82843 13 7.24264 13.8787 8.12132C14.7574 9 16.1716 9 19 9H19.5M20 10.6569V14C20 17.7712 20 19.6569 18.8284 20.8284C17.6569 22 15.7712 22 12 22C8.22876 22 6.34315 22 5.17157 20.8284C4 19.6569 4 17.7712 4 14V9.45584C4 6.21082 4 4.58831 4.88607 3.48933C5.06508 3.26731 5.26731 3.06508 5.48933 2.88607C6.58831 2 8.21082 2 11.4558 2C12.1614 2 12.5141 2 12.8372 2.11401C12.9044 2.13772 12.9702 2.165 13.0345 2.19575C13.3436 2.34355 13.593 2.593 14.0919 3.09188L18.8284 7.82843C19.4065 8.40649 19.6955 8.69552 19.8478 9.06306C20 9.4306 20 9.83935 20 10.6569Z",...wn}]],Kd=`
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
`;var Ia=F(le(),1),Ca=F(U(),1);function rs({label:e,hint:t,error:a,required:i=!1,optional:o=!1,counter:n,disabled:r=!1,htmlFor:s,className:c,children:u,...l}){let d=(0,Ia.useId)();if(typeof u!="function"&&!(0,Ia.isValidElement)(u)){let N=Ia.Children.toArray(u);N.length===1&&(0,Ia.isValidElement)(N[0])&&(u=N[0])}let p=typeof u=="function"?null:(0,Ia.isValidElement)(u)?u:null,m=p?.props??{},f=typeof m.id=="string"&&m.id||s||`${d}-control`,g=`${d}-label`,h=`${d}-message`,b=`${d}-count`,y=!!a,T=Xi(a)?a:Xi(t)?t:null,w=Xi(n),E=[typeof m["aria-describedby"]=="string"?m["aria-describedby"]:null,T?h:null,w?b:null].filter(Boolean).join(" ")||void 0,L={id:f,"aria-describedby":E,"aria-invalid":y||void 0,"aria-required":i||void 0,labelId:g,disabled:r||void 0},_=null;if(typeof u=="function")_=u(L);else if(p){let N=typeof p.type=="string"?p.type:null,M=N!==null&&Gd.includes(N),A=m["aria-label"]!=null||m["aria-labelledby"]!=null;_=(0,Ia.cloneElement)(p,{id:f,"aria-describedby":E,"aria-invalid":y||m["aria-invalid"]||void 0,"aria-required":i||m["aria-required"]||void 0,...M&&i?{required:!0}:null,...N!==null&&!M&&!A&&e!=null?{"aria-labelledby":g}:null,...r?{disabled:!0}:null})}return(0,Ca.jsxs)("div",{...l,className:["ui-fldc",c].filter(Boolean).join(" "),"data-invalid":y||void 0,"data-disabled":r||void 0,children:[(0,Ca.jsx)("style",{href:"ui-form-field-clean",precedence:"default",children:Yd}),e!=null&&(0,Ca.jsxs)("div",{className:"ui-fldc__head",children:[(0,Ca.jsxs)("label",{className:"ui-fldc__label",id:g,htmlFor:f,children:[e,i&&(0,Ca.jsx)("span",{className:"ui-fldc__required","aria-hidden":"true",children:"*"})]}),o&&!i&&(0,Ca.jsx)("span",{className:"ui-fldc__optional",children:x("aui.optional")})]}),_,(T||w)&&(0,Ca.jsxs)("div",{className:"ui-fldc__foot",children:[(0,Ca.jsx)("p",{className:"ui-fldc__message",id:h,dir:"auto","aria-live":Xi(a)?"polite":void 0,children:T},Xi(a)?"error":"hint"),w&&(0,Ca.jsx)("span",{className:"ui-fldc__count",id:b,children:n})]})]})}var Gd=["input","select","textarea"],Xi=e=>e!=null&&typeof e!="boolean"&&e!=="",Yd=`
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
`;var ss=F(le(),1),ma=F(U(),1);function ht({icon:e,label:t,variant:a="ghost",size:i="md",pressed:o,title:n,className:r,type:s="button",...c}){let u=Xd.includes(a)?a:"ghost",l=i==="sm"?"sm":"md";return(0,ma.jsxs)(ma.Fragment,{children:[(0,ma.jsx)("style",{href:"ui-icon-button-clean",precedence:"default",children:ep}),(0,ma.jsx)("button",{type:s,className:["ui-icbc",r].filter(Boolean).join(" "),"data-variant":u,"data-size":l,"aria-label":t,title:n??t,"aria-pressed":o,...c,children:(0,ma.jsx)("span",{className:"ui-icbc__icon","aria-hidden":"true",children:(0,ma.jsx)(Qd,{icon:e})})})]})}var Xd=["ghost","secondary","primary"],Zd=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function Qd({icon:e}){return Zd(e)?(0,ma.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],o)=>(0,ss.createElement)(t,{...i,key:String(a??o),..."strokeWidth"in i?{strokeWidth:Jd}:null}))}):(0,ma.jsx)(ma.Fragment,{children:e})}var Jd=1.9,ep=`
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
`;var cs=F(le(),1),fa=F(U(),1);function tp({keys:e,size:t="sm",platform:a,className:i,children:o,...n}){let r=cp(),s=a==="mac"||a==="other"?a:r,u=(e==null?[]:(typeof e=="string"?[e]:[...e]).filter(l=>typeof l=="string"&&l.trim()!=="")).map(l=>np(l,s));return!u.length&&(o==null||o===!1||o==="")?null:(0,fa.jsxs)(fa.Fragment,{children:[(0,fa.jsx)("style",{href:"ui-kbd-clean",precedence:"default",children:lp}),(0,fa.jsx)("kbd",{className:["ui-kbdc",i].filter(Boolean).join(" "),"data-size":t==="md"?"md":"sm","data-os":s,...n,children:u.length?(0,fa.jsxs)(fa.Fragment,{children:[(0,fa.jsx)("span",{className:"ui-kbdc__keys","aria-hidden":"true",children:u.map((l,d)=>(0,fa.jsx)("span",{className:"ui-kbdc__key","data-glyph":l.glyph?"":void 0,children:l.label},d))}),(0,fa.jsx)("span",{className:"ui-kbdc__sr",children:u.map(l=>l.spoken).join(" ")})]}):o})]})}var ap={mod:{mac:"\u2318",other:"Ctrl",spoken:["Command","Control"],glyph:!0},cmd:{mac:"\u2318",other:"\u2318",spoken:["Command","Command"],glyph:!0},ctrl:{mac:"\u2303",other:"Ctrl",spoken:["Control","Control"],glyph:!0},alt:{mac:"\u2325",other:"Alt",spoken:["Option","Alt"],glyph:!0},shift:{mac:"\u21E7",other:"Shift",spoken:["Shift","Shift"],glyph:!0},enter:{mac:"\u21B5",other:"Enter",spoken:["Return","Enter"],glyph:!0},esc:{mac:"Esc",other:"Esc",spoken:["Escape","Escape"]},tab:{mac:"Tab",other:"Tab",spoken:["Tab","Tab"]},space:{mac:"Space",other:"Space",spoken:["Space","Space"]},backspace:{mac:"\u232B",other:"Backspace",spoken:["Delete","Backspace"],glyph:!0},delete:{mac:"\u2326",other:"Del",spoken:["Forward delete","Delete"],glyph:!0},up:{mac:"\u2191",other:"\u2191",spoken:["Up arrow","Up arrow"],glyph:!0},down:{mac:"\u2193",other:"\u2193",spoken:["Down arrow","Down arrow"],glyph:!0},left:{mac:"\u2190",other:"\u2190",spoken:["Left arrow","Left arrow"],glyph:!0},right:{mac:"\u2192",other:"\u2192",spoken:["Right arrow","Right arrow"],glyph:!0},pageup:{mac:"PgUp",other:"PgUp",spoken:["Page up","Page up"]},pagedown:{mac:"PgDn",other:"PgDn",spoken:["Page down","Page down"]},home:{mac:"Home",other:"Home",spoken:["Home","Home"]},end:{mac:"End",other:"End",spoken:["End","End"]}},ip={command:"cmd",meta:"cmd","\u2318":"cmd",control:"ctrl",option:"alt",opt:"alt",return:"enter",escape:"esc",del:"delete",arrowup:"up",arrowdown:"down",arrowleft:"left",arrowright:"right",pgup:"pageup",pgdn:"pagedown"},op={".":"Period",",":"Comma","/":"Slash","\\":"Backslash","?":"Question mark","[":"Left bracket","]":"Right bracket","-":"Minus","+":"Plus","=":"Equals",";":"Semicolon","'":"Quote","`":"Backtick"},np=(e,t)=>{let a=e.trim(),i=ip[a.toLowerCase()]??a.toLowerCase(),o=ap[i];if(o){let r=t==="mac",s=hn(r?o.mac:o.other);return{label:s,spoken:hn(o.spoken[r?0:1]),glyph:!!o.glyph&&s.length===1}}let n=a.length===1?a.toUpperCase():a;return{label:n,spoken:op[a]??n,glyph:!1}},rp=()=>()=>{},sp=()=>{if(typeof navigator>"u")return!1;let e=navigator;return/mac|iphone|ipad|ipod/i.test(e.userAgentData?.platform||e.platform||e.userAgent||"")},cp=()=>(0,cs.useSyncExternalStore)(rp,sp,()=>!1)?"mac":"other",lp=`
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
`;var Da=F(le(),1),_e=F(U(),1),ls=12;function up({notices:e,onDismiss:t,className:a}){let[i,o]=(0,Da.useState)(e),[n,r]=(0,Da.useState)(new Set),s=(0,Da.useRef)(new Set),[c,u]=(0,Da.useState)(e);e!==c&&(u(e),o(e.filter(b=>!s.current.has(b.id))));let[l,d]=(0,Da.useState)({}),p=(0,Da.useRef)(new Map),m=i.filter(b=>!n.has(b.id)),f=Math.min(m.length-1,2);(0,Da.useLayoutEffect)(()=>{let b=()=>{let T={};p.current.forEach((w,E)=>T[E]=w.scrollHeight+w.offsetHeight-w.clientHeight),d(T)};b();let y=new ResizeObserver(b);return p.current.forEach(T=>y.observe(T)),()=>y.disconnect()},[i]);let g=b=>{r(y=>new Set(y).add(b.id)),t?.(b),window.setTimeout(()=>{s.current.add(b.id),o(y=>y.filter(T=>T.id!==b.id)),r(y=>{let T=new Set(y);return T.delete(b.id),T})},320)},h=m[0]?l[m[0].id]??0:0;return(0,_e.jsxs)(_e.Fragment,{children:[(0,_e.jsx)("style",{href:"ui-notification-stack-clean",precedence:"default",children:fp}),(0,_e.jsx)("section",{className:["ui-nsc",a].filter(Boolean).join(" "),"aria-label":x("aui.notifications"),style:{height:m.length?h+f*ls:0},children:i.map(b=>{let y=m.findIndex(N=>N.id===b.id),T=y===-1,w=Math.max(0,y);if(!T&&w>3)return null;let E=!T&&w>0,L=T||w===0?0:h-Math.min(l[b.id]??h,h)+Math.min(w,2)*ls,_=T?1:1-Math.min(w,2)*.05;return(0,_e.jsxs)("article",{ref:N=>{N?p.current.set(b.id,N):p.current.delete(b.id)},className:"ui-nsc__card","data-depth":T?void 0:w,"data-leaving":T||void 0,"aria-labelledby":`${b.id}-title`,"aria-hidden":E||void 0,inert:E||T,style:{zIndex:T?10:10-w,transform:T?void 0:`translateY(${L}px) scale(${_})`,opacity:w>2?0:void 0,maxHeight:E&&h?h:void 0},children:[(0,_e.jsx)(dp,{kind:b.pattern??"orbit"}),(0,_e.jsxs)("div",{className:"ui-nsc__body",children:[(0,_e.jsxs)("div",{className:"ui-nsc__top",children:[b.badge?(0,_e.jsx)("span",{className:"ui-nsc__badge",dir:"auto",title:b.badge,children:b.badge}):(0,_e.jsx)("span",{}),(0,_e.jsx)("button",{type:"button",className:"ui-nsc__close","aria-label":x("aui.dismiss",{title:b.title}),onClick:N=>{N.stopPropagation(),g(b)},children:(0,_e.jsx)(pp,{})})]}),(0,_e.jsx)("h3",{id:`${b.id}-title`,className:"ui-nsc__title",dir:"auto",children:b.title}),(0,_e.jsx)("p",{className:"ui-nsc__text",dir:"auto",children:b.text}),b.action&&(b.action.href?(0,_e.jsxs)("a",{className:"ui-nsc__btn",dir:"auto",href:b.action.href,onClick:b.action.onClick,...b.action.external?{target:"_blank",rel:"noreferrer"}:{},children:[b.action.label,b.action.external&&(0,_e.jsx)(mp,{})]}):(0,_e.jsx)("button",{type:"button",className:"ui-nsc__btn",dir:"auto",onClick:b.action.onClick,children:b.action.label}))]})]},b.id)})})]})}function dp({kind:e}){return(0,_e.jsxs)("svg",{className:"ui-nsc__pattern",viewBox:"0 0 220 160",fill:"none","aria-hidden":"true",children:[e==="orbit"&&(0,_e.jsxs)(_e.Fragment,{children:[(0,_e.jsx)("circle",{cx:"190",cy:"10",r:"46"}),(0,_e.jsx)("circle",{cx:"190",cy:"10",r:"86"}),(0,_e.jsx)("circle",{cx:"190",cy:"10",r:"128"}),(0,_e.jsx)("path",{d:"M60 160 220 0M0 58h220M150 0v160"}),(0,_e.jsx)("circle",{cx:"150",cy:"58",r:"3.5",className:"ui-nsc__dot"})]}),e==="grid"&&(0,_e.jsxs)(_e.Fragment,{children:[[30,60,90,120,150,180,210].map(t=>(0,_e.jsx)("path",{d:`M${t} 0v160`},`x${t}`)),[20,50,80,110,140].map(t=>(0,_e.jsx)("path",{d:`M0 ${t}h220`},`y${t}`)),(0,_e.jsx)("rect",{x:"150",y:"50",width:"30",height:"30",className:"ui-nsc__fill"}),(0,_e.jsx)("circle",{cx:"180",cy:"50",r:"3.5",className:"ui-nsc__dot"})]}),e==="rays"&&(0,_e.jsxs)(_e.Fragment,{children:[[0,1,2,3,4,5,6,7].map(t=>(0,_e.jsx)("path",{d:`M210 6 L${210-Math.cos(t*Math.PI/16)*230} ${6+Math.sin(t*Math.PI/16)*230}`},t)),(0,_e.jsx)("path",{d:"M120 6a90 90 0 0 0 90 90"}),(0,_e.jsx)("circle",{cx:"146",cy:"70",r:"3.5",className:"ui-nsc__dot"})]})]})}var pp=()=>(0,_e.jsx)("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round","aria-hidden":"true",children:(0,_e.jsx)("path",{d:"m4 4 8 8M12 4l-8 8"})}),mp=()=>(0,_e.jsx)("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,_e.jsx)("path",{d:"M5 11 11 5M6 5h5v5"})}),fp=`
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
`;var qt=F(le(),1),dt=F(U(),1);function us({value:e,defaultValue:t=null,onValueChange:a,min:i,max:o,step:n=1,largeStep:r,unit:s,prefix:c,locale:u,formatOptions:l,label:d,hint:p,error:m,optional:f=!1,size:g="md",className:h,inputClassName:b,id:y,name:T,form:w,disabled:E,readOnly:L,placeholder:_,onKeyDown:N,onBlur:M,ref:A,"aria-describedby":I,...k}){let v=(0,qt.useId)(),S=y??`${v}-input`,O=`${v}-message`,C=(0,qt.useRef)(null),[P,D]=(0,qt.useState)(t),B=e!==void 0,q=B?e:P,V=q!=null&&Number.isFinite(q)?q:null,[j,H]=(0,qt.useState)(null),$=n>0&&Number.isFinite(n)?n:1,Y=r&&r>0?r:$*10,R=i??-1/0,W=o??1/0,ee=(0,qt.useMemo)(()=>{try{return new Intl.NumberFormat(u,l)}catch{return new Intl.NumberFormat(Ke(),l)}},[u,l]),Q=l?.style==="percent",te=(0,qt.useMemo)(()=>bp(ee),[ee]),G=j??(V===null?"":ee.format(V)),he=!!m||k["aria-invalid"]===!0||k["aria-invalid"]==="true",Xe=yo(m)?m:yo(p)?p:null,nt=hp.includes(g)?g:"md",ie=d==null&&!k["aria-label"]&&!k["aria-labelledby"]&&typeof _=="string"?_:void 0,ne=K=>Math.min(W,Math.max(R,K)),pe=K=>{B||D(K),K!==V&&a?.(K)},Ze=K=>{let ae=K.replace(/[\s  ]/g,"");if(ae==="")return null;te.group&&(ae=ae.split(te.group).join("")),te.decimal!=="."&&(ae=ae.split(te.decimal).join("."));let de=/^[-−]|[-−]$|^\(.*\)$/.test(ae);if(ae=ae.replace(/[^\d.]/g,""),ae===""||ae==="."||(ae.match(/\./g)?.length??0)>1)return NaN;let ve=Number(ae)*(de?-1:1);return Q?ve/100:ve},Ct=()=>{if(j===null)return;let K=Ze(j);if(H(null),K===null)return pe(null);Number.isFinite(K)&&pe(ne(kn(K,$)))},ze=(K,ae=$)=>{if(E||L)return;let de=j!==null?Ze(j):V,ve=de!==null&&Number.isFinite(de)?de:null,Fe=Number.isFinite(R)?R:0,wt;if(ve===null)wt=ne(Number.isFinite(R)?R:0);else if(ae!==$)wt=ne(kn(Fe+Math.round((ve+K*ae-Fe)/$)*$,$));else{let za=(ve-Fe)/ae,ri=K>0?Math.floor(za+1e-9)+1:Math.ceil(za-1e-9)-1;wt=ne(kn(Fe+ri*ae,ae))}if(H(null),wt===ve){j!==null&&pe(wt);return}pe(wt),Nn(C.current,K)},Qe=V!==null&&V<=R,It=V!==null&&V>=W,Ut=(0,qt.useRef)(null),Kt=()=>{Ut.current&&window.clearTimeout(Ut.current.timer),Ut.current=null},ni=(0,qt.useRef)(ze);ni.current=ze;let Ra=K=>{Kt(),ni.current(K);let ae=de=>{Ut.current={dir:K,timer:window.setTimeout(()=>{ni.current(K),ae(de>=400?120:Math.max(40,de*.9))},de)}};ae(400)};(0,qt.useEffect)(()=>Kt,[]),(0,qt.useEffect)(()=>{Ut.current&&(Ut.current.dir>0&&It||Ut.current.dir<0&&Qe)&&Kt()},[It,Qe]);let se=typeof s=="string"?s:"",be=V===null?void 0:`${typeof c=="string"?c:""}${ee.format(V)}${se?` ${se}`:""}`,ke=K=>{let ae=E||L||(K>0?It:Qe);return(0,dt.jsx)("button",{type:"button",className:"ui-nmic__step",tabIndex:-1,"aria-label":K>0?x("aui.increase"):x("aui.decrease"),"aria-controls":S,"aria-disabled":ae||void 0,disabled:E,onPointerDown:de=>{de.button===0&&(de.preventDefault(),ae||Ra(K))},onPointerUp:Kt,onPointerLeave:Kt,onPointerCancel:Kt,onContextMenu:de=>de.preventDefault(),onClick:de=>{de.detail===0&&!ae&&ze(K)},children:K>0?(0,dt.jsx)(xp,{}):(0,dt.jsx)(vp,{})})};return(0,dt.jsxs)("div",{className:["ui-nmic",h].filter(Boolean).join(" "),"data-size":nt,"data-invalid":he||void 0,"data-disabled":E||void 0,"data-readonly":L||void 0,children:[(0,dt.jsx)("style",{href:"ui-number-input-clean",precedence:"default",children:yp}),d!=null&&(0,dt.jsxs)("div",{className:"ui-nmic__head",children:[(0,dt.jsx)("label",{className:"ui-nmic__label",htmlFor:S,children:d}),f&&(0,dt.jsx)("span",{className:"ui-nmic__optional",children:x("aui.optional")})]}),(0,dt.jsxs)("div",{className:"ui-nmic__box",onPointerDown:K=>{K.target===C.current||K.target.closest("button")||(K.preventDefault(),C.current?.focus())},children:[c!=null&&(0,dt.jsx)("span",{className:"ui-nmic__affix","data-side":"start",children:c}),(0,dt.jsx)("input",{...k,ref:K=>{C.current=K,typeof A=="function"?A(K):A&&(A.current=K)},id:S,className:["ui-nmic__input",b].filter(Boolean).join(" "),type:"text",inputMode:R<0?"text":!Number.isInteger($)||te.decimals||Q?"decimal":"numeric",role:"spinbutton",autoComplete:"off",autoCorrect:"off",spellCheck:!1,value:G,placeholder:_,disabled:E,readOnly:L,form:w,"aria-label":k["aria-label"]??ie,"aria-valuenow":V??void 0,"aria-valuemin":Number.isFinite(R)?R:void 0,"aria-valuemax":Number.isFinite(W)?W:void 0,"aria-valuetext":be,"aria-invalid":he||void 0,"aria-describedby":[I,Xe?O:null].filter(Boolean).join(" ")||void 0,style:{width:`calc(${Math.max(2,(G||_||"").length)}ch + 2px)`,...k.style},onChange:K=>H(K.target.value.replace(gp,"")),onBlur:K=>{Ct(),M?.(K)},onKeyDown:K=>{if(N?.(K),K.defaultPrevented||K.nativeEvent.isComposing)return;let ae={ArrowUp:()=>ze(1),ArrowDown:()=>ze(-1),PageUp:()=>ze(1,Y),PageDown:()=>ze(-1,Y),Enter:()=>Ct(),Escape:()=>H(null)};Number.isFinite(R)&&(ae.Home=()=>(H(null),pe(R),Nn(C.current,-1))),Number.isFinite(W)&&(ae.End=()=>(H(null),pe(W),Nn(C.current,1)));let de=ae[K.key];!de||L||K.key==="Escape"&&j===null||(K.key!=="Enter"&&K.preventDefault(),de())}}),s!=null&&(0,dt.jsx)("span",{className:"ui-nmic__affix","data-side":"end",children:s}),(0,dt.jsxs)("span",{className:"ui-nmic__steps",children:[ke(-1),ke(1)]})]}),T&&(0,dt.jsx)("input",{type:"hidden",name:T,form:w,value:V??"",disabled:E}),Xe&&(0,dt.jsx)("p",{className:"ui-nmic__message",id:O,dir:"auto","aria-live":yo(m)?"polite":void 0,children:Xe},yo(m)?"error":"hint")]})}var hp=["sm","md","lg"],gp=/[^\d.,'’\s  \-−%]/g,yo=e=>e!=null&&typeof e!="boolean"&&e!=="";function bp(e){let t=e.formatToParts(-12345.6789);return{group:t.find(a=>a.type==="group")?.value??"",decimal:t.find(a=>a.type==="decimal")?.value??".",decimals:(e.resolvedOptions().minimumFractionDigits??0)>0}}function kn(e,t){let a=Math.max(10,(String(t).split(".")[1]??"").length);return Number(e.toFixed(Math.min(a,15)))}function Nn(e,t){!e||typeof e.animate!="function"||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||e.animate([{transform:`translateY(${t*5}px)`,opacity:.35,filter:"blur(1.5px)"},{transform:"none",opacity:1,filter:"none"}],{duration:220,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}function vp(){return(0,dt.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:(0,dt.jsx)("path",{d:"M20 12H4"})})}function xp(){return(0,dt.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:(0,dt.jsx)("path",{d:"M12 4v16M20 12H4"})})}var yp=`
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
`;var Le=F(le(),1),He=F(U(),1),Mn=e=>String(e).padStart(2,"0"),_p=e=>e>=86400?`${Math.floor(e/86400)}d ${Math.floor(e%86400/3600)}h`:e>=3600?`${Math.floor(e/3600)}:${Mn(Math.floor(e%3600/60))}:${Mn(e%60)}`:`${Math.floor(e/60)}:${Mn(e%60)}`,wp=24,kp=e=>e.normalize("NFKC").replace(/[\u0660-\u0669]/g,t=>String(t.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,t=>String(t.charCodeAt(0)-1776)),Np=()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,ds={check:"M5.5 12.5l4 4L18.5 8",alert:"M12 8v4.5M12 16h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z"};function Mp({length:e=6,separator:t=!1,numeric:a=!0,value:i,defaultValue:o="",onChange:n,onComplete:r,status:s="idle",errorMessage:c=x("aui.otp.error"),clearOnError:u=!0,successLabel:l=x("aui.otp.verified"),onResend:d,resendIn:p=30,align:m="start",disabled:f=!1,autoFocus:g=!1,label:h=x("aui.otp.label"),className:b}){let y=Number.isFinite(e)?Math.min(wp,Math.max(1,Math.floor(e))):6,T=Number.isFinite(p)&&p>0?Math.floor(p):0,w=K=>{let ae="";for(let de of kp(String(K??""))){let ve=a?/[0-9]/.test(de)?de:"":/[a-z0-9]/i.test(de)?de.toUpperCase():"";ve&&ae.length<y&&(ae+=ve)}return ae},[E,L]=(0,Le.useState)(()=>w(o)),_=w(i??E),[N,M]=(0,Le.useState)(Math.min(_.length,y-1)),[A,I]=(0,Le.useState)(!1),[k,v]=(0,Le.useState)(!1),[S,O]=(0,Le.useState)(!1),[C,P]=(0,Le.useState)(!1),[D,B]=(0,Le.useState)(T),[q,V]=(0,Le.useState)(""),j=(0,Le.useRef)(null),H=(0,Le.useRef)(null),$=(0,Le.useRef)(null),Y=(0,Le.useRef)(null),R=(0,Le.useRef)(null),W=(0,Le.useRef)([]),ee=(0,Le.useRef)([]),Q=(0,Le.useId)(),te=(0,Le.useRef)(_),G=(0,Le.useRef)([]),he=(0,Le.useRef)([]),Xe=(0,Le.useRef)(0),nt=(0,Le.useRef)(null);if(te.current!==_){let K=te.current,ae=[..._].map((Fe,wt)=>Fe!==K[wt]),de=ae.indexOf(!0),ve=ae.filter(Boolean).length>1;ae.forEach((Fe,wt)=>{Fe&&(G.current[wt]=++Xe.current,he.current[wt]=ve?(wt-de)*45:0)}),te.current=_,nt.current!==_&&M(Math.min(_.length,y-1)),nt.current=null}let ie=Math.min(N,_.length,y-1),ne=t===!0?Math.floor(y/2):typeof t=="number"?t:0,pe=s==="verifying"||s==="success",Ze=pe||C||f,Ct=s==="error"&&k,ze=!pe&&!f&&(A||_.length>0&&_.length<y),Qe=(K,ae,de=!0)=>{nt.current=K,i===void 0&&L(K),K!==_&&n?.(K),M(Math.max(0,Math.min(ae,K.length,y-1))),de&&(k&&K.length&&v(!1),K.length===y&&K!==_&&r?.(K))},It=K=>{if(Ze)return;let ae=K.value,de=K.selectionStart??ae.length,ve=w(ae),Fe=w(ae.slice(0,de)).length;if(ve===_){K.value=_,Ra();return}Qe(ve,Fe)},Ut=K=>{if(K.preventDefault(),Ze)return;let ae=w(K.clipboardData.getData("text"));if(!ae)return;if(ae.length>=y)return Qe(ae.slice(0,y),y-1);let de=(_.slice(0,ie)+ae+_.slice(ie+ae.length)).slice(0,y);Qe(de,ie+ae.length)},Kt=K=>{let ae=Math.min(_.length,y-1),de={ArrowLeft:ie-1,ArrowRight:ie+1,Home:0,End:ae,ArrowUp:0,ArrowDown:ae};K.key in de&&!K.shiftKey&&!K.metaKey&&(K.preventDefault(),M(Math.max(0,Math.min(de[K.key],ae))))},ni=K=>{let ae=W.current.findIndex(de=>de&&K<de.getBoundingClientRect().right+4);ae<0&&(ae=y-1),M(Math.min(ae,_.length,y-1)),requestAnimationFrame(Ra)},Ra=()=>{let K=j.current;if(!K||document.activeElement!==K)return;let ae=Math.min(N,_.length,y-1);ae<_.length?K.setSelectionRange(ae,ae+1):K.setSelectionRange(ae,ae)};(0,Le.useLayoutEffect)(Ra),(0,Le.useEffect)(()=>{g&&j.current?.focus({preventScroll:!0})},[g]),(0,Le.useLayoutEffect)(()=>{let K=$.current,ae=W.current[ie];if(K&&ae){let Fe=!K.dataset.ready;Fe&&(K.style.transition="none"),K.style.width=`${ae.offsetWidth}px`,K.style.height=`${ae.offsetHeight}px`,K.style.transform=`translate(${ae.offsetLeft}px, ${ae.offsetTop}px)`,Fe&&(K.dataset.ready="1",K.offsetWidth,K.style.transition="")}let de=Y.current,ve=H.current;if(de&&ve&&R.current){let Fe=s==="success"?R.current.offsetWidth:ve.offsetWidth;de.style.width=`${Fe}px`;let wt=ve.parentElement?.parentElement,za=0;if(wt&&Fe>ve.offsetWidth){let ri=wt.getBoundingClientRect(),yi=ve.getBoundingClientRect(),_i=yi.left+yi.width/2-Fe/2;za=Math.min(Math.max(_i,ri.left),ri.right-Fe)-_i}de.style.marginLeft=za?`${za}px`:""}}),(0,Le.useEffect)(()=>{let K=H.current;if(!K)return;let ae=new ResizeObserver(()=>{let de=$.current,ve=W.current[ie];de&&ve&&(de.style.width=`${ve.offsetWidth}px`,de.style.height=`${ve.offsetHeight}px`,de.style.transform=`translate(${ve.offsetLeft}px, ${ve.offsetTop}px)`),Y.current&&s!=="success"&&(Y.current.style.width=`${K.offsetWidth}px`)});return ae.observe(K),()=>ae.disconnect()},[ie,s]);let se=(0,Le.useRef)(s);(0,Le.useEffect)(()=>{let K=se.current;if(se.current=s,s!==K){if(s==="verifying"&&V(x("aui.otp.verifying")),s==="success"&&V(l),s!=="error"){v(!1);return}v(!0),V(typeof c=="string"?c:x("aui.otp.errorShort")),Np()||H.current?.animate([{transform:"none"},{transform:"translateX(-6px)"},{transform:"translateX(5px)"},{transform:"translateX(-3px)"},{transform:"translateX(2px)"},{transform:"none"}],{duration:420,easing:"ease-out"}),u&&(P(!0),ee.current.push(window.setTimeout(()=>O(!0),700),window.setTimeout(()=>{O(!1),P(!1),Qe("",0,!1)},980)))}},[s]),(0,Le.useEffect)(()=>()=>ee.current.forEach(clearTimeout),[]),(0,Le.useEffect)(()=>{if(D<=0){d&&T>0&&V(x("aui.otp.canResend"));return}let K=window.setTimeout(()=>B(ae=>ae-1),1e3);return()=>clearTimeout(K)},[D]);let be=()=>{d?.(),B(T),V(x("aui.otp.newCode"))},ke=[];for(let K=0;K<y;K++){ne>0&&ne<y&&K===ne&&ke.push((0,He.jsx)("span",{className:"ui-otpc__sep"},"sep"));let ae=_[K];ke.push((0,He.jsx)("span",{ref:de=>{W.current[K]=de},className:"ui-otpc__box","data-filled":ae?"":void 0,style:{"--i":K},children:ae&&(0,He.jsx)("span",{className:"ui-otpc__char",style:{animationDelay:`${he.current[K]??0}ms`},children:ae},G.current[K])},K))}return(0,He.jsxs)("div",{className:["ui-otpc",b].filter(Boolean).join(" "),"data-status":s,"data-error":Ct||void 0,"data-align":m,"data-disabled":f||void 0,children:[(0,He.jsx)("style",{href:"ui-otp-input-clean",precedence:"default",children:Cp}),(0,He.jsx)("div",{className:"ui-otpc__field",children:(0,He.jsxs)("div",{ref:H,className:"ui-otpc__slots",dir:"ltr","data-clearing":S||void 0,style:{"--n":y,"--sep-w":ne>0&&ne<y?"calc(var(--ui-otpc-gap) + 8px)":"0px"},children:[ke,(0,He.jsx)("span",{ref:$,className:"ui-otpc__ring","data-show":ze||void 0,"aria-hidden":"true",children:(0,He.jsx)("span",{className:"ui-otpc__caret","data-show":A&&!_[ie]&&!Ze||void 0})}),(0,He.jsx)("span",{ref:Y,className:"ui-otpc__pill","aria-hidden":"true",children:(0,He.jsxs)("span",{ref:R,className:"ui-otpc__pill-inner",children:[(0,He.jsx)("svg",{viewBox:"0 0 24 24",className:"ui-otpc__check","aria-hidden":"true",children:(0,He.jsx)("path",{d:ds.check,pathLength:1})}),(0,He.jsx)("span",{className:"ui-otpc__pill-text",title:l,children:l})]})}),(0,He.jsx)("input",{ref:j,className:"ui-otpc__input",type:"text",value:_,inputMode:a?"numeric":"text",pattern:a?"[0-9]*":void 0,autoComplete:"one-time-code",autoCapitalize:a?"off":"characters",autoCorrect:"off",spellCheck:!1,enterKeyHint:"done","aria-label":`${h}, ${x(a?"aui.otp.digits":"aui.otp.characters",{count:y})}`,"aria-invalid":Ct||void 0,"aria-describedby":Ct?`${Q}-msg`:void 0,disabled:f,readOnly:pe||C,onChange:K=>It(K.currentTarget),onPaste:Ut,onKeyDown:Kt,onFocus:()=>{I(!0),requestAnimationFrame(Ra)},onBlur:()=>I(!1),onPointerUp:K=>ni(K.clientX),onSelect:K=>{let ae=K.currentTarget,de=ie<_.length?[ie,ie+1]:[ie,ie];(ae.selectionStart!==de[0]||ae.selectionEnd!==de[1])&&Ra()}})]})}),(0,He.jsx)("div",{className:"ui-otpc__msg","data-show":Ct||void 0,children:(0,He.jsx)("div",{className:"ui-otpc__msg-inner",children:(0,He.jsxs)("p",{id:`${Q}-msg`,className:"ui-otpc__msg-text",children:[(0,He.jsx)("svg",{viewBox:"0 0 24 24",className:"ui-otpc__alert","aria-hidden":"true",children:(0,He.jsx)("path",{d:ds.alert})}),(0,He.jsx)("span",{children:c})]})})}),d&&(0,He.jsxs)("div",{className:"ui-otpc__resend","data-hidden":s==="success"||void 0,children:[(0,He.jsx)("span",{className:"ui-otpc__resend-q",children:x("aui.otp.didntGet")})," ",D>0?(0,He.jsxs)("span",{className:"ui-otpc__swap ui-otpc__wait",children:[x("aui.otp.resendIn"),"\xA0",(0,He.jsx)("span",{className:"ui-otpc__time",children:_p(D)})]},"wait"):(0,He.jsx)("button",{type:"button",className:"ui-otpc__swap ui-otpc__resend-btn",onClick:be,disabled:f||pe,children:x("aui.otp.resend")},"go")]}),(0,He.jsx)("span",{className:"ui-otpc__live","aria-live":"polite",children:q})]})}var Cp=`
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
`;var Ea=F(le(),1),ci=F(U(),1);function Cn({open:e,onClose:t,children:a,side:i="bottom",align:o="start",offset:n=10,anchor:r,title:s,description:c,width:u,focusOnOpen:l=!0,unstyled:d,className:p,style:m,role:f="dialog",ref:g,...h}){let b=(0,Ea.useId)(),y=`${b}-title`,T=`${b}-desc`,w=(0,Ea.useRef)(null),E=(0,Ea.useRef)(t);E.current=t;let L=(0,Ea.useRef)(!e);e||(L.current=!0);let _=()=>r?.current??w.current?.parentElement??null,N=A=>!!A&&(!!w.current?.contains(A)||!!_()?.contains(A));if((0,Ea.useLayoutEffect)(()=>{let A=w.current;if(!e||!A)return;Ap(A);let I=()=>{let v=_();v&&Lp(A,v.getBoundingClientRect(),i,o,n)};I(),window.addEventListener("resize",I),window.addEventListener("scroll",I,!0);let k=typeof ResizeObserver>"u"?null:new ResizeObserver(I);return k?.observe(A),()=>{window.removeEventListener("resize",I),window.removeEventListener("scroll",I,!0),k?.disconnect(),Sp(A)}},[e,i,o,n]),(0,Ea.useEffect)(()=>{let A=w.current;if(!e||!A)return;l&&L.current&&!A.contains(document.activeElement)&&(Ep(A)??A).focus({preventScroll:!0});let I=ps(_(),A),k=A.contains(document.activeElement),v=()=>k=!0,S=O=>k=!!O.relatedTarget&&A.contains(O.relatedTarget);return A.addEventListener("focusin",v),A.addEventListener("focusout",S),()=>{A.removeEventListener("focusin",v),A.removeEventListener("focusout",S),k&&Tp(I)}},[e]),(0,Ea.useEffect)(()=>{if(!e)return;let A=v=>{N(v.target)||E.current()},I=v=>{if(v.key!=="Escape"||v.defaultPrevented)return;let S=v.target?.closest?.("[popover]");if(S&&S!==w.current&&w.current?.contains(S))return;v.preventDefault(),v.stopPropagation();let O=N(document.activeElement),C=ps(_(),w.current);E.current(),O&&C?.focus({preventScroll:!0})},k=v=>{let S=v.relatedTarget;N(v.target)&&S&&!N(S)&&E.current()};return document.addEventListener("pointerdown",A,!0),window.addEventListener("keydown",I,!0),document.addEventListener("focusout",k),()=>{document.removeEventListener("pointerdown",A,!0),window.removeEventListener("keydown",I,!0),document.removeEventListener("focusout",k)}},[e]),!e)return null;let M=Ei(s)||Ei(c);return(0,ci.jsxs)("div",{...h,ref:A=>{w.current=A,typeof g=="function"?g(A):g&&(g.current=A)},className:["ui-popc",p].filter(Boolean).join(" "),"data-unstyled":d||void 0,role:f,"aria-labelledby":Ei(s)?y:h["aria-labelledby"],"aria-describedby":Ei(c)?T:h["aria-describedby"],tabIndex:-1,popover:"manual","data-side":i,"data-align":o,style:u!=null?{...m,width:u,maxWidth:"calc(100vw - 16px)"}:m,children:[(0,ci.jsx)("style",{href:"ui-popover-clean",precedence:"default",children:Rp}),M&&(0,ci.jsxs)("div",{className:"ui-popc__head",children:[Ei(s)&&(0,ci.jsx)("p",{className:"ui-popc__title",id:y,children:s}),Ei(c)&&(0,ci.jsx)("p",{className:"ui-popc__desc",id:T,children:c})]}),a]})}var Ei=e=>e!=null&&typeof e!="boolean"&&e!=="",Ep=e=>[...e.querySelectorAll("input, textarea, select, button, [href], [tabindex]")].find(t=>t.tabIndex>=0&&!t.disabled&&t.getClientRects().length>0);function ps(e,t){if(!e)return null;if(e.matches("button, [href], input, [tabindex]"))return e;for(let a of e.querySelectorAll("button, [href], input, [tabindex]"))if(!t?.contains(a))return a;return null}var Tp=e=>window.setTimeout(()=>{let t=document.activeElement;e?.isConnected&&(!t||t===document.body)&&e.focus({preventScroll:!0})});function Ap(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function Sp(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function Lp(e,t,a,i,o){let r=document.documentElement.clientWidth||window.innerWidth,s=window.innerHeight;e.style.maxHeight="";let c=e.offsetWidth,u=e.offsetHeight,l={bottom:s-t.bottom-o-8,top:t.top-o-8,right:r-t.right-o-8,left:t.left-o-8},d={top:"bottom",bottom:"top",left:"right",right:"left"},p=a,m=i;l[p]<(p==="top"||p==="bottom"?u:c)&&l[d[p]]>l[p]&&(p=d[p]),(p==="left"||p==="right")&&l[p]<c&&(p=l.bottom>=l.top?"bottom":"top");let f,g;if(p==="top"||p==="bottom"){let h=Math.min(u,Math.max(120,l[p]));f=p==="bottom"?t.bottom+o:t.top-o-h,g=m==="start"?t.left:m==="end"?t.right-c:t.left+t.width/2-c/2,m==="start"&&g+c>r-8&&t.right-c>=8?(m="end",g=t.right-c):m==="end"&&g<8&&t.left+c<=r-8&&(m="start",g=t.left),g=Math.min(Math.max(8,g),r-8-c),u>h&&(e.style.maxHeight=`${h}px`)}else g=p==="right"?t.right+o:t.left-o-c,f=m==="start"?t.top:m==="end"?t.bottom-u:t.top+t.height/2-u/2,m==="start"&&f+u>s-8&&t.bottom-u>=8?(m="end",f=t.bottom-u):m==="end"&&f<8&&t.top+u<=s-8&&(m="start",f=t.top),f=Math.min(Math.max(8,f),Math.max(8,s-8-u)),u>s-16&&(e.style.maxHeight=`${s-16}px`);e.style.top=`${Math.round(f)}px`,e.style.left=`${Math.round(g)}px`,e.dataset.side=p,e.dataset.align=m}var Rp=`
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
`;var Ya=F(le(),1),gt=F(U(),1);function ms({title:e=x("aui.gettingStarted"),steps:t,autoPlay:a=!1,interval:i=2200,onChange:o,className:n}){let[r,s]=(0,Ya.useState)(()=>new Set(t.filter(h=>h.done).map(h=>h.id))),[c,u]=(0,Ya.useState)(a),l=(0,Ya.useRef)(new Set(t.map(h=>h.id))),d=t.map(h=>h.id).join("|");(0,Ya.useEffect)(()=>{let h=t.filter(b=>!l.current.has(b.id));h.forEach(b=>l.current.add(b.id)),h.some(b=>b.done)&&s(b=>new Set([...b,...h.filter(y=>y.done).map(y=>y.id)]))},[d]);let p=t.length,m=t.filter(h=>r.has(h.id)).length,f=p?m/p:0,g=h=>{let b=new Set(r);b.has(h)?b.delete(h):b.add(h),s(b),o?.(t.map(y=>({...y,done:b.has(y.id)})))};return(0,Ya.useEffect)(()=>{if(!c)return;let h=t.find(y=>!r.has(y.id)),b=window.setTimeout(()=>{h?g(h.id):s(new Set(t.filter(y=>y.done).map(y=>y.id)))},h?i:i*2);return()=>clearTimeout(b)},[c,r]),(0,gt.jsxs)("div",{className:["ui-progressc",n].filter(Boolean).join(" "),"data-complete":m===p||void 0,onPointerDown:()=>u(!1),onKeyDown:()=>u(!1),children:[(0,gt.jsx)("style",{href:"ui-progress-tracker-clean",precedence:"default",children:zp}),(0,gt.jsxs)("div",{className:"ui-progressc__head",children:[(0,gt.jsx)("h3",{className:"ui-progressc__title",dir:"auto",title:e,children:e}),(0,gt.jsxs)("span",{className:"ui-progressc__count","aria-hidden":"true",children:[(0,gt.jsx)("span",{className:"ui-progressc__digit",children:_o.format(m)},m),"/",_o.format(p)]})]}),(0,gt.jsx)("div",{className:"ui-progressc__bar",role:"progressbar","aria-label":e,"aria-valuemin":0,"aria-valuemax":p,"aria-valuenow":m,"aria-valuetext":x("aui.progressDone",{count:_o.format(m),total:_o.format(p)}),children:(0,gt.jsx)("span",{className:"ui-progressc__fill",style:{transform:`scaleX(${f})`},children:(0,gt.jsx)("span",{className:"ui-progressc__shine"},m)})}),(0,gt.jsx)("ul",{className:"ui-progressc__list",children:t.map((h,b)=>{let y=r.has(h.id);return(0,gt.jsx)("li",{style:{animationDelay:`${180+Math.min(b,12)*90}ms`},children:(0,gt.jsxs)("button",{type:"button",role:"checkbox","aria-checked":y,className:"ui-progressc__step",onClick:()=>g(h.id),children:[(0,gt.jsx)("span",{className:"ui-progressc__check","aria-hidden":"true",children:(0,gt.jsx)("svg",{viewBox:"0 0 24 24",children:(0,gt.jsx)("path",{d:"M6.5 12.5l3.5 3.5 7.5-8",pathLength:1})})}),(0,gt.jsx)("span",{className:"ui-progressc__label",title:h.label||void 0,children:(0,gt.jsx)("span",{dir:"auto",children:h.label||"\xA0"})}),h.icon&&(0,gt.jsx)("span",{className:"ui-progressc__icon","aria-hidden":"true",children:h.icon})]})},h.id)})})]})}var _o=new Intl.NumberFormat("en"),zp=`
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
`;var Lt=F(le(),1),Xa=F(U(),1);function Pp({orientation:e="vertical",type:t="hover",fade:a=!1,maxHeight:i,viewportRef:o,onScroll:n,className:r,style:s,children:c,"aria-label":u,"aria-labelledby":l,ref:d,...p}){let m=(0,Lt.useRef)(null),f=(0,Lt.useRef)(null),g=(0,Lt.useRef)(null),h=(0,Lt.useRef)({y:null,x:null}),b=(0,Lt.useRef)(0),y=(0,Lt.useRef)(null),[T,w]=(0,Lt.useState)(!1),E=e!=="horizontal",L=e!=="vertical",_=(0,Lt.useCallback)(()=>{let C=f.current,P=m.current;if(!C||!P)return;let D=getComputedStyle(P),B=D.direction==="rtl",q=parseFloat(D.getPropertyValue("--ui-sac-fade"))||24,V={y:E&&C.scrollHeight-C.clientHeight>1,x:L&&C.scrollWidth-C.clientWidth>1};for(let j of["y","x"]){P.toggleAttribute(`data-scroll-${j}`,V[j]);let H=h.current[j],$=H?.parentElement;if(!V[j]||!H||!$)continue;let Y=j==="y"?C.clientHeight:C.clientWidth,R=j==="y"?C.scrollHeight:C.scrollWidth,W=Math.abs(j==="y"?C.scrollTop:C.scrollLeft),ee=j==="y"?$.clientHeight:$.clientWidth,Q=Math.max(Math.min(24,ee),Math.round(ee*Y/R)),te=R-Y>0?(ee-Q)*Math.min(W,R-Y)/(R-Y):0;j==="y"?(H.style.height=`${Q}px`,H.style.transform=`translate3d(0, ${te}px, 0)`):(H.style.width=`${Q}px`,H.style.transform=`translate3d(${B?-te:te}px, 0, 0)`);let G=R-Y-W;P.style.setProperty(`--ui-sac-${j}-start`,`${Math.min(W,q)}px`),P.style.setProperty(`--ui-sac-${j}-end`,`${Math.min(Math.max(G,0),q)}px`)}V.y||(P.style.setProperty("--ui-sac-y-start","0px"),P.style.setProperty("--ui-sac-y-end","0px")),V.x||(P.style.setProperty("--ui-sac-x-start","0px"),P.style.setProperty("--ui-sac-x-end","0px")),w(V.x||V.y)},[L,E]);(0,Lt.useLayoutEffect)(()=>{if(_(),typeof ResizeObserver>"u")return;let C=new ResizeObserver(()=>_());return f.current&&C.observe(f.current),g.current&&C.observe(g.current),()=>C.disconnect()},[_]),(0,Lt.useEffect)(()=>()=>window.clearTimeout(b.current),[]);let N=C=>{_();let P=m.current;P&&(P.setAttribute("data-scrolling",""),window.clearTimeout(b.current),b.current=window.setTimeout(()=>P.removeAttribute("data-scrolling"),800)),n?.(C)},M=C=>P=>{let D=f.current,B=h.current[C],q=B?.parentElement;if(P.button!==0||!D||!B||!q)return;P.preventDefault(),P.stopPropagation();let V=q.getBoundingClientRect(),j=C==="y"?V.height/(q.offsetHeight||1):V.width/(q.offsetWidth||1),H=C==="y"?q.clientHeight:q.clientWidth,$=C==="y"?B.offsetHeight:B.offsetWidth,Y=C==="y"?D.scrollHeight-D.clientHeight:D.scrollWidth-D.clientWidth;y.current={axis:C,from:C==="y"?P.clientY:P.clientX,start:C==="y"?D.scrollTop:D.scrollLeft,per:Y/Math.max(1,H-$)/(j||1)},B.setPointerCapture(P.pointerId),m.current?.setAttribute("data-dragging","")},A=C=>{let P=y.current,D=f.current;if(!P||!D)return;let B=((P.axis==="y"?C.clientY:C.clientX)-P.from)*P.per;P.axis==="y"?D.scrollTop=P.start+B:D.scrollLeft=P.start+B},I=()=>{y.current=null,m.current?.removeAttribute("data-dragging")},k=C=>P=>{let D=f.current,B=h.current[C];if(P.button!==0||!D||!B||P.target===B)return;P.preventDefault();let q=B.getBoundingClientRect(),V=C==="y"?P.clientY<q.top:getComputedStyle(D).direction==="rtl"?P.clientX>q.right:P.clientX<q.left,j=(C==="y"?D.clientHeight:D.clientWidth)*.9*(V?-1:1),H=C==="x"&&getComputedStyle(D).direction==="rtl"?-1:1,$=!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;D.scrollBy({[C==="y"?"top":"left"]:j*H,behavior:$?"smooth":"auto"})},v=(0,Lt.useCallback)(C=>{f.current=C,fs(o,C)},[o]),S=(0,Lt.useCallback)(C=>{m.current=C,fs(d,C)},[d]),O=C=>(0,Xa.jsx)("div",{className:"ui-sac__bar","data-axis":C,"aria-hidden":"true",onPointerDown:k(C),children:(0,Xa.jsx)("div",{className:"ui-sac__thumb",ref:P=>{h.current[C]=P},onPointerDown:M(C),onPointerMove:A,onPointerUp:I,onPointerCancel:I,onLostPointerCapture:I})});return(0,Xa.jsxs)("div",{ref:S,className:["ui-sac",r].filter(Boolean).join(" "),"data-orientation":e,"data-type":t,"data-fade":a?"":void 0,style:i!=null?{maxHeight:i,...s}:s,...p,children:[(0,Xa.jsx)("style",{href:"ui-scroll-area-clean",precedence:"default",children:Ip}),(0,Xa.jsx)("div",{ref:v,className:"ui-sac__viewport",tabIndex:T?0:void 0,role:u||l?"region":void 0,"aria-label":u,"aria-labelledby":l,onScroll:N,children:(0,Xa.jsx)("div",{ref:g,className:"ui-sac__content",children:c})}),E&&O("y"),L&&O("x")]})}function fs(e,t){typeof e=="function"?e(t):e&&(e.current=t)}var Ip=`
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
`;var Nt=F(le(),1),ta=F(U(),1);function En({options:e,value:t,defaultValue:a,onChange:i,size:o="md",variant:n="buttons",fullWidth:r=!1,kind:s="radio",disabled:c=!1,"aria-label":u,"aria-labelledby":l,className:d}){let p=(0,Nt.useMemo)(()=>{let R=new Set;return(Array.isArray(e)?e:[]).filter(W=>!W||W.value==null||R.has(String(W.value))?!1:(R.add(String(W.value)),!0))},[e]),m=o==="sm"||o==="lg"?o:"md",f=n==="tray"||n==="underline"?n:"buttons",[g,h]=(0,Nt.useState)(()=>a??p.find(R=>!R.disabled)?.value),b=t!==void 0?t:g,y=(0,Nt.useRef)(null),T=(0,Nt.useRef)(null),w=(0,Nt.useRef)(null),E=(0,Nt.useRef)(null),L=(0,Nt.useRef)(b);L.current=b;let _=(0,Nt.useRef)(!1),N=(0,Nt.useRef)(0),M=(0,Nt.useRef)(void 0),A=(0,Nt.useRef)(null),I=()=>Array.from(w.current?.querySelectorAll(":scope > .ui-segc__opt")??[]),k=p.findIndex(R=>R.value===b),v=k>=0?k:p.findIndex(R=>!R.disabled),S=R=>{let W=p.find(ee=>ee.value===R);!W||W.disabled||c||R===L.current||(L.current=R,t===void 0&&h(R),i?.(R))},O=()=>{let R=I();if(!R.length||!w.current)return;let W=getComputedStyle(R[0]),ee=parseFloat(W.paddingLeft)+parseFloat(W.paddingRight),Q=R.map(te=>te.firstElementChild.offsetWidth+ee);r?(w.current.style.setProperty("--ui-segc-min",`${Math.max(...Q)}px`),R.forEach(te=>te.style.width="")):R.forEach((te,G)=>te.style.width=`${Q[G]}px`)},C=R=>{let W=w.current,ee=E.current;if(!W||!ee)return;let Q=W.querySelector(":scope > .ui-segc__opt[data-active]");if(!Q||!Q.offsetWidth){ee.style.opacity="0";return}let te=Q.offsetLeft,G=Q.offsetWidth;if(f==="underline"){let nt=Q.firstElementChild;te+=nt.offsetLeft,G=nt.offsetWidth}let he=!ee.dataset.ready||!R&&!_.current,Xe=parseFloat(ee.style.left)||0;!he&&te!==Xe&&(ee.dataset.dir=te>Xe?"right":"left"),he&&(ee.style.transition="none"),ee.style.opacity="1",ee.style.left=`${te}px`,ee.style.right=`${W.clientWidth-te-G}px`,he&&(ee.dataset.ready="1",ee.offsetWidth,ee.style.transition="")},P=()=>{let R=T.current;if(!R)return;let W=R.scrollWidth-R.clientWidth;y.current?.toggleAttribute("data-overflow",W>1),R.style.setProperty("--ui-segc-fade-l",R.scrollLeft>1?"24px":"0px"),R.style.setProperty("--ui-segc-fade-r",R.scrollLeft<W-1?"24px":"0px")},D=R=>{let W=T.current,ee=w.current,Q=ee?.querySelector(":scope > .ui-segc__opt[data-active]");if(!W||!ee||!Q||W.scrollWidth<=W.clientWidth+1)return;let te=ee.offsetLeft+Q.offsetLeft-(W.clientWidth-Q.offsetWidth)/2;W.scrollTo({left:Math.max(0,te),behavior:R?"smooth":"auto"})};(0,Nt.useLayoutEffect)(()=>{let R=w.current,W=T.current;if(!R||!W)return;let ee=()=>{O(),C(!1),P()};ee();let Q=requestAnimationFrame(()=>y.current?.setAttribute("data-ready","")),te=0,G=new ResizeObserver(()=>{cancelAnimationFrame(te),te=requestAnimationFrame(ee)});return G.observe(W),G.observe(R),R.querySelectorAll(".ui-segc__opt, .ui-segc__content").forEach(he=>G.observe(he)),()=>{G.disconnect(),cancelAnimationFrame(te),cancelAnimationFrame(Q)}},[p.length,r,f,m]),(0,Nt.useLayoutEffect)(()=>{if(M.current===b)return;let R=M.current===void 0;M.current=b,R||(_.current=!0,clearTimeout(N.current),N.current=window.setTimeout(()=>_.current=!1,240)),C(!R),D(!R);let W=w.current;!R&&W&&W.contains(document.activeElement)&&I()[k]?.focus({preventScroll:!0})},[b]),(0,Nt.useEffect)(()=>()=>clearTimeout(N.current),[]);let B=R=>{let W=p.filter(he=>!he.disabled);if(!W.length||c)return;let ee=s==="radio"?["ArrowLeft","ArrowUp"]:["ArrowLeft"],Q=s==="radio"?["ArrowRight","ArrowDown"]:["ArrowRight"],te=W.findIndex(he=>he.value===L.current),G;ee.includes(R.key)?G=W[(te-1+W.length)%W.length]:Q.includes(R.key)?G=W[(te+1)%W.length]:R.key==="Home"?G=W[0]:R.key==="End"&&(G=W[W.length-1]),G&&(R.preventDefault(),S(G.value),I()[p.indexOf(G)]?.focus())},q=R=>{let W=-1,ee=1/0;return I().forEach((Q,te)=>{let G=Q.getBoundingClientRect(),he=R<G.left?G.left-R:R>G.right?R-G.right:0;he<ee&&(ee=he,W=te)}),p[W]},V=()=>{A.current=null,y.current?.removeAttribute("data-pressed")},j=R=>{if(c||R.button!==0)return;let W=q(R.clientX);if(!W||W.disabled)return;let ee=R.pointerType==="touch",Q=!ee||W.value===L.current;if(A.current={id:R.pointerId,touch:ee,drag:Q,x:R.clientX,moved:!1},Q&&y.current?.setAttribute("data-pressed",""),!ee){S(W.value);try{R.currentTarget.setPointerCapture(R.pointerId)}catch{}}},H=R=>{let W=A.current;if(!W||W.id!==R.pointerId||!W.moved&&Math.abs(R.clientX-W.x)<(W.touch?8:3)||(W.moved=!0,!W.drag))return;let ee=q(R.clientX);ee&&!ee.disabled&&S(ee.value)},$=R=>{let W=A.current;if(!(!W||W.id!==R.pointerId)){if(W.touch&&!W.moved){let ee=q(R.clientX);ee&&S(ee.value)}V()}},Y=s==="tabs";return(0,ta.jsxs)("div",{ref:y,className:["ui-segc",d].filter(Boolean).join(" "),"data-size":m,"data-variant":f,"data-full":r||void 0,"data-disabled":c||void 0,children:[(0,ta.jsx)("style",{href:"ui-segmented-control-clean",precedence:"default",children:Bp}),(0,ta.jsx)("div",{ref:T,className:"ui-segc__scroller",onScroll:P,children:(0,ta.jsxs)("div",{ref:w,className:"ui-segc__track",role:Y?"tablist":"radiogroup","aria-label":u,"aria-labelledby":l,"aria-disabled":c||void 0,"aria-orientation":Y?"horizontal":void 0,onKeyDown:B,onPointerDown:j,onPointerMove:H,onPointerUp:$,onPointerCancel:V,onLostPointerCapture:V,children:[(0,ta.jsx)("span",{ref:E,className:"ui-segc__pill","aria-hidden":"true"}),p.map((R,W)=>{let ee=W===k,Q=R.label??(R.icon?null:String(R.value)),te=Dp(R.count);return(0,ta.jsx)("button",{type:"button",className:"ui-segc__opt",role:Y?"tab":"radio","aria-checked":Y?void 0:ee,"aria-selected":Y?ee:void 0,"aria-controls":Y?R.controls:void 0,"aria-label":R.ariaLabel,"data-active":ee||void 0,disabled:R.disabled||c,tabIndex:W===v?0:-1,onClick:()=>S(R.value),children:(0,ta.jsxs)("span",{className:"ui-segc__content",children:[R.icon&&(0,ta.jsx)("span",{className:"ui-segc__icon",onErrorCapture:G=>G.target.style.visibility="hidden",children:R.icon}),Q!=null&&(0,ta.jsx)("span",{className:"ui-segc__label",dir:"auto",children:Q}),te!=null&&te!==""&&(0,ta.jsx)("span",{className:"ui-segc__count",children:te},String(te)),R.badge!=null&&(0,ta.jsx)("span",{className:"ui-segc__badge",children:R.badge})]})},String(R.value))})]})})]})}var Dp=e=>typeof e=="number"?Number.isFinite(e)?e.toLocaleString(Ke()):null:e,Bp=`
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
`;var ha=F(U(),1);function Fp({orientation:e="horizontal",decorative:t=!0,label:a,className:i,...o}){let n=e==="vertical",r=!n&&a!=null&&a!==!1&&a!=="",s=r&&(typeof a=="string"||typeof a=="number")?String(a):void 0,c=t?r?{}:{role:"none"}:{role:"separator","aria-orientation":n?"vertical":void 0,"aria-label":s};return(0,ha.jsxs)(ha.Fragment,{children:[(0,ha.jsx)("style",{href:"ui-separator-clean",precedence:"default",children:Hp}),(0,ha.jsx)("div",{className:["ui-sepc",i].filter(Boolean).join(" "),"data-orientation":n?"vertical":"horizontal","data-label":r?"":void 0,...c,...o,children:r&&(0,ha.jsxs)(ha.Fragment,{children:[(0,ha.jsx)("span",{className:"ui-sepc__line","aria-hidden":"true"}),(0,ha.jsx)("span",{className:"ui-sepc__label",children:a}),(0,ha.jsx)("span",{className:"ui-sepc__line","aria-hidden":"true"})]})})]})}var Hp=`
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
`;var Ba=F(U(),1);function Tn({width:e="100%",height:t=12,radius:a,line:i,className:o,style:n,...r}){let s=(0,Ba.jsx)("span",{...i?{}:r,className:["ui-sklc",i?null:o].filter(Boolean).join(" "),style:{width:e,height:t,borderRadius:a,...i?null:n},"aria-hidden":"true"});return(0,Ba.jsxs)(Ba.Fragment,{children:[(0,Ba.jsx)("style",{href:"ui-skeleton-clean",precedence:"default",children:hs}),i?(0,Ba.jsx)("span",{...r,className:["ui-sklc__line",o].filter(Boolean).join(" "),style:{height:i===!0?"1lh":i,...n},"aria-hidden":"true",children:s}):s]})}function Op({label:e=x("aui.loading"),className:t,children:a,...i}){return(0,Ba.jsxs)("div",{...i,className:["ui-sklc-loading",t].filter(Boolean).join(" "),role:"status","aria-busy":"true","aria-label":e,children:[(0,Ba.jsx)("style",{href:"ui-skeleton-clean",precedence:"default",children:hs}),a]})}var hs=`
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
`;var gs=F(le(),1),ga=F(U(),1);function An({label:e,description:t,placement:a="start",size:i="md",className:o,id:n,disabled:r,ref:s,"aria-describedby":c,...u}){let l=(0,gs.useId)(),d=n??`${l}-input`,p=`${l}-desc`;return(0,ga.jsxs)("div",{className:["ui-swc",o].filter(Boolean).join(" "),"data-placement":a==="end"?"end":"start","data-size":i==="sm"?"sm":"md","data-disabled":r||void 0,children:[(0,ga.jsx)("style",{href:"ui-switch-clean",precedence:"default",children:qp}),(0,ga.jsxs)("label",{className:"ui-swc__row",htmlFor:d,children:[(0,ga.jsxs)("span",{className:"ui-swc__control",children:[(0,ga.jsx)("input",{...u,ref:s,id:d,type:"checkbox",role:"switch",className:"ui-swc__input",disabled:r,"aria-describedby":[c,t?p:null].filter(Boolean).join(" ")||void 0}),(0,ga.jsx)("span",{className:"ui-swc__track","aria-hidden":"true",children:(0,ga.jsx)("span",{className:"ui-swc__thumb"})})]}),(e!=null||t!=null)&&(0,ga.jsxs)("span",{className:"ui-swc__text",children:[e!=null&&(0,ga.jsx)("span",{className:"ui-swc__label",children:e}),t!=null&&(0,ga.jsx)("span",{className:"ui-swc__desc",id:p,children:t})]})]})]})}var qp=`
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
`;var ba=F(le(),1),bt=F(U(),1);function bs({value:e,defaultValue:t=[],onChange:a,label:i,hint:o,error:n,optional:r=!1,placeholder:s=x("aui.tag.add"),validate:c,normalize:u=T=>T.trim(),splitOnSpace:l=!1,max:d,avatar:p=!1,disabled:m=!1,name:f,id:g,className:h,"aria-label":b,ref:y}){let T=(0,ba.useId)(),w=g??`${T}-input`,E=`${T}-label`,L=`${T}-message`,_=`${T}-live`,[N,M]=(0,ba.useState)(t),A=e??N,[I,k]=(0,ba.useState)(""),[v,S]=(0,ba.useState)(""),[O,C]=(0,ba.useState)(!1),[P,D]=(0,ba.useState)(null),[B,q]=(0,ba.useState)(""),V=(0,ba.useRef)(null),j=(0,ba.useRef)(null),H=d!=null&&A.length>=d,$=n!=null&&typeof n!="boolean"&&n!==""?n:v||null,Y=!!n||!!v,R=$??(o!=null&&typeof o!="boolean"&&o!==""?o:null),W=l?/[\s,;]+/:/[,;\n]+/,ee=ie=>{e===void 0&&M(ie),a?.(ie)},Q=(ie,ne="")=>{let pe=ie.split(W).map(u).filter(Boolean);if(!pe.length){k(ne);return}let Ze=[],Ct=[],ze="";for(let Qe of pe){let It=c?c(Qe):!0;It!==!0?(Ct.push(Qe),ze||(ze=It)):A.includes(Qe)||Ze.includes(Qe)?D({tag:Qe,n:Date.now()}):d!=null&&A.length+Ze.length>=d?(Ct.push(Qe),ze||(ze=x("aui.tag.upTo",{max:d}))):Ze.push(Qe)}Ze.length&&(ee([...A,...Ze]),q(Ze.length===1?x("aui.tag.added",{tag:Ze[0]}):x("aui.tag.addedMany",{count:Ze.length}))),k([Ct.join(l?" ":", "),ne].filter(Boolean).join(l?" ":", ")),S(ze)},te=(ie,ne=!0)=>{ee(A.filter(pe=>pe!==ie)),q(x("aui.tag.removed",{tag:ie})),ne&&V.current?.focus()},G=()=>[...j.current?.querySelectorAll(".ui-tagc__chip")??[]],he=ie=>{if(ie.nativeEvent.isComposing)return;let ne=ie.key===","||ie.key===";"||l&&ie.key===" ";if((ie.key==="Enter"||ie.key==="Tab"||ne)&&I.trim()){ie.preventDefault(),Q(I);return}if(ne){ie.preventDefault();return}if(ie.key==="Backspace"&&!I&&A.length){ie.preventDefault(),O?(te(A[A.length-1]),C(!1)):C(!0);return}if(ie.key==="ArrowLeft"&&ie.currentTarget.selectionStart===0&&A.length){ie.preventDefault(),G().at(-1)?.focus();return}ie.key==="Escape"&&I&&(ie.preventDefault(),k(""),S("")),C(!1)},Xe=(ie,ne)=>{let pe=G();if(ie.key==="ArrowLeft")ie.preventDefault(),pe[Math.max(0,ne-1)]?.focus();else if(ie.key==="ArrowRight")ie.preventDefault(),ne+1<pe.length?pe[ne+1].focus():V.current?.focus();else if(ie.key==="Backspace"||ie.key==="Delete"){ie.preventDefault();let Ze=pe[ne+1]??null;te(A[ne],!1),window.setTimeout(()=>Ze&&Ze.isConnected?Ze.focus():V.current?.focus())}},nt=ie=>{let ne=ie.clipboardData.getData("text");W.test(ne.trim())&&(ie.preventDefault(),Q(I+(I?l?" ":",":"")+ne))};return(0,bt.jsxs)("div",{className:["ui-tagc",h].filter(Boolean).join(" "),"data-invalid":Y||void 0,"data-disabled":m||void 0,children:[(0,bt.jsx)("style",{href:"ui-tag-input-clean",precedence:"default",children:$p}),i!=null&&(0,bt.jsxs)("div",{className:"ui-tagc__head",children:[(0,bt.jsx)("label",{className:"ui-tagc__label",id:E,htmlFor:w,children:i}),r&&(0,bt.jsx)("span",{className:"ui-tagc__optional",children:x("aui.optional")})]}),(0,bt.jsxs)("div",{ref:j,className:"ui-tagc__box",onPointerDown:ie=>{ie.target===ie.currentTarget&&(ie.preventDefault(),V.current?.focus())},children:[A.map((ie,ne)=>(0,bt.jsxs)("span",{className:"ui-tagc__chip",tabIndex:-1,title:ie,"data-armed":O&&ne===A.length-1||void 0,"data-flash":P?.tag===ie?P.n:void 0,onKeyDown:pe=>Xe(pe,ne),onAnimationEnd:pe=>pe.animationName==="ui-tagc-flash"&&D(null),children:[p&&(0,bt.jsx)("span",{className:"ui-tagc__avatar","aria-hidden":"true",children:(Array.from(ie)[0]??"").toUpperCase()}),(0,bt.jsx)("span",{className:"ui-tagc__text",children:ie}),!m&&(0,bt.jsx)("button",{type:"button",className:"ui-tagc__remove",tabIndex:-1,"aria-label":x("aui.tag.remove",{tag:ie}),onPointerDown:pe=>pe.preventDefault(),onClick:()=>te(ie),children:(0,bt.jsx)("svg",{viewBox:"0 0 12 12",width:"10",height:"10","aria-hidden":"true",children:(0,bt.jsx)("path",{d:"M3 3l6 6M9 3l-6 6"})})})]},ie)),(0,bt.jsx)("input",{ref:ie=>{V.current=ie,typeof y=="function"?y(ie):y&&(y.current=ie)},id:w,className:"ui-tagc__input",value:I,placeholder:H?"":A.length?x("aui.tag.addMore"):s,disabled:m||H,dir:"auto",autoComplete:"off",spellCheck:!1,"aria-label":b,"aria-invalid":Y||void 0,"aria-describedby":[R?L:null,_].filter(Boolean).join(" "),onChange:ie=>{let ne=ie.target.value;C(!1),v&&S("");let pe=ne.split(W);pe.length>1?Q(pe.slice(0,-1).join(","),pe[pe.length-1]):k(ne)},onKeyDown:he,onPaste:nt,onBlur:()=>{C(!1),I.trim()&&Q(I)}})]}),f&&A.map(ie=>(0,bt.jsx)("input",{type:"hidden",name:f,value:ie},ie)),(R||d!=null)&&(0,bt.jsxs)("div",{className:"ui-tagc__foot",children:[R&&(0,bt.jsx)("p",{className:"ui-tagc__message",id:L,"aria-live":$?"polite":void 0,children:R},$?"error":"hint"),d!=null&&(0,bt.jsxs)("span",{className:"ui-tagc__count","data-full":H||void 0,children:[A.length,"/",d]})]}),(0,bt.jsx)("span",{className:"ui-tagc__sr",id:_,role:"status",children:B})]})}var $p=`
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
`;var $t=F(le(),1),vt=F(U(),1);function vs({label:e,hint:t,error:a,optional:i=!1,counter:o=!1,minRows:n=3,maxRows:r=10,expandable:s=!1,expandedRows:c=16,expanded:u,onExpandedChange:l,onSubmitShortcut:d,className:p,inputClassName:m,id:f,value:g,defaultValue:h,onChange:b,onKeyDown:y,disabled:T,readOnly:w,maxLength:E,ref:L,"aria-describedby":_,...N}){let M=(0,$t.useId)(),A=f??`${M}-input`,I=`${M}-message`,k=`${M}-count`,v=(0,$t.useRef)(null),[S,O]=(0,$t.useState)(String(h??"")),C=g!=null?String(g):S,[P,D]=(0,$t.useState)(!1),B=s&&(u??P),[q,V]=(0,$t.useState)(!1),j=(0,$t.useRef)(0);(0,$t.useEffect)(()=>()=>window.clearTimeout(j.current),[]);let H=!!a||N["aria-invalid"]===!0||N["aria-invalid"]==="true",$=wo(a)?a:wo(t)?t:null,Y=o&&typeof E=="number",R=e==null&&!N["aria-label"]&&!N["aria-labelledby"]&&typeof N.placeholder=="string"?N.placeholder:void 0,W=()=>{let Q=v.current;if(!Q)return;let te=getComputedStyle(Q),G=parseFloat(te.lineHeight)||20,he=parseFloat(te.paddingTop)+parseFloat(te.paddingBottom),Xe=(B?Math.max(c,n):n)*G+he,nt=(B?Math.max(c,r):Math.max(r,n))*G+he,ie=Q.style.height;Q.style.height="auto";let ne=Q.scrollHeight,pe=Math.min(Math.max(ne,Xe),nt);Q.style.height=ie,Q.offsetHeight,Q.style.height=`${pe}px`,Q.style.overflowY=ne>nt+1?"auto":"hidden"};(0,$t.useLayoutEffect)(W,[C,B,n,r,c]),(0,$t.useEffect)(()=>{let Q=v.current;if(!Q||typeof ResizeObserver>"u")return;let te=Q.clientWidth,G=new ResizeObserver(()=>{Q.clientWidth!==te&&(te=Q.clientWidth,W())}),he=window.matchMedia("(pointer: coarse)");return he.addEventListener("change",W),G.observe(Q),()=>{G.disconnect(),he.removeEventListener("change",W)}}),(0,$t.useEffect)(()=>{let Q=v.current?.form;if(!Q||g!==void 0)return;let te=()=>window.setTimeout(()=>O(v.current?.value??""));return Q.addEventListener("reset",te),()=>Q.removeEventListener("reset",te)},[g]);let ee=()=>{let Q=!B;V(!0),window.clearTimeout(j.current),j.current=window.setTimeout(()=>V(!1),320),u===void 0&&D(Q),l?.(Q)};return(0,vt.jsxs)("div",{className:["ui-tac",p].filter(Boolean).join(" "),"data-invalid":H||void 0,"data-disabled":T||void 0,"data-readonly":w||void 0,"data-expandable":s||void 0,children:[(0,vt.jsx)("style",{href:"ui-text-area-clean",precedence:"default",children:jp}),e!=null&&(0,vt.jsxs)("div",{className:"ui-tac__head",children:[(0,vt.jsx)("label",{className:"ui-tac__label",htmlFor:A,children:e}),i&&(0,vt.jsx)("span",{className:"ui-tac__optional",children:x("aui.optional")})]}),(0,vt.jsxs)("div",{className:"ui-tac__box",children:[(0,vt.jsx)("textarea",{...N,ref:Q=>{v.current=Q,typeof L=="function"?L(Q):L&&(L.current=Q)},id:A,className:["ui-tac__input",m].filter(Boolean).join(" "),rows:n,value:g,defaultValue:h,disabled:T,readOnly:w,maxLength:E,dir:N.dir??"auto","aria-label":N["aria-label"]??R,"aria-invalid":H||void 0,"aria-describedby":[_,$?I:null,Y?k:null].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":d?"Meta+Enter Control+Enter":N["aria-keyshortcuts"],"data-gliding":q||void 0,onChange:Q=>{g===void 0&&O(Q.target.value),b?.(Q)},onKeyDown:Q=>{d&&Q.key==="Enter"&&(Q.metaKey||Q.ctrlKey)&&!Q.nativeEvent.isComposing&&(Q.preventDefault(),d(Q.currentTarget.value)),y?.(Q)}}),s&&!T&&(0,vt.jsx)("button",{type:"button",className:"ui-tac__expand","aria-label":B?x("aui.lessRoom"):x("aui.moreRoom"),"aria-pressed":B,"aria-controls":A,onClick:ee,children:(0,vt.jsx)("span",{className:"ui-tac__swap",children:B?(0,vt.jsx)(Vp,{}):(0,vt.jsx)(Wp,{})},B?"less":"more")})]}),($||Y)&&(0,vt.jsxs)("div",{className:"ui-tac__foot",children:[(0,vt.jsx)("p",{className:"ui-tac__message",id:I,dir:"auto","aria-live":wo(a)?"polite":void 0,children:$},wo(a)?"error":"hint"),Y&&(0,vt.jsxs)("span",{className:"ui-tac__count",id:k,"data-full":C.length===E||void 0,"data-over":C.length>E||void 0,children:[C.length.toLocaleString(Ke()),"/",E.toLocaleString(Ke())]})]})]})}var wo=e=>e!=null&&typeof e!="boolean"&&e!=="";function Wp(){return(0,vt.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,vt.jsx)("path",{d:"M16.5 3h4.5v4.5M21 3l-6 6M7.5 21H3v-4.5M3 21l6-6"})})}function Vp(){return(0,vt.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,vt.jsx)("path",{d:"M14.5 5v4.5H19M14.5 9.5 20 4M9.5 19v-4.5H5M9.5 14.5 4 20"})})}var jp=`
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
`;var va=F(le(),1),Me=F(U(),1);function xs({label:e,hint:t,error:a,prefix:i,suffix:o,size:n="md",optional:r=!1,clearable:s=!1,copyable:c=!1,counter:u=!1,onClear:l,onKeyDown:d,className:p,inputClassName:m,id:f,type:g="text",value:h,defaultValue:b,onChange:y,disabled:T,readOnly:w,maxLength:E,ref:L,"aria-describedby":_,...N}){let M=(0,va.useId)(),A=f??`${M}-input`,I=`${M}-message`,k=`${M}-count`,v=(0,va.useRef)(null),[S,O]=(0,va.useState)(String(b??"")),C=h!=null?String(h):S,P=g==="password",[D,B]=(0,va.useState)(!1),[q,V]=(0,va.useState)(!1),j=(0,va.useRef)(0);(0,va.useEffect)(()=>()=>window.clearTimeout(j.current),[]);let H=!!a||N["aria-invalid"]===!0||N["aria-invalid"]==="true",$=ko(a)?a:ko(t)?t:null,Y=u&&typeof E=="number",R=e==null&&!N["aria-label"]&&!N["aria-labelledby"]&&typeof N.placeholder=="string"?N.placeholder:void 0;(0,va.useEffect)(()=>{let G=v.current?.form;if(!G||h!==void 0)return;let he=()=>window.setTimeout(()=>O(v.current?.value??""));return G.addEventListener("reset",he),()=>G.removeEventListener("reset",he)},[h]);let W=s&&!T&&!w&&C.length>0,ee=Up.includes(n)?n:"md",Q=()=>{let G=v.current;G&&(Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set?.call(G,""),G.dispatchEvent(new Event("input",{bubbles:!0})),G.focus(),l?.())},te=async()=>{try{await navigator.clipboard.writeText(C)}catch{v.current?.select();return}V(!0),window.clearTimeout(j.current),j.current=window.setTimeout(()=>V(!1),1600)};return(0,Me.jsxs)("div",{className:["ui-tfc",p].filter(Boolean).join(" "),"data-size":ee,"data-invalid":H||void 0,"data-disabled":T||void 0,"data-readonly":w||void 0,children:[(0,Me.jsx)("style",{href:"ui-text-field-clean",precedence:"default",children:Qp}),e!=null&&(0,Me.jsxs)("div",{className:"ui-tfc__head",children:[(0,Me.jsx)("label",{className:"ui-tfc__label",htmlFor:A,children:e}),r&&(0,Me.jsx)("span",{className:"ui-tfc__optional",children:x("aui.optional")})]}),(0,Me.jsxs)("div",{className:"ui-tfc__box",onPointerDown:G=>{G.target===v.current||G.target.closest("button")||(G.preventDefault(),v.current?.focus())},children:[i!=null&&(0,Me.jsx)("span",{className:"ui-tfc__affix","data-side":"start",children:typeof i=="string"?(0,Me.jsx)("span",{className:"ui-tfc__affix-text",children:i}):i}),(0,Me.jsx)("input",{...N,ref:G=>{v.current=G,typeof L=="function"?L(G):L&&(L.current=G)},id:A,className:["ui-tfc__input",m].filter(Boolean).join(" "),type:P&&D?"text":g,value:h,defaultValue:b,disabled:T,readOnly:w,maxLength:E,"aria-label":N["aria-label"]??R,"aria-invalid":H||void 0,"aria-describedby":[_,$?I:null,Y?k:null].filter(Boolean).join(" ")||void 0,dir:N.dir??"auto","data-revealed":P?D?"true":"false":void 0,onKeyDown:G=>{G.key==="Escape"&&W&&(G.preventDefault(),Q()),d?.(G)},onChange:G=>{h===void 0&&O(G.target.value),y?.(G)}}),o!=null&&(0,Me.jsx)("span",{className:"ui-tfc__affix","data-side":"end",children:o}),W&&(0,Me.jsx)("button",{type:"button",className:"ui-tfc__action","aria-label":x("aui.clear"),tabIndex:-1,onClick:Q,children:(0,Me.jsx)(Kp,{})}),P&&!T&&(0,Me.jsx)("button",{type:"button",className:"ui-tfc__action","aria-label":D?x("aui.hidePassword"):x("aui.showPassword"),"aria-pressed":D,onClick:()=>B(G=>!G),children:(0,Me.jsx)("span",{className:"ui-tfc__swap",children:D?(0,Me.jsx)(Yp,{}):(0,Me.jsx)(Gp,{})},D?"hide":"show")}),c&&(0,Me.jsx)("button",{type:"button",className:"ui-tfc__action","data-copied":q||void 0,"aria-label":q?x("aui.copied"):x("aui.copy"),onClick:te,disabled:T||!C,children:(0,Me.jsx)("span",{className:"ui-tfc__swap",children:q?(0,Me.jsx)(Zp,{}):(0,Me.jsx)(Xp,{})},q?"done":"copy")}),c&&(0,Me.jsx)("span",{className:"ui-tfc__sr",role:"status",children:q?x("aui.copied"):""})]}),($||Y)&&(0,Me.jsxs)("div",{className:"ui-tfc__foot",children:[(0,Me.jsx)("p",{className:"ui-tfc__message",id:I,dir:"auto","aria-live":ko(a)?"polite":void 0,children:$},ko(a)?"error":"hint"),Y&&(0,Me.jsxs)("span",{className:"ui-tfc__count",id:k,"data-full":C.length===E||void 0,"data-over":C.length>E||void 0,children:[C.length,"/",E]})]})]})}var Up=["sm","md","lg"],ko=e=>e!=null&&typeof e!="boolean"&&e!=="";function Kp(){return(0,Me.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"currentColor","aria-hidden":"true",children:(0,Me.jsx)("path",{d:"M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm3.53 12.22a.75.75 0 1 1-1.06 1.06L12 13.06l-2.47 2.47a.75.75 0 0 1-1.06-1.06L10.94 12 8.47 9.53a.75.75 0 0 1 1.06-1.06L12 10.94l2.47-2.47a.75.75 0 1 1 1.06 1.06L13.06 12l2.47 2.47Z"})})}function Gp(){return(0,Me.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,Me.jsx)("path",{d:"M21.544 11.045C21.848 11.471 22 11.685 22 12c0 .316-.152.529-.456.955C20.178 14.871 16.689 19 12 19c-4.69 0-8.178-4.13-9.544-6.045C2.152 12.529 2 12.315 2 12c0-.316.152-.529.456-.955C3.822 9.129 7.311 5 12 5c4.69 0 8.178 4.13 9.544 6.045Z"}),(0,Me.jsx)("path",{d:"M15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z"})]})}function Yp(){return(0,Me.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,Me.jsx)("path",{d:"M19.439 15.439c.996-.91 1.719-1.82 2.105-2.36.304-.426.456-.64.456-.955 0-.316-.152-.529-.456-.955C20.178 9.253 16.689 5.124 12 5.124c-.908 0-1.77.155-2.582.418M6.74 6.869c-2.09 1.267-3.6 3.083-4.284 4.04-.304.426-.456.64-.456.955 0 .316.152.529.456.955C3.822 14.735 7.311 18.864 12 18.864c2.008 0 3.786-.757 5.26-1.746"}),(0,Me.jsx)("path",{d:"M9.858 10a2.98 2.98 0 0 0-.858 2.124 3 3 0 0 0 5.124 2.12M3 3l18 18"})]})}function Xp(){return(0,Me.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,Me.jsx)("path",{d:"M9 15c0-2.828 0-4.243.879-5.121C10.757 9 12.172 9 15 9h1c2.828 0 4.243 0 5.121.879C22 10.757 22 12.172 22 15v1c0 2.828 0 4.243-.879 5.121C20.243 22 18.828 22 16 22h-1c-2.828 0-4.243 0-5.121-.879C9 20.243 9 18.828 9 16v-1Z"}),(0,Me.jsx)("path",{d:"M17 9c-.003-2.957-.047-4.489-.908-5.538a4 4 0 0 0-.554-.554C14.43 2 12.788 2 9.5 2c-3.287 0-4.931 0-6.038.908a4 4 0 0 0-.554.554C2 4.57 2 6.212 2 9.5c0 3.287 0 4.931.908 6.038a4 4 0 0 0 .554.554c1.05.86 2.58.906 5.538.908"})]})}function Zp(){return(0,Me.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Me.jsx)("path",{className:"ui-tfc__check",d:"M5 12.5 9.5 17 19 7",pathLength:1})})}var Qp=`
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
`;var st=F(le(),1),Ta=F(U(),1),Jp=300,em=120,Fa={current:null,warmUntil:0};function ys({content:e,shortcut:t,children:a,side:i="top",align:o="center",offset:n=10,delay:r=500,disabled:s,open:c,onOpenChange:u,className:l}){let d=(0,st.useId)(),p=`${d}-tip`,m=`${d}-keys`,f=(0,st.useRef)(null),g=(0,st.useRef)(null),h=(0,st.useRef)(0),b=(0,st.useRef)(!1),[y,T]=(0,st.useState)(!1),[w,E]=(0,st.useState)(!1),[L,_]=(0,st.useState)(!1),N=e==null||typeof e=="boolean"||e==="",M=!s&&!N&&(c??y),A=(0,st.useRef)(()=>{});A.current=B=>{window.clearTimeout(h.current),c===void 0&&T(B),B!==M&&u?.(B)};let I=(0,st.useRef)({close:()=>A.current(!1)}),k=B=>{window.clearTimeout(h.current);let q=f.current;if(s||N||b.current||!q||q.getAttribute("aria-expanded")==="true")return;let V=Fa.current&&Fa.current!==I.current||Date.now()<Fa.warmUntil;B||V?(E(!!V),A.current(!0)):h.current=window.setTimeout(()=>{E(!1),A.current(!0)},Math.max(0,r))},v=(B=!1)=>{window.clearTimeout(h.current),B?h.current=window.setTimeout(()=>A.current(!1),em):A.current(!1)};if((0,st.useEffect)(()=>{if(!M)return;let B=I.current;Fa.current&&Fa.current!==B&&Fa.current.close(),Fa.current=B;let q=f.current,V=(q?.getAttribute("aria-label")||q?.textContent||"").trim();return _(typeof e=="string"&&e.trim()===V),()=>{Fa.current===B&&(Fa.current=null,Fa.warmUntil=Date.now()+Jp)}},[M]),(0,st.useEffect)(()=>()=>window.clearTimeout(h.current),[]),(0,st.useLayoutEffect)(()=>{let B=g.current;if(!M||!B)return;tm(B);let q=()=>{let j=f.current;j&&im(B,j,i,o,n)};q(),window.addEventListener("resize",q),window.addEventListener("scroll",q,!0);let V=typeof ResizeObserver>"u"?null:new ResizeObserver(q);return V?.observe(B),()=>{window.removeEventListener("resize",q),window.removeEventListener("scroll",q,!0),V?.disconnect(),am(B)}},[M,i,o,n]),(0,st.useEffect)(()=>{if(!M)return;let B=q=>{q.key!=="Escape"||q.defaultPrevented||(q.preventDefault(),q.stopPropagation(),b.current=!0,A.current(!1))};return window.addEventListener("keydown",B,!0),()=>window.removeEventListener("keydown",B,!0)},[M]),!(0,st.isValidElement)(a))return(0,Ta.jsx)(Ta.Fragment,{children:a});let S=a.props,O=(B,q)=>S[B]?.(q),C=(B,q)=>V=>{O(B,V),V.defaultPrevented||q(V)},P=[S["aria-describedby"],M&&(L?t?m:null:p)].filter(Boolean).join(" ")||void 0,D=(0,st.cloneElement)(a,{ref:B=>{f.current=B;let q=S.ref;typeof q=="function"?q(B):q&&(q.current=B)},"aria-describedby":P,onPointerEnter:C("onPointerEnter",B=>{B.pointerType!=="touch"&&k(!1)}),onPointerLeave:C("onPointerLeave",B=>{b.current=!1,B.pointerType!=="touch"&&v(!0)}),onPointerDown:C("onPointerDown",()=>{b.current=!0,v()}),onClick:C("onClick",()=>{b.current=!0,v()}),onFocus:C("onFocus",B=>{let q=!0;try{q=B.currentTarget.matches(":focus-visible")}catch{}q&&k(!0)}),onBlur:C("onBlur",()=>{b.current=!1,v()})});return(0,Ta.jsxs)(Ta.Fragment,{children:[D,M&&(0,Ta.jsxs)("span",{ref:g,id:p,role:"tooltip",className:["ui-tipc",l].filter(Boolean).join(" "),popover:"manual","data-side":i,"data-instant":w||void 0,onPointerEnter:()=>window.clearTimeout(h.current),onPointerLeave:()=>v(!0),children:[(0,Ta.jsx)("style",{href:"ui-tooltip-clean",precedence:"default",children:om}),(0,Ta.jsx)("span",{className:"ui-tipc__text",dir:"auto",children:e}),t&&(0,Ta.jsx)("kbd",{className:"ui-tipc__keys",id:m,children:t})]})]})}function tm(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function am(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function im(e,t,a,i,o){let r=t.getBoundingClientRect(),s=document.documentElement.clientWidth||window.innerWidth,c=window.innerHeight,u=e.offsetWidth,l=e.offsetHeight,d={bottom:c-r.bottom-o-8,top:r.top-o-8,right:s-r.right-o-8,left:r.left-o-8},p={top:"bottom",bottom:"top",left:"right",right:"left"},m=a;d[m]<(m==="top"||m==="bottom"?l:u)&&d[p[m]]>d[m]&&(m=p[m]),(m==="left"||m==="right")&&d[m]<u&&(m=d.top>=l||d.top>=d.bottom?"top":"bottom");let f=getComputedStyle(t).direction==="rtl",g=(m==="top"||m==="bottom")&&f&&i!=="center"?i==="start"?"end":"start":i,h,b;m==="top"||m==="bottom"?(h=m==="bottom"?r.bottom+o:r.top-o-l,b=g==="start"?r.left:g==="end"?r.right-u:r.left+r.width/2-u/2,b=Math.min(Math.max(8,b),s-8-u)):(b=m==="right"?r.right+o:r.left-o-u,h=g==="start"?r.top:g==="end"?r.bottom-l:r.top+r.height/2-l/2,h=Math.min(Math.max(8,h),Math.max(8,c-8-l))),e.style.top=`${Math.round(h)}px`,e.style.left=`${Math.round(b)}px`,e.dataset.side=m}var om=`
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
`;var Rt=F(le(),1),Dt=F(U(),1);function _s({items:e,expanded:t,defaultExpanded:a,onExpandedChange:i,selected:o,defaultSelected:n=null,onSelect:r,guides:s=!0,emptyText:c=x("aui.empty"),"aria-label":u,"aria-labelledby":l,className:d}){let p=(0,Rt.useId)(),m=(0,Rt.useRef)(null),f=(0,Rt.useRef)(new Map),{roots:g,byId:h}=(0,Rt.useMemo)(()=>nm(e),[e]),[b,y]=(0,Rt.useState)(()=>Array.isArray(a)?a:[]),T=t!==void 0?Array.isArray(t)?t:[]:b,w=(0,Rt.useMemo)(()=>new Set(T.map(String)),[T]),[E,L]=(0,Rt.useState)(n),_=o!==void 0?o:E,[N,M]=(0,Rt.useState)(null),A=(0,Rt.useRef)(new Set),I=(0,Rt.useMemo)(()=>{let j=[],H=$=>{for(let Y of $)j.push(Y),Y.kids&&w.has(Y.id)&&H(Y.kids)};return H(g),j},[g,w]),k=I.filter(j=>!j.node.disabled),v=(j,H)=>{if(w.has(j)===H)return;let $=H?[...T,j]:T.filter(Y=>String(Y)!==j);t===void 0&&y($),i?.($)},S=j=>{let H=j.filter(Y=>!w.has(Y));if(!H.length)return;let $=[...T,...H];t===void 0&&y($),i?.($)},O=j=>{j.node.disabled||(o===void 0&&L(j.id),r?.(j.id,j.node))},C=j=>{j&&f.current.get(j)?.focus()},P=(k.find(j=>j.id===N)??k.find(j=>j.id===_)??k[0])?.id;(0,Rt.useEffect)(()=>{let j=document.activeElement;if(!j||!m.current?.contains(j)||j.getAttribute("role")!=="treeitem")return;let H=j.dataset.id,$=new Set(I.map(Y=>Y.id));if(!(H&&$.has(H))){for(;H&&!$.has(H);)H=h.get(H)?.parent;H&&C(H)}},[I,h]);let D=(0,Rt.useRef)({text:"",at:0}),B=(j,H)=>{let $=Date.now(),Y=D.current;Y.text=$-Y.at>700?j:Y.text+j,Y.at=$;let R=Y.text.toLocaleLowerCase(),W=[...R].every(te=>te===R[0]),ee=W?R[0]:R,Q=W?H+1:H;for(let te=0;te<k.length;te++){let G=k[(Q+te+k.length)%k.length];if(String(G.node.label??"").trimStart().toLocaleLowerCase().startsWith(ee))return C(G.id)}},q=j=>{let H=j.target;if(H.getAttribute("role")!=="treeitem"||j.ctrlKey||j.metaKey||j.altKey)return;let $=h.get(H.dataset.id??"");if(!$)return;let Y=k.indexOf($),R=m.current?getComputedStyle(m.current).direction==="rtl":!1,W=R?"ArrowLeft":"ArrowRight",ee=R?"ArrowRight":"ArrowLeft",Q=$.kids!==null&&w.has($.id),te=!0;switch(j.key){case"ArrowDown":C(k[Y+1]?.id);break;case"ArrowUp":C(Y>0?k[Y-1].id:void 0);break;case"Home":C(k[0]?.id);break;case"End":C(k[k.length-1]?.id);break;case W:$.kids&&!$.node.disabled&&(Q?C($.kids.find(G=>!G.node.disabled)?.id):v($.id,!0));break;case ee:Q?v($.id,!1):C($.parent??void 0);break;case"Enter":O($),$.kids&&!$.node.disabled&&v($.id,!Q);break;case" ":O($);break;case"*":{let G=$.parent?h.get($.parent)?.kids??[]:g;S(G.filter(he=>he.kids&&!he.node.disabled).map(he=>he.id));break}default:j.key.length===1&&/\S/.test(j.key)?B(j.key,Y):te=!1}te&&j.preventDefault()},V=j=>j.map(H=>{let $=H.kids!==null,Y=$&&w.has(H.id);Y&&A.current.add(H.id);let R=!!H.node.disabled,W=`${p}-l${H.n}`,ee=`${p}-m${H.n}`,Q=Y&&H.node.openIcon!=null?H.node.openIcon:H.node.icon;return(0,Dt.jsxs)("li",{ref:te=>{te?f.current.set(H.id,te):f.current.delete(H.id)},role:"treeitem",className:"ui-tvc__item","data-id":H.id,"aria-level":H.depth+1,"aria-posinset":H.pos,"aria-setsize":H.size,"aria-expanded":$?Y:void 0,"aria-selected":H.id===_,"aria-disabled":R||void 0,"aria-labelledby":W,"aria-describedby":H.node.meta!=null?ee:void 0,tabIndex:H.id===P?0:-1,onFocus:te=>{te.target===te.currentTarget&&M(H.id)},children:[(0,Dt.jsxs)("div",{className:"ui-tvc__row",style:{"--ui-tvc-d":H.depth},onMouseDown:R?te=>te.preventDefault():void 0,onClick:()=>{R||(O(H),$&&v(H.id,!Y))},children:[(0,Dt.jsx)("span",{className:"ui-tvc__chev","aria-hidden":"true",onClick:$?te=>{te.stopPropagation(),R||v(H.id,!Y)}:void 0,children:$&&(0,Dt.jsx)(rm,{})}),Q!=null&&(0,Dt.jsx)("span",{className:"ui-tvc__icon","aria-hidden":"true",children:Q}),(0,Dt.jsx)("span",{className:"ui-tvc__label",id:W,dir:"auto",title:H.node.label,children:H.node.label}),H.node.meta!=null&&(0,Dt.jsx)("span",{className:"ui-tvc__meta",id:ee,dir:"auto",children:H.node.meta})]}),$&&(0,Dt.jsx)("div",{className:"ui-tvc__fold","data-open":Y||void 0,children:(0,Dt.jsx)("ul",{role:"group",className:"ui-tvc__group",style:{"--ui-tvc-d":H.depth+1},children:(Y||A.current.has(H.id))&&(H.kids.length?V(H.kids):(0,Dt.jsx)("li",{role:"none",className:"ui-tvc__empty",style:{"--ui-tvc-d":H.depth+1},children:c}))})})]},H.id)});return(0,Dt.jsxs)("ul",{ref:m,role:"tree","aria-label":u,"aria-labelledby":l,className:["ui-tvc",d].filter(Boolean).join(" "),"data-guides":s||void 0,onKeyDown:q,children:[(0,Dt.jsx)("style",{href:"ui-tree-view-clean",precedence:"default",children:sm}),V(g)]})}function nm(e){let t=new Map,a=0,i=(o,n,r)=>{let s=[];for(let c of Array.isArray(o)?o:[]){if(!c||c.id==null)continue;let u=String(c.id);if(t.has(u))continue;let l={node:c,id:u,n:a++,depth:n,parent:r,pos:0,size:0,kids:null};t.set(u,l),s.push(l)}return s.forEach((c,u)=>{c.pos=u+1,c.size=s.length,c.kids=Array.isArray(c.node.children)?i(c.node.children,n+1,c.id):null}),s};return{roots:i(e,0,null),byId:t}}var rm=()=>(0,Dt.jsx)("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:(0,Dt.jsx)("path",{d:"M9 6c0 0 6 4.42 6 6s-6 6-6 6",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})}),sm=`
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
`;var Ce=F(le(),1);var at=F(le(),1);var Zi=F(le(),1);var Sn={duration:340,easing:"cubic-bezier(0.22, 1, 0.36, 1)"},ws=".ob-tabbar",cm=["--safe-top","--safe-bottom","--topo"],No=new WeakMap,Ln=e=>e.nodeType===1&&!e.hasAttribute("data-copia")&&(e.matches(ws)||!!e.querySelector(ws)),Ns=e=>[...e.querySelectorAll(".ob-tab")],ks=e=>Ns(e).findIndex(t=>t.getAttribute("aria-current")==="page");function Ms(e,t){let a=[...e.children].find(Ln);if(!a)return 0;let i=t.flatMap(s=>s.target===e?[...s.removedNodes]:[]).find(Ln),o=t.find(s=>s.attributeName==="aria-current"&&s.oldValue==="page"&&a.contains(s.target)),n=i?ks(i):o?Ns(a).indexOf(o.target):-1,r=ks(a);return n<0||r<0?0:Math.sign(r-n)*(getComputedStyle(e).direction==="rtl"?-1:1)}function Cs(e,t,a,i,o,n){let r=e.clientWidth,s=No.get(e),c=s?s.de*(1-(s.anda.effect.getComputedTiming().progress??1)):0,u=c+t*r,l=[];for(let{el:w,casa:E}of s?.fita??[])w.isConnected&&E!==t?l.push({el:w,casa:E-t}):w.remove();let d=e.cloneNode(!1),p=getComputedStyle(e);d.removeAttribute("id"),d.setAttribute("aria-hidden","true"),d.setAttribute("data-copia",""),d.inert=!0;for(let w of a.filter(E=>E.type==="attributes"&&E.target===e).reverse())w.oldValue===null?d.removeAttribute(w.attributeName):d.setAttribute(w.attributeName,w.oldValue);for(let w of cm)p.getPropertyValue(w)&&d.style.setProperty(w,p.getPropertyValue(w));let m=i.map(n),f=n([...e.children].find(Ln));f.style.visibility="hidden",d.append(...m,f),e.append(d);for(let w of m)w.rolar();l.push({el:d,casa:-t});let g=w=>[{translate:u+w*r+"px 0"},{translate:w*r+"px 0"}];for(let w of l){for(let E of w.el.getAnimations())E.cancel();w.el.animate(g(w.casa),{...Sn,fill:"forwards"})}let h=o.map(w=>w.animate(g(0),Sn)),[b]=h,y={de:u,anda:b,fita:l};No.set(e,y);let T=()=>{if(No.get(e)===y){No.delete(e);for(let w of l)w.el.remove();for(let w of h)w.finish()}};b.onfinish=T,setTimeout(T,Sn.duration*3)}var fe=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,li=(e,t,a)=>typeof e?.animate=="function"?e.animate(t,a):null,Mo=".ui-dmc__panel, .ui-popc, .ui-tipc, .ui-bcrc__menu, .ob-menu, .ob-prompt",Co=".ob-sheet, .ob-scrim",Ti=".ob-etapa",zn="cubic-bezier(0.4, 0, 0.7, 0.4)",Ss="cubic-bezier(0.22, 1, 0.36, 1)",lm=".ob-app, .ob-shell, .ob-shell__detail",um=Mo+", "+Co+", "+Ti+", .ob-tabbar, .ob-doca, .ob-aba-grande, .ui-dlgc, style, script",Es={top:"0 4px",bottom:"0 -4px",left:"4px 0",right:"-4px 0"},Pn=new WeakMap;function Qi(e){let t=e.cloneNode(!0),a=[e,...e.querySelectorAll("*")],i=[t,...t.querySelectorAll("*")];a.forEach((o,n)=>{"value"in o&&o.localName!=="button"&&o.localName!=="li"&&(i[n].value=o.value),o.checked&&(i[n].checked=!0)}),t.rolar=()=>a.forEach((o,n)=>{Pn.get(o)&&(i[n].scrollTop=Pn.get(o))});for(let o of[t,...t.querySelectorAll("[id]")])o.removeAttribute("id");for(let o of t.querySelectorAll(".ob-traco :is(line, circle)"))o.style.stroke="currentColor";return t.setAttribute("aria-hidden","true"),t.setAttribute("data-copia",""),t.inert=!0,t}function Eo(e,t,a,i=zn){let o=li(e,t,{duration:a,easing:i,fill:"forwards"}),n=()=>e.remove();if(!o)return n();o.onfinish=n,setTimeout(n,a*3)}function dm(e,t){let a=Qi(e);t.appendChild(a),a.hasAttribute("popover")&&"showPopover"in a&&a.showPopover(),a.rolar(),Eo(a,[{opacity:1,translate:"0 0",scale:1},{opacity:0,translate:Es[e.dataset.side]??Es.bottom,scale:.98}],e.matches(".ui-tipc")?110:160)}var Si=new WeakMap;function pm(e,t){let a=Qi(e),i=e.matches(".ob-scrim");t.appendChild(a),a.rolar();let o=Si.get(e);Eo(a,i?[{opacity:e.style.opacity||1},{opacity:0}]:[{translate:e.style.translate||"0 0"},{translate:"0 105%"}],o?.ms??(i?240:260),o?.curva)}function Rn(e,t){let a=Qi(e),i=a.querySelector(".ob-step"),o=(e.matches(Ti)?e:t).classList.contains("ob-touch");t.appendChild(a),a.rolar(),i&&(i.style.setProperty("animation","none","important"),o?li(i,[{translate:"0 0"},{translate:"0 calc(100% + 48px)"}],{duration:260,easing:zn,fill:"forwards"}):li(i,[{opacity:1,scale:1},{opacity:0,scale:.98}],{duration:150,easing:"ease-in",fill:"forwards"}));for(let n of a.children)!n.matches(".ob-etapa__rola")&&!a.matches(".ob-etapa__rola")&&(n.style.animation="none",li(n,[{opacity:1},{opacity:0}],{duration:o?240:180,easing:zn,fill:"forwards"}));Eo(a,[{visibility:"visible"},{visibility:"visible"}],o?260:180)}function mm(e,t,a){let i=Qi(e);t.insertBefore(i,a&&a.parentNode===t?a:null);let o=i.offsetWidth,n=parseFloat(getComputedStyle(t).columnGap)||0;i.style.overflow="hidden",i.style.minWidth="0",Eo(i,[{width:o+"px",opacity:1,scale:1},{opacity:0,offset:.6},{width:"0px",paddingInline:"0px",marginInlineEnd:-n+"px",opacity:0,scale:.9}],220)}var Ts=e=>li(e,e.matches(".ob-topo, .ob-appbar")?[{opacity:0},{opacity:1}]:[{opacity:0,translate:"0 12px"},{opacity:1,translate:"0 0"}],{duration:320,easing:Ss}),As=e=>e.nodeType===1&&!e.hasAttribute("data-copia")&&!e.matches(um);function fm(e){let t=new Set;for(let a of new Set(e.filter(i=>i.type==="childList"&&i.target.isConnected&&i.target.matches?.(".ob-app:not([data-copia])")).map(i=>i.target))){let i=e.filter(c=>c.target===a),o=new Set(i.flatMap(c=>[...c.addedNodes])),n=i.flatMap(c=>[...c.removedNodes]).filter(c=>As(c)&&!c.isConnected&&!o.has(c)),r=[...o].filter(c=>As(c)&&c.parentNode===a),s=n.length&&r.length&&typeof a.animate=="function"?Ms(a,e):0;s&&(Cs(a,s,e,n,r,Qi),t.add(a))}return t}function hm(e){if(fe())return;let t=fm(e),a=new Set(e.filter(o=>[...o.removedNodes].some(n=>n.nodeType===1&&!n.matches(Mo+", "+Co)&&!n.hasAttribute("data-copia"))).map(o=>o.target)),i=e.some(o=>[...o.addedNodes].some(n=>n.nodeType===1&&n.matches(".ui-tipc[data-instant]")));for(let o of e){let n=o.target;if(n.isConnected){if(o.type==="attributes"){if(o.attributeName==="aria-selected"&&n.getAttribute("aria-selected")==="true"&&o.oldValue!=="true"&&n.matches(".ob-item"))for(let r of n.closest(".ob-shell")?.querySelector(".ob-shell__detail")?.children??[])r.getAnimations?.().length||Ts(r);continue}if(a.has(n)&&!t.has(n)&&n.matches?.(lm))for(let r of o.addedNodes)r.nodeType===1&&r.isConnected&&!r.hasAttribute("data-copia")&&!r.matches(Mo+", "+Co+", .ob-tabbar, .ui-dlgc, style, script")&&Ts(r);for(let r of o.removedNodes)r.nodeType!==1||r.isConnected||r.hasAttribute("data-copia")||(r.matches(Mo)?i&&r.matches(".ui-tipc")||dm(r,n):r.matches(Co)?pm(r,n):r.matches(Ti)?Rn(r,n):r.querySelector(Ti)?Rn(r.querySelector(Ti),n):r.matches(".ob-etapa__rola")&&n.matches(Ti)?Rn(r,n):r.matches(".ui-tagc__chip")&&mm(r,n,o.nextSibling));for(let r of o.addedNodes)r.nodeType!==1||r.localName!=="svg"||!r.isConnected||!n.closest("button")||n.closest(".ob-item, .ob-nav, .ob-conta")||e.some(s=>s.target===n&&[...s.removedNodes].some(c=>c.localName==="svg"))&&li(r,[{opacity:0,scale:.5},{opacity:1,scale:1}],{duration:260,easing:Ss})}}}typeof MutationObserver=="function"&&typeof document=="object"&&!globalThis.__obMovimento&&(globalThis.__obMovimento=new MutationObserver(hm),globalThis.__obMovimento.observe(document,{childList:!0,subtree:!0,attributes:!0,attributeOldValue:!0,attributeFilter:["aria-selected","aria-current","data-rolou"]}),document.addEventListener("scroll",e=>{e.target!==document&&Pn.set(e.target,e.target.scrollTop)},{capture:!0,passive:!0}));function Ji(...e){let t=(0,Zi.useRef)(null),a=(0,Zi.useRef)(!0);return(0,Zi.useLayoutEffect)(()=>{if(a.current){a.current=!1;return}fe()||li(t.current,[{opacity:0,filter:"blur(5px)"},{opacity:1,filter:"blur(0)"}],{duration:280,easing:"ease-out"})},e),t}function Ai(e,t=document.activeElement){if(typeof document.startViewTransition!="function"||document.visibilityState!=="visible"||fe())return e();let a=!1,i=()=>{a||(a=!0,e())};setTimeout(i,200);let o=document.documentElement,n=t&&t!==document.body&&t!==o?t.getBoundingClientRect():null;if(n?.width){let c=n.left+n.width/2,u=n.top+n.height/2;o.style.setProperty("--theme-x",c+"px"),o.style.setProperty("--theme-y",u+"px"),o.style.setProperty("--theme-r",Math.hypot(Math.max(c,innerWidth-c),Math.max(u,innerHeight-u))+"px"),o.dataset.themeCircling=""}else delete o.dataset.themeCircling;let r=document.startViewTransition(()=>(i(),new Promise(c=>setTimeout(c,30)))),s=Ai.vez=r;r.finished.catch(()=>{}).finally(()=>{Ai.vez===s&&delete o.dataset.themeCircling});for(let c of[r.ready,r.finished,r.updateCallbackDone])c.catch(()=>{})}var Be=F(U(),1),gm=["sm","md","lg"],To=e=>e!=null&&typeof e!="boolean"&&e!=="",Ls=340,Rs=240,bm=360,zs="cubic-bezier(0.3, 0.8, 0.3, 1)",Ps=24,eo=8,vm=300,xm=()=>(0,Be.jsx)("span",{className:"ui-selc__chevron","aria-hidden":"true",children:(0,Be.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:(0,Be.jsx)("path",{d:"m7 9.500 5 5 5-5"})})});function Is({options:e,value:t,defaultValue:a=null,onChange:i,placeholder:o,label:n,hint:r,error:s,optional:c=!1,size:u="md",disabled:l=!1,name:d,required:p,id:m,className:f,"aria-label":g,ref:h}){re();let b=Array.isArray(e)?e:[],y=(0,at.useId)(),T=m??y+"-trigger",w=y+"-list",E=y+"-label",L=y+"-message",_=se=>y+"-option-"+se,N=o??x("aui.choose"),[M,A]=(0,at.useState)(a),I=t!==void 0?t:M,k=b.findIndex(se=>se.value===I),v=b[k]??null,[S,O]=(0,at.useState)(!1),[C,P]=(0,at.useState)(!1),[D,B]=(0,at.useState)(-1),[q,V]=(0,at.useState)(null),[j,H]=(0,at.useState)(null),[$,Y]=(0,at.useState)(null),R=(0,at.useRef)(null),W=(0,at.useRef)(null),ee=(0,at.useRef)(null),Q=(0,at.useRef)({texto:"",em:0}),te=(0,at.useRef)(0),G=(0,at.useRef)(null),he=!!s,Xe=To(s)?s:To(r)?r:null,nt=se=>se>=0&&se<b.length&&!b[se].disabled,ie=(se,be)=>{for(let ke=se+be;ke>=0&&ke<b.length;ke+=be)if(nt(ke))return ke;return se},ne=()=>ie(-1,1),pe=()=>{let se=ie(b.length,-1);return se===b.length?-1:se},Ze=()=>{l||!b.length||(clearTimeout(te.current),C&&(G.current?.cancel(),V(null)),P(!1),B(nt(k)?k:ne()),O(!0))},Ct=()=>{G.current&&(G.current.onfinish=null),clearTimeout(te.current),O(!1),P(!1),V(null),Y(null),H(null)},ze=(se=!0)=>{clearTimeout(te.current),se&&R.current?.focus({preventScroll:!0});let be=W.current;if(!be||fe())return Ct();P(!0);let ke=be.offsetHeight;G.current?.cancel(),G.current=be.animate([{height:ke+"px"},{height:R.current.offsetHeight+"px"}],{duration:Rs,easing:zs,fill:"forwards"}),G.current.onfinish=Ct,te.current=setTimeout(Ct,Rs*2.5)},Qe=se=>{if(!nt(se)||C)return;let be=b[se],ke=be.value!==I;if(t===void 0&&A(be.value),ke&&i?.(be.value,be),!!S){if(B(se),R.current?.focus({preventScroll:!0}),clearTimeout(te.current),!ke||fe())return ze();te.current=setTimeout(ze,bm)}};(0,at.useEffect)(()=>()=>clearTimeout(te.current),[]);let It=(se=!1)=>{let be=R.current,ke=W.current;if(!be||!ke)return;let K=be.currentCSSZoom??1,ae=be.closest("[data-janela]")?.getBoundingClientRect(),de=wi=>({top:wi.top/K,bottom:wi.bottom/K,left:wi.left/K,right:wi.right/K}),ve={...de(be.getBoundingClientRect()),width:be.offsetWidth,height:be.offsetHeight},Fe=de({top:Math.max(0,ae?.top??0),bottom:Math.min(window.innerHeight,ae?.bottom??1/0),left:Math.max(0,ae?.left??0),right:Math.min(window.innerWidth,ae?.right??1/0)}),wt=ve.height+ee.current.scrollHeight,za=Fe.bottom-ve.top-eo,ri=ve.bottom-Fe.top-eo,yi=za<Math.min(wt,ve.height+160)&&ri>za,_i=Math.max(ve.width,180),Sr=Math.min(wt,ve.height+vm,Math.max(ve.height+120,yi?ri:za));V(wi=>({sobe:yi,width:_i,height:Sr,rosto:ve.height,rolavel:wt>Sr+1&&(se||fe()||!!wi?.rolavel),left:Math.max(Fe.left+eo,ve.left+_i<=Fe.right-eo?ve.left:Math.min(ve.right,Fe.right-eo)-_i),...yi?{bottom:window.innerHeight/K-ve.bottom}:{top:ve.top}}))};(0,at.useLayoutEffect)(()=>{if(!S||C)return;let se=W.current;se&&"showPopover"in se&&!se.matches(":popover-open")&&se.showPopover(),It();let be=ke=>{ke?.target instanceof Node&&se?.contains(ke.target)||It()};return window.addEventListener("resize",be),window.addEventListener("scroll",be,!0),()=>{window.removeEventListener("resize",be),window.removeEventListener("scroll",be,!0)}},[S,C]);let Ut=!!q;(0,at.useLayoutEffect)(()=>{if(!S||!Ut||fe())return;G.current=W.current.animate([{height:q.rosto+"px"},{height:q.height+"px"}],{duration:Ls,easing:zs});let se=setTimeout(()=>It(!0),Ls);return()=>clearTimeout(se)},[S,Ut]),(0,at.useEffect)(()=>{if(!S)return;let se=be=>{!R.current?.contains(be.target)&&!W.current?.contains(be.target)&&ze(!1)};return document.addEventListener("pointerdown",se,!0),()=>document.removeEventListener("pointerdown",se,!0)},[S]),(0,at.useLayoutEffect)(()=>{if(!S)return;let se=de=>ee.current?.querySelector(`[data-index="${de}"]`),be=se(k),ke=se(D);be&&H(be.offsetTop+(be.offsetHeight-Ps)/2),Y(ke?{top:ke.offsetTop,height:ke.offsetHeight}:null);let K=ee.current,ae=q?q.height-q.rosto:0;ke&&ae&&(ke.offsetTop<K.scrollTop?K.scrollTop=ke.offsetTop-2:ke.offsetTop+ke.offsetHeight>K.scrollTop+ae&&(K.scrollTop=ke.offsetTop+ke.offsetHeight-ae+10))},[S,Ut,D,k]);let Kt=se=>{let be=Date.now(),ke=Q.current;ke.texto=be-ke.em>700?se:ke.texto+se,ke.em=be;let K=ke.texto.toLowerCase(),ae=S?D:k,de=b.length;for(let ve=0;ve<de;ve++){let Fe=(ve+ae+(K.length===1?1:0)+de)%de;if(nt(Fe)&&String(b[Fe].label).toLowerCase().startsWith(K))return S?B(Fe):Qe(Fe)}},ni=se=>{if(l)return;let be=se.key.length===1&&!se.metaKey&&!se.ctrlKey&&!se.altKey;if(!S||C){["ArrowDown","ArrowUp","Enter"," "].includes(se.key)?(se.preventDefault(),Ze()):be&&Kt(se.key);return}let ke={ArrowDown:()=>B(K=>ie(K,1)),ArrowUp:()=>B(K=>ie(K,-1)),Home:()=>B(ne()),PageUp:()=>B(ne()),End:()=>B(pe()),PageDown:()=>B(pe()),Enter:()=>Qe(D),Escape:()=>{se.stopPropagation(),ze()}}[se.key];ke?(se.preventDefault(),ke()):se.key===" "?(se.preventDefault(),Date.now()-Q.current.em<700?Kt(" "):Qe(D)):se.key==="Tab"?ze(!1):be&&Kt(se.key)},Ra=(0,Be.jsxs)(Be.Fragment,{children:[v?.icon&&(0,Be.jsx)("span",{className:"ui-selc__icon","aria-hidden":"true",children:v.icon}),(0,Be.jsx)("span",{className:"ui-selc__value","data-empty":v?void 0:"",title:typeof v?.label=="string"?v.label:void 0,children:v?v.label:N}),(0,Be.jsx)(xm,{})]});return(0,Be.jsxs)("div",{className:["ui-selc",f].filter(Boolean).join(" "),"data-size":gm.includes(u)?u:"md","data-open":S&&!C||void 0,"data-invalid":he||void 0,"data-disabled":l||void 0,children:[n!=null&&(0,Be.jsxs)("div",{className:"ui-selc__head",children:[(0,Be.jsx)("label",{className:"ui-selc__label",id:E,htmlFor:T,children:n}),c&&(0,Be.jsx)("span",{className:"ui-selc__optional",children:x("aui.optional")})]}),(0,Be.jsx)("button",{ref:se=>{R.current=se,typeof h=="function"?h(se):h&&(h.current=se)},id:T,type:"button",className:"ui-selc__trigger",role:"combobox","aria-haspopup":"listbox","aria-expanded":S&&!C,"aria-controls":w,"aria-activedescendant":S&&D>=0?_(D):void 0,"aria-label":g,"aria-labelledby":g?void 0:n!=null?E+" "+T:void 0,"aria-describedby":Xe?L:void 0,"aria-invalid":he||void 0,"aria-required":p||void 0,disabled:l,onClick:()=>S&&!C?ze():Ze(),onKeyDown:ni,children:Ra}),d&&(0,Be.jsx)("input",{type:"hidden",name:d,value:I??""}),S&&(0,Be.jsxs)("div",{ref:W,className:"ui-selc__list",popover:"manual","data-up":q?.sobe||void 0,"data-saindo":C||void 0,"data-rolavel":q?.rolavel&&!C||void 0,style:q?{top:q.top,bottom:q.bottom,left:q.left,width:q.width,height:q.height}:{visibility:"hidden"},onPointerDown:se=>se.preventDefault(),children:[(0,Be.jsx)("div",{className:"ui-selc__rosto","aria-hidden":"true",style:{height:q?.rosto},onClick:()=>ze(),children:Ra}),(0,Be.jsx)("div",{ref:ee,className:"ui-selc__rola",id:w,role:"listbox","aria-labelledby":n!=null?E:void 0,"aria-label":n==null?g??N:void 0,children:(0,Be.jsxs)("span",{className:"ui-selc__corpo",role:"presentation",children:[(0,Be.jsx)("span",{className:"ui-selc__trilho","aria-hidden":"true"}),(0,Be.jsx)("span",{className:"ui-selc__marca","aria-hidden":"true","data-fora":j===null||k<0||void 0,style:{height:Ps,transform:`translateY(${j??0}px)`}}),$&&(0,Be.jsx)("span",{className:"ui-selc__glow","aria-hidden":"true",style:{transform:`translateY(${$.top}px)`,height:$.height}}),b.map((se,be)=>(0,Be.jsxs)("span",{id:_(be),className:"ui-selc__option",role:"option","data-index":be,"aria-selected":be===k,"aria-disabled":se.disabled||void 0,onPointerMove:()=>nt(be)&&!C&&be!==D&&B(be),onClick:()=>Qe(be),children:[se.icon&&(0,Be.jsx)("span",{className:"ui-selc__icon","aria-hidden":"true",children:se.icon}),(0,Be.jsxs)("span",{className:"ui-selc__text",children:[(0,Be.jsx)("span",{className:"ui-selc__option-label",children:se.label}),se.description&&(0,Be.jsx)("span",{className:"ui-selc__option-hint",children:se.description})]})]},se.value))]})})]}),Xe&&(0,Be.jsx)("p",{className:"ui-selc__message",id:L,"aria-live":To(s)?"polite":void 0,children:Xe},To(s)?"error":"hint")]})}var Wt=F(le(),1);var Zt=F(U(),1),Va=10,Wa=12,Ds=13,ym=620,Li=(e,t,a)=>e+(t-e)*a,Aa=(e,t,a)=>Math.min(a,Math.max(t,e)),_m=e=>1-(1-e)**4;function wm(e,t,a){let i=e.length,o=[];for(let n=0;n<i;n++){let r=n?Wa+Va:0,s=0,c=0;for(;n+s<i&&(!s||c+e[n+s]+s*Va<=t-r-(n+s+1<i?Wa+Va:0));)c+=e[n+s++];let u=n+s>=i,l=(t-r-(u?0:Wa+Va)-c-(s-1)*Va)/s,d=r,p=e.map((m,f)=>{if(f<n)return{x:0,w:Wa,h:Wa,s:f===n-1?1:0};if(f>=n+s)return{x:t-Wa,w:Wa,h:Wa,s:f===n+s?1:0};let g={x:d,w:m+l,h:a,s:1};return d+=g.w+Va,g});if(o.push(Object.assign(p,{n:s})),u)break}return o}function km({options:e,current:t,onPick:a,size:i,kind:o,disabled:n,className:r,aoCaber:s,...c}){let u=(0,Wt.useRef)(null),l=(0,Wt.useRef)(null);l.current??(l.current={p:0,alvo:0,L:[],nat:[],W:0,H:0,anim:0,roda:0,dedo:null,arrastou:!1});let d=e.findIndex(_=>_.value===t),p=(0,Wt.useRef)(null);p.current={options:e,ativo:d,onPick:a,aoCaber:s};let m=()=>[...u.current.querySelectorAll(":scope > .ob-fil__opt")],f=()=>l.current.L.length-1,g=()=>{let{L:_,nat:N,W:M,H:A,p:I}=l.current,k=M-2*(Wa+Va);if(!_.length)return;let v=Aa(I,0,f()),S=Math.floor(v),O=Math.min(f(),S+1),C=v-S,P=I<0?-I*26:I>f()?(f()-I)*26:0;m().forEach((D,B)=>{let q=_[S][B],V=_[O][B];if(!q||!V)return;let j=Li(q.w,V.w,C),H=Li(q.h,V.h,C),$=Li(q.s,V.s,C),Y=Aa(j/N[B],0,1),R=D.firstElementChild,W=Aa(j/Math.min(N[B],k),0,1);D.style.width=`${j}px`,D.style.height=`${H}px`,D.style.transform=`translate(${Li(q.x,V.x,C)+P}px, ${(A-H)/2}px) scale(${$})`,D.style.opacity=$<.02?"0":"1",D.style.pointerEvents=$<.5?"none":"",D.toggleAttribute("data-bolinha",W<.5),R.style.transform=`translate(-50%, -50%) scale(${Y})`,R.style.opacity=Aa((W-.5)/.4,0,1)})},h=(_,N)=>{let M=l.current,A=M.p,I=performance.now();if(M.alvo=Aa(_,0,f()),cancelAnimationFrame(M.anim),N||fe()||A===M.alvo){M.p=M.alvo,g();return}let k=v=>{let S=Aa((v-I)/ym,0,1);M.p=Li(A,M.alvo,_m(S)),g(),S<1&&(M.anim=requestAnimationFrame(k))};M.anim=requestAnimationFrame(k)},b=(_,N)=>{let M=l.current,A=Math.round(M.alvo),I=M.L[A]?.n??1;if(_<0)return h(A,N);let k=Aa(_-1,0,f()),v=_<k+(M.L[k]?.n??1);h(_>A&&_<A+I-1?A:v?k:_,N)};(0,Wt.useLayoutEffect)(()=>{let _=u.current,N=l.current,M=()=>{let k=_.clientWidth,v=_.clientHeight,S=m().map(P=>P.firstElementChild.offsetWidth+2*Ds);if(!k||!S.length)return;let O=parseFloat(getComputedStyle(_).getPropertyValue("--ob-fil-px"))||14;if(S.reduce((P,D)=>P+D-2*Ds+2*O,0)+(S.length-1)*Va<=k)return p.current.aoCaber();if(k===N.W&&v===N.H&&S.join()===N.nat.join())return;let C=!N.L.length;Object.assign(N,{W:k,H:v,nat:S,L:wm(S,k,v)}),N.alvo=Aa(Math.round(N.alvo),0,f()),C?b(p.current.ativo,!0):h(N.alvo,!0)};M();let A=0,I=new ResizeObserver(()=>{cancelAnimationFrame(A),A=requestAnimationFrame(M)});return I.observe(_),m().forEach(k=>I.observe(k.firstElementChild)),()=>{I.disconnect(),cancelAnimationFrame(A),cancelAnimationFrame(N.anim),clearTimeout(N.roda)}},[e.map(_=>_.value).join(`
`)]);let y=(0,Wt.useRef)(t);(0,Wt.useLayoutEffect)(()=>{y.current!==t&&(y.current=t,b(d),u.current.contains(document.activeElement)&&m()[d]?.focus({preventScroll:!0}))},[t]),(0,Wt.useEffect)(()=>{let _=u.current,N=l.current,M=()=>{let S=Aa(Math.floor(N.p),0,f());return(N.L[S]?.[S]?.w??90)+Va},A=S=>{N.arrastou=!1,!(S.button||n)&&(N.dedo={id:S.pointerId,x:S.clientX,u:S.clientX,t:S.timeStamp,v:0,anda:!1})},I=S=>{let O=N.dedo;if(!O||O.id!==S.pointerId)return;if(!O.anda){if(Math.abs(S.clientX-O.x)<6)return;O.anda=N.arrastou=!0,O.u=S.clientX,cancelAnimationFrame(N.anim);try{_.setPointerCapture(O.id)}catch{}}let C=S.clientX-O.u,P=N.p<0||N.p>f();O.v=Li(O.v,C/Math.max(1,S.timeStamp-O.t),.5),O.u=S.clientX,O.t=S.timeStamp,N.p=Aa(N.p-C/M()/(P?3:1),-.7,f()+.7),g()},k=S=>{let O=N.dedo;!O||O.id!==S.pointerId||(N.dedo=null,O.anda&&h(Math.round(N.p-(S.timeStamp-O.t>80?0:O.v*2.2))))},v=S=>{let O=Math.abs(S.deltaX)>Math.abs(S.deltaY)?S.deltaX:S.shiftKey?S.deltaY:0;!O||n||(S.preventDefault(),cancelAnimationFrame(N.anim),N.p=Aa(N.p+O/M(),-.3,f()+.3),g(),clearTimeout(N.roda),N.roda=setTimeout(()=>h(Math.round(N.p)),130))};return _.addEventListener("pointerdown",A),_.addEventListener("pointermove",I),_.addEventListener("pointerup",k),_.addEventListener("pointercancel",k),_.addEventListener("wheel",v,{passive:!1}),()=>{_.removeEventListener("pointerdown",A),_.removeEventListener("pointermove",I),_.removeEventListener("pointerup",k),_.removeEventListener("pointercancel",k),_.removeEventListener("wheel",v)}},[n]);let T=(_,N)=>{if(!l.current.arrastou){if(_.detail&&_.currentTarget.hasAttribute("data-bolinha")){let M=Math.round(l.current.alvo),A=l.current.L[M].n;return h(N<M?M-A:M+Math.max(1,A-1))}a(e[N])}},w=_=>{let N=e.filter(v=>!v.disabled),M=N.findIndex(v=>v.value===t),A=N.length;if(!A||n)return;let I={ArrowRight:1,ArrowLeft:-1,...o==="tabs"?{}:{ArrowDown:1,ArrowUp:-1}}[_.key],k=I?N[(M+I+A)%A]:_.key==="Home"?N[0]:_.key==="End"?N[A-1]:null;k&&(_.preventDefault(),k.value===t?b(d):a(k),m()[e.indexOf(k)]?.focus({preventScroll:!0}))},E=o==="tabs",L=d>=0?d:e.findIndex(_=>!_.disabled);return(0,Zt.jsx)("div",{ref:u,className:["ob-fil",r].filter(Boolean).join(" "),"data-size":i,"data-disabled":n||void 0,role:E?"tablist":"radiogroup","aria-disabled":n||void 0,onKeyDown:w,...c,children:e.map((_,N)=>(0,Zt.jsx)("button",{type:"button",className:"ob-fil__opt",role:E?"tab":"radio","aria-checked":E?void 0:N===d,"aria-selected":E?N===d:void 0,"aria-controls":E?_.controls:void 0,"aria-label":_.ariaLabel,"data-active":N===d||void 0,disabled:_.disabled||n,tabIndex:N===L?0:-1,onClick:M=>T(M,N),onFocus:M=>M.currentTarget.matches(":focus-visible")&&b(N),children:(0,Zt.jsxs)("span",{className:"ob-fil__txt",children:[_.icon,(_.label??!_.icon)!==!1&&(0,Zt.jsx)("span",{className:"ob-fil__nome",children:_.label??String(_.value)}),_.count!=null&&_.count!==""&&(0,Zt.jsx)("small",{children:_.count}),_.badge]})},String(_.value)))})}function Ri(e){let{options:t,value:a,defaultValue:i,onChange:o,variant:n,fullWidth:r,size:s="md",kind:c="radio",disabled:u=!1,className:l}=e,d=!r&&n!=="tray"&&n!=="underline",p=(Array.isArray(t)?t:[]).filter((w,E,L)=>w&&w.value!=null&&L.findIndex(_=>_&&_.value===w.value)===E),[m,f]=(0,Wt.useState)(()=>i??p.find(w=>!w.disabled)?.value),[g,h]=(0,Wt.useState)(!1),b=(0,Wt.useRef)(null),y=a!==void 0?a:m,T=w=>{w!==y&&(a===void 0&&f(w),o?.(w))};return(0,Wt.useLayoutEffect)(()=>{if(!d||g)return;let w=b.current?.previousElementSibling?.querySelector?.(".ui-segc__scroller");if(!w)return;let E=()=>{w.clientWidth&&w.scrollWidth>w.clientWidth+1&&h(!0)};E();let L=new ResizeObserver(E);return L.observe(w),L.observe(w.firstElementChild),()=>L.disconnect()}),d?g?(0,Zt.jsx)(km,{options:p,current:y,onPick:w=>!w.disabled&&T(w.value),size:s,kind:c,disabled:u,className:l,"aria-label":e["aria-label"],"aria-labelledby":e["aria-labelledby"],aoCaber:()=>h(!1)}):(0,Zt.jsxs)(Zt.Fragment,{children:[(0,Zt.jsx)(En,{...e,value:y,onChange:T}),(0,Zt.jsx)("i",{ref:b,hidden:!0})]}):(0,Zt.jsx)(En,{...e})}var di=F(le(),1),ui=F(U(),1);function Fs(e){let{items:t,size:a="md",variant:i="buttons",disabled:o=!1,"aria-label":n,"aria-labelledby":r,className:s}=e,c=e.type==="single",u=(0,di.useMemo)(()=>{let _=new Set;return(Array.isArray(t)?t:[]).filter(N=>!N||N.value==null||_.has(String(N.value))?!1:(_.add(String(N.value)),!0))},[t]),l=a==="sm"||a==="lg"?a:"md",d=i==="tray"?"tray":"buttons",[p,m]=(0,di.useState)(()=>Bs(e.defaultValue)),f=e.value!==void 0,g=f?Bs(e.value):p,h=(0,di.useRef)(null),[b,y]=(0,di.useState)(null),T=_=>{let N=u.find(I=>I.value===_);if(!N||N.disabled||o)return;let M=g.includes(_),A=c?M?[]:[_]:u.map(I=>I.value).filter(I=>I===_?!M:g.includes(I));f||m(A),e.type==="single"?e.onChange?.(A[0]??null):e.onChange?.(A)},w=u.filter(_=>!_.disabled&&!o),E=w.find(_=>_.value===b)?.value??w.find(_=>g.includes(_.value))?.value??w[0]?.value,L=_=>{if(!w.length||_.altKey||_.ctrlKey||_.metaKey)return;let N=Array.from(h.current?.querySelectorAll(":scope > .ui-tglc__item:not(:disabled)")??[]),M=N.indexOf(document.activeElement);if(M<0)return;let A=h.current?getComputedStyle(h.current).direction==="rtl":!1,I=A?"ArrowLeft":"ArrowRight",k=A?"ArrowRight":"ArrowLeft",v=-1;_.key===I||_.key==="ArrowDown"?v=(M+1)%N.length:_.key===k||_.key==="ArrowUp"?v=(M-1+N.length)%N.length:_.key==="Home"?v=0:_.key==="End"&&(v=N.length-1),!(v<0)&&(_.preventDefault(),N[v].focus())};return(0,ui.jsxs)("div",{ref:h,role:"group","aria-label":n,"aria-labelledby":r,"aria-disabled":o||void 0,className:["ui-tglc",s].filter(Boolean).join(" "),"data-size":l,"data-variant":d,"data-disabled":o||void 0,onKeyDown:L,children:[(0,ui.jsx)("style",{href:"ui-toggle-group-clean",precedence:"default",children:Nm}),u.map(_=>{let N=g.includes(_.value),M=_.label??(_.icon?null:String(_.value)),A=M==null;return(0,ui.jsxs)("button",{type:"button",className:"ui-tglc__item","aria-pressed":N,"aria-label":_.ariaLabel,title:A?_.ariaLabel:void 0,"data-icon-only":A||void 0,disabled:_.disabled||o,tabIndex:_.value===E?0:-1,onFocus:()=>y(_.value),onClick:()=>T(_.value),children:[_.icon!=null&&(0,ui.jsx)("span",{className:"ui-tglc__icon","aria-hidden":"true",children:_.icon}),M!=null&&(0,ui.jsx)("span",{className:"ui-tglc__label",dir:"auto",children:M})]},String(_.value))})]})}function Bs(e){return Array.isArray(e)?e.filter(t=>t!=null):e==null?[]:[e]}var Nm=`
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
`;var to="http://www.w3.org/2000/svg",Dn=(e,t,a,i)=>o=>{if(o<=0)return 0;if(o>=1)return 1;let n=0,r=1,s=o;for(let c=0;c<22;c++)s=(n+r)/2,3*(1-s)**2*s*e+3*(1-s)*s*s*a+s**3<o?n=s:r=s;return 3*(1-s)**2*s*t+3*(1-s)*s*s*i+s**3},Mm=[Dn(.4,.1,.2,1),.7],Cm=[Dn(.5,0,.2,1),.7],Em=[Dn(.4,0,.5,1),.55],Hs=[Mm,Cm,Em],Ao={repouso:{comp:.18,giro:.1},espera:{comp:.27,giro:1/.6}},Tm=.5,In={menor:90,maior:170,passo:1.1},Am=.15,Sm=.45,Lm=0,Os=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Rm=e=>(1-(1-Math.min(1,e))**3)/3;function aa(e,t,{direto:a=!1,prende:i=!1,chapado:o=!1,comeco:n=0,ritmo:r=[1,1,1]}={}){let s=[],c=e.map(v=>{let S=document.createElementNS(to,"svg"),O=document.createElementNS(to,t().raio?"circle":"line");if(S.setAttribute("class","ob-traco"),S.setAttribute("aria-hidden","true"),S.setAttribute("focusable","false"),!o){let C=document.createElementNS(to,"linearGradient"),P="ob-luz-"+ ++Lm,D=!!t().raio;C.id=P,C.setAttribute("gradientUnits","userSpaceOnUse"),D||C.setAttribute("spreadMethod","repeat");for(let q=0;q<=12;q++){let V=q/12,j=D?(2*V-1)**2:Math.cos(Math.PI*V)**2,H=document.createElementNS(to,"stop");H.setAttribute("offset",V.toFixed(4)),H.setAttribute("stop-color","currentColor"),H.falta=(1-Tm)*(1-j),C.append(H)}let B=document.createElementNS(to,"defs");B.append(C),S.append(B),O.style.stroke=`url(#${P})`,s.push(C)}return S.append(O),v.append(S),O}),u=0,l=0,d=0,p=null,m="",f=0,g=0,h=0,b=0,y=0,T=0,w=-1,E=0,L=()=>!o&&(!!Ao[m]&&!Os()||E>0),_=()=>!o&&(E>0||T!==(L()?1:0)),N=()=>{let v=t();T!==w&&(w=T,s.forEach(S=>[...S.children].forEach(O=>O.setAttribute("stop-opacity",(1-T*O.falta).toFixed(3))))),c.forEach((S,O)=>{let C=Math.max(0,Math.min(1,l*c.length-O));if(S.style.visibility=C<.004?"hidden":"visible",S.setAttribute("stroke-width",v.grosso),v.raio){let P=v.centro,D=2*Math.PI*v.raio;if(S.setAttribute("cx",P),S.setAttribute("cy",P),S.setAttribute("r",v.raio),S.setAttribute("transform",`rotate(${(u%1*360-90+n).toFixed(2)} ${P} ${P})`),s[O]){let B=v.raio*Math.SQRT1_2;s[O].setAttribute("x1",P-B),s[O].setAttribute("y1",P+B),s[O].setAttribute("x2",P+B),s[O].setAttribute("y2",P-B),s[O].setAttribute("gradientTransform",`rotate(${(90-u%1*360).toFixed(2)} ${P} ${P})`)}C>.9995?S.removeAttribute("stroke-dasharray"):S.setAttribute("stroke-dasharray",(C*D).toFixed(2)+" "+D.toFixed(2))}else{if(s[O]){let B=v.comprimento+4,q=Math.max(In.menor,Math.min(In.maior,B*c.length/2));s[O].setAttribute("x1",0),s[O].setAttribute("x2",q),s[O].setAttribute("y1",0),s[O].setAttribute("y2",0),s[O].setAttribute("gradientTransform",`translate(${(y*q-O*B).toFixed(2)} 0)`)}let P=v.borda,D=v.fim??P;S.setAttribute("y1",v.alto/2),S.setAttribute("y2",v.alto/2),S.setAttribute("x1",P),S.setAttribute("x2",(P+Math.max(.01,(v.comprimento-D-P)*C+(v.fim?(D-P)*(1-C):0))).toFixed(2))}})},M=v=>{let{de:S,para:O,curva:C,dura:P}=p,D=v/P,B=C(D);if(l=S.comp+(O.comp-S.comp)*B,O.giro){let q=S.comp?Math.min(1,v/.3):1;d=S.giro+(O.giro-S.giro)*q}else{let q=S.giro*P;u=S.ini+q*Rm(D)+(O.ini-S.ini-q/3)*B,d=D>=1?0:S.giro*(1-Math.min(1,D))**2}},A=()=>{f||(h=0,f=requestAnimationFrame(k))},I=()=>{if(clearTimeout(g),p){let v=p.para;l=v.comp,u=v.giro?0:v.ini,d=0}u%=1,p=null,N(),_()&&A()},k=v=>{f=0,b++;let S=h?Math.min(.1,(v-h)/1e3):0;if(h=v,p&&(p.s+=S,M(p.s),p.s>=Math.max(p.dura,.3))){let O=p.para;if(!O.giro)return I();p=null,d=O.giro}d&&(!p||p.para.giro)&&(u+=d*S),_()&&(E=Math.max(0,E-S),y=(y+In.passo*S)%1,T=L()?Math.min(1,T+S/Am):Math.max(0,T-S/Sm)),N(),(p||d||_())&&(f=requestAnimationFrame(k))};return{desenha:N,vai(v){if(v===m)return;m=v;let S=v==="cheio"?1:v==="nada"?0:Ao[v]?.comp??Math.max(0,Math.min(1,v)),O=S<l?2:Ao[v]?0:1,C=Hs[O][0],P=Hs[O][1]*r[O],D=u+d*P/3,B={comp:S,giro:Ao[v]?.giro??0,ini:v==="nada"||i?D:Math.ceil(D-1e-6)};if(p={de:{ini:u,comp:l,giro:d},para:B,curva:C,dura:P,s:0},Os()||document.hidden)return E=0,T=L()?1:0,I();if(E=a?.35:P,a)return I();A();let q=b;clearTimeout(g),g=setTimeout(()=>{b===q&&(E=0,T=L()?1:0,I())},600)},fim(){cancelAnimationFrame(f),clearTimeout(g),c.forEach(v=>v.parentNode.remove())}}}var xa=F(le(),1);var ja=F(le(),1);var Bn=700;function Za(e,t,a,i){let o=(0,ja.useRef)(null);(0,ja.useLayoutEffect)(()=>{let n=e.current,r=o.current=aa([n],()=>a(n),{prende:!0,...i}),s=new ResizeObserver(()=>r.desenha());return s.observe(n),()=>{s.disconnect(),r.fim(),o.current=null}},[]),(0,ja.useLayoutEffect)(()=>{o.current?.vai(t)},[t])}function zi(e){let[t,a]=(0,ja.useState)(e),i=(0,ja.useRef)(e);return(0,ja.useLayoutEffect)(()=>{let o=i.current;if(Object.is(o,e))return;let n=()=>{i.current=e,a(e)};if(typeof o!="number"||typeof e!="number"||fe()||document.hidden)return n();let r=Number.isInteger(e)?1:100,s=0,c=0,u=l=>{c||(c=l);let d=Math.min(1,(l-c)/Bn);if(d>=1)return n();i.current=Math.round((o+(e-o)*(1-(1-d)**3))*r)/r,a(i.current),s=requestAnimationFrame(u)};return s=requestAnimationFrame(u),()=>cancelAnimationFrame(s)},[e]),t}var z=F(U(),1),ct={search:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("circle",{cx:"11",cy:"11",r:"6.5"}),(0,z.jsx)("path",{d:"m20 20-4.2-4.2"})]}),key:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("circle",{cx:"8",cy:"15.5",r:"4"}),(0,z.jsx)("path",{d:"M11 12.5 20 3.5M16 7.5l3 3M13.5 10l2 2"})]}),lock:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("rect",{x:"5",y:"11",width:"14",height:"10",rx:"2.5"}),(0,z.jsx)("path",{d:"M8 11V8a4 4 0 0 1 8 0v3"})]}),card:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2.5"}),(0,z.jsx)("path",{d:"M3 10h18M7 15h4"})]}),note:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("path",{d:"M7 3h8l4 4v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"}),(0,z.jsx)("path",{d:"M9 11h6M9 15h4"})]}),identity:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2.5"}),(0,z.jsx)("circle",{cx:"9",cy:"11",r:"2"}),(0,z.jsx)("path",{d:"M6 16a3 3 0 0 1 6 0M15 10h3M15 14h3"})]}),person:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("circle",{cx:"12",cy:"8",r:"3.5"}),(0,z.jsx)("path",{d:"M5 20a7 7 0 0 1 14 0"})]}),passkey:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("circle",{cx:"9",cy:"8",r:"3.5"}),(0,z.jsx)("path",{d:"M2.5 20a6.5 6.5 0 0 1 10-5.4"}),(0,z.jsx)("circle",{cx:"18",cy:"13",r:"2.5"}),(0,z.jsx)("path",{d:"M18 15.5V21l1.5-1.5"})]}),terminal:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2.5"}),(0,z.jsx)("path",{d:"m7 10 3 2.5L7 15M12.5 15H17"})]}),copy:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("rect",{x:"8",y:"8",width:"12",height:"12",rx:"2.5"}),(0,z.jsx)("path",{d:"M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"})]}),eye:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}),(0,z.jsx)("circle",{cx:"12",cy:"12",r:"3"})]}),"eye-off":()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M4 4l16 16M10 5.7a9.4 9.4 0 0 1 2-.2c6 0 9.500 6.500 9.500 6.500a15.800 15.800 0 0 1-2.700 3.400M6.400 7.500A15.600 15.600 0 0 0 2.500 12S6 18.500 12 18.500a9.300 9.300 0 0 0 3.600-.700"})}),refresh:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M20 11a8 8 0 0 0-14.500-3.500L4 9M4 4v5h5M4 13a8 8 0 0 0 14.500 3.500L20 15M20 20v-5h-5"})}),star:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"m12 3.500 2.600 5.300 5.900.900-4.300 4.100 1 5.800L12 16.900l-5.200 2.700 1-5.800L3.500 9.700l5.900-.900z"})}),shield:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("path",{d:"M12 3 5 6v5.500c0 4.300 2.900 7.900 7 9.500 4.100-1.600 7-5.200 7-9.500V6z"}),(0,z.jsx)("path",{d:"m9 12 2.200 2.200L15 10.500"})]}),plus:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M12 5v14M5 12h14"})}),"chevron-down":()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"m6 9 6 6 6-6"})}),back:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"m15 6-6 6 6 6"})}),settings:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("circle",{cx:"12",cy:"12",r:"3"}),(0,z.jsx)("path",{d:"M12 2.5v3M12 18.5v3M21.5 12h-3M5.5 12h-3M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1M18.7 18.7l-2.1-2.1M7.4 7.4 5.3 5.3"})]}),vault:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2.5"}),(0,z.jsx)("circle",{cx:"12",cy:"12",r:"3"}),(0,z.jsx)("path",{d:"M12 9V7.500M12 16.500V15"})]}),open:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"})}),alert:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("path",{d:"M12 4 2.500 20h19z"}),(0,z.jsx)("path",{d:"M12 10v4.500M12 17.500v.100"})]}),check:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"m5 12.500 4.500 4.500L19 7.500"})}),backspace:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M9 5.500h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9a2 2 0 0 1-1.560-.75L3 12l4.440-5.750A2 2 0 0 1 9 5.500zM11.700 9.700l4.600 4.600M16.300 9.700l-4.600 4.600"})}),x:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M6 6l12 12M18 6 6 18"})}),minus:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M5 12h14"})}),square:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("rect",{x:"5",y:"5",width:"14",height:"14",rx:"1.500"})}),fingerprint:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M7 4.800A9 9 0 0 1 21 12v2M3.600 9A9 9 0 0 0 3 12v3M8 19a8 8 0 0 1-.500-3v-4a4.500 4.500 0 0 1 9 0v2a12 12 0 0 1-1 5M12 12v3a10 10 0 0 0 .800 4"})}),face:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M3.5 8V6.5a3 3 0 0 1 3-3H8M16 3.5h1.5a3 3 0 0 1 3 3V8M20.5 16v1.5a3 3 0 0 1-3 3H16M8 20.5H6.5a3 3 0 0 1-3-3V16M8 8.8v1.5M16 8.8v1.5M12.4 9v3.4a.8.8 0 0 1-.8.8h-.3M8.7 15.8a4.7 4.7 0 0 0 6.6 0"})}),share:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M12 15V3.500M8 7l4-3.500L16 7M5 12v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"})}),edit:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M4 20h4L19 9l-4-4L4 16zM13.500 6.500l4 4"})}),all:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("rect",{x:"3",y:"3",width:"7.500",height:"7.500",rx:"2"}),(0,z.jsx)("rect",{x:"13.500",y:"3",width:"7.500",height:"7.500",rx:"2"}),(0,z.jsx)("rect",{x:"3",y:"13.500",width:"7.500",height:"7.500",rx:"2"}),(0,z.jsx)("rect",{x:"13.500",y:"13.500",width:"7.500",height:"7.500",rx:"2"})]}),wand:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M4 20 15 9M13 7l4 4M17.500 3v3M16 4.500h3M20 10v2M19 11h2"})}),archive:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("rect",{x:"3",y:"4",width:"18",height:"5",rx:"1.500"}),(0,z.jsx)("path",{d:"M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4"})]}),trash:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M10 11v6M14 11v6"})}),tag:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("path",{d:"M3 12V5a2 2 0 0 1 2-2h7l9 9-9 9z"}),(0,z.jsx)("circle",{cx:"8",cy:"8",r:"1.500"})]}),people:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("circle",{cx:"9",cy:"8",r:"3.500"}),(0,z.jsx)("path",{d:"M2.500 20a6.500 6.500 0 0 1 13 0M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.500a6.500 6.500 0 0 1 3.500 5.500"})]}),history:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M3.500 12a8.500 8.500 0 1 0 2.700-6.200L3.500 8M3.500 3.500V8H8M12 7.500V12l3 2"})}),link:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"})}),globe:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("circle",{cx:"12",cy:"12",r:"9"}),(0,z.jsx)("path",{d:"M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"})]}),download:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M12 3.500V15M8 11.500l4 3.500 4-3.500M5 20h14"})}),device:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("rect",{x:"3",y:"4",width:"18",height:"12",rx:"2"}),(0,z.jsx)("path",{d:"M8 20h8M12 16v4"})]}),bolt:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M13 3 5 13.500h6L10 21l8-10.500h-6z"})}),ship:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M12 3.600 18.600 20 12 16.600 5.400 20z",fill:"currentColor"})}),snake:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("path",{d:"M4 19.500h11.500a3.750 3.750 0 0 0 0-7.500h-7a3.750 3.750 0 0 1 0-7.500H16"}),(0,z.jsx)("circle",{cx:"19",cy:"4.500",r:"1.800",fill:"currentColor"})]}),mic:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M12 3a3 3 0 0 1 3 3v5.500a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"})}),volume:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9.200a4 4 0 0 1 0 5.600M18 6.700a7.500 7.500 0 0 1 0 10.600"})}),"volume-off":()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"})}),more:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("circle",{cx:"5",cy:"12",r:"1.200"}),(0,z.jsx)("circle",{cx:"12",cy:"12",r:"1.200"}),(0,z.jsx)("circle",{cx:"19",cy:"12",r:"1.200"})]}),clip:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M20 11.500 12.500 19a5 5 0 0 1-7-7L13 4.500a3.500 3.500 0 0 1 5 5L10.500 17a2 2 0 0 1-3-3L14 7.500"})}),fill:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("rect",{x:"2",y:"5.5",width:"20",height:"13",rx:"4"}),(0,z.jsx)("circle",{cx:"7.500",cy:"12",r:"1.300",fill:"currentColor",stroke:"none"}),(0,z.jsx)("circle",{cx:"11.700",cy:"12",r:"1.300",fill:"currentColor",stroke:"none"}),(0,z.jsx)("path",{d:"M16.500 9.500v5"})]}),scan:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M4 12h16"})}),"arrow-right":()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M5 12h14M13 6l6 6-6 6"})}),bell:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("path",{d:"M6 15.500V10a6 6 0 0 1 12 0v5.500l1.500 1.500h-15z"}),(0,z.jsx)("path",{d:"M10 20h4"})]}),pin:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("path",{d:"M12 21c-4-4.400-6.500-7.700-6.500-11.500a6.500 6.500 0 0 1 13 0c0 3.800-2.500 7.100-6.500 11.500z"}),(0,z.jsx)("circle",{cx:"12",cy:"9.5",r:"2.3"})]}),camera:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("path",{d:"M5.500 7.300h2.200L9.300 5h5.400l1.600 2.300h2.200A2.500 2.500 0 0 1 21 9.800v6.700a2.500 2.500 0 0 1-2.500 2.500h-13A2.500 2.500 0 0 1 3 16.500V9.800a2.500 2.500 0 0 1 2.500-2.500z"}),(0,z.jsx)("circle",{cx:"12",cy:"12.8",r:"3.2"})]}),sun:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("circle",{cx:"12",cy:"12",r:"4"}),(0,z.jsx)("path",{d:"M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M18.400 5.600 17 7M7 17l-1.400 1.400"})]}),moon:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z"})}),phone:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M6.500 4h3l1.600 4.200-2 1.500a11 11 0 0 0 5.200 5.200l1.500-2L20 14.500v3a2 2 0 0 1-2.200 2A15.500 15.500 0 0 1 4.500 6.200 2 2 0 0 1 6.500 4z"})}),"phone-off":()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M3.600 14.600c-.500-1.200-.100-2.600 1-3.400a13 13 0 0 1 14.800 0c1.100.800 1.500 2.200 1 3.400l-.400.900c-.200.500-.800.800-1.300.600l-2.900-.900c-.500-.200-.800-.600-.800-1.100v-1.900a10 10 0 0 0-6 0v1.900c0 .500-.300.900-.800 1.100l-2.900.900c-.500.200-1.100-.100-1.300-.600z"})}),heart:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M12 20s-7.500-4.500-7.500-10A4.200 4.200 0 0 1 12 7.300 4.200 4.200 0 0 1 19.500 10c0 5.500-7.500 10-7.500 10z"})}),comment:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M5 5.500h14A1.500 1.500 0 0 1 20.500 7v8a1.500 1.500 0 0 1-1.500 1.500h-7L7.500 20v-3.500H5A1.500 1.500 0 0 1 3.500 15V7A1.500 1.500 0 0 1 5 5.500z"})}),reply:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M9.500 6 4.500 11l5 5M5 11h8.500a6 6 0 0 1 6 6v1.500"})}),grip:()=>(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M5 9h14M5 15h14"})}),clock:()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("circle",{cx:"12",cy:"12",r:"8"}),(0,z.jsx)("path",{d:"M12 8v4.200l2.800 1.800"})]})},So={search:[.25,.25],key:[0,-.5],lock:[0,.5],person:[0,.25],passkey:[-.5,.75],check:[0,.24],fingerprint:[0,-.86],share:[0,-.23],edit:[-.51,.5],wand:[.5,-.49],trash:[-.07,.5],people:[0,.25],download:[.04,-.25],bolt:[-.5,0],clip:[.25,-.27],moon:[-.34,.34]};var zt=F(U(),1),zm=(e,t)=>(0,xa.isValidElement)(e)&&e.type==="svg"&&e.props.width==null&&e.props.height==null?(0,xa.cloneElement)(e,{width:t,height:t}):e??null,ue=({nome:e,size:t=18})=>typeof e!="string"?zm(e,t):ct[e]?(0,zt.jsx)("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:ct[e]()}):null;function Fn(){let e=(0,xa.useRef)(null);return Za(e,"espera",()=>({raio:6.5,grosso:2,centro:9})),(0,zt.jsx)("span",{className:"ob-giro","aria-hidden":"true",children:(0,zt.jsx)("span",{ref:e,className:"ob-anel",style:{"--anel":"18px"}})})}var Pi=(...e)=>t=>e.forEach(a=>{typeof a=="function"?a(t):a&&(a.current=t)}),Qa=(e,t)=>x(e).split(/\{(\w+)\}/).map((a,i)=>(0,zt.jsx)(xa.Fragment,{children:i%2?t[a]:a},i));function Lo({botao:e,rotulo:t,vazio:a,parado:i,espera:o,onDictate:n,dictating:r,disabled:s}){let c=!!n&&!o&&(r||a);return(0,zt.jsx)("button",{ref:e,type:c?"button":"submit",className:"ob-pede__envia",onClick:c&&!s?n:void 0,"aria-label":c?x(r?"aui.dictate.stop":"aui.dictate"):t,"aria-disabled":(c?s:i)||void 0,children:o?(0,zt.jsx)(Fn,{}):(0,zt.jsx)(ue,{nome:c?r?"square":"mic":"arrow-right"})})}function Ja({erro:e,children:t}){let[a,i]=(0,xa.useState)(e);(0,xa.useEffect)(()=>{e&&i(e)},[e]);let o=e||a;return(0,zt.jsxs)("div",{className:"ob-falha","data-erro":e?"":void 0,children:[t,(0,zt.jsx)("div",{className:"ob-falha__gaveta","aria-hidden":e?void 0:!0,children:(0,zt.jsx)("p",{children:o&&(0,zt.jsxs)(zt.Fragment,{children:[(0,zt.jsx)(ue,{nome:"alert",size:16}),(0,zt.jsx)("span",{children:o})]})})})]})}var ei=null,Et=null,$s=0,$n=0,Hn=null,On=e=>(e??"").replace(/\s+/g," ").trim(),Pm=e=>[e,...e.querySelectorAll("*")].some(t=>t.scrollWidth>t.clientWidth+1&&t.clientWidth>0&&getComputedStyle(t).overflowX!=="visible"),Im=(e,t)=>On(e.textContent).includes(On(t))&&!Pm(e);function qs(e){let t=e.getAttribute("title");e.removeAttribute("title"),e.dataset.dica=t,t&&!e.hasAttribute("aria-label")&&!e.hasAttribute("aria-labelledby")&&!On(e.textContent)&&e.setAttribute("aria-label",t)}function Ws(e){let t=e.getBoundingClientRect(),a=Et.offsetWidth,i=Et.offsetHeight,o=10,n=8,r=t.top-o-i>=n;Et.dataset.side=r?"top":"bottom",Et.style.top=Math.round(r?t.top-o-i:t.bottom+o)+"px",Et.style.left=Math.round(Math.min(Math.max(n,t.left+t.width/2-a/2),document.documentElement.clientWidth-n-a))+"px"}function Dm(){let e=ei,t=e?.dataset.dica;!t||!e.isConnected||Im(e,t)||e.getAttribute("aria-expanded")==="true"||(Et=document.createElement("span"),Et.className="ui-tipc ob-nota",Et.setAttribute("popover","manual"),Et.setAttribute("aria-hidden","true"),Date.now()<$n&&(Et.dataset.instant=""),Et.textContent=t,(e.closest(".ob")??document.body).appendChild(Et),Et.showPopover?.(),Ws(e))}function Ro(){clearTimeout($s),Et&&(Et.remove(),Et=null,$n=Date.now()+300)}function qn(){Ro(),Hn?.disconnect(),ei=null}function Bm(e){ei&&!(ei.isConnected&&ei.contains(e.target))&&qn();let t=e.target.closest?.("[title], [data-dica]");if(!(!t||t===ei||!t.closest(".ob"))){ei&&qn();for(let a=t;a&&a.nodeType===1;a=a.parentElement)a.hasAttribute("title")&&qs(a);e.pointerType==="touch"||t.closest(".ob-dica")||(ei=t,Hn=new MutationObserver(()=>{t.hasAttribute("title")&&(qs(t),Et&&(Et.textContent=t.dataset.dica,Ws(t)))}),Hn.observe(t,{attributes:!0,attributeFilter:["title"]}),$s=setTimeout(Dm,Date.now()<$n?0:500))}}typeof document=="object"&&typeof document.addEventListener=="function"&&typeof MutationObserver=="function"&&!globalThis.__obDica&&(globalThis.__obDica=!0,document.addEventListener("pointerover",Bm,!0),document.documentElement?.addEventListener("pointerleave",qn),document.addEventListener("pointerdown",Ro,!0),document.addEventListener("scroll",Ro,!0),document.addEventListener("keydown",Ro,!0));var Wn="data-ponteiro",Fm=["Shift","Control","Alt","Meta","CapsLock"];if(typeof document<"u"){let e=document.documentElement;e.setAttribute(Wn,""),addEventListener("pointerdown",()=>e.setAttribute(Wn,""),!0),addEventListener("keydown",t=>{!Fm.includes(t.key)&&!t.metaKey&&!t.ctrlKey&&e.removeAttribute(Wn)},!0)}var Us=F(le(),1),X=F(U(),1);function Tt({name:e,size:t=16,...a}){let i=ct[e];if(!i)return null;let[o,n]=So[e]??[0,0];return(0,X.jsx)("svg",{width:t,height:t,viewBox:`${o} ${n} 24 24`,fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",...a,children:i()},e)}var Ks=Object.keys(ct),ao=(e,t)=>e==="blipen"?(0,X.jsx)(jn,{size:t??14}):typeof e=="string"?(0,X.jsx)(Tt,{name:e,size:t}):e,Hm=e=>{e.preventDefault(),e.stopPropagation()};function Vn({icon:e,iconRight:t,loading:a,onClick:i,...o}){let n=a?{"data-loading":!0,"aria-busy":!0,"aria-disabled":!0}:null;return(0,X.jsx)(Ve,{icon:a&&e?(0,X.jsx)(Un,{size:18}):ao(e),iconRight:ao(t),onClick:a?Hm:i,...o,...n})}function Gs({icon:e,...t}){return(0,X.jsx)(ht,{icon:ao(e),...t})}function Ys({children:e,...t}){let a=(0,Ce.isValidElement)(e)?e:Us.Children.toArray(e)[0]??e,i=(0,Ce.isValidElement)(a)&&typeof a.type!="string";return(0,X.jsx)(ys,{...t,children:i?(0,X.jsx)("span",{className:"ob-dica",children:a}):a})}function Xs({icon:e,...t}){return(0,X.jsx)(Pa,{icon:ao(e,12),...t})}function Zs({icon:e,...t}){return(0,X.jsx)(ns,{icon:e===void 0?void 0:ao(e,20),...t})}var Om=260,Vs=e=>e!=null&&typeof e!="boolean"&&e!=="";function pi(e){return function(a){let{error:i,hint:o,className:n}=a,r=Vs(i),s=(0,Ce.useRef)(null),[c,u]=(0,Ce.useState)(r),[l,d]=(0,Ce.useState)(!1);return r&&(s.current=i),c!==r&&(u(r),d(c&&!r&&!i&&!Vs(o))),(0,Ce.useEffect)(()=>{if(!l)return;let p=setTimeout(()=>d(!1),Om);return()=>clearTimeout(p)},[l]),(0,X.jsx)(e,{...a,error:l?s.current:i,className:[n,l&&"ob-fechando"].filter(Boolean).join(" ")||void 0})}}var qm=pi(xs),Qs=pi(vs),Js=pi(Is),ec=pi(us),tc=pi(bs),ac=pi(rs),ic=pi(Ur);function oc({prefixIcon:e,suffixIcon:t,prefix:a,suffix:i,...o}){return(0,X.jsx)(qm,{prefix:e?(0,X.jsx)(Tt,{name:e}):a,suffix:t?(0,X.jsx)(Tt,{name:t}):i,...o})}function nc(e){let t=(0,Ce.useRef)(null),a=e.type==="single"&&e.variant==="tray";return(0,Ce.useLayoutEffect)(()=>{let i=t.current?.querySelector(".ui-tglc");if(!a||!i)return;let o=document.createElement("span");o.className="ob-peca",o.setAttribute("aria-hidden","true");let n=null,r=()=>{let u=i.querySelector('.ui-tglc__item[aria-pressed="true"]');if(!u){o.dataset.fora="",n=null;return}let l=u.offsetLeft,d=i.clientWidth-l-u.offsetWidth;o.dataset.lado=n===null?"":l>n?"direita":l<n?"esquerda":o.dataset.lado,o.style.left=l+"px",o.style.right=d+"px",delete o.dataset.fora,n=l};i.dataset.desliza="",i.append(o),r();let s=new MutationObserver(r),c=new ResizeObserver(r);return s.observe(i,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["aria-pressed"]}),c.observe(i),()=>{s.disconnect(),c.disconnect(),o.remove(),delete i.dataset.desliza}},[a]),(0,X.jsx)("span",{ref:t,style:{display:"contents"},children:(0,X.jsx)(Fs,{...e})})}function jn({size:e=16,...t}){return(0,X.jsxs)("svg",{viewBox:"8 6 31.5 36",width:e*31.5/36,height:e,fill:"currentColor",role:"img","aria-label":"Blipen",style:{display:"block",flex:"none"},...t,children:[(0,X.jsx)("rect",{x:"8",y:"6",width:"12",height:"36",rx:"3"}),(0,X.jsx)("path",{d:"M25 6h5a8 8 0 0 1 0 16h-5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z",opacity:".42"}),(0,X.jsx)("path",{d:"M25 25h6a8.5 8.5 0 0 1 0 17h-6a2 2 0 0 1-2-2V27a2 2 0 0 1 2-2z"})]})}function rc({initial:e,icon:t,src:a,size:i="md"}){let o=i==="lg"?30:i==="sm"?18:22,n="ob-tile ob-tile--mark"+(i!=="md"?" ob-tile--"+i:"");return(0,X.jsx)("span",{className:n,"aria-hidden":"true",children:a?(0,X.jsx)("img",{src:a,alt:"",width:o,height:o}):t?(0,X.jsx)(Tt,{name:t,size:o}):e})}function sc(e,t,a){let i=(0,Ce.useRef)(null);(0,Ce.useLayoutEffect)(()=>{let o=i.current=a(e.current),n=new ResizeObserver(()=>o.desenha());return n.observe(e.current),()=>{n.disconnect(),o.fim(),i.current=null}},[]),(0,Ce.useLayoutEffect)(()=>{i.current?.vai(t)},[t])}function Po({destino:e,size:t,raio:a,grosso:i,classe:o="",prende:n,chapado:r,ritmo:s}){let c=(0,Ce.useRef)(null);return sc(c,e,u=>aa([u],()=>({raio:a,grosso:i,centro:t/2}),{prende:n,chapado:r,ritmo:s})),(0,X.jsx)("span",{ref:c,className:"ob-anel "+o,"aria-hidden":"true",style:{"--anel":t+"px"}})}function Un({size:e=18,label:t,className:a,...i}){return(0,X.jsx)("span",{...i,className:["ob-giro",a].filter(Boolean).join(" "),...t?{role:"status","aria-label":t}:{"aria-hidden":!0},children:(0,X.jsx)(Po,{destino:"espera",size:e,raio:e*.36,grosso:Math.max(2,e*.11)},e)})}var cc=e=>({comprimento:e.clientWidth,alto:e.clientHeight,grosso:4,borda:e.clientHeight/2});function lc({value:e,max:t=100,label:a,valueText:i,showValue:o=!0,hint:n,className:r,"aria-label":s,...c}){re();let u=(0,Ce.useRef)(null),l=(0,Ce.useId)(),d=Number(t)>0?Number(t):100,p=e==null||e===""||Number.isNaN(Number(e)),m=p?0:Math.max(0,Math.min(1,Number(e)/d)),f=i??ye(m,{style:"percent",maximumFractionDigits:0});return sc(u,p?"nada":m,g=>aa([g],()=>cc(g))),(0,X.jsxs)("div",{...c,className:["ob-barra",r].filter(Boolean).join(" "),"data-espera":p||void 0,children:[a!=null&&(0,X.jsxs)("div",{className:"ob-barra__topo",children:[(0,X.jsx)("span",{id:l,children:a}),o&&!p&&(0,X.jsx)("span",{className:"ob-barra__valor","aria-hidden":"true",children:f})]}),(0,X.jsx)("div",{ref:u,className:"ob-barra__trilho",role:"progressbar","aria-label":a==null?s:void 0,"aria-labelledby":a!=null?l:void 0,"aria-valuemin":0,"aria-valuemax":d,"aria-valuenow":p?void 0:Math.max(0,Math.min(d,Number(e))),"aria-valuetext":p?void 0:String(f),"aria-describedby":n!=null?l+"-dica":void 0}),n!=null&&(0,X.jsx)("p",{id:l+"-dica",className:"ob-barra__dica",children:n})]})}function uc(e){let t=(0,Ce.useRef)(null);return(0,Ce.useLayoutEffect)(()=>{let a=t.current.querySelector(".ui-progressc__bar"),i=aa([a],()=>cc(a)),o=()=>i.vai(Number(a.getAttribute("aria-valuenow"))/(Number(a.getAttribute("aria-valuemax"))||1));o();let n=new MutationObserver(o),r=new ResizeObserver(()=>i.desenha());return n.observe(a,{attributes:!0,attributeFilter:["aria-valuenow","aria-valuemax"]}),r.observe(a),()=>{n.disconnect(),r.disconnect(),i.fim()}},[]),(0,X.jsx)("div",{ref:t,className:"ob-etapas",children:(0,X.jsx)(ms,{...e})})}function dc({value:e,max:t=100,caption:a,state:i="idle",icon:o="fingerprint",label:n,onClick:r}){let s=e!=null,c=s?Math.min(1,Math.max(0,Number(e)/Number(t)||0)):i==="done"?"cheio":i==="reading"?"espera":"repouso",u=(0,X.jsx)(Po,{destino:c,size:184,raio:80,grosso:4.6,classe:"ob-anel--dial"});return s?(0,X.jsxs)("div",{className:"ob-dial ob-dial--gauge",role:"img","aria-label":n??e+" / "+t,children:[u,(0,X.jsxs)("span",{className:"ob-dial__knob",children:[(0,X.jsx)("strong",{children:e},e),a?(0,X.jsx)("small",{children:a}):null]})]}):(0,X.jsxs)("button",{type:"button",className:"ob-dial","data-state":i,"aria-label":n,"aria-busy":i==="reading"||void 0,onClick:r,children:[u,(0,X.jsxs)("span",{className:"ob-dial__knob",children:[(0,X.jsx)("span",{className:"ob-dial__icone",children:(0,X.jsx)(Tt,{name:o,size:44})}),(0,X.jsx)("span",{className:"ob-dial__certo",children:(0,X.jsx)(Tt,{name:"check",size:44})})]})]})}var $m=[.36,.72,.78];function Kn({state:e="idle",icon:t="arrow-right",label:a,onClick:i}){let[o,n]=(0,Ce.useState)(!0);(0,Ce.useEffect)(()=>{if(e==="idle")return n(!0);if(n(!1),e!=="done")return;let s=setTimeout(()=>n(!0),1010);return()=>clearTimeout(s)},[e]);let r=e==="idle"||e==="done"&&o;return(0,X.jsxs)("button",{type:"button",className:"ob-next","data-ocupado":r?void 0:"","aria-label":a,"aria-busy":e==="reading"||void 0,onClick:i,children:[(0,X.jsx)(Po,{chapado:!0,destino:r?"nada":e==="done"?"cheio":"espera",size:84,raio:40,grosso:3.4,classe:"ob-anel--fora",prende:!0,ritmo:$m}),(0,X.jsx)(Tt,{name:t,size:22,strokeWidth:"2.2"})]})}function pc({theme:e="light",label:t,onChange:a,egg:i}){let o=!!i||e==="dark";return(0,X.jsx)("button",{type:"button",className:"ob-theme",role:"switch","aria-checked":o,"aria-label":t,onClick:n=>a&&Ai(()=>a(o?"light":"dark"),n.currentTarget),children:(0,X.jsx)("span",{children:i?(0,X.jsx)(Tt,{name:i,size:14,strokeWidth:"2.2"}):(0,X.jsx)(Tt,{name:o?"moon":"sun",size:14,strokeWidth:"2.2"})})})}var Wm={duration:340,easing:"cubic-bezier(0.22, 1, 0.36, 1)"},Vm=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,js=new WeakMap;function mc(e,t,a){(0,Ce.useLayoutEffect)(()=>{let i=e.current,o=i?.closest(a);if(!t||!o)return;let n=js.get(o);if(js.set(o,i),!n||n===i||!n.isConnected||Vm()||!i.animate)return;let r=n.getBoundingClientRect();n.getAnimations?.().forEach(d=>d.cancel());let s=i.getBoundingClientRect();if(!r.width||!s.width)return;let c=s.width/i.offsetWidth||1,u=(r.left-s.left)/c,l=(r.top-s.top)/c;i.animate([{transform:`translate(${u}px, ${l}px)`,width:r.width/c+"px"},{transform:"none",width:i.offsetWidth+"px"}],Wm)},[t])}function fc(e){let t=(0,Ce.useRef)(null),a=(0,Ce.useRef)(null);return(0,Ce.useLayoutEffect)(()=>{let i=t.current,o=a.current,n=null,r=null,s=()=>{let l=i.querySelector('[aria-selected="true"] > .ui-tvc__row'),d=l&&l.offsetHeight>0&&!l.closest(".ui-tvc__fold:not([data-open])");if(o.dataset.visivel=d?"sim":"nao",!d){n=null;return}let p=i.getBoundingClientRect().width/i.offsetWidth||1,m=Math.round((l.getBoundingClientRect().top-i.getBoundingClientRect().top)/p);if(l===n&&m===r)return;let f=n&&l!==n;o.style.transitionProperty=f?"":"opacity",o.style.height=l.offsetHeight+"px",o.style.transform=`translateY(${m}px)`,n=l,r=m};s();let c=new MutationObserver(s);c.observe(i,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["aria-selected","data-open"]});let u=new ResizeObserver(s);return u.observe(i),()=>{c.disconnect(),u.disconnect()}},[]),(0,X.jsxs)("div",{ref:t,className:"ob-arvore",children:[(0,X.jsx)("span",{ref:a,className:"ob-arvore__marca","aria-hidden":"true"}),(0,X.jsx)(_s,{...e})]})}function Io({icon:e,label:t,current:a=!1,badge:i,onClick:o,...n}){let r=(0,Ce.useRef)(null);return mc(r,a,".ob-tabbar, nav"),(0,X.jsxs)("button",{type:"button",className:"ob-tab","aria-current":a?"page":void 0,onClick:o,...n,children:[(0,X.jsx)("span",{ref:r,className:"ob-marca","aria-hidden":"true"}),(0,X.jsxs)("span",{className:"ob-tab__icon",children:[typeof e=="string"?(0,X.jsx)(Tt,{name:e,size:20}):(0,X.jsx)(ue,{nome:e,size:20}),i!=null&&i!==""&&(0,X.jsx)("span",{className:"ob-tab__badge",children:(0,X.jsx)(Pa,{tone:"warning",count:Number(i)})})]}),(0,X.jsx)("span",{className:"ob-tab__label",children:t})]})}function hc({icon:e,label:t,count:a,current:i=!1,href:o="#",children:n,...r}){let s=(0,Ce.useRef)(null);return mc(s,i,"nav, aside, .ob-shell__side, .ob-settings__nav, .ob-card"),(0,X.jsxs)("a",{className:"ob-nav",href:o,"aria-current":i?"page":void 0,...r,children:[(0,X.jsx)("span",{ref:s,className:"ob-marca","aria-hidden":"true"}),e&&(0,X.jsx)(Tt,{name:e}),(0,X.jsx)("span",{className:"ob-nav__label",children:t??n}),a!=null&&(0,X.jsx)("span",{className:"ob-nav__count",children:a})]})}function gc(e){let[t,a]=(0,Ce.useState)(e),[i,o]=(0,Ce.useState)(0);return t!==e&&(a(e),o(i+1)),i}var Gn=e=>gc(e)>0;function zo({icon:e="bell",on:t=!1,denied:a=!1,count:i,done:o=!1,className:n,...r}){let s=Gn(t),c=a&&!t&&!o,u=gc(c);return(0,X.jsxs)("span",{...r,className:["ob-dial ob-sinal",n].filter(Boolean).join(" "),"data-state":o?"done":"idle","data-icone":e,"data-on":t||void 0,"data-acorda":t&&s||void 0,"data-cala":c&&u>0||void 0,"aria-hidden":"true",children:[(0,X.jsx)(Po,{destino:o?"cheio":"nada",size:184,raio:80,grosso:4.6,classe:"ob-anel--dial"}),(0,X.jsxs)("span",{className:"ob-dial__knob",children:[(0,X.jsx)("span",{className:"ob-sinal__luz"}),(0,X.jsxs)("span",{className:"ob-dial__icone",children:[(0,X.jsx)(Tt,{name:e,size:44},u),c&&(0,X.jsxs)("svg",{className:"ob-sinal__risco",viewBox:"0 0 24 24",width:"44",height:"44","aria-hidden":"true",children:[(0,X.jsx)("path",{d:"M4.2 3.2 20.8 19.8",pathLength:"1"}),(0,X.jsx)("path",{d:"M3.5 3.5 20.5 20.5",pathLength:"1"})]},"risco"+u)]}),(0,X.jsx)("span",{className:"ob-dial__certo",children:(0,X.jsx)(Tt,{name:"check",size:44})}),e==="pin"&&(0,X.jsx)("span",{className:"ob-sinal__onda"}),i!=null&&(0,X.jsx)("span",{className:"ob-sinal__conta",children:i})]})]})}function Yn({icon:e,label:t,allowed:a=!1,busy:i=!1,disabled:o,allowedText:n,notAllowedText:r,onChange:s,className:c,...u}){re();let l=i?x("aui.perm.waiting"):a?n??x("aui.perm.allowed"):r??x("aui.perm.notAllowed"),d=Gn(l);return(0,X.jsxs)("div",{...u,className:["ob-permissao",c].filter(Boolean).join(" "),"data-allowed":a||void 0,"data-disabled":o||void 0,children:[e&&(0,X.jsx)(Tt,{name:e,size:18}),(0,X.jsx)(An,{placement:"end",label:t,description:(0,X.jsx)("span",{className:"ob-permissao__estado","data-entra":d||void 0,children:l},l),checked:a,disabled:o,"aria-busy":i||void 0,onChange:p=>!i&&s?.(p.target.checked)})]})}function Xn({step:e=1,total:t,className:a,...i}){return re(),(0,X.jsx)("span",{role:"img","aria-label":x("aui.step",{step:e,total:t}),...i,className:["ob-pontos",a].filter(Boolean).join(" "),children:Array.from({length:t},(o,n)=>(0,X.jsx)("i",{"data-atual":n+1===e||void 0},n))})}function bc({steps:e,granted:t,defaultGranted:a=[],defaultStep:i=1,onChange:o,onRequest:n,onSkip:r,onDone:s,doneTitle:c,doneText:u,className:l,style:d,"aria-label":p}){re();let m=e.length,[f,g]=(0,Ce.useState)(a),[h,b]=(0,Ce.useState)(i),[y,T]=(0,Ce.useState)([]),[w,E]=(0,Ce.useState)([]),L=t??f,_=(0,Ce.useRef)(L),N=(0,Ce.useRef)(new Set);(0,Ce.useLayoutEffect)(()=>{_.current=L},[L]);let M=Math.max(1,Math.min(m+1,h)),A=M>m,I=Gn(M),k=(C,P)=>{let D=_.current.filter(B=>B!==C).concat(P?C:[]);t===void 0&&(_.current=D,g(D)),o?.(D)},v=async(C,P)=>{if(!P||!n)return k(C,P);if(N.current.has(C))return;N.current.add(C),T([...N.current]),E(B=>B.filter(q=>q!==C));let D=!1;try{D=await n(C)===!0}catch{}N.current.delete(C),T([...N.current]),D?k(C,!0):E(B=>[...B,C])},S=A?c??x("aui.perm.allSet"):e[M-1].title,O=A?x("aui.perm.done"):x("aui.step",{step:M,total:m});return(0,X.jsxs)("section",{className:["ob-fluxo",l].filter(Boolean).join(" "),"aria-label":p??x("aui.perm.label"),style:{...d,"--passo":M-1},children:[(0,X.jsxs)("div",{className:"ob-fluxo__topo",children:[(0,X.jsx)("span",{className:"ob-fluxo__conta","data-entra":I||void 0,"aria-hidden":"true",children:O},O),(0,X.jsxs)("span",{className:"ob-sr",role:"status",children:[O+". ",S]}),r&&!A&&(0,X.jsx)(Vn,{variant:"ghost",size:"sm",onClick:()=>r(L),children:x("aui.perm.skip")})]}),(0,X.jsxs)("div",{className:"ob-fluxo__trilho",children:[e.map((C,P)=>(0,X.jsxs)("div",{className:"ob-fluxo__etapa","data-fora":P!==M-1||void 0,children:[(0,X.jsx)(zo,{icon:C.icon,on:L.includes(C.id),denied:w.includes(C.id),count:C.count}),(0,X.jsxs)("div",{className:"ob-fluxo__texto",children:[(0,X.jsx)("h2",{className:"text-heading",children:C.title}),C.text!=null&&(0,X.jsx)("p",{children:C.text})]}),(0,X.jsx)(Yn,{icon:C.icon,label:C.label,allowed:L.includes(C.id),busy:y.includes(C.id),onChange:D=>v(C.id,D)})]},C.id)),(0,X.jsxs)("div",{className:"ob-fluxo__etapa","data-fora":!A||void 0,children:[(0,X.jsx)(zo,{done:A}),(0,X.jsxs)("div",{className:"ob-fluxo__texto",children:[(0,X.jsx)("h2",{className:"text-heading",children:c??x("aui.perm.allSet")}),u!=null&&(0,X.jsx)("p",{children:u})]}),(0,X.jsx)("ul",{className:"ob-fluxo__resumo","data-entra":A&&I||void 0,children:e.map((C,P)=>{let D=L.includes(C.id);return(0,X.jsxs)("li",{"data-allowed":D||void 0,style:{"--i":P},children:[(0,X.jsx)(Tt,{name:C.icon,size:20}),(0,X.jsxs)("span",{className:"ob-sr",children:[C.label,": ",x(D?"aui.perm.allowed":"aui.perm.notAllowed")]}),D&&(0,X.jsx)("span",{className:"ob-fluxo__certo",children:(0,X.jsx)(Tt,{name:"check",size:12,strokeWidth:"2.6"})})]},C.id)})})]})]}),(0,X.jsxs)("div",{className:"ob-fluxo__pe",children:[!A&&(0,X.jsx)(Xn,{step:M,total:m,"aria-hidden":"true"}),(!A||s)&&(0,X.jsx)(Kn,{label:x(A?"aui.perm.finish":"aui.perm.next"),onClick:()=>A?s(L):b(M+1)})]})]})}var Se=F(le(),1);var ce=F(U(),1),jm=(...e)=>e.filter(Boolean).join(" "),Zn=({nome:e,size:t=20,...a})=>ct[e]?(0,ce.jsx)("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",...a,children:ct[e]()}):null,vc=e=>Math.round(e*100)/100;function Um(e,t,a=1){let i=typeof e.price=="number"?{month:e.price}:e.price;if(!i)return null;let o=t==="year"&&i.year!=null,n=o?i.year:i.month,r=o&&i.year<i.month;return{total:vc(n*a),anual:o,desconto:r?1-i.year/i.month:0,economia:r?vc((i.month-i.year)*12*a):0}}var kc=e=>({style:"currency",currency:e,trailingZeroDisplay:"stripIfInteger"});function Km(e,t,a){let i=new Intl.NumberFormat(a,kc(t)).formatToParts(e),o=(...r)=>i.filter(s=>r.includes(s.type)).map(s=>s.value).join(""),n=r=>i.findIndex(s=>s.type===r);return{simbolo:o("currency"),antes:n("currency")<n("integer"),inteiro:[...o("integer","group")].reverse(),fracao:[...o("decimal","fraction")]}}function xc(e){let t=(0,Se.useRef)([]),a=e.map(i=>({c:i})).concat(t.current.slice(e.length).map(({c:i})=>({c:i,fora:!0})));return(0,Se.useLayoutEffect)(()=>{t.current=a}),a}function yc({c:e,fora:t,ordem:a}){let i=/\d/.test(e);return(0,ce.jsx)("span",{className:"ob-preco__casa","data-fora":t||void 0,style:{"--ordem":a},children:i?(0,ce.jsx)("span",{className:"ob-preco__fita",style:{"--n":Number(e)},children:"0123456789".split("").map(o=>(0,ce.jsx)("i",{children:o},o))}):(0,ce.jsx)("span",{className:"ob-preco__fita",children:(0,ce.jsx)("i",{children:e})})})}function Gm({valor:e,moeda:t}){let{simbolo:a,antes:i,inteiro:o,fracao:n}=Km(e,t,re()),r=xc(o),s=xc(n),[c,u]=(0,Se.useState)(!1);(0,Se.useEffect)(()=>u(!0),[]);let l=(0,ce.jsx)("span",{className:"ob-preco__simbolo",children:a});return(0,ce.jsxs)("span",{className:"ob-preco__valor",dir:"ltr","data-pronto":c||void 0,children:[i&&l,(0,ce.jsx)("span",{className:"ob-preco__casas",children:r.map((d,p)=>(0,ce.jsx)(yc,{...d,ordem:r.length-1-p},p)).reverse()}),s.length>0&&(0,ce.jsx)("span",{className:"ob-preco__casas ob-preco__casas--fracao",children:s.map((d,p)=>(0,ce.jsx)(yc,{...d,ordem:r.length+p},p))}),!i&&l]})}function Ym({plano:e,valor:t,muda:a,preco:i}){let o=(0,Se.useRef)(null),n=(0,Se.useRef)(null),r=(0,Se.useId)(),{min:s=1,max:c,label:u}=e.seats;(0,Se.useLayoutEffect)(()=>{let d=o.current,p=n.current=aa([d],()=>({comprimento:d.clientWidth,alto:d.clientHeight,grosso:4,borda:d.clientHeight/2,fim:13}),{direto:!0}),m=new ResizeObserver(()=>p.desenha());return m.observe(d),()=>{m.disconnect(),p.fim()}},[]),(0,Se.useLayoutEffect)(()=>{n.current.vai((t-s)/(c-s||1))},[t,s,c]);let l=x("aui.price.seatsCount",{count:t});return(0,ce.jsxs)("div",{className:"ob-preco__pessoas",children:[(0,ce.jsxs)("div",{className:"ob-preco__linha",children:[(0,ce.jsx)("label",{htmlFor:r,children:u??x("aui.price.seats")}),(0,ce.jsx)("span",{"data-mais":t>s||void 0,"aria-hidden":"true",children:l})]}),(0,ce.jsxs)("span",{className:"ob-regua",children:[(0,ce.jsx)("span",{ref:o,className:"ob-regua__trilho","aria-hidden":"true"}),(0,ce.jsx)("input",{id:r,className:"ob-range",type:"range",min:s,max:c,value:t,"aria-valuetext":`${l}, ${i}`,onChange:d=>a(Number(d.target.value))})]})]})}function Xm({aberto:e}){let t=(0,Se.useRef)(null),a=(0,Se.useRef)(null);return(0,Se.useLayoutEffect)(()=>{let i=a.current=aa([t.current],()=>({raio:59,grosso:4,centro:64}));return i.desenha(),()=>i.fim()},[]),(0,Se.useEffect)(()=>{if(!e)return a.current.vai("nada");let i=setTimeout(()=>a.current?.vai("cheio"),fe()?0:240);return()=>clearTimeout(i)},[e]),(0,ce.jsxs)("span",{className:"ob-preco__feito","aria-hidden":"true",children:[(0,ce.jsx)("span",{ref:t,className:"ob-anel",style:{"--anel":"128px"}}),(0,ce.jsx)("span",{className:"ob-preco__botao",children:(0,ce.jsx)(Zn,{nome:"check",size:34})})]})}var _c={duration:230,easing:"cubic-bezier(0.5, 0, 0.9, 0.6)",fill:"forwards"},Zm={duration:460,easing:"cubic-bezier(0.22, 1, 0.36, 1)"},Do=e=>({transform:`perspective(1100px) rotateY(${e}deg)`});function Qm({plano:e,moeda:t,periodo:a,pessoas:i,mudaPessoas:o,escolhe:n,ocupado:r,verso:s,confirma:c,fundo:u}){let l=(0,Se.useRef)(null),d=(0,Se.useRef)(null),[p,m]=(0,Se.useState)(s),f=(0,Se.useRef)(!0),g=(0,Se.useRef)(!1),h=Um(e,a,i),b=x("aui.price.perMonth"),y=L=>ye(L,kc(t)),T=h?`${y(h.total)} ${x("aui.price.perMonthLong")}`:e.priceLabel;(0,Se.useLayoutEffect)(()=>{if(p===s)return;let L=l.current,_=()=>{g.current=L.contains(document.activeElement),m(s)};if(fe()||!L.animate)return _();let N=L.animate([Do(0),Do(90)],_c),M=setTimeout(_,_c.duration);return()=>{clearTimeout(M),N.cancel()}},[s,p]),(0,Se.useLayoutEffect)(()=>{if(f.current){f.current=!1;return}g.current&&(p?d.current:l.current.querySelector(".ob-preco__acao button"))?.focus({preventScroll:!0}),fe()||l.current.animate?.([Do(-90),Do(0)],Zm)},[p]),(0,Se.useLayoutEffect)(()=>{l.current.inert=u},[u]);let w=[h&&h.total>0&&x(h.anual?"aui.price.billedYear":"aui.price.billedMonth"),e.seats&&x("aui.price.seatsCount",{count:i}),h?y(h.total)+b:e.priceLabel].filter(Boolean).join(" \xB7 "),E={plan:e.id,period:h?.anual?"year":"month",seats:e.seats?i:void 0,total:h?.total};return(0,ce.jsxs)("div",{ref:l,className:"ob-preco","data-verso":p||void 0,"data-destaque":e.featured||void 0,children:[(0,ce.jsxs)("div",{className:"ob-preco__face",children:[(0,ce.jsxs)("div",{className:"ob-preco__topo",children:[e.icon!=null&&(0,ce.jsx)("span",{className:"ob-tile ob-preco__icone","aria-hidden":"true",children:typeof e.icon=="string"?(0,ce.jsx)(Zn,{nome:e.icon}):e.icon}),(0,ce.jsxs)("div",{className:"ob-preco__nome",children:[(0,ce.jsxs)("div",{className:"ob-preco__titulo",children:[(0,ce.jsx)("h3",{children:e.name}),e.badge!=null&&(0,ce.jsx)(Pa,{tone:"info",children:e.badge})]}),e.description!=null&&(0,ce.jsx)("p",{children:e.description})]})]}),(0,ce.jsxs)("div",{className:"ob-preco__quanto",children:[h?(0,ce.jsxs)("p",{className:"ob-preco__conta",children:[(0,ce.jsx)("span",{className:"ob-oculto",children:T}),(0,ce.jsxs)("span",{className:"ob-preco__numero","aria-hidden":"true",children:[(0,ce.jsx)(Gm,{valor:h.total,moeda:t}),(0,ce.jsx)("span",{className:"ob-preco__por",children:b})]}),h.desconto>0&&(0,ce.jsx)(Pa,{tone:"info",className:"ob-preco__desconto",children:x("aui.price.save",{percent:ye(h.desconto,{style:"percent",maximumFractionDigits:0})})})]}):(0,ce.jsx)("p",{className:"ob-preco__conta",children:(0,ce.jsx)("span",{className:"ob-preco__combinar",children:e.priceLabel})}),(0,ce.jsx)("p",{className:"ob-preco__nota",children:e.note??(h&&h.total>0?[x(h.anual?"aui.price.billedYear":"aui.price.billedMonth"),h.economia>0&&x("aui.price.saves",{amount:y(h.economia)})].filter(Boolean).join(" \xB7 "):null)})]}),(0,ce.jsxs)("div",{className:"ob-preco__meio",children:[e.seats&&(0,ce.jsx)(Ym,{plano:e,valor:i,muda:o,preco:T}),e.text!=null&&(0,ce.jsx)("p",{children:e.text})]}),(0,ce.jsx)("ul",{className:"ob-preco__tem",children:e.features?.map((L,_)=>(0,ce.jsxs)("li",{style:{"--i":_},children:[(0,ce.jsx)("span",{className:"ob-preco__marca",children:(0,ce.jsx)(Zn,{nome:"check",size:12,strokeWidth:"3"})}),(0,ce.jsx)("span",{children:L})]},_))}),(0,ce.jsx)("div",{className:"ob-preco__acao",children:e.action??(0,ce.jsx)(Ve,{variant:e.featured?"primary":"secondary",size:"lg",loading:r,onClick:()=>n(E),children:e.chooseLabel??x("aui.price.choose",{plan:e.name})})})]}),(0,ce.jsxs)("div",{className:"ob-preco__face ob-preco__face--verso",children:[(0,ce.jsxs)("div",{className:"ob-preco__fim",children:[(0,ce.jsx)(Xm,{aberto:p}),(0,ce.jsx)("h3",{ref:d,tabIndex:-1,children:c?.title??x("aui.price.welcome",{plan:e.name})}),(0,ce.jsx)("p",{children:c?.text??w})]}),(0,ce.jsx)("div",{className:"ob-preco__acao",children:(0,ce.jsx)(Ve,{variant:"secondary",size:"lg",onClick:()=>c.segue(E),children:c?.label??x("aui.price.back")})})]})]})}function wc(e,t,a){let[i,o]=(0,Se.useState)(t),n=e??i;return[n,r=>{r!==n&&(o(r),a?.(r))}]}function Nc({plans:e,currency:t,period:a,defaultPeriod:i="month",onPeriodChange:o,plan:n,defaultPlan:r,onPlanChange:s,onChoose:c,confirmation:u,layout:l="auto",className:d,style:p,"aria-label":m}){re();let[f,g]=wc(a,i,o),[h,b]=wc(n,r??(e.find(H=>H.featured)??e[0])?.id,s),[y,T]=(0,Se.useState)({}),[w,E]=(0,Se.useState)(null),[L,_]=(0,Se.useState)(null),[N,M]=(0,Se.useState)(null),A=(0,Se.useRef)(null),I=(0,Se.useRef)(null),k=(0,Se.useRef)(null),v=(0,Se.useRef)(!1),S=Math.max(0,e.findIndex(H=>H.id===h)),O=e.some(H=>H.price?.year!=null),C=H=>{let $=e[Math.max(0,Math.min(e.length-1,H))];$&&(b($.id),L!==null&&L!==$.id&&_(null))};(0,Se.useLayoutEffect)(()=>{let H=()=>M(getComputedStyle(I.current).getPropertyValue("--fila").trim()==="1"),$=new ResizeObserver(H);return H(),$.observe(A.current),()=>$.disconnect()},[l,e.length]);let P=async H=>{if(w===null){b(H.plan),E(H.plan);try{c&&await c(H)!==!1&&_(H.plan)}finally{E(null)}}},D=H=>{v.current=!1,!(N||!H.isPrimary||H.button!==0||H.target.closest(".ob-regua"))&&(k.current={id:H.pointerId,x:H.clientX,y:H.clientY,passo:I.current.firstElementChild.offsetWidth*.8*(Gt(Ke())?-1:1),anda:!1,quanto:0,v:0,ux:H.clientX,ut:H.timeStamp})},B=H=>{let $=k.current,Y=I.current;if(!$||$.id!==H.pointerId)return;let R=H.clientX-$.x;if(!$.anda){if(Math.abs(H.clientY-$.y)>10&&Math.abs(R)<10){k.current=null;return}if(Math.abs(R)<8)return;$.anda=v.current=!0,Y.dataset.arrasta="",H.currentTarget.setPointerCapture(H.pointerId)}H.timeStamp>$.ut&&($.v=(H.clientX-$.ux)/(H.timeStamp-$.ut),$.ux=H.clientX,$.ut=H.timeStamp);let W=R/$.passo,ee=W>0?S:e.length-1-S;Math.abs(W)>ee&&(W=Math.sign(W)*(ee+(Math.abs(W)-ee)*.22)),$.quanto=W,Y.style.setProperty("--arrasto",W.toFixed(4))},q=H=>{let $=k.current,Y=I.current;if(!$||$.id!==H.pointerId||(k.current=null,!$.anda))return;delete Y.dataset.arrasta,Y.style.setProperty("--arrasto","0");let R=H.timeStamp-$.ut<80?$.v*Math.sign($.passo):0,W=Math.round($.quanto)||(Math.abs($.quanto)>.25||Math.abs(R)>.35?Math.sign($.quanto):0);H.type==="pointerup"&&W&&C(S-W)},V=H=>{let $={ArrowRight:1,ArrowLeft:-1}[H.key]*(Gt(Ke())?-1:1),Y=H.key==="Home"?0:H.key==="End"?e.length-1:S+$;Number.isNaN(Y)||!e[Y]||(H.preventDefault(),C(Y),H.currentTarget.children[Y].focus())},j=H=>{u?.onContinue?u.onContinue(H):_(null)};return(0,ce.jsxs)("section",{ref:A,className:jm("ob-precos",d),style:p,"data-layout":l,"data-planos":e.length,"aria-label":m??x("aui.price.plans"),children:[O&&(0,ce.jsx)("div",{className:"ob-precos__periodo",children:(0,ce.jsx)(Ri,{"aria-label":x("aui.price.period"),variant:"tray",size:"md",value:f,onChange:g,options:[{value:"month",label:x("aui.price.month")},{value:"year",label:x("aui.price.year")}]})}),(0,ce.jsx)("div",{className:"ob-precos__palco",onPointerDown:D,onPointerMove:B,onPointerUp:q,onPointerCancel:q,onClickCapture:H=>{v.current&&(v.current=!1,H.preventDefault(),H.stopPropagation())},children:(0,ce.jsx)("ul",{ref:I,className:"ob-precos__trilho",children:e.map((H,$)=>(0,ce.jsx)("li",{className:"ob-precos__item","data-frente":$===S||void 0,style:{"--d":$-S,zIndex:e.length-Math.abs($-S)},onClick:N===!1&&$!==S?()=>C($):void 0,children:(0,ce.jsx)(Qm,{plano:H,moeda:t,periodo:f,pessoas:y[H.id]??H.seats?.defaultValue??H.seats?.min??1,mudaPessoas:Y=>T(R=>({...R,[H.id]:Y})),escolhe:P,ocupado:w===H.id,verso:L===H.id,confirma:{...u,segue:j},fundo:N===!1&&$!==S})},H.id))})}),e.length>1&&(0,ce.jsx)("div",{className:"ob-precos__pontos",role:"group","aria-label":x("aui.price.plans"),onKeyDown:V,children:e.map((H,$)=>(0,ce.jsx)("button",{type:"button","aria-label":x("aui.price.go",{plan:H.name}),"aria-current":$===S||void 0,onClick:()=>C($),children:(0,ce.jsx)("i",{})},H.id))})]})}var Mc=F(le(),1);var it=e=>typeof e=="number"&&Number.isFinite(e),ia=e=>ye(e,e!==0&&Math.abs(e)<.01?{maximumSignificantDigits:3}:void 0);function io(e,t){return t==="%"?ye(e/100,{style:"percent",maximumFractionDigits:2}):ia(e)+(t?" "+t:"")}var Ye=F(U(),1),Jm=({rumo:e})=>(0,Ye.jsx)("svg",{className:"ob-indicador__sinal",viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:ct[e==="same"?"minus":"arrow-right"]()}),Qn=({espera:e,largura:t,altura:a,children:i,...o})=>(0,Ye.jsxs)("div",{...o,"data-espera":e||void 0,children:[e?(0,Ye.jsx)("div",{className:"ob-indicador__guarda",children:i}):i,e&&(0,Ye.jsx)(Tn,{className:"ob-indicador__esqueleto",width:t,height:a,"aria-hidden":"true"})]});function Cc({label:e,value:t,change:a,changeUnit:i,period:o,betterWhen:n="higher",chart:r,footer:s,loading:c=!1,className:u,...l}){re();let d=(0,Mc.useId)(),p=t==null||t===""||Number.isNaN(t),m=p?"\u2013":typeof t=="number"?ia(t):String(t),f=m.length>15?"pequeno":m.length>9?"medio":void 0,g=it(a),h=!g||a===0?"same":a>0?"up":"down",b=h==="same"?"neutro":h==="up"==(n!=="lower")?"bom":"ruim",y=g||c&&(a!==void 0||o!=null),T=g||c?io(Math.abs(g?a:10),i):"",w=g&&a===0;return(0,Ye.jsxs)("div",{...l,className:["ob-indicador",u].filter(Boolean).join(" "),role:"group","aria-labelledby":d,children:[(0,Ye.jsx)("p",{id:d,className:"ob-indicador__rotulo",children:e}),c&&(0,Ye.jsx)("span",{className:"ob-sr",role:"status",children:x("aui.loading")}),(0,Ye.jsx)(Qn,{espera:c,largura:"min(96px, 60%)",altura:24,className:"ob-indicador__valor","data-tamanho":f,children:p?(0,Ye.jsxs)(Ye.Fragment,{children:[(0,Ye.jsx)("span",{"aria-hidden":"true",children:m}),(0,Ye.jsx)("span",{className:"ob-sr",children:x("aui.noValue")})]}):m}),y&&(0,Ye.jsxs)(Qn,{espera:c,largura:"min(150px, 80%)",altura:12,className:"ob-indicador__linha",children:[(0,Ye.jsxs)("span",{className:"ob-indicador__mudanca","data-tom":b,"data-rumo":h,children:[(0,Ye.jsx)(Jm,{rumo:h}),w?x("aui.change.same"):(0,Ye.jsxs)(Ye.Fragment,{children:[(0,Ye.jsx)("span",{"aria-hidden":"true",children:T}),(0,Ye.jsx)("span",{className:"ob-sr",children:x("aui.change."+h,{amount:T})})]})]}),o!=null&&(0,Ye.jsxs)(Ye.Fragment,{children:[" ",(0,Ye.jsx)("span",{children:o})]})]}),r!=null&&(0,Ye.jsx)(Qn,{espera:c,largura:"100%",altura:10,className:"ob-indicador__grafico",children:r}),s!=null&&(0,Ye.jsx)("div",{className:"ob-indicador__pe",children:s})]})}var Tc=F(le(),1);var Te=F(U(),1),ef=200,tf=48,af=5,of={p:200,m:380,g:620},nf=7,rf=140,sf=14;function cf(e){let t=Math.min(...e),a=Math.max(...e);if(t===a){let u=Math.abs(t)>=1?Math.max(1,Math.abs(t)*.1):Math.abs(t)||1;t=t>=0?Math.max(0,t-u):t-u,a+=u}let i=u=>Number(u.toPrecision(15)),o=i((a-t)/3),n=10**Math.floor(Math.log10(o)),r=[1,2,5,10].map(u=>i(u*n)).find(u=>u>=o)??10*n;e.every(Number.isInteger)&&(r=Math.max(1,r));let s=Math.floor(i(t/r)),c=Math.ceil(i(a/r));return Array.from({length:c-s+1},(u,l)=>i((s+l)*r))}function lf(e,t){if(t==="%")return e.map(a=>io(a,"%"));if(Math.max(...e.map(Math.abs))>=1e4){let a=e.map(i=>ye(i,{notation:"compact",maximumFractionDigits:2}));if(new Set(a).size===a.length)return a}return e.map(a=>ye(a,{maximumFractionDigits:20}))}function uf(e){let t=Math.max(...e.map(i=>String(i).length)),a=Math.min(rf,t*nf);return Object.entries(of).map(([i,o])=>[i,Math.max(1,Math.ceil((a+sf)*(e.length-1)/(o-a)))])}function Ec(e){let t=[];return e.forEach((a,i)=>{a!==null&&(i>0&&e[i-1]!==null?t.at(-1).push(i):t.push([i]))}),t}function Ac({label:e,labels:t,current:a,previous:i,currentLabel:o,previousLabel:n,unit:r,height:s,compact:c=!1,initialPoint:u,className:l,...d}){re();let[p,m]=(0,Tc.useState)(null),f=t.length,g=s??(c?tf:ef),h=R=>t.map((W,ee)=>it(R?.[ee])?R[ee]:null),b=[{nome:o??x("aui.trend.current"),tipo:"atual",valores:h(a)}];i&&b.push({nome:n??x("aui.trend.previous"),tipo:"anterior",valores:h(i)});let y=b.flatMap(R=>R.valores).filter(R=>R!==null),T=["ob-grafico",c&&"ob-grafico--mini",l].filter(Boolean).join(" ");if(!y.length)return(0,Te.jsx)("div",{...d,className:T,role:"group","aria-label":e,children:(0,Te.jsx)("p",{className:"ob-grafico__vazio",style:{height:g},children:x("aui.trend.empty")})});let w=c?[]:cf(y),E=c?[]:lf(w,r),L=c?Math.min(...y):w[0],_=c?Math.max(...y):w.at(-1),N=c?af:0,M=R=>f===1?50:Number((R/(f-1)*100).toFixed(3)),A=R=>Number((_===L?g/2:N+(_-R)/(_-L)*(g-N*2)).toFixed(2)),I=Number.isInteger(u)&&u>=0&&u<f?u:null,k=p!==null&&p<f,v=k?p:I,S=I??t.findLastIndex((R,W)=>b.some(ee=>ee.valores[W]!==null)),O=(R,W)=>R.valores[W]===null?x("aui.noValue"):io(R.valores[W],r),C=v??S,P=`${t[C]}: `+b.map(R=>(b.length>1?R.nome+" ":"")+O(R,C)).join(", "),D=R=>{let W=R.currentTarget.getBoundingClientRect();W.width&&m(Math.max(0,Math.min(f-1,Math.round((R.clientX-W.left)/W.width*(f-1)))))},B=R=>{if(!(R.altKey||R.ctrlKey||R.metaKey)){if(R.key==="Escape"){if(!k)return;m(null),R.stopPropagation()}else{let W={ArrowRight:C+1,ArrowUp:C+1,ArrowLeft:C-1,ArrowDown:C-1,Home:0,End:f-1}[R.key];if(W===void 0)return;m(Math.max(0,Math.min(f-1,W)))}R.preventDefault()}},q=v===null?[]:b.map(R=>R.valores[v]).filter(R=>R!==null).map(A),V=q.length?Math.min(...q):g/2,j=q.length?Math.max(...q):g/2,H=R=>({left:M(R)+"%","--desliza":-M(R)+"%"}),$=V>=g-j?{bottom:g-V+14}:{top:j+14},Y=c?[]:uf(t);return(0,Te.jsxs)("div",{...d,className:T,children:[!c&&b.length>1&&(0,Te.jsx)("div",{className:"ob-grafico__legenda","aria-hidden":"true",children:b.map(R=>(0,Te.jsxs)("span",{children:[(0,Te.jsx)("i",{className:"ob-grafico__amostra","data-serie":R.tipo}),R.nome]},R.tipo))}),(0,Te.jsxs)("div",{className:"ob-grafico__corpo",children:[!c&&(0,Te.jsx)("div",{className:"ob-grafico__valores","aria-hidden":"true",style:{height:g},children:w.map((R,W)=>(0,Te.jsx)("span",{style:{top:A(R)},suppressHydrationWarning:!0,children:E[W]},R))}),(0,Te.jsxs)("div",{className:"ob-grafico__area","data-mexendo":k||void 0,style:{height:g},tabIndex:0,role:"slider","aria-label":e,"aria-orientation":"horizontal","aria-valuemin":1,"aria-valuemax":f,"aria-valuenow":C+1,"aria-valuetext":P,onPointerMove:D,onPointerDown:D,onPointerLeave:R=>{R.pointerType!=="touch"&&m(null)},onFocus:()=>m(R=>R??S),onBlur:()=>m(null),onKeyDown:B,children:[w.map(R=>(0,Te.jsx)("span",{className:"ob-grafico__apoio","data-zero":R===0&&L<0||void 0,style:{top:A(R)}},R)),v!==null&&(k||!c)&&(0,Te.jsx)("span",{className:"ob-grafico__guia",style:{left:M(v)+"%"}}),(0,Te.jsx)("svg",{className:"ob-grafico__linhas",viewBox:`0 0 100 ${g}`,preserveAspectRatio:"none","aria-hidden":"true",focusable:"false",children:[...b].reverse().map(R=>(0,Te.jsx)("path",{"data-serie":R.tipo,vectorEffect:"non-scaling-stroke",d:Ec(R.valores).filter(W=>W.length>1).map(W=>"M"+W.map(ee=>`${M(ee)} ${A(R.valores[ee])}`).join("L")).join("")},R.tipo))}),[...b].reverse().flatMap(R=>Ec(R.valores).filter(W=>W.length===1).map(([W])=>(0,Te.jsx)("span",{className:"ob-grafico__ponto","data-serie":R.tipo,style:{left:M(W)+"%",top:A(R.valores[W])}},R.tipo+W))),v!==null&&[...b].reverse().map(R=>R.valores[v]!==null&&(0,Te.jsx)("span",{className:"ob-grafico__ponto","data-marcado":"","data-serie":R.tipo,style:{left:M(v)+"%",top:A(R.valores[v])}},R.tipo)),v!==null&&(k||!c)&&(0,Te.jsxs)("div",{className:"ob-grafico__etiqueta","aria-hidden":"true",style:{...H(v),...$},children:[(0,Te.jsx)("span",{className:"ob-grafico__quando",children:t[v]}),b.map(R=>(0,Te.jsxs)("span",{className:"ob-grafico__par",children:[b.length>1&&(0,Te.jsxs)("span",{className:"ob-grafico__nome",children:[(0,Te.jsx)("i",{className:"ob-grafico__amostra","data-serie":R.tipo}),R.nome]}),(0,Te.jsx)("strong",{children:O(R,v)})]},R.tipo))]})]}),!c&&(0,Te.jsx)("div",{className:"ob-grafico__datas","aria-hidden":"true",children:t.map((R,W)=>{let ee=Y.filter(([,Q])=>(f-1-W)%Q===0).map(([Q])=>Q).join(" ");return ee&&(0,Te.jsx)("span",{"data-cabe":ee,style:H(W),children:R},W)})})]}),(0,Te.jsx)("div",{className:"ob-sr",children:(0,Te.jsxs)("table",{children:[(0,Te.jsx)("caption",{children:e}),(0,Te.jsx)("thead",{children:(0,Te.jsxs)("tr",{children:[(0,Te.jsx)("td",{}),b.map(R=>(0,Te.jsx)("th",{scope:"col",children:R.nome},R.tipo))]})}),(0,Te.jsx)("tbody",{children:t.map((R,W)=>(0,Te.jsxs)("tr",{children:[(0,Te.jsx)("th",{scope:"row",children:R}),b.map(ee=>(0,Te.jsx)("td",{children:O(ee,W)},ee.tipo))]},W))})]})})]})}var Fo=F(le(),1);var et=F(U(),1),Ii=240,Bo=96,df=1.25,oo=(e,t)=>{let a=e*Math.PI/180;return[120+t*Math.sin(a),120-t*Math.cos(a)].map(i=>i.toFixed(2))},pf=`M${oo(-Ii/2,Bo).join(" ")}A${Bo} ${Bo} 0 1 1 ${oo(Ii/2,Bo).join(" ")}`,mf=[["s",3,"shade"],["l",-3,"light"]],ff=({id:e})=>(0,et.jsxs)("filter",{id:e,x:"-10%",y:"-10%",width:"120%",height:"120%",colorInterpolationFilters:"sRGB",children:[mf.map(([t,a,i])=>[(0,et.jsx)("feFlood",{style:{floodColor:`var(--color-relief-${i})`},result:t},t),(0,et.jsx)("feComposite",{in:t,in2:"SourceAlpha",operator:"out",result:t+1},t+1),(0,et.jsx)("feGaussianBlur",{in:t+1,stdDeviation:"3",result:t+2},t+2),(0,et.jsx)("feOffset",{in:t+2,dx:a,dy:a,result:t+3},t+3),(0,et.jsx)("feComposite",{in:t+3,in2:"SourceAlpha",operator:"in",result:t+4},t+4)]),(0,et.jsxs)("feMerge",{children:[(0,et.jsx)("feMergeNode",{in:"SourceGraphic"}),(0,et.jsx)("feMergeNode",{in:"s4"}),(0,et.jsx)("feMergeNode",{in:"l4"})]})]}),hf=(e,t)=>{let a=Number((e/t*100).toPrecision(12));return e<t?Math.min(99,Math.round(a)):Math.floor(a)};function Sc({value:e,goal:t,max:a,label:i,goalLabel:o,format:n=ia,className:r,...s}){re();let c=(0,Fo.useRef)(null),u="ob-meta"+(0,Fo.useId)().replace(/\W/g,""),l=it(e),d=it(t)&&t>0?t:null,p=Math.max(d??0,it(a)?a:(d??(l?Math.abs(e):0))*df)||1,m=l?Math.max(0,Math.min(1,e/p)):0,f=zi(l?e:null);Za(c,m*Ii/360,A=>({raio:A.clientWidth*.4,grosso:A.clientWidth*.021,centro:A.clientWidth/2}),{comeco:-Ii/2});let g=A=>x("aui.goal.of",{percent:ye(hf(A,d)/100,{style:"percent",maximumFractionDigits:0})}),h=!l||!d?null:e===d?x("aui.goal.met"):e<d?x("aui.goal.left",{count:d-e,amount:n(d-e)}):x("aui.goal.over",{amount:n(e-d)}),b=l?String(n(e)):"\u2014",y=-Ii/2+Ii*(d??0)/p,[T,w]=oo(y,115),E=Math.sin(y*Math.PI/180),[L,_]=oo(y,85),[N,M]=oo(y,107);return(0,et.jsxs)("div",{...s,className:["ob-meta",r].filter(Boolean).join(" "),role:"meter","aria-label":i,"aria-valuemin":0,"aria-valuemax":p,"aria-valuenow":l?Math.max(0,Math.min(p,e)):0,"aria-valuetext":l?[b,d&&g(e),h].filter(Boolean).join(", "):x("aui.noValue"),children:[(0,et.jsxs)("div",{className:"ob-meta__arco",style:{"--letras":b.length},children:[(0,et.jsxs)("svg",{viewBox:"0 0 240 196","aria-hidden":"true",focusable:"false",children:[(0,et.jsx)(ff,{id:u}),(0,et.jsx)("path",{d:pf,filter:`url(#${u})`})]}),(0,et.jsx)("span",{ref:c,className:"ob-meta__traco"}),d&&(0,et.jsx)("svg",{viewBox:"0 0 240 196","aria-hidden":"true",focusable:"false",children:(0,et.jsx)("line",{x1:L,y1:_,x2:N,y2:M})}),d&&(0,et.jsx)("small",{className:"ob-meta__nome","data-lado":E>.35?"fim":E<-.35?"comeco":void 0,style:{left:T/240*100+"%",top:w/196*100+"%"},children:o??x("aui.goal.name")}),(0,et.jsxs)("span",{className:"ob-meta__meio",children:[(0,et.jsx)("strong",{children:f===null||!l?b:n(f)}),l&&d&&(0,et.jsx)("span",{children:g(f??e)})]})]}),h&&(0,et.jsx)("p",{className:"ob-meta__falta",children:h})]})}var ti=F(le(),1);var oa=F(U(),1),gf=e=>[...e].sort((t,a)=>(it(a.value)?a.value:-1/0)-(it(t.value)?t.value:-1/0)||0);function bf({item:e,topo:t,primeiro:a,format:i}){let o=(0,ti.useRef)(null),n=it(e.value),r=zi(n?e.value:null);return Za(o,n&&t>0?Math.max(0,e.value/t):0,s=>({comprimento:s.clientWidth,alto:s.clientHeight,grosso:4,borda:s.clientHeight/2})),(0,oa.jsxs)("li",{"data-id":e.id,"data-primeiro":a||void 0,children:[(0,oa.jsx)("span",{className:"ob-ranking__nome",children:e.label}),(0,oa.jsx)("span",{ref:o,className:"ob-ranking__sulco","aria-hidden":"true"}),(0,oa.jsx)("b",{className:"ob-ranking__valor",children:n?i(r??e.value):(0,oa.jsxs)(oa.Fragment,{children:[(0,oa.jsx)("span",{"aria-hidden":"true",children:"\u2014"}),(0,oa.jsx)("span",{className:"ob-sr",children:x("aui.noValue")})]})})]})}function Lc({items:e,label:t,format:a=ia,className:i,...o}){re();let n=(0,ti.useRef)(null),r=(0,ti.useRef)(new Map),s=(0,ti.useRef)(new Map),c=gf(e),u=it(c[0]?.value)?c[0].value:0,l=JSON.stringify(c.map(d=>d.id));return(0,ti.useLayoutEffect)(()=>{let d=r.current,p=new Map;for(let m of n.current.children){let f=m.dataset.id,g=m.offsetTop;if(p.set(f,g),!d.has(f)||fe()||typeof m.animate!="function")continue;let h=parseFloat(getComputedStyle(m).translate.split(" ")[1])||0,b=d.get(f)+h-g;s.current.get(f)?.cancel(),Math.abs(b)>.5&&s.current.set(f,m.animate([{translate:`0 ${b}px`},{translate:"0 0"}],{duration:Bn,easing:"cubic-bezier(0.5, 0, 0.2, 1)"}))}r.current=p},[l]),(0,ti.useLayoutEffect)(()=>{let d=new ResizeObserver(()=>{r.current=new Map([...n.current.children].map(p=>[p.dataset.id,p.offsetTop]))});return d.observe(n.current),()=>d.disconnect()},[]),(0,oa.jsx)("ol",{...o,ref:n,role:"list","aria-label":t,className:["ob-ranking",i].filter(Boolean).join(" "),children:c.map((d,p)=>(0,oa.jsx)(bf,{item:d,topo:u,primeiro:p===0&&u>0,format:a},d.id))})}var xt=F(U(),1);function vf(e){let t=e.slice(1).map((i,o)=>it(i)&&it(e[o])&&e[o]>0?i/e[o]:null),a=Math.min(...t.filter(i=>i!==null));return{taxas:t,pior:a<1?t.indexOf(a):-1}}function xf({etapa:e,topo:t,taxa:a,pior:i,format:o}){let n=it(e.value),r=zi(n?e.value:null),s=a==null?null:ye(a,{style:"percent",maximumFractionDigits:0});return(0,xt.jsxs)("li",{children:[(0,xt.jsx)("strong",{children:n?o(r??e.value):(0,xt.jsxs)(xt.Fragment,{children:[(0,xt.jsx)("span",{"aria-hidden":"true",children:"\u2014"}),(0,xt.jsx)("span",{className:"ob-sr",children:x("aui.noValue")})]})}),(0,xt.jsx)("span",{className:"ob-funil__tubo","data-vazio":!(n&&e.value>0)||void 0,style:{"--parte":n&&t>0?Math.max(0,e.value/t):0},"aria-hidden":"true",children:(0,xt.jsx)("i",{})}),(0,xt.jsx)("span",{className:"ob-funil__nome",children:e.label}),s&&(0,xt.jsxs)("span",{className:"ob-funil__passa","data-pior":i||void 0,children:[(0,xt.jsx)("span",{"aria-hidden":"true",children:s}),(0,xt.jsx)("span",{className:"ob-sr",children:x("aui.funnel.pass",{percent:s})})]})]})}function Rc({stages:e,label:t,format:a=ia,unit:i,className:o,...n}){re();let r=e.map(p=>p.value),{taxas:s,pior:c}=vf(r),u=Math.max(0,...r.filter(it)),l=c<0?0:r[c]-r[c+1],d=typeof i=="function"?i(l):i;return(0,xt.jsxs)("div",{...n,className:["ob-funil",o].filter(Boolean).join(" "),role:"group","aria-label":t,children:[(0,xt.jsx)("ol",{role:"list",style:{"--etapas":e.length},children:e.map((p,m)=>(0,xt.jsx)(xf,{etapa:p,topo:u,taxa:s[m],pior:m===c,format:a},p.id??m))}),c>=0&&(0,xt.jsxs)("p",{children:[x("aui.funnel.loss")," ",(0,xt.jsx)("b",{children:x("aui.funnel.step",{from:e[c].label,to:e[c+1].label})}),", ",a(l),d?" "+d:""]})]})}var Pt=F(le(),1);var Ue=F(U(),1);function zc({onAsk:e,onApply:t,onUndo:a,onDiscard:i,suggestions:o=[],onDictate:n,dictating:r=!1,value:s,defaultValue:c="",onChange:u,label:l,placeholder:d,disabled:p=!1,className:m,style:f,ref:g,...h}){re();let[b,y]=(0,Pt.useState)(c),T=s??b,[w,E]=(0,Pt.useState)("livre"),[L,_]=(0,Pt.useState)(null),[N,M]=(0,Pt.useState)(!1),[A,I]=(0,Pt.useState)(!1),k=(0,Pt.useRef)(null),v=(0,Pt.useRef)(null),S=(0,Pt.useRef)(null),O=(0,Pt.useRef)(null),C=(0,Pt.useRef)(null),P=(0,Pt.useId)(),D=G=>{s===void 0&&y(G),u?.(G)},B=()=>{O.current?.abort(),O.current=null},q=(G,he=null)=>{E(G),_(he),I(!1)};(0,Pt.useEffect)(()=>B,[]),(0,Pt.useEffect)(()=>{C.current?.current?.focus({preventScroll:!0}),C.current=null},[w]);let V=async G=>{if(!G.trim()||N)return;B();let he=O.current=new AbortController;q("pensa");try{let Xe=await e(G.trim(),{signal:he.signal});if(he.signal.aborted)return;typeof Xe=="string"?q("texto",{answer:Xe}):Xe?.changes?.length?q("confere",Xe):q("texto",{answer:Xe?.answer??x("aui.ask.nothing")})}catch{he.signal.aborted||q("texto",{answer:x("aui.ask.failed")})}},j=async(G,he)=>{if(!N){M(!0),I(!1);try{await G?.(L),he()}catch{I(!0)}finally{M(!1)}}},H=()=>j(t,()=>{C.current=a?S:k,D(""),q("feito",L)}),$=()=>j(a,()=>{C.current=k,q("livre")}),Y=()=>{N||(C.current=k,i?.(L),q("livre"))},R=G=>{G.key!=="Escape"||w!=="pensa"&&w!=="confere"||N||(G.preventDefault(),G.stopPropagation(),w==="confere"?Y():(B(),q("livre")))},W=L?.changes??[],ee=L?.done??x("aui.ask.done"),Q=p||!T.trim()||w==="pensa",te=A?x("aui.ask.failed"):w==="pensa"?x("aui.ask.thinking"):w==="texto"?L.answer:w==="feito"?ee:w==="confere"?[x("aui.ask.review"),...W.map(G=>`${G.label}: ${G.from!=null?G.from+" "+x("aui.ask.becomes")+" ":""}${G.to}`)].join(". "):"";return(0,Ue.jsxs)("div",{className:["ob-pede",m].filter(Boolean).join(" "),style:f,onKeyDown:R,children:[(0,Ue.jsx)("span",{className:"ob-sr",role:"status",children:te}),w==="confere"&&(0,Ue.jsxs)("div",{className:"ob-pede__muda",role:"group","aria-labelledby":P,children:[(0,Ue.jsx)("h3",{id:P,children:x("aui.ask.review")}),(0,Ue.jsx)("dl",{children:W.map((G,he)=>(0,Ue.jsxs)("div",{children:[(0,Ue.jsx)("dt",{children:G.label}),(0,Ue.jsxs)("dd",{children:[G.from!=null&&(0,Ue.jsxs)(Ue.Fragment,{children:[(0,Ue.jsx)("s",{children:G.from}),(0,Ue.jsxs)("span",{className:"ob-sr",children:[" ",x("aui.ask.becomes")," "]})]}),G.to]})]},G.id??he))}),A&&(0,Ue.jsx)("p",{children:x("aui.ask.failed")}),(0,Ue.jsxs)("div",{className:"ob-pede__botoes",children:[(0,Ue.jsx)(Ve,{size:"md",loading:N,onClick:H,children:x("aui.ask.apply")}),(0,Ue.jsx)(Ve,{size:"md",variant:"ghost",onClick:Y,children:x("aui.ask.discard")})]})]}),(w==="texto"||w==="feito")&&(0,Ue.jsxs)("div",{className:"ob-pede__resposta",children:[(0,Ue.jsx)("p",{children:A?x("aui.ask.failed"):w==="feito"?ee:L.answer}),w==="feito"&&a&&(0,Ue.jsx)(Ve,{ref:S,size:"sm",variant:"secondary",loading:N,onClick:$,children:x("aui.ask.undo")})]}),(0,Ue.jsxs)("form",{className:"ob-pede__campo",onSubmit:G=>{G.preventDefault(),Q||V(T)},children:[(0,Ue.jsx)(ue,{nome:"wand"}),(0,Ue.jsx)("input",{...h,disabled:p,ref:Pi(k,g),type:"text",autoComplete:"off",enterKeyHint:"send","aria-label":l??x("aui.ask.label"),placeholder:d??x("aui.ask.placeholder"),value:T,onChange:G=>D(G.target.value)}),(0,Ue.jsx)(Lo,{botao:v,rotulo:x("aui.ask.send"),vazio:!T.trim(),parado:Q,espera:w==="pensa",onDictate:n,dictating:r,disabled:p})]}),o.length>0&&w!=="confere"&&(0,Ue.jsx)("div",{className:"ob-pede__ideias",children:o.map(G=>(0,Ue.jsx)(Ve,{size:"sm",variant:"secondary",disabled:p,onClick:()=>{v.current.focus({preventScroll:!0}),D(G),V(G)},children:G},G))})]})}var na=F(le(),1);var tt=F(U(),1),no=64,Oo=104,yf=82,Jn=90,_f=13,wf=60,Ho=30,er=60,kf=1.8,ar={idle:"aui.voice.start",listening:"aui.voice.stop",thinking:"aui.cancel",speaking:"aui.voice.hush"},Pc=["listening","thinking","speaking"],Dc=e=>[Math.sin(e*2*Math.PI),-Math.cos(e*2*Math.PI)],Di=e=>e.toFixed(2),tr=(e,t)=>{let[a,i]=Dc(e/no);return[Di(Oo+a*t),Di(Oo+i*t)]},Ic=(e,t)=>{let[a,i]=tr(e,yf),[o,n]=tr(e,t);return{x1:a,y1:i,x2:o,y2:n}};function Bc(e,t,a,i=0){let o=.05+.15*e+.05*a,n=28,r=Array.from({length:n},(c,u)=>{let l=u/n,[d,p]=Dc(l),m=(27+5*e)*(1-i)*(1+o*Math.sin(6*Math.PI*l+t*1.7)+o*.8*Math.sin(4*Math.PI*l-t*1.2));return[Oo+d*m,Oo+p*m]}),s=(c,u)=>Di((c[0]+u[0])/2)+" "+Di((c[1]+u[1])/2);return"M"+s(r[n-1],r[0])+r.map((c,u)=>"Q"+Di(c[0])+" "+Di(c[1])+" "+s(c,r[(u+1)%n])).join("")+"Z"}function Nf(e,t){let a=typeof e=="function"?e():e;return it(a)?Math.min(1,Math.max(0,a)):.28+.14*Math.sin(t*2.6)}var Mf=e=>e.toque?.34*Math.sin(2*Math.PI*(1-e.toque))*e.toque:0;function Cf(e,t){let a=(t.listening+t.speaking)*t.voz,i=e.querySelectorAll(".ob-voz__viva");for(let o=0;o<no;o++){let n=.5+.5*Math.sin(o*.9+t.t*7)*Math.sin(o*.37-t.t*4),r=((t.t*.8-o/no)%1+1)%1,[s,c]=tr(o,Jn+_f*a*n);i[o].setAttribute("x2",s),i[o].setAttribute("y2",c),i[o].style.opacity=Math.min(1,(t.listening+t.speaking)*(.35+.65*n)+t.thinking*Math.max(0,1-r/.32)).toFixed(3)}e.lastElementChild.setAttribute("d",Bc(a,t.t,t.thinking,Mf(t)))}function Ef(e,t){let a=n=>{let r=Math.min(n*er,t.som.length-1.001),s=Math.floor(r);return t.som[s]+(t.som[s+1]-t.som[s])*(r-s)},i=.5+.5*Math.sin(t.t*2.6),o=e.children;for(let n=0;n<Ho;n++){let r=n/(Ho-1),s=Math.abs(r-.5),c=t.listening*a((Ho-1-n)*.055)+t.speaking*a(s*1.6)*(1-.6*s)+t.thinking*.42*Math.exp(-(((r-i)/.12)**2));o[n].style.transform=`scaleY(${(.1+.9*Math.min(1,c)).toFixed(3)})`}}function Fc(e,t,a){let i=(0,na.useRef)(null),o=(0,na.useRef)(t),n=(0,na.useRef)(null);return(0,na.useEffect)(()=>{o.current=t}),(0,na.useEffect)(()=>{let r={t:1.2,voz:0,toque:0,listening:0,thinking:0,speaking:0,state:"idle",som:new Array(Math.ceil(kf*er)).fill(0)},s=0,c=0,u=0,l=d=>{let p=c?Math.min(.05,(d-c)/1e3):0,m=Nf(o.current,r.t);for(c=d,r.t+=p,r.voz+=(m-r.voz)*Math.min(1,p*(m>r.voz?20:9)),u+=p*er;u>=1;u--)r.som.pop(),r.som.unshift(r.voz);r.toque=Math.max(0,r.toque-p/.5);let f=r.toque>0;for(let g of Pc){let h=r.state===g?1:0;r[g]+=(h-r[g])*Math.min(1,p*7),Math.abs(h-r[g])<.004&&(r[g]=h),(h||r[g])&&(f=!0)}a(i.current,r),s=f?requestAnimationFrame(l):0,f||(r.voz=0,r.som.fill(0))};return n.current={vai(d){if(r.state=d,!fe())return this.liga();for(let p of Pc)r[p]=d===p?1:0;r.voz=.5,r.som.forEach((p,m)=>{r.som[m]=.25+.35*Math.abs(Math.sin(m*.21))}),a(i.current,r)},toca(){fe()||(r.toque=1,this.liga())},liga(){s||(c=0,s=requestAnimationFrame(l))}},()=>{cancelAnimationFrame(s),n.current=null}},[]),(0,na.useEffect)(()=>{n.current?.vai(e)},[e]),{alvo:i,toca:()=>n.current?.toca()}}function Hc(e,t,a){!fe()&&typeof e.animate=="function"&&e.animate([{offset:.3,transform:`scale(${t})`,boxShadow:`var(${a})`}],{duration:420,easing:"cubic-bezier(0.3, 0, 0.3, 1)"})}function Tf({espera:e,children:t}){let[a]=(0,na.useState)(e);return(0,tt.jsx)("span",{className:"ob-voz__palavra",style:{animationDelay:a+"ms"},children:t})}function Af({texto:e}){let t=(0,na.useRef)(0),a=e.trim().split(/\s+/);return(0,na.useEffect)(()=>{t.current=a.length}),a.map((i,o)=>(0,tt.jsxs)("span",{children:[o?" ":"",(0,tt.jsx)(Tf,{espera:Math.max(0,o-t.current)*wf,children:i})]},o))}function Oc(e){let t=ar[e]?e:"idle",[a,i]=(0,na.useState)({agora:t,n:0,mudou:!1});return a.agora!==t&&i({agora:t,n:a.n+(t==="listening"||t==="speaking"?1:0),mudou:!0}),{agora:t,vez:a.n,mudou:a.mudou}}function qc({agora:e,vez:t,text:a,hint:i}){let o=typeof a=="string"?a.trim():"";return(0,tt.jsxs)("div",{className:"ob-voz__fala",children:[(0,tt.jsx)("span",{role:"status",children:(0,tt.jsx)(Pa,{tone:e==="idle"?"neutral":"info",dot:!0,children:x("aui.voice."+e)})}),(0,tt.jsx)("p",{"data-quieta":e==="idle"||e==="thinking"||void 0,children:o?(0,tt.jsx)(Af,{texto:o},t):e==="idle"?i??x("aui.voice.hint"):null})]})}var $c=(...e)=>e.filter(Boolean).join(" ");function Wc({state:e="idle",level:t,text:a,hint:i,disabled:o=!1,onClick:n,className:r,style:s,...c}){re();let{agora:u,vez:l}=Oc(e),{alvo:d,toca:p}=Fc(u,t,Cf);return(0,tt.jsxs)("div",{className:$c("ob-voz",r),style:s,children:[(0,tt.jsx)("button",{type:"button","aria-label":x(ar[u]),...c,disabled:o,className:"ob-voz__botao","data-estado":u,onClick:m=>{Hc(m.currentTarget,.94,"--shadow-raised-sm"),p(),n?.(m)},children:(0,tt.jsxs)("svg",{ref:d,viewBox:"0 0 208 208","aria-hidden":"true",focusable:"false",children:[Array.from({length:no},(m,f)=>(0,tt.jsx)("line",{...Ic(f,Jn)},f)),Array.from({length:no},(m,f)=>(0,tt.jsx)("line",{className:"ob-voz__viva",...Ic(f,Jn),style:{opacity:0}},"v"+f)),(0,tt.jsx)("path",{d:Bc(0,1.2,0)})]})}),(0,tt.jsx)(qc,{agora:u,vez:l,text:a,hint:i})]})}function Vc({state:e="idle",level:t,text:a,hint:i,disabled:o=!1,onClick:n,className:r,style:s,...c}){re();let{agora:u,vez:l,mudou:d}=Oc(e),{alvo:p}=Fc(u,t,Ef),m=u==="idle";return(0,tt.jsxs)("div",{className:$c("ob-voz ob-voz--fita",r),style:s,children:[(0,tt.jsxs)("div",{className:"ob-voz__fita","data-estado":u,"data-parada":o||void 0,children:[(0,tt.jsx)("button",{type:"button","aria-label":x(ar[u]),...c,disabled:o,onClick:f=>{Hc(f.currentTarget,.88,"--shadow-inset-sm"),n?.(f)},children:(0,tt.jsx)("span",{"data-entra":d||void 0,children:(0,tt.jsx)(ue,{nome:m?"mic":"square",size:20})},String(m))}),(0,tt.jsx)("div",{ref:p,className:"ob-voz__barras","aria-hidden":"true",children:Array.from({length:Ho},(f,g)=>(0,tt.jsx)("i",{},g))})]}),(0,tt.jsx)(qc,{agora:u,vez:l,text:a,hint:i})]})}var _t=F(le(),1);var yt=F(U(),1);function Sf({de:e,quem:t,nova:a,children:i}){let[o]=(0,_t.useState)(a);return(0,yt.jsxs)("div",{className:"ob-conversa__balao","data-de":e,"data-entra":o||void 0,children:[(0,yt.jsxs)("span",{className:"ob-sr",children:[t," "]}),i]})}function jc({messages:e,onSend:t,waiting:a=!1,theirName:i,label:o,suggestions:n=[],onDictate:r,dictating:s=!1,value:c,defaultValue:u="",onChange:l,placeholder:d,disabled:p=!1,className:m,style:f,ref:g,...h}){re();let[b,y]=(0,_t.useState)(u),T=c??b,w=(0,_t.useRef)(T),[E,L]=(0,_t.useState)(!1),[_,N]=(0,_t.useState)(!1),[M,A]=(0,_t.useState)(!1),I=(0,_t.useRef)(null),k=(0,_t.useRef)(null),v=(0,_t.useRef)(null),S=(0,_t.useRef)(!1),O=(0,_t.useRef)(!0),C=(0,_t.useRef)(0),P=(0,_t.useRef)(null);(0,_t.useEffect)(()=>{w.current=T}),(0,_t.useEffect)(()=>A(!0),[]);let D=$=>{w.current=$,c===void 0&&y($),l?.($)},B=e.at(-1),q=e.length+"|"+(B?.id??"")+"|"+a;(0,_t.useLayoutEffect)(()=>{let $=I.current,Y=P.current!==null&&P.current!==q,R=Y&&B?.from==="me"&&P.current.split("|")[1]!==String(B.id);(O.current||R)&&(O.current=!0,$.scrollTo({top:$.scrollHeight,behavior:Y&&!fe()?"smooth":"auto"})),P.current=q});let V=$=>{let Y=$.currentTarget;Y.scrollHeight-Y.clientHeight-Y.scrollTop<24?O.current=!0:Y.scrollTop<C.current&&(O.current=!1),C.current=Y.scrollTop},j=async $=>{let Y=$.trim();if(!(!Y||S.current||p)){S.current=!0,N(!1),D("");try{let R=t(Y);typeof R?.then=="function"&&(L(!0),await R)}catch{D([Y,w.current].filter(Boolean).join(" ")),N(!0)}finally{S.current=!1,L(!1)}}},H=!T.trim();return(0,yt.jsxs)("div",{className:["ob-conversa",m].filter(Boolean).join(" "),style:f,children:[(0,yt.jsxs)("div",{ref:I,className:"ob-conversa__rola",role:"log","aria-label":o??x("aui.chat.label"),tabIndex:0,onScroll:V,children:[e.map($=>(0,yt.jsx)(Sf,{de:$.from,nova:M,quem:$.from==="me"?x("aui.chat.mine"):i?i+":":x("aui.chat.theirs"),children:$.text},$.id)),a&&(0,yt.jsxs)("div",{className:"ob-conversa__balao","data-de":"them","data-entra":M||void 0,children:[(0,yt.jsx)("span",{className:"ob-sr",children:x("aui.chat.waiting")}),(0,yt.jsxs)("span",{className:"ob-conversa__espera","aria-hidden":"true",children:[(0,yt.jsx)("i",{}),(0,yt.jsx)("i",{}),(0,yt.jsx)("i",{})]})]})]}),(0,yt.jsx)("span",{className:"ob-sr",role:"status",children:_?x("aui.chat.failed"):""}),(0,yt.jsx)(Ja,{erro:_?x("aui.chat.failed"):null,children:(0,yt.jsxs)("form",{className:"ob-pede__campo ob-conversa__campo",onSubmit:$=>{$.preventDefault(),!H&&(j(T),k.current.focus({preventScroll:!0}))},children:[(0,yt.jsx)("input",{...h,disabled:p,ref:Pi(k,g),type:"text",autoComplete:"off",enterKeyHint:"send","aria-invalid":_||void 0,"aria-label":x("aui.chat.message"),placeholder:d??x("aui.chat.placeholder"),value:T,onChange:$=>{N(!1),D($.target.value)}}),(0,yt.jsx)(Lo,{botao:v,rotulo:x("aui.chat.send"),vazio:H,parado:p||H||E,espera:E,onDictate:r,dictating:s,disabled:p})]})}),n.length>0&&(0,yt.jsx)("div",{className:"ob-pede__ideias",children:n.map($=>(0,yt.jsx)(Ve,{size:"sm",variant:"secondary",disabled:p,onClick:()=>{v.current.focus({preventScroll:!0}),j($)},children:$},$))})]})}var ro=F(le(),1);var De=F(U(),1),ir=4;function Ha(e){if(e instanceof Date)return Number.isNaN(e.getTime())?null:e.getHours()*60+e.getMinutes();let t=/^(\d{1,2}):(\d{2})$/.exec(e??"");return t&&t[1]<24&&t[2]<60?t[1]*60+ +t[2]:null}var Uc=(e,t)=>ye(e,{style:"unit",unit:t,unitDisplay:"short"}),qo=e=>[e>=60&&Uc(Math.floor(e/60),"hour"),(e%60>0||e<60)&&Uc(e%60,"minute")].filter(Boolean).join(" ");function Lf(e,t){let a=e.map(r=>({...r,min:Ha(r.time)})).sort((r,s)=>(r.min??1/0)-(s.min??1/0)||0),i=r=>t!==null&&r.min!==null&&r.min<=t,o=t===null?-1:a.findIndex(r=>r.min!==null&&r.min>t),n=Math.max(0,Math.min((o<0?t===null?0:a.length:o)-1,a.length-ir));return a.map((r,s)=>({...r,passou:i(r),proximo:s===o})).slice(n,n+ir)}var Rf=e=>new Intl.DateTimeFormat(Ke(),{hour:"numeric",minute:"2-digit",timeZone:"UTC"}).formatToParts(new Date(Date.UTC(2e3,0,1,0,e)));function Ua(e,t,a){let i=Ha(e);if(i===null||t)return t&&i!==null?t(e):e;let o=Rf(i);if(!a)return o.map(s=>s.value).join("");let n=o.filter(s=>s.type!=="dayPeriod").map(s=>s.value).join("").trim(),r=o.find(s=>s.type==="dayPeriod")?.value;return r?(0,De.jsxs)(De.Fragment,{children:[(0,De.jsx)("span",{children:n})," ",(0,De.jsx)("small",{children:r})]}):n}function zf({time:e,format:t}){let[a,i]=(0,ro.useState)({time:e,n:0});a.time!==e&&i({time:e,n:a.n+1});let o=Ha(e);return(0,De.jsx)("time",{className:"ob-dia__hora","data-muda":a.n>0||void 0,dateTime:o===null?void 0:String(Math.floor(o/60)).padStart(2,"0")+":"+String(o%60).padStart(2,"0"),children:Ua(e,t,!0)},a.n)}function Kc({items:e=[],now:t,label:a,doneText:i,loading:o=!1,format:n,className:r,...s}){re();let[c,u]=(0,ro.useState)(null),l=t!==void 0;(0,ro.useEffect)(()=>{if(l)return;let y=()=>u(Ha(new Date)),T=setInterval(y,1e4);return y(),()=>clearInterval(T)},[l]);let d=l?Ha(t):c,p=o?[]:Lf(e,d),m=p.find(y=>y.was!=null&&!y.passou),f=p.find(y=>y.proximo),g=d!==null&&!f,h=m&&{name:(0,De.jsx)("b",{children:m.label}),was:(0,De.jsxs)(De.Fragment,{children:[(0,De.jsx)("s",{children:Ua(m.was,n)}),(0,De.jsxs)("span",{className:"ob-sr",children:[" ",x("aui.ask.becomes")]})]}),time:(0,De.jsx)("b",{children:Ua(m.time,n)})},b=Array.from({length:Math.min(ir,e.length||3)},(y,T)=>T);return(0,De.jsxs)("div",{...s,className:["ob-dia",r].filter(Boolean).join(" "),"aria-busy":o||void 0,children:[(0,De.jsx)("span",{className:"ob-sr",role:"status",children:o?x("aui.loading"):m?Qa("aui.day.changed",{...h,was:(0,De.jsxs)(De.Fragment,{children:[Ua(m.was,n)," ",x("aui.ask.becomes")]})}):""}),o?(0,De.jsx)("div",{className:"ob-dia__colunas","data-vazia":"","aria-hidden":"true",style:{"--colunas":b.length},children:b.map(y=>(0,De.jsxs)("div",{children:[(0,De.jsx)("i",{}),(0,De.jsx)("i",{}),(0,De.jsx)("i",{})]},y))}):p.length>0&&(0,De.jsx)("ol",{className:"ob-dia__colunas",role:"list","aria-label":a,style:{"--colunas":p.length},children:p.map((y,T)=>(0,De.jsxs)("li",{"data-passou":y.passou||void 0,"data-proximo":y.proximo||void 0,children:[(0,De.jsx)(ue,{nome:y.icon,size:22}),(0,De.jsx)(zf,{time:y.time,format:n}),(0,De.jsx)("span",{className:"ob-dia__nome",children:y.label}),y.passou&&(0,De.jsx)("span",{className:"ob-sr",children:x("aui.day.past")})]},y.id??T))}),(0,De.jsx)("p",{children:o?null:h?Qa("aui.day.changed",h):f?Qa("aui.day.in",{name:(0,De.jsx)("b",{children:f.label}),time:qo(f.min-d)}):g||!e.length?i??x("aui.day.done"):null})]})}var ra=F(le(),1);var Vt=F(U(),1);function Gc({children:e,icon:t="plus",onAction:a,onUndo:i,busyLabel:o,doneLabel:n,errorText:r,defaultDone:s=!1,disabled:c=!1,className:u,style:l,ref:d,...p}){re();let[m,f]=(0,ra.useState)(s?"feito":"livre"),[g,h]=(0,ra.useState)(null),[b,y]=(0,ra.useState)(!1),T=(0,ra.useRef)(null),w=(0,ra.useRef)(null),E=(0,ra.useRef)(null),L=(0,ra.useRef)(null),_=(0,ra.useRef)(!1),N=(0,ra.useRef)(!1),M=m==="feito"||m==="desfaz";(0,ra.useEffect)(()=>{N.current&&(N.current=!1,(M?L.current??E.current:w.current)?.focus({preventScroll:!0}))},[M]);let A=async(C,P,D)=>{if(!(_.current||c)){_.current=!0,y(!0),h(null),f(P);try{await C?.(),N.current=!!T.current?.contains(document.activeElement),f(D)}catch(B){h((typeof r=="function"?r(B):r)??x("aui.ask.failed")),f(P==="faz"?"livre":"feito")}finally{_.current=!1}}},I=n??x("aui.ask.done"),k=o??e,v=g&&!M,S=M?I:m==="faz"?k:v?x("aui.action.retry"):e,O=(0,Vt.jsxs)("span",{"data-entra":b||void 0,children:[m==="faz"?(0,Vt.jsx)(Fn,{}):(0,Vt.jsx)(ue,{nome:M?"check":v?"refresh":t}),(0,Vt.jsx)("span",{children:S})]},M?"feito":m+!!v);return(0,Vt.jsxs)("div",{ref:T,className:["ob-acao",u].filter(Boolean).join(" "),style:l,children:[(0,Vt.jsx)("span",{className:"ob-sr",role:"status",children:g??(b?m==="faz"?k:m==="feito"?I:"":"")}),(0,Vt.jsx)(Ja,{erro:g,children:(0,Vt.jsxs)("div",{className:"ob-acao__linha","data-feito":M||void 0,children:[M?(0,Vt.jsx)("div",{ref:E,className:"ob-acao__peca","data-feito":"",tabIndex:-1,children:O}):(0,Vt.jsx)("button",{...p,ref:Pi(w,d),type:"button",className:"ob-acao__peca",disabled:c,"aria-busy":m==="faz"||void 0,"aria-disabled":m==="faz"||void 0,onClick:()=>A(a,"faz","feito"),children:O}),i&&(0,Vt.jsx)("div",{className:"ob-acao__desfaz",children:(0,Vt.jsx)("div",{children:(0,Vt.jsx)(Ve,{ref:L,variant:"secondary",size:"lg",loading:m==="desfaz",disabled:c,onClick:()=>A(i,"desfaz","livre"),children:x("aui.ask.undo")})})})]})})]})}var mi=F(U(),1);function Pf(e,t,a){let i=t%a,o=a===3&&i===1&&t>1?4:i;return e<t-o?6/a:o===1?6:3}function Yc({items:e,label:t,className:a,...i}){let o=e.filter(s=>s.main),n=e.filter(s=>!s.main),r=(s,c,u,l)=>(0,mi.jsxs)("li",{"data-grande":l||void 0,style:{"--vao":Pf(c,u.length,l?3:2)},children:[(0,mi.jsx)(ue,{nome:s.icon,size:l?24:16}),(0,mi.jsx)("span",{children:s.label})]},s.id??s.label);return(0,mi.jsx)("div",{...i,className:["ob-incluido",a].filter(Boolean).join(" "),children:(0,mi.jsxs)("ul",{role:"list","aria-label":t,children:[o.map((s,c,u)=>r(s,c,u,!0)),n.map((s,c,u)=>r(s,c,u,!1))]})})}var ai=F(U(),1),If={success:"check",warning:"alert",danger:"alert"},Df={polite:"status",assertive:"alert"};function Xc({tone:e="neutral",icon:t=If[e],action:a,note:i,live:o=e==="danger"?"assertive":e==="success"?"polite":"off",className:n,children:r,...s}){return(0,ai.jsxs)("div",{...s,"data-tone":e,className:["ob-notice",n].filter(Boolean).join(" "),children:[(0,ai.jsx)(ue,{nome:t}),(0,ai.jsxs)("div",{className:"ob-notice__corpo",children:[(0,ai.jsx)("p",{role:Df[o],children:r}),a&&(0,ai.jsx)("div",{className:"ob-notice__acao",children:a}),i&&(0,ai.jsx)("small",{children:i})]})]})}var il=F(le(),1);var Jc=[10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,...Array(19).fill(28)],el=[1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],Bf=[(e,t)=>(e+t)%2,(e,t)=>t%2,e=>e%3,(e,t)=>(e+t)%3,(e,t)=>(Math.floor(e/3)+Math.floor(t/2))%2,(e,t)=>e*t%2+e*t%3,(e,t)=>(e*t%2+e*t%3)%2,(e,t)=>((e+t)%2+e*t%3)%2];function Ff(e){let t=[];for(let a of e){let i=a.codePointAt(0);i>=55296&&i<=57343&&(i=65533),i<128?t.push(i):i<2048?t.push(192|i>>6,128|i&63):i<65536?t.push(224|i>>12,128|i>>6&63,128|i&63):t.push(240|i>>18,128|i>>12&63,128|i>>6&63,128|i&63)}return t}var nr=[],or=[];for(let e=0,t=1;e<255;e++)nr[e]=t,or[t]=e,t=t&128?t<<1^285:t<<1;var Zc=(e,t)=>e&&t?nr[(or[e]+or[t])%255]:0;function Hf(e,t){let a=[1];for(let o=0;o<t;o++){let n=[...a,0];a.forEach((r,s)=>{n[s+1]^=Zc(r,nr[o])}),a=n}let i=Array(t).fill(0);for(let o of e){let n=o^i.shift();i.push(0);for(let r=0;r<t;r++)i[r]^=Zc(a[r+1],n)}return i}function tl(e){let t=e>1?Math.floor(e/7)+2:0;return(16*e+128)*e+64-(t?(25*t-10)*t-55:0)-(e>6?36:0)}function Of(e,t){let a=tl(t)>>3,i=Jc[t-1],o=el[t-1],n=a-i*o,r=[],s=(f,g)=>{for(let h=g-1;h>=0;h--)r.push(f>>h&1)};s(4,4),s(e.length,t<10?8:16);for(let f of e)s(f,8);s(0,Math.min(4,n*8-r.length)),s(0,(8-r.length%8)%8);let c=[];for(let f=0;f<r.length;f+=8)c.push(parseInt(r.slice(f,f+8).join(""),2));for(let f=0;c.length<n;f++)c.push(f%2?17:236);let u=Math.floor(n/o),l=o-n%o,d=[];for(let f=0,g=0;f<o;f++){let h=u+(f<l?0:1);d.push(c.slice(g,g+h)),g+=h}let p=d.map(f=>Hf(f,i)),m=[];for(let f=0;f<=u;f++)for(let g of d)f<g.length&&m.push(g[f]);for(let f=0;f<i;f++)for(let g of p)m.push(g[f]);return m}function Qc(e,t,a){let i=e<<a;for(let o=31-Math.clz32(t),n=31-Math.clz32(i||1);n>=o;n--)i>>n&1&&(i^=t<<n-o);return e<<a|i}function qf(e){let t=e.length,a=Array.from({length:t},(n,r)=>r),i=0,o=0;for(let n of[...e,...a.map(r=>e.map(s=>s[r]))]){let r=n.map(Number).join("");for(let[s]of r.matchAll(/0{5,}|1{5,}/g))i+=s.length-2;for(let s=0;s+11<=t;s++){let c=r.slice(s,s+11);(c==="10111010000"||c==="00001011101")&&(i+=40)}}for(let n=0;n<t;n++)for(let r=0;r<t;r++)o+=e[n][r]?1:0,r&&n&&e[n][r]===e[n-1][r]&&e[n][r]===e[n][r-1]&&e[n][r]===e[n-1][r-1]&&(i+=3);return i+10*Math.floor(Math.abs(o*100/(t*t)-50)/5)}function $f(e,t){let a=17+4*t,i=Array.from({length:a},()=>Array(a).fill(!1)),o=i.map(d=>[...d]),n=(d,p,m)=>{i[p][d]=!!m,o[p][d]=!0};for(let d=0;d<a;d++)n(6,d,d%2===0),n(d,6,d%2===0);for(let[d,p]of[[3,3],[a-4,3],[3,a-4]])for(let m=-4;m<=4;m++)for(let f=-4;f<=4;f++){let g=d+f,h=p+m,b=Math.max(Math.abs(f),Math.abs(m));g>=0&&h>=0&&g<a&&h<a&&n(g,h,b!==2&&b!==4)}if(t>1){let d=Math.floor(t/7)+2,p=Math.floor((t*8+d*3+5)/(d*4-4))*2,m=[6];for(let f=d-2;f>=0;f--)m.push(a-7-f*p);for(let f of m)for(let g of m)if(!(g===6&&f===6||g===6&&f===a-7||g===a-7&&f===6))for(let h=-2;h<=2;h++)for(let b=-2;b<=2;b++)n(g+b,f+h,Math.max(Math.abs(b),Math.abs(h))!==1)}let r=d=>{let p=Qc(d,1335,10)^21522,m=f=>p>>f&1;for(let f=0;f<15;f++)n(8,f<6?f:f<8?f+1:a-15+f,m(f)),n(f<8?a-1-f:f===8?7:14-f,8,m(f));n(8,a-8,!0)};if(r(0),t>6){let d=Qc(t,7973,12);for(let p=0;p<18;p++){let m=a-11+p%3,f=Math.floor(p/3);n(m,f,d>>p&1),n(f,m,d>>p&1)}}let s=0;for(let d=a-1,p=!0;d>0;d-=2,p=!p){d===6&&(d=5);for(let m=0;m<a;m++)for(let f of[d,d-1]){let g=p?a-1-m:m;o[g][f]||(i[g][f]=s<e.length*8&&(e[s>>3]>>7-(s&7)&1)===1,s++)}}let c=d=>{for(let p=0;p<a;p++)for(let m=0;m<a;m++)!o[p][m]&&Bf[d](m,p)===0&&(i[p][m]=!i[p][m])},u=0,l=1/0;for(let d=0;d<8;d++){c(d),r(d);let p=qf(i);p<l&&(l=p,u=d),c(d)}return c(u),r(u),i}function al(e){let t=Ff(e),a=1;for(;a<=40&&t.length>(tl(a)>>3)-Jc[a-1]*el[a-1]-(a<10?2:3);)a++;if(a>40)throw new RangeError(`QrCode: o texto tem ${t.length} bytes, e o m\xE1ximo \xE9 2331.`);let i=$f(Of(t,a),a),o="";return i.forEach((n,r)=>{for(let s=0;s<n.length;s++){let c=0;for(;n[s+c];)c++;c&&(o+=`M${s} ${r}h${c}v1h-${c}z`,s+=c)}}),{lado:i.length,d:o}}var $o=F(U(),1),rr=4;function ol({value:e,label:t,size:a=164,className:i,...o}){let{lado:n,d:r}=(0,il.useMemo)(()=>al(e),[e]),s=n+2*rr;return(0,$o.jsx)("div",{...o,className:["ob-qr",i].filter(Boolean).join(" "),children:(0,$o.jsx)("svg",{role:"img","aria-label":t,viewBox:`${-rr} ${-rr} ${s} ${s}`,width:Math.ceil(a*s/n),shapeRendering:"crispEdges",children:(0,$o.jsx)("path",{d:r})})})}var ya=F(le(),1);var Qt=F(U(),1),nl=({nome:e})=>(0,Qt.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:ct[e]()}),Wf=()=>()=>{},Vf=()=>(0,ya.useSyncExternalStore)(Wf,()=>!1,()=>!0),sr=e=>{let t=typeof e=="string"&&/^(\d{4})-(0[1-9]|1[0-2])$/.exec(e);return t?t[1]*12+(t[2]-1):null},rl=e=>String(Math.floor(e/12)).padStart(4,"0")+"-"+String(e%12+1).padStart(2,"0"),sl=()=>{let e=new Date;return e.getFullYear()*12+e.getMonth()};function cl({value:e,defaultValue:t,onChange:a,min:i,max:o,label:n,align:r="start",size:s="md",disabled:c,defaultOpen:u=!1,className:l,...d}){let p=re(),m=Vf(),[f,g]=(0,ya.useState)(t),[h,b]=(0,ya.useState)(u),y=sr(e===void 0?f:e),T=sr(i)??0,w=o===null?1/0:sr(o)??(m?1/0:sl()),E=V=>Math.max(T,Math.min(w,V)),[L,_]=(0,ya.useState)(null),N=(0,ya.useRef)(null),M=(0,ya.useRef)(null),A=(0,ya.useRef)(!1),I=L??E(y??(w===1/0?m?24312:sl():w)),k=Math.floor(I/12),v=Ji(k),S=V=>{_(null),A.current=V,b(V)},O=V=>{A.current=!0,_(E(V))};(0,ya.useEffect)(()=>{A.current&&h&&N.current?.querySelector('.ob-periodo__mes[tabindex="0"]')?.focus({preventScroll:!0}),A.current=!1},[h,I]);let C=V=>{V!==y&&(e===void 0&&g(rl(V)),a?.(rl(V))),M.current?.focus({preventScroll:!0}),S(!1)},P=V=>{if(V.altKey||V.ctrlKey||V.metaKey)return;let j=Gt(p)?-1:1,H={ArrowLeft:I-j,ArrowRight:I+j,ArrowUp:I-4,ArrowDown:I+4,Home:k*12,End:k*12+11,PageUp:I-12,PageDown:I+12}[V.key];H!==void 0&&(V.preventDefault(),O(H))},D=(V,j)=>new Intl.DateTimeFormat(p,{timeZone:"UTC",...j}).format(Date.UTC(Math.floor(V/12),V%12,1)),B=V=>{let j=D(V,{month:"long",year:"numeric"});return j.charAt(0).toLocaleUpperCase(p)+j.slice(1)},q=y===null?x("aui.period.choose"):B(y);return(0,Qt.jsxs)("div",{...d,className:["ob-periodo",l].filter(Boolean).join(" "),children:[(0,Qt.jsx)(Ve,{ref:M,variant:"secondary",size:s,disabled:c,"aria-haspopup":"dialog","aria-expanded":h,"aria-label":n?`${n}: ${q}`:void 0,onClick:()=>S(!h),children:q}),(0,Qt.jsxs)(Cn,{ref:N,open:h,onClose:()=>S(!1),align:r,offset:10,width:300,focusOnOpen:!1,"aria-label":n??x("aui.period.choose"),children:[(0,Qt.jsxs)("div",{className:"ob-periodo__ano",children:[(0,Qt.jsx)(ht,{size:"sm",className:"ob-periodo__volta",icon:(0,Qt.jsx)(nl,{nome:"back"}),label:x("aui.period.prevYear"),disabled:k*12<=T,onClick:()=>_(E(I-12))}),(0,Qt.jsx)("span",{ref:v,"aria-live":"polite",children:k}),(0,Qt.jsx)(ht,{size:"sm",className:"ob-periodo__segue",icon:(0,Qt.jsx)(nl,{nome:"back"}),label:x("aui.period.nextYear"),disabled:k*12+12>w,onClick:()=>_(E(I+12))})]}),(0,Qt.jsx)("div",{className:"ob-periodo__meses",role:"group","aria-label":x("aui.period.months",{year:k}),onKeyDown:P,children:Array.from({length:12},(V,j)=>{let H=k*12+j;return(0,Qt.jsx)("button",{type:"button",className:"ob-periodo__mes",tabIndex:H===I?0:-1,disabled:H<T||H>w,"aria-pressed":H===y,"aria-label":B(H),onClick:()=>C(H),children:D(H,{month:"short"}).replace(/\.$/,"")},j)})})]})]})}var _a=F(le(),1);var Oe=F(le(),1);var sa=F(U(),1),lt=(e,t,a)=>Math.min(a,Math.max(t,e)),qe=(...e)=>e.filter(Boolean).join(" "),fi=(e,t)=>(e%t+t)%t;function jt(e,t,a){let[i,o]=(0,Oe.useState)(e??t),n=e!==void 0?e:i;return[n,r=>{e===void 0&&o(r),Object.is(r,n)||a?.(r)}]}function Wo({inicio:e,anda:t,fim:a}){let i=(0,Oe.useRef)(null),o=n=>{let r=i.current;i.current=null,r&&a?.(r.foi,n)};return{onPointerDown:n=>{n.button||(i.current={x:n.clientX,y:n.clientY,id:n.pointerId,foi:!1},e?.(n))},onPointerMove:n=>{let r=i.current;if(!r||r.id!==n.pointerId)return;let s=n.clientX-r.x,c=n.clientY-r.y;if(!(!r.foi&&Math.hypot(s,c)<5)){if(!r.foi){r.foi=!0;try{n.currentTarget.setPointerCapture(r.id)}catch{}}t?.(s,c,n)}},onPointerUp:o,onPointerCancel:o}}function Vo(e,t,a){let i=(0,Oe.useRef)(a);(0,Oe.useEffect)(()=>{i.current=a}),(0,Oe.useEffect)(()=>{if(!e)return;let o=r=>{t.current?.contains(r.target)||i.current(!1)},n=r=>{r.key==="Escape"&&i.current(!0)};return document.addEventListener("pointerdown",o),document.addEventListener("keydown",n),()=>{document.removeEventListener("pointerdown",o),document.removeEventListener("keydown",n)}},[e,t])}function Bi({como:e="span",alvo:t="[data-uso]",funda:a=!0}){let i=(0,Oe.useRef)(null),o=(0,Oe.useRef)(null);return(0,Oe.useLayoutEffect)(()=>{let n=i.current,r=n.parentElement;o.current=()=>{let c=r.querySelector(t),u=!n.hasAttribute("data-ve");if(!c)return n.removeAttribute("data-ve");u&&(n.style.transition="none"),Object.assign(n.style,{left:c.offsetLeft+"px",top:c.offsetTop+"px",width:c.offsetWidth+"px",height:c.offsetHeight+"px"}),u&&(n.offsetWidth,n.style.transition=""),n.setAttribute("data-ve","")};let s=new ResizeObserver(()=>o.current());return s.observe(r),()=>s.disconnect()},[t]),(0,Oe.useLayoutEffect)(()=>o.current()),(0,sa.jsx)(e,{ref:i,className:"ob-sulco","data-funda":a||void 0,"aria-hidden":"true"})}function Ka({v:e,volta:t,chave:a,children:i}){let o=(0,Oe.useRef)(null),n=(0,Oe.useRef)(null),r=(0,Oe.useRef)(-1e9);return(0,Oe.useLayoutEffect)(()=>{let s=n.current,c=o.current,u=performance.now();if(n.current={v:e,chave:a,copia:c.cloneNode(!0)},!s||s.chave===a||fe()||typeof c.animate!="function"||u-r.current<90)return;r.current=u;let l=(t?fi(e-s.v,t)<=t/2:e>s.v)?1:-1,d={duration:260,easing:"cubic-bezier(0.22, 1, 0.36, 1)"},p=s.copia;c.parentNode.querySelectorAll(":scope > [data-copia]").forEach(f=>f.remove()),p.setAttribute("data-copia",""),p.setAttribute("aria-hidden","true"),c.parentNode.append(p);let m=p.animate([{opacity:1,translate:"0 0",filter:"blur(0)"},{opacity:0,translate:`0 ${-55*l}%`,filter:"blur(4px)"}],{...d,fill:"forwards"});m.onfinish=m.oncancel=()=>p.remove(),c.animate([{opacity:0,translate:`0 ${55*l}%`,filter:"blur(4px)"},{opacity:1,translate:"0 0",filter:"blur(0)"}],d)},[e,a,t]),(0,sa.jsx)("span",{className:"ob-rola ob-num",children:(0,sa.jsx)("span",{ref:o,children:i??a})})}var so=({aberto:e,className:t,children:a,...i})=>(0,sa.jsx)("div",{...i,className:qe("ob-abre",t),"data-abre":e||void 0,children:(0,sa.jsx)("div",{children:a})}),jo=({rotulo:e,tom:t,className:a,children:i,...o})=>(0,sa.jsx)("button",{type:"button",...o,className:qe("ob-redondo",a),"data-tom":t,"aria-label":e,children:i}),ll=6e3,jf=280;function Uf({como:e,diz:t,vai:a,onDesfaz:i,onVence:o}){let n=(0,Oe.useRef)(null),r=(0,Oe.useRef)(0),s=(0,Oe.useRef)(0),c=(0,Oe.useRef)(ll),u=(0,Oe.useRef)(o),[l,d]=(0,Oe.useState)(!1);(0,Oe.useEffect)(()=>{u.current=o});let p=()=>{clearTimeout(r.current),s.current=Date.now()+c.current,r.current=setTimeout(()=>u.current(),c.current),d(!1)},m=()=>{clearTimeout(r.current),c.current=Math.max(800,s.current-Date.now()),d(!0)};return(0,Oe.useEffect)(()=>{p();let f=n.current.querySelector("button");return f.focus({preventScroll:!0}),(!f.matches(":focus-visible")||document.documentElement.hasAttribute("data-ponteiro"))&&f.blur(),()=>clearTimeout(r.current)},[]),(0,Oe.useLayoutEffect)(()=>{n.current.inert=!!a,a&&clearTimeout(r.current)},[a]),(0,sa.jsxs)(e,{ref:n,className:"ob-apagado","data-parado":l||void 0,"data-vai":a||void 0,onPointerEnter:m,onPointerLeave:p,onFocus:f=>{f.target.matches(":focus-visible")&&m()},onBlur:()=>{l&&p()},children:[(0,sa.jsx)("span",{role:"status",children:t}),(0,sa.jsx)(Ve,{size:"sm",variant:"secondary",onClick:i,children:x("aui.ask.undo")}),(0,sa.jsx)("i",{"aria-hidden":"true",style:{animationDuration:ll+"ms"}})]})}function Uo({como:e="li",aoVoltar:t}={}){let[a,i]=(0,Oe.useState)([]),o=(0,Oe.useRef)(new Map),n=s=>i(c=>c.filter(u=>u.id!==s)),r=async s=>{let c=o.current.get(s);o.current.delete(s);try{await c?.()}catch{}};return(0,Oe.useEffect)(()=>{let s=o.current,c=()=>{for(let u of[...s.keys()])r(u)};return addEventListener("pagehide",c),()=>{removeEventListener("pagehide",c),c()}},[]),{fora:s=>a.some(c=>c.id===s),apaga(s,c,u){o.current.set(s,u),i(l=>[...l.filter(d=>d.id!==s),{id:s,diz:c}])},linha(s){let c=a.find(u=>u.id===s);return c&&(0,sa.jsx)(Uf,{como:e,diz:c.diz,vai:c.vai,onDesfaz:()=>{o.current.delete(s),n(s),t?.(s)},onVence:()=>{i(u=>u.map(l=>l.id===s?{...l,vai:!0}:l)),setTimeout(()=>r(s).then(()=>n(s)),fe()?0:jf)}},"fora"+s)}}}var Bt=F(U(),1),dl=F(le(),1),Kf=320;function ul({items:e,value:t,defaultValue:a,onChange:i,actions:o=[],label:n,actionsLabel:r,open:s,defaultOpen:c=!1,onOpenChange:u,className:l,...d}){re();let[p,m]=jt(t,a??e[0]?.id,i),[f,g]=jt(s,c,u),[h,b]=(0,_a.useState)(null),[y,T]=(0,_a.useState)(null),w=(0,_a.useRef)(null),E=(0,_a.useRef)(null),L=(0,_a.useRef)(0),_=(0,_a.useId)(),N=r??x("aui.dock.create");(0,_a.useEffect)(()=>()=>clearTimeout(L.current),[]),(0,_a.useEffect)(()=>{f||(b(null),T(null))},[f]);let M=()=>{clearTimeout(L.current),g(!1)};Vo(f,w,k=>{M(),k&&E.current?.focus()});let A=k=>{y===null&&(b(k.id),T(k.id),L.current=setTimeout(()=>{g(!1),E.current?.focus({preventScroll:!0}),k.onSelect?.()},fe()?0:Kf))},I=k=>{y===null&&b(k.id)};return(0,Bt.jsxs)("div",{...d,ref:w,className:qe("ob-doca",l),"data-abre":f||void 0,children:[(0,Bt.jsxs)("div",{className:"ob-doca__barra",children:[o.length>0&&(0,Bt.jsx)(so,{aberto:f,id:_,children:(0,Bt.jsxs)("div",{className:"ob-doca__itens",role:"group","aria-label":N,onPointerLeave:()=>{y===null&&b(null)},children:[(0,Bt.jsx)(Bi,{funda:y!==null}),o.map((k,v)=>(0,Bt.jsxs)("button",{type:"button","data-uso":h===k.id||void 0,"data-toca":y===k.id||void 0,style:{"--i":v},onPointerEnter:()=>I(k),onPointerDown:()=>I(k),onFocus:S=>{S.currentTarget.matches(":focus-visible")&&I(k)},onClick:()=>A(k),children:[(0,Bt.jsx)("span",{className:"ob-doca__icone",children:(0,Bt.jsx)(ue,{nome:k.icon,size:20})}),(0,Bt.jsxs)("span",{children:[(0,Bt.jsx)("b",{children:k.label}),k.description&&(0,Bt.jsx)("small",{children:k.description})]})]},k.id))]})}),(0,Bt.jsx)("nav",{className:"ob-tabbar","aria-label":n,children:e.map(({id:k,icon:v,label:S,badge:O,...C})=>(0,dl.createElement)(Io,{...C,key:k,icon:v,label:S,badge:O,current:k===p,onClick:P=>{C.onClick?.(P),m(k),f&&M()}}))})]}),o.length>0&&(0,Bt.jsx)("button",{ref:E,type:"button",className:"ob-doca__mais","aria-label":f?x("aui.close"):N,"aria-expanded":f,"aria-controls":_,onClick:()=>f?M():g(!0),children:(0,Bt.jsx)(ue,{nome:"plus",size:24})})]})}var pt=F(le(),1);var $e=F(U(),1),Gf=12,Yf=44,Xf=450,pl=({item:e})=>(0,$e.jsxs)($e.Fragment,{children:[e.icon&&(0,$e.jsx)("span",{className:"ob-linhao__marca",children:(0,$e.jsx)(ue,{nome:e.icon,size:20})}),(0,$e.jsxs)("span",{className:"ob-linhao__texto",children:[(0,$e.jsx)("b",{children:e.title}),e.detail&&(0,$e.jsx)("small",{children:e.detail})]})]}),ml=({item:e,onClick:t})=>(0,$e.jsx)("button",{type:"button",className:"ob-sr",tabIndex:-1,onClick:t,children:x("aui.row.actions",{name:e.title})});function Zf({item:e,actions:t,aberta:a,outra:i,onAbre:o,onFaz:n,onToca:r}){let s=(0,pt.useRef)(null),c=(0,pt.useRef)(null),u=(0,pt.useRef)(!1),l=(0,pt.useRef)(!1),[d,p]=(0,pt.useState)(null),m=t.length*(Yf+Gf),f=a?-m:0,g=Wo({inicio:()=>{u.current=!1},anda:y=>{u.current=!0;let T=f+y;p(T>0?T/5:T<-m?-m+(T+m)/5:T)},fim:y=>{y&&o(d<(a?-m*.7:-m*.35)),p(null)}});(0,pt.useEffect)(()=>{a&&l.current&&s.current.querySelector(".ob-desliza__fundo button")?.focus({preventScroll:!0}),l.current=!1},[a]);let h=()=>{l.current=!0,o(!0)},b=()=>{o(!1),c.current.focus({preventScroll:!0})};return(0,$e.jsxs)("li",{ref:s,className:"ob-desliza","data-id":e.id,"data-abre":a||void 0,"data-solta":d===null||void 0,onKeyDown:y=>{y.key==="ArrowLeft"&&!a?h():a&&(y.key==="ArrowRight"||y.key==="Escape")&&b()},children:[(0,$e.jsx)("button",{ref:c,type:"button",className:"ob-linhao",style:{transform:`translateX(${d??f}px)`},...g,onClick:()=>{if(u.current)return void(u.current=!1);a||i?o(!1):r?r():o(!0)},children:(0,$e.jsx)(pl,{item:e})}),(0,$e.jsx)(ml,{item:e,onClick:h}),(0,$e.jsx)("div",{className:"ob-desliza__fundo",children:t.map(y=>(0,$e.jsx)(jo,{rotulo:`${y.label}: ${e.title}`,title:y.label,tom:y.danger?"ruim":void 0,onClick:()=>{o(!1),n(y)},children:(0,$e.jsx)(ue,{nome:y.icon,size:20})},y.id))})]})}function Qf({actions:e,nome:t,onFaz:a,onFecha:i}){let o=(0,pt.useRef)(null);return(0,pt.useLayoutEffect)(()=>{let r=o.current,s=r.parentElement,c=s.getBoundingClientRect(),u=r.offsetHeight+8,l=s.parentElement.getBoundingClientRect().bottom-c.bottom;c.top>u&&(c.bottom+u>innerHeight||l<u&&c.top-s.parentElement.getBoundingClientRect().top>=u)&&(r.dataset.side="top"),r.querySelector("button").focus({preventScroll:!0})},[]),(0,$e.jsx)("div",{ref:o,className:"ob-menu ob-segura",role:"menu","aria-label":t,onKeyDown:r=>{let s=[...o.current.querySelectorAll("button")],c=s.indexOf(document.activeElement),u={ArrowDown:c+1,ArrowUp:c-1,Home:0,End:s.length-1}[r.key];u!==void 0?(r.preventDefault(),s[(u+s.length)%s.length].focus()):r.key==="Tab"&&i()},children:e.map(r=>(0,$e.jsxs)("button",{type:"button",role:"menuitem",tabIndex:-1,"data-tom":r.danger?"ruim":void 0,onPointerEnter:s=>{s.pointerType==="mouse"&&s.currentTarget.focus({preventScroll:!0})},onClick:()=>a(r),children:[(0,$e.jsx)("span",{children:r.label}),(0,$e.jsx)(ue,{nome:r.icon,size:18})]},r.id))})}function Jf({item:e,actions:t,aberta:a,outra:i,onAbre:o,onFaz:n,onToca:r}){let s=(0,pt.useRef)(null),c=(0,pt.useRef)(0),u=(0,pt.useRef)(!1),l=(0,pt.useRef)([0,0]),d=()=>clearTimeout(c.current);(0,pt.useEffect)(()=>d,[]);let p=()=>{d(),o(!0)},m=()=>s.current?.focus({preventScroll:!0});return(0,$e.jsxs)("li",{"data-id":e.id,"data-eu":a||void 0,onKeyDown:f=>{a&&f.key==="Escape"&&(f.stopPropagation(),o(!1),m())},children:[(0,$e.jsx)("button",{ref:s,type:"button",className:"ob-linhao","aria-haspopup":"menu","aria-expanded":a,onPointerDown:f=>{f.button||(u.current=!1,l.current=[f.clientX,f.clientY],c.current=setTimeout(()=>{u.current=!0,p()},Xf))},onPointerMove:f=>{Math.hypot(f.clientX-l.current[0],f.clientY-l.current[1])>8&&d()},onPointerUp:d,onPointerLeave:d,onPointerCancel:d,onContextMenu:f=>{f.preventDefault(),u.current=f.pointerType==="touch",p()},onKeyDown:f=>{f.key==="ArrowLeft"&&p()},onClick:()=>{if(u.current)return void(u.current=!1);a||i?o(!1):r?r():p()},children:(0,$e.jsx)(pl,{item:e})}),(0,$e.jsx)(ml,{item:e,onClick:p}),a&&(0,$e.jsx)(Qf,{actions:t,nome:x("aui.row.actions",{name:e.title}),onFecha:()=>o(!1),onFaz:f=>{o(!1),f.doneLabel||m(),n(f)}})]})}function fl({items:e,actions:t,variant:a="swipe",onOpen:i,label:o,className:n,...r}){re();let[s,c]=(0,pt.useState)(null),u=(0,pt.useRef)(null),l=(0,pt.useRef)(null),d=a==="hold",p=Uo({aoVoltar:g=>{l.current=g}});Vo(s!==null,u,()=>c(null)),(0,pt.useEffect)(()=>{l.current!==null&&(document.activeElement===document.body&&[...u.current.children].find(g=>g.dataset.id===String(l.current))?.querySelector("button")?.focus({preventScroll:!0}),l.current=null)});let m=g=>h=>{if(!h.doneLabel)return void h.onSelect?.(g);p.apaga(g.id,typeof h.doneLabel=="function"?h.doneLabel(g):h.doneLabel,()=>h.onSelect?.(g))},f=d?Jf:Zf;return(0,$e.jsx)("ul",{...r,ref:u,role:"list","aria-label":o,className:qe("ob-linhas",n),"data-foco":d&&s!==null||void 0,children:e.map(g=>p.linha(g.id)??(0,$e.jsx)(f,{item:g,actions:t,aberta:s===g.id,outra:s!==null&&s!==g.id,onAbre:h=>c(h?g.id:null),onFaz:m(g),onToca:i&&(()=>i(g))},g.id))})}var Jt=F(U(),1);function hl({days:e,label:t,emptyText:a,format:i,titleAs:o="h3",className:n,...r}){re();let s=e.every(c=>!c.items.length);return(0,Jt.jsx)("div",{...r,role:t?"group":void 0,"aria-label":t,className:qe("ob-tempo",n),children:s?(0,Jt.jsx)("p",{children:a??x("aui.nothingHere")}):e.filter(c=>c.items.length).map(c=>(0,Jt.jsxs)("section",{children:[(0,Jt.jsx)(o,{children:c.label}),(0,Jt.jsx)("ul",{role:"list",children:c.items.map((u,l)=>{let d=Ha(u.time);return(0,Jt.jsxs)("li",{"data-tom":u.tone,children:[(0,Jt.jsx)("time",{className:"ob-num",dateTime:d===null?void 0:u.time.padStart(5,"0"),children:Ua(u.time,i,!0)}),(0,Jt.jsx)("i",{"aria-hidden":"true"}),(0,Jt.jsxs)("span",{children:[(0,Jt.jsx)("b",{children:u.title}),u.detail&&(0,Jt.jsx)("small",{children:u.detail})]}),u.value!=null&&(0,Jt.jsx)("strong",{className:"ob-num",children:u.value})]},u.id??l)})})]},c.id??c.label))})}var ii=F(le(),1);var Pe=F(U(),1),e0=(0,Pe.jsxs)("span",{className:"ob-chamada__ondas","aria-hidden":"true",children:[(0,Pe.jsx)("i",{}),(0,Pe.jsx)("i",{}),(0,Pe.jsx)("i",{})]}),t0=e=>[e>=3600&&Math.floor(e/3600),Math.floor(e%3600/60),e%60].filter(t=>t!==!1).map((t,a,i)=>a||i.length===2?String(t).padStart(2,"0"):t).join(":"),a0=e=>e==null?null:Number(e),co=({rotulo:e,nome:t=e,icone:a,grande:i,tom:o,...n})=>(0,Pe.jsxs)("div",{className:"ob-chamada__acao",children:[(0,Pe.jsx)(jo,{rotulo:t,tom:o,"data-grande":i||void 0,...n,children:(0,Pe.jsx)(ue,{nome:a,size:i?28:24})}),(0,Pe.jsx)("span",{"aria-hidden":"true",children:e})]});function gl({state:e,name:t,detail:a,icon:i="person",picture:o,startedAt:n,onAnswer:r,onDecline:s,onHangUp:c,muted:u=!1,onMutedChange:l,speaker:d=!1,onSpeakerChange:p,footer:m,titleAs:f="h2",className:g,...h}){re();let[b,y]=(0,ii.useState)(0),[T,w]=(0,ii.useState)(null),E=(0,ii.useRef)(0),L=e==="talking",_=e==="ringing",N=L||_,M=a0(n);(0,ii.useEffect)(()=>{if(_&&y(0),!L)return;let I=M??Date.now(),k=()=>y(Math.max(0,Math.floor((Date.now()-I)/1e3)));k();let v=setInterval(k,500);return()=>clearInterval(v)},[L,_,M]),(0,ii.useEffect)(()=>(w(null),()=>clearTimeout(E.current)),[e]);let A=(I,k)=>({"data-toca":T===I||void 0,onClick:async()=>{if(T!==I){w(I);try{await k?.()}finally{E.current=setTimeout(()=>w(null),600)}}}});return(0,Pe.jsxs)("section",{...h,"aria-label":h["aria-label"]??t,className:qe("ob-chamada",g),"data-fase":e,"data-tocou":T||void 0,children:[(0,Pe.jsxs)("div",{className:"ob-chamada__quem",children:[a&&(0,Pe.jsx)("small",{children:a}),(0,Pe.jsx)(f,{children:t}),(0,Pe.jsxs)("p",{children:[(0,Pe.jsx)("span",{role:"status",children:x("aui.call."+e)}),(L||e==="ended"&&b>0)&&(0,Pe.jsxs)("span",{className:"ob-num",role:"timer",children:[" \xB7 ",t0(b)]})]})]}),(0,Pe.jsx)("div",{className:"ob-chamada__meio",children:(0,Pe.jsxs)("span",{className:"ob-chamada__foto",children:[N&&e0,N?o??(0,Pe.jsx)(ue,{nome:i,size:40}):(0,Pe.jsx)(ue,{nome:"phone-off",size:40})]},N?"viva":"fim")}),(0,Pe.jsx)("div",{className:"ob-chamada__pe",children:_?(0,Pe.jsxs)(Pe.Fragment,{children:[(0,Pe.jsx)(co,{rotulo:x("aui.call.decline"),icone:"phone-off",grande:!0,tom:"ruim",...A("nao",s)}),(0,Pe.jsx)(co,{rotulo:x("aui.call.answer"),icone:"phone",grande:!0,tom:"bom",...A("sim",r)})]}):L?(0,Pe.jsxs)(Pe.Fragment,{children:[l&&(0,Pe.jsx)(co,{rotulo:x(u?"aui.call.muted":"aui.call.mic"),nome:x("aui.call.mute"),icone:"mic","aria-pressed":u,"data-riscado":u||void 0,onClick:()=>l(!u)}),(0,Pe.jsx)(co,{rotulo:x("aui.call.hangUp"),icone:"phone-off",grande:!0,tom:"ruim",...A("fim",c)}),p&&(0,Pe.jsx)(co,{rotulo:x("aui.call.speaker"),icone:d?"volume":"volume-off","aria-pressed":d,onClick:()=>p(!d)})]}):m},N?e:"fim")]})}var ea=F(le(),1);var At=F(U(),1),i0=e=>Math.floor(e/60)+":"+String(e%60).padStart(2,"0");function bl({title:e,text:t,actions:a,seconds:i,left:o=i,urgentAt:n=20,onExpire:r,expiredTitle:s,expiredText:c,errorText:u,titleAs:l="h2",className:d,...p}){re();let[m,f]=(0,ea.useState)(Math.ceil(o)),[g,h]=(0,ea.useState)(null),[b,y]=(0,ea.useState)(null),[T,w]=(0,ea.useState)(null),E=!g&&!b&&m<=0,L=(0,ea.useRef)(r),_=(0,ea.useRef)(null),N=(0,ea.useRef)(!1);(0,ea.useEffect)(()=>{L.current=r}),(0,ea.useEffect)(()=>{E&&L.current?.()},[E]),(0,ea.useEffect)(()=>{if(f(Math.max(0,Math.ceil(o))),g)return;let v=Date.now()+o*1e3,S=()=>{let C=Math.max(0,Math.ceil((v-Date.now())/1e3));f(C),C||clearInterval(O)},O=setInterval(S,250);return()=>clearInterval(O)},[o,!!g]),(0,ea.useEffect)(()=>{(g||E)&&N.current&&_.current.focus({preventScroll:!0})},[g,E]);let M=async v=>{if(!b){y(v.id),w(null);try{await v.onSelect?.(),N.current=_.current?.contains(document.activeElement),h(v)}catch(S){w((typeof u=="function"?u(S):u)??x("aui.ask.failed"))}finally{y(null)}}},A=g||E,I=!A&&m<=n,k=g?{titulo:g.doneTitle??g.label,texto:g.doneText}:E?{titulo:s??x("aui.timed.expired"),texto:c}:{titulo:e,texto:t};return(0,At.jsxs)("section",{...p,ref:_,tabIndex:-1,"aria-label":p["aria-label"]??(typeof e=="string"?e:void 0),className:qe("ob-prazo",d),"data-pressa":I||void 0,children:[(0,At.jsxs)("div",{className:"ob-prazo__alto","data-fim":A?"":void 0,children:[A?(0,At.jsx)("span",{className:"ob-prazo__icone",children:(0,At.jsx)(ue,{nome:g?"check":"history",size:28})}):(0,At.jsxs)("span",{className:"ob-prazo__anel",role:"timer","aria-label":x("aui.timed.left",{count:m}),children:[(0,At.jsxs)("svg",{viewBox:"0 0 100 100","aria-hidden":"true",children:[(0,At.jsx)("circle",{cx:"50",cy:"50",r:"43"}),(0,At.jsx)("circle",{cx:"50",cy:"50",r:"43",pathLength:"1",strokeDasharray:`${Math.min(1,m/i).toFixed(4)} 2`})]}),(0,At.jsx)("b",{className:"ob-num",children:i0(m)})]}),(0,At.jsx)(l,{children:k.titulo}),k.texto&&(0,At.jsx)("p",{children:k.texto})]},A?"fim":"pede"),(0,At.jsx)("span",{className:"ob-sr",role:"status",children:T??(A?[k.titulo,k.texto].filter(v=>typeof v=="string").join(". "):I?x("aui.timed.left",{count:n}):"")}),!A&&(0,At.jsx)(Ja,{erro:T,children:(0,At.jsx)("div",{className:"ob-prazo__acoes",children:a.map(v=>(0,At.jsx)(Ve,{size:"lg",variant:v.main?"primary":v.danger?"destructive":"secondary",loading:b===v.id,disabled:!!b&&b!==v.id,icon:v.icon&&(0,At.jsx)(ue,{nome:v.icon}),onClick:()=>M(v),children:v.label},v.id))})})]})}var ca=F(le(),1);var Ee=F(U(),1),ot=1440,hi=30,o0=180,la=e=>fi(e,ot),yl=e=>la(e+ot/2)-ot/2,Fi=e=>String(Math.floor(la(e)/60)).padStart(2,"0")+":"+String(la(e)%60).padStart(2,"0");function n0(e){let t=Ha(e?.start)??1320,a=Ha(e?.end)??420;return{a:t,n:la(a-t)||ot}}function vl(e,t){for(let a of[0,720,1080,360])if(la(e-a)+t<=ot)return a;return Math.floor(e/60)*60}function _l(e){let t=new Intl.DateTimeFormat(Ke(),{hour:"numeric",timeZone:"UTC"}).formatToParts(new Date(Date.UTC(2e3,0,1,0,la(e)))),a=Number(t.find(o=>o.type==="hour")?.value),i=t.find(o=>o.type==="dayPeriod")?.value;return i?a+i[0].toLowerCase():x("aui.range.hour",{hour:a})}var wl=(e,t)=>e<0||e>t?null:.38+.62*Math.max(0,1-Math.min(e,t-e)/o0);function Go(e,t){let[a,i]=(0,ca.useState)(e),o=(0,ca.useRef)(e);return(0,ca.useEffect)(()=>{let n=t?o.current+yl(e-o.current):e;if(fe()||document.hidden){o.current=n,i(n);return}let r=0,s=0,c=u=>{let l=n-o.current,d=s?Math.min(50,u-s):16;s=u,o.current=Math.abs(l)<.3?n:o.current+l*(1-Math.exp(-d/55)),i(o.current),o.current!==n&&(r=requestAnimationFrame(c))};return o.current!==n&&(r=requestAnimationFrame(c)),()=>cancelAnimationFrame(r)},[e,t]),a}function kl({a:e,n:t,regua:a,step:i,min:o,max:n,muda:r,disabled:s}){let[c,u]=(0,ca.useState)(null),l=(0,ca.useRef)(null),d={a:(0,ca.useRef)(null),b:(0,ca.useRef)(null)},p=(b,y,T)=>{let w=y.a,E=y.n;T=Math.round(T/i)*i,b==="a"?(T=lt(T,E-n,E-o),a&&(T=Math.max(T,-w)),w+=T,E-=T):b==="b"?(T=lt(T,o-E,n-E),a&&(T=Math.min(T,ot-w-E)),E+=T):(a&&(T=lt(T,-w,ot-w-E)),w+=T),r(w,E)},m=b=>y=>{let T={ArrowRight:i,ArrowUp:i,ArrowLeft:-i,ArrowDown:-i,PageUp:Math.max(60,i),PageDown:-Math.max(60,i),Home:a&&-ot,End:a&&ot}[y.key];T&&!s&&(y.preventDefault(),p(b,{a:e,n:t},T))},f=()=>{l.current=null,u(null)};return{pega:c,gesto:(b,y,T,w=()=>!0)=>s?{}:{onPointerDown:E=>{if(E.button||!w(E))return;let L=b(E),_=y(e,L),N=y(e+t,L),M=Math.abs(_)<=Math.abs(N)?"a":"b",A=M==="a"?_:N,I=Math.abs(A)<=T(E),k=a?L>e&&L<e+t:la(L-e)<t,v=I||!k?M:"ab";E.preventDefault(),E.currentTarget.setPointerCapture(E.pointerId),d[v==="b"?"b":"a"].current.focus({preventScroll:!0}),l.current={q:v,base:{a:e,n:t},x:L,soma:I||v==="ab"?0:A},u(v),l.current.soma&&p(v,l.current.base,l.current.soma)},onPointerMove:E=>{let L=l.current;if(!L||!w(E,!0))return;let _=b(E);L.soma+=y(L.x,_),L.x=_,p(L.q,L.base,L.soma)},onPointerUp:f,onPointerCancel:f,onLostPointerCapture:f},bola:(b,y,T)=>({role:"slider",tabIndex:s?-1:0,ref:d[b],"aria-label":y,"aria-disabled":s||void 0,"aria-valuemin":0,"aria-valuemax":ot-i,"aria-valuenow":la(T),"data-pega":c===b||c==="ab"||void 0,onKeyDown:m(b)})}}function r0({a:e,n:t,pontas:a,hora:i,texto:o,...n}){let[r,s]=(0,ca.useState)(()=>vl(e,t)),c=la(e-r)+t<=ot?r:vl(e,t);c!==r&&s(c);let u=la(e-c),l=(0,ca.useRef)(null),d=kl({...n,a:u,n:t,regua:!0,muda:(y,T)=>n.muda(c+y,T)}),p=Go(u),m=Go(u+t),f=y=>y/ot*100+"%",g={a:e,b:e+t},h=()=>l.current.getBoundingClientRect(),b=d.gesto(y=>(y.clientX-h().left)/h().width*ot,(y,T)=>T-y,()=>22/h().width*ot);return(0,Ee.jsxs)(Ee.Fragment,{children:[(0,Ee.jsxs)("div",{className:"ob-faixa__horas","aria-hidden":"true",children:[a.map(([y,T])=>(0,Ee.jsxs)("span",{"data-pega":d.pega===y||void 0,children:[(0,Ee.jsx)("small",{children:T}),(0,Ee.jsx)(Ka,{v:g[y],volta:ot,chave:o(g[y]),children:i(g[y])})]},y)),(0,Ee.jsx)("em",{className:"ob-num",children:qo(t)})]}),(0,Ee.jsxs)("div",{className:"ob-faixa__toque","data-pega":d.pega||void 0,...b,children:[(0,Ee.jsx)("span",{className:"ob-faixa__sulco"}),(0,Ee.jsxs)("div",{className:"ob-faixa__dia",ref:l,children:[(0,Ee.jsx)("i",{className:"ob-faixa__traco",style:{left:f(p),width:f(m-p)}}),a.map(([y,T,w])=>(0,Ee.jsx)("span",{className:"ob-bola",style:{left:f(y==="a"?p:m)},...d.bola(y,T,g[y]),"aria-valuetext":o(g[y]),children:(0,Ee.jsx)("b",{children:(0,Ee.jsx)(ue,{nome:w,size:16})})},y)),(0,Ee.jsx)("span",{className:"ob-faixa__riscos","aria-hidden":"true",children:Array.from({length:ot/hi+1},(y,T)=>{let w=wl(T*hi-u,t);return(0,Ee.jsx)("i",{"data-ponta":T*hi===u||T*hi===u+t||void 0,"data-aceso":w!==null||void 0,style:{left:f(T*hi),opacity:w??void 0}},T)})}),(0,Ee.jsx)("span",{className:"ob-faixa__nomes ob-num","aria-hidden":"true",children:[0,360,720,1080,1440].map(y=>(0,Ee.jsx)("span",{"data-aceso":y>=u&&y<=u+t||void 0,style:{left:f(y)},children:_l(c+y)},y))})]})]})]})}var cr=93.8,xl=2*Math.PI*cr,gi=e=>Math.round(e*100)/100,Ko=(e,t)=>{let a=e/ot*2*Math.PI;return[gi(140+t*Math.sin(a)),gi(140-t*Math.cos(a))]};function s0({a:e,n:t,pontas:a,hora:i,texto:o,...n}){let r=(0,ca.useRef)(null),s=kl({...n,a:e,n:t}),c=Go(e,!0),u=Go(t),l={a:e,b:e+t},d=m=>{let f=r.current.getBoundingClientRect(),g=m.clientX-f.left-f.width/2,h=m.clientY-f.top-f.height/2;return[Math.atan2(g,-h)/(2*Math.PI)*ot,Math.hypot(g,h)/(f.width/2)]},p=s.gesto(m=>d(m)[0],(m,f)=>yl(f-m),()=>50,(m,f)=>{let g=d(m)[1];return f?g>.12:g>.55&&g<1.05});return(0,Ee.jsxs)("div",{className:"ob-relogio","data-pega":s.pega||void 0,ref:r,...p,children:[(0,Ee.jsx)("span",{className:"ob-relogio__prato"}),(0,Ee.jsx)("span",{className:"ob-relogio__sulco"}),(0,Ee.jsxs)("svg",{viewBox:"0 0 280 280","aria-hidden":"true",children:[Array.from({length:ot/hi},(m,f)=>{let g=f*hi,h=wl(la(g-e),t),b=g===la(e)||g===la(e+t);if(g%360===0){let[L,_]=Ko(g,131);return(0,Ee.jsx)("text",{x:L,y:_+4,"data-aceso":h!==null||void 0,children:_l(g)},f)}let[y,T]=Ko(g,b?125:128),[w,E]=Ko(g,b?139:136.5);return(0,Ee.jsx)("line",{x1:y,y1:T,x2:w,y2:E,"data-ponta":b||void 0,"data-aceso":h!==null||void 0,style:{opacity:h??void 0}},f)}),(0,Ee.jsx)("circle",{cx:"140",cy:"140",r:cr,strokeDasharray:`${gi(xl*u/ot)} ${gi(xl)}`,transform:`rotate(${gi(c/ot*360-90)} 140 140)`})]}),(0,Ee.jsxs)("span",{className:"ob-relogio__meio","aria-hidden":"true",children:[a.map(([m,,f])=>(0,Ee.jsxs)("span",{className:"ob-relogio__hora","data-pega":s.pega===m||void 0,children:[(0,Ee.jsx)(ue,{nome:f,size:16}),(0,Ee.jsx)(Ka,{v:l[m],volta:ot,chave:o(l[m]),children:i(l[m])})]},m)),(0,Ee.jsx)("small",{className:"ob-num",children:qo(t)})]}),a.map(([m,f,g])=>{let[h,b]=Ko(m==="a"?c:c+u,cr);return(0,Ee.jsx)("span",{className:"ob-bola",style:{left:gi(h/280*100)+"%",top:gi(b/280*100)+"%"},...s.bola(m,f,l[m]),"aria-valuetext":o(l[m]),children:(0,Ee.jsx)("b",{children:(0,Ee.jsx)(ue,{nome:g,size:16})})},m)})]})}function Nl({value:e,defaultValue:t={start:"22:00",end:"07:00"},onChange:a,variant:i="ruler",label:o,startLabel:n,endLabel:r,startIcon:s="moon",endIcon:c="sun",step:u=30,min:l=60,disabled:d=!1,format:p,className:m,...f}){re();let[g,h]=jt(e,t,a),{a:b,n:y}=n0(g),T=i==="clock"?s0:r0,w=(E,L)=>{let _={start:Fi(E),end:Fi(E+L)};(_.start!==Fi(b)||_.end!==Fi(b+y))&&h(_)};return(0,Ee.jsx)("div",{...f,role:"group","aria-label":o,"aria-disabled":d||void 0,className:qe("ob-horario",m),children:(0,Ee.jsx)(T,{a:b,n:y,step:u,min:Math.min(ot-u,Math.max(u,l)),max:ot-u,muda:w,disabled:d,texto:E=>Ua(Fi(E),p),hora:E=>Ua(Fi(E),p,!0),pontas:[["a",n??x("aui.range.start"),s],["b",r??x("aui.range.end"),c]]})})}var Sa=F(le(),1);var wa=F(U(),1),c0=(e,t,a)=>{let i=[...e],[o]=i.splice(t,1);return i.splice(a,0,o),i};function l0(e,t,a){let i=([n,r])=>n+r/2,o=i(e[t])+a;return e.filter((n,r)=>r!==t&&(r<t?i(n)<=o:i(n)<o)).length}function Ml({items:e,onChange:t,label:a,disabled:i=!1,className:o,...n}){re();let[r,s]=(0,Sa.useState)(null),[c,u]=(0,Sa.useState)(0),[l,d]=(0,Sa.useState)(""),p=(0,Sa.useRef)(null),m=(0,Sa.useRef)(null),f=(0,Sa.useRef)(null),g=(0,Sa.useRef)(null),h=()=>[...p.current.children],b=r===null?-1:e.findIndex(N=>N.id===r),y=b<0?-1:l0(m.current.caixas,b,c),T=()=>{let N=p.current.getBoundingClientRect().top;f.current=new Map(h().map(M=>[M.dataset.id,M.getBoundingClientRect().top-N]))};(0,Sa.useLayoutEffect)(()=>{let N=f.current;if(f.current=null,!N)return;let M=p.current.getBoundingClientRect().top;if(g.current!==null&&(h().find(A=>A.dataset.id===g.current)?.querySelector("button").focus({preventScroll:!0}),g.current=null),!fe())for(let A of h()){let I=N.get(A.dataset.id)-(A.getBoundingClientRect().top-M);Math.abs(I)>.5&&A.animate?.([{translate:`0 ${I}px`},{translate:"0 0"}],{duration:320,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}});let w=(N,M)=>{let A=e.findIndex(I=>I.id===N);M<0||M>=e.length||A<0||(T(),g.current=String(N),M!==A&&(t?.(c0(e,A,M).map(I=>I.id)),d(x("aui.order.at",{name:e[A].label,place:M+1,total:e.length}))))},E=N=>()=>{r!==null&&(N&&b>=0?w(r,y):T(),s(null),u(0))},L=(N,M)=>i?{disabled:!0}:{onPointerDown:A=>{A.button||(A.preventDefault(),A.currentTarget.focus({preventScroll:!0}),A.currentTarget.setPointerCapture(A.pointerId),m.current={y:A.clientY,caixas:h().map(I=>[I.offsetTop,I.offsetHeight])},s(N.id),u(0))},onPointerMove:A=>{if(r===N.id){let I=m.current.caixas,[k,v]=I[b],[S,O]=I[I.length-1];u(lt(A.clientY-m.current.y,-k-14,S+O-k-v+14))}},onPointerUp:E(!0),onPointerCancel:E(!1),onKeyDown:A=>{if(A.key==="Escape")return E(!1)();let I={ArrowUp:M-1,ArrowDown:M+1,Home:0,End:e.length-1}[A.key];I!==void 0&&(A.preventDefault(),r===null&&w(N.id,I))}},_=b<0?0:m.current.caixas[b][1]+(m.current.caixas.length>1?m.current.caixas[1][0]-m.current.caixas[0][0]-m.current.caixas[0][1]:0);return(0,wa.jsxs)("div",{...n,className:qe("ob-ordena",o),children:[(0,wa.jsx)("ol",{ref:p,role:"list","aria-label":a,"data-arrasta":r!==null||void 0,children:e.map((N,M)=>{let A=r===N.id,I=b<0||A?0:M>b&&M<=y?-1:M<b&&M>=y?1:0,k=A?y:M+I;return(0,wa.jsxs)("li",{"data-id":N.id,"data-pega":A||void 0,style:b<0?void 0:{transform:`translateY(${A?c:I*_}px)`},children:[(0,wa.jsx)("b",{className:"ob-ordena__lugar ob-num","data-um":k===0||void 0,children:x("aui.order.place",{n:k+1})}),(0,wa.jsxs)("span",{className:"ob-ordena__texto",children:[(0,wa.jsx)("b",{children:N.label}),N.detail&&(0,wa.jsx)("small",{children:N.detail})]}),(0,wa.jsx)("button",{type:"button",className:"ob-ordena__alca","aria-label":x("aui.order.move",{name:N.label,place:M+1}),...L(N,M),children:(0,wa.jsx)(ue,{nome:"grip",size:20})})]},N.id)})}),(0,wa.jsx)("span",{className:"ob-sr",role:"status",children:l})]})}var ut=F(le(),1);var me=F(le(),1);var Z=F(U(),1),$l=F(le(),1),Yo=(...e)=>e.filter(Boolean).join(" "),Hi=({nome:e,size:t=16,grosso:a=1.9})=>(0,Z.jsx)("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:a,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:ct[e]()}),u0=["byte","kilobyte","megabyte","gigabyte","terabyte"],Pl=e=>Math.min(4,Math.floor(Math.log10(Math.max(1,e))/3+1e-9)),Il=(e,t)=>t>1&&e/1e3**t<100?1:0,mr=e=>{let t=Pl(e);return ye(e/1e3**t,{style:"unit",unit:u0[t],unitDisplay:t?"short":"long",maximumFractionDigits:Il(e,t)})},d0=(e,t)=>{let a=Pl(t),i=Il(t,a);return ye(e/1e3**a,{minimumFractionDigits:i,maximumFractionDigits:i})},p0=(e,t)=>{try{return new Intl.NumberFormat(Ke(),{style:"unit",unit:t,unitDisplay:"narrow"}).formatToParts(e).filter(a=>a.type!=="literal").map(a=>a.value).join("\xA0")}catch{return`${e}`}},m0=e=>{let t=e>=60,a=t?Math.round(e/60):e;return x("aui.file.left",{count:a,time:p0(a,t?"minute":"second")})},f0=e=>{let t=e.lastIndexOf(".");return t>0&&e.length-t<=6?[e.slice(0,t),e.slice(t)]:[e,""]},Dl=e=>(e??"").split(",").map(t=>t.trim().toLowerCase()).filter(Boolean);function h0({name:e,type:t=""},a){let i=Dl(a),o=e.toLowerCase(),n=t.toLowerCase();return!i.length||i.some(r=>r==="*/*"?!0:r.startsWith(".")?o.endsWith(r):r.endsWith("/*")?n?n.startsWith(r.slice(0,-1)):Xo(e)+"/*"===r:n===r)}var Cl={"image/*":"aui.file.images","video/*":"aui.file.videos","audio/*":"aui.file.audio"};function Bl(e){let t=[...new Set(Dl(e).filter(a=>a!=="*/*").map(a=>Cl[a]?x(Cl[a]):a.replace(/^\.|^.*\//,"").toUpperCase()))];try{return new Intl.ListFormat(Ke(),{type:"disjunction"}).format(t)}catch{return t.join(", ")}}function g0(e,t,a){if(e.length>1)return x("aui.file.rejected",{count:e.length});let[{file:i,reason:o}]=e;return o==="type"?x("aui.file.badType",{name:i.name,types:Bl(t)}):o==="size"?x("aui.file.tooBig",{name:i.name,size:mr(a)}):x("aui.file.onlyOne")}var lo=(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)("path",{d:"M13.500 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.500z"}),(0,Z.jsx)("path",{d:"M13.500 3v3.500a2 2 0 0 0 2 2H19"})]}),b0={image:(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)("rect",{x:"3",y:"4.500",width:"18",height:"15",rx:"2.500"}),(0,Z.jsx)("circle",{cx:"8.300",cy:"9.500",r:"1.500"}),(0,Z.jsx)("path",{d:"m3.500 17.500 4.700-4.200 3.200 2.800 4.300-4.600 5 5"})]}),video:(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)("rect",{x:"3",y:"4.500",width:"18",height:"15",rx:"2.500"}),(0,Z.jsx)("path",{d:"M10 9v6l5-3z"})]}),audio:(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)("circle",{cx:"6.500",cy:"17.500",r:"2.500"}),(0,Z.jsx)("circle",{cx:"17",cy:"15.500",r:"2.500"}),(0,Z.jsx)("path",{d:"M9 17.500V6l10.500-2.200v11.700"})]}),pdf:(0,Z.jsxs)(Z.Fragment,{children:[lo,(0,Z.jsx)("path",{d:"M8.300 17.800c2.500-1 4-3.900 4-5.800 0-1.300-1.500-1.300-1.500 0 0 2.100 2.200 4.200 4.900 4.200"})]}),text:(0,Z.jsxs)(Z.Fragment,{children:[lo,(0,Z.jsx)("path",{d:"M9 12.500h6M9 16.500h4"})]}),sheet:(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2.500"}),(0,Z.jsx)("path",{d:"M3 9.300h18M3 14.700h18M9.500 9.300V20"})]}),slides:(0,Z.jsx)(Z.Fragment,{children:(0,Z.jsx)("path",{d:"M3 4h18M4.500 4v10a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V4M12 16v4.500M8.500 20.500h7M9 12v-1.500M12 12V8M15 12V9.500"})}),zip:(0,Z.jsxs)(Z.Fragment,{children:[lo,(0,Z.jsx)("path",{d:"M9.500 5.800v.400M9.500 9.300v.400"}),(0,Z.jsx)("rect",{x:"7.800",y:"12.700",width:"3.400",height:"5",rx:"1.200"})]}),code:(0,Z.jsxs)(Z.Fragment,{children:[lo,(0,Z.jsx)("path",{d:"m10 12-2 2.300 2 2.300M14 12l2 2.300-2 2.300"})]}),key:ct.key(),file:lo},El=Object.fromEntries(Object.entries({image:"png jpg jpeg gif webp avif heic heif svg bmp tif tiff ico psd ai raw dng",video:"mp4 mov m4v avi mkv webm mpg mpeg wmv",audio:"mp3 wav m4a aac ogg oga flac aiff opus wma",pdf:"pdf",text:"txt md rtf doc docx odt pages epub",sheet:"xls xlsx xlsm ods csv tsv numbers",slides:"ppt pptx odp key",zip:"zip rar 7z tar gz tgz bz2 xz",code:"js mjs ts jsx tsx json html htm css xml yml yaml toml sql py go rb php java kt swift c h cpp cs rs sh",key:"pem crt cer der p12 pfx p8 pub ppk"}).flatMap(([e,t])=>t.split(" ").map(a=>[a,e]))),Xo=(e,t="")=>{let a=e.slice(e.lastIndexOf(".")+1).toLowerCase(),i=t.split("/")[0];return e.includes(".")&&Object.hasOwn(El,a)&&El[a]||(["image","video","audio","text"].includes(i)?i:"file")},lr=144,Tl=new WeakMap,Al=Promise.resolve(),v0=e=>new Promise((t,a)=>{let i=new FileReader;i.onerror=a,i.onload=()=>{let o=new Image;o.onload=()=>t(o),o.onerror=a,o.src=i.result},i.readAsDataURL(e)}),Fl=e=>createImageBitmap(e).catch(()=>v0(e));async function x0(e,t){let a=await Fl(e),{width:i,height:o}=a,n=lr/Math.min(i,o),r=document.createElement("canvas"),s=r.getContext("2d");return r.width=Math.min(i*n,lr*1.5),r.height=Math.min(o*n,lr*1.5),t.w=i,t.h=o,s.imageSmoothingQuality="high",s.drawImage(a,(r.width-i*n)/2,(r.height-o*n)/2,i*n,o*n),a.close?.(),r}function Hl(e){let t=Tl.get(e);return t||(Tl.set(e,t={pronta:null}),t.espera=Al=Al.then(()=>x0(e,t)).then(a=>{t.pronta=a},()=>{})),t}function Zo({nome:e,file:t,src:a,size:i=26,aoVer:o}){let n=Xo(e,t?.type),r=!a&&n==="image"&&typeof Blob<"u"&&t instanceof Blob?t:null,s=(0,me.useRef)(null),c=(0,me.useRef)(null),[u,l]=(0,me.useState)(null),[d,p]=(0,me.useState)(null);return(0,me.useLayoutEffect)(()=>{if(!r)return;let m=!0,f=Hl(r),g=h=>{let b=s.current;!m||!b||!f.pronta||(b.width=f.pronta.width,b.height=f.pronta.height,b.getContext("2d").drawImage(f.pronta,0,0),l(r),o?.(r),h&&!fe()&&b.animate([{opacity:0},{opacity:1}],{duration:200,easing:"ease"}))};return f.pronta?g(!1):f.espera.then(()=>g(!0)),()=>{m=!1}},[r]),(0,me.useEffect)(()=>{let m=c.current;m?.complete&&!m.naturalWidth&&m.getAttribute("src")&&m.decode?.().catch(()=>p(a))},[a]),a&&d!==a?(0,Z.jsx)("img",{ref:c,src:a,alt:"",onError:()=>p(a)}):(0,Z.jsxs)(Z.Fragment,{children:[!(r&&u===r)&&(0,Z.jsx)("svg",{width:i,height:i,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.75,strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","data-familia":n,children:b0[n]}),r&&(0,Z.jsx)("canvas",{ref:s,hidden:u!==r})]})}var y0=140,_0=6,ur=16,dr=e=>Array.from(e.dataTransfer?.types??[]).includes("Files"),Ol=(e,t,a)=>Math.max(t,Math.min(a,e));function w0(e,t){let[a,i]=(0,me.useState)(null),o=(0,me.useRef)({x:0,vx:0});return(0,me.useEffect)(()=>{let n,r=()=>{clearTimeout(n),i(null)},s=u=>{if(!dr(u))return;!u.defaultPrevented&&!u.target.closest?.("input, textarea, [contenteditable]")&&(u.preventDefault(),u.dataTransfer.dropEffect="none");let l=e.current;if(!l||t)return;let d=l.getBoundingClientRect(),{clientX:p,clientY:m}=u,f=o.current;o.current={x:p,vx:f.vx*.7+(p-f.x)*.3};let g=l.contains(u.target),h=Math.hypot(Math.max(d.left-p,0,p-d.right),Math.max(d.top-m,0,m-d.bottom)),b=p-(d.left+d.width/2),y=m-(d.top+d.height/2),T=Math.hypot(b,y)||1,w=Math.min(1,T/60)*_0;l.style.setProperty("--puxa-x",(b/T*w).toFixed(1)+"px"),l.style.setProperty("--puxa-y",(y/T*w).toFixed(1)+"px"),i(g?"sobre":h<y0?"perto":null),clearTimeout(n),n=setTimeout(r,700)},c=u=>{u.relatedTarget||r()};return addEventListener("dragover",s),addEventListener("dragleave",c),addEventListener("drop",r),addEventListener("dragend",r),()=>{r(),removeEventListener("dragover",s),removeEventListener("dragleave",c),removeEventListener("drop",r),removeEventListener("dragend",r)}},[t]),[t?null:a,o]}function k0({file:e,x:t,y:a,giro:i,ordem:o,aoChegar:n}){let r=(0,me.useRef)(null);return(0,me.useLayoutEffect)(()=>{let s=r.current,c=s.parentElement.querySelector(".ob-solta__disco"),u=s.parentElement.getBoundingClientRect(),l=c.getBoundingClientRect(),d=(h,b)=>`translate(${h}px, ${b}px)`,p=l.left-u.left+l.width/2,m=l.top-u.top+l.height/2,f=s.animate([{transform:`${d(t,a)} rotate(${i}deg) scale(0.9)`,opacity:0},{transform:`${d(t,a-8)} rotate(${i}deg) scale(1)`,opacity:1,offset:.22,easing:"cubic-bezier(0.5, 0, 0.3, 1)"},{transform:`${d(p,m)} rotate(${-i/3}deg) scale(0.42)`,opacity:1,offset:.86},{transform:`${d(p,m)} rotate(0deg) scale(0.2)`,opacity:0}],{duration:520,delay:o*70,fill:"both"}),g=setTimeout(n,1200);return f.onfinish=n,()=>{clearTimeout(g),f.onfinish=null,f.cancel()}},[]),(0,Z.jsx)("span",{ref:r,className:"ob-solta__voo","aria-hidden":"true",children:(0,Z.jsx)(Zo,{nome:e.name,file:e,size:30})})}var N0=320;function fr({onFiles:e,onReject:t,accept:a,maxSize:i,multiple:o=!0,disabled:n=!1,label:r,activeLabel:s,hint:c,error:u,name:l,className:d,style:p,"aria-label":m}){re();let f=(0,me.useId)(),g=(0,me.useRef)(null),h=(0,me.useRef)(null),[b,y]=w0(g,n),[T,w]=(0,me.useState)([]),[E,L]=(0,me.useState)(!1),[_,N]=(0,me.useState)(null),M=(0,me.useRef)(0),A=u||_&&g0(_,a,i)||null,[I,k]=(0,me.useState)(A);A&&A!==I&&k(A),(0,me.useEffect)(()=>{if(A||!I)return;let P=setTimeout(()=>k(null),N0);return()=>clearTimeout(P)},[A,I]),(0,me.useEffect)(()=>{if(!E)return;let P=setTimeout(()=>L(!1),220);return()=>clearTimeout(P)},[E]);let v=(P,D)=>{if(!P.length||n)return;let B=[],q=[];for(let V of P){let j=h0(V,a)?i!=null&&V.size>i?"size":!o&&B.length?"count":null:"type";j?q.push({file:V,reason:j}):B.push(V)}if(N(q.length?q:null),q.length&&t?.(q),!!B.length){if(D&&!fe()){let V=g.current.getBoundingClientRect(),j=Ol(y.current.vx*1.2,-ur,ur)||ur/2;w(H=>[...H,...B.slice(0,3).map(($,Y)=>({key:++M.current,file:$,ordem:Y,giro:j+Y*9,x:D.x-V.left+Y*14,y:D.y-V.top-Y*6}))])}else L(!0);e?.(B)}},S=P=>{w(D=>D.filter(B=>B.key!==P)),L(!0)},O=[a&&Bl(a),i!=null&&x("aui.file.upTo",{size:mr(i)})].filter(Boolean).join(" \xB7 "),C=c??O.charAt(0).toUpperCase()+O.slice(1);return(0,Z.jsxs)("div",{ref:g,className:Yo("ob-solta",d),style:p,"data-onde":b??void 0,"data-engole":E||void 0,"data-invalid":A?!0:void 0,"data-disabled":n||void 0,onDragOver:P=>{dr(P)&&(P.preventDefault(),P.dataTransfer.dropEffect=n?"none":"copy")},onDrop:P=>{dr(P)&&(P.preventDefault(),v([...P.dataTransfer.files],{x:P.clientX,y:P.clientY}))},children:[(0,Z.jsxs)("button",{type:"button",className:"ob-solta__area",disabled:n,"aria-label":m,"aria-describedby":Yo(C&&f+"-dica",A&&f+"-aviso")||void 0,onClick:()=>h.current.click(),children:[(0,Z.jsx)("span",{className:"ob-solta__disco",children:(0,Z.jsx)(Hi,{nome:"share",size:22})}),(0,Z.jsxs)("span",{className:"ob-solta__nome",children:[(0,Z.jsx)("span",{"data-vez":"parado",children:r??(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)("span",{className:"ob-solta__mouse",children:[x("aui.file.drop"),(0,Z.jsxs)("span",{className:"ob-oculto",children:[" ",x("aui.file.orPick")]})]}),(0,Z.jsx)("span",{className:"ob-solta__toque",children:x("aui.file.pick")})]})}),(0,Z.jsx)("span",{"data-vez":"sobre","aria-hidden":"true",children:s??x("aui.file.release")})]}),C&&(0,Z.jsx)("span",{id:f+"-dica",className:"ob-solta__dica",children:C})]}),(0,Z.jsx)("input",{ref:h,type:"file",hidden:!0,tabIndex:-1,"aria-hidden":"true",name:l,accept:a,multiple:o,disabled:n,onChange:P=>{v([...P.target.files]),l||(P.target.value="")}}),(0,Z.jsx)("div",{className:"ob-solta__gaveta",role:"alert",children:(0,Z.jsx)("div",{children:(A??I)&&(0,Z.jsx)("p",{id:f+"-aviso",children:A??I})})}),T.map(P=>(0,$l.createElement)(k0,{...P,key:P.key,aoChegar:()=>S(P.key)}))]})}var Sl=2e5,M0=2400,C0=/\.(txt|md|csv|tsv|log)$/i;function E0(e,t,a){let i=Xo(e,t?.type),o=typeof Blob<"u"&&t instanceof Blob;return(a?i==="image"||i==="file"&&!o:i==="image"&&o)?"imagem":!o||i==="key"?null:i==="code"||C0.test(e)||i==="text"&&t.type==="text/plain"?"texto":["pdf","video","audio"].includes(i)?"aba":null}var Ll={pdf:"application/pdf",mp4:"video/mp4",m4v:"video/mp4",mov:"video/quicktime",webm:"video/webm",mp3:"audio/mpeg",m4a:"audio/mp4",wav:"audio/wav",ogg:"audio/ogg",flac:"audio/flac",aac:"audio/aac"};function T0(e,t){let a=Xo(e,t.type),i=/^(video|audio)\/[\w.+-]+$/.test(t.type)?t.type:null,o=URL.createObjectURL(new Blob([t],{type:a==="pdf"?Ll.pdf:Ll[e.split(".").pop().toLowerCase()]??i??"application/octet-stream"}));open(o,"_blank","noopener"),setTimeout(()=>URL.revokeObjectURL(o),6e4)}function A0({file:e,nome:t}){let a=(0,me.useRef)(null);return(0,me.useLayoutEffect)(()=>{let i=a.current,o=Hl(e),n=/svg/.test(e.type)||/\.svg$/i.test(t),r=Math.min(n?9:1,(n?1200:M0)/Math.max(o.w,o.h)),s=!0;return i.width=Math.max(1,o.w*r),i.height=Math.max(1,o.h*r),Fl(e).then(c=>{if(s){let u=i.getContext("2d");u.imageSmoothingQuality="high",u.drawImage(c,0,0,i.width,i.height),fe()||i.animate([{opacity:0},{opacity:1}],{duration:200,easing:"ease"})}c.close?.()},()=>{}),()=>{s=!1}},[e]),(0,Z.jsx)("canvas",{ref:a,role:"img","aria-label":t})}function S0({file:e,nome:t}){let[a,i]=(0,me.useState)("");return(0,me.useEffect)(()=>{let o=!0;return e.slice(0,Sl).text().then(n=>{o&&i(e.size>Sl?n+"\u2026":n)},()=>{}),()=>{o=!1}},[e]),(0,Z.jsx)("pre",{tabIndex:0,role:"region","aria-label":t,children:a})}function L0(e,t,a){let i=(0,me.useRef)(null),[o,n]=(0,me.useState)(null);return(0,me.useEffect)(()=>{if(!a||!(e>=0)||!t){i.current=null,n(null);return}let r=performance.now(),s=i.current;if(!s||e<s.loaded){i.current={agora:r,loaded:e},n(null);return}let c=(r-s.agora)/1e3,u=e-s.loaded;e>=t?n(null):c>.5&&u>0&&n(Math.ceil((t-e)/(u/c)))},[e,t,a]),o}var R0=110;function z0({parte:e,nome:t}){let a=(0,me.useRef)(null),i=(0,me.useRef)(null),o=e==null,n=e??0,[r]=(0,me.useState)(()=>({pos:n,alvo:n,quadro:0}));(0,me.useLayoutEffect)(()=>{let c=a.current,u=i.current=aa([c],()=>({comprimento:c.clientWidth,alto:c.clientHeight,grosso:4,borda:c.clientHeight/2}),{direto:!0}),l=new ResizeObserver(()=>u.desenha());return l.observe(c),()=>{cancelAnimationFrame(r.quadro),r.quadro=0,l.disconnect(),u.fim(),i.current=null}},[r]),(0,me.useLayoutEffect)(()=>{if(r.alvo=n,(o||fe())&&(r.pos=n),o||r.pos===n){cancelAnimationFrame(r.quadro),r.quadro=0,i.current?.vai(o?"nada":n);return}if(r.quadro)return;let c,u=l=>{let d=c===void 0?16:Math.min(50,l-c),p=r.alvo-r.pos;c=l,r.pos=Math.abs(p)<.002?r.alvo:r.pos+p*(1-Math.exp(-d/R0)),i.current?.vai(r.pos),r.quadro=r.pos===r.alvo?0:requestAnimationFrame(u)};r.quadro=requestAnimationFrame(u)},[n,o,r]);let s=o?void 0:Math.round(e*100);return(0,Z.jsx)("div",{className:"ob-barra","data-espera":o||void 0,children:(0,Z.jsx)("div",{ref:a,className:"ob-barra__trilho",role:"progressbar","aria-label":t,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":s})})}var pr=({status:e,error:t,loaded:a,size:i})=>e??(t?"error":a==null||i!=null&&a>=i?"done":"uploading");function hr({name:e,file:t,size:a,loaded:i,status:o,error:n,src:r,secondsLeft:s,onOpen:c,onRemove:u,onRetry:l,className:d,style:p}){re();let m=pr({status:o,error:n,loaded:i,size:a}),f=m==="uploading",[g,h]=f0(e),b=L0(i,a,f),y=s??b,T=m==="waiting"?0:m==="done"?1:a>0&&i!=null?Ol(i/a,0,1):f?null:0,[w,E]=(0,me.useState)(null),[L,_]=(0,me.useState)(null),N=E0(e,t,r),M=c?()=>c():N==="aba"?()=>T0(e,t):N==="texto"||N==="imagem"&&(r||w===t)?()=>_(!0):null,[A,I]=(0,me.useState)(m),[k,v]=(0,me.useState)(!1);A!==m&&(I(m),v(!0));let S=a!=null&&mr(a),O={waiting:[S,x("aui.file.waiting")],uploading:[S&&i!=null?x("aui.file.sent",{sent:d0(Math.min(i,a),a),total:S}):S||x("aui.file.uploading"),y>0&&m0(y)],done:[S,(0,Z.jsxs)("span",{className:"ob-arquivo__feito",children:[(0,Z.jsx)(Hi,{nome:"check",size:12,grosso:2.6}),x("aui.file.done")]},"feito")],error:[(0,Z.jsx)("span",{className:"ob-arquivo__erro",children:n||x("aui.file.failed")},"erro")]}[m].filter(Boolean),C=(0,Z.jsxs)("span",{className:"ob-arquivo__troca",children:[(0,Z.jsx)(Hi,{nome:"x"}),(0,Z.jsx)(Hi,{nome:"check",grosso:2.4})]});return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)("div",{className:Yo("ob-arquivo",d),style:p,role:"group","aria-label":e,"data-estado":m,children:[M&&(0,Z.jsx)("button",{type:"button",className:"ob-arquivo__abre","aria-label":x("aui.file.open",{name:e}),"aria-haspopup":c||N==="aba"?void 0:"dialog",onClick:M}),(0,Z.jsx)("span",{className:"ob-arquivo__marca","aria-hidden":"true",children:(0,Z.jsx)(Zo,{nome:e,file:t,src:r,aoVer:E})}),(0,Z.jsxs)("div",{className:"ob-arquivo__texto",children:[(0,Z.jsxs)("p",{className:"ob-arquivo__nome",children:[(0,Z.jsx)("span",{children:g}),(0,Z.jsx)("span",{children:h}),T!=null&&m!=="error"&&(0,Z.jsx)("span",{className:"ob-arquivo__parte","aria-hidden":"true",children:ye(T,{style:"percent",maximumFractionDigits:0})})]}),(0,Z.jsx)("p",{className:"ob-arquivo__meta","data-entra":k||void 0,children:O.flatMap((P,D)=>D?[" \xB7 ",P]:[P])},m),(0,Z.jsx)("div",{className:"ob-arquivo__barra","aria-hidden":f?void 0:!0,children:(0,Z.jsx)(z0,{parte:T,nome:e})})]}),(0,Z.jsxs)("div",{className:"ob-arquivo__acoes",children:[m==="error"&&l&&(0,Z.jsx)(ht,{icon:(0,Z.jsx)(Hi,{nome:"refresh"}),label:x("aui.file.retry",{name:e}),onClick:()=>l()}),u?(0,Z.jsx)(ht,{className:"ob-arquivo__botao",icon:C,label:x(f||m==="waiting"?"aui.file.cancel":"aui.file.remove",{name:e}),onClick:()=>u()}):(0,Z.jsx)("span",{className:"ob-arquivo__botao ob-arquivo__selo","aria-hidden":"true",children:C})]})]}),L!=null&&(0,Z.jsx)(Gi,{className:"ob-visor",size:"lg",open:L,onOpenChange:_,title:e,description:S||void 0,children:N==="texto"?(0,Z.jsx)(S0,{file:t,nome:e}):r?(0,Z.jsx)("img",{src:r,alt:e}):N==="imagem"&&(0,Z.jsx)(A0,{file:t,nome:e})})]})}var Rl="cubic-bezier(0.22, 1, 0.36, 1)",P0=[];function I0({sai:e,pronta:t,aoSair:a,children:i}){let o=(0,me.useRef)(null),n=(r,s)=>({marginBottom:-(r.offsetHeight+parseFloat(getComputedStyle(r).marginTop))+"px",opacity:0,transform:s});return(0,me.useLayoutEffect)(()=>{t.current&&!fe()&&o.current.animate([n(o.current,"translateY(-10px) scale(0.97)"),{}],{duration:420,easing:Rl})},[]),(0,me.useLayoutEffect)(()=>{let r=o.current;if(!e)return;if(r.contains(document.activeElement)){let u=l=>{let d=r[l];for(;d&&d.inert;)d=d[l];return d?.querySelector(".ob-arquivo__acoes button")};(u("nextElementSibling")??u("previousElementSibling")??r.closest(".ob-envio").querySelector(".ob-solta__area"))?.focus({preventScroll:!0})}if(r.inert=!0,fe())return a();let s=r.animate([{},{opacity:0,transform:`translateX(${Gt()?-28:28}px)`,offset:.45},n(r,`translateX(${Gt()?-28:28}px)`)],{duration:380,easing:Rl,fill:"forwards"}),c=setTimeout(a,900);return s.onfinish=a,()=>{clearTimeout(c),s.onfinish=null,s.cancel(),r.inert=!1}},[e]),(0,Z.jsx)("li",{ref:o,children:i})}function zl(e,t){let a=t.map(o=>({file:o,sai:!1})),i=o=>a.findIndex(n=>n.file.id===o);return e.forEach(({file:o},n)=>{i(o.id)<0&&a.splice(n?i(e[n-1].file.id)+1:0,0,{file:o,sai:!0})}),a}function ql({files:e=P0,onAdd:t,onReject:a,onOpen:i,onRemove:o,onRetry:n,title:r,description:s,label:c,hint:u,accept:l,maxSize:d,multiple:p=!0,disabled:m,error:f,onDone:g,done:h=!1,doneLabel:b,doneMessage:y,className:T,style:w,"aria-label":E}){re();let L=(0,me.useId)(),_=(0,me.useRef)(!1),N=(0,me.useRef)(null),[M,A]=(0,me.useState)(""),[I,k]=(0,me.useState)(e),[v,S]=(0,me.useState)(()=>zl([],e));I!==e&&(k(e),S(zl(v,e))),(0,me.useEffect)(()=>{_.current=!0},[]),(0,me.useEffect)(()=>{let D=new Map(e.map(V=>[V.id,pr(V)])),B=N.current;if(N.current=D,!B)return;let q=e.filter(V=>B.has(V.id)&&B.get(V.id)!==D.get(V.id)).map(V=>({done:`${x("aui.file.done")}: ${V.name}`,error:`${V.name}: ${V.error||x("aui.file.failed")}`})[D.get(V.id)]).filter(Boolean);q.length&&A(q.join(". "))},[e]);let O=r===void 0?x("aui.file.title"):r,C=e.some(D=>["waiting","uploading"].includes(pr(D))),P=s===void 0?e.length?x("aui.file.count",{count:e.length}):x("aui.file.help"):s;return(0,Z.jsxs)("section",{className:Yo("ob-envio",T),style:w,"aria-labelledby":E||O==null?void 0:L,"aria-label":E,children:[O!=null&&(0,Z.jsx)("h2",{id:L,className:"ob-envio__titulo",children:O}),P!=null&&(0,Z.jsx)("p",{className:"ob-envio__apoio","aria-live":"polite",children:P}),(0,Z.jsx)(fr,{onFiles:t,onReject:a,accept:l,maxSize:d,multiple:p,disabled:m,label:c,hint:u,error:f}),(0,Z.jsx)("ul",{className:"ob-envio__lista",children:v.map(({file:{id:D,...B},sai:q})=>(0,Z.jsx)(I0,{sai:q,pronta:_,aoSair:()=>S(V=>V.filter(j=>!(j.sai&&j.file.id===D))),children:(0,Z.jsx)(hr,{...B,onOpen:i&&(()=>i(D)),onRemove:o&&(()=>o(D)),onRetry:n&&(()=>n(D))})},D))}),(0,Z.jsx)("span",{className:"ob-oculto",role:"status",children:M}),g&&(0,Z.jsx)(Ve,{className:"ob-envio__fim",variant:"primary",size:"lg",disabled:C||m,"data-feito":h||void 0,"aria-disabled":h||void 0,icon:h?(0,Z.jsx)(Hi,{nome:"check",grosso:2.4}):void 0,onClick:()=>{h||g()},children:h?y??x("aui.file.allDone"):b??x("aui.file.finish")})]})}var J=F(U(),1),D0=({cima:e})=>(0,J.jsx)("span",{className:"ob-post__seta","data-cima":e||void 0,children:(0,J.jsx)(ue,{nome:"chevron-down",size:16})});function B0({fotos:e}){let[t,a]=(0,ut.useState)(0),[i,o]=(0,ut.useState)(!1),n=e.length,r=e[Math.min(t,n-1)],s=c=>a(u=>(u+c+n)%n);return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)("div",{className:"ob-fotos","data-quantas":Math.min(n,4),role:"group","aria-label":x("aui.post.photos",{count:n}),children:e.slice(0,4).map((c,u)=>(0,J.jsxs)("button",{type:"button","aria-haspopup":"dialog","aria-label":x("aui.post.photoOpen",{n:u+1,total:n,name:c.alt}),onClick:()=>{a(u),o(!0)},children:[(0,J.jsx)("img",{src:c.src,alt:"",loading:"lazy",draggable:!1}),u===3&&n>4&&(0,J.jsxs)("b",{children:["+",ye(n-4)]})]},c.src))}),(0,J.jsx)(Gi,{open:i,onOpenChange:o,size:"lg",title:n>1?x("aui.post.photo",{n:t+1,total:n}):r.alt,description:n>1?r.alt:void 0,children:(0,J.jsxs)("div",{className:"ob-fotos__visor",onKeyDown:c=>{let u={ArrowLeft:-1,ArrowRight:1}[c.key];u&&n>1&&(c.preventDefault(),s(u))},children:[(0,J.jsx)("img",{src:r.src,alt:r.alt},r.src),n>1&&(0,J.jsxs)("div",{className:"ob-fotos__pe",children:[(0,J.jsx)(ht,{icon:(0,J.jsx)(ue,{nome:"back"}),label:x("aui.post.photoPrev"),onClick:()=>s(-1)}),(0,J.jsx)("span",{"aria-hidden":"true",children:e.map((c,u)=>(0,J.jsx)("i",{"data-uso":u===t||void 0},c.src))}),(0,J.jsx)(ht,{className:"ob-fotos__adiante",icon:(0,J.jsx)(ue,{nome:"back"}),label:x("aui.post.photoNext"),onClick:()=>s(1)})]})]})})]})}function F0({arquivos:e,onOpen:t}){return(0,J.jsx)("ul",{className:"ob-post__arquivos",role:"list",children:e.map(a=>{let i=(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)("span",{className:"ob-arquivo__marca","aria-hidden":"true",children:(0,J.jsx)(Zo,{nome:a.name})}),(0,J.jsxs)("span",{className:"ob-linhao__texto",children:[(0,J.jsx)("b",{children:a.name}),a.detail&&(0,J.jsx)("small",{children:a.detail})]}),(0,J.jsx)(ue,{nome:"open"})]}),o=x("aui.file.open",{name:a.name});return(0,J.jsx)("li",{children:a.href?(0,J.jsx)("a",{className:"ob-linhao",href:a.href,target:"_blank",rel:"noreferrer","aria-label":o,children:i}):(0,J.jsx)("button",{type:"button",className:"ob-linhao","aria-label":o,onClick:()=>t?.(a),children:i})},a.id??a.name)})})}function H0({titulo:e,alvo:t,limite:a,onEnvia:i,onCancela:o}){let[n,r]=(0,ut.useState)(""),[s,c]=(0,ut.useState)(!1),[u,l]=(0,ut.useState)(!1),d=(0,ut.useRef)(null),p=n.trim().length>0&&!s,m=a-[...n].length;(0,ut.useEffect)(()=>{t&&d.current.focus()},[t?.id]);let f=()=>{o(),d.current.focus({preventScroll:!0})},g=async()=>{if(p){l(!1),c(!0);try{await i(n.trim()),r("")}catch{l(!0)}finally{c(!1),d.current?.focus({preventScroll:!0})}}};return(0,J.jsxs)("div",{className:"ob-escreve",children:[t&&(0,J.jsxs)("div",{className:"ob-escreve__para",children:[(0,J.jsx)(ue,{nome:"reply"}),(0,J.jsx)("span",{role:"status",children:Qa("aui.post.replyingTo",{name:(0,J.jsx)("b",{children:t.author})})}),(0,J.jsx)(ht,{icon:(0,J.jsx)(ue,{nome:"x",size:16}),size:"sm",label:x("aui.post.cancelReply"),onClick:f})]},t.id),(0,J.jsx)("span",{className:"ob-sr",role:"status",children:u?x("aui.post.failed"):""}),(0,J.jsx)(Ja,{erro:u?x("aui.post.failed"):null,children:(0,J.jsxs)("form",{className:"ob-escreve__campo",onSubmit:h=>{h.preventDefault(),g()},children:[(0,J.jsxs)("label",{children:[(0,J.jsx)("textarea",{ref:d,rows:1,value:n,readOnly:s,placeholder:x(t?"aui.post.writeReply":"aui.post.write"),"aria-label":t?x("aui.post.replyTo",{name:t.author}):x("aui.post.commentOn",{title:e}),enterKeyHint:"send",onChange:h=>{l(!1),r([...h.target.value].slice(0,a).join(""))},onKeyDown:h=>{h.key==="Escape"&&t&&(h.preventDefault(),f()),h.key==="Enter"&&!h.shiftKey&&!h.nativeEvent.isComposing&&(h.preventDefault(),g())}}),m<=40&&(0,J.jsx)("small",{className:"ob-num",role:"status",children:ye(m)})]}),(0,J.jsx)("button",{type:"submit",className:"ob-pede__envia","aria-label":x(t?"aui.post.sendReply":"aui.post.send"),"aria-disabled":!p||void 0,children:(0,J.jsx)(ue,{nome:"arrow-right"})})]})})]})}function O0(e){let t=new Map(e.map(o=>[o.id,o])),a=o=>{let n=new Set;for(;o.replyTo!=null&&t.has(o.replyTo)&&!n.has(o.id);)n.add(o.id),o=t.get(o.replyTo);return o.replyTo!=null&&!t.has(o.replyTo)?o.replyTo:o.id},i=new Map;for(let o of e){let n=a(o);i.has(n)||i.set(n,{id:n,dono:t.get(n),respostas:[]}),n!==o.id&&i.get(n).respostas.push(o)}return[...i.values()].filter(o=>o.respostas.length||o.dono&&!o.dono.deleted)}function q0({titulo:e,comentarios:t,limite:a,onComment:i,onDelete:o,apaga:n}){let[r,s]=(0,ut.useState)(null),[c,u]=(0,ut.useState)([]),l=(0,ut.useId)(),d=new Map(t.map(h=>[h.id,h])),p=d.get(r)&&!d.get(r).deleted&&!n.fora(r)?d.get(r):null,m=O0(t),f=h=>u(b=>b.includes(h)?b.filter(y=>y!==h):[...b,h]),g=(h,b)=>{let y=b?b.respostas.filter(M=>!n.fora(M.id)).length:0,T=b&&c.includes(b.id),w=!h||h.deleted,E=y>0&&(T?x("aui.post.hideReplies",{count:y}):x("aui.post.showReplies",{count:y})),L=y>0&&(0,J.jsx)(Ve,{size:"sm",variant:"secondary",iconRight:(0,J.jsx)(D0,{cima:T}),"aria-expanded":T,"aria-controls":l+b.id,"aria-label":w?E:`${E}: ${h.author}`,onClick:()=>f(b.id),children:E});if(w)return(0,J.jsx)("li",{className:"ob-comenta__um","data-morto":"",children:(0,J.jsxs)("div",{children:[x("aui.post.deleted"),L&&(0,J.jsx)("div",{className:"ob-comenta__faz",children:L})]})},b.id);let _=p?.id===h.id,N=h.replyTo!=null&&d.get(h.replyTo);return n.linha(h.id)??(0,J.jsxs)("li",{className:"ob-comenta__um","data-alvo":_||void 0,children:[(0,J.jsx)(Ui,{name:h.author,src:h.picture,size:32,"aria-hidden":"true"}),(0,J.jsxs)("div",{children:[(0,J.jsxs)("p",{children:[(0,J.jsx)("b",{children:h.author})," ",h.detail&&(0,J.jsx)("small",{children:h.detail})]}),N&&(0,J.jsx)("small",{children:x("aui.post.inReplyTo",{name:N.author})}),(0,J.jsx)("p",{children:h.text}),(i||L)&&(0,J.jsxs)("div",{className:"ob-comenta__faz",children:[i&&(0,J.jsx)(Ve,{size:"sm",variant:"secondary","aria-label":x("aui.post.replyTo",{name:h.author}),"aria-pressed":_,onClick:()=>s(_?null:h.id),children:x("aui.post.reply")}),L]})]}),h.mine&&o&&(0,J.jsx)(ht,{icon:(0,J.jsx)(ue,{nome:"trash",size:16}),size:"sm",label:x("aui.post.delete"),onClick:()=>n.apaga(h.id,x("aui.post.deleted"),()=>o(h.id))})]},h.id)};return(0,J.jsxs)("div",{className:"ob-comenta",children:[m.length?(0,J.jsx)("ul",{role:"list",children:m.map(h=>(0,J.jsxs)(ut.Fragment,{children:[g(h.dono,h),h.respostas.length>0&&(0,J.jsx)("li",{className:"ob-comenta__fio","data-abre":c.includes(h.id)||void 0,children:(0,J.jsx)(so,{aberto:c.includes(h.id),id:l+h.id,children:(0,J.jsx)("ul",{role:"list",children:h.respostas.map(b=>g(b))})})})]},h.id))}):(0,J.jsx)("p",{className:"ob-comenta__vazio",children:x("aui.post.noComments")}),i&&(0,J.jsx)(H0,{titulo:e,alvo:p,limite:a,onCancela:()=>s(null),onEnvia:async h=>{if(await i(h,p?.id),p){let b=m.find(y=>y.id===p.id||y.respostas.some(T=>T.id===p.id))?.id;u(y=>b==null||y.includes(b)?y:[...y,b])}s(null)}})]})}function Wl({author:e,picture:t,icon:a="people",date:i,pinned:o=!1,title:n,when:r,text:s,photos:c=[],files:u=[],onOpenFile:l,likes:d=0,liked:p,defaultLiked:m=!1,onLike:f,comments:g,onComment:h,onDeleteComment:b,maxLength:y=300,link:T,defaultOpen:w=!1,titleAs:E="h3",className:L,..._}){re();let[N,M]=jt(p,m,f),[A]=(0,ut.useState)(N),[I,k]=(0,ut.useState)(w),[v,S]=(0,ut.useState)(null),O=(0,ut.useRef)(0),C=(0,ut.useId)(),P=Uo();(0,ut.useEffect)(()=>()=>clearTimeout(O.current),[]);let D=d+(p===void 0?Number(N)-Number(A):0),B=(g??[]).filter(j=>!j.deleted&&!P.fora(j.id)).length,q=async()=>{let j=!0;try{await navigator.clipboard.writeText(T)}catch{j=!1}S(j),clearTimeout(O.current),O.current=setTimeout(()=>S(null),2200)},V=v===null?"":x(v?"aui.post.linkCopied":"aui.post.linkFailed");return(0,J.jsxs)("article",{..._,"aria-labelledby":C+"t",className:qe("ob-post",L),children:[(0,J.jsxs)("div",{className:"ob-post__autor",children:[t?(0,J.jsx)(Ui,{name:e,src:t,size:40,"aria-hidden":"true"}):(0,J.jsx)("span",{className:"ob-linhao__marca",children:(0,J.jsx)(ue,{nome:a,size:20})}),(0,J.jsxs)("span",{className:"ob-linhao__texto",children:[(0,J.jsx)("b",{children:e}),i&&(0,J.jsx)("small",{children:i})]}),o&&(0,J.jsx)(Pa,{tone:"info",children:x("aui.post.pinned")})]}),(0,J.jsx)(E,{id:C+"t",children:n}),r&&(0,J.jsxs)("p",{className:"ob-post__quando",children:[(0,J.jsx)(ue,{nome:"clock",size:20}),(0,J.jsxs)("span",{children:[(0,J.jsx)("b",{children:r.title}),r.detail&&(0,J.jsx)("small",{children:r.detail})]})]}),s&&(0,J.jsx)("div",{className:"ob-post__texto",children:s}),c.length>0&&(0,J.jsx)(B0,{fotos:c}),u.length>0&&(0,J.jsx)(F0,{arquivos:u,onOpen:l}),(0,J.jsxs)("div",{className:"ob-post__reage",children:[(f||p!==void 0)&&(0,J.jsxs)("button",{type:"button",className:"ob-post__gosta","aria-pressed":N,"aria-label":x("aui.post.like",{count:D}),onClick:()=>M(!N),children:[(0,J.jsx)(ue,{nome:"heart",size:20}),(0,J.jsx)(Ka,{v:D,chave:ye(D)})]}),g&&(0,J.jsxs)("button",{type:"button","aria-expanded":I,"aria-controls":C,"aria-label":x("aui.post.comments",{count:B}),onClick:()=>k(!I),children:[(0,J.jsx)(ue,{nome:"comment",size:20}),(0,J.jsx)(Ka,{v:B,chave:ye(B)})]}),T&&(0,J.jsxs)("button",{type:"button",className:"ob-post__leva","aria-label":x("aui.post.copyLink"),"data-feito":v||void 0,onClick:q,children:[V&&(0,J.jsx)("span",{children:V}),(0,J.jsx)(ue,{nome:v?"check":"share",size:20})]})]}),(0,J.jsx)("span",{className:"ob-sr",role:"status",children:V}),g&&(0,J.jsx)(so,{aberto:I,id:C,className:"ob-post__conversa",children:(0,J.jsx)(q0,{titulo:n,comentarios:g,limite:y,onComment:h,onDelete:b,apaga:P})})]})}var Qo=F(le(),1);var mt=F(U(),1);function Vl({state:e="scanning",stream:t,children:a,hint:i,foundText:o,onType:n,typeLabel:r,onSettings:s,blockedTitle:c,blockedText:u,className:l,...d}){re();let p=(0,Qo.useRef)(null),m=e==="found";(0,Qo.useEffect)(()=>{let g=p.current;if(g)return g.srcObject=t??null,()=>{g.srcObject=null}},[t,e==="blocked"]);let f=n&&(0,mt.jsx)(Ve,{size:e==="blocked"?"md":"sm",variant:"secondary",onClick:n,children:r??x("aui.scan.type")});return e==="blocked"?(0,mt.jsxs)("div",{...d,className:qe("ob-leitor",l),"data-estado":e,children:[(0,mt.jsx)("span",{className:"ob-prazo__icone",children:(0,mt.jsx)(ue,{nome:"camera",size:28})}),(0,mt.jsx)("h3",{children:c??x("aui.scan.blocked")}),(0,mt.jsx)("p",{children:u??x(n?"aui.scan.blockedType":"aui.scan.blockedText")}),(s||n)&&(0,mt.jsxs)("div",{className:"ob-leitor__pe",children:[s&&(0,mt.jsx)(Ve,{onClick:s,children:x("aui.scan.settings")}),f]})]}):(0,mt.jsxs)("div",{...d,className:qe("ob-leitor",l),"data-estado":e,children:[(0,mt.jsxs)("div",{className:"ob-leitor__janela",children:[(0,mt.jsx)("div",{className:"ob-leitor__camera","aria-hidden":"true",children:a??(0,mt.jsx)("video",{ref:p,autoPlay:!0,muted:!0,playsInline:!0,tabIndex:-1})}),m?(0,mt.jsx)("span",{className:"ob-leitor__ok",children:(0,mt.jsx)(ue,{nome:"check",size:30})}):(0,mt.jsx)("span",{className:"ob-leitor__varre","aria-hidden":"true",children:(0,mt.jsx)("i",{})})]}),(0,mt.jsx)("p",{role:"status",children:m?(0,mt.jsx)("b",{children:o??x("aui.scan.found")}):i??x("aui.scan.hint")}),f&&(0,mt.jsx)("div",{className:"ob-leitor__pe",children:f})]})}var Mt=F(le(),1);var oe=F(U(),1),jl={graphite:(0,oe.jsxs)(oe.Fragment,{children:[(0,oe.jsx)("circle",{cx:"60",cy:"220",r:"150"}),(0,oe.jsx)("circle",{cx:"60",cy:"220",r:"96"})]}),copper:(0,oe.jsx)("path",{d:"M150 0H340V214H236L150 107Z"}),blue:(0,oe.jsxs)(oe.Fragment,{children:[(0,oe.jsx)("circle",{cx:"292",cy:"26",r:"132"}),(0,oe.jsx)("circle",{cx:"292",cy:"26",r:"84"})]}),green:(0,oe.jsxs)(oe.Fragment,{children:[(0,oe.jsx)("path",{d:"M0 150C80 96 150 214 234 146S330 96 340 104V214H0Z"}),(0,oe.jsx)("path",{d:"M0 184C90 138 160 236 246 178S330 140 340 146V214H0Z"})]}),purple:(0,oe.jsxs)(oe.Fragment,{children:[(0,oe.jsx)("path",{d:"M196 0H282L160 214H74Z"}),(0,oe.jsx)("path",{d:"M306 0H340V92L270 214H184Z"})]})},$0=()=>(0,oe.jsxs)("svg",{className:"ob-cartao__chip",viewBox:"0 0 40 30","aria-hidden":"true",children:[(0,oe.jsx)("rect",{width:"40",height:"30",rx:"6"}),(0,oe.jsx)("path",{d:"M0 10.500h12.500M0 19.500h12.500M27.500 10.500H40M27.500 19.500H40M20 0v7M20 23v7M12.500 7h15v16h-15Z"})]}),W0=()=>(0,oe.jsx)("svg",{className:"ob-cartao__ondas",viewBox:"0 0 20 24","aria-hidden":"true",children:(0,oe.jsx)("path",{d:"M3 8.500a7 7 0 0 1 0 7M8 5.500a13 13 0 0 1 0 13M13 2.500a19 19 0 0 1 0 19"})}),V0=({c:e})=>(0,oe.jsxs)(oe.Fragment,{children:[(0,oe.jsx)("svg",{className:"ob-cartao__arte",viewBox:"0 0 340 214",preserveAspectRatio:"none","aria-hidden":"true",children:jl[e.color]??jl.blue}),(0,oe.jsx)("i",{className:"ob-cartao__brilho","aria-hidden":"true"}),(0,oe.jsxs)("span",{className:"ob-cartao__alto",children:[(0,oe.jsx)("b",{children:e.name}),(0,oe.jsxs)("span",{className:"ob-cartao__lado",children:[e.kind&&(0,oe.jsx)("small",{children:e.kind}),(0,oe.jsxs)("small",{className:"ob-num","aria-hidden":"true",children:["\u2022\u2022\u2022\u2022 ",e.last4]})]})]}),(0,oe.jsx)("span",{className:"ob-cartao__meio",children:e.chip!==!1&&(0,oe.jsxs)(oe.Fragment,{children:[(0,oe.jsx)($0,{}),(0,oe.jsx)(W0,{})]})}),(0,oe.jsxs)("span",{className:"ob-cartao__pe",children:[(0,oe.jsxs)("span",{children:[(0,oe.jsxs)("span",{className:"ob-cartao__numero ob-num",children:[(0,oe.jsx)("i",{"aria-hidden":"true",children:"\u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 "}),(0,oe.jsxs)("span",{className:"ob-sr",children:[x("aui.wallet.ending")," "]}),e.last4]}),(e.holder||e.expires)&&(0,oe.jsxs)("span",{className:"ob-cartao__dono",children:[e.holder&&(0,oe.jsx)("small",{children:e.holder}),e.expires&&(0,oe.jsxs)("small",{className:"ob-num",children:[(0,oe.jsxs)("span",{className:"ob-sr",children:[x("aui.wallet.expires")," "]}),e.expires]})]})]}),e.brand&&(0,oe.jsx)("span",{className:"ob-cartao__marca",children:e.brand})]})]});function Ul({c:e,atual:t,...a}){return(0,oe.jsx)("button",{type:"button",...a,className:"ob-cartao","data-cor":e.color??"blue","aria-pressed":t,children:(0,oe.jsx)(V0,{c:e})})}function j0({c:e,currency:t}){let a=(0,Mt.useRef)(null),{amount:i,limit:o,note:n,label:r}=e.bill,s=it(o)&&o>0,c=s?lt(i/o,0,1):0,u=(d,p)=>ye(d,{style:"currency",currency:t,minimumFractionDigits:p,maximumFractionDigits:p});Za(a,c,d=>({comprimento:d.clientWidth,alto:d.clientHeight,grosso:4,borda:d.clientHeight/2}));let l=ye(s?i/o:0,{style:"percent",maximumFractionDigits:0});return(0,oe.jsxs)("div",{className:"ob-fatura",children:[(0,oe.jsxs)("div",{children:[(0,oe.jsx)("small",{children:r??x("aui.wallet.bill")}),(0,oe.jsx)("strong",{className:"ob-num",children:u(i)}),n&&(0,oe.jsx)("small",{children:n})]}),(0,oe.jsx)("span",{ref:a,className:"ob-fatura__sulco","aria-hidden":"true",hidden:!s}),s&&(0,oe.jsxs)("div",{className:"ob-fatura__pe",children:[(0,oe.jsx)("small",{children:x("aui.wallet.used",{percent:l})}),(0,oe.jsx)("small",{className:"ob-num",children:x("aui.wallet.free",{amount:u(Math.max(0,o-i),0)})})]})]})}function U0(e,t){let a=Math.abs(e),i=e<0?-1:1,o=Math.min(a,1);return{zIndex:100-Math.round(a*10),transform:t?`translateX(${e*104}%)`:`perspective(1000px) translateX(${i*(o*62+Math.max(0,a-1)*17)}%) translateY(${o*6}px) rotateY(${-i*o*50}deg) scale(${1-o*.14})`}}var K0=.48;function Kl(e,t,a,i,o,n=1){for(;a>0;a-=.008){let r=Math.min(a,.008);e[1]+=((t-e[0])*i-e[1]*o)/n*r,e[0]+=e[1]*r}}function G0({ativa:e,children:t}){let a=(0,Mt.useRef)(null),i=(0,Mt.useRef)(null),o=(0,Mt.useRef)({quadro:0,v:{x:[0,0],y:[0,0],l:[0,0],gx:[0,0],gy:[0,0]},alvo:{}}),n=s=>{let c=o.current;if(c.alvo=s,c.quadro||!s.l&&!Object.values(c.v).some(([d,p])=>d||p))return;let u=0,l=d=>{let p=Math.min(.05,u?(d-u)/1e3:.016),m=i.current;if(u=d,!m){c.quadro=0;return}let f=!1;for(let w in c.v){let E=c.v[w],L=c.alvo[w]??0;Kl(E,L,p,240,22,.8),Math.abs(E[1])>.004||Math.abs(L-E[0])>.002?f=!0:(E[0]=L,E[1]=0)}let{x:g,y:h,l:b,gx:y,gy:T}=c.v;m.style.transform=`perspective(900px) rotateX(${g[0]}deg) rotateY(${h[0]}deg) scale(${1+b[0]*.02})`,m.style.setProperty("--gx",y[0]+"%"),m.style.setProperty("--gy",T[0]+"%"),m.style.setProperty("--gl",lt(b[0],0,1)),c.quadro=f?requestAnimationFrame(l):0};c.quadro=requestAnimationFrame(l)};return(0,Mt.useEffect)(()=>{e||n({})},[e]),(0,Mt.useEffect)(()=>{let s=o.current;return()=>{cancelAnimationFrame(s.quadro),s.quadro=0}},[]),(0,oe.jsx)("span",{ref:a,className:"ob-carteira__inclina",onPointerMove:s=>{if(!e||s.pointerType!=="mouse"||s.buttons||fe())return n({});let c=a.current.getBoundingClientRect(),u=lt((s.clientX-c.left)/c.width*2-1,-1,1),l=lt((s.clientY-c.top)/c.height*2-1,-1,1);n({x:-l*10,y:u*10,l:1,gx:u*35,gy:l*35})},onPointerLeave:()=>n({}),children:(0,oe.jsx)("span",{ref:i,children:t})})}function Y0({cards:e,i:t,escolhe:a,label:i,painel:o}){let n=e.length-1,[r,s]=(0,Mt.useState)(t),[c,u]=(0,Mt.useState)(!1),l=(0,Mt.useRef)(null),d=(0,Mt.useRef)({pos:t,m:[t,0],alvo:t,quadro:0,pega:null}).current;(0,Mt.useEffect)(()=>u(fe()),[]);let p=E=>{d.m[0]=E,s(E)},m=()=>l.current.querySelector(".ob-carteira__capa").offsetWidth*K0,f=()=>{cancelAnimationFrame(d.quadro),d.quadro=0},g=E=>{if(d.alvo=E,f(),fe()||document.hidden)return d.m[1]=0,p(E);let L=0,_=N=>{Kl(d.m,E,Math.min(.05,L?(N-L)/1e3:.016),180,26),L=N,Math.abs(E-d.m[0])<.001&&Math.abs(d.m[1])<.01?(d.m=[E,0],d.quadro=0):d.quadro=requestAnimationFrame(_),s(d.m[0])};d.quadro=requestAnimationFrame(_)};(0,Mt.useEffect)(()=>{d.alvo!==t&&g(t)},[t]);let h=E=>{let L=lt(E,0,n);g(L),a(L)},b=(0,Mt.useRef)(h);(0,Mt.useEffect)(()=>{b.current=h});let y=Wo({anda:(E,L,_)=>{let N=d.pega??(d.pega=(f(),{pos:d.m[0],x:_.clientX,t:_.timeStamp,v:0})),M=_.timeStamp-N.t;M>0&&(N.v=.6*((_.clientX-N.x)/M)+.4*N.v,N.x=_.clientX,N.t=_.timeStamp);let A=N.pos-E/m();p(A<0?A/3:A>n?n+(A-n)/3:A)},fim:(E,L)=>{let _=d.pega;if(d.pega=null,!E||!_)return;let N=L.timeStamp-_.t>80?0:_.v;d.m[1]=-N*1e3/m(),h(N<-.3?Math.ceil(d.m[0]):N>.3?Math.floor(d.m[0]):Math.round(d.m[0]))}});(0,Mt.useEffect)(()=>{let E=l.current,L=0,_=N=>{Math.abs(N.deltaX)<=Math.abs(N.deltaY)||N.ctrlKey||(N.preventDefault(),f(),d.m[1]=0,p(lt(d.m[0]+N.deltaX/m(),0,n)),clearTimeout(L),L=setTimeout(()=>b.current(Math.round(d.m[0])),120))};return E.addEventListener("wheel",_,{passive:!1}),()=>{E.removeEventListener("wheel",_),clearTimeout(L),f()}},[n]);let T=E=>{let L={ArrowLeft:t-1,ArrowRight:t+1,Home:0,End:n}[E.key];if(L===void 0)return;E.preventDefault();let _=lt(L,0,n);h(_),E.currentTarget.querySelectorAll("button")[_]?.focus({preventScroll:!0})},w=lt(r,0,n);return(0,oe.jsxs)(oe.Fragment,{children:[(0,oe.jsx)("div",{className:"ob-carteira__fila",ref:l,role:"group","aria-label":i,...y,onKeyDown:T,children:e.map((E,L)=>(0,oe.jsx)("div",{className:"ob-carteira__capa",style:U0(L-r,c),children:(0,oe.jsx)(G0,{ativa:L===t,children:(0,oe.jsx)(Ul,{c:E,atual:L===t,tabIndex:L===t?0:-1,onClick:()=>h(L)})})},E.id))}),n>0&&(0,oe.jsx)("div",{className:"ob-carteira__pontos","aria-hidden":"true",children:e.map((E,L)=>{let _=Math.max(0,1-Math.abs(L-w));return(0,oe.jsx)("button",{type:"button",tabIndex:-1,onClick:()=>h(L),children:(0,oe.jsx)("i",{style:{width:6+12*_,opacity:.35+.65*_}})},E.id)})}),(0,oe.jsx)("div",{className:"ob-carteira__folhas",children:e.map((E,L)=>{let _=Math.abs(L-w)<1;return(0,oe.jsx)("div",{style:c?{visibility:L===t?"visible":"hidden"}:{transform:`translateX(${(L-w)*100}%)`,visibility:_?"visible":"hidden"},children:o(E)},E.id)})})]})}function X0({cards:e,i:t,escolhe:a,label:i,painel:o}){let[n,r]=(0,Mt.useState)(()=>e.map(l=>l.id)),s=e[t].id,c=e.map(l=>l.id),u=[...n.filter(l=>l!==s&&c.includes(l)),...c.filter(l=>l!==s&&!n.includes(l)),s];return u.join()!==n.join()&&r(u),(0,oe.jsxs)(oe.Fragment,{children:[(0,oe.jsx)("div",{className:"ob-carteira__pilha",role:"group","aria-label":i,style:{"--quantos":e.length-1},children:e.map((l,d)=>{let p=u.indexOf(l.id);return(0,oe.jsx)(Ul,{c:l,atual:d===t,style:{"--l":p,zIndex:p},onClick:()=>a(d)},l.id)})}),(0,oe.jsx)("div",{className:"ob-carteira__folha",children:o(e[t])},s)]})}function Gl({cards:e,value:t,defaultValue:a,onChange:i,variant:o="queue",currency:n,label:r,detail:s,className:c,...u}){re();let[l,d]=jt(t,a??e[0]?.id,i),p=Math.max(0,e.findIndex(g=>g.id===l)),m=o==="stack"?X0:Y0;if(!e.length)return null;let f=g=>s?s(g):g.bill&&(0,oe.jsx)(j0,{c:g,currency:n});return(0,oe.jsx)("div",{...u,className:qe("ob-carteira",c),children:(0,oe.jsx)(m,{cards:e,i:p,escolhe:g=>d(e[g].id),label:r??x("aui.wallet.cards"),painel:f})})}var Yl=F(le(),1);var we=F(U(),1),Xl=["purple","amber","teal","red"],gr=Xl.length;function Z0(e,t){let a=e.map(n=>({...n,value:it(n.value)&&n.value>0?n.value:0})),i=(n,r)=>({...n,cor:`var(--color-${n.color??Xl[r]})`});if(a.length<=gr)return a.map(i);let o=a.slice(gr);return[...a.slice(0,gr).map(i),{id:"outros",label:t,icon:"more",value:o.reduce((n,r)=>n+r.value,0),cor:"var(--color-muted)"}]}function Q0(e){let t=l=>l.reduce((d,p)=>d+p,0),a=t(e),i=[];if(!a)return e.map(()=>[0,0,0,0]);let o=e[0]/a,n=a-e[0],r=n?e[1]/n:0,s=e.slice(2),c=t(s);i.push([0,0,o,1]),e.length>1&&i.push([o,0,1-o,c?r:1]);let u=o;for(let l of s){let d=c?(1-o)*l/c:0;i.push([u,r,d,1-r]),u+=d}return i}function J0(e){let t=e.reduce((u,l)=>u+l,0)||1,a=e.map((u,l)=>({r:104*Math.sqrt(u/t),x:[112,226,196,84,150][l],y:[112,92,196,212,40][l]}));for(let u=0;u<260;u++){for(let l of a)l.x+=(150-l.x)*.02,l.y+=(128-l.y)*.02;for(let l=0;l<a.length;l++)for(let d=l+1;d<a.length;d++){let p=a[l],m=a[d],f=m.x-p.x,g=m.y-p.y,h=Math.hypot(f,g)||1,b=(p.r+m.r+9-h)/2;b>0&&(p.x-=f/h*b,p.y-=g/h*b,m.x+=f/h*b,m.y+=g/h*b)}}let i=u=>[Math.min(...a.map(l=>l[u]-l.r)),Math.max(...a.map(l=>l[u]+l.r))],[o,n]=i("x"),[r,s]=i("y"),c=Math.min(1,300/(n-o),256/(s-r));return a.map(u=>({r:u.r*c,x:150+(u.x-(o+n)/2)*c,y:128+(u.y-(r+s)/2)*c}))}var eh=e=>Math.round(e*100)/100,bi=e=>eh(e*100)+"%";function th({l:e,i:t,escolhe:a,parte:i,format:o}){let n=e.filter(c=>c.value>0).length,r=e[t],s=0;return(0,we.jsxs)(we.Fragment,{children:[(0,we.jsxs)("div",{className:"ob-rosca",children:[(0,we.jsx)("svg",{viewBox:"0 0 200 200","aria-hidden":"true",children:e.map((c,u)=>{let l=i(c),d=s,p=u===t,m=n>1?p?.062:.046:0;return s+=l,l>0&&(0,we.jsx)("circle",{cx:"100",cy:"100",r:"78",pathLength:"1","data-uso":p||void 0,style:{stroke:c.cor},strokeDasharray:`${Math.max(.004,l-m).toFixed(4)} 2`,strokeDashoffset:(-d-m/2).toFixed(4),onClick:()=>a(u)},c.id)})}),(0,we.jsxs)("span",{className:"ob-rosca__meio","aria-hidden":"true",style:{"--c":r.cor},children:[(0,we.jsx)(ue,{nome:r.icon,size:22}),(0,we.jsx)("b",{children:r.label},r.id),(0,we.jsx)("strong",{className:"ob-num",children:ye(i(r),{style:"percent",maximumFractionDigits:0})}),(0,we.jsx)("small",{className:"ob-num",children:o(r.value)})]})]}),(0,we.jsxs)("ul",{className:"ob-parte__lista",role:"list",children:[(0,we.jsx)(Bi,{como:"li"}),e.map((c,u)=>(0,we.jsx)("li",{children:(0,we.jsxs)("button",{type:"button","data-uso":u===t||void 0,"aria-pressed":u===t,onClick:()=>a(u),children:[(0,we.jsx)("i",{style:{background:c.cor},"aria-hidden":"true"}),(0,we.jsx)("span",{children:c.label}),(0,we.jsx)("span",{className:"ob-sr",children:ye(i(c),{style:"percent",maximumFractionDigits:0})}),(0,we.jsx)("b",{className:"ob-num",children:o(c.value)})]})},c.id))]})]})}function ah({l:e,i:t,escolhe:a,parte:i,format:o,total:n,tipo:r}){let s=e.map(p=>p.value),c=s.join(),u=(0,Yl.useMemo)(()=>r==="blocks"?Q0(s):J0(s),[c,r]),l=p=>ye(i(p),{style:"percent",maximumFractionDigits:0}),d=e[t];return(0,we.jsxs)(we.Fragment,{children:[(0,we.jsx)("div",{className:r==="blocks"?"ob-blocos":"ob-bolhas",children:e.map((p,m)=>{if(!p.value)return null;let f=u[m],g=r==="blocks"?{left:bi(f[0]),top:bi(f[1]),width:bi(f[2]),height:bi(f[3])}:{left:bi(f.x/300),top:bi(f.y/256),width:bi(f.r*2/300)};return(0,we.jsx)("button",{type:"button","aria-pressed":m===t,"aria-label":`${p.label}, ${o(p.value)}, ${l(p)}`,title:p.label,onClick:()=>a(m),style:{...g,"--c":p.cor},"data-miuda":(r==="blocks"?f[2]<.2||f[3]<.3:f.r<34)||void 0,children:r==="blocks"?(0,we.jsxs)("span",{children:[(0,we.jsxs)("span",{className:"ob-blocos__alto",children:[(0,we.jsx)(ue,{nome:p.icon,size:20}),m===t&&(0,we.jsx)(ue,{nome:"check"})]}),(0,we.jsxs)("span",{children:[(0,we.jsx)("b",{className:"ob-num",children:l(p)}),(0,we.jsx)("small",{children:p.label})]})]}):(0,we.jsxs)(we.Fragment,{children:[(0,we.jsx)(ue,{nome:p.icon,size:f.r>44?22:18}),(0,we.jsx)("b",{className:"ob-num",children:l(p)})]})},p.id)})}),(0,we.jsxs)("p",{className:"ob-parte__diz",role:"status",children:[(0,we.jsx)("i",{style:{background:d.cor},"aria-hidden":"true"}),(0,we.jsx)("b",{children:d.label}),": ",x("aui.share.of",{amount:o(d.value),total:o(n)})]})]})}function Zl({parts:e,variant:t="ring",value:a,defaultValue:i,onChange:o,label:n,format:r=ia,className:s,...c}){re();let u=Z0(e,x("aui.share.others")),l=u.reduce((h,b)=>h+b.value,0),[d,p]=jt(a,i,o),m=u.findIndex(h=>h.id===d),f=Math.max(0,m),g={l:u,i:f,format:r,parte:h=>l?h.value/l:0,escolhe:h=>p(u[h].id)};return(0,we.jsx)("div",{...c,role:"group","aria-label":n,className:qe("ob-parte",s),children:l?t==="ring"?(0,we.jsx)(th,{...g}):(0,we.jsx)(ah,{...g,total:l,tipo:t}):(0,we.jsx)("p",{className:"ob-parte__diz",children:x("aui.trend.empty")})})}var Ql=F(le(),1);var ge=F(U(),1),ih=(e,t)=>{let a=t;return e.map(i=>{let o=i.opening??a;return a=o+i.in-i.out,o})};function oh({x:e,format:t}){let a=e.in-e.out,i=e.name??e.label,o=e.in>0&&ye(Math.abs(a)/e.in,{style:"percent",maximumFractionDigits:0});return(0,ge.jsxs)("div",{className:"ob-saldo",children:[(0,ge.jsxs)("div",{className:"ob-saldo__alto","data-falta":a<0||void 0,children:[(0,ge.jsx)("small",{children:x(a<0?"aui.flow.short":a>0?"aui.flow.left":"aui.flow.even",{name:i})}),(0,ge.jsx)("strong",{children:(0,ge.jsx)(Ka,{v:a,chave:t(Math.abs(a))})}),(0,ge.jsx)("small",{className:"ob-num",children:o&&a!==0?x(a<0?"aui.flow.shortPart":"aui.flow.leftPart",{percent:o}):"\xA0"})]}),(0,ge.jsx)("dl",{children:[["in",e.in],["out",e.out]].map(([n,r])=>(0,ge.jsxs)("div",{"data-lado":n,children:[(0,ge.jsxs)("dt",{children:[(0,ge.jsx)("i",{"aria-hidden":"true"}),x("aui.flow."+n)]}),(0,ge.jsx)("dd",{children:(0,ge.jsx)(Ka,{v:r,chave:t(r)})})]},n))})]})}function nh({periods:e,i:t,escolhe:a,format:i,espelho:o}){let n=(0,Ql.useRef)(null),r=e.length-1,s=Math.max(1e-9,...e.flatMap(l=>[l.in,l.out])),c=l=>{if(!l.buttons)return;let d=n.current.getBoundingClientRect();a(lt(Math.floor((l.clientX-d.left)/d.width*e.length),0,r))},u=l=>{let d={ArrowLeft:t-1,ArrowRight:t+1,Home:0,End:r}[l.key];if(d===void 0)return;l.preventDefault();let p=lt(d,0,r);a(p),n.current.querySelectorAll("button")[p].focus({preventScroll:!0})};return(0,ge.jsxs)(ge.Fragment,{children:[(0,ge.jsx)(oh,{x:e[t],format:i}),(0,ge.jsxs)("div",{className:"ob-balanco__colunas","data-espelho":o||void 0,ref:n,role:"group","aria-label":x("aui.flow.periods"),style:{"--quantos":e.length},onPointerMove:c,onKeyDown:u,children:[(0,ge.jsx)(Bi,{}),e.map((l,d)=>{let p=l.in-l.out,m=l.name??l.label;return(0,ge.jsxs)("button",{type:"button","data-uso":d===t||void 0,"aria-pressed":d===t,tabIndex:d===t?0:-1,"aria-label":`${m}: ${x("aui.flow.in")} ${i(l.in)}, ${x("aui.flow.out")} ${i(l.out)}. ${x(p<0?"aui.flow.short":p>0?"aui.flow.left":"aui.flow.even",{name:m})}${p?": "+i(Math.abs(p)):""}`,onClick:()=>a(d),children:[(0,ge.jsxs)("span",{className:"ob-balanco__par",children:[(0,ge.jsx)("i",{"data-lado":"in",style:{"--v":l.in/s}}),(0,ge.jsx)("i",{"data-lado":"out",style:{"--v":l.out/s}}),o&&(0,ge.jsx)("em",{style:{"--s":p/s}})]}),(0,ge.jsx)("small",{children:l.label})]},l.id??l.label)})]}),o&&(0,ge.jsxs)("p",{className:"ob-balanco__chave",children:[(0,ge.jsx)("em",{"aria-hidden":"true"}),x("aui.flow.balance")]})]})}function rh({periods:e,i:t,escolhe:a,format:i,curto:o,opening:n}){let r=e[t],s=e.length-1,c=ih(e,n)[t],u=c+r.in,l=u-r.out,d=r.name??r.label,p=Math.min(0,c,l),m=Math.max(u,c,0),f=y=>(y-p)/(m-p||1)*100,g=[["had",0,c,c],["in",c,u,u],["out",u,l,l],["has",0,l,null]],h={had:c,in:r.in,out:r.out,has:l},b={in:"+",out:"\u2212"};return(0,ge.jsxs)(ge.Fragment,{children:[(0,ge.jsxs)("div",{className:"ob-balanco__mes",children:[(0,ge.jsx)(ht,{icon:(0,ge.jsx)(ue,{nome:"back"}),label:x("aui.flow.prev"),disabled:!t,onClick:()=>a(t-1)}),(0,ge.jsx)("b",{"aria-live":"polite",children:d}),(0,ge.jsx)(ht,{className:"ob-fotos__adiante",icon:(0,ge.jsx)(ue,{nome:"back"}),label:x("aui.flow.next"),disabled:t===s,onClick:()=>a(t+1)})]}),(0,ge.jsx)("div",{className:"ob-ponte",role:"img","aria-label":`${d}: ${g.map(([y])=>`${x("aui.flow."+y)} ${i(h[y])}`).join(", ")}`,children:g.map(([y,T,w,E])=>{let L=f(Math.min(T,w)),_=f(Math.max(T,w))-L;return(0,ge.jsxs)("div",{"data-lado":y,children:[(0,ge.jsxs)("span",{className:"ob-ponte__area",children:[(0,ge.jsxs)("b",{className:"ob-num",style:{bottom:`calc(${L+_}% + 7px)`},children:[b[y],o(h[y])]}),(0,ge.jsx)("i",{style:{bottom:L+"%",height:_+"%"}}),E!==null&&(0,ge.jsx)("u",{style:{bottom:f(E)+"%"}})]}),(0,ge.jsx)("small",{children:x("aui.flow."+y)})]},y)})}),(0,ge.jsx)("p",{className:"ob-parte__diz",role:"status",children:l===c?x("aui.flow.same"):Qa(l>c?"aui.flow.more":"aui.flow.less",{amount:(0,ge.jsx)("b",{children:i(Math.abs(l-c))})})})]})}function Jl({periods:e,variant:t="pairs",value:a,defaultValue:i,onChange:o,opening:n=0,label:r,format:s=ia,formatShort:c,className:u,...l}){re();let d=b=>b.id??b.label,[p,m]=jt(a,i,o),f=e.findIndex(b=>d(b)===p),g=f<0?e.length-1:f,h={periods:e,i:g,format:s,escolhe:b=>m(d(e[b]))};return(0,ge.jsx)("div",{...l,role:"group","aria-label":r,className:qe("ob-balanco",u),children:e.length?t==="bridge"?(0,ge.jsx)(rh,{...h,curto:c??s,opening:n}):(0,ge.jsx)(nh,{...h,espelho:t==="mirror"}):(0,ge.jsx)("p",{className:"ob-parte__diz",children:x("aui.trend.empty")})})}var qi=F(le(),1);var ka=F(U(),1),au=72,oi=35,Oi=80,uo=(e,t)=>`hsl(${e} ${au}% ${t}%)`;function Jo(e,t){let a=au/100*Math.min(t/100,1-t/100),i=o=>{let n=(o+e/30)%12;return Math.round(255*(t/100-a*Math.max(-1,Math.min(n-3,9-n,1)))).toString(16).padStart(2,"0")};return("#"+i(0)+i(8)+i(4)).toUpperCase()}function po(e){let t=/^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(e??"");if(!t)return null;let[a,i,o]=t.slice(1).map(u=>parseInt(u,16)/255),n=Math.max(a,i,o),r=Math.min(a,i,o),s=n-r,c=s?n===a?(i-o)/s%6:n===i?(o-a)/s+2:(a-i)/s+4:0;return{h:fi(Math.round(c*60),360),l:lt(Math.round((n+r)/2*100),oi,Oi)}}function sh(e){let t=/^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(e??"");if(!t)return!1;let[a,i,o]=t.slice(1).map(r=>parseInt(r,16)/255).map(r=>r<=.04045?r/12.92:((r+.055)/1.055)**2.4),n=.2126*a+.7152*i+.0722*o;return 1.05/(n+.05)>(n+.05)/.0617}var eu=(e,t)=>({onPointerDown:a=>{a.button||(a.preventDefault(),e.current=!0,a.currentTarget.setPointerCapture(a.pointerId),a.currentTarget.querySelector('[role="slider"]').focus({preventScroll:!0}),t(a))},onPointerMove:a=>{e.current&&t(a)},onPointerUp:()=>{e.current=!1},onPointerCancel:()=>{e.current=!1}}),tu=(e,t)=>{let a={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,PageUp:6,PageDown:-6}[e.key];a&&(e.preventDefault(),t(a))};function iu({value:e,defaultValue:t="#4BC87A",onChange:a,label:i,icon:o,disabled:n=!1,className:r,...s}){re();let[c,u]=jt(e,t,a),[l,d]=(0,qi.useState)(()=>po(c)??po("#4BC87A")),p=(c??"").toUpperCase(),m=(0,qi.useRef)(!1),f=(0,qi.useRef)(!1),[g,h]=(0,qi.useState)(p);g!==p&&(h(p),Jo(l.h,l.l)!==p&&d(po(c)??l));let{h:b,l:y}=l,T=b*Math.PI/180,w=x("aui.color.names").split(",")[Math.round(b/30)%12],E=k=>{let v={...l,...k};v.h===b&&v.l===y||(d(v),u(Jo(v.h,v.l)))},L=k=>{let v=k.currentTarget.getBoundingClientRect();E({h:fi(Math.round(Math.atan2(k.clientX-v.left-v.width/2,-(k.clientY-v.top-v.height/2))*180/Math.PI),360)})},_=k=>{let v=k.currentTarget.getBoundingClientRect();E({l:Math.round(oi+lt((k.clientX-v.left-16)/(v.width-32),0,1)*(Oi-oi))})},N={role:"slider",tabIndex:n?-1:0,"aria-disabled":n||void 0},M=k=>Math.round(k*100)/100,A=(y-oi)/(Oi-oi),I=Jo(b,y)===p||!po(c)?uo(b,y):c;return(0,ka.jsxs)("div",{...s,role:"group","aria-label":i??x("aui.color.label"),"aria-disabled":n||void 0,className:qe("ob-cor",r),children:[(0,ka.jsxs)("div",{className:"ob-cor__roda",...n?{}:eu(m,L),children:[(0,ka.jsx)("span",{className:"ob-cor__anel","aria-hidden":"true"}),(0,ka.jsx)("span",{className:"ob-cor__meio","data-branco":sh(po(c)?c:Jo(b,y))||void 0,style:{background:I},children:(0,ka.jsx)(ue,{nome:o,size:34})}),(0,ka.jsx)("span",{...N,className:"ob-cor__bola","aria-label":x("aui.color.hue"),"aria-valuemin":0,"aria-valuemax":359,"aria-valuenow":b,"aria-valuetext":`${w}, ${p}`,style:{left:M(50+42*Math.sin(T))+"%",top:M(50-42*Math.cos(T))+"%","--c":uo(b,y)},onKeyDown:k=>{n||tu(k,v=>E({h:fi(b+v*5,360)}))}})]}),(0,ka.jsxs)("div",{className:"ob-cor__faixa",...n?{}:eu(f,_),children:[(0,ka.jsx)("i",{style:{background:`linear-gradient(90deg, ${uo(b,oi)}, ${uo(b,Oi)})`},"aria-hidden":"true"}),(0,ka.jsx)("span",{...N,className:"ob-cor__bola","aria-label":x("aui.color.light"),"aria-valuemin":oi,"aria-valuemax":Oi,"aria-valuenow":y,"aria-valuetext":ye(y/100,{style:"percent"}),style:{left:`calc(16px + (100% - 32px) * ${M(A)})`,"--c":uo(b,y)},onKeyDown:k=>{n||tu(k,v=>E({l:lt(y+v*2,oi,Oi)}))}})]}),(0,ka.jsx)("b",{className:"ob-num","aria-hidden":"true",children:p})]})}var an=F(le(),1);var Na=F(le(),1);var Ma=270,Oa=-135,br=45,vr=120,ch=200,$i=(e,t,a)=>Math.min(a,Math.max(t,e)),xr=e=>{let[t,a=0]=String(e).split("e");return $i((t.split(".")[1]??"").length-a,0,12)};function en({value:e,defaultValue:t,onChange:a,min:i,max:o,step:n,format:r,salta:s,folga:c=0,recolhido:u=!1}){let l=o-i>0?o-i:0,d=n>0?n:1,p=Math.max(xr(d),xr(i)),m=Math.floor(l/d+1e-9),f=C=>+(i+$i(Math.round((C-i)/d)||0,0,m)*d).toFixed(p),g=r??(C=>ye(C,{minimumFractionDigits:xr(d),maximumFractionDigits:p})),h=C=>l?(C-i)/l:0,[b,y]=(0,Na.useState)(t??i),T=f(e!==void 0?e:b),w=u?0:h(T),E=(0,Na.useRef)(null),L=(0,Na.useRef)(null),_=(0,Na.useRef)(null),N=g(T),[M]=(0,Na.useState)(()=>({pos:w,alvo:w,quadro:0,ritmo:vr,dito:T,recolhido:u,inicio:{pos:w,texto:N}}));Object.assign(M,{campo:E,disco:L,atual:T,passo:d,escreve:g,passos:m,pontas:[g(i),g(f(o))],textoEm:C=>g(f(i+C*l))});let A=()=>{if(fe())return M.pos=M.alvo,M.desenha(1/0);if(M.quadro)return;let C,P=D=>{let B=C===void 0?16:Math.min(50,D-C),q=M.alvo-M.pos;C=D,M.pos=Math.abs(q)<8e-4?M.alvo:M.pos+q*(1-Math.exp(-B/M.ritmo));let V=M.desenha(B);M.quadro=M.pos===M.alvo&&!V?0:requestAnimationFrame(P)};M.quadro=requestAnimationFrame(P)};(0,Na.useLayoutEffect)(()=>{(T!==M.dito||u!==M.recolhido)&&(M.ritmo=vr,M.dito=T,M.recolhido=u),M.alvo=w,M.pos!==M.alvo?A():M.quadro||M.desenha(1/0)}),(0,Na.useEffect)(()=>()=>{cancelAnimationFrame(M.quadro),M.quadro=0},[M]);let I=(C,P)=>{let D=f(C);M.ritmo=P,D!==M.dito&&(M.dito=D,e===void 0&&y(D),a?.(D))};M.gira=(C,P)=>I(i+$i(C,0,1)*l,P);let k=C=>{let P=L.current.getBoundingClientRect(),D=C.clientX-P.left-P.width/2,B=C.clientY-P.top-P.height/2;return{a:Math.atan2(D,-B)*180/Math.PI,d:Math.hypot(D,B)*2/P.width}},v=C=>{if(C.button!==0||_.current||E.current.matches(":disabled"))return;let P=k(C);E.current.focus({preventScroll:!0});try{L.current.setPointerCapture(C.pointerId)}catch{}_.current={id:C.pointerId,a:P.a,bruto:h(T)},L.current.dataset.pega="",P.d>s&&Math.abs(P.a-Oa-h(T)*Ma)>=c&&M.gira(_.current.bruto=$i((P.a-Oa)/Ma,0,1),vr)},S=C=>{let P=_.current;if(!P||P.id!==C.pointerId)return;let D=k(C);if(D.d<.12){P.a=null;return}if(P.a!==null){let B=(D.a-P.a+540)%360-180;B&&M.gira(P.bruto=$i(P.bruto+B/Ma,-1/3,4/3),br)}P.a=D.a},O=C=>{_.current?.id===C.pointerId&&(_.current=null,delete L.current.dataset.pega)};return(0,Na.useEffect)(()=>{let C=L.current,P={t:-1/0,meu:!1,bruto:0},D=q=>{q.timeStamp-P.t>ch&&(P.meu=C.contains(q.target)?null:!1),P.t=q.timeStamp},B=q=>{if(P.meu===!1||q.ctrlKey||E.current.matches(":disabled"))return;let V=q.deltaMode===1?16:q.deltaMode===2?400:1,j=(Math.abs(q.deltaY)>=Math.abs(q.deltaX)?-q.deltaY:q.deltaX)*V;j&&(P.meu===null&&(P.bruto=M.alvo,P.meu=j>0?M.alvo<1:M.alvo>0,!P.meu)||(q.preventDefault(),P.bruto=$i(P.bruto+j/Math.min(2e3,Math.max(1,M.passos)*100),0,1),M.gira(P.bruto,br)))};return window.addEventListener("wheel",D,{capture:!0,passive:!0}),C.addEventListener("wheel",B,{passive:!1}),()=>{window.removeEventListener("wheel",D,{capture:!0}),C.removeEventListener("wheel",B)}},[M]),M.noCampo={type:"range",dir:"ltr",min:i,max:o,step:d,value:T,onChange:C=>I(C.target.valueAsNumber,br)},M.noDisco={ref:L,"aria-hidden":"true",onMouseDown:C=>C.preventDefault(),onPointerDown:v,onPointerMove:S,onPointerUp:O,onPointerCancel:O,onLostPointerCapture:O},M}var tn=(e,t)=>a=>{if(e.current=a,typeof t=="function")return t(a);t&&(t.current=a)};var St=F(U(),1),Wi=51,lh=75,uh=Array.from({length:Wi},(e,t)=>{let a=Oa+t*Ma/(Wi-1),i=a*Math.PI/180;return{"--a":+a.toFixed(2)+"deg","--lx":+(Math.cos(i)+Math.sin(i)).toFixed(3),"--ly":+(Math.cos(i)-Math.sin(i)).toFixed(3)}}),dh=(()=>{let t=(a,i)=>{let o=i*2*Math.PI/48;return(100+a*Math.sin(o)).toFixed(2)+" "+(100-a*Math.cos(o)).toFixed(2)};return"M"+t(91,0)+Array.from({length:48},(a,i)=>"Q"+t(107,i+.5)+" "+t(91,i+1)).join("")+"Z"})();function ou({value:e,defaultValue:t,onChange:a,min:i=0,max:o=100,step:n=1,label:r,format:s,size:c="md",disabled:u=!1,name:l,id:d,className:p,style:m,ref:f,...g}){re();let h=en({value:e,defaultValue:t,onChange:a,min:i,max:o,step:n,format:s,salta:.78}),{inicio:b,disco:y,pontas:T,atual:w}=h,E=Math.round(b.pos*(Wi-1)),L=(0,an.useRef)(null),[_]=(0,an.useState)(()=>({indice:E,calor:Array.from({length:Wi},(M,A)=>+(A===E))}));h.desenha=M=>{let A=y.current?.querySelectorAll(".ob-roda__risco");if(!A)return!1;let I=_.indice,k=_.indice=Math.round(h.pos*(Wi-1));for(let S=0;S<Wi;S++){let O=S>=Math.min(I,k)&&S<=Math.max(I,k)&&I!==k,C=S===k||O&&M!==1/0?1:_.calor[S]*Math.exp(-M/lh);C<.02&&(C=0),C!==_.calor[S]&&(A[S].lastChild.style.opacity=+(_.calor[S]=C).toFixed(3)),O&&A[S].toggleAttribute("data-cheio",S<k)}y.current.style.setProperty("--giro",(Oa+h.pos*Ma).toFixed(2)+"deg");let v=h.textoEm(h.pos);return L.current.textContent!==v&&(L.current.textContent=v),_.calor.some((S,O)=>S!==+(O===k))};let N=Math.max(...T.map(M=>M.length));return(0,St.jsxs)("div",{className:["ob-roda",p].filter(Boolean).join(" "),"data-size":c,style:m,children:[(0,St.jsx)("input",{...g,...h.noCampo,ref:tn(h.campo,f),className:"ob-roda__campo",id:d,name:l,disabled:u,"aria-label":g["aria-label"]??(g["aria-labelledby"]?void 0:r),"aria-valuetext":h.escreve(w)}),(0,St.jsxs)("div",{...h.noDisco,className:"ob-roda__disco",children:[uh.map((M,A)=>(0,St.jsx)("i",{className:"ob-roda__risco",style:M,"data-cheio":A<E?"":void 0,children:(0,St.jsx)("b",{style:{opacity:A===E?1:0}})},A)),(0,St.jsx)("span",{className:"ob-roda__sulco"}),(0,St.jsx)("span",{className:"ob-roda__borda",children:(0,St.jsx)("svg",{viewBox:"0 0 200 200",focusable:"false",children:(0,St.jsx)("path",{d:dh})})}),(0,St.jsx)("span",{className:"ob-roda__aro"}),(0,St.jsx)("i",{className:"ob-roda__marca"}),(0,St.jsxs)("span",{className:"ob-roda__poco",children:[(0,St.jsx)("strong",{ref:L,"data-letras":N>7?"muitas":N>5?"seis":N>3?"quatro":void 0,children:b.texto}),r!=null&&(0,St.jsx)("small",{children:r})]}),(0,St.jsx)("span",{className:"ob-roda__ponta",children:T[0]}),(0,St.jsx)("span",{className:"ob-roda__ponta",children:T[1]})]})]})}var qa=F(le(),1);var Je=F(U(),1),on=61,yr=Ma/(on-1),nu={md:280,sm:208},ph=90,mh=Array.from({length:on},(e,t)=>{let a=(Oa+t*yr)*Math.PI/180,i=o=>(100+o*Math.sin(a)).toFixed(2)+" "+(100-o*Math.cos(a)).toFixed(2);return"M"+i(92)+"L"+i(98)}).join(""),ru=e=>(0,Je.jsx)("svg",{...e,viewBox:"0 0 200 200",focusable:"false",children:(0,Je.jsx)("path",{d:mh})}),fh=({nome:e,size:t=14})=>(0,Je.jsx)("svg",{width:t,height:t,viewBox:(So[e]??[0,0]).join(" ")+" 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:ct[e]?.()}),su=e=>e>7?"muitas":e>5?"seis":e>3?"quatro":void 0;function cu({value:e,defaultValue:t,onChange:a,min:i=0,max:o=100,step:n=1,label:r,icon:s,detail:c,unit:u,format:l,off:d=!1,offText:p,size:m="md",disabled:f=!1,id:g,name:h,className:b,style:y,ref:T,...w}){re();let E=en({value:e,defaultValue:t,onChange:a,min:i,max:o,step:n,format:l,salta:.6,folga:8,recolhido:d}),{inicio:L,disco:_,pontas:N,atual:M}=E,A=(0,qa.useRef)(null),I=(0,qa.useRef)(null),k=(0,qa.useRef)(null),v=(0,qa.useRef)(-1/0),S=(0,qa.useRef)(L.pos),O=(0,qa.useId)(),C=Ji(r,s),P=Ji(c),D=p??x("aui.arc.off"),B=Math.max(...N.map(V=>V.length)),q=(V,j,H)=>{let $=k.current,Y=$.textContent,R=performance.now();if(Y===V||($.textContent=V,H===1/0||R-v.current<ph||typeof $.animate!="function"))return;v.current=R;for(let G of $.parentNode.querySelectorAll("[data-copia]"))G.remove();let W=$.cloneNode(!1),ee=j?1:-1,Q={duration:260,easing:"cubic-bezier(0.22, 1, 0.36, 1)"};W.textContent=Y,W.setAttribute("data-copia",""),$.parentNode.append(W);let te=W.animate([{opacity:1,translate:"0 0",filter:"blur(0)"},{opacity:0,translate:`0 ${-55*ee}%`,filter:"blur(4px)"}],{...Q,fill:"forwards"});te.onfinish=te.oncancel=()=>W.remove(),$.getAnimations().forEach(G=>G.cancel()),$.animate([{opacity:0,translate:`0 ${55*ee}%`,filter:"blur(4px)"},{opacity:1,translate:"0 0",filter:"blur(0)"}],Q)};return E.desenha=V=>{if(!_.current)return!1;let j=Math.round(E.pos*(on-1)),H=_.current.style;return H.setProperty("--giro",(Oa+E.pos*Ma).toFixed(2)+"deg"),H.setProperty("--risco",(j*yr).toFixed(2)+"deg"),I.current?.vai(E.pos*Ma/360),d||q(E.textoEm(E.pos),E.pos>S.current,V),S.current=E.pos,!1},(0,qa.useLayoutEffect)(()=>{let V=nu[m]??nu.md,j=aa([A.current],()=>({raio:V*.335,grosso:V*.025,centro:V/2}),{direto:!0,prende:!0,comeco:Oa});return I.current=j,j.vai(E.pos*Ma/360),()=>{j.fim(),I.current=null}},[m,E]),(0,Je.jsxs)("div",{className:["ob-arco",b].filter(Boolean).join(" "),"data-size":m,"data-off":d||void 0,style:y,children:[(0,Je.jsx)("input",{...w,...E.noCampo,ref:tn(E.campo,T),className:"ob-arco__campo",id:g,name:h,disabled:f||d,"aria-label":w["aria-label"]??(w["aria-labelledby"]?void 0:r),"aria-valuetext":d?D:E.escreve(M)+(u??""),"aria-describedby":[w["aria-describedby"],c!=null&&O].filter(Boolean).join(" ")||void 0}),(0,Je.jsxs)("div",{...E.noDisco,className:"ob-arco__disco","data-parado":f&&!d||void 0,style:{"--giro":(Oa+L.pos*Ma).toFixed(2)+"deg","--risco":(Math.round(L.pos*(on-1))*yr).toFixed(2)+"deg"},children:[(0,Je.jsx)("span",{className:"ob-arco__prato"}),(0,Je.jsx)(ru,{className:"ob-arco__riscos"}),(0,Je.jsx)(ru,{className:"ob-arco__riscos ob-arco__riscos--cheios"}),(0,Je.jsx)("i",{className:"ob-arco__ponta"}),(0,Je.jsx)("span",{className:"ob-arco__sulco"}),(0,Je.jsx)("span",{ref:A,className:"ob-arco__traco"}),(0,Je.jsxs)("span",{className:"ob-arco__meio",children:[(r!=null||s)&&(0,Je.jsxs)("span",{ref:C,className:"ob-arco__nome",children:[s&&(0,Je.jsx)(fh,{nome:s}),r]}),(0,Je.jsxs)("span",{className:"ob-arco__valor",children:[(0,Je.jsxs)("span",{className:"ob-arco__ligado","data-letras":su(B),children:[(0,Je.jsx)("span",{className:"ob-arco__numero",children:(0,Je.jsx)("strong",{ref:k,children:L.texto})}),u&&(0,Je.jsx)("small",{children:u})]}),(0,Je.jsx)("span",{className:"ob-arco__desligado","data-letras":su(D.length),children:D})]}),c!=null&&(0,Je.jsx)("span",{ref:P,id:O,className:"ob-arco__nota",children:c})]}),(0,Je.jsx)("i",{className:"ob-arco__bola",children:(0,Je.jsx)("b",{})})]})]})}var Vi=F(le(),1);var La=F(U(),1),hh={2:"ABC",3:"DEF",4:"GHI",5:"JKL",6:"MNO",7:"PQRS",8:"TUV",9:"WXYZ"},gh=140,bh=450,vh=80,_r={ArrowLeft:-1,ArrowRight:1,ArrowUp:-3,ArrowDown:3},lu=({nome:e})=>(0,La.jsx)("svg",{className:"ob-icon",viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false",children:ct[e]()}),wr=new WeakMap;function uu(e){clearTimeout(wr.get(e)?.relogio),wr.set(e,{desde:performance.now()}),e.dataset.funda=""}function du(e){let t=wr.get(e);t&&(t.relogio=setTimeout(()=>{delete e.dataset.funda},Math.max(0,gh-(performance.now()-t.desde))))}function pu({value:e,defaultValue:t="",onChange:a,length:i,onComplete:o,letters:n=!0,action:r,disabled:s=!1,className:c,...u}){re();let[l,d]=(0,Vi.useState)(t),p=String((e!==void 0?e:l)??""),[m,f]=(0,Vi.useState)(!1),[g]=(0,Vi.useState)(()=>({dedos:new Map,feitas:new Set,repete:0})),h=i>=1?Math.floor(i):1/0,b=v=>{e===void 0&&d(v),f(!0),a?.(v),v.length===h&&v.length>p.length&&o?.(v)},y=v=>{s||(v==="acao"?r?.onClick?.():v==="apaga"?p&&b(p.slice(0,-1)):p.length<h&&b(p+v))};g.toca=y,(0,Vi.useEffect)(()=>()=>clearTimeout(g.repete),[g]);let T=v=>v.target.closest("[data-tecla]"),w=v=>{uu(v),du(v)},E=v=>{let S=T(v);if(!S||v.button!==0||s)return;g.dedos.set(v.pointerId,S),uu(S);let{tecla:O}=S.dataset;if(O==="acao"||(g.feitas.add(S),y(O),O!=="apaga"))return;let C=()=>{g.toca("apaga"),g.repete=setTimeout(C,vh)};clearTimeout(g.repete),g.repete=setTimeout(C,bh)},L=v=>{let S=g.dedos.get(v.pointerId);!S||v.type==="pointerout"&&S.contains(v.relatedTarget)||(g.dedos.delete(v.pointerId),S.dataset.tecla==="apaga"&&clearTimeout(g.repete),du(S))},_=v=>{let S=T(v);!S||g.feitas.delete(S)&&v.detail>0||s||(v.detail===0&&w(S),y(S.dataset.tecla))},N=v=>{let S=T(v);v.preventDefault(),S&&!document.activeElement?.matches("input, textarea, [contenteditable]")&&S.focus({preventScroll:!0})},M=["1","2","3","4","5","6","7","8","9",r?"acao":null,"0","apaga"],A=v=>{if(v.ctrlKey||v.metaKey||v.altKey)return;let S=C=>v.currentTarget.querySelector(`[data-tecla="${C}"]`);if(_r[v.key]){v.preventDefault();let C=M.indexOf(T(v)?.dataset.tecla),P=C+_r[v.key],D=Math.abs(_r[v.key])===3||Math.floor(P/3)===Math.floor(C/3);C>=0&&D&&M[P]&&S(M[P]).focus();return}let O=/^[0-9]$/.test(v.key)?v.key:v.key==="Backspace"||v.key==="Delete"?"apaga":null;O&&(v.preventDefault(),!(s||v.repeat&&O!=="apaga")&&(w(S(O)),y(O)))},I=m?h===1/0?x("aui.otp.digits",{count:p.length}):x("aui.keypad.typed",{count:p.length,total:h}):"",k={acao:r?.label,apaga:x("aui.keypad.delete")};return(0,La.jsxs)("div",{...u,role:"group",dir:"ltr","aria-label":u["aria-label"]??(u["aria-labelledby"]?void 0:x("aui.keypad.label")),className:["ob-teclado",c].filter(Boolean).join(" "),"data-disabled":s||void 0,onPointerDown:E,onPointerUp:L,onPointerCancel:L,onPointerOut:L,onMouseDown:N,onClick:_,onKeyDown:A,children:[M.map(v=>v===null?(0,La.jsx)("span",{},"vaga"):(0,La.jsxs)("button",{type:"button",className:"ob-teclado__tecla","data-tecla":v,"data-vazio":v==="apaga"&&!p||void 0,"aria-label":k[v],title:k[v],"aria-disabled":s||void 0,children:[v==="apaga"?(0,La.jsx)(lu,{nome:"backspace"}):v==="acao"?typeof r.icon=="string"?(0,La.jsx)(lu,{nome:r.icon}):r.icon:(0,La.jsx)("b",{children:v}),n&&v>"0"&&v<="9"&&(0,La.jsx)("small",{"aria-hidden":"true",children:hh[v]??"\xA0"})]},v)),(0,La.jsx)("span",{className:"ob-sr","aria-live":"polite",children:I})]})}var ua=F(le(),1);var Ne=F(U(),1),xh=()=>()=>{},yh=()=>(0,ua.useSyncExternalStore)(xh,()=>!1,()=>!0),nn=864e5,kr=3,xi=e=>new Date(e*nn),vi=e=>xi(e).toISOString().slice(0,10);function Nr(e){if(typeof e!="string"||!/^\d{4}-\d\d-\d\d$/.test(e))return null;let t=Date.parse(e+"T00:00:00Z")/nn;return Number.isInteger(t)&&vi(t)===e?t:null}var _h=()=>{let e=new Date;return Math.round(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())/nn)},mo=(e,t,a)=>{let i=xi(e);return Date.UTC(i.getUTCFullYear(),i.getUTCMonth()+t,a)/nn},Mr=(e,t)=>Math.min(mo(e,t,xi(e).getUTCDate()),mo(e,t+1,0));function wh(e,t){let a=mo(e,0,1),i=mo(e,1,0),o=a-(xi(a).getUTCDay()-t+7)%7;return{primeiro:a,ultimo:i,inicio:o,semanas:Math.floor((i-o)/7)+1,linha:Math.floor((e-o)/7),coluna:(e-o)%7}}var mu=(e,t)=>e.charAt(0).toLocaleUpperCase(t)+e.slice(1),Cr=({nome:e})=>(0,Ne.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:ct[e]()});function fu({value:e,defaultValue:t,onChange:a,view:i,defaultView:o="week",onViewChange:n,events:r=[],onAdd:s,addLabel:c,action:u,today:l,weekStart:d,className:p,style:m,"aria-label":f}){let g=re(),h=yh(),b=(0,ua.useRef)(null),y=(0,ua.useRef)(!1),[T,w]=(0,ua.useState)(t),[E,L]=(0,ua.useState)(o),_=Nr(l)??(h?null:_h()),N=Nr(e)??Nr(T)??_,M=N??0,A=(i??E)==="month"?"month":"week",I=A==="month",k=d??(/^(pt|en)\b/.test(g)?0:1),{primeiro:v,ultimo:S,inicio:O,semanas:C,linha:P,coluna:D}=wh(M,k),[B,q]=(0,ua.useState)(N),[V,j]=(0,ua.useState)(!1),[H,$]=(0,ua.useState)();B!==N&&(q(N),B!==null&&(j(!0),mo(B,0,1)!==v&&$(M>B?"frente":"tras")));let Y=ne=>{ne!==N&&(e===void 0&&w(vi(ne)),a?.(vi(ne)))},R=ne=>{y.current=!0,Y(ne)},W=ne=>Y(I?Mr(M,ne):M+7*ne);(0,ua.useLayoutEffect)(()=>{y.current&&b.current.querySelector(".ob-cal__botao[data-escolhido]")?.focus({preventScroll:!0}),y.current=!1},[N]);let ee=ne=>{if(ne.altKey||ne.ctrlKey||ne.metaKey)return;let pe=Gt(g)?-1:1,Ze={ArrowLeft:M-pe,ArrowRight:M+pe,ArrowUp:M-7,ArrowDown:M+7,Home:M-D,End:M-D+6,PageUp:Mr(M,-1),PageDown:Mr(M,1)}[ne.key];Ze!==void 0&&(ne.preventDefault(),R(Ze))},Q=(ne,pe)=>new Intl.DateTimeFormat(g,{timeZone:"UTC",...pe}).format(xi(ne)),te=new Map;for(let ne of r)te.set(ne.date,[...te.get(ne.date)??[],ne]);let G=[...te.get(vi(M))??[]].sort((ne,pe)=>(ne.time??"").localeCompare(pe.time??"")),he=G.length>kr?kr-1:kr,Xe=G.slice(0,he),nt=G.length-Xe.length,ie=mu(Q(M,{month:"long",year:"numeric"}),g);return(0,Ne.jsxs)("section",{ref:b,className:["ob-cal",p].filter(Boolean).join(" "),"aria-label":f??x("aui.cal.label"),"data-vaga":N===null||void 0,style:{"--semanas":I?C:1,"--linha":P,"--disco":I?P:0,"--coluna":D,"--itens":Math.max(1,Xe.length+(nt?1:0)),...m},children:[(0,Ne.jsxs)("div",{className:"ob-cal__topo",children:[(0,Ne.jsx)(Ri,{variant:"tray",size:"sm","aria-label":x("aui.cal.view"),value:A,onChange:ne=>{i===void 0&&L(ne),n?.(ne)},options:[{value:"week",label:x("aui.cal.week")},{value:"month",label:x("aui.cal.month")}]}),(0,Ne.jsxs)("div",{className:"ob-cal__acoes",children:[(0,Ne.jsx)(ht,{variant:"secondary",className:"ob-cal__volta",icon:(0,Ne.jsx)(Cr,{nome:"back"}),label:x(I?"aui.cal.prevMonth":"aui.cal.prevWeek"),onClick:()=>W(-1)}),(0,Ne.jsx)(ht,{variant:"secondary",className:"ob-cal__segue",icon:(0,Ne.jsx)(Cr,{nome:"back"}),label:x(I?"aui.cal.nextMonth":"aui.cal.nextWeek"),onClick:()=>W(1)}),u]})]}),(0,Ne.jsxs)("time",{className:"ob-cal__data",dateTime:N===null?void 0:vi(M),children:[(0,Ne.jsx)("span",{className:"ob-cal__numero","data-entra":V||void 0,children:xi(M).getUTCDate()},"n"+M)," ",(0,Ne.jsxs)("span",{className:"ob-cal__nome","data-entra":V||void 0,children:[(0,Ne.jsx)("strong",{children:mu(Q(M,{weekday:"long"}),g)})," ",(0,Ne.jsx)("small",{children:ie})]},"d"+M)]}),(0,Ne.jsxs)("div",{className:"ob-cal__sulco",role:"grid","aria-label":ie,onKeyDown:ee,children:[(0,Ne.jsx)("div",{className:"ob-cal__semana ob-cal__letras",role:"row",children:Array.from({length:7},(ne,pe)=>(0,Ne.jsx)("span",{role:"columnheader","aria-label":Q(O+pe,{weekday:"long"}),children:Q(O+pe,{weekday:"narrow"})},pe))}),(0,Ne.jsxs)("div",{className:"ob-cal__janela",role:"rowgroup",children:[(0,Ne.jsx)("span",{className:"ob-cal__disco","aria-hidden":"true"}),(0,Ne.jsx)("div",{className:"ob-cal__dias",role:"presentation","data-entra":H,children:Array.from({length:C},(ne,pe)=>(0,Ne.jsx)("div",{className:"ob-cal__semana",role:"row","data-fora":!I&&pe!==P||void 0,children:Array.from({length:7},(Ze,Ct)=>{let ze=O+pe*7+Ct,Qe=te.get(vi(ze))?.length??0,It=ze===N;return(0,Ne.jsx)("div",{role:"gridcell","aria-selected":It,children:(0,Ne.jsxs)("button",{type:"button",className:"ob-cal__botao",tabIndex:It?0:-1,onClick:()=>R(ze),"data-escolhido":It||void 0,"data-outro":ze<v||ze>S||void 0,"aria-current":ze===_?"date":void 0,"aria-label":[Q(ze,{dateStyle:"full"}),Qe?x("aui.cal.events",{count:Qe}):""].filter(Boolean).join(", "),children:[xi(ze).getUTCDate(),Qe>0&&(0,Ne.jsx)("span",{className:"ob-cal__pontos","aria-hidden":"true",children:Array.from({length:Math.min(3,Qe)},(Ut,Kt)=>(0,Ne.jsx)("i",{},Kt))})]})},Ct)})},pe))},v)]})]}),(0,Ne.jsxs)("div",{className:"ob-cal__pe",children:[(0,Ne.jsx)("div",{className:"ob-cal__agenda","aria-live":"polite",children:(0,Ne.jsxs)("ul",{"data-entra":V||void 0,children:[Xe.map((ne,pe)=>(0,Ne.jsxs)("li",{children:[ne.time&&(0,Ne.jsx)("time",{children:ne.time}),(0,Ne.jsx)("b",{children:ne.title}),ne.place&&(0,Ne.jsx)("span",{children:ne.place})]},ne.id??pe)),!G.length&&(0,Ne.jsx)("li",{children:(0,Ne.jsx)("span",{children:x("aui.cal.empty")})}),nt>0&&(0,Ne.jsx)("li",{children:(0,Ne.jsx)("span",{children:x("aui.cal.more",{count:nt})})})]},M)}),s&&(0,Ne.jsx)(ht,{variant:"primary",className:"ob-cal__mais",icon:(0,Ne.jsx)(Cr,{nome:"plus"}),label:c??x("aui.cal.add"),onClick:()=>s(vi(M))})]})]})}var kh=1/3,hu=.5,gu=4,Nh=12,bu=24,Mh=6,vu={duration:380,easing:"cubic-bezier(0.22, 1, 0.36, 1)"},Ch="button, a, input, select, textarea, label, [role='button'], [contenteditable]",xu=e=>bu*(1-1/(1+e/(bu*2))),Eh=e=>parseFloat(getComputedStyle(e).translate.split(" ")[1])||0;function Th(e){let t=e.previousElementSibling;for(;t&&!t.matches(".ob-scrim");)t=t.previousElementSibling;return t}function yu(e){for(let t of e?.getAnimations?.()??[])(t.animationName?/^ob-(folha-sobe|gaveta-cor)$/.test(t.animationName):t.id==="ob-folha")&&t.cancel()}var Re=null;function Ah(e){Re.y=e,Re.folha.style.translate=`0 ${e}px`,Re.veu&&(Re.veu.style.opacity=String(1-Math.min(1,Math.max(0,e)/Re.altura)))}function Er(e,t,a){let i=t?.style.opacity||"1";e.style.translate="",t&&(t.style.opacity="");let o=()=>{Re?.folha!==e&&e.removeAttribute("data-puxa")};if(fe()||!a||typeof e.animate!="function")return o();let n=e.animate([{translate:`0 ${a}px`},{translate:"0 0"}],{...vu,id:"ob-folha"});n.onfinish=o,t?.animate([{opacity:i},{opacity:1}],{...vu,id:"ob-folha"})}function Sh({folha:e,veu:t,altura:a,y:i},o){let n=Math.max(1,a-i),r=Math.round(Math.min(260,Math.max(120,o>0?n/o:260))),s={ms:r,curva:`cubic-bezier(0.3, ${(.3*Math.min(2,Math.max(0,o)*r/n)).toFixed(3)}, 0.7, 0.9)`};Si.set(e,s),Si.set(t,s),t.click(),setTimeout(()=>{Si.delete(e),Si.delete(t),e.isConnected&&Re?.folha!==e&&Er(e,t,i)},120)}function Lh(e){if(Re||!e.isPrimary||e.button!==0)return;let t=e.target.closest?.(".ob-sheet"),a=t?.querySelector(":scope > .ob-sheet__grip");if(!a||t.closest("[data-copia]"))return;let i=e.target===a;if(!i&&(!a.nextElementSibling?.contains(e.target)||e.target.closest(Ch)))return;let o=Th(t),n=t.getBoundingClientRect(),r=Eh(t),s=o&&getComputedStyle(o).opacity;yu(t),yu(o),Re={id:e.pointerId,folha:t,veu:o,barra:a,naBarra:i,y:r,altura:t.offsetHeight,escala:n.height/t.offsetHeight||1,base:r,inicio:e.clientY,andou:!1,pontos:[[e.timeStamp,e.clientY]],podeFechar:!!o?.matches("button:not(:disabled)")},t.setAttribute("data-puxa",""),i&&a.setAttribute("data-toque",""),r&&(t.style.translate=`0 ${r}px`,o&&(o.style.opacity=s))}function Rh(e){if(!Re||e.pointerId!==Re.id)return;let t=(e.clientY-Re.inicio)/Re.escala;if(!Re.andou){if(Math.abs(t)<gu)return;Re.andou=!0,Re.inicio+=Math.sign(t)*gu*Re.escala,Re.barra.setAttribute("data-toque","");try{Re.folha.setPointerCapture(Re.id)}catch{}}for(Re.pontos.push([e.timeStamp,e.clientY]);Re.pontos.length>2&&e.timeStamp-Re.pontos[0][0]>80;)Re.pontos.shift();let a=Re.base+(e.clientY-Re.inicio)/Re.escala;Ah(a<0?fe()?0:-xu(-a):Re.podeFechar?a:fe()?0:xu(a))}function _u(e){if(!Re||e.pointerId!==Re.id)return;let t=Re;Re=null;let{folha:a,veu:i,barra:o,y:n}=t;if(setTimeout(()=>{Re?.barra!==o&&o.removeAttribute("data-toque")},t.andou?0:180),!a.isConnected)return;if(!t.andou){if(n||!t.naBarra||e.type!=="pointerup"||fe())return Er(a,i,n);let d=a.animate([{translate:"0 0"},{translate:`0 ${Mh}px`,offset:.35},{translate:"0 0"}],{duration:320,easing:"ease-out",id:"ob-folha"});d.onfinish=()=>{Re?.folha!==a&&a.removeAttribute("data-puxa")};return}let[r,s]=t.pontos[0],u=e.timeStamp-t.pontos.at(-1)[0]>80||e.timeStamp<=r?0:(t.pontos.at(-1)[1]-s)/t.escala/(e.timeStamp-r);e.type==="pointerup"&&t.podeFechar&&n>=Nh&&(u>=hu||n>=t.altura*kh&&u>-hu)?Sh(t,u):Er(a,i,n)}typeof document=="object"&&!globalThis.__obFolha&&(globalThis.__obFolha=!0,document.addEventListener("pointerdown",Lh),document.addEventListener("pointermove",Rh,{passive:!0}),document.addEventListener("pointerup",_u),document.addEventListener("pointercancel",_u));var We=null,zh=(e,t,a)=>[...e.querySelectorAll(".ob-tab")].find(i=>{let o=i.getBoundingClientRect();return t>=o.left&&t<=o.right&&a>=o.top&&a<=o.bottom});function wu(e){if(We.aba===e&&We.quadro)return;if(We.aba=e,!e){We.quadro?.remove(),We.quadro=null;return}We.quadro||(We.quadro=document.createElement("div"),We.quadro.className="ob-aba-grande",We.quadro.setAttribute("aria-hidden","true"),We.barra.closest(".ob-app").append(We.quadro));let t=document.createElement("span");t.textContent=e.querySelector(".ob-tab__label")?.textContent??"",We.quadro.replaceChildren(e.querySelector(".ob-tab__icon svg").cloneNode(!0),t)}function rn(){We&&(clearTimeout(We.espera),We.quadro?.remove(),We=null)}function Ph(e){if(!e.isPrimary||e.button!==0)return;rn();let t=e.target.closest?.('.ob-app[data-letra="grande"] .ob-tabbar .ob-tab');t&&(We={id:e.pointerId,barra:t.closest(".ob-tabbar"),x:e.clientX,y:e.clientY,aba:null,quadro:null,viu:!1},We.espera=setTimeout(()=>{We.viu=!0,wu(t)},500))}function Ih(e){!We||e.pointerId!==We.id||(We.viu?wu(zh(We.barra,e.clientX,e.clientY)):Math.hypot(e.clientX-We.x,e.clientY-We.y)>10&&rn())}function Dh(e){if(!We||e.pointerId!==We.id)return;let{viu:t,aba:a}=We;if(rn(),!t)return;let i=o=>{o.isTrusted&&(o.preventDefault(),o.stopPropagation())};addEventListener("click",i,!0),setTimeout(()=>removeEventListener("click",i,!0),80),a?.click()}typeof document<"u"&&(addEventListener("pointerdown",Ph,!0),addEventListener("pointermove",Ih,!0),addEventListener("pointerup",Dh,!0),addEventListener("pointercancel",e=>{We?.id===e.pointerId&&rn()},!0),addEventListener("contextmenu",e=>{e.target.closest?.('.ob-app[data-letra="grande"] .ob-tabbar')&&e.preventDefault()},!0));var Bh=".ob-titlebar",Fh=":scope > .ob-titlebar, :scope > * > .ob-titlebar",Tr=new Set,Ar=null,fo=null;function Hh(){let e=[...document.getElementsByClassName("ob-etapa")].filter(i=>i.querySelector(":scope > .ob-etapa__rola")&&!i.closest("[data-copia]")).pop()??null;if(e===Ar)return;Tr.forEach(i=>{i.inert=!1}),Tr.clear();let t=Ar;if(Ar=e,!e){fo?.isConnected&&fo.focus({preventScroll:!0}),fo=null;return}t||(fo=document.activeElement===document.body?null:document.activeElement);for(let i=e;i.parentElement&&!i.matches(".ob-app")&&i.parentElement.closest(".ob");i=i.parentElement)for(let o of i.parentElement.children)o!==i&&!o.inert&&!o.hasAttribute("data-copia")&&!o.matches("style, script")&&!o.matches(Bh)&&!o.querySelector(Fh)&&(o.inert=!0,Tr.add(o));let a=e.querySelector(".ob-step");a&&fo&&(a.tabIndex=-1,a.focus({preventScroll:!0}))}typeof MutationObserver=="function"&&typeof document=="object"&&!globalThis.__obEtapa&&(globalThis.__obEtapa=new MutationObserver(Hh),globalThis.__obEtapa.observe(document,{childList:!0,subtree:!0}));return Au(Oh);})();

window.BlipenUI = Object.assign({}, __BlipenUI);
