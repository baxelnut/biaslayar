import type { FormEvent } from "react";
// Style
import "./LoginForm.css";
// Components
import { Alert, Button, TextField } from "@/components";

type LoginFormProps = {
  email: string;
  password: string;
  error?: string;
  loading: boolean;
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export function LoginForm({
  email,
  password,
  error,
  loading,
  onEmailChange,
  onPasswordChange,
  onSubmit,
}: LoginFormProps) {
  return (
    <form className="login-form" onSubmit={onSubmit} noValidate>
      {error && <Alert tone="danger">{error}</Alert>}
      <TextField
        label="Email"
        type="email"
        autoComplete="username"
        required
        value={email}
        onChange={(event) => onEmailChange(event.target.value)}
      />
      <TextField
        label="Kata sandi"
        type="password"
        autoComplete="current-password"
        required
        value={password}
        onChange={(event) => onPasswordChange(event.target.value)}
      />
      <Button type="submit" size="lg" block loading={loading}>
        Masuk
      </Button>
    </form>
  );
}
