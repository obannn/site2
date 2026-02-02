'use client'

import { Component, ErrorInfo, ReactNode } from 'react'
import { AlertTriangle, RefreshCw } from 'lucide-react'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
  errorInfo: ErrorInfo | null
}

/**
 * Error Boundary Component
 * 
 * Критически важный компонент для стабильности:
 * - Если один блок упадёт, остальной сайт продолжит работать
 * - Показывает красивое сообщение об ошибке вместо белого экрана
 * - Позволяет пользователю перезагрузить блок
 */
export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    }
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Логируем ошибку (в продакшене отправляем в Sentry/LogRocket)
    console.error('ErrorBoundary caught an error:', error, errorInfo)
    
    this.setState({ errorInfo })

    // Здесь можно отправить ошибку в систему мониторинга
    // reportErrorToService(error, errorInfo)
  }

  handleRetry = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    })
  }

  render() {
    if (this.state.hasError) {
      // Если передан кастомный fallback, используем его
      if (this.props.fallback) {
        return this.props.fallback
      }

      // Стандартный UI для ошибки
      return (
        <div className="min-h-[200px] flex items-center justify-center p-8">
          <div className="glass-card p-8 max-w-md text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent-100 dark:bg-accent-900/30 flex items-center justify-center">
              <AlertTriangle className="w-8 h-8 text-accent-500" />
            </div>
            
            <h3 className="text-xl font-semibold text-surface-900 dark:text-white mb-2">
              Что-то пошло не так
            </h3>
            
            <p className="text-surface-600 dark:text-surface-400 mb-6">
              Произошла ошибка при загрузке этого блока. 
              Попробуйте обновить страницу или нажмите кнопку ниже.
            </p>

            <button
              onClick={this.handleRetry}
              className="btn-secondary inline-flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Попробовать снова
            </button>

            {/* Debug info в development */}
            {process.env.NODE_ENV === 'development' && this.state.error && (
              <details className="mt-6 text-left">
                <summary className="cursor-pointer text-sm text-surface-500 hover:text-surface-700">
                  Детали ошибки (dev only)
                </summary>
                <pre className="mt-2 p-4 bg-surface-100 dark:bg-surface-800 rounded-lg text-xs overflow-auto">
                  {this.state.error.toString()}
                  {this.state.errorInfo?.componentStack}
                </pre>
              </details>
            )}
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

/**
 * HOC для оборачивания отдельных секций в Error Boundary
 * Позволяет изолировать ошибки на уровне секций
 */
export function withErrorBoundary<P extends object>(
  WrappedComponent: React.ComponentType<P>,
  fallback?: ReactNode
) {
  return function WithErrorBoundaryWrapper(props: P) {
    return (
      <ErrorBoundary fallback={fallback}>
        <WrappedComponent {...props} />
      </ErrorBoundary>
    )
  }
}
