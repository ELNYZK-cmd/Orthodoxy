import { Component, type ReactNode } from 'react';

export default class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div style={{ padding: '2rem', maxWidth: '40rem', margin: '0 auto', color: 'var(--text, #f3efe5)' }} role="alert">
        <h1>ORTHODOXY</h1>
        <p>حدث خطأ غير متوقع أثناء عرض الصفحة. أعد تحميلها، وإن تكرر الخطأ فأرسل لنا النص التالي:</p>
        <pre dir="ltr" style={{ whiteSpace: 'pre-wrap', fontSize: '0.85rem' }}>{String(this.state.error.message)}</pre>
        <button type="button" onClick={() => window.location.reload()}>إعادة التحميل</button>
      </div>
    );
  }
}
