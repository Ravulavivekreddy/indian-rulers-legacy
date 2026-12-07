import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, RotateCcw, Sparkles } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { allRulers } from "@/data/kingdoms";
import { cn } from "@/lib/utils";
import StoryAvatar from "../StoryAvatar";
import { calculateResult, getRandomizedQuestions } from "./utils";
import type { Question, Royal } from "./types";

// Quiz results that map onto a ruler page in the dataset.
const RESULT_TO_RULER: Record<string, string> = {
  "Chhatrapati Shivaji Maharaj": "Shivaji",
  "Ashoka the Great": "Ashoka the Great",
  "Maharana Pratap": "Maharana Pratap",
  Samudragupta: "Samudragupta",
  "Queen Rudrama Devi": "Rudrama Devi",
};

interface QuizDialogProps {
  open: boolean;
  onOpenChange: (o: boolean) => void;
}

const QuizDialog = ({ open, onOpenChange }: QuizDialogProps) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<Royal | null>(null);
  const rulers = useMemo(allRulers, []);

  const start = () => {
    setQuestions(getRandomizedQuestions());
    setStep(0);
    setAnswers([]);
    setResult(null);
  };

  const choose = (i: number) => {
    const next = [...answers, String(i)];
    if (step < questions.length - 1) {
      setAnswers(next);
      setStep(step + 1);
    } else {
      setAnswers(next);
      setResult(calculateResult(next, questions));
    }
  };

  const close = (o: boolean) => {
    onOpenChange(o);
    if (!o) setTimeout(() => (setQuestions([]), setResult(null)), 200);
  };

  const match = result ? rulers.find((r) => r.name === RESULT_TO_RULER[result.name]) : undefined;
  const q = questions[step];

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="w-[calc(100vw-1.5rem)] max-w-lg overflow-hidden rounded-3xl border-white/10 bg-card p-0 sm:rounded-3xl">
        <div className="relative p-6 sm:p-8">
          <div className="pointer-events-none absolute -top-24 right-0 h-48 w-48 rounded-full bg-amber-500/20 blur-3xl" />

          {result ? (
            <div className="relative space-y-5 text-center">
              <div className="flex justify-center">
                <StoryAvatar name={result.name} image={match?.image} size="lg" />
              </div>
              <div className="space-y-1">
                <p className="section-eyebrow">Your royal match</p>
                <DialogTitle className="text-3xl font-semibold">{result.name}</DialogTitle>
                <p className="font-playfair italic text-amber-200/90">“{result.title}”</p>
              </div>
              <DialogDescription className="text-sm leading-relaxed text-foreground/80">{result.message}</DialogDescription>
              <div className="flex flex-wrap justify-center gap-2">
                {result.traits.map((t) => (
                  <span key={t} className="chip capitalize">
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex flex-col gap-2 sm:flex-row">
                <button
                  type="button"
                  onClick={start}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-sm font-medium transition hover:bg-white/5"
                >
                  <RotateCcw className="h-4 w-4" /> Take it again
                </button>
                {match && (
                  <Link
                    to={`/kingdom/${match.kingdomId}?ruler=${match.id}`}
                    onClick={() => close(false)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
                  >
                    Meet {match.name.split(" ")[0]} <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </div>
          ) : q ? (
            <div className="relative space-y-6">
              <div className="flex gap-1.5" aria-label={`Question ${step + 1} of ${questions.length}`}>
                {questions.map((_, i) => (
                  <span key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-white/15">
                    <span className={cn("block h-full rounded-full bg-amber-300 transition-all duration-500", i <= step ? "w-full" : "w-0")} />
                  </span>
                ))}
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">
                  Question {step + 1} of {questions.length}
                </p>
                <DialogTitle className="text-2xl font-semibold leading-snug">{q.question}</DialogTitle>
                <DialogDescription className="sr-only">Choose the answer that fits you best.</DialogDescription>
              </div>
              <div className="grid gap-2.5">
                {q.options.map((o, i) => (
                  <button
                    key={o.text}
                    type="button"
                    onClick={() => choose(i)}
                    className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-left text-sm transition hover:border-amber-300/50 hover:bg-amber-300/[0.06]"
                  >
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/15 text-xs font-semibold text-muted-foreground transition group-hover:border-amber-300 group-hover:text-amber-300">
                      {String.fromCharCode(65 + i)}
                    </span>
                    {o.text}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="relative space-y-5 text-center">
              <span className="story-ring mx-auto grid h-16 w-16 place-items-center rounded-full p-[3px]">
                <span className="grid h-full w-full place-items-center rounded-full bg-card">
                  <Sparkles className="h-7 w-7 text-amber-300" />
                </span>
              </span>
              <div className="space-y-2">
                <DialogTitle className="text-3xl font-semibold">Which ruler are you?</DialogTitle>
                <DialogDescription className="text-sm leading-relaxed text-muted-foreground">
                  Five quick questions about how you lead, decide and handle a crisis. We'll match you with a legendary
                  Indian ruler.
                </DialogDescription>
              </div>
              <button
                type="button"
                onClick={start}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:brightness-110"
              >
                Start the quiz <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default QuizDialog;
