import { footerStyles } from "../assets/dummyStyles";

export default function Footer() {
  return (
    <footer className={footerStyles.container}>
      <div className={footerStyles.innerContainer}>
        <div className={footerStyles.content}>
          <div className={footerStyles.logoContainer}>
            <strong>Cricket Fever</strong>
          </div>
          <div className={footerStyles.copyright}>
            © {new Date().getFullYear()} Cricket Fever
          </div>
        </div>
      </div>
    </footer>
  );
}
