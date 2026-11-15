
import Link from "next/link";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default async function DashboardPage() {
  const user = await getSession();

  if (!user) redirect("/login");

  const links = [
    ["Browse games", "Explore the club collection", "/games"],
    ["My borrowings", "Track your requests and returns", "/my-borrowings"],
    ...( ["staff", "admin"].includes(user.role)
      ? [
          ["Manage games", "Update the game inventory", "/staff/games"],
          ["Borrowing requests", "Approve or reject requests", "/staff/requests"],
        ]
      : [] ),
    ...( user.role === "admin"
      ? [["Manage users", "View accounts and assign roles", "/admin/users"]]
      : [] ),
  ];

  const cardColors = [
    "bg-[#FFE08A]",
    "bg-[#B9E5FF]",
    "bg-[#C9F2D0]",
    "bg-[#FFC6D9]",
    "bg-[#D9C9FF]",
  ];

  return (
    <section className="space-y-8">

      {/* Dashboard Heading */}
      <div>
        <p className="mb-2 text-sm font-black uppercase tracking-widest text-muted-foreground">
          {user.role} dashboard
        </p>

        <h1 className="text-4xl font-black tracking-tight">
          Hey, {user.fullname}.
        </h1>

        <p className="mt-2 text-muted-foreground">
          What would you like to do today?
        </p>
      </div>

      {/* Dashboard Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {links.map(([title, desc, href], index) => (
          <Link
            key={href}
            href={href}
            className="block h-full"
          >
            <Card
              className={`h-full ${cardColors[index % cardColors.length]} border-2 border-black shadow-[5px_5px_0px_0px_#000] transition-all duration-150 hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[2px_2px_0px_0px_#000]`}
            >
              <CardHeader>
                <CardTitle className="text-2xl font-black text-black">
                  {title}
                </CardTitle>
              </CardHeader>

              <CardContent>
                <p className="text-sm font-medium text-black">
                  {desc}
                </p>

                <div className="mt-8 flex justify-end">
                  <span className="flex h-10 w-10 items-center justify-center border-2 border-black bg-white text-xl font-black text-black shadow-[2px_2px_0px_0px_#000]">
                    ↗
                  </span>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

    </section>
  );
}
