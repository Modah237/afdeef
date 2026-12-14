import { film, pageMetadata, StructuredData } from "./seo";
import Gallery from "./Gallery";
import MobileMenu from "./MobileMenu";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Sprout, MessagesSquare, Sparkles, CirclePlay } from "lucide-react";

const facebook = "https://www.facebook.com/p/Afdeef-61559663872248/";
const posts = "https://www.facebook.com/61559663872248/posts/";
const navigation = [
  ["association", "L’association"], ["actions", "Nos actions"],
  ["minute", "La Minute Famille"], ["rencontres", "Rencontres"], ["galerie", "En images"],
];
const actions = [
  { Icon: Sprout, title: "Cultiver ensemble", text: "Nous travaillons la terre côte à côte. En décembre 2026, nous avons fait l’inventaire de la première phase de notre projet agricole, directement sur le terrain." },
  { Icon: Sparkles, title: "Révéler les talents", text: "Au Défi jeune talent, les enfants font découvrir leurs passions aux familles. À l’Arbre de Noël, les familles se retrouvent pour applaudir les lauréats et fêter leurs efforts." },
  { Icon: MessagesSquare, title: "Ouvrir le dialogue", text: "Qui prend soin de celle qui s’occupe de tout le monde ? De nos vidéos à nos tables rondes, nous partageons nos expériences du couple, de l’éducation et du quotidien à la maison." },
];
const events = [
  ["13 déc. 2026", "Sortie annoncée", "Une journée en famille à Dade Park", "Jeux, nature et repas en famille au programme de la sortie de fin d’année.", facebook],
  ["01 nov. 2026", "Table ronde", "Le burn-out familial à Biyem-Assi", "Après dix épisodes vidéo, nous nous sommes retrouvées à Yaoundé pour parler de la fatigue qui s’installe à la maison.", posts + "-on-a-tout-dit-maintenant-on-se-parle-en-vrai10-épisodes-10-histoires-vraies-10-/122249332862322129/"],
  ["20 déc. 2025", "Défi jeune talent", "L’Arbre de Noël à Yaoundé", "La remise des prix aux enfants a réuni les familles autour de la musique, des jeux et des cadeaux.", posts + "-retour-en-images-sur-la-cérémonie-de-larbre-de-noël-afdeef-20-décembre-2025-ce-/122212383662322129/"],
];


function Navigation() {
  return <nav aria-label="Navigation principale">{navigation.map(([id, label]) =>
    <a key={id} href={"#" + id}>{label}</a>)}</nav>;
}

const title = "AFDEEF | Association de femmes à Yaoundé, Cameroun";
const description = "À Yaoundé, au Cameroun, l’AFDEEF réunit des femmes autour de l’agriculture, des talents des enfants et du dialogue en famille. Découvrez nos actions.";
export const metadata = pageMetadata("/", title, description);

