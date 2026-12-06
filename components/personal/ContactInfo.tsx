import Link from "next/link";

import Button from "@/components/buttons/Button";
import EmailSvg from "@/components/buttons/EmailSvg";
import GitHubSvg from "@/components/buttons/GitHubSvg";
import LinkedInSvg from "@/components/buttons/LinkedInSvg";

import styles from "./ContactInfo.module.css";

interface IContactInfoProps {
  name: string;
  location: string;
  email: string;
  github: string;
  linkedIn: string;
  roles: string[];
}

export default function ContactInfo(props: IContactInfoProps) {
  const { name, location, email, github, linkedIn, roles } = props;
  return (
    <div className={styles.card}>
      <h1 className="p-name">
        <Link href="/">{name}</Link>
      </h1>
      <div className={styles.links}>
        <div className={styles.address}>
          <p>{location}</p>
        </div>
        <div className={styles.buttons}>
          <Button href={`mailto:${email}`} label="Email">
            <EmailSvg />
          </Button>
          <Button href={linkedIn} label="LinkedIn">
            <LinkedInSvg />
          </Button>
          <Button href={github} label="GitHub">
            <GitHubSvg />
          </Button>
        </div>
      </div>
      <ul className={styles.roles}>
        {roles.map((role) => (
          <li key={role}>{role}</li>
        ))}
      </ul>
    </div>
  );
}
