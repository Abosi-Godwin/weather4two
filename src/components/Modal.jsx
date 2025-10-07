import { createPortal } from "react-dom";
import { MdCancel } from "react-icons/md";
import { IoSettingsOutline } from "react-icons/io5";

const Modal = ({ children, onClose, date }) => {
    return createPortal(
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="weather report"
            aria-describedby="A report about how the weather will be."
            className="modal h-screen w-screen bg-bahama-blue-100 fixed top-0 left-0 p-5"
        >
            <div className="bg-white rounded-md overflow-hidden">
                <div className="bg-bahama-blue-500 p-4 shadow-md text-white flex justify-between items-center">
                    <div>
                        <h1 className="font-bold text-xl">
                            Your weather advisor
                        </h1>
                        <p className="text-xs">Report for {date}</p>
                    </div>
                    <IoSettingsOutline className="text-2xl" />
                </div>
                <div className="p-3 flex items-center justify-center">
                    {children}
                </div>
                <div className="flex justify-end items-center p-3 pt-5">
                    <button
                        className="p-2 outline-0 border-0 bg-bahama-blue-500
                    rounded-md text-white font-bold text-xl"
                        onClick={onClose}
                    >
                        <MdCancel />
                    </button>
                </div>
            </div>
        </div>,
        document.getElementById("modal")
    );
};

export default Modal;
