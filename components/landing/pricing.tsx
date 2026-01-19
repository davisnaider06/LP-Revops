"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  const plan = {
    name: "RevOps Pro",
    description: "Acesso completo a todas as funcionalidades de CRM e ERP",
    monthlyPrice: 47,
    annualPrice: 297,
    features: [
      "CRM + ERP completo",
      "Usuários ilimitados",
      "Automações ilimitadas",
      "Gestão de vendas e clientes",
      "Controle financeiro",
      "Gestão de estoque",
      "Relatórios avançados",
      "Dashboards personalizados",
      "API de integração",
      "Suporte prioritário",
    ],
  };

  const savings = Math.round(
    ((plan.monthlyPrice * 12 - plan.annualPrice) / (plan.monthlyPrice * 12)) *
      100
  );

  return (
    <section id="precos" className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-wider text-accent">
            Preços
          </p>
          <h2 className="mb-6 text-balance text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            Preço simples, valor imenso
          </h2>
          <p className="text-lg text-muted-foreground">
            Um único plano com tudo que você precisa. Sem taxas ocultas, sem
            surpresas.
          </p>
        </div>

        <div className="mx-auto mb-12 flex items-center justify-center gap-4">
          <span
            className={cn(
              "text-sm font-medium transition-colors",
              !isAnnual ? "text-foreground" : "text-muted-foreground"
            )}
          >
            Mensal
          </span>
          <button
            type="button"
            onClick={() => setIsAnnual(!isAnnual)}
            className={cn(
              "relative h-7 w-14 rounded-full transition-colors",
              isAnnual ? "bg-accent" : "bg-muted"
            )}
            aria-label="Toggle billing period"
          >
            <span
              className={cn(
                "absolute top-1 h-5 w-5 rounded-full bg-foreground transition-all",
                isAnnual ? "left-8" : "left-1"
              )}
            />
          </button>
          <span
            className={cn(
              "text-sm font-medium transition-colors",
              isAnnual ? "text-foreground" : "text-muted-foreground"
            )}
          >
            Anual
            <span className="ml-2 rounded-full bg-accent/20 px-2 py-0.5 text-xs text-accent">
              -{savings}%
            </span>
          </span>
        </div>

        <div className="mx-auto max-w-lg">
          <div className="relative flex flex-col rounded-2xl border border-accent bg-card p-8">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1 text-sm font-medium text-accent-foreground">
              Acesso completo
            </div>

            <div className="mb-6 text-center">
              <h3 className="mb-2 text-2xl font-bold text-foreground">
                {plan.name}
              </h3>
              <p className="text-sm text-muted-foreground">{plan.description}</p>
            </div>

            <div className="mb-8 text-center">
              {isAnnual ? (
                <div>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-sm text-muted-foreground">R$</span>
                    <span className="text-5xl font-bold text-foreground">
                      {plan.annualPrice}
                    </span>
                    <span className="text-muted-foreground">/ano</span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Equivale a R${(plan.annualPrice / 12).toFixed(2)}/mês
                  </p>
                </div>
              ) : (
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-sm text-muted-foreground">R$</span>
                  <span className="text-5xl font-bold text-foreground">
                    {plan.monthlyPrice}
                  </span>
                  <span className="text-muted-foreground">/mês</span>
                </div>
              )}
            </div>

            <ul className="mb-8 grid gap-4 sm:grid-cols-2">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-accent/20">
                    <Check className="h-3 w-3 text-accent" />
                  </div>
                  <span className="text-sm text-muted-foreground">{feature}</span>
                </li>
              ))}
            </ul>

            <Button className="w-full" size="lg">
              Começar agora
            </Button>

            <p className="mt-4 text-center text-xs text-muted-foreground">
              7 dias de teste grátis. Cancele quando quiser.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-2xl">
          <div className="rounded-xl border border-border bg-card/50 p-6">
            <h4 className="mb-4 text-center font-semibold text-foreground">
              Precisa de algo personalizado?
            </h4>
            <p className="mb-6 text-center text-sm text-muted-foreground">
              Para grandes operações com necessidades específicas, oferecemos
              planos Enterprise com customizações, SLA garantido e gerente de
              sucesso dedicado.
            </p>
            <div className="flex justify-center">
              <Button variant="outline">Falar com vendas</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
