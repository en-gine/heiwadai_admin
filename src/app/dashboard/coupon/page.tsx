import { JsonValue } from "@bufbuild/protobuf"
import { unstable_noStore } from "next/cache"
import * as React from "react"
import { Suspense } from "react"

import { AdminCouponController } from "@/api/v1/admin/Coupon_connect"
import { PageResponse } from "@/api/v1/shared/Pager_pb"
import { Loading } from "@/components/parts/loading"
import { Pagination } from "@/components/parts/pagination.server"
import { fetcher } from "@/lib/fetch"

import { CouponListTable } from "./_table"

export const dynamic = "force-dynamic"
export const revalidate = 0

const Page = async ({ searchParams }: { searchParams: Promise<{ page: number }> }) => {
  const client = fetcher(AdminCouponController)
  const { page: pageParam } = await searchParams
  const currentPage =
    pageParam && Number.isNaN(pageParam) ? Number(pageParam) : 1
  let data: JsonValue
  let pageResponse: PageResponse | undefined
  try {
    unstable_noStore()
    const res = await client.getCustomCouponList({
      CurrentPage: currentPage,
      PerPage: 30
    })
    data = res.toJson()

    pageResponse = res.PageResponse
  } catch (error) {
    console.error(error)
    throw error
  }
  return (
    <div className="w-full">
      <Suspense fallback={<Loading />}>
        <CouponListTable data={data} />
        {pageResponse && <Pagination {...pageResponse} />}
      </Suspense>
    </div>
  )
}
export default Page
