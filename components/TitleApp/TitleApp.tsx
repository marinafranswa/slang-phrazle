"use client"
import { useEffect, useState } from "react";

export default function TitleApp() {
      const [revealed, setRevealed] = useState<number[]>([]);
     const letters = ["ل","ز","ي","ر","ف"];
     const colors = [
       "#90a1b9",
         "#10b981",
    ];
      useEffect(() => {
      
        const letters = [0, 1, 2, 3,4];
        letters.forEach((index) => {
          setTimeout(() => {
            setRevealed((prev) => [...prev, index]);
          }, index * 150);
        });
      }, []);

  return (
    <>
      <section className="flex items-center justify-center py-4 px-4">
        <div className="text-center space-y-6">
          <div className="flex justify-center items-center gap-2 md:gap-3">
            {letters.map((letter, index) => (
              <div key={index} className="relative w-12 h-12 md:w-16 md:h-16">
                <div
                  className={`absolute inset-0 rounded-lg transition-all duration-300  ${
                    revealed.includes(index)
                      ? "opacity-100 blur-lg"
                      : "opacity-0 blur-lg"
                  }`}
                />

                <div
                  className={`relative w-full h-full rounded-lg font-bold text-3xl md:text-4xl flex items-center justify-center transition-all duration-300 transform ${
                    revealed.includes(index)
                      ? "scale-100 opacity-100"
                      : "scale-50 opacity-0"
                  }`}
                  style={{
                   backgroundColor: index === 2 ? colors[1] : colors[0],
                    color: "white",
                  }}
                >
                  {letter}
                </div>
              </div>
            ))}
          </div>
          <p className="text-2xl font-bold">
            امثال <span className="text-amber-600">شعبية</span>
            
          </p>
        </div>
      </section>
    </>
  );
}
