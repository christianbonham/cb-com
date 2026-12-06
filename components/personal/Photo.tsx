import Image from "next/image";
import css from "./Photo.module.css";

interface IPhotoProps {
  src: string;
  alt: string;
}

export default function Photo(props: IPhotoProps) {
  return (
    <div className={css.root}>
      <div className={css.photo}>
        <Image src={props.src} alt={props.alt} fill={true} />
      </div>
    </div>
  );
}
