import { signIn } from "@/auth";
import styles from "./signin.module.css";
import { FaGoogle, FaGithub } from "react-icons/fa";

export default function SigninPage() {
  return (
    <main className={styles.page}>
      <a className={styles.brand} href="/" aria-label="Stockroom home">
        <span className={styles.brandMark} aria-hidden="true">
          S
        </span>
        <span>stockroom</span>
      </a>

      <section className={styles.signinPanel} aria-labelledby="signin-title">
        <div className={styles.intro}>
          <p className={styles.eyebrow}>WELCOME BACK</p>
          <h1 id="signin-title">Sign in to Stockroom</h1>
          <p>Choose an account to continue to your inventory workspace.</p>
        </div>

        <div className={styles.providers}>
          <form
            className={styles.providerForm}
            action={async () => {
              "use server";
              await signIn("github", { redirectTo: "/home" });
            }}
          >
            <button className={styles.providerButton} type="submit">
              <FaGithub />
              <span>Continue with GitHub</span>
            </button>
          </form>
          <form
            className={styles.providerForm}
            action={async () => {
              "use server";
              await signIn("google", { redirectTo: "/home" });
            }}
          >
            <button className={styles.providerButton} type="submit">
              <FaGoogle />
              <span>Continue with Google</span>
            </button>
          </form>
        </div>

        <p className={styles.terms}>
          By continuing, you agree to our <a href="/terms">Terms</a> and{" "}
          <a href="/privacy">Privacy Policy</a>.
        </p>
        <a className={styles.backLink} href="/">
          ← Back to home
        </a>
      </section>
      <p className={styles.footer}>
        Inventory management, made straightforward.
      </p>
    </main>
  );
}
