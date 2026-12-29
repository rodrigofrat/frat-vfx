/* =====================================================================
   FRAT.VFX — ARQUIVO DE CONFIGURAÇÃO
   Tudo o que muda no site fica aqui: e-mail, capas, vídeos, títulos e legendas.
   Edite, salve e recarregue a página.

   COMO INSERIR UM VÍDEO (vale para reel, Motion, Reels & Shorts e Outros):
     MP4 local ........ video: "midia/videos/meu-video.mp4"
     Link do YouTube .. video: "https://www.youtube.com/watch?v=XXXXXXXXXXX"
                        (também aceita youtu.be/..., /shorts/... e /embed/...)
   Nos dois casos o vídeo toca dentro do portfólio.

   Capas e fotos: coloque o arquivo na pasta indicada mantendo o nome,
   ou troque o caminho abaixo. Enquanto o arquivo não existir, o site
   mostra uma capa provisória.
   ===================================================================== */

window.FRAT_CONFIG = {

  email: "contato.rodrigofrat@gmail.com",

  // Logo: versão preta (fundos claros) e branca (fundos escuros)
  logo: {
    preto: "midia/logo/frat-vfx-preto.png",
    branco: "midia/logo/frat-vfx-branco.png"
  },

  // Mostra o caminho do arquivo nas capas provisórias (ajuda a saber o que falta).
  // Mude para false antes de publicar, se preferir.
  mostrarCaminhos: true,

  // ---------- CAPAS DOS 4 CARDS DA ABERTURA ----------
  capasAbertura: {
    motion: "midia/capas/motion.jpg",   // frame de um trabalho de motion
    eu:     "midia/capas/eu.jpg",       // sua foto (o site deixa em P&B)
    reels:  "midia/capas/reels.jpg",    // frame de uma edição curta
    longos: "midia/capas/videos-longos.svg",
    outros: "midia/capas/outros.jpg"    // você operando a câmera
  },

  // ---------- REEL DE APRESENTAÇÃO (seção Sobre mim) ----------
  reel: {
    titulo: "Reel FRAT.VFX",
    capa: "midia/capas/reel-capa.jpg",
    video: "midia/videos/web/reel-frat.mp4"
    // video: "https://www.youtube.com/watch?v=XXXXXXXXXXX"
  },

  sobre: {
    texto: "Sou Rodrigo Melo, também conhecido como Frat. Faço vídeo desde 2014 e fundei a FRAT.VFX. Trabalho com edição de vídeo, motion design e captação. Meu canal no YouTube chegou a 1,4 milhão de inscritos.",
    // icone é opcional: se o arquivo existir, substitui a sigla
    ferramentas: [
      { nome: "After Effects", sigla: "Ae", icone: "midia/icones/after-effects.png" },
      { nome: "Premiere Pro",  sigla: "Pr", icone: "midia/icones/premiere-pro.png" },
      { nome: "CapCut",        sigla: "Cc", icone: "midia/icones/capcut.png" },
      { nome: "Claude",        sigla: "Cl", icone: "midia/icones/claude.png" },
      { nome: "ChatGPT",       sigla: "Gp", icone: "midia/icones/chatgpt.png" }
    ]
  },

  // ---------- MOTION (trabalhos completos, verticais) ----------
  // Para adicionar um projeto, copie um bloco { ... }, cole no fim e edite.
  // "papel" é opcional — deixe "" para não mostrar descrição.
  motion: [
    { objetivo: "didatico", titulo: "Programa Estrelas — Agência NP", papel: "Animação 2D desenvolvida para a Agência NP, apresentando o Programa Estrelas, seus benefícios e premiações para criadores.", capa: "midia/capas/motion-07-editorial.svg", video: "midia/videos/web/programa-estrelas.mp4", formato: "vertical" },
    { objetivo: "didatico", titulo: "Ayurveda — os três doshas", papel: "Animação 2D para uma médica, apresentando Vata, Pitta e Kapha em um conteúdo educativo sobre Ayurveda.", capa: "midia/capas/motion-01-editorial.svg?v=2", video: "midia/videos/web/motion-01.mp4" },
    { objetivo: "didatico", titulo: "Dicas de canto — Respiração", papel: "Motion 2D para uma escola de música, com dicas de respiração para ajudar os alunos a desenvolver a técnica vocal.", capa: "midia/capas/motion-02-editorial.svg?v=3", video: "midia/videos/web/dicas-canto-respiracao.mp4" },
    { objetivo: "didatico", titulo: "Superliga do LIVE Fest", papel: "Animação 2D para a Odoya, explicando as etapas da Superliga, a pontuação e os bônus da campanha do LIVE Fest.", capa: "midia/capas/motion-05-editorial.svg?v=2", video: "midia/videos/web/motion-05.mp4" },
    { objetivo: "conversao", titulo: "Quando a cobrança não acaba", papel: "Motion 2D para Daiane Santos sobre autocobrança, criado para gerar identificação com o tema e ajudar a atrair novos clientes.", capa: "midia/capas/motion-06-editorial.svg?v=2", video: "midia/videos/web/motion-06.mp4" }
  ],

  // ---------- REELS & SHORTS (vídeos curtos, 9:16) ----------
  longos: [
    { titulo: "Vídeo para Isabella Bertoli (influencer fitness)", descricao: "Responsável por toda a captação e edição do vídeo, da gravação à finalização. Desenvolvi também os motions de curtir, inscrever-se e ativar notificações, a animação do cupom Dark Lab e as demais animações presentes no vídeo.", capa: "https://i.ytimg.com/vi/uuGNCZx9W0Q/maxresdefault.jpg", video: "https://youtu.be/uuGNCZx9W0Q", duracao: "47min30s" }
  ],

  shorts: [
    {"objetivo":"didatico","titulo":"Como evitar violações nas lives","papel":"Vídeo educativo para a Agência NP, com apresentação e motion design 2D sobre segurança e prevenção de violações no TikTok LIVE.","capa":"midia/capas/FRAT_VFX_01_Verde_Acido.png","video":["midia/videos/web/tiktok-lives-seguras.mp4.part00","midia/videos/web/tiktok-lives-seguras.mp4.part01","midia/videos/web/tiktok-lives-seguras.mp4.part02","midia/videos/web/tiktok-lives-seguras.mp4.part03","midia/videos/web/tiktok-lives-seguras.mp4.part04"],"formato":"vertical"},
    {"objetivo":"didatico","titulo":"Diretrizes do TikTok LIVE","papel":"Vídeo explicativo para a Agência NP sobre as diretrizes do TikTok LIVE, combinando gravação e motion design 2D.","capa":"midia/capas/FRAT_VFX_05_Laranja_Fluor.png","video":["midia/videos/web/diretrizes-tiktok-live.mp4.part00","midia/videos/web/diretrizes-tiktok-live.mp4.part01","midia/videos/web/diretrizes-tiktok-live.mp4.part02","midia/videos/web/diretrizes-tiktok-live.mp4.part03","midia/videos/web/diretrizes-tiktok-live.mp4.part04"],"formato":"vertical"},
    { objetivo: "didatico", titulo: "Vem aí o TikTok LIVE Fest", papel: "Vídeo para a Agência DP anunciando o início do TikTok LIVE Fest.", capa: "midia/capas/FRAT_VFX_03_Azul_Klein.png", video: "midia/videos/web/short-01.mp4" },
    { objetivo: "didatico", titulo: "Bônus de batalha do LIVE Fest", papel: "Vídeo explicativo para ajudar os streamers da Agência NP a usar o bônus de batalha durante o LIVE Fest.", capa: "midia/capas/FRAT_VFX_04_Rosa_Chiclete.png", video: "midia/videos/web/short-03-bonus-batalha.mp4" },
    { objetivo: "autoral", titulo: "Gym Frat — Treino de upper", papel: "Registro da minha rotina de treino para meu perfil fitness, com cortes dinâmicos e elementos 3D integrados às cenas.", capa: "midia/capas/FRAT_VFX_06_Roxo_Ultravioleta.png", video: "midia/videos/web/gym-frat-upper.mp4", formato: "horizontal" }
  ],

  // ---------- OUTROS — Bastidores de gravação ----------
  // tipo: "foto" ou "video"   |   formato: "horizontal" ou "vertical"
  // Foto:  { tipo: "foto",  arquivo: "midia/fotos/bastidor-07.jpg", formato: "vertical", legenda: "..." }
  // Vídeo: { tipo: "video", video: "midia/videos/bastidor-08.mp4", capa: "midia/capas/bastidor-08.jpg", formato: "horizontal", legenda: "..." }
  outros: [
    { tipo: "foto",  arquivo: "midia/fotos/bastidor-01.jpg", formato: "vertical", legenda: "No set" },
    { tipo: "video", video: "midia/videos/web/bastidor-02.mp4", capa: "midia/capas/bastidor-02.jpg", formato: "vertical", legenda: "Filmando com uma YouTuber fitness" },
    { tipo: "foto",  arquivo: "midia/fotos/bastidor-03.jpg", formato: "vertical", legenda: "Apresentação e entrevistas como host em um evento na sede do TikTok." }
  ]
};