export default function Home() {
  return (
    <div id="accueil">
      <StructuredData path="/" title={title} description={description} />
      <a className="skip" href="#contenu">Aller au contenu</a>
      <header>
        <div className="wrap top">
          <a href="#accueil" aria-label="AFDEEF — Accueil">
            <Image unoptimized src="/images/logo_afdeef_complet.png" width={200} height={80} alt="AFDEEF" />
          </a>
          <Navigation />
          <a className="btn" href="#rejoindre">Nous rejoindre <ArrowDown size={16} /></a>
          <MobileMenu><Navigation /></MobileMenu>
        </div>
      </header>
      <main id="contenu">
        <section className="hero">
          <div className="wrap split">
            <div>
              <p className="eyebrow">AFDEEF &nbsp; / &nbsp; Yaoundé, Cameroun</p>
              <h1>Des femmes<br />engagées pour<br /><em>la famille.</em></h1>
              <p className="lead">Nous cultivons la terre ensemble, encourageons les talents de nos enfants et parlons de ce qui se vit à la maison.</p>
              <div className="choices"><a className="btn" href="#actions">Découvrir nos actions <ArrowDown size={18} /></a><a href="#documentaire"><CirclePlay size={22} /> Voir le film</a></div>
            </div>
            <figure className="portrait">
              <Image src="/images/communaute_gala.jpg" alt="Trois femmes de l’AFDEEF réunies à Yaoundé" fill unoptimized priority />
            </figure>
          </div>
        </section>
        <section id="association" className="wrap section-pad">
          <p className="eyebrow">L’association</p>
          <h2>Épanouissement. Équilibre. <em>Élégance.</em></h2>
          <p className="lead">Entre nous, on s’appelle les « Dynamiques ». À Yaoundé, nous formons l’Association des Femmes Dynamiques Engagées pour l’Épanouissement de la Famille. Nous nous retrouvons pour travailler, échanger et célébrer les moments qui comptent pour nos familles.</p>
          <div id="actions" className="pillars" aria-label="Nos actions">
            {actions.map(({Icon, title, text}) => <article key={title}>
              <Icon size={34} strokeWidth={1.5} /><h3>{title}</h3><p>{text}</p>
            </article>)}
          </div>
        </section>
        <section id="minute" className="night">
          <div className="wrap split section-pad">
            <Image unoptimized src="/images/oratrice_burnout.jpg" width={760} height={540} alt="Intervention à la table ronde de l’AFDEEF" />
            <div>
              <p className="eyebrow">La chronique vidéo</p>
              <h2>La Minute <em>Famille</em></h2>
              <p>Comment se répartir les tâches à la maison ? Que dire à un enfant qui se referme ? Dans cette chronique, nous ouvrons la discussion sur les relations entre parents et enfants, la vie de couple et l’équilibre du foyer.</p>
              <a className="line" href={facebook}>Suivre la chronique sur Facebook <ArrowUpRight size={18}/></a>
            </div>
          </div>
        </section>
        <section className="wrap section-pad" id="rencontres">
          <p className="eyebrow">La vie de l’association</p>
          <h2>Nos <em>rencontres</em></h2>
          {events.map(([date, label, title, text, href]) => <a className="entry" key={date} href={href}>
            <div>{date}<small>{label}</small></div>
            <div><h3>{title}</h3><p>{text}</p></div><ArrowUpRight />
          </a>)}
        </section>
        <section id="galerie" className="tint">
          <div className="wrap section-pad">
            <p className="eyebrow">En images &nbsp; / &nbsp; Novembre 2026</p>
            <h2>Autour de la <em>table ronde</em></h2>
            <div className="split" id="documentaire">
              <video controls playsInline preload="none" aria-label="Documentaire sur le burn-out familial" poster="/images/table_ronde_stage.jpg" src="/videos/AFDEEF_DOCUMENTAIRE_OFFICIEL_PAYSAGE_16X9.mp4" />
              <div><h3>Le silence des mères</h3><p>À Yaoundé, les participantes prennent la parole sur l’épuisement familial. Retrouvez leurs échanges dans ce court documentaire.</p><small>Film de l’AFDEEF · 1 min 19 s</small><p><a href={film} style={{ textDecoration: "underline" }}>Découvrir le documentaire sur le burn-out maternel</a></p></div>
            </div>
            <Gallery />
          </div>
        </section>
        <section id="rejoindre" className="wrap section-pad">
          <p className="eyebrow">Adhésion & partenariats</p>
          <h2>Rejoignez les <em>Dynamiques.</em></h2>
          <div className="join-grid"><div><h3>Devenir membre</h3><p>Présentez-vous à notre équipe et demandez la date de la prochaine rencontre ainsi que les modalités d’adhésion.</p></div><div><h3>Proposer un partenariat</h3><p>Un atelier pour les enfants, du matériel agricole ou une intervention sur la vie de famille ? Parlez-nous de votre idée et de vos disponibilités.</p></div></div>
          <a className="btn" href={facebook}>Contacter l’AFDEEF sur Facebook <ArrowUpRight size={18}/></a>
        </section>
      </main>
      <footer className="night"><div className="wrap">© AFDEEF · Yaoundé, Cameroun <a href="#accueil">Retour en haut ↑</a></div></footer>
    </div>
  );
}
