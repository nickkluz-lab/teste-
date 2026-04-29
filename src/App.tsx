/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  Clock, 
  Gift, 
  Heart, 
  MessageCircle, 
  PlusCircle, 
  ShieldCheck, 
  Star, 
  Users, 
  ArrowRight,
  ChevronDown,
  Sparkles,
  CreditCard,
  Package,
  Calendar
} from 'lucide-react';
import { useState } from 'react';

// --- Components ---

const PromoBanner = () => {
  const today = new Date();
  const formattedDate = today.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });

  return (
    <div className="bg-accent text-white py-2 px-4 text-center text-[10px] font-bold uppercase tracking-[0.2em] relative z-[60]">
      Oferta válida somente hoje — {formattedDate}
    </div>
  );
};

const Navbar = () => (
  <nav className="bg-white/80 backdrop-blur-md border-b border-accent-border h-16 flex items-center">
    <div className="max-w-7xl mx-auto px-6 w-full flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Heart className="w-6 h-6 text-accent fill-accent" />
        <span className="font-serif font-bold text-xl text-text-dark tracking-tight">Surpresa Perfeita</span>
      </div>
      <a 
        href="#oferta" 
        className="hidden md:block bg-accent hover:bg-accent/90 text-white px-5 py-2 rounded-lg text-sm font-semibold transition-all hover:scale-105"
      >
        Garantir Minha Oferta
      </a>
    </div>
  </nav>
);

