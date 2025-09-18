import Image from "next/image";

export default function Home() {
  return (
    <main className="w-full h-dvh flex justify-center items-center">
      <section className="bg-white rounded-3xl flex flex-col justify-center items-center shadow-2xl p-4">
        <div className="flex flex-col justify-center items-center">
          <p className="text-primary text-3xl font-bold">Muy Pronto</p>
          <Image 
            src='/LogoLines.png'
            alt="Logo representativo de lines actitud"
            width={400}
            height={600}
          />
        </div>
        <p className="text-gray text-center text-black font-semibold">
          Estamos en construcción pero no te preocupes… lo bueno está por llegar
        </p>
      </section>
    </main>
  );
}
