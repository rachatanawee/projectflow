import { Skeleton } from "@/components/ui/skeleton";
import { DashboardLayout } from "@/components/dashboard-layout";

export default function Loading() {
  return (
    <>
      <style>{`body, body * { cursor: wait !important; }`}</style>
      <DashboardLayout>
        <div className="flex flex-col gap-4">
        <div>
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-4 w-64 mt-2" />
        </div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <Skeleton className="h-8 w-[200px]" />
            <Skeleton className="h-8 w-[280px]" />
            <Skeleton className="h-8 w-[120px]" />
            <Skeleton className="h-8 w-[120px]" />
            <Skeleton className="h-8 w-[120px]" />
            <Skeleton className="h-8 w-[120px]" />
            <Skeleton className="h-8 w-[100px]" />
          </div>
          <Skeleton className="h-8 w-[100px]" />
        </div>
        <div className="flex items-center gap-2 justify-end">
          <Skeleton className="h-8 w-[100px]" />
          <Skeleton className="h-8 w-[100px]" />
          <Skeleton className="h-8 w-[100px]" />
          <Skeleton className="h-8 w-[100px]" />
        </div>
        <Skeleton className="h-[500px] w-full rounded-lg" />
        <div className="flex items-center justify-between border-t bg-muted/50 px-4 py-3">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-6 w-40" />
        </div>
        </div>
      </DashboardLayout>
    </>
  );
}
