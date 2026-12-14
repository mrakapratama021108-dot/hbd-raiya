import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function GiftQuiz() {
    const navigate = useNavigate();

    // Silakan sesuaikan pertanyaan & kunci jawaban tentang kalian berdua di sini!
    const questions = [
        {
            question: "1. Pada Momen Apa Kita Mulai Deket",
            answer: "Pas Habis Main Dari Blok M", 
        },
        {
            question: "2. Siapa nama lengkap cowok kamu yang paling ganteng?",
            answer: "Mohammad raka pratama",
        },
        {
            question: "3. Kota asal cowok kamu di mana?",
            answer: "Ulujami",
        },
    ];

    const [currentStep, setCurrentStep] = useState(0);
    const [userAnswer, setUserAnswer] = useState("");
    const [boxPosition, setBoxPosition] = useState({ x: 0, y: 0 });
    const [message, setMessage] = useState("Jawab semua pertanyaan buat buka kadonya!");
    const [isOpened, setIsOpened] = useState(false);

    const handleCheckAnswer = (e) => {
        e.preventDefault();
        const cleanedUser = userAnswer.trim().toLowerCase();
        const cleanedCorrect = questions[currentStep].answer.trim().toLowerCase();

        if (cleanedUser === cleanedCorrect) {
            setBoxPosition({ x: 0, y: 0 }); // Kembali ke tengah
            if (currentStep + 1 < questions.length) {
                setMessage("Bener! Lanjut pertanyaan berikutnya...");
                setCurrentStep(currentStep + 1);
                setUserAnswer("");
            } else {
                setIsOpened(true);
                setMessage("Yeay! Semua bener! Kadonya kebuka...");
                setTimeout(() => {
                    navigate("/letter");
                }, 2000);
            }
        } else {
            // Kotak kado kabur ke posisi acak!
            const randomX = Math.floor(Math.random() * 200) - 100; // -100px sampai +100px
            const randomY = Math.floor(Math.random() * 140) - 70;  // -70px sampai +70px
            setBoxPosition({ x: randomX, y: randomY });
            setMessage("Eits salah! Kadonya kabur, coba jawab lagi!");
        }
    };

    return (
        <div className="app" style={{ textAlign: "center", padding: "20px", overflow: "hidden" }}>
            <h3 style={{ marginBottom: "10px" }}>Ada Kado Buat Raiyaa!</h3>
            <p style={{ fontSize: "0.95rem", minHeight: "24px", color: isOpened ? "#2e7d32" : "#d81b60" }}>
                {message}
            </p>

            {/* Animasi Kotak Kado */}
            <div
                style={{
                    fontSize: "90px",
                    margin: "25px auto",
                    transition: "transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)",
                    transform: `translate(${boxPosition.x}px, ${boxPosition.y}px) ${isOpened ? "scale(1.25)" : "scale(1)"}`,
                    cursor: "pointer",
                    userSelect: "none",
                }}
            >
                {isOpened ? "🎊" : "🎁"}
            </div>

            {!isOpened && (
                <form onSubmit={handleCheckAnswer} style={{ maxWidth: "340px", margin: "0 auto" }}>
                    <p style={{ fontWeight: "bold", marginBottom: "10px", fontSize: "1rem" }}>
                        {questions[currentStep].question}
                    </p>
                    <input
                        type="text"
                        value={userAnswer}
                        onChange={(e) => setUserAnswer(e.target.value)}
                        placeholder="Ketik jawabanmu di sini..."
                        required
                        style={{
                            width: "100%",
                            padding: "10px 14px",
                            borderRadius: "10px",
                            border: "2px solid #f48fb1",
                            marginBottom: "12px",
                            fontFamily: "inherit",
                            fontSize: "0.95rem",
                            outline: "none",
                            boxSizing: "border-box",
                        }}
                    />
                    <button type="submit" className="btn" style={{ width: "100%" }}>
                        Buka Kado ({currentStep + 1}/{questions.length})
                    </button>
                </form>
            )}
        </div>
    );
}

export default GiftQuiz;