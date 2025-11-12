"use client"

import { useState } from 'react'
import { 
  Dumbbell, 
  Apple, 
  Target, 
  Clock, 
  Users, 
  Star, 
  ArrowRight, 
  CheckCircle,
  Play,
  Calendar,
  TrendingUp,
  Heart,
  Zap,
  Award,
  Menu,
  X
} from 'lucide-react'

export default function FitnessHub() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('dietas')

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  const dietTips = [
    {
      title: "Hidratação Inteligente",
      description: "Beba água antes das refeições para aumentar a saciedade e acelerar o metabolismo.",
      icon: <Target className="w-6 h-6" />
    },
    {
      title: "Proteína em Cada Refeição",
      description: "Inclua proteína magra para manter a massa muscular durante o emagrecimento.",
      icon: <Apple className="w-6 h-6" />
    },
    {
      title: "Jejum Intermitente",
      description: "Pratique janelas de alimentação de 8h para otimizar a queima de gordura.",
      icon: <Clock className="w-6 h-6" />
    },
    {
      title: "Carboidratos Estratégicos",
      description: "Consuma carboidratos complexos no pré-treino para máxima performance.",
      icon: <Zap className="w-6 h-6" />
    }
  ]

  const workoutRoutines = [
    {
      title: "HIIT Queima Gordura",
      duration: "20 min",
      level: "Intermediário",
      exercises: ["Burpees", "Mountain Climbers", "Jump Squats", "High Knees"],
      calories: "300-400 cal"
    },
    {
      title: "Força Upper Body",
      duration: "45 min",
      level: "Avançado",
      exercises: ["Flexões", "Pull-ups", "Dips", "Pike Push-ups"],
      calories: "250-350 cal"
    },
    {
      title: "Core & Abdômen",
      duration: "15 min",
      level: "Iniciante",
      exercises: ["Prancha", "Bicycle Crunches", "Russian Twists", "Dead Bug"],
      calories: "150-200 cal"
    },
    {
      title: "Lower Body Power",
      duration: "35 min",
      level: "Intermediário",
      exercises: ["Agachamentos", "Lunges", "Glute Bridge", "Calf Raises"],
      calories: "280-380 cal"
    }
  ]

  const testimonials = [
    {
      name: "Maria Silva",
      result: "-15kg em 3 meses",
      text: "Transformei minha vida completamente! Os treinos são desafiadores mas eficazes.",
      rating: 5
    },
    {
      name: "João Santos",
      result: "-22kg em 6 meses",
      text: "Nunca pensei que conseguiria. O suporte nutricional fez toda a diferença!",
      rating: 5
    },
    {
      name: "Ana Costa",
      result: "-8kg em 2 meses",
      text: "Programa completo e fácil de seguir. Recomendo para todos!",
      rating: 5
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-emerald-500 to-teal-600 p-2 rounded-xl">
                <Dumbbell className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                FitLife Pro
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#inicio" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">
                Início
              </a>
              <a href="#dietas" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">
                Dietas
              </a>
              <a href="#treinos" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">
                Treinos
              </a>
              <a href="#resultados" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">
                Resultados
              </a>
            </nav>

            {/* Mobile menu button */}
            <button
              onClick={toggleMenu}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-200">
              <nav className="flex flex-col space-y-2">
                <a href="#inicio" className="px-4 py-2 text-gray-700 hover:text-emerald-600 hover:bg-gray-50 rounded-lg transition-colors">
                  Início
                </a>
                <a href="#dietas" className="px-4 py-2 text-gray-700 hover:text-emerald-600 hover:bg-gray-50 rounded-lg transition-colors">
                  Dietas
                </a>
                <a href="#treinos" className="px-4 py-2 text-gray-700 hover:text-emerald-600 hover:bg-gray-50 rounded-lg transition-colors">
                  Treinos
                </a>
                <a href="#resultados" className="px-4 py-2 text-gray-700 hover:text-emerald-600 hover:bg-gray-50 rounded-lg transition-colors">
                  Resultados
                </a>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/10 to-teal-600/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-gray-900 mb-6">
              Transforme Seu
              <span className="block bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Corpo e Mente
              </span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Programa completo de emagrecimento com dietas personalizadas, treinos eficazes 
              e acompanhamento profissional para resultados reais.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <button 
                onClick={() => window.open('https://pay.hotmart.com/exemplo-pagamento', '_blank')}
                className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center space-x-2"
              >
                <span>Começar Agora</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="border-2 border-emerald-500 text-emerald-600 px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-emerald-50 transition-all duration-300 flex items-center space-x-2">
                <Play className="w-5 h-5" />
                <span>Ver Demonstração</span>
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-600 mb-2">10k+</div>
                <div className="text-gray-600">Pessoas Transformadas</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-600 mb-2">95%</div>
                <div className="text-gray-600">Taxa de Sucesso</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-600 mb-2">-15kg</div>
                <div className="text-gray-600">Média de Perda</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-600 mb-2">30 dias</div>
                <div className="text-gray-600">Primeiros Resultados</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Tabs */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Seu Programa Completo
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Combinamos ciência nutricional e treinos eficazes para resultados sustentáveis
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="flex flex-col sm:flex-row justify-center mb-12 bg-gray-100 rounded-2xl p-2 max-w-md mx-auto">
            <button
              onClick={() => setActiveTab('dietas')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex-1 ${
                activeTab === 'dietas'
                  ? 'bg-white text-emerald-600 shadow-md'
                  : 'text-gray-600 hover:text-emerald-600'
              }`}
            >
              Dietas
            </button>
            <button
              onClick={() => setActiveTab('treinos')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex-1 ${
                activeTab === 'treinos'
                  ? 'bg-white text-emerald-600 shadow-md'
                  : 'text-gray-600 hover:text-emerald-600'
              }`}
            >
              Treinos
            </button>
          </div>

          {/* Diet Tips */}
          {activeTab === 'dietas' && (
            <div id="dietas" className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {dietTips.map((tip, index) => (
                <div key={index} className="bg-gradient-to-br from-white to-emerald-50 p-6 rounded-2xl border border-emerald-100 hover:shadow-xl transition-all duration-300 hover:scale-105">
                  <div className="bg-gradient-to-r from-emerald-500 to-teal-600 w-12 h-12 rounded-xl flex items-center justify-center text-white mb-4">
                    {tip.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{tip.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{tip.description}</p>
                </div>
              ))}
            </div>
          )}

          {/* Workout Routines */}
          {activeTab === 'treinos' && (
            <div id="treinos" className="grid md:grid-cols-2 gap-8">
              {workoutRoutines.map((routine, index) => (
                <div key={index} className="bg-gradient-to-br from-white to-teal-50 p-6 rounded-2xl border border-teal-100 hover:shadow-xl transition-all duration-300">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold text-gray-900">{routine.title}</h3>
                    <span className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {routine.level}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-4 mb-4 text-gray-600">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{routine.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <TrendingUp className="w-4 h-4" />
                      <span>{routine.calories}</span>
                    </div>
                  </div>

                  <div className="space-y-2 mb-6">
                    {routine.exercises.map((exercise, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-emerald-500" />
                        <span className="text-gray-700">{exercise}</span>
                      </div>
                    ))}
                  </div>

                  <button className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2">
                    <Play className="w-4 h-4" />
                    <span>Iniciar Treino</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Testimonials */}
      <section id="resultados" className="py-20 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Resultados Reais
            </h2>
            <p className="text-xl text-gray-600">
              Veja as transformações incríveis de nossos alunos
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                <div className="border-t pt-4">
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-emerald-600 font-bold">{testimonial.result}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-emerald-600 to-teal-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 sm:p-12">
            <Award className="w-16 h-16 text-white mx-auto mb-6" />
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Pronto Para Sua Transformação?
            </h2>
            <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
              Junte-se a milhares de pessoas que já transformaram suas vidas. 
              Programa completo com garantia de 30 dias.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <div className="flex items-center space-x-2 text-emerald-100">
                <CheckCircle className="w-5 h-5" />
                <span>Dietas Personalizadas</span>
              </div>
              <div className="flex items-center space-x-2 text-emerald-100">
                <CheckCircle className="w-5 h-5" />
                <span>Treinos Eficazes</span>
              </div>
              <div className="flex items-center space-x-2 text-emerald-100">
                <CheckCircle className="w-5 h-5" />
                <span>Suporte 24/7</span>
              </div>
            </div>

            <button 
              onClick={() => window.open('https://pay.hotmart.com/exemplo-pagamento', '_blank')}
              className="bg-white text-emerald-600 px-8 py-4 rounded-2xl font-bold text-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center space-x-2 mx-auto"
            >
              <Heart className="w-6 h-6" />
              <span>Começar Minha Transformação</span>
              <ArrowRight className="w-6 h-6" />
            </button>
            
            <p className="text-emerald-100 mt-4 text-sm">
              💳 Pagamento 100% seguro • 🔒 Garantia de 30 dias • ⭐ Suporte premium
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="bg-gradient-to-r from-emerald-500 to-teal-600 p-2 rounded-xl">
                  <Dumbbell className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold">FitLife Pro</span>
              </div>
              <p className="text-gray-400">
                Transformando vidas através da alimentação saudável e exercícios eficazes.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Programa</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#dietas" className="hover:text-emerald-400 transition-colors">Dietas</a></li>
                <li><a href="#treinos" className="hover:text-emerald-400 transition-colors">Treinos</a></li>
                <li><a href="#resultados" className="hover:text-emerald-400 transition-colors">Resultados</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Suporte</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-emerald-400 transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Contato</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Garantia</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Termos de Uso</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Privacidade</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Cookies</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 FitLife Pro. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}