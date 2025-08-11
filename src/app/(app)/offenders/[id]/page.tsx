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

export default async function OffenderDetailPage({ params }: { params: { id: string } }) {
  const offender = await getOffenderById(params.id)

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
      <div className="flex flex-wrap items-center gap-4">
        <Button variant="outline" size="icon" className="h-7 w-7" asChild>
          <Link href="/offenders">
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Back</span>
          </Link>
        </Button>
        <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight sm:grow-0">
          {offender.name}
        </h1>
        <Badge variant={getStatusVariant(offender.status)} className="order-last w-full sm:order-none sm:w-auto sm:ml-auto">
          {offender.status}
        </Badge>
        <div className="flex w-full items-center gap-2 sm:w-auto md:ml-auto">
          <Button variant="outline" size="sm" className="w-full sm:w-auto">
            <Edit className="h-4 w-4 mr-2" />
            Edit
          </Button>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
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
                <div className="flex flex-col items-start gap-4 sm:flex-row">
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
                      <span className="font-medium text-muted-foreground">Age: </span>
                      {offender.age}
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
                <div className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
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
                    <div>
                      <span className="font-medium text-muted-foreground">Arresting Officer: </span>
                      {offender.arrestingOfficer}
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
