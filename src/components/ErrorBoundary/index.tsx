import { Component, ErrorInfo, ReactNode } from "react";

type Props = { children: ReactNode };
type State = { hasError: boolean };

class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Unhandled UI error:", error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-3">
          Something went wrong
        </h1>
        <p className="text-gray-600 mb-6">
          Please refresh the page. If the problem continues, contact support.
        </p>
        <button
          onClick={() => window.location.assign("/")}
          className="px-6 py-3 rounded-lg bg-[#25aae1] text-white font-medium"
        >
          Back to homepage
        </button>
      </div>
    );
  }
}

export default ErrorBoundary;
