import { useEffect, useState } from "react";
import Search from "../components/custom/SearchCustom/search";
import CardNormal from "../components/custom/CardNormal/cardNormal";
import { RightOutlined } from "@ant-design/icons";
import Footer from "../components/layout/Footer";
import { Empty } from "antd";
import { dataTaoAnh, getTopic } from "../api/api";
import PaginationCommon from "../components/custom/Pagination";

const PAGE_SIZE = 20;

const ImgPrompt = () => {
  const [page, setPage] = useState(1);
  const [data, setData] = useState<any[]>([]);
  const [total, setTotal] = useState(1);
  const [currentTopic, setCurrentTopic] = useState("");

  const [topics, setTopics] = useState<any[]>([]);

  useEffect(() => {
    const fetchTopic = async () => {
      try {
        const res = await getTopic();
        setTopics(res || []);
      } catch (err) {
        setTopics([]);
      }
    };

    fetchTopic();
  }, []);


  const fetchData = async (
    pageParam = page,
    topicParam = currentTopic
  ) => {
    try {
      const res = await dataTaoAnh({
        name: null,
        topic: topicParam || null,
        page: pageParam,
        pageSize: PAGE_SIZE,
        HotLevel: null,
      });

      setData(res?.data || []);
      setTotal(res?.total || 0);
    } catch (err) {
      setData([]);
      setTotal(0);
    }
  };
  useEffect(() => {
    fetchData(page);
  }, [page]);


  const handleSearch = ({
    topic,
  }: {
    topic: string;
  }) => {
    setCurrentTopic(topic);
    setPage(1);
    fetchData(1, topic);
  };

  const topicLabel =
    topics.find((t) => t.value === currentTopic)?.label || "Tất cả";

  return (
    <div>
      <div className="img-prompt">
        <div className="img-prompt__header">
          <p>
            Chủ đề <RightOutlined />{" "}
            <strong style={{ color: "var(--pinkGlobal)" }}>
              {topicLabel}
            </strong>
          </p>

          <div>
            <Search
              topics={topics}
              onSearch={handleSearch}
            />
          </div>
        </div>

        {data.length === 0 ? (
          <div className="img-prompt__empty" style={{ padding: "50px" }}>
            <Empty />
          </div>
        ) : (
          <div className="img-prompt__list">
            {data.map((item) => (
              <CardNormal
                key={item.id}
                id={item.id}
                img={item.image_url}
                name={item.name}
                description={item.description}
                topic={item.topic}
                prompt={item.Prompt}
              />
            ))}
          </div>
        )}

        {total > PAGE_SIZE && (
          <PaginationCommon
            page={page}
            pageSize={PAGE_SIZE}
            total={total}
            onChange={setPage}
          />
        )}
      </div>

      <Footer />
    </div>
  );
};

export default ImgPrompt;
