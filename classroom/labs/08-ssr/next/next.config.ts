import type { NextConfig } from "next";
import path from "node:path";
import { PHASE_PRODUCTION_BUILD } from "next/constants";
import { startApiServer } from "./shared/api-server";

const nextConfig: NextConfig = {
  // 이 폴더가 프로젝트의 맨 위 - 바깥 폴더의 잠금 파일을 보고 다른 곳으로 짐작하지 않게 함
  turbopack: { root: path.join(__dirname) },
  cacheComponents: true,
  partialPrefetching: true,
};

export default function config(phase: string): NextConfig {
  // 빌드하는 동안에도 실습 서버(4000번)를 켬 - 이 부분은 고치지 않는다
  if (phase === PHASE_PRODUCTION_BUILD && !process.env.ONTABLE_API_STARTED) {
    process.env.ONTABLE_API_STARTED = "1";
    startApiServer().unref();
  }

  return nextConfig;
}
