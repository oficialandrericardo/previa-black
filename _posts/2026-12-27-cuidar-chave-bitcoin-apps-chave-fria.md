---
layout: post
title: 'Chave do Bitcoin: cuide das palavras, escolha o app e monte sua chave fria'
description: Suas 12 ou 24 palavras são a chave mestra do Bitcoin. Veja passo a passo como guardar sem foto nem nuvem, quais apps usar para gastar e como montar uma chave fria para guardar.
date: 2026-12-27
permalink: /cuidar-chave-bitcoin-apps-chave-fria/
canonical_url: https://oficialandrericardo.github.io/cuidar-chave-bitcoin-apps-chave-fria/
categoria: Bitcoin e Futuro
badge: CHAVE
minutos: 14
pergunta: Você já separou o Bitcoin de gastar do Bitcoin de guardar? 🔑
image: /cuidar-chave-bitcoin-apps-chave-fria/og.jpg
relacionados:
- href: ../antivirus-celular-ia-av-test/
  titulo: 'Antivírus de celular com IA: o que o AV-TEST achou'
- href: ../proteger-cpf-banco-central/
  titulo: Trava no seu CPF no Banco Central
- href: ../palantir-camadas-gotham-foundry-aip/
  titulo: 'Palantir: as camadas da empresa que cruza dados'
---
<p><b>Resposta direta:</b> quem tem suas <b>12 ou 24 palavras</b> tem seu Bitcoin. Não fotografe, não coloque na nuvem, não mande no WhatsApp e não digite em site nenhum. Use <b>app no celular só para valor de gastar</b> e <b>chave fria</b> — aparelho próprio, fora da internet — para o valor de guardar. Antes de mandar tudo, faça teste pequeno e confira o endereço inteiro.</p>
<p>Este guia é educação de segurança, não recomendação de compra. Bitcoin sobe e desce, transferência confirmada não tem botão de desfazer e, na autocustódia, não existe “esqueci minha senha”.</p>

<h2>Primeiro entenda: o que é cada chave?</h2>
<ul>
<li><b>Endereço público:</b> é como a chave Pix de receber. Pode compartilhar para receber, mas ele mostra saldo e histórico para quem souber procurar.</li>
<li><b>Chave privada:</b> é a assinatura que autoriza gastar. Fica escondida dentro do app ou do aparelho.</li>
<li><b>12 ou 24 palavras:</b> também chamadas de seed ou frase de recuperação. Elas recriam as chaves. Quem copiar, leva tudo, mesmo sem seu celular.</li>
<li><b>PIN e biometria:</b> trancam aquele aparelho. Não substituem as palavras e não recuperam uma carteira perdida.</li>
<li><b>Passphrase:</b> senha extra opcional que cria outra carteira escondida atrás das palavras. Se esquecer, perde o acesso àquela carteira. É recurso avançado, não comece por ele.</li>
</ul>
<p><b>Na corretora, a chave não é sua.</b> Você tem login e promessa de saque. Na sua carteira, você manda — e também carrega a responsabilidade.</p>

<h2>Separe em três bolsos</h2>
<ol>
<li><b>Bolso:</b> app quente no celular, só o valor que você aceitaria perder se o aparelho fosse roubado ou invadido.</li>
<li><b>Poupança:</b> chave fria para o valor que você não quer gastar no dia a dia.</li>
<li><b>Cofre:</b> para valor que mudaria sua vida, chave fria com backup em metal, segunda cópia em outro lugar e plano para família. Multisig entra aqui, depois de estudar e testar.</li>
</ol>
<p>Não existe número mágico em reais. O limite certo é o tamanho da sua dor se der errado.</p>

<h2>Melhores apps para cada uso</h2>
<p>Baixe somente pela loja oficial do seu celular, confira o nome do desenvolvedor e desconfie de anúncio prometendo “carteira oficial” com bônus. App bom não pede suas palavras para “validar”, “sincronizar” ou “liberar saque”.</p>
<ul>
<li><b>BlueWallet — melhor faz-tudo no celular:</b> Bitcoin na rede principal, carteira só de leitura para acompanhar a chave fria, multisig e assinatura com aparelho externo. Lightning nele pede servidor próprio, então não é o caminho mais simples para pagamento rápido.</li>
<li><b>Blockstream — melhor ponte para a chave fria Jade:</b> junta Bitcoin, Lightning e Liquid no mesmo app e pareia com a Jade. Cuidado para não confundir BTC da rede principal com L-BTC da Liquid: são saldos e caminhos diferentes.</li>
<li><b>Phoenix — melhor para gastar rápido no Lightning:</b> você guarda a chave e o app cuida dos canais. Pode haver taxa para enviar, receber e abrir espaço no canal. Como depende da ACINQ como parceira de liquidez, trate como carteira de bolso, não cofre.</li>
<li><b>Muun — simples para começar:</b> mistura rede principal e Lightning numa tela só. O modelo é diferente: não usa a frase comum de 12 palavras do mesmo jeito e pede guardar o Kit de Emergência e o código de recuperação. Se perder os dois, complica.</li>
<li><b>Nunchuk e Sparrow — para quem avançou:</b> ajudam a montar multisig e acompanhar chave fria. São poderosos, mas exigem guardar também o descritor da carteira, não só as palavras.</li>
</ul>
<p><b>Minha combinação simples:</b> Phoenix ou Muun para trocado, BlueWallet ou Blockstream para acompanhar, e chave fria para guardar. Não instale dez carteiras e espalhe palavras por aí: cada backup novo é outra porta para proteger.</p>

