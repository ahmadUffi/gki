export default function ConfirmModal({
    show,
    onClose,
    onConfirm,
    title = "Konfirmasi",
    message = "Apakah Anda yakin?",
    confirmText = "OK",
    cancelText = "Batal",
    confirmButtonClass = "btn-primary",
    type = "info", // info, success, warning, danger
}) {
    if (!show) return null;

    const iconMap = {
        info: "ri-information-line text-primary-600",
        success: "ri-checkbox-circle-line text-success-600",
        warning: "ri-error-warning-line text-warning-600",
        danger: "ri-error-warning-line text-danger-600",
    };

    const bgMap = {
        info: "bg-primary-focus",
        success: "bg-success-focus",
        warning: "bg-warning-focus",
        danger: "bg-danger-focus",
    };

    // Use confirmButtonClass if provided, otherwise fallback to type-based button
    const btnClass = confirmButtonClass || `btn-${type}`;

    return (
        <>
            <div
                className="modal fade show"
                style={{ display: "block" }}
                tabIndex="-1"
            >
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className={`modal-header ${bgMap[type]} border-0`}>
                            <h6 className="modal-title fw-semibold">{title}</h6>
                            <button
                                type="button"
                                className="btn-close"
                                onClick={onClose}
                            ></button>
                        </div>
                        <div className="modal-body text-center py-5 px-4">
                            <i
                                className={iconMap[type]}
                                style={{ fontSize: "56px" }}
                            ></i>
                            <p className="mt-4 mb-0 text-md">{message}</p>
                        </div>
                        <div className="modal-footer border-0 justify-content-center gap-2 pt-4 pb-5">
                            <button
                                type="button"
                                className="btn btn-secondary px-5 py-3"
                                onClick={onClose}
                            >
                                {cancelText}
                            </button>
                            <button
                                type="button"
                                className={`btn ${btnClass} px-5 py-3`}
                                onClick={() => {
                                    onConfirm();
                                    onClose();
                                }}
                            >
                                {confirmText}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="modal-backdrop fade show" onClick={onClose}></div>
        </>
    );
}
