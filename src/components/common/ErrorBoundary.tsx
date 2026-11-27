import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw, LayoutDashboard } from 'lucide-react';
import { WaterButton } from '../ui/WaterButton';

interface ErrorBoundaryProps {
  children: ReactNode;
  sectionName?: string;
  fallback?: ReactNode;
  onReset?: () => void;
  onNavigateHome?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      error,
      errorInfo: null,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error(`[JobMerge ErrorBoundary] Error caught in ${this.props.sectionName || 'Component'}:`, error, errorInfo);
    this.setState({ errorInfo });
  }

  handleReset = (): void => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
    if (this.props.onReset) {
      this.props.onReset();
    }
  };

  render(): ReactNode {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      const sectionTitle = this.props.sectionName || 'This section';

      return (
        <div className="w-full my-6 p-6 sm:p-8 rounded-3xl bg-white border border-red-150 shadow-md text-left space-y-4 animate-fade-in">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-red-50 border border-red-200 text-red-600 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-base font-display">
                {sectionTitle} encountered an unexpected issue
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                {this.state.error?.message || 'An unexpected rendering error occurred. The rest of the platform remains safe.'}
              </p>
            </div>
          </div>

          {process.env.NODE_ENV !== 'production' && this.state.error?.stack && (
            <details className="mt-2 text-[11px] font-mono bg-slate-50 p-3 rounded-xl border border-slate-200 text-slate-600 overflow-x-auto">
              <summary className="font-bold text-slate-700 cursor-pointer">Technical Details</summary>
              <pre className="mt-2 text-[10px] whitespace-pre-wrap">{this.state.error.stack}</pre>
            </details>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <WaterButton
              type="button"
              onClick={this.handleReset}
              className="px-4 py-2.5 bg-[#4f46e5] hover:bg-[#3f37c9] text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-xs active:scale-95"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retry Section</span>
            </WaterButton>

            {this.props.onNavigateHome && (
              <WaterButton
                type="button"
                onClick={this.props.onNavigateHome}
                className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span>Return to Dashboard</span>
              </WaterButton>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
