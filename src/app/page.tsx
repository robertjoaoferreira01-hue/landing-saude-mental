import React from 'react';
import { Brain, Heart, Moon, Zap, Star, CheckCircle } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-2">
              <Brain className="h-8 w-8 text-blue-600" />
              <span className="text-2xl font-bold text-gray-900">MindCalm</span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#features" className="text-gray-600 hover:text-blue-600 transition-colors">Recursos</a>
              <a href="#how-it-works" className="text-gray-600 hover:text-blue-600 transition-colors">Como Funciona</a>
              <a href="#testimonials" className="text-gray-600 hover:text-blue-600 transition-colors">Depoimentos</a>
            </nav>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition-colors">
              Baixar App
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Encontre Sua <span className="text-blue-600">Paz Interior</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Você não está sozinho nessa jornada. Nosso app foi criado para ajudar pessoas como você a conquistarem calma, foco e um sono reparador, mesmo nos dias mais desafiadores.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg">
              Comece Sua Jornada Hoje
            </button>
            <button className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-50 transition-colors">
              Saiba Mais
            </button>
          </div>
        </div>
      </section>

      {/* Problems Section */}
      <section className="py-16 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Entendemos Suas Lutas</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Milhões de pessoas enfrentam os mesmos desafios que você. Estamos aqui para oferecer uma mão amiga.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-lg bg-white shadow-sm">
              <Heart className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Ansiedade Constante</h3>
              <p className="text-gray-600">Sinta-se sobrecarregado por pensamentos incessantes? Nós ajudamos a acalmar sua mente.</p>
            </div>
            <div className="text-center p-6 rounded-lg bg-white shadow-sm">
              <Moon className="h-12 w-12 text-indigo-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Dificuldade para Dormir</h3>
              <p className="text-gray-600">Noites insones afetando seu dia? Descubra técnicas comprovadas para um sono profundo.</p>
            </div>
            <div className="text-center p-6 rounded-lg bg-white shadow-sm">
              <Zap className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Falta de Concentração</h3>
              <p className="text-gray-600">Lute para se focar nas tarefas? Aprenda a treinar sua mente para maior produtividade.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Como Funciona</h2>
            <p className="text-lg text-gray-600">Uma abordagem simples e eficaz para transformar sua saúde mental.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Avaliação Personalizada</h3>
              <p className="text-gray-600">Comece com uma avaliação rápida para entender suas necessidades únicas.</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">2</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Exercícios Diários</h3>
              <p className="text-gray-600">Receba exercícios personalizados de meditação, respiração e mindfulness.</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">3</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Acompanhamento Contínuo</h3>
              <p className="text-gray-600">Monitore seu progresso e ajuste seu plano conforme você evolui.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="features" className="py-16 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Por Que Escolher MindCalm?</h2>
            <p className="text-lg text-gray-600">Baseado em ciência e desenvolvido com carinho para você.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex items-start space-x-4">
              <CheckCircle className="h-6 w-6 text-green-500 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Técnicas Comprovadas</h3>
                <p className="text-gray-600">Exercícios baseados em terapia cognitivo-comportamental e mindfulness, apoiados por estudos científicos.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <CheckCircle className="h-6 w-6 text-green-500 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Personalização Inteligente</h3>
                <p className="text-gray-600">O app se adapta ao seu ritmo e necessidades, garantindo uma experiência única e eficaz.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <CheckCircle className="h-6 w-6 text-green-500 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Suporte 24/7</h3>
                <p className="text-gray-600">Acesso a recursos sempre que precisar, sem julgamentos ou pressões.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <CheckCircle className="h-6 w-6 text-green-500 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Comunidade de Apoio</h3>
                <p className="text-gray-600">Conecte-se com outros usuários em um espaço seguro e acolhedor para compartilhar experiências.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Histórias Reais de Transformação</h2>
            <p className="text-lg text-gray-600">Veja como MindCalm mudou vidas.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  <Star className="h-5 w-5" />
                  <Star className="h-5 w-5" />
                  <Star className="h-5 w-5" />
                  <Star className="h-5 w-5" />
                  <Star className="h-5 w-5" />
                </div>
              </div>
              <p className="text-gray-600 mb-4">"MindCalm me ajudou a dormir melhor pela primeira vez em anos. Sinto-me mais calmo e focado no trabalho."</p>
              <p className="font-semibold text-gray-900">- Maria S., 34 anos</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  <Star className="h-5 w-5" />
                  <Star className="h-5 w-5" />
                  <Star className="h-5 w-5" />
                  <Star className="h-5 w-5" />
                  <Star className="h-5 w-5" />
                </div>
              </div>
              <p className="text-gray-600 mb-4">"Os exercícios diários me deram ferramentas reais para lidar com minha ansiedade. Recomendo para todos."</p>
              <p className="font-semibold text-gray-900">- João P., 28 anos</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  <Star className="h-5 w-5" />
                  <Star className="h-5 w-5" />
                  <Star className="h-5 w-5" />
                  <Star className="h-5 w-5" />
                  <Star className="h-5 w-5" />
                </div>
              </div>
              <p className="text-gray-600 mb-4">"Finalmente consegui me concentrar nos estudos. MindCalm é um divisor de águas na minha rotina."</p>
              <p className="font-semibold text-gray-900">- Ana L., 22 anos</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">Pronto para Transformar Sua Vida?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Junte-se a milhares de pessoas que já encontraram paz e equilíbrio com MindCalm. Baixe agora e dê o primeiro passo.
          </p>
          <button className="bg-white text-blue-600 px-10 py-4 rounded-full text-xl font-semibold hover:bg-gray-100 transition-colors shadow-lg">
            Baixar MindCalm Gratuitamente
          </button>
          <p className="text-blue-200 mt-4">Sem compromisso. Cancele a qualquer momento.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Brain className="h-6 w-6 text-blue-400" />
                <span className="text-xl font-bold">MindCalm</span>
              </div>
              <p className="text-gray-400">Sua jornada para uma mente mais saudável começa aqui.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Produto</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Recursos</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Preços</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Suporte</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Empresa</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Sobre Nós</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Carreiras</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Privacidade</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Termos</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contato</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 MindCalm. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}