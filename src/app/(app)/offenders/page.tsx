import Link from "next/link"
import { PlusCircle, Search } from "lucide-react"

import { offenders } from "@/lib/data"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export default function OffendersPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Offenders Registry</CardTitle>
        <CardDescription>
          Search, view, and manage offender records.
        </CardDescription>
        <div className="flex items-center justify-between gap-4 pt-4">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search by name, ID, or case number..."
              className="w-full rounded-lg bg-background pl-8 md:w-[300px]"
            />
          </div>
          <Button asChild>
            <Link href="/offenders/new">
              <PlusCircle className="mr-2 h-4 w-4" />
              Register Offender
            </Link>
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>National ID</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Crime Type</TableHead>
              <TableHead>Station</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {offenders.map((offender) => (
              <TableRow key={offender.id}>
                <TableCell className="font-medium">{offender.name}</TableCell>
                <TableCell>{offender.nationalId}</TableCell>
                <TableCell>
                  <Badge variant={offender.status === 'Detained' ? 'destructive' : 'secondary'}>
                    {offender.status}
                  </Badge>
                </TableCell>
                <TableCell>{offender.crimeType}</TableCell>
                <TableCell>{offender.station}</TableCell>
                <TableCell>
                    <Button asChild variant="outline" size="sm">
                        <Link href={`/offenders/${offender.id}`}>View Details</Link>
                    </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
