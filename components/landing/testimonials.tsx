import { Quote } from "lucide-react";

export function Testimonials() {
  const testimonials = [
    {
      quote:
        "O Revops transformou completamente nossa operação. Antes usávamos 5 sistemas diferentes, agora temos tudo integrado e nossa equipe economiza horas todos os dias.",
      author: "Marina Silva",
      role: "CEO, TechCorp Brasil",
      initials: "MS",
    },
    {
      quote:
        "A migração foi surpreendentemente tranquila. Em 3 semanas já estávamos operando 100% na plataforma. O suporte técnico é excepcional.",
      author: "Ricardo Mendes",
      role: "Diretor de Operações, Grupo Inovação",
      initials: "RM",
    },
    {
      quote:
        "Conseguimos reduzir nosso ciclo de vendas de 45 para 18 dias. O pipeline visual e as automações fazem toda a diferença no dia a dia comercial.",
      author: "Ana Beatriz Costa",
      role: "Gerente Comercial, Varejo Digital",
      initials: "AC",
    },
  ];

  return (
    <section id="clientes" className="bg-card/30 py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-wider text-accent">
            Clientes
          </p>
          <h2 className="mb-6 text-balance text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            Empresas que confiam no Nexus
          </h2>
          <p className="text-lg text-muted-foreground">
            Mais de 2.000 empresas já transformaram sua gestão com nossa
            plataforma.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="flex flex-col rounded-2xl border border-border bg-card p-8"
            >
              <Quote className="mb-6 h-8 w-8 text-accent/40" />
              <p className="mb-8 flex-1 text-lg leading-relaxed text-foreground">
                {`"${testimonial.quote}"`}
              </p>
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <span className="text-sm font-bold">
                    {testimonial.initials}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-foreground">
                    {testimonial.author}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-center gap-12 opacity-50">
          {[
            "TechCorp",
            "Grupo Inovação",
            "Nova Era",
            "Varejo Digital",
            "IndústriaBR",
          ].map((company) => (
            <div key={company} className="text-lg font-semibold text-foreground">
              {company}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
