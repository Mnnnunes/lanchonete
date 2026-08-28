/**
 * Brasa Editorial: gastronomia urbana em azul-chumbo, creme tostado e vermelho brasa.
 * Princípios deste arquivo: composição assimétrica, tipografia de impacto e conversão pelo WhatsApp.
 */
import { type FormEvent, type ReactNode, useEffect, useMemo, useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Flame,
  Heart,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Sparkles,
  UtensilsCrossed,
  X,
  Zap,
} from "lucide-react";

const STORE = {
  name: "BRASA",
  whatsapp: "5500000000000",
  instagram: "https://www.instagram.com/",
  maps: "https://www.google.com/maps",
  address: "Localização em atualização",
  hours: "Consulte a disponibilidade no WhatsApp",
};

const ASSETS = {
  logo: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663911480749/zQtLzCYfDlUDalwX.png",
  hero: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663911480749/FkVnQZKpgQvsrzFS.jpg",
  featured: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663911480749/UWtkwwjsGwezlZbI.jpg",
  kitchen: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663911480749/rtEpDiZKgXvACoJl.jpg",
  spread: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663911480749/skFwfSwuTiQiNtpq.jpg",
};

const categories = ["Todos", "Hambúrgueres", "Combos", "Porções", "Bebidas", "Sobremesas"];

const products = [
  {
    name: "Brasa Smash",
    category: "Hambúrgueres",
    description: "Um lanche intenso, pensado para chegar com presença e encerrar a discussão sobre fome.",
    price: "R$ 29,90*",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85",
    alt: "Hambúrguer artesanal demonstrativo com queijo derretido",
  },
  {
    name: "Combo da Casa",
    category: "Combos",
    description: "A escolha certa quando a vontade pede mais de um motivo para sorrir.",
    price: "R$ 42,90*",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=85",
    alt: "Combo demonstrativo com hambúrguer, batatas e bebida",
  },
  {
    name: "Batata Crocante",
    category: "Porções",
    description: "Crocância de respeito para acompanhar o lanche ou roubar a cena sozinha.",
    price: "R$ 16,90*",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85",
    alt: "Porção demonstrativa de batatas fritas crocantes",
  },
  {
    name: "Refresco da Brasa",
    category: "Bebidas",
    description: "Gelada, direta e pronta para acompanhar cada mordida até o fim.",
    price: "R$ 8,90*",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=85",
    alt: "Bebida gelada demonstrativa em copo de vidro",
  },
  {
    name: "Doce Final",
    category: "Sobremesas",
    description: "Para quando fechar bem o pedido parece uma ideia inevitável.",
    price: "R$ 15,90*",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=85",
    alt: "Sobremesa demonstrativa com cobertura de chocolate",
  },
];

