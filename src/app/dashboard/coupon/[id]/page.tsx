import { JsonValue } from "@bufbuild/protobuf"
import { unstable_noStore } from "next/cache"
import * as React from "react"
import { Suspense } from "react"

import { AdminCouponController } from "@/api/v1/admin/Coupon_connect"
import { BackToListButton } from "@/components/parts/BackToListButton"
import { Loading } from "@/components/parts/loading"
import { fetcher } from "@/lib/fetch"

import { Form } from "../_form"

const Page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const client = fetcher(AdminCouponController)

  const { id: couponId } = await params
  let coupon: JsonValue = {}
  try {
    unstable_noStore()
    const res = await client.getCustomCouponByID({
      ID: couponId
    })
    coupon = res.toJson() || {}
  } catch (error) {
    console.error(error)
  }
  return (
    <div className="w-full">
      <Suspense fallback={<Loading />}>
        <div className="flex justify-between">
          <BackToListButton href="/dashboard/coupon" />
        </div>
        <Form data={coupon} />
      </Suspense>
    </div>
  )
}
export default Page
