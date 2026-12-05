/* =====================================================================
   COLA DA EQUIPE · Pão na Chapa — conteúdo
   Para trocar os nomes da equipe: edite EQUIPE abaixo (ou toque em
   "Equipe" no app, que salva no celular).
===================================================================== */
window.EQUIPE = ['Rafael', 'Pessoa 2', 'Pessoa 3', 'Pessoa 4'];

/* ---------------------------------------------------------------------
   ARQUIVOS: d = o que é · o = onde fica / o que procurar (Ctrl+Shift+F)
   m = se precisar mudar ou consertar · q = pergunta provável e resposta
--------------------------------------------------------------------- */
window.ARVORE = [
  { n: 'arquitetura', d: 'Restaurante 3D que explica o sistema na apresentação. É um site separado, aberto em /arquitetura. Não mexe no banco: usa dados de exemplo.', f: [
    { n: 'index.html', d: 'Página do restaurante 3D: barra de botões (visão geral, caminhar, voo, simular, regras, documentário, noite, fachada) e carregamento do Three.js.', o: [['Botões do topo', '<header'], ['Bibliotecas 3D', 'importmap']] },
    { n: 'README.md', d: 'Explica o restaurante 3D: setores, comandos do teclado e como foi feito.' },
    { n: 'css', f: [{ n: 'style.css', d: 'Visual das telas por cima do 3D: barra, painéis, legendas e etiquetas dos setores.' }] },
    { n: 'js', f: [
      { n: 'data.js', d: 'O conteúdo: os 13 setores, as 28 tabelas do banco, as ligações entre elas, as 24 etapas do pedido e as 3 regras de segurança.', m: 'Para mudar um texto de um setor, procure o nome dele aqui.' },
      { n: 'world.js', d: 'Monta o mundo 3D: prédio, setores, paredes, a fachada que some e aparece e os efeitos de cada etapa.' },
      { n: 'ambiente.js', d: 'Céu, nuvens, sol, dia e noite.' },
      { n: 'camera.js', d: 'Movimentos de câmera: visão geral, focar num setor e o voo pelo restaurante.' },
      { n: 'walk.js', d: 'Modo caminhar em primeira pessoa (W A S D e mouse).' },
      { n: 'simulation.js', d: 'Simulação do pedido passo a passo, com pausa e velocidade.' },
      { n: 'security.js', d: 'Mostra as 3 regras de segurança (RLS, preço no banco, chave pública).' },
      { n: 'documentary.js', d: 'Modo documentário: 45 cenas que se apresentam sozinhas.' },
      { n: 'audio.js', d: 'Sons sintetizados (sem arquivos de áudio).' },
      { n: 'ui.js', d: 'Botões, atalhos do teclado e painéis da interface.' },
      { n: 'main.js', d: 'Liga tudo e inicia o restaurante.' }
    ] }
  ] },
  { n: 'assets', d: 'Arquivos de mídia do site: imagens e vídeos.', f: [
    { n: 'img', f: [
      { n: 'logo.svg', d: 'Logo do Pão na Chapa (topo, rodapé, login, cardápio QR).' },
      { n: 'icone.svg', d: 'Ícone da aba do navegador.' },
      { n: 'icone-192.png', d: 'Ícone da tela inicial do celular (Android).' },
      { n: 'icone-512.png', d: 'Ícone grande da tela inicial (Android).' },
      { n: 'apple-touch-icon.png', d: 'Ícone da tela inicial do iPhone.' },
      { n: 'banner.jpg', d: 'Foto de capa do banner da página inicial (aparece enquanto o vídeo carrega).' },
      { n: 'como-funciona.jpg', d: 'Capa do vídeo na página "Como cuidamos do seu pedido".' }
    ] },
    { n: 'video', f: [
      { n: 'banner.mp4', d: 'Vídeo do banner da página inicial.', m: 'O vídeo do banner também pode ser trocado pelo painel: Configurações → Banner.' },
      { n: 'como-funciona.mp4', d: 'O vídeo 3D "A vida de um pedido", versão leve (14 MB). Só baixa quando a pessoa aperta o play.' }
    ] }
  ] },
  { n: 'css', d: 'O visual do site. Cada arquivo cuida de uma parte.', f: [
    { n: 'style.css', d: 'O visual principal: cores, fontes, topo, páginas, cartões, carrinho, checkout, painéis e versão do celular.', o: [['Cores do site', '--amarelo  (no começo, :root)'], ['Topo', '.topo'], ['Cartão de produto', '.pc '], ['Barra de baixo do celular', '.barra'], ['Celular', '@media (max-width: 900px)']], m: 'Para mudar uma cor do site inteiro, troque a variável no :root (ex.: --amarelo).' },
    { n: 'fundo.css', d: 'O fundo de ícones de hamburgueria nas áreas claras e o botão "voltar ao topo".' },
    { n: 'opcoes.css', d: 'Menu de Opções (gaveta lateral) e páginas de políticas.' },
    { n: 'tema.css', d: 'Cores do tema escuro: troca as variáveis de cor quando o tema escuro está ligado. Também o seletor Claro/Escuro/Automático.' },
    { n: 'como-funciona.css', d: 'Visual da página "Como cuidamos do seu pedido".' },
    { n: 'menu.css', d: 'Cardápio virtual do QR (#menu) e o cartaz do QR, inclusive na impressão.' },
    { n: 'manutencao.css', d: 'Página "Tudo funcionando?", faixa de manutenção e seção Manutenção do painel.' },
    { n: 'acessibilidade.css', d: 'Painel de acessibilidade e os modos (alto contraste, texto maior, régua...).' },
    { n: 'celular.css', d: 'Ajustes finais do celular: menu único, botões flutuantes nos cantos, "Finalizar pedido" fixo e aba Ajustes. Carrega por último.' }
  ] },
  { n: 'ferramentas', d: 'Ferramenta de uso único.', f: [
    { n: 'gerar-chaves-push.html', d: 'Gera as chaves das notificações do celular (VAPID) no próprio navegador. Nada é enviado. Foi usada uma vez na configuração.', q: ['Por que a chave privada não está no código?', 'Porque quem tem ela consegue mandar notificação em nome do site. Ela fica só nos Secrets do Supabase.'] }
  ] },
  { n: 'js', d: 'A lógica do site. Cada arquivo é um "módulo" com uma função.', f: [
    { n: 'config.js', d: 'Endereço do Supabase e a chave PÚBLICA. Pode ficar no navegador: quem protege os dados é o RLS do banco.', q: ['A chave do banco está aberta?', 'É a chave pública, feita para o navegador. Sozinha não dá acesso a nada: o banco confere quem está logado em cada consulta (RLS). A secreta fica só no Supabase.'] },
    { n: 'padrao.js', d: 'Desenha o fundo de ícones (carrega antes da página, para não piscar). Cor e tamanho vêm do painel.' },
    { n: 'tema.js', d: 'Tema claro, escuro ou automático. Salva a escolha no celular e aplica antes da página aparecer.' },
    { n: 'dados.js', d: 'Liga no Supabase e carrega o cardápio, configurações, bairros e avaliações. Também tem as regras de preço, promoção e horário de funcionamento.', o: [['Carregar o cardápio', 'PNC.carregar'], ['Loja aberta agora?', 'PNC.abertoAgora'], ['Preço com promoção', 'PNC.precoBase']], q: ['De onde vem o cardápio?', 'Das tabelas produtos, categorias e adicionais do Supabase. O dados.js busca tudo quando o site abre (PNC.carregar).'] },
    { n: 'manutencao.js', d: 'Registra os erros que acontecem no navegador dos clientes, mostra a faixa de manutenção, a página #status e a seção Manutenção do painel.', o: [['Testes do status', 'const TESTES'], ['Registrar erro', 'registrar_erro_site']] },
    { n: 'carrinho.js', d: 'O carrinho. Fica salvo no navegador (localStorage), funciona sem login. Na hora do pedido manda só IDs e quantidades.', o: [['Adicionar item', 'adicionar(item)'], ['O que vai para o banco', 'paraPedido']], q: ['O cliente consegue mudar o preço pelo navegador?', 'Não. O carrinho manda só os IDs e as quantidades. O banco busca os preços e calcula o total na função criar_pedido.'] },
    { n: 'app.js', d: 'O coração do site: o roteador (#inicio, #cardapio...), todas as páginas do cliente, login, minha conta, checkout e acompanhamento do pedido.', o: [['Página inicial / banner', 'P.inicio'], ['Cartão de produto', 'function cartaoProduto'], ['Janela do produto', 'function abrirProduto'], ['Carrinho', 'P.carrinho'], ['Checkout (fazer pedido)', 'P.checkout'], ['Acompanhar pedido', 'P.pedido'], ['Login com Google', 'entrarComGoogle'], ['Rodapé', 'function montarRodape'], ['Mapa do entregador', 'acompanharMapa'], ['Roteador', 'function render']], m: 'Para mudar um texto de uma página, procure o texto com Ctrl+Shift+F: ele está dentro da função P.<página>.', q: ['Como o site troca de página sem recarregar?', 'É uma página só (index.html). O app.js olha o # do endereço e desenha a página certa dentro do <main> (função render).'] },
    { n: 'admin.js', d: 'Painel administrativo (#admin): pedidos, produtos, categorias, adicionais, campanhas, entrega e taxas, cupons, avaliações, estoque, relatórios, usuários e configurações.', o: [['Lista das seções do menu', 'const SECOES'], ['Pedidos ao vivo', 'async function pedidos'], ['Produtos', 'async function produtos'], ['Usuários', 'async function usuarios'], ['Configurações', 'async function config']], q: ['Como o admin recebe pedido na hora?', 'Pelo tempo real do Supabase (Realtime): quando entra uma linha nova em pedidos, o painel atualiza e toca um som.'] },
    { n: 'cozinha.js', d: 'Painel da cozinha (#cozinha). Mostra só o necessário para preparar: itens, adicionais e observações. Sem telefone, endereço ou valores.', q: ['A cozinha vê os dados do cliente?', 'Não. Ela usa a função cozinha_pedidos, que só devolve os itens. O banco não entrega telefone, endereço nem valores.'] },
    { n: 'entregador.js', d: 'Painel do entregador (#entregador): pegar entrega, sair, enviar localização e confirmar com o código de 4 números ou QR. Também o perfil público dele.', o: [['Pegar entrega', 'entregador_pegar'], ['Confirmar entrega', 'entregador_confirmar']] },
    { n: 'qr.js', d: 'Gera QR codes sem biblioteca externa (código de entrega e QR do cardápio). Aceita até 42 caracteres.' },
    { n: 'notificacoes.js', d: 'O sino de avisos no topo e o botão "Ativar notificações neste aparelho".' },
    { n: 'animacoes.js', d: 'Animações: itens aparecendo na rolagem, bolinha voando até a sacola. Desliga se o aparelho pedir menos movimento.' },
    { n: 'vitrine-cliente.js', d: 'Mostra o cardápio no fim das telas do cliente (conta, pedido, carrinho).' },
    { n: 'opcoes.js', d: 'Menu de Opções (no celular é o ☰), páginas de políticas, seletor de tema, trocar de conta e a aba Ajustes da conta.', o: [['Itens do menu', 'function itens'], ['Textos das políticas', 'politicas']] },
    { n: 'como-funciona.js', d: 'Página "Como cuidamos do seu pedido": passo a passo, tecnologia e o vídeo.' },
    { n: 'menu.js', d: 'Cardápio virtual do QR (#menu): busca e abas por categoria. Também a seção "QR do cardápio" do painel (imprimir e baixar PNG).' },
    { n: 'acessibilidade.js', d: 'O botão azul de acessibilidade: texto maior, alto contraste, parar animações, régua, leitura em voz alta e VLibras.' },
    { n: 'documentacao.js', d: 'Documentação técnica dentro do site (#docs), só para admin.' }
  ] },
  { n: 'm', d: 'Endereço curto do QR do cardápio.', f: [
    { n: 'index.html', d: 'Só redireciona para o cardápio (#menu). Existe para o QR ter um link curto (/m), porque o gerador aceita até 42 letras. NÃO renomear a pasta: o QR para de funcionar.', q: ['Por que uma pasta com uma letra só?', 'O endereço do QR precisa ser curto. hamburgueria-projeto.vercel.app/m cabe no QR; o link completo não cabia.'] }
  ] },
  { n: 'supabase', d: 'Tudo do banco de dados: estrutura, migrações e a função das notificações.', f: [
    { n: 'schema.sql', d: 'O banco inicial: cardápio, pedidos, login, regras de segurança (RLS) e Storage.' },
    { n: 'schema_completo.sql', d: 'O banco inteiro num arquivo só (29 tabelas e todas as funções). Serve para montar do zero ou mostrar a estrutura.' },
    { n: 'functions', f: [{ n: 'enviar-push', f: [{ n: 'index.ts', d: 'Edge Function (roda no servidor do Supabase, em Deno). Quando o banco cria um aviso, ela manda a notificação para os celulares da pessoa.', q: ['O que é uma Edge Function?', 'Um código que roda no servidor, não no navegador. Usamos para as notificações porque precisa da chave privada, que não pode ir para o site.'] }] }] },
    { n: 'migracoes', d: 'As melhorias do banco, uma por etapa. Só acrescentam: nunca apagam pedidos, contas ou produtos.', f: [
      { n: 'LEIA-ME.md', d: 'Guia das migrações: ordem e o que cada uma faz.' },
      { n: '001_perfis_usuarios.sql', d: 'Perfis (cliente, cozinha, entregador, admin), suspensão de contas e histórico de alterações.' },
      { n: '002_fluxo_pedidos.sql', d: 'Os 10 status do pedido, a cozinha, o histórico de quem mudou cada etapa e a proteção contra pedido duplicado.', o: [['Regra do próximo passo', 'mudar_status_pedido']] },
      { n: '002b_troca_entregadores_antigo.sql', d: 'Limpeza do sistema antigo de entregadores (só para bancos antigos).' },
      { n: '003_entregadores.sql', d: 'Entregadores: painel, código de entrega com QR, perfil público e cursos.' },
      { n: '004_cupons_fidelidade.sql', d: 'Cupons (%, entrega grátis, 1º pedido) e pontos de fidelidade, calculados no banco.' },
      { n: '005_avaliacoes.sql', d: 'Avaliações do pedido, produtos e entregador, com aprovação no painel.' },
      { n: '006_estoque_relatorios.sql', d: 'Estoque por produto (baixa no pedido, volta no cancelamento) e relatórios.' },
      { n: '007_extras.sql', d: 'Pedido agendado, gorjeta, foto do cliente, indique e ganhe e a versão final de criar_pedido (onde o preço é calculado).', o: [['Cálculo do pedido', 'function public.criar_pedido']] },
      { n: '008_notificacoes_localizacao.sql', d: 'Notificações (sino e celular), lembrete de agendado e localização do entregador.' },
      { n: '009_fundo_padrao.sql', d: 'Configurações do fundo de ícones (cor, força, tamanho).' },
      { n: '009b_ajustes_mais_pedidos_adicionais.sql', d: 'Ajustes: lista "mais pedidos" e quem vê os adicionais.' },
      { n: '010_corrige_perfil_ao_confirmar_email.sql', d: 'Correção: entregador e cozinha não voltam a ser cliente ao confirmar o e-mail.' },
      { n: '011_fixa_search_path.sql', d: 'Segurança: fixa o caminho de busca de 4 funções (aviso do Supabase).' },
      { n: '012_manutencao.sql', d: 'Manutenção: tabela erros_site, aviso aos admins e modo manutenção.' }
    ] }
  ] },
  { n: 'index.html', d: 'A única página do site. Tem o topo, o <main> (onde as páginas são desenhadas), o rodapé, a barra do celular, a janela do produto e a ordem em que os CSS e JS carregam.', o: [['Topo (logo, menu, ícones)', '<header class="topo"'], ['Onde as páginas aparecem', '<main id="app"'], ['Barra de baixo do celular', '<nav class="barra"'], ['Ordem dos scripts', '<script src="js/']], m: 'Quando um arquivo novo é criado, ele precisa ser ligado aqui (link do CSS ou script do JS). O número ?v=20 força o navegador a baixar a versão nova.', q: ['Por que só um HTML?', 'É uma SPA (aplicação de página única): o JavaScript troca o conteúdo do <main> conforme o # do endereço, sem recarregar.'] },
  { n: 'manifest.webmanifest', d: 'Permite "Adicionar à tela inicial" no celular: nome, ícones e cores do app.' },
  { n: 'MAPA-DO-CODIGO.md', d: 'Guia de onde cada passo do pedido aparece no código (arquivo e função). Bom para responder o professor.' },
  { n: 'README.md', d: 'Guia do projeto: o que faz, tecnologias, pastas, páginas, fluxo do pedido, segurança e migrações.' },
  { n: 'sw.js', d: 'Service worker: roda em segundo plano no celular, recebe as notificações com o site fechado e abre o site no toque.' }
];

