import Link from "next/link"

export function Header() {
  return (
    <header className="px-4 lg:px-6 h-16 flex items-center">
      <Link className="flex items-center justify-center" href="#">
        <span className="font-bold text-xl">Júlio Bonckewitz</span>
      </Link>
      <nav className="ml-auto flex gap-4 sm:gap-6">
        <Link className="text-sm font-medium hover:underline underline-offset-4" href="#">
          Início
        </Link>
        <Link className="text-sm font-medium hover:underline underline-offset-4" href="#sobre">
          Sobre
        </Link>
        <Link className="text-sm font-medium hover:underline underline-offset-4" href="#projetos">
          Projetos
        </Link>
        <Link className="text-sm font-medium hover:underline underline-offset-4" href="#contato">
          Contato
        </Link>
      </nav>
    </header>
  )
}
