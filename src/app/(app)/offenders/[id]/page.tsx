import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Edit } from "lucide-react"

import { getOffenderById } from "@/lib/data"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import AiRecommendation from "@/components/ai-recommendation"

export default function OffenderDetailPage({ params }: { params: { id: string } }) {
  const offender = getOffenderById(params.id)

  if (!offender) {
    notFound()
  }

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "Detained":
        return "destructive"
      case "Released":
        return "default"
      case "On Bail":
        return "secondary"
      case "Transferred":
        return "outline"
      default:
        return "secondary"
    }
  }

  return (
    <div className="grid gap-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" className="h-7 w-7" asChild>
          <Link href="/offenders">
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Back</span>
          </Link>
        </Button>
        <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight sm:grow-0">
          {offender.name}
        </h1>
        <Badge variant={getStatusVariant(offender.status)} className="ml-auto sm:ml-0">
          {offender.status}
        </Badge>
        <div className="hidden items-center gap-2 md:ml-auto md:flex">
          <Button variant="outline" size="sm">
            <Edit className="h-4 w-4 mr-2" />
            Edit
          </Button>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-[1fr_300px]">
        <div className="grid auto-rows-max gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Offender Details</CardTitle>
              <CardDescription>
                Personal and case information for {offender.name}.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6">
                <div className="flex items-start gap-4">
                  <Image
                    alt="Offender photo"
                    className="aspect-square rounded-lg object-cover"
                    data-ai-hint="person portrait"
                    height="120"
                    src={offender.faceImageUrl}
                    width="120"
                  />
                  <div className="grid gap-2 text-sm">
                    <div className="font-semibold">{offender.name}</div>
                    <div>
                      <span className="font-medium text-muted-foreground">ID: </span>
                      {offender.nationalId}
                    </div>
                    <div>
                      <span className="font-medium text-muted-foreground">DOB: </span>
                      {offender.dob} ({new Date().getFullYear() - new Date(offender.dob).getFullYear()} years)
                    </div>
                    <div>
                      <span className="font-medium text-muted-foreground">Gender: </span>
                      {offender.gender}
                    </div>
                    <div>
                      <span className="font-medium text-muted-foreground">Address: </span>
                      {offender.address}
                    </div>
                  </div>
                </div>
                <Separator />
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="grid gap-2">
                    <div className="font-semibold">Case Information</div>
                    <div>
                      <span className="font-medium text-muted-foreground">Case #: </span>
                      {offender.caseNumber}
                    </div>
                     <div>
                      <span className="font-medium text-muted-foreground">Filing Date: </span>
                      {offender.filingDate}
                    </div>
                  </div>
                   <div className="grid gap-2">
                    <div className="font-semibold">Crime Details</div>
                    <div>
                      <span className="font-medium text-muted-foreground">Type: </span>
                      {offender.crimeType}
                    </div>
                    <p className="text-muted-foreground">{offender.crimeDescription}</p>
                  </div>
                </div>
                 <Separator />
                 <div className="grid gap-2 text-sm">
                    <div className="font-semibold">Current Station</div>
                     <div>
                      <span className="font-medium text-muted-foreground">Precinct: </span>
                      {offender.station}
                    </div>
                 </div>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="grid auto-rows-max gap-6">
          <AiRecommendation 
            offenderHistory={offender.offenderHistory}
            currentStatus={offender.status}
            caseDetails={offender.caseDetails}
          />
        </div>
      </div>
    </div>
  )
}
