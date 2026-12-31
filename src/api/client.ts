const KAKAO_BASE_URL = 'https://dapi.kakao.com';

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

interface RequestOptions {
  params?: Record<string, string | number | undefined>;
  signal?: AbortSignal;
}

export async function kakaoGet<T>(path: string, { params, signal }: RequestOptions = {}): Promise<T> {
  const url = new URL(path, KAKAO_BASE_URL);

  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value !== undefined && value !== '') url.searchParams.set(key, String(value));
  });

  const response = await fetch(url, {
    signal,
    headers: { Authorization: `KakaoAK ${import.meta.env.VITE_KAKAO_REST_API_KEY}` },
  });

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new ApiError(body?.message ?? '요청 처리 중 오류가 발생했습니다.', response.status);
  }

  return response.json() as Promise<T>;
}