<h2>Passo a passo: carteira no celular sem fazer besteira</h2>
<ol>
<li>Atualize o celular e baixe o app pela loja oficial. Confira desenvolvedor, avaliações e se o nome está escrito igual ao oficial.</li>
<li>Toque em <b>criar nova carteira</b>. Nunca aceite carteira já criada por outra pessoa, vendedor, “suporte” ou vídeo.</li>
<li>Quando as palavras aparecerem, fique sozinho, longe de câmera e espelho. Desligue notificação que possa mostrar código na tela.</li>
<li>Escreva à mão, numerando cada palavra. Confira letra por letra e a ordem. Não tire foto nem print.</li>
<li>Confirme as palavras no próprio app, se ele pedir. Depois crie PIN forte e ligue biometria, se quiser.</li>
<li>Toque em <b>Receber</b>, copie o endereço novo e mande primeiro um valor bem pequeno de teste.</li>
<li>Espere aparecer e, para rede principal, aguarde confirmações antes de considerar definitivo.</li>
<li>Faça um envio pequeno de volta ou para outro endereço seu. Confira endereço, rede e taxa antes de confirmar.</li>
<li>Só depois do teste de ida e volta coloque o valor de bolso. Valor de guardar vai para a chave fria.</li>
<li>Mantenha app e celular atualizados. Nunca baixe “versão nova” por link de mensagem.</li>
</ol>

<h2>Como guardar as palavras do jeito certo</h2>
<ul>
<li><b>Papel bom, caneta boa e envelope lacrado</b> funcionam para começar. Escreva também qual carteira e data, sem escrever “Bitcoin” do lado de fora.</li>
<li><b>Metal gravado ou carimbado</b> aguenta melhor fogo e água. Faça com calma e confira cada palavra depois.</li>
<li><b>Duas cópias em lugares físicos diferentes</b> protegem contra incêndio, enchente e furto num lugar só. Cada cópia precisa estar escondida de visita, faxina e curioso.</li>
<li><b>Nunca divida as palavras no meio por conta própria.</b> Metade guardada enfraquece a proteção e aumenta a chance de perder uma parte. Para dividir com segurança, use multisig ou backup por partes feito pelo aparelho compatível.</li>
<li><b>Não guarde junto:</b> aparelho, PIN, passphrase e palavras no mesmo envelope entregam o cofre completo para quem achar.</li>
<li><b>Teste a recuperação</b> antes de guardar valor importante: com valor pequeno, restaure numa carteira limpa ou use a função de conferir backup do aparelho. Depois apague a carteira de teste do celular.</li>
<li><b>Plano de família:</b> deixe instrução lacrada dizendo onde procurar e quem pode ajudar, sem mandar foto das palavras para ninguém. Herdeiro sem instrução pode ficar olhando para um aparelho trancado.</li>
</ul>

<h2>Chave fria: quais aparelhos olhar</h2>
<p>Chave fria boa mantém a chave fora do celular e mostra endereço, valor e taxa na tela do próprio aparelho antes de assinar. Compre do fabricante ou revendedor autorizado, confira lacre e gere as palavras você mesmo. Aparelho usado ou já com palavras escritas: <b>não use</b>.</p>
<ul>
<li><b>Blockstream Jade ou Jade Plus:</b> foco em Bitcoin e Liquid, conversa bem com o app Blockstream e pode assinar por QR. Bom caminho para quem quer simplicidade com celular.</li>
<li><b>Trezor Safe 3 ou Safe 5:</b> código aberto, tela própria e opção de backup em partes. Confira compatibilidade com seu celular ou computador antes de comprar.</li>
<li><b>Coldcard:</b> só Bitcoin e cheio de recurso avançado, inclusive uso sem conectar direto. Forte para cofre, mas pode assustar quem está começando.</li>
<li><b>Ledger:</b> fácil de achar e serve para várias moedas, mas parte do sistema é fechada e existe serviço opcional de recuperação por terceiros. Se escolher, entenda o que está ligando e nunca aceite pedido de palavras.</li>
</ul>
<p>Preço muda, importação pesa e modelo sai de linha. Compare no site oficial no dia da compra e desconfie de “promoção” em marketplace com aparelho aberto.</p>

