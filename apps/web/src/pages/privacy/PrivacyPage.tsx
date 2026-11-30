import { Fragment } from "react";
// Style
import "./PrivacyPage.css";
// Components
import { PageHeader, Section, Seo } from "@/components";
// Utils
import { PRIVACY_SECTIONS, PRIVACY_UPDATED } from "@/data/privacy";

export default function PrivacyPage() {
  return (
    <>
      <Seo
        title="Kebijakan Privasi"
        description="Kebijakan privasi dan pelindungan data pribadi pada situs resmi Bias Layar, S.H."
      />
      <PageHeader
        eyebrow="Informasi"
        title="Kebijakan privasi"
        description={`Terakhir diperbarui ${PRIVACY_UPDATED}.`}
      />

      <Section containerSize="narrow">
        <div className="prose">
          {PRIVACY_SECTIONS.map((section) => (
            <Fragment key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.items && (
                <ul>
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </Fragment>
          ))}
        </div>
      </Section>
    </>
  );
}
