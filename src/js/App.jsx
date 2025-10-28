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
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="title"><span className="bukan-sekedar" >Bukan Sekedar kursus</span> <br /> Video Ini Program Mentoring</h1>
        <p className="subtitle">
          Wujudkan 'Karsa' (Ide) Anda Menjadi 'Karya' (Kode) Nyata. Belajar programming dari 0 dengan bimbingan personal
          step-by-step. Kurikulum berbasis proyek, grup kecil intensif, dan jaminan support langsung dari mentor.
        </p>
        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} className="cta">
          Lihat Kelas
        </motion.button>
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
    <div className="problem-image">
      <img
        src="images\failed_coder.png"
        alt="Orang bingung belajar coding"
      />
    </div>

    <div className="problem-content">
      <h2>Kenapa Banyak yang Gagal Jadi Programmer?</h2>
      <ul>
        <li>
          Materinya berceceran di mana-mana. Tutorial gratis banyak, tapi
          nggak jelas urutannya. Malah makin bingung dan nggak tahu harus
          mulai dari mana.
        </li>
        <li>
          Mulai ragu sama diri sendiri. “Apa aku cukup pintar buat jadi
          programmer? Apalagi nggak punya background IT. Sering stuck dan
          ngerasa sendirian.”
        </li>
        <li>
          Bukan cuma yang kuliah IT atau ikut bootcamp mahal yang berhak
          jadi programmer. Semua orang harusnya punya kesempatan belajar
          coding dengan cara yang lengkap, jelas, dan terjangkau.
        </li>
      </ul>
    </div>
  </div>
</section>
<section>
  
</section>

      <footer className="footer">
        <p>
          © 2025 <span className="brand">Kodakarsa</span> — Kehendak Mencipta Kode.
        </p>
      </footer>
    </div>
  )
}
