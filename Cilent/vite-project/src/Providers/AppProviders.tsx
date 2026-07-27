import { ClerkProvider } from '@clerk/clerk-react'
import type { ReactNode } from "react";
import { BrowserRouter } from 'react-router-dom';

const clerkPublishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

interface AppProvidersProps {
  children: ReactNode ;
} // "I expect children to be a ReactNode, which is the type for any valid React child (string, number, element, fragment, etc.)"

function AppProviders({ children }: AppProvidersProps) {
    if (!clerkPublishableKey) {
        throw new Error('Missing Clerk publishable key. Please set VITE_CLERK_PUBLISHABLE_KEY in your .env file.')
    }
  return (
    <ClerkProvider publishableKey={clerkPublishableKey}>
        <BrowserRouter>
            { children }
        </BrowserRouter>
    </ClerkProvider>
  )
}

export default AppProviders;