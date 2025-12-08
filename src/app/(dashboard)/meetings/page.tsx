import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";
import type { SearchParams } from "nuqs";
import { Metadata } from "next";

import { getQueryClient, trpc } from "@/trpc/server";
import { auth } from "@/lib/auth";

import { MeetingsListHeader } from "@/modules/meetings/ui/components/meetings-list-header";
import {
    MeetingsView,
    MeetingsViewError,
    MeetingsViewLoading,
} from "@/modules/meetings/ui/views/meetings-view";
import { loadSearchParams } from "@/modules/meetings/params";

export const metadata: Metadata = {
    title: "My Meetings",
    description: "Access and manage your recorded meetings and AI summaries.",
};

interface Props {
    searchParams: Promise<SearchParams>;
}

const Page = async ({ searchParams }: Props) => {
    const filters = await loadSearchParams(searchParams);
    const queryClient = getQueryClient();

    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session) {
        redirect("/sign-in");
    }

    void queryClient.prefetchQuery(
        trpc.meetings.getMany.queryOptions({
            ...filters,
        }),
    );
    return (
        <>
            <MeetingsListHeader />
            <HydrationBoundary state={dehydrate(queryClient)}>
                <Suspense fallback={<MeetingsViewLoading />}>
                    <ErrorBoundary fallback={<MeetingsViewError />}>
                        <MeetingsView />
                    </ErrorBoundary>
                </Suspense>
            </HydrationBoundary>
        </>
    );
};

export default Page;