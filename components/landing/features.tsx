import {
  Users,
  BarChart3,
  Package,
  DollarSign,
  Workflow,
  Shield,
} from "lucide-react";

export function Features() {
  const features = [
    {
      icon: Users,
      title: "Gestão de Clientes (CRM)",
      description:
        "Centralize todas as informações dos seus clientes, histórico de interações, pipeline de vendas e oportunidades em um só lugar.",
    },
    {
      icon: BarChart3,
      title: "Analytics Avançado",
      description:
        "Dashboards em tempo real com KPIs personalizados. Tome decisões baseadas em dados com relatórios detalhados e previsões inteligentes.",
    },
    {
      icon: Package,
      title: "Gestão de Estoque",
      description:
        "Controle completo do seu inventário com alertas automáticos, rastreamento de lotes e integração com fornecedores.",
    },
    {
      icon: DollarSign,
      title: "Financeiro Integrado",
      description:
        "Contas a pagar e receber, fluxo de caixa, conciliação bancária e DRE automatizados. Visão completa da saúde financeira.",
    },
    {
      icon: Workflow,
      title: "Automação de Processos",
      description:
        "Automatize tarefas repetitivas, crie workflows personalizados e aumente a eficiência operacional da sua equipe.",
    },
    {
      icon: Shield,
      title: "Segurança Enterprise",
      description:
        "Criptografia de ponta, autenticação multifator, audit logs e compliance com LGPD. Seus dados sempre protegidos.",
    },
  ];

  return (
    <section id="recursos" className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-wider text-accent">
            Recursos
          </p>
          <h2 className="mb-6 text-balance text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            Tudo que você precisa em uma plataforma
          </h2>
          <p className="text-lg text-muted-foreground">
            Funcionalidades completas de CRM e ERP trabalhando juntas para
            impulsionar o crescimento do seu negócio.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all hover:border-accent/50 hover:bg-card/80"
            >
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-3 text-xl font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
