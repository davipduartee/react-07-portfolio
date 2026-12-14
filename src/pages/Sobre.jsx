import Card from '../components/Card'

const habilidades = ['HTML & CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Python', 'Git & GitHub', 'Figma', 'Tráfego pago']

function Sobre() {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-col items-center gap-6 md:flex-row md:items-center">
        <img
          src="/davi.jpg"
          alt="Foto do Davi Duarte"
          className="h-40 w-40 shrink-0 rounded-2xl object-cover object-top shadow-lg ring-4 ring-blue-600"
        />
        <div className="flex flex-col gap-3">
        <h1 className="text-3xl font-bold">Sobre mim</h1>
        <p className="max-w-3xl text-zinc-600 dark:text-zinc-400">
          Sou de São Luís (MA), estudo Engenharia de Software e sou fundador da DL Company, agência de marketing
          e tecnologia para o setor automotivo. Gosto de unir design, código e negócio para criar produtos úteis.
        </p>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Card titulo="🎓 Formação">Engenharia de Software · em andamento</Card>
        <Card titulo="💼 Experiência">Landing pages, automações com IA no WhatsApp, CRM e gestão de tráfego pago.</Card>
      </div>
      <div>
        <h2 className="mb-3 text-xl font-bold">Habilidades</h2>
        <ul className="flex flex-wrap gap-2">
          {habilidades.map((h) => (
            <li key={h} className="rounded-full bg-zinc-200 px-3 py-1 text-sm dark:bg-zinc-800">{h}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Sobre
