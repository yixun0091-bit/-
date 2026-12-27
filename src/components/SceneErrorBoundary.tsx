import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class SceneErrorBoundary extends Component<Props, State> {
  public state: State = { hasError: false };

  public static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  public componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Error handled gracefully by fallback UI
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex flex-col items-center justify-center bg-[#01130e] text-[#f4ede0] px-6 text-center">
          <h2
            className="text-2xl text-[#e8cf9b] mb-3"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            3D 场景初始化遇到问题
          </h2>
          <p className="text-sm text-[#f4ede0]/70 max-w-md mb-6">
            当前浏览器可能暂时无法创建 WebGL 上下文，请尝试刷新页面或开启硬件加速。
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-5 py-2 rounded-lg bg-[#e8cf9b] text-[#01130e] text-sm font-medium hover:bg-[#f2dfb0] transition-colors"
          >
            重新加载页面
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
