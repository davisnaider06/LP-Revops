import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-accent p-12 lg:p-20">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-black/10 blur-3xl" />
          </div>

          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-6 text-balance text-3xl font-bold text-accent-foreground sm:text-4xl lg:text-5xl">
              Pronto para unificar sua gestão?
            </h2>
            <p className="mb-10 text-lg text-accent-foreground/80">
              Junte-se a mais de 2.000 empresas que já simplificaram suas
              operações com o Nexus. Comece seu teste gratuito de 14 dias hoje.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                size="lg"
                className="gap-2 bg-accent-foreground text-accent hover:bg-accent-foreground/90"
              >
                Começar teste gratuito
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-accent-foreground/20 bg-transparent text-accent-foreground hover:bg-accent-foreground/10"
              >
                Agendar demonstração
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