/* ---------------------------------------------------------------------
   ONDE FICA NA TELA → no código
--------------------------------------------------------------------- */
window.ONDE = [
  ['Topo do site (logo, menu, sacola)', 'index.html', '<header class="topo"'],
  ['Faixa amarela de aviso no topo', 'Painel → Configurações', 'aviso (texto vem do banco)'],
  ['Banner com vídeo da página inicial', 'js/app.js', 'P.inicio → const hero'],
  ['Cartão de produto (foto, preço, +)', 'js/app.js', 'function cartaoProduto'],
  ['Janela de detalhes do produto', 'js/app.js', 'function abrirProduto'],
  ['Carrinho', 'js/app.js + js/carrinho.js', 'P.carrinho'],
  ['Finalizar pedido (checkout)', 'js/app.js', 'P.checkout'],
  ['Acompanhamento do pedido e mapa', 'js/app.js', 'P.pedido · acompanharMapa'],
  ['Login e criar conta', 'js/app.js', 'P.entrar · enviarAuth · entrarComGoogle'],
  ['Minha conta (abas)', 'js/app.js', 'P.conta'],
  ['Rodapé', 'js/app.js', 'function montarRodape'],
  ['Barra de baixo do celular', 'index.html', '<nav class="barra"'],
  ['Menu de Opções / ☰ no celular', 'js/opcoes.js', 'function itens'],
  ['Sino de notificações', 'js/notificacoes.js', 'sino'],
  ['Cardápio do QR (#menu)', 'js/menu.js', 'function pagina'],
  ['Página "Tudo funcionando?" (#status)', 'js/manutencao.js', 'paginaStatus'],
  ['Página "Como cuidamos do seu pedido"', 'js/como-funciona.js', 'const PASSOS'],
  ['Painel admin (menu da esquerda)', 'js/admin.js', 'const SECOES'],
  ['Painel da cozinha', 'js/cozinha.js', 'cozinha_pedidos'],
  ['Painel do entregador', 'js/entregador.js', 'entregador_painel'],
  ['Botão azul de acessibilidade', 'js/acessibilidade.js', 'const OPCOES'],
  ['Cores do site', 'css/style.css', ':root (--amarelo, --preto...)'],
  ['Cores do tema escuro', 'css/tema.css', 'html[data-tema="escuro"]'],
  ['Preço calculado (segurança)', 'supabase/migracoes/007_extras.sql', 'function public.criar_pedido'],
  ['Quem pode mudar o status', 'supabase/migracoes/002_fluxo_pedidos.sql', 'mudar_status_pedido']
];

