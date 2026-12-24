import { useState } from "react";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { signUpAction, clearMessage } from "../redux/actions/authActions";
import ContextAuthModal from "../components/modals/ContextAuthModal";
import { RxCross1 } from "react-icons/rx";
import ButtonLoadingSpinner from "../components/loader/ButtonLoadingSpinner";
import AuthLayout from "../components/shared/AuthLayout";
import AuthPassword from "../components/shared/AuthPassword";

const SignUpNew = () => {
  const [loading, setLoading] = useState(false);
  const [loadingText, setLoadingText] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [avatar, setAvatar] = useState(null);
  const [avatarError, setAvatarError] = useState(null);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const signUpError = useSelector((state) => state.auth?.signUpError);

  const handleNameChange = (e) => {
    setName(e.target.value);
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);

    if (e.target.value.includes("mod.socialecho.com")) {
      setIsModerator(true);
    } else {
      setIsModerator(false);
    }
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) {
      setAvatar(null);
      setAvatarError(null);
      return;
    }
    if (
      file.type !== "image/jpeg" &&
      file.type !== "image/png" &&
      file.type !== "image/jpg"
    ) {
      setAvatar(null);
      setAvatarError("Please upload a valid image file (jpeg, jpg, png)");
    } else if (file.size > 10 * 1024 * 1024) {
      setAvatar(null);
      setAvatarError("Please upload an image file less than 10MB");
    } else {
      setAvatar(file);
      setAvatarError(null);
    }
  };

  const [isConsentGiven, setIsConsentGiven] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModerator, setIsModerator] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setLoadingText("Signing up...");
    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("password", password);
    formData.append("avatar", avatar);
    formData.append("role", "general");
    formData.append("isConsentGiven", isConsentGiven.toString());

    const timeout = setTimeout(() => {
      setLoadingText(
        "This is taking longer than usual. Please wait while backend services are getting started."
      );
    }, 5000);

    await dispatch(signUpAction(formData, navigate, isConsentGiven, email));
    setLoading(false);
    setIsConsentGiven(false);
    clearTimeout(timeout);
  };

  const handleClearError = () => {
    dispatch(clearMessage());
  };

  return (
    <AuthLayout
      title="Create an account"
      alternateText="Already have an account?"
      alternateLabel="Sign in"
      alternateTo="/signin"
    >
      <form className="auth-form" onSubmit={handleSubmit} aria-busy={loading}>
        {Array.isArray(signUpError) && signUpError.length > 0 && (
          <div className="auth-message auth-error" role="alert">
            <ul>
              {signUpError.map((error, index) => (
                <li key={index}>{error}</li>
              ))}
            </ul>
            <button
              type="button"
              onClick={handleClearError}
              aria-label="Dismiss errors"
            >
              <RxCross1 aria-hidden="true" />
            </button>
          </div>
        )}
        <div className="auth-field">
          <label htmlFor="name">Username</label>
          <input
            id="name"
            name="name"
            value={name}
            onChange={handleNameChange}
            autoComplete="username"
            required
          />
        </div>
        <div className="auth-field">
          <label htmlFor="email">Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            value={email}
            onChange={handleEmailChange}
            autoComplete="email"
            required
          />
        </div>
        <AuthPassword
          value={password}
          onChange={handlePasswordChange}
          visible={showPassword}
          toggle={() => setShowPassword((visible) => !visible)}
          autoComplete="new-password"
        />
        <div className="auth-field">
          <label htmlFor="avatar">
            Profile photo <span>(optional)</span>
          </label>
          <input
            id="avatar"
            name="avatar"
            type="file"
            accept="image/jpeg,image/png"
            onChange={handleAvatarChange}
            aria-describedby={
              avatarError ? "avatar-hint avatar-error" : "avatar-hint"
            }
            aria-invalid={Boolean(avatarError)}
          />
          <p id="avatar-hint">JPEG or PNG, up to 10 MB.</p>
          {avatarError && (
            <p id="avatar-error" role="alert">
              {avatarError}
            </p>
          )}
        </div>
        <button
          type="button"
          className="auth-settings"
          onClick={() => setIsModalOpen(true)}
          aria-haspopup="dialog"
        >
          <span>Context-based authentication</span>
          <span>{isConsentGiven && !isModerator ? "Enabled" : "Disabled"}</span>
        </button>
        <button type="submit" className="auth-submit" disabled={loading}>
          {loading ? (
            <ButtonLoadingSpinner loadingText={loadingText} />
          ) : (
            "Create account"
          )}
        </button>
      </form>
      <ContextAuthModal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        setIsConsentGiven={setIsConsentGiven}
        isModerator={isModerator}
      />
    </AuthLayout>
  );
};

export default SignUpNew;
