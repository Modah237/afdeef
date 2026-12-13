"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Heart,
  Shield,
  Phone,
  Mail,
  MapPin,
  Download,
  Users,
  CheckCircle2,
  TrendingUp,
  Award,
  ArrowRight,
  ChevronRight,
  Play,
  Sparkles,
  Smartphone,
  CreditCard,
  Building2,
  Globe,
  Check,
  ChevronDown,
  Crown,
} from "lucide-react";

export default function HomePage() {
  // Currency: XAF, EUR, USD
  const [currency, setCurrency] = useState<"XAF" | "EUR" | "USD">("XAF");
  const currencyRates = { XAF: 1, EUR: 0.0015, USD: 0.0016 };
  const currencySymbols = { XAF: "FCFA", EUR: "€", USD: "$" };

  // Donation state
  const [donationFrequency, setDonationFrequency] = useState<"once" | "monthly">("once");
  const [selectedAmountXAF, setSelectedAmountXAF] = useState<number>(25000);
  const [customAmountXAF, setCustomAmountXAF] = useState<string>("");
  const [selectedProject, setSelectedProject] = useState<string>("burnout");
  const [paymentMethod, setPaymentMethod] = useState<"fapshi_momo" | "fapshi_om" | "card" | "bank">("fapshi_momo");
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  // Gallery active filter
  const [galleryFilter, setGalleryFilter] = useState<"all" | "tableronde" | "autonomie" | "gala">("all");

  // FAQ open states
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Baromètre Mère Debout state
  const [barometerCurrentQ, setBarometerCurrentQ] = useState<number>(0);
  const [barometerAnswers, setBarometerAnswers] = useState<number[]>([]);
  const [isBarometerFinished, setIsBarometerFinished] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const amount = customAmountXAF === "" ? selectedAmountXAF : Number(customAmountXAF);
  const validAmount = (!customAmountXAF || /^[0-9]+$/.test(customAmountXAF)) && Number.isSafeInteger(amount) && amount > 0;
  const method = { fapshi_momo: "MTN MoMo", fapshi_om: "Orange Money", card: "carte bancaire", bank: "virement bancaire" }[paymentMethod];
  const contactLink = (message: string) => "https://wa.me/237678046426?text=" + encodeURIComponent(message);

  React.useEffect(() => {
    if (!menuOpen && !isVideoModalOpen) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setIsVideoModalOpen(false);
      }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [menuOpen, isVideoModalOpen]);

  const barometerQuestions = [
    {
      id: 1,
      title: "Lourdeur & Épuisement au Réveil",
      question: "Le matin, ressentez-vous une lourdeur ou un épuisement physique avant même que la journée n'ait commencé ?",
      options: [
        { label: "Jamais, je me réveille avec enthousiasme et énergie", score: 0 },
        { label: "Rarement, uniquement après de courtes nuits", score: 1 },
        { label: "Souvent, j'ai l'impression que la journée sera trop lourde", score: 2 },
        { label: "Tous les matins, je me sens vidée et submergée d'avance", score: 3 },
      ],
    },
    {
      id: 2,
      title: "Charge Mentale & Responsabilités du Foyer",
      question: "Avez-vous le sentiment de devoir TOUT porter seule (scolarité, repas, soins, imprévus financiers) sans relais ?",
      options: [
        { label: "Non, la charge est équitablement partagée dans mon foyer", score: 0 },
        { label: "Parfois, lors des périodes d'urgence ou de rentrée scolaire", score: 1 },
        { label: "Oui souvent, le poids complet du foyer repose sur mes seules épaules", score: 2 },
        { label: "Totalement, si je flanche tout s'écroule et personne ne prend le relais", score: 3 },
      ],
    },
    {
      id: 3,
      title: "Irritabilité & Culpabilité Maternelle",
      question: "Vous arrive-t-il de perdre patience avec vos enfants ou vos proches, puis de ressentir une profonde culpabilité ?",
      options: [
        { label: "Presque jamais, je parviens à garder mon calme intérieur", score: 0 },
        { label: "Occasionnellement quand la fatigue physique s'accumule", score: 1 },
        { label: "Souvent, je m'emporte pour des détails puis je m'en veux", score: 2 },
        { label: "Constamment, je ne me reconnais plus et je vis dans un regret permanent", score: 3 },
      ],
    },
    {
      id: 4,
      title: "Temps pour Soi & Décompression",
      question: "Vous accordez-vous chaque semaine au moins 30 minutes rien que pour vous sans culpabiliser ?",
      options: [
        { label: "Oui régulièrement, je sais m'accorder des moments de répit", score: 0 },
        { label: "De temps en temps quand l'emploi du temps le permet", score: 1 },
        { label: "Rarement, je fais systématiquement passer tout le monde avant moi", score: 2 },
        { label: "Jamais, prendre du temps pour moi me donne l'impression d'abandonner mon foyer", score: 3 },
      ],
    },
  ];

  const barometerTotalScore = barometerAnswers.reduce((a, b) => a + b, 0);

  const getBarometerResult = (score: number) => {
    if (score <= 3) {
      return {
        level: "Peu de difficultés signalées",
        tag: "Équilibre Préservé",
        color: "text-emerald-800 bg-emerald-50 border-emerald-300",
        badge: "bg-emerald-100 text-emerald-800 border-emerald-300",
        barColor: "bg-emerald-500",
        summary: "Vous avez signalé peu de difficultés dans ces quatre situations.",
        advice: "Quels moments vous permettent de souffler ? Vous pouvez aussi découvrir les ateliers de l’association.",
        whatsappText: "Bonjour AFDEEF, je souhaite découvrir vos ateliers.",
      };
    }
    if (score <= 7) {
      return {
        level: "Des moments de fatigue",
        tag: "Vigilance & Prévention",
        color: "text-amber-900 bg-amber-50 border-amber-300",
        badge: "bg-amber-100 text-amber-800 border-amber-300",
        barColor: "bg-amber-500",
        summary: "Vous signalez des moments où les responsabilités vous pèsent.",
        advice: "Vous pouvez en parler avec une personne de confiance ou demander un échange à l’équipe.",
        whatsappText: "Bonjour AFDEEF, je souhaite échanger avec votre équipe.",
      };
    }
    return {
      level: "Des difficultés fréquentes",
      tag: "Demander du soutien",
      color: "text-rose-900 bg-rose-50 border-rose-300",
      badge: "bg-rose-100 text-rose-800 border-rose-300",
      barColor: "bg-rose-500",
      summary: "Vous signalez plusieurs moments difficiles dans votre quotidien.",
      advice: "Vous pouvez demander un échange à l’équipe. Vos réponses et votre score restent sur cet appareil et ne figurent pas dans le message WhatsApp.",
      whatsappText: "Bonjour AFDEEF, je souhaite demander un rendez-vous.",
    };
  };

  const presetAmountsXAF = [5000, 15000, 25000, 50000, 100000];

  const formatAmount = (xaf: number) => {
    if (currency === "XAF") {
      return new Intl.NumberFormat("fr-FR").format(xaf) + " FCFA";
    }
    const converted = xaf * currencyRates[currency];
    return `${converted.toFixed(currency === "EUR" ? 1 : 1)} ${currencySymbols[currency]}`;
  };

  const projects = [
    {
      id: "burnout",
      title: "Cellule d'Écoute & Lutte contre le Burn-Out Maternel",
      tag: "Santé Mentale & Sororité",
      targetXAF: 7500000,
      beneficiaries: "350 mères et leurs foyers",
      odd: "ODD 3 : Santé & Bien-être",
      accent: "#BE185D", // Rose rubis
      badgeColor: "bg-pink-100 text-[#BE185D] border-pink-200",
      description:
        "Permanences d'écoute psychologique confidentielles, ateliers de décompression pour mères surmenées et accompagnement médical bienveillant.",
      urgent: true,
    },
    {
      id: "agr",
      title: "Fonds Rotatif d'Autonomie Économique pour 100 Mères",
      tag: "Autonomie & Entrepreneuriat",
      targetXAF: 12000000,
      beneficiaries: "100 femmes cheffes de foyer",
      odd: "ODD 5 & 8 : Égalité & Travail Décent",
      accent: "#16A34A", // Vert émeraude
      badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200",
      description:
        "Micro-financements à taux zéro, formations pratiques en gestion commerciale et kits de démarrage pour activités génératrices de revenus.",
      urgent: false,
    },
    {
      id: "enfants",
      title: "Caravane Éducation & Soutien aux Enfants Vulnérables",
      tag: "Protection & Orphelinats",
      targetXAF: 5000000,
      beneficiaries: "200 orphelins et enfants scolarisés",
      odd: "ODD 4 : Éducation de Qualité",
      accent: "#EA580C", // Orange safran
      badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
      description:
        "Prise en charge des bourses et fournitures scolaires, distributions de denrées essentielles et accompagnement affectif des orphelinats partenaires.",
      urgent: false,
    },
  ];

  const currentProject = projects.find((p) => p.id === selectedProject) || projects[0];

  const galleryItems = [
    {
      title: "Le Bureau Exécutif AFDEEF en Pleine Séance Officielle",
      category: "tableronde",
      image: "/images/panel_comite.jpg",
      caption: "Membres du bureau vêtues des gilets officiels, unies pour la résilience des familles.",
    },
    {
      title: "Prise de Notes & Recueillement des Participantes",
      category: "tableronde",
      image: "/images/assemblee_notes.jpg",
      caption: "Plus de 100 mères et femmes leaders réunies autour du livret officiel de décompression.",
    },
    {
      title: "Allocution Solennelle de la Présidente Fondatrice",
      category: "tableronde",
      image: "/images/presidente_discours.jpg",
      caption: "Mme Elvire FOKAM alerte sur la charge mentale et l'épuisement silencieux des épouses.",
    },
    {
      title: "Célébration, Élégance & Sororité Féminine",
      category: "gala",
      image: "/images/communaute_gala.jpg",
      caption: "Rayonnement, dignité et fierté de la femme africaine au cœur de nos actions.",
    },
    {
      title: "Santé Maternelle, Dépistage & Prévention Médicale",
      category: "autonomie",
      image: "/images/oratrice_burnout.jpg",
      caption: "Ateliers cliniques animés par nos praticiennes et médecins partenaires.",
    },
    {
      title: "L'Union Fait la Force pour nos Familles",
      category: "gala",
      image: "/images/celebration_femmes.jpg",
      caption: "Une sororité vivante et engagée qui transforme concrètement le quotidien des foyers.",
    },
  ];

  const filteredGallery =
    galleryFilter === "all" ? galleryItems : galleryItems.filter((i) => i.category === galleryFilter);

  const faqs = [
    {
      q: "Comment connaître l’utilisation de mon don ?",
      a: "Indiquez le projet qui vous intéresse. Demandez à l’équipe son budget, les actions prévues et les justificatifs disponibles avant de vous engager.",
    },
    {
      q: "Comment obtenir un justificatif ?",
      a: "Précisez à l’équipe le document souhaité avant tout versement. Pour une entreprise, le formulaire de partenariat permet aussi de demander les pièces nécessaires à votre dossier.",
    },
    {
      q: "Comment soutenir un projet depuis l’étranger ?",
      a: "Choisissez un projet et un montant en FCFA. Ouvrez la discussion sur WhatsApp pour vérifier les modalités possibles depuis votre pays. Les conversions en euros et dollars sont indicatives.",
    },
    {
      q: "Comment rejoindre l’AFDEEF comme bénévole ?",
      a: "Contactez l’équipe au +237 678 04 64 26 et indiquez votre ville, vos disponibilités et les activités qui vous intéressent.",
    },
    {
      q: "Comment demander une écoute ?",
      a: "Vous pouvez demander un échange au +237 678 04 64 26 sans communiquer vos réponses au baromètre. Ce contact associatif ne remplace pas un service d’urgence.",
    },
  ];

  return (
    <div id="accueil" className="flex flex-col min-h-screen bg-[#FCFCFD] text-slate-800 antialiased selection:bg-pink-100 selection:text-pink-900">

      {/* 1. TOP BAR LUMINEUSE & DEVISE OFFICIELLE */}
      <div className="bg-gradient-to-r from-pink-50 via-amber-50/60 to-blue-50 text-slate-700 text-xs py-2.5 px-4 border-b border-pink-100">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">

          <div className="hidden md:flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1 font-black text-[#BE185D] bg-white px-3 py-0.5 rounded-full border border-pink-200 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-[#BE185D]" /> Association AFDEEF
            </span>
            <span className="hidden sm:inline font-mono text-slate-800 font-bold">
              Récépissé N° 00000852/RDA/JO6/A2/SAAJP/BAPP
            </span>
            <span className="hidden md:inline text-slate-400">•</span>
            <span className="hidden md:inline text-slate-600 font-medium">Préfecture du Mfoundi • Yaoundé</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Currency selector for Diaspora */}
            <div className="flex items-center gap-1 bg-white px-2.5 py-1 rounded-xl border border-pink-200 text-[11px] font-black text-slate-700 shadow-2xs">
              <Globe className="w-3.5 h-3.5 text-pink-500" />
              <span>Devise :</span>
              <button
                onClick={() => setCurrency("XAF")}
                className={`px-1.5 py-0.5 rounded-md transition-all cursor-pointer ${currency === "XAF" ? "bg-[#BE185D] text-white shadow-2xs" : "hover:text-[#BE185D]"}`}
              >
                FCFA
              </button>
              <button
                onClick={() => setCurrency("EUR")}
                className={`px-1.5 py-0.5 rounded-md transition-all cursor-pointer ${currency === "EUR" ? "bg-[#BE185D] text-white shadow-2xs" : "hover:text-[#BE185D]"}`}
              >
                EUR
              </button>
              <button
                onClick={() => setCurrency("USD")}
                className={`px-1.5 py-0.5 rounded-md transition-all cursor-pointer ${currency === "USD" ? "bg-[#BE185D] text-white shadow-2xs" : "hover:text-[#BE185D]"}`}
              >
                USD
              </button>
            </div>

            <span className="text-pink-300">|</span>

            <a
              href="https://wa.me/237678046426?text=Bonjour%20AFDEEF,%20je%20souhaite%20des%20informations%20sur%20vos%20programmes"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#BE185D] hover:text-pink-800 font-black transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-600" /> +237 678 04 64 26
            </a>
          </div>
        </div>
      </div>

      {/* 2. HEADER PRINCIPAL AVEC LOGO VECTORIEL VECTOR-CRISP SUBLIME */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-pink-100/70 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-24 flex items-center justify-between">

          {/* Logo Authentique Officiel AFDEEF */}
          <a href="#accueil" aria-label="AFDEEF — Accueil" className="min-w-0 flex items-center gap-3 group">
            <div className="relative h-16 sm:h-20 w-auto transition-transform group-hover:scale-102 flex items-center">
              <Image unoptimized width={600} height={240} src="/images/logo_afdeef_complet.png"
                alt="Logo Officiel AFDEEF — Association des Femmes Dynamiques Engagées pour l'Épanouissement de la Famille"
                className="h-full w-auto object-contain"
              />
            </div>
          </a>

          {/* Navigation standard raffinée */}
          <nav className="hidden xl:flex items-center gap-3 text-xs font-bold text-slate-700">
            <a href="#mission" className="hover:text-[#BE185D] transition-colors">
              Nos Piliers
            </a>
            <a
              href="#barometre"
              className="text-[#BE185D] hover:text-[#9D174D] font-black transition-colors flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-pink-50 border border-pink-200 shadow-2xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              Baromètre Mères
            </a>
            <a href="#projets" className="hover:text-[#BE185D] transition-colors">
              Projets Bailleurs
            </a>
            <a
              href="#transparence"
              className="text-[#1D4ED8] hover:text-[#1E40AF] font-black transition-colors flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 shadow-2xs"
            >
              <Shield className="w-3.5 h-3.5 text-[#1D4ED8]" />
              Documents
            </a>
            <a href="#documentaire" className="hover:text-[#BE185D] transition-colors">
              Documentaire
            </a>
            <a href="#galerie" className="hover:text-[#BE185D] transition-colors">
              Galerie
            </a>
            <a href="#faq" className="hover:text-[#BE185D] transition-colors">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#partenaires"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-black text-[#1D4ED8] bg-blue-50/80 hover:bg-blue-100 px-4 py-2.5 rounded-xl transition-all border border-blue-200"
            >
              <Building2 className="w-4 h-4 text-[#1D4ED8]" /> Espace RSE
            </a>
            <a
              href="#don"
              className="hidden sm:inline-flex items-center gap-2 text-sm font-black text-white bg-gradient-to-r from-[#BE185D] via-[#D946EF] to-[#1D4ED8] hover:opacity-95 px-4 py-3 rounded-2xl shadow-md transition-all hover:scale-102 hover:shadow-lg"
            >
              <Heart className="w-4 h-4 fill-white" /> Faire un Don
            </a>
            <button type="button" className="xl:hidden font-bold text-sm p-2 rounded-lg border border-pink-200 text-[#9D174D]" aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? "Fermer" : "Menu"}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav id="mobile-nav" aria-label="Navigation mobile" className="xl:hidden max-h-[70dvh] overflow-y-auto px-5 border-t border-pink-100 bg-white shadow-lg">
            {Object.entries({mission:"Notre mission",documentaire:"Documentaire",barometre:"Baromètre",projets:"Projets",transparence:"Documents",galerie:"Galerie",don:"Faire un don",partenaires:"Partenariats",faq:"Questions fréquentes"}).map(([id,label]) => (
              <a key={id} href={"#" + id} onClick={() => setMenuOpen(false)} className="block py-3 border-b border-slate-100 text-sm font-bold">{label}</a>
            ))}
          </nav>
        )}
      </header>

      {/* 3. HERO BANNER : ÉLÉGANCE, FEMMES & RAYONNEMENT FAMILIAL */}
      <section className="relative overflow-hidden bg-gradient-to-b from-pink-50/70 via-amber-50/30 to-white py-9 sm:py-16 border-b border-pink-100/50">
        {/* Cercles de lumière et rayonnement "Tokoss" */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-pink-200/40 via-purple-100/30 to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-amber-200/30 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Texte & Accroche */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-[#BE185D] text-xs font-black border-2 border-pink-200 shadow-2xs">
                <Crown className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                YAOUNDÉ · CAMEROUN
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-[1.15] tracking-tight">
                Quand une femme se relève, toute la{" "}
                <span className="text-[#BE185D] bg-gradient-to-r from-pink-100/80 to-pink-50 px-2.5 py-0.5 rounded-2xl border border-pink-200 inline-block shadow-2xs">
                  famille
                </span>{" "}
                retrouve la force de{" "}
                <span className="text-[#1D4ED8] underline decoration-amber-400 decoration-wavy decoration-2">
                  rayonner
                </span>
                .
              </h1>

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl font-normal">
                À Yaoundé, l’AFDEEF organise des espaces de parole pour les mères, soutient leurs activités économiques et accompagne la scolarisation des enfants.
              </p>

              {/* Boutons d'appel à l'action Tokoss */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#don"
                  className="inline-flex items-center gap-2.5 font-black text-white bg-gradient-to-r from-[#BE185D] to-[#9D174D] hover:from-[#9D174D] hover:to-[#831843] px-7 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all"
                >
                  <Heart className="w-5 h-5 text-amber-200 fill-amber-200" />
                  Soutenir une Mère & son Foyer
                </a>
                <a
                  href="#documentaire"
                  className="inline-flex items-center gap-2 font-black text-slate-800 bg-white hover:bg-slate-50 px-6 py-4 rounded-2xl border-2 border-pink-200 shadow-2xs transition-all hover:scale-102"
                >
                  <Play className="w-4 h-4 text-[#BE185D] fill-[#BE185D]" />
                  Voir le documentaire
                </a>
              </div>

              <a href="#projets" className="inline-flex gap-2 items-center font-bold text-[#1D4ED8] hover:underline">Découvrir nos trois projets <ArrowRight size={17} /></a>
            </div>

            {/* Photo Héroïque Sublime / Tableau des Femmes du Bureau */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100 aspect-4/3 sm:aspect-5/4">
                <Image
                  src="/images/panel_comite.jpg"
                  alt="Comité Exécutif AFDEEF"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent flex items-end p-6">
                  <div className="text-white space-y-1">
                    <span className="inline-block px-3 py-1 rounded-full bg-[#BE185D] text-white text-xs font-black uppercase tracking-wider shadow-2xs">
                      Femmes de Cœur & de Terrain
                    </span>
                    <h3 className="font-bold text-lg leading-snug">
                      Table Ronde AFDEEF sur le Burn-Out Maternel
                    </h3>
                    <p className="text-xs text-pink-200 font-medium">
                      Présidence de Mme Elvire FOKAM • Salle Ineska Mode, Yaoundé
                    </p>
                  </div>
                </div>
              </div>

              {/* Badge flottant d'accréditation */}
              <div className="absolute -bottom-5 -left-5 bg-white p-4 rounded-2xl shadow-xl border-2 border-pink-200 hidden sm:flex items-center gap-3 max-w-xs">
                <div className="w-12 h-12 rounded-xl bg-pink-100 text-[#BE185D] flex items-center justify-center shrink-0">
                  <Shield className="w-7 h-7" />
                </div>
                <div className="text-xs">
                  <p className="font-black text-slate-900">Organisation Déclarée</p>
                  <p className="text-slate-600 font-mono text-[11px]">Récépissé N° 00000852/RDA</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. LE GRAND DOCUMENTAIRE OFFICIEL : « LE SILENCE DES MÈRES » */}
      <section id="documentaire" className="py-20 bg-gradient-to-br from-[#1E1B4B] via-[#0F172A] to-[#1E3A8A] text-white relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-pink-500/20 text-pink-300 text-xs font-black uppercase tracking-wider border border-pink-400/40">
              <Play className="w-3.5 h-3.5 fill-pink-300" /> Le Film Témoignage de Terrain
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              « Le Silence des Mères » : Le Documentaire Officiel AFDEEF
            </h2>
            <p className="text-blue-100 text-base leading-relaxed">
              Quand la fatigue physique, mentale et financière épuise la femme au quotidien : découvrez
              les paroles sans fard, les diagnostics médicaux et les pistes de libération collective.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Lecteur / Vignette Vidéo */}
            <div className="lg:col-span-8">
              <div className="relative rounded-3xl overflow-hidden border-2 border-pink-400/30 bg-slate-900 shadow-2xl aspect-16/9 group">
                <Image
                  src="/images/assemblee_notes.jpg"
                  alt="Documentaire officiel AFDEEF"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-slate-950/65 backdrop-blur-[2px] flex flex-col items-center justify-center p-6 text-center">
                  <button
                    onClick={() => setIsVideoModalOpen(true)}
                    className="w-20 h-20 rounded-full bg-gradient-to-r from-[#BE185D] to-[#EA580C] text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-all cursor-pointer ring-8 ring-pink-500/30"
                    aria-label="Visionner le documentaire"
                  >
                    <Play className="w-8 h-8 fill-white ml-1" />
                  </button>
                  <p className="mt-5 font-black text-xl text-white">
                    Visionner le Film Documentaire Officiel (Format 16:9)
                  </p>
                  <p className="text-xs text-amber-200 mt-1 font-medium">
                    Tournage exclusif à Yaoundé • Interventions de Mme Elvire FOKAM & Dr Alvin Dzoko
                  </p>
                </div>
              </div>
            </div>

            {/* Verbatims & Témoignages */}
            <div className="lg:col-span-4 space-y-4">
              <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 shadow-2xs">
                <div className="flex items-center gap-2 text-pink-300 text-xs font-black uppercase tracking-wider mb-2">
                  <Award className="w-4 h-4 text-pink-400" /> Mme Elvire FOKAM — Présidente Fondatrice
                </div>
                <blockquote className="text-sm italic text-pink-50 leading-relaxed font-medium">
                  « Bien des femmes pensent que se faire plaisir est un péché. Elles portent la
                  scolarité, les soins, la nourriture et les angoisses sans jamais s’accorder une
                  pause. Sauver la mère, c’est préserver toute la famille. »
                </blockquote>
              </div>

              <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 shadow-2xs">
                <div className="flex items-center gap-2 text-emerald-300 text-xs font-black uppercase tracking-wider mb-2">
                  <Shield className="w-4 h-4 text-emerald-400" /> Dr Alvin Dzoko — Médecin Conseil
                </div>
                <blockquote className="text-sm italic text-blue-50 leading-relaxed font-medium">
                  « Le stress prolongé et l’irritabilité matinale ne sont pas un défaut d’humeur, mais
                  les signaux cliniques de la somatisation. L’AFDEEF crée ce refuge d’écoute
                  indispensable. »
                </blockquote>
              </div>

              <div className="p-4 rounded-2xl bg-pink-500/20 border border-pink-400/40 flex items-center justify-between">
                <div>
                  <div className="text-[11px] font-black text-pink-300 uppercase">
                    Besoin d’une oreille attentive ?
                  </div>
                  <div className="text-xs font-bold text-white">Contacter l’équipe</div>
                </div>
                <a
                  href="https://wa.me/237678046426"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-[#BE185D] hover:bg-[#9D174D] text-white text-xs font-bold transition-all inline-flex items-center gap-1.5 shadow-md"
                >
                  <Phone className="w-3.5 h-3.5" /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. LES 3 GRANDS PILIERS D'ACTION DE L'AFDEEF */}
      <section id="mission" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="inline-block px-3.5 py-1 rounded-full bg-pink-100 text-[#BE185D] text-xs font-black uppercase tracking-wider border border-pink-200">
              Nos Piliers Fondateurs
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              3 Piliers d’Intervention pour l’Harmonie Familiale
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Une démarche holistique qui traite à la fois le bien-être psychologique de la femme,
              son indépendance financière et la protection durable des enfants.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Pilier 1 : Rose Rubis / Santé Mentale */}
            <div className="bg-white rounded-3xl p-8 border-2 border-pink-200 hover:shadow-xl transition-all flex flex-col justify-between group hover:-translate-y-1">
              <div className="space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-pink-100 text-[#BE185D] flex items-center justify-center font-bold text-2xl group-hover:scale-110 transition-transform">
                  <Heart className="w-8 h-8 fill-[#BE185D] text-[#BE185D]" />
                </div>
                <span className="inline-block text-xs font-extrabold text-[#BE185D] bg-pink-50 px-3 py-1 rounded-full border border-pink-200">
                  ODD 3 • Santé & Bien-être
                </span>
                <h3 className="text-xl font-black text-slate-900">
                  Santé Mentale, Prévention du Burn-Out & Octobre Rose
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  Permanences d’écoute psychologique gratuites, ateliers de désamorçage de l’épuisement
                  maternel, campagnes de sensibilisation médicale (dépistage du cancer du sein) et
                  groupes de parole confidentiels.
                </p>
              </div>
              <ul className="mt-8 pt-6 border-t border-slate-100 space-y-2 text-xs text-slate-700 font-bold">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A]" /> Cellule d’assistance WhatsApp

                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A]" /> Tables rondes thématiques
                  trimestrielles
                </li>
              </ul>
            </div>

            {/* Pilier 2 : Vert Émeraude / Autonomie Économique */}
            <div className="bg-white rounded-3xl p-8 border-2 border-emerald-200 hover:shadow-xl transition-all flex flex-col justify-between group hover:-translate-y-1">
              <div className="space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-[#16A34A] flex items-center justify-center font-bold text-2xl group-hover:scale-110 transition-transform">
                  <TrendingUp className="w-8 h-8 text-emerald-700" />
                </div>
                <span className="inline-block text-xs font-extrabold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                  ODD 5 & 8 • Travail Décent & Autonomie
                </span>
                <h3 className="text-xl font-black text-slate-900">
                  Autonomie Économique & Fonds Rotatif Solidaire
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  Dotation de kits professionnels pour activités génératrices de revenus (AGR),
                  formations pratiques en gestion budgétaire et mise en place de tontines de
                  croissance pour l’émancipation financière des foyers.
                </p>
              </div>
              <ul className="mt-8 pt-6 border-t border-slate-100 space-y-2 text-xs text-slate-700 font-bold">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A]" /> Fonds de micro-crédits à taux
                  zéro
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A]" /> Accompagnement de 100 mères
                  entrepreneures
                </li>
              </ul>
            </div>

            {/* Pilier 3 : Orange Safran / Protection Enfants & Famille */}
            <div className="bg-white rounded-3xl p-8 border-2 border-orange-200 hover:shadow-xl transition-all flex flex-col justify-between group hover:-translate-y-1">
              <div className="space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-orange-100 text-[#EA580C] flex items-center justify-center font-bold text-2xl group-hover:scale-110 transition-transform">
                  <Users className="w-8 h-8 text-orange-600" />
                </div>
                <span className="inline-block text-xs font-extrabold text-orange-700 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
                  ODD 4 & 10 • Protection & Enfance
                </span>
                <h3 className="text-xl font-black text-slate-900">
                  Protection de l’Enfant & Soutien aux Orphelinats
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  Prise en charge des bourses et fournitures scolaires pour orphelins, dons de denrées
                  de première nécessité, arbres de Noël solidaires et médiation familiale pour
                  restaurer l’affection au sein du foyer.
                </p>
              </div>
              <ul className="mt-8 pt-6 border-t border-slate-100 space-y-2 text-xs text-slate-700 font-bold">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A]" /> Bourses de scolarisation
                  directes
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A]" /> Partenariats avec orphelinats
                  de Yaoundé
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5-BIS. LE BAROMÈTRE INTERACTIF « MÈRE DEBOUT » (AUTO-ÉVALUATION BIENVEILLANTE DU BURN-OUT) */}
      <section id="barometre" className="py-20 bg-gradient-to-b from-pink-50/80 via-white to-amber-50/40 border-y border-pink-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-pink-100 text-[#BE185D] text-xs font-black uppercase tracking-wider border border-pink-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              Quatre questions pour faire le point
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Baromètre « Mère Debout »
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Ce questionnaire de réflexion ne donne pas de diagnostic médical. Vos réponses restent sur votre appareil. Le lien WhatsApp ne transmet ni vos réponses ni votre score.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-10 border-2 border-pink-200 shadow-xl relative overflow-hidden">
            {/* Liseré supérieur décoratif */}
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#BE185D] via-[#EA580C] to-[#1D4ED8]" />

            {!isBarometerFinished ? (
              <div className="space-y-8">
                {/* Progression */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                    <span className="text-[#BE185D] uppercase tracking-wider font-black">
                      Question {barometerCurrentQ + 1} sur {barometerQuestions.length}
                    </span>
                    <span>{Math.round(((barometerCurrentQ + 1) / barometerQuestions.length) * 100)}% complété</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#BE185D] to-[#EA580C] transition-all duration-300 rounded-full"
                      style={{ width: `${((barometerCurrentQ + 1) / barometerQuestions.length) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Question active */}
                <div className="space-y-3">
                  <div className="inline-block px-3 py-1 rounded-lg bg-pink-50 text-[#BE185D] text-xs font-black">
                    {barometerQuestions[barometerCurrentQ].title}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug">
                    {barometerQuestions[barometerCurrentQ].question}
                  </h3>
                </div>

                {/* Options de réponse */}
                <div className="grid grid-cols-1 gap-3 pt-2">
                  {barometerQuestions[barometerCurrentQ].options.map((opt, idx) => {
                    const isSelected = barometerAnswers[barometerCurrentQ] === opt.score;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          const updated = [...barometerAnswers];
                          updated[barometerCurrentQ] = opt.score;
                          setBarometerAnswers(updated);
                          if (barometerCurrentQ < barometerQuestions.length - 1) {
                            setBarometerCurrentQ(barometerCurrentQ + 1);
                          } else {
                            setIsBarometerFinished(true);
                          }
                        }}
                        className={`text-left p-4 sm:p-5 rounded-2xl border-2 transition-all flex items-center justify-between group cursor-pointer ${
                          isSelected
                            ? "bg-pink-50/80 border-[#BE185D] shadow-sm text-slate-900"
                            : "bg-white border-slate-200 hover:border-pink-300 hover:bg-slate-50 text-slate-700"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold shrink-0 ${
                              isSelected
                                ? "border-[#BE185D] bg-[#BE185D] text-white"
                                : "border-slate-300 group-hover:border-pink-400"
                            }`}
                          >
                            {isSelected ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                          </div>
                          <span className="text-sm sm:text-base font-semibold">{opt.label}</span>
                        </div>
                        <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-[#BE185D] group-hover:translate-x-1 transition-all shrink-0 ml-2" />
                      </button>
                    );
                  })}
                </div>

                {/* Navigation Précédent */}
                {barometerCurrentQ > 0 && (
                  <div className="pt-2 flex justify-start">
                    <button
                      type="button"
                      onClick={() => setBarometerCurrentQ(barometerCurrentQ - 1)}
                      className="text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      ← Revenir à la question précédente
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* Résultat personnalisé */
              <div className="space-y-8">
                {(() => {
                  const diag = getBarometerResult(barometerTotalScore);
                  return (
                    <>
                      <div className="text-center space-y-3">
                        <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-black border ${diag.badge}`}>
                          {diag.tag}
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-black text-slate-900">
                          Votre Bilan : <span className="text-[#BE185D]">{diag.level}</span>
                        </h3>
                        <p className="text-slate-600 text-sm max-w-xl mx-auto">{diag.summary}</p>
                      </div>

                      {/* Jauge d'évaluation visuelle */}
                      <div className="max-w-md mx-auto p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                        <div className="flex justify-between text-xs font-black">
                          <span className="text-slate-600">Score d’Épuisement Émotionnel</span>
                          <span className="text-[#BE185D]">{barometerTotalScore} / 12</span>
                        </div>
                        <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden flex">
                          <div
                            className={`h-full ${diag.barColor} transition-all duration-500 rounded-full`}
                            style={{ width: `${Math.max(10, (barometerTotalScore / 12) * 100)}%` }}
                          />
                        </div>
                        <div className="flex justify-between text-[10px] text-slate-500 font-bold uppercase">
                          <span>0 : Sereine</span>
                          <span>6 : Vigilance</span>
                          <span>12 : Urgence Écoute</span>
                        </div>
                      </div>

                      {/* Carte conseil bienveillant */}
                      <div className={`p-6 rounded-2xl border-2 ${diag.color} space-y-2`}>
                        <h4 className="font-black text-sm uppercase tracking-wider flex items-center gap-2">
                          <Heart className="w-4 h-4 fill-current" />
                          Le Conseil de l’Équipe Médicale & Psychologique AFDEEF :
                        </h4>
                        <p className="text-sm leading-relaxed font-medium">{diag.advice}</p>
                      </div>

                      {/* Actions Immédiates */}
                      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 border-t border-slate-100">
                        <a
                          href={`https://wa.me/237678046426?text=${encodeURIComponent(diag.whatsappText)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 font-black text-white bg-emerald-700 hover:bg-emerald-800 px-7 py-4 rounded-2xl shadow-lg transition-all hover:scale-102 cursor-pointer"
                        >
                          <Phone className="w-5 h-5 fill-white" />
                          Contacter la Cellule d’Écoute sur WhatsApp
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            setBarometerAnswers([]);
                            setBarometerCurrentQ(0);
                            setIsBarometerFinished(false);
                          }}
                          className="w-full sm:w-auto text-xs font-bold text-slate-600 hover:text-slate-900 px-5 py-4 rounded-2xl border border-slate-300 hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          Recommencer le questionnaire
                        </button>
                      </div>
                    </>
                  );
                })()}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 6. PROJETS BANQUABLES EN CO-FINANCEMENT (POUR LES BAILLEURS) */}
      <section id="projets" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-pink-100 text-[#BE185D] text-xs font-black uppercase tracking-wider mb-2 border border-pink-200">
                Fiches Projets Bailleurs & Partenariats RSE
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                Nos projets 2026–2027
              </h2>
              <p className="text-slate-600 text-sm max-w-2xl mt-2 font-medium">
                Découvrez les objectifs de chaque projet et demandez le budget détaillé à l’équipe.
              </p>
            </div>

            <div className="shrink-0">
              <a
                href="/projets-afdeef.pdf" download
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#BE185D] hover:bg-[#9D174D] text-white font-extrabold transition-all text-sm shadow-md"
              >
                <Download className="w-4 h-4" />
                Télécharger le Cahier des Projets (PDF)
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {projects.map((proj) => {


              return (
                <div
                  key={proj.id}
                  className="bg-white rounded-3xl border-2 border-slate-200 shadow-sm p-7 flex flex-col justify-between hover:border-[#BE185D] hover:shadow-xl transition-all relative"
                >
                  {proj.urgent && (
                    <span className="absolute top-5 right-5 text-[10px] uppercase font-black tracking-wider bg-pink-100 text-[#BE185D] px-3 py-1 rounded-full border border-pink-200">
                      Urgence Terrain
                    </span>
                  )}

                  <div className="space-y-4">
                    <span className={`inline-block text-xs font-extrabold px-3 py-1 rounded-full border ${proj.badgeColor}`}>
                      {proj.odd}
                    </span>
                    <h3 className="text-xl font-black text-slate-900 leading-snug">{proj.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed font-normal">{proj.description}</p>

                    <p className="rounded-xl p-4 bg-slate-50 text-sm">Objectif de financement <strong className="block text-lg text-[#BE185D]">{formatAmount(proj.targetXAF)}</strong></p>

                    <div className="text-xs text-slate-700 flex items-center gap-2 pt-1 font-bold">
                      <Users className="w-4 h-4 text-[#16A34A]" />
                      <span>Public visé : {proj.beneficiaries}</span>
                    </div>


                  </div>

                  <div className="mt-8 pt-5 border-t border-slate-100">
                    <button
                      onClick={() => {
                        setSelectedProject(proj.id);
                        const el = document.getElementById("don");
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="w-full inline-flex items-center justify-center gap-2 font-black text-xs bg-gradient-to-r from-[#BE185D] to-[#9D174D] hover:from-[#9D174D] hover:to-[#831843] text-white py-3.5 px-4 rounded-xl transition-all cursor-pointer shadow-md"
                    >
                      Co-Financer ce Projet <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. BAROMÈTRE DE TRANSPARENCE FINANCIÈRE (STANDARD INTERNATIONAL) */}
      <section id="transparence" className="bg-slate-50 py-16 border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-2 gap-8">
          <div>
            <p className="text-[#BE185D] font-bold mb-3">Transparence</p>
            <h2 className="text-3xl font-black text-slate-900">Préparer votre partenariat</h2>
            <p className="mt-4 leading-relaxed text-slate-700">Le cahier présente nos trois projets et leurs besoins. Pour obtenir une pièce officielle, précisez votre demande à l’équipe. Elle vous indiquera les documents disponibles et les conditions de transmission.</p>
            <a href="/projets-afdeef.pdf" download className="inline-flex items-center gap-2 mt-5 font-bold text-[#1D4ED8] underline underline-offset-4"><Download size={18}/> Cahier des projets (PDF)</a>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white px-5 divide-y divide-slate-200">
            {["Statuts et récépissé", "Budget et suivi d’un projet", "Rapport d’activités", "Modalités de partenariat"].map(item => (
              <a key={item} href={contactLink("Bonjour AFDEEF, je souhaite obtenir des informations sur le sujet suivant : " + item + ". Pouvez-vous me préciser les documents disponibles ?")} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-3 py-5 font-bold text-sm hover:text-[#BE185D]">
                <span>{item}</span><span className="text-[#BE185D] inline-flex items-center gap-1">Demander sur WhatsApp <ArrowRight size={16}/></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 8. GALERIE PHOTOS DE TERRAIN ENRICHE & FILTRABLE */}
      <section id="galerie" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-pink-100 text-[#BE185D] text-xs font-black uppercase tracking-wider mb-2 border border-pink-200">
                La Preuve en Images
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                Instantanés de Terrain & Sororité
              </h2>
              <p className="text-slate-600 text-sm max-w-2xl mt-2 font-medium">
                Des actions réelles, des visages dignes et une présence active au contact direct des
                femmes et des familles à Yaoundé.
              </p>
            </div>

            {/* Filtres de la galerie */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setGalleryFilter("all")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  galleryFilter === "all"
                    ? "bg-[#BE185D] text-white shadow-2xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                Tous
              </button>
              <button
                onClick={() => setGalleryFilter("tableronde")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  galleryFilter === "tableronde"
                    ? "bg-[#BE185D] text-white shadow-2xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                Table Ronde
              </button>
              <button
                onClick={() => setGalleryFilter("autonomie")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  galleryFilter === "autonomie"
                    ? "bg-[#BE185D] text-white shadow-2xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                Santé & Dépistage
              </button>
              <button
                onClick={() => setGalleryFilter("gala")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  galleryFilter === "gala"
                    ? "bg-[#BE185D] text-white shadow-2xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                Célébrations & Fraternité
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((item, idx) => (
              <div
                key={idx}
                className="group relative rounded-3xl overflow-hidden border border-slate-200 shadow-sm bg-slate-100 aspect-4/3 flex flex-col justify-end p-5 transition-all hover:shadow-xl hover:border-pink-300"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                <div className="relative text-white space-y-1">
                  <h4 className="font-bold text-base leading-snug">{item.title}</h4>
                  <p className="text-xs text-pink-200 font-medium leading-relaxed">{item.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. MODULE INTERACTIF DE DON AVEC SIMULATEUR D'IMPACT */}
      <section id="don" className="py-20 bg-gradient-to-b from-pink-50/60 via-amber-50/40 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-10">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-pink-100 text-[#BE185D] text-xs font-black uppercase tracking-wider border border-pink-200">
              <Heart className="w-4 h-4 fill-[#BE185D]" /> Soutien Concret aux Familles
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Proposer un don
            </h2>
            <p className="text-slate-600 text-sm max-w-xl mx-auto font-medium">
              Sélectionnez un projet, puis échangez avec l’équipe pour connaître les modes de contribution disponibles. Les conversions en euros et dollars sont indicatives.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-10 border-2 border-pink-200 shadow-2xl space-y-8">
            {/* 1. Projet Cible */}
            <div className="space-y-3">
              <label className="text-xs font-black text-slate-800 uppercase tracking-wider block">
                1. Choisissez le Projet à Soutenir :
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {projects.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedProject(p.id)}
                    className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                      selectedProject === p.id
                        ? "border-[#BE185D] bg-pink-50/80 ring-2 ring-pink-500/20 shadow-2xs"
                        : "border-slate-200 hover:border-slate-300 bg-white"
                    }`}
                  >
                    <p className="text-xs font-black text-slate-900 leading-snug">{p.title}</p>
                    <p className="text-[11px] text-slate-500 font-semibold mt-1">{p.beneficiaries}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Fréquence */}
            <div className="flex rounded-2xl bg-slate-100 p-1.5 max-w-xs mx-auto">
              <button
                type="button"
                onClick={() => setDonationFrequency("once")}
                className={`flex-1 py-2.5 text-xs font-black rounded-xl transition-all cursor-pointer ${
                  donationFrequency === "once"
                    ? "bg-white text-slate-900 shadow-2xs"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                Don Unique
              </button>
              <button
                type="button"
                onClick={() => setDonationFrequency("monthly")}
                className={`flex-1 py-2.5 text-xs font-black rounded-xl transition-all cursor-pointer ${
                  donationFrequency === "monthly"
                    ? "bg-[#BE185D] text-white shadow-2xs"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                Soutien Mensuel
              </button>
            </div>

            {/* 3. Choix du Montant */}
            <div className="space-y-3">
              <label className="text-xs font-black text-slate-800 uppercase tracking-wider block text-center">
                2. Sélectionnez votre Montant :
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                {presetAmountsXAF.map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => {
                      setSelectedAmountXAF(amt);
                      setCustomAmountXAF("");
                    }}
                    className={`py-3.5 px-2 rounded-2xl text-sm font-black border-2 transition-all cursor-pointer ${
                      selectedAmountXAF === amt && !customAmountXAF
                        ? "border-[#BE185D] bg-pink-50 text-[#BE185D] ring-2 ring-pink-500/20 shadow-2xs"
                        : "border-slate-200 hover:border-slate-300 text-slate-700 bg-white"
                    }`}
                  >
                    {formatAmount(amt)}
                  </button>
                ))}
              </div>

              <div className="pt-2">
                <input
                  type="text" inputMode="numeric" aria-label="Montant personnalisé en FCFA" aria-invalid={!validAmount}
                  placeholder="Autre montant en FCFA"
                  value={customAmountXAF}
                  onChange={(e) => setCustomAmountXAF(e.target.value)}
                  className="w-full text-center text-sm font-bold py-3.5 px-4 rounded-2xl border-2 border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#BE185D] focus:border-transparent bg-slate-50"
                />
              </div>
            </div>

            {/* 4. Modes de Paiement */}
            <div className="space-y-3 pt-2 border-t border-slate-100">
              <label className="text-xs font-black text-slate-800 uppercase tracking-wider block">
                3. Quel mode de paiement souhaitez-vous demander ?
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("fapshi_momo")}
                  className={`p-3.5 rounded-2xl border-2 text-center transition-all cursor-pointer flex flex-col items-center gap-1.5 ${
                    paymentMethod === "fapshi_momo"
                      ? "border-amber-500 bg-amber-50 ring-2 ring-amber-500/20 shadow-2xs"
                      : "border-slate-200 hover:border-slate-300 bg-white"
                  }`}
                >
                  <Smartphone className="w-6 h-6 text-amber-600" />
                  <span className="text-xs font-black text-slate-900">MTN MoMo</span>
                  <span className="text-[10px] text-slate-500 font-semibold">Cameroun & CEMAC</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod("fapshi_om")}
                  className={`p-3.5 rounded-2xl border-2 text-center transition-all cursor-pointer flex flex-col items-center gap-1.5 ${
                    paymentMethod === "fapshi_om"
                      ? "border-orange-500 bg-orange-50 ring-2 ring-orange-500/20 shadow-2xs"
                      : "border-slate-200 hover:border-slate-300 bg-white"
                  }`}
                >
                  <Smartphone className="w-6 h-6 text-orange-600" />
                  <span className="text-xs font-black text-slate-900">Orange Money</span>
                  <span className="text-[10px] text-slate-500 font-semibold">Cameroun & CEMAC</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod("card")}
                  className={`p-3.5 rounded-2xl border-2 text-center transition-all cursor-pointer flex flex-col items-center gap-1.5 ${
                    paymentMethod === "card"
                      ? "border-blue-500 bg-blue-50 ring-2 ring-blue-500/20 shadow-2xs"
                      : "border-slate-200 hover:border-slate-300 bg-white"
                  }`}
                >
                  <CreditCard className="w-6 h-6 text-blue-600" />
                  <span className="text-xs font-black text-slate-900">Carte Bancaire</span>
                  <span className="text-[10px] text-slate-500 font-semibold">Visa / Mastercard</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod("bank")}
                  className={`p-3.5 rounded-2xl border-2 text-center transition-all cursor-pointer flex flex-col items-center gap-1.5 ${
                    paymentMethod === "bank"
                      ? "border-emerald-500 bg-emerald-50 ring-2 ring-emerald-500/20 shadow-2xs"
                      : "border-slate-200 hover:border-slate-300 bg-white"
                  }`}
                >
                  <Building2 className="w-6 h-6 text-emerald-600" />
                  <span className="text-xs font-black text-slate-900">Virement Direct</span>
                  <span className="text-[10px] text-slate-500 font-semibold">RIB de l’Association</span>
                </button>
              </div>
            </div>

            <div className="rounded-2xl bg-slate-50 p-5 text-center space-y-3">
              <p aria-live="polite" className="text-sm text-slate-700">
                {validAmount ? (
                  <>
                    <strong>{new Intl.NumberFormat("fr-FR").format(amount)} FCFA</strong>
                    {donationFrequency === "monthly" ? " par mois" : " en une fois"} pour « {currentProject.title} ».
                    {currency !== "XAF" && <> Estimation : {formatAmount(amount)}.</>}
                  </>
                ) : "Saisissez un montant positif en FCFA, sans décimales."}
              </p>
              <a
                href={validAmount ? contactLink([
                  "Bonjour AFDEEF, je souhaite soutenir le projet « " + currentProject.title + " ».",
                  "Montant envisagé : " + amount + " FCFA" + (donationFrequency === "monthly" ? " par mois." : " en une fois."),
                  "Est-il possible de contribuer par " + method + " ? Merci de me préciser les modalités.",
                ].join("\n")) : undefined}
                aria-disabled={!validAmount}
                target="_blank" rel="noopener noreferrer"
                className="flex justify-center items-center gap-2 rounded-xl bg-[#BE185D] hover:bg-[#9D174D] text-white px-4 py-4 font-bold aria-disabled:opacity-50"
              >
                <Heart className="size-5 shrink-0" /> Discuter de mon don sur WhatsApp
              </a>
              <p className="text-xs text-slate-600">Vous pourrez relire le message avant de l’envoyer. Aucun paiement ni prélèvement automatique sur ce site.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 10. PACKS MÉCÉNAT & FORMULAIRE BAILLEURS / RSE */}
      <section id="partenaires" className="py-20 bg-slate-900 text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block px-3.5 py-1 rounded-full bg-pink-500/20 text-pink-300 text-xs font-black uppercase tracking-wider border border-pink-500/30">
                Packs Mécénat & Investissement RSE
              </span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                Devenez Entreprise ou Institution Partenaire de l’AFDEEF
              </h2>
              <p className="text-slate-300 text-base leading-relaxed">
                Associez votre responsabilité sociétale d’entreprise (RSE) à un programme
                camerounais mesurable, audité et à fort impact communautaire.
              </p>

              {/* 3 Niveaux de Mécénat */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-1">
                  <div className="text-xs font-black text-amber-400 uppercase tracking-wide">Pack Bronze</div>
                  <div className="text-base font-black text-white">500 000 FCFA</div>
                  <p className="text-[11px] text-slate-400 leading-snug">
                    Mention logo sur supports, rapport d’impact semestriel.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-800/80 border border-pink-500/40 space-y-1 ring-1 ring-pink-500/30">
                  <div className="text-xs font-black text-pink-400 uppercase tracking-wide">Pack Argent</div>
                  <div className="text-base font-black text-white">2 000 000 FCFA</div>
                  <p className="text-[11px] text-slate-400 leading-snug">
                    Co-branding sur caravanes de santé, visite terrain pour salariés.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-800/80 border border-emerald-500/40 space-y-1">
                  <div className="text-xs font-black text-emerald-400 uppercase tracking-wide">Grand Mécène Or</div>
                  <div className="text-base font-black text-white">5 000 000+ FCFA</div>
                  <p className="text-[11px] text-slate-400 leading-snug">
                    Échange sur les objectifs du projet et les modalités de suivi.
                  </p>
                </div>
              </div>
            </div>

            {/* Formulaire de Contact Bailleurs */}
            <div id="contact" className="lg:col-span-5 bg-white text-slate-800 rounded-3xl p-8 shadow-2xl">
              <h3 className="text-lg font-black text-slate-900 mb-1">Prendre Contact avec la Direction</h3>
              <p className="text-xs text-slate-500 mb-6 font-medium">
                Pour toute convention de subvention, mécénat ou demande d’audit.
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const data = new FormData(e.currentTarget);
                  const message = [
                    "Bonjour AFDEEF, je souhaite contacter la direction.",
                    ...Array.from(data.entries(), ([key, value]) => value ? key + " : " + value : ""),
                  ].filter(Boolean).join("\n");
                  window.location.assign("https://wa.me/237678046426?text=" + encodeURIComponent(message));
                }}
                className="space-y-4 text-xs font-bold"
              >
                <div>
                  <label htmlFor="contact-Organisation" className="block text-slate-700 mb-1">Votre Organisation / Entreprise :</label>
                  <input id="contact-Organisation" name="Organisation"
                    type="text"
                    required
                    placeholder="Ex: Fondation d'entreprise, Ambassade, ONG..."
                    className="w-full p-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#BE185D]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-Responsable" className="block text-slate-700 mb-1">Nom & Titre du Responsable :</label>
                  <input id="contact-Responsable" name="Responsable"
                    type="text"
                    required
                    placeholder="Ex: Responsable RSE / Chargé(e) de Programmes"
                    className="w-full p-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#BE185D]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-E-mail" className="block text-slate-700 mb-1">Email Professionnel :</label>
                  <input id="contact-E-mail" name="E-mail"
                    type="email"
                    required
                    placeholder="direction@institution.org"
                    className="w-full p-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#BE185D]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-Téléphone" className="block text-slate-700 mb-1">Téléphone / WhatsApp :</label>
                  <input id="contact-Téléphone" name="Téléphone"
                    type="tel"
                    placeholder="+237 6... / Format International"
                    className="w-full p-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#BE185D]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-Objet" className="block text-slate-700 mb-1">Niveau d’engagement souhaité :</label>
                  <select id="contact-Objet" name="Objet" className="w-full p-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#BE185D]">
                    <option>Subvention de projet ciblé</option>
                    <option>Pack Mécène Or (5M+ FCFA)</option>
                    <option>Pack Mécène Argent (2M FCFA)</option>
                    <option>Pack Mécène Bronze (500k FCFA)</option>
                    <option>Demande d’audit / Due diligence</option>
                  </select>
                </div>

                <p>Ces informations seront partagées avec WhatsApp pour préparer le message. Confirmez ensuite son envoi dans WhatsApp.</p>
                <button
                  type="submit"
                  className="w-full py-4 px-4 rounded-xl font-black text-white bg-[#BE185D] hover:bg-[#9D174D] transition-all shadow-md cursor-pointer text-sm mt-2"
                >
                  Préparer ma demande sur WhatsApp
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* 11. FOIRE AUX QUESTIONS (ACCORDÉON INTERACTIF) */}
      <section id="faq" className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-14">
            <span className="inline-block px-3.5 py-1 rounded-full bg-pink-100 text-[#BE185D] text-xs font-black uppercase tracking-wider border border-pink-200">
              Questions Fréquentes
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Tout ce que vous devez savoir sur l’AFDEEF
            </h2>
            <p className="text-slate-600 text-sm max-w-xl mx-auto font-medium">
              Dons, justificatifs, bénévolat et demandes d’écoute.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border-2 border-slate-200 overflow-hidden transition-all shadow-2xs"
                >
                  <button
                    aria-expanded={isOpen} onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-5 text-left font-bold text-slate-900 flex items-center justify-between gap-4 cursor-pointer hover:text-[#BE185D] transition-colors"
                  >
                    <span className="text-sm sm:text-base leading-snug">{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-[#BE185D]" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 12. FOOTER INSTITUTIONNEL AVEC LISERÉ FÉMININ & COORDONNÉES COMPLÈTES */}
      <footer className="bg-slate-950 text-slate-400 text-xs py-14 border-t-4 border-[#BE185D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Col 1 */}
            <div className="space-y-4 md:col-span-1">
              <div className="bg-white p-3 rounded-2xl inline-block shadow-md border border-pink-100">
                <Image unoptimized width={600} height={240} src="/images/logo_afdeef_complet.png"
                  alt="AFDEEF Logo Officiel"
                  className="h-12 w-auto object-contain"
                />
              </div>
              <p className="text-slate-300 text-xs leading-relaxed font-medium">
                Association des Femmes Dynamiques Engagées pour l’Épanouissement de la Famille.
              </p>
              <p className="text-pink-400 italic font-semibold text-xs">
                « L’union fait la force pour nos familles ♡ »
              </p>
            </div>

            {/* Col 2 */}
            <div className="space-y-2">
              <h4 className="text-white font-bold text-xs uppercase tracking-wider">
                Cadre Légal & Siège
              </h4>
              <p className="text-slate-400 leading-relaxed">
                Récépissé de Déclaration :<br />
                <span className="font-mono text-pink-300 font-semibold">
                  N° 00000852/RDA/JO6/A2/SAAJP/BAPP
                </span>
              </p>
              <p className="text-slate-400">
                Préfecture du Département du Mfoundi • Yaoundé
              </p>
              <p className="text-slate-400">Siège : Ngousso, Yaoundé, Cameroun</p>
            </div>

            {/* Col 3 */}
            <div className="space-y-2">
              <h4 className="text-white font-bold text-xs uppercase tracking-wider">
                Permanence & Écoute
              </h4>
              <p className="text-slate-300 flex items-center gap-2 font-bold">
                <Phone className="w-4 h-4 text-emerald-400" /> +237 678 04 64 26
              </p>
              <p className="text-slate-400 flex items-center gap-2">
                <Mail className="w-4 h-4 text-pink-400" /> <a href="https://wa.me/237678046426">WhatsApp AFDEEF</a>
              </p>
              <p className="text-slate-400 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400" /> Yaoundé, Centre, Cameroun
              </p>
            </div>

            {/* Col 4 */}
            <div className="space-y-2">
              <h4 className="text-white font-bold text-xs uppercase tracking-wider">
                Navigation Rapide
              </h4>
              <ul className="space-y-1.5 text-slate-400 font-medium">
                <li>
                  <a href="#projets" className="hover:text-white transition-colors">
                    Projets en Co-financement
                  </a>
                </li>
                <li>
                  <a href="#transparence" className="hover:text-white transition-colors">
                    Statuts & Reçu Préfectoral
                  </a>
                </li>
                <li>
                  <a href="#documentaire" className="hover:text-white transition-colors">
                    Film Documentaire Officiel
                  </a>
                </li>
                <li>
                  <a href="#don" className="hover:text-white transition-colors">
                    Faire un Don Mobile Money
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 font-medium">
            <p>© 2026 AFDEEF — Tous droits réservés.</p>
            <p className="text-slate-400">
              Plateforme institutionnelle dédiée à la mobilisation de financements et
              l’autonomisation communautaire des femmes et des familles.
            </p>
          </div>
        </div>
      </footer>

      {/* 13. WIDGET FLOTTANT PERMANENT D'URGENCE / WHATSAPP */}
      <div className="fixed bottom-6 right-6 z-50">
        <a
          href="https://wa.me/237678046426?text=Bonjour%20l'équipe%20AFDEEF,%20j'ai%20besoin%20d'une%20écoute%20ou%20d'un%20renseignement"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2.5 bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-3 rounded-full shadow-2xl transition-all hover:scale-105 border-2 border-white cursor-pointer"
          title="Ligne d'écoute WhatsApp directe"
        >
          <Phone className="w-4 h-4 fill-white" />
          <span className="text-xs font-black hidden sm:inline">Écoute WhatsApp</span>
        </a>
      </div>

      {/* MODAL VIDÉO DOCUMENTAIRE PLEIN ÉCRAN */}
      {isVideoModalOpen && (
        <div role="dialog" aria-modal="true" aria-label="Documentaire AFDEEF" className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4">
          <div className="relative w-full max-w-4xl bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border-2 border-pink-400/40">
            <div className="flex items-center justify-between p-4 bg-slate-950 border-b border-slate-800">
              <h3 className="text-sm font-black text-white flex items-center gap-2">
                <Play className="w-4 h-4 text-[#BE185D] fill-[#BE185D]" />
                Documentaire Officiel AFDEEF — « Le Silence des Mères » (Novembre 2026)
              </h3>
              <button
                aria-label="Fermer le documentaire" autoFocus onClick={() => setIsVideoModalOpen(false)}
                className="text-slate-400 hover:text-white text-xl font-black px-2 py-1 cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="relative aspect-16/9 bg-black flex items-center justify-center">
              <video
                controls playsInline
                autoPlay
                className="w-full h-full object-contain"
                src="/videos/AFDEEF_DOCUMENTAIRE_OFFICIEL_PAYSAGE_16X9.mp4"
              >
                Votre navigateur ne prend pas en charge la lecture de vidéos MP4.
              </video>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
