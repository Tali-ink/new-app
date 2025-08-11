'use client';

import Link from "next/link";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { ArrowLeft, CheckCircle } from "lucide-react";
import { format } from "date-fns";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Checkbox } from "@/components/ui/checkbox";
import { addOffender } from "@/lib/data";
import { Offender } from "@/types";
import FaceCapture from "@/components/face-capture";

const offenderFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  nationalIdUnknown: z.boolean().default(false).optional(),
  nationalId: z.string().optional(),
  age: z.coerce.number().min(1, "Age is required.").max(120, "Age seems unlikely."),
  gender: z.enum(["Male", "Female", "Other"]),
  address: z.string().min(10, "Address is required."),
  station: z.string().min(3, "Station is required."),
  crimeType: z.enum(["Civil", "Criminal"]),
  crimeDescription: z.string().min(10, "Crime description is required."),
  status: z.enum(["Detained", "Released", "Transferred", "On Bail"]),
  caseNumber: z.string().min(5, "Case number is required."),
  filingDate: z.date({ required_error: "Filing date is required."}),
  complainantName: z.string().min(2, "Complainant name is required."),
  complainantContact: z.string().min(5, "Complainant contact is required."),
  nextOfKinName: z.string().min(2, "Next of kin name is required."),
  nextOfKinRelationship: z.string().min(2, "Relationship is required."),
  nextOfKinContact: z.string().min(5, "Next of kin contact is required."),
  arrestingOfficer: z.string().min(2, "Arresting officer's name is required."),
  faceImage: z.string().optional(),
}).refine((data) => data.nationalIdUnknown || (!!data.nationalId && data.nationalId.length >= 5), {
    message: "National ID must be at least 5 characters.",
    path: ["nationalId"],
});


type OffenderFormValues = z.infer<typeof offenderFormSchema>;

