import React from "react";

import calendarIcon from "../assets/Calender.png";
import clockIcon from "../assets/Clock.png";
import talkIcon from "../assets/CareerTalks.png";
import bookIcon from "../assets/ExtraClasses.png";
import codeIcon from "../assets/ProjectGroup.png";
import mentorIcon from "../assets/Mentoring.png";

export default function ScheduleSection() {
  return (
    <section className="w-full flex flex-col items-center py-16 px-4 bg-gradient-to-b from-gray-50 to-white">
      <h2 className="text-3xl font-semibold text-center mb-2 text-gray-900">
        Jadwal & <span className="text-indigo-800">Program Kegiatan</span>
      </h2>

      <p className="text-gray-600 text-center max-w-xl mb-12 leading-relaxed">
        Program terstruktur yang dirancang untuk mengoptimalkan pembelajaran
        dan pengembangan skill setiap Sabtu
      </p>

      {/* Card Jadwal */}
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl p-10 border border-indigo-100">
        <div className="flex items-center justify-center gap-3 mb-10">
          <img src={calendarIcon} alt="Calendar" className="w-7 h-7" />
          <p className="text-lg font-semibold text-indigo-700 tracking-wide">
            Setiap Sabtu
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Sesi Pagi */}
          <div className="p-6 rounded-xl shadow-md bg-gradient-to-r from-yellow-100 to-green-100 border-l-4 border-indigo-600 hover:shadow-lg transition">
            <div className="flex items-center gap-4">
              <img src={clockIcon} alt="Clock" className="w-10 h-10" />
              <div>
                <h3 className="font-bold text-lg text-gray-900 mb-1">Sesi Pagi</h3>
                <p className="text-blue-700 font-semibold">09.00 - 12.00 WIB</p>
                <p className="text-gray-700 text-sm mt-1 leading-relaxed">
                  Workshop, Career Talks, dan Extra Classes Intensif
                </p>
              </div>
            </div>
          </div>

          {/* Sesi Sore */}
          <div className="p-6 rounded-xl shadow-md bg-gradient-to-r from-green-100 to-yellow-100 border-l-4 border-indigo-600 hover:shadow-lg transition">
            <div className="flex items-center gap-4">
              <img src={clockIcon} alt="Clock" className="w-10 h-10" />
              <div>
                <h3 className="font-bold text-lg text-gray-900 mb-1">Sesi Sore</h3>
                <p className="text-blue-700 font-semibold">16.00 - 19.00 WIB</p>
                <p className="text-gray-700 text-sm mt-1 leading-relaxed">
                  Project Work, Mentoring, dan Collaboration Session
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Program */}
      <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl w-full">
        <div className="p-6 rounded-xl bg-yellow-200 shadow-md hover:shadow-lg transition border border-yellow-300">
          <img src={talkIcon} alt="Career Talks" className="w-12 h-12 mb-4" />
          <h3 className="font-semibold text-lg text-gray-900 mb-1">Career Talks</h3>
          <p className="text-gray-700 text-sm leading-relaxed">
            Sesi sharing dari praktisi industri dan alumni sukses
          </p>
        </div>

        <div className="p-6 rounded-xl bg-green-200 shadow-md hover:shadow-lg transition border border-green-300">
          <img src={bookIcon} alt="Extra Classes" className="w-12 h-12 mb-4" />
          <h3 className="font-semibold text-lg text-gray-900 mb-1">Extra Classes</h3>
          <p className="text-gray-700 text-sm leading-relaxed">
            Kelas tambahan skill development dan workshop teknis
          </p>
        </div>

        <div className="p-6 rounded-xl bg-blue-200 shadow-md hover:shadow-lg transition border border-blue-300">
          <img src={codeIcon} alt="Project Work" className="w-12 h-12 mb-4" />
          <h3 className="font-semibold text-lg text-gray-900 mb-1">Project Work</h3>
          <p className="text-gray-700 text-sm leading-relaxed">
            Mengerjakan project nyata dengan bimbingan mentor
          </p>
        </div>

        <div className="p-6 rounded-xl bg-pink-200 shadow-md hover:shadow-lg transition border border-pink-300">
          <img src={mentorIcon} alt="Mentoring" className="w-12 h-12 mb-4" />
          <h3 className="font-semibold text-lg text-gray-900 mb-1">Mentoring</h3>
          <p className="text-gray-700 text-sm leading-relaxed">
            Sesi konsultasi personal dengan mentor berpengalaman
          </p>
        </div>
      </div>
    </section>
  );
}