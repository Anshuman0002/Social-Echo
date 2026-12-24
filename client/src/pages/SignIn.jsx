import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { signInAction, clearMessage } from "../redux/actions/authActions";
import { AiFillGithub } from "react-icons/ai";
import { RxCross1 } from "react-icons/rx";
import { MdOutlineAdminPanelSettings } from "react-icons/md";
import ButtonLoadingSpinner from "../components/loader/ButtonLoadingSpinner";
import AuthLayout from "../components/shared/AuthLayout";
import AuthPassword from "../components/shared/AuthPassword";

const SignIn = () => {
  const [loading, setLoading] = useState(false);
  const [loadingText, setLoadingText] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setLoadingText("Signing in...");
    const formData = new FormData();
    formData.append("email", email);
    formData.append("password", password);
    const timeout = setTimeout(() => {
      setLoadingText(
        "This is taking longer than usual. Please wait while backend services are getting started."
      );
    }, 5000);
    await dispatch(signInAction(formData, navigate));
    setLoading(false);
    clearTimeout(timeout);
  };

  const signInError = useSelector((state) => state.auth?.signInError);
  const successMessage = useSelector((state) => state.auth?.successMessage);

  const handleClearMessage = () => {
    dispatch(clearMessage());
  };

  return (
    <AuthLayout
      title="Sign in"
      alternateText="New to SocialEcho?"
      alternateLabel="Create an account"
      alternateTo="/signup"
      footer={
        <footer className="auth-footer">
          <a
            href="https://github.com/nz-m/SocialEcho"
            target="_blank"
            rel="noopener noreferrer"
          >
            <AiFillGithub aria-hidden="true" /> GitHub
          </a>
          <Link to="/admin">
            <MdOutlineAdminPanelSettings aria-hidden="true" /> Admin
          </Link>
        </footer>
      }
    >
      <form className="auth-form" onSubmit={handleSubmit} aria-busy={loading}>
        {signInError && (
          <div className="auth-message auth-error" role="alert">
            <span>{signInError}</span>
            <button
              type="button"
              onClick={handleClearMessage}
              aria-label="Dismiss error"
            >
              <RxCross1 aria-hidden="true" />
            </button>
          </div>
        )}
        {successMessage && (
          <div className="auth-message auth-success" role="status">
            <span>{successMessage}</span>
            <button
              type="button"
              onClick={handleClearMessage}
              aria-label="Dismiss message"
            >
              <RxCross1 aria-hidden="true" />
            </button>
          </div>
        )}
        <div className="auth-field">
          <label htmlFor="email">Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="username"
            required
          />
        </div>
        <AuthPassword
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          visible={showPassword}
          toggle={() => setShowPassword((visible) => !visible)}
          autoComplete="current-password"
        />
        <button type="submit" className="auth-submit" disabled={loading}>
          {loading ? (
            <ButtonLoadingSpinner loadingText={loadingText} />
          ) : (
            "Sign in"
          )}
        </button>
      </form>
    </AuthLayout>
  );
};

export default SignIn;
