import Image from "next/image";

export default function Home() {
  const email = "nexoia.agencia.br@gmail.com";
  const contato = `mailto:${email}?subject=Diagn%C3%B3stico%20gratuito%20Nexo%20IA`;

  return (
    <main className="min-h-screen bg-white font-sans text-slate-900">
      {/* Topo: logo e botão de contato */}
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <span className="text-xl font-bold tracking-tight">
          Nexo <span className="text-blue-600">IA</span>
        </span>
        <a
          href={contato}
          className="rounded-full border border-slate-300 px-5 py-2 text-sm font-medium transition-colors hover:border-slate-900"
        >
          Fale conosco
        </a>
      </header>

      {/* Seção principal: título, subtítulo e botão */}
      <section className="mx-auto max-w-6xl px-6 pb-24 pt-16 sm:pt-24">
        <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
          Sites, sistemas e automações para pequenos negócios.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          Transformamos processos complicados em soluções simples, para você
          atender melhor, perder menos clientes e ganhar tempo.
        </p>
        <a
          href={contato}
          className="mt-10 inline-flex h-12 items-center rounded-full bg-slate-900 px-7 text-base font-medium text-white transition-colors hover:bg-blue-600"
        >
          Peça um diagnóstico gratuito
        </a>
      </section>

      {/* Problemas que resolvemos */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Seu negócio passa por isso?
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-8">
              <h3 className="text-lg font-semibold">
                Você demora para responder no WhatsApp e o cliente desiste.
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Criamos um atendimento automático que responde na hora e
                organiza cada contato.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-8">
              <h3 className="text-lg font-semibold">
                Seus clientes esquecem o horário marcado.
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Configuramos confirmação e lembrete automáticos antes de cada
                atendimento.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-8">
              <h3 className="text-lg font-semibold">
                Você responde as mesmas perguntas todos os dias.
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Montamos respostas prontas para preço, horário e serviços, sem
                você precisar digitar.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-8">
              <h3 className="text-lg font-semibold">
                Suas informações estão espalhadas em caderno, planilha e
                conversa.
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Reunimos tudo num sistema simples, onde você encontra cada
                cliente em segundos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          O que a Nexo faz
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 p-8">
            <h3 className="text-lg font-semibold">Sites e páginas de venda</h3>
            <p className="mt-3 leading-7 text-slate-600">
              Um site profissional, rápido e que funciona bem no celular, com
              botão direto para o seu WhatsApp.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 p-8">
            <h3 className="text-lg font-semibold">Automação de atendimento</h3>
            <p className="mt-3 leading-7 text-slate-600">
              Respostas, agendamentos, confirmações e lembretes funcionando
              sozinhos, mesmo fora do horário comercial.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 p-8">
            <h3 className="text-lg font-semibold">Sistemas sob medida</h3>
            <p className="mt-3 leading-7 text-slate-600">
              Cadastro de clientes, controle de pedidos ou painel com os
              números do seu negócio, sem planilha solta.
            </p>
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Como funciona
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <span className="text-4xl font-bold text-blue-600">1</span>
              <h3 className="mt-4 text-lg font-semibold">Diagnóstico gratuito</h3>
              <p className="mt-3 leading-7 text-slate-600">
                Você conta como funciona o seu atendimento hoje, e a gente
                identifica onde está perdendo tempo ou clientes.
              </p>
            </div>
            <div>
              <span className="text-4xl font-bold text-blue-600">2</span>
              <h3 className="mt-4 text-lg font-semibold">Proposta</h3>
              <p className="mt-3 leading-7 text-slate-600">
                Você recebe uma solução sob medida, com o que será feito, prazo
                e valor, antes de qualquer compromisso.
              </p>
            </div>
            <div>
              <span className="text-4xl font-bold text-blue-600">3</span>
              <h3 className="mt-4 text-lg font-semibold">Construção</h3>
              <p className="mt-3 leading-7 text-slate-600">
                A Nexo monta a solução e testa tudo antes de entregar.
              </p>
            </div>
            <div>
              <span className="text-4xl font-bold text-blue-600">4</span>
              <h3 className="mt-4 text-lg font-semibold">
                Entrega e acompanhamento
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Você aprende a usar e conta com suporte para ajustes depois da
                entrega.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quem está por trás da Nexo */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Quem está por trás da Nexo
        </h2>
        <div className="mt-8 max-w-3xl space-y-6 text-lg leading-8 text-slate-600">
          <p>
            Sou Natacia Duarte. Por nove anos tive meu próprio estúdio de unhas
            e conheço de perto a rotina de um pequeno negócio. Eu confirmava
            cada horário pelo WhatsApp, uma cliente por vez, e respondia todos
            os dias as mesmas perguntas: quanto custa, se tem vaga, onde fica o
            estúdio. Mais de uma vez perdi cliente porque estava no meio de um
            atendimento e não conseguia responder a tempo.
          </p>
          <p>
            Hoje estudo Inteligência Artificial e Machine Learning e criei a
            Nexo para levar a outros negócios as soluções que eu gostaria de ter
            tido no meu.
          </p>
        </div>
      </section>

      {/* Projetos */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Projetos
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
            Um exemplo do que a Nexo constrói, inspirado na rotina do meu
            estúdio.
          </p>
          <div className="mt-12 grid overflow-hidden rounded-2xl border border-slate-200 bg-white md:grid-cols-2">
            <div className="relative aspect-[4/3] md:aspect-auto">
              <Image
                src="/projeto-lumi.jpg"
                alt="Página do Estúdio Lumi Nails, projeto demonstrativo da Nexo IA"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="p-8 sm:p-10">
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                Projeto demonstrativo
              </span>
              <h3 className="mt-5 text-2xl font-bold">Estúdio Lumi Nails</h3>
              <p className="mt-1 text-slate-500">
                Agendamento online para estúdio de unhas
              </p>
              <dl className="mt-8 space-y-5 leading-7 text-slate-600">
                <div>
                  <dt className="font-semibold text-slate-900">Problema</dt>
                  <dd>
                    Cada horário marcado e confirmado à mão pelo WhatsApp, as
                    mesmas perguntas todos os dias e clientes sem resposta
                    durante os atendimentos.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-900">Solução</dt>
                  <dd>
                    Uma página onde a cliente vê preços e agenda sozinha nos
                    horários livres, e um painel em que a profissional confirma
                    cada cliente com a mensagem de WhatsApp já pronta.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-900">
                    Resultado esperado
                  </dt>
                  <dd>
                    Agenda sem horário duplicado, menos tempo no celular e
                    nenhuma cliente esperando resposta para saber se tem vaga.
                  </dd>
                </div>
              </dl>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="https://lumi-nails-demo.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-slate-900 px-6 font-medium text-white transition-colors hover:bg-blue-600"
                >
                  Ver o projeto
                </a>
                <a
                  href="https://lumi-nails-demo.vercel.app/painel"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-slate-300 px-6 font-medium transition-colors hover:border-slate-900"
                >
                  Ver o painel da profissional
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chamada final */}
      <section className="bg-slate-900 text-white">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <h2 className="max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl">
            Vamos transformar seu processo em uma solução digital?
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            O diagnóstico é gratuito e sem compromisso. Me conta como funciona o
            seu negócio hoje.
          </p>
          <a
            href={contato}
            className="mt-10 inline-flex h-12 items-center rounded-full bg-white px-7 text-base font-medium text-slate-900 transition-colors hover:bg-blue-600 hover:text-white"
          >
            Peça um diagnóstico gratuito
          </a>
          <p className="mt-6 text-sm text-slate-400">
            Ou escreva direto para {email}
          </p>
        </div>
      </section>

      {/* Rodapé */}
      <footer className="mx-auto max-w-6xl px-6 py-8 text-sm text-slate-500">
        © 2026 Nexo IA. Sites, sistemas e automações para pequenos negócios.
      </footer>
    </main>
  );
}