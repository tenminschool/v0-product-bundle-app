"use client";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/contexts/auth-context";
import { LogOut, User } from "lucide-react";

export function Navbar() {
  const { user, logout, isLoading } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo/Brand */}
          <div className="flex items-center space-x-2">
            <h1 className="text-xl font-bold text-foreground">
              Product Bundle Manager
            </h1>
          </div>

          {/* User Info & Logout */}
          <div className="flex items-center space-x-4">
            {user && (
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <User className="h-4 w-4" />
                <span>{user.name || user.email}</span>
              </div>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              disabled={isLoading}
              className="flex items-center space-x-2"
            >
              <LogOut className="h-4 w-4" />
              <span>{isLoading ? "Logging out..." : "Logout"}</span>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
