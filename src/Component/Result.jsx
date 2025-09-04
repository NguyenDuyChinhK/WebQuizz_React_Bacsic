import React from 'react'

const Result = ({ score, totalQuestionNum, restartQuiz }) => {
    return (
        <div>
            <h2>Kết quả</h2>
            <p className='result'> Bạn trả lời đúng {score}/ {totalQuestionNum}</p>
            <div className='resultButtonsContainer'>
                <button className='result-button' onClick={restartQuiz}>Làm lại</button>
            </div>

        </div>
    )
}

export default Result
