"use client"
import "../css/App.css"
import Navbar from "../components/Navbar"
import { color, motion } from "framer-motion"

const courses = [
  {
    title: "Fullstack Web Developer",
    description: "Belajar HTML, CSS, JavaScript, React, dan Node.js dari nol.",
    price: "Rp 499.000",
    image: "https://i.ibb.co/k03ZLdw/webdev.jpg",
  },
  {
    title: "Mobile App Developer",
    description: "Kuasai Flutter dan Firebase untuk membuat aplikasi mobile.",
    price: "Rp 599.000",
    image: "https://i.ibb.co/jGq4gkV/flutter.jpg",
  },
  {
    title: "Python Data Science",
    description: "Pelajari analisis data dan machine learning dengan Python.",
    price: "Rp 549.000",
    image: "https://i.ibb.co/KF8xXnZ/datasci.jpg",
  },
]

export default function App() {
  return (
    <div className="App">
      <Navbar />
    <motion.header
  className="hero"
  id="home"
  initial={{ opacity: 0, y: -40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
>
  <p className="hero-tagline">Mulai Dari Nol, Menjadi Pro</p>
  <h1 className="hero-title">
    <span>Bukan Sekedar Kursus,</span> <br />
    Ini Program Mentoring Sesungguhnya
  </h1>
  <p className="hero-subtitle">
    Wujudkan <b>‘Karsa’</b> (Ide) Anda Menjadi <b>‘Karya’</b> (Kode) Nyata.  
    Belajar programming dari nol dengan bimbingan mentor pribadi,  
    kurikulum berbasis proyek, dan komunitas yang saling dukung.
  </p>

  {/* Tombol CTA */}
  <div className="hero-buttons">
    <motion.button
      className="btn-primary"
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
    >
      Lihat Kelas
    </motion.button>
    <motion.button
      className="btn-outline"
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
    >
      Konsultasi Gratis
    </motion.button>
  </div>

  {/* Link kecil */}
  <a href="#kelas" className="hero-link">
    🎓 Lihat jadwal bootcamp terbaru
  </a>

  {/* Statistik */}
  <div className="hero-stats">
    <motion.div
      className="stat"
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
    >
      👨‍💻 1.200+ Siswa Aktif
    </motion.div>
    <motion.div
      className="stat"
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
    >
      🚀 50+ Proyek Nyata
    </motion.div>
    <motion.div
      className="stat"
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
    >
      ⭐ 4.9/5 Rating Mentor
    </motion.div>
  </div>

  {/* Efek gelombang */}
  <div className="wave"></div>
</motion.header>


      <section className="courses" id="courses">
        {courses.map((course, index) => (
          <motion.div
            key={index}
            className="card"
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
          >
            <img src={course.image} alt={course.title} />
            <h3>{course.title}</h3>
            <p>{course.description}</p>
            <span className="price">{course.price}</span>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.9 }} className="buy-btn">
              Daftar Sekarang
            </motion.button>
          </motion.div>
        ))}
      </section>
      <section className="problem-section" id="problem">
  <div className="problem-container">
    <motion.div
      className="problem-image"
      initial={{ opacity: 0, x: -100 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      <img
        src="images/failed_coder.png"
        alt="Orang bingung belajar coding"
      />
    </motion.div>

    <motion.div
      className="problem-content"
      initial={{ opacity: 0, x: 100 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
      viewport={{ once: true }}
    >
      <h2>Kenapa Banyak yang Gagal Jadi Programmer?</h2>
      <ul>
        <motion.li
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
        >
          Materinya berceceran di mana-mana. Tutorial gratis banyak, tapi
          nggak jelas urutannya. Malah makin bingung dan nggak tahu harus
          mulai dari mana.
        </motion.li>
        <motion.li
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          viewport={{ once: true }}
        >
          Mulai ragu sama diri sendiri. “Apa aku cukup pintar buat jadi
          programmer? Apalagi nggak punya background IT. Sering stuck dan
          ngerasa sendirian.”
        </motion.li>
        <motion.li
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          viewport={{ once: true }}
        >
          Bukan cuma yang kuliah IT atau ikut bootcamp mahal yang berhak
          jadi programmer. Semua orang harusnya punya kesempatan belajar
          coding dengan cara yang lengkap, jelas, dan terjangkau.
        </motion.li>
      </ul>
    </motion.div>
  </div>
</section>
{/* Section Tim / Founder */}
<section className="team-section" id="team">
  <motion.h2
    className="team-title"
    initial={{ opacity: 0, y: -30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    viewport={{ once: true }}
  >
    Kenalan dengan Tim di Balik <span>Kodakarsa</span>
  </motion.h2>

  <div className="team-container">
    {[
      {
        name: "Latif Ali Nurjaman",
        role: "Founder & Mentor Utama",
        image: "https://i.ibb.co/5xvJ7HD/founder.jpg",
        desc: "Berpengalaman membimbing siswa dari nol hingga bisa membangun proyek nyata. Fokus pada pembelajaran yang praktikal dan menyenangkan.",
      },
      {
        name: "Dion Ahza Rabbani",
        role: "Co-Founder & Tech Lead",
        image: "images/person/dion.png",
        desc: "Mengawasi kualitas kurikulum dan teknologi. Passionate dalam membangun komunitas belajar yang solid dan kolaboratif.",
      },
     
    ].map((person, index) => (
      <motion.div
        key={index}
        className="team-card"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: index * 0.2 }}
        viewport={{ once: true }}
      >
        <img src={person.image} alt={person.name} className="team-photo" />
        <h3>{person.name}</h3>
        <p className="role">{person.role}</p>
        <p className="desc">{person.desc}</p>
      </motion.div>
    ))}
  </div>
</section>

      <footer className="footer">
        <p>
          © 2025 <span className="brand">Kodakarsa</span> — Kehendak Mencipta Kode.
        </p>
      </footer>
    </div>
  )
}
