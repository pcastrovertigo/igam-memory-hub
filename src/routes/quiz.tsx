import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { quizQuestions } from "@/lib/quiz-data";

export const Route = createFileRoute("/quiz")({
  head: () => ({
    meta: [
      { title: "Quiz · Centro de Memória IGAM-MG" },
      { name: "description", content: "Teste seus conhecimentos sobre a história do Instituto Mineiro de Gestão das Águas em 8 perguntas." },
      { property: "og:title", content: "Quiz · 30 Anos IGAM-MG" },
      { property: "og:description", content: "Quanto você sabe sobre a história do Igam?" },
      { property: "og:url", content: "/quiz" },
    ],
    links: [{ rel: "canonical", href: "/quiz" }],
  }),
  component: QuizPage,
});

type Status = "idle" | "playing" | "finished";

function QuizPage() {
  const [status, setStatus] = useState<Status>("idle");
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);

  const q = quizQuestions[current];
  const score = useMemo(
    () => answers.reduce((acc, a, i) => acc + (a === quizQuestions[i].answer ? 1 : 0), 0),
    [answers],
  );

  const start = () => {
    setStatus("playing");
    setCurrent(0);
    setSelected(null);
    setRevealed(false);
    setAnswers([]);
  };

  const choose = (i: number) => {
    if (revealed) return;
    setSelected(i);
    setRevealed(true);
    setAnswers((prev) => [...prev, i]);
  };

  const next = () => {
    if (current + 1 >= quizQuestions.length) {
      setStatus("finished");
      return;
    }
    setCurrent((c) => c + 1);
    setSelected(null);
    setRevealed(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <main className="max-w-4xl mx-auto px-6 py-16">
        <header className="mb-12 animate-fade-up">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary mb-4">Memória interativa</p>
          <h1 className="text-5xl md:text-7xl font-display italic leading-[0.95] mb-6">Quiz Igam</h1>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
            Oito perguntas para descobrir o quanto você conhece sobre a trajetória do Instituto
            Mineiro de Gestão das Águas.
          </p>
        </header>

        {status === "idle" && (
          <div className="bg-card ring-1 ring-black/5 rounded-2xl p-10 text-center animate-fade-up">
            <div className="size-16 mx-auto rounded-full bg-primary/10 text-primary flex items-center justify-center font-display italic text-3xl mb-6">
              ?
            </div>
            <h2 className="text-2xl font-display italic mb-3">Pronto para começar?</h2>
            <p className="text-sm text-muted-foreground mb-8 max-w-md mx-auto">
              {quizQuestions.length} perguntas · sem tempo cronometrado · resposta comentada após
              cada questão.
            </p>
            <button
              onClick={start}
              className="px-8 py-3 bg-primary text-primary-foreground rounded-full text-sm font-medium uppercase tracking-widest hover:bg-primary/90 transition-colors"
            >
              Iniciar quiz
            </button>
          </div>
        )}

        {status === "playing" && (
          <div className="bg-card ring-1 ring-black/5 rounded-2xl p-8 md:p-10 animate-fade-up">
            <div className="flex items-center justify-between mb-8">
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Pergunta {current + 1} de {quizQuestions.length}
              </p>
              <div className="flex gap-1">
                {quizQuestions.map((_, i) => (
                  <span
                    key={i}
                    className={`h-1 w-6 rounded-full transition-colors ${
                      i < current ? "bg-primary" : i === current ? "bg-primary/60" : "bg-border"
                    }`}
                  />
                ))}
              </div>
            </div>

            <h2 className="text-2xl md:text-3xl font-display italic leading-tight mb-8">
              {q.question}
            </h2>

            <div className="space-y-3 mb-8">
              {q.options.map((opt, i) => {
                const isCorrect = i === q.answer;
                const isSelected = i === selected;
                let cls = "border-border hover:border-primary hover:bg-accent";
                if (revealed) {
                  if (isCorrect) cls = "border-primary bg-primary/10 text-foreground";
                  else if (isSelected) cls = "border-destructive/40 bg-destructive/5 text-muted-foreground";
                  else cls = "border-border opacity-50";
                }
                return (
                  <button
                    key={i}
                    onClick={() => choose(i)}
                    disabled={revealed}
                    className={`w-full text-left px-5 py-4 rounded-xl border-2 transition-all flex items-center gap-4 ${cls}`}
                  >
                    <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className="text-sm md:text-base flex-1">{opt}</span>
                    {revealed && isCorrect && <span className="text-primary">✓</span>}
                    {revealed && isSelected && !isCorrect && <span className="text-destructive/70">×</span>}
                  </button>
                );
              })}
            </div>

            {revealed && (
              <div className="rounded-xl bg-background border border-border p-5 mb-6">
                <p className="font-mono text-[10px] uppercase tracking-widest text-primary mb-2">
                  Comentário
                </p>
                <p className="text-sm text-foreground/80 leading-relaxed">{q.explanation}</p>
              </div>
            )}

            {revealed && (
              <div className="flex justify-end">
                <button
                  onClick={next}
                  className="px-6 py-3 bg-primary text-primary-foreground rounded-full text-sm font-medium uppercase tracking-widest hover:bg-primary/90 transition-colors"
                >
                  {current + 1 >= quizQuestions.length ? "Ver resultado" : "Próxima"}
                </button>
              </div>
            )}
          </div>
        )}

        {status === "finished" && (
          <div className="bg-card ring-1 ring-black/5 rounded-2xl p-10 text-center animate-fade-up">
            <p className="font-mono text-[10px] uppercase tracking-widest text-primary mb-4">
              Resultado
            </p>
            <p className="text-7xl md:text-8xl font-display italic text-primary leading-none mb-4">
              {score}<span className="text-muted-foreground/40">/{quizQuestions.length}</span>
            </p>
            <h2 className="text-2xl font-display italic mb-3">
              {score === quizQuestions.length
                ? "Memória de elefante!"
                : score >= quizQuestions.length - 2
                  ? "Excelente conhecimento!"
                  : score >= quizQuestions.length / 2
                    ? "Bom desempenho!"
                    : "Hora de visitar o acervo."}
            </h2>
            <p className="text-sm text-muted-foreground max-w-md mx-auto mb-8">
              Continue explorando o Centro de Memória para conhecer ainda mais a trajetória do Igam.
            </p>
            <button
              onClick={start}
              className="px-8 py-3 bg-primary text-primary-foreground rounded-full text-sm font-medium uppercase tracking-widest hover:bg-primary/90 transition-colors"
            >
              Jogar novamente
            </button>
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
