import { useState, type FormEvent } from "react";
import { Navigate, useLocation } from "react-router-dom";
// Style
import "./LoginPage.css";
// Hooks
import { useAuth, useSignIn, useSignOut } from "@/hooks";
// Components
import { Alert, Button, Card, CardBody, Kicker } from "@/components";
import { LoginForm } from "./_components";
// Utils
import { describeError } from "@/lib/errors";

function readRedirect(state: unknown) {
  const from =
    typeof state === "object" && state !== null && "from" in state
      ? (state as { from: unknown }).from
      : undefined;
  return typeof from === "string" &&
    from.startsWith("/") &&
    !from.startsWith("//") &&
    from !== "/masuk"
    ? from
    : "/";
}

export default function LoginPage() {
  const location = useLocation();
  const auth = useAuth();
  const signIn = useSignIn();
  const signOut = useSignOut();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string>();

  if (auth.data?.status === "staff")
    return <Navigate to={readRedirect(location.state)} replace />;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(undefined);

    if (!email.trim() || !password) {
      setError("Isi email dan kata sandi.");
      return;
    }

    try {
      await signIn.mutateAsync({ email: email.trim(), password });
    } catch (caught) {
      setError(describeError(caught));
    }
  }

  return (
    <main className="login">
      <title>Masuk | Admin Bias Layar</title>
      <div className="login__panel">
        <div className="login__heading on-dark">
          <Kicker>Admin</Kicker>
          <h1>Dashboard admin</h1>
        </div>
        <Card>
          <CardBody>
            {auth.data?.status === "forbidden" ? (
              <>
                <Alert tone="warning" title="Akun belum terdaftar sebagai staf">
                  Akun {auth.data.email} berhasil masuk, tetapi belum memiliki
                  akses admin. Hubungi admin situs.
                </Alert>
                <div>
                  <Button
                    variant="secondary"
                    loading={signOut.isPending}
                    onClick={() => signOut.mutate()}
                  >
                    Keluar
                  </Button>
                </div>
              </>
            ) : (
              <LoginForm
                email={email}
                password={password}
                error={error}
                loading={signIn.isPending}
                onEmailChange={setEmail}
                onPasswordChange={setPassword}
                onSubmit={handleSubmit}
              />
            )}
          </CardBody>
        </Card>
      </div>
    </main>
  );
}
