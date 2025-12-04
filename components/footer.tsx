import { Github, Linkedin, Mail } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
      <p className="text-xs text-gray-500 dark:text-gray-400">© 2025 Júlio Bonckewitz. Todos os direitos reservados.</p>
      <nav className="sm:ml-auto flex gap-4 sm:gap-6">
        <Link className="text-xs hover:underline underline-offset-4" href="#">
          Termos de Serviço
        </Link>
        <Link className="text-xs hover:underline underline-offset-4" href="#">
          Política de Privacidade
        </Link>
      </nav>
      <div className="flex gap-4 mt-4 sm:mt-0">
        <Link href="https://github.com/bonckewitz" className="text-gray-500 hover:text-primary">
          <Github className="h-4 w-4" />
          <span className="sr-only">GitHub</span>
        </Link>
        <Link href="https://linkedin.com/in/bonckewitz" className="text-gray-500 hover:text-primary">
          <Linkedin className="h-4 w-4" />
          <span className="sr-only">LinkedIn</span>
        </Link>
        <Link href="mailto:bonckewitz@gmail.com" className="text-gray-500 hover:text-primary">
          <Mail className="h-4 w-4" />
          <span className="sr-only">Email</span>
        </Link>
      </div>
    </footer>
  )
}
