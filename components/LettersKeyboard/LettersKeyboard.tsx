import { Send, Trash } from "lucide-react";
import { Button } from "../ui/button";
import { Dispatch, SetStateAction } from "react";

const letters = [
  ["ض", "ص", "ث", "ق", "ف", "غ", "ع", "ه", "خ", "ح", "ج", "د"],
  ["ش", "س", "ي", "ب", "ل", "ا", "ت", "ن", "م", "ك", "ط"],
  ["ئ", "ء", "ؤ", "ر", "لا", "ى", "ة", "و", "ز", "ظ"],
];

interface LettersKeyboardProps {
  wordSent: string[];
  words: string[];
  letterCount:number
  setWord: Dispatch<SetStateAction<string[]>>;
}
export default function LettersKeyboard({
  wordSent,
  letterCount,
  setWord,
}: LettersKeyboardProps) {
  function addLetter(letter: string) {
    if (wordSent?.length < letterCount) {
      setWord((prev) => [...prev, letter]);
    }
  }
  function removeLetter() {
    if (wordSent?.length > 0) {
      setWord((prev) => prev.slice(0, -1));
    }
  }
  return (
    <>
      <div className="sticky bottom-0 h-1/3 pt-12 bg-white flex flex-col items-center gap-2 w-full" >
        {letters?.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className="flex gap-0.5 lg:gap-1.5 justify-center flex-wrap"
          >
            {row?.map((letter) => (
              <Button
                key={letter}
                type="button"
                variant="default"
                onClick={() => addLetter(letter)}
                className="w-8 h-10 md:w-11 md:h-14 text-sm sm:text-base md:text-lg bg-slate-600 text-white hover:text-slate-900 hover:bg-slate-300 font-bold px-1"
              >
                {letter}
              </Button>
            ))}

            {rowIndex === letters?.length - 1 && (
              <>
                <Button
                  type="button"
                  onClick={() => removeLetter()}
                  className="w-8 h-10 md:w-11 md:h-14 bg-red-600 hover:bg-red-700 text-white border-0"
                >
                  <Trash className="size-4 lg:size-6" />
                </Button>
                <Button
                  type="submit"
                  className="w-8 h-10 md:w-11 md:h-14 bg-green-600 hover:bg-green-700 text-white border-0"
                >
                  <Send className="size-4 lg:size-6" />
                </Button>
              </>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
