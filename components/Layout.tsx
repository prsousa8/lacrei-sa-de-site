
import React, { useState } from 'react';
import { Menu, X, Heart, User, Search, MapPin, ChevronRight, Github, Instagram, Linkedin } from 'lucide-react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="bg-purple-600 p-2 rounded-lg">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-slate-900">
                Lacrei <span className="text-purple-600">Saúde</span>
              </span>
            </div>

            {/* Desktop Menu */}
            <nav className="hidden md:flex items-center gap-8">
              <a href="#" className="text-slate-600 hover:text-purple-600 font-medium transition-colors">Para Você</a>
              <a href="#" className="text-slate-600 hover:text-purple-600 font-medium transition-colors">Para Profissionais</a>
              <a href="#" className="text-slate-600 hover:text-purple-600 font-medium transition-colors">Quem Somos</a>
              <a href="#" className="text-slate-600 hover:text-purple-600 font-medium transition-colors">Blog</a>
              <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2.5 rounded-full font-semibold transition-all hover:shadow-lg active:scale-95">
                Entrar
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-slate-600">
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 py-4 px-6 absolute w-full shadow-xl">
            <div className="flex flex-col gap-4">
              <a href="#" className="text-lg font-medium text-slate-700">Para Você</a>
              <a href="#" className="text-lg font-medium text-slate-700">Para Profissionais</a>
              <a href="#" className="text-lg font-medium text-slate-700">Quem Somos</a>
              <button className="bg-purple-600 text-white px-6 py-3 rounded-full font-semibold w-full mt-2">
                Entrar
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <Heart className="w-6 h-6 text-purple-400" />
                <span className="text-2xl font-bold tracking-tight text-white">
                  Lacrei <span className="text-purple-400">Saúde</span>
                </span>
              </div>
              <p className="text-slate-400 mb-6">
                A ponte para um atendimento de saúde seguro, inclusivo e sem preconceitos para a comunidade LGBTQIAPN+.
              </p>
              <div className="flex gap-4">
                <a href="#" className="hover:text-purple-400 transition-colors"><Instagram className="w-5 h-5" /></a>
                <a href="#" className="hover:text-purple-400 transition-colors"><Linkedin className="w-5 h-5" /></a>
                <a href="#" className="hover:text-purple-400 transition-colors"><Github className="w-5 h-5" /></a>
              </div>
            </div>

            <div>
              <h3 className="text-white font-bold mb-6">Lacrei Saúde</h3>
              <ul className="space-y-4">
                <li><a href="#" className="hover:text-white transition-colors">Quem Somos</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Nossa Missão</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Impacto Social</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Carreiras</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold mb-6">Serviços</h3>
              <ul className="space-y-4">
                <li><a href="#" className="hover:text-white transition-colors">Buscar Profissional</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Para Profissionais</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Para Empresas</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Direitos da Saúde</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold mb-6">Suporte</h3>
              <ul className="space-y-4">
                <li><a href="#" className="hover:text-white transition-colors">Central de Ajuda</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contato</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Termos de Uso</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacidade</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-16 pt-8 text-center text-sm text-slate-500">
            © {new Date().getFullYear()} Lacrei Saúde. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
