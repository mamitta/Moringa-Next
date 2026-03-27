"use client";
import { useState } from "react";

interface Quote {
  text: string;
  author: string;
}

const quotes: Quote[] = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein" },
  { text: "Wake up to reality.", author: "Obito Uchiha" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
  { text: "Ganbare, ganbaree!!", author: "Naruto Uzumaki" },
  { text: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
  { text: "BANKAI!", author: "Ichigo Kurosaki" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { text: "Strive not to be a success, but rather to be of value.", author: "Albert Einstein" },
  { text: "TATAKAE!!.", author: "Eren Yaeger" },

];


export default function Home() {
  const [quote, setQuote] = useState<Quote>(quotes[0]);

  function getNewQuote(): void {
    const random = quotes[Math.floor(Math.random() * quotes.length)];
    setQuote(random);
  }

  return (
    <main style={styles.main}>
      <div style={styles.card}>
        <h1 style={styles.title}>Random Quote Generator</h1>
        <p style={styles.quote}>"{quote.text}"</p>
        <p style={styles.author}>— {quote.author}</p>
        <button onClick={getNewQuote} style={styles.button}>
          New Quote
        </button>
      </div>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  main: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#f0f4ff",
  },
  card: {
    background: "white",
    padding: "40px",
    borderRadius: "16px",
    maxWidth: "500px",
    textAlign: "center",
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
  },
  title: { fontSize: "22px", marginBottom: "24px", color: "#333" },
  quote: { fontSize: "18px", color: "#444", lineHeight: "1.6", marginBottom: "16px" },
  author: { fontSize: "14px", color: "#888", marginBottom: "28px" },
  button: {
    background: "#6366f1",
    color: "white",
    border: "none",
    padding: "12px 28px",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer",
  },
};
