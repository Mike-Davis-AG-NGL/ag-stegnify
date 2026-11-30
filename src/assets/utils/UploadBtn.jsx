import './UploadBtn.css'

export const UploadBtn = ({txt, onclick}) => {
  return (
    <button className="btn" onClick={onclick}>{txt}</button>
  );
}
