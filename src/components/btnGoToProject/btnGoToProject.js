import "./style.css"


const BtnGoToProject = ({ link }) => {
    return (
        <a href={link} target="_blank" rel="noreferrer" className="btn-outline">
            Go to project
        </a>
    );
};

export default BtnGoToProject;