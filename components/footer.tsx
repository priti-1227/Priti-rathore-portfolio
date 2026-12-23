export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border/70 bg-background/80 py-4 backdrop-blur-sm md:py-5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <div className="flex flex-col items-center gap-1 sm:items-start">
            <h3 className="text-sm font-semibold text-foreground">Priti Rathore</h3>
            <p className="text-xs text-muted-foreground">
              &copy; {currentYear} Priti Rathore. All rights reserved.
            </p>
          </div>

          <div className="flex items-center justify-center gap-3 text-xs sm:gap-4">
            <a href="https://github.com/priti-1227" target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-colors hover:text-primary">
              GitHub
            </a>
            <span className="text-muted-foreground" aria-hidden="true">•</span>
            <a href="https://www.linkedin.com/in/priti-rathore-987683237" target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-colors hover:text-primary">
              LinkedIn
            </a>
            <span className="text-muted-foreground" aria-hidden="true">•</span>
            <a href="mailto:priti704607@gmail.com" className="text-muted-foreground transition-colors hover:text-primary">
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
