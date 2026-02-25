import { useEffect, useState } from "react";
import ButtonCustom from "../../components/custom/BtnCustom/btn";
import Slider from "../../components/custom/CardCustom/Slider";
import CardNormal from "../../components/custom/CardNormal/cardNormal";
import { useNavigate } from "react-router-dom";
import { dataTaoAnh } from "../../api/api";


const Slide2: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      const res = await dataTaoAnh({
        name: null,
        topic: null,
        page: 1,
        pageSize: 6,
        HotLevel: null,
      });

      setData(res?.data || []);;
    } catch (err) { }
  };
  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="slide-2">
      <h2>PROMPT TẠO ẢNH THEO TREND MỚI NHẤT</h2>
      <div className="slide-2-desktop">
        <Slider data={data} activeSlide={2} />
      </div>
      <div className="slide-2-mobile">
        {data?.map((item) => (
          <CardNormal
            key={item.id}
            id={item.id}
            img={item.image_url}
            name={item.name}
            description={item.description}
            topic={item.topic}
            prompt={item.prompt}
          />
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <ButtonCustom onClick={() => navigate('/prompt-trending')} size="sm">Xem thêm</ButtonCustom>
      </div>
    </div>
  );
};

export default Slide2;
