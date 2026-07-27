import {SignIn} from "@clerk/clerk-react"

function SignInPages() {
  return (
    <SignIn 
      routing="path"
      path="/sign-in"
      signUpUrl="/sign-up"
      forceRedirectUrl="/dashboard" 
    />
  )
}

export default SignInPages;