import { Card, Skeleton } from "@heroui/react";

export default function SkeletonComponent() {
    return (
        <div className="w-1/2 mx-auto">
            <Card className="space-y-5 p-4" radius="lg">
                <Skeleton className="rounded-full size-8">
                    <div className=" rounded-full bg-default-300" />
                </Skeleton>
                <div className="space-y-3">
                    <Skeleton className="w-3/5 rounded-lg">
                        <div className="h-3 w-3/5 rounded-lg bg-default-200" />
                    </Skeleton>
                    <Skeleton className="w-4/5 rounded-lg">
                        <div className="h-3 w-4/5 rounded-lg bg-default-200" />
                    </Skeleton>
                    <Skeleton className="w-2/5 rounded-lg">
                        <div className="h-3 w-2/5 rounded-lg bg-default-300" />
                    </Skeleton>
                </div>
            </Card>
        </div>
    );
}
