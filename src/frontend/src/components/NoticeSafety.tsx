import { Alert, AlertDescription } from '@/components/ui/alert';
import { Shield } from 'lucide-react';

export default function NoticeSafety() {
  return (
    <div className="container mx-auto px-4 py-3">
      <Alert className="bg-accent/20 border-accent">
        <Shield className="h-4 w-4 text-accent-foreground" />
        <AlertDescription className="text-sm text-accent-foreground ml-2">
          <strong>Important:</strong> SYLER is a safe AI assistant that operates only within this app. 
          It cannot control your Windows or Android device, access system settings, or perform any actions outside this browser window.
        </AlertDescription>
      </Alert>
    </div>
  );
}

