import { Component, type ErrorInfo, type ReactNode } from 'react'
import { withTranslation, type WithTranslation } from 'react-i18next'
import { Callout } from './Callout'

type ErrorBoundaryProps = WithTranslation & {
  children: ReactNode
}

type ErrorBoundaryState = {
  hasError: boolean
}

class ErrorBoundaryInner extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    void error
    void info
  }

  render() {
    const { t, children } = this.props
    if (!this.state.hasError) return children

    return (
      <Callout tone="danger" role="alert">
        <p>{t('unexpectedError')}</p>
        <button
          type="button"
          className="secondary"
          onClick={() => this.setState({ hasError: false })}
        >
          {t('retry')}
        </button>
      </Callout>
    )
  }
}

/** Isolates render failures to the wrapped route or panel so the shell keeps working. */
export const ErrorBoundary = withTranslation()(ErrorBoundaryInner)
