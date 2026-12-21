import type { Question } from "@/lib/service-pages";
import { getTranslator } from "@/lib/translations";
import type { Locale } from "@/lib/i18n";
import "./service-pages.css";

/** Common questions. The answers are in the page even while closed. */
export function Questions({
  questions,
  locale,
}: {
  questions: readonly Question[];
  locale: Locale;
}) {
  const t = getTranslator(locale);
  return (
    <section
      className="shell companySection questionsLayout"
      id="questions"
      aria-labelledby="questions-title"
    >
      <h2 id="questions-title" data-reveal>
        {t("Frequently asked questions")}
      </h2>
      <div className="questionsList" data-reveal>
        {questions.map(({ question, answer }) => (
          <details key={question}>
            <summary>
              <h3>{question}</h3>
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
