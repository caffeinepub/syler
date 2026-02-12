import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MessageSquare, Image as ImageIcon, Download, Info } from 'lucide-react';
import ChatPanel from '@/components/chat/ChatPanel';
import ImageGeneratorPanel from '@/components/image/ImageGeneratorPanel';
import NoticeSafety from '@/components/NoticeSafety';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

function App() {
  const [activeTab, setActiveTab] = useState('chat');

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img 
                src="/assets/generated/syler-icon.dim_192x192.png" 
                alt="SYLER" 
                className="w-10 h-10 md:w-12 md:h-12"
              />
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-primary">SYLER</h1>
                <p className="text-sm text-muted-foreground">Your AI Assistant</p>
              </div>
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2">
                  <Download className="w-4 h-4" />
                  <span className="hidden sm:inline">Install</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <Download className="w-5 h-5" />
                    Install SYLER on Windows
                  </DialogTitle>
                  <DialogDescription>
                    Follow these steps to install SYLER as a standalone app on your Windows device
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-6 py-4">
                  <div className="bg-muted/50 p-4 rounded-lg border border-border">
                    <div className="flex items-start gap-3">
                      <Info className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div className="space-y-2">
                        <p className="font-semibold text-foreground">Important Note</p>
                        <p className="text-sm text-muted-foreground">
                          SYLER is a Progressive Web App (PWA) that installs through your browser. 
                          There is no separate .exe or .msi installer file. The app runs in a standalone 
                          window and works just like a native Windows application.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">Installation Steps:</h3>
                    
                    <div className="space-y-4">
                      <div className="flex gap-4">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                          1
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold mb-1">Open SYLER in Microsoft Edge or Google Chrome</h4>
                          <p className="text-sm text-muted-foreground">
                            Make sure you're using Microsoft Edge (recommended for Windows) or Google Chrome. 
                            Other browsers may not support PWA installation.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                          2
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold mb-1">Look for the Install Icon</h4>
                          <p className="text-sm text-muted-foreground mb-2">
                            In the browser's address bar (top right), you'll see an install icon:
                          </p>
                          <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside ml-2">
                            <li><strong>Edge:</strong> Look for a computer icon with a plus sign (+) or an "App available" notification</li>
                            <li><strong>Chrome:</strong> Look for a computer monitor icon with a down arrow</li>
                          </ul>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                          3
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold mb-1">Click "Install" or "Install SYLER"</h4>
                          <p className="text-sm text-muted-foreground">
                            Click the install icon and confirm the installation when prompted. 
                            The app will be installed to your Windows Start Menu and Desktop.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                          4
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold mb-1">Launch SYLER</h4>
                          <p className="text-sm text-muted-foreground">
                            After installation, SYLER will open in its own window. You can find it in your 
                            Start Menu, pin it to your taskbar, or launch it from your Desktop shortcut.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-muted/30 p-4 rounded-lg border border-border">
                    <h4 className="font-semibold mb-2">Alternative Method:</h4>
                    <p className="text-sm text-muted-foreground mb-2">
                      If you don't see the install icon, you can also install from the browser menu:
                    </p>
                    <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside ml-2">
                      <li><strong>Edge:</strong> Click the three dots (⋯) → Apps → Install SYLER</li>
                      <li><strong>Chrome:</strong> Click the three dots (⋮) → Save and share → Install SYLER</li>
                    </ul>
                  </div>

                  <div className="bg-muted/30 p-4 rounded-lg border border-border">
                    <h4 className="font-semibold mb-2">Troubleshooting:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside ml-2">
                      <li>Make sure you're using the latest version of Edge or Chrome</li>
                      <li>Check that you have a stable internet connection</li>
                      <li>Try refreshing the page if the install option doesn't appear</li>
                      <li>Windows 10 (version 1709 or later) or Windows 11 is required</li>
                    </ul>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </header>

      {/* Safety Notice */}
      <NoticeSafety />

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-6 max-w-6xl">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full h-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-6">
            <TabsTrigger value="chat" className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              <span>Chat</span>
            </TabsTrigger>
            <TabsTrigger value="image" className="flex items-center gap-2">
              <ImageIcon className="w-4 h-4" />
              <span>Image Generator</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="chat" className="mt-0">
            <ChatPanel />
          </TabsContent>

          <TabsContent value="image" className="mt-0">
            <ImageGeneratorPanel />
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/30 py-4 mt-auto">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} Built with ❤️ using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== 'undefined' ? window.location.hostname : 'syler-app'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
