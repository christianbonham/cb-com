import Image from "next/image";
import { getClassName } from "@/lib/css";
import { inline } from "@/lib/inline";
import type { Job } from "@/lib/resume";
import css from "../layout/Base.module.css";
import RichText from "../richtext/RichText";
import styles from "./Experience.module.css";

interface IExperienceProps {
  job: Job;
  logo: string;
}

const rootClassname = getClassName(css.base, styles.root);

export default function Experience({ job, logo }: IExperienceProps) {
  return (
    <div className={rootClassname}>
      <div className={styles.header}>
        <div className={styles.logo}>
          <Image src={logo} alt="" fill={true} />
        </div>
        <div className={styles.title}>
          <h2>{job.title}</h2>
        </div>
        <div className={styles.company}>
          <h3>{job.company}</h3>
        </div>
        <div className={styles.location}>{job.where}</div>
        <div className={styles.dates}>
          <span>{job.dates}</span>
        </div>
      </div>
      <RichText padding={false}>
        {job.tagline && (
          <p>
            <em>{job.tagline}</em>
          </p>
        )}
        {job.note && (
          <p>
            <em>{job.note}</em>
          </p>
        )}
        <ul>
          {job.bullets.map((bullet) => (
            <li key={bullet}>{inline(bullet)}</li>
          ))}
        </ul>
        {job.earlier && (
          <>
            <p>
              <strong>Earlier roles at {job.company}</strong>
            </p>
            <ul>
              {job.earlier.map((role) => (
                <li key={role.title}>
                  <strong>
                    {role.title} ({role.dates}):
                  </strong>{" "}
                  {role.text}
                </li>
              ))}
            </ul>
          </>
        )}
      </RichText>
    </div>
  );
}
