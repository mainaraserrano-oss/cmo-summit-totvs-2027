export type Tone = 'high' | 'low' | 'neutral'

export type Card = { title: string; text: string; tag?: string; photo?: string; link?: { label: string; href: string } }

export type Point = { title: string; text: string; done?: boolean }

export type Shot = { src: string; place: string; caption: string }

export type Slide =
  | { kind: 'intro'; kicker: string; text: string; bg: string }
  | { kind: 'cover'; kicker: string; title: string; accent: string; sub: string; bg?: string; logo?: string }
  | { kind: 'chapter'; title: string; sub: string; bg?: string }
  | { kind: 'statement'; text: string; by?: string; bg?: string }
  | { kind: 'stats'; title: string; items: { value: string; label: string; text?: string }[]; note?: string; audience?: { title: string; highlight: string; highlightText: string; items: { value: number; label: string }[] } }
  | { kind: 'cards'; title: string; sub?: string; tone?: Tone; items: Card[] }
  | { kind: 'split'; title: string; sub: string; points: Point[]; image?: string; imageAlt?: string }
  | { kind: 'feature'; kicker?: string; title: string; text: string; image: string; images?: string[]; points?: Point[]; flip?: boolean; portrait?: boolean; caption?: string }
  | { kind: 'photo'; kicker?: string; title: string; text: string; bg: string }
  | { kind: 'versus'; title: string; sub?: string; left: string; right: string; leftLogo?: string; rightLogo?: string; rows: { label: string; left: string; right: string }[] }
  | { kind: 'media'; title: string; caption: string; src?: string }
  | { kind: 'mosaic'; kicker?: string; title: string; sub?: string; items: { src: string; caption: string }[] }
  | { kind: 'gallery'; title: string; sub?: string; items: Shot[] }
  | { kind: 'stage'; index: number; total: number; title: string; text: string; shots: Shot[] }
  | { kind: 'end'; title: string; sub: string; bg?: string }

export type Chapter = { title: string; slides: Slide[] }

export const logos = { evento: 'logos/cmo-totvs.png' }

