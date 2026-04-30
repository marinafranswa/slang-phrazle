"use client";
import {  useState } from "react";
import { useForm } from "react-hook-form";
import InputLetter from "../InputLetter/InputLetter";
import LettersKeyboard from "../LettersKeyboard/LettersKeyboard";
import { getRandomProverb } from "@/services/randomProverb";



export default function InputForm() {
  const [{ words, letterCount, randomProverb }] = useState(getRandomProverb);
  const { handleSubmit } = useForm();
  const [word, setWord] = useState<string[]>([]);
  const userInput = word.join("");
  const proverbLetters = randomProverb.replace(/\s/g, "");

function submitting() {

  if (userInput === proverbLetters) {
    console.log("yay you're right");
    setWord([]);
  } else {
    console.log("error", userInput);
    
  }
}

  return (
    <div>
      <form
        onSubmit={handleSubmit(submitting)}
        className="flex flex-col items-center gap-6 lg:p-6"
      >
        {Array.from({ length: 5 }).map((_, index) => (
          <InputLetter key={index} wordSent={word} words={words} />
        ))}

        <LettersKeyboard
          letterCount={letterCount}
          wordSent={word}
          words={words}
          setWord={setWord}
        />
      </form>
    </div>
  );
}
