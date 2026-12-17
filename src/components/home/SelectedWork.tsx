import { getTranslator } from "@/lib/translations";
import { type Locale } from "@/lib/i18n";
import { ProjectGroups } from "@/components/work/ProjectGroups";
export function SelectedWork({
  locale = "en",
}: {
  locale?: Locale;
} = {}) {
  const t = getTranslator(locale);
  return (
    <section className="work" id="work">
      <div className="shell">
        <div className="workHeader">
          <div data-reveal="">
            <p className="eyebrow">{t("Selected work")}</p>
            <h2 className="sectionTitle">
              {t("Some of our recent projects.")}
            </h2>
          </div>
          <p className="bodyMd" data-reveal="right">
            {t(
              "Our own transport platform, plus websites, online stores and designs we made for clients.",
            )}
          </p>
        </div>
      </div>
      <ProjectGroups level={3} selection locale={locale} />
    </section>
  );
}
