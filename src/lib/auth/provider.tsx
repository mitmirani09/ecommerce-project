"use client";

import { ReactNode } from "react";

interface AuthProviderProps {
  children: ReactNode;
}

/**
 * Auth Provider component
 * Wraps the application to provide authentication context
 * Currently a simple wrapper, but can be extended with additional auth logic
 */
export function AuthProvider({ children }: AuthProviderProps) {
  return <>{children}</>;
}

export default AuthProvider;