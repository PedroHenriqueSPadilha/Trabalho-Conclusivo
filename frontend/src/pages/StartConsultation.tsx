import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, UserRound, Stethoscope, ArrowRight } from "lucide-react";
import Logo from "@/components/Logo";
import { useAuth } from "@/hooks/useAuth";

const StartConsultation = () => {
  const navigate = useNavigate();
  const { user, userRole, loading } = useAuth();

  useEffect(() => {
    if (loading) return;

    if (user && userRole) {
      navigate(userRole === "psychologist" ? "/psychologist-dashboard" : "/patient-dashboard");
    }
  }, [user, userRole, loading, navigate]);

  return (
    <div className="relative min-h-screen flex items-center justify-center px-6 py-12">
      <button
        onClick={() => navigate(`/`)}
        className="absolute top-4 left-4 flex items-center gap-2 text-muted-foreground hover:text-foreground transition-all duration-300 mb-8 group"
      >
        <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
        Voltar
      </button>

      <div className="w-full max-w-xl">
        <div className="flex flex-col items-center text-center">
          <Logo size="lg" />

          <div className="mt-10 space-y-4">
            <p className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs glass soft-border muted">
              Auxillium • apoio emocional
            </p>

            <h1 className="hero-title text-4xl md:text-6xl font-semibold">
              Você não está{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, rgba(45,212,191,1), rgba(56,189,248,1))",
                }}
              >
                sozinho
              </span>
            </h1>

            <p className="hero-subtitle muted text-base md:text-lg">
              Um espaço seguro e acolhedor para te ouvir e te guiar com calma.
            </p>
          </div>
        </div>

        <div className="mt-10 card-halo">
          <div className="glass-strong rounded-3xl p-5 md:p-6">
            {/* Paciente */}
            <div className="flex items-start gap-3">
              <div
                className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-2xl"
                style={{
                  background: "rgba(45,212,191,0.10)",
                  border: "1px solid rgba(45,212,191,0.16)",
                }}
              >
                <UserRound className="h-5 w-5" />
              </div>

              <div className="flex-1 text-left">
                <p className="text-sm font-medium">Paciente</p>
                <p className="subtle text-xs">Acesse sua conta ou continue anonimamente.</p>

                <div className="mt-3 grid gap-3">
                  <Button
                    variant="gradient"
                    size="lg"
                    className="h-12 w-full btn-premium btn-glow"
                    onClick={() => navigate("/login/patient")}
                  >
                    Entrar como paciente <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>

                  <Button
                    variant="outline"
                    size="lg"
                    className="h-12 w-full btn-soft"
                    onClick={() => navigate("/emotional-state")}
                  >
                    Entrar anonimamente
                  </Button>
                </div>
              </div>
            </div>

            <div className="my-5 brand-rule" />

            {/* Psicólogo */}
            <div className="flex items-start gap-3">
              <div
                className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-2xl"
                style={{
                  background: "rgba(99,102,241,0.10)",
                  border: "1px solid rgba(99,102,241,0.16)",
                }}
              >
                <Stethoscope className="h-5 w-5" />
              </div>

              <div className="flex-1 text-left">
                <p className="text-sm font-medium">Psicólogo</p>
                <p className="subtle text-xs">Entre para acompanhar seus atendimentos.</p>

                <div className="mt-3">
                  <Button
                    variant="secondary"
                    size="lg"
                    className="h-12 w-full btn-premium btn-glow"
                    onClick={() => navigate("/login/psychologist")}
                  >
                    Entrar como psicólogo <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-6 text-center subtle text-xs">
          Se estiver em um momento difícil, procure alguém de confiança e não fique sozinho.
        </p>
      </div>
    </div>
  );
};

export default StartConsultation;