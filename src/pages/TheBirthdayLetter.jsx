import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom"; 

function TheBirthdayLetter() {
    const navigate = useNavigate();
    const [popupImage, setPopupImage] = useState(null);
    const [isPlaying, setIsPlaying] = useState(true);
    const audioRef = useRef(null);

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = 0.6;
            audioRef.current.play().catch(() => {
                setIsPlaying(false);
            });
        }
    }, []);

    const toggleMusic = () => {
        if (!audioRef.current) return;
        if (isPlaying) {
            audioRef.current.pause();
            setIsPlaying(false);
        } else {
            audioRef.current.play();
            setIsPlaying(true);
        }
    };

    const openPopup = (imageSrc) => {
        setPopupImage(imageSrc);
    };

    const closePopup = () => {
        setPopupImage(null);
    };

    return (
        <div className="app">
            {/* GANTI NAMA_LAGU.mp3 SESUAI NAMA FILE DI FOLDER public/img/ */}
            <audio ref={audioRef} src="img/panasea.mp3" loop />

            {/* Tombol Play / Pause Musik */}
            <button
                onClick={toggleMusic}
                style={{
                    position: "fixed",
                    top: "15px",
                    right: "15px",
                    zIndex: 999,
                    backgroundColor: "#f8bbd0",
                    border: "2px solid #f06292",
                    borderRadius: "20px",
                    padding: "6px 14px",
                    fontSize: "0.85rem",
                    cursor: "pointer",
                    fontFamily: "inherit",
                }}
            >
                {isPlaying ? "🎵 Pause Music" : "🔇 Play Music"}
            </button>

            <div className="paper">
                <div className="letter" style={{ fontSize: "0.92rem", lineHeight: "1.45" }}>
                    <p>Hi, happy 22nd birthday, raiyaa!</p>
                    <p>
                        selamat ulang tahun, sayang. makasih ya udah bertahan dan berjuang sejauh ini, aku bangga banget sama kamu. makasih juga udah hadir di hidup aku dan selalu jadi alasan aku buat tersenyum. di usia baru ini, aku harap kamu selalu dikelilingi hal-hal baik dan nggak pernah ngerasa sendirian, karena aku bakal selalu ada di samping kamu.
                    </p>
                    <p>
                        semoga Allah selalu jaga kamu, mudahkan semua urusan dan impian kamu, serta kasih kamu kebahagiaan yang nggak ada habisnya. sehat selalu ya, ayo kita bikin lebih banyak kenangan lagi tahun ini. i love you.
                    </p>
                    <p style={{ textAlign: "right", marginBottom: "0" }}>from raka pratama,</p>
                    <p style={{ textAlign: "right", marginTop: "2px" }}>to raiya puspita</p>
                </div>
            </div>

            <div className="title">
                <p>needs more?</p>
            </div>
            <div className="img-btn">
                <button className="img-button" onClick={() => openPopup("img/thanks-letter.png")}>
                    <img src="img/letter2.png" alt="letter" className="img-small"/>
                    <span className="btn-text">thanks</span>
                </button>
                <button className="img-button" onClick={() => openPopup("img/sorry-letter.png")}>
                    <img src="img/letter2.png" alt="letter" className="img-small"/>
                    <span className="btn-text">sorry</span>
                </button>
            </div>

            <div className="img-btn">
                <button className="img-button" onClick={() => openPopup("img/happy-letter.png")}>
                    <img src="img/letter2.png" alt="letter" className="img-small"/>
                    <span className="btn-text">happy</span>
                </button>
                <button className="img-button" onClick={() => openPopup("img/sad-letter.png")}>
                    <img src="img/letter2.png" alt="letter" className="img-small"/>
                    <span className="btn-text">sad</span>
                </button>
            </div>

            <button className="btn" onClick={() => navigate("/")}>
                That's It!
            </button>

            {popupImage && (
                <div className="popup-overlay" onClick={closePopup}>
                    <div className="popup-content" onClick={(e) => e.stopPropagation()}>
                        <img src={popupImage} alt="Popup" className="popup-image" />
                        <button className="close-btn" onClick={closePopup}>X</button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default TheBirthdayLetter;