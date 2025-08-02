import React from "react";
import PropTypes from "prop-types";
import SpinLoader from "../SpinLoader/SpinLoader";
import "./ModalWindow.scss";
import ErrorWindow from "../ErrorWindow/ErrorWindow";

const ModalWindow = ({ isVisible, hasError, isErrorMessage, onClose }) => {
  if (!isVisible) return null;

  return (
    <div className="modal-window">
      <div className="modal-content">
        {hasError ? <ErrorWindow errorMessage={isErrorMessage} onClose={onClose}/> : <SpinLoader />}
      </div>
    </div>
  );
};

export default ModalWindow;
