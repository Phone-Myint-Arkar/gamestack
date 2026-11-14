import Link from "next/link";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const user = await getSession();
  if (!user) redirect("/login");
  const links = [
    ["Browse games", "Explore the club collection", "/games"],
    ["My borrowings", "Track your requests and returns", "/my-borrowings"],
    ...( ["staff", "admin"].includes(user.role) ? [["Manage games", "Update the game inventory", "/staff/games"], ["Borrowing requests", "Approve or reject requests", "/staff/requests"]] : [] ),
    ...( user.role === "admin" ? [["Manage users", "View accounts and assign roles", "/admin/users"]] : [] ),
  ];
  return <section><p className="text-sm font-bold uppercase tracking-widest">{user.role} dashboard</p><h1 className="mb-2 text-4xl font-black">Hey, {user.fullname}.</h1><p className="mb-8">What would you like to do today?</p><div className="grid gap-5 sm:grid-cols-2">{links.map(([title, desc, href]) => <Link key={href} href={href} className="nb-card p-6 hover:bg-[#fff0bd]"><h2 className="text-2xl font-black">{title} ↗</h2><p className="mt-2 text-sm">{desc}</p></Link>)}</div></section>;
}
