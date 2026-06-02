import logger from './logger';

describe('logger', () => {
  beforeEach(() => {
    jest.spyOn(console, 'info').mockImplementation(() => {});
    jest.spyOn(console, 'warn').mockImplementation(() => {});
    jest.spyOn(console, 'error').mockImplementation(() => {});
    jest.spyOn(console, 'debug').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('info 로그를 출력한다', () => {
    logger.info('테스트 메시지');
    expect(console.info).toHaveBeenCalledWith(
      expect.stringContaining('[INFO]'),
      ''
    );
  });

  it('warn 로그를 출력한다', () => {
    logger.warn('경고 메시지', { code: 404 });
    expect(console.warn).toHaveBeenCalledWith(
      expect.stringContaining('[WARN]'),
      { code: 404 }
    );
  });

  it('error 로그를 출력한다', () => {
    logger.error('오류 발생');
    expect(console.error).toHaveBeenCalledWith(
      expect.stringContaining('[ERROR]'),
      ''
    );
  });

  it('debug 로그는 production 환경에서 출력하지 않는다', () => {
    const original = process.env.NODE_ENV;
    Object.defineProperty(process.env, 'NODE_ENV', { value: 'production', writable: true });
    logger.debug('디버그 메시지');
    expect(console.debug).not.toHaveBeenCalled();
    Object.defineProperty(process.env, 'NODE_ENV', { value: original, writable: true });
  });
});
