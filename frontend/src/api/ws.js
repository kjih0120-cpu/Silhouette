// WebSocket(STOMP) 서버 주소 (CONVENTION 6-5: 서버 주소를 코드에 직접 쓰지 않고 여기서만 만든다)
// - 개발: Vite(5173)로 열었으면 백엔드 80 포트로 연결
// - 배포: 프론트(Firebase)와 백엔드 주소가 달라서 백엔드 주소로 연결
// 예) wsUrl('/live') → 개발: ws://localhost:80/live, 배포: wss://dev2.silhouette.love/live
const WS_BASE_URL = import.meta.env.VITE_WS_BASE_URL || 'wss://dev2.silhouette.love';

export function wsUrl(path) {
  const { protocol, hostname, port } = window.location;

  // 개발 환경: Vite(5173)로 열었으면 기존처럼 로컬 백엔드(80)로 연결
  if (port === '5173') {
    const scheme = protocol === 'https:' ? 'wss' : 'ws';
    const host = hostname || 'localhost';
    return `${scheme}://${host}:80${path}`;
  }

  // 배포 환경: 백엔드 주소로 연결
  return `${WS_BASE_URL}${path}`;
}