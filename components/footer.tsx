export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border/70 bg-background/80 py-12 md:py-16 backdrop-blur-sm">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center gap-6 text-center">
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-foreground">Priti Rathore</h3>
            <p className="text-sm text-muted-foreground max-w-md">
              Software Engineer | Graduate Apprentice at ISRO | Building reliable systems and modern web applications
            </p>
          </div>
          
          <div className="flex gap-4 justify-center">
            <a href="https://github.com/priti-1227" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors text-sm">
              GitHub
            </a>
            <span className="text-muted-foreground">•</span>
            <a href="https://linkedin.com/in/priti-rathore-987683237" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors text-sm">
              LinkedIn
            </a>
            <span className="text-muted-foreground">•</span>
            <a href="mailto:priti704607@gmail.com" className="text-muted-foreground hover:text-primary transition-colors text-sm">
              Email
            </a>
          </div>
          
          <div className="pt-6 border-t border-border">
            <p className="text-xs text-muted-foreground">&copy; {currentYear} Priti Rathore. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
