export default function MyButton({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="rounded-md bg-blue-400 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
    >
      {children}
    </button>
  )
}