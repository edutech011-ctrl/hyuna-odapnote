/**
 * 앱 전체에서 사용하는 로거 유틸리티
 * console.log 대신 이 로거를 사용하세요
 */
const logger = {
  /** 일반 정보 로그 */
  info: (message: string, data?: unknown): void => {
    console.info(`[INFO] ${new Date().toISOString()} - ${message}`, data ?? '');
  },

  /** 경고 로그 */
  warn: (message: string, data?: unknown): void => {
    console.warn(`[WARN] ${new Date().toISOString()} - ${message}`, data ?? '');
  },

  /** 에러 로그 */
  error: (message: string, data?: unknown): void => {
    console.error(`[ERROR] ${new Date().toISOString()} - ${message}`, data ?? '');
  },

  /** 개발 환경 전용 디버그 로그 */
  debug: (message: string, data?: unknown): void => {
    if (process.env.NODE_ENV === 'development') {
      console.debug(`[DEBUG] ${new Date().toISOString()} - ${message}`, data ?? '');
    }
  },
};

export default logger;
