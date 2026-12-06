import css from "./Education.module.css";

interface IEducationEventProps {
  study: string;
  school?: string;
  note?: string;
  url?: string;
  classes?: { name: string; url?: string }[];
}

export default function EducationEvent(props: IEducationEventProps) {
  const { study, school, note, url, classes } = props;
  return (
    <div className={school ? css.event : css.cert}>
      <div className={css.study}>{url ? <a href={url}>{study}</a> : study}</div>
      {school && <div className={css.school}>{school}</div>}
      {note && <div className={css.location}>{note}</div>}
      {classes && (
        <div className={css.classes}>
          {classes.map((c) => (
            <div key={c.name} className={css.class}>
              {c.url ? <a href={c.url}>{c.name}</a> : c.name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
