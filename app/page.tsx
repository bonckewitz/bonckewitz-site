import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ExternalLink, Github, Mail, User } from "lucide-react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProfileImage } from "@/components/profile-image"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-8 md:py-16 lg:py-20">
          <div className="container px-4 md:px-6">
            <div className="grid gap-4 lg:grid-cols-[1fr_350px] lg:gap-8 xl:grid-cols-[1fr_400px]">
              <div className="flex flex-col justify-center space-y-3">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                    Olá, sou <span className="text-primary">Júlio Bonckewitz</span>
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Cientista de Dados com experiência em Machine Learning, LLMs, NLP, Prompt Engineering e Análise de
                    Dados.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild>
                    <Link href="#projetos">Ver Projetos</Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link href="#contato">Entre em Contato</Link>
                  </Button>
                </div>
              </div>
              <div className="flex justify-center lg:justify-end">
                <div className="w-[250px] md:w-[300px] lg:w-[350px]">
                  <ProfileImage />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="w-full py-8 md:py-16 lg:py-20 bg-muted/40" id="sobre">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-3 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Sobre Mim</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Conheça minha história</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Cientista de Dados com viés econométrico e apaixonado por Inteligência Artificial. Graduado em
                  Economia pela UFSC e cursando MBA em Data Science & Analytics pela USP/Esalq. Experiência em Data
                  Analysis, expertise em estatísticas exploratórias, Machine Learning e Prompt Engineering.
                  Minha principal ambição é levar informação para decisores baseado em dados.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 py-8 md:grid-cols-3 md:gap-6">
              <div className="flex flex-col items-center space-y-2 border rounded-lg p-4">
                <User className="h-8 w-8 text-primary" />
                <h3 className="text-xl font-bold">Experiência</h3>
                <p className="text-center text-muted-foreground">
                  10 anos com experência em Dados em diferentes contextos.
                </p>
              </div>
              <div className="flex flex-col items-center space-y-2 border rounded-lg p-4">
                <Github className="h-8 w-8 text-primary" />
                <h3 className="text-xl font-bold">Projetos</h3>
                <p className="text-center text-muted-foreground">
                  Projetos voltados à Ciência de Dados, BI e Arquitetura de Dados.
                </p>
              </div>
              <div className="flex flex-col items-center space-y-2 border rounded-lg p-4">
                <ExternalLink className="h-8 w-8 text-primary" />
                <h3 className="text-xl font-bold">Tecnologias</h3>
                <p className="text-center text-muted-foreground">
                  Python, SQL, PowerBI, Metabase, Amazon Web Services.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section className="w-full py-8 md:py-16 lg:py-20" id="projetos">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-3 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Portfólio</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Meus Projetos</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Confira alguns dos meus trabalhos recentes e projetos pessoais.
                </p>
              </div>
            </div>
            <div className="mx-auto max-w-3xl py-8">
              <ul className="space-y-4">
                <li className="flex items-start space-x-3 border-l-4 border-primary pl-4 py-2">
                  <span className="text-lg text-foreground">
                    Projeção de Séries Temporais para Folha de Pagamentos
                  </span>
                </li>
                <li className="flex items-start space-x-3 border-l-4 border-primary pl-4 py-2">
                  <span className="text-lg text-foreground">
                    Projeto de Decomposição de Salários - Análise de Gênero
                  </span>
                </li>
                <li className="flex items-start space-x-3 border-l-4 border-primary pl-4 py-2">
                <span className="text-lg text-foreground">
                  Aplicativo Robô Financeiro - Whatsapp
                </span>
              </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="w-full py-8 md:py-16 lg:py-20 bg-muted/40" id="contato">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-3 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Contato</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Vamos Conversar</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Tem um projeto em mente? Entre em contato comigo para discutirmos como posso ajudar.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 py-8 lg:grid-cols-2">
              <Card>
                <CardContent className="p-6">
                  <form className="space-y-4">
                    <div className="space-y-2">
                      <label
                        htmlFor="name"
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        Nome
                      </label>
                      <input
                        id="name"
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="Seu nome"
                      />
                    </div>
                    <div className="space-y-2">
                      <label
                        htmlFor="email"
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="seu.email@exemplo.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <label
                        htmlFor="message"
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        Mensagem
                      </label>
                      <textarea
                        id="message"
                        className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="Sua mensagem"
                      />
                    </div>
                    <Button className="w-full">Enviar Mensagem</Button>
                  </form>
                </CardContent>
              </Card>
              <div className="flex flex-col justify-center space-y-4">
                <div className="flex items-center space-x-2">
                  <Mail className="h-6 w-6 text-primary" />
                  <span>bonckewitz@gmail.com</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Github className="h-6 w-6 text-primary" />
                  <Link href="https://github.com/bonckewitz" className="hover:underline">
                    github.com/bonckewitz
                  </Link>
                </div>
                <div className="flex items-center space-x-2">
                  <ExternalLink className="h-6 w-6 text-primary" />
                  <Link href="https://linkedin.com/in/bonckewitz" className="hover:underline">
                    linkedin.com/in/bonckewitz
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
