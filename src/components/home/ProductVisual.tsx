import Image from "next/image";
import { getTranslator } from "@/lib/translations";
import { type Locale } from "@/lib/i18n";

const stages = ["Brief", "Design", "Build", "QA", "Release"] as const;

const tasks = [
  ["Complete the product brief", "In progress"],
  ["Define the technical architecture", "Planned"],
  ["Shape the main product flow", "Planned"],
  ["Build the core functionality", "Planned"],
  ["Test and validate", "Planned"],
] as const;

const mobileTasks = [
  ["Product brief", "In progress"],
  ["Technical architecture", "Planned"],
  ["Product flow", "Planned"],
] as const;

export function ProductVisual({
  locale = "en",
}: {
  locale?: Locale;
} = {}) {
  const t = getTranslator(locale);

  return (
    <div
      className="productStage"
      id="productStage"
      role="img"
      aria-label={t(
        "A product operations workspace showing a project from brief to release across desktop, mobile and automation",
      )}
      data-reveal=""
    >
      <div className="productBackdrop" aria-hidden="true" />
      <p className="productOverline">{t("From idea to product")}</p>

      <div className="productWorkspace productLayer" aria-hidden="true">
        <header className="workspaceChrome">
          <span className="windowDots">
            <i />
            <i />
            <i />
          </span>
          <Image
            className="workspaceLogo"
            src="/brand/darasoft-logo.png"
            alt=""
            width={468}
            height={114}
            priority
          />
          <span className="workspaceProfile">DS</span>
        </header>

        <div className="workspaceLayout">
          <nav className="workspaceNav">
            {[
              "Overview",
              "Product",
              "Automation",
              "Quality assurance",
              "Releases",
            ].map((item, index) => (
              <span className={index === 0 ? "active" : ""} key={item}>
                <i />
                {t(item)}
              </span>
            ))}
          </nav>

          <div className="workspaceMain">
            <p className="workspaceEyebrow">{t("Active project")}</p>
            <h3>{t("Custom web platform")}</h3>
            <p className="workspaceIntro">
              {t("From brief to release, in one clear workspace.")}
            </p>

            <div className="stageTrack">
              {stages.map((stage, index) => (
                <span className={index === 0 ? "active" : ""} key={stage}>
                  <i />
                  <b>{t(stage)}</b>
                </span>
              ))}
            </div>

            <div className="taskHeading">
              <strong>{t("Tasks")}</strong>
              <span>{t("All stages")}</span>
            </div>
            <div className="taskList">
              {tasks.map(([task, status], index) => (
                <div className={index === 0 ? "taskRow active" : "taskRow"} key={task}>
                  <i className="taskState" />
                  <span>{t(task)}</span>
                  <small>{t(status)}</small>
                </div>
              ))}
            </div>
          </div>

          <aside className="workspaceDetail">
            <p className="detailLabel">
              <i />
              {t("Brief")}
            </p>
            <h4>{t("Complete the product brief")}</h4>
            <p>
              {t(
                "Define the objectives, the people involved and the core product requirements.",
              )}
            </p>
            <dl>
              <div>
                <dt>{t("Responsible")}</dt>
                <dd>{t("Product team")}</dd>
              </div>
              <div>
                <dt>{t("Status")}</dt>
                <dd>{t("In progress")}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>

      <div className="productPhone productLayer" aria-hidden="true">
        <div className="phoneSpeaker" />
        <Image
          className="phoneLogo"
          src="/brand/darasoft-logo.png"
          alt=""
          width={468}
          height={114}
        />
        <p className="phoneEyebrow">{t("Active project")}</p>
        <strong className="phoneTitle">{t("Custom web platform")}</strong>
        <div className="phoneTimeline">
          {mobileTasks.map(([task, status], index) => (
            <div className={index === 0 ? "phoneTask current" : "phoneTask"} key={task}>
              <i />
              <span>
                <b>{t(task)}</b>
                <small>{t(status)}</small>
              </span>
            </div>
          ))}
        </div>
        <span className="phoneAction">{t("View all tasks")}</span>
        <div className="phoneNavigation">
          <i />
          <i />
          <i />
        </div>
      </div>

      <div className="productAutomation productLayer" aria-hidden="true">
        <div className="automationHeading">
          <span className="automationIndicator" />
          <strong>{t("Automation")}</strong>
        </div>
        <div className="automationFlow">
          {[
            ["When", "A task is completed"],
            ["Verification", "The criteria are met"],
            ["Action", "The team is notified"],
          ].map(([label, copy], index) => (
            <div className="automationStep" key={label}>
              <span>{t(label)}</span>
              <small>{t(copy)}</small>
              {index < 2 ? <i /> : null}
            </div>
          ))}
        </div>
        <div className="automationSignal">
          <i />
        </div>
      </div>
    </div>
  );
}
