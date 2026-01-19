export function Stats() {
  const stats = [
    {
      value: "45%",
      label: "aumento na produtividade",
      company: "TechCorp Brasil",
    },
    {
      value: "3x",
      label: "mais rápido para fechar vendas",
      company: "Grupo Inovação",
    },
    {
      value: "R$2M",
      label: "economia anual média",
      company: "Indústria Nova Era",
    },
    {
      value: "98%",
      label: "de satisfação do cliente",
      company: "Varejo Digital",
    },
  ];

  return (
    <section className="border-y border-border bg-card/50 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-12">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="flex flex-col gap-2 border-l border-border pl-6"
            >
              <p className="text-3xl font-bold text-foreground lg:text-4xl">
                {stat.value}
              </p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="mt-2 text-xs font-medium text-accent">
                {stat.company}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
