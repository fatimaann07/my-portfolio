export default function ContactHeader() {
  return (
    <div className="space-y-3">
      <span className="text-xs font-bold tracking-widest text-purple-400 uppercase">
        Get in Touch
      </span>

      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
        Let&apos;s Connect &amp;{" "}
        <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 via-pink-400 to-indigo-400">
          Collaborate.
        </span>
      </h2>

      <p className="text-sm text-slate-400 max-w-xl">
        Have a question, an opportunity, or a project in mind? Reach out
        directly via Email, WhatsApp, or through my professional profiles.
      </p>

      <div className="w-12 h-1 bg-linear-to-r from-purple-500 to-indigo-500 rounded-full mt-3" />
    </div>
  );
}
