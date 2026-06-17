export interface TafStep {
  number: string;
  title: string;
  description: string;
  metric: string;
  metricLabel: string;
  image: string;
}

/**
 * Etapas do TAF — editar conforme o edital-alvo.
 */
export const steps: TafStep[] = [
  {
    number: "01",
    title: "Corrida 12 min",
    description:
      "Treino específico para alcançar a metragem exigida no Teste de Cooper. Periodização progressiva do zero ao APTO.",
    metric: "12:00",
    metricLabel: "MINUTOS",
    image: "/images/etapa-01-corrida.png",
  },
  {
    number: "02",
    title: "Abdominal",
    description:
      "Execução correta, ritmo e resistência muscular. Treinamos tempo e repetições no padrão que o edital exige.",
    metric: "30",
    metricLabel: "REPETIÇÕES",
    image: "/images/etapa-02-abdominal.png",
  },
  {
    number: "03",
    title: "Flexão de braço",
    description:
      "Progressão completa: do zero até a execução com padrão de prova. Força de membros superiores construída semana a semana.",
    metric: "20",
    metricLabel: "REPETIÇÕES",
    image: "/images/etapa-03-flexao.png",
  },
  {
    number: "04",
    title: "Barra fixa / Isometria",
    description:
      "Resistência e controle para sustentar o corpo na barra pelo tempo exigido. Pegada, postura e ativação correta.",
    metric: "15",
    metricLabel: "SEGUNDOS",
    image: "/images/etapa-04-barra.png",
  },
  {
    number: "05",
    title: "Impulsão horizontal",
    description:
      "Potência explosiva de membros inferiores. Técnica de salto e aterrissagem treinadas até bater a marca.",
    metric: "1.60",
    metricLabel: "METROS",
    image: "/images/etapa-05-impulsao.png",
  },
  {
    number: "06",
    title: "Corrida 50m",
    description:
      "Sprint explosivo — velocidade pura e técnica de aceleração. Treinamos partida, postura e explosão muscular.",
    metric: "8.5",
    metricLabel: "SEGUNDOS",
    image: "/images/etapa-06-sprint.png",
  },
];
