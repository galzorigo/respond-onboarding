import { useEffect, useState } from 'react'
import { App as SignUpCustomers, type CustomerAnswers } from '../second-screen/App'
import { SignUpBusiness, type BusinessAnswers } from './SignUpBusiness'
import { GettingStarted } from './GettingStarted'

// The prototype flow. Sign up step 1, sign up step 2 (the Task 3 screen),
// then Getting started (the Task 2 fix). Answers carry forward, so the
// workspace name and the recommended channels come from what was typed.
//
// Add ?start=setup to the URL to skip straight to Getting started.

type Stage = 'business' | 'customers' | 'setup'

const startStage = (): Stage =>
  new URLSearchParams(window.location.search).get('start') === 'setup' ? 'setup' : 'business'

export function App() {
  const [stage, setStage] = useState<Stage>(startStage)
  const [business, setBusiness] = useState<BusinessAnswers>()
  const [customers, setCustomers] = useState<CustomerAnswers>()

  // Each stage is a new page, so start it at the top.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [stage])

  if (stage === 'business') {
    return (
      <SignUpBusiness
        initial={business}
        onContinue={(answers) => {
          setBusiness(answers)
          setStage('customers')
        }}
      />
    )
  }

  if (stage === 'customers') {
    return (
      <SignUpCustomers
        initial={customers}
        onBack={() => setStage('business')}
        onContinue={(answers) => {
          setCustomers(answers)
          setStage('setup')
        }}
      />
    )
  }

  return <GettingStarted business={business} customers={customers} />
}
