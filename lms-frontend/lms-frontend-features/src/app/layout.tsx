import "./globals.css";
import Providers from "@/providers/RootProviders";
import { defaultSEO } from "@/config/seoConfig";
import { Toaster } from "sonner";
import Navbar from "@/components/section/Navbar";

export const metadata = {
  title: defaultSEO.title,
  description: defaultSEO.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                // Remove browser extension attributes that cause hydration errors
                const observer = new MutationObserver(function(mutations) {
                  mutations.forEach(function(mutation) {
                    if (mutation.type === 'attributes' && mutation.attributeName === 'bis_skin_checked') {
                      mutation.target.removeAttribute('bis_skin_checked');
                    }
                  });
                });
                
                if (typeof window !== 'undefined') {
                  window.addEventListener('DOMContentLoaded', function() {
                    // Remove existing bis_skin_checked attributes
                    document.querySelectorAll('[bis_skin_checked]').forEach(function(el) {
                      el.removeAttribute('bis_skin_checked');
                    });
                    
                    // Observe future changes
                    observer.observe(document.body, {
                      attributes: true,
                      attributeFilter: ['bis_skin_checked'],
                      subtree: true
                    });
                  });
                }
              })();
            `,
          }}
        />
      </head>
      <body className="bg-gradient-to-br from-teal-dark to-teal-deep min-h-screen" suppressHydrationWarning>
        <Toaster />
        <Providers>
          <Navbar />
          <div className="">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}