/* ---------------------------------------------------------------------
   ROTEIRO (cerca de 15 minutos). quem = posição na EQUIPE (0 a 3)
--------------------------------------------------------------------- */
window.ROTEIRO = [
  { t: '1 min', quem: 1, titulo: 'Abertura', fala: [
    'Bom dia! Nós somos [nomes], e o nosso projeto é o Pão na Chapa: um site completo de pedidos para uma hamburgueria.',
    'O problema: muita hamburgueria pequena depende só de WhatsApp e aplicativos que cobram taxa alta. A ideia foi criar o próprio sistema da loja, do pedido do cliente até a entrega.',
    'Primeiro, um vídeo de 1 minuto e meio mostrando o caminho de um pedido.'
  ], fazer: 'Abrir o vídeo "A vida de um pedido" em tela cheia.' },
  { t: '1 min 40 s', quem: -1, titulo: 'Vídeo 3D', fala: ['(Vídeo rodando. Ninguém fala.)'], fazer: 'Deixar o som ligado.' },
  { t: '3 min', quem: 0, titulo: 'O site do cliente, ao vivo', fala: [
    'Esse é o site no ar, publicado na Vercel. Aqui o cliente vê o cardápio, que vem direto do banco de dados.',
    'Ao abrir um lanche, ele escolhe adicionais e tira ingredientes. Vai para o carrinho, que fica salvo no navegador.',
    'No checkout ele escolhe entrega ou retirada, cupom e pagamento. Um detalhe importante: o preço não é calculado aqui no navegador, e sim no banco. Mesmo que alguém mexa no código da página, não consegue mudar o valor.',
    'Depois do pedido, ele acompanha cada etapa ao vivo, sem atualizar a página.'
  ], fazer: 'Mostrar: cardápio → produto → carrinho → checkout → página do pedido. Trocar o tema para escuro no fim.' },
  { t: '1 min', quem: 2, titulo: 'Cardápio com QR code', fala: [
    'Para quem está na loja, criamos um cardápio pelo QR code. O dono imprime o cartaz pelo painel e põe na mesa.',
    'É só apontar a câmera: abre um cardápio feito para o celular, com busca e categorias.'
  ], fazer: 'Mostrar o QR na tela (painel → QR do cardápio) e pedir para alguém da sala apontar o celular.' },
  { t: '3 min', quem: 0, titulo: 'Os painéis da equipe', fala: [
    'Do lado da loja, cada pessoa tem o seu painel. O admin recebe o pedido na hora, com som, e aceita.',
    'A cozinha vê só o que precisa para preparar: itens e observações. Ela não vê telefone, endereço nem valores.',
    'O entregador pega a entrega, sai, e o cliente vê a moto no mapa. Na porta, ele confirma com o código de 4 números ou o QR do cliente.',
    'O admin também cuida do cardápio, cupons, pontos, estoque, avaliações e relatórios.'
  ], fazer: 'Mostrar #admin/pedidos, #cozinha e o painel do entregador (ou prints).' },
  { t: '2 min', quem: 3, titulo: 'Banco de dados e segurança', fala: [
    'Por trás de tudo está o Supabase, um banco PostgreSQL na nuvem, com 29 tabelas.',
    'A segurança fica no próprio banco, com RLS: em cada consulta ele confere quem está logado. O cliente só vê os próprios pedidos, mesmo que tente pelo console.',
    'As mudanças do banco ficam em migrações, arquivos SQL numerados de 001 a 012. Assim dá para recriar o banco do zero.',
    'E o tempo real: quando o pedido muda no banco, todas as telas recebem o aviso na hora.'
  ], fazer: 'Mostrar a pasta supabase/migracoes no VS Code e, se der, o restaurante 3D (/arquitetura) nas 3 regras.' },
  { t: '1 min', quem: 3, titulo: 'Manutenção', fala: [
    'Também pensamos em quando algo dá errado. Se acontecer um erro no navegador de um cliente, ele fica registrado e o admin recebe um aviso no celular.',
    'E a página "Tudo funcionando?" testa ao vivo o banco, o login e o tempo real.'
  ], fazer: 'Abrir #status. No painel → Manutenção, clicar em "Gerar erro de teste".' },
  { t: '1 min', quem: 2, titulo: 'Acessibilidade e celular', fala: [
    'O site também é para todo mundo: tem tema escuro e um painel de acessibilidade com texto maior, alto contraste, leitura em voz alta e tradução em Libras pelo VLibras.',
    'E foi pensado primeiro para o celular, onde a maioria das pessoas pede.'
  ], fazer: 'Abrir o botão azul de acessibilidade e ligar 2 opções.' },
  { t: '2 min', quem: 0, titulo: 'O código (VS Code)', fala: [
    'O projeto é HTML, CSS e JavaScript puros, sem framework. A pasta js tem a lógica, a css o visual, a supabase o banco, e a arquitetura é o restaurante 3D.',
    'O app.js é o coração: ele troca as páginas sem recarregar, pelo # do endereço.'
  ], fazer: 'Mostrar as pastas. Usar a aba "Arquivos" desta cola se alguém perguntar de um arquivo.' },
  { t: '1 min + perguntas', quem: 1, titulo: 'Encerramento', fala: [
    'Para fechar: o Pão na Chapa liga cliente, cozinha, entregador e gerente num sistema só, em tempo real e com a segurança no banco.',
    'Obrigado! Ficamos à disposição para perguntas.'
  ], fazer: 'Deixar o QR do site na tela (fim do vídeo ou painel).' }
];

