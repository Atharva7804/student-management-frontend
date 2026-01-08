function DeleteModal({ onConfirm, onCancel }) {
  return (
    <div className="modal">
      <div className="modal-content">
        <h3>Confirm Delete</h3>
        <p>Are you sure you want to delete this student?</p>

        <div className="form-actions">
          <button className="delete-btn" onClick={onConfirm}>Yes</button>
          <button className="cancel-btn" onClick={onCancel}>No</button>
        </div>
      </div>
    </div>
  );
}

export default DeleteModal;
