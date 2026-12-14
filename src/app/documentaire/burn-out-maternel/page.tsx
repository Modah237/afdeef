import Link from "next/link";
import { film, pageMetadata, photo, StructuredData, video } from "../../seo";

const title = "Le silence des mères | Burn-out maternel à Yaoundé • AFDEEF";
const description = "Regardez Le silence des mères, le documentaire de l’AFDEEF sur l’épuisement maternel, la charge familiale et l’entraide à Yaoundé, au Cameroun.";
export const metadata = pageMetadata(film, title, description);

export default function Documentary() {
  return (
    <main className="min-h-screen bg-[#fff7fa] text-[#142743]">
      <StructuredData path={film} title={title} description={description} />
      <article className="mx-auto max-w-4xl px-5 py-8 md:py-12">
        <Link href="/" className="font-bold text-[#be185d] hover:underline">← AFDEEF · Accueil</Link>
        <p className="mt-9 text-sm font-bold uppercase tracking-widest text-[#be185d]">Documentaire · Yaoundé · 1 min 19 s</p>
        <h1 className="my-4 text-4xl [font-family:Fraunces,serif] font-bold tracking-tight md:text-6xl">Le silence des mères</h1>
        <p className="mb-6 text-lg leading-relaxed">À Yaoundé, des femmes prennent la parole sur le burn-out maternel et le poids des responsabilités familiales.</p>
        <video className="aspect-video w-full rounded-2xl bg-black" controls playsInline preload="metadata" poster={photo} src={video} aria-label="Le silence des mères" />
        <section className="mt-9 max-w-2xl space-y-4 text-lg leading-relaxed">
          <h2 className="text-2xl font-bold">Comment mieux entourer les mères ?</h2>
          <p>Qui s’occupe des enfants quand une mère a besoin de souffler ? Qui prend le relais à la maison ? À travers ce film, l’AFDEEF invite les familles à parler de la fatigue du quotidien et à réfléchir ensemble au partage des tâches.</p>
          <p>Le 1er novembre 2026 à Biyem-Assi, à Yaoundé, les participantes se sont retrouvées autour de ces questions lors d’une table ronde sur le burn-out familial. Cette rencontre prolonge les dix épisodes de La Minute Famille.</p>
          <nav className="flex flex-wrap gap-5 font-bold text-[#be185d] underline underline-offset-4">
            <Link href="/#actions">Découvrir nos projets</Link>
            <Link href="/#minute">La Minute Famille</Link>
          </nav>
        </section>
      </article>
    </main>
  );
}
