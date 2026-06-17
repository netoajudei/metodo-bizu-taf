export interface Plan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted: boolean;
}

/** Editar valores e features conforme a oferta real */
export const plans: Plan[] = [
  {
    name: "Individual",
    price: "97",
    period: "/prova",
    description: "Foco total na prova que você mais precisa evoluir",
    features: [
      "Escolha: Corrida, Barra, Flexão, Abdominal ou Natação",
      "Planilha de treino completa passo a passo",
      "Vídeo aulas com execução correta",
      "12 semanas de programação",
      "Acesso pelo celular a qualquer hora",
    ],
    highlighted: false,
  },
  {
    name: "Completo",
    price: "297",
    period: "/único",
    description: "Todas as provas do TAF num só pacote — do zero ao APTO",
    features: [
      "Todos os módulos individuais inclusos",
      "Planilha integrada de periodização",
      "Vídeo aulas de todas as provas",
      "Simulados de TAF completos",
      "Suporte por 12 semanas",
      "Bônus: plano nutricional básico",
    ],
    highlighted: true,
  },
  {
    name: "Acompanhamento",
    price: "497",
    period: "/mês",
    description: "Preparo individualizado com acompanhamento direto",
    features: [
      "Tudo do Completo",
      "Acompanhamento individual semanal",
      "Ajustes de treino em tempo real",
      "Consultoria pré-prova",
      "Suporte direto por áudio/vídeo",
      "Garantia: re-preparo se precisar",
    ],
    highlighted: false,
  },
];
