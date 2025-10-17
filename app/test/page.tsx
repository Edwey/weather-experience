export default function TestPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
      <div className="bg-white rounded-3xl p-12 shadow-2xl">
        <h1 className="text-4xl font-black text-gray-800 mb-4">
          ✅ Server is Working!
        </h1>
        <p className="text-gray-600 text-lg">
          If you can see this, Next.js is running correctly.
        </p>
        <div className="mt-6 space-y-2 text-sm text-gray-500">
          <p>• Port: 3000</p>
          <p>• Framework: Next.js 15</p>
          <p>• Status: Running</p>
        </div>
        <a
          href="/"
          className="mt-6 inline-block px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          Go to Main App
        </a>
      </div>
    </div>
  )
}
