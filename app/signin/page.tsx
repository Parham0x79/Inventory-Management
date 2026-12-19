function GitHubIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="signin-provider-icon"
    >
      <path
        fill="currentColor"
        d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 .1.55 2.58 3.34 1.81.1-.72.4-1.21.72-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.42.1-2.96 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.1-1.45 3.05-1.15 3.05-1.15.6 1.54.22 2.68.11 2.96.72.78 1.15 1.78 1.15 3.01 0 4.3-2.61 5.23-5.1 5.5.41.36.77 1.03.77 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"
      />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className="signin-provider-icon"
    >
      <path
        fill="#4285F4"
        d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.8 6.1-15Z"
      />
      <path
        fill="#34A853"
        d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.6-5.1c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20 20 0 0 0 24 44Z"
      />
      <path
        fill="#FBBC05"
        d="M12.6 27.7a12 12 0 0 1 0-7.4V15H5.8a20 20 0 0 0 0 18l6.8-5.3Z"
      />
      <path
        fill="#EA4335"
        d="M24 12.1c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 6.1 29.5 4 24 4A20 20 0 0 0 5.8 15l6.8 5.3c1.6-4.8 6.1-8.2 11.4-8.2Z"
      />
    </svg>
  );
}

export default function SigninPage() {
  return (
    <main className="signin-page">
      <a className="signin-brand" href="/" aria-label="Stockroom home">
        <span className="signin-brand-mark" aria-hidden="true">
          S
        </span>
        <span>stockroom</span>
      </a>

      <section className="signin-panel" aria-labelledby="signin-title">
        <div className="signin-intro">
          <p className="signin-eyebrow">WELCOME BACK</p>
          <h1 id="signin-title">Sign in to Stockroom</h1>
          <p>Choose an account to continue to your inventory workspace.</p>
        </div>

        <div className="signin-providers">
          <form className="signin-provider-form" action="#">
            <button className="signin-provider-button" type="button">
              <GitHubIcon />
              <span>Continue with GitHub</span>
            </button>
          </form>
          <form className="signin-provider-form" action="#">
            <button className="signin-provider-button" type="button">
              <GoogleIcon />
              <span>Continue with Google</span>
            </button>
          </form>
        </div>

        <p className="signin-terms">
          By continuing, you agree to our <a href="/terms">Terms</a> and{" "}
          <a href="/privacy">Privacy Policy</a>.
        </p>
        <a className="signin-back-link" href="/">
          ← Back to home
        </a>
      </section>
      <p className="signin-footer">
        Inventory management, made straightforward.
      </p>
    </main>
  );
}
