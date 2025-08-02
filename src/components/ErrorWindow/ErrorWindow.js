import React, { useState } from 'react';
import "./ErrorWindow.scss"

const ErrorWindow = ({ errorMessage, onClose }) => {  
    return(
    <div className="error-window">
    <div className="error-message">{errorMessage}</div>
    <button className="close-button" onClick={onClose}>
      Закрыть
    </button>
  </div>
  )
}

export default ErrorWindow