import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Logo from "@/components/Logo";
import {
  HeartPulse,
  Stethoscope,
  ShieldCheck,
  Sparkles,
  MessageCircle,
  CalendarDays,
  BrainCircuit,
  Users,
  BadgeCheck,
  Wand2,
  ClipboardCheck,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function WelcomeLanding() {
  const navigate = useNavigate();
  const [hideHeader, setHideHeader] = useState(false);

  useEffect(() => {
  let lastY = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      const goingDown = y > lastY;

      if (y < 20) {
        setHideHeader(false);
      } else {
        setHideHeader(goingDown);
      }

      lastY = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen text-white pt-16">
      <header
        className={[
          "fixed top-0 left-0 right-0 z-20",
          "border-b border-white/10 bg-[#050A12]/60 backdrop-blur-xl",
          "transition-transform duration-300 ease-out",
          hideHeader ? "-translate-y-full" : "translate-y-0",
        ].join(" ")}
      >
        <div className="mx-auto px-6 py-4 flex items-center justify-between">
          <Logo size="sm" />

          <nav className="hidden md:flex items-center gap-20 text-sm text-white/70">
            <button
              className="hover:text-white transition-colors"
              onClick={() =>
                document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Diferenciais
            </button>
            <button
              className="hover:text-white transition-colors"
              onClick={() =>
                document.getElementById("how")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Como funciona
            </button>
          </nav>

          {/* Ações do topo: Entrar + Cadastrar */}
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              className="h-10 px-4 border-white/15 bg-white/[0.03] hover:bg-white/[0.06]"
              onClick={() => navigate("/login/patient")}
            >
              Entrar
            </Button>

            <Button
              variant="gradient"
              className="h-10 px-4"
              onClick={() => navigate("/register/patient")}
            >
              Cadastrar
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* fundo */}
        <div className="absolute inset-0">
          <div className="absolute -top-24 left-[-120px] h-[520px] w-[520px] rounded-full bg-cyan-400/10 blur-3xl" />
          <div className="absolute top-10 right-[-140px] h-[520px] w-[520px] rounded-full bg-teal-300/10 blur-3xl" />
          <div className="absolute bottom-[-220px] left-1/2 h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-indigo-400/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-6 pt-14 pb-10 md:pt-20 md:pb-16 grid md:grid-cols-2 gap-10 items-center">
          {/* texto */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/70">
              <Sparkles className="h-4 w-4 text-teal-200" />
              Auxillium • apoio emocional com acolhimento
            </div>

            <h1 className="mt-5 text-4xl md:text-5xl font-semibold tracking-tight leading-[1.05]">
              Cuidado emocional com{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, rgba(45,212,191,1), rgba(56,189,248,1))",
                }}
              >
                privacidade
              </span>{" "}
              e{" "}
              <span className="text-white">qualidade</span>.
            </h1>

            <p className="mt-4 text-white/70 text-base md:text-lg max-w-xl">
              Um ambiente seguro para você expressar como se sente e receber apoio com profissionais
              qualificados — com tecnologia para tornar o atendimento mais eficiente.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <Button
                variant="gradient"
                size="lg"
                className="h-12 px-6"
                onClick={() => navigate("/start")}
              >
                Iniciar uma consulta
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="h-12 px-6 border-white/15 bg-white/[0.03] hover:bg-white/[0.06]"
                onClick={() =>
                  document.getElementById("how")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Ver como funciona
              </Button>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 text-xs text-white/60">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1">
                <ShieldCheck className="h-4 w-4" /> Privacidade e segurança
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1">
                <Users className="h-4 w-4" /> Rede de psicólogos
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1">
                <BrainCircuit className="h-4 w-4" /> IA como apoio clínico
              </span>
            </div>
          </div>

          {/* imagem/ilustração */}
          <div className="relative">
            <div className="rounded-[28px] border border-white/10 bg-white/[0.04] backdrop-blur-xl p-6 shadow-[0_30px_110px_rgba(0,0,0,0.65)]">
              <div className="aspect-[4/3] rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] flex items-center justify-center">
                <div className="text-center">
                  <div className="mx-auto h-14 w-14 rounded-2xl bg-teal-300/10 border border-teal-200/15 flex items-center justify-center">
                    <HeartPulse className="h-7 w-7 text-teal-200" />
                  </div>
                  <p className="mt-4 text-sm text-white/70">
                    Aqui entra uma imagem/ilustração
                    <br /> (ex: acolhimento, conversa, saúde mental)
                  </p>
                  <p className="mt-2 text-xs text-white/50">
                    Dica: tons frios + luz suave deixam mais “premium”.
                  </p>
                </div>
              </div>
            </div>

            {/* brilho */}
            <div className="pointer-events-none absolute -inset-10 rounded-[40px] bg-gradient-to-r from-teal-400/10 via-cyan-400/10 to-indigo-400/10 blur-2xl" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl px-6 py-10 md:py-14">
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Diferenciais</h2>
            <p className="mt-2 text-white/65">
              Um fluxo simples, com foco em qualidade clínica, privacidade e apoio tecnológico.
            </p>
          </div>
        </div>

        <div className="mt-6 grid md:grid-cols-3 gap-4">
          <FeatureCard
            icon={<BadgeCheck className="h-5 w-5 text-teal-200" />}
            title="Psicólogos qualificados"
            text="Rede com profissionais competentes e preparados para atender com acolhimento, ética e responsabilidade."
          />
          <FeatureCard
            icon={<BrainCircuit className="h-5 w-5 text-cyan-200" />}
            title="IA como apoio ao profissional"
            text="A IA pode ajudar na organização do atendimento, insights e apoio ao registro — sempre com supervisão humana."
          />
          <FeatureCard
            icon={<ShieldCheck className="h-5 w-5 text-indigo-200" />}
            title="Segurança e confidencialidade"
            text="Boas práticas para manter seus dados protegidos e sua experiência mais segura."
          />
        </div>

        <div className="mt-4 grid md:grid-cols-3 gap-4">
          <FeatureCard
            icon={<MessageCircle className="h-5 w-5 text-teal-200" />}
            title="Conversa guiada"
            text="Você começa dizendo como se sente e segue um caminho estruturado para facilitar o primeiro passo."
          />
          <FeatureCard
            icon={<ClipboardCheck className="h-5 w-5 text-cyan-200" />}
            title="Registro e acompanhamento"
            text="Organize suas sessões e histórico (conforme recursos ativados no backend)."
          />
          <FeatureCard
            icon={<CalendarDays className="h-5 w-5 text-indigo-200" />}
            title="Evolução ao longo do tempo"
            text="Acompanhe sinais e progresso com mais clareza, mantendo consistência no cuidado."
          />
        </div>
      </section>

      {/* How it works (substitui a seção de papéis) */}
      <section id="how" className="mx-auto max-w-6xl px-6 pb-16">
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Como funciona</h2>
            <p className="mt-2 text-white/65">
              Um caminho simples: você começa, escolhe como quer seguir e inicia o atendimento.
            </p>
          </div>

          <Button
            variant="outline"
            className="hidden md:inline-flex h-10 px-4 border-white/15 bg-white/[0.03] hover:bg-white/[0.06]"
            onClick={() => navigate("/start")}
          >
            Começar agora <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        <div className="mt-6 grid md:grid-cols-3 gap-4">
          <StepCard
            icon={<Wand2 className="h-5 w-5 text-teal-200" />}
            title="1) Inicie do seu jeito"
            text="Escolha iniciar anonimamente, entrar na sua conta ou criar uma conta."
          />
          <StepCard
            icon={<MessageCircle className="h-5 w-5 text-cyan-200" />}
            title="2) Conte como está se sentindo"
            text="Selecione seu estado emocional e, se quiser, escreva o que está passando."
          />
          <StepCard
            icon={<Stethoscope className="h-5 w-5 text-indigo-200" />}
            title="3) Atendimento com suporte"
            text="O psicólogo conduz com acolhimento e pode usar tecnologia como apoio ao processo."
          />
        </div>
      </section>

      <footer className="border-t border-white/10 py-8">
        <div className="mx-auto max-w-6xl px-6 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-white/55">
          <span>© {new Date().getFullYear()} Auxillium</span>
          <span>Se estiver em um momento difícil, procure alguém de confiança e não fique sozinho.</span>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-5 shadow-[0_24px_90px_rgba(0,0,0,0.55)]">
      <div className="h-11 w-11 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center">
        {icon}
      </div>
      <h3 className="mt-4 font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-white/65">{text}</p>
    </div>
  );
}

function StepCard({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-5 shadow-[0_24px_90px_rgba(0,0,0,0.45)]">
      <div className="h-11 w-11 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center">
        {icon}
      </div>
      <h3 className="mt-4 font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-white/65">{text}</p>
    </div>
  );
}