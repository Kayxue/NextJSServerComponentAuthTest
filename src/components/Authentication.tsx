import { cookies } from "next/headers";
import type { ReactNode } from "react";
import { UserProvider } from "./UserProvider";

export default async function Authentication({
    children,
}: {
    children: ReactNode | ReactNode[];
}) {
    const cookieStore = await cookies()

    const sessionCookie = cookieStore.get("id")

    let user = null;

    if (sessionCookie) {
        const response = await fetch("http://100.94.78.5:3000/api/user/profile", {
            method: "GET",
            headers: {
                Cookie: `id=${sessionCookie?.value}`,
            },
            cache: "no-store",
        });

        if (response.ok) {
            user = await response.json();
        }
    }

    return <UserProvider user={user}>{children}</UserProvider>;
}
