"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import {
  Building2,
  Factory,
  ShoppingBag,
  Briefcase,
  Check,
} from "lucide-react";

export function Solutions() {
  const [activeTab, setActiveTab] = useState(0);

  const solutions = [
    {
      icon: Building2,
      title: "Serviços",
      description:
        "Para empresas de consultoria, agências e prestadores de serviços que precisam gerenciar projetos, contratos e relacionamento com clientes.",
      features: [
        "Gestão de projetos e timesheet",
        "CRM Com Kanban para leads",
        "Contratos e faturamento recorrente",
        "Portal do cliente",
        "Relatórios de rentabilidade",
      ],
    },
    {
      icon: Factory,
      title: "Indústria",
      description:
        "Solução completa para manufatura com controle de produção, gestão de qualidade e rastreabilidade de ponta a ponta.",
      features: [
        "Ordem de produção",
        "Controle de qualidade",
        "MRP e planejamento",
        "Rastreabilidade de lotes",
      ],
    },
    {
      icon: ShoppingBag,
      title: "Varejo",
      description:
        "PDV integrado, gestão de múltiplas lojas, e-commerce e omnichannel. Tudo conectado para uma experiência de compra perfeita.",
      features: [
        "PDV e frente de caixa",
        "Gestão multilojas",
        "Integração e-commerce",
        "Programa de fidelidade",
      ],
    },
    {
      icon: Briefcase,
      title: "Distribuição",
      description:
        "Otimize sua cadeia de suprimentos com gestão de armazém, roteirização e controle de entregas em tempo real.",
      features: [
        "WMS integrado",
        "Roteirização inteligente",
        "Tracking de entregas",
        "Gestão de frota",
      ],
    },
  ];

  return (
    <section id="solucoes" className="bg-card/30 py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-wider text-accent">
            Soluções
          </p>
          <h2 className="mb-6 text-balance text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            Adaptado para seu segmento
          </h2>
          <p className="text-lg text-muted-foreground">
            Configurações e funcionalidades específicas para as necessidades do
            seu setor de atuação.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          <div className="flex flex-row gap-2 overflow-x-auto lg:col-span-1 lg:flex-col lg:gap-2">
            {solutions.map((solution, index) => (
              <button
                type="button"
                key={index}
                onClick={() => setActiveTab(index)}
                className={cn(
                  "flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-left transition-all",
                  activeTab === index
                    ? "bg-accent text-accent-foreground"
                    : "bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground"
                )}
              >
                <solution.icon className="h-5 w-5" />
                <span className="font-medium">{solution.title}</span>
              </button>
            ))}
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-border bg-card p-8 lg:p-12">
              <div className="grid gap-8 lg:grid-cols-2">
                <div>
                  <h3 className="mb-4 text-2xl font-bold text-foreground">
                    {solutions[activeTab].title}
                  </h3>
                  <p className="mb-8 text-muted-foreground">
                    {solutions[activeTab].description}
                  </p>
                  <ul className="space-y-4">
                    {solutions[activeTab].features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/10">
                          <Check className="h-4 w-4 text-accent" />
                        </div>
                        <span className="text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-center">
                  <div className="relative h-64 w-full rounded-xl bg-secondary p-4">
                    <div className="absolute inset-4 flex flex-col gap-3">
                      <div className="h-8 w-3/4 rounded bg-muted" />
                      <div className="h-6 w-1/2 rounded bg-muted/50" />
                      <div className="mt-4 flex-1 rounded-lg bg-accent/20" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
