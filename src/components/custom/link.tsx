import { CaretRightFilled } from "@ant-design/icons";

interface LinkNavigateProps {
    content: string;
}

const LinkNavigate = ({ content}: LinkNavigateProps) => {

    return (
        <p className="linkCustom">
            <CaretRightFilled /> {content}
        </p>
    );
};

export default LinkNavigate;
