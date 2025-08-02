export default function Main() {
  return (
    <main className="container mx-auto flex-1 p-4">
      <div className="bg-white rounded-lg shadow-sm h-96 flex flex-col">
        {/* 메시지 영역 */}
        <div className="flex-1 p-4 overflow-y-auto">
          <div className="space-y-4">
            {/* 봇 메시지 */}
            <div className="flex justify-start">
              <div className="bg-gray-100 rounded-lg px-4 py-2 max-w-xs">
                안녕하세요! 무엇을 도와드릴까요? 🤖
              </div>
            </div>
            
            {/* 사용자 메시지 */}
            <div className="flex justify-end">
              <div className="bg-blue-500 text-white rounded-lg px-4 py-2 max-w-xs">
                안녕하세요! 날씨가 어때요?
              </div>
            </div>
            
            {/* 봇 응답 */}
            <div className="flex justify-start">
              <div className="bg-gray-100 rounded-lg px-4 py-2 max-w-xs">
                오늘은 맑고 화창한 날씨입니다! 🌞
              </div>
            </div>
          </div>
        </div>

        {/* 입력 영역 */}
        <div className="border-t p-4">
          <div className="flex space-x-2">
            <input
              type="text"
              placeholder="메시지를 입력하세요..."
              className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">
              전송
            </button>
          </div>
        </div>
      </div>
    </main>
  );
} 