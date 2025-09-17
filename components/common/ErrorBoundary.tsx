import React, { Component, ErrorInfo, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Button from './Button';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

/**
 * A global error boundary component that catches JavaScript errors in its child component tree,
 * logs those errors, and displays a fallback UI instead of the component tree that crashed.
 */
class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(error: Error): State {
    // Update state so the next render will show the fallback UI.
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Log the error to an error reporting service or console
    console.error("Uncaught error:", error, errorInfo);
  }

  private handleRefresh = () => {
    // Attempt to recover by forcing a hard refresh
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div role="alert" className="flex flex-col items-center justify-center min-h-screen text-center p-4 bg-brand-primary">
          <div className="bg-white p-12 rounded-lg shadow-xl max-w-2xl">
            <svg className="w-20 h-20 mx-auto text-brand-red mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h1 className="text-4xl font-extrabold text-brand-dark font-sans mb-4">Ups! Noget gik galt.</h1>
            <p className="text-lg text-gray-700 mb-8">
              Vi beklager ulejligheden. Vores team er blevet underrettet om problemet. Prøv venligst at genindlæse siden, eller gå tilbage til forsiden.
            </p>
            <div className="flex justify-center space-x-4">
                <Button onClick={this.handleRefresh} variant="secondary">Genindlæs Siden</Button>
                <Link to="/">
                    <Button variant="primary">Gå til Forsiden</Button>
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
