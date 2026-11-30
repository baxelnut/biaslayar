import { Component, type ReactNode } from "react";
// Style
import "./ErrorBoundary.css";
// Components
import { Alert, Button } from "@biaslayar/components";

type ErrorBoundaryProps = {
  resetKey: string;
  children: ReactNode;
};

type ErrorBoundaryState = {
  failed: boolean;
  key: string;
};

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { failed: false, key: this.props.resetKey };

  static getDerivedStateFromError(): Partial<ErrorBoundaryState> {
    return { failed: true };
  }

  static getDerivedStateFromProps(
    props: ErrorBoundaryProps,
    state: ErrorBoundaryState,
  ): Partial<ErrorBoundaryState> | null {
    return props.resetKey !== state.key
      ? { failed: false, key: props.resetKey }
      : null;
  }

  render() {
    if (!this.state.failed) return this.props.children;

    return (
      <div className="error-boundary">
        <Alert tone="danger" title="Halaman tidak dapat ditampilkan">
          Terjadi kendala saat memuat halaman. Muat ulang untuk mencoba lagi.
        </Alert>
        <div>
          <Button onClick={() => window.location.reload()}>Muat ulang</Button>
        </div>
      </div>
    );
  }
}
