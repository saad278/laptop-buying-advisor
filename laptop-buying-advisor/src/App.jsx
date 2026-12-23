
import React, { useState } from "react";
import {
  Laptop,
  Cpu,
  Monitor,
  BatteryFull,
  HardDrive,
  MemoryStick,
  Gamepad2,
  BriefcaseBusiness,
  GraduationCap,
  Palette,
  Code2,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  RotateCcw,
  Sparkles,
  ShieldCheck,
  AlertTriangle,
  Lightbulb,
  Brain
} from "lucide-react";

import { questions } from "./data/laptopData";
import { analyzeLaptopPreferences } from "./engine/advisorEngine";

const icons = {
  budget: Laptop,
  primaryUse: BriefcaseBusiness,
  secondaryUse: Sparkles,
  gamingLevel: Gamepad2,
  portability: Laptop,
  screen: Monitor,
  ram: MemoryStick,
  storage: HardDrive,
  battery: BatteryFull,
  os: Cpu
};

const useIcons = {
  study: GraduationCap,
  gaming: Gamepad2,
  creative: Palette,
  programming: Code2
};

export default function App() {
  const [answers, setAnswers] = useState({});
  const [step, setStep] = useState(0);
  const [report, setReport] = useState(null);
  const [showRules, setShowRules] = useState(false);

  const question = questions[step];
  const selected = answers[question.id];
  const progress = (Object.keys(answers).length / questions.length) * 100;
  const QuestionIcon = icons[question.id] || Laptop;

  function choose(value) {
    setAnswers((previous) => ({
      ...previous,
      [question.id]: value
    }));
  }

  function next() {
    if (selected === undefined) return;

    if (step === questions.length - 1) {
      setReport(analyzeLaptopPreferences(answers));
    } else {
      setStep((current) => current + 1);
    }
  }

  function reset() {
    setAnswers({});
    setStep(0);
    setReport(null);
    setShowRules(false);
  }

  function restartAt(index) {
    setReport(null);
    setStep(index);
  }

  if (report) {
    const { best } = report;
    const BestIcon = useIcons[answers.primaryUse] || Laptop;

    return (
      <div className="app">
        <header className="navbar">
          <div className="brand">
            <div className="brand-icon"><Laptop size={22} /></div>
            <span>LapWise</span>
          </div>
          <span className="nav-label">Expert Buying Advisor</span>
        </header>

        <main className="results">
          <div className="report-heading">
            <div className="report-icon"><Sparkles size={27} /></div>
            <span className="eyebrow">YOUR PERSONALIZED REPORT</span>
            <h1>Your Laptop Recommendations</h1>
            <p>Based on your selected preferences, here are the best matching laptop categories.</p>
          </div>

          <section className="best-card">
            <div className="best-top">
              <span className="match-label"><CheckCircle2 size={15} /> BEST MATCH</span>
              <span className="match-score">{best.score}% match</span>
            </div>

            <div className="best-content">
              <div className="laptop-illustration">
                <BestIcon size={58} strokeWidth={1.4} />
              </div>
              <div className="best-info">
                <h2>{best.name}</h2>
                <p>{best.description}</p>
                <div className="price-range">{best.price}</div>
              </div>
            </div>

            <div className="spec-grid">
              <Spec icon={Cpu} label="Processor" value={best.cpu} />
              <Spec icon={MemoryStick} label="Memory" value={best.ram} />
              <Spec icon={HardDrive} label="Storage" value={best.storage} />
              <Spec icon={Monitor} label="Display" value={best.screen} />
              <Spec icon={Gamepad2} label="Graphics" value={best.gpu} />
              <Spec icon={BatteryFull} label="Battery target" value={best.battery} />
            </div>
          </section>

          <section className="panel">
            <div className="section-heading">
              <ShieldCheck />
              <div>
                <h3>Why this laptop category?</h3>
                <p>Factors that contributed to the recommendation.</p>
              </div>
            </div>

            {best.reasons.length ? best.reasons.map((reason, index) => (
              <div className="reason-row" key={index}>
                <CheckCircle2 size={17} />
                <span>{reason}</span>
              </div>
            )) : (
              <p className="muted">This is the highest-scoring option based on the combined preferences.</p>
            )}

            {best.warnings.map((warning, index) => (
              <div className="warning-row" key={index}>
                <AlertTriangle size={17} />
                <span>{warning}</span>
              </div>
            ))}
          </section>

          <section className="panel">
            <div className="section-heading">
              <Lightbulb />
              <div>
                <h3>Recommended specifications</h3>
                <p>What to look for when comparing individual laptop models.</p>
              </div>
            </div>
            {report.specs.map((spec, index) => (
              <div className="spec-tip" key={index}>
                <span>{index + 1}</span>
                <p>{spec}</p>
              </div>
            ))}
          </section>

          <section className="panel">
            <div className="section-heading">
              <Brain />
              <div>
                <h3>Alternative laptop categories</h3>
                <p>Other options ranked by compatibility.</p>
              </div>
            </div>

            {report.alternatives.map((item) => (
              <div className="alternative" key={item.id}>
                <div>
                  <strong>{item.name}</strong>
                  <p>{item.description}</p>
                  <small>{item.price}</small>
                </div>
                <div className="alternative-score">{item.score}%</div>
              </div>
            ))}
          </section>

          <section className="panel rules-panel">
            <button
              className="rules-toggle"
              onClick={() => setShowRules((value) => !value)}
            >
              <span><Brain size={19} /> Expert system decision rules</span>
              <ChevronRight className={showRules ? "rotated" : ""} />
            </button>

            {showRules && report.rules.map((rule, index) => (
              <div className="rule" key={index}>
                <strong>{rule.title}</strong>
                <p>{rule.description}</p>
              </div>
            ))}
          </section>

          <div className="report-actions">
            <button className="secondary-button" onClick={() => restartAt(0)}>
              <ChevronLeft size={17} /> Edit answers
            </button>
            <button className="primary-button" onClick={reset}>
              <RotateCcw size={17} /> Start new assessment
            </button>
          </div>

          <p className="disclaimer">
            This report recommends laptop categories, not verified individual products.
            Price ranges and battery estimates are illustrative. Actual performance,
            compatibility, prices, and battery life vary by exact model and configuration.
          </p>
        </main>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="navbar">
        <div className="brand">
          <div className="brand-icon"><Laptop size={22} /></div>
          <span>LapWise</span>
        </div>
        <span className="nav-label">Expert Buying Advisor</span>
      </header>

      <main className="wizard-layout">
        <aside className="intro-card">
          <div className="intro-icon"><Brain size={31} /></div>
          <span className="eyebrow">SMART LAPTOP ADVISOR</span>
          <h1>Find the right laptop for your needs.</h1>
          <p>
            Answer a few questions by selecting options. Our expert system
            will analyze your preferences and recommend suitable laptop categories.
          </p>

          <div className="feature">
            <CheckCircle2 /> Personalized recommendations
          </div>
          <div className="feature">
            <CheckCircle2 /> Budget-aware suggestions
          </div>
          <div className="feature">
            <CheckCircle2 /> Hardware specification guidance
          </div>

          <div className="intro-footer">
            <strong>10 questions</strong>
            <span> · </span>
            <strong>100% selection-based</strong>
          </div>
        </aside>

        <section className="wizard">
          <div className="wizard-heading">
            <div>
              <span className="eyebrow">LAPTOP PREFERENCE ASSESSMENT</span>
              <h2>Tell us what you need</h2>
              <p>Select the options that best describe your preferences.</p>
            </div>
            <div className="step-number">
              <strong>{String(step + 1).padStart(2, "0")}</strong>
              <span> / {questions.length}</span>
            </div>
          </div>

          <div className="progress-bar">
            <div style={{ width: `${progress}%` }} />
          </div>
          <div className="progress-text">
            <span>Assessment progress</span>
            <strong>{Math.round(progress)}%</strong>
          </div>

          <div className="question-panel">
            <div className="question-icon"><QuestionIcon size={25} /></div>
            <span className="question-count">QUESTION {step + 1}</span>
            <h3>{question.title}</h3>
            <p>{question.description}</p>

            <div className="choice-grid">
              {question.options.map((option) => {
                const active = selected === option.value;

                return (
                  <button
                    key={String(option.value)}
                    className={`choice ${active ? "active" : ""}`}
                    onClick={() => choose(option.value)}
                    aria-pressed={active}
                  >
                    <span className="radio">
                      {active && <span />}
                    </span>
                    <span>{option.label}</span>
                    {active && <CheckCircle2 className="choice-check" size={18} />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="wizard-actions">
            <button
              className="secondary-button"
              disabled={step === 0}
              onClick={() => setStep((value) => value - 1)}
            >
              <ChevronLeft size={17} /> Previous
            </button>

            <button
              className="primary-button"
              disabled={selected === undefined}
              onClick={next}
            >
              {step === questions.length - 1 ? "Get recommendations" : "Continue"}
              <ChevronRight size={17} />
            </button>
          </div>

          <div className="step-dots">
            {questions.map((item, index) => (
              <button
                key={item.id}
                title={`Question ${index + 1}`}
                className={`${index === step ? "current" : ""} ${
                  answers[item.id] !== undefined ? "answered" : ""
                }`}
                onClick={() => setStep(index)}
              >
                {answers[item.id] !== undefined ? "✓" : index + 1}
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

function Spec({ icon: Icon, label, value }) {
  return (
    <div className="spec-item">
      <div className="spec-icon"><Icon size={18} /></div>
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
    </div>
  );
}
