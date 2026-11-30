import './UploadUi.css'

export const UploadUi = ({ selectedFile, onFileChange }) => {
    return (
        <form className="form" onSubmit={(event) => event.preventDefault()}>
            <span className="form-title">Upload your file</span>
            <p className="form-paragraph">
                File should be an image
            </p>
            <label htmlFor="file-input" className="drop-container">
                <span className="drop-title">Drop files here</span>
                or
                <input type="file" accept="image/*" required id="file-input"
                    onChange={(event) =>
                        onFileChange(event.target.files[0] || null)
                    } />
            </label>
            {selectedFile && (
                <p className="selected-file">
                    Selected: {selectedFile.name}
                </p>
            )}
        </form>
    );
}
