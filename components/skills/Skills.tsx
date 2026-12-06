import css from "./Skills.module.css";

interface ISkillsProps {
  children?: React.ReactNode;
  heading: string;
  skills: string[];
}

export default function Skills(props: ISkillsProps) {
  const { children, heading, skills } = props;
  return (
    <div className={css.root}>
      <h3>{heading}</h3>
      <ul className={css.list}>
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
      {children}
    </div>
  );
}
