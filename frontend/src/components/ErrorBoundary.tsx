import React from 'react';

type State = { hasError: boolean; message?: string };

export default class ErrorBoundary extends React.Component<React.PropsWithChildren, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: unknown): State {
    return { hasError: true, message: error instanceof Error ? error.message : String(error) };
  }

  componentDidCatch(error: unknown, info: unknown) {
    // In a real app, send to logging infra
    console.error('UI error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 24, color: '#fee', background: '#340', borderRadius: 8 }}>
          <h2>Something went wrong.</h2>
          <div style={{ opacity: 0.8 }}>{this.state.message}</div>
        </div>
      );
    }
    return this.props.children;
  }
}




