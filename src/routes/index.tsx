import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { EntryGate, type Cliente } from "@/components/site/EntryGate";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Story } from "@/components/site/Story";
import { Gallery } from "@/components/site/Gallery";
import { Services } from "@/components/site/Services";
import { Rules } from "@/components/site/Rules";
import { Location } from "@/components/site/Location";
import { Booking, type Agendamento } from "@/components/site/Booking";
import { Confirmation } from "@/components/site/Confirmation";
import { Footer } from "@/components/site/Footer";
import { useReveal } from "@/components/site/hooks";

const TITLE = "Lorrayne Lash — Cílios e sobrancelha em BH";
const DESC = "Extensão de cílios (Angel, Egípcio, Fox, Luxo, Brasileiro), design de sobrancelha e henna no bairro 1º de Maio, Belo Horizonte. Agende online.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// Provisório: cliente fica só no navegador até existir conta no banco de dados.
const KEY = "ll_cliente";

function Index() {
  const [pronto, setPronto] = useState(false);
  const [cliente, setCliente] = useState<Cliente | null>(null);
  const [servicoId, setServicoId] = useState<string | null>(null);
  const [ag, setAg] = useState<Agendamento | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setCliente(JSON.parse(raw) as Cliente);
    } catch {
      /* ignore */
    }
    setPronto(true);
  }, []);

  if (!pronto) return <div className="min-h-dvh bg-ink" />;
  if (!cliente)
    return (
      <EntryGate
        onEnter={(c) => {
          localStorage.setItem(KEY, JSON.stringify(c));
          setCliente(c);
          window.scrollTo(0, 0);
        }}
      />
    );

  return (
    <Site
      cliente={cliente}
      servicoId={servicoId}
      setServicoId={setServicoId}
      ag={ag}
      setAg={setAg}
      onSair={() => {
        localStorage.removeItem(KEY);
        setCliente(null);
      }}
    />
  );
}

function Site(props: {
  cliente: Cliente;
  servicoId: string | null;
  setServicoId: (id: string | null) => void;
  ag: Agendamento | null;
  setAg: (a: Agendamento | null) => void;
  onSair: () => void;
}) {
  useReveal();
  const primeiroNome = props.cliente.nome.split(" ")[0] ?? props.cliente.nome;
  return (
    <main className="bg-paper">
      <Header nome={primeiroNome} onSair={props.onSair} />
      <Hero nome={primeiroNome} />
      <Story />
      <Gallery />
      <Services
        onEscolher={(id) => {
          props.setServicoId(id);
          document.getElementById("agendar")?.scrollIntoView({ behavior: "smooth" });
        }}
      />
      <Rules />
      <Location />
      <Booking
        cliente={props.cliente}
        servicoId={props.servicoId || null}
        setServicoId={(id) => props.setServicoId(id || null)}
        onConfirmar={props.setAg}
      />
      <Footer />
      {props.ag && <Confirmation ag={props.ag} cliente={props.cliente} onFechar={() => props.setAg(null)} />}
    </main>
  );
}
