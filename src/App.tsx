/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  CheckCircle2, 
  ArrowRight, 
  Menu, 
  X, 
  Hammer, 
  PaintBucket, 
  Zap, 
  Layers, 
  Building2, 
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Send
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { cn } from './lib/utils';

// --- Types ---
interface LeadFormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

// --- Constants ---
const WHATSAPP_NUMBER = "5513991470104"; // From the image: (13) 99147-0104
const WHATSAPP_MESSAGE = "Olá, gostaria de solicitar um orçamento para minha obra.";

const SERVICES = [
  {
    id: 'reformas',
    title: 'Reformas em Geral',
    description: 'Transformamos ambientes com projetos completos de reforma, desde a demolição até o acabamento final, garantindo qualidade e cumprimento de prazos.',
    icon: Hammer,
    image: 'input_file_6.png'
  },
  {
    id: 'pintura',
    title: 'Pintura',
    description: 'Serviço especializado em pintura interna e externa, utilizando materiais de alta qualidade para um acabamento impecável e duradouro.',
    icon: PaintBucket,
    image: 'input_file_2.png'
  },
  {
    id: 'eletrica',
    title: 'Elétrica',
    description: 'Instalações, manutenção e adequação de sistemas elétricos residenciais e comerciais, com segurança e eficiência energética.',
    icon: Zap,
    image: 'https://picsum.photos/seed/electricity/800/600'
  },
  {
    id: 'gesso',
    title: 'Gesso',
    description: 'Execução de forros, paredes, sancas e detalhes em gesso, oferecendo um visual moderno e sofisticado para seus ambientes.',
    icon: Layers,
    image: 'input_file_5.png'
  },
  {
    id: 'pre-fabricados',
    title: 'Pré-Fabricados',
    description: 'Construção e montagem de estruturas pré-fabricadas, como muros, lajes e elementos arquitetônicos, com agilidade e redução de custos.',
    icon: Building2,
    image: 'https://picsum.photos/seed/construction/800/600'
  },
  {
    id: 'planos-mensais',
    title: 'Planos Mensais',
    description: 'Manutenção contínua para empresas e residências. Tenha suporte técnico recorrente, praticidade e economia com nossos planos sob medida.',
    icon: CalendarCheck,
    image: 'https://picsum.photos/seed/maintenance/800/600'
  }
];