<h2>Passo a passo: montar sua chave fria</h2>
<ol>
<li>Compre de fonte oficial ou autorizada. Chegou com lacre rompido, palavras já preenchidas ou instrução para baixar app estranho? Pare e devolva.</li>
<li>Instale o app companheiro somente pelo site oficial do fabricante ou loja oficial do celular.</li>
<li>Ligue o aparelho e escolha <b>criar nova carteira</b>. As palavras têm que nascer na tela dele, diante de você.</li>
<li>Crie PIN que não seja data de nascimento nem o mesmo do celular.</li>
<li>Escreva as palavras no papel ou metal, numeradas e conferidas. Não fotografe “só para garantir”.</li>
<li>Confirme o backup no aparelho quando ele pedir.</li>
<li>Atualize o firmware somente pelo caminho oficial. Se a atualização pedir palavras em site ou app, é golpe.</li>
<li>Crie uma carteira só de leitura no BlueWallet ou Blockstream usando a chave pública estendida ou QR do aparelho. Assim você vê saldo e gera endereço sem expor a chave.</li>
<li>Receba um valor pequeno. Confira no aparelho se o endereço mostrado é o mesmo do app.</li>
<li>Envie um valor pequeno de volta, conferindo endereço, valor e taxa na tela da chave fria.</li>
<li>Teste a recuperação com calma antes de mandar o valor grande. Quem nunca testou só descobre o erro no dia do desastre.</li>
<li>Guarde aparelho e backup separados. A chave fria é substituível; as palavras, não.</li>
</ol>

<h2>Como tirar da corretora sem cair em rede errada</h2>
<ol>
<li>Na sua carteira, toque em <b>Receber</b> e gere endereço novo.</li>
<li>Confira se a corretora vai enviar pela <b>rede Bitcoin</b>. Lightning é outro caminho; Liquid usa L-BTC e também é outro caminho.</li>
<li>Cole o endereço e confira começo, meio e fim. Melhor: compare o endereço inteiro com o da carteira ou da tela da chave fria.</li>
<li>Se a corretora tiver lista de endereços permitidos, cadastre o seu e respeite o prazo de segurança dela.</li>
<li>Envie valor pequeno primeiro. Espere chegar e confirmar.</li>
<li>Depois envie o restante em partes que você consiga conferir sem pressa. Taxa alta não é motivo para escolher rede errada.</li>
<li>Anote data, valor e identificador da transação num registro seu. Nunca anote as palavras junto.</li>
</ol>

<h2>Passphrase e multisig: só depois do básico</h2>
<p><b>Passphrase</b> é uma senha extra que abre outra carteira a partir das mesmas palavras. Um erro de letra, espaço ou maiúscula abre uma carteira vazia diferente. Se usar, guarde a passphrase separada das palavras, teste com valor pequeno e deixe instrução para a família.</p>
<p><b>Multisig 2 de 3</b> pede duas de três chaves para gastar. Uma chave pode ficar em casa, outra em outro lugar e outra com pessoa ou empresa de confiança. Protege contra perda e roubo de uma chave, mas exige guardar o descritor da carteira e testar recuperação. Montar multisig sem entender pode trancar o próprio dono do lado de fora.</p>

<h2>Golpes que roubam Bitcoin sem quebrar criptografia</h2>
<ul>
<li><b>Suporte falso:</b> pede palavras, PIN, código ou acesso remoto. Suporte legítimo nunca precisa disso.</li>
<li><b>Site de validar carteira:</b> qualquer página pedindo 12 ou 24 palavras é armadilha.</li>
<li><b>App falso:</b> nome parecido, anúncio patrocinado e link em comentário. Entre pela loja oficial e confira o desenvolvedor.</li>
<li><b>Endereço trocado:</b> vírus pode trocar o endereço copiado. Confira na tela da chave fria ou compare com calma.</li>
<li><b>Histórico envenenado:</b> golpista manda valor pequeno de endereço parecido para você copiar do histórico. Use endereço salvo conferido ou gere novo na carteira de destino.</li>
<li><b>Aparelho adulterado:</b> chave fria usada ou com palavras prontas já nasce comprometida.</li>
<li><b>Recuperador milagroso:</b> quem promete recuperar Bitcoin perdido cobrando antes costuma aplicar o segundo golpe.</li>
<li><b>Pressa e vergonha:</b> “sua conta será bloqueada”, “não conte para ninguém” e “faça agora” são sinais para parar.</li>
</ul>

