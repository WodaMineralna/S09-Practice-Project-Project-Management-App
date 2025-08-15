export default function LandingPage({ handleClick }) {
  return (
    <>
      <button
        className="block m-auto mt-8 text-6xl text-lime-700 bg-slate-300"
        onClick={handleClick}
      >
        Add a New Project
      </button>
      <p className="m-8 text-2xl text-center text-lime-900">
        [In Construction . . .]
      </p>
    </>
  );
}
