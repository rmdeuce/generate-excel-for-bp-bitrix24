import React, { useState, useRef, useEffect } from "react";
import BX24API from "../../bx24";
import ExcelGenerator from "../Utils/ExcelGenerator";
import ModalWindow from "../ModalWindow/ModalWindow";
import "./Home.scss"
import WarningWindow from "../WarningWindow/WarningWindow";
import SpinLoader from "../SpinLoader/SpinLoader";

const Home = () => {
  const [isDisabled, setIsDisabled] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isError, setIsError] = useState(false);
  const [isErrorMessage, setIsErrorMessage] = useState("");

  const url = new URL(parent.window[0].parent.location.href);
  const documentId = url.searchParams.get("id");

  const inputAutoFocus = useRef(null);

  useEffect(() => {
    inputAutoFocus.current.focus();
	setInputValue(documentId);
	if (documentId) {
		getData(documentId);
	}
  }, [documentId]);

  const getData = async (docId) => {
    if (docId === "0") {
	    setIsError("true");
	    setIsErrorMessage("Введите номер документа")
	    setIsModalVisible(true);
	    return;
    }

    setIsDisabled(true);
    setIsModalVisible(true);

    try {
      const data = await BX24API.callMethod("tgmu.rest.bizproc.report", {
        number: docId,
      });
      setIsDisabled(false);
      setIsModalVisible(false);
      const users = data.result[0].USERS;

	    if (users.length == 0){
		    setIsError("true");
		    setIsErrorMessage("Вы можете сформировать документ только по тому процессу, который вы создали.")
	      setIsModalVisible(true);
		    return;
	    }
      ExcelGenerator(users, docId);
    } catch (error) {
      console.error(error);
      setIsError("true");
		  setIsErrorMessage(error);
    }
  };

  const handleCloseModal = () => {
	setIsModalVisible(false);
	setIsError(false);
	setIsErrorMessage("");
  }

  return (
    <div className="container">
      <p>Для формирования документа укажите его номер и нажмите кнопку "Сформировать".</p>
	  <div className="searchContainer">
	  <input
	  		className="inputNumberDocument"
        	type="number"
			placeholder="Номер документа"
        	value={inputValue}
        	disabled={isDisabled}
        	onChange={(e) => setInputValue(Number(e.target.value))}
        	ref={inputAutoFocus}
      	/>
	  <button className="buttonSearchDocument" onClick={() => getData(inputValue)} disabled={isDisabled}>
        СФОРМИРОВАТЬ
      </button>
	  </div>
	  <button className="buttonPrevPage" onClick={() => parent.history.go(-1)} disabled={isDisabled}>
        НАЗАД
      </button>
      <ModalWindow isVisible={isModalVisible} hasError={isError} isErrorMessage={isErrorMessage} onClose={handleCloseModal} />
    </div>
  );
};

export default Home;
