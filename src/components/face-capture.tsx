'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { Camera, Upload, Check, RefreshCcw, X } from 'lucide-react';

import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface FaceCaptureProps {
  onImageCapture: (dataUri: string) => void;
}

export default function FaceCapture({ onImageCapture }: FaceCaptureProps) {
  const [activeTab, setActiveTab] = useState('camera');
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const getCameraPermission = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      setHasCameraPermission(true);

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
      setHasCameraPermission(false);
      toast({
        variant: 'destructive',
        title: 'Camera Access Denied',
        description: 'Please enable camera permissions in your browser settings.',
      });
    }
  }, [toast]);

  useEffect(() => {
    if (activeTab === 'camera') {
      getCameraPermission();
    } else {
      // Stop camera stream when switching away
      const stream = videoRef.current?.srcObject as MediaStream;
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    }
  }, [activeTab, getCameraPermission]);
  
  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
        const dataUri = canvas.toDataURL('image/png');
        setCapturedImage(dataUri);
      }
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUri = e.target?.result as string;
        setCapturedImage(dataUri);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleConfirm = () => {
    if (capturedImage) {
      onImageCapture(capturedImage);
    }
  };

  const handleRetake = () => {
    setCapturedImage(null);
    if(activeTab === 'camera') {
      getCameraPermission();
    }
  };
  
  const handleRemove = () => {
      setCapturedImage(null);
      onImageCapture("");
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
  };


  const renderCameraView = () => (
    <div className="relative aspect-video">
        <video ref={videoRef} className="w-full aspect-video rounded-md bg-muted" autoPlay muted />
        {hasCameraPermission === false && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 rounded-md p-4">
                 <Alert variant="destructive" className="w-full">
                    <AlertTitle>Camera Access Required</AlertTitle>
                    <AlertDescription>
                        Please allow camera access in your browser to use this feature.
                    </AlertDescription>
                </Alert>
            </div>
        )}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2">
            <Button size="icon" className="rounded-full h-14 w-14" onClick={handleCapture} disabled={!hasCameraPermission}>
                <Camera className="h-6 w-6"/>
                <span className="sr-only">Capture</span>
            </Button>
        </div>
    </div>
  );

  const renderFileUpload = () => (
      <div 
        className="grid h-48 w-full cursor-pointer items-center justify-center rounded-md border-2 border-dashed"
        onClick={() => fileInputRef.current?.click()}
      >
          <div className="text-center">
            <Upload className="mx-auto h-8 w-8 text-muted-foreground" />
            <p className="text-sm text-muted-foreground mt-2">Click to browse or drop file</p>
          </div>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            accept="image/*"
          />
    </div>
  );

  const renderPreview = () => (
    <div className="relative aspect-video">
        <Image src={capturedImage!} alt="Captured" layout="fill" objectFit="contain" className="rounded-md"/>
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2">
            <Button size="icon" variant="secondary" onClick={handleRetake} className="rounded-full">
                <RefreshCcw className="h-5 w-5"/>
                <span className="sr-only">Retake</span>
            </Button>
             <Button size="icon" onClick={handleConfirm} className="rounded-full bg-green-500 hover:bg-green-600">
                <Check className="h-5 w-5"/>
                <span className="sr-only">Confirm</span>
            </Button>
        </div>
    </div>
  );
  
   const renderFinalImage = () => (
     <div className="relative aspect-video">
        <Image src={capturedImage!} alt="Confirmed" layout="fill" objectFit="contain" className="rounded-md"/>
        <div className="absolute top-1 right-1">
             <Button size="icon" variant="destructive" onClick={handleRemove} className="rounded-full h-7 w-7">
                <X className="h-4 w-4"/>
                <span className="sr-only">Remove</span>
            </Button>
        </div>
    </div>
   )
   
  const isImageConfirmed = capturedImage && !!onImageCapture;


  return (
    <Card>
      <CardHeader>
        <CardTitle>Face Capture</CardTitle>
        <CardDescription>
          Capture or upload an image of the offender.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isImageConfirmed && capturedImage ? renderFinalImage() :
          capturedImage ? renderPreview() : (
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="camera"><Camera className="mr-2 h-4 w-4"/>Camera</TabsTrigger>
                <TabsTrigger value="upload"><Upload className="mr-2 h-4 w-4"/>Upload</TabsTrigger>
              </TabsList>
              <TabsContent value="camera" className="mt-4">
                {renderCameraView()}
              </TabsContent>
              <TabsContent value="upload" className="mt-4">
                {renderFileUpload()}
              </TabsContent>
            </Tabs>
          )
        }
         <canvas ref={canvasRef} className="hidden"></canvas>
      </CardContent>
    </Card>
  );
}
