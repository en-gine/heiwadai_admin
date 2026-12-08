import { ServiceType } from "@bufbuild/protobuf"
import { createPromiseClient, Interceptor } from "@connectrpc/connect"
import { createConnectTransport } from "@connectrpc/connect-node"
import { cookies } from "next/headers"

import { BASE_URL } from "./env"

const authHeader: Interceptor = (next) => async (req) => {
  // リクエストヘッダーにTokenヘッダーを追加
  const cookieStore = await cookies()
  req.header.set("Authorization", `${cookieStore.get("accessToken")?.value}`)
  req.header.set("X-Refresh-Token", `${cookieStore.get("refreshToken")?.value}`)
  const res = await next(req)
  // レスポンスヘッダーからTokenを取得
  res.header.get("AccessToken")
  res.header.get("RefreshToken")
  res.header.get("ExpiresIn")
  return res
}

const transport = createConnectTransport({
  baseUrl: BASE_URL,
  httpVersion: "1.1",
  interceptors: [authHeader]
})

export const fetcher = <T extends ServiceType>(service: T) =>
  createPromiseClient(service, transport)
