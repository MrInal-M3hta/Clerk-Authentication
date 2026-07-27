import {SignUp} from "@clerk/clerk-react"

function SignUpPages() {
  return (
    <SignUp 
      routing="path"
      path="/sign-up"
      signInUrl="/sign-in"
      forceRedirectUrl="/dashboard"
    />
  )
}

export default SignUpPages;