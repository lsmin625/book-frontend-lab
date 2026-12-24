// 화면의 서버가 켜질 때 한 번 실행되는 자리
// 실습 서버(4000번)를 함께 켬 - 이 파일은 고치지 않는다
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { startApiServer } = await import("@/shared/api-server");
    startApiServer();
  }
}
