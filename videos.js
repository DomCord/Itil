const VideosModule = (() => {
  const VALUE_INSIGHTS_VIDEOS = [
    {
      title: 'Itil® Fund v5 | Introdução',
      embedUrl: 'https://www.youtube.com/embed/vbCxB-uBj5E',
      youtubeUrl: 'https://www.youtube.com/watch?v=vbCxB-uBj5E'
    },
    {
      title: 'Itil® Fund v5 | Termos e Definições Essenciais 1',
      embedUrl: 'https://www.youtube.com/embed/LhydPc-pZqE?list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka',
      youtubeUrl: 'https://www.youtube.com/watch?v=LhydPc-pZqE&list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka'
    },
    {
      title: 'Itil® Fund v5 | Termos e Definições Essenciais 2',
      embedUrl: 'https://www.youtube.com/embed/XGNYob1gJtQ?list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka',
      youtubeUrl: 'https://www.youtube.com/watch?v=XGNYob1gJtQ&list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka'
    },
    {
      title: 'Itil® Fund v5 | Termos e Definições Essenciais 3',
      embedUrl: 'https://www.youtube.com/embed/jO2_isY704A?list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka',
      youtubeUrl: 'https://www.youtube.com/watch?v=jO2_isY704A&list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka'
    },
    {
      title: 'Itil® Fund v5 | Termos e Definições Essenciais 4',
      embedUrl: 'https://www.youtube.com/embed/VvHoNw_8UAI?list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka',
      youtubeUrl: 'https://www.youtube.com/watch?v=VvHoNw_8UAI&list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka'
    },
    {
      title: 'Itil® Fund v5 | Termos e Definições Essenciais 5',
      embedUrl: 'https://www.youtube.com/embed/y-4HIwNcOhM?list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka',
      youtubeUrl: 'https://www.youtube.com/watch?v=y-4HIwNcOhM&list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka'
    },
    {
      title: 'Itil® Fund v5 | Resumo de Termos e Definições Essenciais',
      embedUrl: 'https://www.youtube.com/embed/qsd-DOWHNys?list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka',
      youtubeUrl: 'https://www.youtube.com/watch?v=qsd-DOWHNys&list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka'
    },
    {
      title: 'Itil® Fund v5 | As 4 Dimensões',
      embedUrl: 'https://www.youtube.com/embed/0GXsP4CcNl0?list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka',
      youtubeUrl: 'https://www.youtube.com/watch?v=0GXsP4CcNl0&list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka'
    },
    {
      title: 'Itil® Fund v5 | Resumo das 4 Dimensões',
      embedUrl: 'https://www.youtube.com/embed/N11xgWjiHT0?list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka',
      youtubeUrl: 'https://www.youtube.com/watch?v=N11xgWjiHT0&list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka'
    },
    {
      title: 'Itil® Fund v5 | Ciclo de Vida do Produto e do Serviço',
      embedUrl: 'https://www.youtube.com/embed/s0kItKeqbKY?list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka',
      youtubeUrl: 'https://www.youtube.com/watch?v=s0kItKeqbKY&list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka'
    },
    {
      title: 'Itil® Fund v5 | Sistema de Valor',
      embedUrl: 'https://www.youtube.com/embed/YWRjTfD9Ask?list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka',
      youtubeUrl: 'https://www.youtube.com/watch?v=YWRjTfD9Ask&list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka'
    },
    {
      title: 'Itil® Fund v5 | Os Princípios Orientadores 1',
      embedUrl: 'https://www.youtube.com/embed/j_5aWJJ6ucM?list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka',
      youtubeUrl: 'https://www.youtube.com/watch?v=j_5aWJJ6ucM&list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka'
    },
    {
      title: 'Itil® Fund v5 | Os Princípios Orientadores 2',
      embedUrl: 'https://www.youtube.com/embed/4Kf5U2V7MWU?list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka',
      youtubeUrl: 'https://www.youtube.com/watch?v=4Kf5U2V7MWU&list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka'
    },
    {
      title: 'Itil® Fund v5 | Governança de tecnologia digital',
      embedUrl: 'https://www.youtube.com/embed/7ox18qIqt0g?list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka',
      youtubeUrl: 'https://www.youtube.com/watch?v=7ox18qIqt0g&list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka'
    },
    {
      title: 'Itil® Fund v5 | Práticas e Guias Práticos',
      embedUrl: 'https://www.youtube.com/embed/i4QX_hS4xcI?list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka',
      youtubeUrl: 'https://www.youtube.com/watch?v=i4QX_hS4xcI&list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka'
    },
    {
      title: 'Itil® Fund v5 | Melhoria Contínua',
      embedUrl: 'https://www.youtube.com/embed/bLULqrghPPs?list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka',
      youtubeUrl: 'https://www.youtube.com/watch?v=bLULqrghPPs&list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka'
    },
    {
      title: 'Itil® Fund v5 | Atividade de Cadeia de Valor - Descubra',
      embedUrl: 'https://www.youtube.com/embed/xb08iuldhoQ?list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka',
      youtubeUrl: 'https://www.youtube.com/watch?v=xb08iuldhoQ&list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka'
    },
    {
      title: 'Itil® Fund v5 | Atividade de Cadeia de Valor - Design',
      embedUrl: 'https://www.youtube.com/embed/W0D6vk631ck?list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka',
      youtubeUrl: 'https://www.youtube.com/watch?v=W0D6vk631ck&list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka'
    },
    {
      title: 'Itil® Fund v5 | Atividade da Cadeia de Valor - Adquirir',
      embedUrl: 'https://www.youtube.com/embed/6saxFBHQfrY?list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka',
      youtubeUrl: 'https://www.youtube.com/watch?v=6saxFBHQfrY&list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka'
    },
    {
      title: 'Itil® Fund v5 | Atividade de Cadeia de Valor - Construção',
      embedUrl: 'https://www.youtube.com/embed/l3c3MO8tpHE?list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka',
      youtubeUrl: 'https://www.youtube.com/watch?v=l3c3MO8tpHE&list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka'
    },
    {
      title: 'Itil® Fund v5 | Atividade de Cadeia de Valor - Transição',
      embedUrl: 'https://www.youtube.com/embed/U5CkYT-5oBI?list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka',
      youtubeUrl: 'https://www.youtube.com/watch?v=U5CkYT-5oBI&list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka'
    },
    {
      title: 'Itil® Fund v5 | Atividade da cadeia de valor - Operar',
      embedUrl: 'https://www.youtube.com/embed/Zq3TRr_f5z0?list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka',
      youtubeUrl: 'https://www.youtube.com/watch?v=Zq3TRr_f5z0&list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka'
    },
    {
      title: 'Itil® Fund v5 | Atividade da cadeia de valor - Entrega',
      embedUrl: 'https://www.youtube.com/embed/p1ql3bMTPvs?list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka',
      youtubeUrl: 'https://www.youtube.com/watch?v=p1ql3bMTPvs&list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka'
    },
    {
      title: 'Itil® Fund v5 | Atividade da cadeia de valor - Suporte',
      embedUrl: 'https://www.youtube.com/embed/PGO3An3xaoQ?list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka',
      youtubeUrl: 'https://www.youtube.com/watch?v=PGO3An3xaoQ&list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka'
    },
    {
      title: 'Itil® Fund v5 | Resumo do Sistema de Valores',
      embedUrl: 'https://www.youtube.com/embed/DBeckaHW7E4?list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka',
      youtubeUrl: 'https://www.youtube.com/watch?v=DBeckaHW7E4&list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka'
    },
    {
      title: 'Itil® Fund v5 | Fluxos de Valor',
      embedUrl: 'https://www.youtube.com/embed/xkPbkxicMlo?list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka',
      youtubeUrl: 'https://www.youtube.com/watch?v=xkPbkxicMlo&list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka'
    },
    {
      title: 'Itil® Fund v5 | Tipos e Mapeamento de Fluxos de Valor',
      embedUrl: 'https://www.youtube.com/embed/TVFKjlaTJ6Y?list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka',
      youtubeUrl: 'https://www.youtube.com/watch?v=TVFKjlaTJ6Y&list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka'
    },
    {
      title: 'Itil® Fund v5 | Objetivo e Modelo Operacional',
      embedUrl: 'https://www.youtube.com/embed/OFPGmKUpuBU?list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka',
      youtubeUrl: 'https://www.youtube.com/watch?v=OFPGmKUpuBU&list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka'
    },
    {
      title: 'Itil® Fund v5 | Resumo dos Fluxos de Valor',
      embedUrl: 'https://www.youtube.com/embed/3GyErcvnY2A?list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka',
      youtubeUrl: 'https://www.youtube.com/watch?v=3GyErcvnY2A&list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka'
    },
    {
      title: 'ITIL® (versão 5) Foundation | ITIL® e IA',
      embedUrl: 'https://www.youtube.com/embed/WoqextDpuKg?list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka',
      youtubeUrl: 'https://www.youtube.com/watch?v=WoqextDpuKg&list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka'
    },
    {
      title: 'ITIL® (versão 5) Foundation | ITIL® e outras estruturas',
      embedUrl: 'https://www.youtube.com/embed/s4ffkWwtURM?list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka',
      youtubeUrl: 'https://www.youtube.com/watch?v=s4ffkWwtURM&list=PLVzkjYR3xN1XaFk5lr-xcrdXz64LuM2ka'
    }
  ];

  const VIDEO_LIBRARY = [
    {
      id: 'value-insights',
      name: 'Canal Value Insights',
      sourceUrl: 'https://www.youtube.com/@valueinsights',
      sourceLabel: 'Acessar canal',
      videos: VALUE_INSIGHTS_VIDEOS
    },
    {
      id: 'aksolution',
      name: 'Conferência AKSolution',
      videos: [
        {
          title: 'Conferência AKSolution',
          embedUrl: 'https://drive.google.com/file/d/1Fykechpnga4ByuvWK5HvAjRc0xRpG0TI/preview',
          sourceUrl: 'https://drive.google.com/file/d/1Fykechpnga4ByuvWK5HvAjRc0xRpG0TI/view?usp=sharing',
          provider: 'google-drive'
        }
      ]
    },
    {
      id: 'videos-oficiais',
      name: 'Vídeos Oficiais',
      videos: [
        'e581a076-0c24-43a5-8955-f69c3330e1f3',
        '25c65a04-8659-4e47-b911-03554232410f',
        '6dc354b3-a954-42d3-aab9-af2050342935',
        '2f2f2ecd-a5a8-4514-ae18-0fbeca11cc1e'
      ].map((id, index) => {
        const embedUrl = `https://goiasgovbr-my.sharepoint.com/personal/rafael_cordeiro_goias_gov_br/_layouts/15/embed.aspx?UniqueId=${id}&embed=%7B%22ust%22%3Afalse%2C%22hv%22%3A%22CopyEmbedCode%22%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create`;
        return { title: `Parte ${index + 1}`, embedUrl, sourceUrl: embedUrl, provider: 'sharepoint' };
      })
    }
  ];

  const TENABLE_VIDEO_LIBRARY = [
    {
      id: 'tenable-vulnerability-management',
      name: 'Tenable Vulnerability Management',
      videos: [
        {
          title: 'Gerenciamento de Vulnerabilidades Tenable | Criação de Varreduras de Agente Nessus',
          embedUrl: 'https://www.youtube.com/embed/kj1EfweEEgM',
          youtubeUrl: 'https://www.youtube.com/watch?v=kj1EfweEEgM'
        }
      ]
    }
  ];

  const LOGICAL_REASONING_VIDEO_LIBRARY = [
    {
      id: 'analise-combinatoria',
      name: 'Análise Combinatória',
      videos: [
        {
          title: 'Raciocínio Lógico — Análise Combinatória — Parte 1',
          embedUrl: 'https://goiasgovbr-my.sharepoint.com/personal/rafael_cordeiro_goias_gov_br/_layouts/15/embed.aspx?UniqueId=aad2760a-a014-41d3-beb3-b284c4a29a49&embed=%7B%22ust%22%3Afalse%2C%22hv%22%3A%22CopyEmbedCode%22%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create',
          sourceUrl: 'https://goiasgovbr-my.sharepoint.com/personal/rafael_cordeiro_goias_gov_br/_layouts/15/embed.aspx?UniqueId=aad2760a-a014-41d3-beb3-b284c4a29a49&embed=%7B%22ust%22%3Afalse%2C%22hv%22%3A%22CopyEmbedCode%22%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create',
          provider: 'sharepoint'
        }
      ]
    },
    {
      id: 'cardinalidade-conjuntos',
      name: 'Cardinalidade dos Conjuntos',
      videos: [
        {
          title: 'Cardinalidade dos conjuntos v1',
          embedUrl: 'https://goiasgovbr-my.sharepoint.com/personal/rafael_cordeiro_goias_gov_br/_layouts/15/embed.aspx?UniqueId=577286ff-c12a-4016-9cb6-6a7dc62695d7&embed=%7B%22ust%22%3Afalse%2C%22hv%22%3A%22CopyEmbedCode%22%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create',
          sourceUrl: 'https://goiasgovbr-my.sharepoint.com/personal/rafael_cordeiro_goias_gov_br/_layouts/15/embed.aspx?UniqueId=577286ff-c12a-4016-9cb6-6a7dc62695d7&embed=%7B%22ust%22%3Afalse%2C%22hv%22%3A%22CopyEmbedCode%22%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create',
          provider: 'sharepoint'
        }
      ]
    },
    {
      id: 'conectivo-tabela-verdade',
      name: 'Conectivo e Tabela Verdade',
      videos: [
        {
          title: 'Conectivo e tabela verdade v1',
          embedUrl: 'https://goiasgovbr-my.sharepoint.com/personal/rafael_cordeiro_goias_gov_br/_layouts/15/embed.aspx?UniqueId=e16653b7-dd30-40f4-ad9c-8a47d25132c5&embed=%7B%22ust%22%3Afalse%2C%22hv%22%3A%22CopyEmbedCode%22%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create',
          sourceUrl: 'https://goiasgovbr-my.sharepoint.com/personal/rafael_cordeiro_goias_gov_br/_layouts/15/embed.aspx?UniqueId=e16653b7-dd30-40f4-ad9c-8a47d25132c5&embed=%7B%22ust%22%3Afalse%2C%22hv%22%3A%22CopyEmbedCode%22%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create',
          provider: 'sharepoint'
        },
        {
          title: 'Conectivo e tabela verdade Parte 1',
          embedUrl: 'https://goiasgovbr-my.sharepoint.com/personal/rafael_cordeiro_goias_gov_br/_layouts/15/embed.aspx?UniqueId=4895b2fb-7266-48ea-a8dd-8b1da796440f&embed=%7B%22ust%22%3Afalse%2C%22hv%22%3A%22CopyEmbedCode%22%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create',
          sourceUrl: 'https://goiasgovbr-my.sharepoint.com/personal/rafael_cordeiro_goias_gov_br/_layouts/15/embed.aspx?UniqueId=4895b2fb-7266-48ea-a8dd-8b1da796440f&embed=%7B%22ust%22%3Afalse%2C%22hv%22%3A%22CopyEmbedCode%22%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create',
          provider: 'sharepoint'
        },
        {
          title: 'Conectivo e tabela verdade Parte 2',
          embedUrl: 'https://goiasgovbr-my.sharepoint.com/personal/rafael_cordeiro_goias_gov_br/_layouts/15/embed.aspx?UniqueId=59048992-670e-4a14-a02a-5cb64de6b951&embed=%7B%22ust%22%3Afalse%2C%22hv%22%3A%22CopyEmbedCode%22%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create',
          sourceUrl: 'https://goiasgovbr-my.sharepoint.com/personal/rafael_cordeiro_goias_gov_br/_layouts/15/embed.aspx?UniqueId=59048992-670e-4a14-a02a-5cb64de6b951&embed=%7B%22ust%22%3Afalse%2C%22hv%22%3A%22CopyEmbedCode%22%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create',
          provider: 'sharepoint'
        }
      ]
    },
    {
      id: 'equivalencia-proposicao',
      name: 'Equivalência de Proposição',
      videos: [
        {
          title: 'Equivalência de proposição',
          embedUrl: 'https://goiasgovbr-my.sharepoint.com/personal/rafael_cordeiro_goias_gov_br/_layouts/15/embed.aspx?UniqueId=1e21ea4d-692f-479c-992b-d2d3c8e800b5&embed=%7B%22ust%22%3Afalse%2C%22hv%22%3A%22CopyEmbedCode%22%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create',
          sourceUrl: 'https://goiasgovbr-my.sharepoint.com/personal/rafael_cordeiro_goias_gov_br/_layouts/15/embed.aspx?UniqueId=1e21ea4d-692f-479c-992b-d2d3c8e800b5&embed=%7B%22ust%22%3Afalse%2C%22hv%22%3A%22CopyEmbedCode%22%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create',
          provider: 'sharepoint'
        }
      ]
    },
    {
      id: 'estrutura-logica',
      name: 'Estrutura Lógica',
      videos: [
        {
          title: 'Estrutura lógica',
          embedUrl: 'https://goiasgovbr-my.sharepoint.com/personal/rafael_cordeiro_goias_gov_br/_layouts/15/embed.aspx?UniqueId=7cf95e34-a21a-42b7-8983-195585502261&embed=%7B%22ust%22%3Afalse%2C%22hv%22%3A%22CopyEmbedCode%22%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create',
          sourceUrl: 'https://goiasgovbr-my.sharepoint.com/personal/rafael_cordeiro_goias_gov_br/_layouts/15/embed.aspx?UniqueId=7cf95e34-a21a-42b7-8983-195585502261&embed=%7B%22ust%22%3Afalse%2C%22hv%22%3A%22CopyEmbedCode%22%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create',
          provider: 'sharepoint'
        }
      ]
    },
    {
      id: 'negacao-proposicao',
      name: 'Negação de Proposição',
      videos: [
        {
          title: 'Negação de proposição',
          embedUrl: 'https://goiasgovbr-my.sharepoint.com/personal/rafael_cordeiro_goias_gov_br/_layouts/15/embed.aspx?UniqueId=6cf659ea-dde0-4259-b2fb-2cc8fcc662d9&embed=%7B%22ust%22%3Afalse%2C%22hv%22%3A%22CopyEmbedCode%22%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create',
          sourceUrl: 'https://goiasgovbr-my.sharepoint.com/personal/rafael_cordeiro_goias_gov_br/_layouts/15/embed.aspx?UniqueId=6cf659ea-dde0-4259-b2fb-2cc8fcc662d9&embed=%7B%22ust%22%3Afalse%2C%22hv%22%3A%22CopyEmbedCode%22%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create',
          provider: 'sharepoint'
        }
      ]
    },
    {
      id: 'operacao-conjunto',
      name: 'Operação com Conjunto',
      videos: [
        {
          title: 'Operação com conjunto',
          embedUrl: 'https://goiasgovbr-my.sharepoint.com/personal/rafael_cordeiro_goias_gov_br/_layouts/15/embed.aspx?UniqueId=565440af-3304-4ed8-9307-0c42d3c8be0f&embed=%7B%22ust%22%3Afalse%2C%22hv%22%3A%22CopyEmbedCode%22%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create',
          sourceUrl: 'https://goiasgovbr-my.sharepoint.com/personal/rafael_cordeiro_goias_gov_br/_layouts/15/embed.aspx?UniqueId=565440af-3304-4ed8-9307-0c42d3c8be0f&embed=%7B%22ust%22%3Afalse%2C%22hv%22%3A%22CopyEmbedCode%22%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create',
          provider: 'sharepoint'
        }
      ]
    },
    {
      id: 'probabilidade',
      name: 'Probabilidade',
      videos: [
        {
          title: 'Probabilidade',
          embedUrl: 'https://goiasgovbr-my.sharepoint.com/personal/rafael_cordeiro_goias_gov_br/_layouts/15/embed.aspx?UniqueId=db1f876e-9b4d-4842-b8cd-bd055b7eb505&embed=%7B%22ust%22%3Afalse%2C%22hv%22%3A%22CopyEmbedCode%22%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create',
          sourceUrl: 'https://goiasgovbr-my.sharepoint.com/personal/rafael_cordeiro_goias_gov_br/_layouts/15/embed.aspx?UniqueId=db1f876e-9b4d-4842-b8cd-bd055b7eb505&embed=%7B%22ust%22%3Afalse%2C%22hv%22%3A%22CopyEmbedCode%22%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create',
          provider: 'sharepoint'
        }
      ]
    },
    {
      id: 'qualificadores',
      name: 'Qualificadores',
      videos: [
        {
          title: 'Qualificadores',
          embedUrl: 'https://goiasgovbr-my.sharepoint.com/personal/rafael_cordeiro_goias_gov_br/_layouts/15/embed.aspx?UniqueId=2e712346-4ca2-42db-be3f-35c7a94172d6&embed=%7B%22ust%22%3Afalse%2C%22hv%22%3A%22CopyEmbedCode%22%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create',
          sourceUrl: 'https://goiasgovbr-my.sharepoint.com/personal/rafael_cordeiro_goias_gov_br/_layouts/15/embed.aspx?UniqueId=2e712346-4ca2-42db-be3f-35c7a94172d6&embed=%7B%22ust%22%3Afalse%2C%22hv%22%3A%22CopyEmbedCode%22%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create',
          provider: 'sharepoint'
        }
      ]
    },
    {
      id: 'tautologia-contradicao-contingencia',
      name: 'Tautologia, Contradição e Contingência',
      videos: [
        {
          title: 'Tautologia, contradição, contingência',
          embedUrl: 'https://goiasgovbr-my.sharepoint.com/personal/rafael_cordeiro_goias_gov_br/_layouts/15/embed.aspx?UniqueId=c4fae141-437b-4f80-bb7e-3825b175c304&embed=%7B%22ust%22%3Afalse%2C%22hv%22%3A%22CopyEmbedCode%22%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create',
          sourceUrl: 'https://goiasgovbr-my.sharepoint.com/personal/rafael_cordeiro_goias_gov_br/_layouts/15/embed.aspx?UniqueId=c4fae141-437b-4f80-bb7e-3825b175c304&embed=%7B%22ust%22%3Afalse%2C%22hv%22%3A%22CopyEmbedCode%22%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create',
          provider: 'sharepoint'
        }
      ]
    }
  ];

  // Acrescente os próximos módulos nesta lista, preservando o ID de cada módulo.
  const BEGINNER_ENGLISH_VIDEO_LIBRARY = [
    {
      id: 'modulo-1',
      name: 'Módulo 1',
      videos: [{
        title: 'Módulo 1 — Inglês para iniciante',
        embedUrl: 'https://www.youtube.com/embed/S45kHeWnT0M?si=OFKlGHPs0VJJfZxg',
        referrerPolicy: 'strict-origin-when-cross-origin',
        youtubeUrl: 'https://www.youtube.com/watch?v=S45kHeWnT0M'
      }]
    }
  ];
  const LIBRARIES = {
    itil: { title: 'ITIL Foundation', folders: VIDEO_LIBRARY },
    tenable: { title: 'Tenable', folders: TENABLE_VIDEO_LIBRARY },
    raciocinio: { title: 'Raciocínio Lógico', folders: LOGICAL_REASONING_VIDEO_LIBRARY },
    'ingles-iniciante': { title: 'Inglês para iniciante', description: 'Assista ao vídeo do módulo selecionado.', folders: BEGINNER_ENGLISH_VIDEO_LIBRARY }
  };
  const flattenVideos = folders => folders.flatMap(folder => folder.videos.map((video, folderVideoIndex) => ({
    ...video,
    folderId: folder.id,
    folderName: folder.name,
    folderVideoIndex,
    folderVideoCount: folder.videos.length
  })));

  const countFor = course => LIBRARIES[course]?.folders.reduce((total, folder) => total + folder.videos.length, 0) || 0;
  const modulesFor = course => (LIBRARIES[course]?.folders || []).map(folder => ({id:folder.id,title:folder.name,count:folder.videos.length}));
  let activeLibrary = LIBRARIES.itil;
  let VIDEOS = flattenVideos(activeLibrary.folders);
  let activeIndex = 0;

  function playerUrl(video) {
    if (!video.embedUrl || !/^https?:$/.test(window.location.protocol)) return '';
    const url = new URL(video.embedUrl);
    if (url.hostname === 'www.youtube.com' || url.hostname === 'www.youtube-nocookie.com') {
      url.searchParams.set('origin', window.location.origin);
      url.searchParams.set('playsinline', '1');
    }
    return url.toString();
  }

  function prefersDirectSharePointPlayback() {
    const userAgent = navigator.userAgent || '';
    const platform = navigator.platform || '';
    const isAppleMobile = /iPhone|iPad|iPod/.test(userAgent)
      || /iPhone|iPad|iPod/.test(platform)
      || (navigator.maxTouchPoints > 0
        && (/MacIntel|Macintosh/.test(platform + userAgent) || /AppleWebKit/.test(userAgent)));
    const isSafariDesktop = /Safari/.test(userAgent)
      && !/Chrome|Chromium|CriOS|FxiOS|EdgiOS|OPiOS|Android/.test(userAgent);
    return isAppleMobile || isSafariDesktop;
  }

  function videoMarkup(video, index) {
    const embedUrl = playerUrl(video);
    const isGoogleDrive = video.provider === 'google-drive';
    const isSharePoint = video.provider === 'sharepoint';
    const openSharePointDirectly = isSharePoint && prefersDirectSharePointPlayback();
    const sourceUrl = video.sourceUrl || video.youtubeUrl;
    const sourceName = isGoogleDrive ? 'Google Drive' : isSharePoint ? 'OneDrive / SharePoint' : 'YouTube';
    const sourceHint = isSharePoint
      ? `Conteúdo reproduzido pelo visualizador do ${sourceName}. Se o player ficar em branco no iPhone, abra pelo link abaixo, entre no Microsoft 365 e volte para recarregar a página.`
      : `Conteúdo reproduzido pelo visualizador do ${sourceName}.`;
    return `
      <article class="study-video-card" aria-labelledby="activeVideoTitle">
        <header class="study-video-title">
          <span>${video.folderName} • Vídeo ${String(video.folderVideoIndex + 1).padStart(2, '0')} de ${String(video.folderVideoCount).padStart(2, '0')}</span>
          <h2 id="activeVideoTitle">${video.title}</h2>
        </header>
        ${embedUrl && !openSharePointDirectly ? `<div class="study-video-frame">
          <iframe
            src="${embedUrl}"
            title="${video.title}"
            ${isSharePoint ? 'scrolling="no"' : 'loading="lazy"'}
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share"
            referrerpolicy="${video.referrerPolicy || 'origin'}"
            allowfullscreen></iframe>
        </div>` : openSharePointDirectly ? `<div class="study-video-http-notice study-video-safari-notice" role="status">
          <span aria-hidden="true">▶</span>
          <div><strong>Abra o vídeo no Safari</strong><p>O Safari pode bloquear a sessão Microsoft 365 dentro do player incorporado. Abra o vídeo no SharePoint para reproduzi-lo e entre na sua conta, se solicitado.</p><a class="study-video-safari-link" href="${sourceUrl}" target="_blank" rel="noopener noreferrer">Reproduzir vídeo ↗</a></div>
        </div>` : `<div class="study-video-http-notice" role="status">
          <span aria-hidden="true">▶</span>
          <div><strong>O player incorporado exige acesso por HTTP ou HTTPS</strong><p>Abra o projeto por um servidor local, como o Live Server, ou acesse a versão publicada no GitHub Pages. A abertura direta do arquivo por <code>file://</code> não fornece a origem necessária para o player.</p></div>
        </div>`}
        <footer class="study-video-source">
          <span>${sourceHint}</span>
          <a href="${sourceUrl}" target="_blank" rel="noopener noreferrer">${openSharePointDirectly ? 'Abrir no SharePoint ↗' : `Abrir no ${sourceName} ↗`}</a>
        </footer>
      </article>`;
  }

  function navigationMarkup(video, index) {
    const isActive = index === activeIndex;
    return `
      <button class="video-nav-item${isActive ? ' active' : ''}"
        id="videoTab${index}"
        type="button"
        role="tab"
        data-video-index="${index}"
        aria-selected="${isActive}"
        aria-controls="videoViewer">
        <span class="video-nav-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" focusable="false">
            <rect x="2.5" y="4" width="19" height="16" rx="4"></rect>
            <path d="m10 9 5 3-5 3Z"></path>
          </svg>
          <small>${String(index + 1).padStart(2, '0')}</small>
        </span>
        <span class="video-nav-copy">
          <small>Vídeo ${video.folderVideoIndex + 1}</small>
          <strong>${video.title}</strong>
        </span>
        <span class="video-nav-arrow" aria-hidden="true">›</span>
      </button>`;
  }

  function folderMarkup(folder, folderIndex) {
    const startIndex = activeLibrary.folders
      .slice(0, folderIndex)
      .reduce((total, currentFolder) => total + currentFolder.videos.length, 0);
    const folderVideos = VIDEOS.slice(startIndex, startIndex + folder.videos.length);
    return `
      <details class="video-folder" ${activeIndex >= startIndex && activeIndex < startIndex + folder.videos.length ? 'open' : ''}>
        <summary>
          <span class="video-folder-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false"><path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H10l2 2h6.5A2.5 2.5 0 0 1 21 9.5v7A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5Z"></path></svg>
          </span>
          <span class="video-folder-copy"><strong>${folder.name}</strong><small>${folder.videos.length} ${folder.videos.length === 1 ? 'vídeo' : 'vídeos'}</small></span>
          <span class="video-folder-chevron" aria-hidden="true">›</span>
        </summary>
        ${folder.sourceUrl ? `<a class="video-folder-source" href="${folder.sourceUrl}" target="_blank" rel="noopener noreferrer">${folder.sourceLabel} ↗</a>` : ''}
        <div class="video-folder-items" role="tablist" aria-label="Vídeos da pasta ${folder.name}">
          ${folderVideos.map((video, videoIndex) => navigationMarkup(video, startIndex + videoIndex)).join('')}
        </div>
      </details>`;
  }

  function select(index) {
    if (typeof AuthGate !== 'undefined' && AuthGate.canAccessCourse && !AuthGate.canAccessCourse(activeLibrary.course)) return;
    if (!Number.isInteger(index) || index < 0 || index >= VIDEOS.length) return;
    activeIndex = index;

    const viewer = document.querySelector('#videoViewer');
    if (!viewer) return;
    viewer.innerHTML = videoMarkup(VIDEOS[index], index);
    viewer.setAttribute('aria-labelledby', `videoTab${index}`);

    document.querySelectorAll('.video-nav-item').forEach((item, itemIndex) => {
      const isActive = itemIndex === index;
      item.classList.toggle('active', isActive);
      item.setAttribute('aria-selected', String(isActive));
    });
  }

  function open(course = 'itil', moduleIndex = 0) {
    if (!LIBRARIES[course]) return;
    if (!Number.isInteger(moduleIndex) || moduleIndex < 0 || moduleIndex >= LIBRARIES[course].folders.length) return;
    if (typeof AuthGate !== 'undefined' && AuthGate.canAccessCourse && !AuthGate.canAccessCourse(course)) return;
    activeLibrary = LIBRARIES[course];
    activeLibrary.course = course;
    VIDEOS = flattenVideos(activeLibrary.folders);
    activeIndex = activeLibrary.folders.slice(0,moduleIndex).reduce((total,folder)=>total+folder.videos.length,0);
    document.querySelector('#homeBtn').classList.remove('hidden');
    document.querySelector('#app').innerHTML = `
      <section class="videos-module">
        <header class="videos-head">
          <div>
            <span class="eyebrow">Aprendizagem em vídeo</span>
            <h1>Vídeos ${activeLibrary.title}</h1>
            <p>${activeLibrary.description || 'Assista ao conteúdo diretamente no painel e complemente o estudo dos slides e simulados.'}</p>
          </div>
          <span class="videos-count">${VIDEOS.length.toString().padStart(2, '0')} ${VIDEOS.length === 1 ? 'vídeo' : 'vídeos'}</span>
        </header>
        <div class="videos-workspace">
          <aside class="videos-sidebar">
            <div class="videos-sidebar-head">
              <span>Biblioteca</span>
              <strong>Selecione um vídeo</strong>
            </div>
            <div class="videos-navigation" aria-label="Pastas de vídeos">
              ${activeLibrary.folders.map(folderMarkup).join('')}
            </div>
          </aside>
          <div class="videos-viewer" id="videoViewer" role="tabpanel" aria-labelledby="videoTab${activeIndex}">
            ${videoMarkup(VIDEOS[activeIndex], activeIndex)}
          </div>
        </div>
      </section>`;

    document.querySelector('.videos-navigation').addEventListener('click', event => {
      const item = event.target.closest('[data-video-index]');
      if (item) select(Number(item.dataset.videoIndex));
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return { open, select, total: countFor('itil'), countFor, modulesFor };
})();
