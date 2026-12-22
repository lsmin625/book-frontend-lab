import { startApiServer } from '~~/shared/api-server'

// 화면의 서버가 켜질 때 실습 서버(4000번)를 함께 켬 - 이 파일은 고치지 않는다
export default defineNitroPlugin(() => {
  startApiServer()
})
