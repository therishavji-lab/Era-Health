import { toast } from "sonner";
import { ChevronDown, LogOut, UserRound } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/context/AuthContext";

const itemCls = "cursor-pointer rounded-lg px-3 py-2 text-sm text-teal-900 focus:bg-teal-50";

export function LoginMenu({ className = "" }) {
  const { user, openAuth, logout } = useAuth();

  const signOut = async () => {
    try {
      await logout();
      toast.success("You've been logged out.");
    } catch {
      toast.error("Could not log out. Please try again.");
    }
  };

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        data-testid="header-login-menu-button"
        className={`flex items-center justify-center gap-2 rounded-full border border-teal-800/25 bg-white/70 py-1.5 pl-1.5 pr-3 text-sm font-semibold text-teal-900 transition-colors hover:border-teal-700 hover:bg-teal-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${className}`}
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-blue/15 text-teal-800">
          <UserRound className="h-4 w-4" />
        </span>
        <span data-testid="header-login-label" className="max-w-[9rem] truncate">
          {user ? user.name.split(" ")[0] : "Login"}
        </span>
        <ChevronDown className="h-4 w-4 text-teal-700" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56 rounded-xl border-teal-900/15 bg-porcelain p-1.5">
        {user ? (
          <>
            <DropdownMenuLabel className="px-3 py-2">
              <span className="block truncate text-sm font-semibold text-teal-950">{user.name}</span>
              <span data-testid="header-account-email" className="block truncate text-xs font-normal text-stone-600">
                {user.email}
              </span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-teal-900/10" />
            <DropdownMenuItem data-testid="header-logout-button" onSelect={signOut} className={itemCls}>
              <LogOut className="mr-2 h-4 w-4" />
              Log out
            </DropdownMenuItem>
          </>
        ) : (
          <>
            <DropdownMenuItem data-testid="header-login-option" onSelect={() => openAuth("login")} className={itemCls}>
              Log in
            </DropdownMenuItem>
            <DropdownMenuItem data-testid="header-signup-option" onSelect={() => openAuth("register")} className={itemCls}>
              Create an account
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