/* ---------------------------------------------------------------------
   PERGUNTAS PROVÁVEIS DO PROFESSOR
--------------------------------------------------------------------- */
window.PERGUNTAS = [
  ['Que tecnologias vocês usaram?', 'HTML, CSS e JavaScript puros no site; Supabase no back-end (banco PostgreSQL, login, arquivos, tempo real e uma Edge Function); Vercel para hospedar; GitHub para o código.'],
  ['Por que não usaram React ou outro framework?', 'Para entender a base: manipulamos o DOM direto e fizemos o próprio roteador. O site carrega rápido e não precisa de instalação nem de build.'],
  ['O que é RLS?', 'Row Level Security: regras dentro do banco que conferem, em cada consulta, quem está logado. Mesmo com a chave pública, um cliente só consegue ler os próprios pedidos.'],
  ['A chave do Supabase está no código. Isso não é perigoso?', 'É a chave pública (anon/publishable), feita para ficar no navegador. Ela não dá poder sozinha; quem protege é o RLS. A chave secreta fica só no Supabase.'],
  ['Como garantem que ninguém muda o preço?', 'O carrinho manda só IDs e quantidades. A função criar_pedido, no banco, busca os preços e calcula total, cupom e pontos.'],
  ['Como funciona o tempo real?', 'O Supabase Realtime avisa as telas quando uma linha muda na tabela pedidos. O site redesenha a etapa sem recarregar.'],
  ['O que é uma migração?', 'Um arquivo SQL numerado com uma mudança no banco. Rodando em ordem (001 a 012), dá para montar o banco igualzinho em outro projeto.'],
  ['Como as notificações chegam no celular com o site fechado?', 'O banco cria a linha em notificacoes; um Webhook chama a Edge Function enviar-push, que manda um Web Push; o sw.js no celular mostra o aviso.'],
  ['Quantas tabelas tem o banco?', '29, como pedidos, pedido_itens, produtos, perfis, cupons, avaliacoes, notificacoes e erros_site.'],
  ['Quem pode ser administrador?', 'Só quem estiver na tabela admins_autorizados, cadastrada direto no banco. Ninguém vira admin pelo site.'],
  ['O que acontece se o site der erro?', 'O erro é registrado na tabela erros_site e o admin recebe um aviso. A página #status testa os serviços ao vivo.'],
  ['Como é feito o login com Google?', 'Pelo Supabase Auth (OAuth). O Google confirma a pessoa e o Supabase cria a sessão; um gatilho cria o perfil dela no banco.'],
  ['Onde fica o site hospedado?', 'Na Vercel, ligada ao GitHub: cada git push publica a versão nova em cerca de 1 minuto.'],
  ['Como o QR code é gerado?', 'Pelo nosso qr.js, sem biblioteca: segue o padrão ISO 18004 (correção de erro nível M). Usamos no código de entrega e no cardápio.'],
  ['O que cada um fez?', '(Responder com a verdade de cada um.)']
];

/* ---------------------------------------------------------------------
   RESUMO EM 30 SEGUNDOS
--------------------------------------------------------------------- */
window.RESUMO = [
  ['O que é', 'Site de pedidos da hamburgueria Pão na Chapa: cliente, cozinha, entregador e gerente num sistema só, em tempo real.'],
  ['Site', 'hamburgueria-projeto.vercel.app'],
  ['Tecnologias', 'HTML, CSS, JavaScript puros + Supabase (PostgreSQL, Auth, Storage, Realtime, Edge Function) + Vercel + GitHub.'],
  ['Banco', '29 tabelas, migrações 001 a 012, segurança com RLS.'],
  ['Segurança em 3 frases', '1) O preço é calculado no banco. 2) RLS: cada um só vê o que é seu. 3) A chave do site é pública; a secreta fica no Supabase.'],
  ['Fluxo do pedido', 'Aguardando confirmação → confirmado → em preparo → pronto → aguardando entregador → saiu para entrega → entregue.'],
  ['Extras', 'Cupons, pontos, avaliações, estoque, relatórios, agendamento, gorjeta, notificações no celular, mapa do entregador, cardápio QR, status do site, tema escuro e acessibilidade com VLibras.']
];