const Hero = () => (
  <section className="relative pt-40 pb-20 px-6 overflow-hidden bg-primary-bg">
    <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="inline-block px-4 py-1.5 mb-6 text-[10px] font-bold tracking-widest text-accent uppercase bg-accent-soft rounded border border-accent-border">
          Edição Especial Dia das Mães 2026
        </span>
        <h1 className="font-serif text-5xl md:text-7xl leading-[1.1] text-text-dark mb-6">
          Torne o Dia dela um Momento <span className="italic text-accent">Eterno</span>
        </h1>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <img 
            src="https://i.imgur.com/QvbmuUD.png" 
            alt="Produto Guia Surpresa de Dia das Mães" 
            className="w-full max-w-lg rounded-xl shadow-sm border border-accent-border bg-white p-2"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        <p className="text-lg text-stone-500 mb-8 max-w-xl leading-relaxed">
          Descubra o guia definitivo para surpreender sua mãe com ideias criativas, mensagens que tocam o coração e um passo a passo completo para acertar no presente.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a 
            href="#oferta" 
            className="flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-white px-8 py-4 rounded-lg text-lg font-bold transition-all shadow-lg hover:-translate-y-1"
          >
            Quero Surpreender Minha Mãe <ArrowRight className="w-5 h-5" />
          </a>
          <div className="flex items-center gap-3 px-4">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <img 
                  key={i}
                  src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 10}`} 
                  alt="Avatar" 
                  className="w-10 h-10 rounded-full border-2 border-white"
                  referrerPolicy="no-referrer"
                />
              ))}
            </div>
            <p className="text-sm text-stone-400 font-medium tracking-tight">
              <span className="text-text-dark font-bold">+1.200</span> filhas satisfeitas
            </p>
          </div>
        </div>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="relative"
      >
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-accent-soft rounded-full blur-3xl opacity-60"></div>
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-accent-soft rounded-full blur-3xl opacity-60"></div>
        <div className="relative rounded-2xl overflow-hidden shadow-2xl border-8 border-white/50">
          <img 
            src="https://i.imgur.com/20A9XcB.png" 
            alt="Mãe e filha felizes" 
            className="w-full aspect-[4/3] object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-accent/10"></div>
          <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/95 backdrop-blur-sm rounded-xl border border-accent-border shadow-md">
            <div className="flex items-center gap-1 mb-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="w-3 h-3 text-accent fill-accent" />
              ))}
            </div>
            <p className="text-sm font-serif italic text-text-dark leading-snug">
              "Nunca vi minha mãe tão emocionada! O guia me salvou."
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

const FeatureCard = ({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) => (
  <div className="p-8 bg-white rounded-xl border border-accent-border shadow-sm hover:shadow-md transition-all hover:bg-primary-bg group">
    <div className="w-14 h-14 bg-accent-soft rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-all">
      <Icon className="w-8 h-8 text-accent group-hover:text-white" />
    </div>
    <h3 className="font-serif text-2xl text-text-dark mb-3">{title}</h3>
    <p className="text-stone-500 leading-relaxed text-sm">{desc}</p>
  </div>
);

const Benefits = () => (
  <section className="py-24 px-6 bg-white">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="font-serif text-4xl md:text-5xl text-text-dark mb-4 pb-2 border-b-2 border-accent-soft inline-block px-12">O Que Você Vai Receber</h2>
        <p className="text-lg text-stone-500 max-w-2xl mx-auto mt-4">
          Um material completo desenvolvido para quem quer fugir do óbvio e entregar algo com significado real.
        </p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        <FeatureCard 
          icon={Gift}
          title="Curadoria de Presentes"
          desc="Sugestões separadas por perfil: clássica, moderna, aventureira ou zen. O presente ideal no orçamento certo."
        />
        <FeatureCard 
          icon={MessageCircle}
          title="Mensagens Prontas"
          desc="Copie e cole textos emocionantes para cartões, WhatsApp ou redes sociais que vão arrancar lágrimas de alegria."
        />
        <FeatureCard 
          icon={Calendar}
          title="Roteiros de Experiência"
          desc="Passo a passo para organizar um café da manhã surpresa ou um jantar temático em casa sem estresse."
        />
      </div>

      <div className="mt-16 bg-accent-soft/30 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-10 border border-accent-border">
        <div className="flex-1">
          <h3 className="font-serif text-3xl text-text-dark mb-4">Praticidade & Variedade</h3>
          <ul className="space-y-4 text-sm">
            {[
              "Acesso imediato após o pagamento",
              "Formatos fáceis de ler no celular ou tablet",
              "Checklists práticos para não esquecer nada",
              "Ideias de última hora de extrema qualidade"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-stone-600">
                <div className="w-5 h-5 bg-accent rounded flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-3 h-3 text-white" />
                </div>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="w-full md:w-1/2 flex items-center justify-center">
          <img 
            src="https://i.imgur.com/Jy3fGMK.png" 
            alt="Praticidade e Variedade" 
            className="w-full max-w-lg h-auto rounded-xl shadow-md border border-accent-border bg-white"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </div>
  </section>
);

const WhyUs = () => (
  <section className="py-24 px-6 bg-primary-bg">
    <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
      <div className="flex-1 order-2 lg:order-1">
        <img 
          src="https://i.imgur.com/9Ox2Sor.png" 
          alt="Flores e carinho" 
          className="rounded-2xl shadow-xl border border-accent-border"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="flex-1 order-1 lg:order-2">
        <h2 className="font-serif text-4xl md:text-5xl text-text-dark mb-8">Por que escolher este produto?</h2>
        
        <div className="space-y-8">
          <div className="flex gap-6">
            <div className="w-12 h-12 bg-white rounded-lg border border-accent-border flex items-center justify-center flex-shrink-0 shadow-sm">
              <Clock className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h4 className="font-bold text-text-dark mb-1 uppercase tracking-tighter">Economia de Tempo</h4>
              <p className="text-stone-500 text-sm">Não perca horas em shoppings ou sites sem saber o que comprar. Nós já fizemos a pesquisa por você.</p>
            </div>
          </div>
          
          <div className="flex gap-6">
            <div className="w-12 h-12 bg-white rounded-lg border border-accent-border flex items-center justify-center flex-shrink-0 shadow-sm">
              <Users className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h4 className="font-bold text-text-dark mb-1 uppercase tracking-tighter">Acerto na Escolha</h4>
              <p className="text-stone-500 text-sm">Baseado em pesquisas de satisfação, nossas sugestões são testadas e aprovadas por milhares de mães.</p>
            </div>
          </div>
          
          <div className="flex gap-6">
            <div className="w-12 h-12 bg-white rounded-lg border border-accent-border flex items-center justify-center flex-shrink-0 shadow-sm">
              <Star className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h4 className="font-bold text-text-dark mb-1 uppercase tracking-tighter">Diferencial Único</h4>
              <p className="text-stone-500 text-sm">Fugimos das lojas comuns para focar em experiências e memórias que duram para sempre.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Bonus = () => (
  <section className="py-24 px-6 bg-white overflow-hidden">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <span className="text-accent font-bold uppercase tracking-widest text-[10px] bg-accent-soft px-3 py-1 rounded">Exclusivo para Hoje</span>
        <h2 className="font-serif text-4xl md:text-5xl text-text-dark mt-6 mb-4">Bônus Exclusivos</h2>
        <p className="text-stone-500 text-sm">Se você garantir seu guia agora, leva estes 2 bônus sem custo adicional.</p>
      </div>
      
      <div className="grid md:grid-cols-2 gap-8">
        <div className="group relative bg-primary-bg p-8 rounded-xl border border-accent-border overflow-hidden transition-all hover:shadow-md">
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/50 rounded-bl-full flex items-center justify-center group-hover:bg-accent-soft transition-colors">
            <span className="text-2xl font-serif text-accent opacity-30">01</span>
          </div>
          <div className="mb-8 relative z-10">
            <h3 className="font-serif text-2xl text-text-dark mb-4">Livro de Receitas Afetivas</h3>
            <p className="text-stone-500 text-sm mb-6 leading-relaxed">Receitas simples e clássicas para você cozinhar algo especial junto com ela ou para ela.</p>
            <div className="inline-block px-3 py-1 bg-white border border-accent-border rounded text-accent font-bold text-[10px] uppercase tracking-wider">
              VALOR: R$ 29,90
            </div>
          </div>
          <div className="text-accent font-bold text-lg tracking-tighter">EXTRA GRATUITO</div>
        </div>
        
        <div className="group relative bg-primary-bg p-8 rounded-xl border border-accent-border overflow-hidden transition-all hover:shadow-md">
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/50 rounded-bl-full flex items-center justify-center group-hover:bg-accent-soft transition-colors">
            <span className="text-2xl font-serif text-accent opacity-30">02</span>
          </div>
          <div className="mb-8 relative z-10">
            <h3 className="font-serif text-2xl text-text-dark mb-4">Cartões para Imprimir</h3>
            <p className="text-stone-500 text-sm mb-6 leading-relaxed">10 designs exclusivos e minimalistas de cartões prontos para você imprimir em casa e personalizar.</p>
            <div className="inline-block px-3 py-1 bg-white border border-accent-border rounded text-accent font-bold text-[10px] uppercase tracking-wider">
              VALOR: R$ 19,90
            </div>
          </div>
          <div className="text-accent font-bold text-lg tracking-tighter">EXTRA GRATUITO</div>
        </div>
      </div>
    </div>
  </section>
);

const Offer = () => (
  <section id="oferta" className="py-24 px-6 bg-accent-soft">
    <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-xl overflow-hidden border border-accent-border">
      <div className="p-8 md:p-12 text-center border-b border-accent-border">
        <h2 className="font-serif text-4xl text-text-dark mb-4">Uma oferta pequena para um gesto gigante</h2>
        <p className="text-stone-400 text-base mb-8 uppercase tracking-widest text-[10px] font-bold">Guia Digital PDF + Planilhas</p>
        
        <div className="flex flex-col items-center gap-1 mb-8">
          <span className="text-stone-300 line-through text-lg">De R$ 97,00</span>
          <div className="flex items-baseline gap-2">
            <span className="text-6xl font-bold text-accent">R$ 29,90</span>
          </div>
          <span className="text-accent underline underline-offset-4 text-xs font-bold uppercase tracking-widest italic decoration-accent/20">*Oferta por tempo limitado</span>
        </div>
        
        <a 
          href="#" 
          className="w-full max-w-md mx-auto block py-5 bg-accent hover:bg-accent/95 text-white text-xl font-bold rounded-lg transition-all shadow-md hover:-translate-y-0.5"
        >
          QUERO SURPREENDER MINHA MÃE
        </a>
        
        <div className="mt-8 flex flex-wrap justify-center gap-6 opacity-40">
          <div className="flex items-center gap-2 text-stone-900 text-[10px] font-bold uppercase tracking-widest">
            <ShieldCheck className="w-4 h-4" /> COMPRA SEGURA
          </div>
          <div className="flex items-center gap-2 text-stone-900 text-[10px] font-bold uppercase tracking-widest">
            <CreditCard className="w-4 h-4" /> ACESSO IMEDIATO
          </div>
          <div className="flex items-center gap-2 text-stone-900 text-[10px] font-bold uppercase tracking-widest">
            <Users className="w-4 h-4" /> 1.2k+ ALUNAS
          </div>
        </div>
      </div>
      
      <div className="p-4 bg-accent-soft/30 text-center">
        <div className="flex items-center justify-center gap-2 text-accent text-[10px] font-bold tracking-[0.2em]">
           ACESSO VITALÍCIO • 100% DIGITAL
        </div>
      </div>
    </div>
  </section>
);

const Testimonial = ({ name, role, text, img }: any) => (
  <div className="p-8 bg-white rounded-xl shadow-sm border border-accent-border">
    <div className="flex items-center gap-4 mb-6">
      <img src={img} alt={name} className="w-12 h-12 rounded-full border border-accent-soft" referrerPolicy="no-referrer" />
      <div>
        <h4 className="font-bold text-text-dark text-sm uppercase tracking-tight">{name}</h4>
        <p className="text-[10px] text-accent font-bold uppercase tracking-widest">{role}</p>
      </div>
    </div>
    <p className="text-stone-500 italic text-sm leading-relaxed">"{text}"</p>
    <div className="flex gap-0.5 mt-4">
      {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-3 h-3 text-accent fill-accent" />)}
    </div>
  </div>
);

const Testimonials = () => (
  <section className="py-24 px-6 bg-white">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="font-serif text-4xl md:text-5xl text-text-dark">Histórias de Emoção</h2>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        <Testimonial 
          name="Mariana Silva" 
          role="São Paulo, SP" 
          img="https://api.dicebear.com/7.x/avataaars/svg?seed=Mariana"
          text="Foi a primeira vez que vi minha mãe chorar de alegria com um presente tão simples, mas tão pensado. O guia mudou minha perspectiva."
        />
        <Testimonial 
          name="Beatriz Costa" 
          role="Rio de Janeiro, RJ" 
          img="https://api.dicebear.com/7.x/avataaars/svg?seed=Beatriz"
          text="As mensagens prontas são lindas. Usei uma no cartão e ela disse que foi o texto mais bonito que já recebeu."
        />
        <Testimonial 
          name="Fernanda Oliveira" 
          role="Curitiba, PR" 
          img="https://api.dicebear.com/7.x/avataaars/svg?seed=Fernanda"
          text="O guia é super prático. Consegui organizar tudo em um dia e o presente foi um sucesso total. Recomendo muito!"
        />
      </div>
    </div>
  </section>
);

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-accent-border">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left group"
      >
        <span className="text-base font-bold text-text-dark group-hover:text-accent transition-colors uppercase tracking-tight">{question}</span>
        <PlusCircle className={`w-4 h-4 text-accent/40 transition-transform ${isOpen ? 'rotate-45 text-accent' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-stone-500 text-sm leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => (
  <section className="py-24 px-6 bg-primary-bg">
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="font-serif text-4xl text-text-dark border-b border-accent-border pb-4 inline-block px-12">Perguntas Frequentes</h2>
      </div>
      <div className="space-y-0">
        <FAQItem 
          question="Como recebo o produto?" 
          answer="Acesso imediato via e-mail após a confirmação do pagamento. O material é enviado em formato PDF de alta qualidade." 
        />
        <FAQItem 
          question="É um produto físico?" 
          answer="Não, é um guia 100% digital. Você pode acessar do seu celular, computador ou tablet, e imprimir o que desejar em casa." 
        />
        <FAQItem 
          question="Funciona para qualquer tipo de mãe?" 
          answer="Com certeza. Temos seções específicas para mães tradicionais, modernas, esportistas, e muito mais. Há ideias para todos os estilos." 
        />
        <FAQItem 
          question="Preciso imprimir?" 
          answer="Não é obrigatório. Você pode ler tudo na tela. Fornecemos versões otimizadas tanto para leitura digital quanto para impressão." 
        />
      </div>
    </div>
  </section>
);

const Guarantee = () => (
  <section className="py-24 px-6 bg-white">
    <div className="max-w-5xl mx-auto bg-white rounded-xl p-8 md:p-16 flex flex-col md:flex-row items-center gap-12 text-text-dark border border-accent-border shadow-xl relative overflow-hidden">
      <div className="absolute top-0 left-0 w-2 h-full bg-accent"></div>
      <div className="w-24 h-24 md:w-32 md:h-32 bg-accent rounded-full flex items-center justify-center flex-shrink-0 shadow-lg shadow-accent/20">
        <ShieldCheck className="w-12 h-12 md:w-16 md:h-16 text-white" />
      </div>
      <div>
        <h2 className="font-serif text-2xl md:text-3xl mb-4 uppercase tracking-tighter">Garantia Total de 7 Dias</h2>
        <p className="text-stone-500 text-sm leading-relaxed mb-6">
          Se por qualquer motivo você não achar que o conteúdo é valioso o suficiente, basta nos enviar um e-mail em até 7 dias após a compra e devolveremos 100% do seu dinheiro. Sem perguntas, sem burocracia.
        </p>
        <div className="flex items-center gap-2 text-accent font-bold uppercase tracking-widest text-[10px] bg-accent-soft px-3 py-1 rounded-full inline-flex">
           Garantia de Satisfação ou Reembolso
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-12 bg-primary-bg border-t border-accent-border">
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <Heart className="w-4 h-4 text-accent" />
          <span className="font-serif font-bold text-text-dark tracking-tight">Surpresa Perfeita</span>
        </div>
        <div className="flex gap-8 text-[10px] text-stone-400 font-bold uppercase tracking-widest">
          <a href="#" className="hover:text-accent">Termos de Uso</a>
          <a href="#" className="hover:text-accent">Privacidade</a>
          <a href="#" className="hover:text-accent">Contato</a>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t border-accent-border/50 text-center">
        <p className="text-stone-300 text-[10px] tracking-[0.3em] uppercase">
          &copy; 2026 Guia Surpresa Mãe • Todos os direitos reservados
        </p>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="font-sans antialiased text-text-dark scroll-smooth bg-primary-bg">
      <header className="fixed top-0 left-0 right-0 z-50">
        <PromoBanner />
        <Navbar />
      </header>
      <Hero />
      <Benefits />
      <WhyUs />
      <Bonus />
      <Offer />
      <Testimonials />
      <FAQ />
      <Guarantee />
      <Footer />
      
      {/* Small floating action button */}
      <a 
        href="#oferta" 
        className="fixed bottom-6 right-6 w-14 h-14 bg-accent text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform z-40 border-2 border-white"
      >
        <Gift className="w-6 h-6" />
      </a>
    </div>
  );
}
