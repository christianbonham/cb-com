import ModeToggle from "@/components/buttons/ModeToggle";
import ContactInfo from "@/components/personal/ContactInfo";
import Photo from "@/components/personal/Photo";
import { resume } from "@/lib/resume";
import { GITHUB_URL } from "@/lib/site";
import css from "./Header.module.css";

export default function Header() {
  const { contact, headline } = resume;
  return (
    <header className={css.root}>
      <div className={css.nav}>
        <ModeToggle />
      </div>
      <div className={css.photo}>
        <Photo src="/images/headshot.png" alt={contact.name} />
      </div>
      <div className={css.contact}>
        <ContactInfo
          name={contact.name}
          location={contact.location}
          email={contact.email}
          github={GITHUB_URL}
          linkedIn={`https://www.${contact.linkedin}/`}
          roles={headline.split(" · ")}
        />
      </div>
    </header>
  );
}
