import React from "react";
import { Card, Skeleton } from "@heroui/react";

export default function Loading() {
  return (
    <>
      <Card className="w-full md:w-4/6 mx-auto my-5 p-3" radius="lg">
        <div className="max-w-[300px] w-full flex items-center gap-3 mb-3">
          <div>
            <Skeleton className="flex rounded-full w-12 h-12" />
          </div>
          <div className="w-full flex flex-col gap-2">
            <Skeleton className="h-3 w-2/5 rounded-lg" />
            <Skeleton className="h-3 w-1/5 rounded-lg" />
          </div>
        </div>
        <div className="space-y-3 mb-3">
          <Skeleton className="w-3/5 rounded-lg">
            <div className="h-3 w-3/5 rounded-lg bg-default-200" />
          </Skeleton>
          <Skeleton className="w-4/5 rounded-lg">
            <div className="h-3 w-4/5 rounded-lg bg-default-200" />
          </Skeleton>
        </div>
        <Skeleton className="rounded-lg">
          <div className="h-24 rounded-lg bg-default-300" />
        </Skeleton>
      </Card>
    </>
  );
}
