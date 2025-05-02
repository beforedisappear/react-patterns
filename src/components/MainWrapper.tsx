export default function MainWrapper({children}: {children: React.ReactNode}) {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mb-8">
        {children}
      </div>
    </div>
  )
}