
import Link from "next/link";
import { getSession } from "@/lib/auth";
import LogoutButton from "@/components/LogoutButton";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

import { cn } from "@/lib/utils";
const triggerStyle =
  "group inline-flex h-10 w-max items-center justify-center rounded-base border-2 border-transparent bg-background px-4 py-2 text-sm font-heading transition-colors hover:border-border hover:bg-main hover:text-main-foreground focus:bg-main focus:text-main-foreground disabled:pointer-events-none disabled:opacity-50";
const staffLinks = [
  {
    title: "Game Management",
    href: "/staff/games",
    description: "Add, edit and manage board game inventory.",
  },
  {
    title: "Borrowing Requests",
    href: "/staff/requests",
    description: "Review and process member borrowing requests.",
  },
];

const adminLinks = [
  {
    title: "User Management",
    href: "/admin/users",
    description: "Manage user accounts and permissions.",
  },
  {
    title: "Game Management",
    href: "/staff/games",
    description: "Add, edit and manage board game inventory.",
  },
  {
    title: "Borrowing Requests",
    href: "/staff/requests",
    description: "Review and process member borrowing requests.",
  },
];

export default async function Navbar() {
  const user = await getSession();

  return (
    <header className="bg-background">
      <div className="mx-auto flex max-w-7xl items-center justify-between py-2">

        {/* Logo */}
        <Link href="/" className="text-2xl font-black tracking-tight">
          <img src="/images/gamestack_logo.png" alt="GameStack Logo" className="h-20 w-auto px-3" />
        </Link>

        <NavigationMenu>
          <NavigationMenuList className="flex-wrap">

            {/* Games */}
            <NavigationMenuItem>
              <NavigationMenuLink
                render={<Link href="/games" />}
                className={triggerStyle}
              >
                Games
              </NavigationMenuLink>
            </NavigationMenuItem>

            {user ? (
              <>
                {/* Member Navigation */}
                <NavigationMenuItem>
                  <NavigationMenuLink
                    render={<Link href="/my-borrowings" />}
                    className={triggerStyle}
                  >
                    My Borrowings
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink
                    render={<Link href="/dashboard" />}
                    className={triggerStyle}
                  >
                    Dashboard
                  </NavigationMenuLink>
                </NavigationMenuItem>

                {/* Staff Menu */}
                {["staff", "admin"].includes(user.role) && (
                  <NavigationMenuItem>
                    <NavigationMenuTrigger>
                      Staff
                    </NavigationMenuTrigger>

                    <NavigationMenuContent>
                      <ul className="grid w-[350px] gap-2 p-2">
                        {staffLinks.map((item) => (
                          <ListItem
                            key={item.title}
                            title={item.title}
                            href={item.href}
                          >
                            {item.description}
                          </ListItem>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                )}

                {/* Admin Menu */}
                {user.role === "admin" && (
                  <NavigationMenuItem>
                    <NavigationMenuTrigger>
                      Admin
                    </NavigationMenuTrigger>

                    <NavigationMenuContent>
                      <ul className="grid w-[350px] gap-2 p-2">
                        {adminLinks.map((item) => (
                          <ListItem
                            key={item.title}
                            title={item.title}
                            href={item.href}
                          >
                            {item.description}
                          </ListItem>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                )}

                {/* Logout */}
                <NavigationMenuItem>
                  <LogoutButton />
                </NavigationMenuItem>
              </>
            ) : (
              <>
                {/* Guest Navigation */}
                <NavigationMenuItem>
                  <NavigationMenuLink
                    render={<Link href="/login" />}
                    className={triggerStyle}
                  >
                    Login
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink
                    render={<Link href="/register" />}
                    className={triggerStyle}
                  >
                    <p className="underline bold"> Join </p>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </>
            )}

          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </header>
  );
}

function ListItem({
  className,
  title,
  children,
  ...props
}) {
  return (
    <li>
      <NavigationMenuLink
        className={cn(
          "block select-none space-y-1 rounded-base border-2 border-transparent p-3 leading-none no-underline outline-hidden transition-colors hover:border-border hover:bg-main hover:text-main-foreground",
          className
        )}
        {...props}
      >
        <div className="text-base font-heading leading-none">
          {title}
        </div>

        <p className="line-clamp-2 text-sm leading-snug">
          {children}
        </p>
      </NavigationMenuLink>
    </li>
  );
}
