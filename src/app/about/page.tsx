import Layout from '@/components/Layout';

export default function About() {
  return (
    <Layout>
      <div className="container mx-auto p-4">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="text-center py-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              About AI Chatbot 🤖
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Next.js와 OpenAI API를 활용한 현대적인 AI 챗봇 서비스입니다.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <div className="text-3xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold mb-2">빠른 응답</h3>
              <p className="text-gray-600">실시간으로 빠르고 정확한 AI 응답을 제공합니다.</p>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <div className="text-3xl mb-4">🎨</div>
              <h3 className="text-xl font-semibold mb-2">모던 UI</h3>
              <p className="text-gray-600">Tailwind CSS로 구현된 깔끔하고 직관적인 인터페이스.</p>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <div className="text-3xl mb-4">🔒</div>
              <h3 className="text-xl font-semibold mb-2">안전한 대화</h3>
              <p className="text-gray-600">개인정보 보호와 안전한 대화 환경을 제공합니다.</p>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              기술 스택 🛠️
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold mb-3 text-blue-600">Frontend</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Next.js 14 (App Router)</li>
                  <li>• React 18</li>
                  <li>• TypeScript</li>
                  <li>• Tailwind CSS</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-3 text-green-600">AI & Backend</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• OpenAI API</li>
                  <li>• Node.js</li>
                  <li>• Vercel (Deployment)</li>
                  <li>• Git & GitHub</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg shadow-sm p-8 text-white text-center">
            <h2 className="text-2xl font-bold mb-4">연락처 📧</h2>
            <p className="text-lg mb-4">
              궁금한 점이나 제안사항이 있으시면 언제든 연락주세요!
            </p>
            <div className="flex justify-center space-x-4">
              <a href="mailto:contact@aichatbot.com" className="bg-white text-blue-600 px-6 py-2 rounded-lg hover:bg-gray-100 transition-colors">
                이메일 보내기
              </a>
              <a href="https://github.com" className="bg-white text-blue-600 px-6 py-2 rounded-lg hover:bg-gray-100 transition-colors">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}