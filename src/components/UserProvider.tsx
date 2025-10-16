"use client";
import { createContext, useContext } from "react";
import type { ReactNode } from "react";

interface User {
  // Define your user type here
  email?: string;
  // Add other user properties
  [key: string]: any;
}

const UserContext = createContext<User | null>(null);

export function UserProvider({
  children,
  user,
}: {
  children: ReactNode;
  user: User | null;
}) {
  return <UserContext.Provider value={user}>{children}</UserContext.Provider>;
}

export function useUser() {
  return useContext(UserContext);
}

