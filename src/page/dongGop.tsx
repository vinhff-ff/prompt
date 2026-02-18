import ButtonCustom from "../components/custom/BtnCustom/btn"
import hoaVan from '../assets/hoaVan.png'
import Footer from "../components/layout/Footer"
const DongGop = () => {
    const handleOpenTiktok = () => {
        window.open(
            "https://www.tiktok.com/@taoanhbangaicogivui",
            "_blank",
            "noopener,noreferrer"
        );
    };

    return (
        <div>
            <div className="dongGopCtn">
                <div className="dongGopCtnImg">
                    <img src={hoaVan} alt="Anh" />
                </div>
                <div className="dongGopCtnContent">
                    <h2>Hướng dẫn đóng góp</h2>
                    <p>Chọn bức ảnh bạn muốn tụi mình tạo prompt.</p>
                    <p>Nhấn vào nút <b>Đóng góp</b>, hệ thống sẽ chuyển bạn sang TikTok.</p>
                    <p>Tại TikTok, mở mục <b>Tin nhắn</b>.</p>
                    <p>Gửi bức ảnh đó cho tụi mình qua tin nhắn.</p>
                    <p>Đợi tụi mình xử lý và đăng ảnh kèm prompt lên website.</p>

                    <div>
                        <ButtonCustom onClick={() => handleOpenTiktok()}>Đóng góp</ButtonCustom>
                    </div>
                </div>
            </div>

            <div>
                <Footer />
            </div>
        </div>
    )
}
export default DongGop