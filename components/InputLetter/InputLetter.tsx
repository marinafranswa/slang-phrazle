import { Input } from "../ui/input";

interface InputLetterProps {
  wordSent: string[];
  words:string[]
}

export default function InputLetter({
  wordSent,
  words
}: InputLetterProps) {


  let letterIndex = 0;

  return (
    <div
      className="flex flex-wrap items-center justify-center gap-1 lg:gap-x-4 gap-y-2 pb-4"
      dir="rtl"
    >
      {words.map((word, wordIndex) => (
        <div key={wordIndex} className="flex gap-1">
          {Array.from({ length: word?.length }).map((_, i) => {
            const currentIndex = letterIndex++;
            return (
              <Input
                key={i}
                readOnly
                value={wordSent[currentIndex] ?? ""}
                className="w-8 h-10 md:w-11 md:h-14 text-center text-xl font-bold caret-transparent cursor-default"
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}