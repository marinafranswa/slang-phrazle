"use client";
import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { useForm } from "react-hook-form";

const letters =  [ ["ض", "ص", "ث", "ق", "ف", "غ", "ع", "ه", "خ", "ح", "ج", "د"],
  ["ش", "س", "ي", "ب", "ل", "ا", "ت", "ن", "م", "ك", "ط"],
  ["ئ", "ء", "ؤ", "ر", "لا", "ى", "ة", "و", "ز", "ظ"],
];

const MAX_INPUTS = 5;

export default function MainScreen() {
  const { handleSubmit } = useForm();
  const [word, setWord] = useState<string[]>([]);

  function submitting() {
      console.log("submitted word:", word.join(""));
      setWord([])
  }

  function addLetter(letter: string) {
    if (word.length < MAX_INPUTS) {
      setWord((prev) => [...prev, letter]);
    }
  }

  function removeLetter(index: number) {
    setWord((prev) => prev.filter((_, i) => i !== index));
  }

  return (
    <form
      onSubmit={handleSubmit(submitting)}
      className="flex flex-col items-center gap-6 p-6"
    >
 
      <div className="flex gap-2" dir="rtl">
        {Array.from({ length: MAX_INPUTS }).map((_, i) => (
          <div key={i} className="relative">
            <Input
              readOnly
              value={word[i] ?? ""}
              className="w-12 h-12 text-center text-xl font-bold caret-transparent cursor-default"
            />
            {word[i] && (
              <button
                type="button"
                onClick={() => removeLetter(i)}
                className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center hover:bg-red-600 transition-colors"
              >
                ×
              </button>
            )}
          </div>
        ))}
      </div>


      <Button
        type="submit"
        disabled={word.length === 0|| word.length<5}
        className="w-full max-w-xs bg-green-600 hover:bg-green-700 text-white border-0 disabled:opacity-40"
      >
        إرسال
      </Button>

      <div className="flex flex-col items-center gap-2 w-full" dir="rtl">
        {letters.map((row, rowIndex) => (
          <div key={rowIndex} className="flex gap-1.5 justify-center flex-wrap">
            {row.map((letter) => (
              <Button
                key={letter}
                type="button"
                variant="default"
                onClick={() => addLetter(letter)}
                disabled={word.length >= MAX_INPUTS}
                className="w-11 h-11 text-lg border-slate-800 bg-slate-400 text-white hover:text-slate-900 hover:bg-slate-100 font-bold px-1"
              >
                {letter}
              </Button>
            ))}
          </div>
        ))}
      </div>
    </form>
  );
}
