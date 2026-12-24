import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

const AuthPassword = ({ value, onChange, visible, toggle, autoComplete }) => (
  <div className="auth-field">
    <label htmlFor="password">Password</label>
    <div className="auth-password">
      <input
        id="password"
        name="password"
        type={visible ? "text" : "password"}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        required
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={visible ? "Hide password" : "Show password"}
      >
        {visible ? (
          <AiOutlineEyeInvisible aria-hidden="true" />
        ) : (
          <AiOutlineEye aria-hidden="true" />
        )}
      </button>
    </div>
  </div>
);

export default AuthPassword;
