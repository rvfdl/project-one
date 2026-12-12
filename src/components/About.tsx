
import uinicLogo from '../assets/uinic_putih.png'

export default function About() {

  return (
    <section
      id="home"
      className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-r from-[#3D66D2] via-[#071F5D] to-[#831496] px-6 pt-24 pb-12 text-center text-white"
    >
      {/* Logo */}
      <img
        src={uinicLogo}
        alt="Logo UINIC"
        className="mb-6 h-28 w-28 object-contain sm:h-36 sm:w-36"
      />

      {/* Tagline */}
      <p className="mb-4 text-xs font-semibold uppercase tracking-widest sm:text-sm">
        Empowering A Sustainable Digital Ecosystem
      </p>

      {/* Title */}
      <h2 className="text-4xl font-bold sm:text-5xl md:text-6xl">
        Welcome to UINIC 8.0
      </h2>

      {/* Description */}
      <p className="mt-4 max-w-xl text-sm text-white/80 sm:text-base">
        Wadah inovasi, kreativitas, dan kolaborasi
        dalam membangun ekosistem digital berkelanjutan.
      </p>

      {/* Button */}
      <a
        href="#events"
        className="mt-8 rounded-lg bg-black px-6 py-3 font-semibold text-white transition duration-300 hover:bg-white hover:text-black"
      >
        Explore Events
      </a>
    </section>
  )
}