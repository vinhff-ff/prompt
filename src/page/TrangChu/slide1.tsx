import { CheckCircleFilled } from "@ant-design/icons";
import imgMain from "../../assets/imgMain.jpg";
import { useNavigate } from "react-router-dom";
import ButtonCustom from "../../components/custom/BtnCustom/btn";
const Slide1 = () => {
    const navigate = useNavigate();
    return (
        <div className="slide-1">
            <div className="slide-1__content">
                <h1>
                    <b>Góc Sống Ảo</b> kho prompt tạo ảnh AI đẹp chỉ trong vài giây
                </h1>

                <p><CheckCircleFilled style={{ color: 'var(--pinkGlobal)' }} /> gocsongao.com là nền tảng sáng tạo hình ảnh bằng AI</p>
                <p><CheckCircleFilled style={{ color: 'var(--pinkGlobal)' }} /> Tạo, chỉnh sửa và ghép ảnh chỉ bằng một lần sao chép</p>
                <p><CheckCircleFilled style={{ color: 'var(--pinkGlobal)' }} /> Prompt luôn được cập nhật theo xu hướng mới nhất</p>
                <p><CheckCircleFilled style={{ color: 'var(--pinkGlobal)' }} /> Tạo hình ảnh AI chuẩn khuôn mặt, đúng phong cách</p>

                <div style={{marginTop:'45px'}} >
                    <ButtonCustom size="md" onClick={() => navigate('/prompt-tao-anh')}>Tạo ảnh</ButtonCustom>
                </div>
            </div>
            <div className="slide-1__image">
                <img src={imgMain} alt="AI Image Creation Platform" />
            </div>
        </div>
    )
}

export default Slide1;