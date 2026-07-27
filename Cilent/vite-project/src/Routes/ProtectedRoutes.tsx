import { Navigate } from "react-router-dom";
import { useAuth } from "@clerk/clerk-react";
import type {ReactNode} from "react";

interface ProtectedRoutesProps {
  children: ReactNode;
}

function ProtectedRoutes({ children }: ProtectedRoutesProps) {
    const {isLoaded, isSignedIn} = useAuth();

    if (!isLoaded) {
        return <div>Loading...</div>
    }

    if (!isSignedIn) {
        return <Navigate to="/sign-in" replace />
    }

  return (
    <>
      {children}
    </>
  )
}

export default ProtectedRoutes;