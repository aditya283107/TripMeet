export default function Input({ placeholder }: any) {
  return (
    <input
      placeholder={placeholder}
      className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent"
    />
  );
}