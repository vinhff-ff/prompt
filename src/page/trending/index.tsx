import CardNormal from "../../components/custom/CardNormal/cardNormal";
import Footer from "../../components/layout/Footer";
import CardMain from "./cardMain";
import { dataTaoAnh } from "../../api/api";
import { useEffect, useState } from "react";
import PaginationCommon from "../../components/custom/Pagination";
const PAGE_SIZE = 16;
const Trending = () => {
    const [page, setPage] = useState(1);
    const [data, setData] = useState<any[]>([]);
    const [total, setTotal] = useState(0);

    const [dataTrend, setDataTrend] = useState<any[]>([]);

    const fetchData = async (
        pageParam = page
    ) => {
        try {
            const res = await dataTaoAnh({
                name: null,
                page: pageParam,
                pageSize: PAGE_SIZE,
                HotLevel: 2,
            });

            setData(res?.data || []);
            setTotal(res?.total || 0);
        } catch (err) { }
    };
    useEffect(() => {
        fetchData(page);
    }, [page]);



    const fetchDataTrend = async () => {
        try {
            const res = await dataTaoAnh({
                name: null,
                page: 1,
                pageSize: 1,
                HotLevel: 3,
            });
            setDataTrend(res?.data || []);
        } catch (err) { }
    };
    useEffect(() => {
        fetchDataTrend()
    }, []);


    return (
        <div>
            <div className="ctnTrend">
                {page === 1 &&
                    dataTrend.map((item) => (
                        <div className="cardMainTrend" key={item.id}>
                            <CardMain
                                key={item.id}
                                id={item.id}
                                img={item.image_url}
                                name={item.name}
                                description={item.description}
                                topic={item.topic}
                                prompt={item.Prompt}
                            />
                        </div>
                    ))
                }

                {data.map((item) => (
                    <div className="cardNormalItem" key={item.id}>
                        <CardNormal
                            key={item.id}
                            id={item.id}
                            img={item.image_url}
                            name={item.name}
                            description={item.description}
                            topic={item.topic}
                            prompt={item.Prompt}
                        />
                    </div>
                ))}
            </div>
            <div>
                {total > PAGE_SIZE && (
                    <PaginationCommon
                        page={page}
                        pageSize={PAGE_SIZE}
                        total={total}
                        onChange={setPage}
                    />
                )}
            </div>
            <div>
                <Footer />
            </div>
        </div>
    )
}
export default Trending