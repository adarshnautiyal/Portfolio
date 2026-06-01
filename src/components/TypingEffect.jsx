import { useEffect, useState } from 'react';

const phrases = [
  'AI Engineer',
  'Machine Learning Innovator',
  'Computer Vision Creator',
  'Web & Generative AI Builder',
];

export default function TypingEffect() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = phrases[index % phrases.length];
    const timeout = setTimeout(() => {
      setText((prev) =>
        isDeleting
          ? currentPhrase.slice(0, prev.length - 1)
          : currentPhrase.slice(0, prev.length + 1)
      );

      if (!isDeleting && text === currentPhrase) {
        setTimeout(() => setIsDeleting(true), 800);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setIndex((prev) => prev + 1);
      }
    }, isDeleting ? 70 : 120);

    return () => clearTimeout(timeout);
  }, [text, index, isDeleting]);

  return (
    <span className="text-accent after:content-[attr(data-caret)]" data-caret="|">
      {text}
    </span>
  );
}
