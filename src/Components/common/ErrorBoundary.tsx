'use client';

import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import Link from 'next/link';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    
    // You can log to an error reporting service here
    // Example: logErrorToService(error, errorInfo);
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
    });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div role="alert" className="flex min-h-screen items-center justify-center bg-canvas p-4">
          <div className="glass w-full max-w-md rounded-3xl p-8 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-ink text-canvas">
              <AlertTriangle className="h-6 w-6" aria-hidden="true" />
            </span>

            <h1 className="mt-6 font-display text-3xl font-extrabold uppercase leading-tight text-ink">
              Something <em className="font-serif font-normal normal-case italic text-highlight">broke.</em>
            </h1>
            <p className="mt-3 text-muted">
              Something unexpected happened. Please try again or refresh the page.
            </p>

            {process.env.NODE_ENV === 'development' && this.state.error && (
              <pre className="mt-6 overflow-x-auto whitespace-pre-wrap break-all rounded-2xl bg-[#14201A] p-4 text-left font-mono text-xs text-[#E9E5DA]">
                {this.state.error.toString()}
              </pre>
            )}

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button
                onClick={this.handleReset}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-bold text-on-accent transition-transform hover:-translate-y-0.5"
              >
                <RefreshCw className="h-4 w-4" />
                Try again
              </button>
              <Link
                href="/"
                className="glass glass-lite inline-flex items-center rounded-full px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:text-highlight"
              >
                Go home
              </Link>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;