export default function NewOffenderPage() {
  const [submittedOffenderId, setSubmittedOffenderId] = useState<string | null>(null);

  const form = useForm<OffenderFormValues>({
    resolver: zodResolver(offenderFormSchema),
    defaultValues: {
      name: "",
      nationalId: "",
      nationalIdUnknown: false,
      gender: undefined,
      address: "",
      station: "",
      crimeType: undefined,
      crimeDescription: "",
      status: undefined,
      caseNumber: "",
      filingDate: undefined,
      complainantName: "",
      complainantContact: "",
      nextOfKinName: "",
      nextOfKinRelationship: "",
      nextOfKinContact: "",
      arrestingOfficer: "",
      faceImage: "",
    }
  });

  const nationalIdUnknown = form.watch("nationalIdUnknown");

  async function onSubmit(data: OffenderFormValues) {
    const newOffender: Omit<Offender, 'id' | 'faceImageUrl' | 'lastEditedBy' | 'lastEditedAt' | 'offenderHistory' | 'caseDetails' | 'filingDate'> & { filingDate: Date } = {
        ...data,
    };

    const addedOffender = await addOffender({
        ...newOffender,
    });
    setSubmittedOffenderId(addedOffender.id);
  }
  
  const handleReset = () => {
    form.reset();
    setSubmittedOffenderId(null);
  };


  if (submittedOffenderId) {
    return (
        <div className="flex flex-col items-center justify-center text-center gap-6 p-4 md:p-8">
            <Card className="w-full max-w-md">
                 <CardContent className="p-6">
                    <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold mb-2">Offender Registered</h2>
                    <p className="text-muted-foreground mb-6">The offender has been successfully added to the registry.</p>
                    <div className="flex justify-center gap-4">
                        <Button asChild>
                            <Link href={`/offenders/${submittedOffenderId}`}>View Details</Link>
                        </Button>
                        <Button variant="outline" onClick={handleReset}>Register Another</Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" className="h-7 w-7" asChild>
            <Link href="/offenders">
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">Back</span>
            </Link>
            </Button>
            <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight sm:grow-0">
            Register New Offender
            </h1>
            <div className="hidden items-center gap-2 md:ml-auto md:flex">
            <Button variant="outline" size="sm" type="button" onClick={() => form.reset()}>
                Cancel
            </Button>
            <Button size="sm" type="submit">Save Offender</Button>
            </div>
        </div>
        <div className="grid gap-4 lg:grid-cols-3 lg:gap-8">
          <div className="grid auto-rows-max items-start gap-4 lg:col-span-2 lg:gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>Enter the offender's personal details.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6 sm:grid-cols-2">
                <FormField control={form.control} name="name" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl><Input placeholder="John Doe" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <div className="space-y-2">
                    <FormField control={form.control} name="nationalId" render={({ field }) => (
                      <FormItem>
                        <FormLabel>National ID</FormLabel>
                        <FormControl><Input placeholder="123-456-789" {...field} disabled={nationalIdUnknown} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                     <FormField
                      control={form.control}
                      name="nationalIdUnknown"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                          <FormControl>
                            <Checkbox
                              checked={field.value}
                              onCheckedChange={(checked) => {
                                field.onChange(checked)
                                if (checked) {
                                  form.setValue("nationalId", "");
                                  form.clearErrors("nationalId");
                                }
                              }}
                            />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel>
                              National ID is unknown
                            </FormLabel>
                          </div>
                        </FormItem>
                      )}
                    />
                </div>
                 <FormField control={form.control} name="age" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Age</FormLabel>
                    <FormControl><Input type="number" placeholder="Enter age" {...field} value={field.value || ''} onChange={e => field.onChange(e.target.value === '' ? undefined : e.target.valueAsNumber)} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="gender" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Gender</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select gender" /></SelectTrigger></FormControl>
                        <SelectContent>
                          <SelectItem value="Male">Male</SelectItem>
                          <SelectItem value="Female">Female</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="sm:col-span-2">
                    <FormField control={form.control} name="address" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Residential Address</FormLabel>
                        <FormControl><Textarea placeholder="123 Main St, Anytown..." {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                    )} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Case Details</CardTitle>
                <CardDescription>Enter information about the crime and case.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6 sm:grid-cols-2">
                <FormField control={form.control} name="crimeType" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Type of Crime</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select crime type" /></SelectTrigger></FormControl>
                        <SelectContent>
                          <SelectItem value="Criminal">Criminal</SelectItem>
                          <SelectItem value="Civil">Civil</SelectItem>
                        </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="caseNumber" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Case Number</FormLabel>
                    <FormControl><Input placeholder="CASE-2024-..." {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <div className="sm:col-span-2">
                    <FormField control={form.control} name="crimeDescription" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Crime Description</FormLabel>
                        <FormControl><Textarea placeholder="Describe the specific crime..." {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                    )} />
                </div>
                 <FormField control={form.control} name="filingDate" render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Filing Date</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button variant={"outline"} className={cn("pl-3 text-left font-normal", !field.value && "text-muted-foreground")}>
                            {field.value ? (format(field.value, "PPP")) : (<span>Pick a date</span>)}
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-auto h-4 w-4 opacity-50"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"></rect><line x1="16" x2="16" y1="2" y2="6"></line><line x1="8" x2="8" y1="2" y2="6"></line><line x1="3" x2="21" y1="10" y2="10"></line></svg>
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar mode="single" selected={field.value} onSelect={field.onChange} disabled={(date) => date > new Date()} initialFocus />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )} />
                 <FormField control={form.control} name="arrestingOfficer" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Arresting Officer</FormLabel>
                    <FormControl><Input placeholder="Officer Name" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Complainant Details</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-6 sm:grid-cols-2">
                    <FormField control={form.control} name="complainantName" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Complainant Full Name</FormLabel>
                            <FormControl><Input placeholder="Jane Smith" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                    <FormField control={form.control} name="complainantContact" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Complainant Contact</FormLabel>
                            <FormControl><Input placeholder="Phone or Email" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Offender's Next of Kin</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-6 sm:grid-cols-2">
                    <FormField control={form.control} name="nextOfKinName" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Full Name</FormLabel>
                            <FormControl><Input placeholder="KIN's name" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                    <FormField control={form.control} name="nextOfKinRelationship" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Relationship</FormLabel>
                            <FormControl><Input placeholder="e.g., Spouse, Parent" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                    <div className="sm:col-span-2">
                    <FormField control={form.control} name="nextOfKinContact" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Contact Information</FormLabel>
                            <FormControl><Input placeholder="Phone or Email" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                    </div>
                </CardContent>
            </Card>
          </div>
          <div className="grid auto-rows-max items-start gap-4 lg:gap-8">
            <Card>
                <CardHeader>
                    <CardTitle>Status &amp; Station</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-6">
                    <FormField control={form.control} name="status" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Current Status</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger></FormControl>
                            <SelectContent>
                              <SelectItem value="Detained">Detained</SelectItem>
                              <SelectItem value="Released">Released</SelectItem>
                              <SelectItem value="Transferred">Transferred</SelectItem>
                              <SelectItem value="On Bail">On Bail</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="station" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Detention Station</FormLabel>
                        <FormControl><Input placeholder="Central Precinct" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                </CardContent>
            </Card>
            <FormField
              control={form.control}
              name="faceImage"
              render={({ field }) => (
                <FormItem>
                  <FaceCapture
                    onImageCapture={(dataUri) => field.onChange(dataUri)}
                  />
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>
        <div className="flex items-center justify-center gap-2 md:hidden">
            <Button variant="outline" size="sm" type="button" onClick={() => form.reset()}>
                Cancel
            </Button>
            <Button size="sm" type="submit">Save Offender</Button>
        </div>
      </form>
    </Form>
  )
}
