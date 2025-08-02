import "./WarningWindow.scss"

const WarningWindow = ({ message, onClose }) => {  
    return(
    <div className="warning-window">
    <div className="warning-message">{ message }</div>
    <button className="close-button" onClick={onClose}>
      Закрыть
    </button>
  </div>
  )
}

export default WarningWindow