import SlidingPuzzle from "./components/SlidingPuzzle";

export default function Page() {
  return (
    <main className="min-h-screen p-6 flex items-center justify-center">
      {/* You can pass an initial imageSrc or just upload at runtime */}
      <SlidingPuzzle size={3} />
    </main>
  );
}