const galleryItems = [
  { image: ASSETS.spread, alt: "Mesa com hambúrgueres, batatas e bebidas em cenário demonstrativo", label: "PEDIDO COMPLETO", size: "gallery-large" },
  { image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=900&q=85", alt: "Hambúrguer demonstrativo em close", label: "NA BRASA", size: "" },
  { image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=900&q=85", alt: "Batatas fritas demonstrativas em uma porção", label: "CROCÂNCIA", size: "" },
  { image: ASSETS.kitchen, alt: "Preparo de lanche em cozinha demonstrativa", label: "PREPARO", size: "gallery-wide" },
  { image: "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=900&q=85", alt: "Ambiente de restaurante demonstrativo", label: "ATMOSFERA", size: "" },
];

function getWhatsAppLink(message: string) {
  return `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(`Olá! ${message}`)}`;
}

function SectionHeading({ eyebrow, title, description, light = false }: { eyebrow: string; title: ReactNode; description?: string; light?: boolean }) {
  return (
    <div className={`section-heading ${light ? "section-heading-light" : ""}`}>
      <span className="eyebrow"><i />{eyebrow}</span>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeCategory, setActiveCategory] = useState("Todos");

  const visibleProducts = useMemo(
    () => activeCategory === "Todos" ? products : products.filter((product) => product.category === activeCategory),
    [activeCategory],
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.12 },
    );
    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get("name")?.toString().trim() || "";
    const phone = data.get("phone")?.toString().trim() || "";
    const message = data.get("message")?.toString().trim() || "";
    window.open(getWhatsAppLink(`Meu nome é ${name}. Meu WhatsApp é ${phone}. ${message}`), "_blank", "noopener,noreferrer");
  }

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className={`site-header ${scrolled ? "site-header-scrolled" : ""}`}>
        <a className="brand" href="#inicio" aria-label="Ir para o início" onClick={closeMenu}>
          <img src={ASSETS.logo} alt="Símbolo gráfico da Brasa" />
          <span>{STORE.name}<b>LANCHES</b></span>
        </a>

        <nav className="desktop-nav" aria-label="Navegação principal">
          {[
            ["Início", "#inicio"], ["Cardápio", "#cardapio"], ["Sobre", "#sobre"],
            ["Avaliações", "#avaliacoes"], ["Localização", "#localizacao"], ["Contato", "#contato"],
          ].map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>

        <a className="header-cta" href={getWhatsAppLink("Quero fazer um pedido.")} target="_blank" rel="noreferrer">
          <MessageCircle size={17} /> Pedir agora
        </a>

        <button className="menu-trigger" type="button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((value) => !value)}>
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={`mobile-menu ${menuOpen ? "mobile-menu-open" : ""}`}>
          <nav aria-label="Navegação mobile">
            {[
              ["Início", "#inicio"], ["Cardápio", "#cardapio"], ["Sobre", "#sobre"],
              ["Avaliações", "#avaliacoes"], ["Localização", "#localizacao"], ["Contato", "#contato"],
            ].map(([label, href], index) => <a key={href} href={href} style={{ transitionDelay: `${70 + index * 35}ms` }} onClick={closeMenu}>{label}</a>)}
            <a className="mobile-order" href={getWhatsAppLink("Quero fazer um pedido.")} target="_blank" rel="noreferrer" onClick={closeMenu}><MessageCircle size={18} /> Pedir pelo WhatsApp</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-noise" />
          <div className="hero-copy" data-reveal>
            <div className="hero-kicker"><img src={ASSETS.logo} alt="" /> A BRASA ESTÁ ACESA</div>
            <h1>O sabor que merece <em>estar no seu pedido.</em></h1>
            <p>Hambúrgueres, lanches e acompanhamentos preparados para transformar sua fome em uma experiência de verdade.</p>
            <div className="hero-actions">
              <a className="button button-brasa" href={getWhatsAppLink("Quero fazer um pedido.")} target="_blank" rel="noreferrer"><MessageCircle size={20} /> Pedir pelo WhatsApp <ArrowUpRightIcon /></a>
              <a className="button button-ghost" href="#cardapio">Ver cardápio <ArrowDownRight size={20} /></a>
            </div>
            <p className="hero-note"><span><Check size={14} /></span> Peça no WhatsApp, do seu jeito.</p>
          </div>

          <div className="hero-visual" data-reveal>
            <div className="hero-image-frame">
              <img src={ASSETS.hero} alt="Hambúrguer artesanal demonstrativo em fundo escuro" />
              <div className="hero-image-scrim" />
            </div>
            <div className="hero-stamp" aria-hidden="true"><span>PREPARADO • NA • HORA • </span><Flame fill="currentColor" size={26} /></div>
            <div className="hero-index" aria-hidden="true">01 <span>/ BRASA</span></div>
          </div>

          <a href="#destaques" className="scroll-prompt" aria-label="Ir para os diferenciais"><span /> role para explorar</a>
        </section>

        <section className="values-strip" id="destaques" aria-label="Diferenciais da marca">
          {[
            [UtensilsCrossed, "Ingredientes", "selecionados"], [Flame, "Preparado", "na hora"],
            [Zap, "Atendimento", "rápido"], [Heart, "Feito com", "carinho"],
          ].map(([Icon, lineOne, lineTwo]) => {
            const ValueIcon = Icon as typeof Flame;
            return <article className="value" key={lineOne as string} data-reveal><span className="value-icon"><ValueIcon size={21} /></span><p>{lineOne as string}<strong>{lineTwo as string}</strong></p></article>;
          })}
        </section>

        <section className="menu-section" id="cardapio">
          <div className="menu-top" data-reveal>
            <SectionHeading eyebrow="O QUE SAI DA CHAPA" title={<>NOSSO <em>CARDÁPIO</em></>} description="Escolhas com presença para não deixar a fome decidir por você." />
            <div className="menu-disclaimer">* Cardápio e valores ilustrativos. Confirme seu pedido no WhatsApp.</div>
          </div>
          <div className="category-tabs" role="tablist" aria-label="Categorias do cardápio" data-reveal>
            {categories.map((category) => <button key={category} type="button" className={activeCategory === category ? "active" : ""} role="tab" aria-selected={activeCategory === category} onClick={() => setActiveCategory(category)}>{category}</button>)}
          </div>
          <div className="product-grid">
            {visibleProducts.map((product) => (
              <article className="product-card" key={product.name}>
                <div className="product-image"><img src={product.image} alt={product.alt} /><span>{product.category}</span></div>
                <div className="product-content"><h3>{product.name}</h3><p>{product.description}</p><div className="product-bottom"><strong>{product.price}</strong><a href={getWhatsAppLink(`Quero pedir ${product.name}.`)} target="_blank" rel="noreferrer" aria-label={`Pedir ${product.name} pelo WhatsApp`}>Pedir <ArrowUpRightIcon /></a></div></div>
              </article>
            ))}
          </div>
        </section>

        <section className="featured-section">
          <div className="featured-dots" aria-hidden="true" />
          <div className="featured-image" data-reveal>
            <img src={ASSETS.featured} alt="Hambúrguer crocante em prato escuro" />
            <div className="featured-label">NA CHAPA<br />COM ATITUDE</div>
          </div>
          <div className="featured-copy" data-reveal>
            <span className="eyebrow eyebrow-on-dark"><i />O QUERIDINHO DA CASA</span>
            <h2>Tem fome que <em>pede presença.</em></h2>
            <p>Crocância por fora, atitude por inteiro. Um destaque criado para quem quer sentir o pedido chegando antes da primeira mordida.</p>
            <div className="featured-meta"><div><small>DA CHAPA</small><strong>Brasa Crispy</strong></div><div><small>VALOR</small><strong>R$ 34,90*</strong></div></div>
            <a className="button button-cream" href={getWhatsAppLink("Quero pedir o Brasa Crispy.")} target="_blank" rel="noreferrer">Quero pedir <ArrowUpRightIcon /></a>
          </div>
        </section>

        <section className="about-section" id="sobre">
          <div className="about-copy" data-reveal>
            <SectionHeading eyebrow="A NOSSA CHAPA" title={<>MAIS QUE UM LANCHE. <em>UMA EXPERIÊNCIA.</em></>} />
            <p className="about-lede">Na <strong>BRASA</strong>, a fome encontra o tempo certo de chapa, o cuidado de quem capricha e um pedido que não passa despercebido.</p>
            <p className="about-support">Aqui, a comida chega com personalidade: direta, generosa e feita para conquistar seu lugar na rotina.</p>
            <a className="text-link" href="#contato">Conhecer a lanchonete <ArrowRight size={20} /></a>
          </div>
          <div className="about-visual" data-reveal>
            <div className="about-photo"><img src={ASSETS.kitchen} alt="Montagem de hambúrguer em ambiente de preparo demonstrativo" /></div>
            <div className="about-card"><Sparkles size={22} /><p>Boa comida não precisa de atalho. Precisa de cuidado.</p></div>
          </div>
        </section>

        <section className="reviews-section" id="avaliacoes">
          <div className="reviews-title" data-reveal><span className="eyebrow eyebrow-on-dark"><i />TRANSPARÊNCIA EM PRIMEIRO LUGAR</span><h2>QUEM PROVA, <em>APROVA.</em></h2></div>
          <div className="review-reserved" data-reveal>
            <div className="review-reserved-icon"><MessageCircle size={28} /></div>
            <div><h3>Experiências reais merecem ser ouvidas.</h3><p>As próximas histórias desta seção serão publicadas com autorização de quem já viveu a experiência BRASA.</p></div>
            <div className="review-arrows" aria-hidden="true"><span><ChevronLeft size={21} /></span><span><ChevronRight size={21} /></span></div>
          </div>
        </section>

        <section className="gallery-section" aria-labelledby="gallery-title">
          <div className="gallery-heading" data-reveal><span className="eyebrow"><i />O CALOR EM CADA DETALHE</span><h2 id="gallery-title">FOME TAMBÉM <em>COMEÇA PELOS OLHOS.</em></h2></div>
          <div className="gallery-grid">
            {galleryItems.map((item, index) => <figure className={`gallery-item ${item.size}`} key={item.label} data-reveal style={{ transitionDelay: `${index * 50}ms` }}><img src={item.image} alt={item.alt} /><figcaption>{item.label}</figcaption></figure>)}
          </div>
          <p className="gallery-note">Imagens de direção criativa. A experiência BRASA é confirmada em cada pedido pelo WhatsApp.</p>
        </section>

        <section className="steps-section">
          <div className="steps-intro" data-reveal><SectionHeading eyebrow="SEM COMPLICAÇÃO" title={<>SEU PEDIDO EM <em>POUCOS PASSOS.</em></>} /></div>
          <ol className="steps-list">
            {[
              ["01", "Escolha seu lanche", "Passe pelo cardápio e encontre o seu favorito."],
              ["02", "Chame no WhatsApp", "Clique em pedir e vá direto para a conversa."],
              ["03", "Confirme seu pedido", "Defina os detalhes com a equipe."],
              ["04", "Aproveite", "Agora é só preparar o apetite."],
            ].map(([number, title, text], index) => <li key={number} data-reveal style={{ transitionDelay: `${index * 60}ms` }}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div><ArrowDownRight size={20} /></li>)}
          </ol>
        </section>

        <section className="cta-section">
          <div className="cta-flame" aria-hidden="true"><Flame /></div>
          <div data-reveal><span className="eyebrow eyebrow-on-dark"><i />NÃO DEIXE A FOME ESPERAR</span><h2>BATEU A <em>FOME?</em></h2><p>Então você já sabe o que fazer.</p><a className="button button-brasa button-large" href={getWhatsAppLink("Quero pedir agora.")} target="_blank" rel="noreferrer"><MessageCircle size={21} /> Pedir agora pelo WhatsApp <ArrowUpRightIcon /></a></div>
        </section>

        <section className="location-section" id="localizacao">
          <div className="location-copy" data-reveal><SectionHeading eyebrow="PORTAS ABERTAS" title={<>VEM NOS <em>VISITAR.</em></>} description="A BRASA está preparando este ponto de encontro. Enquanto isso, confirme a retirada ou entrega direto no WhatsApp." /><div className="location-details"><p><MapPin size={20} /><span><small>LOCALIZAÇÃO</small>{STORE.address}</span></p><p><Clock3 size={20} /><span><small>ATENDIMENTO</small>{STORE.hours}</span></p></div><a className="button button-dark" href={STORE.maps} target="_blank" rel="noreferrer">Abrir mapas <ArrowUpRightIcon /></a></div>
          <a className="map-card" href={STORE.maps} target="_blank" rel="noreferrer" data-reveal aria-label="Abrir localização no Google Maps"><div className="map-grid" /><div className="map-route map-route-one" /><div className="map-route map-route-two" /><div className="map-pin"><MapPin size={30} fill="currentColor" /></div><span>ABRIR NO MAPS <ArrowUpRightIcon /></span></a>
        </section>

        <section className="contact-section" id="contato">
          <div className="contact-side" data-reveal><span className="eyebrow eyebrow-on-dark"><i />UMA MENSAGEM RESOLVE</span><h2>FALE COM <em>A GENTE.</em></h2><p>O WhatsApp é o caminho mais rápido para montar seu pedido. Para novidades, acompanhe também o Instagram.</p><div className="contact-actions"><a href={getWhatsAppLink("Quero falar com a lanchonete.")} target="_blank" rel="noreferrer"><MessageCircle size={22} /><span><small>WHATSAPP</small>Pedir agora</span><ArrowUpRightIcon /></a><a href={STORE.instagram} target="_blank" rel="noreferrer"><Instagram size={22} /><span><small>INSTAGRAM</small>Seguir no Instagram</span><ArrowUpRightIcon /></a></div></div>
          <form className="contact-form" onSubmit={handleContactSubmit} data-reveal><p className="form-label">PREFERE ESCREVER? ENVIE DIRETO AO WHATSAPP.</p><label>Nome<input name="name" type="text" placeholder="Como podemos te chamar?" required /></label><label>WhatsApp<input name="phone" type="tel" placeholder="(00) 00000-0000" required /></label><label>Mensagem<textarea name="message" placeholder="Quero saber mais sobre..." rows={4} required /></label><button type="submit">Enviar pelo WhatsApp <ArrowUpRightIcon /></button></form>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main"><a className="brand brand-footer" href="#inicio"><img src={ASSETS.logo} alt="Símbolo gráfico da Brasa" /><span>{STORE.name}<b>LANCHES</b></span></a><p>Seu próximo lanche favorito pode estar a uma mensagem de distância.</p><a className="footer-message" href={getWhatsAppLink("Quero fazer um pedido.")} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Pedir agora</a></div>
        <div className="footer-nav"><div><small>NAVEGUE</small><a href="#cardapio">Cardápio</a><a href="#sobre">Sobre</a><a href="#localizacao">Localização</a></div><div><small>CONTATO</small><a href={STORE.instagram} target="_blank" rel="noreferrer">Instagram</a><a href={getWhatsAppLink("Quero fazer um pedido.")} target="_blank" rel="noreferrer">WhatsApp</a><span>{STORE.address}</span><span>{STORE.hours}</span></div></div>
        <div className="footer-bottom"><span>© 2026 BRASA LANCHES. Todos os direitos reservados.</span><span>Valores e disponibilidade: confirme no WhatsApp.</span></div>
      </footer>

      <a className="floating-whatsapp" href={getWhatsAppLink("Quero fazer um pedido.")} target="_blank" rel="noreferrer" aria-label="Pedir pelo WhatsApp"><MessageCircle size={25} /><span>Pedido rápido</span></a>
    </div>
  );
}

function ArrowUpRightIcon() {
  return <ArrowUpRight size={18} />;
}
