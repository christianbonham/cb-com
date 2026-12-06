import Education from "@/components/education/Education";
import EducationEvent from "@/components/education/EducationEvent";
import Experience from "@/components/experience/Experience";
import base from "@/components/layout/Base.module.css";
import Grid from "@/components/layout/Grid";
import GridItem from "@/components/layout/GridItem";
import Header from "@/components/layout/Header";
import css from "@/components/layout/Layout.module.css";
import SectionHeader from "@/components/layout/SectionHeader";
import Skills from "@/components/skills/Skills";
import Impact from "@/components/summary/Impact";
import Summary from "@/components/summary/Summary";
import { getClassName } from "@/lib/css";
import { resume } from "@/lib/resume";
import { DOCUMENTS, LEAD_IN, LOGOS } from "@/lib/site";

export default function Page() {
  return (
    <div className={css.page}>
      <Grid>
        <Header />

        <GridItem className={getClassName(base.scroll, css.main)}>
          <Summary leadin={LEAD_IN}>
            <p>{resume.summary}</p>
            <Impact items={resume.impact} />
          </Summary>

          <div className={css.group}>
            {resume.skills.map((group) => (
              <Skills
                key={group.heading}
                heading={group.heading}
                skills={group.items}
              />
            ))}
          </div>
        </GridItem>

        <GridItem className={css.experience}>
          <SectionHeader>Experience</SectionHeader>
          <div className={getClassName(base.scroll, css.scrollY)}>
            {resume.experience.map((job) => (
              <Experience
                key={job.company}
                job={job}
                logo={LOGOS[job.company]}
              />
            ))}

            <Education
              className={css.education}
              header="Education and Interests"
            >
              <h4>Education</h4>
              {resume.education.map((e) => (
                <EducationEvent
                  key={e.school}
                  study={e.detail}
                  school={e.school}
                  url={DOCUMENTS[e.detail]}
                  classes={
                    e.sub?.includes(" · ")
                      ? e.sub
                          .split(" · ")
                          .map((name) => ({ name, url: DOCUMENTS[name] }))
                      : undefined
                  }
                  note={e.sub?.includes(" · ") ? undefined : e.sub}
                />
              ))}

              <h4>Certifications</h4>
              {resume.certifications.map((c) => (
                <EducationEvent key={c} study={c} />
              ))}

              <h4>Interests</h4>
              <p className={css.interests}>{resume.beyond}</p>
            </Education>
          </div>
        </GridItem>
      </Grid>
    </div>
  );
}
