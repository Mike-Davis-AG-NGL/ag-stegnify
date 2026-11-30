import './MessageBoxUi.css'

export const MessageBoxUi = ({ value, onChange }) => {
    return (
        <form className="form" onSubmit={(event) => event.preventDefault()}>
            <span className="form-title">Enter your secret message</span>

            <p className="form-paragraph">
                Write the message you want to hide inside your image
            </p>

            <label htmlFor="secret-message" className="message-container">
                <span className="message-title">Secret Message</span>

                <textarea
                    id="secret-message"
                    className="message-input"
                    placeholder="Type your secret message here..."
                    rows={6}
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    required
                />
            </label>
        </form>
    )
}
