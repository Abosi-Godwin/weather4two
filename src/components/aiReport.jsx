import Modal from "./Modal";

import { useGetReport } from "../hooks/useGetReport";
const AiReport = ({ onHandleClose, report, loading, date }) => (
    <Modal onClose={onHandleClose} date={date}>
        {loading ? (
            <div className="ping bg-bahama-blue-300 w-24 h-24 rounded-full"></div>
        ) : (
            <p className="whitespace-pre-wrap">{report}</p>
        )}
    </Modal>
);

export default AiReport;
