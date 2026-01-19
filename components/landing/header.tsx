"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent">
            <span className="text-sm font-bold text-accent-foreground">R</span>
          </div>
          <span className="text-xl font-semibold text-foreground">RevOps</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="#recursos"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Recursos
          </Link>
          <Link
            href="#solucoes"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Soluções
          </Link>
          <Link
            href="#precos"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Preços
          </Link>
          <Link
            href="#clientes"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Clientes
          </Link>
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <Link href="https://rev-ops-saa-s.vercel.app/login" target="_blank">
            <Button variant="ghost" className="text-sm text-muted-foreground">
              Entrar
            </Button>
          </Link>
          <Link href="https://wa.me/5512991015266" target="_blank">
            <Button className="text-sm">Solicitar Demo</Button>
          </Link>
        </div>

        <button
          type="button"
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6 text-foreground" />
          ) : (
            <Menu className="h-6 w-6 text-foreground" />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-border bg-background md:hidden">
          <nav className="flex flex-col gap-4 px-4 py-6">
            <Link
              href="#recursos"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Recursos
            </Link>
            <Link
              href="#solucoes"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Soluções
            </Link>
            <Link
              href="#precos"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Preços
            </Link>
            <Link
              href="#clientes"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Clientes
            </Link>
            <div className="flex flex-col gap-2 pt-4">
              <Button variant="ghost" className="w-full justify-start text-sm">
                Entrar
              </Button>
              <Button className="w-full text-sm">Solicitar Demo</Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