<h2>Se algo der errado</h2>
<ul>
<li><b>Perdeu o celular, mas tem as palavras:</b> instale o app oficial num aparelho limpo e restaure. Depois considere criar carteira nova e mover, se houver chance de alguém ter visto as palavras.</li>
<li><b>Perdeu a chave fria, mas tem as palavras:</b> compre outro aparelho compatível e restaure nele. Não digite as palavras em site para “ver saldo”.</li>
<li><b>Perdeu as palavras, mas a carteira ainda abre:</b> crie uma carteira nova com backup conferido e transfira tudo para ela. Não espere o aparelho quebrar.</li>
<li><b>Alguém viu ou fotografou as palavras:</b> trate como vazadas. Crie carteira nova em aparelho limpo e mova o Bitcoin o quanto antes. Trocar só o PIN não resolve.</li>
<li><b>Perdeu aparelho e palavras:</b> não há empresa, banco ou desenvolvedor capaz de recriar sua chave. Desconfie de quem prometer o contrário.</li>
</ul>

<h2>Checklist final de 1 minuto</h2>
<ol>
<li>Palavras escritas à mão e conferidas.</li>
<li>Nenhuma foto, print, nuvem, e-mail ou conversa com as palavras.</li>
<li>Segunda cópia em outro lugar físico.</li>
<li>App baixado da loja oficial e atualizado.</li>
<li>Valor de gastar separado do valor de guardar.</li>
<li>Chave fria comprada de fonte confiável e gerada por você.</li>
<li>Teste pequeno de receber e enviar feito.</li>
<li>Endereço conferido inteiro e rede certa escolhida.</li>
<li>Recuperação testada antes do valor grande.</li>
<li>Família com instrução lacrada, sem foto das palavras.</li>
</ol>

<h2>Perguntas frequentes</h2>
<h3>Foto das 12 ou 24 palavras é um backup seguro?</h3><p>Não. Foto pode sincronizar com a nuvem e ser copiada por invasão ou malware. Escreva as palavras à mão, confira a ordem e guarde o papel ou metal fora da internet.</p>
<h3>Posso guardar as palavras no cofre de senhas?</h3><p>Para valor de guardar, evite. Cofre de senhas continua sendo cópia digital ligada a conta, aparelho e recuperação. Papel ou metal fora da internet reduz esse caminho de roubo.</p>
<h3>Chave fria protege se eu digitar as palavras num site falso?</h3><p>Não. O aparelho protege a assinatura, mas quem entrega as palavras entrega a carteira inteira. Recuperação de chave fria se faz no próprio aparelho compatível, nunca em site.</p>
<h3>Preciso de chave fria para qualquer valor?</h3><p>Não. Para trocado de gastar, app bem cuidado pode bastar. Quando o valor passa do que você aceitaria perder num roubo de celular, a chave fria começa a fazer sentido.</p>

<h2>Fontes</h2><ul>
<li><a href="https://bitcoin.org/en/secure-your-wallet" target="_blank" rel="noopener">Bitcoin.org: como proteger sua carteira, backup e armazenamento frio — conferido em 27/12/2026</a></li>
<li><a href="https://bitcoin.org/en/scams" target="_blank" rel="noopener">Bitcoin.org: golpes, suporte falso e carteiras físicas falsas — conferido em 27/12/2026</a></li>
<li><a href="https://bluewallet.io/bitcoin-wallet/" target="_blank" rel="noopener">BlueWallet: carteira Bitcoin, só leitura, multisig e assinatura externa — conferido em 27/12/2026</a></li>
<li><a href="https://blockstream.com/consumer" target="_blank" rel="noopener">Blockstream: app e Jade para guardar Bitcoin — conferido em 27/12/2026</a></li>
<li><a href="https://trezor.io/guides/backups-recovery/general-standards/how-to-use-a-wallet-backup" target="_blank" rel="noopener">Trezor: como usar e proteger o backup da carteira — conferido em 27/12/2026</a></li>
<li><a href="https://bitcoinlando.com/blog/best-bitcoin-mobile-wallets" target="_blank" rel="noopener">Comparação de carteiras móveis Bitcoin, dados de novembro de 2026 — conferido em 27/12/2026</a></li>
</ul>
<p><b>Compartilhe</b> com quem guarda Bitcoin só na corretora ou fotografou as palavras “para não perder” e siga <a href="https://www.instagram.com/oficialandrericardo">@oficialandrericardo</a> para o próximo passo a passo útil.</p>
