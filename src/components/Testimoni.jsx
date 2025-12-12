import React from "react";
import fototesti from "../assets/foto_testi.png";

export default function Testimonial() {
    return (
        <section id="Testimonials" className="py-10 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

                {/* CARD 1 */}
                <div className="bg-blue-50 rounded-2xl p-5 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition">
                    <div className="flex items-center space-x-3 mb-3">
                        <img 
                            src={fototesti}
                            alt="foto_testi"
                            className="w-12 h-12 rounded-full object-cover ring-2 ring-blue-300"
                        />
                        <div>
                            <h3 className="text-lg font-semibold text-blue-700">Raka Putra</h3>
                            <p className="text-blue-500 text-sm">Mahasiswa Teknik Informatika</p>
                        </div>
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed">
                        Program ini membantu saya memperluas cara berpikir dan memahami bagaimana ide bisa dikembangkan secara sistematis.
                    </p>
                </div>

                {/* CARD 2 */}
                <div className="bg-green-50 rounded-2xl p-5 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition">
                    <div className="flex items-center space-x-3 mb-3">
                        <img 
                            src={fototesti}
                            alt="foto_testi"
                            className="w-12 h-12 rounded-full object-cover ring-2 ring-green-300"
                        />
                        <div>
                            <h3 className="text-lg font-semibold text-green-700">Aulia Khairunnisa</h3>
                            <p className="text-green-500 text-sm">Mahasiswa Psikologi</p>
                        </div>
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed">
                        Suasananya suportif banget. Saya bisa berekspresi tanpa takut salah dan selalu dapat feedback yang membangun.
                    </p>
                </div>

                {/* CARD 3 */}
                <div className="bg-yellow-50 rounded-2xl p-5 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition">
                    <div className="flex items-center space-x-3 mb-3">
                        <img 
                            src={fototesti}
                            alt="foto_testi"
                            className="w-12 h-12 rounded-full object-cover ring-2 ring-yellow-300"
                        />
                        <div>
                            <h3 className="text-lg font-semibold text-yellow-700">Fahri Pratama</h3>
                            <p className="text-yellow-600 text-sm">Mahasiswa Ilmu Komunikasi</p>
                        </div>
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed">
                        Cara kolaborasi di sini bikin saya lebih percaya diri untuk bekerja dalam tim dan mengambil peran penting.
                    </p>
                </div>

                {/* CARD 4 */}
                <div className="bg-pink-50 rounded-2xl p-5 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition">
                    <div className="flex items-center space-x-3 mb-3">
                        <img 
                            src={fototesti}
                            alt="foto_testi"
                            className="w-12 h-12 rounded-full object-cover ring-2 ring-pink-300"
                        />
                        <div>
                            <h3 className="text-lg font-semibold text-pink-700">Nadia Putri</h3>
                            <p className="text-pink-600 text-sm">Mahasiswa Desain Grafis</p>
                        </div>
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed">
                        Mentoringnya sangat membantu. Saya bisa mendapatkan arahan langsung dari praktisi yang sudah berpengalaman.
                    </p>
                </div>

                {/* CARD 5 */}
                <div className="bg-purple-50 rounded-2xl p-5 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition">
                    <div className="flex items-center space-x-3 mb-3">
                        <img 
                            src={fototesti}
                            alt="foto_testi"
                            className="w-12 h-12 rounded-full object-cover ring-2 ring-purple-300"
                        />
                        <div>
                            <h3 className="text-lg font-semibold text-purple-700">Kevin Hartanto</h3>
                            <p className="text-purple-500 text-sm">Mahasiswa Manajemen Bisnis</p>
                        </div>
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed">
                        Lingkungannya produktif dan menyenangkan. Saya jadi terbiasa berpikir kreatif sekaligus strategis.
                    </p>
                </div>

                {/* CARD 6 */}
                <div className="bg-red-50 rounded-2xl p-5 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition">
                    <div className="flex items-center space-x-3 mb-3">
                        <img 
                            src={fototesti}
                            alt="foto_testi"
                            className="w-12 h-12 rounded-full object-cover ring-2 ring-red-300"
                        />
                        <div>
                            <h3 className="text-lg font-semibold text-red-700">Salsabila Nuraini</h3>
                            <p className="text-red-500 text-sm">Mahasiswa Teknik Industri</p>
                        </div>
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed">
                        Saya suka bagaimana setiap pertemuan selalu memberikan wawasan baru dan pengalaman yang relevan dengan dunia kerja.
                    </p>
                </div>

            </div>
        </section>
    );
}
