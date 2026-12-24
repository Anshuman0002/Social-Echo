import { Link } from "react-router-dom";
import Logo from "../../assets/SocialEcho.png";

const AuthLayout = ({
  title,
  alternateText,
  alternateLabel,
  alternateTo,
  children,
  footer,
}) => (
  <main className="auth-layout">
    <aside className="auth-brand">
      <img src={Logo} alt="SocialEcho" />
      <div className="auth-echo" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <p>
        Find your people.
        <br />
        Join the conversation.
      </p>
    </aside>
    <section className="auth-content" aria-labelledby="auth-title">
      <div className="auth-content-inner">
        <img className="auth-mobile-brand" src={Logo} alt="SocialEcho" />
        <h1 id="auth-title">{title}</h1>
        <p className="auth-alternate">
          {alternateText} <Link to={alternateTo}>{alternateLabel}</Link>
        </p>
        {children}
        {footer}
      </div>
    </section>
  </main>
);

export default AuthLayout;