export const deck: { name: string; author: string; chapters: Chapter[] } = {
  name: 'TOTVS no CMO Summit 2027',
  author: 'TD // Transformação Digital',
  chapters: [
    {
      title: 'Abertura',
      slides: [
        { kind: 'cover', kicker: 'Onboarding · Patrocínio personalizado', title: 'CMO Summit 27 e TOTVS', accent: '', sub: '09 e 10 de março de 2027\nExpo Center Norte, São Paulo', logo: logos.evento },
        { kind: 'stats', title: 'O CMO Summit', items: [{ value: '+8,2 mil', label: 'Pessoas únicas em 2026' }, { value: '+12,6 mil', label: 'Visitantes em 2026' }, { value: '2', label: 'Dias de evento em 2027' }, { value: '10 h', label: 'De programação por dia' }], audience: { title: 'Qualificação do público', highlight: '+85%', highlightText: 'cargos decisores', items: [{ value: 40, label: 'C-Level, diretor, fundador e sócio' }, { value: 45, label: 'Gerente, head, coordenador e supervisor' }, { value: 13, label: 'Analistas' }, { value: 2, label: 'Estagiário e estudante' }] } },
      ],
    },
    {
      title: 'Nosso time',
      slides: [
        { kind: 'chapter', title: 'Nosso time', sub: 'Quem acompanha a TOTVS do onboarding ao pós-evento.' },
        { kind: 'cards', title: 'Com quem você fala', tone: 'high', items: [
          { tag: 'Customer Success', title: 'Mainara Wilson', photo: 'midia/mainara.png', text: 'Responsável pelo atendimento da TOTVS do onboarding ao pós-evento. Acompanhamento de entregas, materiais, prazos e aprovações, disponível sempre que precisarem.', link: { label: 'WhatsApp', href: 'https://wa.me/5511940849780' } },
          { tag: 'Coordenação', title: 'Gabriela Sander', photo: 'midia/gabriela.png', text: 'Coordenadora do time de Customer Success.', link: { label: 'WhatsApp', href: 'https://wa.me/5511911936246488' } },
          { tag: 'Lives', title: 'Live semanal', text: 'Quartas, às 11h. A partir de 05 de janeiro, todas as quartas-feiras, com orientações e novidades para patrocinadores.' },
        ] },
        { kind: 'split', title: 'Canais de atendimento', sub: 'Onde acompanhar o projeto no dia a dia.', points: [
          { title: 'Portal do patrocinador · CAEX Digital', text: 'Entregas, prazos, materiais e contratação de extras. O acesso é liberado depois do onboarding.' },
          { title: 'Comunidade no WhatsApp', text: 'Grupo dos patrocinadores do CMO Summit 2027, com avisos e informações operacionais.' },
          { title: 'Contato direto com a CS', text: 'Dúvidas e aprovações do projeto passam pela Mainara.' },
        ] },
      ],
    },
    {
      title: 'Projeto customizado',
      slides: [
        { kind: 'chapter', title: 'Projeto customizado', sub: '' },
        { kind: 'cards', title: 'Entregáveis', sub: 'Pré-evento e evento presencial.', tone: 'high', items: [
          { tag: 'Pré-evento', title: 'Logo no site', text: 'Marca TOTVS no site do CMO Summit.' },
          { tag: 'Pré-evento', title: 'Logo nos e-mails', text: 'Marca TOTVS nos e-mails do evento.' },
          { tag: 'Pré-evento', title: 'Matéria editorial', text: 'Publicada antes do evento.' },
          { tag: 'Evento', title: 'Estande de 78 m²', text: 'Montado pela montadora do evento.' },
          { tag: 'Evento', title: 'Coletor de dados', text: 'Captura de leads pelo app TD Capture.' },
          { tag: 'Evento', title: 'Comerciais de 45 s', text: 'Exibição do comercial da TOTVS.' },
          { tag: 'Evento', title: 'Cobertura Mundo do Marketing', text: 'Cobertura editorial do evento.' },
          { tag: 'Evento', title: 'Cobertura de stories', text: 'Nos stories oficiais @cmosummit.' },
        ] },
        { kind: 'cards', title: 'Entregáveis', sub: 'Conteúdo e pós-evento.', tone: 'high', items: [
          { tag: 'Conteúdo', title: '4 roundtables by TOTVS', text: 'Mesas com a assinatura da marca.' },
          { tag: 'Conteúdo', title: '1 palestra ou entrevista', text: '' },
          { tag: 'Conteúdo', title: 'Comercial no Hype Stage', text: 'Exibição do comercial de 45 s no palco.' },
          { tag: 'Pós-evento', title: 'Relatório pós-evento', text: 'Resultados da participação da TOTVS.' },
        ] },
        { kind: 'stats', title: 'Ingressos', items: [
          { value: '90', label: 'Passaporte', text: '2 dias, palestras e palcos, matchmaking, certificado, resumos em IA, conteúdo online e CMO Night.' },
          { value: '10', label: 'VIP Cortesia', text: 'Tudo do Pass, mais credenciamento rápido, lugares marcados nas primeiras fileiras, eat and drinks na Área VIP e hot seats com speakers.' },
          { value: '4', label: 'Ultra Cortesia', text: 'Tudo do VIP, mais o Offstage, com networking com palestrantes, mentores e CMOs, e almoço executivo nos 2 dias.' },
          { value: '10', label: 'Expositor', text: 'Para o time no estande, com acesso ao coletor de dados.' },
          { value: '6', label: 'Staff', text: 'Para prestadores de serviço do estande, sem circulação pelo evento.' },
        ], note: 'Prazo de distribuição: 19/02.' },
        { kind: 'feature', title: 'Estande Diamante', text: 'Montado pela montadora do evento, pronto para receber a TOTVS.', image: 'midia/estande-diamante.jpg', caption: 'Imagem ilustrativa. Layout em construção.', points: [{ title: '78 m²', text: 'Metragem do estande.' }, { title: '10 KVA', text: 'Energia disponível.' }] },
        { kind: 'cards', title: 'Hype Stage', sub: 'O palco que a TOTVS assina. O layout final será apresentado em breve.', tone: 'high', items: [
          { tag: 'Marca', title: 'Assinatura do palco', text: 'Branding e vinhetas TOTVS no Hype Stage.' },
          { tag: 'Mídia', title: 'Vídeo comercial', text: 'Exibição do vídeo de 45 s da TOTVS no palco.' },
          { tag: 'Conteúdo', title: '4 conteúdos by TOTVS', text: 'Conteúdos próprios da marca no Hype Stage.' },
        ] },
      ],
    },
    {
      title: 'Calendário',
      slides: [
        { kind: 'split', title: 'Datas do projeto', sub: 'Cada data é o limite para o envio ou a etapa correspondente.', points: [
          { title: '05/02 · Vídeo comercial', text: 'Envio do vídeo de 45 s para o Hype Stage.' },
          { title: '12/02 · Artes do estande', text: 'Arquivos para a montagem pela TD.' },
          { title: '19/02 · Ingressos e visita técnica', text: 'Distribuição dos ingressos e agendamento da visita.' },
          { title: '03 a 07/03 · Montagem', text: 'Das 08h às 22h, feita pela organização.' },
          { title: '08/03 · Visita técnica', text: 'A partir das 14h. Credenciamento, entrada de materiais e cadastro dos coletores.' },
          { title: '09 e 10/03 · CMO Summit 2027', text: 'Das 09h às 19h, no Expo Center Norte.' },
        ] },
      ],
    },
    {
      title: 'No evento',
      slides: [
        { kind: 'split', title: 'Informações gerais', sub: 'Expo Center Norte · Rua José Bernardo Pinto, 333, Vila Guilherme, São Paulo.', points: [
          { title: 'Acessos', text: 'Expositores a partir das 08h. Visitantes a partir das 09h.' },
          { title: 'Carga e descarga', text: 'Docas na Rua Coronel Marques Ribeiro, 200. Abastecimento das 07h às 08h nos dias de evento.' },
          { title: 'Desmontagem', text: 'A partir das 23h de 10/03.' },
          { title: 'Energia', text: 'Pavilhão em 220 V. KVA extra pode ser contratado pelo CAEX Digital.' },
        ] },
        { kind: 'cards', title: 'Regras de convivência', sub: 'Itens proibidos estão sujeitos a multa.', tone: 'low', items: [
          { title: 'Panfletagem nos corredores', text: 'Ativações acontecem só dentro do estande.' },
          { title: 'Drones', text: 'Uso proibido nas dependências do evento.' },
          { title: 'Equipamentos elétricos', text: 'Só com aprovação prévia da sua CS.' },
          { title: 'Mascotes', text: 'Podem ficar apenas dentro do estande.' },
          { title: 'Volume de som', text: 'Mantenha músicas e ativações em nível adequado.' },
          { title: 'Convivência', text: 'Respeite os estandes vizinhos e evite odores fortes de alimentos.' },
        ] },
      ],
    },
    {
      title: 'Próximos passos',
      slides: [
        { kind: 'split', title: 'Próximos passos', sub: 'O que fazemos juntos a partir de hoje.', image: 'midia/mapa-totvs.jpg', imageAlt: 'Planta do evento com o estande da TOTVS em destaque', points: [
          { title: 'Estande escolhido', text: 'Diamante, 78 m². Na planta, o espaço da TOTVS em destaque.', done: true },
          { title: 'Alinhamento com a curadoria', text: 'Temas e convidados dos conteúdos da TOTVS.' },
          { title: 'Acesso ao CAEX Digital', text: 'Liberado depois deste onboarding, para o controle operacional: entregas, prazos, materiais e extras.' },
          { title: 'Preparar o vídeo comercial', text: 'Envio até 05/02.' },
        ] },
        { kind: 'end', title: 'Obrigado', sub: 'CMO Summit 2027 · 09 e 10 de março · São Paulo' },
      ],
    },
  ],
}