const PORTFOLIO_IMAGES = [
  '/src/images-portifolio/media6.png',
  '/src/images-portifolio/media7.png',
  '/src/images-portifolio/media8.png',
  '/src/images-portifolio/media9.png',
  'input_file_2.png',
  'input_file_4.png',
  'input_file_5.png',
  'input_file_6.png',
  'input_file_7.png',
  'input_file_9.png',
  'input_file_10.png',
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Serviços', href: '#servicos' },
    { name: 'Sobre Nós', href: '#sobre' },
    { name: 'Portfólio', href: '#portfolio' },
    { name: 'Contato', href: '#contato' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-[#f1c40f] p-1.5 rounded-lg">
            <Zap className="w-6 h-6 text-[#0056b3]" fill="currentColor" />
          </div>
          <span className={cn(
            "font-bold text-xl tracking-tight uppercase",
            isScrolled ? "text-slate-900" : "text-white"
          )}>
            Marques Tobias
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className={cn(
                "text-sm font-medium hover:text-[#f1c40f] transition-colors",
                isScrolled ? "text-slate-600" : "text-white/90"
              )}
            >
              {link.name}
            </a>
          ))}
          <a 
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#f1c40f] text-[#0056b3] px-5 py-2 rounded-full text-sm font-bold hover:bg-[#d4ac0d] transition-all shadow-lg hover:shadow-xl active:scale-95"
          >
            Fale Conosco
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-slate-900"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className={isScrolled ? "text-slate-900" : "text-white"} /> : <Menu className={isScrolled ? "text-slate-900" : "text-white"} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl border-t border-slate-100 p-6 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium text-slate-700 hover:text-[#0056b3]"
              >
                {link.name}
              </a>
            ))}
            <a 
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#0056b3] text-white text-center py-3 rounded-xl font-bold"
            >
              Fale Conosco no WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="input_file_10.png" 
          alt="Obra em andamento"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-900/90" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block bg-[#f1c40f]/20 text-[#f1c40f] border border-[#f1c40f]/30 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-sm">
            Qualidade, Rapidez e Preço Justo
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-[1.1] tracking-tight">
            MANUTENÇÃO E <br />
            <span className="text-[#f1c40f]">REFORMAS</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Soluções completas para sua residência ou empresa em Santos e região. 
            Transformamos seu imóvel com excelência e compromisso.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#contato"
              className="group bg-[#f1c40f] text-[#0056b3] px-8 py-4 rounded-full text-lg font-bold hover:bg-[#d4ac0d] transition-all shadow-xl hover:shadow-[#f1c40f]/20 flex items-center gap-2 active:scale-95"
            >
              PEÇA SEU ORÇAMENTO AGORA
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full text-lg font-bold hover:bg-white/20 transition-all active:scale-95"
            >
              Falar no WhatsApp
            </a>
          </div>
        </motion.div>
      </div>

      {/* Stats or Trust Badges */}
      <div className="absolute bottom-10 left-0 right-0 z-10 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 flex justify-center gap-12">
          {[
            { label: 'Obras Entregues', value: '500+' },
            { label: 'Anos de Experiência', value: '15+' },
            { label: 'Clientes Satisfeitos', value: '100%' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-xs text-slate-400 uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  return (
    <section id="servicos" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-slate-900 mb-4">Nossos Serviços</h2>
          <div className="w-20 h-1.5 bg-[#f1c40f] mx-auto rounded-full mb-6" />
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Oferecemos uma gama completa de serviços para cuidar do seu patrimônio, 
            sempre com foco na durabilidade e estética.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-slate-50 rounded-3xl overflow-hidden border border-slate-100 hover:border-[#0056b3]/20 hover:shadow-2xl hover:shadow-[#0056b3]/5 transition-all duration-500"
            >
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute top-4 left-4 bg-white p-3 rounded-2xl shadow-lg">
                  <service.icon className="w-6 h-6 text-[#0056b3]" />
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-[#0056b3] transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-600 leading-relaxed mb-6">
                  {service.description}
                </p>
                <a 
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=Olá, gostaria de saber mais sobre ${service.title}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#0056b3] font-bold hover:gap-3 transition-all"
                >
                  Saiba Mais <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % PORTFOLIO_IMAGES.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + PORTFOLIO_IMAGES.length) % PORTFOLIO_IMAGES.length);

  return (
    <section id="portfolio" className="py-24 bg-slate-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-4xl font-black mb-4">Portfólio de Obras</h2>
            <div className="w-20 h-1.5 bg-[#f1c40f] rounded-full mb-6" />
            <p className="text-slate-400 max-w-xl text-lg">
              Confira alguns dos nossos trabalhos realizados. Qualidade que você pode ver em cada detalhe.
            </p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={prev}
              className="p-4 rounded-full border border-white/20 hover:bg-white/10 transition-all active:scale-90"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={next}
              className="p-4 rounded-full bg-[#f1c40f] text-[#0056b3] hover:bg-[#d4ac0d] transition-all active:scale-90"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="relative h-[400px] md:h-[600px] rounded-[40px] overflow-hidden shadow-2xl">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentIndex}
              src={PORTFOLIO_IMAGES[currentIndex]}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute bottom-10 left-10">
            <span className="text-sm font-bold uppercase tracking-widest text-[#f1c40f] mb-2 block">Projeto Realizado</span>
            <h3 className="text-3xl font-bold">Acabamento de Alto Padrão</h3>
          </div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="sobre" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-square rounded-[60px] overflow-hidden shadow-2xl relative z-10">
              <img 
                src="https://picsum.photos/seed/team/800/800" 
                alt="Nossa Equipe"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-[#0056b3]/10 rounded-full blur-3xl -z-0" />
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-[#f1c40f]/20 rounded-full blur-3xl -z-0" />
            
            <div className="absolute bottom-10 -right-6 bg-white p-6 rounded-3xl shadow-2xl z-20 hidden md:block border border-slate-100">
              <div className="flex items-center gap-4">
                <div className="bg-green-100 p-3 rounded-2xl">
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                </div>
                <div>
                  <div className="text-2xl font-black text-slate-900">100%</div>
                  <div className="text-xs text-slate-500 uppercase font-bold">Garantia de Qualidade</div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-4xl font-black text-slate-900 mb-6 leading-tight">
              A Marques Tobias Empreiteira é sua parceira de confiança
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Atuamos na região de Santos e São Vicente com compromisso, transparência e excelência. 
              Nosso diferencial está na combinação de qualidade, rapidez na execução e preços justos, 
              sempre adaptados às necessidades e orçamento de cada cliente.
            </p>
            
            <div className="space-y-6 mb-10">
              {[
                'Atendimento em toda a Baixada Santista',
                'Mão de obra especializada e treinada',
                'Uso de materiais de primeira linha',
                'Orçamentos detalhados e sem surpresas',
              ].map((item) => (
                <div key={item} className="flex items-center gap-4">
                  <div className="bg-[#f1c40f]/20 p-1 rounded-full">
                    <CheckCircle2 className="w-5 h-5 text-[#0056b3]" />
                  </div>
                  <span className="font-semibold text-slate-700">{item}</span>
                </div>
              ))}
            </div>

            <a 
              href="#contato"
              className="inline-flex items-center gap-2 bg-[#0056b3] text-white px-8 py-4 rounded-full font-bold hover:bg-[#004494] transition-all shadow-lg hover:shadow-[#0056b3]/20 active:scale-95"
            >
              Conheça Mais Sobre Nós
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const LeadForm = () => {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<LeadFormData>();
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = async (data: LeadFormData) => {
    // Simulating API call
    console.log("Lead captured:", data);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contato" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden border border-slate-100">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Contact Info */}
            <div className="bg-[#0056b3] p-12 text-white relative overflow-hidden">
              <div className="relative z-10">
                <h2 className="text-4xl font-black mb-6">Vamos iniciar seu projeto?</h2>
                <p className="text-blue-100 mb-12 text-lg">
                  Preencha o formulário ou entre em contato pelos nossos canais oficiais. 
                  Retornamos em até 24 horas.
                </p>

                <div className="space-y-8">
                  <div className="flex items-start gap-5">
                    <div className="bg-white/10 p-3 rounded-2xl">
                      <Phone className="w-6 h-6 text-[#f1c40f]" />
                    </div>
                    <div>
                      <div className="text-sm text-blue-200 font-bold uppercase tracking-widest mb-1">Telefone / WhatsApp</div>
                      <div className="text-xl font-bold">(13) 99147-0104</div>
                      <div className="text-xl font-bold">(13) 98876-8395</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-5">
                    <div className="bg-white/10 p-3 rounded-2xl">
                      <Mail className="w-6 h-6 text-[#f1c40f]" />
                    </div>
                    <div>
                      <div className="text-sm text-blue-200 font-bold uppercase tracking-widest mb-1">E-mail</div>
                      <div className="text-xl font-bold">contato@marquestobias.com.br</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-5">
                    <div className="bg-white/10 p-3 rounded-2xl">
                      <MapPin className="w-6 h-6 text-[#f1c40f]" />
                    </div>
                    <div>
                      <div className="text-sm text-blue-200 font-bold uppercase tracking-widest mb-1">Localização</div>
                      <div className="text-xl font-bold">Santos e São Vicente - SP</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative circles */}
              <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-white/5 rounded-full" />
              <div className="absolute -top-20 -left-20 w-60 h-60 bg-white/5 rounded-full" />
            </div>

            {/* Form */}
            <div className="p-12">
              {submitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center"
                >
                  <div className="bg-green-100 p-6 rounded-full mb-6">
                    <CheckCircle2 className="w-16 h-16 text-green-600" />
                  </div>
                  <h3 className="text-3xl font-black text-slate-900 mb-4">Mensagem Enviada!</h3>
                  <p className="text-slate-600 text-lg">
                    Obrigado pelo contato. Nossa equipe entrará em contato com você em breve.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Nome Completo</label>
                      <input 
                        {...register("name", { required: "Nome é obrigatório" })}
                        placeholder="Ex: João Silva"
                        className={cn(
                          "w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-[#0056b3] focus:ring-4 focus:ring-[#0056b3]/5 outline-none transition-all",
                          errors.name && "border-red-500 focus:ring-red-500/5"
                        )}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">WhatsApp</label>
                      <input 
                        {...register("phone", { required: "WhatsApp é obrigatório" })}
                        placeholder="(13) 99999-9999"
                        className={cn(
                          "w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-[#0056b3] focus:ring-4 focus:ring-[#0056b3]/5 outline-none transition-all",
                          errors.phone && "border-red-500 focus:ring-red-500/5"
                        )}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">E-mail</label>
                    <input 
                      {...register("email", { 
                        required: "E-mail é obrigatório",
                        pattern: { value: /^\S+@\S+$/i, message: "E-mail inválido" }
                      })}
                      placeholder="seu@email.com"
                      className={cn(
                        "w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-[#0056b3] focus:ring-4 focus:ring-[#0056b3]/5 outline-none transition-all",
                        errors.email && "border-red-500 focus:ring-red-500/5"
                      )}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Serviço de Interesse</label>
                    <select 
                      {...register("service", { required: "Selecione um serviço" })}
                      className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-[#0056b3] focus:ring-4 focus:ring-[#0056b3]/5 outline-none transition-all appearance-none"
                    >
                      <option value="">Selecione...</option>
                      {SERVICES.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}
                      <option value="Outro">Outro</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Mensagem (Opcional)</label>
                    <textarea 
                      {...register("message")}
                      placeholder="Conte-nos um pouco sobre sua necessidade..."
                      rows={4}
                      className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-[#0056b3] focus:ring-4 focus:ring-[#0056b3]/5 outline-none transition-all resize-none"
                    />
                  </div>

                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#0056b3] text-white py-5 rounded-2xl font-black text-lg hover:bg-[#004494] transition-all shadow-xl hover:shadow-[#0056b3]/20 flex items-center justify-center gap-3 disabled:opacity-70 active:scale-[0.98]"
                  >
                    {isSubmitting ? "Enviando..." : (
                      <>
                        SOLICITAR ORÇAMENTO GRÁTIS
                        <Send className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-[#f1c40f] p-1.5 rounded-lg">
                <Zap className="w-6 h-6 text-[#0056b3]" fill="currentColor" />
              </div>
              <span className="font-bold text-2xl tracking-tight uppercase">Marques Tobias</span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Especialistas em transformar sonhos em realidade através de obras e reformas de alta qualidade. 
              Sua satisfação é nossa maior obra.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Links Rápidos</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#servicos" className="hover:text-[#f1c40f] transition-colors">Nossos Serviços</a></li>
              <li><a href="#sobre" className="hover:text-[#f1c40f] transition-colors">Sobre Nós</a></li>
              <li><a href="#portfolio" className="hover:text-[#f1c40f] transition-colors">Portfólio</a></li>
              <li><a href="#contato" className="hover:text-[#f1c40f] transition-colors">Contato</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Serviços</h4>
            <ul className="space-y-4 text-slate-400">
              {SERVICES.slice(0, 4).map(s => (
                <li key={s.id}><a href="#servicos" className="hover:text-[#f1c40f] transition-colors">{s.title}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Atendimento</h4>
            <p className="text-slate-400 mb-4">Segunda à Sexta: 08h às 18h</p>
            <p className="text-slate-400 mb-6">Sábado: 08h às 12h</p>
            <div className="flex gap-4">
              {/* Social placeholders */}
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#f1c40f] hover:text-[#0056b3] transition-all cursor-pointer">
                <Phone className="w-5 h-5" />
              </div>
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#f1c40f] hover:text-[#0056b3] transition-all cursor-pointer">
                <Mail className="w-5 h-5" />
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <p>© 2026 Marques Tobias Empreiteira. Todos os direitos reservados.</p>
          <p>Desenvolvido com foco em resultados.</p>
        </div>
      </div>
    </footer>
  );
};

const FloatingWhatsApp = () => {
  return (
    <motion.a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl shadow-green-500/20 flex items-center justify-center group"
    >
      <div className="absolute right-full mr-4 bg-white text-slate-900 px-4 py-2 rounded-xl shadow-xl font-bold text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        Fale conosco agora!
      </div>
      <svg 
        viewBox="0 0 24 24" 
        className="w-8 h-8 fill-current"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .004 5.412.001 12.048c0 2.123.554 4.197 1.606 6.034L0 24l6.117-1.605a11.803 11.803 0 005.925 1.586h.005c6.631 0 12.046-5.411 12.048-12.047a11.851 11.851 0 00-3.459-8.501" />
      </svg>
    </motion.a>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-[#f1c40f] selection:text-[#0056b3]">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Portfolio />
        <LeadForm />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
