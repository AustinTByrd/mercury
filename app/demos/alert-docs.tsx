import { CheckCircleIcon, ExclamationTriangleIcon, InformationCircleIcon } from "@heroicons/react/16/solid"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export function AlertDemo() {
  return (
    <div className="flex max-w-md flex-col gap-3">
      <Alert icon={<InformationCircleIcon />}>
        <AlertTitle>Heads up</AlertTitle>
        <AlertDescription>
          Inline status for forms, settings, and detail views.
        </AlertDescription>
      </Alert>
      <Alert variant="success" icon={<CheckCircleIcon />}>
        <AlertTitle>Saved</AlertTitle>
        <AlertDescription>Your changes are live.</AlertDescription>
      </Alert>
      <Alert variant="info" icon={<InformationCircleIcon />}>
        <AlertTitle>Review required</AlertTitle>
        <AlertDescription>Two line items need attention.</AlertDescription>
      </Alert>
      <Alert variant="destructive" icon={<ExclamationTriangleIcon />}>
        <AlertTitle>Could not connect</AlertTitle>
        <AlertDescription>Retry in a moment or contact support.</AlertDescription>
      </Alert>
    </div>
  )
}