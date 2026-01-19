import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-32">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-8">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5">
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span className="text-sm text-muted-foreground">
                Nova versão 3.0 disponível
              </span>
            </div>

            <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              A plataforma completa para gerir seu negócio
            </h1>

            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
              Unifique CRM e ERP em uma única solução. Gerencie vendas, clientes,
              estoque, financeiro e operações com a eficiência que sua empresa
              precisa para crescer.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Button size="lg" className="gap-2 text-base">
                Começar agora
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="text-base text-foreground bg-transparent"
              >
                Ver demonstração
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-border bg-card p-1">
              <div className="rounded-xl bg-secondary p-6">
                <div className="mb-6 flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-destructive/50" />
                  <div className="h-3 w-3 rounded-full bg-accent/50" />
                  <div className="h-3 w-3 rounded-full bg-green-500/50" />
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between rounded-lg bg-card p-4">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Receita Mensal
                      </p>
                      <p className="text-2xl font-bold text-foreground">
                        R$ 847.500
                      </p>
                    </div>
                    <div className="flex items-center gap-1 text-accent">
                      <ArrowRight className="h-4 w-4 rotate-[-45deg]" />
                      <span className="text-sm font-medium">+23%</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-lg bg-card p-4">
                      <p className="text-sm text-muted-foreground">
                        Novos Leads
                      </p>
                      <p className="text-xl font-bold text-foreground">1,247</p>
                    </div>
                    <div className="rounded-lg bg-card p-4">
                      <p className="text-sm text-muted-foreground">
                        Taxa Conversão
                      </p>
                      <p className="text-xl font-bold text-foreground">34.2%</p>
                    </div>
                  </div>
                  <div className="h-32 rounded-lg bg-card p-4">
                    <div className="flex h-full items-end gap-2">
                      {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map(
                        (height, i) => (
                          <div
                            key={i}
                            className="flex-1 rounded-t bg-accent/60"
                            style={{ height: `${height}%` }}
                          />
                        )
                      )}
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
