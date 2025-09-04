import React, { useEffect, useState } from "react"
import Result from "./Result";

const quizData = [
    {
        question: "Biến nào sau đây là hợp lệ trong JavaScript?",
        options: ["1variable", "_variable", "var-name", "var name"],
        answer: "_variable", // B
    },
    {
        question:
            "Trong JavaScript, kiểu dữ liệu nào sau đây là kiểu dữ liệu nguyên thủy (primitive)?",
        options: ["string", "object", "array", "function"],
        answer: "string", // A
    },
    {
        question:
            "Thuật toán sắp xếp nào sau đây có độ phức tạp trung bình là O(n log n)?",
        options: ["Bubble Sort", "Insertion Sort", "Linear Sort", "Merge Sort"],
        answer: "Merge Sort", // D
    },
    {
        question: "Kết quả của `typeof null` trong JavaScript là gì?",
        options: ["'null'", "'object'", "'undefined'", "'number'"],
        answer: "'object'", // B
    },
    {
        question: "Bộ nhớ Stack dùng để làm gì?",
        options: [
            "Lưu trữ các lời gọi hàm (function calls)",
            "Lưu trữ dữ liệu dạng hàng đợi",
            "Lưu ảnh",
            "Lưu video",
        ],
        answer: "Lưu trữ các lời gọi hàm (function calls)", // A
    },
    {
        question: "Toán tử nào so sánh nghiêm ngặt giá trị và kiểu dữ liệu?",
        options: ["==", "!=", "=", "==="],
        answer: "===", // D
    },
    {
        question: "JSON là viết tắt của gì?",
        options: [
            "Java Syntax Object Notation",
            "JavaScript Online Network",
            "Java Server Object Notation",
            "JavaScript Object Notation",
        ],
        answer: "JavaScript Object Notation", // D
    },
    {
        question:
            "Cấu trúc dữ liệu nào hoạt động theo nguyên tắc FIFO (First In First Out)?",
        options: ["Array", "Stack", "Queue", "Linked List"],
        answer: "Queue", // C
    },
    {
        question: "Câu lệnh nào in ra nội dung trong console trình duyệt?",
        options: ["print()", "echo()", "console.log()", "show()"],
        answer: "console.log()", // C
    },
    {
        question:
            "Khi bạn viết `let x;` trong JavaScript, giá trị ban đầu của x là gì?",
        options: ["false", "null", "undefined", "0"],
        answer: "undefined", // C
    },
    {
        question: "HTML là gì?",
        options: [
            "Framework của JavaScript",
            "Ngôn ngữ đánh dấu để tạo cấu trúc website",
            "Ngôn ngữ lập trình để xử lý logic",
            "Trình duyệt web",
        ],
        answer: "Ngôn ngữ đánh dấu để tạo cấu trúc website", // B
    },
    {
        question: "Trong thuật toán, Big O dùng để đo gì?",
        options: [
            "Dung lượng RAM máy tính",
            "Thời gian load ảnh",
            "Độ phức tạp của thuật toán",
            "Tốc độ mạng",
        ],
        answer: "Độ phức tạp của thuật toán", // C
    },
    // ==== Thêm mới để phân bổ đáp án ====
    {
        question: "CSS viết tắt của cụm từ nào?",
        options: [
            "Cascading Style Sheets",
            "Creative Style System",
            "Computer Styled Sections",
            "Code Style Syntax",
        ],
        answer: "Cascading Style Sheets", // A
    },
    {
        question: "Trong SQL, câu lệnh nào dùng để lấy dữ liệu?",
        options: ["INSERT", "SELECT", "UPDATE", "DELETE"],
        answer: "SELECT", // B
    },
    {
        question: "Ngôn ngữ nào chạy trên máy ảo JVM?",
        options: ["Python", "Java", "C", "Go"],
        answer: "Java", // B
    },
    {
        question: "React sử dụng khái niệm nào để tối ưu render?",
        options: [
            "Shadow DOM",
            "Virtual DOM",
            "Binary Tree DOM",
            "Parallel DOM",
        ],
        answer: "Virtual DOM", // B
    },
];


const Quiz = () => {


    const [optionSelected, SetOptionSelected] = useState("");
    const [userAnswers, setUserAnswer] = useState(
        Array.from({ length: quizData.length }, () => ({ indexOption: null, option: null }))
    );
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const handleSelectOption = (option, index) => {

        SetOptionSelected(index)
        const newUserAnswers = [...userAnswers];
        newUserAnswers[currentQuestion] = { indexOption: index, option: option };
        setUserAnswer(newUserAnswers);
    }

    const goNext = () => {
        setCurrentQuestion(prev => prev + 1)
    }
    const goBack = () => {
        setCurrentQuestion(prev => prev - 1)
    }
    const endQuiz = () => {
        { calculateScore() }
        setIsQuizEnded(true)
    }
    const restartQuiz = () => {
        setCurrentQuestion(0);
        setIsQuizEnded(false);
        SetOptionSelected("")
        setScore(0)
        setUserAnswer(Array.from({ length: quizData.length }, () => ({ indexOption: null, option: null })))

    }
    const [isQuizEnded, setIsQuizEnded] = useState(false)


    const [score, setScore] = useState(0);
    const calculateScore = () => {
        let newScore = 0;
        quizData.forEach((quiz, index) => {
            const correctIndex = quiz.options.indexOf(quiz.answer);
            if (correctIndex === userAnswers[index]?.indexOption) {
                newScore += 1;
            }

        })
        setScore(newScore);
    }

    useEffect(() => {
        const ua = userAnswers[currentQuestion];
        if (ua && typeof ua.indexOption === "number") {

            SetOptionSelected(ua.indexOption);
        } else {
            SetOptionSelected("");
        }
    }, [currentQuestion, userAnswers]);



    if (isQuizEnded) {
        return <Result
            score={score}
            totalQuestionNum={quizData.length}
            restartQuiz={restartQuiz}
        ></Result>
    }
    return (
        <>
            <h2>Câu {currentQuestion + 1}</h2>
            <p className="question">{quizData[currentQuestion].question}</p>
            {quizData[currentQuestion].options.map((option, index) => <button key={option} onClick={() => handleSelectOption(option, index)} className="option">{String.fromCharCode(65 + index)}: {option}</button>)}

            {(optionSelected !== "") ?


                < p > Câu trả lời của bạn là: {String.fromCharCode(65 + optionSelected)}</p > :
                <p></p>

            }

            <div className="nav-buttons">

                {currentQuestion !== 0 ? <button onClick={goBack}>Quay lại</button> : <div />}

                {currentQuestion !== quizData.length - 1 ? <button onClick={goNext}>Kế tiếp</button> : <button onClick={endQuiz}>Hoàn thành</button>}
            </div>
        </>
    )
}

export default Quiz